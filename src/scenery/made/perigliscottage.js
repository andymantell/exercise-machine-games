// Periglis Cottage, St Agnes: one long white row by the old lifeboat slip, two addresses under one roof, its front to the north and the beach. Read from P51 (the front and its garden), P485 and P1092 (the west end, from the slip), solved together with the laser survey.
// Heights are metres over mean sea level. N: the front, u from the east corner along it to the west, o out to the north.
// Judged: the back and its openings, the wing behind (its roof is the survey's), the porch's sides and its door, which opening in the west half is the door, the tops of the palm over the edge of P51. Older pictures have no tall bush before the front.
// Left out: the leaning white mast behind the west end in P485 (where it stands can't be told), what lies about on the slip.
import { gutter, ridge } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, hexes as hues, of, outward } from '../kit/basics.js';
import { oldStack, turnedPot } from '../kit/chimneys.js';
import { eggLump, seat } from '../kit/furniture.js';
import { lettering } from '../kit/lettering.js';
import { aloe, grow, set, stem, tallEchium, yellowAeonium } from '../kit/planting.js';
import { clearPorch } from '../kit/porches.js';
import { bargeLine, slatePitch } from '../kit/roofs.js';
import { OLD_RUBBLE as OLD, PAINTED_RUBBLE, wallFace, wallFlank, wallRear } from '../kit/walls.js';
import { paintedGap, paintedSash } from '../kit/windows.js';
import { latticeGate, roughWall } from '../kit/yardwalls.js';

const N = new Frame(-2225.53, 1665.23, -0.9427, 0.3337), HALF = 9.35, L = 17.61, R = 10.42, E = 8.16, MID = -2.6, BACK = -5.33, K = (R - E) / (0.15 - MID), FOOT = 4.0, roof = (o) => R - K * Math.abs(o - MID), box = edged(0.008);
const BLUE = gloss(0x2f78c8), WHITE = gloss(0xeeeeea), BLACK = gloss(0x26282b, 'black'), LIME = { ...PAINTED_RUBBLE, tones: hues([0xf6f6f2, 0xf0f1ed, 0xf9f9f6, 0xf2f2ee]), look: of('coursed', 0xf1f1ed), high: [0.26, 0.66], long: [0.4, 1.3], swell: 0.03, rag: 0.12, joint: 0.002, mortar: of('render', 0xf0f0ec) };
const SLATES = { slate: [0x615d5d, 0x6b6667, 0x57545a, 0x726e6e, 0x656163], growth: [0x7d7966, 0x87826e, 0x716d5d] }, CEMENT = of('concrete', 0x85837c);
const TAWNY = { ...OLD, tones: hues([0x8d7f68, 0x9c8a6c, 0x7f7260, 0xa08f78, 0x8a7452, 0x94897a, 0x77695a]), look: of('rubble', 0x8a7e69), mortar: of('concrete', 0x94896f), high: [0.14, 0.3], long: [0.18, 0.5], joint: 0.02, rag: 0.09, swell: 0.016, split: 0.4 };
const LICHENED = hues([0x94917a, 0x84816c, 0xa19e88, 0x7f8260]);
const sash = (u0, u1, y0, y1, more) => paintedGap(u0, u1, y0, y1, { bars: [3, 2], band: 0.075, curtains: false, ...more }), board = { style: 'door', leaf: 'boards', paint: BLUE, frame: BLUE, sill: false, step: false, deep: 0.16 };

// Its windows, all of six panes in bright blue boxes; the lower two in P51 stand over a deep blue board.
const UP = [sash(2.43, 3.37, 6.66, 7.66), sash(7.65, 8.55, 6.8, 7.66), sash(11.35, 12.1, 7.0, 7.85), sash(15.85, 16.6, 7.0, 7.85)], LOW = [sash(2.4, 3.42, 5.16, 6.1), sash(7.62, 8.56, 5.16, 6.02), sash(13.75, 14.5, 5.3, 6.35), sash(15.85, 16.6, 5.3, 6.35)];
const DOORS = [{ u0: 4.98, u1: 5.8, y0: 4.35, y1: 5.88, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, sill: false, step: false, deep: 0.12 }, { ...board, u0: 11.4, u1: 12.25, y0: 4.6, y1: 6.45 }];
function row(m, a, b) {
  const f = N, some = m.level > 0.5, fine = m.level > 1, here = (h) => h.u0 > a && h.u1 < b, panes = [...UP, ...LOW].filter(here), T = roof(0) - 0.06, top = [[a, T], [b, T]], first = a < 1, line = [[BACK, roof(BACK) - 0.06], [MID, R - 0.06], [0, T]];
  wallFace(m, f, { u0: a, u1: b, y0: FOOT, top, holes: some ? [...panes, ...DOORS.filter(here)] : [], stone: LIME, seed: first ? 11 : 12 });
  if (some) for (const h of panes) { paintedSash(m, f, h, 0, BLUE); if (fine) box(m, f, h.u0 - 0.05, h.u1 + 0.05, -0.02, 0.06, h.y0 - (h.y0 < 6 ? 0.2 : 0.12), h.y0 - 0.055, h.y0 < 6 ? BLUE : of('render', 0xd9d9d4)); }
  if (first && fine) { lettering(m, f, 'periglis cottage', { mid: 2.91, o: 0.064, y: 5.02, high: 0.062, wide: 0.86, look: gloss(0x14233c) }); for (const [p, q, c, d] of [[4.84, 4.96, 4.4, 6.0], [5.82, 5.94, 4.4, 6.0], [4.84, 5.94, 5.9, 6.02]]) box(m, f, p, q, -0.03, 0.07, c, d, BLUE); }
  wallFlank(m, f, first ? a : b, first ? -1 : 1, { o0: BACK, o1: 0, y0: FOOT, top: line, stone: LIME, seed: first ? 13 : 14 });
  wallRear(m, f, { u0: a, u1: b, o: BACK, y0: FOOT, top: [[a, roof(BACK) - 0.06], [b, roof(BACK) - 0.06]], holes: some ? (first ? [sash(2.2, 3.0, 6.95, 7.7)] : [sash(10.9, 11.7, 6.95, 7.7), sash(15.2, 16.0, 6.95, 7.7), { ...board, u0: 13.2, u1: 14.05, y0: 5.95, y1: 7.7 }]).map((h) => (h.bars ? { ...h, style: { split: [], grid: [3, 2] }, paint: BLUE } : h)) : [], look: of('render', 0xe4e5e2), seed: 15 });
  // the roof: brown-grey slates, a cement ridge; a blue board along the eave over a black gutter. Past the middle stack it lies a hand higher.
  const up = first ? 0 : 0.07, e = [a - (first ? 0.07 : 0), b + (first ? 0 : 0.14)], how = { u0: e[0], u1: e[1], kind: { thick: 0.02, ...SLATES }, wide: 0.27, gauge: 0.2, trough: false, fascia: BLUE, high: 0.12 };
  slatePitch(m, f, { ...how, top: [MID, R + up], foot: [0.18, roof(0.18) + up * 0.5], grown: lichen({ ridge: 0.3, all: 0.12, seed: 3 }), seed: first ? 21 : 24 }); slatePitch(m, f, { ...how, top: [MID, R + up], foot: [BACK - 0.2, roof(BACK - 0.2) + up * 0.5], grown: lichen({ ridge: 0.3, all: 0.16, seed: 5 }), seed: first ? 22 : 25, fascia: BLACK });
  ridge(m, f, e[0] + (first ? 1.05 : 0), e[1] - (first ? 0 : 0.95), MID, R + up + 0.06, K, CEMENT, { r: 0.1, long: 0.45 });
  const y = roof(0.18) - 0.1; if (m.level > 2) { gutter(m, f, ...e, 0.19, y, BLACK); gutter(m, f.back(0, 0), -e[1], -e[0], -BACK + 0.2, y, BLACK); } else if (some) m.box(f, ...e, 0.17, 0.28, y - 0.08, y, BLACK, { under: true }); m.pipe(f, first ? 0.07 : b - 0.1, 0.0, 4.4, y - 0.06, BLACK);
}
// A squat old stack gone over with lichen, its head drawn in with cement; the east one has a red pot under a black cowl.
function stack(m, [a, b], y0, y1, seed, pot) {
  oldStack(m, N, [a, b, MID - 0.36, MID + 0.36, y0 - 0.5, y1], { seed, courses: [0.5], tones: LICHENED }); if (m.level > 1) box(m, N, a - 0.07, b + 0.07, MID - 0.43, MID + 0.43, y0 - 0.12, y0 + 0.1, of('concrete', 0xa5a29a)); if (!pot) return;
  turnedPot(m, N, pot, MID, [[0.15, y1 - 0.03], [0.14, y1 + 0.02], [0.13, y1 + 0.2], [0.145, y1 + 0.21], [0.145, y1 + 0.25], [0.1, y1 + 0.25]], of('concrete', 0x9a4b34)); if (m.level > 0.5) turnedPot(m, N, pot, MID, [[0.1, y1 + 0.24], [0.1, y1 + 0.36], [0.24, y1 + 0.37], [0.23, y1 + 0.41], [0.02, y1 + 0.44]], gloss(0x2f2b29, 'black'));
}
function roofs(m) { if (m.level > 0.5) m.skylight(N, { u0: 5.1, u1: 5.68, mid: MID, ridge: R, o: 0.18, y: roof(0.18), from: 0.6, to: 0.77, sash: gloss(0xd8dad8) }); stack(m, [0.1, 1.02], R, 10.84, 3, 0.58); stack(m, [10.95, 11.78], R, 10.88, 5); }
function west(m) { stack(m, [L - 0.86, L + 0.0], R, 10.8, 9); const { g, s } = outward(N, L, 1); bargeLine(m, g, [[BACK - 0.22, roof(BACK - 0.22) + 0.02], [MID, R + 0.05], [0.2, roof(0.2) + 0.02]].map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]), 0.16, 0.22, BLUE); }

// The wing behind the east half, low and white, its ridge running back.
function wing(m) {
  const f = N, a = 5.2, b = 9.4, c = (a + b) / 2, o = -9.2, top = 8.5, k = 0.52, y = (u) => top - k * Math.abs(u - c), look = of('render', 0xe4e5e2), B = f.back(0, 0), some = m.level > 0.5;
  for (const [u, w] of [[a, -1], [b, 1]]) wallFlank(m, f, u, w, { o0: o, o1: BACK, y0: 4.6, top: y(a) - 0.05, look, holes: some ? [sash(-7.9, -7.0, 6.45, 7.2, { style: { split: [], grid: [3, 2] }, paint: BLUE })] : [] });
  m.wall(B, { u0: -b, u1: -a, o: -o, y0: 4.6, top: [[-b, y(b) - 0.05], [-c, top - 0.05], [-a, y(a) - 0.05]], look });
  for (const w of [-1, 1]) { const { g, s } = outward(f, c, w), p = Math.min(s * (o - 0.1), s * (BACK + 1.0)), q = Math.max(s * (o - 0.1), s * (BACK + 1.0)); slatePitch(m, g, { u0: p, u1: q, top: [0, top], foot: [2.25, top - k * 2.25], kind: { thick: 0.02, ...SLATES }, grown: lichen({ ridge: 0.2, all: 0.16, seed: 7 }), seed: 31 + w, fascia: BLACK, high: 0.12 }); }
  const { g, s } = outward(f, c, 1); ridge(m, g, Math.min(s * o, s * -4.6), Math.max(s * o, s * -4.6), 0, top + 0.06, k, CEMENT, { r: 0.09, long: 0.45 });
}

// The porch, and what stands and hangs in it: a brass bell, a glass fish, a blue moon, a green vase, a tall turquoise one, a sun on the wall, a dark lamp, a bit of wrought iron.
function porch(m) {
  const f = N; clearPorch(m, f, { u0: 3.69, u1: 7.0, out: 1.52, foot: 4.4, floor: 4.5, sill: 5.13, rail: 5.85, head: 6.54, lights: [7, 2], peak: 7.69, tip: [1.79, 6.5], boards: BLUE, deep: 0.2, door: -1, stone: TAWNY, lime: of('render', 0xc6c9c9), seed: 41 }); if (m.level > 1) for (const [a, b, y0, y1] of [[3.75, 4.84, 4.5, 6.53], [5.94, 6.94, 4.5, 6.53], [4.84, 5.94, 6.02, 6.53]]) box(m, f, a, b, -0.02, 0.045, y0, y1, of('render', 0xbfc3c4)); if (m.level < 3) return; // plastered inside, and greyer than the front, seen through its glass
  const TURQ = gloss(0x2f9aa8), VASE = gloss(0x1f8f45), BRASS = gloss(0xb59a5a, 'grey'), IRON = gloss(0x2b2a2a, 'black'), o = 1.3;
  turnedPot(m, f, 3.98, o, [[0.085, 5.87], [0.06, 5.91], [0.05, 6.0], [0.02, 6.04]], BRASS); m.mesh.bar(f.at(3.98, o, 6.03), f.at(3.98, o, 6.5), 0.006, IRON); turnedPot(m, f, 3.92, o - 0.06, [[0.06, 5.14], [0.07, 5.3], [0.05, 5.5]], TURQ); turnedPot(m, f, 6.7, o, [[0.05, 5.14], [0.055, 5.22], [0.03, 5.3], [0.05, 5.42]], VASE);
  eggLump(m, f, [4.56, o, 5.25], [0.07, 0.012, 0.045], TURQ); m.flat(f, [[4.62, o, 5.25], [4.68, o, 5.19], [4.68, o, 5.31]], [0, 1, 0], TURQ); for (let i = 0; i < 7; i++) { const t = 0.9 + i * 0.62, P = (r) => [5.38 + r * Math.cos(t), o, 5.25 + r * Math.sin(t)]; m.mesh.bar(f.at(...P(0.085)), f.at(5.38 + 0.085 * Math.cos(t + 0.62), o, 5.25 + 0.085 * Math.sin(t + 0.62)), 0.012, gloss(0x7d9cc4)); }
  turnedPot(m, f, 4.28, 0.1, [[0.09, 5.52], [0.1, 5.58], [0.05, 5.68]], IRON); for (let i = 0; i < 12; i++) { const t = (i * Math.PI) / 6; m.mesh.bar(f.at(4.89, 0.05, 6.27), f.at(4.89 + 0.15 * Math.cos(t), 0.05, 6.27 + 0.15 * Math.sin(t)), 0.012, of('concrete', 0xa9a6a0)); } for (const [p, q, r, s] of [[6.72, 5.72, 6.9, 5.9], [6.9, 5.9, 6.98, 5.72], [6.84, 5.84, 6.84, 5.6], [6.84, 5.6, 6.9, 5.55]]) m.mesh.bar(f.at(p, 0.7, q), f.at(r, 0.7, s), 0.01, IRON);
  turnedPot(m, f, 4.09, 1.535, [[0.065, 4.74], [0.065, 4.88]], of('concrete', 0x1e211f)); // the drain in the porch's wall
}

// The garden: a cabbage palm with long bare limbs, a great spiky yucca and a grey agave, echiums about to flower, dark and yellow aeoniums among bluebells, and the lattice gate past the corner.
const PALE = of('rubble', 0xa69d84), LIMBS = [[[0.38, 2.5, 4.2, 0.13], [0.5, 2.5, 5.6, 0.12], [0.62, 2.5, 6.7, 0.115], [0.63, 2.5, 7.6, 0.1], [0.64, 2.5, 8.5, 0.075]], [[0.64, 2.5, 6.75, 0.1], [1.0, 2.45, 7.2, 0.085], [1.3, 2.4, 7.9, 0.07], [1.62, 2.4, 8.6, 0.06], [1.75, 2.4, 9.1, 0.05], [1.76, 2.4, 9.6, 0.045], [1.96, 2.4, 10.3, 0.04], [2.05, 2.4, 10.9, 0.035]],
  [[0.64, 2.5, 8.35, 0.07], [0.35, 2.5, 8.75, 0.055], [0.22, 2.5, 9.15, 0.05], [0.18, 2.5, 9.8, 0.04]], [[0.64, 2.5, 8.4, 0.065], [0.74, 2.5, 9.0, 0.055], [0.62, 2.5, 9.6, 0.05], [0.52, 2.5, 10.3, 0.045], [0.5, 2.5, 10.8, 0.035]], [[0.68, 2.5, 8.3, 0.055], [1.05, 2.5, 8.75, 0.045], [1.22, 2.5, 9.2, 0.045], [1.3, 2.5, 9.6, 0.04], [1.18, 2.5, 10.2, 0.035], [1.1, 2.5, 10.9, 0.03]], [[0.95, 2.45, 7.15, 0.05], [0.96, 2.5, 7.7, 0.045], [1.0, 2.5, 8.35, 0.04]]];
const HEADS = [[0.63, 2.55, 7.75, 1.5], [1.0, 2.55, 8.35, 1.15], [0.66, 2.5, 8.75, 0.9], [0.17, 2.5, 9.85, 1.0], [0.5, 2.5, 10.85, 1.0], [1.1, 2.5, 10.95, 1.0], [2.06, 2.4, 10.95, 1.0]];
function garden(m) {
  const f = N, near = m.level > 2, fine = m.level > 1; if (m.level < 1) { m.mesh.bar(f.at(0.4, 2.5, 4.2), f.at(0.8, 2.5, 8.6), 0.2, PALE, 4); return; }
  for (const [i, l] of LIMBS.entries()) if (fine || i < 2) stem(m, l.map(([u, o, y, r]) => { const p = f.at(u, o, y); return [...p, r]; }), PALE, { sides: near ? 9 : 4, rough: near ? 0.1 : 0, seed: i }); set(m, f, HEADS.map(([u, o, y, s], i) => ['darkcrown', u, o, y, s, i * 1.7]));
  aloe(m, f, 2.4, 5.0, 4.42, 1.42, { leaves: 105, slim: 0.4, droop: 0.1, tones: [0x5b7650, 0x4c6644, 0x6b8660, 0x435a3d], tip: 0x6a6a46 }); aloe(m, f, 1.72, 7.0, 4.5, 1.15, { leaves: 20, slim: 1.15, droop: 0.2, tones: [0x8499a0, 0x748a92, 0x93a7ab, 0x6b8087], tip: 0x6f6a5a });
  tallEchium(m, f, 7.5, 3.6, 4.45, { bare: 5.35, top: 7.62, long: 0.72, tones: [0x4f7040, 0x3f5f35, 0x62834a, 0x55774a], leaves: 240, seed: 4 }); tallEchium(m, f, 7.0, 6.5, 4.42, { bare: 4.75, top: 6.35, long: 0.55, tones: [0x7a9a66, 0x6a8a58, 0x8cab78, 0x5c7d4c], leaves: 90, seed: 2 }); tallEchium(m, f, 7.55, 6.3, 4.42, { bare: 4.7, top: 6.0, long: 0.5, tones: [0x7a9a66, 0x6a8a58, 0x8cab78, 0x5c7d4c], leaves: 80, seed: 3 }); tallEchium(m, f, 6.1, 3.0, 4.45, { bare: 4.75, top: 5.45, long: 0.45, leaves: 90, seed: 7 });
  if (fine) { for (const [i, [u, o, y, s]] of GOLD.entries()) yellowAeonium(m, f, u, o, y, s, i + 1, [0xf2dc1e, 0xe2c816, 0xf8e84a, 0xd0b818, 0xb9b030]); seat(m, f, 7.58, 0.62, 4.42, { turn: -0.12, wide: 0.6, back: 0.98 }); stem(m, [[5.78, 7.5, 4.4, 0.02], [5.84, 7.5, 5.0, 0.017], [5.96, 7.5, 5.5, 0.014], [5.98, 7.5, 5.97, 0.018]].map(([u, o, y, r]) => [...f.at(u, o, y), r]), of('concrete', 0x8f8466)); }
  latticeGate(m, f, -1.38, -0.36, -0.6, 4.55, { high: 1.72, paint: gloss(0xbdbca8) }); if (fine) for (const [a, b, y] of [[-0.35, -0.24, 6.15], [-1.72, -1.4, 5.75]]) box(m, f, a, b, -0.66, -0.54, 4.3, y, BLUE); roughWall(m, f, [[-4.2, -0.8, 4.4, 5.75], [-1.74, -0.62, 4.4, 5.7]], { how: OLD, seed: 5 });
  grow(m, 'perigliscottage');
}
const GOLD = [[4.17, 3.6, 4.98, 0.3], [3.76, 3.3, 4.68, 0.26], [3.74, 5.6, 4.67, 0.2], [4.04, 5.9, 4.72, 0.28], [4.47, 5.6, 4.69, 0.22], [5.0, 6.2, 4.74, 0.3], [3.95, 6.5, 4.77, 0.34], [4.1, 6.8, 4.74, 0.34], [4.19, 7.0, 4.7, 0.3], [4.47, 6.9, 4.73, 0.26], [4.64, 6.9, 4.76, 0.28], [4.82, 6.8, 4.77, 0.26]];

export const PERIGLIS_COTTAGE = { 234155727: built((m) => row(m, 0, HALF), roofs, wing, porch, garden), 883613953: built((m) => row(m, HALF, L), west) };
