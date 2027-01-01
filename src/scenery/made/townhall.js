// The Town Hall, Hugh Town (OpenStreetMap 232699700), 1887: a tall granite gable to the Parade, seven metres of blind arches down each side, a small gabled porch behind. Front from P465 and P1598, the side to the car
// park and the back from P1600 (2008) and P1599, its near end in P401 and P306; six cameras solved together, on average within a pixel, heights by the laser survey.
// As it was in 2018 (P1599): the blind arches painted cream, the big side window with its pale lower panel. Judged: the side to the council offices, which no photograph shows (plain wall); the stones one by one.
// Left out: the recycling bins that stood at the side in 2008, people, a crowd barrier.
// u runs along the front from left to right as seen from the street, o out from it; heights are above mean sea level.
import OWN from './own.gen.js';
import { block, chance } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { granite, lichen } from '../recipes.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { bentPipe, dateShield, flagstaff, noticeCase, postSign } from '../kit/fittings.js';
import { seat } from '../kit/furniture.js';
import { kerbedPavement } from '../kit/ground.js';
import { set } from '../kit/planting.js';
import { gableBlock, gableCopings, ridgeVent, twoSlopesAcross } from '../kit/roofs.js';
import { gabledCross, rockCourse, rockQuoins, stoneCornice } from '../kit/walls.js';
import { archedSash, blindArch, corbelSill, hoodMould, roundArch } from '../kit/windows.js';

export const HALL = new Frame(336.396, -513.801, -10.8, -5.5);
const T = HALL, W = 12.1, D = -25.77, M = 6.04, FOOT = 3.3, EAVE = 11.48, RIDGE = 15.44, FALL = (RIDGE - EAVE) / (M + 0.3), roofAt = (u) => RIDGE - FALL * Math.abs(u - M);
const WHITE = gloss(0xf0f1ee), BLACK = gloss(0x1f2022, 'black'), PIPE = gloss(0xe4e5e2), PALE = of('render', 0xb9a98c), WET = of('concrete', 0x6f6555), SLAB = of('concrete', 0x85837c);
const TAN = hexes([0x8a7a65, 0x81715f, 0x93836e, 0x988265, 0x7b6e5c, 0x8c806f, 0x948777, 0x86735e]), DRESS = hexes([0x8e8173, 0x857a69, 0x988b79, 0x7e7361, 0x95866f]), BAND = hexes([0x84796b, 0x786e5f, 0x8e8373, 0x71685a]), HOOD = hexes([0x8f8778, 0x81786a, 0x988f80, 0x746b5e]);
const RIM = of('concrete', 0x57503f); // the dark growth along the hoods' outer edges
const STONE = { tones: TAN, look: of('coursed', 0x8c7d69), mortar: of('concrete', 0x8e8171), high: [0.14, 0.27], long: [0.18, 0.5], joint: 0.008, rag: 0.016, vary: 0.12, swell: 0, rough: 0.012, split: 0.35 }, SIDE = { ...STONE, tones: hexes([0x877a69, 0x7e7262, 0x908371, 0x978469, 0x786d5e, 0x8b8274]), look: of('coursed', 0x8d7f6b), high: [0.16, 0.3], long: [0.22, 0.62] };
const gaps = (m, list) => list.flatMap((p) => (m.level > 2 ? p : roundArch({ ...p, steps: 4 })).holes);
const masonry = (m, g, wall, how, seed) => (m.level > 2 ? granite(m, g, wall, 'coursed', { ...how, seed }) : m.wall(g, { ...wall, ...(m.level < 2 && { holes: [] }), look: how.look })), back = (m, o) => (m.level > 1 ? o : 0.02); // back: how far back a window stands; from afar it is laid on the wall, which has no holes there
const SKIN = { slate: [0x625c57, 0x5a5550, 0x6a645e, 0x56514d], growth: [0x8c7148, 0x9a7643, 0x7f6c4c, 0xa47c40], wide: 0.3, gauge: 0.2 };

const UP = [2.75, M, 9.33].map((c) => roundArch({ c, r: 0.63, foot: 8.58, spring: 10.05, rise: 0.45 })), LOW = [2.75, 9.33].map((c) => roundArch({ c, r: 0.68, foot: 4.95, spring: 6.35, rise: 0.4 })), ATTIC = [4.03, 8.03].map((c) => roundArch({ c, r: 0.4, foot: 12.12, spring: 13.05, rise: 0.34 })), DOOR = roundArch({ c: M, r: 1.04, foot: 3.98, spring: 5.95, rise: 0.48 });
function front(m) {
  const fine = m.level > 1, near = m.level > 2, top = [[0, roofAt(0)], [M, RIDGE], [W, roofAt(W)]];
  masonry(m, T, { u0: 0, u1: W, y0: FOOT, top, holes: gaps(m, [...UP, ...LOW, ...ATTIC, DOOR]) }, STONE, 3);
  rockCourse(m, T, -0.05, W + 0.05, FOOT, 4.36, { out: 0.12, long: [0.55, 1.05], tones: BAND, seed: 5, skip: [[DOOR.c - 1.3, DOOR.c + 1.3]] }); for (const [a, b] of [[-0.05, DOOR.c - 1.3], [DOOR.c + 1.3, W + 0.05]]) m.flat(T, [[a, 0.12, 4.36], [b, 0.12, 4.36], [b, 0, 4.5], [a, 0, 4.5]], [0, 1, 1], of('concrete', 0x7d7468)); // the plinth and its weathered head
  rockCourse(m, T, -0.07, W + 0.07, 7.7, 8.0, { out: 0.08, long: [0.3, 0.66], tones: BAND, seed: 9 }); m.box(T, -0.07, W + 0.07, 0, 0.06, 7.64, 7.7, of('concrete', 0x6e6355), { under: true });
  for (const [u, s] of [[0, 1], [W, -1]]) { rockQuoins(m, T, u, s, { y0: 4.5, y1: 7.64, tones: DRESS, seed: 11 + u }); rockQuoins(m, T, u, s, { y0: 8.0, y1: 11.42, tones: DRESS, seed: 23 + u }); }
  // upper windows: a moulded band all round, a hood with its keystone over the head, a sill on corbels, a black bracket for a flag under each
  for (const [i, p] of UP.entries()) {
    archedSash(m, T, p, back(m, -0.27), { look: WHITE, seed: 11 + i * 7, reveal: of('concrete', 0x80735f) }); if (near) hoodMould(m, T, p, { wide: 0.12, out: 0.07, foot: p.foot, key: null, tones: HOOD, grown: RIM, seed: i }); hoodMould(m, T, p, { from: 0.1, wide: 0.15, out: 0.19, legs: 0.05, key: { wide: 0.22, high: 0.4, out: 0.19 }, tones: HOOD, grown: RIM, seed: 4 + i }); corbelSill(m, T, p.c - 0.9, p.c + 0.9, p.foot, { high: 0.15, out: 0.17, look: of('concrete', 0x7a6f61) });
    if (fine) { m.box(T, p.c - 0.05, p.c + 0.05, 0, 0.03, 8.0, 8.3, BLACK); m.mesh.bar(T.at(p.c, 0.02, 8.08), T.at(p.c, 0.3, 8.24), 0.03, BLACK, 6); }
  }
  // ground windows: a hood only, rough blocks down their sides, a window box on the sill
  for (const [i, p] of LOW.entries()) {
    archedSash(m, T, p, back(m, -0.27), { look: WHITE, seed: 31 + i * 9, reveal: of('concrete', 0x80735f) }); hoodMould(m, T, p, { from: 0.02, wide: 0.24, out: 0.17, legs: 0.0, key: { wide: 0.2, high: 0.36, out: 0.16 }, tones: HOOD, grown: RIM, seed: 7 + i }); corbelSill(m, T, p.c - 0.88, p.c + 0.88, p.foot - 0.02, { high: 0.16, out: 0.16, under: false, look: of('concrete', 0x7a6f61) });
    if (near) for (const s of [-1, 1]) for (let y = 4.98, k = 0; y < 6.3; y += 0.33, k++) { const w = k % 2 ? 0.2 : 0.34, a = p.c + s * p.r, b = a + s * w, c = DRESS[(k + i) % 5]; block(m, T, Math.min(a, b), Math.max(a, b), -0.02, 0.032, y + 0.005, y + 0.325, { ...of('concrete', 0), color: c.map((v) => v * (0.9 + 0.2 * chance(k * 3 + s))) }, { c: 0.014 }); }
    if (fine) { m.box(T, p.c - 0.6, p.c + 0.6, 0.0, 0.16, p.foot, p.foot + 0.2, of('boards', 0x4a342b), { under: true }); if (near) set(m, T, [-0.4, 0, 0.4].map((d, k) => [k === 1 ? 'purplepetunias' : 'bush', p.c + d, 0.08, p.foot + 0.14, 0.26, k + i])); m.flat(T, [[p.c - p.r + 0.1, -0.255, p.foot + 0.1], [p.c + p.r - 0.1, -0.255, p.foot + 0.1], [p.c + p.r - 0.1, -0.255, p.foot + 0.62], [p.c - p.r + 0.1, -0.255, p.foot + 0.62]], [0, 1, 0], of('render', 0xb9c9cd)); } // frosted below
  }
  // the door: white, half glazed, a transom and a fanlight over it, deep in the wall
  const o = back(m, -0.58); hoodMould(m, T, DOOR, { from: 0.02, wide: 0.27, out: 0.18, legs: 0.05, key: { wide: 0.24, high: 0.36, out: 0.17 }, tones: HOOD, grown: RIM, seed: 15 }); archedSash(m, T, DOOR, o, { look: WHITE, reveal: of('concrete', 0x9b9180), bars: [0.34, 0.66], meet: 0, rails: [0.76], frame: 0.09, seed: 77, curtains: false });
  { const at = (k) => DOOR.c - DOOR.r + 0.09 + (2 * DOOR.r - 0.18) * k, y = (k) => DOOR.foot + (DOOR.top - DOOR.foot) * k, q = o + 0.05; for (const [a, b] of [[0, 0.34], [0.34, 0.66], [0.66, 1]]) { for (const [p, z] of [[0.02, 0.1], [0.4, 0.46], [0.73, 0.78]]) m.box(T, at(a), at(b), o, q, y(p), y(z), WHITE, { under: true }); if (fine) for (const k of [a, b]) m.box(T, at(k) - 0.045, at(k) + 0.045, o, q, y(0), y(0.76), WHITE); } if (near) { m.box(T, at(0.36), at(0.375), q, q + 0.05, y(0.36), y(0.52), BLACK); m.flat(T, [[at(0.08), q + 0.004, y(0.3)], [at(0.26), q + 0.004, y(0.3)], [at(0.26), q + 0.004, y(0.4)], [at(0.08), q + 0.004, y(0.4)]], [0, 1, 0], of('render', 0xdfe6ea)); } }
  m.box(T, DOOR.c - DOOR.r, DOOR.c + DOOR.r, o - 0.02, 0.1, FOOT, DOOR.foot, SLAB); for (const s of [-1, 1]) { const a = DOOR.c + s * DOOR.r, b = a + s * 0.27; m.box(T, Math.min(a, b), Math.max(a, b), -0.02, 0.1, FOOT, 4.42, of('concrete', 0x776c5c)); }
  // the small crest between door and window
  m.box(T, 5.77, 6.31, 0, 0.05, 7.0, 7.56, of('concrete', 0x7a6e5d), { under: true }); if (near) { m.box(T, 5.83, 6.25, 0.05, 0.06, 7.06, 7.5, of('concrete', 0x938671)); m.mesh.lathe && block(m, T, 5.95, 6.13, 0.05, 0.1, 7.14, 7.42, of('concrete', 0x857863), { c: 0.04 }); }
  // the gable: cornice, kneelers, coping, the block at its point, two small windows and the shield between them
  stoneCornice(m, T, 0.5, W - 0.5, 11.5, 11.96, { out: 0.34, look: of('concrete', 0x7f7567), grown: of('concrete', 0x86826f), seed: 3 }); gableCopings(m, T, { mid: M, half: M - 0.5, eave: roofAt(0.5) + 0.02, top: RIDGE + 0.02, thick: 0.3, back: -0.42, front: 0.2, look: of('concrete', 0x827d70), ends: false, bed: true });
  for (const [a, b] of [[-0.43, 0.53], [W - 0.53, W + 0.43]]) gableBlock(m, T, { u0: a, u1: b, o0: -0.43, o1: 0.43, y0: 11.5, y1: 12.22, cap: 0.13, over: 0.09, n: 2, drop: 0.24, set: 0.2, look: of('concrete', 0x7f7466), top: of('concrete', 0x85806f), seed: 7 + a }); gableBlock(m, T, { u0: M - 0.52, u1: M + 0.52, o0: -0.5, o1: 0.5, y0: 15.0, y1: 15.58, cap: 0.15, over: 0.07, n: 2, drop: 0.16, set: 0.06, look: of('concrete', 0x7b7062), top: of('concrete', 0x837e6e), seed: 21 });
  for (const [i, p] of ATTIC.entries()) { archedSash(m, T, p, back(m, -0.2), { look: WHITE, seed: 51 + i, bars: [], meet: i ? 0.5 : 0 }); hoodMould(m, T, p, { from: 0.03, wide: 0.17, out: 0.16, legs: 0.28, key: { wide: 0.16, high: 0.28, out: 0.15 }, tones: HOOD, grown: RIM, seed: 17 + i }); corbelSill(m, T, p.c - 0.55, p.c + 0.55, p.foot, { high: 0.12, out: 0.13, under: false, look: of('concrete', 0x7a6f61) }); }
  if (fine) for (let y = 12.3; y < 13.25; y += 0.095) { const w = ATTIC[0].wide(y + 0.06) - 0.03; m.flat(T, [[4.03 - w, -0.1, y], [4.03 + w, -0.1, y], [4.03 + w, -0.17, y + 0.1], [4.03 - w, -0.17, y + 0.1]], [0, 1, 0.5], of('boards', 0x6b6a66)); } // louvres
  dateShield(m, T, 6.03, 12.5, 13.76, 1.16, { deep: 0.13, look: of('concrete', 0x8c8984), ink: of('concrete', 0x4f4a44), words: m.level < 3 ? [] : [['town hall vr', 13.25, 0.33, 0.72], ['town hall 1887', 12.84, 0.28, 0.86]] });
  flagstaff(m, T, M, 0.68, 15.05, 20.1, { r: 0.055, flag: [1.5, 0.8], turn: 2.4 }); if (fine) for (const y of [15.15, 15.55]) m.box(T, M - 0.09, M + 0.09, 0.5, 0.77, y, y + 0.06, of('concrete', 0x7b3f2c), { under: true }); if (near) m.mesh.bar(T.at(M - 0.1, 0.7, 15.4), T.at(M - 0.35, 0.1, 8.35), 0.008, gloss(0xd6d3c8), 3); // its halyard, made fast by the middle window
}

// The sides and the back.
const arched = (c, foot, top, r = 0.62) => roundArch({ c, r, foot, spring: top - 0.42, rise: 0.42 });
function shell(m) {
  const fine = m.level > 1, near = m.level > 2, { g, s } = outward(T, 0, -1), { g: h, s: k } = outward(T, W, 1), span = (q) => ({ u0: Math.min(q * D, 0), u1: Math.max(q * D, 0) }), flat = (q, y) => { const { u0, u1 } = span(q); return [[u0, y], [u1, y]]; };
  const glazed = arched(s * -21.62, 6.5, 9.85), blind = [-16.25, -10.81].map((o) => arched(s * o, 7.9, 9.82)), low = arched(s * -3.45, 4.95, 6.75, 0.66);
  masonry(m, g, { ...span(s), y0: FOOT, top: flat(s, EAVE), holes: gaps(m, [glazed, ...blind, low]) }, SIDE, 31); masonry(m, h, { ...span(k), y0: FOOT, top: flat(k, EAVE) }, SIDE, 37);
  archedSash(m, g, glazed, back(m, -0.16), { look: WHITE, bars: [0.5], meet: 0.55, rails: [0.3], low: [0.3, of('render', 0xc9ccc4)], seed: 5, curtains: false }); archedSash(m, g, low, back(m, -0.2), { look: WHITE, seed: 9 }); for (const p of blind) blindArch(m, g, p, { deep: -back(m, -0.09), look: PALE });
  for (const p of [glazed, ...blind, low]) { hoodMould(m, g, p, { from: 0.02, wide: 0.24, out: 0.07, legs: 0.05, key: { wide: 0.2, high: 0.36, out: 0.11 }, tones: HOOD, grown: RIM, seed: 3 }); corbelSill(m, g, p.c - 0.75, p.c + 0.75, p.foot, { high: 0.14, out: 0.07, under: false }); if (near) for (const q of [-1, 1]) for (let y = p.foot, i = 0; y < p.spring - 0.1; y += 0.34, i++) { const a = p.c + q * p.r, b = a + q * (i % 2 ? 0.2 : 0.36); block(m, g, Math.min(a, b), Math.max(a, b), -0.02, 0.035, y + 0.005, Math.min(p.spring, y + 0.335), { ...of('concrete', 0), color: DRESS[i % 5] }, { c: 0.012 }); } }
  // the string course goes on a little round both front corners (P465)
  for (const [f, q] of [[g, s], [h, k]]) { const a = q > 0 ? -2.6 : 0.05, b = q > 0 ? -0.05 : 2.6; rockCourse(m, f, a, b, 7.7, 8.0, { out: 0.07, long: [0.35, 0.8], tones: BAND, seed: 3 }); rockCourse(m, f, a, b, FOOT, 4.36, { out: 0.1, long: [0.5, 1], tones: BAND, seed: 4 }); }
  const B = T.back(0, 0), b = (u) => -u, rear = arched(b(M), 12.5, 13.62, 0.36), ghosts = [2.75, W - 2.75].map((u) => arched(b(u), 6.0, 9.85)); B.x += B.n[0] * -D; B.z += B.n[1] * -D;
  masonry(m, B, { u0: -W, u1: 0, y0: FOOT, top: [[-W, roofAt(0)], [-M, RIDGE], [0, roofAt(0)]], holes: gaps(m, [rear, ...ghosts]) }, SIDE, 41);
  blindArch(m, B, rear, { deep: -back(m, -0.1), look: of('render', 0xd9dad5) }); hoodMould(m, B, rear, { from: 0.03, wide: 0.17, out: 0.07, legs: 0.05, key: { wide: 0.16, high: 0.28, out: 0.1 }, tones: HOOD, grown: RIM, seed: 5 }); corbelSill(m, B, rear.c - 0.5, rear.c + 0.5, rear.foot, { high: 0.12, out: 0.08, under: false });
  for (const p of ghosts) { if (near) granite(m, new Frame(B.x - B.n[0] * 0.05, B.z - B.n[1] * 0.05, ...B.t), { u0: p.c - p.r - 0.02, u1: p.c + p.r + 0.02, y0: 5.9, top: [[p.c - p.r - 0.02, p.top], [p.c + p.r + 0.02, p.top]] }, 'coursed', { ...SIDE, tones: hexes([0x857663, 0x7a6c59, 0x91826c]), seed: 47 }); else if (m.level > 1) m.flat(B, [[p.c - p.r, -0.05, 6], [p.c + p.r, -0.05, 6], [p.c + p.r, -0.05, p.top], [p.c - p.r, -0.05, p.top]], [0, 1, 0], SIDE.look); hoodMould(m, B, p, { from: 0.02, wide: 0.23, out: 0.06, legs: 0.05, key: { wide: 0.2, high: 0.36, out: 0.09 }, tones: HOOD, grown: RIM, seed: 9 }); } // once doors or windows, walled up in the same stone
  if (near) for (const [u, q] of [[-W, 1], [0, -1]]) rockQuoins(m, B, u, q, { y0: 4.6, y1: 11.45, tones: DRESS, seed: 31 - u, out: 0.03 });
  gableCopings(m, B, { mid: -M, half: M - 0.3, eave: roofAt(0.3) + 0.02, top: RIDGE + 0.02, thick: 0.24, back: -0.36, front: 0.1, look: of('concrete', 0x8a8060), ends: false, bed: true }); for (const [p, q] of [[-W - 0.2, -W + 0.5], [-0.5, 0.2]]) gableBlock(m, B, { u0: p, u1: q, o0: -0.4, o1: 0.12, y0: 11.5, y1: 12.15, cap: 0.13, over: 0.05, n: 1, drop: 0.2, look: of('concrete', 0x7f7466), top: of('concrete', 0x8a8062), seed: 3 - p }); gableBlock(m, B, { u0: -M - 0.42, u1: -M + 0.42, o0: -0.5, o1: 0.12, y0: 15.0, y1: 15.55, cap: 0.14, over: 0.06, n: 0, look: of('concrete', 0x7b7062), top: of('concrete', 0x8a8062), seed: 9 });
  // the roof
  twoSlopesAcross(m, T, { o0: D + 0.3, o1: -0.35, mid: M, top: RIDGE, west: [-0.34, EAVE - 0.02], east: [W + 0.34, EAVE - 0.02], ...SKIN, grown: lichen({ ridge: 0.85, all: 0.24, seed: 6 }), seed: 51, more: { mid: [1.3, 1.05] }, tiles: { look: of('concrete', 0x6a6154), long: 0.45 } });
  for (const [f, q, e] of [[g, s, BLACK], [h, k, BLACK]]) { const { u0, u1 } = span(q); m.box(f, u0 + 0.35, u1 - 0.35, 0.0, 0.2, EAVE - 0.19, EAVE - 0.02, of('render', 0x5a5247), { under: true }); if (m.level > 0.5) m.box(f, u0 + 0.35, u1 - 0.35, 0.27, 0.4, EAVE - 0.12, EAVE - 0.0, e, { under: true, back: true }); }
  ridgeVent(m, T.across(M, 0, -1), -17.1, 0, RIDGE + 0.05); // a small tin cowl astride the ridge (P1600)
  if (!fine) return;
  // pipes, air bricks, the board of notices and a lamp on the side to the car park
  const G = (o) => s * o; bentPipe(m, g, [[G(-0.65), 0.34, EAVE - 0.15], [G(-0.65), 0.07, EAVE - 0.6], [G(-0.65), 0.07, 3.85]], BLACK, 0.05); bentPipe(m, g, [[G(-25.0), 0.34, EAVE - 0.15], [G(-25.0), 0.07, EAVE - 0.6], [G(-25.0), 0.07, 5.3]], BLACK, 0.05); for (const o of [-0.95, -2.4]) m.box(g, Math.min(G(o), G(o - 0.3)), Math.max(G(o), G(o - 0.3)), 0, 0.02, 7.22, 7.38, of('concrete', 0x66392f)); noticeCase(m, g, { u0: Math.min(G(-0.8), G(-1.85)), u1: Math.max(G(-0.8), G(-1.85)), y0: 4.6, y1: 6.1, look: gloss(0x3f2a22, 'brown'), papers: [[0.05, 0.3, 0xe6e7e3], [0.37, 0.63, 0xdfe2e2], [0.7, 0.95, 0xe9e6da]] }); m.box(g, Math.min(G(-0.2), G(-0.42)), Math.max(G(-0.2), G(-0.42)), 0, 0.2, 8.05, 8.25, BLACK, { under: true }); m.box(g, Math.min(G(-23.6), G(-24.0)), Math.max(G(-23.6), G(-24.0)), 0, 0.02, 7.05, 7.3, PIPE);
  m.box(B, b(7.0), b(6.8), 0, 0.22, 9.3, 9.5, BLACK, { under: true }); m.mesh.bar(B.at(b(6.9), 0.02, 9.3), B.at(b(6.9), 0.02, 8.5), 0.014, BLACK, 5); m.mesh.bar(B.at(b(M), 0.02, 12.3), B.at(b(6.9), 0.02, 9.5), 0.012, BLACK, 5); // a lamp over the porch and its cable
}

// The porch at the back: a gable of the same stone towards the grass, a pale blue boarded door at its side with a rail before it.
function porch(m) {
  const near = m.level > 2, BLUE = gloss(0xa9c0cd, 'sage'), door = { u0: -27.35, u1: -26.4, y0: 5.35, y1: 7.15, style: 'door', leaf: 'boards', paint: BLUE, frame: BLUE, deep: 0.1, step: false, straps: false, lock: 'left', sill: false }, S = m.level < 3 ? { look: SIDE.look } : { stone: { ...SIDE, high: [0.16, 0.3], rough: 0.012 } };
  gabledCross(m, T, { way: -1, mid: 6.15, half: 1.85, from: D, to: -27.9, top: 8.55, eave: [2.02, 7.35], over: 0.22, foot: FOOT, walls: { low: { ...S, holes: [door] }, high: S, end: S }, cover: of('slate', 0x3f4247), slates: { slate: [0x3e4146, 0x464a4f, 0x383b40, 0x4d5054], growth: [0x5b5b50], grown: lichen({ ridge: 0.05, all: 0.03 }), wide: 0.3, gauge: 0.2 }, barge: { look: WHITE, high: 0.22 }, fascia: WHITE, crest: of('concrete', 0x3b3d40), spout: PIPE, seed: 61 });
  if (near) { for (const o of [-27.6, -26.5, -25.9]) m.mesh.bar(T.at(3.4, o, 5.3), T.at(3.4, o, 6.25), 0.022, BLACK, 7); for (const y of [5.8, 6.25]) m.mesh.bar(T.at(3.4, -27.6, y), T.at(3.4, -25.9, y), 0.022, BLACK, 7); }
}

// The flagged pavement before it and the glass link, with a kerb of worn granite (P1598). On it two benches, the council's bin and a yellow sign on a grey post at the corner.
function street(m) {
  const line = (name) => OWN.gardens[`townhall ${name}`].map(([, x, z, y, , , h]) => { const a = x - T.x, b = z - T.z; return [a * T.t[0] + b * T.t[1], a * T.n[0] + b * T.n[1], y + h]; }); kerbedPavement(m, T, line('wall'), line('kerb'), { look: of('concrete', 0x7d7a74), stone: of('concrete', 0x8d867b), wide: 0.2, drop: 0.1 });
  seat(m, T, 1.95, 0.5, 4.1, { wide: 2.2, wood: 0x9a948a }); seat(m, T, 10.4, 0.55, 4.06, { wide: 2.1, wood: 0x46352c }); postSign(m, T, -0.55, 0.95, 4.1, { high: 1.55, size: [0.22, 0.24], face: gloss(0xe0b020, 'cream') });
}
export const TOWN_HALL = { 232699700: built(front, shell, porch, street) };
