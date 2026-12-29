// Star of Life: where she lies, and the way she takes to a patient on an off island and home. No three.js, so tests can read it.
//
// Known: she lies to a cylindrical buoy off St Mary's Quay (photographs of 2008, 2011 and 2018, whose map references agree to about 35 m), and makes up to 25 knots.
// Judged: the buoy's exact place, how often she is called, how long she stays, how she lies at the island quays (as Lyonesse Lady does), and every move close in.
// Not known, so not drawn: where she lands a patient at St Mary's. She comes straight back to her buoy.
import { track, run, hold, timetable, KNOT } from '../scillonians/passage.js';
import { BERTHS } from '../lyonesse/round.js';
import { LEGS } from '../lyonesse/legs.gen.js';
import { wrap } from '../../app/grid.js';

export const BUOY = { x: 335, z: -868 }, LEAD = 2.6, CLEAR = 30; // m: from the buoy to her stem, off the photograph of 2018; what others keep from the buoy
const HALF = 5.7, DROP = 14, TOP = 22 * KNOT, CLOSE = 130; // m she drops back before she turns; m from a quay or her buoy within which she goes gently
export const CHANCE = 0.3; // of a call in a training row
export const lying = (h) => ({ x: BUOY.x - Math.sin(h) * (LEAD + HALF), z: BUOY.z - Math.cos(h) * (LEAD + HALF), heading: h });
export const facing = (windFrom, t) => ((180 - windFrom) * Math.PI) / 180 + 0.12 * Math.sin(t * 0.081 + 2) + 0.05 * Math.sin(t * 0.19); // up into the wind; light for her size, so she sheers more than the lifeboat

const face = (a, b) => Math.atan2(b.x - a.x, b.z - a.z), P = ([x, z]) => ({ x, z }), back = (b, d) => ({ x: b.x - Math.sin(b.heading) * d, z: b.z - Math.cos(b.heading) * d });
const POOL = { x: 338, z: -935 }, rounded = (pts, most = 160) => pts.map((p, i) => {
  if (!i || i === pts.length - 1) return p;
  const a = pts[i - 1], b = pts[i + 1], turn = Math.abs(wrap(face(p, b) - face(a, p))), room = 0.47 * Math.min(Math.hypot(p.x - a.x, p.z - a.z), Math.hypot(b.x - p.x, b.z - p.z));
  return { ...p, r: Math.min(p.r ?? most, room / Math.max(0.02, Math.tan(turn / 2))) };
});
export const ISLANDS = { agnes: { berth: BERTHS.agnes, way: [...LEGS['mary agnes'].map(P), { x: -1515, z: 1415.3, r: 24 }] }, carn: { berth: BERTHS.carn, way: LEGS['carn mary'].map(P).reverse() } };

// A call to an island and home. h: which way she lies as it comes. t = 0 as she lets go.
export function call(to, h, stay = 240) {
  const { berth, way } = ISLANDS[to], home = lying(h), astern = back(home, DROP), rows = [{ t: 0, x: home.x, z: home.z, h, v: 0 }];
  const go = (corners, near, end) => { // gently close in, then as fast as her bends allow
    const pts = track(rounded(corners)), bend = pts.map((p, i) => { const a = pts[Math.max(0, i - 3)], b = pts[Math.min(pts.length - 1, i + 3)]; return Math.abs(wrap(b.h - a.h)) / Math.max(1, b.s - a.s); });
    let i = 0; const limit = (left, s) => { while (i && pts[i].s > s) i--; while (i < pts.length - 1 && pts[i + 1].s < s) i++; const edge = Math.min(left - end, s - near), v = Math.sqrt(1.5 / Math.max(1e-5, bend[i])); return Math.min(v, (Math.min(left, s) < 40 ? 3 : edge < 0 ? 5 : TOP / KNOT) * KNOT); };
    run(pts, limit, { rows, up: 0.5, down: 0.4 });
  };
  const turn = (at) => { const a = rows.at(-1), d = Math.abs(wrap(at - a.h)); hold(rows, 4 + d * 9, at); };
  const slip = (b, d) => run(track([b, back(b, d)]), () => 2 * KNOT, { rows, up: 0.15, down: 0.12, astern: true });
  slip(home, DROP); turn(face(astern, POOL)); go([astern, POOL, ...way, berth], 260, CLOSE);
  const from = rows.at(-1).t; hold(rows, stay); const until = rows.at(-1).t, off = back(berth, 40), w = [...way].reverse().filter((p) => p.r === undefined).slice(to === 'carn' ? 1 : 0);
  slip(berth, 40); turn(face(off, w[0])); go([off, ...w, POOL, astern], CLOSE, 260); turn(h);
  run(track([astern, home]), () => 1.2 * KNOT, { rows, up: 0.1, down: 0.08 });
  return { from, until, ...timetable(rows, { berth: { ...home }, arrives: 0, sails: 0 }) };
}
