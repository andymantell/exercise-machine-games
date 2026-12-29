// How finely the islands are drawn, from how hard this machine is working. finer scales how far off each level of detail
// reaches: 1 is an error of about a pixel, 2 half a pixel, 0.5 two. The buildings (scenery/stream.js), rocks
// (scilly/close.js) and land (scilly/mesh.js) multiply their reaches by it.
export const STEPS = [0.5, 0.7, 1, 1.4, 2, 2.8];
const LOOK = 2500; // ms between looks, and what is measured for each
const EASY = 5, HARD = 11; // ms of work a frame: below the first there is room for more, above the second too little left of a 60th of a second
const BUSY = 14; // ms of script a frame that is too much. More than HARD, as less detail hardly shortens the script
const SPARE = 10, WARIER = 8; // ms of the graphics card's time a frame under which it can take on the scanned surfaces as well (about 0.6 ms on a Radeon RX 7700S); the second once it has had to step down
const LATE = 0.1; // of the frames may take longer than SLOW
const SLOW = 21; // ms between frames: under 48 a second
const SETTLE = 10000; // ms after the first frame before anything is judged: while the islands are still coming in, any machine stutters
const WARY = 60000; // ms before trying again a step that proved too much
const BLIND = 2; // the most steps up where the graphics card's time is not told (phones): there the frames' own steadiness is the only sign, and a phone gets hot

const middle = (a) => a.sort((x, y) => x - y)[a.length >> 1];

export class Detail {
  // fixed: a set value, for tools and stills (?detail=).
  constructor(fixed) { this.fixed = !!fixed; this.finer = fixed || 1; this.step = 2; this.easy = 0; this.spare = false; this.most = Infinity; this.start(null); }

  start(now) { this.since = now; this.seen = { gap: [], cpu: [], gpu: [] }; }

  // spare: measured, at detail 1 or more, to have time left on the graphics card. Never so where that time is not told, or where detail is fixed.
  // From the meter (debug/bench.js): kind is gap, cpu or gpu, in ms.
  note(kind, ms, now) {
    if (this.fixed) return;
    if (kind === 'gap' && ms > 3000) { this.start(now); return; } // the tab was away
    this.first ??= now; if (now - this.first < SETTLE) return;
    this.since ??= now;
    this.seen[kind].push(ms);
    if (now - this.since < LOOK || this.seen.gap.length < 4) return;
    const { gap, cpu, gpu } = this.seen, script = middle(cpu), known = gpu.length > 0, card = known ? middle(gpu) : 0;
    const late = middle(gap) > SLOW || (!known && gap.filter((v) => v > SLOW).length > gap.length * LATE);
    this.start(now);
    if (script > BUSY || card > HARD || late) {
      this.easy = 0; this.spare = false; this.slipped = true;
      if (this.step > 0) { this.most = this.step - 1; this.until = now + WARY; this.set(this.step - 1); }
      return;
    }
    if (known && this.finer >= 1 && card < (this.slipped ? WARIER : SPARE)) this.spare = true;
    if (known ? Math.max(script, card) < EASY : script < HARD) { // with no word from the graphics card, try it and see: late frames undo it
      if (now > this.until) this.most = Infinity;
      if (++this.easy >= 2 && this.step < Math.min(known ? STEPS.length - 1 : BLIND, this.most)) { this.easy = 0; this.set(this.step + 1); }
    } else this.easy = 0;
  }

  set(step) { this.step = step; this.finer = STEPS[step]; }
}
