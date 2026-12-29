export class Rheostat {
  constructor(initial = 0.5) {
    this.value = Math.max(0, Math.min(1, initial)); // 0..1 power dial
  }

  reset(val = 0.5) {
    this.value = Math.max(0, Math.min(1, val));
  }

  adjust(delta) {
    this.value = Math.max(0, Math.min(1, this.value + delta));
  }

  update(dt, input) {
    if (input.isDown('KeyQ')) {
      this.adjust(-0.75 * dt);
    }
    if (input.isDown('KeyE')) {
      this.adjust(0.75 * dt);
    }
  }

  get conveyorMultiplier() {
    // Maps 0..1 -> 0.4..1.8 speed multiplier
    return 0.4 + this.value * 1.4;
  }

  get hazardIntensity() {
    // Maps 0..1 -> 0.5..1.0 glow/pulse rate
    return 0.5 + this.value * 0.5;
  }
}
