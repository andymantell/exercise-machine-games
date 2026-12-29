// The sea with the tide on the move, from one height to another. For a race the tide stands still and the waves, the stream and the surf
// are solved for that height alone. Here they are solved for several heights up the range, in workers, and the sea is always read from
// the two either side of where the water is now, part of one and part of the other. No water is made or lost: the level is the same
// everywhere, as it nearly is among islands this small, and hollows behind a bank fill as if the sea could reach them.
//
// const tides = sea.tides({ low, high }); tides.ready(level); tides.set(level) every frame; tides.end(), then sea.setConditions.
import { streamLookup } from './stream.js';

const PERIOD = 12.4206; // hours from one high water to the next
// Where in the flood the sea stands at a height: hours before high water, along the cosine a tide nearly follows.
export const hourAt = (level, low, high) => (-Math.acos(Math.min(1, Math.max(-1, (2 * level - low - high) / (high - low)))) * PERIOD) / (2 * Math.PI);

// The heights that are solved for, and the two of them (their places in the list) either side of a level, with how far it is from the lower to the upper.
export const heightsFor = (low, high, n) => Array.from({ length: n }, (_, i) => low + ((high - low) * i) / (n - 1));
export function between(levels, level) {
  const n = levels.length, k = Math.min(1, Math.max(0, (level - levels[0]) / (levels[n - 1] - levels[0]))) * (n - 1), i = Math.min(n - 2, Math.floor(k));
  return [i, i + 1, k - i];
}

export class Tides {
  // use(level, from, to, mix): puts it into the sea (index.js). from is null until something has been solved.
  // near: the height wanted first.
  constructor({ low, high, near = low, heights, depth, conditions, plan, count, use }) {
    Object.assign(this, { low, high, range: high - low, use, levels: heightsFor(low, high, count), failed: false });
    this.solved = this.levels.map(() => null); this.held = [];
    const wanted = this.levels.map((_, i) => i).sort((a, b) => Math.abs(this.levels[a] - near) - Math.abs(this.levels[b] - near)), cores = navigator.hardwareConcurrency || 4;
    this.workers = Array.from({ length: Math.max(1, Math.min(6, cores - 2, count)) }, () => {
      const w = new Worker(new URL('./tides-worker.js', import.meta.url), { type: 'module' });
      const next = () => { const i = w.job = wanted.shift(); if (i === undefined) { w.terminate(); return; } const level = this.levels[i]; w.postMessage({ level, hour: hourAt(level, low, high), range: this.range }); };
      w.onmessage = ({ data }) => { this.solved[w.job] = { ...data, streamAt: streamLookup(data.stream) }; next(); };
      w.onerror = (e) => { console.warn('tides: a worker failed', e.message); this.failed = true; w.terminate(); }; // the water still moves, over the waves there were
      w.postMessage({ heights, depth, conditions, plan }); next(); return w;
    });
  }
  // Whether the sea at this height has been worked out.
  ready(level) { const [i, j, k] = between(this.levels, level); return this.failed || !!(this.solved[i] && (k < 1e-6 || this.solved[j])); }
  // How much of it has been, 0 to 1.
  get done() { return this.solved.filter(Boolean).length / this.solved.length; }
  set(level) {
    const [i, j, k] = between(this.levels, level), a = this.solved[i], b = this.solved[j], from = a ?? b ?? null, to = a && b ? b : null;
    this.use({ level, hour: hourAt(level, this.low, this.high), range: this.range }, from, to, to ? k : 0);
    if (from) { for (const s of this.held) if (s !== from && s !== to) free(s); this.held = [from, to].filter(Boolean); } // the graphics card holds two at a time
  }
  end() { for (const w of this.workers) w.terminate(); for (const s of this.held) free(s); this.held = []; }
}
const free = (s) => { for (const t of Object.values(s.tex ?? {})) t.dispose(); s.tex = null; };
