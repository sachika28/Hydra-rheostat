import { VIRTUAL_WIDTH, VIRTUAL_HEIGHT, PALETTE } from '../constants.js';

export class UI {
  constructor() {
    this.buttons = [];
    this.hudButtons = [];
  }

  hitButton(mx, my) {
    for (const btn of this.hudButtons) {
      if (mx >= btn.x && mx <= btn.x + btn.w && my >= btn.y && my <= btn.y + btn.h) {
        return btn.action;
      }
    }
    for (const btn of this.buttons) {
      if (mx >= btn.x && mx <= btn.x + btn.w && my >= btn.y && my <= btn.y + btn.h) {
        return btn.action;
      }
    }
    return null;
  }

  _drawHeart(ctx, x, y, size, filled) {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    const s = size;
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(0, 0, -s, 0, -s, s * 0.38);
    ctx.bezierCurveTo(-s, s * 0.8, 0, s * 1.15, 0, s * 1.35);
    ctx.bezierCurveTo(0, s * 1.15, s, s * 0.8, s, s * 0.38);
    ctx.bezierCurveTo(s, 0, 0, 0, 0, s * 0.35);
    ctx.closePath();
    ctx.fillStyle = filled ? '#fb7185' : 'rgba(148, 163, 184, 0.28)';
    ctx.fill();
    ctx.strokeStyle = filled ? '#ffe4e6' : 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  renderHUD(ctx, data, mouse) {
    this.hudButtons = [];

    // Two-line top HUD bar strictly inside y: 0..64 safe zone
    ctx.fillStyle = 'rgba(6, 16, 26, 0.9)';
    ctx.fillRect(0, 0, VIRTUAL_WIDTH, 64);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 64);
    ctx.lineTo(VIRTUAL_WIDTH, 64);
    ctx.stroke();

    // Row 1: Level X/5, Hearts, Pods, Score, Time, Node Settings
    ctx.fillStyle = PALETTE.text;
    ctx.font = '600 12px "Segoe UI", system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';

    const podText = data.required > 0 ? `${Math.min(data.delivered, data.required)}/${data.required}` : '0/0';
    const nodeText = data.nodeSettings && data.nodeSettings.length
      ? data.nodeSettings.map((n, i) => `C${i + 1}:${n}`).join(' ')
      : '—';

    ctx.fillText(`LVL ${data.levelIndex + 1}/5`, 12, 20);
    for (let i = 0; i < 3; i++) {
      this._drawHeart(ctx, 88 + i * 20, 13, 6.5, i < data.lives);
    }
    ctx.fillText(`Pods ${podText}`, 152, 20);
    ctx.fillText(`Score ${data.score}`, 226, 20);
    ctx.fillText(`Time ${data.time.toFixed(1)}s`, 298, 20);
    ctx.fillStyle = PALETTE.brass;
    ctx.fillText(`Nodes ${nodeText}`, 382, 20);

    // Row 1 right: HUD control buttons
    const defs = [
      { label: 'Home', action: 'home', w: 48 },
      { label: 'Levels', action: 'levels', w: 50 },
      { label: 'Help', action: 'help', w: 42 },
      { label: 'Settings', action: 'settings', w: 58 },
      { label: data.muted ? 'Unmute' : 'Mute', action: 'mute', w: 52 },
      { label: 'Pause', action: 'pause', w: 48 },
      { label: 'Restart', action: 'restart', w: 54 },
    ];
    let bx = VIRTUAL_WIDTH - 10;
    for (let i = defs.length - 1; i >= 0; i--) {
      const d = defs[i];
      bx -= d.w;
      const by = 8;
      const bh = 22;
      const hovered = mouse && mouse.x >= bx && mouse.x <= bx + d.w && mouse.y >= by && mouse.y <= by + bh;
      this.hudButtons.push({ x: bx, y: by, w: d.w, h: bh, action: d.action });

      ctx.fillStyle = hovered ? PALETTE.cell : 'rgba(14, 41, 61, 0.9)';
      ctx.fillRect(bx, by, d.w, bh);
      ctx.strokeStyle = hovered ? '#e0faff' : 'rgba(56, 189, 248, 0.45)';
      ctx.lineWidth = 1;
      ctx.strokeRect(bx, by, d.w, bh);

      ctx.fillStyle = hovered ? '#06101a' : PALETTE.text;
      ctx.font = '600 10.5px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(d.label, bx + d.w / 2, by + bh / 2);
      bx -= 5;
    }

    // Row 2: Current Objective (wrapped onto second line, never cut off)
    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.muted;
    ctx.font = '500 11.5px "Segoe UI", system-ui, sans-serif';
    const objective =
      data.required > 0 && data.delivered < data.required
        ? `Objective: Bank a pulse (F / Click) off an angled bumper to tune coil nodes, avoid confluence collisions, and deliver ${data.required} pods (${data.delivered}/${data.required}).`
        : 'Objective: Exit gate is OPEN! Reach the green gate on the right to clear the sector.';
    ctx.fillText(objective, 12, 47);
  }

  renderScreen(ctx, state, data, mouse) {
    this.buttons = [];
    if (state === 'playing') return;

    ctx.fillStyle = 'rgba(5, 12, 20, 0.8)';
    ctx.fillRect(0, 64, VIRTUAL_WIDTH, VIRTUAL_HEIGHT - 64);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    let title = '';
    let subtitle = '';
    let btnLabel = '';
    let btnAction = '';
    let accent = PALETTE.cell;

    if (state === 'home') {
      ctx.fillStyle = PALETTE.cell;
      ctx.font = '700 42px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('HYDRA RHEOSTAT', VIRTUAL_WIDTH / 2, 134);

      ctx.fillStyle = PALETTE.text;
      ctx.font = '500 14px "Segoe UI", system-ui, sans-serif';
      ctx.fillText(
        'Bank pulses off angled bumpers to tune conveyor coil nodes, prevent pod collisions, and unlock the aqueduct gates.',
        VIRTUAL_WIDTH / 2,
        172
      );

      // Difficulty selector (Easy / Normal / Hard)
      const diffs = ['easy', 'normal', 'hard'];
      const diffW = 92;
      const diffGap = 10;
      const totalDiffW = diffs.length * diffW + (diffs.length - 1) * diffGap;
      let dx = VIRTUAL_WIDTH / 2 - totalDiffW / 2;
      const dy = 208;
      for (const df of diffs) {
        const active = data.difficulty === df;
        const hovered = mouse.x >= dx && mouse.x <= dx + diffW && mouse.y >= dy && mouse.y <= dy + 32;
        this.buttons.push({ x: dx, y: dy, w: diffW, h: 32, action: `diff_${df}` });
        ctx.fillStyle = active ? PALETTE.brass : hovered ? 'rgba(34, 211, 238, 0.25)' : 'rgba(14, 41, 61, 0.9)';
        ctx.fillRect(dx, dy, diffW, 32);
        ctx.strokeStyle = active ? '#fff' : PALETTE.brass;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(dx, dy, diffW, 32);
        ctx.fillStyle = active ? '#06101a' : PALETTE.text;
        ctx.font = '700 12px "Segoe UI", system-ui, sans-serif';
        ctx.fillText(df.toUpperCase(), dx + diffW / 2, dy + 16);
        dx += diffW + diffGap;
      }

      // Main action buttons
      const mainBtns = [
        { label: 'START', action: 'start', accent: PALETTE.goal },
        { label: 'CHOOSE LEVELS', action: 'levels', accent: PALETTE.cell },
        { label: 'HIGH SCORE', action: 'highscores', accent: PALETTE.brass },
        { label: 'HELP', action: 'help', accent: PALETTE.cell },
      ];
      const bw = 180;
      const bh = 38;
      let rowY = 266;
      for (let i = 0; i < mainBtns.length; i++) {
        const mb = mainBtns[i];
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = VIRTUAL_WIDTH / 2 + (col === 0 ? -bw - 10 : 10);
        const y = rowY + row * (bh + 14);
        const hovered = mouse.x >= x && mouse.x <= x + bw && mouse.y >= y && mouse.y <= y + bh;
        this.buttons.push({ x, y, w: bw, h: bh, action: mb.action });
        ctx.fillStyle = hovered ? mb.accent : 'rgba(14, 41, 61, 0.95)';
        ctx.fillRect(x, y, bw, bh);
        ctx.strokeStyle = mb.accent;
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, bw, bh);
        ctx.fillStyle = hovered ? '#06101a' : PALETTE.text;
        ctx.font = '700 13px "Segoe UI", system-ui, sans-serif';
        ctx.fillText(mb.label, x + bw / 2, y + bh / 2);
      }

      ctx.fillStyle = PALETTE.muted;
      ctx.font = '500 12px "Segoe UI", system-ui, sans-serif';
      ctx.fillText(
        'Controls: A/D or Arrows Move · W/Up/Space Jump · Mouse or Q/E Aim · Click/F Pulse · P Pause · R Restart',
        VIRTUAL_WIDTH / 2,
        406
      );
      ctx.textAlign = 'left';
      return;
    }

    if (state === 'levels') {
      ctx.fillStyle = PALETTE.cell;
      ctx.font = '700 32px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('CHOOSE LEVEL', VIRTUAL_WIDTH / 2, 134);

      const unlocked = data.unlockedLevel || 0;
      const cw = 136;
      const ch = 82;
      const gap = 14;
      const totalW = 5 * cw + 4 * gap;
      let cx = VIRTUAL_WIDTH / 2 - totalW / 2;
      const cy = 186;
      for (let i = 0; i < 5; i++) {
        const isUnlocked = i <= unlocked;
        const hovered = isUnlocked && mouse.x >= cx && mouse.x <= cx + cw && mouse.y >= cy && mouse.y <= cy + ch;
        if (isUnlocked) {
          this.buttons.push({ x: cx, y: cy, w: cw, h: ch, action: `select_lvl_${i}` });
        }
        ctx.fillStyle = isUnlocked
          ? hovered
            ? PALETTE.cell
            : 'rgba(14, 41, 61, 0.95)'
          : 'rgba(15, 23, 42, 0.7)';
        ctx.fillRect(cx, cy, cw, ch);
        ctx.strokeStyle = isUnlocked ? PALETTE.cell : 'rgba(148, 163, 184, 0.3)';
        ctx.lineWidth = 2;
        ctx.strokeRect(cx, cy, cw, ch);

        ctx.fillStyle = hovered ? '#06101a' : isUnlocked ? PALETTE.text : PALETTE.muted;
        ctx.font = '700 16px "Segoe UI", system-ui, sans-serif';
        ctx.fillText(`SECTOR 0${i + 1}`, cx + cw / 2, cy + 30);
        ctx.font = '600 11px "Segoe UI", system-ui, sans-serif';
        ctx.fillText(isUnlocked ? 'PLAY / REPLAY' : 'LOCKED', cx + cw / 2, cy + 56);
        cx += cw + gap;
      }

      const bx = VIRTUAL_WIDTH / 2 - 90;
      const by = 312;
      const hovBack = mouse.x >= bx && mouse.x <= bx + 180 && mouse.y >= by && mouse.y <= by + 40;
      this.buttons.push({ x: bx, y: by, w: 180, h: 40, action: 'home' });
      ctx.fillStyle = hovBack ? PALETTE.cell : 'rgba(14, 41, 61, 0.95)';
      ctx.fillRect(bx, by, 180, 40);
      ctx.strokeStyle = PALETTE.cell;
      ctx.strokeRect(bx, by, 180, 40);
      ctx.fillStyle = hovBack ? '#06101a' : PALETTE.text;
      ctx.font = '700 14px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('BACK', VIRTUAL_WIDTH / 2, by + 20);
      ctx.textAlign = 'left';
      return;
    }

    if (state === 'highscores') {
      title = 'HIGH SCORES';
      subtitle = `Best Score: ${data.bestScore} · Best Time: ${data.bestTime !== null ? `${data.bestTime.toFixed(1)}s` : '—'} · Unlocked: ${(data.unlockedLevel || 0) + 1}/5`;
      btnLabel = 'BACK';
      btnAction = 'home';
      accent = PALETTE.brass;
    } else if (state === 'paused') {
      title = 'PAUSED';
      subtitle = 'Press P / ESC to resume or click below';
      btnLabel = 'RESUME';
      btnAction = 'resume';
    } else if (state === 'help') {
      title = 'HELP & CONTROLS';
      subtitle = 'Move: A/D or Arrows · Jump: W/Up/Space · Aim: Mouse or Q/E · Pulse: Click/F · Restart: R';
      btnLabel = 'CLOSE';
      btnAction = 'home';
    } else if (state === 'settings') {
      title = 'SETTINGS';
      subtitle = `Audio: ${data.muted ? 'MUTED' : 'ON'} · Theme: ${data.themeName || 'DELTA'} · Click below to cycle theme`;
      btnLabel = `THEME: ${data.themeName || 'DELTA'}`;
      btnAction = 'cycle_theme';
    } else if (state === 'level_complete') {
      title = 'LEVEL COMPLETE';
      subtitle = `Score: ${data.score} · Time: ${data.time.toFixed(1)}s`;
      btnLabel = 'NEXT LEVEL';
      btnAction = 'next_level';
      accent = PALETTE.goal;
    } else if (state === 'win') {
      title = 'GRAND DELTA CLEARED';
      subtitle = `Score: ${data.score} · Time: ${data.time.toFixed(1)}s · Hearts Left: ${data.lives}/3`;
      btnLabel = 'REPLAY';
      btnAction = 'restart';
      accent = PALETTE.goal;
    } else if (state === 'lose') {
      title = 'SYSTEM FAILURE';
      subtitle = 'Out of lives — conduit breached';
      btnLabel = 'RETRY';
      btnAction = 'restart';
      accent = PALETTE.hazard;
    }

    ctx.fillStyle = accent;
    ctx.font = '700 40px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(title, VIRTUAL_WIDTH / 2, VIRTUAL_HEIGHT / 2 - 42);

    ctx.fillStyle = PALETTE.text;
    ctx.font = '500 15px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(subtitle, VIRTUAL_WIDTH / 2, VIRTUAL_HEIGHT / 2 + 4);

    const bw = 200;
    const bh = 44;
    const bx = VIRTUAL_WIDTH / 2 - bw / 2;
    const by = VIRTUAL_HEIGHT / 2 + 38;
    const hovered = mouse.x >= bx && mouse.x <= bx + bw && mouse.y >= by && mouse.y <= by + bh;

    this.buttons.push({ x: bx, y: by, w: bw, h: bh, action: btnAction });

    ctx.fillStyle = hovered ? accent : 'rgba(14, 41, 61, 0.95)';
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, by, bw, bh);

    ctx.fillStyle = hovered ? '#06101a' : PALETTE.text;
    ctx.font = '700 15px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(btnLabel, VIRTUAL_WIDTH / 2, by + bh / 2);

    ctx.textAlign = 'left';
  }
}
