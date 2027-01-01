// The two houses on the lane below the Community Centre, Bryher: the low stone one with its gable to the garden (OpenStreetMap 1025182540) and the tall white one joined to its far end (232451870), with the silver boarded barn across the lane.
// Read from P1661 (June 2017, from the lane), P94 (from the air) and P177 (from Tresco), with the roofs of the laser survey. G: the stone gable, u from the lane to the south, o out towards the garden. W: the white house's side to the lane, u from its north-east end, o out over the lane. Heights are metres over mean sea.
// The solar panels are P94's; P1661 stands too low to show that roof.
// Judged, for no photograph shows them near to: both houses' other walls and windows (P177 gives the white one four windows above), the white house's low flat-roofed end, the barn's back.
import { brickStack, glazing } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, hexes, of } from '../kit/basics.js';
import { chimneyPot, wornStack } from '../kit/chimneys.js';
import { flaxSpires, grow } from '../kit/planting.js';
import { slatePitch, solarPanels } from '../kit/roofs.js';
import { boardedBarn, gabledBlock, laidFlank, laidWall, TAWNY_RUBBLE } from '../kit/walls.js';
import { boxSash, casement, sillsAt } from '../kit/windows.js';
import { heapedWall } from '../kit/yardwalls.js';
import { boulder } from '../kit.js';

const G = new Frame(-2305.16, -4734.48, 0.408, 0.913), W = new Frame(-2278.65, -4747.81, -0.9161, 0.401), RU = 2.94, S = G.across(RU, 0, 1), box = edged(0.008);
const BROWN = gloss(0x3f2620, 'brown'), BLACK = gloss(0x25272a, 'black'), WHITE = gloss(0xeeefed), LIME = of('render', 0xe9ebea), CEMENT = of('concrete', 0x9a958a), some = (m, list) => (m.level > 0.5 ? list : []);
const STONE = { ...TAWNY_RUBBLE, tones: hexes([0x9a8c78, 0x938470, 0xa1937e, 0x8e816e, 0x9c8b74, 0x968a79, 0xa59882, 0x96836c, 0x90867a]), mortar: of('concrete', 0x9a8b75), far: of('rubble', 0x97866d), size: [0.26, 0.13], big: 0.14, joint: 0.024, cell: 0.06, pale: 0.14, grow: 0.004 };
const OLD = { slate: [0x66605a, 0x5b5652, 0x726a62, 0x615a50], growth: [0x7f7448, 0x8d7f4c, 0x6f6a48] }, GREY = { slate: [0x5f5c5c, 0x565455, 0x686465, 0x605b58], growth: [0x77736a, 0x827c6c] };
const slates = (k, all, seed) => ({ ...k, wide: 0.27, gauge: 0.2, vary: 0.07, grown: lichen({ ridge: 0.15, all, seed }) });
const brown = (u0, u1, y0, y1, net = true) => casement(u0, u1, y0, y1, { split: [], net: net && 'full' }, { paint: BROWN, frame: 0.085, deep: 0.09 }), sash = (u0, u1, y0, y1) => boxSash(u0, u1, y0, y1, 2, { paint: WHITE, frame: 0.09, deep: 0.08 });

// The stone house, in the frame of its ridge: u runs back from the gable, the south side in front.
function stoneHouse(m) {
  const at = (h) => ({ ...h, u0: h.u0 - RU, u1: h.u1 - RU }), holes = [brown(0.78, 1.53, 14.5, 15.13), brown(3.05, 3.86, 14.2, 15.13), brown(4.05, 4.84, 14.2, 15.13)], foot = 12.9;
  gabledBlock(m, S, { u0: 0, u1: 10.9, ridge: [0, 17.95], front: { o: 2.87, eave: [2.96, 16.59] }, back: { o: -2.6, eave: [-2.73, 15.35] }, foot, cover: of('slate', 0x5f5b58), slates: slates(OLD, 0.3, 3), crest: of('concrete', 0x77736b), over: [0.03, 0], barge: { look: CEMENT, high: 0.26 }, spout: BLACK, seed: 3, walls: { left: { worn: STONE, holes: some(m, holes.map(at)) }, front: { worn: STONE, holes: [] }, back: { worn: STONE, holes: some(m, [brown(3.2, 3.9, 14.0, 14.6), brown(7.0, 7.7, 14.0, 14.6)].map((h) => ({ ...h, y0: 14.45, y1: 15.05 }))) } } });
  if (m.level > 1) for (const [a, b] of [[-2.71, 0], [0, 2.94]]) { const y = (u) => (u < 0 ? 17.99 + u * 0.952 : 17.99 - u * 0.46); m.flat(G, [[RU + a, 0.1, y(a)], [RU + b, 0.1, y(b)], [RU + b, -0.22, y(b) + 0.02], [RU + a, -0.22, y(a) + 0.02]], [0, 0, 1], CEMENT); m.flat(G, [[RU + a, 0.1, y(a) - 0.1], [RU + b, 0.1, y(b) - 0.1], [RU + b, 0.1, y(b)], [RU + a, 0.1, y(a)]], [0, 1, 0], CEMENT); m.flat(G, [[RU + a, 0, y(a) - 0.1], [RU + b, 0, y(b) - 0.1], [RU + b, 0.1, y(b) - 0.1], [RU + a, 0.1, y(a) - 0.1]], [0, 0, -1], CEMENT); } // the cement over the gable's edge
  if (m.level > 1) { box(m, G, 2.95, 4.95, -0.04, 0.03, 15.14, 15.3, of('squared', 0xa08c72)); for (const h of holes.slice(1)) box(m, G, h.u0 - 0.03, h.u1 + 0.03, -0.05, 0.04, h.y0 - 0.07, h.y0 - 0.005, of('concrete', 0x8f8676)); m.pipe(G, 0.2, 0.06, 14.2, 15.25, BLACK); }
}
// On its south side: a room glazed in brown, and behind it the low shed, all under one slope of old slates
function southSide(m) {
  const A = 5.81, B = 8.4, C = 11.2, y = (u) => 16.32 - 0.317 * (u - A), base = 14.46;
  m.wall(G, { u0: A, u1: B, o: -2.56, y0: 12.4, top: [[A, base + 0.05], [B, base + 0.05]], look: STONE.far }); laidWall(m, G, { u0: A, u1: B, o: -2.55, y0: 12.4, top: [[A, base], [B, base]] }, { worn: STONE, holes: [] }, 1, 31); m.box(G, A, B + 0.04, -2.66, -2.47, base, base + 0.05, CEMENT);
  const glass = (g, o, q) => (m.level > 0.5 ? glazing(m, g, o, { ...q, look: BROWN, w: 0.08, bare: true }) : m.wall(g, { u0: q.u0, u1: q.u1, o, y0: q.y0, top: q.top, look: BROWN })); glass(G, -2.55, { u0: A, u1: B - 0.16, y0: base + 0.05, top: [[A, y(A) - 0.2], [B - 0.16, y(B - 0.16) - 0.2]], at: [A + 0.82, A + 1.63], seed: 31 }); m.box(G, B - 0.17, B, -2.7, -2.54, base, y(B) - 0.2, STONE.far, { back: true });
  laidFlank(m, G, B, 1, { o0: -4.2, o1: -2.55, y0: 12, top: y(B) - 0.14 }, { worn: STONE, holes: some(m, [brown(-3.9, -2.9, 13.7, 14.9, false)]) }, 33); laidWall(m, G, { u0: B, u1: C, o: -4.2, y0: 11, top: [[B, y(B) - 0.1], [C, y(C) - 0.1]] }, { worn: STONE, holes: [] }, 1, 35); laidFlank(m, G, C, 1, { o0: -10, o1: -4.2, y0: 11, top: y(C) - 0.14 }, { worn: STONE, holes: some(m, [brown(-8.2, -7.2, 12.7, 13.5, false)]) }, 37);
  const R = G.back(0, 0); laidWall(m, R, { u0: -C, u1: -A, o: 10, y0: 11, top: [[-C, y(C) - 0.1], [-A, y(A) - 0.1]] }, { worn: STONE, holes: [] }, -1, 39);
  for (const [o0, o1, u1, n] of [[2.42, 4.1, B + 0.14, 1], [4.1, 10.1, C + 0.14, 2]]) { const Q = [[A - 0.05 - RU, y(A - 0.05)], [u1 - RU, y(u1)]]; if (m.level > 1) slatePitch(m, S, { u0: o0, u1: o1, top: Q[0], foot: Q[1], kind: GREY, grown: lichen({ ridge: 0.1, all: 0.2, seed: n }), seed: 40 + n, fascia: BROWN, high: 0.1, spout: BLACK }); else m.flat(S, [[o0, ...Q[0]], [o1, ...Q[0]], [o1, ...Q[1]], [o0, ...Q[1]]], [0, 0.3, 1], of('slate', 0x605c59)); const e = o0 - 0.01; m.flat(S, [[e, Q[0][0], Q[0][1] - 0.2], [e, Q[1][0], Q[1][1] - 0.2], [e, Q[1][0], Q[1][1] + 0.01], [e, Q[0][0], Q[0][1] + 0.01]], [-1, 0, 0], n < 2 ? BROWN : BLACK); }
  solarPanels(m, S, { u0: 4.6, u1: 9.7, top: [A + 0.5 - RU, y(A + 0.5) + 0.03], foot: [C - 0.3 - RU, y(C - 0.3) + 0.03], across: 5, down: 3 });
  if (m.level > 1) m.pipe(G, B + 0.1, -2.5, 12.9, y(B) - 0.1, BLACK);
}

// The white house: one tall range with three stacks along its ridge, a lean-to on the lane, and a low flat-roofed end.
function whiteHouse(m) {
  const A = 3.59, B = 19.75, foot = 12.3, up = [5.0, 8.9, 12.8, 16.6].map((u) => sash(u, u + 0.95, 16.2, 17.5)), low = [5.0, 8.9, 16.6].map((u) => sash(u, u + 0.95, 13.95, 15.2)), door = { u0: 12.8, u1: 13.7, y0: 13.25, y1: 15.25, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, sill: false, deep: 0.1 };
  gabledBlock(m, W, { u0: A, u1: B, ridge: [-4.31, 20.4], front: { o: -2.0, eave: [-1.82, 18.22] }, back: { o: -7.85, eave: [-8.04, 18.1] }, foot, cover: of('slate', 0x5f5c5b), slates: slates(GREY, 0.08, 7), crest: of('concrete', 0x6f6c69), over: [0.05, 0.05], barge: { look: of('concrete', 0x77756f), high: 0.05 }, fascia: BLACK, spout: BLACK, seed: 7, walls: { front: { look: LIME, holes: [] }, back: { look: LIME, holes: some(m, [...up, ...low, door]) }, left: { look: LIME, holes: [] }, right: { look: LIME, holes: [] } } });
  const RED = hexes([0x8a4b3a, 0x7c4234, 0x96543f, 0x70382e]).map((color) => ({ ...of('render', 0), color })), POT = of('concrete', 0xb3a37e);
  brickStack(m, W, { u: B - 0.26, o: -4.38, y0: 20.02, y1: 20.84, w: 0.56, l: 0.86, bricks: RED, mortar: of('concrete', 0x8d8272), pots: 0, seed: 3 }); if (m.level > 0.5) { m.box(W, B - 0.53, B + 0.01, -4.8, -3.96, 20.84, 20.94, of('concrete', 0x76703f), { back: true }); for (const o of [-4.6, -4.16]) chimneyPot(m, W, B - 0.26, o, 20.92, 0.46, POT, 0.13); }
  for (const [u, n] of [[12.2, 1], [A + 0.4, 2]]) wornStack(m, W, [u - 0.35, u + 0.35, -4.75, -3.87, 19.7, 21.05], { look: of('concrete', 0x9a9486), pots: [[u, -4.31, 0.4]], clay: POT, skirt: 20.35, r: 0.12 + n * 0.001 });
  if (m.level > 1) m.pipe(W, B - 0.1, -1.93, 14.3, 18.1, BLACK);
  // the lean-to, its end wall with a low dark hatch beside the house
  const a = 0.45, b = 16.4, Z = -0.3, hi = [-1.98, 17.78], lo = [-0.16, 16.5], t = (o) => hi[1] + ((lo[1] - hi[1]) * (o - hi[0])) / (lo[0] - hi[0]) - 0.1;
  laidWall(m, W, { u0: a, u1: b, o: Z, y0: 13.6, top: [[a, t(Z)], [b, t(Z)]] }, { look: LIME, holes: some(m, [3.2, 9.2].map((u) => casement(u, u + 0.7, 15.55, 16.05, { split: [] }, { paint: WHITE, frame: 0.07 }))) }, 1, 51); laidFlank(m, W, b, 1, { o0: -2.0, o1: Z, y0: 13.6, top: [[-2.0, t(-2.0)], [Z, t(Z)]] }, { look: LIME, holes: some(m, [{ u0: -1.82, u1: -1.12, y0: 14.9, y1: 15.93, style: 'door', leaf: 'boards', paint: BROWN, frame: BROWN, sill: false, step: false, straps: false, deep: 0.08 }]) }, 53); laidFlank(m, W, a, -1, { o0: -2.0, o1: Z, y0: 13.6, top: [[-2.0, t(-2.0)], [Z, t(Z)]] }, { look: LIME, holes: [] }, 55); m.wall(W.back(0, 0), { u0: -A, u1: -a, o: 2.0, y0: 12.6, top: [[-A, t(-2.0)], [-a, t(-2.0)]], look: LIME });
  if (m.level > 1) slatePitch(m, W, { u0: a - 0.08, u1: b + 0.08, top: hi, foot: lo, kind: GREY, grown: lichen({ ridge: 0.1, all: 0.12, seed: 5 }), seed: 57, fascia: BLACK, spout: BLACK }); else m.flat(W, [[a, ...hi], [b, ...hi], [b, ...lo], [a, ...lo]], [0, 0.5, 1], of('slate', 0x605c59));
  // the flat-roofed end
  const E = [-3.9, 0.45, -6.2, -1.2], T = 16.12; laidWall(m, W, { u0: E[0], u1: E[1], o: E[3], y0: 13.4, top: [[E[0], T], [E[1], T]] }, { look: LIME, holes: some(m, [sash(-2.4, -1.5, 14.9, 15.8)]) }, 1, 61); laidWall(m, W.back(0, 0), { u0: -E[1], u1: -E[0], o: -E[2], y0: 12.6, top: [[-E[1], T], [-E[0], T]] }, { look: LIME, holes: some(m, [sash(-2.6, -1.4, 14.3, 15.5)]).map((h) => h) }, -1, 63); for (const [u, w] of [[E[0], -1], [E[1], 1]]) laidFlank(m, W, u, w, { o0: E[2], o1: E[3], y0: 12.6, top: T }, { look: LIME, holes: [] }, 65);
  m.box(W, E[0] - 0.15, E[1] + 0.1, E[2] - 0.15, E[3] + 0.15, T, T + 0.16, of('sheet', 0xc9cbc6), { under: true, back: true });
}
// The barn across the lane: upright boards gone silver under a low pale roof
function barn(m) {
  boardedBarn(m, W, { u0: 10.97, u1: 23.9, ridge: [6.5, 19.85], front: { o: 9.3, eave: [9.5, 19.1] }, back: { o: 2.98, eave: [2.72, 18.3] }, foot: 15.3, cover: { sheet: of('sheet', 0xa9aaa4) }, tones: [0x8d8a7c, 0x827f72, 0x979486, 0x7b796d], look: of('boards', 0x868376), wide: 0.17, verge: of('boards', 0x7f7c70), over: 0.3, lapped: { out: 0.018 }, seed: 9, walls: { back: { holes: [casement(20.97, 22.1, 15.9, 17.0, { split: [0.5] }, { paint: of('boards', 0x6f6c60), frame: 0.07, deep: 0.05 })] } } });
  m.box(W, 11.02, 23.85, 3.03, 9.25, 14.3, 15.31, of('concrete', 0x8f8c82), { back: true }); // the low wall its boards stand on
}

// The garden by the gable: what is built in it, the boulders, the flagged path; its plants are in tools/scenery/own/bryherhillside.json
function garden(m) {
  if (m.level < 2) return; const near = m.level > 2, shape = { square: 0.35, rough: 0.12, cut: 5, sides: near ? [12, 7] : undefined, lichen: { color: of('concrete', 0xb9b8a4).color, much: 0.35 } }, tones = hexes([0x7b7468, 0x6c665b, 0x8a8273, 0x776b5a]);
  heapedWall(m, G, [[0.1, 0.3, 14.1, 15.0], [0.28, 2.2, 14.2, 14.95], [0.42, 4.0, 14.3, 14.9], [0.5, 5.4, 14.3, 14.85]], { tones, side: -1, wide: 0.46, size: 0.22, seed: 5, shape }); heapedWall(m, G, [[0.55, 6.15, 14.3, 14.78], [1.2, 6.1, 14.3, 14.75], [2.3, 4.8, 14.1, 14.6], [3.3, 3.75, 14.0, 14.5]], { tones, side: 1, wide: 0.36, size: 0.2, seed: 7, shape });
  for (const [i, [u, o, y, l, w, h]] of [[-0.16, 9.66, 14.62, 0.17, 0.17, 0.17], [0.0, 9.82, 14.74, 0.21, 0.2, 0.19], [0.13, 9.72, 14.79, 0.2, 0.2, 0.25], [0.27, 9.62, 14.86, 0.21, 0.2, 0.2], [0.18, 9.92, 14.58, 0.3, 0.2, 0.14], [0.36, 9.9, 14.66, 0.15, 0.17, 0.19], [0.53, 9.85, 14.66, 0.24, 0.2, 0.14], [0.05, 9.6, 14.56, 0.3, 0.3, 0.2], [0.45, 9.6, 14.6, 0.34, 0.3, 0.26], [0.72, 9.98, 14.58, 0.2, 0.18, 0.12], [-0.72, -14.6, 15.1, 0.6, 0.5, 0.62], [-0.35, -14.3, 14.95, 0.4, 0.4, 0.4]].entries()) boulder(m, G, u, o, y, [l, w, h], i * 1.3, i + 3, { tones: hexes([0x77746b, 0x858175, 0x6c6961, 0x5b5c5b]), square: 0.3, rough: 0.05, cut: 3, sides: near ? [16, 10] : undefined, lichen: shape.lichen });
  for (const [a, b] of [[0, 0.24], [0.25, 0.49], [0.5, 0.74], [0.75, 1]]) { const P = (t, s) => [-0.45 + 3.0 * t + s * 0.2, 8.7 - 3.2 * t + s * 0.2, 14.62 - 0.32 * t]; m.flat(G, [P(a, -1), P(b, -1), P(b, 1), P(a, 1)], [0, 0, 1], of('concrete', 0x9c9584)); }
  flaxSpires(m, G, 1.9, 1.3, 14.5, [[-1.2, 0.3, 2.75], [-0.75, 0.2, 2.6], [-0.15, 0.5, 2.6], [0.4, 0.3, 2.45], [0.95, 0.4, 1.75], [1.4, 0.5, 1.85], [0.2, -0.2, 2.2]], 3);
}

export const BRYHER_HILLSIDE = { 1025182540: built(stoneHouse, southSide, garden, (m) => grow(m, 'bryherhillside')), 232451870: built(whiteHouse, barn) };
