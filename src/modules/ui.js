import { VIRTUAL_WIDTH, VIRTUAL_HEIGHT, PALETTE } from '../constants.js';

export class UI {
  constructor() {
    this.buttons = [];
  }

  hitButton(mx, my) {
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

  renderHUD(ctx, data) {
    ctx.fillStyle = 'rgba(6, 16, 26, 0.78)';
    ctx.fillRect(14, 14, 495, 42);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(14, 14, 495, 42);

    ctx.fillStyle = PALETTE.text;
    ctx.font = '600 13px "Segoe UI", system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    const podText = data.required > 0 ? ` · Pods ${Math.min(data.delivered, data.required)}/${data.required}` : '';
    ctx.fillText(
      `G0553 · L${data.levelIndex + 1} · Cells ${data.score}/${data.totalCells}${podText} · ${data.time.toFixed(1)}s`,
      26,
      35
    );

    // Hearts
    const maxLives = 3;
    for (let i = 0; i < maxLives; i++) {
      this._drawHeart(ctx, 424 + i * 26, 27, 8, i < data.lives);
    }

    // Rheostat dial bar (top right)
    const barX = VIRTUAL_WIDTH - 196;
    const barY = 14;
    ctx.fillStyle = 'rgba(6, 16, 26, 0.78)';
    ctx.fillRect(barX, barY, 182, 42);
    ctx.strokeStyle = 'rgba(212, 161, 79, 0.5)';
    ctx.strokeRect(barX, barY, 182, 42);

    ctx.fillStyle = PALETTE.brass;
    ctx.font = '600 11px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(`RHEOSTAT (Q/E)  ${Math.round(data.rheostat * 100)}%`, barX + 12, barY + 14);
    ctx.fillStyle = '#0f2331';
    ctx.fillRect(barX + 12, barY + 25, 158, 9);
    ctx.fillStyle = PALETTE.cell;
    ctx.fillRect(barX + 12, barY + 25, 158 * data.rheostat, 9);
  }

  renderScreen(ctx, state, data, mouse) {
    this.buttons = [];
    if (state === 'playing') return;

    ctx.fillStyle = 'rgba(5, 12, 20, 0.78)';
    ctx.fillRect(0, 0, VIRTUAL_WIDTH, VIRTUAL_HEIGHT);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    let title = '';
    let subtitle = '';
    let btnLabel = '';
    let btnAction = '';
    let accent = PALETTE.cell;

    if (state === 'home') {
      title = 'HYDRA RHEOSTAT';
      subtitle = `G0553 · ${data.levelName} · Best Cells: ${data.bestScore}`;
      btnLabel = 'PLAY';
      btnAction = 'start';
    } else if (state === 'paused') {
      title = 'PAUSED';
      subtitle = 'Press P / ESC to resume or click below';
      btnLabel = 'RESUME';
      btnAction = 'resume';
    } else if (state === 'level_complete') {
      title = 'LEVEL COMPLETE';
      subtitle = `Cells: ${data.score}/${data.totalCells} · Time: ${data.time.toFixed(1)}s`;
      btnLabel = 'NEXT LEVEL';
      btnAction = 'next_level';
      accent = PALETTE.goal;
    } else if (state === 'win') {
      title = 'VICTORY';
      subtitle = `All sectors cleared! Score: ${data.score} · Time: ${data.time.toFixed(1)}s`;
      btnLabel = 'PLAY AGAIN';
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
    ctx.font = '700 44px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(title, VIRTUAL_WIDTH / 2, VIRTUAL_HEIGHT / 2 - 58);

    ctx.fillStyle = PALETTE.text;
    ctx.font = '500 17px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(subtitle, VIRTUAL_WIDTH / 2, VIRTUAL_HEIGHT / 2 - 12);

    const bw = 200;
    const bh = 46;
    const bx = VIRTUAL_WIDTH / 2 - bw / 2;
    const by = VIRTUAL_HEIGHT / 2 + 24;
    const hovered = mouse.x >= bx && mouse.x <= bx + bw && mouse.y >= by && mouse.y <= by + bh;

    this.buttons.push({ x: bx, y: by, w: bw, h: bh, action: btnAction });

    ctx.fillStyle = hovered ? accent : 'rgba(14, 41, 61, 0.95)';
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, by, bw, bh);

    ctx.fillStyle = hovered ? '#06101a' : PALETTE.text;
    ctx.font = '700 16px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(btnLabel, VIRTUAL_WIDTH / 2, by + bh / 2);

    ctx.fillStyle = PALETTE.muted;
    ctx.font = '400 13px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(
      'Move: A/D or Arrows · Jump: W/Up/Space · Rheostat: Q/E · Pause: P/Esc · Restart: R',
      VIRTUAL_WIDTH / 2,
      VIRTUAL_HEIGHT / 2 + 98
    );

    ctx.textAlign = 'left';
  }
}
