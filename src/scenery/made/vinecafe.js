// The Vine Cafe on Bryher (OpenStreetMap 232369633): a long low tea room by the lane, its boarded gable to the yard and a strip of windows down its side; and the lower slated block behind it.
// Read from P354 (July 2012, its looks here), P623 (older) and P1662 (2020, when it had become Olivia's Kitchen): all three cameras solved together with the laser survey, corners within 4 pixels.
// S: along the front to the lane from the corner by the door, o out to the lane. Heights are metres over mean sea.
// Judged, for no photograph shows them: the back wall, the slated block's own doors and windows (left out), how far back the hut by the corner runs.
import { carriageLamp, block, boulder, corrugated, gutter } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { built, gloss, landTable, of, outward } from '../kit/basics.js';
import { scillonianFlag } from '../kit/fittings.js';
import { leaningBoard } from '../kit/furniture.js';
import { lettering } from '../kit/lettering.js';
import { forkedPalm, grow, heap } from '../kit/planting.js';
import { bargeLine, crest, slatePitch } from '../kit/roofs.js';
import { GREY_RUBBLE, levelBoards, wallFace } from '../kit/walls.js';
import { openDoorway } from '../kit/windows.js';
import { boulderLine } from '../kit/yardwalls.js';
import { lichen } from '../recipes.js';
import { sward } from '../thicket.js';

export const S = new Frame(-2039.893, -5133.91, 0.9785, -0.2065);
const LONG = 17.51, RO = -2.64, TOP = 27.74, EAVE = 25.87, BACK = -5.11, REAR = 25.8, FOOT = 21.4, SILL = 24.3, HEAD = 25.67, SPLIT = 25.66;
const RENDER = of('render', 0x9b9a92), PIER = of('render', 0x6f6e69), BOARDS = gloss(0x64443b, 'red', 205), RED = gloss(0x45191a, 'red', 110), LEAF = gloss(0x3d4a49, 'grey'), BLACK = gloss(0x1c1d1f, 'black'), WHITE = gloss(0xe4e7e8), SHEET = of('concrete', 0x5a574c), RIDGE = of('concrete', 0x36373a), EDGE = of('concrete', 0x6e5f2f), LICHEN = { color: lin(0x73602f), from: 0.55, all: 0.06 };
const lights = (u0, u1, posts, prop) => ({ u0, u1, y0: SILL, y1: HEAD, style: { split: posts.map((p) => (p - u0) / (u1 - u0)), prop, curtains: false }, make: 'casement', paint: WHITE, frame: 0.085, deep: 0.05, ajar: false, sill: false });
const BANDS = [lights(0.53, 8.02, [1.2, 2.05, 2.9, 3.7, 4.6, 5.5, 6.35, 7.15], { 5: 0.16, 7: 0.3 }), lights(9.15, 16.9, [10, 10.85, 11.7, 12.55, 13.4, 14.3, 15.15, 16.05], { 0: 0.3, 1: 0.24 })];
const DOOR = { u0: -3.24, u1: -2.0, y0: 23.39, y1: 26.09 };

function cafe(m) {
  const fine = m.level > 1, near = m.level > 2, some = m.level > 0.5, { g, s } = outward(S, 0, -1), G = (o) => s * o, at = (o) => (o > RO ? TOP + ((EAVE - TOP) * (o - RO)) / (0.02 - RO) : TOP + ((REAR - TOP) * (RO - o)) / (RO - BACK)) - 0.05, span = (o0, o1) => [Math.min(G(o0), G(o1)), Math.max(G(o0), G(o1))];
  // the gable: render below, boards above, the door through both
  const ends = span(BACK, 0), low = { u0: span(DOOR.u0, DOOR.u1)[0], u1: span(DOOR.u0, DOOR.u1)[1], y0: DOOR.y0, y1: DOOR.y1, style: null, deep: 0.1, sill: false }, line = [[G(BACK), at(BACK)], [G(RO), at(RO)], [G(0), at(0)]].sort((p, q) => p[0] - q[0]);
  m.wall(g, { u0: ends[0], u1: ends[1], y0: FOOT, top: [[ends[0], SPLIT], [ends[1], SPLIT]], look: RENDER, holes: some ? [{ ...low, y1: SPLIT }] : [] });
  levelBoards(m, g, { u0: ends[0], u1: ends[1], o: 0.022, y0: SPLIT, y1: TOP, top: line, holes: some ? [{ ...low, y0: SPLIT }] : [], look: BOARDS, high: 0.19, seed: 3 });
  if (some) openDoorway(m, g, 0.022, low, { frame: RED, leaf: LEAF, half: 24.62, wide: 0.11 });
  // the long side: rubble under the windows, a rendered pier between their two strips and at each end
  if (fine) wallFace(m, S, { u0: 0, u1: LONG, y0: FOOT, top: [[0, SILL - 0.06], [LONG, SILL - 0.06]], stone: GREY_RUBBLE, seed: 4 }); else m.wall(S, { u0: 0, u1: LONG, y0: FOOT, top: [[0, SILL - 0.06], [LONG, SILL - 0.06]], look: GREY_RUBBLE.look });
  m.wall(S, { u0: 0, u1: LONG, y0: SILL - 0.06, top: [[0, at(0)], [LONG, at(0)]], look: PIER, holes: BANDS }); if (some) for (const b of BANDS) m.box(S, b.u0 - 0.05, b.u1 + 0.05, -0.05, 0.07, SILL - 0.07, SILL, RENDER, { under: true });
  m.wall(S.back(0, 0), { u0: -LONG, u1: 0, o: -BACK, y0: FOOT, top: [[-LONG, at(BACK)], [0, at(BACK)]], look: RENDER }); const E = outward(S, LONG, 1); m.wall(E.g, { ...(([a, b]) => ({ u0: a, u1: b }))([E.s * BACK, 0].sort((p, q) => p - q)), y0: FOOT, top: [[E.s * BACK, at(BACK)], [E.s * RO, at(RO)], [0, at(0)]].sort((p, q) => p[0] - q[0]), look: RENDER });
  // the roof: old grey sheets in broad waves, gone yellow towards the eaves
  const u0 = -0.07, u1 = LONG + 0.07, wave = { pitch: 0.146, deep: 0.042, grown: LICHEN, vary: 0.1 }; corrugated(m, S, { u0, u1, o0: RO, y0: TOP, o1: 0.13, y1: EAVE - 0.07 }, SHEET, { ...wave, seed: 2 }); corrugated(m, S, { u0, u1, o0: RO, y0: TOP, o1: BACK - 0.13, y1: REAR - 0.1 }, SHEET, { ...wave, seed: 5 });
  for (const [f, k, out] of [[g, s, 0.075], [E.g, E.s, 0.075]]) bargeLine(m, f, [[k * (BACK - 0.13), REAR - 0.07], [k * RO, TOP + 0.045], [k * 0.13, EAVE - 0.04]].sort((p, q) => p[0] - q[0]), out, 0.07, EDGE);
  if (fine) { const n = near ? 9 : 3; for (let i = 0; i < n; i++) crest(m, S, [u0 + ((u1 - u0) * i) / n, RO, TOP + 0.03 + 0.008 * (i % 2)], [u0 + ((u1 - u0) * (i + 1)) / n + 0.04, RO, TOP + 0.03 + 0.008 * (i % 2)], RIDGE, 0.085); } else m.box(S, u0, u1, RO - 0.13, RO + 0.13, TOP - 0.16, TOP + 0.1, RIDGE, { back: true });
  if (near) for (const o of [-0.35, -1.25, -2.15]) for (let i = 0; i < 40; i++) m.box(S, 0.2 + i * 0.438, 0.225 + i * 0.438, o - 0.012, o + 0.012, at(o) + 0.07, at(o) + 0.125, RIDGE); // the heads of its bolts
  m.box(S, u0, u1, 0.005, 0.05, EAVE - (fine ? 0.27 : 0.38), EAVE - (fine ? 0.1 : 0.06), BLACK, { under: true }); if (!fine) return;
  gutter(m, S, u0, u1, 0.05, EAVE - 0.1, BLACK); gutter(m, g, ...span(-1.4, 0.16), 0.005, EAVE - 0.1, BLACK); m.pipe(g, G(-1.05), 0.005, 23, EAVE - 0.14, BLACK); carriageLamp(m, g, G(-0.85), 0.04, 26.12);
  // the notice case: white, glazed, a dark ledge under it
  const [a, b] = span(-5.07, -3.55), B = (p, q, d, e, y, z, l) => m.box(g, p, q, d, e, y, z, l, { under: true, back: true }); B(a, b, 0, 0.05, 24.33, 25.5, of('render', 0xb9c1ca)); for (const [p, q, y, z] of [[a, a + 0.06, 24.33, 25.5], [b - 0.06, b, 24.33, 25.5], [a, b, 24.33, 24.39], [a, b, 25.43, 25.5]]) B(p, q, 0.05, 0.085, y, z, WHITE); B(a - 0.03, b + 0.03, 0, 0.11, 24.28, 24.33, BLACK);
  for (const [u, y, w, h, c] of [[0.15, 0.62, 0.3, 0.42, 0xdcdcd4], [0.52, 0.66, 0.3, 0.4, 0xe9e7dd], [0.9, 0.55, 0.42, 0.52, 0xd3dbe0], [0.2, 0.14, 0.42, 0.3, 0xe3dfcf], [0.85, 0.14, 0.3, 0.33, 0xe8e8e4]]) m.flat(g, [[a + u, 0.053, 24.33 + y], [a + u + w, 0.053, 24.33 + y], [a + u + w, 0.053, 24.33 + y + h], [a + u, 0.053, 24.33 + y + h]], [0, 1, 0], of('render', c));
}

// The small hut by the corner behind the door: a steep little gable with a pale door, and a lower lean-to beside it
function hut(m) {
  if (m.level < 0.5) return; const fine = m.level > 1, { g, s } = outward(S, 0.45, -1), G = (o) => s * o, WOOD = of('boards', 0x4f463c), PALE = gloss(0x9fb0b4, 'grey'), Q = [[G(-6.8), 26.0], [G(-6.24), 26.38], [G(-5.68), 26.0]].sort((p, q) => p[0] - q[0]), roof = of('concrete', 0x8b7236);
  m.wall(g, { u0: Q[0][0], u1: Q[2][0], y0: 23.3, top: Q, look: WOOD, holes: [{ u0: Math.min(G(-6.6), G(-5.88)), u1: Math.max(G(-6.6), G(-5.88)), y0: 23.72, y1: 25.55, style: 'door', leaf: 'boards', straps: false, paint: PALE, frame: WOOD, deep: 0.04, sill: false, step: false }] });
  for (const [o, way] of [[-5.68, 1], [-6.8, -1]]) { m.flat(S, [[0.45, o, 23.3], [2.5, o, 23.3], [2.5, o, 26], [0.45, o, 26]], [0, way, 0], WOOD); const e = o + way * 0.14, P = [[0.3, -6.24, 26.42], [2.55, -6.24, 26.42], [2.55, e, 25.92], [0.3, e, 25.92]]; m.flat(S, P, [0, way * 0.5, 0.86], roof); m.flat(S, P.map(([u, q, y]) => [u, q, y - 0.03]), [0, -way * 0.5, -0.86], WOOD); }
  m.flat(S, [[2.5, -6.8, 23.3], [2.5, -5.68, 23.3], [2.5, -5.68, 26], [2.5, -6.24, 26.38], [2.5, -6.8, 26]], [1, 0, 0], WOOD); if (fine) bargeLine(m, g, [[Q[0][0] - 0.12, 25.95], [Q[1][0], 26.43], [Q[2][0] + 0.12, 25.95]], 0.15, 0.1, WOOD);
  const L = [-8.1, -6.8]; m.wall(g, { u0: Math.min(G(L[0]), G(L[1])), u1: Math.max(G(L[0]), G(L[1])), o: 0.1, y0: 23.3, top: [[G(L[0]), 25.15], [G(L[1]), 25.4]].sort((p, q) => p[0] - q[0]), look: WOOD }); m.flat(S, [[0.15, -6.8, 25.47], [2.2, -6.8, 25.47], [2.2, -8.25, 25.18], [0.15, -8.25, 25.18]], [0, -0.2, 0.98], of('concrete', 0x6f6a5c)); m.flat(S, [[2.15, L[0], 23.3], [0.35, L[0], 23.3], [0.35, L[0], 25.15], [2.15, L[0], 25.15]], [0, -1, 0], WOOD);
  if (fine) m.box(S, 0.15, 2.2, -8.25, -6.8, 25.13, 25.18, WOOD, { under: true });
}

// The lower block that runs on behind, rendered, under slates of a purple grey (P146)
const SLATE = { slate: [0x55525a, 0x5f5b62, 0x4c4a52, 0x68646a], growth: [0x6c6a60, 0x75725f, 0x626158, 0x7d7a68] };
function behind(m) {
  const a = LONG, b = 28.45, ro = -4.35, top = 25.72, f0 = -0.05, e0 = 24.45, r0 = -7.9, e1 = 24.9, at = (o) => (o > ro ? top + ((e0 - top) * (o - ro)) / (f0 - ro) : top + ((e1 - top) * (ro - o)) / (ro - r0)) - 0.04, E = outward(S, b, 1), W = outward(S, a, -1), k = (q) => q.sort((p, n) => p[0] - n[0]), LOW = 21;
  m.wall(S, { u0: a, u1: b, o: f0, y0: LOW, top: [[a, at(f0)], [b, at(f0)]], look: RENDER }); m.wall(S.back(0, 0), { u0: -b, u1: -a, o: -r0, y0: LOW, top: [[-b, at(r0)], [-a, at(r0)]], look: RENDER });
  for (const [q, from] of [[E, f0], [W, BACK]]) m.wall(q.g, { u0: Math.min(q.s * from, q.s * r0), u1: Math.max(q.s * from, q.s * r0), y0: LOW, top: k([[q.s * r0, at(r0)], ...(from > ro ? [[q.s * ro, at(ro)]] : []), [q.s * from, at(from)]]), look: RENDER });
  for (const [o, y] of [[f0 + 0.16, e0 - 0.05], [r0 - 0.16, e1 - 0.05]]) slatePitch(m, S, { u0: a, u1: b + 0.06, top: [ro, top], foot: [o, y], kind: SLATE, grown: lichen({ ridge: 0.2, all: 0.05 }), seed: 8 + o, fascia: BLACK, spout: BLACK, high: 0.14 });
  const n = m.level > 2 ? 24 : 4; for (let i = 0; i < n; i++) crest(m, S, [a + ((b - a) * i) / n, ro, top + 0.03], [a + ((b - a) * (i + 0.98)) / n, ro, top + 0.03], RIDGE, 0.08);
}

// By the door: a great squared stone with smooth boulders on it, the flag, and the board by the lane
const TONES = [0xa89c86, 0x9c907b, 0xb1a791].map(lin), PALE_TONES = [0xb5b0a4, 0xa8a296].map(lin);
const LAND = landTable([-9, -7, -6, -5, -4], [-1, 0, 1, 2, 3, 4, 5], [[23.62, 23.62, 23.61, 23.58, 23.57], [23.59, 23.51, 23.44, 23.36, 23.31], [23.56, 23.41, 23.28, 23.12, 23.04], [23.51, 23.34, 23.12, 22.87, 22.77], [23.39, 23.17, 22.9, 22.59, 22.49], [23.23, 22.87, 22.58, 22.29, 22.24], [22.74, 22.5, 22.26, 22.04, 21.99]]); // the grass by the way in
const BED = landTable([-2, 0, 2, 4, 8], [0, 1, 2, 3, 4, 5], [[23.23, 22.99, 22.65, 22.55, 22.55], [22.97, 22.82, 22.57, 22.48, 22.47], [22.72, 22.66, 22.48, 22.41, 22.32], [22.45, 22.4, 22.28, 22.3, 22.07], [22.19, 22.14, 22.01, 21.97, 21.73], [21.94, 21.86, 21.73, 21.65, 21.32]]);
const HEAP = (u, o) => 0.9 * Math.sin((Math.PI / 2) * Math.max(0, Math.min(1, (u + 1.4) / 1.5, (7.6 - u) / 1.6))) * Math.sin((Math.PI / 2) * Math.max(0, Math.min(1, (4.5 - o) / 2.4))) - 0.12;
function yard(m) {
  if (m.level < 1) return; heap(m, S, [-1.4, -0.6, 0.2, 2, 4, 6, 6.8, 7.6], [0.02, 1, 2, 3, 3.9, 4.7], BED, HEAP);
  forkedPalm(m, S, { at: [8.9, 2.9], foot: 22, fork: 24.1, r: 0.14, kind: 'palecrown', heads: [[8.7, 2.9, 26.45, 1.5], [8.0, 3.5, 25.75, 1.35], [9.6, 2.5, 25.9, 1.4], [9.3, 3.7, 25.35, 1.3], [8.2, 2.3, 25.3, 1.25], [10, 3.3, 25.1, 1.2]] });
  boulderLine(m, S, [[-3.6, 6.75, 22.75], [-2, 6.75, 22.7], [-0.4, 7.25, 22.6], [0.9, 7.6, 22.5]], 21, 22.5, { size: 0.36, wide: 0.5, seed: 31 }); const near = m.level > 2, sides = near ? [18, 9] : [8, 5], stone = (u, o, y, size, turn, seed, more) => boulder(m, S, u, o, y, size, turn, seed, { tones: TONES, sides, ...more });
  stone(-1.1, -0.5, 23.6, [1.0, 1.0, 1.5], 0, 3, { square: 0.97, rough: 0.06, tones: [0x8f8674, 0x857c6b].map(lin) }); stone(-1.25, -0.55, 24.46, [0.62, 0.45, 0.33], 0.2, 5, { tones: PALE_TONES, square: 0.3 }); stone(-0.75, -0.25, 24.45, [0.42, 0.36, 0.3], 0.7, 6, { tones: PALE_TONES });
  stone(-1.75, -1.15, 23.72, [0.42, 0.4, 0.42], 0.4, 7, { square: 0.6, cut: 4, tones: PALE_TONES }); stone(-1.8, -1.05, 23.38, [0.5, 0.5, 0.4], 0.1, 8, { square: 0.5, tones: PALE_TONES }); stone(-0.35, -0.25, 23.85, [0.5, 0.45, 0.6], 0.3, 9, { square: 0.5 });
  boulderLine(m, S, [[-15.6, 1.5, 23.95], [-12, 0.7, 23.95], [-9, -0.1, 24.05], [-6.3, -0.9, 24.15]], 22.6, 24, { size: 0.5, wide: 0.55, seed: 21 }); boulderLine(m, S, [[-1.75, 0.3, 23.2], [-1.55, 1.4, 23.05], [-1.5, 2.6, 22.75], [-0.9, 3.5, 22.5], [1.5, 4.4, 22.35], [6.5, 4.95, 21.75], [12, 5.1, 21.2]], 20.6, 22.6, { size: 0.4, wide: 0.4, seed: 4 });
  scillonianFlag(m, S, -1.75, -0.62, 23.1, 25.7, { flag: [1.0, 0.5], turn: -2.0, drop: 0.38 }); if (!near) { leaningBoard(m, outward(S, -4.1, -1).g, { u0: 1.15, u1: 1.6, o: 0, y0: 23.05, y1: 23.85, look: of('slate', 0x2c2d2b) }); return; }
  sward(m, S, { ring: [[-9, 4.9], [-5.3, 3.6], [-4.9, 1.4], [-4.7, -0.4], [-6, -0.2], [-9, 0.6]], floor: LAND, many: 900, high: [0.12, 0.42], wide: 0.0035, thin: 0.2, fine: true, looks: [0x6c7f40, 0x8f8759, 0x557331, 0x7c8342, 0xa39a5e, 0x49652b].map((c) => of('render', c)), seed: 3 });
  const { g, s } = outward(S, -4.1, -1), c = s * -1.4; leaningBoard(m, g, { u0: c - 0.24, u1: c + 0.24, o: 0, y0: 22.95, y1: 23.85, look: of('slate', 0x2c2d2b) }, (q) => { for (const [n, y] of [['chalk vine', 23.58], ['chalk cafe', 23.3]]) lettering(m, q, n, { mid: c, o: 0.004, y, high: 0.17, look: of('render', 0xd5d7d2) }); });
  block(m, S, -0.4, -0.05, 0.02, 0.3, 23, 23.9, of('concrete', 0x8f887a), { c: 0.05 });
}

export const VINE_CAFE = { 232369633: built(cafe, behind, hut, yard, (m) => grow(m, 'vinecafe')) };
