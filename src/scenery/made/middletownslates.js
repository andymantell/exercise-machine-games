// Three grey-slated houses by the lane at Middle Town, St Martin's: the long granite house on the slope above the lane (A, OpenStreetMap 233561741), the low cream house with a wing (B, 233561755) and the white cottage with a gabled porch (C, 233561752).
// Read from P951, P994, P995, P1030, P997, P1025 and P70, all from far off (3 to 10 pixels to a metre), their cameras solved together with the laser survey. u runs east along each south front, o south. Metres over mean sea.
// Seen. A: its three stacks, slates, the windows close under the eaves with pale blinds, one white window below. B: the roof round its corner, the east and south gables, the pale stack. C: the white front with four windows, the porch and its dark door, the stack, the east gable.
// Judged, as no photograph shows them: every wall to the north and the west, how each window is divided, A's ground floor behind its shrubs, B's long sides, the back wing of C and the lean-to behind A beyond their roofs (survey).
import { Frame } from '../parts.js';
import { gutter, ridge } from '../kit.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { tallPine } from '../kit/planting.js';
import { slatePitch, slatedFace } from '../kit/roofs.js';
import { gabledBlock, gabledCross, jambStones, laidFlank, laidWall } from '../kit/walls.js';
import { casement, sills } from '../kit/windows.js';

const A = new Frame(1623.46, -6205.33, 0.9487, -0.3162), B = new Frame(1701.44, -6193.66, 0.9844, 0.1757), C = new Frame(1762.55, -6177.48, 0.9932, 0.1162);
const WHITE = gloss(0xf0f0ec), BLACK = gloss(0x2a2c2f, 'black'), GREEN = gloss(0x3c5248, 'green'), CAP = of('concrete', 0x99938a), CLAY = of('render', 0xa0614a), LEAD = of('sheet', 0x8a8d90);
const win = (u0, u1, y0, y1, split = [0.5], more = {}) => casement(u0, u1, y0, y1, { split }, { paint: WHITE, frame: 0.07, deep: 0.13, ...more }), leaf = (u0, u1, y0, y1, paint, kind = 'boards') => ({ u0, u1, y0, y1, style: 'door', leaf: kind, paint, frame: paint, deep: 0.15, sill: false, step: false });
const some = (m, list) => (m.level > 0.5 ? list : []);
const slates = (slate, growth, all, long, seed) => ({ slate, growth, wide: 0.28, gauge: 0.2, vary: 0.12, grown: lichen({ ridge: 0.15, all, long, seed }) });

// --- A, the granite house on the slope ------------------------------------------------------------------------------------------------------
const STONES = { tones: hexes([0x94887a, 0x877a6b, 0xa09484, 0x7b6e61, 0x8d7c69]), look: of('coursed', 0x8d8172), mortar: of('concrete', 0xa69c8d), high: [0.17, 0.38], long: [0.25, 0.75], rag: 0.036, joint: 0.028, swell: 0, rough: 0.012, split: 0.2, vary: 0.18 }, STONE = { stone: STONES, look: STONES.look, block: of('concrete', 0x9a8f80) };
const GREY = [0x6e6b70, 0x66636a, 0x77747a, 0x6a686c], MOSSY = [0x7f7b6a, 0x8a8570];
function granite(m) {
  const cover = of('slate', GREY[0]), foot = 13.2, roof = { cover, crest: of('concrete', 0x6f6a66), spout: BLACK };
  const up = [[3.05, 3.95], [5.0, 5.85], [7.75, 8.65], [10.35, 11.2], [12.55, 13.45]].map(([a, b]) => win(a, b, 16.95, 17.85)), low = [win(3.0, 4.0, 14.85, 16.1), leaf(7.7, 8.6, 14.3, 16.35, GREEN), win(10.3, 11.3, 14.85, 16.1), win(12.4, 13.4, 15.0, 16.55)], front = some(m, [...up, ...low]);
  gabledBlock(m, A, { ...roof, u0: 0.65, u1: 15.3, ridge: [-0.1, 20.12], front: { o: 2.72, eave: [2.94, 18.12] }, back: { o: -3.0, eave: [-3.1, 18.16] }, foot, over: [0.06, 0.08], slates: slates(GREY, MOSSY, 0.06, 15, 3), seed: 3, walls: { front: { ...STONE, holes: front, blocks: jambStones(front) }, back: STONE, left: STONE, right: STONE } });
  sills(m, A, front.filter((h) => h.style !== 'door'), of('concrete', 0xa39888), 2.8);
  // the wing behind its west end, and a low slope of slates along the rest of the back (the survey's)
  gabledCross(m, A, { ...roof, way: -1, mid: 2.75, half: 2.55, from: -0.35, to: -7.1, top: 19.92, eave: [2.72, 18.15], foot: 14.5, over: 0.08, slates: slates(GREY, MOSSY, 0.1, 7, 5), seed: 7, walls: { low: { ...STONE, holes: some(m, [win(-5.2, -4.4, 16.9, 17.8)]) }, high: { ...STONE, holes: [] }, end: { ...STONE, holes: some(m, [win(2.3, 3.2, 17.0, 18.0)]) } } });
  const R = A.back(0, 0), top = [3.02, 18.28], eave = [6.75, 17.36], y = (o) => 18.2 - 0.246 * (o - 3.02);
  laidWall(m, R, { u0: -15.25, u1: -6.3, o: 6.6, y0: 14.5, top: [[-15.25, y(6.6)], [-6.3, y(6.6)]] }, { ...STONE, holes: some(m, [leaf(-8.4, -7.5, 15.2, 17.0, GREEN), win(-11.3, -10.3, 16.1, 17.0), win(-14.2, -13.2, 16.1, 17.0)]) }, 1, 11);
  for (const [u, way] of [[6.3, -1], [15.25, 1]]) laidFlank(m, A, u, way, { o0: -6.6, o1: -3.0, y0: 14.5, top: [[-6.6, y(6.6)], [-3.0, y(3.0)]] }, { ...STONE, holes: [] }, 13);
  if (m.level > 1) slatePitch(m, R, { u0: -15.33, u1: -6.2, top, foot: eave, kind: slates(GREY, MOSSY, 0.16, 9, 9), grown: lichen({ ridge: 0, all: 0.16, seed: 9 }), seed: 17, fascia: BLACK, spout: BLACK });
  else m.flat(R, [[-15.33, ...top], [-6.2, ...top], [-6.2, ...eave], [-15.33, ...eave]], [0, 0.25, 1], { ...cover, whole: true });
  // granite stacks at both ends and a pale one between, two pots on each
  for (const [u, l, y1, look, n] of [[0.95, 0.5, 20.95, STONE, 3], [6.95, 0.46, 21.05, { look: of('render', 0xa39a8d) }, 5], [14.95, 0.54, 21.0, { look: of('render', 0xaaa093) }, 8]]) laidStack(m, A, { u0: u - l / 2, u1: u + l / 2, o0: -0.48, o1: 0.28, y0: 19.3, y1 }, look, { look: CAP, high: 0.09, over: 0.05 }, [[u, -0.27, 'short'], [u, 0.07, 'short']], CLAY, n);
}

// --- B, the low cream house round its corner -------------------------------------------------------------------------------------------------
const CREAM = of('render', 0xb3a698), DARKS = [0x6a6a70, 0x62636a, 0x737279, 0x67686c], DULL = [0x77756c, 0x84806f];
function cream(m) {
  const T = 16.2, K = [3.9, 0.1, T], E = 13.78, k = 4.2, [N, S, W, V] = [0.1 - k, 0.1 + k, 3.9 - k, 3.9 + k], end = 15.35, tip = 6.85, foot = 10.3, fall = (T - E) / k, wall = { look: CREAM }, in_ = 0.24, head = E + fall * in_ - 0.1, fine = m.level > 1;
  const face = (c, seed, much = 0.05) => slatedFace(m, B, c, { slates: { slate: DARKS, growth: DULL, vary: 0.12 }, grown: lichen({ ridge: 0.12, all: much, seed }), wide: 0.28, gauge: 0.2, seed });
  const u1 = end + 0.1, o1 = tip + 0.1; face([K, [u1, K[1], T], [u1, S, E], [V, S, E]], 21); face([K, [W, N, E], [u1, N, E], [u1, K[1], T]], 23, 0.1); face([K, [3.9, o1, T], [W, o1, E], [W, N, E]], 25); face([K, [V, S, E], [V, o1, E], [3.9, o1, T]], 27);
  const open = 0.16, lip = 0.075; for (const [du, dn, n] of [[open, 0, [0, fall, 1]], [0, open, [fall, 0, 1]]]) m.flat(B, [[K[0] + 0.05, K[1] + 0.05, T + lip - 0.02], [V, S, E + lip], [V + du, S + dn, E + lip], [K[0] + 0.05 + du, K[1] + 0.05 + dn, T + lip - 0.02]], n, { ...LEAD, whole: true }); // lead up both sides of the valley
  // the walls: two gables, and low sides between
  const w = some(m, [win(-14.4, -13.4, 12.35, 13.35), leaf(-11.3, -10.4, 11.9, 13.5, WHITE, 'half'), win(-8.6, -7.6, 12.35, 13.35), win(-4.2, -3.2, 12.35, 13.35)]), s = some(m, [win(9.2, 10.8, 12.0, 13.4, [0.33, 0.67]), leaf(11.7, 12.6, 11.4, 13.45, WHITE, 'half'), win(13.3, 14.5, 12.3, 13.4)]);
  laidWall(m, B.back(0, 0), { u0: -end, u1: -(W + in_), o: -(N + in_), y0: foot, top: [[-end, head], [-(W + in_), head]] }, { ...wall, holes: w }, 1, 31); laidWall(m, B, { u0: V - in_, u1: end, o: S - in_, y0: foot, top: [[V - in_, head], [end, head]] }, { ...wall, holes: s }, 1, 33);
  const gable = (mid) => [[mid - k + in_, head], [mid, T - 0.1], [mid + k - in_, head]];
  laidFlank(m, B, end, 1, { o0: N + in_, o1: S - in_, y0: foot, top: gable(0.1) }, { ...wall, holes: some(m, [win(-1.9, -0.8, 12.2, 13.3)]) }, 35);
  laidWall(m, B, { u0: W + in_, u1: V - in_, o: tip, y0: foot, top: gable(3.9) }, { ...wall, holes: some(m, [win(1.5, 2.6, 12.1, 13.4), win(4.2, 6.4, 11.3, 13.4, [0.25, 0.5, 0.75], { sill: false })]) }, 1, 37);
  laidFlank(m, B, W + in_, -1, { o0: N + in_, o1: tip, y0: foot, top: head }, { ...wall, holes: some(m, [win(-1.6, -0.6, 12.2, 13.3), win(3.2, 4.2, 12.0, 13.3)]) }, 39); laidFlank(m, B, V - in_, 1, { o0: S - in_, o1: tip, y0: foot, top: head }, { ...wall, holes: [] }, 41);
  // dark boards up both gables, closed eaves, gutters, a clay-grey ridge, hip and valley
  const X = B.across(end, 0, 1), barge = (g, mid, o) => { for (const q of [-1, 1]) { const a = [mid, o, T + 0.02], b = [mid + q * (k + 0.02), o, E + 0.0]; m.flat(g, [a, b, [b[0], o, b[2] - 0.2], [mid, o, T - 0.2]], [0, 1, 0], { ...BLACK, whole: true }); m.flat(g, [[mid, o, T - 0.18], [b[0], o, b[2] - 0.18], [b[0], o - 0.14, b[2] - 0.18], [mid, o - 0.14, T - 0.18]], [0, 0, -1], { ...BLACK, whole: true }); } };
  barge(B, 3.9, o1 + 0.01); barge(X, -0.1, 0.11);
  const box = (u0, a1, o0, p1) => m.box(B, u0, a1, o0, p1, E - 0.17, E - 0.02, BLACK, { under: true, back: true }); box(W, u1, N, N + in_ + 0.02); box(V - in_, u1, S - in_ - 0.02, S); box(W, W + in_ + 0.02, N, o1); box(V - in_ - 0.02, V, S - in_, o1);
  if (fine) {
    const cap = of('concrete', 0x716d6b); ridge(m, B, 3.9, u1, K[1], T + 0.03, fall, cap); ridge(m, B.across(0, 0, 1), -o1, -0.1, 3.9, T + 0.03, fall, cap);
    m.mesh.bar(B.at(K[0], K[1], T + 0.04), B.at(W, N, E + 0.04), 0.07, cap, 6); 
    gutter(m, B, V, u1, S, E - 0.02, BLACK); gutter(m, B.back(0, 0), -u1, -W, -N, E - 0.02, BLACK); m.pipe(B, end - 0.15, S - in_, 11.2, E - 0.1, BLACK); m.pipe(B, V + 0.15, S - in_, 11.2, E - 0.1, BLACK);
    sills(m, B, s.filter((h) => h.style !== 'door'), WHITE, S - in_ + 0.05);
  }
  laidStack(m, B, { u0: 13.1, u1: 13.65, o0: -0.25, o1: 0.45, y0: 15.5, y1: 17.25 }, { look: of('limewash', 0xe2dccb) }, { look: CAP, high: 0.08, over: 0.05 }, [[13.37, -0.07, 'short'], [13.37, 0.27, 'short']], CLAY, 43);
  m.box(B, -0.1, 15.0, S - in_, S + 2.6, 10.3, 11.32, of('concrete', 0xb09a8c), { back: true }); m.box(B, -0.4, 8.6, S + 2.6, 9.0, 9.6, 11.0, of('concrete', 0xb09a8c), { back: true }); // the paved terrace (P70)
}

// The great pine on the far side of the lane from it, flat-topped on one bare trunk, which stands over the huts in P995 and P951; the reach of its boughs is the survey's.
const SEA = new Frame(1727, -6160, 1, 0), DARK_NEEDLES = [0x3b4f2c, 0x465c33, 0x31442a, 0x53683b, 0x5f7440].map((c) => of('render', c));
const pine = (m) => {
  const more = { many: 60, core: 1, needle: 0.34, deep: 1.1, looks: DARK_NEEDLES, bark: 0x54473d };
  tallPine(m, SEA, { ...more, trunk: [[0, 0, 7.3, 0.62], [0.1, -0.1, 12, 0.52], [0.1, -0.1, 16.5, 0.42], [0.5, -0.3, 20, 0.28], [1, 0, 24.4, 0.12]], from: 0.55, seed: 5, boughs: [[2, -4.4, 22.9, 3.6], [-1, -2, 24, 4.2], [3.6, -2, 23.9, 4.2], [1, 0.4, 24.9, 5], [4.4, 1.2, 23.9, 4.2], [-1.8, 1.8, 24, 4.2], [1.6, 3.6, 24, 4.6], [4.6, 4, 22.4, 3.6], [-1.6, 4.4, 22.6, 3.8], [0.6, 1.8, 21.7, 4.4], [2.8, 0, 22, 3.8]] });
  tallPine(m, SEA, { ...more, trunk: [[0, 0.1, 13.4, 0.42], [-0.9, 2.2, 15.9, 0.32], [-1.8, 4.2, 18.6, 0.16]], from: 0.35, seed: 8, boughs: [[3.6, 6.2, 18.9, 3.4], [-3.2, 4.2, 18.5, 3.6], [-6, -0.6, 19.7, 2.8], [1.4, 6.6, 19.5, 4.2], [-5.4, 2.4, 20, 3.8], [-2.6, 6.4, 20, 4], [-4.4, 4.4, 20.9, 4.2], [-1.4, 3.4, 20.5, 4.4], [-1.2, 1, 19.2, 3]] });
};

// --- C, the white cottage --------------------------------------------------------------------------------------------------------------------
const LIME = of('limewash', 0xefede6), PALES = [0x7f8484, 0x787d7e, 0x888c8b, 0x7c807f], GOLDEN = [0x8b8d80, 0x93937f];
function white(m) {
  const cover = of('slate', PALES[0]), W = { look: LIME }, roof = { cover, crest: of('concrete', 0x7d7d7a), spout: BLACK, foot: 10.2 }, wins = some(m, [[2.0, 2.85], [7.2, 8.05], [9.0, 9.85], [10.75, 11.6]].map(([a, b]) => win(a, b, 12.2, 13.15))), deck = (all, long, seed) => slates(PALES, GOLDEN, all, long, seed);
  gabledBlock(m, C, { ...roof, u0: 0.3, u1: 13.25, ridge: [-0.19, 15.97], front: { o: 2.85, eave: [3.06, 13.5] }, back: { o: -3.25, eave: [-3.45, 13.5] }, over: [0.06, 0.06], barge: { look: WHITE, high: 0.12 }, fascia: BLACK, slates: deck(0.05, 13, 51), seed: 51, walls: { front: { ...W, holes: wins }, back: { ...W, holes: some(m, [win(10.7, 11.6, 12.3, 13.2), win(1.7, 2.6, 12.3, 13.2)]) }, left: W, right: { ...W, holes: some(m, [win(-0.75, 0.25, 12.2, 13.2)]) } } });
  if (m.level > 1) sills(m, C, wins, LIME, 2.92);
  // the porch: a small steep gable with dark boards, white front, its doorway open and dark
  gabledCross(m, C, { ...roof, way: 1, mid: 5.9, half: 0.95, from: 1.35, to: 4.65, top: 14.46, eave: [1.12, 13.66], over: 0.12, barge: { look: BLACK, high: 0.15 }, slates: deck(0.05, 3, 53), seed: 53, walls: { low: { ...W, holes: some(m, [win(3.5, 4.1, 12.25, 13.05, [])]) }, high: { ...W, holes: some(m, [win(3.5, 4.1, 12.25, 13.05, [])]) }, end: { ...W, holes: some(m, [leaf(5.45, 6.35, 11.3, 13.25, BLACK)]) } } });
  gabledCross(m, C, { ...roof, way: -1, mid: 5.83, half: 1.85, from: -0.75, to: -6.4, top: 15.28, eave: [2.02, 13.9], over: 0.07, barge: { look: WHITE, high: 0.12 }, slates: deck(0.12, 6, 55), seed: 55, walls: { low: W, high: { ...W, holes: some(m, [leaf(-5.2, -4.35, 11.6, 13.55, BLACK)]) }, end: { ...W, holes: some(m, [win(5.35, 6.3, 12.5, 13.5)]) } } });
  laidStack(m, C, { u0: 0.3, u1: 1.0, o0: -0.65, o1: 0.27, y0: 15.2, y1: 17.02 }, W, { look: LIME, high: 0.09, over: 0.05 }, [[0.65, -0.42, 'short'], [0.65, 0.04, 'short']], CLAY, 57);
  m.box(C, 5.2, 6.6, 4.6, 5.3, 10.2, 11.28, of('concrete', 0xa39c90), { back: true });
}
export const MIDDLE_TOWN_SLATES = { 233561741: built(granite), 233561755: built(cream, pine), 233561752: built(white) };
