import { PALETTE } from '../constants.js';

// 0: LOW resistance (fast), 1: MED (medium), 2: HIGH (slow)
const SETTINGS = [
  { num: 1, label: 'FAST', bands: 1, mult: 1.6 },
  { num: 2, label: 'MED', bands: 2, mult: 1.0 },
  { num: 3, label: 'SLOW', bands: 3, mult: 0.45 },
];

// Ray-segment intersection: returns { t, x, y, nx, ny } or null
function raySegmentHit(ox, oy, dx, dy, x1, y1, x2, y2) {
  const vx = x2 - x1;
  const vy = y2 - y1;
  const denom = dx * vy - dy * vx;
  if (Math.abs(denom) < 1e-6) return null;
  const qpx = x1 - ox;
  const qpy = y1 - oy;
  const t = (qpx * vy - qpy * vx) / denom;
  const u = (qpx * dy - qpy * dx) / denom;
  if (t > 0.001 && u >= 0 && u <= 1) {
    const len = Math.hypot(vx, vy) || 1;
    let nx = -vy / len;
    let ny = vx / len;
    if (dx * nx + dy * ny > 0) {
      nx = -nx;
      ny = -ny;
    }
    return { t, x: ox + dx * t, y: oy + dy * t, nx, ny };
  }
  return null;
}

export class Rheostat {
  constructor(initial = 0.5) {
    this.value = Math.max(0, Math.min(1, initial)); // 0..1 global dial
    this.coilNodes = [];
    this.bumpers = [];
    this.pulses = []; // active projectile pulses
    this.aimAngle = -0.35;
    this.animTime = 0;
  }

  reset(val = 0.5) {
    this.value = Math.max(0, Math.min(1, val));
    this.pulses = [];
  }

  setCoilNodes(conveyors = [], channels = [], bumpers = []) {
    this.bumpers = bumpers || [];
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
    const speed = 520;
    this.pulses.push({
      x,
      y,
      vx: Math.cos(this.aimAngle) * speed,
      vy: Math.sin(this.aimAngle) * speed,
      bounces: 0,
      life: 2.2,
      fading: false,
      fade: 1,
    });
  }

  adjust(delta) {
    this.value = Math.max(0, Math.min(1, this.value + delta));
  }

  update(dt, input, playerOrigin = null, onToggle = null, onFade = null) {
    this.animTime += dt;

    // Aim with Q/E keys or mouse position
    if (input.isDown('KeyQ')) this.aimAngle -= 2.1 * dt;
    if (input.isDown('KeyE')) this.aimAngle += 2.1 * dt;
    if (playerOrigin && input.mouse && (input.mouse.x !== 0 || input.mouse.y !== 0)) {
      const mx = input.mouse.x + (playerOrigin.camX || 0);
      const my = input.mouse.y;
      if (Math.hypot(mx - playerOrigin.x, my - playerOrigin.y) > 8) {
        this.aimAngle = Math.atan2(my - playerOrigin.y, mx - playerOrigin.x);
      }
    }

    // Update projectile pulses with angled bumper reflection
    for (let i = this.pulses.length - 1; i >= 0; i--) {
      const p = this.pulses[i];
      if (p.fading) {
        p.fade -= dt * 3.5;
        if (p.fade <= 0) this.pulses.splice(i, 1);
        continue;
      }

      p.life -= dt;
      if (p.life <= 0) {
        this.pulses.splice(i, 1);
        continue;
      }

      const speed = Math.hypot(p.vx, p.vy) || 1;
      const dx = p.vx / speed;
      const dy = p.vy / speed;
      const stepDist = speed * dt;

      let bestHit = null;
      for (const b of this.bumpers) {
        const hit = raySegmentHit(p.x, p.y, dx, dy, b.x1, b.y1, b.x2, b.y2);
        if (hit && hit.t <= stepDist && (!bestHit || hit.t < bestHit.t)) {
          bestHit = hit;
        }
      }

      if (bestHit) {
        // Reflect direction: r = d - 2(d.n)n
        const dot = dx * bestHit.nx + dy * bestHit.ny;
        const rx = dx - 2 * dot * bestHit.nx;
        const ry = dy - 2 * dot * bestHit.ny;
        p.x = bestHit.x + rx * 2;
        p.y = bestHit.y + ry * 2;
        p.vx = rx * speed;
        p.vy = ry * speed;
        p.bounces += 1;
      } else {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }

      // Check coil node hits: only counts if bounces >= 1
      for (const node of this.coilNodes) {
        const d = Math.hypot(node.x - p.x, node.y - p.y);
        if (d <= 22) {
          if (p.bounces >= 1) {
            node.setting = (node.setting + 1) % SETTINGS.length;
            if (onToggle) onToggle(node.x, node.y, SETTINGS[node.setting].num);
            this.pulses.splice(i, 1);
          } else {
            // Direct hit fades out without toggling
            p.fading = true;
            if (onFade) onFade(p.x, p.y);
          }
          break;
        }
      }
    }
  }

  render(ctx, cameraX, viewWidth, playerOrigin = null) {
    // Draw angled bumper walls
    ctx.save();
    for (const b of this.bumpers) {
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(b.x1, b.y1);
      ctx.lineTo(b.x2, b.y2);
      ctx.stroke();

      ctx.strokeStyle = PALETTE.cell;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();

    // Draw short aim guide up to the first bounce
    if (playerOrigin) {
      const dx = Math.cos(this.aimAngle);
      const dy = Math.sin(this.aimAngle);
      let bestHit = null;
      const maxLen = 260;
      for (const b of this.bumpers) {
        const hit = raySegmentHit(playerOrigin.x, playerOrigin.y, dx, dy, b.x1, b.y1, b.x2, b.y2);
        if (hit && hit.t <= maxLen && (!bestHit || hit.t < bestHit.t)) {
          bestHit = hit;
        }
      }
      ctx.save();
      ctx.setLineDash([5, 6]);
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.5)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(playerOrigin.x, playerOrigin.y);
      if (bestHit) {
        ctx.lineTo(bestHit.x, bestHit.y);
        ctx.stroke();
        const dot = dx * bestHit.nx + dy * bestHit.ny;
        const rx = dx - 2 * dot * bestHit.nx;
        const ry = dy - 2 * dot * bestHit.ny;
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
        ctx.beginPath();
        ctx.moveTo(bestHit.x, bestHit.y);
        ctx.lineTo(bestHit.x + rx * 48, bestHit.y + ry * 48);
        ctx.stroke();
      } else {
        ctx.lineTo(playerOrigin.x + dx * maxLen, playerOrigin.y + dy * maxLen);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Render active pulses
    for (const p of this.pulses) {
      ctx.save();
      ctx.globalAlpha = p.fading ? Math.max(0, p.fade) : 1;
      ctx.fillStyle = p.bounces >= 1 ? PALETTE.goal : PALETTE.cell;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.bounces >= 1 ? 6 : 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#e0faff';
      ctx.lineWidth = 1.5;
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
