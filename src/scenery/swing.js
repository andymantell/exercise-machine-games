// Which way a moored boat lies, between the wind and the tide. No three.js, so tests and tools can read it. docs/harbours.md, "How they swing".
//
// She hangs from her mooring by the bow, so she points against the two pushes on her together: the wind on what is above the water and the stream on what is below.
// A yacht with a keel feels the stream more and a light motor boat the wind, so in a tideway with the wind across it they lie at different angles, as sailors say they do.
// She is never still either: she sheers to and fro, more the harder it blows, and wanders when wind and stream nearly cancel out.
import { lying } from './moorings.js';

// Her side under water against her side above it, worked from the sizes of the typical models (tools/close/moorings.py). Estimated: nobody has measured these boats.
const UNDER = { angler: 0.23, pilothouse: 0.24, cuddy: 0.25, punt: 0.35, rib: 0.25, speedboat: 0.26, launch: 0.5, cruiser: 0.28, fishing: 0.55, sloop: 0.45, ketch: 0.52, daysailer: 0.42, ferry: 0.45 };
// How far she sheers each way in a fresh breeze, radians, and how long a sheer takes, s for each metre of her and some more. By eye.
const SHEER = { angler: 0.2, pilothouse: 0.2, cuddy: 0.22, punt: 0.2, rib: 0.22, speedboat: 0.22, launch: 0.12, cruiser: 0.16, fishing: 0.09, sloop: 0.2, ketch: 0.13, daysailer: 0.22, ferry: 0.1 }; // the fishing boat's scrap of mizzen is there to hold her steady
const WATER = 1026, AIR = 1.22, LOW_DOWN = 0.75; // kg/m3; the wind at the height of a hull against the wind of a forecast, at 10 m
const MOST = 0.5; // radians from the way the boats about her lie, whatever her own balance says
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// The heading she would settle to, and how firmly she is held there: 0, wind and stream cancel or there is neither, to 1. wind: { speed, from }. stream: [east, south], m/s.
export function rest(kind, wind, [u, v] = [0, 0]) {
  const b = (wind.from * Math.PI) / 180, w = wind.speed * LOW_DOWN, air = AIR * w, water = WATER * (UNDER[kind] ?? UNDER.ferry) * Math.hypot(u, v);
  const ax = -Math.sin(b) * w * air, az = Math.cos(b) * w * air, fx = ax + u * water, fz = az + v * water, f = Math.hypot(fx, fz), all = Math.hypot(ax, az) + Math.hypot(u, v) * water;
  return { heading: f > 1e-6 ? Math.atan2(-fx, -fz) : Math.PI - b, hold: (f / (all + 1e-6)) * (1 - Math.exp(-f / 2)) };
}

// Her sheer at time t, before anything holds it in.
export function sheer(b, t, wind, hold) {
  const long = 26 + 3.2 * b.long, a = (SHEER[b.kind] ?? SHEER.ferry) * (0.3 + 0.7 * Math.min(1.5, wind.speed / 9.5)) + 0.28 * (1 - hold), p = b.share * 6.283, k = (6.283 * t) / (long * (1.6 - 0.6 * hold));
  return a * (0.72 * Math.sin(k + p) + 0.28 * Math.sin(k * 2.63 + p * 3.1)) + 0.05 * Math.sin(t * 0.09 + (b.x + b.z) * 0.013); // the last is a gust going through them all
}

// Three rounds along each, as tools/harbours/layout.mjs has them: is there water between the two at headings h and k?
const ROUNDS = [-0.36, 0, 0.36];
function clear(a, b, h, k) {
  const need = ((a.long + b.long) * 0.17 + 0.5) ** 2, sh = Math.sin(h), ch = Math.cos(h), sk = Math.sin(k), ck = Math.cos(k), x = a.x - b.x, z = a.z - b.z;
  for (const i of ROUNDS) { const p = a.back - i * a.long; for (const j of ROUNDS) { const q = b.back - j * b.long, dx = x - sh * p + sk * q, dz = z - ch * p + ck * q; if (dx * dx + dz * dz < need) return false; } }
  return true;
}

// The boats of a harbour, sorted into companies: those that could touch each other, and so on. A company swings together about one heading, and no boat strays from it by more than leaves room for her neighbours.
// b: { x, z, long, back, kind, share }. Sets b.room, radians each way, and b.company.
export function companies(boats) {
  const of = boats.map((_, i) => i), root = (i) => { while (of[i] !== i) i = of[i] = of[of[i]]; return i; };
  for (const b of boats) b.room = MOST;
  const STEPS = 10;
  boats.forEach((a, i) => { for (let j = 0; j < i; j++) {
    const b = boats[j], d = Math.hypot(a.x - b.x, a.z - b.z); if (d > a.back + a.long / 2 + b.back + b.long / 2 + 1) continue;
    let room = MOST;
    for (let h = 0; h < 6.28; h += Math.PI / 12) for (let s = 1; s <= STEPS; s++) { // as far apart as the two can turn, either way, from lying alike
      const k = (s / STEPS) * MOST; if (k > room) break;
      if (!clear(a, b, h - k, h + k) || !clear(a, b, h + k, h - k) || !clear(a, b, h + k, h) || !clear(a, b, h, h + k) || !clear(a, b, h - k, h) || !clear(a, b, h, h - k)) { room = ((s - 1) / STEPS) * MOST; break; }
    }
    if (room < MOST) { a.room = Math.min(a.room, room); b.room = Math.min(b.room, room); }
    of[root(i)] = root(j);
  } });
  const all = new Map(); boats.forEach((b, i) => { const r = root(i); if (!all.has(r)) all.set(r, { boats: [], heading: null, want: 0 }); const c = all.get(r); c.boats.push(b); b.company = c; });
  return [...all.values()].map((c) => Object.assign(c, { x: c.boats.reduce((s, b) => s + b.x, 0) / c.boats.length, z: c.boats.reduce((s, b) => s + b.z, 0) / c.boats.length }));
}

const TURN = 30, FASTEST = 0.05; // s a boat takes to come most of the way round; radians a second at most
const toward = (from, to, dt) => { const d = wrap(to - from); return from + Math.sign(d) * Math.min(Math.abs(d) * (1 - Math.exp(-dt / TURN)), FASTEST * dt); };

// Every boat's lie a little further on. at(x, z): the stream there, or null to keep to what was last found, as it is the dear part. dt: s since the last time, or Infinity to put them where they settle.
export function settle(list, { wind, at, dt }) {
  for (const c of list) {
    if (at || c.heading === null) {
      const flows = c.boats.map((b) => at?.(b.x, b.z)), alone = c.boats.length === 1, mean = [0, 1].map((k) => flows.reduce((s, f) => s + (f?.[k] ?? 0), 0) / flows.length); c.want = rest(alone ? c.boats[0].kind : 'launch', wind, mean).heading;
      c.boats.forEach((b, i) => { const own = rest(b.kind, wind, flows[i]); b.hold = own.hold; b.own = alone ? null : own.heading; });
    }
    c.heading = c.heading === null || dt === Infinity ? c.want : toward(c.heading, c.want, dt); const ease = 1 - Math.exp(-dt / TURN);
    for (const b of c.boats) { const want = b.own === null ? 0 : Math.max(-MOST, Math.min(MOST, wrap(b.own - c.heading))); b.lean = b.lean === undefined ? want : b.lean + (want - b.lean) * ease; }
  }
}
// Her heading at time t.
export function swing(b, t, wind) { const a = b.lean + sheer(b, t, wind, b.hold), r = b.company.boats.length > 1 ? b.room : 1; return b.company.heading + r * Math.tanh(a / Math.max(0.02, r)); }
