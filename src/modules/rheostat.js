import { PALETTE } from '../constants.js';

// 0: LOW resistance (fast), 1: MED (medium), 2: HIGH (slow)
const SETTINGS = [
  { num: 1, label: 'FAST', bands: 1, mult: 1.6 },
  { num: 2, label: 'MED', bands: 2, mult: 1.0 },
  { num: 3, label: 'SLOW', bands: 3, mult: 0.45 },
];

export class Rheostat {
  constructor(initial = 0.5) {
    this.value = Math.max(0, Math.min(1, initial)); // 0..1 global dial
    this.coilNodes = [];
    this.pulse = null; // { x, y, r, maxR, hitIds }
    this.animTime = 0;
  }

  reset(val = 0.5) {
    this.value = Math.max(0, Math.min(1, val));
    this.pulse = null;
  }

  setCoilNodes(conveyors = [], channels = []) {
    this.coilNodes = [];
    const list = channels.length > 0 ? channels : conveyors;
    list.forEach((item, idx) => {
      let x = 200 + idx * 180;
      let y = 320;
      if (item.points && item.points.length >= 2) {
        const mid = Math.floor(item.points.length / 2);
        x = item.points[mid].x;
        y = item.points[mid].y - 34;
      } else if (typeof item.x === 'number') {
        x = item.x + item.w / 2;
        y = item.y - 32;
      }
      this.coilNodes.push({
        id: idx,
        x,
        y,
        setting: idx % 3, // 0, 1, or 2
      });
    });
  }

  getNodeMultiplier(idx) {
    const node = this.coilNodes[idx];
    if (!node) return this.conveyorMultiplier;
    return SETTINGS[node.setting].mult;
  }

  triggerPulse(x, y) {
    this.pulse = { x, y, r: 10, maxR: 135, hitIds: new Set() };
  }

  adjust(delta) {
    this.value = Math.max(0, Math.min(1, this.value + delta));
  }

  update(dt, input, onToggle = null) {
    this.animTime += dt;
    if (input.isDown('KeyQ')) this.adjust(-0.75 * dt);
    if (input.isDown('KeyE')) this.adjust(0.75 * dt);

    if (this.pulse) {
      this.pulse.r += 420 * dt;
      for (const node of this.coilNodes) {
        if (this.pulse.hitIds.has(node.id)) continue;
        const d = Math.hypot(node.x - this.pulse.x, node.y - this.pulse.y);
        if (d <= this.pulse.r + 16) {
          this.pulse.hitIds.add(node.id);
          node.setting = (node.setting + 1) % SETTINGS.length;
          if (onToggle) onToggle(node.x, node.y, SETTINGS[node.setting].num);
        }
      }
      if (this.pulse.r >= this.pulse.maxR) {
        this.pulse = null;
      }
    }
  }

  render(ctx, cameraX, viewWidth) {
    // Render active pulse ring
    if (this.pulse) {
      const alpha = Math.max(0, 1 - this.pulse.r / this.pulse.maxR);
      ctx.save();
      ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(2)})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(this.pulse.x, this.pulse.y, this.pulse.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Render each coil node (non-color-dependent: coil bands + number + moving arrows)
    for (const node of this.coilNodes) {
      if (node.x < cameraX - 50 || node.x > cameraX + viewWidth + 50) continue;
      const cfg = SETTINGS[node.setting];

      ctx.save();
      ctx.translate(node.x, node.y);

      // Node housing
      ctx.fillStyle = '#0c2233';
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 2;
      ctx.fillRect(-16, -20, 32, 34);
      ctx.strokeRect(-16, -20, 32, 34);

      // Coil bands (1 = LOW/FAST, 2 = MED, 3 = HIGH/SLOW)
      for (let b = 0; b < 3; b++) {
        const by = -14 + b * 6;
        if (b < cfg.bands) {
          ctx.fillStyle = PALETTE.cell;
          ctx.fillRect(-11, by, 22, 3);
        } else {
          ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
          ctx.fillRect(-11, by, 22, 2);
        }
      }

      // Setting number (1, 2, or 3)
      ctx.fillStyle = PALETTE.text;
      ctx.font = '700 12px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(cfg.num), 0, 7);

      // Moving belt arrows below housing indicating speed
      const shift = ((this.animTime * 28 * cfg.mult) % 10);
      ctx.strokeStyle = PALETTE.cell;
      ctx.lineWidth = 1.5;
      for (let ax = -12; ax <= 4; ax += 8) {
        const px = ax + shift * 0.6;
        ctx.beginPath();
        ctx.moveTo(px - 2, 18);
        ctx.lineTo(px + 2, 21);
        ctx.lineTo(px - 2, 24);
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  get conveyorMultiplier() {
    return 0.4 + this.value * 1.4;
  }

  get hazardIntensity() {
    return 0.5 + this.value * 0.5;
  }
}
