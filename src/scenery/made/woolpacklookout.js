// The lookout of the last war by Woolpack Battery on the Garrison, St Mary's (w991175214): a low room of concrete under a flat slab, half buried in turf, with an open slit all round its seaward side. And the corner of the battery's old wall beside it,
// of great squared granite blocks, with the pillbox that was built into its top.
// Read from P235 (June 2026, from the path to the east), solved with the laser survey within a pixel. Heights are metres over mean sea level. B runs along the lookout's east wall from its south end, o out to the east; C along the head of the battery's south wall from the west, o out of it.
// Seen: the lookout's east and north walls, its slab and the beam under it, the turf heaped against it and worn away at its corner; seven metres of the battery's wall with its ledge, the raised stones at its corner, the pillbox's east wall with its slit; every plant in the joints; the boulders; the thrift.
// Judged: the lookout's seaward sides (their plan is the map's, that they stand open is seen through the slit), the two piers there; the battery's west wall and the top of its walls, which the survey gives; the pillbox from every other side.
import { block } from '../kit.js';
import { Frame } from '../parts.js';
import { plant } from '../garden.js';
import { granite } from '../recipes.js';
import { sward } from '../thicket.js';
import { between, built, hexes, landTable, of } from '../kit/basics.js';
import { castCrack, castMass } from '../kit/concrete.js';
import { torSlab } from '../kit/ground.js';
import { leafMound, mat } from '../kit/planting.js';
import { batter, blockwork } from '../kit/walls.js';
import OWN from './own.gen.js';

const B = new Frame(-226.174, 142.684, 0.3597, -0.9331), C = new Frame(-214.548, 128.507, 5.191, -2.717), W = new Frame(0, 0, 1, 0); // W: the map's own places, [x, z]
const WALL = of('concrete', 0x7d7056), SLAB = of('concrete', 0x5b554a), DARK = of('concrete', 0x1b1a18), EARTH = of('concrete', 0x6b5844), TURF = of('limewash', 0x5f6a36);
const ROOF = 11.92, UNDER = 11.604, SILL = 10.45, DEEP = 9.0;

// The plan of the lookout, from the south end of its east wall round by north.
const PLAN = [[0, 0], [3.11, 0], [3.11, -1.85], [2.5, -3.2], [1.3, -4.1], [-1.7, -3.3], [-2.25, -2.5], [-2.3, -1.65], [-1.5, -0.7], [-0.85, -0.1]];
const inner = (ring, by, [cu, co] = [0.5, -1.9]) => ring.map(([u, o]) => { const l = Math.hypot(u - cu, o - co); return [u + ((cu - u) * by) / l, o + ((co - o) * by) / l]; });
function lookout(m) {
  const grime = { much: 0.9, grown: 0x4f4a3c, low: 10.9, over: 0.7, seed: 3 }, near = m.level > 2, IN = inner(PLAN, 0.3);
  castMass(m, B, { ring: inner(PLAN, -0.16).map((p, i) => [[-0.09, 0.16], [3.27, 0.16], [3.27, -2.0]][i] ?? p), y0: UNDER, top: ROOF, nose: 0.02, under: true, look: SLAB, stain: { much: 1, seed: 9 } });
  // whole walls on the land's side, a low one towards the sea, a beam over the slit
  const run = (from, to, y0, y1, look, d = 0) => castMass(m, B, { ring: [...inner(PLAN.slice(from, to + 1), d), ...inner(PLAN.slice(from, to + 1), d + 0.3).reverse()], y0, top: y1, nose: 0, lid: y1 < UNDER - 0.05, under: y0 > SILL, look, stain: grime });
  run(0, 3, DEEP, UNDER + 0.01, WALL); castMass(m, B, { ring: [PLAN[3], PLAN[4], PLAN[5], PLAN[6], PLAN[7], PLAN[8], PLAN[9], PLAN[0], IN[0], IN[9], IN[8], IN[7], IN[6], IN[5], IN[4], IN[3]], y0: DEEP, top: SILL, nose: 0.02, look: WALL, stain: grime });
  castMass(m, B, { ring: inner([...PLAN.slice(3), PLAN[0]], 0.08).concat(inner([...PLAN.slice(3), PLAN[0]], 0.3).reverse()), y0: 11.38, top: UNDER + 0.01, nose: 0, lid: false, under: true, look: SLAB, stain: grime });
  for (const i of [4, 5]) { const [u, o] = inner([PLAN[i]], 0.24)[0]; castMass(m, B, { ring: [[u - 0.16, o - 0.16], [u + 0.16, o - 0.16], [u + 0.16, o + 0.16], [u - 0.16, o + 0.16]], y0: SILL - 0.02, top: 11.39, nose: 0, lid: false, look: WALL }); }
  if (m.level > 1) m.flat(B, IN.map(([u, o]) => [u, o, 9.95]), [0, 0, 1], of('concrete', 0x3c382f));
  if (near) { castCrack(m, B, [[3.02, 11.5], [3.0, 11.1], [3.05, 10.7]], { o: 0.002, w: 0.007, seed: 2 }); for (const [a, b, c] of [[1.3, 1.46, 0.02], [2.2, 2.5, 0.012], [0.5, 0.58, 0.015]]) m.flat(B, [[a, 0.163, UNDER - 0.002], [b, 0.163, UNDER - 0.002], [b - 0.02, 0.163, UNDER + c + 0.02], [a + 0.03, 0.163, UNDER + c]], [0, 1, 0], DARK); } // where its lower edge has broken away
}

// The turf heaped against the east wall, highest before its middle, and broken off short at the north corner, where feet have worn a hollow to the bare earth.
const RISE = [[-5, 0], [-3.4, 0.12], [-1.8, 0.42], [-0.03, 0.72], [1.28, 1.1], [2.0, 1.26], [2.46, 1.31], [2.85, 1.2], [3.2, 0.95]];
const heap = (u, o) => { let i = 0; while (i < RISE.length - 2 && u > RISE[i + 1][0]) i++; const [a, p] = RISE[i], [b, q] = RISE[i + 1], h = p + ((q - p) * (u - a)) / (b - a), e = Math.max(0, o + (u < -0.5 ? 0.4 : 0)); return 9.86 + h * Math.exp(-((e / 2.1) ** 1.35)) - 0.05 * Math.max(0, e - 3.4); };
const SHORT = [0x5c6a30, 0x6c7236, 0x4d5d28, 0x7d7841, 0x626a31];
function turf(m) {
  if (m.level < 0.5) return; const near = m.level > 2, east = (u) => 2.94 + 0.12 * Math.sin(u * 3.1) + 0.07 * Math.sin(u * 7.3);
  mat(m, B, [-5, 2.95], (u) => (u < -0.6 ? -0.2 - 0.25 * Math.min(2, -0.6 - u) : -0.02), () => 4.6, (u, o) => heap(u, o) - 0.1, { rough: 0.28, thick: near ? 150 : 20, leaf: 0.34, tall: 0.12, long: 0.1, leaves: SHORT, under: [0x5c6735, 0x6b6d3a, 0x515c2e], blades: [0x8a8a4c, 0x77803f, 0x9b9058], step: near ? 0.25 : 1.2 });
  const n = near ? 14 : 3, k = near ? 4 : 1; for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const P = (a, b) => { const o = (a / n) * 3.0, t = b / k, top = heap(2.95, o) - 0.03; return [east(o) + 0.42 * t * t + 0.06 * Math.sin(o * 9 + b * 2.1), o, top + (9.84 - top) * t]; }; m.flat(B, [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], [1, 0, 0.5], { ...EARTH, whole: true, color: EARTH.color.map((v) => v * (0.62 + 0.2 * j + 0.12 * Math.sin(i * 2.7 + j))) }); }
  if (near) sward(m, B, { ring: [[-4, 0], [2.9, 0.03], [3.0, 2.2], [1.5, 3.4], [-4, 3.4]], floor: (u, o) => heap(u, o) - 0.02, many: 420, high: [0.04, 0.12], wide: 0.005, fine: true, looks: [0x5c6c2e, 0x757a3c, 0x4f6028, 0x8a834c].map((c) => of('render', c)), seed: 8 });
}

const BLOCKS = { tones: hexes([0x857f75, 0x8f887b, 0x7b776f, 0x968c7a, 0x88837a, 0x93866f, 0x807c74, 0x75726b, 0x8d8576]), look: of('squared', 0x8d877b), mortar: of('concrete', 0x4a4439), high: [0.34, 0.46], long: [0.45, 1.1], rag: 0.018, joint: 0.007, vary: 0.22, swell: 0.008, split: 0.05, rough: 0.003 }, TAN = { ...BLOCKS, tones: hexes([0xa08d70, 0xa79475, 0x968468, 0x998c76, 0x8d8272]) };
const HEAD = 13.33, LEDGE = 12.02, FOOT = 9.3, END = 0.7, L0 = -10.67, place = (u, o) => { const [x, , z] = C.at(u, o, 0); return [x, z]; };
const LINE = [place(-5.25, 0), [-217.9, 129.5], [-215.65, 128.78], place(0, 0)];
function battery(m) {
  const low = (HEAD - FOOT) * (0.7 / 3.73), south = batter([place(L0, 0), place(END, 0)], [place(L0 - 0.72, low), place(END, low)], FOOT, HEAD), west = batter([[-226.1, 123.5], place(L0, 0)], [[place(L0 - 0.72, low)[0] - place(L0, 0)[0] - 226.1, place(L0 - 0.72, low)[1] - place(L0, 0)[1] + 123.5], place(L0 - 0.72, low)], FOOT, HEAD), w = END - L0, a = -5.25 - L0, long = Math.hypot(-226.1 - place(L0, 0)[0], 123.5 - place(L0, 0)[1]), s = -7.9 - L0;
  const laid = (f, wall, how, seed) => granite(m, f, wall, 'squared', { ...how, seed });
  for (const [u0, u1, y0, y1, how, seed] of [[0, s, FOOT, 11.3, BLOCKS, 5], [0, 0.55, 11.3, HEAD - 0.17, TAN, 6], [0.55, s, 11.3, HEAD, TAN, 7], [s, a, FOOT, HEAD, BLOCKS, 11], [a, -L0, FOOT, LEDGE, BLOCKS, 12], [-L0, w, FOOT, HEAD, BLOCKS, 13]]) laid(south, { u0, u1, y0, top: [[u0, y1], [u1, y1]] }, how, seed); laid(west, { u0: 0, u1: long, y0: FOOT, top: [[0, 13.2], [long - 0.5, 13.3], [long, HEAD - 0.17]] }, BLOCKS, 17);
  for (let i = 0; i < 3; i++) { const g = between(LINE[i], LINE[i + 1]); laid(g.f, { u0: 0, u1: g.long, y0: LEDGE - 0.1, top: [[0, HEAD], [g.long, HEAD]] }, BLOCKS, 23 + i); }
  // the ledge, grown with grass, the walls' tops and the ground they hold up
  const front = [place(-5.2, 0.24), place(0, 0.24)]; m.flat(W, [...LINE, front[1], front[0]].map(([x, z]) => [x, z, LEDGE - 0.01]), [0, 0, 1], { ...TURF, whole: true });
  castMass(m, W, { ring: [[-226.08, 123.5], place(L0 + 0.03, -0.03), place(-5.25, -0.03), [-217.92, 129.46], [-215.65, 128.74], place(END, -0.03), [-214.0, 126.9], [-215.9, 127.5], [-218.4, 128.2], [-219.9, 129.7], [-223.1, 131.5], [-224.9, 123.3]], y0: 11.3, top: (x, z) => (Math.hypot(x - place(L0, 0)[0], z - place(L0, 0)[1]) < 0.4 ? HEAD - 0.18 : HEAD - 0.01), nose: 0.02, open: [0, 1, 2, 3, 4], look: of('concrete', 0x827b6c), stain: { much: 1, grown: 0x5f6a36, low: 13.5, over: 0.5, seed: 14 } });
  castMass(m, W, { ring: [[-225.1, 123.4], [-223.4, 131.9], [-219.8, 129.9], [-218.3, 128.4], [-215.9, 127.7], [-213.6, 126.6], [-213.8, 124.6], [-218, 123.4]], y0: 11, top: 11.77, nose: 0, look: TURF, stain: { much: 0.8, seed: 2 } });
  // the corner's raised stones: two courses of tan blocks under a coping that hangs over at the west end
  const c0 = -10.08, c1 = -7.42, side = between(place(c0, -1), place(c0, 0)), back = between(place(c1, -1), place(c0, -1)); laid(C, { u0: c0, u1: c1, y0: HEAD - 0.18, top: [[c0, 13.88], [c1, 13.88]] }, { ...TAN, high: [0.5, 0.56], long: [0.8, 1.3] }, 31); m.wall(side.f, { u0: 0, u1: 1, y0: HEAD - 0.2, top: [[0, 13.88], [1, 13.88]], look: BLOCKS.look }); m.wall(back.f, { u0: 0, u1: back.long, y0: HEAD - 0.2, top: [[0, 13.88], [back.long, 13.88]], look: BLOCKS.look });
  for (const [u0, u1, y0, y1, k] of [[-10.63, -10.36, 14.1, 14.33, 0x6f6b62], [-10.61, -10.14, 13.88, 14.09, 0x77726a], [-10.35, -9.98, 14.1, 14.35, 0x7b766b], [-10.13, -9.3, 13.88, 14.34, 0x6d6c5c], [-9.28, -8.84, 13.88, 14.36, 0x66694f], [-8.82, -7.98, 13.88, 14.35, 0x87796a], [-7.97, -7.66, 13.88, 14.31, 0x8b857b], [-7.65, -7.42, 13.88, 14.08, 0x7a746a], [-7.64, -7.44, 14.09, 14.29, 0x857e73]]) block(m, C, u0, u1, -0.95, 0.04, y0, y1, of('coursed', k), { c: m.level > 2 ? 0.035 : 0, back: true });
  if (m.level > 2) { const [u, o, y] = [-5.23, 0.33, 11.6], n = 12; m.flat(C, Array.from({ length: n }, (_, i) => [u + 0.085 * Math.cos((i / n) * 6.2832), o + 0.05 - 0.19 * 0.085 * Math.sin((i / n) * 6.2832), y + 0.085 * Math.sin((i / n) * 6.2832)]), [0, 1, 0], DARK); } // a hole through the wall
}

// The pillbox on the wall's top: blocks of concrete under a flat roof, a slit to the east.
function pillbox(m) {
  const g = between([-221.07, 131.72], [-220.57, 129.49]), roof = [[-223.95, 132.9], [-221.09, 131.7], [-220.6, 129.45], [-221.2, 128.9], [-224.5, 129.2]];
  castMass(m, W, { ring: roof, y0: 11.7, top: 14.32, nose: 0.02, open: [1], look: of('concrete', 0x77736a), stain: { much: 1, seed: 6 }, boards: 0.225 });
  blockwork(m, g.f, { u0: 0, u1: g.long, o: 0, y0: 11.7, top: [[0, 14.31], [g.long, 14.31]], holes: [{ u0: 0.25, u1: 0.91, y0: 13.56, y1: 13.74, style: null, sill: false, deep: 0.3 }] }, { tones: [0x6c6860, 0x64605a, 0x757067, 0x5f5b54, 0x706b62], mortar: 0x59554d, size: [0.46, 0.225], look: of('concrete', 0x747067), seed: 4 }); m.flat(g.f, [[0.15, -0.3, 13.45], [1, -0.3, 13.45], [1, -0.3, 13.85], [0.15, -0.3, 13.85]], [0, 1, 0], DARK);
}

// What grows in the joints: [u, o, y, size], each where the photograph has it.
const JOINTS = [[-8.78, 0.32, 11.61, 0.2], [-6.61, 0.35, 11.48, 0.26], [-6.47, 0.41, 11.16, 0.3], [-8.94, 0.57, 10.27, 0.16], [-8.33, 0.58, 10.23, 0.26], [-6.37, 0.52, 10.58, 0.16], [-5.09, 0.48, 10.76, 0.2], [-4.82, 0.15, 12.54, 0.16], [-4.43, 0.21, 12.2, 0.3], [-4.44, 0.33, 11.59, 0.26], [-4.64, 0.44, 10.99, 0.13], [-4.41, 0.56, 10.35, 0.3], [-5.93, 0.47, 10.82, 0.1], [-5.69, 0.24, 12.07, 0.1], [-7.08, 0.48, 10.76, 0.07], [-8.57, 0.03, 13.19, 0.07], [-8.62, 0.11, 12.76, 0.08], [-6.75, 0.56, 10.35, 0.14]];
const GREEN = [0x55702c, 0x648034, 0x47602a, 0x748c3e].map((c) => of('render', c));
function joints(m) {
  if (m.level > 1) for (const [i, [u, o, y, s]] of JOINTS.entries()) { const [x, z] = place(u, o + 0.02); leafMound(m, [x, z, y - s * 0.5], s * 0.62, s * 1.05, { looks: GREEN, many: 1500, size: 0.05, loose: 1.6, seed: i + 2 }); }
  for (const [u, o, r, h] of [[-7.15, -0.5, 0.42, 0.5], [-6.7, -0.55, 0.36, 0.42]]) leafMound(m, [...place(u, o), HEAD - 0.05], r, h, { looks: [0x6b8a2e, 0x7c9a38, 0x58762a, 0x8fa648].map((c) => of('render', c)), many: 1500, size: 0.055, seed: 9 });
  if (m.level > 2) sward(m, W, { ring: [...LINE, place(0, 0.2), place(-5.0, 0.2)], floor: () => LEDGE, many: 420, high: [0.05, 0.2], wide: 0.007, fine: true, looks: GREEN, seed: 12 });
}

// The boulders by the path, grey granite white with lichen, traced from the photograph as they are seen from it; the last is the long flat one in the thrift.
const EYE = [-210.71, 138.1], BOULDERS = [
  { at: [-216.95, 134.69], y: 9.80, deep: 0.90, edge: [[-0.59, 0.19], [-0.57, 0.37], [-0.37, 0.51], [-0.05, 0.55], [0.23, 0.51], [0.45, 0.4], [0.59, 0.19], [0.55, 0.03], [-0.14, 0.0], [-0.46, 0.12]] },
  { at: [-219.21, 136.35], y: 9.71, deep: 1.00, edge: [[-0.73, 0.15], [-0.35, 0.44], [-0.25, 0.64], [0.12, 0.68], [0.53, 0.56], [0.73, 0.35], [0.68, 0.15], [0.03, 0.09], [-0.32, 0.0], [-0.61, 0.06]] },
  { at: [-220.07, 137.11], y: 9.73, deep: 1.00, edge: [[-0.66, 0.1], [-0.64, 0.53], [-0.43, 0.72], [0.1, 0.79], [0.66, 0.49], [0.46, 0.3], [-0.16, 0.16], [-0.43, 0.0]] },
  { at: [-216.96, 135.80], y: 9.82, deep: 0.50, edge: [[-0.37, 0.04], [-0.09, 0.29], [0.19, 0.33], [0.37, 0.22], [0.3, 0.11], [-0.17, 0.0]] },
  { at: [-218.15, 136.18], y: 9.74, deep: 0.50, edge: [[-0.49, 0.02], [-0.05, 0.19], [0.32, 0.15], [0.49, 0.07], [0.06, 0.0]] },
  { at: [-216.67, 135.87], y: 9.84, deep: 0.25, edge: [[-0.2, 0.03], [-0.03, 0.06], [0.2, 0.05], [0.18, 0.0]] },
  { at: [-214.68, 139.00], y: 9.61, deep: 0.60, edge: [[-0.89, 0.08], [-0.89, 0.18], [-0.55, 0.25], [-0.1, 0.24], [0.29, 0.35], [0.65, 0.38], [0.89, 0.35], [0.58, 0.21], [0.1, 0.1], [-0.47, 0.0]] },
];
function boulders(m) {
  if (m.level < 0.5) return; for (const [i, { at, y, deep, edge }] of BOULDERS.entries()) { const d = [EYE[0] - at[0], EYE[1] - at[1]], f = new Frame(at[0], at[1], d[1], -d[0]); torSlab(m, f, edge.map(([u, h]) => [u, y + (i > 2 && i < 6 ? 0.07 : 0) + h - (h < 0.16 ? 0.14 : 0)]), { o0: 0.06, o1: -deep, thin: 0.4, lean: i > 2 ? 0.9 : 0.45, round: 0.8, rough: 0.06, lichen: 0.4, tones: [0xb9b5a8, 0xc3bfb2, 0xaea99c], n: i + 2 }); }
}

// Thrift, most of it gone over, in the short turf on both sides of the path: thickest where the photograph has it.
const LAND = landTable([-222, -220, -218, -216, -214, -212, -210], [133, 135, 137, 139, 141, 143, 145], [[9.97, 9.99, 9.91, 9.92, 9.96, 10.03, 10.03], [9.69, 9.79, 9.82, 9.9, 9.99, 10.05, 10.01], [9.79, 9.82, 9.8, 9.91, 10.02, 10.0, 9.95], [9.91, 9.86, 9.8, 9.83, 9.86, 9.91, 9.84], [9.85, 9.88, 9.79, 9.72, 9.76, 9.79, 9.49], [9.87, 9.86, 9.78, 9.61, 9.53, 9.19, 8.52], [9.77, 9.74, 9.65, 9.41, 8.92, 8.25, 7.78]]), chance = (n) => { const s = Math.sin(n * 91.7 + 3.3) * 43758.5453; return s - Math.floor(s); };
const DRIFTS = [['thrift', -215.05, 139.4, 0.42, 9], ['thrift', -215.3, 140.1, 0.35, 4], ['thrift', -215.0, 138.55, 0.3, 3], ['thrift', -216.0, 137.35, 0.25, 2], ['fadedthrift', -216.4, 140.0, 1.0, 12], ['fadedthrift', -216.6, 138.3, 0.9, 10], ['fadedthrift', -215.9, 137.4, 0.6, 5], ['fadedthrift', -214.4, 137.9, 0.6, 9], ['fadedthrift', -213.9, 137.3, 0.5, 5], ['fadedthrift', -218.6, 139.4, 1.4, 8], ['thrift', -217.8, 141.2, 1.2, 4], ['trefoil', -214.1, 137.2, 0.7, 7], ['trefoil', -215.9, 137.9, 0.7, 6], ['trefoil', -213.6, 136.2, 0.6, 7], ['trefoil', -214.3, 138.5, 0.4, 4], ['fadedthrift', -213.5, 138.2, 0.4, 6]];
function flowers(m) {
  if (m.level < 2) return; const wild = { floor: (u, o) => LAND(u, o) + 0.01, fine: true, wide: 0.005, high: [0.05, 0.16], looks: [0x4f6328, 0x5d7030, 0x435622, 0x6f7436, 0x7d7440, 0x566a2c].map((c) => of('render', c)) };
  sward(m, W, { ...wild, ring: [[-213.2, 136.2], [-215.4, 137.1], [-217.2, 137.6], [-218.8, 138.8], [-218.6, 141.4], [-215.3, 142], [-212.9, 139.4]], many: 520, thin: 0.3, seed: 2 }); sward(m, W, { ...wild, ring: [[-213.3, 134.9], [-215.4, 135.8], [-217.2, 136.3], [-219.4, 137.4], [-221.4, 135.6], [-217.5, 133.2], [-212.6, 131.6]], many: 380, high: [0.07, 0.24], thin: 0.35, seed: 5 });
  plant(m.mesh, [...DRIFTS.flatMap(([kind, x, z, r, n], k) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996 + k, q = r * Math.sqrt((i + 0.5) / n), X = x + Math.cos(a) * q, Z = z + Math.sin(a) * q; return [kind, X, Z, LAND(X, Z) + 0.02, 0.2 + 0.22 * chance(i + k * 7), i * 1.3 + k]; })), ...(OWN.gardens.woolpacklookout ?? [])], m.level);
}
export const WOOLPACK_LOOKOUT = { 991175214: built(lookout, turf, battery, pillbox, joints, boulders, flowers) };
