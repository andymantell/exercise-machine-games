// Lyonesse Lady's day: where she is, which way she points and how fast she is going at any time of any day. No three.js, so tests and tools can read it.
//
// Known (docs/scillonians.md, "Lyonesse Lady"): her launch lists of June 2017 have her away from St Mary's at 08:30 on some mornings, at St Agnes at 08:45 and Carn Near, Tresco, at 09:20, and away
// again about 13:00 on every day but Sunday, first to St Agnes at 13:15. In November 2011 she lay inside the root of St Mary's Quay, bow in; in September 2012 she unloaded at St Agnes starboard side to.
// Not drawn yet: the afternoon's calls at St Martin's and at New Grimsby or Bryher. In the afternoon she goes to Carn Near instead.
// Judged: the days of the morning round, her speed between the islands (it fits the lists), how she lies at Carn Near, how long she stops, and every move close to a quay.
import { track, run, hold, smooth, timetable, KNOT, QUAY } from '../scillonians/passage.js';
import { wrap } from '../../app/grid.js';
import { LEGS } from './legs.gen.js';

const HALF_BEAM = 2.8, FENDER = 0.4; // m, over her rubber
const u = (() => { const x = QUAY.head.x - QUAY.root.x, z = QUAY.head.z - QUAY.root.z, l = Math.hypot(x, z); return { x: x / l, z: z / l }; })(), n = { x: -u.z, z: u.x }; // along St Mary's Quay to its head, and off its face
const off = (along, out) => ({ x: QUAY.root.x + u.x * along + n.x * out, z: QUAY.root.z + u.z * along + n.z * out });
const face = (x, z) => Math.atan2(x, z);
export const BERTHS = {
  mary: { ...off(5.3, HALF_BEAM + FENDER), heading: face(-u.x, -u.z) }, // ahead of the Scillonian's bow
  agnes: { x: -1574.4, z: 1435.4, heading: face(-0.947, 0.32) },
  carn: { x: -664.6, z: -3325.2, heading: face(-0.47, -0.88) },
};
const LEAST = 1.6; // m of water she wants under her waterline
const BED = 2.2; // m below mean sea level: the shallowest of the two island berths
export const enough = (level) => level + BED >= LEAST; // on a lower tide than this she stays where she is

const minutes = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
// When she sets out on a day, in minutes after midnight.
export const departures = (date) => { const day = new Date(`${date}T12:00Z`).getUTCDay(); return day === 0 ? [] : [...([2, 4, 6].includes(day) ? [minutes('08:30')] : []), minutes('13:00')]; };

const back = (b, d) => ({ x: b.x - Math.sin(b.heading) * d, z: b.z - Math.cos(b.heading) * d });
// Corners given the widest turn their legs have room for.
const rounded = (pts, most = 140) => pts.map((p, i) => {
  if (!i || i === pts.length - 1) return p;
  const a = pts[i - 1], b = pts[i + 1], turn = Math.abs(wrap(face(b.x - p.x, b.z - p.z) - face(p.x - a.x, p.z - a.z))), room = 0.47 * Math.min(Math.hypot(p.x - a.x, p.z - a.z), Math.hypot(b.x - p.x, b.z - p.z));
  return { ...p, r: Math.min(p.r ?? most, room / Math.max(0.02, Math.tan(turn / 2))) };
});
const leg = (name) => LEGS[name].map(([x, z]) => ({ x, z }));

// One round, from St Mary's Quay and back to it: t = 0 as she lets go. Its calls: [{ at, from, to }], s.
export function round() {
  const { mary, agnes, carn } = BERTHS, OUT = 24, rows = [{ t: 0, x: mary.x, z: mary.z, h: mary.heading, v: 0 }], calls = [];
  const pace = (near, end) => (left, s) => (Math.min(left - end, s - near) < 0 ? 3 : Math.min(left - end, s - near) < 120 ? 5 : 9.8) * KNOT;
  const go = (pts, near, end, through = false) => run(track(rounded(pts)), pace(near, end), { rows, up: 0.12, down: 0.09, through });
  // Set off or on to a quay sideways, her bow turned a little towards or away from it as she goes
  const slide = (to, seconds, cant) => { const a = rows.at(-1), n2 = seconds * 2; for (let i = 1; i <= n2; i++) { const k = smooth(i / n2); rows.push({ t: a.t + i / 2, x: a.x + (to.x - a.x) * k, z: a.z + (to.z - a.z) * k, h: a.h + cant * Math.sin(Math.PI * k), v: 0 }); } };
  const stop = (at, seconds) => { const from = rows.at(-1).t; hold(rows, seconds); calls.push({ at, from, to: rows.at(-1).t }); };
  const astern = (b, d, next) => { const to = back(b, d); run(track([b, to]), () => 2 * KNOT, { rows, up: 0.1, down: 0.09, astern: true }); hold(rows, 50, face(next.x - to.x, next.z - to.z)); return to; };
  // out from St Mary's: off the quay, round to port in the Pool, and out past the quay's head
  const pool = off(5.3, OUT); slide(pool, 60, 0.12);
  go([pool, { ...off(-19, OUT), r: 20 }, { ...off(-19, OUT + 46), r: 20 }, { ...off(75, OUT + 46), r: 45 }, ...leg('mary agnes'), { x: -1515, z: 1415.3, r: 24 }, agnes], 330, 130); stop('agnes', 15 * 60);
  let w = leg('agnes carn'), from = astern(agnes, 45, w[0]); go([from, ...w, carn], 60, 110); stop('carn', 18 * 60);
  w = leg('carn mary'); from = astern(carn, 45, w[1]);
  go([from, ...w.slice(1), { ...off(131, OUT), r: 30 }, pool], 60, 330); slide(mary, 60, -0.12); hold(rows, 5);
  return { calls, ...timetable(rows, { berth: mary, arrives: 0, sails: 0 }) };
}
