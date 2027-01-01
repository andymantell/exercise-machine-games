// The sound of water along the hull: filtered noise, louder with speed and brighter with broken water. It plays into the islands' own sound (../sound), and so goes on and off with it.
export class WaterSound {
  constructor(sound) { this.sound = sound; }
  start() {
    const at = this.sound.add(); if (!at) return false;
    const ctx = (this.ctx = at.context), len = ctx.sampleRate * 4;
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      let b = 0;
      for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; b = (b + 0.02 * w) / 1.02; d[i] = b * 3.5 + w * 0.15; }
    }
    const src = ctx.createBufferSource();
    src.buffer = buf; src.loop = true;
    this.low = ctx.createBiquadFilter(); this.low.type = 'lowpass'; this.low.frequency.value = 500;
    this.high = ctx.createBiquadFilter(); this.high.type = 'bandpass'; this.high.frequency.value = 2500; this.high.Q.value = 0.6;
    this.gLow = ctx.createGain(); this.gHigh = ctx.createGain();
    this.gLow.gain.value = 0; this.gHigh.gain.value = 0;
    src.connect(this.low).connect(this.gLow).connect(at.out);
    src.connect(this.high).connect(this.gHigh).connect(at.out);
    src.start();
    return true;
  }
  // white: 0..1 how much white water is near; speed m/s; away: m from the ear to the boat
  set(white, speed, away = 0) {
    if (!this.ctx && !this.start()) return;
    const t = this.ctx.currentTime, near = 12 / (12 + Math.max(0, away - 12)), moving = Math.min(1, speed);
    this.gLow.gain.setTargetAtTime((0.04 * moving + white * 0.4 + speed * 0.03) * near, t, 0.3);
    this.gHigh.gain.setTargetAtTime((0.01 * moving + white * 0.25) * near, t, 0.2);
    this.low.frequency.setTargetAtTime(350 + white * 600, t, 0.3);
  }
}
