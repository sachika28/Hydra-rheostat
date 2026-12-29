import { PALETTE } from '../constants.js';

export class Conveyors {
  constructor(items = []) {
    this.items = items;
    this.phase = 0;
  }

  setItems(items = []) {
    this.items = items;
  }

  update(dt, multiplier = 1) {
    this.phase += dt * 80 * multiplier;
  }

  getPushVelocity(entity, multiplier = 1) {
    const footY = entity.y + entity.h;
    for (const c of this.items) {
      const withinX = entity.x + entity.w > c.x && entity.x < c.x + c.w;
      const onTop = Math.abs(footY - c.y) <= 4;
      if (withinX && onTop) {
        return c.speed * multiplier;
      }
    }
    return 0;
  }

  render(ctx, cameraX, viewWidth, multiplier = 1) {
    for (const c of this.items) {
      if (c.x + c.w < cameraX - 60 || c.x > cameraX + viewWidth + 60) continue;

      ctx.fillStyle = '#172b3a';
      ctx.fillRect(c.x, c.y, c.w, c.h);
      ctx.fillStyle = PALETTE.brass;
      ctx.fillRect(c.x, c.y, c.w, 4);
      ctx.fillRect(c.x, c.y + c.h - 4, c.w, 4);

      // Animated direction chevrons
      const dir = c.speed >= 0 ? 1 : -1;
      const spacing = 26;
      const shift = ((this.phase * dir) % spacing + spacing) % spacing;

      ctx.strokeStyle = multiplier > 1.2 ? PALETTE.cell : PALETTE.brass;
      ctx.lineWidth = 2;
      for (let x = c.x + shift - spacing; x < c.x + c.w + spacing; x += spacing) {
        const cx = Math.max(c.x + 6, Math.min(c.x + c.w - 6, x));
        if (cx <= c.x + 8 || cx >= c.x + c.w - 8) continue;
        ctx.beginPath();
        ctx.moveTo(cx - dir * 5, c.y + 6);
        ctx.lineTo(cx + dir * 4, c.y + c.h / 2);
        ctx.lineTo(cx - dir * 5, c.y + c.h - 6);
        ctx.stroke();
      }
    }
  }
}
