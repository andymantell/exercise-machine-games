// The old Bryher Stores above the shore on the east side of Bryher (OpenStreetMap 232244563), closed, as Andy asked (2026-12-31). Shop and post office were here in 2010 and a new shop opened elsewhere in 2011:
// up to ?islands=2010 the shop stands open, with its signs, awning and goods, as P1676 and P270 show it. Its history is in src/history/places/bryher-stores.json.
// From P1676 and P270 before the shop and P148 from the water to the south-east, solved together with the laser survey; P906, P626 and P537 from further off. A limewashed rubble house under two slate roofs side by side,
// the front one run on down over a wing to the north-west; a lower pair of the same built on at its south end.
// Judged: what was taken away when it closed (signs, awning, goods, notice case; no photo of the front since then is known); the whole north gable and the lower half of the east side (only its three upstairs windows
// show, in shade); the windows on the west of the lower part, seen from 600 m; what the awning's far half hung on.
// Left out: the customers, the bin with its bag, a mower's handle and a hose, and the clothes at the door. u runs along the front from north to south, o out to the west; heights are above mean sea level.
import { Frame } from '../parts.js';
import { block, boulder, glazing } from '../kit.js';
import { lichen } from '../recipes.js';
import { bank } from '../thicket.js';
import { built, gloss, hexes, of, outward, turnedAt } from '../kit/basics.js';
import { blockStack, chimneyPot } from '../kit/chimneys.js';
import { downpipe, noticeCase, ovalSign, rollerAwning } from '../kit/fittings.js';
import { ballRack, beachNets, cardSpinner, clogBunches, flowerpot, lidChest } from '../kit/furniture.js';
import { lettering } from '../kit/lettering.js';
import { grow } from '../kit/planting.js';
import { glazedLean, ridgedShed } from '../kit/porches.js';
import { bargeLine, slatePitch } from '../kit/roofs.js';
import { GREY_RUBBLE, levelBoards, PAINTED_RUBBLE, proudStones, wallFace, wallFlank, wallRear } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

const M = new Frame(-1843.62, -5444.02, 0.1833, 0.983), N = -3.1, JOIN = 6.94, S = 15.26, BACK = -7.62, FOOT = 3.6, YARD = 4.7, WING = 3.06;
const LIME = of('render', 0xeae9e5), BLACK = gloss(0x26282a, 'black'), PALE = gloss(0xa9adac, 'grey'), BROWN = gloss(0x5c3927, 'brown'), UMBER = gloss(0x2c1b17, 'brown'), BAND = of('concrete', 0xb5afa4), ROOM = of('render', 0x17181a), LEAD = of('concrete', 0x6a6c6c), FELT = of('concrete', 0x66645d), SHED = gloss(0x1e3638, 'green', 170), BLUE = gloss(0x27489a, 'blue'), WHITE = gloss(0xf3f3ef), CLAY = of('concrete', 0xa85a3c), RUST = of('concrete', 0x8c6a4c);
const BARE = { ...GREY_RUBBLE, tones: hexes([0x7d7261, 0x6f6556, 0x8a7e6b, 0x756a5a, 0x655b4f, 0x91836d]), look: of('rubble', 0x74695a), swell: 0 };
const SLATES = { slate: [0x6f7376, 0x66696d, 0x777a7c, 0x5f6366], growth: [0x7c7d78, 0x85847c, 0x74766f] };
// The roofs' lines across the house, [o, y]: ridge, valley, ridge, and the two eaves
const TALL = { w: [-1.9, 10.28], v: [-3.35, 9.58], e: [-4.99, 10.35], back: [-7.78, 8.74] }, LOW = { w: [-1.33, 9.63], v: [-3.35, 8.07], e: [-5.26, 9.51], back: [-7.78, 7.13] }, EAVE = [0.12, 8.91], DOWN = [3.2, 6.79], LOWEAVE = [0.12, 8.61];
const down = ([o, y], d = 0.05) => [o, y - d], on = ([a, p], [b, q], o) => p + ((q - p) * (o - a)) / (b - a);
const win = (a, b, y0, y1, more) => casement(a, b, y0, y1, { split: [0.52], vent: [0, 0.74] }, { paint: BROWN, frame: 0.085, deep: 0.13, ...more }), small = (a, b, y0, y1, paint = BROWN) => casement(a, b, y0, y1, { split: [0.5] }, { paint, frame: 0.07, deep: 0.13 });

function roofs(m) {
  const pitch = (u0, u1, top, foot, seed, more) => slatePitch(m, M, { u0, u1, top, foot, kind: SLATES, grown: lichen({ ridge: 0.15, all: 0.08, seed }), seed, wide: 0.3, gauge: 0.21, fascia: BLACK, spout: BLACK, ...more }), inner = { trough: false, high: 0.02 };
  pitch(0, JOIN + 0.1, TALL.w, EAVE, 1); pitch(N - 0.12, 0.1, TALL.w, DOWN, 2); pitch(N - 0.12, JOIN + 0.1, TALL.w, TALL.v, 3, inner); pitch(N - 0.12, JOIN + 0.1, TALL.e, TALL.v, 4, inner); pitch(N - 0.12, JOIN + 0.1, TALL.e, TALL.back, 5);
  pitch(JOIN, S + 0.12, LOW.w, LOWEAVE, 6, { spout: PALE }); pitch(JOIN, S + 0.12, LOW.w, LOW.v, 7, inner); pitch(JOIN, S + 0.12, LOW.e, LOW.v, 8, { ...inner, grown: lichen({ ridge: 0.5, all: 0.3, seed: 8 }) }); pitch(JOIN, S + 0.12, LOW.e, LOW.back, 9);
  for (const [a, b, r] of [[N - 0.12, JOIN + 0.1, TALL], [JOIN, S + 0.12, LOW]]) { m.flat(M, [[a, r.v[0] - 0.2, r.v[1] + 0.1], [b, r.v[0] - 0.2, r.v[1] + 0.1], [b, r.v[0] + 0.2, r.v[1] + 0.1], [a, r.v[0] + 0.2, r.v[1] + 0.1]], [0, 0, 1], LEAD); for (const [o, y] of [r.w, r.e]) block(m, M, a, b, o - 0.11, o + 0.11, y - 0.03, y + 0.06, LEAD, { back: true }); }
  // black boards up the edges: down over the wing to the yard, and on all the gables
  const edge = (u, way, line, deep = 0.17) => { const { g, s } = outward(M, u, way); bargeLine(m, g, line.map(([o, y]) => [s * o, y + 0.02]).sort((p, q) => p[0] - q[0]), 0.03, m.level < 1 ? 0.27 : deep, BLACK); };
  edge(0.09, 1, [[0, on(TALL.w, DOWN, 0)], DOWN], 0.24); edge(JOIN + 0.09, 1, [TALL.back, TALL.e, TALL.v, TALL.w, EAVE]); edge(N - 0.11, -1, [TALL.back, TALL.e, TALL.v, TALL.w, DOWN]); edge(S + 0.11, 1, [LOW.back, LOW.e, LOW.v, LOW.w, LOWEAVE]);
}

const UP = [win(0.45, 1.45, 7.64, 8.75), win(2.75, 3.74, 7.64, 8.76), win(5.27, 6.2, 7.64, 8.76)], SHOP = { u0: 1.3, u1: 5.46, y0: YARD - 0.1, y1: 6.7 }, LOWUP = [small(9.3, 10.2, 7.35, 8.3), small(11.4, 11.9, 7.5, 8.2), small(13.0, 13.9, 7.35, 8.3)], BEHIND = [-1.6, 1.05, 3.6].map((u) => casement(u - 0.45, u + 0.45, 7.6, 8.6, { split: [0.5] }, { paint: UMBER, frame: 0.07, deep: 0.2 }));
function walls(m) {
  const some = m.level > 0.5, near = m.level > 2, H = (list) => (some ? list : []), lime = { y0: FOOT, look: LIME };
  wallFace(m, M, { ...lime, u0: 0, u1: JOIN, top: [[0, 8.86], [JOIN, 8.86]], holes: H([...UP, { ...SHOP, style: null, deep: 0.3, sill: false }]) });
  wallFlank(m, M, 0, 1, { ...lime, o0: 0, o1: WING, top: [[0, on(TALL.w, DOWN, 0) - 0.05], [WING, on(TALL.w, DOWN, WING) - 0.05]], holes: H([{ u0: 0.17, u1: 0.88, y0: YARD, y1: 6.68, style: 'door', leaf: 'twin', paint: UMBER, frame: UMBER, sill: false, deep: 0.16 }]) });
  wallFace(m, M, { y0: FOOT, look: LIME, u0: N, u1: 0, o: WING, top: [[N, 6.82], [0, 6.82]] });
  wallFlank(m, M, N, -1, { y0: FOOT, o0: BACK, o1: WING, stone: BARE, seed: 3, top: [[BACK, 8.77], down(TALL.e), down(TALL.v), down(TALL.w), [WING, 6.84]], holes: H([casement(-5.05, -4.4, 8.5, 9.4, 'one', { paint: UMBER, deep: 0.2 })]) });
  wallRear(m, M, { y0: FOOT, u0: N, u1: JOIN, o: BACK, stone: BARE, seed: 5, top: [[N, 8.77], [JOIN, 8.77]], holes: H(BEHIND) });
  wallFlank(m, M, JOIN, 1, { ...lime, y0: 6.5, o0: BACK, o1: 0, top: [[BACK, 8.77], down(TALL.e), down(TALL.v), down(TALL.w), [0, on(TALL.w, EAVE, 0) - 0.05]] });
  // the lower part: smooth to the west, rough stone under its paint on the sea gable
  wallFace(m, M, { ...lime, u0: JOIN, u1: S, top: [[JOIN, 8.55], [S, 8.55]], holes: H(LOWUP) }); wallRear(m, M, { ...lime, u0: JOIN, u1: S, o: BACK, top: [[JOIN, 7.17], [S, 7.17]], holes: H([small(13.2, 14.0, 6.35, 6.95, UMBER)]) });
  wallFlank(m, M, S, 1, { ...lime, o0: LOW.v[0], o1: 0, top: [down(LOW.v), down(LOW.w), [0, on(LOW.w, LOWEAVE, 0) - 0.05]], holes: H([small(-1.95, -0.75, 7.35, 8.42)]) });
  wallFlank(m, M, S, 1, { y0: FOOT, stone: { ...PAINTED_RUBBLE, swell: 0 }, seed: 9, o0: BACK, o1: LOW.v[0], top: [[BACK, 7.17], down(LOW.e), down(LOW.v)] });
  if (m.level > 1) for (let i = 0; i < 5; i++) { const w = i % 2 ? 0.28 : 0.46; m.box(M, JOIN - 0.02, JOIN + 0.02, BACK - 0.01, BACK + w, 7.15 + i * 0.32, 7.15 + i * 0.32 + 0.3, BARE.look); } // stones at the corner that was never painted
  if (!near) { proudStones(m, M, [], {}); } else { // the stones that poke out through the limewash, each where P270 or P1676 has it
    proudStones(m, M, [[2.4, 8.56, 0.36, 0.09], [1.69, 8.33, 0.22, 0.05], [1.9, 8.23, 0.16, 0.05], [2.43, 7.9, 0.2, 0.06], [0.84, 7.43, 0.24, 0.05], [3.88, 8.43, 0.2, 0.08], [4.1, 8.08, 0.21, 0.1], [4.63, 8.25, 0.09, 0.09], [4.62, 8.46, 0.22, 0.06], [4.97, 7.93, 0.2, 0.06], [3.98, 7.62, 0.15, 0.06], [4.44, 7.59, 0.13, 0.06], [3.27, 7.47, 0.12, 0.05], [3.48, 7.47, 0.12, 0.06], [1.98, 7.65, 0.13, 0.07], [5.78, 6.85, 0.2, 0.14], [5.56, 5.96, 0.2, 0.17], [0.15, 7.33, 0.16, 0.06], [6.45, 8.3, 0.22, 0.07], [6.6, 7.55, 0.2, 0.06], [7.5, 8.15, 0.24, 0.06]], { seed: 3, look: LIME });
    const { g, s } = outward(M, 0, 1); proudStones(m, g, [[1.2, 7.83, 0.2, 0.13], [0.77, 7.48, 0.11, 0.05], [1.8, 7.2, 0.32, 0.07], [1.52, 7.2, 0.12, 0.06], [2.12, 6.37, 0.22, 0.09], [2.16, 6.2, 0.12, 0.06], [1.52, 6.06, 0.24, 0.13], [0.17, 7.77, 0.2, 0.07], [0.18, 8.42, 0.14, 0.06]].map(([o, ...q]) => [s * o, ...q]), { seed: 11, look: LIME });
  }
  if (m.level > 1) m.box(M, 6.86, 7.04, 0, 0.16, 8.4, 8.58, PALE, { under: true }); downpipe(m, M, S - 0.15, 0, YARD, 8.4, PALE);
}

// The shop front under its grey lintel: small panes in dark brown wood, two doors with oval lights between them
function shop(m) {
  const some = m.level > 0.5, o = -0.24; if (!some) { m.box(M, SHOP.u0, SHOP.u1, 0, 0.02, SHOP.y0, SHOP.y1, UMBER); return; }
  m.box(M, SHOP.u0 - 0.02, SHOP.u1 + 0.02, 0, 0.012, 6.7, 7.05, BAND, { under: true }); const top = (a, b) => [[a, 6.7], [b, 6.7]], light = (a, b, n, seed) => glazing(m, M, o, { u0: a, u1: b, y0: YARD + 0.1, top: top(a, b), at: Array.from({ length: n - 1 }, (_, i) => a + ((b - a) * (i + 1)) / n), rails: [5.35, 5.9, 6.38], look: UMBER, w: 0.05, seed, bare: true });
  light(1.3, 2.62, 4, 5); light(4.0, 5.46, 5, 7); m.flat(M, [[1.3, o - 0.02, 4.5], [5.46, o - 0.02, 4.5], [5.46, o - 0.02, YARD + 0.12], [1.3, o - 0.02, YARD + 0.12]], [0, 1, 0], UMBER); m.flat(M, [[2.6, o - 0.5, 4.6], [4.02, o - 0.5, 4.6], [4.02, o - 0.5, 6.7], [2.6, o - 0.5, 6.7]], [0, 1, 0], ROOM); m.flat(M, [[2.6, o - 0.5, 6.64], [4.02, o - 0.5, 6.64], [4.02, -0.01, 6.64], [2.6, -0.01, 6.64]], [0, 0, -1], UMBER);
  m.box(M, 2.6, 4.02, o - 0.5, o + 0.03, 6.6, 6.76, UMBER, { under: true }); // the head over the doors
  for (const [a, b] of [[2.62, 3.31], [3.31, 4.0]]) m.window(M, o - 0.02, { u0: a, u1: b, y0: YARD, y1: 6.66, style: 'door', leaf: 'half', paint: UMBER, frame: UMBER, step: false });
}

const OPEN = 2010, shut = (m) => m.year > OPEN; // the last year it is known to have been the shop
function signs(m) {
  if (m.level < 1 || shut(m)) return; for (const [a, b, y0, y1, name, mid] of [[1.57, 2.86, 7.29, 7.51, 'bryher stores bryher', 2.2], [3.65, 4.93, 7.3, 7.53, 'bryher stores stores', 4.29]]) { m.box(M, a, b, 0, 0.025, y0, y1, BLUE, { under: true }); m.box(M, a + 0.018, b - 0.018, 0.02, 0.029, y0 + 0.018, y1 - 0.018, WHITE); lettering(m, M, name, { mid, o: 0.0315, y: y0 + 0.045, high: 0.13, wide: (b - a) * 0.76, look: gloss(0x23305c, 'blue') }); }
  noticeCase(m, M, { u0: 6.05, u1: 6.9, y0: 6.0, y1: 7.08, look: gloss(0xe6e4dd), papers: [[0.08, 0.46, 0xf0f0ec], [0.52, 0.92, 0xeceade], [0.1, 0.4, 0xe6eaee]] });
  { const P = M.across(6.85, 0.36, 1); ovalSign(m, P, 0, 0, 7.85, [0.62, 0.48], { face: gloss(0xc9161d, 'red', 90), rim: gloss(0xe9d9d2), words: [['post', 0.03, 0.095, 0.3], ['office', -0.105, 0.095, 0.42]] }); if (m.level > 1) m.mesh.bar(M.at(6.85, 0, 7.85), M.at(6.85, 0.06, 7.85), 0.03, BLACK, 6); }
  m.box(M, 6.98, 7.2, 0, 0.1, 7.4, 7.54, gloss(0xdcdad2), { under: true });
  // an old enamel advertisement: a black cat's head over its yellow board
  m.box(M, 5.62, 5.95, 0, 0.012, 6.05, 6.55, gloss(0xe3b93a)); if (m.level > 1) { const C = gloss(0x141414, 'black'), c = 5.785, p = (pts) => m.flat(M, pts.map(([u, y]) => [c + u, 0.015, y]), [0, 1, 0], C); m.flat(M, [[5.635, 0.0135, 6.24], [5.935, 0.0135, 6.24], [5.935, 0.0135, 6.535], [5.635, 0.0135, 6.535]], [0, 1, 0], of('render', 0xd9cfb4)); p([[-0.12, 6.24], [0.12, 6.24], [0.1, 6.4], [0.06, 6.47], [-0.06, 6.47], [-0.1, 6.4]]); p([[-0.1, 6.4], [-0.03, 6.46], [-0.085, 6.53]]); p([[0.1, 6.4], [0.085, 6.53], [0.03, 6.46]]); for (const d of [-0.045, 0.045]) m.flat(M, [[c + d - 0.013, 0.017, 6.385], [c + d + 0.013, 0.017, 6.385], [c + d + 0.013, 0.017, 6.4], [c + d - 0.013, 0.017, 6.4]], [0, 1, 0], gloss(0xe0b43a)); m.box(M, 5.66, 5.91, 0.01, 0.015, 6.13, 6.19, C); }
  if (m.level > 2) { m.mesh.bar(M.at(7.8, 0, 7.28), M.at(7.8, 0.32, 7.34), 0.008, BLACK, 4); for (const s of [1, -1]) m.flat(M, [[7.8, 0.06, 7.28], [7.8, 0.31, 7.32], [7.83, 0.27, 7.06], [7.79, 0.12, 7.02]], [s, 0, 0], of('render', 0x17181a)); } // a small pirate flag
}

const awning = (m) => !shut(m) && rollerAwning(m, M, { from: 1.0, to: 5.42, y: 7.17, out: [[[0.2, 1.47, 6.84], [3.65, 0.72, 7.02], [1.02, 3.6]], [[3.7, 0.3, 7.06], [5.36, 0.24, 7.1], [3.65, 5.36], 0.07]], drop: 0.24, arms: [[[5.3, 0.14, 7.0], [5.28, 0.1, 5.1]], [[1.1, 0.12, 7.12], [0.5, 0.8, 6.95], [0.3, 1.42, 6.84]], [[3.7, 0.12, 7.1], [3.66, 0.7, 7.02]]] });

// What was for sale before it, where P1676 has it
function goods(m) {
  if (shut(m)) return;
  cardSpinner(m, M, 4.15, 1.5, YARD, { turn: 0.5, seed: 4 }); cardSpinner(m, M, 0.95, 0.95, YARD, { turn: 0.2, seed: 9 });
  beachNets(m, M, 0.32, YARD, { nets: [4.05, 9, 1.35], spades: [3.55, 9] }); clogBunches(m, M, -0.1, [[4.55, 6.05, 0.45, 0.35, 0xc98fd0], [4.5, 5.72, 0.4, 0.4, 0xd44a9a], [4.95, 6.08, 0.3, 0.4, 0x3c4048], [4.95, 5.6, 0.36, 0.5, 0x9a78c8], [4.6, 5.4, 0.4, 0.3, 0xc23a5c], [5.2, 5.75, 0.2, 0.7, 0x2c3038]], { seed: 2 });
  lidChest(m, M, 4.72, 5.3, 0.5, 1.05, YARD, 5.56); lidChest(m, M, 5.55, 6.75, 0.08, 0.78, YARD, 5.5, { open: 0.62 }); ballRack(m, M, 6.45, 7.15, 1.05, 1.6, YARD, 6.05, { balls: [0xe4e4de, 0xdedfd9, 0xd8452f, 0xe7e6df, 0xe8b83a, 0x58a04a, 0xd98aa8] });
}

// The shed, two pots and the stone that stand between the yard and the lane
function yard(m) {
  flowerpot(m, M, 5.5, 3.5, YARD, 0.85); flowerpot(m, M, 5.35, 3.05, YARD, 0.7);
  const P = (u, o) => { const [x, , z] = M.at(u, o, 0); return [x, z]; }, { f, long } = ridgedShed(m, P(1.92, 1.27), P(1.92, 4.3), 0.9, { y0: 4.4, eave: 6.47, ridge: 6.9, looks: [SHED, SHED, SHED], cover: FELT, verge: 0.05 });
  if (m.level > 1) for (const g of [f, f.back(long, 0)]) { levelBoards(m, g, { u0: 0, u1: long, o: 0.905, y0: 4.55, y1: 6.44, look: SHED, high: 0.13, vary: 0.1, seed: 5 }); for (const u of [0.03, long / 2, long - 0.03]) m.box(g, u - 0.035, u + 0.035, 0.9, 0.945, 4.55, 6.44, SHED, { back: true }); }
  boulder(m, turnedAt(M, 6.35, 5.5, 0.6), 0, 0, 4.95, [0.78, 0.5, 1.55], 0, 5, { tones: hexes([0x9a8d7c]), lichen: hexes([0xb3a998])[0], rough: 0.05, square: 0.42 }); // the stone set on end by the way in
}

// Bracken on the bank at the yard's mouth, either side of whoever comes in from the lane
function bracken(m) {
  const floor = () => YARD; bank(m, M, { front: [[8.0, 1.3], [8.3, 2.9], [9.0, 4.2], [10.2, 4.7], [11.2, 4.2]], back: [[8.5, 0.4, 6.15], [9.1, 1.6, 6.35], [9.7, 2.5, 6.35], [10.3, 2.9, 6.2], [11.0, 2.8, 6.0]], floor, fronds: 22, leaves: 170, size: 0.85, low: 0.5, seed: 3 });
  bank(m, M, { front: [[4.3, 4.75], [5.7, 5.75], [6.9, 6.6], [7.9, 7.6]], back: [[3.3, 5.7, 6.9], [4.5, 6.8, 7.0], [5.7, 7.8, 6.5], [6.8, 8.6, 5.9]], floor, fronds: 17, leaves: 130, size: 0.9, low: 0.5, seed: 5 });
}

// Chimneys: two white ones, one of bare granite at the join, pots on two of them
function stacks(m) {
  blockStack(m, M, 7.2, -2.25, 0.5, 0.68, 8.2, 10.05, LIME); blockStack(m, M, 7.2, -5.42, 0.5, 0.56, 8.9, 10.25, RUST); blockStack(m, M, S - 0.32, -5.1, 0.6, 0.68, 8.9, 9.78, LIME); m.box(M, S - 0.66, S + 0.02, -5.48, -4.72, 9.6, 9.68, LIME, { under: true, back: true });
  if (m.level > 0.5) { for (const o of [-2.42, -2.08]) chimneyPot(m, M, 7.2, o, 10.05, 0.3, CLAY, 0.1); chimneyPot(m, M, 7.2, -5.42, 10.25, 0.56, CLAY, 0.11); }
}

// The east side: a dark-framed garden room low on the wall; to the south a low tarred store, and a thin mast before the gable
function back(m) {
  const [x, , z] = M.at(0, BACK, 0), R = new Frame(x, z, -M.t[0], -M.t[1]); glazedLean(m, R, { u0: -12.4, u1: -5.6, out: 1.62, y0: 4.45, dwarf: 0.25, top: 6.35, low: 5.85, wall: UMBER, look: UMBER, bays: 7, foot: 2.9 });
  m.box(M, 15.9, 18.5, -3.85, -0.7, 4.0, 6.85, of('boards', 0x2b2c2e), { back: true }); m.box(M, 15.8, 18.6, -3.95, -0.6, 6.85, 7.0, of('concrete', 0x35363a), { under: true, back: true });
  if (m.level > 0.5) m.mesh.bar(M.at(16.5, -6.9, 3.9), M.at(16.5, -6.9, 11.2), 0.035, { ...gloss(0xc9cccb), whole: true }, 6);
}

export const BRYHER_STORES = { 232244563: built(roofs, walls, shop, signs, awning, goods, yard, bracken, stacks, back, (m) => grow(m, 'bryherstores')) };
