import { VIRTUAL_WIDTH, VIRTUAL_HEIGHT, PALETTE, DIFFICULTY_PROFILES, THEMES } from '../constants.js';
import { Input } from './input.js';
import { AudioEngine } from './audio.js';
import { loadSave, writeSave } from './save.js';
import { Rheostat } from './rheostat.js';
import { Conveyors } from './conveyors.js';
import { Hazards } from './hazards.js';
import { createLevel, LEVEL_COUNT } from './levels.js';
import { Player } from './player.js';
import { UI } from './ui.js';

const FIXED_DT = 1 / 60;
const MAX_FRAME_DT = 0.05;

export class Engine {
  constructor(canvas, container) {
    this.canvas = canvas;
    this.container = container;
    this.ctx = canvas.getContext('2d');

    this.input = new Input();
    this.audio = new AudioEngine();
    this.save = loadSave();
    this.rheostat = new Rheostat(0.5);
    this.conveyors = new Conveyors();
    this.hazards = new Hazards();
    this.ui = new UI();

    this.levelIndex = 0;
    this.level = createLevel(0);
    this.player = new Player(this.level.spawn.x, this.level.spawn.y);
    this._syncLevelEntities();

    // home | playing | paused | levels | help | settings | highscores | level_complete | win | lose
    this.state = 'home';
    this.difficulty = this.save.difficulty || 'normal';
    this.themeIndex = this.save.themeIndex || 0;
    this.audio.enabled = !this.save.muted;
    this.ambient = Array.from({ length: 24 }, () => ({
      x: Math.random() * VIRTUAL_WIDTH,
      y: 72 + Math.random() * (VIRTUAL_HEIGHT - 88),
      vx: 16 + Math.random() * 28,
      vy: (Math.random() - 0.5) * 10,
      size: 1.5 + Math.random() * 2,
      kind: Math.random() > 0.45 ? 'spray' : 'silt',
    }));
    this.score = 0;
    this.totalScore = 0;
    this.time = 0;
    this.cameraX = 0;
    this.particles = [];

    this._raf = null;
    this._lastTime = 0;
    this._accumulator = 0;
    this._loop = this._loop.bind(this);
    this._resize = this._resize.bind(this);
  }

  _syncLevelEntities() {
    const req =
      typeof this.level.requiredPods === 'number'
        ? this.level.requiredPods
        : this.level.channels && this.level.channels.length > 0
          ? 4
          : 0;
    this.conveyors.setItems(this.level.conveyors, this.level.channels || [], req);
    this.rheostat.setCoilNodes(
      this.level.conveyors,
      this.level.channels || [],
      this.level.bumpers || []
    );
    this.hazards.setItems(this.level.hazards);
  }

  _resize() {
    const rect = this.container.getBoundingClientRect();
    const availW = Math.max(320, rect.width - 24);
    const availH = Math.max(180, rect.height - 24);
    const aspect = VIRTUAL_WIDTH / VIRTUAL_HEIGHT;

    let cssW = availW;
    let cssH = cssW / aspect;
    if (cssH > availH) {
      cssH = availH;
      cssW = cssH * aspect;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.style.width = `${Math.floor(cssW)}px`;
    this.canvas.style.height = `${Math.floor(cssH)}px`;
    this.canvas.width = Math.floor(VIRTUAL_WIDTH * dpr);
    this.canvas.height = Math.floor(VIRTUAL_HEIGHT * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  _clientToVirtual(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return { x: 0, y: 0 };
    return {
      x: ((clientX - rect.left) / rect.width) * VIRTUAL_WIDTH,
      y: ((clientY - rect.top) / rect.height) * VIRTUAL_HEIGHT,
    };
  }

  start() {
    this._resize();
    window.addEventListener('resize', this._resize);
    this.input.attach(this.canvas, (cx, cy) => this._clientToVirtual(cx, cy));
    this._lastTime = performance.now();
    this._raf = requestAnimationFrame(this._loop);
  }

  destroy() {
    if (this._raf !== null) cancelAnimationFrame(this._raf);
    window.removeEventListener('resize', this._resize);
    this.input.detach();
  }

  loadLevel(index, resetRun = false) {
    this.levelIndex = index;
    this.level = createLevel(index);
    this._syncLevelEntities();
    this.score = 0;
    if (resetRun) {
      this.totalScore = 0;
      this.time = 0;
      this.rheostat.reset(0.5);
    }
    this.player.reset(this.level.spawn.x, this.level.spawn.y, resetRun);
    this.particles = [];
    this.cameraX = 0;
  }

  _spawnDust(x, y, count = 5, color = '#7dd3fc') {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 140,
        vy: -40 - Math.random() * 90,
        life: 0.28 + Math.random() * 0.22,
        maxLife: 0.5,
        size: 2 + Math.random() * 3,
        color,
      });
    }
  }

  _handleAction(action) {
    if (!action) return;
    this.audio.unlock();
    if (action === 'start') {
      this.loadLevel(0, true);
      this.state = 'playing';
    } else if (action === 'home') {
      this.state = 'home';
    } else if (action === 'levels') {
      this.state = 'levels';
    } else if (action === 'highscores') {
      this.state = 'highscores';
    } else if (action.startsWith('diff_')) {
      this.difficulty = action.slice(5);
    } else if (action.startsWith('select_lvl_')) {
      const idx = Number(action.slice(11));
      if (Number.isFinite(idx)) {
        this.loadLevel(idx, true);
        this.state = 'playing';
      }
    } else if (action === 'help') {
      this.state = 'help';
    } else if (action === 'settings') {
      this.state = 'settings';
    } else if (action === 'cycle_theme') {
      this.themeIndex = (this.themeIndex + 1) % THEMES.length;
      this.save.themeIndex = this.themeIndex;
      writeSave(this.save);
    } else if (action === 'mute') {
      this.audio.enabled = !this.audio.enabled;
      this.save.muted = !this.audio.enabled;
      writeSave(this.save);
    } else if (action === 'pause') {
      if (this.state === 'playing' || this.state === 'paused') {
        this.state = this.state === 'playing' ? 'paused' : 'playing';
      }
    } else if (action === 'resume') {
      this.state = 'playing';
    } else if (action === 'next_level') {
      this.loadLevel(this.levelIndex + 1, false);
      this.state = 'playing';
    } else if (action === 'restart') {
      this.loadLevel(0, true);
      this.state = 'playing';
    }
  }

  _loop(now) {
    const frameDt = Math.min(MAX_FRAME_DT, Math.max(0, (now - this._lastTime) / 1000));
    this._lastTime = now;
    this._accumulator += frameDt;

    while (this._accumulator >= FIXED_DT) {
      this._fixedUpdate(FIXED_DT);
      this._accumulator -= FIXED_DT;
      this.input.endFrame();
    }

    this._render();
    this._raf = requestAnimationFrame(this._loop);
  }

  _fixedUpdate(dt) {
    if (this.input.mouse.clicked) {
      const action = this.ui.hitButton(this.input.mouse.x, this.input.mouse.y);
      if (action) {
        this._handleAction(action);
        return;
      }
    }

    if (this.state === 'home') {
      if (this.input.wasPressed('Enter', 'Space')) this._handleAction('start');
      return;
    }

    if (this.input.wasPressed('KeyP', 'Escape') && (this.state === 'playing' || this.state === 'paused')) {
      this.state = this.state === 'playing' ? 'paused' : 'playing';
      return;
    }

    if (this.input.wasPressed('KeyM')) {
      this._handleAction('mute');
    }

    if (this.input.wasPressed('KeyR')) {
      this._handleAction('restart');
      return;
    }

    if (this.state === 'level_complete') {
      if (this.input.wasPressed('Enter', 'Space')) this._handleAction('next_level');
      return;
    }

    if (this.state === 'win' || this.state === 'lose') {
      if (this.input.wasPressed('Enter', 'Space')) this._handleAction('restart');
      return;
    }

    if (this.state !== 'playing') return;

    this.time += dt;
    const playerOrigin = {
      x: this.player.x + this.player.w / 2,
      y: this.player.y + this.player.h / 2,
      camX: this.cameraX,
    };
    if (this.input.wasPressed('KeyF', 'ShiftLeft', 'ShiftRight') || this.input.mouse.clicked) {
      this.audio.unlock();
      this.rheostat.triggerPulse(playerOrigin.x, playerOrigin.y);
      this.audio.pulse();
    }
    this.rheostat.update(
      dt,
      this.input,
      playerOrigin,
      (nx, ny) => {
        this.audio.collect();
        this._spawnDust(nx, ny, 8, PALETTE.goal);
      },
      (fx, fy) => {
        this._spawnDust(fx, fy, 4, PALETTE.muted);
      }
    );
    const diff = DIFFICULTY_PROFILES[this.difficulty] || DIFFICULTY_PROFILES.normal;
    const mult = this.rheostat.conveyorMultiplier * diff.podSpeedMult;
    this.conveyors.update(
      dt,
      mult,
      (cx, cy) => {
        this.player.lives -= 1;
        this._spawnDust(cx, cy, 14, PALETTE.hazard);
        if (this.player.lives <= 0) {
          this.state = 'lose';
          this.audio.lose();
        } else {
          this.audio.hurt();
        }
      },
      (dx, dy) => {
        this.audio.collect();
        this._spawnDust(dx, dy, 8, PALETTE.goal);
      },
      (idx) => this.rheostat.getNodeMultiplier(idx)
    );
    if (this.state !== 'playing') return;
    this.hazards.update(dt, this.rheostat.hazardIntensity);

    const lockSolids = [];
    if (this.level.floodgates) {
      for (const fg of this.level.floodgates) {
        if (!fg.cycle) continue;
        const phase = (this.time + (fg.phaseOffset || 0)) % fg.cycle;
        if (phase >= fg.openTime) {
          lockSolids.push(fg);
        }
      }
    }
    const movingSolids = [];
    if (this.level.movingPlatforms) {
      for (const mp of this.level.movingPlatforms) {
        const x = mp.x + Math.sin(this.time * mp.speed + (mp.phase || 0)) * mp.rangeX;
        movingSolids.push({ x, y: mp.y, w: mp.w, h: mp.h });
      }
    }
    const solids = this.level.platforms.concat(this.level.conveyors, lockSolids, movingSolids);
    const push = this.conveyors.getPushVelocity(this.player, mult);
    this.player.update(dt, this.input, solids, push, this.audio, (x, y, c) =>
      this._spawnDust(x, y, c)
    );

    // Silt patches slow the player down when standing on them
    if (this.level.siltPatches && this.player.grounded) {
      for (const sp of this.level.siltPatches) {
        if (
          this.player.x + this.player.w > sp.x &&
          this.player.x < sp.x + sp.w &&
          Math.abs(this.player.y + this.player.h - (sp.y + sp.h)) <= 8
        ) {
          this.player.vx *= 0.84;
          break;
        }
      }
    }

    // Collect cells
    const px = this.player.x + this.player.w / 2;
    const py = this.player.y + this.player.h / 2;
    for (const cell of this.level.cells) {
      if (cell.collected) continue;
      const dx = px - cell.x;
      const dy = py - cell.y;
      if (dx * dx + dy * dy <= (cell.r + 18) * (cell.r + 18)) {
        cell.collected = true;
        this.score += 1;
        this.totalScore += 1;
        this.audio.collect();
        this._spawnDust(cell.x, cell.y, 10, PALETTE.cell);
      }
    }

    // Hazards & pit check
    if (this.player.y > this.level.height + 40 || this.hazards.hits(this.player)) {
      this.player.lives -= 1;
      this._spawnDust(px, py, 14, PALETTE.hazard);
      if (this.player.lives <= 0) {
        this.state = 'lose';
        this.audio.lose();
      } else {
        this.audio.hurt();
        this.player.reset(this.level.spawn.x, this.level.spawn.y, false);
        this.cameraX = 0;
      }
      return;
    }

    // Goal check (exit unlocks after required pods are delivered)
    const exitOpen = this.conveyors.delivered >= this.conveyors.required;
    const g = this.level.goal;
    if (
      exitOpen &&
      this.player.x < g.x + g.w &&
      this.player.x + this.player.w > g.x &&
      this.player.y < g.y + g.h &&
      this.player.y + this.player.h > g.y
    ) {
      this._spawnDust(g.x + g.w / 2, g.y + g.h / 2, 20, PALETTE.goal);
      if (this.levelIndex + 1 < LEVEL_COUNT) {
        this.state = 'level_complete';
        this.audio.levelComplete();
        this.save.unlockedLevel = Math.max(this.save.unlockedLevel, this.levelIndex + 1);
      } else {
        this.state = 'win';
        this.audio.win();
        this.save.bestScore = Math.max(this.save.bestScore, this.totalScore);
        if (this.save.bestTime === null || this.time < this.save.bestTime) {
          this.save.bestTime = Number(this.time.toFixed(1));
        }
      }
      writeSave(this.save);
      return;
    }

    // Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += 320 * dt;
      pt.life -= dt;
      if (pt.life <= 0) this.particles.splice(i, 1);
    }

    // Smooth camera
    const targetX = this.player.x + this.player.w / 2 - VIRTUAL_WIDTH * 0.4;
    const maxCam = Math.max(0, this.level.width - VIRTUAL_WIDTH);
    const clampedTarget = Math.max(0, Math.min(maxCam, targetX));
    this.cameraX += (clampedTarget - this.cameraX) * Math.min(1, dt * 8);
  }

  _render() {
    const ctx = this.ctx;
    const theme = THEMES[this.themeIndex] || THEMES[0];
    const grad = ctx.createLinearGradient(0, 0, 0, VIRTUAL_HEIGHT);
    grad.addColorStop(0, theme.skyTop);
    grad.addColorStop(1, theme.skyBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, VIRTUAL_WIDTH, VIRTUAL_HEIGHT);

    // Parallax grid
    ctx.strokeStyle = theme.grid;
    ctx.lineWidth = 1;
    const grid = 48;
    const offsetX = -((this.cameraX * 0.35) % grid);
    for (let x = offsetX; x < VIRTUAL_WIDTH; x += grid) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, VIRTUAL_HEIGHT);
      ctx.stroke();
    }
    for (let y = 0; y < VIRTUAL_HEIGHT; y += grid) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(VIRTUAL_WIDTH, y);
      ctx.stroke();
    }

    // Braided aqueduct canals (flowing water behind structure)
    if (this.level.canals) {
      for (const canal of this.level.canals) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(14, 116, 144, 0.28)';
        ctx.lineWidth = canal.width;
        ctx.beginPath();
        ctx.moveTo(-20, canal.y1);
        ctx.bezierCurveTo(
          VIRTUAL_WIDTH * 0.33,
          canal.y2,
          VIRTUAL_WIDTH * 0.66,
          canal.y3,
          VIRTUAL_WIDTH + 20,
          canal.y1
        );
        ctx.stroke();

        ctx.strokeStyle = 'rgba(56, 189, 248, 0.24)';
        ctx.lineWidth = 3;
        ctx.setLineDash([16, 22]);
        ctx.lineDashOffset = -this.time * canal.speed * this.rheostat.conveyorMultiplier;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
    }

    ctx.save();
    ctx.translate(-Math.round(this.cameraX), 0);

    // Branching / merging conveyor channels and cargo pods
    if (this.level.channels) {
      this.conveyors.renderChannels(
        ctx,
        this.level.channels,
        this.level.nodes,
        this.time,
        this.rheostat.conveyorMultiplier
      );
    }

    this.hazards.render(ctx, this.cameraX, VIRTUAL_WIDTH);

    for (const p of this.level.platforms) {
      if (p.x + p.w < this.cameraX - 60 || p.x > this.cameraX + VIRTUAL_WIDTH + 60) continue;
      ctx.fillStyle = PALETTE.platformFill;
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.fillStyle = PALETTE.platformTop;
      ctx.fillRect(p.x, p.y, p.w, 5);
      ctx.strokeStyle = PALETTE.platformEdge;
      ctx.lineWidth = 2;
      ctx.strokeRect(p.x + 1, p.y + 1, p.w - 2, p.h - 2);
      ctx.fillStyle = PALETTE.brass;
      for (let rx = p.x + 16; rx < p.x + p.w - 12; rx += 48) {
        ctx.fillRect(rx, p.y + 11, 5, 5);
      }
    }

    // Silt patches on platforms
    if (this.level.siltPatches) {
      for (const sp of this.level.siltPatches) {
        ctx.fillStyle = '#7c5c38';
        ctx.fillRect(sp.x, sp.y, sp.w, sp.h);
        ctx.fillStyle = '#a37b4b';
        for (let sx = sp.x + 6; sx < sp.x + sp.w - 6; sx += 18) {
          ctx.fillRect(sx, sp.y + 1, 8, 3);
        }
      }
    }

    // Moving platforms over water
    if (this.level.movingPlatforms) {
      for (const mp of this.level.movingPlatforms) {
        const mx = mp.x + Math.sin(this.time * mp.speed + (mp.phase || 0)) * mp.rangeX;
        ctx.fillStyle = PALETTE.platformFill;
        ctx.fillRect(mx, mp.y, mp.w, mp.h);
        ctx.fillStyle = PALETTE.cell;
        ctx.fillRect(mx, mp.y, mp.w, 4);
        ctx.strokeStyle = PALETTE.brass;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(mx + 1, mp.y + 1, mp.w - 2, mp.h - 2);
      }
    }

    // Short diegetic tutorial hints (from level data)
    if (this.level.hints) {
      ctx.save();
      ctx.font = '600 11px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const h of this.level.hints) {
        const w = ctx.measureText(h.text).width + 14;
        ctx.fillStyle = 'rgba(6, 16, 26, 0.78)';
        ctx.fillRect(h.x - w / 2, h.y - 10, w, 20);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
        ctx.lineWidth = 1;
        ctx.strokeRect(h.x - w / 2, h.y - 10, w, 20);
        ctx.fillStyle = PALETTE.text;
        ctx.fillText(h.text, h.x, h.y);
      }
      ctx.restore();
    }

    this.conveyors.render(ctx, this.cameraX, VIRTUAL_WIDTH, this.rheostat.conveyorMultiplier);
    this.conveyors.renderWarnings(ctx);
    this.rheostat.render(
      ctx,
      this.cameraX,
      VIRTUAL_WIDTH,
      this.state === 'playing'
        ? { x: this.player.x + this.player.w / 2, y: this.player.y + this.player.h / 2 }
        : null
    );

    const bob = Math.sin(performance.now() * 0.005) * 4;
    for (const cell of this.level.cells) {
      if (cell.collected) continue;
      ctx.beginPath();
      ctx.arc(cell.x, cell.y + bob, cell.r + 4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(34, 211, 238, 0.22)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cell.x, cell.y + bob, cell.r, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.cell;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cell.x - 2, cell.y + bob - 2, cell.r * 0.4, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.cellCore;
      ctx.fill();
    }

    // Floodgates from level data (silted cycling locks flash & rumble >= 1.5s before moving)
    if (this.level.floodgates) {
      const exitOpen = this.conveyors.delivered >= this.conveyors.required;
      for (const fg of this.level.floodgates) {
        if (fg.cycle) {
          const phase = (this.time + (fg.phaseOffset || 0)) % fg.cycle;
          const warn = fg.warnTime || 1.5;
          const closed = phase >= fg.openTime;
          const warning =
            (!closed && fg.openTime - phase <= warn) ||
            (closed && fg.cycle - phase <= warn);
          const shake = warning ? Math.sin(this.time * 48) * 2.5 : 0;
          const flash = warning && Math.sin(this.time * 16) > 0;

          if (closed || warning) {
            ctx.save();
            ctx.fillStyle = closed
              ? flash
                ? '#fbbf24'
                : '#855a27'
              : flash
                ? 'rgba(251, 191, 36, 0.75)'
                : 'rgba(212, 161, 79, 0.25)';
            ctx.fillRect(fg.x + shake, fg.y, fg.w, fg.h);
            ctx.strokeStyle = warning ? '#ff5252' : '#d4a14f';
            ctx.lineWidth = warning ? 2 : 1;
            ctx.strokeRect(fg.x + shake, fg.y, fg.w, fg.h);
            ctx.restore();
          }
          continue;
        }
        if (exitOpen) continue;
        ctx.fillStyle = 'rgba(212, 161, 79, 0.85)';
        ctx.fillRect(fg.x, fg.y, fg.w, fg.h);
        ctx.fillStyle = '#0c2233';
        for (let gy = fg.y + 8; gy < fg.y + fg.h - 6; gy += 16) {
          ctx.fillRect(fg.x + 2, gy, fg.w - 4, 6);
        }
      }
    }

    const g = this.level.goal;
    const exitOpen = this.conveyors.delivered >= this.conveyors.required;
    const gateColor = exitOpen ? PALETTE.goal : PALETTE.brass;
    ctx.fillStyle = exitOpen ? 'rgba(52, 211, 153, 0.2)' : 'rgba(212, 161, 79, 0.14)';
    ctx.fillRect(g.x - 6, g.y - 6, g.w + 12, g.h + 6);
    ctx.strokeStyle = gateColor;
    ctx.lineWidth = 3;
    ctx.strokeRect(g.x, g.y, g.w, g.h);
    ctx.fillStyle = gateColor;
    ctx.fillRect(g.x + 8, g.y + 10, g.w - 16, g.h - 10);
    ctx.fillStyle = '#072219';
    ctx.fillRect(g.x + 14, g.y + 18, g.w - 28, g.h - 18);
    if (!exitOpen) {
      ctx.fillStyle = PALETTE.brass;
      ctx.fillRect(g.x + 14, g.y + 34, g.w - 28, 6);
      ctx.fillRect(g.x + 14, g.y + 54, g.w - 28, 6);
    }

    this.player.render(ctx);

    for (const pt of this.particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;

    ctx.restore();

    const uiData = {
      levelIndex: this.levelIndex,
      levelName: this.level.name,
      score: this.state === 'win' ? this.totalScore : this.score,
      totalCells: this.level.cells.length,
      delivered: this.conveyors.delivered,
      required: this.conveyors.required,
      lives: this.player.lives,
      time: this.time,
      rheostat: this.rheostat.value,
      nodeSettings: this.rheostat.coilNodes.map((n) => n.setting + 1),
      muted: !this.audio.enabled,
      bestScore: this.save.bestScore,
      bestTime: this.save.bestTime,
      unlockedLevel: this.save.unlockedLevel,
      difficulty: this.difficulty,
      themeName: (THEMES[this.themeIndex] || THEMES[0]).name,
    };

    this.ui.renderHUD(ctx, uiData, this.input.mouse);
    this.ui.renderScreen(ctx, this.state, uiData, this.input.mouse);
  }
}
