import { PALETTE } from '../constants.js';

export class Conveyors {
  constructor(items = []) {
    this.items = items;
    this.phase = 0;
    this.pods = [];
    this.channels = [];
    this.delivered = 0;
    this.required = 4;
  }

  setItems(items = [], channels = [], requiredPods = 4) {
    this.items = items;
    this.channels = channels || [];
    this.delivered = 0;
    this.required = requiredPods;
    this._resetPods();
  }

  _resetPods() {
    this.pods = [];
    this.channels.forEach((ch, chIdx) => {
      const count = ch.podCount || 1;
      for (let i = 0; i < count; i++) {
        this.pods.push({
          channelIndex: chIdx,
          progress: (i * 0.45) % 0.9,
          speed: ch.speed || 0.18,
          x: ch.points[0].x,
          y: ch.points[0].y,
          respawnCooldown: 0,
        });
      }
    });
  }

  _pointOnChannel(pts, t) {
    const segLengths = [];
    let totalLen = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const len = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
      segLengths.push(len);
      totalLen += len;
    }
    let dist = Math.max(0, Math.min(1, t)) * totalLen;
    for (let i = 0; i < segLengths.length; i++) {
      if (dist <= segLengths[i] || i === segLengths.length - 1) {
        const frac = segLengths[i] > 0 ? dist / segLengths[i] : 0;
        return {
          x: pts[i].x + (pts[i + 1].x - pts[i].x) * frac,
          y: pts[i].y + (pts[i + 1].y - pts[i].y) * frac,
        };
      }
      dist -= segLengths[i];
    }
    return { x: pts[0].x, y: pts[0].y };
  }

  update(dt, multiplier = 1, onCollide = null, onDeliver = null, nodeMultFn = null) {
    this.phase += dt * 80 * multiplier;

    // Move active cargo pods along fixed routes
    for (const pod of this.pods) {
      if (pod.respawnCooldown > 0) {
        pod.respawnCooldown -= dt;
        continue;
      }
      const ch = this.channels[pod.channelIndex];
      if (!ch || !ch.points || ch.points.length < 2) continue;
      const routeMult = nodeMultFn ? nodeMultFn(pod.channelIndex) : multiplier;
      pod.progress += pod.speed * routeMult * dt;
      if (pod.progress >= 1) {
        pod.progress = 0;
        this.delivered += 1;
        if (onDeliver) onDeliver(pod.x, pod.y);
      }
      const pos = this._pointOnChannel(ch.points, pod.progress);
      pod.x = pos.x;
      pod.y = pos.y;
    }

    // Check confluence collisions between pods on different routes
    for (let i = 0; i < this.pods.length; i++) {
      const a = this.pods[i];
      if (a.respawnCooldown > 0) continue;
      for (let j = i + 1; j < this.pods.length; j++) {
        const b = this.pods[j];
        if (b.respawnCooldown > 0 || a.channelIndex === b.channelIndex) continue;
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 18) {
          const cx = (a.x + b.x) / 2;
          const cy = (a.y + b.y) / 2;
          a.progress = 0;
          b.progress = 0.25;
          a.respawnCooldown = 0.8;
          b.respawnCooldown = 0.8;
          if (onCollide) onCollide(cx, cy);
        }
      }
    }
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

  renderChannels(ctx, channels = [], nodes = [], time = 0, multiplier = 1) {
    // Draw branching & merging conveyor guide channels
    for (const ch of channels) {
      const pts = ch.points;
      if (!pts || pts.length < 2) continue;

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Outer channel rail
      ctx.strokeStyle = 'rgba(15, 35, 49, 0.9)';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.stroke();

      // Animated dashed flow indicator
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 10]);
      ctx.lineDashOffset = -time * 42 * multiplier;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw active simulated cargo pods
    for (const pod of this.pods) {
      if (pod.respawnCooldown > 0) continue;
      ctx.save();
      ctx.fillStyle = PALETTE.brass;
      ctx.fillRect(pod.x - 8, pod.y - 6, 16, 12);
      ctx.strokeStyle = PALETTE.cell;
      ctx.lineWidth = 1.8;
      ctx.strokeRect(pod.x - 8, pod.y - 6, 16, 12);
      ctx.fillStyle = PALETTE.cellCore;
      ctx.fillRect(pod.x - 2, pod.y - 2, 4, 4);
      ctx.restore();
    }

      ctx.restore();
    }

    // Draw splitter / merger nodes
    for (const n of nodes) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(n.x, n.y, 11, 0, Math.PI * 2);
      ctx.fillStyle = '#0c2233';
      ctx.fill();
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = PALETTE.cell;
      ctx.beginPath();
      ctx.arc(n.x, n.y, 4, 0, Math.PI * 2);
      ctx.fill();

      if (n.label) {
        ctx.fillStyle = PALETTE.muted;
        ctx.font = '600 9px "Segoe UI", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(n.label, n.x, n.y - 15);
      }
      ctx.restore();
    }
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
