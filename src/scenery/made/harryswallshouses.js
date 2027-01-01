// Two houses on the hill between Porthmellon and Porthloo, St Mary's, by Harry's Walls: the big house with a hipped slate roof (OpenStreetMap 233113365) and, below it, the white bungalow with a gable (233113364) with the store beside it
// (233113368, which the game's list of buildings does not hold, so it is drawn with the bungalow).
// The big house is as it was in August 2015 (P466, from Porthcressa) and in P125 and P1154: rebuilt, with solar panels. P946, of 2006, shows the older house in its place, with chimneys and a dormer. The laser survey has the newer roof within 5 cm.
// The bungalow: P125 its front square on, P1154 from the south, P1521 and P84 from the air. By 2023 the survey shows bare ground where the store stood; the photographs all have it.
// Judged, for no photograph shows them: the big house's north and east walls, its porch door and the wall behind the shrubs east of the glazed wing; the bungalow's two long sides and its flat-roofed rooms; the store's back and ends.
// u runs along each front from its left end as seen from outside, o outward; heights are above mean sea level. The big house's front looks south, the bungalow's south-west.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { glazing } from '../kit.js';
import { laidStack } from '../kit/chimneys.js';
import { pipeRun } from '../kit/fittings.js';
import { slatTable, plankBench } from '../kit/furniture.js';
import { flatRoom } from '../kit/porches.js';
import { boxDormer, hippedRoof, solarPanels } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidFlank, laidWall } from '../kit/walls.js';
import { casement, sillsAt } from '../kit/windows.js';

const H = new Frame(921.81, -947.8, 0.99919, 0.04026), B = new Frame(907.16, -884.8, 0.45137, 0.89234);
const UPVC = gloss(0xf1f2f1), CREAM = of('render', 0xeee4d2), WHITE = of('render', 0xf3f3ee), CAP = of('concrete', 0xd6d4cb), TAN = gloss(0xb79a78), LEAD = of('concrete', 0x7c8084), DARK = of('slate', 0x4a5058);
const pane = { deep: 0.08 }, wide = (u0, u1, y0, y1, split = [0.5], more = {}) => casement(u0, u1, y0, y1, { split, ...more }, pane);

// --- The big house: one broad hipped roof, a glazed gable to the south, a long wing to the east, a porch to the north. Under the roof's north-west corner the wall stands back behind a veranda.
const FLOOR = 21.25, FOOT = 17.9, TOP = 27.33, EAVE = 23.5, MID = -4.81;
const SLATES = { slate: [0x59626d, 0x626b76, 0x515a65, 0x68717a], growth: [0x77776c, 0x838272], grown: lichen({ ridge: 0.12, all: 0.05, seed: 7 }), wide: 0.3, gauge: 0.22 }, COVER = of('slate', 0x5c6570);
const W0 = 1.05, W1 = 2.6, E0 = 14.6, S0 = 0.2, N0 = -9.9, TURN = -3.5, EDGE = 0.45; // its walls, and how far the eave stands out past them
function bigHouse(m) {
  const f = H, some = m.level > 0.5, fine = m.level > 1, l = (v) => (some ? v : []), HEAD = EAVE - 0.1, solid = (a, b, p, q, y, z, look) => m.box(f, a, b, p, q, y, z, { ...look, whole: true }, { under: true, back: true }), flat = (a, b, y = HEAD) => [[a, y], [b, y]];
  // the west: two pieces of wall, the further one set back
  laidFlank(m, f, W0, -1, { o0: TURN, o1: S0, y0: FOOT, top: HEAD }, { look: CREAM, holes: l([wide(-2.15, -0.7, FLOOR + 0.06, 23.15)]) }, 3);
  laidFlank(m, f, W1, -1, { o0: N0, o1: TURN, y0: FOOT, top: HEAD }, { look: CREAM, holes: l([wide(-8.7, -5.55, FLOOR + 0.06, 23.2, [0.25, 0.5, 0.75])]) }, 5);
  laidWall(m, f.back(0, TURN), { u0: -W1, u1: -W0, y0: FOOT, top: flat(-W1, -W0) }, { look: CREAM }, 1, 7);
  // the south, either side of the glazed gable; the north, with its porch; the east above the wing
  laidWall(m, f, { u0: W0, u1: 3.6, o: S0, y0: FOOT, top: flat(W0, 3.6) }, { look: CREAM, holes: l([wide(1.2, 2.4, FLOOR + 0.06, 23.1, [0.5], { rails: [0.45] })]) }, 1, 9);
  laidWall(m, f, { u0: 8.0, u1: E0, o: S0, y0: FOOT, top: flat(8.0, E0) }, { look: CREAM, holes: l([wide(9.6, 11.4, 22.0, 23.1), wide(12.5, 13.6, 22.0, 23.1)]) }, 1, 11);
  laidWall(m, f.back(0, N0), { u0: -E0, u1: -W1, y0: FOOT, top: flat(-E0, -W1) }, { look: CREAM, holes: l([wide(-7.6, -6.2, 22.0, 23.1), wide(-4.9, -3.8, 22.0, 23.1)]) }, 1, 13);
  laidFlank(m, f, E0, 1, { o0: N0, o1: S0, y0: FOOT, top: HEAD }, { look: CREAM, holes: l([wide(-3.2, -1.8, 22.0, 23.1)]) }, 15);
  const grey = of('concrete', 0x8d9499);
  hippedRoof(m, f, { u0: W0 - 0.1, u1: E0, o0: S0 + 0.2, o1: N0, R: [[6.1, MID], [9.75, MID]], top: TOP, eave: EAVE + 0.3, over: 0.46, ...SLATES, fascia: TAN, bed: DARK, hips: grey, notch: [[3.35, 8.25]], seed: 17 });
  solid(W0 - 0.25, W1, N0 - 0.35, TURN, HEAD - 0.06, HEAD - 0.01, of('render', 0xe6dfd0));
  // the glazed gable
  const mid = 5.8, half = 2.2, out = 3.05, top = 25.18, k = 0.668, ey = top - k * (half + 0.3), rake = (u) => top - 0.14 - k * Math.abs(u - mid), glass = gloss(0x54707f, 'varnish'), K = { cover: COVER, slates: SLATES, crest: grey, spout: UPVC, fascia: TAN, foot: FOOT };
  gabledCross(m, f, { way: 1, mid, half, from: -2.0, to: out, top, eave: [half + 0.3, ey], ...K, over: 0.3, barge: { look: TAN, high: 0.16 }, seed: 23, walls: { low: null, high: null, end: { open: true, look: CREAM } } });
  for (const [u, way, at] of [[mid - half, -1, [1.05, 1.7, 2.35]], [mid + half, 1, [1.05, 1.7, 2.35]]]) { const { g, s } = outward(f, u, way), [a, b] = [s * S0, s * out].sort((p, q) => p - q), y = rake(u); m.wall(g, { u0: a, u1: b, y0: FOOT, top: flat(a, b, FLOOR), look: WHITE }); glazing(m, g, 0, { u0: a, u1: b, y0: FLOOR, top: flat(a, b, y), at: at.map((v) => s * v).sort((p, q) => p - q), look: UPVC, w: 0.09, seed: 31 }); }
  m.wall(f, { u0: mid - half, u1: mid + half, o: out, y0: FOOT, top: flat(mid - half, mid + half, FLOOR), look: WHITE });
  glazing(m, f, out, { u0: mid - half, u1: mid + half, y0: FLOOR, top: flat(mid - half, mid + half, 23.1), at: [-1.32, -0.44, 0.44, 1.32].map((v) => mid + v), look: UPVC, w: 0.1, seed: 33 });
  glazing(m, f, out, { u0: mid - half, u1: mid + half, y0: 23.1, top: [[mid - half, rake(mid - half)], [mid, rake(mid)], [mid + half, rake(mid + half)]], at: [mid - 0.75, mid + 0.75], look: gloss(0x4d6a72), w: 0.1, glass, seed: 35 });
  // the wing to the east, its ridge along the front
  const er = [-7.48, 25.23], ek = 0.631, ee = [-4.72, er[1] - ek * 2.76], en = [-10.24, er[1] - ek * 2.76];
  gabledBlock(m, f, { u0: 12.0, u1: 22.1, ridge: er, front: { o: -5.05, eave: ee }, back: { o: N0, eave: en }, over: [0, 0.25], ...K, barge: { look: TAN, high: 0.14 }, seed: 41, walls: {
    front: { look: CREAM, holes: l([wide(16.35, 17.75, FLOOR, 23.1), wide(19.8, 20.65, 22.0, 22.75, [])]) }, right: { look: CREAM, holes: l([wide(-8.2, -6.8, 22.1, 23.1)]) }, back: { look: CREAM, holes: l([wide(15.6, 16.9, 22.1, 23.1), wide(19.0, 20.2, 22.1, 23.1)]) } } });
  gabledCross(m, f, { way: -1, mid: 10.6, half: 1.45, from: -8.9, to: -11.9, top: 24.45, eave: [1.7, 23.62], ...K, over: 0.15, seed: 47, walls: { low: { look: CREAM }, high: { look: CREAM }, end: { look: CREAM, holes: l([{ u0: 10.1, u1: 11.1, y0: 20.1, y1: 22.15, style: 'door', leaf: 'half', paint: UPVC, frame: UPVC, step: false, sill: false }]) } } });
  // panels and rooflights
  const on = (o) => 24 - 0.1 + 0.688 * (0.176 - o), wing = (o) => er[1] - ek * (o - er[0]);
  solarPanels(m, f, { u0: 5.7, u1: 9.3, top: [-4.0, on(-4.0)], foot: [-2.0, on(-2.0)], across: 2, down: 3 }); solarPanels(m, f, { u0: 9.35, u1: 11.7, top: [-1.95, on(-1.95)], foot: [-0.1, on(-0.1)], across: 3, down: 1 }); solarPanels(m, f, { u0: 18.1, u1: 20.9, top: [-6.95, wing(-6.95)], foot: [-5.4, wing(-5.4)], across: 3, down: 1 });
  if (fine) for (const [a, b] of [[-6.55, -5.55], [-5.3, -4.3]]) m.skylight(f.across(0, 0, -1), { u0: a, u1: b, mid: -6.1, ridge: TOP, o: -0.75, y: EAVE, from: 0.37, to: 0.71, bar: true });
  // the floor outside, carried on a white wall along the west and round the south-west corner
  const T = 0.45, O = 3.85, P = FLOOR + 0.25; solid(T, W1, N0, TURN, FLOOR - 0.6, FLOOR, CAP); solid(T, W0, TURN, S0, FLOOR - 0.6, FLOOR, CAP); solid(T, 3.6, S0, O, FLOOR - 0.6, FLOOR, CAP);
  laidFlank(m, f, T, -1, { o0: N0, o1: O, y0: FOOT, top: P }, { look: WHITE }, 51); laidWall(m, f, { u0: T, u1: 3.6, o: O, y0: FOOT, top: flat(T, 3.6, P) }, { look: WHITE }, 1, 53); laidWall(m, f.back(0, N0), { u0: -W1, u1: -T, y0: FOOT, top: flat(-W1, -T, P) }, { look: WHITE }, 1, 55);
  solid(T, T + 0.2, N0, O, FLOOR, P + 0.03, WHITE); solid(T, 3.6, O - 0.2, O, FLOOR, P + 0.03, WHITE); solid(T, W1, N0, N0 + 0.2, FLOOR, P + 0.03, WHITE);
  solid(W0 - 0.08, W0 + 0.08, N0 + 0.05, N0 + 0.21, FLOOR, HEAD, UPVC);
  if (fine) { slatTable(m, f, 2.3, 2.2, FLOOR, { long: 1.5, turn: 1.57, wood: 0x6f5542 }); plankBench(m, f, 1.3, 1.62, 1.5, 2.9, FLOOR, 0x6b5240); pipeRun(m, f, [[3.3, 0.55, 23.4], [3.3, 0.28, 23.1], [3.3, 0.28, 21.3]], UPVC); }
}

// --- The bungalow: a low range with a hipped end and, across its south end, a taller block whose gables look down to the sea and up the hill, with a wide flat-topped dormer on either slope.
const C = new Frame(...(([x, , z]) => [x, z])(B.at(15.75, -0.25, 0)), -B.n[0], -B.n[1]), LOW = 13.2;
const GREY = { slate: [0x5e6269, 0x676b72, 0x555960, 0x6e7177], growth: [0x7b7b70, 0x868577], grown: lichen({ ridge: 0.2, all: 0.08, seed: 9 }), wide: 0.28, gauge: 0.2 }, GREYS = of('slate', 0x60646b);
function bungalow(m) {
  const some = m.level > 0.5, fine = m.level > 1, l = (v) => (some ? v : []), crest = of('concrete', 0x94979a), R = [-3.65, 19.12], k = 0.62, e = [0.24, R[1] - k * 3.89], n = [-7.6, R[1] - k * 3.95], U = (u) => u - 15.75, at = (a, b) => [U(a), U(b)];
  const french = wide(...at(9.45, 10.9), 14.4, 16.05), low = wide(...at(12.95, 14.3), 15.15, 16.05, [0.3]);
  gabledBlock(m, C, { u0: 0, u1: 8.1, ridge: R, front: { o: 0, eave: e }, back: { o: -7.35, eave: n }, over: [0.07, 0.2], foot: LOW, cover: GREYS, slates: GREY, crest, spout: UPVC, fascia: UPVC, seed: 61, walls: {
    left: { look: WHITE, holes: l([french, low, wide(...at(11.72, 12.02), 17.68, 18.22, [])]) }, right: { look: WHITE, holes: l([wide(...at(9.4, 11.2), 15.15, 16.05, [1 / 3, 2 / 3]), wide(...at(12.15, 12.75), 15.15, 16.05, []), wide(...at(12.1, 12.6), 17.5, 18.05, [])]) },
    front: { look: WHITE, holes: l([wide(1.2, 2.6, 15.05, 16.15), wide(4.9, 6.3, 15.05, 16.15)]) }, back: { look: WHITE } } });
  const box = { lid: 18.86, look: DARK, cheeks: DARK, edge: UPVC, cover: LEAD, thick: 0.15, over: 0.1 }, on = (d) => R[1] - k * d;
  boxDormer(m, C, { ...box, u0: 1.75, u1: 7.5, o: -0.95, foot: on(2.7), slope: [R, e], holes: l([wide(2.3, 3.7, 17.75, 18.65), wide(4.2, 5.2, 17.75, 18.65), wide(5.7, 7.0, 17.75, 18.65)]) });
  boxDormer(m, C.back(0, 0), { ...box, u0: -7.5, u1: -1.75, o: 6.35, foot: on(2.7), slope: [[-R[0], R[1]], [-n[0], n[1]]], holes: l([wide(-7.3, -4.4, 17.55, 18.7, [0.25, 0.5, 0.75])]) });
  if (some) m.box(C, 4.55, 4.95, R[0] - 0.2, R[0] + 0.2, 18.9, 19.5, WHITE, { back: true });
  // the low range and the flat-roofed rooms behind it
  const pair = wide(2.1, 3.3, 15.1, 16.1), one = wide(6.25, 7.15, 15.1, 16.1, [0.5]);
  laidWall(m, B, { u0: 0.6, u1: 8.5, o: -0.85, y0: LOW, top: [[0.6, 16.95], [8.5, 16.95]] }, { look: WHITE, holes: l([pair, one]) }, 1, 71);
  laidFlank(m, B, 0.6, -1, { o0: -6.15, o1: -0.85, y0: LOW, top: 16.95 }, { look: WHITE }, 73); laidWall(m, B.back(0, -6.15), { u0: -8.5, u1: -0.6, y0: LOW, top: [[-8.5, 16.95], [-0.6, 16.95]] }, { look: WHITE }, 1, 75);
  hippedRoof(m, B, { u0: 0.6, u1: 11.8, o0: -0.85, o1: -6.15, R: [[3.6, -3.5], [11.7, -3.5]], top: 18.72, eave: 17.05, over: 0.28, sides: ['front', 'back', 'left'], ...GREY, fascia: UPVC, bed: DARK, hips: crest, notch: [[8.35, 11.8]], seed: 77 });
  flatRoom(m, B, 1.2, 8.42, 6.15, 8.35, LOW, 16.55, WHITE, l([{ ...wide(-3.0, -1.5, 15.0, 16.0) }, { ...wide(-6.9, -5.5, 15.0, 16.0) }]));
  laidStack(m, B, { u0: 0.06, u1: 0.62, o0: -3.8, o1: -3.15, y0: LOW, y1: 19.5 }, { look: WHITE }, { look: CAP, high: 0.07, over: 0.04 }, [], null, 79);
  if (some) { sillsAt(m, B, -0.85, [pair, one]); sillsAt(m, C.across(0, 0, -1), 0.0, [low]); }
  if (fine) pipeRun(m, B, [[8.2, -0.5, 16.9], [8.2, -0.78, 16.7], [8.2, -0.78, 14.2]], UPVC);
}
// The store: pinkish blockwork under a low slate roof, two windows to the front.
const BLOCK = of('render', 0xc4a48c), OLD = gloss(0x5b4a40, 'brown');
function store(m) {
  const some = m.level > 0.5, win = (a, b) => ({ ...casement(a, b, 15.1, 15.9, { split: [0.5] }, { deep: 0.07 }), paint: gloss(0xd9d4c8) });
  gabledBlock(m, B, { u0: -6.5, u1: -0.55, ridge: [0.4, 16.78], front: { o: 2.0, eave: [2.2, 16.05] }, back: { o: -1.2, eave: [-1.4, 16.05] }, over: [0.1, 0.1], foot: 12.9, cover: of('slate', 0x5d5b60), slates: { ...GREY, slate: [0x5c5a5f, 0x656268, 0x535157] }, crest: of('concrete', 0x85807c), spout: null, seed: 83, walls: {
    front: { look: BLOCK, holes: some ? [win(-5.0, -4.05), win(-2.75, -1.9)] : [] }, back: { look: BLOCK, holes: some ? [{ u0: -3.9, u1: -3.0, y0: 14.05, y1: 15.95, style: 'door', leaf: 'boards', paint: OLD, step: false, sill: false }] : [] }, left: { look: BLOCK }, right: { look: BLOCK } } });
}
export const HARRYS_WALLS_HOUSES = { 233113365: built(bigHouse), 233113364: built(bungalow, store) };
