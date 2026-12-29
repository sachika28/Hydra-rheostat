import { PALETTE } from '../constants.js';

export class Hazards {
  constructor(items = []) {
    this.items = items;
    this.pulse = 0;
  }

  setItems(items = []) {
    this.items = items;
  }

  update(dt, intensity = 1) {
    this.pulse += dt * 4.5 * intensity;
  }

  hits(rect) {
    for (const h of this.items) {
      if (
        rect.x < h.x + h.w &&
        rect.x + rect.w > h.x &&
        rect.y < h.y + h.h &&
        rect.y + rect.h > h.y
      ) {
        return true;
      }
    }
    return false;
  }

  render(ctx, cameraX, viewWidth) {
    const glowAlpha = 0.25 + (Math.sin(this.pulse) * 0.5 + 0.5) * 0.2;
    for (const h of this.items) {
      if (h.x + h.w < cameraX - 60 || h.x > cameraX + viewWidth + 60) continue;

      if (h.h >= 60) {
        // Aqueduct water basin
        ctx.fillStyle = `rgba(14, 165, 233, ${glowAlpha.toFixed(2)})`;
        ctx.fillRect(h.x, h.y - 6, h.w, h.h + 6);
        ctx.fillStyle = '#0369a1';
        ctx.fillRect(h.x, h.y, h.w, h.h);
        ctx.fillStyle = '#38bdf8';
        for (let sx = h.x; sx < h.x + h.w; sx += 28) {
          const wave = Math.sin(this.pulse + sx * 0.04) * 3;
          ctx.fillRect(sx, h.y + wave, 16, 4);
        }
      } else {
        // Energized steam/arc hazard on deck
        ctx.fillStyle = `rgba(255, 82, 82, ${glowAlpha.toFixed(2)})`;
        ctx.fillRect(h.x, h.y - 7, h.w, h.h + 7);
        ctx.fillStyle = PALETTE.hazard;
        ctx.fillRect(h.x, h.y, h.w, h.h);

        ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
        for (let sx = h.x; sx < h.x + h.w; sx += 24) {
          ctx.fillRect(sx, h.y, 10, 6);
        }
      }
    }
  }
}
