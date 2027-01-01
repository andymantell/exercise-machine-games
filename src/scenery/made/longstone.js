// The Heritage Centre at Longstone, St Mary's (72499642), as P1659 has it from the lane in May 2008: a long low shed of rough dark blue boards under grey asbestos, pale blue doors and verges, a roof that comes down over a verandah, a climber over its farther half,
// and before it a terrace with a rope on pale blue posts, over a bank of valerian, echiums and daisies held up by a dry stone wall. Solved with the laser survey to 0.9 pixels; the near half of the roof still stands in the survey, 5 cm from this.
// It is a cafe and a hostel now (the hostel, built about 2018, is the tall roof in the survey where the grown-over half was). The photograph is followed, so the low half is drawn; which year is wanted is asked.
// Judged: the second bay behind the grown-over half (the near half's run on), the far end, the back, what stands in the verandah's shade. Left out: two people, the words on the small blue sign, which can't be read, and a few white letters on the near end.
// M: u along the front from near its south-west corner, o out towards the lane; heights are above mean sea level. Lane, hedges, sunk ground and plants: tools/scenery/own/longstone.json.
import { shiplap } from '../kit.js';
import { Frame } from '../parts.js';
import { sward } from '../thicket.js';
import OWN from './own.gen.js';
import { built, gloss, hexes, landTable, of, turnedAt } from '../kit/basics.js';
import { slackWire, telegraphPole } from '../kit/fittings.js';
import { netChair, picnicTable } from '../kit/furniture.js';
import { stoneSteps } from '../kit/metal.js';
import { echiumRosette, grow, ivyCoat, leafMound, roofIvy } from '../kit/planting.js';
import { eaveBoards, oldSheets, rolledRidge, vergeStrip } from '../kit/roofs.js';
import { frenchDoors } from '../kit/windows.js';
import { dryWall, heapedWall, ropePosts } from '../kit/yardwalls.js';

const M = new Frame(1866.261, -1309.415, 0.90373637, -0.42808944);
const A = 2.03, B = 41.6, FLOOR = 26.95, FOOT = 26.2, RIDGE = [-3.07, 30.91], EAVE = [0.17, 29.27], VALLEY = [-6.1, 29.3], RIDGE2 = [-9.35, 30.95], BACK = [-12.62, 29.35], DEEP = -12.45, V = [16.4, 24, 1.52, 28.65]; // V: the verandah, from u to u, its edge
const BLUE = of('boards', 0x2c5086), SHADE = of('boards', 0x1d3459), PALE = gloss(0x8fb4ee), POST = of('boards', 0x2b4f96), BLACK = gloss(0x1d2024, 'black'), DARK = of('render', 0x15171b), GREY = of('boards', 0x6d6a66), CREAM = of('render', 0xe3d6a4);
const leaves = (list) => list.map((h) => of('render', h));
const SHEETS = [0x5f6869, 0x576061, 0x68716f, 0x5b6462, 0x646c6c], ASBESTOS = { pitch: 0.146, deep: 0.05 };
const under = (o) => EAVE[1] - 0.05 + (o - EAVE[0]) * (RIDGE[1] - EAVE[1]) / (RIDGE[0] - EAVE[0]); // the underside of the front slope

// A wall of rough level boards with its holes, [u, y] points along its top.
function boards(m, g, { u0, u1, top, holes = [], look = BLUE, seed = 1 }) {
  m.wall(g, { u0, u1, y0: FOOT, top, look, holes }); const high = Math.max(...top.map((p) => p[1]));
  const span = (y) => { let a = null, b = null; for (let i = 1; i < top.length; i++) { const [p, q] = top[i - 1], [r, s] = top[i], at = (v) => p + ((r - p) * (v - q)) / (s - q); if (Math.max(q, s) < y) continue; const l = q >= y ? p : at(y), n = s >= y ? r : at(y); a = a === null ? l : Math.min(a, l); b = b === null ? n : Math.max(b, n); } return a === null ? [0, 0] : [a, b]; };
  shiplap(m, g, { y0: FOOT, y1: high, span, holes }, look, { high: 0.152, thick: 0.022, seed, vary: 0.28 });
}
const doorway = (u0, u1, y1) => ({ u0, u1, y0: FLOOR, y1, style: null, sill: false, deep: 0.24 });

function house(m) {
  const f = M, near = m.level > 2, fine = m.level > 1, W = f.across(A, 0, -1), E = f.across(B, 0, 1), N = f.back(0, DEEP), glass = { rows: 1, paint: PALE, brass: false, sill: 0.58, o: -0.2, style: { grid: [1, 1] } };
  // the front as far as the verandah: two pairs of doors, one leaf standing open, and a small window
  const pairs = [doorway(2.77, 4.74, 28.89), doorway(6.5, 8.5, 28.89)], small = { u0: 14.82, u1: 15.82, y0: 27.65, y1: 28.89, style: { split: [], grid: [1, 1] }, make: 'casement', paint: PALE, frame: 0.07, deep: 0.08, sill: false, ajar: false, curtains: 0.5 };
  boards(m, f, { u0: A, u1: V[0], top: [[A, 29.3], [V[0], 29.3]], holes: [...pairs, small], seed: 3 });
  frenchDoors(m, f, [2.86, 4.73, FLOOR, 28.89], glass);
  m.box(f, 6.5, 7.42, -1.3, -1.28, FLOOR, 28.89, DARK); if (fine) m.box(f, 6.56, 7.0, -1.28, -1.1, 27.72, 27.78, WOOD, { under: true }); m.flat(f, [[6.5, -1.28, FLOOR], [7.42, -1.28, FLOOR], [7.42, -0.1, FLOOR], [6.5, -0.1, FLOOR]], [0, 0, 1], DARK); frenchDoors(m, f, [7.5, 8.49, FLOOR, 28.89], { ...glass, leaves: 1 });
  if (fine) { m.box(f, 6.5, 6.57, -0.15, -0.03, FLOOR, 28.89, PALE, { under: true }); m.box(f, 6.57, 7.5, -0.15, -0.03, 28.82, 28.89, PALE, { under: true }); }
  const leaf = turnedAt(f, 6.56, 0.02, -1.83); if (fine) { const B = (a, b, y, z) => m.box(leaf, a, b, -0.025, 0.025, y, z, PALE, { under: true, back: true }); B(0, 0.1, FLOOR + 0.01, 28.82); B(0.78, 0.88, FLOOR + 0.01, 28.82); B(0.1, 0.78, 28.72, 28.82); B(0.1, 0.78, FLOOR + 0.01, FLOOR + 0.58); } // the open leaf stands out over the terrace: one sees the dark room through its glass
  // behind the verandah, and the room that comes out flush with its edge
  boards(m, f, { u0: V[0], u1: B, top: [[V[0], 29.3], [B, 29.3]], holes: [doorway(18.3, 19.5, 28.85)], look: SHADE, seed: 7 }); frenchDoors(m, f, [18.3, 19.5, FLOOR, 28.85], glass);
  const r = V[2] - 0.08, low = new Frame(...at(0, r), f.t[0], f.t[1]); boards(m, low, { u0: 21.8, u1: V[1], top: [[21.8, under(r)], [V[1], under(r)]], look: SHADE, seed: 11 });
  for (const [u, way, s] of [[21.8, -1, 1], [V[1], 1, -1]]) boards(m, f.across(u, 0, way), { u0: Math.min(0, s * r), u1: Math.max(0, s * r), top: s > 0 ? [[0, under(0)], [r, under(r)]] : [[-r, under(r)], [0, under(0)]], look: SHADE, seed: 13 + u });
  m.box(f, V[0] - 0.02, V[0] + 0.1, V[2] - 0.14, V[2] - 0.02, FOOT, under(V[2] - 0.08), POST, { back: true }); // the post at its corner, and the board up its open side
  for (const s of [1, -1]) m.flat(f, [[V[0] + (s > 0 ? 0.04 : 0), 0.02, under(0) - 0.24], [V[0] + (s > 0 ? 0.04 : 0), V[2], under(V[2]) - 0.24], [V[0] + (s > 0 ? 0.04 : 0), V[2], under(V[2]) + 0.03], [V[0] + (s > 0 ? 0.04 : 0), 0.02, under(0) + 0.03]], [s, 0, 0], { ...POST, whole: true });
  // the ends, two gables to each, and the back
  const gables = (g, s, look, seed) => { const P = (o, y) => [s * o, y - 0.06], order = (l) => (s > 0 ? l : l.reverse()); boards(m, g, { u0: Math.min(s * VALLEY[0], 0), u1: Math.max(s * VALLEY[0], 0), top: order([P(...VALLEY), P(...RIDGE), P(0, EAVE[1] + 0.08)]), look, seed }); boards(m, g, { u0: Math.min(s * DEEP, s * VALLEY[0]), u1: Math.max(s * DEEP, s * VALLEY[0]), top: order([P(DEEP, BACK[1] + 0.08), P(...RIDGE2), P(...VALLEY)]), look, seed: seed + 1 }); };
  gables(W, 1, SHADE, 21); gables(E, -1, GREY, 23); boards(m, N, { u0: -B, u1: -A, top: [[-B, 29.38], [-A, 29.38]], look: SHADE, seed: 25 });
  // the roof: two bays of big wavy sheets in two lengths to a slope
  const slope = (u0, u1, top, foot, seed) => oldSheets(m, f, { u0, u1, rows: [top, [(top[0] + foot[0]) / 2, (top[1] + foot[1]) / 2], foot], wide: 1.05, tones: SHEETS, seed }, ASBESTOS);
  slope(A - 0.1, V[0], RIDGE, EAVE, 3); slope(V[0], V[1] + 0.06, RIDGE, [V[2], V[3]], 5); slope(V[1] + 0.06, B + 0.1, RIDGE, EAVE, 7); slope(A - 0.1, B + 0.1, RIDGE, VALLEY, 9); slope(A - 0.1, B + 0.1, RIDGE2, VALLEY, 11); slope(A - 0.1, B + 0.1, RIDGE2, BACK, 13);
  const soffit = of('boards', 0x1b2c50); if (m.level > 0.5) m.flat(f, [[V[0] + 0.05, 0, under(0) - 0.03], [V[1], 0, under(0) - 0.03], [V[1], V[2] - 0.03, under(V[2]) - 0.02], [V[0] + 0.05, V[2] - 0.03, under(V[2]) - 0.02]], [0, 0, -1], soffit);
  rolledRidge(m, f, A - 0.1, B + 0.1, ...RIDGE, 0.506, of('sheet', 0x525a5b), { seed: 2 }); rolledRidge(m, f, A - 0.1, B + 0.1, ...RIDGE2, 0.5, of('sheet', 0x525a5b), { seed: 4 }); if (fine) m.box(f, A, B, VALLEY[0] - 0.13, VALLEY[0] + 0.13, VALLEY[1] - 0.02, VALLEY[1] + 0.05, of('sheet', 0x555b5b), { under: true });
  for (const [a, b, [o, y]] of [[A - 0.02, V[0], EAVE], [V[0], V[1], [V[2], V[3]]], [V[1], B, EAVE]]) eaveBoards(m, f, a, b, o, y, { deep: 0.16, inn: 0.16, look: SHADE, spout: BLACK }); eaveBoards(m, f, A, B, BACK[0], BACK[1], { deep: 0.16, inn: 0.16, look: SHADE, spout: BLACK, way: -1 });
  const trim = { ...PALE, whole: true }, E1 = (s) => [[s * VALLEY[0], VALLEY[1]], RIDGE.map((v, i) => (i ? v : s * v)), [s * EAVE[0], EAVE[1]]], E2 = (s) => [[s * BACK[0], BACK[1]], RIDGE2.map((v, i) => (i ? v : s * v)), [s * VALLEY[0], VALLEY[1]]]; for (const e of [E1, E2]) { vergeStrip(m, W, e(1), 0.03, 0.12, 0.2, 0.03, trim); vergeStrip(m, E, [...e(-1)].reverse(), 0.03, 0.12, 0.2, 0.03, { ...GREY, whole: true }); }
  if (!fine) return;
  m.box(f, 2.32, 2.66, 0, 0.16, 28.87, 29.12, CREAM, { under: true }); m.box(f, 17.55, 17.9, 0, 0.14, 28.5, 28.75, CREAM, { under: true }); m.box(f, 2.28, 2.32, 0, 0.17, 28.85, 29.14, DARK, { under: true }); // the lamps
  const S = (u0, u1, y0, y1, k, o = 0.046) => m.flat(f, [[u0, o, y0], [u1, o, y0], [u1, o, y1], [u0, o, y1]], [0, 1, 0], k); m.box(f, 5.31, 6.05, 0, 0.043, 28.1, 28.37, of('render', 0x1f8fdc), { under: true }); S(5.31, 6.05, 28.1, 28.155, of('render', 0xd060a8)); S(5.95, 6.0, 28.3, 28.34, of('render', 0x6fc060)); // the small sign: its word can't be read and is left out
  m.box(f, 13.0, 13.05, 0, 0.02, 29.02, 29.05, BLACK); if (near) m.mesh.bar(f.at(5.0, 0.02, 29.05), f.at(5.0, 0.16, 28.72), 0.012, BLACK, 5);
}
function at(u, o) { const [x, , z] = M.at(u, o, 0); return [x, z]; }

// The climber: from the ridge down over the eave, and down the front beyond the verandah's room, where it meets the shrubs.
const PALE_IVY = leaves([0x687f34, 0x586e2c, 0x768a3e, 0x4a6022, 0x82904a]), OLD_IVY = leaves([0x566e30, 0x4a602a, 0x687c3c, 0x3e5224, 0x736f4e]);
function climber(m) {
  const f = M, L = (V[2] - RIDGE[0]), part = (EAVE[0] - RIDGE[0]) / L, left = (t) => (t < part ? 19.7 + 0.5 * Math.sin(t * 9) : 19.7 + ((t - part) / (1 - part)) * 2.7), right = (t) => 34.5 - (6.7 * t) / part;
  roofIvy(m, f, { u0: 19, u1: 35, top: RIDGE, foot: [V[2], V[3]], spread: (u, t) => { const e = Math.min(u - left(t), right(t) - u) + 0.25 * Math.sin(u * 2.9) + 0.25 * Math.sin(t * 17 + u); return u > V[1] && t > part + 0.05 ? 0 : Math.min(1.4, e * 1.6 + 0.3); }, deep: 0.24, mane: 0.26, leaves: 260, size: 0.12, looks: PALE_IVY, seed: 5 });
  ivyCoat(m, f, { u0: 24.1, u1: 33, y0: 26.5, y1: 29.3, o: 0.03, deep: 0.3, leaves: 200, size: 0.13, looks: OLD_IVY, seed: 7, spread: (u, y) => 1.5 - Math.max(0, u - 30) * 0.55 - Math.max(0, y - 28.8 - 0.3 * Math.sin(u * 2)) * 2 });
  if (m.level < 1) { leafMound(m, [...at(26.3, 1.2), 26.3], 2.4, 2.7, { looks: OLD_IVY, afar: OLD_IVY, seed: 3 }); return; }
  for (const [u, o, r, h, s] of [[24.4, 1.5, 0.9, 2.7, 1], [25.5, 1.3, 1.2, 2.9, 2], [27.0, 1.4, 1.3, 2.5, 3], [28.8, 1.6, 1.4, 2.1, 4], [30.8, 1.5, 1.4, 1.8, 5], [32.9, 1.6, 1.4, 1.5, 6]]) leafMound(m, [...at(u, o), 26.3], r, h, { looks: OLD_IVY, afar: OLD_IVY, many: 700, size: 0.1, loose: 1.6, inside: of('render', 0x3a4a22), seed: s });
}

// The survey's ground before the house, every 4 m along and nearer together across.
const LAND = landTable([-12, -8, -4, 0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40], [2, 3, 4, 6, 8, 9, 10, 12, 14, 16], [
  [25.98, 26.06, 26.04, 26.32, 26.5, 26.5, 26.5, 26.41, 26.5, 26.5, 26.5, 26.5, 26.5, 26.5], [25.83, 25.89, 25.89, 25.88, 26.44, 26.31, 26.4, 26.06, 26.5, 26.5, 26.5, 26.6, 26.6, 26.6], [25.68, 25.71, 25.72, 25.72, 25.9, 26.01, 26.0, 25.88, 26.38, 25.95, 26.5, 26.87, 26.98, 26.88], [25.4, 25.37, 25.37, 25.34, 25.32, 25.47, 25.64, 25.74, 25.73, 25.74, 26.4, 26.82, 26.84, 26.75], [25.11, 25.03, 24.97, 24.78, 24.73, 24.79, 25.09, 25.29, 25.74, 25.73, 26.12, 26.62, 26.65, 26.46],
  [24.97, 24.85, 24.75, 24.6, 24.57, 24.64, 24.78, 24.99, 25.48, 25.68, 25.9, 26.44, 26.36, 26.28], [24.82, 24.68, 24.56, 24.49, 24.51, 24.58, 24.66, 24.74, 25.08, 25.34, 25.58, 26.18, 26.1, 26.1], [24.54, 24.35, 24.36, 24.43, 24.37, 24.43, 24.74, 24.69, 24.54, 24.57, 24.83, 25.35, 25.38, 25.64], [24.31, 24.24, 24.53, 24.21, 24.1, 24.14, 24.5, 24.91, 24.49, 24.31, 24.29, 24.42, 24.56, 24.75], [24.31, 24.37, 24.24, 23.9, 23.8, 23.85, 24.19, 24.42, 24.27, 24.14, 24.1, 24.17, 24.1, 24.11]]);
const BOULDER = hexes([0x8f7f70, 0x7d7064, 0xa08f7e, 0x8a7565, 0x6f665c]), DECK = 26.57, WARM = [0x9f8e80, 0x908177, 0xaa9887, 0x8c7c71, 0x9c8676, 0xb0a292, 0x82776e], STONES = WARM.map((h) => of('concrete', h)), WOOD = of('boards', 0xa9744a), LOG = of('boards', 0x8d8272);

function terrace(m) {
  const f = M, near = m.level > 2, fine = m.level > 1; m.box(f, A - 1.2, V[1], 0, 2.72, 25.6, DECK, of('concrete', 0x9a9388), { back: true });
  dryWall(m, f, [[0.6, 2.85, 25.7, 26.62], [5, 2.85, 25.7, 26.6], [12, 2.85, 25.7, 26.6], [V[1], 2.85, 25.7, 26.6]], 1, 5, near ? 0.3 : 0.5, { looks: STONES });
  if (!fine) return; // posts of a pale blue and the rope between them
  const posts = [0.67, 3.43, 6.34, 9.32, 12.8, 16.48, 20.45, 24.0], line = posts.map((u) => [u, 2.5, DECK - 0.02]); ropePosts(m, f, line, { high: 0.72, sag: 0.1, hex: 0xa9c4ee, rope: of('render', 0xb4cdf2) }); if (near) for (const u of posts) m.box(f, u - 0.06, u + 0.06, 2.44, 2.56, DECK + 0.68, DECK + 0.73, of('boards', 0xb7cdf0), { back: true, under: true });
  for (const [u, o] of [[1.9, 1.35], [6.3, 1.5], [14.0, 1.3], [16.4, 1.35]]) picnicTable(m, f, u, o, DECK, WOOD);
  for (const [u, o, t] of [[4.0, 1.5, 0.6], [3.5, 0.8, -0.8], [10.4, 1.7, 0.3], [11.9, 1.6, 2.6], [10.9, 0.8, 1.4], [18.8, 1.5, 0.4], [19.6, 1.3, 2.9]]) netChair(m, f, u, o, DECK, t);
  m.mesh.lathe({ x: at(11.1, 1.3)[0], z: at(11.1, 1.3)[1], sides: near ? 24 : 10, rings: [[0.02, DECK], [0.24, DECK + 0.02], [0.04, DECK + 0.06], [0.035, DECK + 0.68], [0.52, DECK + 0.69], [0.52, DECK + 0.72], [0.02, DECK + 0.725]], ...of('boards', 0x22262a) }); // a round dark table between the black chairs
  for (const [u, o, h, r] of [[7.7, 2.95, 0.72, 0.13], [8.25, 2.95, 0.66, 0.14], [3.15, 3.0, 0.5, 0.12]]) m.mesh.lathe({ x: at(u, o)[0], z: at(u, o)[1], sides: near ? 12 : 6, rings: [[r, 25.7], [r * 1.02, DECK + h - 0.02], [r * 0.9, DECK + h], [0.01, DECK + h + 0.01]], ...LOG }); // old timber stumps at its edge
}

// The bank below: walls of field stones, steps, a board painted orange with a white disc, and the big soft plants that the garden list has not.
const GREEN = leaves([0x465f28, 0x54702f, 0x3b5222, 0x627e3a, 0x33491e]), SILVER = leaves([0x6a7459, 0x5b664b, 0x7b8568, 0x4f593e, 0x726f5a]), BROWNISH = leaves([0x77793a, 0x66692f, 0x868442, 0x5b5f2a, 0x8a7a42]), LIME = leaves([0x6d7d2c, 0x5e6f28, 0x7c8b36, 0x4f5f22]), DUSK = leaves([0x4c5630, 0x5b6238, 0x6a6442, 0x3f4a2a, 0x746a4c]);
function bank(m) {
  const f = M, near = m.level > 2, fine = m.level > 1, foot = (u, o) => LAND(u, o) - 0.15, run = (l) => l.map(([u, o, h]) => [u, o, foot(u, o), LAND(u, o) + h]);
  dryWall(m, f, run([[2.2, 7.9, 0.5], [3, 8.0, 0.85], [4, 8.15, 1.0], [5.3, 8.2, 1.2], [6.4, 8.3, 1.0], [7.6, 8.3, 1.2], [8.9, 8.45, 1.0], [10, 8.5, 1.15], [11.3, 8.6, 0.85], [12.5, 8.7, 0.95], [13.5, 8.8, 0.65], [14.5, 8.9, 0.4]]), 1, 9, 0.34, { looks: STONES });
  dryWall(m, f, run([[5.2, 5.6, 0.75], [7, 5.5, 0.85], [9.5, 5.6, 0.6]]), 1, 13, 0.3, { looks: STONES });
  heapedWall(m, f, run([[-8.2, 9.3, 0.5], [-6.6, 8.3, 0.7], [-5.3, 7.7, 0.75], [-3.9, 7.1, 0.6]]), { tones: BOULDER, wide: 0.6, size: 0.34, seed: 5, shape: { square: 0.6, rough: 0.05, cut: 3, sides: near ? [10, 7] : [6, 4] } }); heapedWall(m, f, run([[-3.5, 6.5, 0.4], [-2.5, 6.1, 0.42], [-1.3, 6.0, 0.3]]), { tones: BOULDER, wide: 0.5, size: 0.28, seed: 7, shape: { square: 0.6, rough: 0.05, cut: 3, sides: near ? [10, 7] : [6, 4] } });
  const mound = ([u, o, r, h, looks, s, more]) => leafMound(m, [...at(u, o), LAND(u, o) - 0.1], r, h, { looks, afar: looks, many: 1100, size: 0.055, loose: 1.8, crown: 1, inside: of('render', 0x3b4226), seed: s, ...more });
  // from far off one or two lumps; from nearer the shrubs one by one
  if (m.level < 1) { mound([-4.5, 6.4, 1.4, 1.9, SILVER, 1]); mound([29, 6, 2.6, 1.6, DUSK, 2]); return; }
  const soft = { size: 0.06, many: 2000, loose: 1, crown: 0, core: 0.88, inside: of('render', 0x4d5440) };
  for (const b of [[-4.3, 5.8, 0.75, 2.0, SILVER, 1, soft], [-5.1, 6.4, 0.8, 2.4, SILVER, 2, soft], [-4.3, 6.9, 0.75, 1.65, SILVER, 3, soft], [-6.0, 7.0, 0.85, 2.1, SILVER, 4, soft], [-3.6, 5.2, 0.65, 1.4, SILVER, 5, soft], [-5.5, 7.7, 0.6, 1.25, SILVER, 6, soft], [-6.9, 7.8, 0.75, 1.6, SILVER, 7, soft], [1.1, 3.4, 0.62, 0.72, BROWNISH, 3], [0.3, 5.6, 0.6, 0.85, LIME, 4], [-0.5, 6.3, 0.5, 0.8, LIME, 5], [-1.9, 7.0, 0.45, 0.85, DUSK, 12], [4.0, 6.9, 0.72, 1.15, BROWNISH, 6], [6.1, 8.9, 0.6, 0.9, LIME, 7], [9.0, 7.6, 0.6, 1.25, BROWNISH, 8], [12.9, 9.5, 0.55, 0.9, BROWNISH, 9], [15.5, 7.6, 0.8, 1.3, LIME, 10], [17.0, 9.2, 0.7, 1.0, LIME, 11]]) mound(b);
  for (const [u, o, r, h, k, s] of [[-1.2, 4.3, 0.7, 0.6, GREEN, 41], [2.7, 4.4, 0.75, 0.75, GREEN, 42], [2.6, 6.9, 0.6, 0.7, GREEN, 43], [6.8, 4.5, 0.75, 0.7, GREEN, 44], [8.5, 4.9, 0.7, 0.6, GREEN, 45], [10.6, 5.1, 0.8, 0.75, GREEN, 46], [12.4, 5.8, 0.8, 0.95, GREEN, 47], [14.3, 5.3, 0.8, 0.85, DUSK, 48], [16.4, 5.3, 0.9, 0.9, GREEN, 49], [17.9, 5.6, 0.9, 1.0, GREEN, 50], [10.9, 7.6, 0.65, 1.1, GREEN, 51], [13.9, 7.5, 0.7, 1.2, GREEN, 52], [7.4, 9.1, 0.55, 0.95, GREEN, 53], [10.6, 9.3, 0.55, 1.1, GREEN, 54], [15.4, 9.5, 0.6, 1.0, GREEN, 55], [4.9, 9.0, 0.5, 0.6, GREEN, 56], [1.6, 8.3, 0.6, 0.8, GREEN, 57],
    [19, 6.6, 1.1, 1.3, GREEN, 1], [20.5, 8.6, 1.2, 1.6, DUSK, 2], [22.2, 6.2, 1.2, 1.5, OLD_IVY, 3], [23.3, 8.9, 1.3, 1.9, GREEN, 4], [25, 5, 1.3, 1.5, OLD_IVY, 5], [25.8, 9.4, 1.4, 2.0, DUSK, 6], [28, 4.2, 1.3, 1.7, OLD_IVY, 7], [28.6, 9.6, 1.5, 2.0, GREEN, 8], [30.5, 7.0, 1.7, 1.9, GREEN, 9], [31.6, 10.4, 1.5, 1.9, DUSK, 10], [34.4, 11.2, 1.5, 1.8, GREEN, 11], [34, 8.2, 1.7, 1.7, GREEN, 12]]) mound([u, o, r, h, k, 30 + s, { many: 620, size: 0.088, loose: 1.3, inside: of('render', 0x2b3a1e) }]);
  if (!fine) return;
  stoneSteps(m, new Frame(...at(0, 6.9), f.t[0], f.t[1]), -0.3, 0.9, 0, 24.75, 25.35, 4, LOG);
  const q = turnedAt(f, 0.05, 4.7, 0.25), Y = LAND(0.05, 4.7) - 0.16, P = (r, cu, cy, o, n = 26) => Array.from({ length: n }, (_, i) => [cu + r * Math.cos((i / n) * 6.28318), o, cy + r * Math.sin((i / n) * 6.28318)]); m.box(q, -0.3, 0.3, -0.02, 0.02, Y, Y + 0.78, of('render', 0xb5602e), { back: true }); m.flat(q, P(0.29, 0, Y + 0.31, 0.025), [0, 1, 0], of('render', 0xe9e9e4)); m.flat(q, P(0.1, 0.17, Y + 0.3, 0.028, 14), [0, 1, 0], of('render', 0x4a342a));
  m.box(f, -4.05, -3.85, 6.85, 7.05, 24.8, LAND(-3.9, 7) + 1.25, of('concrete', 0x9c968a), { back: true }); // the old concrete post
  for (const [u, o, s, h, k] of [[-7.3, 9.6, 0.62, 0.12, 1], [-6.6, 8.95, 0.66, 0.18, 2], [-6.0, 9.25, 0.56, 0.12, 3], [-4.5, 8.1, 0.74, 0.5, 4], [-2.3, 7.1, 0.56, 0.4, 5], [-3.9, 8.8, 0.5, 0.15, 6], [-3.2, 8.5, 0.5, 0.15, 7], [-0.7, 7.5, 0.55, 0.4, 8], [-1.9, 8.4, 0.44, 0.12, 9], [0.0, 8.0, 0.46, 0.15, 10], [-8.2, 10.2, 0.55, 0.15, 11], [-9.1, 10.3, 0.6, 0.35, 12]]) echiumRosette(m, f, u, o, LAND(u, o), s, { high: h, leaves: near ? 34 : 16, seed: k });
  spire(m, -2.3, 7.1, LAND(-2.3, 7.1) + 0.35, 2.1, false); spire(m, -9.1, 10.3, LAND(-9.1, 10.3) + 0.3, 1.9, true);
  if (!near) return; // long grass beside the lane, which the photograph is taken from
  sward(m, f, { ring: [[-9.5, 11.6], [-6, 10.9], [-2, 9.9], [2, 9.4], [8, 9.5], [14, 9.9], [14, 10.9], [8, 11.1], [2, 10.6], [-3, 11], [-6.5, 11.9], [-9, 12.6]], floor: (u, o) => LAND(u, o) + 0.02, many: 240, high: [0.08, 0.26], wide: 0.005, thin: 0.25, fine: true, looks: leaves([0x6f9a3a, 0x5d8730, 0x82a848, 0x4f7629]), seed: 4 });
}
// An echium's spire standing over its leaves: last year's, dry and brown, or one just coming into small blue flowers.
function spire(m, u, o, y, high, blue) {
  const n = m.level > 2 ? 26 : 8, [x, z] = at(u, o), lean = 0.05; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, r = 0.03 * (1 - a * 0.7); m.mesh.bar([x + lean * a, y + high * a, z], [x + lean * b, y + high * b, z], r, of('boards', blue ? 0x6a5a48 : 0x6d5140), 6);
    if (m.level > 2) for (let j = 0; j < 7; j++) { const t = i * 1.3 + j * 0.9, c = Math.cos(t), s = Math.sin(t), h = y + high * (a + j / 7 / n), l = 0.05 * (1.2 - a), e = blue && j % 2; m.mesh.bar([x + lean * a, h, z], [x + lean * a + c * l, h + 0.02, z + s * l], e ? 0.011 : 0.006, of('render', e ? 0x6f6fc0 : blue ? 0x6c7446 : 0x7a5c48), 3); } }
}
// two poles with the wire between them, one behind the shed and one far down the lane
function poles(m) { const a = at(42, -13.5), b = [1927.5, -1327.9]; telegraphPole(m, a, 27.0, 36.7); telegraphPole(m, b, 24.3, 33.5); if (m.level > 2) for (const d of [-0.15, 0.15]) slackWire(m, [a[0] + d, 36.4, a[1]], [b[0] + d, 33.2, b[1]], 0.5); }
const garden = (m) => { grow(m, 'longstone'); if (m.level > 2) return grow(m, 'longstonenear'); if (m.level > 1) for (const [kind, x, z, y, size] of OWN.gardens.longstonenear) leafMound(m, [x, z, y], size * 0.4, size * 0.8, { looks: GREEN, flowers: 0.3, flower: of('render', { valerian: 0xa84a7c, creamplume: 0xd8cf9c }[kind] ?? 0xb8265a), petal: 0.08, many: 500, size: 0.09, seed: Math.round(x * 7 - z * 3) }); }; // the many valerians are heavy: from further off round shrubs in flower for half of them

export const LONGSTONE = { 72499642: built(house, climber, terrace, bank, poles, garden) };
