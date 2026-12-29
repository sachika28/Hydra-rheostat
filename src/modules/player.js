import { PHYSICS, PALETTE } from '../constants.js';

function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export class Player {
  constructor(x, y) {
    this.w = 28;
    this.h = 40;
    this.maxLives = 3;
    this.lives = this.maxLives;
    this.reset(x, y, true);
  }

  reset(x, y, resetLives = false) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.facing = 1;
    this.grounded = false;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.runAnim = 0;
    this.scaleX = 1;
    this.scaleY = 1;
    if (resetLives) this.lives = this.maxLives;
  }

  update(dt, input, solids, conveyorPush, audio, spawnDust) {
    const left = input.isDown('ArrowLeft', 'KeyA');
    const right = input.isDown('ArrowRight', 'KeyD');
    const jumpPressed = input.wasPressed('Space', 'ArrowUp', 'KeyW');
    const jumpHeld = input.isDown('Space', 'ArrowUp', 'KeyW');

    if (jumpPressed) {
      this.jumpBufferTimer = PHYSICS.jumpBufferTime;
    } else {
      this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);
    }

    if (this.grounded) {
      this.coyoteTimer = PHYSICS.coyoteTime;
    } else {
      this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    }

    const dir = (right ? 1 : 0) - (left ? 1 : 0);
    const accel = this.grounded ? PHYSICS.groundAccel : PHYSICS.airAccel;
    const decel = this.grounded ? PHYSICS.groundDecel : PHYSICS.airDecel;

    if (dir !== 0) {
      this.vx += dir * accel * dt;
      this.vx = Math.max(-PHYSICS.moveSpeed, Math.min(PHYSICS.moveSpeed, this.vx));
      this.facing = dir;
    } else {
      const step = decel * dt;
      if (Math.abs(this.vx) <= step) this.vx = 0;
      else this.vx -= Math.sign(this.vx) * step;
    }

    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
      this.vy = PHYSICS.jumpVelocity;
      this.grounded = false;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
      this.scaleX = 0.84;
      this.scaleY = 1.18;
      audio.jump();
      spawnDust(this.x + this.w / 2, this.y + this.h, 6);
    }

    if (!jumpHeld && this.vy < -180) {
      this.vy += PHYSICS.gravity * (1 - PHYSICS.jumpCutMultiplier) * dt;
    }

    this.vy = Math.min(PHYSICS.maxFallSpeed, this.vy + PHYSICS.gravity * dt);

    // Horizontal move including conveyor push
    this.x += (this.vx + conveyorPush) * dt;
    for (const p of solids) {
      if (overlaps(this, p)) {
        if (this.vx + conveyorPush > 0) this.x = p.x - this.w;
        else if (this.vx + conveyorPush < 0) this.x = p.x + p.w;
        this.vx = 0;
      }
    }

    const wasGrounded = this.grounded;
    this.grounded = false;
    this.y += this.vy * dt;
    for (const p of solids) {
      if (overlaps(this, p)) {
        if (this.vy > 0) {
          this.y = p.y - this.h;
          this.vy = 0;
          this.grounded = true;
          if (!wasGrounded) {
            this.scaleX = 1.18;
            this.scaleY = 0.84;
            spawnDust(this.x + this.w / 2, this.y + this.h, 4);
          }
        } else if (this.vy < 0) {
          this.y = p.y + p.h;
          this.vy = 0;
        }
      }
    }

    this.scaleX += (1 - this.scaleX) * Math.min(1, dt * 12);
    this.scaleY += (1 - this.scaleY) * Math.min(1, dt * 12);

    if (this.grounded && Math.abs(this.vx) > 20) {
      this.runAnim += dt * Math.abs(this.vx) * 0.045;
    } else {
      this.runAnim = 0;
    }
  }

  render(ctx) {
    const cx = this.x + this.w / 2;
    const f = this.facing >= 0 ? 1 : -1;
    const airborne = !this.grounded;
    const stride = airborne ? 3 : Math.sin(this.runAnim) * 4.5;
    const bob = airborne ? 0 : Math.abs(Math.sin(this.runAnim)) * -1.8;

    ctx.save();
    ctx.translate(cx, this.y + this.h);
    ctx.scale(f * (this.scaleX || 1), this.scaleY || 1);

    // Trailing scarf
    ctx.fillStyle = '#0ea5e9';
    ctx.beginPath();
    ctx.moveTo(-4, -27 + bob);
    ctx.lineTo(-14 - Math.min(4, Math.abs(this.vx) * 0.015), -23 + bob + (airborne ? 2 : 0));
    ctx.lineTo(-12, -19 + bob);
    ctx.lineTo(-3, -22 + bob);
    ctx.closePath();
    ctx.fill();

    // Boots / legs
    ctx.fillStyle = '#3b2c12';
    ctx.fillRect(-8 - stride * 0.6, -7, 7, 7);
    ctx.fillRect(1 + stride * 0.6, -7, 7, 7);

    // Overalls / aqueduct engineer coat
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(-9, -22 + bob, 18, 16);
    ctx.fillStyle = '#0e7490';
    ctx.fillRect(-7, -20 + bob, 14, 10);

    // Brass utility belt & buckle
    ctx.fillStyle = PALETTE.brassDark;
    ctx.fillRect(-10, -12 + bob, 20, 3.5);
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(-2, -12.5 + bob, 5, 4.5);

    // Small wrench tucked on belt
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(-9, -15 + bob, 3, 6);

    // Head
    ctx.fillStyle = '#f5cfa0';
    ctx.fillRect(-7, -33 + bob, 14, 12);

    // Eye / goggles visor
    ctx.fillStyle = '#0f2331';
    ctx.fillRect(1, -29 + bob, 6, 4);
    ctx.fillStyle = PALETTE.playerVisor;
    ctx.fillRect(2, -28 + bob, 4.5, 2.5);

    // Brass aqueduct engineer hard-hat
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(0, -32 + bob, 8.5, Math.PI, 0, false);
    ctx.closePath();
    ctx.fill();
    // Brim
    ctx.fillStyle = PALETTE.brassDark;
    ctx.fillRect(-10, -33 + bob, 21, 3);
    // Headlamp
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(6, -37 + bob, 3.5, 3.5);

    // Arm swing
    ctx.fillStyle = '#e0a96d';
    ctx.fillRect(3 - stride * 0.4, -19 + bob, 5, 7);

    ctx.restore();
  }
}
