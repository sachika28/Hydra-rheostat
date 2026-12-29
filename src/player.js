import { PHYSICS } from './constants.js';

function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export class Player {
  constructor(x, y) {
    this.w = 28;
    this.h = 40;
    this.reset(x, y);
  }

  reset(x, y) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.facing = 1;
    this.grounded = false;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.runAnim = 0;
  }

  update(dt, input, platforms, audio, spawnDust) {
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
      if (Math.abs(this.vx) <= step) {
        this.vx = 0;
      } else {
        this.vx -= Math.sign(this.vx) * step;
      }
    }

    // Jump with coyote time and buffering
    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
      this.vy = PHYSICS.jumpVelocity;
      this.grounded = false;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
      audio.jump();
      spawnDust(this.x + this.w / 2, this.y + this.h, 6);
    }

    // Variable jump height
    if (!jumpHeld && this.vy < -180) {
      this.vy += PHYSICS.gravity * (1 - PHYSICS.jumpCutMultiplier) * dt;
    }

    // Gravity
    this.vy = Math.min(PHYSICS.maxFallSpeed, this.vy + PHYSICS.gravity * dt);

    // Move X and resolve
    this.x += this.vx * dt;
    for (const p of platforms) {
      if (overlaps(this, p)) {
        if (this.vx > 0) {
          this.x = p.x - this.w;
        } else if (this.vx < 0) {
          this.x = p.x + p.w;
        }
        this.vx = 0;
      }
    }

    // Move Y and resolve
    const wasGrounded = this.grounded;
    this.grounded = false;
    this.y += this.vy * dt;
    for (const p of platforms) {
      if (overlaps(this, p)) {
        if (this.vy > 0) {
          this.y = p.y - this.h;
          this.vy = 0;
          this.grounded = true;
          if (!wasGrounded) {
            spawnDust(this.x + this.w / 2, this.y + this.h, 4);
          }
        } else if (this.vy < 0) {
          this.y = p.y + p.h;
          this.vy = 0;
        }
      }
    }

    if (this.grounded && Math.abs(this.vx) > 20) {
      this.runAnim += dt * Math.abs(this.vx) * 0.045;
    } else {
      this.runAnim = 0;
    }
  }
}
