// The lighthouse station on Round Island: the fog signal house and two small lookouts of bare concrete, the keepers' white block at the foot of the tower, and what is left of the older horn house. The tower itself: landmarks.js.
// Read from P1613 (from the path, from the east), P55 (from the air, from the south) and P56 (from the air, from the north-east), solved together with the laser survey (photo-tools/house); P965 and P967 show the keepers' block from the west.
// K, S, T, F: the keepers' block, the fog signal house, the lookout with a cornice, the long one. u runs along each front, which looks about south-south-east, o out from it. Metres over mean sea. The terrace's walls, the path and the turf: tools/scenery/own/roundisland.json.
// Judged, not seen: small things that only show from afar (the boxes and rail on the keepers' roof, the steps at the terrace's west end), what the blocked panels are made of, the keepers' windows' panes.
import { Frame } from '../parts.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { castCrack, castHut, castMass, castStain, wallRing } from '../kit/concrete.js';
import { bareBracket, roundLamp } from '../kit/fittings.js';
import { tubeRail } from '../kit/metal.js';
import { seedThrift } from '../kit/planting.js';
import { solarPanels } from '../kit/roofs.js';
import { laidFlank, laidWall, uprightBoards } from '../kit/walls.js';
import { lightPane } from '../kit/windows.js';
import OWN from './own.gen.js';

const K_FRAME = [184.186, -7699.776, 0.8324, -0.5542], S_FRAME = [210.704, -7681.34, 0.8419, -0.5397], T_FRAME = [225.462, -7634.57, 0.8281, -0.5605], F_FRAME = [239.094, -7627.709, 0.8327, -0.5537];
const CAST = of('concrete', 0x8a8883), PALE = of('concrete', 0x989389), DARK = of('concrete', 0x3b3833), SHADE = of('concrete', 0x6d6a65), MOSSY = of('concrete', 0x6b6550), SLIT = of('concrete', 0x23211f), LIME = of('render', 0xe6e8e9), PATCH = of('concrete', 0x93918b);
const TEAL = gloss(0x37786f, 'green', 190), TEALS = [0x2f7f74, 0x2b776c, 0x35877b, 0x317b71, 0x3f8b80], TAR = gloss(0x2b2a2a, 'black'), IRON = gloss(0x3a3b3c, 'black'), WHITE = gloss(0xe9ebec), STAIN = { much: 0.5 };
const plate = (m, f, o, u0, u1, y0, y1, look, d = 0.006) => { if (m.level > 1) m.flat(f, [[u0, o + d, y0], [u1, o + d, y0], [u1, o + d, y1], [u0, o + d, y1]], [0, 1, 0], look); };
// An end wall at u, seen from its `way` side: its frame g, and at(p, q), two places in o as that frame's own u from left to right.
const end = (f, u, way) => { const { g, s } = outward(f, u, way); return { g, at: (p, q = p) => [Math.min(s * p, s * q), Math.max(s * p, s * q)] }; };
// A narrow slot under a small ledge, as the signal house has low on its walls.
const slot = (m, f, u0, u1, y) => { if (m.level < 2) return; m.box(f, u0, u1, 0, 0.05, y, y + 0.17, SLIT, { under: true }); m.box(f, u0 - 0.06, u1 + 0.06, 0, 0.1, y + 0.17, y + 0.23, CAST, { under: true }); };

function signalHouse(m) {
  const f = new Frame(...S_FRAME), L = 9.11, D = 6.96, END = -9.74, near = m.level > 2, W = end(f, 0, -1), E = end(f, L, 1);
  castHut(m, f, { u0: 0, u1: L, o0: -D, o1: 0, y0: 36.6, top: 44.57, roof: 44.3, rim: 0.3, look: CAST, stain: { ...STAIN, seed: 3 }, bands: [[39.0, 40.25, 0.06, null], [43.45, 43.97, 0.05, SHADE], [43.97, 44.25, 0.2, null], [44.25, 44.57, 0.1, MOSSY]] });
  castHut(m, f, { u0: 0, u1: L, o0: END, o1: -D, y0: 36.6, top: 42.94, look: CAST, felt: MOSSY, stain: { ...STAIN, seed: 5 }, bands: [[39.0, 40.25, 0.05, null], [42.7, 42.94, 0.07, null]], open: [0] });
  // the doorway between two piers under a curved hood, its two leaves of flaking boards
  for (const [a, b] of [[4.1, 4.65], [6.0, 6.6]]) castMass(m, f, { ring: [[a, 0.42], [b, 0.42], [b, -0.05], [a, -0.05]], y0: 39.3, top: 42.3, look: PALE, stain: STAIN });
  const arch = (r, n = near ? 8 : 4) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [4.65 - r + (1.35 + 2 * r) * t, 42.14 + r + 0.34 * Math.sin(Math.PI * t)]; });
  uprightBoards(m, f, { u0: 4.65, u1: 6.0, o: 0.07, y0: 39.9, top: arch(0), tones: TEALS, look: TEAL, wide: 0.17, seed: 7, vary: 0.3 }); if (m.level > 1) { plate(m, f, 0.1, 5.31, 5.34, 39.95, 42.45, SLIT); const a = arch(0), b = arch(0.17); for (let i = 1; i < a.length; i++) { m.flat(f, [[...[a[i - 1][0]], 0.16, a[i - 1][1]], [a[i][0], 0.16, a[i][1]], [b[i][0], 0.16, b[i][1]], [b[i - 1][0], 0.16, b[i - 1][1]]], [0, 1, 0], DARK); m.flat(f, [[b[i - 1][0], 0, b[i - 1][1]], [b[i][0], 0, b[i][1]], [b[i][0], 0.16, b[i][1]], [b[i - 1][0], 0.16, b[i - 1][1]]], [0, 0, 1], DARK); m.flat(f, [[a[i - 1][0], 0, a[i - 1][1]], [a[i][0], 0, a[i][1]], [a[i][0], 0.16, a[i][1]], [a[i - 1][0], 0.16, a[i - 1][1]]], [0, 0, -1], DARK); } }
  if (near) for (const [u, y, w, h] of [[4.8, 41.6, 0.1, 0.34], [5.5, 41.9, 0.09, 0.22], [5.72, 41.0, 0.12, 0.4], [5.06, 40.7, 0.07, 0.5], [5.86, 40.3, 0.08, 0.3], [4.95, 42.1, 0.14, 0.12]]) plate(m, f, 0.1, u, u + w, y, y + h, of('concrete', 0x9fb3a6));
  slot(m, f, 1.95, 3.1, 40.68); slot(m, f, 7.15, 8.3, 40.72); plate(m, f, 0, 2.0, 3.0, 41.0, 43.0, PATCH); plate(m, f, 0, 7.2, 8.2, 41.05, 43.0, PATCH);
  if (near) { castMass(m, f, { ring: [[6.62, 0.9], [7.0, 0.55], [7.0, 0], [6.62, 0]], y0: 39.3, top: 40.8, look: SHADE, stain: STAIN }); const crack = (pts, n) => castCrack(m, f, pts, { o: 0.006, w: 0.026, seed: n, look: DARK }); crack([[3.15, 43.45], [3.0, 42.6], [3.6, 42.9], [4.15, 42.35]], 3); crack([[6.5, 43.45], [6.15, 42.9], [6.3, 42.4]], 5); crack([[0.3, 40.3], [1.1, 41.0], [1.9, 41.15]], 7); crack([[8.3, 40.9], [8.9, 41.3]], 9); }
  // its two ends: blocked windows, slots, rust and a rain pipe at the corner
  plate(m, W.g, 0, ...W.at(-3.9, -2.7), 41.0, 42.9, PATCH); plate(m, W.g, 0, ...W.at(-6.3, -5.1), 41.0, 42.9, PATCH); slot(m, W.g, ...W.at(-3.85, -2.75), 40.65); slot(m, W.g, ...W.at(-6.2, -5.15), 40.65); plate(m, W.g, 0, ...W.at(-0.42, -0.28), 39.9, 43.9, of('concrete', 0xa67a42)); if (m.level > 1) m.pipe(W.g, W.at(-0.14)[0], 0, 39.9, 43.95, of('concrete', 0x8f6a3c));
  plate(m, E.g, 0, ...E.at(-4.7, -6), 40.4, 41.25, of('concrete', 0x8fb08c)); plate(m, E.g, 0, ...E.at(-1, -2.8), 41.3, 42.4, PATCH); plate(m, E.g, 0, ...E.at(-3.9, -5.6), 41.5, 42.9, PATCH);
  const B = f.back(0, 0); if (m.level > 1) for (const u of [0.1, 3.0, 5.9, 8.7]) m.box(B, -u - 0.32, -u, -END, -END + 0.07, 38.2, 42.72, PALE, { under: true });
  // two round vents on the roof and the slabs between
  for (const [u, o, rr, y] of [[2.84, -1.93, 0.42, 45.25], [5.9, -2.1, 0.34, 45.0]]) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: near ? 20 : 8, rings: [[rr, 44.3], [rr, y - 0.14], [rr * 1.12, y - 0.13], [rr * 1.12, y], [0.01, y + 0.01]], ...PALE, whole: true }); }
  if (m.level > 1) { m.box(f, 3.75, 4.95, -2.5, -1.5, 44.3, 44.85, MOSSY, { back: true }); m.box(f, 6.9, 7.7, -3.6, -2.7, 44.3, 44.66, SHADE, { back: true }); }
}

// A plain light of small panes, and a blind shutter painted white.
const panes = (u0, u1, y0, y1) => lightPane(u0, u1, y0, y1, WHITE, { style: { split: [], grid: [2, 3] }, frame: 0.07, ledge: LIME });
const shutter = (m, f, u0, u1, y0, y1) => { if (m.level > 1) { m.box(f, u0, u1, 0, 0.05, y0, y1, WHITE, { under: true }); m.box(f, u0 - 0.06, u1 + 0.06, 0, 0.09, y0 - 0.07, y0, LIME, { under: true }); } };
const leaf = (m, f, o, u0, u1, y0, y1) => { uprightBoards(m, f, { u0, u1, o, y0, top: [[u0, y1], [u1, y1]], tones: [0x1f8a72, 0x1b7f69, 0x23917a], look: TEAL, wide: 0.15, vary: 0.1, seed: u0 * 3 }); };

function keepers(m) {
  const f = new Frame(...K_FRAME), L = 19.08, D = 9.72, FOOT = 38.6, ROOF = 43.33, TOP = 43.63, fine = m.level > 1, B = f.back(0, 0), W = end(f, 0, -1), E = end(f, L, 1), white = { look: LIME, stain: { marks: [0xb9bcb8, 0xa9a89c, 0xc6c7c2], much: 0.16, cell: 0.2 } }, flat = (a, b, y) => [[a, y], [b, y]];
  laidWall(m, f, { u0: 0, u1: L, y0: FOOT, top: flat(0, L, TOP) }, { ...white, holes: [panes(6.2, 6.95, 40.9, 42.3), panes(12.1, 13.0, 40.9, 42.3), panes(16.6, 17.5, 40.9, 42.3)] }, 1, 3);
  laidWall(m, B, { u0: -L, u1: 0, o: D, y0: FOOT, top: flat(-L, 0, TOP) }, white, -1, 5); for (const [u, way] of [[0, -1], [L, 1]]) laidFlank(m, f, u, way, { o0: -D, o1: 0, y0: FOOT, top: TOP }, white, 7 + way);
  m.flat(f, [[0, -D, ROOF], [L, -D, ROOF], [L, 0, ROOF], [0, 0, ROOF]], [0, 0, 1], { ...of('concrete', 0xc3c3bd), whole: true });
  const band = (u0, u1, o0, o1) => m.box(f, u0, u1, o0, o1, 43.0, TOP, WHITE, { under: true, back: true }); if (m.level > 0.5) { band(-0.2, L + 0.2, -0.3, 0.2); band(-0.2, L + 0.2, -D - 0.2, -D + 0.3); band(-0.2, 0.3, -D + 0.3, -0.3); band(L - 0.3, L + 0.2, -D + 0.3, -0.3); }
  for (const [a, b] of [[-8.25, -7.15], [-5.75, -4.65], [-2.95, -1.85]]) shutter(m, W.g, ...W.at(a, b), 40.75, 42.15); if (fine) { plate(m, W.g, 0, ...W.at(-1.3, -1.05), 40.9, 41.15, SLIT); m.pipe(f, 0.25, 0, 39.6, 43.0, TAR); m.pipe(E.g, E.at(-9.2)[0], 0, 39.3, 43.0, WHITE); m.pipe(f, 11.2, 0, 39.6, 43.0, WHITE); }
  // the porch with the green door, and the low store beside it
  const block = (u0, u1, o0, o1, y0, y1, lid = LIME, seed = 1) => { laidWall(m, f, { u0, u1, o: o1, y0, top: flat(u0, u1, y1) }, white, 1, seed); for (const [u, way] of [[u0, -1], [u1, 1]]) laidFlank(m, f, u, way, { o0, o1, y0, top: y1 }, white, seed + way); m.flat(f, [[u0, o0, y1], [u1, o0, y1], [u1, o1, y1], [u0, o1, y1]], [0, 0, 1], { ...lid, whole: true }); };
  block(8.1, 10.65, 0, 2.0, FOOT, 43.0, LIME, 11); if (fine) m.box(f, 8.0, 10.75, 0, 2.12, 42.86, 43.06, WHITE, { under: true }); leaf(m, f, 2.02, 8.85, 9.9, 39.75, 42.0); if (fine) { m.box(f, 8.75, 10.0, 2.0, 2.45, 39.4, 39.72, CAST); m.box(f, 8.72, 10.03, 2.0, 2.08, 42.0, 42.12, WHITE, { under: true }); }
  block(1.5, 3.2, 0, 1.4, FOOT, 42.05, LIME, 15); leaf(m, f, 1.42, 2.25, 3.05, 39.7, 41.55); if (fine) { const g = new Frame(...K_FRAME); roundLamp(m, g, 7.5, 42.5); bareBracket(m, g, 5.2, 0, 42.6); m.box(f, 3.9, 4.25, 0, 0.2, 40.9, 41.5, gloss(0x3f7f5c, 'green'), { under: true }); }
  // the passage to the tower and its small porch
  const back = -14.2; laidFlank(m, f, 8.3, -1, { o0: back, o1: -D, y0: FOOT, top: 43.0 }, white, 19); laidFlank(m, f, 10.6, 1, { o0: back, o1: -D, y0: FOOT, top: 43.0 }, white, 21); m.flat(f, [[8.3, back, 43], [10.6, back, 43], [10.6, -D, 43], [8.3, -D, 43]], [0, 0, 1], { ...LIME, whole: true }); { const side = end(f, 8.3, -1); leaf(m, side.g, 0.02, ...side.at(-11.75, -10.95), 39.7, 41.7); }
  laidWall(m, B, { u0: -5.9, u1: -4.3, o: 11.4, y0: FOOT, top: flat(-5.9, -4.3, 41.3) }, white, -1, 23); for (const [u, way] of [[4.3, -1], [5.9, 1]]) laidFlank(m, f, u, way, { o0: -11.4, o1: -D, y0: FOOT, top: 41.3 }, white, 25 + way); m.flat(f, [[4.3, -11.4, 41.3], [5.9, -11.4, 41.3], [5.9, -D, 41.3], [4.3, -D, 41.3]], [0, 0, 1], { ...LIME, whole: true });
  // on the roof: panels turned due south on a frame, the tarred stack, boxes, the rail along the back
  const P = f.at(5.7, -5.34, 0), Q = f.at(13.1, -0.36, 0), g = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), LONG = Math.hypot(Q[0] - P[0], Q[2] - P[2]), slope = { top: [-0.77, 45.65], foot: [0, 43.9] };
  if (fine) solarPanels(m, g, { u0: 0, u1: LONG, ...slope, across: 12, down: 2, lift: 0.03, cells: of('slate', 0x232a42), frame: of('concrete', 0x6b7077) }); else m.flat(g, [[0, 0, 43.9], [LONG, 0, 43.9], [LONG, -0.77, 45.65], [0, -0.77, 45.65]], [0, 1, 0.5], { ...of('slate', 0x28304a), whole: true });
  m.flat(g, [[0, -0.14, 43.86], [LONG, -0.14, 43.86], [LONG, -0.91, 45.6], [0, -0.91, 45.6]], [0, -1, -0.5], { ...of('sheet', 0x5a5650), whole: true }); if (fine) for (let i = 0; i <= 6; i++) { const u = 0.05 + ((LONG - 0.1) * i) / 6; m.mesh.bar(g.at(u, -0.75, ROOF), g.at(u, -0.75, 45.6), 0.035, IRON, 5); m.mesh.bar(g.at(u, 0, ROOF), g.at(u, 0, 43.95), 0.035, IRON, 5); m.mesh.bar(g.at(u, 0, ROOF + 0.05), g.at(u, -0.75, ROOF + 0.05), 0.03, IRON, 5); }
  m.box(f, 14.6, 15.6, -8.0, -7.0, ROOF - 0.05, 45.35, TAR, { back: true }); m.box(f, 14.45, 15.75, -8.15, -6.85, 45.35, 45.68, TAR, { back: true, under: true }); m.box(f, 16.3, 18.6, -6.3, -4.0, ROOF - 0.05, 44.55, of('render', 0xc9cac6), { back: true });
  if (fine) { m.box(f, 16.2, 18.7, -6.4, -3.9, 44.55, 44.64, of('concrete', 0x8b8a86), { back: true, under: true }); m.box(f, 12.9, 13.3, -1.3, -0.9, ROOF, 44.2, IRON, { back: true }); m.box(f, 14.8, 15.3, -2.3, -1.8, ROOF, 44.45, of('render', 0xb9bab6), { back: true }); for (const [u, o] of [[11.5, -7.2], [3.0, -6.6]]) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: 10, rings: [[0.17, ROOF], [0.17, 44.0], [0.26, 44.02], [0.2, 44.18], [0.01, 44.22]], ...WHITE }); }
    tubeRail(m, f, [[0.5, -3.0, ROOF], [0.5, -6.0, ROOF], [0.5, -9.4, ROOF], [3.1, -9.4, ROOF], [5.7, -9.4, ROOF], [8.3, -9.4, ROOF]], { high: 1.0, look: WHITE }); m.mesh.bar(f.at(0.6, -8.8, ROOF), f.at(0.6, -8.8, 45.5), 0.03, IRON, 6); m.mesh.bar(f.at(0.3, -8.8, 45.2), f.at(0.95, -8.8, 45.2), 0.018, IRON, 5); m.mesh.bar(f.at(0.95, -8.8, 45.05), f.at(0.95, -8.8, 45.4), 0.03, IRON, 5); }
}

// The cushions of thrift on both sides of the path, their flowers over. A row of landmarks.js, so that they are drawn for how near the path is, not the signal house.
export const ISLAND_THRIFT = [219, -7658];
export function islandThrift(m) { OWN.gardens.roundislandthrift.forEach(([, x, z, y, r, h], i) => { if (m.level >= 1 || i % 3 === 0) seedThrift(m, [x, z, y], m.level < 1 ? r * 1.6 : r, h, { seed: i + 1 }); }); }

// In the yard and along the way in: the white block by the path, the gate posts, the old plank fence towards the signal house.
function yard(m) {
  const f = new Frame(...K_FRAME), fine = m.level > 1, lime = (s) => ({ much: 0.16, seed: s });
  castMass(m, f, { ring: [[5.9, 26.9], [7.5, 26.9], [7.5, 25.2], [5.9, 25.2]], y0: 39.0, top: 43.2, look: LIME, stain: lime(3), nose: 0.03 }); const e = end(f, 7.5, 1); plate(m, e.g, 0, ...e.at(25.3, 26.0), 42.3, 43.0, of('concrete', 0xb39a92));
  castMass(m, f, { ring: [[3.92, 23.07], [4.4, 23.07], [4.4, 22.6], [3.92, 22.6]], y0: 39.0, top: 41.9, look: of('concrete', 0x64625f), stain: STAIN, nose: 0.02 });
  for (const o of [-11.95, -10.7]) castMass(m, f, { ring: [[-3.25, o + 0.2], [-2.85, o + 0.2], [-2.85, o - 0.2], [-3.25, o - 0.2]], y0: 39.0, top: 41.5, look: LIME, stain: lime(5), nose: 0.03 });
  // the terrace's front wall, limewashed stone
  castMass(m, f, { ring: wallRing([[-4.3, -3.5], [-3.9, 4.4], [-0.7, 3.6], [6, 3.5], [8.1, 4.9], [8.4, 3.6]], -0.5), y0: 35.5, top: 40.85, look: of('coursed', 0xd2cfc9), stain: { much: 0.5, seed: 9 }, nose: 0.05 });
  if (!fine) return; const A = [6.9, 24.2], n = 6; for (let i = 0; i < n; i++) { const u = A[0] + i * 1.1, o = A[1] - i * 0.55; m.box(f, u - 0.05, u + 0.05, o - 0.05, o + 0.05, 39.4, 41.0, of('boards', 0x77736b), { back: true }); if (i < n - 1) for (const y of [39.95, 40.35, 40.75]) m.mesh.bar(f.at(u, o + 0.06, y), f.at(u + 1.1, o - 0.49, y), 0.05, of('boards', [0x8f8b83, 0x827e76, 0x9a968d][i % 3]), 4); }
}

// The screen of concrete at the terrace's west end, which falls away beside some steps, and the pillar behind it with its beam to the tower.
function westEnd(m) {
  const f = new Frame(...K_FRAME), line = (o) => (o < -14.9 ? 42.5 : 42.5 - ((o + 14.9) * 1.75) / 3.5); castMass(m, f, { ring: [[-2.75, -22.9], [-2.45, -22.9], [-2.45, -14.9], [-2.75, -14.9]], y0: 39.3, top: 42.5, look: SHADE, stain: STAIN, nose: 0.02 });
  castMass(m, f, { ring: [[-2.75, -14.9], [-2.45, -14.9], [-2.45, -11.9], [-2.75, -11.9]], y0: 39.3, top: (u, o) => line(o), look: SHADE, stain: STAIN, nose: 0.02 }); m.box(f, -2.85, -2.35, -23.0, -11.9, 39.3, 40.75, PALE, { back: true });
  castMass(m, f, { ring: [[8.0, -22.2], [8.9, -22.2], [8.9, -23.2], [8.0, -23.2]], y0: 39.5, top: 43.8, look: PALE, stain: STAIN, nose: 0.03 }); m.box(f, 8.2, 8.7, -22.2, -18.9, 42.75, 43.15, CAST, { back: true, under: true });
  if (m.level > 1) { for (let i = 0; i < 6; i++) m.box(f, -2.45, -1.2, -12.4 - i * 0.45, -11.95 - i * 0.45, 39.3, 39.85 + i * 0.3, CAST, { back: true }); for (const u of [-2.3, -1.25]) tubeRail(m, f, [[u, -12.1, 39.9], [u, -14.9, 41.7]], { look: IRON, high: 0.95 }); }
}
// The floor the old fog horns stood on, above the rocks behind the tower.
function oldHornHouse(m) {
  const f = new Frame(...K_FRAME); castMass(m, f, { ring: [[6.4, -22.6], [15.3, -22.6], [15.3, -28.8], [6.4, -28.8]], y0: 36.0, top: 40.95, look: CAST, stain: { ...STAIN, grown: 0x8a7a45, low: 38.5 }, nose: 0.05 }); m.box(f, 6.25, 15.45, -28.95, -22.45, 40.6, 40.78, PALE, { back: true, under: true });
  castMass(m, f, { ring: [[14.5, -27.9], [15.3, -27.9], [15.3, -28.8], [14.5, -28.8]], y0: 40.9, top: 41.8, look: PALE, stain: STAIN, nose: 0.05 }); if (m.level > 1) { m.box(f, 14.9, 15.1, -24.6, -24.4, 40.9, 42.0, WHITE, { back: true }); tubeRail(m, f, [[15.0, -22.9, 40.95], [15.0, -24.5, 40.95], [11.5, -25.6, 40.95]], { look: WHITE }); }
}
// The small store at the terrace's corner, white in front.
function store(m) { const f = new Frame(...K_FRAME); castHut(m, f, { u0: 11.6, u1: 14.1, o0: 6.75, o1: 9.9, y0: 37.5, top: 41.0, look: LIME, stain: { much: 0.2 }, bands: [[40.82, 41.0, 0.08, CAST]] }); }

function lookoutTall(m) {
  const f = new Frame(...T_FRAME), L = 4.74, D = 4.09, E = end(f, L, 1), W = end(f, 0, -1), [a, b] = E.at(-3.45, -2.6);
  castHut(m, f, { u0: 0, u1: L, o0: -D, o1: 0, y0: 41.3, top: 46.04, roof: 45.9, rim: 0.3, look: CAST, stain: { ...STAIN, seed: 11 }, bands: [[45.15, 45.4, 0.08, SHADE], [45.4, 45.62, 0.14, null], [45.62, 46.04, 0.28, null]] });
  leaf(m, E.g, 0.02, a, b, 42.45, 44.85); if (m.level < 2) return; m.box(E.g, a - 0.1, b + 0.1, 0, 0.07, 44.85, 44.97, PALE, { under: true }); m.box(E.g, a - 0.15, b + 0.15, 0, 0.45, 41.8, 42.42, CAST); m.pipe(W.g, W.at(-0.3)[0], 0, 42.3, 45.15, IRON); castCrack(m, W.g, [[W.at(-3.1)[0], 45.1], [W.at(-2.8)[0], 44.1], [W.at(-2.95)[0], 43.0]], { w: 0.03, o: 0.004, look: DARK, seed: 13 });
}
function lookoutLong(m) {
  const f = new Frame(...F_FRAME), L = 8.65, D = 4.35, B = f.back(0, 0), W = end(f, 0, -1), skin = { ...PALE, whole: true, color: m.level > 1 ? castStain(PALE, { ...STAIN, seed: 21 }) : PALE.color };
  castHut(m, f, { u0: 0, u1: L, o0: -D, o1: 0, y0: 41.0, top: 45.26, look: PALE, stain: { ...STAIN, grown: 0x8f8046, low: 42.4, seed: 21 } });
  for (const [a, b] of [[2.9, 4.5], [5.6, 6.85]]) { m.box(B, -b, -a, D - 0.05, D + 0.012, 43.0, 44.4, SLIT, { under: true }); if (m.level > 1) m.box(B, -b - 0.1, -a + 0.1, D, D + 0.12, 44.4, 44.56, skin, { under: true }); } if (m.level > 1) for (const u of [2.72, 4.55, 5.42, 6.9]) m.box(B, -u - 0.18, -u, D, D + 0.14, 42.2, 44.56, PALE);
  // what is left of its lime wash on the side towards the lighthouse
  plate(m, W.g, 0, ...W.at(-4.2, -0.5), 44.7, 45.05, LIME); plate(m, W.g, 0, ...W.at(-4.2, -2.9), 43.5, 44.7, of('render', 0xcfcdc6)); plate(m, W.g, 0, ...W.at(-2.4, -0.9), 42.5, 43.6, of('render', 0xc6c2b8)); plate(m, f, 0, 3.4, 3.95, 43.4, 43.98, SLIT);
}
export const ROUNDISLAND = { 311312584: built(signalHouse), 886820247: built(keepers, yard, westEnd), 886820243: built(oldHornHouse), 886820239: built(store), 311312582: built(lookoutTall), 311312583: built(lookoutLong) };
