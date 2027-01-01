// Four houses among hedges on the lane west of Higher Town, St Martin's, as P1682 (June 2017) has them over the bracken from the road below the church:
// 233562831, cream under grey slates, with two gables to the east, a round window in the larger and a tall window in the gable to the south; 233562822, long, low and white, its gable boarded brown;
// 233562812, hipped and tiled in front of a great cypress, with a cream chimney outside its west end; and 1329040027 behind them, bright white with a broad white stack up its gable.
// Roofs from the laser survey of 2023; that, P1682, P54 (2016) and P337 (1995), both from the air, solved together.
// Judged, as no photograph shows them: all walls that look west and north, every window there, and what hedges and trees hide of the rest: the feet of all four and the middle of 233562812's front.
// In each house u runs along the side that looks south, from its west end, and o out of it; heights are above mean sea level.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { glazing } from '../kit.js';
import { cementStack, plainPot, pottedStack } from '../kit/chimneys.js';
import { domedTree, layeredCypress, leafMound } from '../kit/planting.js';
import { slatedFace, tiledFace, tiledHipDormer, slatedDormer } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidWall, pentBlock, uprightBoards } from '../kit/walls.js';
import { roundWindow } from '../kit/windows.js';

const at = (x, z, t) => new Frame(x, z, Math.cos(t), Math.sin(t)), WHITE = gloss(0xf3f4f2), DARK = gloss(0x3a3d40, 'grey'), BLACK = gloss(0x2c2e31, 'grey'), CLAY = of('render', 0x94503a), FELT = of('concrete', 0x8d8c86);
const slates = (tones, seed) => ({ slate: tones, growth: [0x77776c, 0x70706a], grown: lichen({ ridge: 0.12, all: 0.05, seed }), vary: 0.12, wide: 0.27, gauge: 0.2 });
const light = (u0, u1, y0, y1, split = [0.5], more) => ({ u0, u1, y0, y1, style: { split, grid: [1, 1] }, make: 'casement', paint: WHITE, frame: 0.07, deep: 0.09, sill: false, ajar: false, ...more });
const door = (u0, u1, y0, y1, paint = WHITE, leaf = 'half') => ({ u0, u1, y0, y1, style: 'door', leaf, paint, step: false, deep: 0.12, sill: false });

// 233562831: the cream house with the round window
const A = at(2730.39, -5771.18, 0.3702), SAND = of('render', 0xd0c2a6), GREY = of('slate', 0x6a6d70), A_ROOF = { foot: 27.4, over: [0.12, 0.12], cover: GREY, crest: of('concrete', 0x77797a), slates: slates([0x696c70, 0x73767a, 0x606367, 0x7b7e80], 3), fascia: WHITE, spout: WHITE, barge: { look: WHITE, high: 0.2 } }, sand = (...holes) => ({ look: SAND, holes });
const MAIN = (o) => 33.93 - 0.829 * Math.abs(o + 4.18);
function round(m) {
  // the long range to the east gable, the wing across its west end, the lower one on behind that, and the small gable beside the large
  gabledBlock(m, A, { u0: 2.46, u1: 13.33, ridge: [-4.18, 33.93], front: { o: 0, eave: [0.15, 30.34] }, back: { o: -8.36, eave: [-8.51, 30.34] }, ...A_ROOF, seed: 3, walls: { right: sand(light(-3.35, -2.5, 28.5, 29.7), light(-1.7, -0.9, 28.5, 29.7)),
    front: sand(light(6.3, 8.8, 27.85, 29.95, [0.25, 0.5, 0.75]), light(9.9, 12.3, 27.85, 29.95, [0.33, 0.67])), back: sand(light(6.4, 7.5, 28.7, 29.8), light(9.4, 10.5, 28.7, 29.8)) } });
  gabledCross(m, A, { way: 1, mid: 2.46, half: 2.46, from: -8.91, to: 0.35, top: 33.26, eave: [2.58, 31.18], ...A_ROOF, over: 0.12, seed: 9, walls: { low: sand(light(-6.9, -5.7, 28.6, 29.8), light(-3.2, -2.0, 28.6, 29.8)), high: sand(), end: sand() } });
  gabledCross(m, A, { way: -1, mid: 2.7, half: 2.47, from: -8.5, to: -17.55, top: 32.69, eave: [2.6, 30.58], ...A_ROOF, over: 0.12, seed: 15, walls: { high: sand(door(-14.5, -13.5, 27.75, 29.85, DARK), light(-11.9, -10.9, 28.7, 29.8), light(-16.7, -15.7, 28.7, 29.8)), low: sand(light(-15.6, -14.4, 28.7, 29.8), light(-12, -10.8, 28.7, 29.8)), end: sand(light(2.1, 3.3, 28.7, 29.8)) } });
  gabledBlock(m, A, { u0: 11.2, u1: 15.07, ridge: [-6.13, 32.39], front: { o: -3.69, eave: [-3.57, 30.13] }, back: { o: -8.57, eave: [-8.69, 30.13] }, ...A_ROOF, seed: 21, walls: { right: sand(light(-6.56, -5.96, 29.35, 30.05, [])), front: sand(), back: sand(door(13.3, 14.2, 27.75, 29.8)) } });
  // the tall window under the south gable's apex, and the round one
  const end = A.across(13.33, 0, 1), roof = (u) => 32.85 - 0.84 * Math.abs(u - 2.46);
  glazing(m, A, 0.4, { u0: 1.68, u1: 4.3, y0: 29.5, top: [[1.68, roof(1.68)], [2.46, roof(2.46)], [4.3, roof(4.3)]], at: [2.55, 3.43], rails: [30.45, 31.3, 31.9], look: WHITE, w: 0.13, seed: 31 });
  roundWindow(m, end, 4.0, 31.92, 0, { r: 0.52, ring: 0.66, frame: WHITE, cement: of('render', 0xefece4), glass: gloss(0x39454e, 'grey') });
  // the three-cornered dormer, and two rooflights
  slatedDormer(m, A, { mid: 10.9, half: 1.3, face: -1.1, back: -2.75, foot: 31.25, eave: 31.42, top: 32.62, win: { y0: 31.5 }, holes: [light(10.34, 10.84, 31.5, 32.0, [], { deep: 0.05, frame: 0.05 }), light(10.96, 11.46, 31.5, 32.0, [], { deep: 0.05, frame: 0.05 })], clad: WHITE, slates: A_ROOF.slates, board: WHITE, ridge: A_ROOF.crest, seed: 5 });
  for (const u of [5.9, 7.5]) m.skylight(A, { u0: u, u1: u + 0.78, mid: -4.18, ridge: 33.97, o: 0, y: MAIN(0) + 0.04, from: 0.35, to: 0.53, sash: DARK });
}

// the small dark shed on its lawn, pale-roofed (P54)
const shed = (m) => pentBlock(m, A.across(0, 0, 1), { u0: -13.2, u1: -10.9, high: [1.2, 29.55], low: [4.6, 29.3], foot: 27.2, cover: FELT, verge: WHITE, deep: 0.1, seed: 19, walls: Object.fromEntries(['front', 'back', 'left', 'right'].map((k) => [k, { look: of('boards', 0x4c463e), holes: k === 'left' ? [door(2.2, 3.3, 27.3, 29.15, WHITE, 'boards')] : [] }])) });

// 233562822: the long low white one
const B = at(2750.33, -5723.52, 0.2998), B_LONG = B.across(2.76, 0, -1), LIME = of('limewash', 0xe9e8e2), DUSK = of('slate', 0x565456), B_ROOF = { foot: 26.9, cover: DUSK, crest: of('concrete', 0x5f5d5e), slates: slates([0x565456, 0x5f5c5e, 0x4e4c4e, 0x666365], 8), fascia: LIME, spout: LIME, barge: { look: WHITE, high: 0.14 } }, white = (...holes) => ({ look: LIME, holes });
function low(m) {
  // here u is the house's o: the south end at 0.27, the east wall the block's back
  const part = (u0, u1, top, more) => gabledBlock(m, B_LONG, { ...B_ROOF, u0, u1, ridge: [0, top], front: { o: 2.5, eave: [2.62, top - 1.57] }, back: { o: -2.5, eave: [-2.62, top - 1.57] }, ...more });
  part(-10.4, -2.83, 31.1, { over: [0.08, 0.04], seed: 3, walls: { front: white(light(-9.2, -8.0, 27.9, 29.0), light(-6.2, -5.0, 27.9, 29.0)), back: white(light(-9.0, -7.8, 27.9, 29.0), light(-6.4, -5.2, 27.9, 29.0), door(-3.85, -2.95, 27.15, 29.1, DARK)), left: white(), right: white() } });
  part(-2.83, 0.27, 30.85, { over: [0, 0.14], seed: 9, walls: { front: white(), back: white(), right: white() } });
  // brown boards in the gable over a white glazed front
  const head = (u) => 30.75 - 0.6 * Math.abs(u - 2.76);
  const TAN = of('boards', 0x5f493e); m.wall(B, { u0: 0.85, u1: 4.67, o: 0.285, y0: 29.56, top: [[0.85, head(0.85) - 0.02], [2.76, 30.72], [4.67, head(4.67) - 0.02]], look: TAN });
  if (m.level > 2) uprightBoards(m, B, { u0: 0.85, u1: 4.67, o: 0.29, y0: 29.56, top: [[0.85, head(0.85) - 0.02], [2.76, 30.72], [4.67, head(4.67) - 0.02]], tones: [0x5f493e, 0x564136, 0x695145], look: TAN, wide: 0.14, seed: 4 });
  const pane = (u0, u1, y0, at, rails) => glazing(m, B, 0.31, { u0, u1, y0, top: [[u0, 29.46], [u1, 29.46]], at, rails, look: WHITE, w: 0.11, seed: 12 });
  pane(0.75, 2.3, 28.0, [1.27, 1.79], [28.95]); pane(2.45, 3.62, 27.25, [3.03], [28.1]);
  // the low cream store across its north end
  pentBlock(m, at(2744.9, -5732.1, 0.02), { u0: 0, u1: 6.9, high: [-3.9, 29.15], low: [0, 29.0], foot: 26.8, cover: FELT, verge: WHITE, deep: 0.14, over: [0.06, 0.06, 0.06, 0.08], seed: 17, walls: { front: sand(door(4.3, 5.2, 27.2, 28.9, DARK, 'boards')), back: sand(), left: sand(), right: sand() } });
}

// 233562812: hipped and tiled, its front slope partly slated
const C = at(2731.78, -5725.68, 0.3247), CREAM = of('render', 0xd9d3bb), C_FOOT = 26.2, TILES = { far: 0x876e62, tones: [0x8b7164, 0x846b60, 0x917769, 0x7f685d], wide: 0.3, gauge: 0.34, growth: { tones: [0x9c8168, 0x958272], grown: lichen({ ridge: 0.25, all: 0.12, seed: 5 }) } }, BLUE = { slates: { slate: [0x74777c, 0x7e8185, 0x696c72], growth: [0x8a877a] } };
const R = -4.55, HIGH = 32.35, FALL = 0.73, over = (o) => HIGH - FALL * Math.abs(o - R), cream = (...holes) => ({ look: CREAM, holes });
function hipped(m) {
  const E = 0.45, Z = -9.55, W = -0.15, Q = 11.8, a = 2.6, b = 10.1, e = over(E), n = -2.2, k = (n - R) / (E - R), l = a + (W - a) * k, r = b + (Q - b) * k, y = over(n), tile = (corners, seed) => tiledFace(m, C, corners, TILES, seed);
  tile([[a, R, HIGH], [b, R, HIGH], [r, n, y], [l, n, y]], 1); tile([[l, n, y], [4.9, n, y], [4.9, E, e], [W, E, e]], 2); tile([[10.0, n, y], [r, n, y], [Q, E, e], [10.0, E, e]], 3); slatedFace(m, C, [[4.9, n, y], [10.0, n, y], [10.0, E, e], [4.9, E, e]], { ...BLUE, seed: 4 });
  tile([[a, R, HIGH], [b, R, HIGH], [Q, Z, e], [W, Z, e]], 5); tile([[a, R, HIGH], [W, E, e], [W, Z, e]], 6); tile([[b, R, HIGH], [Q, E, e], [Q, Z, e]], 7);
  m.flat(C, [[W, Z, e - 0.06], [Q, Z, e - 0.06], [Q, E, e - 0.06], [W, E, e - 0.06]], [0, 0, -1], WHITE); for (const o of [Z, E - 0.03]) m.box(C, W, Q, o, o + 0.03, e - 0.18, e + 0.02, WHITE, { under: true, back: true }); for (const u of [W, Q - 0.03]) m.box(C, u, u + 0.03, Z, E, e - 0.18, e + 0.02, WHITE, { under: true, back: true });
  if (m.level > 1) for (const [p, q] of [[[a, R], [b, R]], [[a, R], [W, E]], [[a, R], [W, Z]], [[b, R], [Q, E]], [[b, R], [Q, Z]]]) m.mesh.bar(C.at(...p, over(p[1]) + 0.03), C.at(...q, over(q[1]) + 0.03), 0.085, of('pantile', 0x8a6a58), m.level > 2 ? 8 : 4);
  // the front, with a porch let into its east end under the roof
  const head = e - 0.06, wall = (g, u0, u1, o, w, seed) => laidWall(m, g, { u0, u1, o, y0: C_FOOT, top: [[u0, head], [u1, head]] }, w, 1, seed), K = C.back(0, 0);
  wall(C, 0, 9.5, 0, cream(light(1.1, 2.5, 27.3, 28.45), light(4.2, 5.7, 27.3, 28.45), light(7.3, 8.4, 27.25, 28.45)), 1); wall(C, 9.5, 11.59, -0.85, cream(door(10.1, 11.0, 26.45, 28.45)), 2);
  m.flat(C.across(9.5, 0, 1), [[0, 0, C_FOOT], [0.85, 0, C_FOOT], [0.85, 0, head], [0, 0, head]], [0, 1, 0], CREAM); if (m.level > 0.5) m.box(C, 11.4, 11.54, -0.16, -0.02, C_FOOT, head, { ...WHITE, whole: true }, { back: true });
  wall(K, -11.59, 0, 9.1, cream(light(-9.9, -8.7, 27.3, 28.4), light(-6.6, -5.4, 27.3, 28.4), door(-4.1, -3.2, 26.45, 28.4), light(-2.4, -1.2, 27.3, 28.4)), 3); wall(C.across(11.59, 0, 1), 0.85, 9.1, 0, cream(light(2.4, 3.6, 27.3, 28.4), light(6.0, 7.2, 27.3, 28.4)), 4); wall(C.across(0, 0, -1), -9.1, 0, 0, cream(light(-6.6, -5.4, 27.3, 28.4)), 5);
  // the two dormers, glazed on their east sides too
  const dormer = (u0, u1, eave, top, seed, front, side) => tiledHipDormer(m, C, { u0, u1, o: -1.45, foot: over(-1.45) - 0.2, eave, top, roof: over, look: WHITE, kind: TILES, deepest: R, holes: [front], cheeks: [[], side], seed });
  dormer(3.45, 4.8, 31.25, 31.95, 11, light(3.6, 4.65, 30.2, 31.12, [0.5], { deep: 0.06 }), [light(-2.18, -1.55, 30.3, 31.12, [], { deep: 0.05 }), light(-2.9, -2.28, 30.84, 31.12, [], { deep: 0.05 })]);
  dormer(8.1, 10.1, 31.5, 32.15, 15, light(8.4, 9.8, 30.3, 31.3, [0.5], { deep: 0.06 }), [light(-2.9, -1.75, 30.95, 31.38, [0.5], { deep: 0.05 })]);
  // the tall cream chimney up the outside of the west end
  cementStack(m, C, -0.8, -0.28, -3.85, -2.95, { foot: C_FOOT, band: 31.9, top: 32.15, look: { ...CREAM, whole: true }, inn: 0.05, rise: 0.05 }); m.box(C, -0.3, 0.02, -3.85, -2.95, C_FOOT, 29.4, CREAM, { back: true }); if (m.level > 0.5) plainPot(m, C, -0.54, -3.4, 32.18, { high: 0.35, look: of('render', 0xb4764a) });
  // a white post with a round head beside the way in
  if (m.level > 0.5) { const [x, , z] = C.at(1.7, 3.2, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 18 : 8, rings: [[0.17, 26.0], [0.17, 27.45], [0.22, 27.47], [0.22, 27.53], [0.13, 27.55], [0.2, 27.66], [0.22, 27.78], [0.17, 27.92], [0.001, 27.99]], ...LIME }); }
}

// The great cypress behind it, yellow-green in flat plates, and the two grey-green trees that hide the middle of its front from the road
const SUNNY = [0x56651f, 0x687422, 0x42531a, 0x79812a, 0x323f16].map((h) => of('render', h)), OLIVE = [0x4e5d2e, 0x5a6934, 0x404e27, 0x667440, 0x333f21].map((h) => of('render', h));
const BOUGHS = [[[2730.2, -5737, 25.2, 0.5], [2730.4, -5737.2, 28.5, 0.38], [2731.6, -5737.4, 31.5, 0.25], [2732.4, -5737.2, 34.8, 0.1]], [[2730.4, -5737.2, 28.3, 0.26], [2727, -5736.4, 30, 0.18], [2724, -5735.8, 30.2, 0.09]], [[2730.6, -5737.2, 29, 0.24], [2734, -5738.8, 31.6, 0.14], [2735.4, -5738.4, 32.4, 0.07]], [[2730.3, -5737.1, 27.6, 0.2], [2726.4, -5733.8, 28.4, 0.1]]];
const PLATES = [[2730, -5737, 31.8, 5], [2726.4, -5736.2, 30.7, 4.4], [2733.4, -5738.6, 32.2, 4], [2731, -5740, 33.3, 3.6], [2733, -5736.6, 34.2, 3], [2729, -5737.6, 33.9, 3.1], [2723.8, -5735.2, 29.4, 3.3], [2727, -5733.4, 29.6, 3.3], [2730, -5741.4, 31, 3.2], [2732.6, -5737.2, 35.2, 2], [2724.6, -5738.6, 30.6, 3], [2735.4, -5737, 30.6, 2.8], [2734, -5740.4, 33.8, 2.4], [2722.4, -5736, 27.8, 2.7], [2725.2, -5732.8, 28, 2.7], [2729.6, -5734.6, 28.2, 2.8], [2728, -5740.6, 29.2, 3]];
const MASSES = [[2732.4, -5737.6, 31, 3.3, 4], [2727.4, -5737, 29.4, 3.5, 3.5], [2724.4, -5735.8, 27.2, 3.4, 4], [2721.8, -5735, 25, 2.9, 3.8], [2735, -5739, 29.3, 2.7, 3], [2730, -5741, 28.4, 3.1, 4], [2728.6, -5733.6, 26.8, 2.7, 3.2]];
function trees(m) {
  layeredCypress(m, { stems: BOUGHS, plates: PLATES, looks: SUNNY, many: 130, seed: 5 });
  for (const [x, z, y, r, h] of MASSES) leafMound(m, [x, z, y], r * (m.level < 1 ? 1.35 : 1), h * (m.level < 1 ? 1.2 : 1), { looks: SUNNY, many: 260, size: 0.12, loose: 2, crown: 0.6, inside: of('render', 0x2c3612), afar: SUNNY.slice(0, 3), seed: Math.round(x * 7 + z) });
  for (const [x, z, y, r, high, seed] of [[2747.4, -5727, 26.7, 2.9, 5.9, 4], [2748.4, -5717.8, 26.7, 2.5, 5.7, 9], [2752.2, -5714.9, 26.8, 2.4, 5.2, 13]]) domedTree(m, [x, z, y], { clear: m.level < 1 ? 0 : 0.5, r: m.level < 1 ? r * 1.2 : r, high: m.level < 1 ? high * 1.08 : high, clumps: 11, stems: 5, looks: OLIVE, many: 640, seed });
}

// 1329040027: the tall white house behind
const D = at(2696.97, -5783.77, 0.3256), SNOW = of('render', 0xf4f5f2), D_ROOF = { foot: 26.9, over: [0.1, 0.1], cover: of('slate', 0x696b6a), crest: of('concrete', 0x77797a), slates: slates([0x696b6a, 0x737573, 0x5f6161, 0x7b7c79], 6), fascia: WHITE, spout: WHITE, barge: { look: WHITE, high: 0.16 } }, snow = (...holes) => ({ look: SNOW, holes });
function tall(m) {
  gabledBlock(m, D, { u0: -0.44, u1: 8.17, ridge: [-4.51, 34.05], front: { o: 0.55, eave: [0.69, 29.6] }, back: { o: -9.57, eave: [-9.71, 29.6] }, ...D_ROOF, seed: 3, walls: { left: snow(), right: snow(), front: snow(light(0.6, 1.9, 28.0, 29.3), door(3.1, 4.1, 27.25, 29.3), light(5.4, 7.0, 28.0, 29.3)), back: snow(light(5.6, 6.8, 28.1, 29.2)) } });
  gabledBlock(m, D, { u0: -5.81, u1: -0.3, ridge: [-4.08, 33.14], front: { o: -0.62, eave: [-0.48, 29.96] }, back: { o: -7.54, eave: [-7.68, 29.96] }, ...D_ROOF, over: [0.1, 0], seed: 9, walls: { left: snow(light(-4.7, -3.5, 30.4, 31.5)), front: snow(light(-4.6, -3.2, 28.0, 29.3)), back: snow(light(-4.2, -3.0, 28.1, 29.2)) } });
  gabledCross(m, D, { way: -1, mid: 1.5, half: 1.6, from: -5.5, to: -11.3, top: 32.8, eave: [1.72, 30.9], ...D_ROOF, over: 0.1, seed: 15, walls: { low: snow(), high: snow(), end: snow(light(0.95, 2.05, 30.3, 31.5)) } });
  // the broad stack outside the gable, and the red one at the ridge's other end
  cementStack(m, D, 8.0, 8.75, -4.6, -3.0, { foot: 26.9, band: 34.3, top: 34.52, look: SNOW, inn: 0.04, rise: 0.06 }); if (m.level > 0.5) for (const o of [-4.15, -3.45]) plainPot(m, D, 8.37, o, 34.56, { high: 0.32, look: BLACK });
  pottedStack(m, D, { u0: 0.45, u1: 1.25, o0: -4.9, o1: -4.1, foot: 33.2, top: 34.3, look: of('render', 0x9a6a58), pots: 1, clay: CLAY });
  for (const u of [2.1, 5.8]) m.skylight(D, { u0: u, u1: u + 0.8, mid: -4.51, ridge: 34.09, o: 0.55, y: 29.77, from: 0.5, to: 0.72, sash: WHITE });
}

export const WEST_LANE_HOUSES = { 233562831: built(round, shed), 233562822: built(low), 233562812: built(hipped, trees), 1329040027: built(tall) };
