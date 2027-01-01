// Where a yacht or a fishing boat goes, and when: letting go her mooring, out between the moored boats, along a way at sea, and home; and a string of pots hauled and shot again. No three.js, so tests can read it.
// What is known and what is made up: docs/comings.md.
import { hold, run, smooth, timetable, track, KNOT } from '../scillonians/passage.js';
import { wrap } from '../../app/grid.js';
import { clearance, way } from './grid.js';
import { GATES } from './ways.gen.js';

export const POOL = 3 * KNOT; // the harbour's limit
export const MOTOR = 5.5 * KNOT;
export const LANE = 14; // m to starboard of the line that boats each way keep
const face = (a, b) => Math.atan2(b.x - a.x, b.z - a.z), P = ([x, z]) => ({ x, z });

// How fast she sails with the wind `off` her bow (radians, either side) at w m/s, or 0 where she would do better under her engine. Her best is by the length of her waterline; how the rest of it falls off is by general practice.
export function sailing(long, off, w) {
  const a = (Math.abs(wrap(off)) * 180) / Math.PI; if (w < 2.6 || a < 44) return 0;
  const T = [[44, 0.72], [60, 0.88], [90, 1], [120, 0.97], [150, 0.8], [180, 0.68]], i = Math.max(1, T.findIndex(([q]) => q >= a)), [p, f] = T[i - 1], [q, g] = T[i];
  return 1.25 * Math.sqrt(0.86 * long) * (f + ((g - f) * (a - p)) / (q - p)) * (1 - Math.exp(-w / 4.2));
}

// Corners given the widest turn their legs have room for, up to `most`.
export const rounded = (pts, most) => pts.map((p, i) => {
  if (!i || i === pts.length - 1) return p; const a = pts[i - 1], b = pts[i + 1], turn = Math.abs(wrap(face(p, b) - face(a, p))), room = 0.47 * Math.min(Math.hypot(p.x - a.x, p.z - a.z), Math.hypot(b.x - p.x, b.z - p.z));
  return { ...p, r: Math.min(most, room / Math.max(0.02, Math.tan(turn / 2))) };
});
// A line moved to starboard by d, but for its two ends.
export const aside = (pts, d) => pts.map((p, i) => { if (!i || i === pts.length - 1) return p; const h = face(pts[i - 1], p), k = wrap(face(p, pts[i + 1]) - h) / 2, m = d / Math.max(0.5, Math.cos(k)); return { ...p, x: p.x - Math.cos(h + k) * m, z: p.z + Math.sin(h + k) * m }; });

// A harbour's water as she finds it: shut where it is too shallow for her at this level and where boats lie. others: [{ x, z, r }]. from, to: what it must reach.
export function water({ heightAt, level, draught, others, from, to }) {
  const step = 3.5, pad = 130, x0 = Math.min(from.x, to.x) - pad, z0 = Math.min(from.z, to.z) - pad, w = Math.ceil((Math.abs(from.x - to.x) + 2 * pad) / step), h = Math.ceil((Math.abs(from.z - to.z) + 2 * pad) / step), g = { x0, z0, step, w, h, shut: new Uint8Array(w * h) };
  for (let k = 0; k < w * h; k++) if (level - heightAt(x0 + (k % w) * step, z0 + Math.floor(k / w) * step) < draught + 0.4) g.shut[k] = 1;
  for (const o of others) { const n = Math.ceil(o.r / step), a = Math.round((o.x - x0) / step), b = Math.round((o.z - z0) / step); for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) if (a + i >= 0 && a + i < w && b + j >= 0 && b + j < h && Math.hypot(x0 + (a + i) * step - o.x, z0 + (b + j) * step - o.z) <= o.r + step * 0.35) g.shut[(b + j) * w + a + i] = 1; }
  g.others = others; return clearance(g);
}
const thread = (g, a, b, beam, room) => way(g, [a.x, a.z], [b.x, b.z], beam / 2 + room, 9)?.map(P) ?? null, ROOMS = [5.8, 4.3, 3, 2], CLEARS = (long) => [long * 0.55 + 3, long * 0.25 + 2, long + 7]; // m: kept from others; dropped back from her buoy before she turns
// Does she touch any of the others on her way, bow, middle or quarter?
function touches(rows, others, long, beam) {
  const near = others.filter((o) => rows.some((r, i) => i % 20 === 0 && Math.hypot(r.x - o.x, r.z - o.z) < o.r + long + 16));
  for (let i = 0; i < rows.length; i += 2) { const { x, z, h } = rows[i], a = Math.sin(h) * long, b = Math.cos(h) * long; for (const o of near) for (const k of [-0.4, -0.2, 0, 0.2, 0.4]) if (Math.hypot(o.x - x - a * k, o.z - z - b * k) < o.r + beam * (Math.abs(k) > 0.3 ? 0.32 : 0.5) + 0.3) return true; }
  return false;
}

const astern = (p, d) => ({ x: p.x - Math.sin(p.h) * d, z: p.z - Math.cos(p.h) * d });
const row = (p) => ({ t: 0, x: p.x, z: p.z, h: p.h, v: 0 });
const table = (rows) => timetable(rows, { berth: null, arrives: 0, sails: 0 });

// Both of these try one way after another, and a try can take a phone many milliseconds, so they stop for breath between tries: leaving and coming are generators that give their answer last, leave and arrive do it all at once.
export const atOnce = (tries) => { for (;;) { const { done, value } = tries.next(); if (done) return value; } };
export const leave = (o) => atOnce(leaving(o)), arrive = (o) => atOnce(arriving(o));

// Off her mooring and out to `gate`. lie: { x, z, h }, her middle and heading as she lies. Null if she is shut in.
export function* leaving({ lie, long, beam, gate, g }) {
  for (const clear of CLEARS(long)) for (const room of ROOMS) {
    const back = { ...astern(lie, clear), h: lie.h }, out = thread(g, back, gate, beam, room); yield; if (!out) continue;
    const rows = [row(lie)]; hold(rows, 4); run(track([lie, back]), () => 0.8, { rows, up: 0.05, down: 0.05, astern: true }); rows.at(-1).v = 0; rows.at(-1).h = lie.h;
    const first = face(back, out[1]); hold(rows, 8 + Math.abs(wrap(first - back.h)) * 11, first); // round in her own length, a touch ahead and a touch astern
    run(track(rounded(out, 16)), (left, s) => (s < 12 ? 1 : POOL), { rows, up: 0.06, down: 0.08, through: true }); if (!touches(rows, g.others, long, beam)) return table(rows);
  }
  return null;
}
// From where she is, { x, z, h, v }, in to her mooring, head to wind as she will lie: up to it slowly from astern. Null if there is no way through.
export function* arriving({ from, lie, long, beam, g }) {
  const ahead = { x: from.x + Math.sin(from.h) * 12, z: from.z + Math.cos(from.h) * 12 };
  for (const off of [long * 0.5 + 15, long * 0.5 + 8, long * 0.5 + 24]) for (const room of ROOMS) {
    const inn = thread(g, ahead, astern(lie, off), beam, room); yield; if (!inn) continue;
    const rows = [{ ...row(from), v: from.v }]; run(track(rounded([from, ...inn, lie], 14)), (left) => (left < 14 ? 0.55 : left < 40 ? 0.9 : POOL), { rows, up: 0.06, down: 0.05, start: from.v }); hold(rows, 6); if (!touches(rows, g.others, long, beam)) return table(rows);
  }
  for (const clear of CLEARS(long)) for (const room of ROOMS) { // no room to come up from astern: in by the way she would go out, stop, round on the spot, and ahead to it
    const back = astern(lie, clear), inn = thread(g, ahead, back, beam, room); yield; if (!inn) continue;
    const rows = [{ ...row(from), v: from.v }]; run(track(rounded([from, ...inn], 14)), (left) => (left < 25 ? 0.8 : POOL), { rows, up: 0.06, down: 0.05, start: from.v }); const h = rows.at(-1).h; hold(rows, 6 + Math.abs(wrap(lie.h - h)) * 11, lie.h);
    run(track([back, lie]), () => 0.5, { rows, up: 0.04, down: 0.04 }); hold(rows, 6); if (!touches(rows, g.others, long, beam)) return table(rows);
  }
  return null;
}

// A passage along `pts`. from: { x, z, h, v } as she is, or null to begin at the first at full speed. wind: { speed, from } or null for a boat that only motors. top: her speed under her engine.
// Returns the timetable with sail: [from, to], s between which her sails are set, or null.
export function passageOf({ pts, from = null, long, wind, top = MOTOR, slow = POOL, home = false, lane = LANE, stop = false, turn = 60 }) {
  const line = aside(pts.map(P), lane); if (from) line.splice(0, 1, { x: from.x, z: from.z }, { x: from.x + Math.sin(from.h) * 25, z: from.z + Math.cos(from.h) * 25 });
  const way_ = track(rounded(line, turn), 4), L = way_.at(-1).s, b = wind && Math.PI - (wind.from * Math.PI) / 180, NEAR = 260; // m from the harbour's mouth that her sails go up or come down in
  const pace = way_.map((p) => { if (!wind) return top; const v = sailing(long, b - p.h, wind.speed); return v > top * 0.55 ? v : top; });
  let i = 0; const speed = (s) => { while (i < way_.length - 2 && way_[i + 1].s < s) i++; while (i > 0 && way_[i].s > s) i--; return home && L - s < 60 ? slow : home && L - s < NEAR ? MOTOR * 0.8 : from && s < 40 ? slow : from && s < NEAR ? Math.min(top, MOTOR) : pace[i]; };
  const rows = [from ? { ...row(from), v: from.v } : { ...row(way_[0]), h: way_[0].h, v: speed(0) }]; run(way_, (left, s) => speed(s), { rows, up: 0.06, down: 0.05, start: rows[0].v, through: !stop });
  const when = (s) => { let d = 0; for (let k = 1; k < rows.length; k++) { d += Math.hypot(rows[k].x - rows[k - 1].x, rows[k].z - rows[k - 1].z); if (d >= s) return rows[k].t; } return rows.at(-1).t; };
  return Object.assign(table(rows), { long: L, when, sail: wind ? [from ? when(70) : -1e9, home ? when(L - NEAR) : 1e9] : null });
}

// A string of pots: hauled from one end to the other, each pot up over her side and stowed aft, then shot back along the same line. How many and how far apart are made up; so is how long each takes.
export const POTS = { n: 8, first: 21, apart: 18, up: 24, rest: 17 }; // pots; m from the buoy to the first and from each to the next; s to bring one up, and to empty, bait and stow it
// from: as she comes. at, to: the ends of the string, [x, z]. side: where her hauler stands, m from her middle line (- is starboard) and along from amidships. aft: how far abaft amidships they go back over her side.
// Returns the timetable, with pots: [{ up, rail, stowed, shot }] and buoys: [[aboard, over], ...] for the one at each end, all in s; done, when the last buoy is over.
export function work({ from, at, to, hauler, aft = 4 }) {
  const u = { x: to[0] - at[0], z: to[1] - at[1] }, span = Math.hypot(u.x, u.z); u.x /= span; u.z /= span; const h = Math.atan2(u.x, u.z);
  const on = (s, h0 = h) => ({ x: at[0] + u.x * s - Math.cos(h0) * hauler[0] - Math.sin(h0) * hauler[1], z: at[1] + u.z * s + Math.sin(h0) * hauler[0] - Math.cos(h0) * hauler[1], h: h0 }); // her middle, with the hauler over the line s m along
  const a = on(0), before = { x: a.x - u.x * 26, z: a.z - u.z * 26 }, rows = [{ ...row(from), v: from.v }], pots = [], now = () => rows.at(-1).t;
  const near = { x: from.x + Math.sin(from.h) * 14, z: from.z + Math.cos(from.h) * 14 };
  run(track(rounded([from, near, before, a], 13)), (left) => (left < 30 ? 0.9 : 2), { rows, up: 0.1, down: 0.07, start: from.v });
  const ends = [[now() + 7, 0], [0, 0]]; hold(rows, 16);
  const pull = (s0, s1, seconds) => { const t = now(), n = seconds * 2, p = on(s0), q = on(s1); for (let i = 1; i <= n; i++) { const k = smooth(i / n); rows.push({ t: t + i / 2, x: p.x + (q.x - p.x) * k, z: p.z + (q.z - p.z) * k, h, v: ((s1 - s0) / seconds) * 30 * (i / n) ** 2 * (1 - i / n) ** 2 }); } }; // the hauler draws her along her own rope
  let s = 0; for (let i = 0; i < POTS.n; i++) { const next = POTS.first + i * POTS.apart, t = now(); pull(s, next, POTS.up); s = next; pots.push({ up: t + POTS.up * 0.45, rail: now(), stowed: now() + POTS.rest - 2 }); hold(rows, POTS.rest); }
  pull(s, span, 26); ends[1][0] = now() + 2; hold(rows, 14);
  // round, and back along the line with the pots going over her stern
  const e = rows.at(-1), turned = Math.PI + h, over = (q) => ({ x: at[0] + u.x * q, z: at[1] + u.z * q }), loop = [e, { x: e.x + u.x * 24, z: e.z + u.z * 24 }, { x: e.x + u.x * 30 + u.z * 26, z: e.z + u.z * 30 - u.x * 26 }, { x: over(span + 42).x + u.z * 9, z: over(span + 42).z - u.x * 9 }, over(span + 16)];
  const t0 = rows.length; run(track(rounded([...loop, over(-34)], 12)), (left) => (left > span + 50 ? 1.7 : 1.35), { rows, up: 0.1, down: 0.1, through: true }); let past = false;
  for (let i = t0; i < rows.length; i++) { const r = rows[i], q = (r.x - at[0]) * u.x + (r.z - at[1]) * u.z + aft; if (Math.abs(wrap(r.h - turned)) < 0.25) past = true; if (!past) continue; if (!ends[1][1] && q < span) ends[1][1] = r.t; if (!ends[0][1] && q < 0) ends[0][1] = r.t; pots.forEach((p, k) => { if (!p.shot && q < POTS.first + k * POTS.apart) p.shot = r.t; }); }
  return Object.assign(table(rows), { pots, buoys: ends, done: ends[0][1] });
}
export const gate = (id) => P(GATES[id]);
