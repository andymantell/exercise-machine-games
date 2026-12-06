// Runs a session's blocks against the machine: time, erg metres and power in each block, and what to show.
//
// Erg metres come from power, as a Concept2 monitor counts them: watts = 2.80 / pace^3, pace in s per metre
// (https://concept2.com/training/watts-calculator), so speed = (watts / 2.80)^(1/3) m/s. That makes a 5 km
// session 5 km on any machine that reports power, whatever the raft is doing on the river.
import { EFFORTS } from './sessions.js';

export const ergSpeed = (watts) => (watts > 0 ? Math.cbrt(watts / 2.8) : 0);

export class Workout {
  // blocks: from planOf(); steadyWatts: the rower's own steady power, which the effort bands scale from.
  constructor(blocks, { steadyWatts = 150 } = {}) {
    this.blocks = blocks.map((b) => ({ ...b, elapsed: 0, metres: 0, joules: 0, strokes: 0 }));
    this.steadyWatts = steadyWatts;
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
    return { lo: Math.round(e.lo * this.steadyWatts), hi: e.hi === Infinity ? null : Math.round(e.hi * this.steadyWatts), name: e.name };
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
    this.time += step; this.metres += v * step;
    const ended = (b.time && b.elapsed >= b.time - 1e-9) || (b.dist && b.metres >= b.dist - 1e-6);
    if (!ended) return null;
    this.index++;
    if (this.index >= this.blocks.length) this.done = true;
    if (!this.done && dt - step > 1e-9) this.update(dt - step, watts);
    return b;
  }

  stroke() { if (this.block) this.block.strokes++; }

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
    }));
  }
}
