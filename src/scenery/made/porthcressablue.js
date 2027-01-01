// The blue house high behind Porthcressa, Hugh Town (OpenStreetMap 992434068), three floors down a steep bank, with a wide dormer on each side of its roof; the little white outbuilding with two climbers up its gable below it (992434061); the white terrace beyond,
// one roof over two houses: the south one with two box dormers, a glazed lean-to and a stack (233003461), the north one with a small gabled porch (992434054); and the shed behind that (992434053).
// Read from P1121 (the blue house's end and what stands below it, from the Garrison, 2024) and P447 and P1430 (all the fronts, from across the bay, 2015, when the blue house was still white); solved together with the laser survey and the finished cottages near by.
// Judged, for no photograph shows them: the blue house's west side and north end (the survey has the west dormer and the flat-roofed room), the terrace's back, the shed but for its place and height. The car in P1121 is left out as temporary.
// u runs along each front from south to north, o out to the east; heights are above mean sea level.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { gabledBlock, partyWall } from '../kit/walls.js';
import { casement, sillsAt } from '../kit/windows.js';
import { flatRoom, gabledPorch } from '../kit/porches.js';
import { boxDormer, glassLean, pitchDormer, vergeBed } from '../kit/roofs.js';
import { cappedStack } from '../kit/chimneys.js';
import { globeLamp, pipeRun } from '../kit/fittings.js';
import { leafMound, wallClimber } from '../kit/planting.js';
import { stoodBoat } from '../kit/quayside.js';
import { netChair } from '../kit/furniture.js';
import { uncutWalls } from '../kit/parapets.js';
import { wallGrowth } from '../kit/yardwalls.js';
import { sward } from '../thicket.js';

const E = new Frame(127.47, -408.708, -0.2739, -0.9618), T = new Frame(150.3, -459.2, -2.7, -18.9), G = new Frame(135.75, -430.15, -0.175, -0.9846);
const BLUE = of('render', 0x7f95bd), WHITE = of('render', 0xefefec), PURE = gloss(0xf2f3f3), CREAM = of('render', 0xeeeadd), BLACK = gloss(0x1d1e21, 'black'), CONCRETE = of('concrete', 0x9a978f), STONE = of('concrete', 0xb5b2a8);
const BROWN = { slate: [0x4a423d, 0x544b45, 0x413a36, 0x5d534b], growth: [0x7d6844, 0x8a7350, 0x6f6350], grown: lichen({ ridge: 0.35, all: 0.06 }), wide: 0.25, gauge: 0.19 }, GREYBROWN = { slate: [0x6a645b, 0x736c62, 0x615b53, 0x7b7469], growth: [0x8f7a4f, 0x86795c, 0x978b70], grown: lichen({ ridge: 0.45, all: 0.14, seed: 4 }), wide: 0.22, gauge: 0.16, vary: 0.14 };
const light = (u0, u1, y0, y1, split = [], vent = [0], more) => casement(u0, u1, y0, y1, { split, vent }, more);

// ---- the blue house
const L = 10.1, MID = -4.54, TOP = 22.74, BACK = -9.94, FRONT_EAVE = [0.2, 18.78], BACK_EAVE = [-10.16, 18.62], FOOT = 12.6;
function blueHouse(level) {
  const m = uncutWalls(level), some = m.level > 0.5, east = [light(0.8, 2.5, 17.45, 18.5, [0.5], [0, 0.72]), light(3.9, 5.6, 17.45, 18.5, [0.5], [0, 0.72]), light(7.2, 8.8, 17.45, 18.5, [0.5], [0, 0.72]), light(0.8, 2.3, 14.85, 15.95, [0.5], [0, 0.72]), light(4.0, 5.1, 14.85, 15.95), { u0: 7.3, u1: 8.2, y0: 13.85, y1: 15.95, style: 'door', leaf: 'half', panes: [1, 1], paint: PURE, deep: 0.06, step: false, sill: false }];
  const south = [light(-9.44, -7.34, 17.2, 18.47, [0.5], [0, 0.72]), light(-6.14, -4.64, 17.2, 18.47, [0.5], [0.72, 0]), light(-3.64, -1.29, 17.2, 18.5, [0.76], [0, 1]), light(-6.64, -5.54, 19.95, 21.05, [0.5], [0, 0.72]), light(-4.94, -3.84, 19.95, 21.05, [0.5], [0, 0.72]), light(-2.99, -2.54, 15.1, 15.95), { u0: -1.74, u1: -0.97, y0: 13.93, y1: 15.85, style: 'door', leaf: 'half', panes: [1, 1], paint: PURE, deep: 0.06, step: false, sill: false }], north = [light(-7.2, -5.8, 17.2, 18.45, [0.5], [0, 0.72]), light(-3.4, -2.0, 17.2, 18.45, [0.5], [0.72, 0])];
  gabledBlock(m, E, { u0: 0, u1: L, ridge: [MID, TOP], front: { o: 0, eave: FRONT_EAVE }, back: { o: BACK, eave: BACK_EAVE }, over: [0.22, 0.22], foot: FOOT, cover: of('slate', 0x4c443e), slates: BROWN, crest: of('concrete', 0x5d5046), fascia: PURE, spout: PURE, barge: { look: PURE, high: 0.19 }, seed: 11, walls: { front: { look: BLUE, holes: east }, back: { look: BLUE }, left: { look: BLUE, holes: south }, right: { look: BLUE, holes: north } } });
  sillsAt(m, E, 0, east.slice(0, 5), PURE, 0.06); if (some) for (const [g, s] of [[E.across(0, 0, -1), 1], [E.across(L, 0, 1), -1]]) sillsAt(m, g, 0, (s > 0 ? south.slice(0, 6) : north).map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) })), PURE, 0.06);
  if (m.level > 1) for (const g of [E.across(0, 0, -1), E.across(L, 0, 1)]) { const k = g.at(1, 0, 0)[0] > g.at(0, 0, 0)[0] ? 1 : -1, w = (TOP - 19.6) / 0.85; m.box(g, k * MID - w, k * MID + w, 0, 0.012, 19.58, 19.62, of('render', 0x55678c), { under: true }); } // a seam in the render where the gable begins
  // the dormers, each with two windows of three lights, their roofs falling from the ridge itself
  const three = (a, b) => light(a, b, 20.0, 21.05, [0.34, 0.67], [0, 0.72, 0]), lid = { rise: 0.367, look: BLUE, edge: PURE, cover: of('concrete', 0x5a5450) };
  pitchDormer(m, E, { u0: 1.1, u1: 8.2, o: -1.0, ridge: [MID, TOP], eave: FRONT_EAVE, holes: [three(1.75, 4.25), three(5.0, 7.5)], side: [[light(-2.0, -1.25, 20.62, 21.1)], []], ...lid });
  pitchDormer(m, E.back(0, 0), { u0: -8.2, u1: -1.1, o: 8.74, ridge: [-MID, TOP], eave: [-BACK_EAVE[0], BACK_EAVE[1]], holes: [three(-7.5, -5.0), three(-4.25, -1.75)], ...lid });
  cappedStack(m, E, { u: 1.6, o: MID, l: 0.6, w: 0.95, y0: 22.0, y1: 23.95, look: of('render', 0xd9d8d2) });
  flatRoom(m, E, 1, 8, -BACK, 12.1, 15.9, 18.55, BLUE, [light(-7.2, -5.4, 17.3, 18.2, [0.5], [0, 0.72]), { u0: -3.6, u1: -2.7, y0: 16.42, y1: 18.25, style: 'door', leaf: 'half', panes: [1, 1], paint: PURE, deep: 0.06, step: false, sill: false }]);
  if (some) { pipeRun(m, E, [[9.9, 0.14, 18.6], [9.9, 0.07, 18.3], [9.9, 0.07, 13.4]], PURE); pipeRun(m, E, [[0.12, 0.14, 18.6], [0.12, 0.07, 18.3], [0.12, 0.07, 13.8]], PURE); }
  globeLamp(m, E, 0.45, 0, 15.9, { arm: BLACK, r: 0.13 }); below(m);
}
// What stands below its front (P1121): the slab before the end door, the white kerb along the drive, a dinghy stood up on her stern, blue bins, a chair of black net, and shrubs; the lawn and the larger bushes are in tools/scenery/own/porthcressablue.json.
function below(m) {
  const near = m.level > 1; m.box(E.across(0, 0, -1), -2.0, -0.75, 0, 0.55, 13.3, 13.88, CONCRETE, { back: true }); if (m.level < 1) return;
  for (let i = 0; i < 5; i++) m.box(E, 2.9 + i * 1.3, 4.2 + i * 1.3, 5.5, 5.75, 11.2, 12.0, STONE, { back: true });
  stoodBoat(m, E, 14.0, 9.4, 11.1, { turn: -0.7, long: 2.1 });
  if (near) { for (const [u, o] of [[11.5, 7.1], [12.1, 7.4]]) { const l = gloss(0x1f4fa0, 'blue'); m.box(E, u - 0.25, u + 0.25, o - 0.27, o + 0.27, 11.3, 12.35, l, { back: true }); m.box(E, u - 0.28, u + 0.28, o - 0.31, o + 0.31, 12.35, 12.43, gloss(0x1b1d22, 'black'), { back: true, under: true }); } netChair(m, E, 0.9, 2.3, 12.95, 2.2); netChair(m, E, 0.1, 2.9, 12.75, -0.6); }
  const PINK = [0xb56a8c, 0xa35a86].map((c) => of('render', c)), PALE = [0xd9d6e2, 0xc9c3da].map((c) => of('render', c)), MAUVE = [0x5b3f9e, 0x6d50ae].map((c) => of('render', c)); for (const [u, o, y, r, h, seed, flower] of [[6.9, 5.0, 11.75, 0.6, 0.75, 3], [12.6, 10.8, 10.4, 0.8, 1.1, 5, PINK], [11.6, 9.0, 11.0, 0.6, 0.8, 7, PALE], [2.4, 6.3, 11.5, 0.8, 1.0, 9, PALE], [9.3, 13.2, 9.8, 0.7, 1.0, 12, MAUVE]]) { const [x, , z] = E.at(u, o, 0); leafMound(m, [x, z, y - 0.15], r, h, { flowers: flower ? 0.3 : 0, flower, petal: 0.055, many: 1500, seed }); }
}

// The corner of the Garrison wall above the house, from which P1121 was taken, grown over with long grass and ivy: [x, z, top of the stone, width], as tools/scenery/own/trinitycottages.json has it.
const CORNER = [[118.6, -384.0, 20.8, 1.0], [120.8, -385.6, 20.7, 1.5], [122.6, -387.4, 20.8, 1.5], [122.6, -389.5, 20.8, 1.5], [122.2, -391.5, 20.6, 1.5], [121.3, -394.0, 20.6, 1.5], [120.0, -396.3, 20.6, 1.5]], LUSH = [0x5f8a2c, 0x6f9a34, 0x4d7524, 0x7fa63e, 0x88963f, 0x56802a, 0xa39a5c, 0x3f651f].map((c) => of('render', c)), IVY = [0x5f8230, 0x4c7026, 0x6f9440, 0x3f6020, 0x7d9a45];
function overgrown(m) {
  if (m.level < 3) return; const LAND = new Frame(0, 0, 1, 0), near = CORNER.slice(0, 6), side = (s) => near.map(([x, z, , w], i) => { const a = CORNER[Math.max(0, i - 1)], b = CORNER[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [x - ((b[1] - a[1]) / l) * s * w, z + ((b[0] - a[0]) / l) * s * w]; });
  const top = (x, z) => { let best = [1e9, 21]; for (let i = 1; i < CORNER.length; i++) { const [p, q, h] = CORNER[i - 1], [P, Q, H] = CORNER[i], L = (P - p) ** 2 + (Q - q) ** 2, t = Math.max(0, Math.min(1, ((x - p) * (P - p) + (z - q) * (Q - q)) / L)), d = Math.hypot(x - p - t * (P - p), z - q - t * (Q - q)); if (d < best[0]) best = [d, h + (H - h) * t]; } return best[1] + 0.3; };
  wallGrowth(m, CORNER, { thick: 420, looks: IVY, seed: 3 }); sward(m, LAND, { ring: [...side(0.46), ...side(-0.62).reverse()], floor: top, many: 1300, high: [0.1, 0.36], wide: 0.0042, thin: 0.15, fine: true, looks: LUSH, seed: 5 });
}

// ---- the little outbuilding, its gable to the south
function outbuilding(level) {
  const m = uncutWalls(level), S = G.across(0, 0, -1), eave = [0.16, 12.2], back = [-3.01, 12.2];
  gabledBlock(m, G, { u0: 0, u1: 4.2, ridge: [-1.42, 13.72], front: { o: 0, eave }, back: { o: -2.85, eave: back }, over: [0.1, 0.06], foot: 9.3, cover: of('slate', 0x6b645b), slates: GREYBROWN, crest: of('concrete', 0x77695a), fascia: BLACK, spout: BLACK, barge: { look: BLACK, high: 0.14 }, seed: 21, walls: { front: { look: WHITE, holes: [{ u0: 1.5, u1: 2.4, y0: 9.95, y1: 11.9, style: 'door', leaf: 'boards', paint: PURE, deep: 0.05, step: false, sill: false }] }, back: { look: WHITE }, left: { look: WHITE }, right: { look: WHITE } } });
  wallClimber(m, S, -1.68, 9.8, 13.2, { wide: 0.5, seed: 2 }); wallClimber(m, S, -0.85, 9.8, 12.85, { wide: 0.55, seed: 6 });
}

// ---- the white terrace: one ridge over both houses
const RIDGE = [-3.55, 15.02], TF = [0.18, 12.72], TB = [-7.45, 12.72], JOIN = 9.55, END = 18.55, TFOOT = 8.2, PARTY = { foot: TFOOT, ridge: RIDGE, front: [0, 12.84], back: [-7.27, 12.84], look: WHITE }, roofOf = (m, u0, u1, over, seed, walls, more) => gabledBlock(m, T, { u0, u1, ridge: RIDGE, front: { o: 0, eave: TF }, back: { o: -7.27, eave: TB }, over, foot: TFOOT, cover: of('slate', 0x6b645b), slates: GREYBROWN, crest: of('concrete', 0x8a6b45), fascia: PURE, spout: BLACK, barge: { look: CREAM, high: 0.12 }, seed, walls, ...more });
function southHouse(level) {
  const m = uncutWalls(level), W = T.back(0, 0), some = m.level > 0.5, front = [light(2.3, 3.3, 11.15, 12.0, [0.5], [0, 0.72])], gable = [light(-5.3, -4.7, 11.0, 11.95), light(-2.6, -2.0, 11.0, 11.95)];
  roofOf(m, 0, JOIN, [0.04, 0], 31, { front: { look: WHITE, holes: front }, back: { look: WHITE }, left: { look: CREAM, holes: gable } }); if (m.level <= 1) partyWall(m, T, JOIN, 1, PARTY); sillsAt(m, T, 0, front, PURE, 0.06); vergeBed(m, T, 0.0, [[...TF], [...RIDGE], [...TB]], { w: 0.16, look: of('render', 0xd9d3c0) });
  cappedStack(m, T, { u: 0.36, o: RIDGE[0], l: 0.66, w: 1.1, y0: 14.2, y1: 16.2, look: CREAM });
  const slope = [RIDGE, TF]; for (const [a, b] of [[1.75, 4.25], [6.55, 9.15]]) { const H = [light(a + 0.16, b - 0.16, 13.1, 13.95, [0.33, 0.67], [0, 0.45, 0])]; boxDormer(m, T, { u0: a, u1: b, o: -0.75, foot: 12.95, lid: 14.12, slope, holes: H, look: PURE, edge: PURE, cover: of('concrete', 0x7b7670), over: 0.09 }); }
  // the glazed lean-to between a small white gable and the next house (P447, P1430)
  const o = 2.3, glass = [0, 1, 2, 3].map((i) => light(5.75 + i * 0.93, 6.6 + i * 0.93, 9.75, 11.0, [], [0])); gabledPorch(m, T, { u: 4.75, half: 0.85, out: 2.5, peak: 12.15, eave: 11.35, look: WHITE, cover: of('slate', 0x77706a), foot: TFOOT, front: [{ u0: 4.4, u1: 5.1, y0: 9.05, y1: 11.05, style: 'door', leaf: 'half', panes: [1, 1], paint: PURE, deep: 0.05, step: false, sill: false }] });
  m.wall(T, { u0: 5.43, u1: JOIN - 0.05, o, y0: TFOOT, top: [[5.43, 11.1], [JOIN - 0.05, 11.1]], look: WHITE, holes: glass }); m.wall(T.across(JOIN - 0.05, 0, 1), { u0: -o, u1: 0, y0: TFOOT, top: [[-o, 11.1], [0, 11.95]], look: WHITE }); glassLean(m, T, { u0: 5.45, u1: JOIN, top: [0, 12.0], foot: [o + 0.1, 11.15], look: PURE, glass: gloss(0xc9d8d0, 'varnish') });
  if (some) { sillsAt(m, T, o, glass, PURE, 0.05); m.box(T, 5.43, JOIN, 0, 0.05, 11.95, 12.08, PURE, { under: true }); }
  flatRoom(m, T, 0.1, 8.7, 7.27, 10.5, TFOOT, 12.75, WHITE, [light(-7.4, -5.9, 11.0, 12.0, [0.5], [0, 0.72]), light(-2.8, -1.6, 11.0, 12.0, [0.5], [0.72, 0]), { u0: -4.6, u1: -3.7, y0: 10.0, y1: 12.0, style: 'door', leaf: 'half', panes: [1, 1], paint: PURE, deep: 0.05, step: false, sill: false }]); void W;
}
function northHouse(level) {
  const m = uncutWalls(level), some = m.level > 0.5, front = [light(10.95, 11.75, 10.15, 11.9, [], [0.72]), { u0: 13.75, u1: 14.65, y0: 9.1, y1: 11.75, style: 'door', leaf: 'glazed', panes: [1, 3], paint: PURE, deep: 0.08, step: false, sill: false }, light(16.25, 17.2, 10.4, 11.95, [0.5], [0, 0.72])], back = [light(11.2, 12.3, 10.9, 12.0, [0.5], [0, 0.72]), { u0: 13.6, u1: 14.5, y0: 9.95, y1: 12.0, style: 'door', leaf: 'half', panes: [1, 1], paint: PURE, deep: 0.06, step: false, sill: false }, light(15.9, 17.1, 10.9, 12.0, [0.5], [0.72, 0])];
  roofOf(m, JOIN, END, [0, 0.05], 37, { front: { look: WHITE, holes: front }, back: { look: WHITE, holes: back }, right: { look: WHITE } }); if (m.level <= 1) partyWall(m, T, JOIN, -1, PARTY); sillsAt(m, T, 0, [front[0], front[2]], PURE, 0.06);
  gabledPorch(m, T, { u: 12.65, half: 0.82, out: 1.35, peak: 12.6, eave: 11.9, look: CREAM, cover: of('slate', 0x6b645b), foot: TFOOT, front: [{ u0: 12.28, u1: 13.02, y0: 9.1, y1: 11.1, style: 'door', leaf: 'half', panes: [1, 1], paint: PURE, deep: 0.05, step: false, sill: false }] });
  if (some) { m.box(T, 11.9, 15.0, 1.3, 2.3, 8.3, 9.05, CONCRETE, { back: true }); pipeRun(m, T, [[18.3, 0.12, 12.55], [18.3, 0.07, 12.3], [18.3, 0.07, 9]], BLACK); }
}
function shed(level) { const m = uncutWalls(level), B = of('boards', 0x8a8478); gabledBlock(m, T, { u0: 15.8, u1: 19.2, ridge: [-9.85, 13.45], front: { o: -8.6, eave: [-8.5, 12.6] }, back: { o: -11.1, eave: [-11.2, 12.6] }, over: [0.1, 0.1], foot: 9.2, cover: of('concrete', 0x55534f), spout: null, barge: { look: B, high: 0.12 }, seed: 41, walls: { front: { look: B, holes: [{ u0: 16.9, u1: 17.8, y0: 10.15, y1: 12.1, style: 'door', leaf: 'boards', paint: gloss(0x7a7468, 'grey'), deep: 0.04, step: false, sill: false }] }, back: { look: B }, left: { look: B }, right: { look: B } } }); }

export const PORTHCRESSA_BLUE = { 992434068: built(blueHouse, overgrown), 992434061: built(outbuilding), 233003461: built(southHouse), 992434054: built(northHouse), 992434053: built(shed) };
