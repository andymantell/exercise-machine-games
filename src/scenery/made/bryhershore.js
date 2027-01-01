// The houses of the Town, Bryher, as they are seen over the water from Tresco: the stone house by its lawn (OpenStreetMap 232244789), the rendered house with the long granite one joined to it (232244792), the two boarded gables behind them (232373703),
// the stone house alone on the slope (232371334), the long grey house up by the lane (232369633) with the yellow one below it (232371335), and two sheds in the garden (232373702, 232451865).
// Read from P146 (spring, about 2009), P147, P624 (August 2011, whose windows and west end the house on the slope has here) and P145: the four cameras solved together with the laser survey, corners within 1.5 pixels. All their fronts look north-east, over the beach.
// Each frame runs along a front from its left end, o out towards the sea; heights are metres over mean sea.
// Judged, for no photograph shows them: every back, the backs' wings (their roofs are the survey's), doors, and the long grey house's side to the lane.
import { block, glazing } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { squareStack } from '../kit/chimneys.js';
import { telegraphPole, wallDish } from '../kit/fittings.js';
import { seat, teakChair } from '../kit/furniture.js';
import { forkedPalm, grow, palmMops } from '../kit/planting.js';
import { hippedRoof, slatePitch } from '../kit/roofs.js';
import { boardedBarn, gabledBlock, gabledCross, GREY_RUBBLE, jambStones, levelBoards, wallFace, wallFlank } from '../kit/walls.js';
import { boxSash, casement } from '../kit/windows.js';
import { bowedTrellis, pickets } from '../kit/yardwalls.js';

const A = new Frame(-2000.8, -5094.65, 7.0, -5.7), B = new Frame(-1984.2, -5099.25, 4.7, -5.0), K = new Frame(-1982.5, -5107.05, 10.1, -10.8), C = new Frame(-2016.6, -5119.95, 8.8, -3.8), D = new Frame(-1995.7, -5141.95, 7.0, -1.1), G = new Frame(-2040.8, -5134.25, 17.4, -3.5), H = new Frame(-2034.9, -5120.25, 13.7, -5.2), T = new Frame(-1982.8, -5055.8, 2.8, -2.1), T2 = new Frame(-1990.7, -5066.7, 2.2, -1.7);
const WHITE = gloss(0xe6e7e3), PIPE = gloss(0xdcdcd6), BLACK = gloss(0x1e2022, 'black'), DARK = gloss(0x2e3236, 'grey'), LEAD = of('concrete', 0x868d93);
const GREY = of('render', 0x85837e), BROWN = of('render', 0x7b7771), YELLOW = of('render', 0xb3a487), PALE = of('render', 0xc9c8c1);
const COVER = of('slate', 0x6d6d6c), slates = (slate, ridge = 0.3, all = 0.08, seed = 4) => ({ slate, growth: [0x85826f, 0x8f8868, 0x7c7a6b, 0x958b66], wide: 0.3, gauge: 0.22, vary: 0.06, grown: lichen({ ridge, all, seed }) });
const OLD = [0x75706f, 0x7a7574, 0x706b6b, 0x7f7977], BLUE = [0x5d656e, 0x626a73, 0x586069, 0x687078], MID = [0x666566, 0x6b6a6a, 0x615f60, 0x716f6f], CREST = of('concrete', 0x8b8272), RUST = of('concrete', 0x9a5f3c), GOLD = of('concrete', 0x97763f);
const stone = (tones, look, more) => ({ ...GREY_RUBBLE, tones: hexes(tones), look: of('rubble', look), ...more });
const MIXED = stone([0x81796e, 0x746e66, 0x8b8276, 0x6a665f, 0x867a69, 0x928979, 0x7b7369], 0x7d766b), TAN = stone([0xa3937a, 0x93846d, 0xb2a287, 0x877a67, 0x9b8768, 0xbbad93], 0x9c8d76), BUFF = stone([0xb8a27f, 0xa69069, 0xc8b592, 0x957f60, 0xb39a70], 0xae9873);
const SQUARED = { ...GREY_RUBBLE, tones: hexes([0x817f7a, 0x777570, 0x8b8882, 0x706e6a, 0x857f76, 0x918e87]), look: of('coursed', 0x7d7a75), high: [0.2, 0.36], long: [0.28, 0.8], split: 0.25, swell: 0, mortar: of('concrete', 0x85827b) }, LINTEL = of('squared', 0x96928a);
const two = (u0, u1, y0, y1, more) => casement(u0, u1, y0, y1, { split: [0.5] }, { paint: WHITE, ...more }), lights = (u0, u1, y0, y1, n, more) => casement(u0, u1, y0, y1, { split: Array.from({ length: n - 1 }, (_, i) => (i + 1) / n) }, { paint: WHITE, ...more }), some = (m, list) => (m.level > 0.5 ? list : []);

// The stone house by the lawn: long windows over the sea in two storeys, its left third rendered
function byTheLawn(m) {
  const FOOT = 12.6, set = slates(OLD, 0.25, 0.1, 3), up = [two(3.1, 4.3, 16.4, 17.55), lights(5.75, 8.7, 16.4, 17.7, 4)], low = [two(3.1, 4.35, 14.25, 15.35), lights(5.75, 8.7, 14.0, 15.3, 4)], left = [two(0.7, 1.9, 16.85, 17.7), two(0.75, 1.9, 14.4, 15.35)];
  gabledBlock(m, A, { u0: 0.5, u1: 9.1, ridge: [-2.01, 19.68], front: { o: 0, eave: [0.13, 18.18] }, back: { o: -5.85, eave: [-6.0, 16.9] }, foot: FOOT, cover: COVER, slates: set, crest: CREST, over: [0.08, 0.08], barge: { look: DARK, high: 0.12 }, spout: BLACK, seed: 3, walls: {
    front: { stone: MIXED, holes: some(m, [...left, ...up, ...low]) }, back: { look: GREY, holes: some(m, [two(2.0, 3.0, 15.4, 16.3), two(6.0, 7.1, 15.4, 16.3)]) }, left: { look: GREY }, right: { look: GREY } } });
  m.wall(A, { u0: 0.5, u1: 2.78, o: 0.03, y0: FOOT, top: [[0.5, 18.2], [2.78, 18.2]], look: GREY, holes: some(m, left.map((h) => ({ ...h, deep: 0.1 }))) });
  if (m.level > 0.5) { m.box(A, 5.72, 8.73, 0, 0.07, 15.32, 16.38, gloss(0x59636c, 'grey'), { under: true }); m.box(A, 2.95, 4.45, 0, 0.035, 17.56, 17.86, LINTEL, { under: true }); }
  if (m.level > 1) { m.pipe(A, 2.82, 0.04, FOOT, 18.1, PIPE); for (const h of left) m.box(A, h.u0 - 0.06, h.u1 + 0.06, 0, 0.09, h.y0 - 0.06, h.y0, GREY, { under: true }); }
  gabledCross(m, A, { way: -1, mid: 1.7, half: 1.2, from: -5.7, to: -8.35, top: 17.0, eave: [1.32, 16.2], foot: 14.4, cover: COVER, slates: set, crest: CREST, over: 0.08, barge: { look: DARK, high: 0.12 }, seed: 9, walls: { low: { look: GREY }, high: { look: GREY }, end: { look: GREY } } });
}

// The rendered house: three sashes over three, and its low wing behind
const sash = (u0, u1, y0, y1, n = 3, more) => boxSash(u0, u1, y0, y1, n, { paint: WHITE, ...more, style: { grid: [n, 4], ...more?.style } });
function rendered(m) {
  const FOOT = 11.9, set = slates(OLD, 0.5, 0.1, 5), up = [[0.8, 2.0], [2.55, 3.75], [4.3, 5.5]], holes = up.flatMap(([a, b]) => [sash(a, b, 16.05, 17.25), sash(a, b, 13.0, 14.85)]);
  gabledBlock(m, B, { u0: -0.1, u1: 6.5, ridge: [-2.92, 19.63], front: { o: 0, eave: [0.14, 17.7] }, back: { o: -5.5, eave: [-5.66, 18.2] }, foot: FOOT, cover: COVER, slates: set, crest: GOLD, over: [0.06, 0.06], barge: { look: GREY, high: 0.1 }, spout: BLACK, seed: 13, walls: { front: { look: BROWN, holes: some(m, holes) }, back: { look: BROWN }, left: { look: BROWN }, right: { look: BROWN } } });
  slatePitch(m, B, { u0: -0.1, u1: 6.5, top: [-5.4, 18.3], foot: [-8.5, 17.65], kind: set, grown: set.grown, seed: 15, fascia: BLACK, spout: BLACK });
  for (const [u, way] of [[-0.1, -1], [6.5, 1]]) wallFlank(m, B, u, way, { o0: -8.3, o1: -5.45, y0: FOOT, top: [[-8.3, 17.58], [-5.45, 18.2]], look: BROWN }); wallFace(m, B.back(0, 0), { u0: -6.5, u1: 0.1, o: 8.3, y0: FOOT, top: [[-6.5, 17.6], [0.1, 17.6]], look: BROWN, holes: some(m, [two(-5.2, -4.1, 15.9, 17), two(-2.4, -1.3, 15.9, 17)]) });
  squareStack(m, B, 6.25, -3.3, 0.5, 18.6, 19.68, 0.6, GREY, 0);
  if (m.level > 0.5) for (const [a, b] of up) for (const y of [15.97, 12.92]) m.box(B, a - 0.08, b + 0.08, -0.02, 0.08, y, y + 0.08, GREY, { under: true });
  if (m.level < 2) return; m.pipe(B, 0.05, 0.02, FOOT, 17.5, PIPE); wallDish(m, B, 0.5, 0, 15.7, gloss(0x3c4043, 'grey'), 0.3); // blinds drawn down behind the glass
  for (const [[a, b], y0, y1] of [[up[0], 16.2, 17.14], [up[0], 14.1, 14.74], [up[1], 14.3, 14.74], [up[2], 13.9, 14.74]]) m.box(B, a + 0.1, b - 0.1, -0.045, 0.004, y0, y1, of('render', 0xe2e2da), { under: true });
}

// The granite house joined to it: squared stone under a hipped roof, its slates running on lower behind, two stacks at its far end and a low slated shed beyond
function granite(m) {
  const FOOT = 11.9, L = 11.3, set = slates(OLD, 0.4, 0.12, 7), holes = [sash(1.75, 2.9, 15.9, 17.25), sash(5.05, 5.95, 15.9, 17.25, 2), sash(8.1, 9.2, 15.9, 17.25), sash(5.1, 5.95, 13.2, 14.85, 2), sash(8.1, 9.2, 13.2, 14.8), { u0: 4.1, u1: 4.95, y0: 12.6, y1: 14.75, style: 'door', leaf: 'boards', paint: DARK, frame: DARK, deep: 0.12, sill: false }];
  wallFace(m, K, { u0: 0, u1: L, y0: FOOT, top: [[0, 17.6], [L, 17.6]], stone: SQUARED, holes: some(m, holes), seed: 21 });
  const side = [[-7.9, 16.45], [-4.9, 17.6], [0, 17.6]]; wallFlank(m, K, L, 1, { o0: -7.9, o1: 0, y0: FOOT, top: side, stone: SQUARED, seed: 23 }); wallFlank(m, K, 0, -1, { o0: -7.9, o1: 0, y0: FOOT, top: side, look: SQUARED.look });
  wallFace(m, K.back(0, 0), { u0: -L, u1: 0, o: 7.9, y0: FOOT, top: [[-L, 16.5], [0, 16.5]], stone: SQUARED, seed: 24, holes: some(m, [-9.4, -6.2, -3].map((u) => two(u, u + 1.1, 14.6, 15.8))) });
  hippedRoof(m, K, { u0: 0, u1: L, o0: 0, o1: -4.98, R: [[1.41, -2.49], [9.32, -2.49]], top: 19.37, eave: 17.7, ...set, seed: 25, fascia: WHITE, hips: CREST });
  slatePitch(m, K, { u0: 0, u1: L, top: [-4.9, 17.72], foot: [-8.1, 16.5], kind: set, grown: set.grown, seed: 27, fascia: BLACK, spout: BLACK });
  squareStack(m, K, 10.8, -3.6, 0.72, 17.0, 19.98, 0.66, of('render', 0x8d8a82), 0); squareStack(m, K, 10.05, -3.6, 0.55, 17.4, 19.3, 0.55, of('render', 0x8a4a3a), 1);
  gabledBlock(m, K, { u0: L, u1: 14.9, ridge: [-5.5, 16.8], front: { o: -1.9, eave: [-1.75, 14.3] }, back: { o: -7.9, eave: [-8.05, 15.2] }, foot: 12.2, cover: COVER, slates: slates(MID, 0.2, 0.1, 9), crest: CREST, over: [0, 0.08], barge: { look: GREY, high: 0.1 }, seed: 29, walls: { front: { stone: MIXED }, back: { stone: MIXED }, right: { stone: MIXED } } });
  if (m.level > 0.5) for (const h of holes) { block(m, K, h.u0 - 0.24, h.u1 + 0.24, -0.06, 0.022, h.y1 + 0.005, h.y1 + 0.33, LINTEL, { c: 0.02 }); if (h.style !== 'door') block(m, K, h.u0 - 0.12, h.u1 + 0.12, -0.06, 0.07, h.y0 - 0.13, h.y0, LINTEL, { c: 0.02 }); }
  if (m.level < 2) return; m.pipe(K, 10.85, 0.02, FOOT, 17.5, BLACK); for (const u of [6.62, 6.82]) m.pipe(K, u, 0.02, 12.6, 15.1, PIPE); wallDish(m, K, 10.1, 0, 16.2, gloss(0x34383b, 'grey'), 0.38);
}

// Two gables in grey boards with glass up into their points, a lower roof between them over a white wall, and stone piers at its sides
const SILVER = of('boards', 0x85827f);
function gables(m) {
  const FOOT = 17.4, TOP = 23.2, set = slates(BLUE, 0.05, 0.02, 11), line = (u) => TOP - Math.abs(u) * 0.711, stonePier = BUFF;
  for (const [mid, seed] of [[2.5, 33], [7.9, 35]]) {
    const wall = { look: SILVER }, inner = { stone: BUFF }, w = mid < 5 ? [2.1, 1.8] : [2.0, 2.1], g = C.across(mid, 0, -1), west = mid < 5; // in g: more u towards the sea, o to the west
    gabledBlock(m, g, { u0: -5.95, u1: 0, ridge: [0, TOP], front: { o: w[0], eave: [w[0] + 0.16, line(w[0] + 0.16)] }, back: { o: -w[1], eave: [-w[1] - 0.16, line(w[1] + 0.16)] }, foot: FOOT, cover: of('slate', 0x59626c), slates: set, crest: of('concrete', 0x575c61), over: [0, 0.16], barge: { look: BLACK, high: 0.2 }, seed, walls: { front: west ? wall : inner, back: west ? inner : wall, right: wall } });
    wallFace(m, C.back(0, 0), { u0: -mid - 2.1, u1: -mid + 2.1, o: 5.95, y0: FOOT, top: [[-mid - 2.1, 21.65], [-mid, 23.12], [-mid + 2.1, 21.65]], look: GREY, holes: some(m, [two(-mid - 0.6, -mid + 0.6, 20.8, 21.9)]) });
    const p = mid < 5 ? [3.7, 4.3] : [5.9, 6.5]; wallFace(m, C, { u0: p[0], u1: p[1], o: 0.075, y0: FOOT, top: [[p[0], line(p[0] - mid) - 0.1], [p[1], line(p[1] - mid) - 0.1]], stone: stonePier, seed: 31 + mid });
    if (m.level > 0.5) { const a = mid < 5 ? 1.75 : 7.05, b = mid < 5 ? 3.4 : 8.7, top = [[a, line(a - mid) - 0.28], [mid, TOP - 0.28], [b, line(b - mid) - 0.28]]; glazing(m, C, 0.1, { u0: a, u1: b, y0: 20.1, top, at: [a + 0.52, b - 0.58], rails: [21.1, 22.05], look: WHITE, w: 0.07, seed: 36 + mid }); }
  }
  gabledBlock(m, C, { u0: 4.0, u1: 6.2, ridge: [-3, 22.9], front: { o: -0.8, eave: [-0.55, 21.62] }, back: { o: -5.2, eave: [-5.4, 21.65] }, foot: FOOT, cover: of('slate', 0x6a747c), slates: slates([0x6b757e, 0x747e86, 0x626c75], 0.05, 0.02, 12), crest: CREST, spout: BLACK, seed: 37, walls: { front: { look: PALE, holes: some(m, [lights(5.15, 5.45, 21.0, 21.55, 1)]) }, back: { look: GREY } } });
  if (m.level < 2) return; const a = C.at(5.05, -1.05, 22.0), b = C.at(5.85, -1.05, 22.0), c = C.at(5.85, -1.75, 22.36), d = C.at(5.05, -1.75, 22.36); m.mesh.poly([a, b, c, d], gloss(0x24303c, 'black')); for (const [p, q] of [[a, b], [b, c], [c, d], [d, a]]) m.mesh.bar(p, q, 0.035, DARK, 4);
  m.mesh.bar(C.at(4.64, -0.5, 21.7), C.at(4.3, -2.9, 22.93), 0.03, WHITE, 4); m.pipe(C, 5.95, -0.78, FOOT, 21.5, BLACK);
}

// The stone house alone on the slope, as in August 2011: dark frames in place of its long white window, and a newer, paler roof on its west end
function onTheSlope(m) {
  const FOOT = 19.6, pane = { paint: DARK }, holes = [two(2.0, 3.3, 23.65, 24.6, pane), lights(4.0, 6.3, 23.65, 24.6, 4, pane), two(1.6, 2.5, 21.7, 22.75, pane), two(4.3, 5.3, 21.7, 22.75, pane)], set = slates(BLUE, 0.1, 0.04, 14);
  const wall = (h, more) => ({ stone: TAN, holes: h, blocks: m.level > 1 ? jambStones(h) : [], block: of('squared', 0xa49a88), ...more });
  gabledBlock(m, D, { u0: 0, u1: 7.2, ridge: [-2.02, 26.41], front: { o: 0, eave: [0.15, 24.7] }, back: { o: -7.2, eave: [-7.35, 23.05] }, foot: FOOT, cover: COVER, slates: set, crest: CREST, over: [0, 0.08], barge: { look: WHITE, high: 0.12 }, spout: BLACK, seed: 41, walls: { front: wall(some(m, holes)), back: { stone: TAN, holes: some(m, [two(1.4, 2.4, 21.6, 22.6, pane), two(4.8, 5.8, 21.6, 22.6, pane)]) }, left: { stone: TAN }, right: { stone: TAN } } });
  gabledBlock(m, D, { u0: -4.25, u1: 0, ridge: [-2.1, 26.0], front: { o: -0.2, eave: [-0.05, 24.85] }, back: { o: -5.6, eave: [-5.75, 23.9] }, foot: FOOT, cover: of('slate', 0x8d9698), slates: slates([0x8b9497, 0x969fa1, 0x828b8f, 0x9fa7a8], 0.02, 0.01, 15), crest: of('concrete', 0x8f9698), over: [0.08, 0], barge: { look: DARK, high: 0.14 }, spout: BLACK, seed: 43, walls: { front: { stone: TAN, holes: some(m, [lights(-4.0, -3.4, 23.8, 24.5, 1, pane)]) }, back: { stone: TAN }, left: { stone: TAN } } });
}

// The long grey house by the lane: a tall range with little windows under its eaves, and a lower one running on
function longHouse(m) {
  const FOOT = 21.4, set = slates([0x8a8781, 0x94918a, 0x7f7c77, 0x9d9a91], 0.3, 0.1, 16), red = { paint: gloss(0x4a2a24, 'red') }, dark = { paint: gloss(0x33302e, 'grey') };
  gabledBlock(m, G, { u0: 0.5, u1: 17.6, ridge: [-2.15, 27.75], front: { o: 0, eave: [0.14, 26.12] }, back: { o: -4.7, eave: [-4.85, 25.75] }, foot: FOOT, cover: of('slate', 0x88857f), slates: set, crest: CREST, over: [0.06, 0.06], barge: { look: GREY, high: 0.1 }, spout: PIPE, seed: 51, walls: {
    front: { look: of('render', 0x959087), holes: some(m, [lights(2.1, 2.7, 25.62, 26.02, 2, dark), lights(7.25, 7.9, 25.62, 26.02, 2, dark), two(11.8, 12.7, 24.95, 26.02, red), two(14.1, 14.8, 24.95, 26.02, red), lights(16.0, 16.45, 24.95, 26.02, 1, red), two(3.2, 4.3, 22.9, 24, dark), two(9.2, 10.3, 22.9, 24, dark)]) },
    back: { look: GREY, holes: some(m, [two(2.5, 3.6, 24.0, 25.1, dark), two(7.5, 8.6, 24.0, 25.1, dark), two(13, 14.1, 24.0, 25.1, dark), { u0: 10.2, u1: 11.1, y0: 23.5, y1: 25.5, style: 'door', leaf: 'half', paint: DARK, frame: WHITE, deep: 0.1 }]) }, left: { look: GREY }, right: { look: GREY } } });
  squareStack(m, G, 0.85, -2.15, 0.6, 27.3, 28.15, 0.6, of('concrete', 0x8d867a), 0); if (m.level > 1) m.pipe(G, 17.2, 0.02, FOOT, 25.9, PIPE);
  gabledBlock(m, G, { u0: 17.6, u1: 28.85, ridge: [-3.95, 25.7], front: { o: 0.2, eave: [0.36, 24.35] }, back: { o: -8.6, eave: [-8.75, 24.65] }, foot: 20.6, cover: of('slate', 0x67646a), slates: slates([0x65626a, 0x6f6b72, 0x5c5a62, 0x78747a], 0.15, 0.05, 17), crest: of('concrete', 0x4d4a4c), over: [0, 0.06], barge: { look: GREY, high: 0.1 }, spout: BLACK, seed: 53, walls: {
    front: { look: GREY, holes: some(m, [two(20, 21.2, 22.6, 23.7), two(24.4, 25.6, 22.6, 23.7)]) }, back: { look: GREY, holes: some(m, [two(20.5, 21.7, 23.1, 24.2), two(25, 26.2, 23.1, 24.2)]) }, left: { look: GREY }, right: { look: GREY } } });
  if (m.level > 1) m.box(G, 19.4, 19.58, -0.7, -0.52, 24.4, 25.5, DARK, { back: true });
}

// The yellow house below it: one great gable with a long slope to the west, a smaller one before it round a big window, a flat-topped room hung with slates, a range behind, and a long low room with glass all along its front
const TRELLIS = of('boards', 0x8a4f36);
function yellow(m) {
  const FOOT = 18.0, set = slates(MID, 0.15, 0.05, 19), deep = slates([0x50504f, 0x5a5958, 0x484849, 0x646260], 0.15, 0.05, 20), cover = of('slate', 0x666665), g = H.across(6.1, 0, -1);
  // the range behind
  gabledBlock(m, H, { u0: 3.6, u1: 14.65, ridge: [-2.4, 24.45], front: { o: 0, eave: [0.16, 22.85] }, back: { o: -5.25, eave: [-5.4, 22.6] }, foot: FOOT, cover, slates: slates([0x6b6461, 0x756d69, 0x625c5a, 0x7e7671], 0.35, 0.08, 18), crest: RUST, over: [0.05, 0.06], barge: { look: GREY, high: 0.1 }, spout: PIPE, seed: 61, walls: {
    front: { look: YELLOW, holes: some(m, [two(8.9, 9.6, 21.2, 22.2), two(13, 14, 21.2, 22.3)]) }, back: { look: YELLOW, holes: some(m, [two(5, 6.1, 21.3, 22.3), two(8.6, 9.7, 21.3, 22.3), two(12, 13.1, 21.3, 22.3)]) }, left: { look: YELLOW }, right: { look: GREY } } });
  // the great gable: in this frame more u is towards the sea and o runs west
  gabledBlock(m, g, { u0: -2.4, u1: 4.67, ridge: [0, 24.42], front: { o: 5.86, eave: [6.0, 20.5] }, back: { o: -2.45, eave: [-2.62, 22.72] }, foot: FOOT, cover, slates: deep, crest: of('concrete', 0x7d4436), over: [0, 0.07], barge: { look: YELLOW, high: 0.08 }, spout: PIPE, seed: 63, walls: { front: { look: YELLOW }, back: { look: YELLOW, holes: some(m, [two(2.3, 3.2, 21.3, 22.2)]) }, right: { look: YELLOW, holes: some(m, [lights(2.25, 2.75, 20.0, 20.9, 1)]) } } });
  // the smaller one before it
  const MID_U = 6.2; gabledCross(m, H, { way: 1, mid: MID_U, half: 2.25, from: 4.5, to: 8.77, top: 22.7, eave: [2.5, 21.25], foot: FOOT, cover, slates: deep, crest: of('concrete', 0x4b4644), over: 0.22, barge: { look: of('concrete', 0x3f3a36), high: 0.13 }, spout: PIPE, seed: 65, walls: { low: { look: YELLOW }, high: { look: YELLOW }, end: { look: YELLOW, holes: some(m, [casement(5.24, 7.34, 19.7, 21.3, { split: [0.26, 0.78] }, { paint: WHITE })]) } } });
  if (m.level > 1) for (const [a, b] of [[5.28, 5.8], [6.9, 7.3]]) m.box(H, a, b, 8.68, 8.74, 20.82, 20.9, WHITE, { under: true });
  // the room hung with slates
  const F = 3.9, W = 0.2, E = 5.3, TOP = 24.05, win = [boxSash(0.75, 2.0, 22.5, 23.55, 1, { paint: WHITE })], BOX = of('boards', 0x74777a);
  m.wall(H, { u0: W, u1: E, o: F, y0: 19, top: [[W, TOP], [E, TOP]], look: BOX, holes: some(m, win) }); levelBoards(m, H, { u0: W, u1: E, o: F + 0.02, y0: 21.3, y1: TOP, holes: some(m, win), look: BOX, high: 0.2, seed: 5, vary: 0.08 });
  const flank = [[0.7, TOP + 0.35], [F, TOP]]; for (const [u, way] of [[W, -1], [E, 1]]) wallFlank(m, H, u, way, { o0: 0.7, o1: F, y0: 19, top: flank, look: BOX }); wallFace(m, H.back(0, 0), { u0: -E, u1: -W, o: -0.7, y0: 22, top: [[-E, TOP + 0.35], [-W, TOP + 0.35]], look: BOX });
  m.flat(H, [[W - 0.15, F + 0.2, TOP + 0.02], [E, F + 0.2, TOP + 0.02], [E, 0.55, TOP + 0.4], [W - 0.15, 0.55, TOP + 0.4]], [0, 0.1, 1], of('sheet', 0x8c9093)); m.box(H, W - 0.16, E, F, F + 0.21, TOP - 0.16, TOP + 0.03, WHITE, { under: true, back: true }); m.box(H, W - 0.16, W, 0.55, F + 0.21, TOP - 0.12, TOP + 0.2, WHITE, { under: true, back: true });
  // a small gable to the east
  gabledCross(m, H, { way: 1, mid: 10.75, half: 1.55, from: -1.2, to: 1.95, top: 22.6, eave: [1.7, 21.7], foot: FOOT, cover, slates: deep, crest: CREST, over: 0.12, barge: { look: WHITE, high: 0.13 }, seed: 67, walls: { low: { look: YELLOW }, high: { look: YELLOW }, end: { look: YELLOW, holes: some(m, [two(10.1, 11.4, 20.2, 21.4)]) } } });
  // the long low room
  const a = -14.7, b = 2.2, n = 14, step = (b - a) / n, R = 0.45, list = Array.from({ length: n }, (_, i) => casement(a + i * step + 0.06, a + (i + 1) * step - 0.06, 21.45, 22.42, { split: [0.5] }, { paint: WHITE, frame: 0.06 }));
  m.wall(H, { u0: a, u1: b, o: R, y0: 19, top: [[a, 22.56], [b, 22.56]], look: of('render', 0xb9b7ae), holes: some(m, list) }); wallFace(m, H.back(0, 0), { u0: -4, u1: -a, o: 4.4, y0: 20.6, top: [[-4, 23.3], [-a, 23.3]], look: YELLOW, holes: some(m, [two(1.5, 2.6, 21.9, 22.9), two(6.5, 7.6, 21.9, 22.9), two(11, 12.1, 21.9, 22.9)]) });
  wallFlank(m, H, a, -1, { o0: -4.4, o1: R, y0: 19, top: [[-4.4, 23.32], [R, 22.56]], look: YELLOW }); slatePitch(m, H, { u0: a - 0.12, u1: 4.2, top: [-4.55, 23.42], foot: [1.15, 22.52], kind: set, grown: set.grown, seed: 69, fascia: WHITE, spout: WHITE, high: 0.12 }); wallFlank(m, H, a - 0.02, -1, { o0: -4.55, o1: -4.4, y0: 22.9, top: [[-4.55, 23.36], [-4.4, 23.34]], look: WHITE });
  if (m.level > 0.5) { for (let u = a; u < 3.6; u += step * 2) m.box(H, u - 0.05, u + 0.05, 1.0, 1.1, 19.4, 22.5, WHITE, { back: true }); wallFace(m, H, { u0: a - 0.1, u1: 2.3, o: R + 0.08, y0: 18.6, top: [[a - 0.1, 21.38], [2.3, 21.38]], stone: MIXED, seed: 71 }); }
  for (let i = 0, w = 1.85; i < 10; i++) bowedTrellis(m, H, a + 0.2 + i * w, a + 0.14 + (i + 1) * w, -4.5, 23.36, 23.66, TRELLIS); // panels of brown trellis with bowed heads, along its roof's back edge
  squareStack(m, H, 4.05, -2.4, 0.66, 23.9, 25.55, 0.66, of('rubble', 0x7f776b), 0); squareStack(m, H, 14.2, -2.4, 0.62, 23.9, 25.55, 0.6, GREY, 0); if (m.level < 1) return;
  const [x, , z] = H.at(4.05, -2.4, 0); if (m.level > 1) m.mesh.lathe({ x, z, sides: 8, rings: [[0.16, 25.62], [0.13, 25.75], [0.19, 25.8], [0.01, 26.1]], ...of('concrete', 0x77706a) }); const c = H.at(11.6, -1.1, 0), t = (y) => [c[0], y, c[2]]; m.mesh.bar(t(23.4), t(24.75), 0.11, of('concrete', 0x8d7c62), 8); m.mesh.bar(t(24.7), t(24.8), 0.16, DARK, 8);
}
// What stands in the gardens, in the map's own x and z: palms, two poles, the heap of squared stones and the white sheet roof on the lawn, chairs, a bench and the paling along the bank (P146, P624: each placed by rays from both)
const LAND = new Frame(0, 0, 1, 0), palm = (m, x, z, foot, top, heads, size, kind = 'palecrown') => { const high = top - foot; if (m.level > 0.5 && m.level < 2) palmMops(m, heads.map(([a, b, d]) => [x + a, z + b, top - size * 0.45 - d, size * 1.3])); /* all its heads from the middle distance too, where a palm is known by them */ forkedPalm(m, LAND, { at: [x, z], foot, fork: foot + high * 0.5, r: 0.13, kind, heads: heads.map(([a, b, d]) => [x + a, z + b, top - size * 0.55 - d, size * 1.3]) }); };
const CROWN = [[0, 0, 0], [1.1, -0.8, 0.5], [-1.1, 0.8, 0.6], [0.7, 0.9, 1.1], [-0.8, -0.8, 1.2], [0.2, -0.3, 1.7]];
function tallPalm(m) { palm(m, -2021.6, -5113.4, 18.4, 26.3, CROWN, 1.9); palm(m, -2026.1, -5096.5, 17.1, 22.2, CROWN, 2.1, 'darkcrown'); palm(m, -1997.1, -5084.5, 12.3, 18.4, [[0, 0, 0.1], [1.5, -1.1, 0.3], [-1.5, 1.2, 0.2], [0.8, 0.6, 0.9], [-0.8, -0.7, 1.0]], 1.9); }
function slopePalms(m) { palm(m, -2005.2, -5136.9, 21.2, 25.4, CROWN, 2.1); palm(m, -1997, -5134.3, 19.3, 25.5, CROWN, 2.0); palm(m, -1994.4, -5137.4, 20.2, 24.9, CROWN, 1.9, 'darkcrown'); palm(m, -1991.1, -5137, 20.4, 24.4, CROWN, 1.8, 'darkcrown'); }
// The bank over the beach under its bushes, and the red earth laid bare where it has slipped. Each row: from the foot to the top in x and z, then the survey's heights at SHARES of the way
const SHARES = [-0.1, 0.2, 0.45, 0.7, 1, 1.3], BANK = [
  [-1944.5, -5029.5, -1950, -5033, 2.1, 2.6, 3.7, 5.7, 6.5, 6.5], [-1943, -5033, -1949, -5036.6, 2.1, 2.6, 2.8, 3.5, 4.7, 6.7], [-1941, -5037.2, -1947, -5041.3, 2.1, 2.7, 2.9, 3.5, 4.7, 7.0], [-1939, -5041.7, -1944.8, -5046, 2.3, 2.7, 3.0, 3.6, 5.7, 6.7], [-1936.5, -5046, -1941.1, -5049.7, 2.4, 2.6, 3.0, 3.3, 6.2, 6.6],
  [-1934.1, -5050.5, -1938.1, -5054.1, 2.5, 2.8, 3.1, 3.4, 6.4, 6.8], [-1931, -5054.5, -1935, -5058.4, 2.6, 2.8, 3.2, 3.6, 5.2, 6.6], [-1928.4, -5059, -1931.3, -5062, 2.7, 2.8, 3.1, 3.5, 4.2, 6.5], [-1924.4, -5062.5, -1928.7, -5067, 2.7, 4.0, 5.1, 6.1, 6.5, 6.6], [-1922.3, -5068.1, -1925.2, -5071.1, 2.9, 3.1, 3.4, 4.6, 6.8, 6.7], [-1919.4, -5072, -1921.1, -5074.5, 3.0, 3.2, 4.5, 4.5, 6.8, 6.9], [-1916.5, -5076.5, -1918.5, -5079, 3.3, 3.3, 5.9, 6.7, 6.9, 6.9]];
const EARTH = [0x77543e, 0x7f5c45, 0x6c4b38, 0x86654c].map((c) => of('concrete', c)), SCRUB = of('concrete', 0x5c5a3c);
function bank(m) {
  if (m.level < 0.5) return; const P = (i, j) => { const [a, b, c, d] = BANK[i], t = SHARES[j]; return [a + (c - a) * t, BANK[i][4 + j] + (j ? 0.22 : -0.3), b + (d - b) * t]; };
  for (let i = 1; i < BANK.length; i++) for (let j = 1; j < SHARES.length; j++) { const q = [P(i - 1, j - 1), P(i, j - 1), P(i, j), P(i - 1, j)], look = i > 4 && i < 9 && j > 1 && j < 5 ? EARTH[(i * 3 + j) % 4] : SCRUB; m.mesh.poly([q[0], q[1], q[2]], look); m.mesh.poly([q[0], q[2], q[3]], look); m.mesh.poly([q[2], q[1], q[0]], look); m.mesh.poly([q[3], q[2], q[0]], look); }
}
function lawn(m) {
  if (m.level < 1) return; const SHEET = of('sheet', 0xdfe4e4), W = new Frame(-1976.4, -5086.6, 1.5, -1.45), Q = new Frame(-1968.9, -5082.1, 2.6, -2.7);
  wallFace(m, W, { u0: 0, u1: 2.1, o: 0.35, y0: 9.9, top: [[0, 12.35], [1.0, 12.45], [2.1, 12.3]], stone: BUFF, seed: 81 }); for (const [u, way] of [[0, -1], [2.1, 1]]) wallFlank(m, W, u, way, { o0: -0.35, o1: 0.35, y0: 9.9, top: [[-0.35, 12.33], [0.35, 12.33]], stone: BUFF, seed: 83 }); wallFace(m, W.back(0, 0), { u0: -2.1, u1: 0, o: 0.35, y0: 9.9, top: [[-2.1, 12.3], [0, 12.35]], look: BUFF.look }); m.flat(W, [[0, 0.35, 12.33], [2.1, 0.35, 12.3], [2.1, -0.35, 12.3], [0, -0.35, 12.33]], [0, 0, 1], BUFF.look);
  for (const n of [1, -1]) m.flat(Q, [[0, 0.75, 11.25], [3.75, 0.75, 11.25], [3.75, -0.75, 11.75], [0, -0.75, 11.75]], [0, 0.3 * n, n], SHEET); m.box(Q, 0, 3.75, 0.7, 0.76, 11.1, 11.26, SHEET, { under: true }); for (const u of [0.05, 1.85, 3.65]) for (const [o, y] of [[0.7, 11.2], [-0.7, 11.7]]) m.box(Q, u, u + 0.07, o - 0.035, o + 0.035, 9.5, y, WHITE, { back: true });
  if (m.level < 2) return; for (const [x, z, t] of [[-1965.3, -5075.3, 0.7], [-1964.4, -5076.2, 0.6], [-1963.6, -5076.9, 0.8], [-1962.5, -5077.6, 0.7]]) teakChair(m, LAND, x, z, 8.9, -t); seat(m, LAND, -1953.9, -5082, 8.62, { turn: -0.8, wide: 1.5 });
  pickets(m, LAND, [[-1944.2, -5049.2], [-1940.4, -5053], [-1936.4, -5058.2]], 6.45, 0.95);
}

// The brown boarded shed in the garden, its gable to the sea, and a little one behind it
const WEATHERED = [0x6f6257, 0x7a6c60, 0x655a50, 0x83766a];
function shed(m) {
  const g = T.across(1.75, 0, -1), dark = of('render', 0x2a2322); boardedBarn(m, g, { u0: -8.9, u1: 0, ridge: [0, 10.72], front: { o: 1.75, eave: [1.98, 10.08] }, back: { o: -1.75, eave: [-1.98, 10.08] }, foot: 7.8, cover: { sheet: of('sheet', 0x6d645b) }, tones: WEATHERED, look: of('boards', 0x716459), over: 0.2, seed: 3, walls: {} });
  if (m.level > 0.5) for (const [a, b] of [[0.45, 1.2], [1.75, 2.75]]) { m.box(T, a, b, 0, 0.035, 9.15, 9.85, dark, { under: true }); m.box(T, a - 0.05, b + 0.05, 0.03, 0.06, 9.83, 9.9, of('boards', 0x4d423a), { under: true }); }
}
function smallShed(m) { boardedBarn(m, T2, { u0: 0, u1: 2.78, ridge: [-1.35, 11.3], front: { o: 0, eave: [0.15, 10.65] }, back: { o: -2.7, eave: [-2.85, 10.65] }, foot: 8.6, cover: { sheet: of('sheet', 0x5f5a54) }, tones: WEATHERED, look: of('boards', 0x716459), seed: 5, walls: {} }); }

// Four huts between the houses, known by their roofs alone: a pale one with a stone roof at the hedge, a low grey-roofed store by the pole with a stone box before it, and one up the slope
const hut = (x, z, tx, tz, L, W, foot, eave, ridge, how) => (m) => boardedBarn(m, new Frame(x, z, tx, tz), { u0: 0, u1: L, ridge: [-W / 2, ridge], front: { o: 0, eave: [0.15, eave] }, back: { o: -W, eave: [-W - 0.15, eave] }, foot, tones: WEATHERED, look: of('boards', 0x716459), ...how });
const PALEWALL = { look: of('render', 0xb3aea1) }, ROUGH = { look: GREY_RUBBLE.look }, all = (w) => ({ front: w, back: w, left: w, right: w });

export const BRYHER_SHORE = {
  232244789: built(byTheLawn, bank, lawn, (m) => grow(m, 'bryhershore')), 232244792: built(rendered, granite, (m) => telegraphPole(m, [-1986.6, -5101], 12, 20, { look: of('boards', 0x8d8272), r: 0.14 })), 232373703: built(gables), 232371334: built(onTheSlope, slopePalms), 232369633: built(longHouse, (m) => telegraphPole(m, [-2016.4, -5129.1], 19, 27.6, { look: of('boards', 0x6b6259), r: 0.12 })), 232371335: built(yellow, tallPalm), 232373702: built(shed), 232451865: built(smallShed),
  1025182617: built(hut(-2001.2, -5081.5, 1.5, 2.1, 2.58, 1.9, 11, 14.15, 14.85, { cover: { sheet: of('slate', 0x9a9389) }, walls: all(PALEWALL), seed: 7 })), 1025182618: built(hut(-1994.0, -5105.3, 1.9, 1.4, 2.36, 2.36, 12.6, 15.8, 15.95, { cover: { sheet: of('sheet', 0x8f9192) }, walls: all(ROUGH), seed: 8 })),
  1025182619: built(hut(-1997.4, -5105.8, 3.1, -2.5, 3.98, 2.2, 13, 16.6, 16.95, { cover: { sheet: of('sheet', 0x9a9da0) }, seed: 9 })), 1025182546: built(hut(-2020.1, -5174.7, 2.9, 0.7, 2.98, 2.7, 29.5, 32.2, 32.5, { cover: { sheet: of('sheet', 0x6b6f5e) }, tones: [0x6b6a58, 0x63624f, 0x737260], look: of('boards', 0x68675a), seed: 10 })),
};
