// The other crews: how strong each is, how it paces a race, and what the watts mean between a rider and the field.
//
// Nothing here looks at where the player is. A crew rows its own race at its own power, and if it beats you it was
// stronger that day: there is no rubber band.

export const CLUB = 200; // W a rower: a sound club crew's race pace, about 6.2 knots in a gig. Estimated.
// A rider's own race pace against their steady watts, over the ten minutes or so of a race. Chosen.
export const RACE_OVER_STEADY = 1.2;

// How hard the field is, against the rider's own race pace.
export const LEVELS = [
  { id: 'fun', name: 'For fun', strength: 0.78, blurb: 'Gentle crews. Row steady and you should be near the front.' },
  { id: 'fair', name: 'Fair race', strength: 0.95, blurb: 'Crews as strong as you at your own race pace.' },
  { id: 'hard', name: 'Hard race', strength: 1.08, blurb: 'You need a very good day to win this.' },
];
export const levelById = (id) => LEVELS.find((l) => l.id === id) ?? LEVELS[1];

// handicap: what the rider's watts are multiplied by in the boat (Machine.handicap). Fair: a rider's own race pace
// moves the gig as a club crew's would, so a child and an adult can both race. True: watts are watts.
export function matchUp(rider, level, trueWatts = false) {
  const race = rider.steadyWatts * RACE_OVER_STEADY;
  return trueWatts ? { handicap: 1, field: CLUB * level.strength } : { handicap: CLUB / race, field: CLUB * level.strength };
}

export function seeded(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const bell = (rnd) => (rnd() + rnd() + rnd() + rnd() - 2) * 0.87; // about N(0, 0.5)

// A crew that rows by itself, with the parts of Machine (src/game/machine.js) that GigCrew reads.
export class PacedCrew {
  // watts: average for the race. seed: this crew's day.
  constructor(watts, seed) {
    const rnd = (this.rnd = seeded(seed));
    this.base = watts;
    this.rate = 33 + bell(rnd) * 3; // strokes a minute, settled
    this.fast = 1.12 + 0.12 * rnd(); // off the start
    this.fade = 0.03 + 0.05 * rnd(); // lost between the first quarter and the last
    this.kick = 1.08 + 0.1 * rnd(); // the sprint home
    this.driveTime = 0.8;
    this.now = 0; this.driveStart = -10; this.power = 0; this.strokeRate = 0; this.handicap = 1; this.next = Infinity; this.done = false;
  }

  go() { this.next = this.now + 0.05 + 0.3 * this.rnd(); this.began = this.now; }

  // Row at a share of race power, ten strokes or so to the line, then stop at the finish.
  update(dt, toGo, length) {
    this.now += dt;
    if (this.now < this.next || this.done) return;
    const t = this.now - this.began, run = 1 - toGo / length;
    const start = 1 + (this.fast - 1) * Math.exp(-t / 25), late = toGo < 350 && toGo > 0;
    let share = start * (1 + this.fade * (0.5 - run)) * (late ? this.kick : 1) * (1 + 0.03 * bell(this.rnd));
    let rate = this.rate * (1 + 0.16 * Math.exp(-t / 18)) * (late ? 1.08 : 1);
    if (toGo < 0) { share = 0.35; rate = 22; } // easy, once over the line
    if (toGo < -60) { this.done = true; return; }
    this.driveStart = this.now;
    this.driveTime = Math.min(0.85, 0.42 * (60 / rate));
    this.strokeRate = rate;
    this.power = this.base * share;
    this.next = this.now + 60 / rate;
  }

  get effort() { return this.power; }
  get phase() {
    const since = this.now - this.driveStart, cycle = 60 / (this.strokeRate || 30);
    if (since > cycle * 1.3) return { phase: 0, rowing: false };
    if (since < this.driveTime) return { phase: (since / this.driveTime) * 0.4, rowing: true };
    return { phase: Math.min(0.999, 0.4 + ((since - this.driveTime) / (cycle - this.driveTime)) * 0.6), rowing: true };
  }
}

// Watts for n crews round a mean: spread like a real evening, not evenly spaced. Rowed strengths are the crews', not
// the gigs': which gig is quicker is the hull's business.
export function fieldWatts(n, mean, seed) {
  const rnd = seeded(seed * 7919 + 13);
  return Array.from({ length: n }, () => mean * (1 + 0.13 * bell(rnd)));
}
