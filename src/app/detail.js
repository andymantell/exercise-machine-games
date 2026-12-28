// How finely the islands are drawn, from how hard this machine is working. finer scales how far off each level of detail
// reaches: 1 is an error of about a pixel, 2 half a pixel, 0.5 two. The buildings (scenery/stream.js), rocks
// (scilly/close.js) and land (scilly/mesh.js) multiply their reaches by it.
export const STEPS = [0.5, 0.7, 1, 1.4, 2, 2.8];
const LOOK = 2500; // ms between looks, and what is measured for each
const EASY = 5, HARD = 11; // ms of work a frame: below the first there is room for more, above the second too little left of a 60th of a second
const SLOW = 21; // ms between frames: under 48 a second
const WARY = 60000; // ms before trying again a step that proved too much

const middle = (a) => a.sort((x, y) => x - y)[a.length >> 1];

export class Detail {
  // fixed: a set value, for tools and stills (?detail=).
  constructor(fixed) { this.fixed = !!fixed; this.finer = fixed || 1; this.step = 2; this.easy = 0; this.most = Infinity; this.start(null); }

  start(now) { this.since = now; this.seen = { gap: [], cpu: [], gpu: [] }; }

  // From the meter (debug/bench.js): kind is gap, cpu or gpu, in ms.
  note(kind, ms, now) {
    if (this.fixed) return;
    if (kind === 'gap' && ms > 3000) { this.start(now); return; } // the tab was away
    this.since ??= now;
    this.seen[kind].push(ms);
    if (now - this.since < LOOK || this.seen.gap.length < 4) return;
    const { gap, cpu, gpu } = this.seen, work = Math.max(middle(cpu), gpu.length ? middle(gpu) : 0), known = gpu.length > 0;
    this.start(now);
    if (work > HARD || middle(gap) > SLOW) {
      this.easy = 0;
      if (this.step > 0) { this.most = this.step - 1; this.until = now + WARY; this.set(this.step - 1); }
    } else if (work < EASY && known) { // with no word from the graphics card, a steady rate does not say there is room
      if (now > this.until) this.most = Infinity;
      if (++this.easy >= 2 && this.step < Math.min(STEPS.length - 1, this.most)) { this.easy = 0; this.set(this.step + 1); }
    } else this.easy = 0;
  }

  set(step) { this.step = step; this.finer = STEPS[step]; }
}
