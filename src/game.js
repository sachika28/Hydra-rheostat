import { VIRTUAL_WIDTH, VIRTUAL_HEIGHT, PALETTE } from './constants.js';
import { Input } from './input.js';
import { AudioEngine } from './audio.js';
import { createLevel } from './level.js';
import { Player } from './player.js';

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.input = new Input();
    this.audio = new AudioEngine();
    this.level = createLevel();
    this.player = new Player(this.level.spawn.x, this.level.spawn.y);

    this.state = 'title'; // title | playing | paused | won
    this.score = 0;
    this.totalCells = this.level.cells.length;
    this.deaths = 0;
    this.time = 0;
    this.cameraX = 0;
    this.particles = [];

    this._raf = null;
    this._lastTime = 0;
    this._loop = this._loop.bind(this);
  }

  start() {
    this.input.attach();
    this._lastTime = performance.now();
    this._raf = requestAnimationFrame(this._loop);
  }

  destroy() {
    if (this._raf !== null) cancelAnimationFrame(this._raf);
    this.input.detach();
  }

  resetLevel(full = true) {
    if (full) {
      this.level = createLevel();
      this.score = 0;
      this.totalCells = this.level.cells.length;
      this.time = 0;
      this.deaths = 0;
    }
    this.player.reset(this.level.spawn.x, this.level.spawn.y);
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

  _loop(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - this._lastTime) / 1000));
    this._lastTime = now;

    this.update(dt);
    this.render();
    this.input.endFrame();

    this._raf = requestAnimationFrame(this._loop);
  }

  update(dt) {
    if (this.state === 'title') {
      if (this.input.wasPressed('Space', 'Enter')) {
        this.audio.unlock();
        this.state = 'playing';
      }
      return;
    }

    if (this.input.wasPressed('KeyP', 'Escape') && (this.state === 'playing' || this.state === 'paused')) {
      this.state = this.state === 'playing' ? 'paused' : 'playing';
      return;
    }

    if (this.input.wasPressed('KeyR')) {
      this.audio.unlock();
      this.resetLevel(true);
      this.state = 'playing';
      return;
    }

    if (this.state !== 'playing') {
      if (this.state === 'won' && this.input.wasPressed('Space', 'Enter')) {
        this.resetLevel(true);
        this.state = 'playing';
      }
      return;
    }

    this.time += dt;
    this.player.update(dt, this.input, this.level.platforms, this.audio, (x, y, c) =>
      this._spawnDust(x, y, c)
    );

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
        this.audio.collect();
        this._spawnDust(cell.x, cell.y, 10, PALETTE.cell);
      }
    }

    // Hazards & pit check
    let hitHazard = this.player.y > this.level.height + 40;
    if (!hitHazard) {
      for (const h of this.level.hazards) {
        if (
          this.player.x < h.x + h.w &&
          this.player.x + this.player.w > h.x &&
          this.player.y < h.y + h.h &&
          this.player.y + this.player.h > h.y
        ) {
          hitHazard = true;
          break;
        }
      }
    }

    if (hitHazard) {
      this.deaths += 1;
      this.audio.hurt();
      this._spawnDust(px, py, 14, PALETTE.hazard);
      this.player.reset(this.level.spawn.x, this.level.spawn.y);
      this.cameraX = 0;
    }

    // Goal check
    const g = this.level.goal;
    if (
      this.player.x < g.x + g.w &&
      this.player.x + this.player.w > g.x &&
      this.player.y < g.y + g.h &&
      this.player.y + this.player.h > g.y
    ) {
      this.state = 'won';
      this.audio.win();
      this._spawnDust(g.x + g.w / 2, g.y + g.h / 2, 20, PALETTE.goal);
    }

    // Update particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += 320 * dt;
      pt.life -= dt;
      if (pt.life <= 0) this.particles.splice(i, 1);
    }

    // Smooth camera follow
    const targetX = this.player.x + this.player.w / 2 - VIRTUAL_WIDTH * 0.4;
    const maxCam = Math.max(0, this.level.width - VIRTUAL_WIDTH);
    const clampedTarget = Math.max(0, Math.min(maxCam, targetX));
    this.cameraX += (clampedTarget - this.cameraX) * Math.min(1, dt * 8);
  }

  render() {
    const ctx = this.ctx;
    ctx.save();

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, 0, VIRTUAL_HEIGHT);
    grad.addColorStop(0, PALETTE.skyTop);
    grad.addColorStop(1, PALETTE.skyBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, VIRTUAL_WIDTH, VIRTUAL_HEIGHT);

    // Parallax blueprint grid
    ctx.strokeStyle = PALETTE.gridLine;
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

    // World space
    ctx.save();
    ctx.translate(-Math.round(this.cameraX), 0);

    // Hazards (energized coolant / arc trench)
    for (const h of this.level.hazards) {
      ctx.fillStyle = PALETTE.hazardGlow;
      ctx.fillRect(h.x, h.y - 6, h.w, h.h + 6);
      ctx.fillStyle = PALETTE.hazard;
      ctx.fillRect(h.x, h.y, h.w, h.h);
      // Warning stripes
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      for (let sx = h.x; sx < h.x + h.w; sx += 24) {
        ctx.fillRect(sx, h.y, 10, 6);
      }
    }

    // Platforms
    for (const p of this.level.platforms) {
      if (p.x + p.w < this.cameraX - 60 || p.x > this.cameraX + VIRTUAL_WIDTH + 60) continue;
      ctx.fillStyle = PALETTE.platformFill;
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.fillStyle = PALETTE.platformTop;
      ctx.fillRect(p.x, p.y, p.w, 5);
      ctx.strokeStyle = PALETTE.platformEdge;
      ctx.lineWidth = 2;
      ctx.strokeRect(p.x + 1, p.y + 1, p.w - 2, p.h - 2);
      // Brass rivets
      ctx.fillStyle = PALETTE.brass;
      for (let rx = p.x + 16; rx < p.x + p.w - 12; rx += 48) {
        ctx.fillRect(rx, p.y + 11, 5, 5);
      }
    }

    // Energy cells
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

    // Exit gate
    const g = this.level.goal;
    ctx.fillStyle = 'rgba(52, 211, 153, 0.18)';
    ctx.fillRect(g.x - 6, g.y - 6, g.w + 12, g.h + 6);
    ctx.strokeStyle = PALETTE.goal;
    ctx.lineWidth = 3;
    ctx.strokeRect(g.x, g.y, g.w, g.h);
    ctx.fillStyle = PALETTE.goal;
    ctx.fillRect(g.x + 8, g.y + 10, g.w - 16, g.h - 10);
    ctx.fillStyle = '#072219';
    ctx.fillRect(g.x + 14, g.y + 18, g.w - 28, g.h - 18);

    // Player
    const pl = this.player;
    ctx.fillStyle = PALETTE.playerDark;
    ctx.fillRect(pl.x, pl.y + 6, pl.w, pl.h - 6);
    ctx.fillStyle = PALETTE.playerBody;
    ctx.fillRect(pl.x + 2, pl.y + 8, pl.w - 4, pl.h - 12);
    // Helmet / visor
    ctx.fillStyle = PALETTE.playerBody;
    ctx.fillRect(pl.x + 3, pl.y, pl.w - 6, 12);
    const visorX = pl.facing >= 0 ? pl.x + pl.w - 13 : pl.x + 3;
    ctx.fillStyle = PALETTE.playerVisor;
    ctx.fillRect(visorX, pl.y + 3, 10, 6);
    // Feet stride
    const stride = Math.sin(pl.runAnim) * 4;
    ctx.fillStyle = PALETTE.brassDark;
    ctx.fillRect(pl.x + 4 + stride, pl.y + pl.h - 6, 8, 6);
    ctx.fillRect(pl.x + pl.w - 12 - stride, pl.y + pl.h - 6, 8, 6);

    // Particles
    for (const pt of this.particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;

    ctx.restore();

    // HUD
    this._renderHUD(ctx);

    if (this.state === 'title') {
      this._renderOverlay(
        ctx,
        'HYDRA RHEOSTAT',
        'G0553 · Sector 01 — Intake Conduit',
        'Press ENTER or SPACE to Start · A/D or Arrows Move · W/Up/Space Jump · R Restart'
      );
    } else if (this.state === 'paused') {
      this._renderOverlay(ctx, 'PAUSED', 'Conduit Hold Active', 'Press P or ESC to Resume');
    } else if (this.state === 'won') {
      this._renderOverlay(
        ctx,
        'SECTOR CLEARED',
        `Cells: ${this.score}/${this.totalCells} · Time: ${this.time.toFixed(1)}s · Resets: ${this.deaths}`,
        'Press ENTER or SPACE to Replay'
      );
    }

    ctx.restore();
  }

  _renderHUD(ctx) {
    ctx.fillStyle = 'rgba(6, 16, 26, 0.72)';
    ctx.fillRect(14, 14, 290, 40);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(14, 14, 290, 40);

    ctx.fillStyle = PALETTE.text;
    ctx.font = '600 14px "Segoe UI", system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(`G0553  |  Cells ${this.score}/${this.totalCells}  |  ${this.time.toFixed(1)}s`, 26, 34);
  }

  _renderOverlay(ctx, title, subtitle, hint) {
    ctx.fillStyle = 'rgba(5, 12, 20, 0.72)';
    ctx.fillRect(0, 0, VIRTUAL_WIDTH, VIRTUAL_HEIGHT);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = PALETTE.cell;
    ctx.font = '700 44px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(title, VIRTUAL_WIDTH / 2, VIRTUAL_HEIGHT / 2 - 36);

    ctx.fillStyle = PALETTE.text;
    ctx.font = '500 18px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(subtitle, VIRTUAL_WIDTH / 2, VIRTUAL_HEIGHT / 2 + 12);

    ctx.fillStyle = PALETTE.muted;
    ctx.font = '400 14px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(hint, VIRTUAL_WIDTH / 2, VIRTUAL_HEIGHT / 2 + 52);

    ctx.textAlign = 'left';
  }
}
