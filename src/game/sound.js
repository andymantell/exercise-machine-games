// The sound of water along the hull: filtered noise, louder with speed and brighter with broken water.
export class WaterSound {
  start() {
    if (this.ctx) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = (this.ctx = new Ctx());
    const len = ctx.sampleRate * 4;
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
    this.gLow.gain.value = 0.2; this.gHigh.gain.value = 0.02;
    src.connect(this.low).connect(this.gLow).connect(ctx.destination);
    src.connect(this.high).connect(this.gHigh).connect(ctx.destination);
    src.start();
  }
  // white: 0..1 how much white water is near; speed m/s
  set(white, speed) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.gLow.gain.setTargetAtTime(0.04 + white * 0.4 + speed * 0.03, t, 0.3);
    this.gHigh.gain.setTargetAtTime(0.01 + white * 0.25, t, 0.2);
    this.low.frequency.setTargetAtTime(350 + white * 600, t, 0.3);
  }
  splash(strength) {
    if (!this.ctx || strength < 0.3) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const len = ctx.sampleRate * 0.4;
    const b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const s = ctx.createBufferSource(); s.buffer = b;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
    const g = ctx.createGain(); g.gain.value = Math.min(0.8, strength * 0.3);
    s.connect(f).connect(g).connect(ctx.destination);
    s.start(t);
  }
}
