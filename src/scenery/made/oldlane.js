// The house on Old Lane, St Agnes, read from P1639 (its front and south gable from the lane) and the laser survey.
// Heights are metres over mean sea level. O: the front, u from the south corner along the lane to the north, o out to the lane (east).
// Judged: the two ground-floor windows, of which the yucca and the round bush show an edge each, the door under the hood, the north gable, the back, the low part behind (its height is the survey's), the shed's inside.
// Left out: the wires overhead, which cross the picture from poles that can't be seen.
import { fitted, oldwall } from '../hewn.js';
import { gutter, ridge, boulder } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen, pantiles } from '../recipes.js';
import { built, edged, flipped, gloss, hexes as hues, of, outward, turnedAt } from '../kit/basics.js';
import { blockStack, turnedPot } from '../kit/chimneys.js';
import { bentPipe, wallDish } from '../kit/fittings.js';
import { aloe, grow, ivyCoat, redTipShrub, tallEchium, yellowAeonium } from '../kit/planting.js';
import { slateHood } from '../kit/porches.js';
import { bargeBoard, slatePitch } from '../kit/roofs.js';
import { PAINTED_RUBBLE, wallFace, wallFlank, wallRear } from '../kit/walls.js';
import { boxSash } from '../kit/windows.js';
import { heapedWall, picketGate } from '../kit/yardwalls.js';

const O = new Frame(-2029.6, 1728.77, -0.2801, -0.96), L = 9.59, R = 18.11, MID = -2.63, BACK = -4.96, FOOT = 11, KF = (R - 16.33) / (0.08 - MID), KB = (R - 16.17) / (MID - BACK), roof = (o) => (o > MID ? R - KF * (o - MID) : R - KB * (MID - o)), box = edged(0.008);
const WHITE = gloss(0xe8e8e4), BLACK = gloss(0x26282b, 'black'), CEMENT = of('concrete', 0x8c857b), EARTH = of('concrete', 0x4b3f30), SILL = of('slate', 0x4d5257);
// The front: rough stone under many coats of white; the gable: tawny rubble in broad sandy pointing; the wing: the same, darker.
const ROUGH = { ...PAINTED_RUBBLE, tones: hues([0xe3e1db, 0xdcdad4, 0xe8e6e0, 0xd8d7d2]), look: of('coursed', 0xdddbd5), mortar: of('render', 0xd9d7d1), high: [0.13, 0.3], long: [0.2, 0.75], swell: 0.015, rag: 0.08, joint: 0.002 };
const LAID = { lay: fitted, size: [0.27, 0.19], big: 0.2, small: 0.5, joint: 0.034, out: 0.006, cell: 0.1, pale: 0.2 }, TAWNY = { ...LAID, tones: [0xab9673, 0xb39f7e, 0x9f8f76, 0xa88c66, 0xa5987f, 0x988975, 0xb6a482, 0xa08663, 0x9c9280].map(lin), mortar: of('concrete', 0xb3a383) };
const DARKER = { ...LAID, tones: [0x7d6e5b, 0x8a7a63, 0x706352, 0x94826a].map(lin), mortar: of('concrete', 0x8d806b) };
// A wall across the frame (or along it, way 0) of that stone. holes give their places in o.
function old(m, f, u, way, { o0, o1, top, holes = [], stone, seed }) { const { g, s } = outward(f, u, way), line = typeof top === 'number' ? [[o0, top], [o1, top]] : top; oldwall(m, g, { u0: Math.min(s * o0, s * o1), u1: Math.max(s * o0, s * o1), y0: FOOT + 0.6, top: line.map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]), holes: flipped(s, holes) }, { ...stone, seed }); return { g, s }; }
const SLATES = { slate: [0x55585f, 0x5f6269, 0x4c4f56, 0x686a6f], growth: [0x7b7b70, 0x86857a, 0x6f7068] };
const sash = (u0, u1, y0, y1) => ({ ...boxSash(u0, u1, y0, y1, 2, { paint: WHITE, deep: 0.14 }), style: { split: [], grid: [2, 1] } }), light = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'one', make: 'casement', paint: WHITE, frame: 0.07, deep: 0.1, ajar: false, sill: false });

function house(m) {
  const f = O, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, T = roof(0) - 0.06, B = roof(BACK) - 0.06;
  const ups = [sash(2.5, 3.3, 15.1, 16.08), sash(6.62, 7.36, 15.16, 16.06)], lows = [sash(1.9, 2.75, 12.8, 13.75), sash(6.7, 7.5, 12.75, 13.7)], door = { u0: 4.55, u1: 5.45, y0: 11.85, y1: 13.5, style: 'door', leaf: 'boards', paint: gloss(0x5a5f60, 'grey'), frame: WHITE, deep: 0.15, sill: false, step: false };
  wallFace(m, f, { u0: 0, u1: L, y0: FOOT, top: [[0, T], [L, T]], holes: some ? [...ups, ...lows, door] : ups, stone: ROUGH, seed: 11 });
  if (fine) { for (const h of [...ups, ...lows]) { box(m, f, h.u0 - 0.1, h.u1 + 0.28, -0.05, 0.07, h.y0 - 0.06, h.y0, SILL); box(m, f, h.u0 - 0.05, h.u1 + 0.02, -0.12, 0.012, h.y1 - 0.01, h.y1 + 0.06, of('boards', 0x4f463b)); } for (const u of [2.44, 3.42]) box(m, f, u, u + 0.1, -0.05, 0.03, 16.08, 16.2, of('boards', 0x453c33)); }
  // the south gable, white round its openings and down the front corner; the north one and the back in render
  const line = [[BACK, B], [MID, R - 0.06], [0, T]], wins = [light(-1.98, -1.17, 15.2, 16.15), light(-4.18, -3.66, 15.1, 16.0)], { g, s } = old(m, f, 0, -1, { o0: BACK, o1: 0, top: line, holes: some ? wins : [], stone: TAWNY, seed: 13 }), LIME = of('render', 0xe6e2d8);
  if (fine) { const on = (a, b, y0, y1, d = 0.02) => box(m, g, Math.min(s * a, s * b), Math.max(s * a, s * b), -0.05, d, y0, y1, LIME); on(-2.14, -1.02, 16.15, 16.42, 0.03); on(-2.08, -1.98, 15.15, 16.15); on(-1.17, -1.06, 15.15, 16.15); on(-2.06, -1.08, 15.12, 15.2, 0.05); on(-4.26, -3.58, 16.0, 16.12); on(-4.25, -4.18, 15.05, 16.0); on(-3.66, -3.59, 15.05, 16.0); for (let i = 0; i < 17; i++) on(-0.1 - 0.13 * ((i * 7) % 5) / 4, 0.012, 11.6 + i * 0.27, 11.6 + (i + 1) * 0.27 - 0.006, 0.014); }
  wallFlank(m, f, L, 1, { o0: BACK, o1: 0, y0: FOOT, top: line, look: ROUGH.look, seed: 14 }); wallRear(m, f, { u0: 0, u1: L, o: BACK, y0: FOOT, top: [[0, B], [L, B]], holes: some ? [sash(6.9, 7.65, 15.05, 15.85)] : [], look: ROUGH.look, seed: 15 });
  const how = { u0: -0.1, u1: L + 0.1, kind: { thick: 0.018, ...SLATES }, wide: 0.26, gauge: 0.19, trough: false }; slatePitch(m, f, { ...how, top: [MID, R], foot: [0.2, roof(0.2)], grown: lichen({ ridge: 0.15, all: 0.07, seed: 3 }), seed: 21, fascia: WHITE, high: 0.16 }); slatePitch(m, f, { ...how, top: [MID, R], foot: [BACK - 0.16, roof(BACK - 0.16)], grown: lichen({ ridge: 0.15, all: 0.1, seed: 4 }), seed: 22, fascia: WHITE, high: 0.16 });
  ridge(m, f, 0.55, L - 0.5, MID, R + 0.06, 0.66, of('concrete', 0x5d5f63), { r: 0.095, long: 0.4 }); for (const [u, w] of [[-0.11, -1], [L + 0.11, 1]]) for (const o of [0.2, BACK - 0.16]) bargeBoard(m, f, [u, MID, R + 0.03], [u, o, roof(o) + 0.03], [w, 0], BLACK, 0.17);
  const e = roof(0.2) - 0.02; if (near) { gutter(m, f, -0.1, L + 0.34, 0.21, e, WHITE); gutter(m, f.back(0, 0), -L - 0.1, -5.35, -BACK + 0.17, roof(BACK - 0.16) - 0.03, WHITE); } else if (some) m.box(f, -0.1, L + 0.3, 0.2, 0.31, e - 0.09, e, WHITE, { under: true }); if (some) bentPipe(m, f, [[9.06, 0.26, e - 0.05], [9.06, 0.07, e - 0.28], [9.06, 0.07, 11.6]], WHITE, 0.034);
  // two stacks in grey cement, the south one under a steel cowl
  for (const [u, w, l, y] of [[0.24, 0.54, 0.7, 18.58], [L - 0.26, 0.5, 0.56, 18.5]]) { blockStack(m, f, u, MID, w, l, 17.3, y, CEMENT); if (fine) box(m, f, u - w / 2 + 0.06, u + w / 2 - 0.06, MID - l / 2 + 0.06, MID + l / 2 - 0.06, y - 0.01, y + 0.05, CEMENT); } if (!some) return; const CLAY = of('concrete', 0xa04f38), STEEL = gloss(0xb9bcbe, 'grey');
  turnedPot(m, f, 0.26, MID, [[0.13, 18.56], [0.125, 18.66], [0.12, 18.8], [0.14, 18.81], [0.14, 18.85], [0.1, 18.85]], CLAY); turnedPot(m, f, 0.26, MID, [[0.1, 18.84], [0.1, 18.94], [0.15, 18.95], [0.15, 18.98], [0.13, 19.03], [0.07, 19.08], [0.01, 19.1]], STEEL); turnedPot(m, f, L - 0.28, MID, [[0.12, 18.48], [0.115, 18.55], [0.1, 18.72], [0.12, 18.73], [0.12, 18.77], [0.08, 18.77]], CLAY);
}

// The wing behind the south end, its ridge running back; the low part beside it.
function wing(m) {
  const f = O, a = 0.03, b = 5.3, c = 2.65, o = -10.2, top = 17.75, k = (top - 15.95) / 2.7, y = (u) => top - k * Math.abs(u - c), some = m.level > 0.5, P = f.back(0, 0), low = ROUGH.look;
  const { g, s } = old(m, f, a, -1, { o0: o, o1: BACK, top: y(a) - 0.05, stone: DARKER, seed: 31, holes: some ? [light(-6.78, -6.2, 14.75, 15.75)] : [] }); wallFlank(m, f, b, 1, { o0: o, o1: BACK, y0: FOOT, top: y(b) - 0.05, look: low });
  m.wall(P, { u0: -b, u1: -a, o: -o, y0: FOOT, top: [[-b, y(b) - 0.05], [-c, top - 0.05], [-a, y(a) - 0.05]], look: low, holes: some ? [sash(-3.2, -2.3, 14.9, 15.85)] : [] });
  for (const w of [-1, 1]) { const q = outward(f, c, w), p0 = Math.min(q.s * (o - 0.1), q.s * (BACK + 1.4)), p1 = Math.max(q.s * (o - 0.1), q.s * (BACK + 1.4)); slatePitch(m, q.g, { u0: p0, u1: p1, top: [0, top], foot: [2.8, top - k * 2.8], kind: { thick: 0.018, ...SLATES }, grown: lichen({ ridge: 0.15, all: 0.1, seed: 6 }), seed: 35 + w, fascia: WHITE, high: 0.15, spout: WHITE, wide: 0.26, gauge: 0.19 }); }
  const q = outward(f, c, 1); ridge(m, q.g, Math.min(q.s * o, q.s * -4.4), Math.max(q.s * o, q.s * -4.4), 0, top + 0.06, k, of('concrete', 0x5d5f63), { r: 0.095, long: 0.4 });
  if (some) wallDish(m, g, s * -8.0, 0, 15.42, gloss(0x676b70, 'grey'), 0.34, 0.5);
  m.wall(P, { u0: -9.3, u1: -b, o: 7.9, y0: FOOT, top: [[-9.3, 14.05], [-b, 14.05]], look: low, holes: some ? [sash(-8.2, -7.4, 12.6, 13.6)] : [] }); wallFlank(m, f, 9.3, 1, { o0: -7.9, o1: BACK, y0: FOOT, top: [[-7.9, 14.05], [BACK, 14.5]], look: low }); slatePitch(m, f, { u0: b, u1: 9.42, top: [BACK + 0.02, 14.58], foot: [-8.05, 14.1], kind: { thick: 0.018, ...SLATES }, seed: 41, fascia: WHITE, high: 0.14, spout: WHITE });
}

// The shed against the south gable: mossy pantiles falling to a white board, stone walls, a dark way in at its far end, and the garden gate beyond.
function shed(m) {
  const f = O, D = 2.5, a = -5.35, b = -2.05, top = 15.0, low = 14.0, g = outward(f, 0, -1), G = g.g, s = g.s, u = (o) => s * o, p = Math.min(u(a), u(b)), q = Math.max(u(a), u(b)), y = (d) => top - ((top - low) * d) / (D + 0.15), F = f.back(0, 0);
  old(m, f, -D, -1, { o0: -3.55, o1: b, top: y(D) - 0.1, stone: TAWNY, seed: 51 }); old(m, f, -D + 0.12, -1, { o0: a, o1: -3.55, top: y(D) - 0.1, stone: DARKER, seed: 52, holes: m.level > 0.5 ? [{ u0: -4.45, u1: -3.65, y0: 12.2, y1: 13.7, style: 'door', leaf: 'boards', paint: gloss(0x2c2723, 'brown'), frame: gloss(0x2c2723, 'brown'), sill: false, step: false, deep: 0.12 }] : [] });
  oldwall(m, turnedAt(f, 0, b, 0), { u0: -D, u1: 0, y0: FOOT + 0.6, top: [[-D, y(D) - 0.08], [0, top - 0.08]] }, { ...DARKER, seed: 53 }); m.wall(F, { u0: 0, u1: D, o: -a, y0: FOOT, top: [[0, top - 0.08], [D, y(D) - 0.08]], look: of('rubble', 0x7f705c) });
  const roofs = { u0: p - 0.1, u1: q + 0.1, top: [0, top], foot: [D + 0.15, low] }; if (m.level > 1) pantiles(m, G, { ...roofs, wide: 0.24, gauge: 0.3, clay: [0x8f5f49, 0x9d6b53, 0x7f5340, 0xa67a62], growth: [0xa69a80, 0xb5ab92, 0x8d8468, 0x77704f], grown: lichen({ ridge: 0.3, all: 0.42, seed: 9 }), seed: 55 }); else { m.flat(G, [[p - 0.1, 0, top], [q + 0.1, 0, top], [q + 0.1, D + 0.15, low], [p - 0.1, D + 0.15, low]], [0, 0.4, 1], of('pantile', 0x95755e)); m.flat(G, [[p - 0.1, D + 0.15, low - 0.25], [q + 0.1, D + 0.15, low - 0.25], [q + 0.1, D + 0.15, low], [p - 0.1, D + 0.15, low]], [0, 1, 0], WHITE); }
  m.flat(G, [[p - 0.1, 0, top - 0.05], [q + 0.1, 0, top - 0.05], [q + 0.1, D + 0.13, low - 0.05], [p - 0.1, D + 0.13, low - 0.05]], [0, -0.4, -1], of('boards', 0x4a4038)); if (m.level > 1) { bargeBoard(m, G, [p - 0.1, D + 0.1, low - 0.04], [q + 0.1, D + 0.1, low - 0.04], [0, 1], WHITE, 0.17); const z = outward(f, -D, -1); picketGate(m, z.g, Math.min(z.s * -6.5, z.s * -5.5), Math.max(z.s * -6.5, z.s * -5.5), 0, 12.2, { high: 1.5, rise: 0.12, paint: of('boards', 0x8f8678) }); }
}

// The wall along the lane, of big rounded field stones laid dry, the way in, and the bed behind it, which stands nearly as high: an echium gone up to its full height, a great yucca, dark aeoniums with gold heads, ice plant over the top. The red-tipped shrub stands before the gable.
const STONES = [0x928876, 0x9f9583, 0x827868, 0xaca18d, 0x8b7f6b, 0x7a7163, 0x9d8c70].map(lin), CORE = of('rubble', 0x574c3e), WALL = [[-2.35, 2.2, 12.5, 13.5], [-2.35, 3.45, 12.5, 13.65], [-1.1, 3.3, 12.35, 13.5], [-0.25, 3.2, 12.15, 13.3], [2.3, 3.05, 11.9, 12.95], [4.3, 3.0, 11.75, 12.8]], NORTH = [[5.5, 2.3, 11.7, 12.75], [5.5, 2.95, 11.7, 12.8], [8.0, 2.8, 11.5, 12.6], [10.8, 2.5, 11.3, 12.4]];
function wall(m) {
  for (const [line, seed] of [[WALL, 3], [NORTH, 8]]) {
    heapedWall(m, O, line, { tones: STONES, side: 1, wide: 0.62, size: 0.5, seed, shape: { square: 0.3, rough: 0.12, cut: 4 } }); const far = m.level < 2;
    for (let i = 1; i < line.length; i++) { const [a, p, y, h] = line[i - 1], [b, q, , k] = line[i], { g, s } = stretchOf(a, p, b, q), t = far ? 0.02 : 0.3, top = Math.min(h, k) - (far ? 0.05 : 0.2); m.box(g, 0, s, -0.3, 0.3 - t, y - 0.8, top, far ? of('rubble', 0x94866f) : CORE, { back: true }); }
  }
  if (m.level > 1) for (const [i, [u, o, y, l, w, h]] of CORNER.entries()) boulder(m, O, u, o, y, [l, w, h], 0.12 * (i % 3) - 0.1, 20 + i, { tones: PALE, square: 0.55, rough: 0.1, cut: 3 });
}
// The corner by the lawn: paler, squarer stones, the biggest standing on end.
const PALE = [0xb3aa98, 0xa69c89, 0xbab2a2].map(lin), CORNER = [[-2.32, 3.3, 12.62, 0.72, 0.78, 0.6], [-2.34, 3.34, 13.02, 0.56, 0.6, 0.42], [-2.3, 3.28, 13.42, 0.6, 0.66, 0.56]];
const stretchOf = (a, p, b, q) => { const A = O.at(a, p, 0), B = O.at(b, q, 0); return { g: new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), s: Math.hypot(B[0] - A[0], B[2] - A[2]) }; };
const GOLD = [[0.06, 2.3, 13.5, 0.26], [2.6, 2.3, 13.5, 0.22], [2.85, 2.35, 13.4, 0.2], [3.84, 2.1, 13.62, 0.24], [2.7, 2.45, 13.32, 0.22], [4.5, 2.3, 13.4, 0.24]];
function garden(m) {
  const f = O, edge = [[-2.1, 3.1, 13.27], [0, 3.0, 13.0], [2.2, 2.85, 12.68], [4.2, 2.8, 12.5]]; if (m.level > 0) for (let i = 1; i < edge.length; i++) { const [a, o, y] = edge[i - 1], [b, p, z] = edge[i]; m.flat(f, [[a, o, y], [b, p, z], [b, 1.35, z - 0.05], [a, 1.35, y - 0.05]], [0, 0, 1], EARTH); m.flat(f, [[a, 1.35, y - 0.05], [b, 1.35, z - 0.05], [b, 0.95, 11.8], [a, 0.95, 11.9]], [0, -0.9, 0.4], EARTH); }
  slateHood(m, f, { u0: 4.13, u1: 5.9, out: 0.85, foot: 11.8, top: 13.92, low: 13.64, crest: 14.2, cheek: 0.26, wall: ROUGH, deep: 0.16, paint: WHITE, seed: 5 });
  tallEchium(m, f, -1.35, 2.1, 13.15, { bare: 13.95, top: 15.3, long: 0.52, spire: 17.45, bend: 0.14, leaves: 300, tones: [0x6f8f5c, 0x5f7f4e, 0x82a06e, 0x4f6c42], seed: 3 }); aloe(m, f, 0.8, 1.85, 12.95, 1.45, { leaves: 90, slim: 0.48, droop: 0.12, tones: [0x4d6a52, 0x3f5a46, 0x5d7a60, 0x35503c], tip: 0x5f6a4a });
  redTipShrub(m, f, [-1.9, -0.1, 12.3], { r: 1.95, high: 3.45, base: 0.58, heads: 250, looks: [0x4a2c26, 0x573329, 0x3c2420, 0x634a34, 0x525030, 0x6a2c22], wood: 0x857a68, seed: 4 }); if (m.level > 1) for (const [i, [u, o, y, s]] of GOLD.entries()) yellowAeonium(m, f, u, o, y, s, i + 1, i ? [0xcf9a22, 0xb98418, 0xdcae3a, 0xa67a1c, 0x96802a] : undefined);
  if (m.level > 1) ivyCoat(m, f, { u0: -2.3, u1: 1.0, y0: 12.25, y1: 13.3, o: 3.56, spread: (u, y) => 1.4 - 0.9 * Math.abs(u + 1.3 - (y - 12.4) * 0.4) - 0.9 * (y - 12.3), deep: 0.12, leaves: 130, seed: 4 });
  grow(m, 'oldlane');
}

export const OLD_LANE = { 234156424: built(house, wing, shed, wall, garden) };
