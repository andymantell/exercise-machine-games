// The old barns below Abbey Farm at New Grimsby, Tresco: Gadwall with Barn Flat over it (two storeys of granite under slates), the long low range of Wigeon, Teal and Sandpiper, and Heron, whose tall gable of pink stone looks over the lane.
// Read from P1245, P1217 and P1320 (Gadwall's front and its gable to the lane), P1317 (its other gable), P1311 and P1291 (the range), P1251 (Heron), P1216, P1292, P1252 and P1278 (all of it from the air), solved together with the laser survey (photo-tools/house).
// The map calls Heron "Barn Flat" and has the flat's own door nowhere: its name hangs on Gadwall's back wall. Frames: u along a front from its left end, o out from it, metres over mean sea; UP as in abbeyfarm.js.
// Judged: the range's back wall, Heron's far gable, the third window on Heron's far side, where one house of the range ends and the next begins.
import { PAINTS, carriageLamp, glazing, gutter, ridge, rolltiles } from '../kit.js';
import { Frame } from '../parts.js';
import { slated } from '../recipes.js';
import { HOUSE, LINTEL, UP, WHITE, hole, sash } from './abbeyfarm.js';
import { aroundGadwall, aroundHeron, aroundSandpiper, aroundTeal, aroundWigeon } from './barnsgarden.js';
import { bargeLine as barge, crest, slateSlope as slope } from '../kit/roofs.js';
import { built as by, hexes, of } from '../kit/basics.js';
import { lettering } from '../kit/lettering.js';
import { wallFace as face, wallFlank as flank, wallRear as rear } from '../kit/walls.js';

export const G = new Frame(-1048.69, -4825.97, 0.8976, 0.4408), T = new Frame(-1033.24, -4826.2, 0.4557, -0.8901), H = new Frame(-1012.35, -4839.16, 0.4552, -0.8904);
const BLACK = of('render', 0x2a2b2d), SLATE = of('slate', 0x33373c), LETTERS = of('render', 0xe6e6e1), VERGE = of('concrete', 0x9b938a), CEMENT = of('concrete', 0x9a7a45), CREST = of('concrete', 0x86603c), STEEL = of('render', 0xb4babd), PEBBLE = of('render', 0xa39a90), LEAD = of('concrete', 0x7d8186), SILVER = of('boards', 0x9a9182), SOFFIT = of('boards', 0x35443a), BRICK = of('concrete', 0x8a4a38);
const TILES = { tones: hexes([0x5c3a31, 0x52342c, 0x643f35, 0x4c302a, 0x6a4539, 0x59372f, 0x6d4a3c]), far: of('pantile', 0x5a3a31) }, OLDTILES = { tones: hexes([0x50372e, 0x472f28, 0x593c32, 0x634234, 0x402d27, 0x5e4230, 0x4d352c, 0x554029]), far: of('pantile', 0x50372d) };
const BARN = { ...HOUSE, tones: hexes([0x786b5d, 0x6a5e51, 0x857868, 0x776551, 0x60574d, 0x7e6f5d, 0x8e8475, 0x69594a, 0x756d62]), look: of('coursed', 0x7a6d5e), high: [0.12, 0.27], long: [0.16, 0.6], split: 0.62 }, BLOCKS = { ...BARN, high: [0.24, 0.4], long: [0.28, 0.85], split: 0.45 };
const FIELD = { ...HOUSE, tones: hexes([0xa09689, 0x948a7d, 0xaba195, 0x8d8275, 0x9f9180, 0xb0a79b]), look: of('coursed', 0xa0968a), high: [0.2, 0.38], long: [0.22, 0.72], split: 0.5 }, BUFF = { ...HOUSE, tones: hexes([0xb09a80, 0xa58f77, 0xbba68d, 0xa98a6b, 0xb59c86, 0x9d8970, 0xb8a794, 0xa67f5e]), look: of('coursed', 0xad9880), high: [0.14, 0.34], long: [0.18, 0.66], split: 0.55 };
const GREEN = { ...PAINTS.white, color: of('render', 0x35603c).color }, F0 = 3.0;

// A sheet of glass in a white frame, and a cross rail where there is one.
const lit = (u0, u1, y0, y1, more) => hole(u0, u1, y0, y1, { style: 'one', make: 'casement', frame: 0.085, deep: 0.1, ledge: true, ...more });
const pair = (u0, u1, y0, y1, at = 0.5, more) => lit(u0, u1, y0, y1, { style: { split: [at] }, ledge: false, deep: 0.05, frame: 0.1, ...more });
const rail = (m, g, o, u0, u1, y, high = 0.09) => { if (m.level > 1) m.box(g, u0 + 0.04, u1 - 0.04, o - 0.02, o + 0.02, y + UP - high / 2, y + UP + high / 2, WHITE, { under: true }); };
// What a white plastic window stands on.
const sill = (m, g, o, u0, u1, y) => { if (m.level > 1) m.box(g, u0 - 0.06, u1 + 0.06, o - 0.06, o + 0.07, y + UP - 0.07, y + UP, WHITE, { under: true }); };
const plate = (m, g, o, u, y, name, wide, high = 0.085) => { if (m.level < 2) return; const w = wide / 2 + 0.05; m.box(g, u - w, u + w, o, o + 0.03, y + UP - high, y + UP + high, SLATE, { under: true }); if (m.level > 2) lettering(m, g, name, { mid: u, o: o + 0.033, y: y + UP - 0.032, high: 0.064, wide, look: LETTERS }); };
// A bird on a small white tile, as the range's houses have by their doors.
const tile = (m, g, o, u, y) => { if (m.level < 2) return; m.box(g, u - 0.085, u + 0.085, o, o + 0.02, y + UP - 0.085, y + UP + 0.085, LETTERS, { under: true }); if (m.level > 2) { m.flat(g, [[u - 0.05, o + 0.022, y + UP - 0.005], [u + 0.005, o + 0.022, y + UP - 0.03], [u + 0.05, o + 0.022, y + UP + 0.005], [u + 0.01, o + 0.022, y + UP + 0.012]], [0, 1, 0], SLATE); m.flat(g, [[u + 0.005, o + 0.022, y + UP], [u + 0.06, o + 0.022, y + UP + 0.045], [u + 0.03, o + 0.022, y + UP + 0.005]], [0, 1, 0], SLATE); } };
const stem = (m, f, u, o, y0, y1, r, look, cap) => { if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), n = m.level > 2 ? 12 : 6; m.mesh.lathe({ x, z, sides: n, rings: [[r, y0], [r, y1], ...(cap ? [[r * 0.6, y1 + 0.02], [r * 0.6, y1 + 0.07], [r * 1.7, y1 + 0.08], [0.02, y1 + 0.16]] : [[0.01, y1]])], ...look }); };

// --- Gadwall, and Barn Flat upstairs
const L = 15.15, BG = -6.92, GR = [-3.48, 10.3 + UP], GF = [0.15, 8.14 + UP], GB = [BG - 0.15, 7.98 + UP], under = (o) => { const [e, y] = o > GR[0] ? GF : GB; return GR[1] - ((GR[1] - y) * (o - GR[0])) / (e - GR[0]) - 0.05; };
const GREYS = { slate: [0x46494d, 0x4e5155, 0x3f4246, 0x575a5c, 0x454648], growth: [0x66624f, 0x6f6a58] };
function gadwall(m) {
  const f = G, fine = m.level > 1, near = m.level > 2, line = (o) => [[0, under(o)], [L, under(o)]];
  const up = [[4.84, 5.81, 7.0], [9.03, 10.0, 7.01], [11.76, 12.52, 6.74], [13.03, 13.79, 6.74]].map(([a, b, y]) => sash(a, b, y, 8.03, { head: false, deep: 0.08, frame: 0.085 }));
  face(m, f, { u0: 0, u1: 11.0, y0: F0, top: [[0, under(0)], [11.0, under(0)]], stone: BARN, seed: 301, holes: [lit(1.55, 2.4, 3.5, 5.45, { ledge: false }), lit(2.44, 3.15, 4.5, 5.45), lit(4.75, 5.65, 4.35, 5.45), lit(7.6, 8.55, 3.95, 5.45), lit(9.5, 10.25, 4.0, 5.45), up[0], up[1]] });
  face(m, f, { u0: 11.0, u1: L, y0: F0, top: [[11.0, under(0)], [L, under(0)]], stone: BLOCKS, seed: 303, holes: [lit(11.8, 12.6, 3.53, 5.53, { ledge: false }), lit(12.64, 13.78, 3.53, 5.53, { ledge: false }), up[2], up[3]] });
  rail(m, f, -0.06, 11.8, 12.6, 4.2); rail(m, f, -0.06, 12.64, 13.78, 4.2); if (fine) { m.box(f, 11.6, 13.96, -0.05, 0.02, 5.55 + UP, 6.0 + UP, LINTEL, { under: true }); m.box(f, 7.35, 8.8, -0.05, 0.016, 5.47 + UP, 5.77 + UP, LINTEL, { under: true }); m.box(f, 1.3, 3.4, -0.05, 0.016, 5.47 + UP, 5.75 + UP, LINTEL, { under: true }); m.box(f, 11.75, 13.83, -0.02, 0.1, 3.42 + UP, 3.52 + UP, SLATE, { under: true });
    for (const u of [6.45, 6.82]) m.box(f, u - 0.14, u + 0.14, 0, 0.012, 5.78 + UP, 5.92 + UP, BRICK, { under: true }); for (const [u, y] of [[7.03, 7.55], [7.2, 6.86]]) m.mesh.lathe({ x: f.at(u, -0.06, 0)[0], z: f.at(u, -0.06, 0)[2], sides: 8, rings: [[0.01, y + UP - 0.1], [0.09, y + UP - 0.05], [0.1, y + UP + 0.03], [0.01, y + UP + 0.09]], ...of('render', 0xcfccc4) }); } // two stones limewashed
  tile(m, f, 0, 11.27, 5.0); if (near) carriageLamp(m, f, 11.22, 0, 5.4 + UP, 0.13); if (fine) { m.mesh.lathe({ x: f.at(3.28, 0.1, 0)[0], z: f.at(3.28, 0.1, 0)[2], sides: 10, rings: [[0.02, 5.5 + UP], [0.11, 5.55 + UP], [0.12, 5.66 + UP], [0.02, 5.72 + UP]], ...WHITE }); m.pipe(f, 14.95, 0, F0 + 0.5, GF[1] - 0.1, BLACK); }
  // behind: the flat's own door under a white board, its two slit windows, the range's roof run in between them
  const back = [hole(1.3, 2.05, 6.13, 7.84, { style: 'door', leaf: 'farm', frame: WHITE, deep: 0.1, step: false, plain: true }), lit(5.15, 6.2, 7.5, 7.88, { frame: 0.07 }), lit(9.15, 10.3, 7.55, 7.9, { frame: 0.07 })], W = rear(m, f, { u0: 0, u1: L, o: BG, y0: F0, top: line(BG), stone: BARN, seed: 305, holes: back });
  if (fine) { m.box(W, -2.3, -1.15, -BG, -BG + 0.05, 7.86 + UP, 7.99 + UP, WHITE, { under: true }); m.pipe(W, -14.8, -BG, F0 + 0.5, GB[1] - 0.1, BLACK); plate(m, W, -BG, -0.78, 7.33, 'barn flat', 0.4);
    { const o = -BG + 0.09; for (const [p, q] of [[[o, 5.6], [o, 7.85]], [[o, 7.85], [o + 0.22, 8.02]], [[o + 0.22, 8.02], [o + 0.22, 8.8]]]) m.mesh.bar(W.at(-3.08, p[0], p[1] + UP), W.at(-3.08, q[0], q[1] + UP), 0.055, WHITE, near ? 10 : 5); m.box(W, -2.62, -2.45, -BG, -BG + 0.16, 7.72 + UP, 7.84 + UP, BLACK, { under: true }); } }
  const T0 = [[BG, under(BG)], [GR[0], under(GR[0])], [0, under(0)]];
  { const { g, s } = flank(m, f, 0, -1, { o0: BG, o1: 0, y0: F0, top: T0, stone: BLOCKS, seed: 307, holes: [sash(-4.2, -2.83, 7.01, 8.23, { style: { split: [], grid: [3, 2] }, deep: 0.1, frame: 0.1, head: false })] }); // the gable to the lane, its great lintel over a sash with rounded shoulders
    if (fine) { const P = (o) => s * o; m.box(g, Math.min(P(-4.42), P(-2.6)), Math.max(P(-4.42), P(-2.6)), -0.05, 0.02, 8.26 + UP, 8.6 + UP, LINTEL, { under: true }); for (const [o, d] of [[-4.2, 1], [-2.83, -1]]) { m.flat(g, [[P(o), 0.004, 8.23 + UP], [P(o + 0.16 * d), 0.004, 8.23 + UP], [P(o), 0.004, 7.97 + UP]], [0, 1, 0], BLOCKS.look); m.mesh.bar(g.at(P(o + 0.19 * d), -0.06, 8.21 + UP), g.at(P(o + 0.04 * d), -0.06, 7.95 + UP), 0.05, WHITE, 5); }
      m.box(g, P(-3.18) - 0.07, P(-3.18) + 0.07, 0.02, 0.17, 9.86 + UP, 10.06 + UP, WHITE, { under: true }); m.mesh.bar(g.at(P(-3.18), 0.05, 9.7 + UP), g.at(P(-3.18), 0.05, 9.9 + UP), 0.02, WHITE, 5); for (const [o, y] of [[-4.35, 7.97], [-2.68, 7.97], [-4.45, 6.35], [-2.75, 6.3]]) m.mesh.bar(g.at(P(o), -0.02, y + UP), g.at(P(o), 0.14, y + UP), 0.025, of('concrete', 0x4a3226), 5); } // iron hooks left of its shutters
    barge(m, g, [[P2(s, GB[0]), GB[1] - 0.03], [s * GR[0], GR[1] - 0.03], [P2(s, GF[0]), GF[1] - 0.03]].sort((p, q) => p[0] - q[0]), 0.05, 0.17, VERGE); }
  // the gable to the sea: slates hung under the roof, glass doors on to a balcony and below it
  { const { g, s } = flank(m, f, L, 1, { o0: BG, o1: 0, y0: F0, top: T0, stone: BLOCKS, seed: 309, holes: [lit(-3.74, -2.8, 3.61, 5.01), pair(-3.66, -2.5, 5.98, 7.94, 0.5, { deep: 0.1 })] }), y0 = 7.97 + UP, cut = (o) => Math.max(y0, under(o));
    if (fine) slated(m, g, { left: (v) => { const y = GR[1] - 0.06 - v; return Math.min(s * atHeight(y, 0), s * atHeight(y, 1)); }, right: (v) => { const y = GR[1] - 0.06 - v; return Math.max(s * atHeight(y, 0), s * atHeight(y, 1)); }, top: [0.03, GR[1] - 0.06], foot: [0.06, y0], wide: 0.48, gauge: 0.28, slate: [0x85837e, 0x7b7a76, 0x908e88, 0x74736f], growth: [0x8d897c, 0x99948a], grown: () => 0.05, seed: 311 });
    else m.wall(g, { u0: Math.min(0, s * BG), u1: Math.max(0, s * BG), o: 0.03, y0, top: [[s * BG, cut(BG)], [s * GR[0], under(GR[0])], [0, cut(0)]].sort((p, q) => p[0] - q[0]), look: of('slate', 0x807e79) });
    if (fine) m.box(g, Math.min(0, s * BG) + 0.02, Math.max(0, s * BG) - 0.02, 0, 0.07, y0 - 0.05, y0, LEAD, { under: true }); barge(m, g, [[P2(s, GB[0]), GB[1] - 0.03], [s * GR[0], GR[1] - 0.03], [P2(s, GF[0]), GF[1] - 0.03]].sort((p, q) => p[0] - q[0]), 0.06, 0.1, VERGE); balcony(m, g, s); }
  for (const [i, foot] of [GF, GB].entries()) slope(m, f, { top: GR, foot, left: () => -0.07, right: () => L + 0.07, kind: GREYS, seed: 313 + i, wide: 0.3, gauge: 0.2 }); if (fine) m.skylight(f, { u0: 5.95, u1: 6.1, mid: GR[0], ridge: GR[1], o: GF[0], y: GF[1], from: 0.22, to: 0.27 });
  crest(m, f, [-0.07, GR[0], GR[1] + 0.03], [5, GR[0], GR[1] + 0.03], of('concrete', 0x86683a)); crest(m, f, [5, GR[0], GR[1] + 0.03], [L + 0.07, GR[0], GR[1] + 0.03], of('concrete', 0x5d5348));
  { const y = GR[1] - ((GR[1] - GB[1]) * (GR[0] + 6.0)) / (GR[0] - GB[0]); stem(m, f, 14.1, -6.0, y - 0.1, y + 0.25, 0.14, LEAD); stem(m, f, 14.1, -6.0, y + 0.2, 10.5 + UP, 0.09, STEEL, true); }
}
const P2 = (s, o) => s * o, atHeight = (y, front) => { const [e, v] = front ? GF : GB; return Math.max(BG, Math.min(0, GR[0] + ((e - GR[0]) * (GR[1] - 0.05 - y)) / (GR[1] - v))); };
function balcony(m, g, s) {
  if (m.level < 1) return; const fine = m.level > 1, a = Math.min(s * -4.5, s * -2.27), b = Math.max(s * -4.5, s * -2.27), y = 5.96 + UP, D = 0.92; m.box(g, a, b, 0, D, y - 0.05, y, SILVER, { under: true }); m.box(g, a, b, D - 0.07, D, y - 0.22, y - 0.04, SILVER, { under: true }); for (const u of [a + 0.06, b - 0.06]) m.box(g, u - 0.06, u + 0.06, D - 0.15, D - 0.03, F0 + 0.2, y - 0.2, SILVER, { back: true }); if (!fine) { m.box(g, a, b, D - 0.04, D - 0.02, y + 0.95, y + 1.02, SILVER); return; }
  for (const [u, d] of [[a + 0.06, 1], [b - 0.06, -1]]) { const line = [[0, 0.62], [0.12, 0.42], [0.3, 0.2], [0.55, 0.04]]; for (let i = 1; i < 4; i++) m.mesh.bar(g.at(u + d * line[i - 1][0], D - 0.09, y - 0.22 - line[i - 1][1]), g.at(u + d * line[i][0], D - 0.09, y - 0.22 - line[i][1]), 0.045, SILVER, 5); m.box(g, u - 0.04, u + 0.04, 0, D, y - 0.2, y - 0.05, SILVER, { under: true }); }
  const bars = (p, q) => { const n = Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.11), P = (k, h) => g.at(p[0] + ((q[0] - p[0]) * k) / n, p[1] + ((q[1] - p[1]) * k) / n, y + h); m.mesh.bar(P(0, 1.02), P(n, 1.02), 0.03, SILVER, 5); m.mesh.bar(P(0, 0.08), P(n, 0.08), 0.022, SILVER, 4); for (let k = 0; k <= n; k++) m.mesh.bar(P(k, 0.08), P(k, 1.02), k % n ? 0.011 : 0.03, SILVER, 4); };
  bars([a + 0.04, D - 0.04], [b - 0.04, D - 0.04]); bars([a + 0.04, 0.03], [a + 0.04, D - 0.04]); bars([b - 0.04, 0.03], [b - 0.04, D - 0.04]);
  if (m.level > 2) { const u = a + 0.62, W = of('boards', 0xa3988a), [x, , z] = g.at(u, 0.5, 0); m.mesh.lathe({ x, z, sides: 14, rings: [[0.01, y + 0.68], [0.27, y + 0.68], [0.27, y + 0.71], [0.01, y + 0.71]], ...W }); for (const k of [-1, 1]) m.mesh.bar(g.at(u - 0.2 * k, 0.5, y), g.at(u + 0.2 * k, 0.5, y + 0.68), 0.016, W, 4); m.box(g, u + 0.5, u + 0.88, 0.32, 0.7, y + 0.42, y + 0.45, W, { back: true, under: true }); m.box(g, u + 0.86, u + 0.9, 0.32, 0.7, y + 0.5, y + 0.86, W, { back: true }); for (const o of [0.34, 0.68]) { m.mesh.bar(g.at(u + 0.5, o, y), g.at(u + 0.9, o, y + 0.86), 0.014, W, 4); m.mesh.bar(g.at(u + 0.88, o, y), g.at(u + 0.5, o, y + 0.43), 0.014, W, 4); } }
}

// --- The range: Wigeon, Teal, Sandpiper
const TR = 7.7 + UP, TO = -5.81, K = 0.4, TB = -9.45, TW = -0.17, PW = -2.87, HO = -0.66, hy = (o) => TR - K * Math.abs(o - TO), P0 = 12.28, P1 = 14.88;
const HR = 9.06 + UP, HC = 3.56, HK = 0.81, HX = 21.05, HW = 7.16, HB = -22.2, HE = HR - HK * (HC + 0.3); // Heron's: its ridge, where it stands in the range's own frame, its width, length and eaves
const meets = (y) => (y < HE ? HX + 0.05 : Math.min(HX + HC, HX + HC - (HR - y) / HK) + 0.12); // where the range's tiles run under Heron's
function tiles(m, a, b, o, { last, seed, lights = [] }) {
  const f = T, y = hy(o), long = Math.hypot(o - TO, y - TR), n = Math.round(long / 0.33), to = last ? (j) => meets(TR - ((TR - y) * (n - j - 0.5)) / n) : () => b, end = last ? HX + HC : b;
  rolltiles(m, f, { u0: a, u1: end, mid: TO, ridge: TR, o, y, wide: 0.3, rolls: 2, high: 0.04, courses: n, ...TILES, seed, to, skip: (j, i) => { const w = (end - a) / Math.max(1, Math.round((end - a) / 0.3)), u = a + (i + 0.5) * w, k = 1 - (j + 0.5) / n; return lights.some((l) => u > l[0] + 0.1 && u < l[1] - 0.1 && k > l[2] + 0.03 && k < l[3] - 0.03); } });
  for (const [u0, u1, from, to2] of lights) if (m.level > 1) m.skylight(f, { u0, u1, mid: TO, ridge: TR, o, y, from, to: to2 }); else if (m.level > 0.5) { const P = (k) => [TO + (o - TO) * k, TR + (y - TR) * k + 0.07]; m.flat(f, [[u0, ...P(from)], [u1, ...P(from)], [u1, ...P(to2)], [u0, ...P(to2)]], [0, Math.sign(o - TO), 2], of('render', 0x8a9aa6)); }
  const e = last ? HX : b; m.box(f, a, e, Math.min(o - Math.sign(o - TO) * 0.06, o - Math.sign(o - TO) * 0.02), Math.max(o - Math.sign(o - TO) * 0.06, o - Math.sign(o - TO) * 0.02), y - 0.28, y - 0.02, GREEN, { under: true, back: true }); if (m.level > 2) gutter(m, f, a + 0.02, e - 0.02, o, y - 0.03, BLACK, Math.sign(o - TO));
}
const cap = (m, a, b) => { if (m.level > 2) ridge(m, T, a, b, TO, TR + 0.11, K, CREST, { r: 0.12, long: 0.42 }); else if (m.level > 1) m.box(T, a, b, TO - 0.11, TO + 0.11, TR, TR + 0.1, CREST); };
const behind = (m, a, b, seed) => rear(m, T, { u0: a, u1: b, o: TB + 0.2, y0: F0, top: [[a, hy(TB + 0.2) - 0.05], [b, hy(TB + 0.2) - 0.05]], stone: FIELD, seed });
const front = (m, a, b, holes, seed, wall = { stone: FIELD }) => { face(m, T, { u0: a, u1: b, o: TW, y0: F0, top: [[a, hy(TW) - 0.06], [b, hy(TW) - 0.06]], holes, seed, ...wall }); for (const h of holes) if (!h.ledge && h.y0 > 3.8) sill(m, T, TW, h.u0, h.u1, h.y0 - UP); };
function wigeon(m) {
  front(m, 0, 5.9, [pair(1.1, 2.78, 3.87, 5.1), pair(4.36, 5.45, 3.5, 5.1, 0.34)], 321); behind(m, 0, 5.9, 323); tiles(m, 0, 5.9, 0, { seed: 325, lights: [[1.15, 2.05, 0.05, 0.31], [4.75, 5.15, 0.15, 0.27]] }); tiles(m, 0, 5.9, TB, { seed: 327, lights: [[3.0, 3.87, 0.22, 0.73]] }); cap(m, 0, 5.9); tile(m, T, TW, 4.12, 4.74); stem(m, T, 5.35, TO - 0.15, TR, 8.66 + UP, 0.05, STEEL);
  if (m.level > 1) for (const o of [0, TB]) { const y = hy(o), d = Math.sign(o - TO); m.flat(T, [[0.0, TO, TR + 0.3], [0.0, o, y + 0.3], [0.16, o, y + 0.06], [0.16, TO, TR + 0.06]], [1, 0, 0.8], of('concrete', 0x55585b)); void d; } // lead where the roof meets Gadwall's wall
}
function teal(m) {
  front(m, 5.9, P0, [pair(6.95, 8.65, 3.74, 5.1), lit(9.9, 10.78, 3.6, 5.1, { ledge: false, deep: 0.05 })], 331); tiles(m, 5.9, P0, 0, { seed: 335, lights: [[6.95, 7.95, 0.13, 0.33], [11.3, 12.27, 0.13, 0.33]] }); tiles(m, 5.9, P1, TB, { seed: 337, lights: [[10.35, 11.05, 0.45, 0.7]] }); cap(m, 5.9, P1); behind(m, 5.9, P1, 333);
  // the open porch the two share: the roof cut back over it, pebbles on its back wall, two doors of glass
  tiles(m, P0, P1, HO, { seed: 339 }); face(m, T, { u0: P0, u1: P1, o: PW, y0: F0, top: [[P0, hy(PW) - 0.1], [P1, hy(PW) - 0.1]], look: of('render', 0x8c847b), holes: [[12.52, 13.32], [13.8, 14.61]].map(([a, b]) => lit(a, b, 3.43, 5.44, { ledge: false, deep: 0.04, frame: 0.1 })) }); rail(m, T, PW + 0.02, 12.52, 13.32, 4.03, 0.11); rail(m, T, PW + 0.02, 13.8, 14.61, 4.03, 0.11); tile(m, T, PW, 14.84 - 0.1, 4.88);
  const line = [[PW, hy(PW) - 0.1], [TW, hy(TW) - 0.06]]; flank(m, T, P0, 1, { o0: PW, o1: TW, y0: F0, top: line, stone: FIELD, seed: 341 }); flank(m, T, P1, -1, { o0: PW, o1: TW, y0: F0, top: line, stone: FIELD, seed: 343 }); m.flat(T, [[P0, PW, hy(PW) - 0.1], [P1, PW, hy(PW) - 0.1], [P1, 0, hy(0) - 0.1], [P0, 0, hy(0) - 0.1]].map(([u, o, y]) => [u, Math.min(o, HO), o ? y : hy(HO) - 0.1]), [0, 0, -1], of('boards', 0x3a3631));
  for (const [u, w] of [[P0, 1], [P1, -1]]) { m.flat(T, [[u, HO, hy(HO) - 0.3], [u, 0, hy(0) - 0.28], [u, 0, hy(0)], [u, HO, hy(HO)]], [w, 0, 0], GREEN); } if (m.level > 1) { m.pipe(T, P0 - 0.1, TW, F0 + 0.5, hy(0) - 0.1, BLACK); for (const u of [12.93, 14.22]) m.mesh.bar(T.at(u, PW + 0.12, 5.45 + UP), T.at(u, PW + 0.12, 5.62 + UP), 0.035, of('render', 0xd8d6cf), 6); }
}
function sandpiper(m) {
  front(m, P1, 15.35, [], 351); front(m, 15.35, HX, [pair(17.28, 19.0, 3.77, 5.1)], 353, { look: PEBBLE }); behind(m, P1, HX, 355); tiles(m, P1, HX, 0, { last: true, seed: 357, lights: [[15.0, 16.0, 0.13, 0.33], [18.4, 19.4, 0.13, 0.33]] }); tiles(m, P1, HX, TB, { last: true, seed: 359 }); cap(m, P1, HX + HC - (HR - TR) / HK + 0.05);
  m.box(T, P1, 15.38, TW, 0.28, F0, 4.95 + UP, FIELD.look, { under: true }); if (m.level > 1) m.box(T, P1 - 0.05, 15.48, TW, 0.34, 4.95 + UP, 5.05 + UP, LINTEL, { under: true }); // a short buttress with a slab on it
}

// --- Heron
function heron(m) {
  const f = H, fine = m.level > 1, near = m.level > 2, y = (u) => HR - HK * Math.abs(u - HC) - 0.07, w = f.across(HC, 0, 1), END = -HB, A = -0.3, B = HW + 0.3, T3 = [[0, y(0)], [HC, y(HC)], [HW, y(HW)]];
  face(m, f, { u0: 0, u1: HW, y0: F0, top: T3, stone: BUFF, seed: 361, holes: [lit(0.25, 1.27, 4.06, 5.37), lit(2.32, 3.38, 6.35, 7.5, { frame: 0.09 }), lit(3.81, 4.83, 3.66, 5.42, { ledge: false, frame: 0.12 })] });
  glazing(m, f, 0.07, { u0: 2.32, u1: 3.38, y0: 7.5 + UP, top: [[2.32, 7.69 + UP], [3.38, 8.5 + UP]], look: WHITE, w: 0.09 }); // the raking light over it, cut to the roof
  if (fine) { m.box(f, 2.25, 3.45, -0.02, 0.09, 6.27 + UP, 6.35 + UP, SLATE, { under: true }); m.box(f, 6.62, 6.82, 0, 0.012, 5.94 + UP, 6.06 + UP, BRICK, { under: true }); m.box(f, 3.7, 5.05, 0, 0.55, F0, 3.62 + UP, of('concrete', 0x9a9388), { under: true }); m.box(f, 3.95, 4.7, 0.08, 0.5, 3.62 + UP, 3.635 + UP, of('render', 0x2c2c2e)); plate(m, f, 0, 3.56, 4.97, 'heron', 0.25); }
  // the long sides, as far as the lower roofs on either hand
  const X = T.at(0, TW, 0), nx = (X[0] - f.x) * f.n[0] + (X[2] - f.z) * f.n[1], L1 = nx - 0.05, L2 = -15.62;
  const N = flank(m, f, 0, -1, { o0: L1, o1: 0, y0: F0, top: y(0), stone: FIELD, seed: 363, holes: [pair(-7.05, -5.7, 3.6, 5.33, 0.5, { deep: 0.08 })] }); const S = flank(m, f, HW, 1, { o0: L2, o1: 0, y0: F0, top: y(HW), stone: FIELD, seed: 365, holes: [lit(-7.7, -6.65, 5.05, 5.85), lit(-5.65, -4.55, 5.05, 5.85), lit(-3.8, -2.7, 5.05, 5.85 - 0.02)].map((h) => ({ ...h, y0: h.y0 - 0.25, y1: h.y1 - 0.2 })) });
  if (fine) { m.pipe(N.g, N.s * -7.4, 0, F0 + 0.5, HE - 0.1, BLACK); m.pipe(S.g, S.s * -11.2, 0, F0 + 0.5, HE - 0.1, BLACK); m.box(S.g, Math.min(S.s * -11.9, S.s * -11.1), Math.max(S.s * -11.9, S.s * -11.1), 0, 0.03, 3.5, 5.65 + UP, GREEN, { under: true }); for (const [o, v] of [[-9.55, 5.72], [-10.45, 5.35]]) m.box(N.g, N.s * o - 0.1, N.s * o + 0.1, 0, 0.03, v + UP - 0.08, v + UP + 0.06, LETTERS, { under: true }); }
  rear(m, f, { u0: 0, u1: HW, o: HB + 0.1, y0: F0, top: T3, stone: FIELD, seed: 367 }); // not seen in any photograph
  for (const [i, e] of [A - HC, B - HC].entries()) {
    const d = Math.sign(e), long = Math.hypot(e, HR - HE), n = Math.round(long / 0.33), L0 = -0.14, U = END + 0.12, N2 = Math.round((U - L0) / 0.3), wd = (U - L0) / N2, lights = i ? [[5.2, 6.3, 0.35, 0.64], [8.85, 9.9, 0.35, 0.64], [12.75, 13.85, 0.35, 0.64]] : [[6.0, 7.08, 0.4, 0.64], [9.52, 10.6, 0.4, 0.64], [13.17, 14.25, 0.4, 0.64]];
    // tiles that lie under the lower roofs are not laid
    const hid = (u, v) => (i ? u > 15.3 && v < 8.3 + UP - 0.661 * Math.abs(u - 15.55 - 3.43) - 0.15 : u > -nx && v < TR - K * Math.abs(u + nx + TW - (-TO)) - 0.15);
    rolltiles(m, w, { u0: L0, u1: U, mid: 0, ridge: HR, o: e, y: HE, wide: 0.3, rolls: 2, high: 0.04, courses: n, ...OLDTILES, seed: 371 + i, skip: (j, k) => { const u = L0 + (k + 0.5) * wd, t = 1 - (j + 0.5) / n; return hid(u, HR - (HR - HE) * t) || lights.some((l) => u > l[0] + 0.1 && u < l[1] - 0.1 && t > l[2] + 0.03 && t < l[3] - 0.03); } });
    for (const [u0, u1, from, to] of lights) if (fine) m.skylight(w, { u0, u1, mid: 0, ridge: HR, o: e, y: HE, from, to }); else if (m.level > 0.5) { const P = (k) => [e * k, HR + (HE - HR) * k + 0.07]; m.flat(w, [[u0, ...P(from)], [u1, ...P(from)], [u1, ...P(to)], [u0, ...P(to)]], [0, d, 1], of('render', 0x8a9aa6)); }
    const far = i ? 15.4 : -nx; m.box(w, L0 + 0.05, far, Math.min(e - d * 0.06, e - d * 0.02), Math.max(e - d * 0.06, e - d * 0.02), HE - 0.27, HE - 0.02, GREEN, { under: true, back: true }); if (near) gutter(m, w, L0 + 0.05, far, e, HE - 0.03, BLACK, d);
    m.flat(w, [[L0, 0, HR - 0.05], [0.1, 0, HR - 0.05], [0.1, e, HE - 0.05], [L0, e, HE - 0.05]], [0, 0, -1], SOFFIT);
  }
  const rake = [[A, HE - 0.05], [HC, HR - 0.05], [B, HE - 0.05]]; barge(m, f, rake, 0.1, 0.24, GREEN); if (fine) for (let i = 1; i < 3; i++) { const [p, q] = [rake[i - 1], rake[i]]; m.flat(f, [[p[0], 0.15, p[1] - 0.03], [q[0], 0.15, q[1] - 0.03], [q[0], 0.15, q[1] + 0.1], [p[0], 0.15, p[1] + 0.1]], [0, 1, 0], CEMENT); m.flat(f, [[p[0], 0.15, p[1] + 0.1], [q[0], 0.15, q[1] + 0.1], [q[0], 0.02, q[1] + 0.1], [p[0], 0.02, p[1] + 0.1]], [0, 0.2, 1], CEMENT); }
  if (near) ridge(m, w, -0.14, END + 0.1, 0, HR + 0.12, 0.8, CEMENT, { r: 0.13, long: 0.42 }); else if (fine) m.box(w, -0.14, END + 0.1, -0.12, 0.12, HR, HR + 0.1, CEMENT);
}

export const BARNS = {
  493955257: by(gadwall, aroundGadwall),
  493955256: by(wigeon, aroundWigeon),
  493955255: by(teal, aroundTeal),
  493955254: by(sandpiper, aroundSandpiper),
  493955253: by(heron, aroundHeron),
};

