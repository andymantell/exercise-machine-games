// The lifeboat's shouts: now and then the station's boat slips her mooring, runs out to sea past the gigs, and comes home later. Where she goes, how fast, and how she keeps
// clear. No three.js, so tests can row a whole race against her. lifeboat.js draws her. Judged, not sourced: how often, her speeds in the Pool, how fast she gathers way, how long
// she is gone. docs/lifeboat.md says more.
import { wrap } from '../app/grid.js';

export const KNOT = 0.514444, CHANCE = 0.25; // a race or a row in four has a shout in it
// astern: m she drops back to clear her buoy. keep: m of water under her keel
export const BOATS = {
  lifeboat: { long: 17.3, beam: 5.9, draught: 1.78, top: 25 * KNOT, astern: 24 },
  arun: { long: 15.85, beam: 5.1, draught: 1.5, top: 18 * KNOT, astern: 0 },
  guyclare: { long: 14.5, beam: 3.89, draught: 1.2, top: 8 * KNOT, astern: 0, wet: 0.22 },
  cunard: { long: 14.1, beam: 3.81, draught: 1.1, top: 8.5 * KNOT, astern: 0, wet: 0.22 },
  elsie: { long: 14.1, beam: 3.81, draught: 1, top: 8 * KNOT, astern: 0, wet: 0.2 }, // wet: how much water she throws, against a boat that planes
};
BOATS.arun25 = BOATS.arun;
const KEEP = 1.5, POOL = 5 * KNOT, OUT = 70, LANE = 85; // m under her keel; her speed in the Pool; m from a gig, below which no run is chosen; m from the nearest gig that she tries for
const GATES = [[{ x: 345, z: -1190 }, { x: 330, z: -1420 }], [{ x: 330, z: -1120 }, { x: 60, z: -1118 }, { x: -330, z: -1150 }]]; // out of the Pool: north about, or west along the leading line
const SEA = [ // and away: Broad Sound, the North Channel, and St Mary's Sound
  [{ x: -2600, z: -650 }, { x: -5600, z: -560 }], [{ x: -2700, z: -950 }, { x: -5400, z: -1550 }], [{ x: -1250, z: -330 }, { x: -771, z: 197 }, { x: 1423, z: 2107 }, { x: 3000, z: 3500 }],
];

// Corners cut again and again until she can steer round them, then a point every few metres: { x, z, h, s, v }, h her heading as sin, cos and v what the bend allows.
export function smooth(corners, top, step = 5) {
  let p = corners;
  for (let k = 0; k < 4; k++) {
    const q = [p[0]];
    for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1], mix = (t) => ({ x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t }); if (i) q.push(mix(0.25)); if (i < p.length - 2) q.push(mix(0.75)); }
    q.push(p.at(-1)); p = q;
  }
  const out = []; let left = 0, s = 0;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i], b = p[i + 1], l = Math.hypot(b.x - a.x, b.z - a.z); let u = left;
    for (; u < l; u += step) { out.push({ x: a.x + ((b.x - a.x) * u) / l, z: a.z + ((b.z - a.z) * u) / l, s }); s += step; }
    left = u - l;
  }
  for (let i = 0; i < out.length; i++) { const a = out[Math.max(0, i - 2)], b = out[Math.min(out.length - 1, i + 2)]; out[i].h = Math.atan2(b.x - a.x, b.z - a.z); }
  for (let i = 0; i < out.length; i++) { let bend = 1e-5; for (let k = Math.max(0, i - 3); k < Math.min(out.length - 1, i + 3); k++) bend = Math.max(bend, Math.abs(wrap(out[k + 1].h - out[k].h)) / step); out[i].v = Math.min(top, Math.sqrt(1.6 / bend)); }
  return out;
}

// Her speeds along a line: slow in the Pool, no faster than its bends allow, and gathered and lost at her own rate.
const UP = 0.55, DOWN = 0.45, POOLSIDE = { x: 420, z: -1000, r: 330 };
function timed(line, start = 1) {
  for (const p of line) p.v = Math.hypot(p.x - POOLSIDE.x, p.z - POOLSIDE.z) < POOLSIDE.r ? Math.min(p.v, POOL) : p.v;
  for (let i = line.length - 2; i >= 0; i--) line[i].v = Math.min(line[i].v, Math.sqrt(line[i + 1].v ** 2 + 2 * DOWN * (line[i + 1].s - line[i].s)));
  let v = start, t = 0; line[0].t = 0;
  for (let i = 1; i < line.length; i++) { const d = line[i].s - line[i - 1].s; v = Math.min(line[i].v, Math.sqrt(v * v + 2 * UP * d)); t += d / Math.max(v, 0.5); line[i].t = t; }
  return line;
}
const deep = (line, heightAt, bed) => line.every((p, i) => i % 3 || [0, 14, -14].every((o) => heightAt(p.x + Math.cos(p.h) * o, p.z - Math.sin(p.h) * o) < bed));

// The run out: from `from` (where she has turned), past the gigs where they will be by then, and away. Of all that are deep and clear, the one that passes nearest to LANE m
// from the player. gigs: [{ s, off, v, player }] on the course. Null when none will do just now.
export function choose({ from, boat, course, gigs, heightAt, level, delay = 30, pass = true }) {
  const bed = level - boat.draught - KEEP, me = gigs.find((g) => g.player) ?? gigs[0], spread = [Math.max(...gigs.map((g) => g.off)), Math.max(...gigs.map((g) => -g.off))];
  const where = (g, t) => { const s = Math.min(course.length + 40, g.s + g.v * t), c = course.at(s); return { x: c.x + c.tz * g.off, z: c.z - c.tx * g.off }; };
  let best = null;
  const look = (corners) => {
    const line = timed(smooth(corners, boat.top)); if (!deep(line, heightAt, bed)) return null;
    let near = Infinity, mine = Infinity, at = null;
    for (let i = 0; i < line.length; i += 2) { const p = line[i], t = p.t + delay; for (const g of gigs) { const q = where(g, t), d = Math.hypot(q.x - p.x, q.z - p.z); if (d < near) near = d; if (g === me && d < mine) { mine = d; at = p; } } }
    if (near < OUT || (pass && mine > 180)) return null;
    const score = pass ? Math.abs(mine - LANE) + (boat.top - at.v) * 25 : -near; // near, and at speed
    if (!best || score < best.score) best = { line, near, mine, at, score };
    return at;
  };
  for (const gate of GATES) for (const sea of SEA) {
    look([from, ...gate, ...sea]);
    if (pass) for (const side of [1, -1]) for (const wide of [LANE, LANE + 45]) {
      let t = 180;
      for (let k = 0; k < 4; k++) { // when she gets there says where they are, and where they are says when she gets there
        const s = me.s + me.v * t, out = side * (spread[side > 0 ? 0 : 1] + wide), q = (d) => { const c = course.at(Math.max(-200, Math.min(course.length, s + d))); return { x: c.x + c.tz * out, z: c.z - c.tx * out }; };
        if (s > course.length - 250) break;
        const near = [q(380), q(0), q(-380)], end = sea.at(-1), last = gate.at(-1); if (Math.hypot(near[0].x - last.x, near[0].z - last.z) > Math.hypot(near[2].x - last.x, near[2].z - last.z)) near.reverse();
        const on = sea.filter((p) => Math.hypot(p.x - end.x, p.z - end.z) < Math.hypot(near[2].x - end.x, near[2].z - end.z) - 300), at = look([from, ...gate, ...near, ...on]);
        if (!at) { t += 25; continue; }
        if (Math.abs(at.t + delay - t) < 6) break; t = at.t + delay;
      }
    }
  }
  return best;
}
// Home by the way she knows: in from the sea and up the leading line or down from the north, to a point off her mooring.
export function homeward({ to, boat, heightAt, level, luck = Math.random }) {
  const bed = level - boat.draught - KEEP, ways = [];
  for (const sea of SEA) for (const gate of GATES) { const line = smooth([to, ...gate, ...sea].reverse(), boat.top); if (deep(line, heightAt, bed)) ways.push(line); }
  return ways.length ? timed(ways[Math.floor(luck() * ways.length)], boat.top) : null;
}

const ease = (t) => { const u = Math.max(0, Math.min(1, t)); return u * u * (3 - 2 * u); };

/**
 * One boat's voyages. berth(): { x, z, h } where her middle lies on the mooring now, and her heading. step(dt, race, others) moves her; race is { course, gigs, state, time } or
 * null, others are [{ x, z, vx, vz, keep }], what she gives way to. Read x, z, h, speed, yaw and state: moored, slipping, turning, out, away, home, picking up.
 */
export class Shout {
  constructor(boat, { heightAt, berth, always = false, luck = Math.random }) { Object.assign(this, { boat, heightAt, berth, always, luck, state: 'moored', speed: 0, yaw: 0, clock: 0, race: null, due: Infinity, look: 0 }); this.lie(); }
  get out() { return this.state !== 'moored'; }
  lie() { const b = this.berth(); this.x = b.x; this.z = b.z; this.h = b.h; }
  go(state) { this.state = state; this.clock = 0; this.from = { x: this.x, z: this.z, h: this.h }; }

  step(dt, race, others = [], level = 0) {
    if (!(dt > 0)) return; const { boat } = this, was = this.h; this.clock += dt;
    if (race && race.course !== this.race) { this.state = 'moored'; this.race = race.course; this.due = this.always || this.luck() < CHANCE ? (this.always ? 8 : 40 + 260 * this.luck()) : Infinity; }
    if (this.state === 'moored') {
      this.lie(); this.speed = 0;
      if (race?.state === 'racing' && race.time > this.due && (this.look -= dt) <= 0) {
        this.look = 4; const b = this.from = { x: this.x, z: this.z, h: this.h }, off = { x: b.x - Math.sin(b.h) * boat.astern, z: b.z - Math.cos(b.h) * boat.astern };
        const clear = race.gigs.every((g) => Math.hypot(g.x - b.x, g.z - b.z) > 260);
        const run = clear && choose({ from: off, boat, course: race.course, gigs: race.gigs, heightAt: this.heightAt, level, delay: boat.astern ? 46 : 18, pass: race.gigs.every((g) => !g.player || g.s < race.course.length * 0.7) });
        if (run) { this.line = run.line; this.pass = run; this.due = Infinity; this.go('slipping'); }
      }
      return;
    }
    if (this.state === 'slipping') { // the crew let go, and she drops back off the buoy
      const T = boat.astern ? 26 : 2, u = ease(this.clock / T); this.speed = -(boat.astern / T) * 1.5 * (1 - (2 * this.clock / T - 1) ** 2);
      this.x = this.from.x - Math.sin(this.from.h) * boat.astern * u; this.z = this.from.z - Math.cos(this.from.h) * boat.astern * u;
      if (this.clock >= T) this.go('turning');
    } else if (this.state === 'turning') { // one engine ahead and one astern
      const d = wrap(this.line[0].h - this.from.h), T = Math.max(3, Math.abs(d) / 0.16); this.speed = 0; this.h = this.from.h + d * ease(this.clock / T);
      if (this.clock >= T) { this.go('out'); this.s = 0; this.speed = 0.3; }
    } else if (this.state === 'out' || this.state === 'home') {
      const line = this.line, end = line.at(-1).s, at = (s) => { const q = Math.max(0, Math.min(line.length - 1.001, s / 5)), i = Math.floor(q), u = q - i, a = line[i], b = line[i + 1]; return { x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u, h: a.h + wrap(b.h - a.h) * u, v: a.v + (b.v - a.v) * u }; };
      let want = at(this.s + this.speed * 1.5).v;
      if (this.state === 'home') want = Math.min(want, Math.sqrt(2 * 0.3 * Math.max(0, end - this.s)) + 0.25);
      // Whatever will be near the water she is about to cross makes her ease down, and stop if she must.
      const now = at(this.s);
      for (const o of others) for (let d = 0; d < 260; d += 10) {
        const p = at(this.s + d), t = d / Math.max(this.speed, 2), gap = Math.hypot(o.x + o.vx * t - p.x, o.z + o.vz * t - p.z), here = Math.hypot(o.x - now.x, o.z - now.z);
        if (gap < o.keep && gap < here) { want = Math.min(want, Math.sqrt(2 * 0.6 * Math.max(0, d - 12))); break; }
      }
      this.speed += Math.max(-0.9 * dt, Math.min(UP * dt, want - this.speed)); this.s += this.speed * dt;
      const p = at(this.s); this.x = p.x; this.z = p.z; this.h = p.h;
      if (this.s >= end - 0.4) { if (this.state === 'home') this.go('picking up'); else { this.go('away'); this.speed = 0; this.gone = 150 + 200 * this.luck(); } }
    } else if (this.state === 'away') {
      const b = this.berth(), off = boat.astern || 22; this.speed = 0;
      if (this.clock > this.gone && (this.look -= dt) <= 0) {
        this.look = 10; const to = { x: b.x - Math.sin(b.h) * off, z: b.z - Math.cos(b.h) * off };
        if (others.every((o) => Math.hypot(o.x - b.x, o.z - b.z) > 40) && (this.line = homeward({ to, boat, heightAt: this.heightAt, level, luck: this.luck }))) { this.go('home'); this.s = 0; this.speed = boat.top; }
      }
    } else { // round into the wind astern of the buoy, and up to it
      const b = this.berth(), d = wrap(b.h - this.from.h), T = Math.max(3, Math.abs(d) / 0.14), far = Math.hypot(b.x - this.from.x, b.z - this.from.z), L = Math.max(8, far / 0.7), u = ease((this.clock - T) / L);
      this.h = this.from.h + d * ease(this.clock / T); this.x = this.from.x + (b.x - this.from.x) * u; this.z = this.from.z + (b.z - this.from.z) * u; this.speed = u > 0 && u < 1 ? 0.7 : 0;
      if (this.clock >= T + L) this.go('moored');
    }
    this.yaw = wrap(this.h - was) / dt;
  }
}
