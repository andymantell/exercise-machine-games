// Runs a session's blocks against the machine: time, erg metres and power in each block, and what to show.
//
// Erg metres come from power, as a Concept2 monitor counts them: watts = 2.80 / pace^3, pace in s per metre
// (https://concept2.com/training/watts-calculator), so speed = (watts / 2.80)^(1/3) m/s. That makes a 5 km
// session 5 km on any machine that reports power, whatever the raft is doing on the river.
import { EFFORTS } from './sessions.js';

export const ergSpeed = (watts) => (watts > 0 ? Math.cbrt(watts / 2.8) : 0);

export class Workout {
  // blocks: from planOf(); steadyWatts: the rower's own steady power, which the effort bands scale from;
  // intensity: % of the recipe's target powers (sessions.js INTENSITY).
  constructor(blocks, { steadyWatts = 150, intensity = 100 } = {}) {
    this.blocks = blocks.map((b) => ({ ...b, elapsed: 0, metres: 0, joules: 0, strokes: 0, inBand: 0 }));
    this.steadyWatts = steadyWatts;
    this.intensity = intensity;
    this.trace = []; // watts each whole second rowed, for bestAverage
    this.acc = { t: 0, j: 0 };
    this.index = 0;
    this.time = 0;
    this.metres = 0;
    this.done = this.blocks.length === 0;
  }

  get block() { return this.blocks[this.index] ?? null; }
  get next() { return this.blocks[this.index + 1] ?? null; }

  // The power band for a block, in watts, or null.
  target(block = this.block) {
    const e = block && block.effort && EFFORTS[block.effort];
    if (!e) return null;
    const w = (this.steadyWatts * this.intensity) / 100;
    return { lo: Math.round(e.lo * w), hi: e.hi === Infinity ? null : Math.round(e.hi * w), name: e.name };
  }

  // What is left of the block: { time } or { dist }, or null for an open block.
  left(block = this.block) {
    if (!block) return null;
    if (block.time) return { time: Math.max(0, block.time - block.elapsed) };
    if (block.dist) return { dist: Math.max(0, block.dist - block.metres) };
    return null;
  }

  // Advance by dt seconds at `watts` (0 when not rowing). Returns the block that just ended, if one did.
  update(dt, watts) {
    if (this.done || dt <= 0) return null;
    const b = this.block;
    let step = dt;
    const v = ergSpeed(watts);
    // End a block exactly on its mark: split the step where time or distance runs out.
    if (b.time) step = Math.min(step, b.time - b.elapsed);
    if (b.dist && v > 0) step = Math.min(step, (b.dist - b.metres) / v);
    b.elapsed += step; b.metres += v * step; b.joules += watts * step;
    this.acc.t += step; this.acc.j += watts * step;
    while (this.acc.t >= 1) { const w1 = this.acc.j / this.acc.t; this.trace.push(w1); this.acc.t -= 1; this.acc.j = w1 * this.acc.t; }
    const t = this.target(b);
    if (t && watts >= t.lo && (t.hi == null || watts <= t.hi)) b.inBand += step;
    this.time += step; this.metres += v * step;
    const ended = (b.time && b.elapsed >= b.time - 1e-9) || (b.dist && b.metres >= b.dist - 1e-6);
    if (!ended) return null;
    this.index++;
    if (this.index >= this.blocks.length) this.done = true;
    if (!this.done && dt - step > 1e-9) this.update(dt - step, watts);
    return b;
  }

  // The best average power over `seconds` in a row, or 0 if the session was shorter.
  bestAverage(seconds) {
    const t = this.trace;
    if (t.length < seconds) return 0;
    let sum = 0, best = 0;
    for (let i = 0; i < t.length; i++) {
      sum += t[i];
      if (i >= seconds) sum -= t[i - seconds];
      if (i >= seconds - 1) best = Math.max(best, sum / seconds);
    }
    return best;
  }

  stroke() { if (this.block) this.block.strokes++; }

  // The block the session will be in `seconds` from now if the rower holds `watts`; null once it is over.
  blockAfter(seconds, watts) {
    let t = seconds;
    const v = ergSpeed(watts);
    for (let i = this.index; i < this.blocks.length; i++) {
      const b = this.blocks[i];
      const left = b.time ? b.time - (i === this.index ? b.elapsed : 0)
        : b.dist ? (v > 0 ? (b.dist - (i === this.index ? b.metres : 0)) / v : Infinity) : Infinity;
      if (t < left) return b;
      t -= left;
    }
    return null;
  }

  // Skip the rest of the current block (a warm-up the rower does not want, say).
  skip() {
    if (this.done) return;
    this.index++;
    if (this.index >= this.blocks.length) this.done = true;
  }

  finish() { this.done = true; }

  // One line per block that was rowed, for the summary.
  summary() {
    return this.blocks.filter((b) => b.elapsed > 0).map((b) => ({
      label: b.label, kind: b.kind, time: b.elapsed, metres: b.metres,
      watts: b.elapsed > 0 ? b.joules / b.elapsed : 0,
      spm: b.elapsed > 0 ? (b.strokes * 60) / b.elapsed : 0,
      pace: b.metres > 0 ? (500 * b.elapsed) / b.metres : null, // s per 500 m
      band: this.target(b) ? b.inBand / b.elapsed : null, // share of the block's time inside its target band
    }));
  }
}
