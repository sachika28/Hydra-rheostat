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
      title = 'HYDRA RHEOSTAT';
      subtitle = `G0553 · ${data.levelName} · Best Score: ${data.bestScore}`;
      btnLabel = 'PLAY';
      btnAction = 'start';
    } else if (state === 'paused') {
      title = 'PAUSED';
      subtitle = 'Press P / ESC to resume or click below';
      btnLabel = 'RESUME';
      btnAction = 'resume';
    } else if (state === 'help') {
      title = 'HELP & CONTROLS';
      subtitle = 'Move: A/D or Arrows · Jump: W/Up/Space · Aim: Mouse or Q/E · Pulse: Click/F · Restart: R';
      btnLabel = 'CLOSE';
      btnAction = 'resume';
    } else if (state === 'levels') {
      title = 'SECTORS';
      subtitle = `Current: Level ${data.levelIndex + 1} of 5 · More sectors unlock as you advance`;
      btnLabel = 'BACK';
      btnAction = 'resume';
    } else if (state === 'settings') {
      title = 'SETTINGS';
      subtitle = `Audio: ${data.muted ? 'MUTED' : 'ON'} · Use the HUD Mute button to toggle`;
      btnLabel = 'CLOSE';
      btnAction = 'resume';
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
