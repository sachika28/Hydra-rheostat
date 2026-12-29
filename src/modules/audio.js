export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  unlock() {
    if (!this.enabled) return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  _tone(freqStart, freqEnd, duration, type = 'sine', gainVal = 0.08) {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  jump() {
    this._tone(240, 520, 0.12, 'triangle', 0.09);
  }

  pulse() {
    this._tone(420, 760, 0.09, 'sine', 0.07);
  }

  rebound() {
    this._tone(680, 390, 0.08, 'triangle', 0.07);
  }

  speedChange() {
    this._tone(330, 560, 0.11, 'square', 0.05);
  }

  warning() {
    this._tone(520, 480, 0.12, 'sawtooth', 0.04);
  }

  floodgate() {
    this._tone(140, 75, 0.24, 'sawtooth', 0.07);
  }

  collect() {
    this._tone(520, 980, 0.14, 'sine', 0.08);
  }

  hurt() {
    this._tone(190, 65, 0.22, 'sawtooth', 0.1);
  }

  levelComplete() {
    this._tone(440, 660, 0.14, 'triangle', 0.09);
    setTimeout(() => this._tone(660, 880, 0.18, 'sine', 0.08), 90);
  }

  win() {
    this._tone(440, 880, 0.18, 'triangle', 0.09);
    setTimeout(() => this._tone(660, 1180, 0.25, 'sine', 0.08), 110);
  }

  lose() {
    this._tone(260, 110, 0.24, 'sawtooth', 0.09);
    setTimeout(() => this._tone(160, 70, 0.3, 'sawtooth', 0.08), 140);
  }
}
