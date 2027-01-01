// The long house across the lane from the granite terrace, Higher Town, St Martin's: dark pebbledash to the lane and white to the garden, a flat-roofed annexe on its west end, and at the east end a roof that comes down nearly to the ground.
// Read from P289 (the annexe along the lane), P1062 (the east end, by the gate of two round stones) and P54 (its garden side from the air, 2016), solved with the laser survey; P337 (1995) for the low block in the garden.
// N: u along the lane side from the east end westward, o out to the north. A: the annexe, the same way. Metres over mean sea. Garden: tools/scenery/own/terracefacing.json.
// Judged, not seen: the middle of the lane side and its low porch (only in the survey), the annexe's west and south walls, the glazing bars of the small gabled windows, what the east end is covered with.
import { plant } from '../garden.js';
import { Frame } from '../parts.js';
import own from './own.gen.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { forkedPalm } from '../kit/planting.js';
import { oldSheets, slatedDormer } from '../kit/roofs.js';
import { pipe } from '../kit.js';
import { slated } from '../recipes.js';
import { laidWall, uprightBoards, wallFlank } from '../kit/walls.js';
import { halfDoor, lightPane } from '../kit/windows.js';

const N = [3076.3, -5555.4, -11.4, -1.4], A = [3065.0, -5557.4, -4.2, -0.6];
const WHITE = gloss(0xf1f0ea), LIMEWASH = of('render', 0xe9e5d8), DASH = of('render', 0x6f675d), DASHED = { look: DASH, stain: { marks: [0x595249, 0x7f766b, 0x625b51], much: 0.5, dash: 0.012, cell: 0.07 } }, DARK = gloss(0x3a3d40, 'black'), SOFFIT = of('boards', 0x2e2c2a), PIPE = gloss(0xdfe0dc);
const SLATES = { slate: [0x77706b, 0x6d6763, 0x827a73, 0x726e6c, 0x7b726a], growth: [0x8f8778, 0x867f70, 0x9a917f], wide: 0.42, gauge: 0.3, vary: 0.12, grown: () => 0.18 };
const TAN = { ...SLATES, slate: [0x8b7c68, 0x80725f, 0x958571, 0x877a69], growth: [0x9a8c72, 0xa3957b] };

const L = 11.35, RIDGE = [-4.28, 32.78], NORTH = [0.08, 29.77], SOUTH = [-8.12, 29.8], Z = 2.7, SW = -7.92; // Z: where the long roof ends at the east
const back = (o) => RIDGE[1] + ((SOUTH[1] - RIDGE[1]) * (o - RIDGE[0])) / (SOUTH[0] - RIDGE[0]), lane = (o) => RIDGE[1] + ((NORTH[1] - RIDGE[1]) * (o - RIDGE[0])) / (NORTH[0] - RIDGE[0]);
function house(m) {
  const f = new Frame(...N), S = f.back(0, 0), fine = m.level > 1, foot = 25.2, span = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]), b = L + 0.08;
  const slope = (g, top, low, l, r, seed, how = SLATES) => { const run = span(top, low), t = ([p, q]) => (v) => p + ((q - p) * v) / run; slated(m, g, { left: t(l), right: t(r), top, foot: low, ...how, seed }); };
  const box = (low, edge, z) => (v) => (fine && v < (Math.abs(edge - RIDGE[0]) / Math.abs(low[0] - RIDGE[0])) * span(RIDGE, low) ? 4.8 : z); // the long slopes stop short at the flat box on the ridge's end
  slated(m, f, { left: box(NORTH, -2.6, Z), right: () => b, top: RIDGE, foot: NORTH, ...SLATES, seed: 3 }); slated(m, f, { left: box(SOUTH, -6.45, Z - 0.45), right: () => b, top: RIDGE, foot: SOUTH, ...SLATES, seed: 5 });
  for (const e of [NORTH, SOUTH]) m.flat(f, [[4.85, RIDGE[0], RIDGE[1] - 0.06], [b, RIDGE[0], RIDGE[1] - 0.06], [b, e[0], e[1] - 0.06], [Z, e[0], e[1] - 0.06]], [0, 0, -1], SOFFIT);
  m.box(f, 4.85, b, RIDGE[0] - 0.12, RIDGE[0] + 0.12, RIDGE[1] - 0.04, RIDGE[1] + 0.08, of('concrete', 0x7b746b)); for (const [e, w] of [[NORTH, 1], [SOUTH, -1]]) m.flat(f, [[b, RIDGE[0], RIDGE[1] + 0.05], [b, e[0], e[1] + 0.05], [b, e[0], e[1] - 0.12], [b, RIDGE[0], RIDGE[1] - 0.12]], [1, 0, 0], { ...of('concrete', 0x8d877d), whole: true });
  // the east end: one steep slope down to head height, its corners cut off by two smaller ones
  const TOP = [-2.45, 31.6], LOW = [1.3, 26.86], E = outward(f, 0, -1).g, IN = [-6.3, -2.6]; slope(E, TOP, LOW, [IN[0], -7.98], [IN[1], 0.08], 7, TAN);
  const cut = of('slate', 0x85786a), T = [0.05, 0.05]; for (const [o, w, e, q] of [[0.08, 1, IN[1], [Z, 28.36]], [-7.98, -1, IN[0], [2.25, 29.3]]]) { m.flat(f, [[-LOW[0], o, LOW[1] + T[0]], [q[0], o, q[1] + T[1]], [-TOP[0], e, TOP[1] + T[1]]], [-0.2, w, 0.7], { ...cut, whole: true }); m.flat(f, [[q[0], o, q[1]], [q[0], o, w > 0 ? lane(o) : back(o)], [q[0], e, w > 0 ? lane(e) : back(e)], [-TOP[0], e, TOP[1]]], [-1, 0, 0], { ...DASH, whole: true }); }
  // under the ridge's end, a flat box of red-brown boards with one window to the east
  const B = [-6.55, -2.5], F = 2.42, lid = 32.42; laidWall(m, E, { u0: B[0], u1: B[1], o: -F, y0: 31.4, top: [[B[0], lid], [B[1], lid]] }, { look: of('boards', 0x6a4c42), holes: [lightPane(-6.25, -5.2, 31.7, 32.28, DARK)] }, 1, 9);
  if (m.level > 2) uprightBoards(m, E, { u0: B[0], u1: B[1], o: -F + 0.006, y0: 31.4, top: [[B[0], lid], [B[1], lid]], holes: [{ u0: -6.25, u1: -5.2, y0: 31.7, y1: 32.28 }], tones: [0x6e5045, 0x644840, 0x775749], look: of('boards', 0x6a4c42), wide: 0.14, seed: 11 });
  for (const [o, w] of [[B[0], -1], [B[1], 1]]) m.flat(f, [[F, o, 30.8], [5.2, o, 30.8], [5.2, o, lid], [F, o, lid]], [0, w, 0], of('boards', 0x6a4c42)); m.box(f, F - 0.12, 4.9, B[0] - 0.1, B[1] + 0.1, lid - 0.02, lid + 0.1, { ...of('render', 0x6b6660), whole: true }, { under: true, back: true });
  m.flat(f, [[4.9, B[0], 30.8], [4.9, B[1], 30.8], [4.9, B[1], lid], [4.9, B[0], lid]], [1, 0, 0], of('boards', 0x6a4c42));
  m.flat(f, [[4.83, B[0], lid - 0.9], [4.83, RIDGE[0], RIDGE[1] - 0.02], [4.83, B[1], lid - 0.9]], [-1, 0, 0], { ...of('render', 0x6b6660), whole: true }); // the long roof's end over that box's lid
  // walls: pebbledash to the lane and round the low east end, limewash to the garden
  laidWall(m, f, { u0: -1.2, u1: Z, o: 0, y0: foot, top: [[-1.2, 26.68], [Z, 28.3]] }, DASHED, 1, 21); laidWall(m, f, { u0: Z, u1: L, o: 0, y0: foot, top: [[Z, 29.76], [L, 29.76]] }, DASHED, 1, 22); wallFlank(m, f, -1.2, -1, { o0: SW, o1: 0, y0: foot, top: [[SW, 26.85], [0, 26.85]], look: DASH, seed: 23 });
  wallFlank(m, f, L, 1, { o0: SW, o1: 0, y0: foot, top: [[SW, back(SW) - 0.06], [RIDGE[0], RIDGE[1] - 0.06], [0, 29.76]], look: of('render', 0xa9a69d), seed: 25 });
  const D = [8.6, 3.95], door = { ...halfDoor(-5.2, -4.35, 26.1, 28.1, gloss(0x5d4130, 'brown')), step: false };
  laidWall(m, S, { u0: -L, u1: -2.25, o: -SW, y0: foot, top: [[-L, 29.9], [-2.25, 29.9]] }, { look: LIMEWASH, holes: [{ ...door, u0: 4.35, u1: 5.2 }] }, -1, 27); laidWall(m, S, { u0: -2.25, u1: 1.2, o: -SW, y0: foot, top: [[-2.25, 29.25], [1.2, 26.88]] }, { look: LIMEWASH }, -1, 29);
  for (const u of D) slatedDormer(m, S, { mid: -u, half: 0.55, face: 8.2, back: 6.6, foot: 28.8, eave: 30.5, top: 31.1, win: { half: 0.42, y0: 29.05, y1: 30.35, style: { split: [0.5] } }, clad: LIMEWASH, slates: SLATES, board: WHITE, ridge: of('concrete', 0x7b746b), lip: 0.1, over: 0.08, seed: u });
  m.flat(f, [[-1.3, 0.16, 26.68], [Z, 0.16, 28.33], [Z, 0.16, 28.5], [-1.3, 0.16, 26.88]], [0, 1, 0], { ...of('concrete', 0x6d5d4f), whole: true }); m.flat(f, [[-1.3, 0.16, 26.68], [Z, 0.16, 28.33], [Z, 0, 28.33], [-1.3, 0, 26.68]], [0, 0, -1], SOFFIT); m.flat(f, [[-1.3, 0.16, 26.88], [Z, 0.16, 28.5], [Z, 0, 28.5], [-1.3, 0, 26.88]], [0, 0, 1], of('concrete', 0x6d5d4f));
  // the white pipe under the cut edge of the roof, and the one down the wall (P1062)
  if (m.level > 0.5) m.mesh.bar(f.at(-1.3, 0.1, 26.62), f.at(Z, 0.1, 28.26), 0.045, PIPE, m.level > 2 ? 9 : 4); if (fine) { m.box(f, Z, L, 0.1, 0.2, 29.62, 29.74, PIPE, { under: true, back: true }); for (const [p, q] of [[-L, -9.2], [-8.0, -4.55], [-3.35, -2.3]]) m.box(S, p, q, 8.1, 8.2, 29.64, 29.76, PIPE, { under: true, back: true }); pipe(m, f, 3.1, 0, 25.6, 29.65, PIPE); }
}
// A low white block in the garden, with a long window, a small one to the east, and pale sheets that let the light through.
function block(m) {
  const S = new Frame(...N).back(0, 0), f = new Frame(...N), [a, b] = [-11.2, -6.1], o = 10.2, foot = 25.4;
  laidWall(m, S, { u0: a, u1: b, o, y0: foot, top: [[a, 27.45], [b, 27.45]] }, { look: LIMEWASH, holes: [lightPane(-9.8, -6.7, 26.5, 27.25, WHITE, { style: { split: [0.25, 0.5, 0.75] } })] }, 1, 31);
  wallFlank(m, f, 6.1, -1, { o0: -o, o1: SW, y0: foot, top: [[-o, 27.45], [SW, 28.15]], look: LIMEWASH, holes: [lightPane(-9.3, -8.75, 26.75, 27.35, WHITE)], seed: 33 }); wallFlank(m, f, 11.2, 1, { o0: -o, o1: SW, y0: foot, top: [[-o, 27.45], [SW, 28.15]], look: LIMEWASH, seed: 35 });
  oldSheets(m, S, { u0: a - 0.08, u1: b + 0.08, rows: [[-SW, 28.2], [o + 0.15, 27.46]], tones: [0xc9cdca, 0xc1c6c3, 0xd0d3cf], seed: 3 }, { pitch: 0.076, deep: 0.02 }); m.box(S, a - 0.05, b + 0.05, o, o + 0.05, 27.3, 27.44, WHITE, { under: true });
}
// The annexe: a flat roof falling to the west, a deep dark board standing out all round it with a dark soffit.
function annexe(m) {
  const f = new Frame(...A), G = f.back(0, 0), [a, b, n, s] = [-2.6, 3.55, -0.28, -5.0], top = (u) => 29.58 - 0.11 * u, fine = m.level > 1, over = 0.3, foot = 25.6, WALL = { look: of('render', 0x57524b), stain: { marks: [0x47433e, 0x655f56], much: 0.5, dash: 0.01, cell: 0.08 } }, e = [a, b + 0.2, s - over, n + over], deep = 0.27;
  laidWall(m, f, { u0: a, u1: b, o: n, y0: foot, top: [[a, top(a) - 0.2], [b, top(b) - 0.2]] }, WALL, 1, 41); wallFlank(m, f, b, 1, { o0: s, o1: n, y0: foot, top: top(b) - 0.2, look: LIMEWASH, seed: 43 }); laidWall(m, G, { u0: -b, u1: 0.05, o: -s, y0: foot, top: [[-b, top(b) - 0.2], [0.05, top(0) - 0.2]] }, { look: LIMEWASH, holes: [lightPane(-2.9, -1.5, 27.3, 28.5, WHITE, { style: { split: [0.5] } })] }, 1, 45);
  const lid = (h, out, look) => { m.flat(f, [[a, -1.3, top(a) + h], [a, e[3], top(a) + h], [e[1], e[3], top(e[1]) + h], [e[1], -1.3, top(e[1]) + h]], [0, 0, out], look); m.flat(f, [[-0.3, e[2], top(-0.3) + h], [-0.3, -1.3, top(-0.3) + h], [e[1], -1.3, top(e[1]) + h], [e[1], e[2], top(e[1]) + h]], [0, 0, out], look); };
  lid(0, 1, { ...of('render', 0xa3a5a2), whole: true }); lid(-deep, -1, SOFFIT); const edge = (p, q, out) => m.flat(f, [[...p, top(p[0]) - deep], [...q, top(q[0]) - deep], [...q, top(q[0]) + 0.02], [...p, top(p[0]) + 0.02]], out, { ...DARK, whole: true });
  edge([a, e[3]], [e[1], e[3]], [0, 1, 0]); edge([e[1], e[3]], [e[1], e[2]], [1, 0, 0]); edge([-0.3, e[2]], [e[1], e[2]], [0, -1, 0]); edge([a, e[3]], [a, -1.3], [-1, 0, 0]);
  if (m.level > 2) { const P = (u) => f.at(u, e[3] + 0.006, top(u) - 0.02); m.mesh.bar(P(a), P(e[1]), 0.016, of('sheet', 0x8c9092), 6); m.mesh.bar(f.at(e[1] + 0.006, e[3], top(e[1]) - 0.02), f.at(e[1] + 0.006, e[2], top(e[1]) - 0.02), 0.016, of('sheet', 0x8c9092), 6); }
  // the low porch on the lane side, which only the survey shows
  const p = new Frame(...N); laidWall(m, p, { u0: 5.5, u1: 8.1, o: 0.75, y0: foot, top: [[5.5, 28.38], [8.1, 28.38]] }, { ...DASHED, holes: [{ ...halfDoor(6.4, 7.25, 26.1, 28.1, WHITE), step: false }] }, 1, 47); for (const [u, w] of [[5.5, -1], [8.1, 1]]) wallFlank(m, p, u, w, { o0: 0, o1: 0.75, y0: foot, top: 28.38, look: DASH, seed: 49 }); m.box(p, 5.4, 8.2, 0, 0.87, 28.36, 28.52, { ...DARK, whole: true }, { under: true });
}

// The cabbage palm by the gate, two stems from one foot (P1062): u east, o south of that foot.
function garden(m) {
  const f = new Frame(3075.45, -5558.15, 1, 0); forkedPalm(m, f, { at: [0, 0], foot: 25.6, fork: [0.18, -0.16, 28.05], r: 0.1, heads: [[0.24, -0.2, 28.5, 2.3], [0.5, -0.5, 28.55, 1.8]], kind: 'darkcrown', afar: 0x5f6a3e });
  forkedPalm(m, f, { at: [-0.2, 0.15], foot: 25.6, fork: [-0.36, 0.28, 27.65], r: 0.075, heads: [[-0.6, 0.48, 28.05, 2.2]], kind: 'darkcrown' }); if (m.level > 1) plant(m.mesh, own.gardens.terracefacing, m.level);
}

export const TERRACE_FACING = { 233563888: built(house, block, annexe, garden) };
