// Where aircraft come down, taxi and stand, in the game's metres (docs/conventions.md: x east, z south). No drawing here, so that a test can read it.
//
// From a source: the runways' ends, taxiway A, the six stands and the apron's edge at St Mary's, and the grass strip and the marked pad at Tresco, are OpenStreetMap's (ways 33458882,
// 168054534, 653681914, 993668569 to 993668572, 169262194, 232474507, 1243996968; nodes 6524017087 to 6524017092). The numbers and centre lines are as made/runways.js draws them, off a photograph (P433).
// The tracks in the air: TRACKS, below, each with its own source. What is judged says so beside it, and docs/aircraft.md lists it.
import GROUND from './ground.gen.js';

const frame = (x, z, tx, tz) => { const l = Math.hypot(tx, tz), t = [tx / l, tz / l]; return (u, o = 0) => [x + t[0] * u - t[1] * o, z + t[1] * u + t[0] * o]; };
// St Mary's: u runs from the north-west end (14) to the south-east (32), and from the west end (09) to the east (27).
const R = frame(1905.17, -424.93, 0.60641, 0.79516), S = frame(1756.97, -301.74, 0.99999, 0.00525);
// thr: the threshold, where the white bar lies. near, far: where the tar begins behind it and ends. way: +1 when it is used towards greater u. from: the heading it is flown on, degrees true.
export const RUNWAYS = {
  14: { at: R, way: 1, thr: -119, near: -127, far: 517, strip: 'r32' },
  32: { at: R, way: -1, thr: 472, near: 517, far: -127, strip: 'r32' },
  '09': { at: S, way: 1, thr: 18, near: 2, far: 490, strip: 'r27' },
  27: { at: S, way: -1, thr: 474, near: 490, far: 2, strip: 'r27' },
};
for (const r of Object.values(RUNWAYS)) { const [a, b] = [r.at(0), r.at(r.way)]; r.bearing = ((Math.atan2(b[0] - a[0], a[1] - b[1]) * 180) / Math.PI + 360) % 360; }
export const CROSS = { 14: R_u(1995, -300), 32: R_u(1995, -300), '09': 238, 27: 238 }; // u where the two runways cross
function R_u(x, z) { return (x - 1905.17) * 0.60641 + (z + 424.93) * 0.79516; }

// Taxiway A from the runway to where the ways to the stands leave it, and the far way out to the north-west end.
const A_IN = [[1900, -425], [1893, -430], [1885, -433], [1875, -433], [1866, -428], [1861, -424], [1857, -402]];
const A_NORTH = [[1871, -463], [1874, -455], [1875, -445], [1873, -436], [1866, -428], [1861, -424], [1857, -402]];
export const TAXI = { A: A_IN, north: A_NORTH };
// The stands, by the numbers on the map, each a painted circle that an aircraft can turn round on, and the way to each from the end of TAXI.
export const STANDS = {
  1: { at: [1856, -358], way: [[1853, -380], [1852, -371]] },
  2: { at: [1831, -360], way: [[1853, -382], [1849, -377], [1837, -377], [1832, -372]] },
  3: { at: [1808, -361], way: [[1853, -382], [1849, -377], [1837, -377], [1824, -378], [1814, -376], [1809, -371]] },
  4: { at: [1822, -404], way: [[1853, -382], [1849, -377], [1837, -377], [1824, -379], [1819, -385], [1821, -396]] },
};
// A photograph of April 2013 (Geograph 3425296) has a Twin Otter on 3 and the Islander on 1; which of the others is filled next is judged.
export const TWIN_STANDS = ['3', '2', '4'], ISLANDER_STAND = '1';

// Tresco: the strip's middle line from its west end, and the pad to the north of it, 24 m square on the map, where a picture from the air of 1994 has the white H.
export const TRESCO = { strip: { west: [-849.5, -3992], east: [-487.5, -4070] }, pad: [-631, -4106.5], side: 12 };

// Tracks over the ground, towards the runway, as [x, z].
export const TRACKS = {
  // A flight to runway 09 and one to runway 14, off the radar pictures in the airport's own application to the Civil Aviation Authority (2018), laid over the islands by their coasts to about 20 m.
  '09': [[6212, -5559], [5214, -5083], [4202, -4624], [3355, -4311], [2540, -4013], [1739, -3682], [950, -3304], [592, -3058], [112, -2600], [-423, -1158], [-220, -583], [-44, -386], [154, -281]],
  14: [[6410, -6248], [4236, -5295], [2588, -4537], [1712, -4105], [1395, -3898], [1109, -3657], [581, -2547], [699, -2091], [906, -1774]],
  // Straight in to 27 and 32: the points of the airport's satellite approaches (the same application, 2022). A flight in the 2018 pictures comes straight in to 27 along the same line.
  27: [[14566, -228], [9006, -253]],
  32: [[15617, 5346], [9722, 9836], [6352, 5416]],
};
export const DAYMARK = [4192, -6238]; // St Martin's Head, where flights to and from the mainland by sight are sent past
export const LANDS_END = [47623, -18975]; // the far airfield; Tresco's helicopter comes from Penzance, 12 km further on along much the same line

// Pieces of ground that wheels touch: at(u, o), and the first, last and step of each.
const grid = (x0, z0) => (u, o) => [x0 + u, z0 + o];
export const PATCHES = {
  r32: { at: R, u: [-132, 522, 6], o: [-9, 9, 9] }, r27: { at: S, u: [-6, 498, 6], o: [-9, 9, 9] },
  apron: { at: grid(1770, -474), u: [0, 144, 6], o: [0, 132, 6] }, pad: { at: grid(-860, -4130), u: [0, 390, 10], o: [0, 150, 10] },
};
// The height of the ground at a place on one of them.
export function groundAt(name, u, o) {
  const p = PATCHES[name], rows = GROUND[name]; if (!rows) return 0;
  const a = Math.min(rows[0].length - 1.001, Math.max(0, (u - p.u[0]) / p.u[2])), b = Math.min(rows.length - 1.001, Math.max(0, (o - p.o[0]) / p.o[2])), i = Math.floor(a), j = Math.floor(b), s = a - i, t = b - j;
  return ((rows[j][i] * (1 - s) + rows[j][i + 1] * s) * (1 - t) + (rows[j + 1][i] * (1 - s) + rows[j + 1][i + 1] * s) * t) / 100;
}
export const fieldAt = (x, z) => {
  const u = R_u(x, z), o = -(x - 1905.17) * 0.79516 + (z + 424.93) * 0.60641; if (Math.abs(o) < 9 && u > -132 && u < 522) return groundAt('r32', u, o);
  const p = x - 1756.97 + (z + 301.74) * 0.00525, q = z + 301.74 - (x - 1756.97) * 0.00525; if (Math.abs(q) < 9 && p > -6 && p < 498) return groundAt('r27', p, q);
  return groundAt('apron', x - 1770, z + 474);
};
export const padAt = (x, z) => groundAt('pad', x + 860, z + 4130);
