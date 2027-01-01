// The granite row at the top of Hugh Street, Hugh Town, where the lane turns down to the quay: Quay House with a shop bay and a terrace before it (OpenStreetMap 992434296), Buckingham House with the
// yellow door (992434294) and R. Douglas's shop (992434295), the last two under one front and one roof line. Read from P119, P1691, P212, P218, P194, P195, P227 and P313: eight cameras solved together with the
// laser survey, all within two pixels. The shops are as in the photographs of about 2010: "calico jack" and "R. Douglas", its green blinds rolled up (P119; P212 has them out).
// Not in any photograph, so judged: the backs, plain and white as the little of them in P1426 is, their heights the survey's. Left out: goods and price cards in the windows, cars, people, the racks of bags by the door.
// u runs along the fronts from the lane's corner, o out to the road; heights are metres over mean sea level.
import { ashlar, block, brickStack, chance, moulding, ridge, sashBay } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { LAYER } from '../textures.js';
import { built, gloss, of, turnedAt } from '../kit/basics.js';
import { bentPipe, hoseCoil, rolledBlind } from '../kit/fittings.js';
import { lettering } from '../kit/lettering.js';
import { hoopedRail } from '../kit/metal.js';
import { kerbedPavement } from '../kit/ground.js';
import { set } from '../kit/planting.js';
import { mortarVerge, slatePitch } from '../kit/roofs.js';
import { stoneLintel, splayedShopBay } from '../kit/windows.js';
import { lineWall } from '../kit/yardwalls.js';

const F = new Frame(143.47, -670.27, 0.7457, -0.6663), J = 6.77, M = 12.1, L = 18.15, FOOT = 3.9;
const QUAY = { mid: -4.97, top: 17.3, eave: 14.39, back: -9.9 }, ROW = { mid: -4.93, top: 15.94, eave: 12.37, back: -9.9 };

const WHITE = gloss(0xf0f1ee), BLACK = gloss(0x1d1f21, 'black'), BLUE = gloss(0x4a63b4, 'blue'), EDGE = gloss(0x4a5da8, 'blue'), YELLOW = gloss(0xe2b41a, 'cream'), GREEN = gloss(0x1d6a4c, 'green'), BROWN = gloss(0x3f2f27, 'brown'), STEEL = gloss(0x8d9497, 'grey', 140), EAVES = gloss(0xdcdcd6);
const LIME = of('render', 0xeeeeea), SHADY = of('render', 0xe2e2dd), LEAD = of('concrete', 0x8c8f90), STEP = of('concrete', 0x8d8474), SILL = of('concrete', 0x787163), LINTEL = of('concrete', 0x857d6d), TILE = of('concrete', 0x7c4430), FELT = of('concrete', 0x3c3d3e), VERGE = of('concrete', 0x8f8c84), IRON = gloss(0x2b2d2f, 'black'), RED = [0x5c3a2d, 0x503228, 0x664334, 0x472d24].map((c) => of('concrete', c));
// Quay House: great squared blocks, grey and buff; the row: smaller ones, browner; the lane's side and the wall over the lower roof: rubble
const GREAT = [0x948c7d, 0x8e867a, 0x989081, 0x898377, 0x968978, 0x90887d, 0x9d9485, 0x8a857b, 0x988d7c].map(lin), SMALL = [0x847b70, 0x7f766c, 0x897f74, 0x7b736a, 0x857a6c, 0x807870, 0x8c8176, 0x7c7266].map(lin), RUBBLE = [0x73695e, 0x696056, 0x7d7364, 0x60594e, 0x766656, 0x84796c, 0x6d655c].map(lin), DARK = [0x5f5348, 0x6b5d50, 0x54493f, 0x75665a, 0x624f44, 0x6f6459].map(lin);
const big = { tones: GREAT, look: of('squared', 0x7d7467), mortar: of('concrete', 0x6f675c), high: [0.3, 0.42], long: [0.45, 1.05], joint: 0.011, rag: 0.012, vary: 0.12, swell: 0 };
const small = { tones: SMALL, look: of('coursed', 0x6d645c), mortar: of('concrete', 0x665e54), high: [0.19, 0.34], long: [0.3, 0.85], joint: 0.01, rag: 0.016, vary: 0.13, swell: 0, split: 0.12 };
const rough = { tones: RUBBLE, look: of('coursed', 0x6b625c), mortar: of('concrete', 0x726a60), high: [0.16, 0.34], long: [0.22, 0.7], joint: 0.006, rag: 0.036, vary: 0.22, swell: 0, split: 0.5 }, lane = { ...rough, tones: DARK, look: of('rubble', 0x504741), mortar: of('concrete', 0x564d46), high: [0.2, 0.42] };
const OLD = { slate: [0x54575a, 0x5e6062, 0x4b4e51, 0x676868], growth: [0x7f8076, 0x8b8c83, 0x716f60], wide: 0.3, gauge: 0.2 }, TILES = { slate: [0x35322f, 0x3d3935, 0x302d2b, 0x423d39], growth: [0x4a443a, 0x433e35], wide: 0.3, gauge: 0.22 };

const box = (m, f, a, b, p, q, y, z, look, c = 0.008) => block(m, f, a, b, p, q, y, z, look, { back: true, c });
const sash = (u0, u1, y0, y1, grid = [1, 2], more = {}) => ({ u0, u1, y0, y1, style: { split: [], grid, net: 'full' }, make: 'sash', paint: WHITE, frame: 0.1, deep: 0.1, sill: false, ajar: false, ...more });
const open = (u0, u1, y0, y1, deep = 0.12) => ({ u0, u1, y0, y1, style: null, deep, sill: false });
const beside = (m, f, h, o = 0) => { for (const [u, s] of [[h.u0, 1], [h.u1, -1]]) m.flat(f, [[u, o - 0.3, h.y0], [u, o, h.y0], [u, o, h.y1], [u, o - 0.3, h.y1]], [s, 0, 0], LINTEL); };
const over = (m, f, a, b, y, high, seed) => (m.level > 1 && b - a > 1.4 ? block(m, f, a + 0.01, b - 0.01, -0.1, 0.02, y + 0.01, y + high - 0.01, LINTEL, { back: true, c: 0.01 }) : m.level > 1 ? stoneLintel(m, f, a, b, y, y + high, LINTEL, seed, 0.02) : m.level > 0.5 && m.flat(f, [[a, 0.02, y], [b, 0.02, y], [b, 0.02, y + high], [a, 0.02, y + high]], [0, 1, 0], LINTEL));
const sill = (m, f, h, out = 0.07, look = SILL) => m.level > 0.5 && m.box(f, h.u0 - 0.07, h.u1 + 0.07, -0.06, out, h.y0 - 0.1, h.y0, look, { under: true });
const gableTop = (R) => [[0, R.eave], [-R.mid, R.top], [-R.back, R.eave]];

// ---- Quay House
const UP = open(5.15, 6.31, 10.86, 12.92), DOOR = open(5.02, 6.16, 7.2, 9.86, 0.22);
function quay(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, R = QUAY;
  ashlar(m, F, { u0: 0, u1: J, y0: near ? 5.4 : FOOT, top: [[0, R.eave], [J, R.eave]], holes: some ? [UP, DOOR] : [] }, { ...big, skip: [{ u0: 4.85, u1: 6.55, y0: 9.86, y1: 10.2 }, { u0: 4.95, u1: 6.5, y0: 12.92, y1: 13.24 }], seed: 4 });
  if (!some) { m.window(F, 0.02, sash(5.23, 6.23, 10.94, 12.84, [2, 2])); m.flat(F, [[5.1, 0.02, 7.2], [6.0, 0.02, 7.2], [6.0, 0.02, 9.3], [5.1, 0.02, 9.3]], [0, 1, 0], BLUE); }
  else {
    over(m, F, 4.85, 6.55, 9.86, 0.34, 3); over(m, F, 4.95, 6.5, 12.92, 0.32, 5); beside(m, F, UP); beside(m, F, DOOR); sill(m, F, UP, 0.09);
    for (const [a, b, y, z] of [[5.15, 5.24, 10.86, 12.92], [6.22, 6.31, 10.86, 12.92], [5.24, 6.22, 12.83, 12.92], [5.24, 6.22, 10.86, 10.93]]) m.box(F, a, b, -0.12, -0.01, y, z, BLACK, { under: true }); m.window(F, -0.07, sash(5.24, 6.22, 10.93, 12.83, [2, 2]));
    // the blue door: six small panes over two panels, a light over it with the house's name
    for (const [a, b, y, z] of [[5.02, 5.1, 7.2, 9.86], [6.0, 6.16, 7.2, 9.86], [5.1, 6.0, 9.3, 9.37], [5.1, 6.0, 9.8, 9.86]]) m.box(F, a, b, -0.22, -0.12, y, z, WHITE, { under: true });
    m.door(F, -0.2, { u0: 5.1, u1: 6.0, y0: 7.22, y1: 9.3, kind: 'half', panes: [2, 3], look: BLUE, frame: BLUE, step: false, plate: [0.84, 0.92], platelook: STEEL }); m.flat(F, [[5.1, -0.17, 9.37], [6, -0.17, 9.37], [6, -0.17, 9.8], [5.1, -0.17, 9.8]], [0, 1, 0], gloss(0x23282a, 'black'));
    if (fine) { const o = -0.165; m.flat(F, [[5.2, o, 9.38], [5.92, o, 9.38], [5.92, o, 9.79], [5.2, o, 9.79]], [0, 1, 0], gloss(0x3d4543, 'black')); for (const [t, y] of [['quay', 9.61], ['quayhouse house', 9.43]]) lettering(m, F, t, { mid: 5.56, o: o + 0.005, y, high: 0.12, look: WHITE }); }
  }
  // the lane's side, two small attic windows in it; the wall that stands over the lower roof; the back
  const W = F.across(0, 0, -1), attic = [sash(-3.6, -3.0, 14.2, 15.35), sash(-7.0, -6.4, 14.2, 15.35)], line = gableTop(R).map(([d, y]) => [-d, y]).reverse();
  ashlar(m, W, { u0: R.back, u1: 0, y0: near ? 6.5 : FOOT, top: line, holes: some ? attic : [] }, { ...rough, seed: 7 }); for (const h of attic) if (some) { sill(m, W, h); over(m, W, h.u0 - 0.15, h.u1 + 0.15, h.y1, 0.2, 8); }
  const E = F.across(J, 0, 1); ashlar(m, E, { u0: 0, u1: -R.back, y0: fine ? 11.9 : 9, top: gableTop(R) }, { ...rough, seed: 9 });
  const B = F.back(0, 0); m.wall(B, { u0: -J, u1: 0, o: -R.back, y0: FOOT, top: [[-J, R.eave], [0, R.eave]], look: SHADY, holes: some ? [sash(-5.6, -4.7, 11.6, 12.9), sash(-2.2, -1.3, 11.6, 12.9)] : [] });
  // quoins where the lane's rubble meets the squared front
  if (near) for (let i = 0, y = 6.9; y < 14.0; i++) { const h = 0.3 + 0.1 * chance(i * 3.1), w = i % 2 ? 0.62 : 0.34, t = { ...of('concrete', 0x988c76), color: GREAT[i % 9].map((v) => v * 0.94) }; block(m, W, -w, 0.01, 0, 0.02, y + 0.005, y + h - 0.005, t, { c: 0.01 }); y += h; }
  // roof: old slates, whitened in patches; a black board and gutter; a dormer, a stack at each end
  const grown = lichen({ ridge: 0.15, all: 0.2, long: J, seed: 5 }), rise = (R.top - R.eave) / -R.mid, e = 0.16, foot = R.eave - rise * e + 0.04; slatePitch(m, F, { u0: -0.1, u1: J + 0.12, top: [R.mid, R.top + 0.03], foot: [e, foot], kind: OLD, grown, seed: 3, fascia: BLACK, spout: BLACK, high: 0.24 }); slatePitch(m, F, { u0: -0.1, u1: J + 0.12, top: [R.mid, R.top + 0.03], foot: [R.back - e, foot], kind: OLD, grown, seed: 13, trough: false });
  if (fine) { ridge(m, F, 0.5, 6.1, R.mid, R.top + 0.07, rise, of('concrete', 0x5d5b56), { r: 0.1 }); m.flat(F, [[-0.1, 0, foot - 0.24], [J + 0.12, 0, foot - 0.24], [J + 0.12, e, foot - 0.24], [-0.1, e, foot - 0.24]], [0, 0, -1], BLACK); }
  for (const [g, s] of [[W, 1], [E, -1]]) mortarVerge(m, g, [[s > 0 ? R.back - e : -e, foot], [s > 0 ? R.mid : -R.mid, R.top + 0.03], [s > 0 ? e : -R.back + e, foot]].map(([u, y]) => [u, y]), 0.1, 0.1, BLACK);
  m.dormer(F, -0.34, { u0: 2.33, u1: 3.16, y0: 14.62, y1: 15.78, peak: 0.42, into: 2.3, wide: 0.24, foot: 0.3, eave: 0.06, style: { split: [], grid: [2, 2], net: 'full' }, make: 'sash', frame: 0.07, paint: WHITE, look: WHITE, cheeks: of('slate', 0x34373b), cover: of('slate', 0x4a4b4c), trim: WHITE, lip: 0.06, over: 0.07, sill: false, ajar: false, ridge: LEAD });
  if (fine) for (const s of [-1, 1]) { const u = 2.745 + s * 0.415; m.flat(F, [[u, -0.3, 15.78], [u, -0.3, 15.56], [u - s * 0.1, -0.3, 15.7], [u - s * 0.27, -0.3, 15.78]], [0, 1, 0], WHITE); } // its head is a shallow curve
  const clay = { bricks: RED, mortar: of('concrete', 0x6b5346) }; brickStack(m, F, { u: 6.42, o: R.mid, y0: R.top - 0.5, y1: 18.05, w: 0.52, l: 1.75, ...clay, pots: 5, pot: 'roll', clay: TILE, seed: 5 });
  brickStack(m, F, { u: 0.22, o: R.mid, y0: R.top - 0.4, y1: 17.9, w: 0.5, l: 0.9, ...clay, pots: 2, pot: 'roll', clay: TILE, seed: 8 });
  if (fine) { bentPipe(m, F, [[0.07, e + 0.04, foot - 0.06], [0.07, e + 0.02, foot - 0.28], [0.07, 0.05, foot - 0.54], [0.07, 0.05, 7.3]], BLACK, 0.045); } else if (some) m.box(F, 0.03, 0.12, 0, 0.09, 7.3, 13.9, BLACK);
  if (fine) { box(m, F, 0.24, 0.66, 0, 0.035, 8.84, 9.02, gloss(0xd8a51c, 'cream'), 0.003); m.mesh.bar(F.at(4.9, 0, 9.28), F.at(4.9, 0.24, 9.28), 0.014, IRON, 4); m.mesh.bar(F.at(4.9, 0.2, 9.28), F.at(4.9, 0.2, 9.0), 0.006, IRON, 3); set(m, F, [['bush', 4.9, 0.2, 8.72, 0.34], ['pelargonium', 4.9, 0.22, 8.8, 0.26]]); }
  upperBay(m); shopBay(m); terrace(m);
}

// The bay upstairs: black timber round white sashes, a cornice with a lead top over it, white boards below down to the shop's roof.
function upperBay(m) {
  const a = 1.52, b = 3.88, d = 0.64, s = 0.44;
  sashBay(m, F, 0, { u0: a, u1: b, deep: d, splay: s, y0: 10.74, y1: 13.16, look: BLACK, style: null, top: true, head: 0.34, rail: 0.06, post: 0.1, lead: LEAD, foot: { y: 10.05, look: WHITE, in: 0.02 } });
  const P = [[a, 0], [a + s, d], [b - s, d], [b, 0]]; for (let k = 1; k < 4; k++) { const A = F.at(...P[k - 1], 0), B = F.at(...P[k], 0), l = Math.hypot(B[0] - A[0], B[2] - A[2]), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]); m.window(g, m.level > 1 ? -0.025 : 0.02, sash(0.11, l - 0.11, 10.9, 12.8, k === 2 ? [2, 2] : [1, 2], { frame: 0.07 })); }
}

// The shop: a broad white bay, two windows of six panes in front and one at each splay, its flat roof, its name on a board before the roof's edge and a pirate's flag hung at the board's end.
const PIRATE = gloss(0x17181a, 'black');
function shopBay(m) {
  const near = m.level > 2, fine = m.level > 1, O = 1.17;
  splayedShopBay(m, F, { u0: 0.7, u1: 4.76, splay: 0.78, deep: 0.91, foot: 7.05, sill: 7.66, head: 9.74, top: 10.12, look: WHITE, lead: LEAD, front: 2, panes: [2, 3], side: [2, 3], blind: 0.52, over: 0.14 });
  if (m.level < 0.5) return; box(m, F, 1.44, 3.82, O - 0.05, O, 9.9, 10.24, WHITE, 0.006); if (fine) for (const [t, u, w] of [['calico', 2.68, 0.63], ['jack', 3.48, 0.42]]) lettering(m, F, t, { mid: u, o: O + 0.006, y: 9.99, high: 0.16, wide: w, look: IRON });
  box(m, F, 1.69, 2.13, O + 0.02, O + 0.045, 9.68, 10.34, PIRATE, 0.01); if (!fine) return; const o = O + 0.05, c = 1.91;
  for (const [t, y, w] of [['beware', 10.24, 0.36], ['pirates', 9.71, 0.35]]) lettering(m, F, t, { mid: c, o, y, high: 0.062, wide: w, look: WHITE });
  const disc = (u, y, rx, ry, look, p) => m.flat(F, Array.from({ length: near ? 16 : 8 }, (_, i, q = (i / (near ? 16 : 8)) * 6.2832) => [u + rx * Math.cos(q), p, y + ry * Math.sin(q)]), [0, 1, 0], look);
  disc(c, 10.07, 0.08, 0.075, WHITE, o); disc(c, 9.99, 0.05, 0.045, WHITE, o + 0.001); for (const s of [-1, 1]) disc(c + s * 0.033, 10.055, 0.022, 0.022, PIRATE, o + 0.003); disc(c, 10.015, 0.009, 0.014, PIRATE, o + 0.003); if (near) for (let i = -2; i < 3; i++) m.mesh.bar(F.at(c + i * 0.014, o + 0.003, 9.963), F.at(c + i * 0.014, o + 0.003, 9.985), 0.002, PIRATE, 3); // the skull
  for (const s of [-1, 1]) { const p = [[-0.15, 9.84], [-0.06, 9.87], [0.05, 9.93], [0.12, 10.01], [0.15, 10.08]].map(([u, y]) => [c + s * u, o + 0.002, y]); for (let i = 1; i < p.length; i++) m.mesh.bar(F.at(...p[i - 1]), F.at(...p[i]), 0.011 - i * 0.0015, WHITE, 4); m.mesh.bar(F.at(c - s * 0.155, o + 0.002, 9.885), F.at(c - s * 0.115, o + 0.002, 9.82), 0.008, WHITE, 4); } // two crossed cutlasses
}

// The terrace: a deck of red tiles behind a blue board, a white wall under it with a grating to the cellar, a low rough wall before that, white too and bending round the corner, with a rail of grey steel on it, steps at its right end.
const RAIL = [[0.08, 1.27, 6.95, 7.8], [0.32, 1.78, 6.9, 7.84], [0.75, 2.1, 6.86, 7.87], [1.35, 2.3, 6.8, 7.88], [3.6, 2.3, 6.62, 7.66]];
function terrace(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, Y = 7.13, O = 1.42, flat = (r, look, n = [0, 0, 1]) => m.flat(F, r, n, look);
  flat([[0.15, 0, Y], [5.02, 0, Y], [5.02, O, Y], [0.15, O, Y]], TILE); if (near) for (let i = 1; i < 7; i++) m.mesh.bar(F.at(0.15, 0.2 * i, Y + 0.002), F.at(5.0, 0.2 * i, Y + 0.002), 0.006, of('concrete', 0x5f3426), 3); // rows of ridged tiles
  box(m, F, 0.12, 5.06, O, O + 0.1, Y - 0.19, Y + 0.015, EDGE); m.wall(F, { u0: 0.15, u1: 5.02, o: O, y0: 5.4, top: [[0.15, Y - 0.1], [5.02, Y - 0.1]], look: LIME }); m.wall(F.across(5.02, 0, 1), { u0: -O, u1: 0, y0: 5.4, top: [[-O, Y - 0.05], [0, Y - 0.05]], look: LIME });
  if (some) { m.flat(F, [[1.85, O + 0.01, 6.6], [3.1, O + 0.01, 6.6], [3.1, O + 0.01, 6.78], [1.85, O + 0.01, 6.78]], [0, 1, 0], gloss(0x17191a, 'black')); if (near) for (let i = 1; i < 12; i++) m.mesh.bar(F.at(1.85 + i * 0.104, O + 0.02, 6.6), F.at(1.85 + i * 0.104, O + 0.02, 6.78), 0.008, IRON, 4); }
  // the pillar at the corner with a slab of terracotta on it, the low wall from there round the corner
  box(m, F, -0.14, 0.2, 0.06, 1.3, 5.6, 7.82, LIME, 0.03); if (some) box(m, F, -0.17, 0.24, 0.03, 1.33, 7.82, 7.89, of('concrete', 0xa8765a), 0.02);
  const white = { tones: [0xefefeb, 0xe9e9e4, 0xf3f3ef].map(lin), look: LIME, mortar: LIME, high: [0.14, 0.26], long: [0.2, 0.6], joint: 0.004, rag: 0.05, vary: 0.04, skin: LAYER.render, swell: near ? 0.014 : 0 }, line = [[0.05, 1.3], [0.28, 1.83], [0.75, 2.17], [1.35, 2.38], [3.73, 2.38]];
  lineWall(m, F, line, { foot: 5.9, top: [7.0, 6.6], wide: 0.26, seed: 5, how: white, cap: [LIME, SHADY], capLong: [0.3, 0.6], lip: 0.02, sides: fine ? [1, -1] : [1] });
  hoopedRail(m, F, RAIL, { look: STEEL, gate: [3, 2.55], hoops: [1.0, 1.35, 2.0, 2.6, 3.15] });
  // five steps up to the door from the road, a rough block under the deck's end, a mat
  for (let i = 0; i < 5; i++) box(m, F, 5.02, 6.16, i ? 0.1 : -0.2, 0.55 + i * 0.3, i === 4 ? 5.4 : 5.9, 7.2 - i * 0.17, STEP, 0.014); if (some) m.box(F, 5.1, 6.0, -0.02, 0.45, 7.2, 7.22, of('concrete', 0x5d3a33));
  if (!fine) return; for (const [p, q] of [[[6.14, 0.25, 7.1], [6.14, 0.25, 8.0]], [[6.14, 1.75, 6.3], [6.14, 1.75, 7.2]], [[6.14, 0.25, 8.0], [6.14, 1.75, 7.2]]]) m.mesh.bar(F.at(...p), F.at(...q), 0.016, gloss(0x3f4f9a, 'blue'), 6);
  // a trough with plants on the deck's edge, a yellow and a green hose in a coil on the gate's post
  box(m, F, 2.05, 2.85, 1.12, 1.34, Y, Y + 0.22, of('concrete', 0xa35a3c), 0.02); set(m, F, [['bush', 2.25, 1.23, Y + 0.18, 0.2], ['bush', 2.47, 1.23, Y + 0.2, 0.24], ['bush', 2.68, 1.23, Y + 0.18, 0.2]]); hoseCoil(m, turnedAt(F, 3.95, 2.26, 0), 0, 6.62); hoseCoil(m, turnedAt(F, 4.08, 2.3, 0.3), 0, 6.58, gloss(0xd99a25, 'cream'));
}

// The wing behind, along the lane to the Pier House: dark rubble under a white board, flat and black on top (P1528, P1426).
const C = [[135.0, -679.6], [123.8, -688.9], [127.7, -693.3], [132.6, -689.2], [138.4, -682.9]];
function wing(m) {
  const ends = [[0, 1, lane], [1, 2, lane], [2, 3, null], [3, 4, null]], T = 9.62; // going round it with the outside on the left hand
  for (const [i, j, how] of ends) { const a = C[j], b = C[i], f = new Frame(a[0], a[1], b[0] - a[0], b[1] - a[1]), l = Math.hypot(b[0] - a[0], b[1] - a[1]), w = { u0: 0, u1: l, y0: FOOT, top: [[0, T], [l, T]] }; if (how) ashlar(m, f, w, { ...how, seed: 21 + i }); else m.wall(f, { ...w, look: SHADY });
    m.flat(f, [[-0.1, 0.07, T - 0.24], [l + 0.1, 0.07, T - 0.24], [l + 0.1, 0.07, T + 0.06], [-0.1, 0.07, T + 0.06]], [0, 1, 0], WHITE); if (m.level > 0.5) m.flat(f, [[-0.1, 0, T - 0.24], [l + 0.1, 0, T - 0.24], [l + 0.1, 0.07, T - 0.24], [-0.1, 0.07, T - 0.24]], [0, 0, -1], WHITE); m.box(f, -0.12, l + 0.12, -0.3, 0.1, T + 0.06, T + 0.2, FELT, { under: true, back: true }); }
  const O = new Frame(0, 0, 1, 0), lay = (ids) => m.flat(O, ids.map((i) => [C[i][0], C[i][1], T + 0.08]), [0, 0, 1], FELT); lay([0, 1, 2, 3]); lay([0, 3, 4]); // in two pieces
  m.box(F, 0.3, 4.9, -12.9, QUAY.back, FOOT, 10.6, SHADY, { back: true }); m.box(F, 0.25, 4.95, -12.95, QUAY.back, 10.6, 10.72, FELT, { back: true, under: true }); m.box(F, 3.9, 6.0, -12.2, QUAY.back, 10.7, 13.7, SHADY, { back: true }); m.box(F, 3.85, 6.05, -12.25, QUAY.back, 13.7, 13.82, FELT, { back: true, under: true });
}

// ---- Buckingham House and R. Douglas: one front, each its own half of the roof
const DOUBLE = [[8.6, 9.59, 9.49, 11.04], [11.29, 12.16, 9.5, 11.05], [13.72, 14.6, 9.45, 11.02], [15.63, 16.6, 9.46, 11.03]], LOW = [8.65, 9.6, 6.9, 8.45];
function front(m, a, b, holes, skip, seed) { const R = ROW, near = m.level > 2; ashlar(m, F, { u0: a, u1: b, y0: near ? 5.0 : FOOT, top: [[a, R.eave - 0.02], [b, R.eave - 0.02]], holes }, { ...small, skip, seed }); }
const headed = ([a, b, , y], h = 0.3) => ({ u0: a - 0.22, u1: b + 0.22, y0: y, y1: y + h });
function windows(m, list) { for (const [a, b, c, d] of list) { const h = { u0: a, u1: b, y0: c, y1: d }; over(m, F, a - 0.22, b + 0.22, d, 0.3, a); sill(m, F, h); } }
function rowRoof(m, a, b, kind, grown, seed) {
  const R = ROW, rise = (R.top - R.eave) / -R.mid, e = 0.13, foot = R.eave - rise * e + 0.04; slatePitch(m, F, { u0: a, u1: b, top: [R.mid, R.top], foot: [e, foot], kind, grown, seed, trough: false, fascia: EAVES }); slatePitch(m, F, { u0: a, u1: b, top: [R.mid, R.top], foot: [R.back - e, foot], kind, grown, seed: seed + 4, trough: false, fascia: EAVES });
  if (m.level > 1) { ridge(m, F, a, b, R.mid, R.top + 0.05, rise, kind === OLD ? of('concrete', 0x6e6a5d) : of('concrete', 0x433b36), { r: 0.1 }); moulding(m, F, [[a, 0], [a, 0.02], [b, 0.02], [b, 0]], [[0, 12.1], [0.04, 12.14], [0.05, 12.2], [0.15, 12.3], [0.19, 12.32], [0.19, 12.42], [0.1, 12.42]], EAVES); } else if (m.level > 0.5) m.box(F, a, b, 0, 0.19, 12.14, 12.42, EAVES, { under: true });
  m.wall(F.back(0, 0), { u0: -b, u1: -a, o: -R.back, y0: FOOT, top: [[-b, R.eave - 0.05], [-a, R.eave - 0.05]], look: SHADY });
}
// A small white dormer under a low pediment, its sides hung with slates.
const perch = (m, c, cheeks) => m.dormer(F, -0.16, { u0: c - 0.25, u1: c + 0.25, y0: 12.72, y1: 13.72, peak: 0.13, into: 2.0, wide: 0.16, foot: 0.22, eave: 0.1, style: { split: [], grid: [1, 2] }, make: 'sash', frame: 0.06, paint: WHITE, look: WHITE, cheeks, cover: LEAD, trim: WHITE, lip: 0.08, over: 0.1, sill: false, ajar: false });

function buckingham(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, D = open(11.4, 12.05, 6.16, 8.36, 0.3), list = [DOUBLE[0], DOUBLE[1], LOW], holes = [...list.map((h) => sash(...h)), D];
  front(m, J, M + 0.35, holes, [...list.map((h) => headed(h)), { u0: 11.02, u1: 12.42, y0: 6, y1: 8.9 }], 11); windows(m, list);
  rowRoof(m, J, 11.9, OLD, lichen({ ridge: 0.2, all: 0.12, left: 0.25, right: 0.3, long: 5.2, seed: 9 }), 31); const SLATED = of('slate', 0x66676a); perch(m, 9.15, SLATED); perch(m, 10.95, SLATED);
  // the yellow door, glass over a panel, between white posts under a flat hood with lead on it
  m.door(F, -0.24, { u0: 11.4, u1: 12.05, y0: 6.18, y1: 8.08, kind: 'half', panes: [1, 1], look: YELLOW, frame: YELLOW, step: false, plate: [0.42, 0.5] }); m.flat(F, [[11.4, -0.22, 8.08], [12.05, -0.22, 8.08], [12.05, -0.22, 8.36], [11.4, -0.22, 8.36]], [0, 1, 0], gloss(0x2a3133, 'black'));
  for (const [p, q] of [[11.05, 11.4], [12.05, 12.4]]) { box(m, F, p, q, -0.28, 0.06, 6.1, 8.52, WHITE, 0.008); if (near) { box(m, F, p + 0.07, q - 0.07, 0.06, 0.075, 6.35, 8.2, WHITE, 0.006); m.mesh.bar(F.at((p + q) / 2, 0.08, 7.9), F.at((p + q) / 2, 0.34, 8.5), 0.028, WHITE, 6); } } box(m, F, 11.4, 12.05, -0.24, 0.02, 8.36, 8.52, WHITE);
  box(m, F, 10.98, 12.52, 0, 0.46, 8.52, 8.62, WHITE, 0.012); box(m, F, 10.95, 12.55, 0, 0.5, 8.62, 8.84, LEAD, 0.03); box(m, F, 11.35, 12.1, -0.2, 0.32, 5.5, 6.16, STEP, 0.014);
  if (fine) { box(m, F, 10.58, 11.0, 0, 0.02, 7.6, 7.78, IRON, 0.004); for (const [t, y] of [['buckingham', 7.7], ['quayhouse house', 7.635]]) lettering(m, F, t, { mid: 10.79, o: 0.024, y, high: 0.042, wide: t[0] === 'b' ? 0.34 : 0.18, look: gloss(0xd8cfae, 'cream') });
    bentPipe(m, F, [[J + 0.09, 0.2, 12.3], [J + 0.09, 0.05, 12.05], [J + 0.09, 0.05, 6.5]], IRON, 0.045); for (let i = 0; i < 13; i++) m.mesh.bar(F.at(8.28 + i * 0.1, 0.1, 6.02), F.at(8.28 + i * 0.1, 0.62, 5.99), 0.014, IRON, 4); m.flat(F, [[8.15, 0.05, 5.98], [9.6, 0.05, 5.98], [9.6, 0.68, 5.95], [8.15, 0.68, 5.95]], [0, 0, 1], gloss(0x1c1d1d, 'black')); box(m, F, 8.1, 9.65, 0.66, 0.8, 5.5, 6.05, STEP); } // the grating before the cellar's window
  // low rooms in the yard behind
  m.box(F, J + 0.3, 12.9, -16.2, -12.2, FOOT, 6.9, SHADY, { back: true }); m.box(F, J + 0.25, 12.95, -16.25, -12.2, 6.9, 7.0, FELT, { back: true, under: true });
  set(m, F, [['olearia', 9.9, 0.8, 6.1, 1.5], ['olearia', 10.72, 0.75, 6.05, 0.95]].filter(([, , , , s]) => m.level > 1 || s > 1.2)); bigBush(m); set(m, F, [['pelargonium', 11.0, 0.75, 6.02, 0.32], ['pelargonium', 12.5, 0.3, 6.1, 0.34], ['bush', 12.42, 0.25, 6.1, 0.3]]);
  // the pavement before the row, with its kerb
  kerbedPavement(m, F, [[4.6, 1.6, 6.28], [6.73, 0.1, 6.19], [8.64, 0.1, 6.14], [12.19, 0.1, 6.01], [15.46, 0.1, 5.81], [18.15, 0.1, 5.56], [20.4, 0.1, 5.4]], [[5.1, 2.05, 6.22], [7.59, 2.0, 6.12], [9.36, 2.0, 5.93], [12.63, 2.0, 5.64], [15.63, 2.0, 5.5], [17.9, 2.0, 5.43], [20.4, 2.0, 5.33]], { line: 0.25 });
}
// What stands in R. Douglas's windows, as far as P119 tells: a list of goods on a white board, two sale bills, leaflets, shelves of small things; flat behind the glass.
const SHOWN = [[12.66, 13.08, 6.45, 7.82, 0xd9dcd6], [13.3, 13.5, 7.09, 7.48, 0x7fb2d4], [13.67, 14.1, 7.4, 8.1, 0xd8d3cb], [13.72, 14.05, 7.75, 8.05, 0xb5392c], [14.16, 14.47, 7.55, 8.08, 0xd8d3cb], [14.2, 14.43, 7.8, 8.03, 0xb5392c], [15.8, 15.96, 7.25, 7.61, 0x8fc0d8], [16.27, 16.72, 7.46, 8.1, 0xd8d3cb], [16.33, 16.66, 7.78, 8.05, 0xb5392c], [17.5, 17.74, 6.5, 8.1, 0xc9ccc6], ...[[13.25, 14.55], [15.85, 17.4]].flatMap(([a, b]) => [6.44, 6.72, 7.0].map((y) => [a, b, y, y + 0.018, 0x8d8a82]))];
function shown(m, o) { if (m.level < 2) return; SHOWN.forEach(([a, b, y, z, c], i) => m.flat(F, [[a, o + i * 0.0006, y], [b, o + i * 0.0006, y], [b, o + i * 0.0006, z], [a, o + i * 0.0006, z]], [0, 1, 0], of('render', c))); if (m.level > 2) for (const [a, b] of [[13.28, 14.5], [15.9, 17.36]]) for (const y of [6.46, 6.74, 7.02]) for (let u = a, i = 0; u < b - 0.1; i++) { const w = 0.05 + 0.09 * chance(u * 7.1 + y), h = 0.06 + 0.13 * chance(u * 3.3 + y * 5); m.flat(F, [[u, o, y], [u + w, o, y], [u + w, o, y + h], [u, o, y + h]], [0, 1, 0], of('render', [0xa33b30, 0xd6d2c6, 0x4b7aa0, 0x8a7a4c, 0xbfc3c0, 0x5d5850, 0xc9a13c][(chance(u * 9.7 + y) * 7) | 0])); u += w + 0.02 + 0.06 * chance(u + i); } }

// The big dark bush between the steps and the window, as tall as the door's head (P119, P1691).
const BUSH = [[7.0, 0.55, 6.1, 1.5], [7.75, 0.6, 6.05, 1.7], [8.15, 0.55, 6.6, 1.2], [7.1, 0.5, 7.4, 1.45], [7.75, 0.5, 7.5, 1.5], [7.35, 0.45, 8.0, 1.2]];
const bigBush = (m) => set(m, F, BUSH.map(([u, o, y, s], i) => ['bronzebush', u, o, y, s, i]));

function douglas(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, list = [DOUBLE[2], DOUBLE[3]], SHOP = open(12.55, 17.85, 6.28, 8.9, 0.1), DO = open(14.72, 15.68, 5.95, 6.28, 0.1), plain = { style: { split: [], grid: [1, 2] } };
  front(m, M + 0.35, L, [...list.map((h) => sash(...h, [1, 2], plain)), ...(some ? [SHOP, DO] : [])], [...list.map((h) => headed(h)), { u0: 12.4, u1: 18.0, y0: 8.9, y1: 9.18 }], 17); windows(m, list); over(m, F, 12.42, 17.98, 8.9, 0.26, 4);
  rowRoof(m, 11.9, L + 0.08, TILES, lichen({ ridge: 0.06, all: 0.04, long: 6.3, seed: 2 }), 37); const DULL = of('slate', 0x35322f); perch(m, 12.95, DULL); perch(m, 16.15, DULL);
  const E = F.across(L, 0, 1), R = ROW; ashlar(m, E, { u0: 0, u1: -R.back, y0: FOOT, top: gableTop(R) }, { ...rough, seed: 19 }); mortarVerge(m, E, [[-0.13, R.eave - 0.05], [-R.mid, R.top + 0.02], [-R.back + 0.13, R.eave - 0.05]], 0.1, 0.09, VERGE);
  if (some) { const d = (o) => R.top + ((o - R.mid) * (R.eave - R.top)) / -R.mid, n = fine ? 10 : 1; for (let i = 0; i < n; i++) { const o = (k) => R.mid + (0.1 - R.mid) * (k / n), w = 0.1 + 0.03 * chance(i); m.flat(F, [[11.9 - w, o(i), d(o(i)) + 0.07], [11.9 + w, o(i), d(o(i)) + 0.07], [11.9 + w, o(i + 1), d(o(i + 1)) + 0.07], [11.9 - w, o(i + 1), d(o(i + 1)) + 0.07]], [0, 0.6, 1], of('concrete', 0xa5a299)); } } // cement over the join of the two roofs
  brickStack(m, F, { u: 17.76, o: R.mid, y0: R.top - 0.5, y1: 17.05, w: 0.56, l: 1.9, bricks: RED, mortar: of('concrete', 0x6b5346), pots: 5, pot: 'roll', clay: TILE, seed: 6 });
  // the shopfront: brown wood, two great panes and a door between them up two steps, boards over the glass, a blind rolled up on each side
  const wood = BROWN, B = (a, b, p, q, y, z, l = wood) => m.box(F, a, b, p, q, y, z, l, { under: true }), glass = (a, b, y, z, o) => m.window(F, o, { u0: a, u1: b, y0: y, y1: z, style: { split: [], curtains: false }, make: 'casement', frame: 0.05, paint: wood, ajar: false });
  if (some) { shown(m, 0.012); glass(12.62, 14.68, 6.34, 8.22, -0.04); glass(15.74, 17.8, 6.34, 8.22, -0.04); B(12.55, 17.85, -0.1, 0.0, 8.2, 8.9); for (const u of [12.55, 14.66, 15.68, 17.79]) B(u, u + 0.07, -0.1, 0.03, 6.28, 8.9); B(12.55, 14.72, -0.1, 0.05, 6.24, 6.34); B(15.68, 17.85, -0.1, 0.05, 6.24, 6.34);
    m.door(F, -0.1, { u0: 14.74, u1: 15.66, y0: 5.96, y1: 8.2, kind: 'glazed', look: wood, frame: wood, step: false, plate: false }); box(m, F, 14.66, 15.74, -0.1, 0.28, 5.3, 5.95, STEP, 0.014); box(m, F, 14.6, 15.8, 0, 0.58, 5.2, 5.78, STEP, 0.014); if (near) for (let i = 1; i < 28; i++) m.flat(F, [[12.6 + i * 0.187, 0.002, 8.24], [12.61 + i * 0.187, 0.002, 8.24], [12.61 + i * 0.187, 0.002, 8.88], [12.6 + i * 0.187, 0.002, 8.88]], [0, 1, 0], gloss(0x2b1f19, 'brown'));
    rolledBlind(m, F, 12.5, 14.72, 8.8, { look: GREEN, arm: 1.05 }); rolledBlind(m, F, 15.66, 17.86, 8.8, { look: GREEN, arm: 1.05 }); } else m.flat(F, [[12.55, 0.02, 6.28], [17.85, 0.02, 6.28], [17.85, 0.02, 8.9], [12.55, 0.02, 8.9]], [0, 1, 0], wood);
  if (fine) for (const [t, u, w] of [['binoculars', 13.2, 0.72], ['cameras', 14.12, 0.56], ['toiletries', 16.37, 0.66], ['suncare', 17.22, 0.52]]) lettering(m, F, t, { mid: u, o: 0.2, y: 8.63, high: 0.1, wide: w, look: gloss(0x8fb59a, 'cream') });
  if (some) { box(m, F, 14.03, 16.17, 0, 0.07, 8.97, 9.38, gloss(0x74808a, 'grey'), 0.008); box(m, F, 14.08, 16.12, 0.05, 0.08, 9.02, 9.33, WHITE, 0.004); lettering(m, F, 'r douglas', { mid: 15.1, o: 0.085, y: 9.075, high: 0.2, wide: 1.84, look: gloss(0x1c4a38, 'green') }); }
  if (fine) { bentPipe(m, F, [[L - 0.04, 0.2, 12.3], [L - 0.04, 0.05, 12.05], [L - 0.04, 0.05, 5.5]], WHITE, 0.042); noEntry(m, 18.1, 7.35); m.mesh.bar(F.at(18.05, -4.9, 16.6), F.at(18.05, -4.9, 18.0), 0.012, IRON, 4); } else if (some) m.box(F, L - 0.09, L, 0, 0.08, 5.5, 12.1, WHITE);
  // behind: two flat blocks, the far one lower (the survey); the long low building that ends the yard
  for (const [a, b, p, q, t] of [[13.3, L - 0.1, -14.5, R.back, 13.75], [13.3, L - 0.2, -18.9, -14.5, 10.75]]) { m.box(F, a, b, p, q, FOOT, t, SHADY, { back: true }); m.box(F, a - 0.06, b + 0.06, p - 0.06, q, t, t + 0.13, FELT, { back: true, under: true }); }
  if (fine) { const K = F.across(L - 0.1, 0, 1); for (const h of [sash(11.0, 11.9, 7.0, 8.3), sash(11.0, 11.9, 10.2, 11.5)]) m.window(K, 0.02, h); }
}
// A no-entry sign on a bracket at the corner of the lane.
function noEntry(m, u, y) { const r = 0.24, n = m.level > 2 ? 20 : 10, ring = (k, o) => Array.from({ length: n }, (_, i) => [u + r * k * Math.cos((i / n) * 6.2832), o, y + r * k * Math.sin((i / n) * 6.2832)]); m.flat(F, ring(1, 0.14), [0, 1, 0], WHITE); m.flat(F, ring(0.93, 0.143), [0, 1, 0], gloss(0xb8231f, 'red')); m.flat(F, [[u - 0.16, 0.146, y - 0.04], [u + 0.16, 0.146, y - 0.04], [u + 0.16, 0.146, y + 0.04], [u - 0.16, 0.146, y + 0.04]], [0, 1, 0], WHITE); m.flat(F, ring(1, 0.135), [0, -1, 0], STEEL); m.box(F, u - 0.03, u + 0.03, 0, 0.13, y - 0.02, y + 0.02, STEEL, { under: true }); }

export const QUAY_HOUSE = { 992434296: built(quay, wing), 992434294: built(buckingham), 992434295: built(douglas) };
