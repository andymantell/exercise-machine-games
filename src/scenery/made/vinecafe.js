// The Vine Cafe on Bryher, since 2020 or so Olivia's Kitchen (OpenStreetMap 232371385): a long low tea room by the lane, its boarded gable to the yard, strips of windows down its side, glass all over its other gable, and two wings behind.
// Read from P354 (July 2012, its looks here), P623 (older), P1662 (2020) and, for the glazed gable with the oval sign, P272 (1994). The first three cameras are solved together with the laser survey, corners within 3 pixels; until 2027-01-01 it stood a house too far east, on 232369633, and was drawn 1.6 times too long.
// S: along the front to the lane from the corner by the door, o out to the lane. Heights are metres over mean sea.
// Judged, for no photograph shows them: the back wall and the two wings (their roofs are the survey's), how far back the hut by the corner runs, and whether the glazed gable still looked as in 1994.
import { carriageLamp, block, boulder, corrugated, glazing, gutter } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { built, gloss, landTable, of, outward } from '../kit/basics.js';
import { ovalSign, scillonianFlag } from '../kit/fittings.js';
import { leaningBoard } from '../kit/furniture.js';
import { lettering } from '../kit/lettering.js';
import { forkedPalm, grow, heap } from '../kit/planting.js';
import { bargeLine, crest } from '../kit/roofs.js';
import { gabledCross, GREY_RUBBLE, levelBoards, wallFace } from '../kit/walls.js';
import { casement, openDoorway } from '../kit/windows.js';
import { boulderLine } from '../kit/yardwalls.js';
import { lichen } from '../recipes.js';
import { sward } from '../thicket.js';

const S = new Frame(-2092.005, -5116.581, 10.1, -1.7);
const LONG = 10.5, RO = -1.89, TOP = 27.63, EAVE = 26.33, BACK = -3.92, REAR = 26.36, FOOT = 22.6, SILL = 25.2, HEAD = 26.14, SPLIT = 26.18;
const RENDER = of('render', 0x9b9a92), PIER = of('render', 0x6f6e69), BOARDS = gloss(0x64443b, 'red', 205), RED = gloss(0x45191a, 'red', 110), LEAF = gloss(0x3d4a49, 'grey'), BLACK = gloss(0x1c1d1f, 'black'), WHITE = gloss(0xe4e7e8), SHEET = of('concrete', 0x5a574c), RIDGE = of('concrete', 0x36373a), EDGE = of('concrete', 0x6e5f2f), LICHEN = { color: lin(0x73602f), from: 0.55, all: 0.06 };
const lights = (u0, u1, posts, prop) => ({ u0, u1, y0: SILL, y1: HEAD, style: { split: posts.map((p) => (p - u0) / (u1 - u0)), prop, curtains: false }, make: 'casement', paint: WHITE, frame: 0.06, deep: 0.05, ajar: false, sill: false });
const BANDS = [lights(0.3, 4.83, [0.72, 1.23, 1.75, 2.23, 2.77, 3.31, 3.82, 4.3], { 5: 0.12, 7: 0.22 }), lights(5.5, 10.15, [6.0, 6.51, 7.02, 7.54, 8.05, 8.59, 9.1, 9.64], { 0: 0.22, 1: 0.18 })];
const DOOR = { u0: -2.42, u1: -1.47, y0: 24.44, y1: 26.5 };

function cafe(m) {
  const fine = m.level > 1, near = m.level > 2, some = m.level > 0.5, { g, s } = outward(S, 0, -1), G = (o) => s * o, at = (o) => (o > RO ? TOP + ((EAVE - TOP) * (o - RO)) / (0.02 - RO) : TOP + ((REAR - TOP) * (RO - o)) / (RO - BACK)) - 0.05, span = (o0, o1) => [Math.min(G(o0), G(o1)), Math.max(G(o0), G(o1))];
  // the gable: render below, boards above, the door through both
  const ends = span(BACK, 0), low = { u0: span(DOOR.u0, DOOR.u1)[0], u1: span(DOOR.u0, DOOR.u1)[1], y0: DOOR.y0, y1: DOOR.y1, style: null, deep: 0.1, sill: false }, line = [[G(BACK), at(BACK)], [G(RO), at(RO)], [G(0), at(0)]].sort((p, q) => p[0] - q[0]);
  m.wall(g, { u0: ends[0], u1: ends[1], y0: FOOT, top: [[ends[0], SPLIT], [ends[1], SPLIT]], look: RENDER, holes: some ? [{ ...low, y1: SPLIT }] : [] });
  levelBoards(m, g, { u0: ends[0], u1: ends[1], o: 0.022, y0: SPLIT, y1: TOP, top: line, holes: some ? [{ ...low, y0: SPLIT }] : [], look: BOARDS, high: 0.145, seed: 3 });
  if (some) openDoorway(m, g, 0.022, low, { frame: RED, leaf: LEAF, half: 25.4, wide: 0.09 });
  // the long side: rubble under the windows, a rendered pier between their two strips and at each end
  if (fine) wallFace(m, S, { u0: 0, u1: LONG, y0: FOOT, top: [[0, SILL - 0.06], [LONG, SILL - 0.06]], stone: GREY_RUBBLE, seed: 4 }); else m.wall(S, { u0: 0, u1: LONG, y0: FOOT, top: [[0, SILL - 0.06], [LONG, SILL - 0.06]], look: GREY_RUBBLE.look });
  m.wall(S, { u0: 0, u1: LONG, y0: SILL - 0.06, top: [[0, at(0)], [LONG, at(0)]], look: PIER, holes: BANDS }); if (some) for (const b of BANDS) m.box(S, b.u0 - 0.05, b.u1 + 0.05, -0.05, 0.07, SILL - 0.07, SILL, RENDER, { under: true });
  m.wall(S.back(0, 0), { u0: -LONG, u1: 0, o: -BACK, y0: FOOT, top: [[-LONG, at(BACK)], [0, at(BACK)]], look: RENDER }); const E = outward(S, LONG, 1); eastGable(m, E, at);
  // the roof: old grey sheets in broad waves, gone yellow towards the eaves
  const u0 = -0.07, u1 = LONG + 0.07, wave = { pitch: 0.146, deep: 0.042, grown: LICHEN, vary: 0.1 }; corrugated(m, S, { u0, u1, o0: RO, y0: TOP, o1: 0.13, y1: EAVE - 0.07 }, SHEET, { ...wave, seed: 2 }); corrugated(m, S, { u0, u1, o0: RO, y0: TOP, o1: BACK - 0.13, y1: REAR - 0.1 }, SHEET, { ...wave, seed: 5 });
  for (const [f, k, out] of [[g, s, 0.075], [E.g, E.s, 0.075]]) bargeLine(m, f, [[k * (BACK - 0.13), REAR - 0.07], [k * RO, TOP + 0.045], [k * 0.13, EAVE - 0.04]].sort((p, q) => p[0] - q[0]), out, 0.07, EDGE);
  if (fine) { const n = near ? 9 : 3; for (let i = 0; i < n; i++) crest(m, S, [u0 + ((u1 - u0) * i) / n, RO, TOP + 0.03 + 0.008 * (i % 2)], [u0 + ((u1 - u0) * (i + 1)) / n + 0.04, RO, TOP + 0.03 + 0.008 * (i % 2)], RIDGE, 0.085); } else m.box(S, u0, u1, RO - 0.13, RO + 0.13, TOP - 0.2, TOP + 0.06, RIDGE, { back: true });
  if (near) for (const o of [-0.3, -0.95, -1.6]) for (let i = 0; i < 24; i++) m.box(S, 0.2 + i * 0.438, 0.225 + i * 0.438, o - 0.012, o + 0.012, at(o) + 0.07, at(o) + 0.125, RIDGE); // the heads of its bolts
  m.box(S, u0, u1, 0.005, 0.05, EAVE - (fine ? 0.27 : 0.38), EAVE - (fine ? 0.1 : 0.06), BLACK, { under: true }); if (!fine) return;
  gutter(m, S, u0, u1, 0.05, EAVE - 0.1, BLACK); gutter(m, g, ...span(-1.0, 0.16), 0.005, EAVE - 0.1, BLACK); m.pipe(g, G(-0.77), 0.005, 23.9, EAVE - 0.14, BLACK); carriageLamp(m, g, G(-0.6), 0.04, 26.5);
  // the notice case: white, glazed, a dark ledge under it
  const [a, b] = span(-3.87, -2.66), B = (p, q, d, e, y, z, l) => m.box(g, p, q, d, e, y, z, l, { under: true, back: true }); B(a, b, 0, 0.05, 25.2, 26.09, of('render', 0xb9c1ca)); for (const [p, q, y, z] of [[a, a + 0.05, 25.2, 26.09], [b - 0.05, b, 25.2, 26.09], [a, b, 25.2, 25.25], [a, b, 26.04, 26.09]]) B(p, q, 0.05, 0.085, y, z, WHITE); B(a - 0.03, b + 0.03, 0, 0.1, 25.16, 25.2, BLACK);
  for (const [u, y, w, h, c] of [[0.12, 0.47, 0.21, 0.3, 0xdcdcd4], [0.4, 0.5, 0.21, 0.28, 0xe9e7dd], [0.68, 0.42, 0.32, 0.38, 0xd3dbe0], [0.15, 0.11, 0.32, 0.21, 0xe3dfcf], [0.65, 0.11, 0.21, 0.24, 0xe8e8e4]]) m.flat(g, [[a + u, 0.053, 25.2 + y], [a + u + w, 0.053, 25.2 + y], [a + u + w, 0.053, 25.2 + y + h], [a + u, 0.053, 25.2 + y + h]], [0, 1, 0], of('render', c));
}

// Its other gable, all glass under black boards, with the oval sign in its point (P272, 1994)
function eastGable(m, { g, s }, at) {
  const G = (o) => s * o, ends = [BACK, 0].map(G).sort((p, q) => p - q), line = (d, from = BACK, to = 0) => [[G(from), at(from) - d], [G(RO), at(RO) - d], [G(to), at(to) - d]].sort((p, q) => p[0] - q[0]), BOARD = of('render', 0xd9dad4), lo = ends[0] + 0.04, hi = ends[1] - 0.04;
  m.wall(g, { u0: ends[0], u1: ends[1], y0: FOOT, top: line(0), look: BOARD }); if (m.level < 1) return;
  const head = (d) => [[G(-0.04), 26.24 - d], [G(-1.24), 27.05 - d], [G(-2.54), 27.05 - d], [G(-3.88), 26.24 - d]].sort((p, q) => p[0] - q[0]), posts = [-0.52, -1.03, -1.54, -2.04, -2.55, -3.06, -3.5].map(G).sort((p, q) => p - q);
  glazing(m, g, 0.05, { u0: lo, u1: hi, y0: 25.3, top: head(0), at: posts, rails: [26.66, 26.86], look: WHITE, w: 0.06, seed: 14 }); m.flat(g, [[G(RO) - 0.98, 0.156, 27.02], [G(RO) + 0.98, 0.156, 27.02], [G(RO), 0.156, 27.6]], [0, 1, 0], BLACK);
  m.box(g, lo - 0.05, hi + 0.05, 0.02, 0.2, 25.22, 25.29, WHITE, { under: true }); if (m.level < 2) return; ovalSign(m, g, G(RO), 0.185, 27.29, [0.86, 0.24], { face: gloss(0xeeeee6), rim: gloss(0xd9d9d0) });
  const P = (o, y, t = 0.056) => [G(o), t, y], CLOTH = of('render', 0xe3e2e6), drape = (a, b, way) => m.flat(g, way > 0 ? [P(a, 25.37), P(a, 26.6), P(b, 26.6), P(a + (b - a) * 0.3, 25.85), P(a + (b - a) * 0.34, 25.37)] : [P(b, 25.37), P(b, 26.6), P(a, 26.6), P(b + (a - b) * 0.3, 25.85), P(b + (a - b) * 0.34, 25.37)], [0, 1, 0], CLOTH); // curtains drawn back to the sides of its panes
  if (m.level > 2) { drape(-0.1, -0.49, 1); drape(-0.55, -1.0, -1); drape(-1.06, -1.51, 1); drape(-2.07, -2.52, -1); drape(-2.58, -3.03, 1); }
}

// The two wings behind, rendered, under slates
const COVER = of('slate', 0x5b6269), SLATE = { slate: [0x4b5056, 0x53585e, 0x454a50, 0x5b6066], growth: [0x85825f, 0x92884f, 0x7c7a63, 0x9a8c4c], wide: 0.28, gauge: 0.2, vary: 0.1, grown: lichen({ ridge: 0.3, all: 0.05, seed: 6 }) };
function wings(m) {
  const pane = (u0, u1) => (m.level > 0.5 ? [casement(u0, u1, 25.35, 26.2, { split: [0.5] }, { paint: WHITE })] : []), wall = { look: RENDER };
  for (const [mid, half, from, to, top, low, high, end, seed] of [[5.0, 2.75, -2.2, -7.25, 27.5, wall, wall, { ...wall, holes: pane(4.4, 5.6) }, 9], [9.0, 1.42, -3.2, -7.0, 27.1, wall, { ...wall, holes: pane(-5.6, -4.6) }, wall, 11]])
    gabledCross(m, S, { way: -1, mid, half, from, to, top, eave: [half + 0.14, 26.42], foot: 23.6, cover: COVER, slates: SLATE, crest: RIDGE, over: 0.08, barge: { look: BLACK, high: 0.16 }, seed, walls: { low, high, end } });
}

// The small hut by the corner behind the door: a steep little gable with a pale door, and a lower lean-to beside it
function hut(m) {
  if (m.level < 0.5) return; const fine = m.level > 1, { g, s } = outward(S, 0.3, -1), G = (o) => s * o, WOOD = of('boards', 0x4f463c), PALE = gloss(0x9fb0b4, 'grey'), R = -4.7, a0 = -5.14, a1 = -4.26, E = 26.45, T = 26.75, Q = [[G(a0), E], [G(R), T], [G(a1), E]].sort((p, q) => p[0] - q[0]), roof = of('concrete', 0x8b7236), back = 1.9;
  m.wall(g, { u0: Q[0][0], u1: Q[2][0], y0: 23.9, top: Q, look: WOOD, holes: [{ u0: Math.min(G(-5.0), G(-4.42)), u1: Math.max(G(-5.0), G(-4.42)), y0: 24.7, y1: 26.12, style: 'door', leaf: 'boards', straps: false, paint: PALE, frame: WOOD, deep: 0.04, sill: false, step: false }] });
  for (const [o, way] of [[a1, 1], [a0, -1]]) { m.flat(S, [[0.3, o, 23.9], [back, o, 23.9], [back, o, E], [0.3, o, E]], [0, way, 0], WOOD); const e = o + way * 0.11, P = [[0.18, R, T + 0.04], [back + 0.05, R, T + 0.04], [back + 0.05, e, E - 0.05], [0.18, e, E - 0.05]]; m.flat(S, P, [0, way * 0.5, 0.86], roof); m.flat(S, P.map(([u, q, y]) => [u, q, y - 0.03]), [0, -way * 0.5, -0.86], WOOD); }
  m.flat(S, [[back, a0, 23.9], [back, a1, 23.9], [back, a1, E], [back, R, T], [back, a0, E]], [1, 0, 0], WOOD); if (fine) bargeLine(m, g, [[Q[0][0] - 0.1, E - 0.04], [Q[1][0], T + 0.05], [Q[2][0] + 0.1, E - 0.04]], 0.12, 0.08, WOOD);
  const L = [-6.15, a0]; m.wall(g, { u0: Math.min(G(L[0]), G(L[1])), u1: Math.max(G(L[0]), G(L[1])), o: 0.08, y0: 23.9, top: [[G(L[0]), 25.78], [G(L[1]), 25.97]].sort((p, q) => p[0] - q[0]), look: WOOD }); m.flat(S, [[0.1, a0, 26.03], [1.7, a0, 26.03], [1.7, -6.27, 25.8], [0.1, -6.27, 25.8]], [0, -0.2, 0.98], of('concrete', 0x6f6a5c)); m.flat(S, [[1.65, L[0], 23.9], [0.22, L[0], 23.9], [0.22, L[0], 25.78], [1.65, L[0], 25.78]], [0, -1, 0], WOOD);
  if (fine) m.box(S, 0.1, 1.7, -6.27, a0, 25.75, 25.8, WOOD, { under: true });
}

// By the door: a great squared stone with smooth boulders on it, the flag, and the board by the lane
const TONES = [0xa89c86, 0x9c907b, 0xb1a791].map(lin), PALE_TONES = [0xb5b0a4, 0xa8a296].map(lin);
const LAND = landTable([-7, -5.4, -4, -3.4, -2.8], [-0.7, 0.15, 0.85, 1.55, 2.25, 3, 3.65], [[24.22, 24.32, 24.29, 24.28, 24.3], [23.84, 23.92, 24.07, 24.12, 24.15], [23.65, 23.78, 23.92, 23.97, 23.99], [23.53, 23.66, 23.78, 23.79, 23.8], [23.45, 23.54, 23.62, 23.62, 23.62], [23.4, 23.49, 23.54, 23.53, 23.53], [23.39, 23.46, 23.5, 23.51, 23.51]]); // the grass by the way in
const BED = landTable([-1.5, 0, 1.2, 2.5, 5], [0, 0.8, 1.5, 2.2, 3, 3.6], [[24.18, 24.08, 24.03, 24.11, 24.11], [24.02, 23.94, 23.89, 23.9, 23.81], [23.82, 23.77, 23.76, 23.71, 23.6], [23.65, 23.57, 23.55, 23.49, 23.41], [23.53, 23.48, 23.44, 23.37, 23.23], [23.51, 23.45, 23.4, 23.34, 23.22]]);
const HEAP = (u, o) => 0.68 * Math.sin((Math.PI / 2) * Math.max(0, Math.min(1, (u + 1.0) / 1.1, (4.8 - u) / 1.1))) * Math.sin((Math.PI / 2) * Math.max(0, Math.min(1, (3.2 - o) / 1.7))) - 0.1;
function yard(m) {
  if (m.level < 1) return; heap(m, S, [-1.0, -0.45, 0.15, 1.3, 2.5, 3.7, 4.2, 4.8], [0.02, 0.75, 1.45, 2.15, 2.8, 3.35], BED, HEAP); const near = m.level > 2, sides = near ? [18, 9] : [8, 5], stone = (u, o, y, size, turn, seed, more) => boulder(m, S, u, o, y, size.map((v) => v * 0.76), turn, seed, { tones: TONES, sides, ...more });
  stone(-0.8, -0.35, 24.3, [1.0, 1.0, 1.5], 0, 3, { square: 0.97, rough: 0.06, tones: [0x8f8674, 0x857c6b].map(lin) }); stone(-0.91, -0.39, 24.96, [0.62, 0.45, 0.33], 0.2, 5, { tones: PALE_TONES, square: 0.3 }); stone(-0.55, -0.17, 24.95, [0.42, 0.36, 0.3], 0.7, 6, { tones: PALE_TONES });
  stone(-1.28, -0.85, 24.4, [0.42, 0.4, 0.42], 0.4, 7, { square: 0.6, cut: 4, tones: PALE_TONES }); stone(-1.32, -0.78, 24.2, [0.5, 0.5, 0.4], 0.1, 8, { square: 0.5, tones: PALE_TONES }); stone(-0.26, -0.2, 24.5, [0.5, 0.45, 0.6], 0.3, 9, { square: 0.5 });
  boulderLine(m, S, [[-10.4, 0.9, 24.7], [-8.4, 0.2, 24.9], [-6.4, -0.35, 24.95], [-4.5, -0.9, 25.0]], 23.4, 24.9, { size: 0.42, wide: 0.45, seed: 21 }); boulderLine(m, S, [[-1.28, 0.35, 24.18], [-1.15, 1.1, 23.98], [-1.1, 1.95, 23.72], [-0.66, 2.6, 23.58], [1.0, 3.2, 23.5], [4.2, 3.55, 23.38], [7.6, 3.3, 23.3]], 22.6, 23.7, { size: 0.26, wide: 0.28, seed: 4 });
  boulderLine(m, S, [[-2.4, 5.5, 23.75], [-0.9, 5.55, 23.7], [0.8, 5.75, 23.65], [2, 5.85, 23.6]], 22.4, 23.6, { size: 0.34, wide: 0.45, seed: 31 });
  forkedPalm(m, S, { at: [13.3, 0.6], foot: 23.4, fork: 25.3, r: 0.13, kind: 'palecrown', heads: [[13.3, 0.6, 27.3, 1.9], [14.1, 0.2, 26.7, 1.8], [12.6, 1.1, 26.6, 1.8], [13.8, 1.3, 26.2, 1.7], [12.9, -0.1, 26.1, 1.7]] });
  scillonianFlag(m, S, -1.3, -0.46, 24.0, 26.0, { flag: [0.78, 0.39], turn: -2.0, drop: 0.38 });
  sward(m, S, { ring: [[-7, 3.6], [-4.1, 2.8], [-3.7, 1.2], [-3.5, -0.3], [-4.5, -0.15], [-7, 0.55]], floor: LAND, many: 700, high: [0.1, 0.36], wide: 0.0035, thin: 0.2, fine: true, looks: [0x6c7f40, 0x8f8759, 0x557331, 0x7c8342, 0xa39a5e, 0x49652b].map((c) => of('render', c)), seed: 3 });
  const [bx, , bz] = S.at(-3.45, -0.25, 0); leaningBoard(m, new Frame(bx, bz, 0.926, 0.377), { u0: -0.15, u1: 0.15, o: 0, y0: 24.2, y1: 24.78, look: of('slate', 0x2c2d2b) }, (q) => { for (const [n, y] of [['chalk vine', 24.58], ['chalk cafe', 24.4]]) lettering(m, q, n, { mid: 0, o: 0.004, y, high: 0.092, look: of('render', 0xd5d7d2) }); });
  block(m, S, -0.32, -0.04, 0.02, 0.25, 23.9, 24.6, of('concrete', 0x8f887a), { c: 0.05 });
}

export const VINE_CAFE = { 232371385: built(cafe, wings, hut, yard, (m) => grow(m, 'vinecafe')) };
