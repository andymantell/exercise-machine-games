// The two houses either side of Moonrock, Bryher: the pinkish one below it on the lane with a shingled room built out in front (OpenStreetMap 232369165), and the granite one up the path behind (232369167).
// Both are read from P268, solved together with Moonrock and the laser survey (moonrock.js). C: along the lower house's front from its west corner; U: the same of the upper one. Heights are metres over mean sea.
// Judged: of the lower house the west half, which the photograph cuts off (a second sash like the first, the far side of the low roof), its back and west end; of the upper one all that stands behind the trees: its east half, its door, its sides, and its back range, whose roof is the survey's.
import { brickStack, chance } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, lineAt, of, outward } from '../kit/basics.js';
import { chimneyPot, shaft, taperPot } from '../kit/chimneys.js';
import { bargeBoard, bargeLine, crest, glassLean, slatePitch } from '../kit/roofs.js';
import { hungSlates, OLD_RUBBLE, wallFace, wallFlank, wallRear } from '../kit/walls.js';
import { boxSash, casement } from '../kit/windows.js';
import { boulderLine } from '../kit/yardwalls.js';
import { TAN } from './moonrock.js';

const C = new Frame(-2125.23, -5098.1, 0.9998, -0.0213), U = new Frame(-2110.47, -5133.08, 0.9956, 0.0936);
const WHITE = gloss(0xf0efe9), PINK = { ...of('render', 0xe3c8a8) }, PLAIN = of('render', 0xd9c6ac), CEMENT = { ...OLD_RUBBLE, tones: hexes([0xa39b87, 0x989079, 0xaaa390, 0x8f8873]), look: of('render', 0xa19a86), mortar: of('concrete', 0xada58f), swell: 0.004 };
const SLATES = { vary: 0.14, slate: [0x4f555c, 0x555b62, 0x4b5158, 0x595f65], growth: [0x7d7a58, 0x8a8250, 0x77745a, 0x92873f] }, LEAD = of('render', 0x9a9fa3);
const STAIN = ([x, y, z]) => { const a = Math.max(0, 1 - (y - 22.9) / 1.15) * (0.35 + 0.65 * chance(Math.floor(x * 2.3) + Math.floor(y * 3) * 7.1)); return PINK.color.map((v, i) => v + (of('render', 0xc99650).color[i] - v) * a * 0.8); }; // orange lichen over the low roof
const SHINGLES = [[0x6f594c, 24], [0x7c6657, 24], [0x604c42, 18], [0x8a7565, 14], [0x503f38, 10], [0x968270, 10]].map(([c, n]) => [of('render', c).color, n / 100]);

function lower(m) {
  const fine = m.level > 1, near = m.level > 2, some = m.level > 0.5, L = 9.32, E = 25.15, R = 26.8, MID = -2.1, B = -4.2, FOOT = 20.0, D = 2.91, X = 9.46, A = 4.6, sash = (u) => boxSash(u + 0.1, u + 0.86, 23.97, 24.96, 2, { paint: WHITE, deep: 0.06 });
  m.wall(C, { u0: 0, u1: L, y0: FOOT, top: [[0, E], [L, E]], look: PLAIN, holes: some ? [sash(6.55), sash(1.95)] : [] });
  if (near) for (let u = 2; u < L - 0.01; u += 0.366) for (let y = 23.0; y < 23.88; y += 0.22) m.flat(C, [[u, 0.004, y], [Math.min(L, u + 0.366), 0.004, y], [Math.min(L, u + 0.366), 0.004, y + 0.22], [u, 0.004, y + 0.22]], [0, 1, 0], { ...PINK, color: STAIN });
  if (fine) for (const u of [6.55, 1.95]) { for (const [a, b, p, q] of [[u + 0.04, u + 0.1, 23.93, 25.02], [u + 0.86, u + 0.92, 23.93, 25.02], [u + 0.04, u + 0.92, 24.96, 25.03]]) m.box(C, a, b, 0, 0.035, p, q, WHITE, { under: true }); m.box(C, u + 0.01, u + 0.95, 0, 0.08, 23.9, 23.97, WHITE, { under: true }); }
  const top = [[B, E], [MID, R - 0.02], [0, E]]; wallFlank(m, C, L, 1, { o0: B, o1: 0, y0: FOOT, top, stone: CEMENT, seed: 3 }); wallFlank(m, C, 0, -1, { o0: B, o1: 0, y0: FOOT, top, look: PLAIN }); wallRear(m, C, { u0: 0, u1: L, o: B, y0: FOOT, top: [[0, E], [L, E]], look: PLAIN, holes: some ? [sash(2), sash(6.5)] : [] });
  for (const [o, s] of [[0.16, 1], [B - 0.16, 2]]) slatePitch(m, C, { u0: -0.06, u1: L + 0.08, top: [MID, R + 0.04], foot: [o, E - 0.06], kind: SLATES, grown: lichen({ ridge: 0.3, all: 0.03, seed: s }), seed: s, fascia: WHITE, spout: WHITE, gauge: 0.2, wide: 0.28 });
  if (fine) { const n = near ? 22 : 4; for (let i = 0; i < n; i++) crest(m, C, [-0.06 + ((L + 0.1) * i) / n, MID, R + 0.05], [-0.06 + ((L + 0.1) * (i + 0.97)) / n, MID, R + 0.05], of('concrete', [0x77705a, 0x6a6659, 0x8a7d4e][i % 3]), 0.09); }
  const V = outward(C, L, 1).g; bargeLine(m, V, [[-0.16, E - 0.05], [-MID, R + 0.03], [-B + 0.16, E - 0.05]], 0.07, 0.1, gloss(0x3c444b, 'black'));
  // the stack at its lane end: brick on a cement foot, and one tall red pot that narrows upward
  m.box(C, L - 0.72, L - 0.02, MID - 0.42, MID + 0.42, 26.0, 27.12, of('render', 0xa9a69c), { back: true }); brickStack(m, C, { u: L - 0.37, o: MID, y0: 27.1, y1: 27.95, w: 0.56, l: 0.7, bricks: [0x8a4f35, 0x97593b, 0x7c4731, 0x8f583e].map((c) => of('concrete', c)), mortar: of('concrete', 0x9f8a70), pots: 0, seed: 5 }); taperPot(m, C, L - 0.37, MID, 27.96, 0.78, 0.155, of('concrete', 0x803a2b));
  // the low room behind, under its own lean of slates
  const Q = -6.4; wallFlank(m, C, L - 0.05, 1, { o0: Q, o1: B, y0: FOOT + 0.8, top: [[Q, 23.3], [B, 24.2]], stone: CEMENT, seed: 9 }); wallFlank(m, C, 0.05, -1, { o0: Q, o1: B, y0: FOOT + 0.8, top: [[Q, 23.3], [B, 24.2]], look: PLAIN }); wallRear(m, C, { u0: 0.05, u1: L - 0.05, o: Q, y0: FOOT + 0.8, top: [[0.05, 23.3], [L - 0.05, 23.3]], look: PLAIN }); slatePitch(m, C, { u0: 0, u1: L + 0.03, top: [B, 24.25], foot: [Q - 0.14, 23.28], kind: SLATES, seed: 13 });

  // The room in front: a wide low gable hung with cedar shingles, rough stone at its foot and its corner, its roof running back to the house
  const W = 2.3, crown = 24.3, line = [[W, 23.55], [A, crown], [X, 23.06]], roof = lineAt(line), lights = [casement(7.6, 8.82, 21.82, 22.9, { split: [0.5] }, { paint: WHITE, deep: 0.05 }), casement(5.66, 6.86, 21.82, 22.9, { split: [0.5] }, { paint: WHITE, deep: 0.05 }), casement(3.3, 4.5, 21.82, 22.9, { split: [0.5] }, { paint: WHITE, deep: 0.05 })];
  wallFace(m, C, { u0: W, u1: X, o: D, y0: FOOT, top: [[W, 21.72], [X, 21.72]], stone: TAN, seed: 21 }); wallFace(m, C, { u0: 8.92, u1: X, o: D, y0: 21.7, top: [[8.92, roof(8.92) - 0.02], [X, 23.04]], stone: CEMENT, seed: 22 });
  const F = new Frame(...[C.at(0, D, 0)].flatMap(([x, , z]) => [x, z]), ...C.t); hungSlates(m, F, { u0: W, u1: 8.92, y0: 21.72, y1: crown, under: [[W, 23.53], [A, crown - 0.02], [8.92, roof(8.92) - 0.02]], holes: some ? lights : [], seed: 4, lip: 0.05, size: [0.17, 0.155], uneven: 0.5, tones: SHINGLES, hung: of('boards', 0x6d584b) });
  if (fine) for (const h of lights) { m.box(F, h.u0 - 0.07, h.u1 + 0.07, 0, 0.1, h.y0 - 0.07, h.y0, WHITE, { under: true }); m.box(F, h.u0 - 0.06, h.u1 + 0.06, 0.02, 0.085, h.y1, h.y1 + 0.06, WHITE, { under: true }); for (const u of [h.u0 - 0.06, h.u1]) m.box(F, u, u + 0.06, 0.02, 0.085, h.y0, h.y1, WHITE); }
  wallFlank(m, C, X, 1, { o0: 0, o1: D, y0: FOOT, top: 23.04, holes: some ? [casement(1.5, 2.2, 21.85, 22.72, 'one', { paint: WHITE, deep: 0.05 })] : [], stone: CEMENT, seed: 25 }); wallFlank(m, C, W, -1, { o0: 0, o1: D, y0: FOOT, top: 23.56, stone: CEMENT, seed: 27 });
  const S = outward(C, A, 1).g; for (const [u, y, k] of [[X + 0.2, 23.03, 31], [W - 0.2, 23.5, 33]]) slatePitch(m, S, { u0: -D - 0.16, u1: 0, top: [0, crown + 0.06], foot: [u - A, y], kind: SLATES, seed: k, fascia: WHITE, spout: WHITE, high: 0.1 });
  for (const [a, b] of [[line[0], line[1]], [line[1], line[2]]]) bargeBoard(m, C, [a[0] - (a[0] === W ? 0.2 : 0), D + 0.17, a[1] + (a[0] === W ? 0.02 : 0.08)], [b[0] + (b[0] === X ? 0.2 : 0), D + 0.17, b[1] + (b[0] === X ? 0.0 : 0.08)], [0, 1, 0], WHITE, 0.14);
  if (fine) { m.pipe(C, X - 0.12, D + 0.02, 20.3, 22.95, WHITE); m.flat(C, [[W, 0.012, 23.5], [A, 0.012, crown], [A, 0.012, crown + 0.2], [W, 0.012, 23.72]], [0, 1, 0], LEAD); m.flat(C, [[A, 0.012, crown], [L, 0.012, 23.1], [L, 0.012, 23.26], [A, 0.012, crown + 0.2]], [0, 1, 0], LEAD); }
}

function upper(m) {
  const fine = m.level > 1, near = m.level > 2, some = m.level > 0.5, L = 9, E = 30.42, R = 32.4, MID = -2.8, V = -5.35, FOOT = 26.2, MID2 = -7.6, R2 = 32.4, B = -10.3, sash = (u, y = 29.05, h = 1.3) => boxSash(u, u + 1.05, y, y + h, 2, { paint: WHITE });
  const shelf = 30.55; // the valley between its two roofs
  const door = { u0: 4.1, u1: 5.05, y0: 26.9, y1: 28.95, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, deep: 0.1, sill: false, step: false };
  wallFace(m, U, { u0: 0, u1: L, y0: FOOT, top: [[0, E], [L, E]], holes: some ? [sash(1.85), sash(6.3), sash(0.9, 27.3, 1.3), door].map((h) => ({ ...h, head: h !== door })) : [], stone: TAN, seed: 61 });
  const top = [[B, E], [MID2, R2 - 0.03], [V, shelf], [MID, R - 0.03], [0, E]]; wallFlank(m, U, L, 1, { o0: B, o1: 0, y0: FOOT, top, stone: TAN, seed: 63 }); wallFlank(m, U, 0, -1, { o0: B, o1: 0, y0: FOOT, top, stone: TAN, seed: 67 }); wallRear(m, U, { u0: 0, u1: L, o: B, y0: FOOT, top: [[0, E], [L, E]], holes: some ? [sash(1.9), sash(6.2)] : [], stone: TAN, seed: 69 });
  for (const [t, f, y, s] of [[[MID, R], 0.14, E - 0.05, 1], [[MID, R], V, shelf + 0.03, 2], [[MID2, R2], V, shelf + 0.03, 3], [[MID2, R2], B - 0.14, E - 0.05, 4]]) slatePitch(m, U, { u0: -0.08, u1: L + 0.08, top: [t[0], t[1] + 0.03], foot: [f, y], kind: SLATES, seed: 70 + s, trough: f !== V, high: m.level < 2 ? 0.3 : f === V ? 0.04 : 0.13 });
  if (fine) for (const [o, y] of [[MID, R], [MID2, R2]]) { const n = near ? 21 : 4; for (let i = 0; i < n; i++) crest(m, U, [-0.08 + ((L + 0.16) * i) / n, o, y + 0.04], [-0.08 + ((L + 0.16) * (i + 0.97)) / n, o, y + 0.04], of('concrete', [0xa95f3a, 0xb56b40, 0x9c5836][i % 3]), 0.09); }
  if (m.level < 2) m.box(U, 0.1, 0.72, MID - 0.4, MID + 0.4, 31.3, 33.0, of('render', 0xa89f8a), { back: true }); else shaft(m, U, 0.1, 0.72, MID - 0.4, MID + 0.4, 31.3, 33.05, of('render', 0xa89f8a)); for (const d of [-0.22, 0.22]) chimneyPot(m, U, 0.41, MID + d, 33.05, 0.5, of('concrete', 0xb98d6c), 0.13); // two, in P146
  // the glazed lean-to along its front: a low stone wall, white bars, a glass roof
  const a = 2.95, b = 6.6, O = 2; wallFace(m, U, { u0: a, u1: b, o: O, y0: FOOT, top: [[a, 27.45], [b, 27.45]], stone: TAN, seed: 75 }); glassLean(m, U, { u0: a, u1: b, top: [0, 29.02], foot: [O + 0.1, 28.33], pane: 0.52, look: WHITE });
  if (m.level < 1) { m.wall(U, { u0: a, u1: b, o: O, y0: 27.4, top: [[a, 28.3], [b, 28.3]], look: WHITE }); return; }
  m.window(U, O - 0.06, casement(a, b, 27.45, 28.3, { split: [0.143, 0.286, 0.429, 0.571, 0.714, 0.857] }, { paint: WHITE })); for (const [u, way] of [[a, -1], [b, 1]]) { const { g, s } = outward(U, u, way), q = [0, s * O].sort((x, y) => x - y); m.wall(g, { u0: q[0], u1: q[1], y0: FOOT, top: [[q[0], 27.45], [q[1], 27.45]], look: TAN.look }); m.window(g, -0.06, casement(q[0], q[1], 27.45, 28.3, { split: [0.33, 0.67] }, { paint: WHITE })); m.flat(g, [[0, -0.02, 28.3], [s * O, -0.02, 28.3], [0, -0.02, 29]], [0, 1, 0], WHITE); }
}

// The lane below it: boulders laid dry along the garden's corner and, over the way, along the foot of the bank
const walls = (m) => { if (m.level < 1) return; boulderLine(m, C, [[6.4, 10.9, 20.8], [8.6, 10.5, 20.95], [11, 9.9, 20.95], [12.5, 8.1, 21.3], [13.3, 5.4, 21.6], [13.5, 4.2, 21.55]], 19.3, 21, { size: 0.5, wide: 0.6, seed: 3 }); boulderLine(m, C, [[19.0, 1, 22.4], [18.9, 4, 22.3], [18.9, 7, 22.15], [19.4, 9.4, 21.95], [21.5, 10.6, 21.8]], 20, 22, { size: 0.55, wide: 0.6, seed: 8 }); };

export const MOONROCK_HOUSES = { 232369165: built(lower, walls), 232369167: built(upper) };
