// Old Town, St Mary's: houses made with the kit (docs/building-kit.md) from photographs. Heights are above mean sea level.
import gardens from './gardens.gen.js';
import { plant } from '../garden.js';
import { PAINTS, block, chance, faced } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';

const paint = (hex) => ({ ...PAINTS.white, color: lin(hex) }), of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) });
const UPVC = paint(0xf2f3f3), CREAM = of('render', 0xf6e9d6), POST = of('render', 0xfbf0df), SHADE = of('render', 0xa3957f), HUNG = of('slate', 0x5a5651), SLATES = of('slate', 0x57534e), LEAD = of('render', 0xa9a9a6), FELT = of('concrete', 0x4b4d50), BOARDING = of('boards', 0xf1f1ee), GREY = paint(0x7d8790);
const GLASS = { layer: LAYER.render, color: lin(0xffffff), open: 7 };

// Gilstone (P1507 from the lane before it; one camera solved with the house, its garden wall and the survey together: within 3 pixels, but for the gutter's left end): a bungalow of concrete
// panels between posts, with a long flat-roofed dormer hung with slates in its front slope. It stands behind a garden held up by a wall of golden granite boulders, each of them here as it is
// in the photograph as far as the hedge. Not seen, so judged: the back and its flat-roofed wing (the survey's shape), the right-hand end, the wall beyond the photograph's edge.
// u runs along the front from its left end, o out from it towards the lane.
const G = new Frame(1364.0, -254.6, 0.2187, 0.9758);
const W = -0.29, C0 = 1.26, C1 = 12.23, U0 = 0.97, U1 = 12.67, MID = -4.18, TOP = 8.94, FALL = 0.707, HEAD = TOP + FALL * (MID - W), B = -7.6, HB = TOP + FALL * (B - MID), FLOOR = 3.75, FOOT = 3.0;
const slope = (o) => TOP - FALL * Math.abs(o - MID);

// The boulders, [left, head, right, foot] in the photograph; from it to metres on the wall's face.
const PX = [[246, 577, 308, 628], [309, 577, 377, 622], [378, 599, 440, 620], [441, 598, 501, 618], [503, 575, 549, 615], [552, 575, 613, 613], [237, 546, 281, 576], [281, 552, 308, 575], [309, 545, 334, 575], [335, 547, 357, 574], [359, 548, 400, 576], [402, 545, 430, 598], [430, 540, 463, 597], [465, 541, 493, 578], [496, 542, 522, 580], [524, 546, 588, 578],
  [234, 525, 262, 546], [262, 526, 284, 546], [285, 523, 302, 546], [302, 518, 328, 544], [329, 517, 346, 545], [348, 520, 372, 546], [374, 522, 399, 546], [400, 518, 418, 542], [420, 516, 440, 539], [443, 515, 459, 540], [461, 515, 478, 539], [480, 517, 505, 543], [506, 516, 516, 544], [517, 513, 535, 545], [537, 516, 562, 545], [563, 517, 588, 545],
  [244, 502, 310, 523], [311, 500, 325, 515], [326, 502, 352, 516], [354, 503, 380, 519], [381, 502, 403, 517], [405, 500, 425, 516], [427, 502, 453, 515], [455, 500, 468, 514], [468, 500, 483, 515], [484, 502, 500, 516], [502, 500, 514, 515], [515, 502, 530, 514], [532, 502, 558, 516], [560, 502, 590, 516],
  [614, 578, 622, 607], [623, 570, 666, 605], [665, 568, 673, 604], [675, 570, 709, 604], [710, 574, 718, 602], [719, 573, 769, 601], [770, 572, 778, 599], [779, 561, 810, 599], [811, 550, 827, 597], [828, 564, 882, 596], [590, 548, 617, 575], [619, 562, 634, 577], [622, 540, 638, 568], [638, 543, 653, 569], [655, 545, 673, 567], [674, 539, 692, 569], [693, 538, 709, 570], [710, 545, 726, 574], [728, 537, 775, 572], [775, 540, 789, 562], [789, 536, 804, 561], [804, 538, 812, 556], [813, 534, 830, 549], [829, 536, 845, 565], [846, 538, 863, 563], [864, 538, 884, 564],
  [590, 518, 609, 547], [611, 520, 626, 561], [626, 506, 639, 541], [640, 508, 654, 542], [655, 512, 672, 544], [592, 500, 608, 517], [610, 498, 622, 519], [674, 510, 696, 538], [698, 512, 716, 538], [718, 520, 740, 537], [728, 506, 752, 522], [752, 522, 777, 540], [762, 506, 784, 523], [785, 508, 795, 537], [792, 498, 810, 536], [812, 508, 823, 533], [825, 500, 841, 534], [840, 505, 853, 537], [853, 508, 868, 540], [870, 505, 886, 537],
  [1042, 560, 1066, 583], [1068, 543, 1116, 580], [1118, 548, 1158, 579], [1160, 562, 1192, 576], [1044, 532, 1068, 558], [1070, 520, 1094, 543], [1095, 528, 1115, 546], [1116, 528, 1135, 548], [1135, 530, 1153, 549], [1155, 522, 1181, 562], [1096, 508, 1118, 528], [1120, 510, 1140, 528], [1140, 508, 1165, 528], [1166, 504, 1190, 522]];
const EYE = [-1.62, 18.486, 4.874], [TURN, PITCH, LONG] = [0.394, 0.028, 1497.3];
const onFace = (x, y, o) => { const a = (x - 595) / LONG, b = (350 - y) / LONG, f = Math.cos(PITCH) - b * Math.sin(PITCH), up = b * Math.cos(PITCH) + Math.sin(PITCH), du = f * Math.sin(TURN) + a * Math.cos(TURN), dO = -f * Math.cos(TURN) + a * Math.sin(TURN), t = (o - EYE[1]) / dO; return [EYE[0] + du * t, EYE[2] + up * t]; };
const TONES = [0x7b6a55, 0x75634e, 0x7a7062, 0x6d5c4a, 0x827360, 0x765e47, 0x716a5f].map((c) => of('concrete', c));

function gilstone(m) {
  const f = G, fine = m.level > 1, near = m.level > 2, left = f.across(C0, 0, -1), right = f.across(C1, 0, 1), back = f.back(0, 0), box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more });
  const pane = (u0, u1, y0, y1, split = [], more) => ({ u0, u1, y0, y1, style: { split }, make: 'casement', paint: UPVC, deep: 0.04, ajar: false, sill: false, ...more });
  // the walls: posts a stride apart, three panels one above another between them
  m.wall(f, { u0: C0, u1: C1, o: W, y0: FOOT, top: [[C0, HEAD], [C1, HEAD]], look: CREAM, holes: [
    { u0: 2.65, u1: 4.76, y0: FLOOR, y1: 5.87, style: null, sill: false, deep: 0.05 }, { u0: 4.82, u1: 5.8, y0: FLOOR, y1: 5.87, style: null, sill: false, deep: 0.05 },
    ...[[7.05, 7.9], [9.13, 9.97], [10.14, 10.98]].map(([a, b]) => ({ u0: a, u1: b, y0: 4.9, y1: 5.86, style: fine ? null : 'one', paint: UPVC, deep: 0.05, sill: false }))] });
  const gable = (s) => [[B, HB], [MID, TOP - 0.05], [W, HEAD]].map(([o, y]) => [s * o, y]);
  m.wall(left, { u0: B, u1: W, y0: FOOT, top: gable(1), look: CREAM, holes: [pane(-6.45, -5.75, 4.9, 5.86), pane(-3.3, -2.1, 4.9, 5.86, [0.5])] });
  m.wall(right, { u0: -W, u1: -B, y0: FOOT, top: gable(-1).reverse(), look: CREAM, holes: [pane(2.0, 3.2, 4.9, 5.86, [0.5]), pane(5.4, 6.1, 4.9, 5.86)] });
  m.wall(back, { u0: -C1, u1: -C0, o: -B, y0: FOOT, top: [[-C1, HB], [-C0, HB]], look: CREAM, holes: [pane(-4.6, -3.2, 4.8, 5.86, [0.5]), pane(-2.6, -1.8, 4.9, 5.86)] });
  for (const [g, s] of [[left, 1], [right, -1]]) { // white boarding above the panels on both ends
    const Y = 6.0, e = (o) => s * o, q = [[B - 0.0, Y], [B, HB], [MID, TOP - 0.05], [W, HEAD], [W, Y]].map(([o, y]) => [e(o), 0.03, y]); m.flat(g, q, [0, 1, 0], { ...BOARDING, whole: true }); m.box(g, Math.min(e(B), e(W)), Math.max(e(B), e(W)), 0, 0.045, Y - 0.05, Y, UPVC, { under: true });
  }
  if (fine) {
    const posts = [1.52, 2.57, 5.89, 6.93, 7.97, 9.0, 10.055, 11.04, 12.02], clear = (u) => (u > 2.6 && u < 5.84) || (u > 5.84 && u < 6.3 && false);
    for (const u of posts) box(u - 0.06, u + 0.06, W, W + 0.05, FOOT, HEAD - 0.12, POST, { under: false });
    for (const u of [C0 + 0.03, C1 - 0.03]) box(u - 0.03, u + 0.03, W - 0.02, W + 0.02, FOOT, HEAD - 0.12, POST);
    const spans = [[1.29, 1.46], [1.58, 2.51], [5.95, 6.87], [6.99, 7.91], [8.03, 8.94], [9.06, 9.995], [10.115, 10.98], [11.1, 11.96], [12.08, 12.2]], joint = (g, a, b, o, y) => { m.box(g, a, b, o - 0.01, o + 0.004, y - 0.009, y + 0.006, SHADE, { under: true }); };
    for (const [a, b] of spans) for (const y of [5.4, 4.82, 4.25]) if (!(y > 4.85 && [7, 9.06, 10.115].some((w) => Math.abs(w - a) < 0.05))) joint(f, a, b, W, y);
    for (const [g, s] of [[left, 1], [right, -1]]) for (let i = 0; i <= 7; i++) { const o = W - 0.05 - i * 1.035; if (o < B) break; m.box(g, s * o - 0.06, s * o + 0.06, 0, 0.028, FOOT, 5.95, POST); if (i < 7) for (const y of [5.4, 4.82, 4.25]) if (y < 4.85 || ![1, 2, 5].includes(i)) joint(g, Math.min(s * (o - 0.06), s * (o - 0.97)), Math.max(s * (o - 0.06), s * (o - 0.97)), 0, y); }
    // the three small lights, each hung at its head and standing open at the foot
    for (const [a, b, out] of [[7.05, 7.9, 0.17], [9.13, 9.97, 0.17], [10.14, 10.98, 0.15]]) {
      const [y0, y1] = [4.9, 5.86], o = W - 0.04; m.flat(f, [[a, o - 0.03, y0], [b, o - 0.03, y0], [b, o - 0.03, y1], [a, o - 0.03, y1]], [0, 1, 0], PAINTS.black);
      const E = 0.035, F = (p, q, y, z) => block(m, f, p, q, o - 0.02, o + 0.045, y, z, UPVC, { back: true }); F(a, a + E, y0, y1); F(b - E, b, y0, y1); F(a, b, y1 - E, y1); F(a, b, y0, y0 + E);
      const way = ([u, d, y]) => [u, o + 0.05 + d + ((y1 - y) / (y1 - y0)) * out, y], L = (p, q, y, z) => block(m, f, p, q, 0, 0.04, y, z, UPVC, { back: true, way }), c = a + 0.03, d = b - 0.03, lo = y0 + 0.03, hi = y1 - 0.02, w = 0.06; L(c, c + w, lo, hi); L(d - w, d, lo, hi); L(c + w, d - w, hi - w, hi); L(c + w, d - w, lo, lo + w);
      m.flat(f, [[c + w, 0.02, lo + w], [d - w, 0.02, lo + w], [d - w, 0.02, hi - w], [c + w, 0.02, hi - w]].map(way), [0, 1, 0], { ...GLASS, whole: true, door: 1, seed: 40, face: [b - a, y1 - y0], uv: (p) => [(p[0] - f.x) * f.t[0] + (p[2] - f.z) * f.t[1] - a, p[1] - y0] });
      box(a - 0.02, b + 0.02, W - 0.02, W + 0.05, y0 - 0.035, y0, UPVC); box(a - 0.04, b + 0.02, W, W + 0.03, y0 - 0.08, y0 - 0.035, LEAD);
    }
  }
  // the front door: two panes of dark glass in a white leaf, a letter plate between them; a white sill under it and the French doors
  if (m.level > 0) {
    { const o = W - 0.02, F = (a, b, y, z, t) => m.box(f, a, b, o - 0.03, o + t, y, z, UPVC, { under: true }); m.flat(f, [[2.65, o - 0.03, FLOOR], [4.76, o - 0.03, FLOOR], [4.76, o - 0.03, 5.87], [2.65, o - 0.03, 5.87]], [0, 1, 0], UPVC);
      if (fine) { F(2.65, 2.72, FLOOR, 5.87, 0.05); F(4.69, 4.76, FLOOR, 5.87, 0.05); F(2.72, 4.69, 5.8, 5.87, 0.05); }
      for (const [a, b, s] of [[2.73, 3.7, 1], [3.71, 4.68, -1]]) { const [p, q, y, z] = [a + 0.12, b - 0.12, FLOOR + 0.2, 5.69]; m.window(f, o, { u0: p - 0.02, u1: q + 0.02, y0: y - 0.02, y1: z + 0.02, style: 'one', make: 'casement', paint: UPVC, frame: 0.025, ajar: false }); if (!fine) continue; F(a, p, FLOOR + 0.03, 5.79, 0.035); F(q, b, FLOOR + 0.03, 5.79, 0.035); F(p, q, FLOOR + 0.03, y, 0.035); F(p, q, z, 5.79, 0.035);
        const h = s > 0 ? b - 0.06 : a + 0.06; m.box(f, h - 0.018, h + 0.018, o + 0.035, o + 0.05, 4.68, 4.92, GREY); m.box(f, Math.min(h, h - s * 0.13), Math.max(h, h - s * 0.13), o + 0.07, o + 0.088, 4.85, 4.872, GREY); m.box(f, h - 0.01, h + 0.01, o + 0.05, o + 0.08, 4.85, 4.872, GREY); } }
    const o = W - 0.02, D = (a, b, y, z, t = 0.05) => m.box(f, a, b, o - 0.03, o + t, y, z, UPVC, { under: true }); m.flat(f, [[4.82, o - 0.03, FLOOR], [5.8, o - 0.03, FLOOR], [5.8, o - 0.03, 5.87], [4.82, o - 0.03, 5.87]], [0, 1, 0], UPVC);
    for (const [y0, y1] of [[4.8, 5.8], [4.0, 4.69]]) { m.window(f, o, { u0: 5.03, u1: 5.66, y0, y1, style: 'one', make: 'casement', paint: UPVC, frame: 0.03, ajar: false }); }
    D(4.82, 5.03, FLOOR, 5.87); D(5.66, 5.8, FLOOR, 5.87); if (fine) { D(5.03, 5.66, 4.69, 4.8); D(5.03, 5.66, FLOOR, 4.0); D(5.03, 5.66, 5.8, 5.87); m.box(f, 5.19, 5.51, o + 0.05, o + 0.062, 4.71, 4.775, GREY); m.box(f, 5.69, 5.73, o + 0.05, o + 0.065, 4.72, 4.95, GREY); m.box(f, 5.58, 5.72, o + 0.085, o + 0.1, 4.86, 4.885, GREY); box(2.6, 4.8, W, W + 0.07, FLOOR - 0.07, FLOOR, UPVC); }
  }
  if (fine) { m.box(f, C0, C1, W, W + 0.02, 5.89, HEAD - 0.02, GREY, { under: true }); box(U0 + 0.05, U1 - 0.05, W + 0.02, W + 0.24, 5.93, 5.95, UPVC); box(U0 + 0.05, U1 - 0.05, W + 0.22, W + 0.25, 5.88, 6.03, GREY); } // the board behind the gutter

  // the low cream wall by the door, turned to the house at its left and falling away at its right
  if (m.level > 0) {
    const y = 4.27, t = 0.62; m.wall(f, { u0: 4.78, u1: 7.0, o: 0.8, y0: FOOT, top: [[4.78, y], [6.05, y], [6.45, y - 0.06], [6.75, 3.98], [7.0, 3.6]], look: CREAM }); m.wall(f.across(4.78, 0, -1), { u0: W, u1: 0.8, y0: FOOT, top: [[W, y], [0.8, y]], look: CREAM });
    m.flat(f, [[4.78, 0.8, y], [6.05, 0.8, y], [6.05, t, y], [4.78, t, y]], [0, 0, 1], CREAM); m.flat(f, [[6.05, 0.8, y], [6.75, 0.8, 3.98], [6.75, t, 3.98], [6.05, t, y]], [0.4, 0, 1], CREAM); m.flat(f, [[6.75, 0.8, 3.98], [7.0, 0.8, 3.6], [7.0, t, 3.6], [6.75, t, 3.98]], [1, 0, 1], CREAM);
    m.flat(f, [[4.78, W, y], [4.92, W, y], [4.92, 0.8, y], [4.78, 0.8, y]], [0, 0, 1], CREAM); m.flat(f, [[4.92, W, FOOT], [4.92, t, FOOT], [4.92, t, y], [4.92, W, y]], [1, 0, 0], CREAM); m.flat(f, [[4.92, t, FOOT], [6.05, t, FOOT], [6.05, t, y], [4.92, t, y]], [0, -1, 0], CREAM);
    m.flat(f, [[4.92, W, FLOOR - 0.03], [6.9, W, FLOOR - 0.03], [6.9, t, FLOOR - 0.03], [4.92, t, FLOOR - 0.03]], [0, 0, 1], of('concrete', 0xa9a294));
  }

  // the roof, its ridge yellow with lichen at the left end; the small white stack through it
  const lichen = ([x, y, z]) => { const u = (x - f.x) * f.t[0] + (z - f.z) * f.t[1], k = Math.max(0, 1 - (u - U0) / 1.1) * Math.max(0, 1 - (TOP - y) / 0.7); return SLATES.color.map((v, i) => Math.round(v + (lin(0x9a7a3a)[i] - v) * k * 0.9)); };
  m.roof(f, { u0: U0, u1: U1, mid: MID, ridge: TOP, front: [W, HEAD], back: [B, HB], cover: { ...SLATES, stain: lichen }, eaves: 0.27, spout: UPVC, tiles: of('concrete', 0x6d6659) });
  if (fine) m.mesh.bar(f.at(U0, MID, TOP + 0.13), f.at(U0 + 0.85, MID, TOP + 0.13), 0.125, of('concrete', 0x8a7a52), 8);
  for (const [u, s] of [[U0, -1], [U1, 1]]) for (const w of [1, -1]) { // white boards up the ends under the slates' edge
    const e = w > 0 ? W + 0.27 : B - 0.27, p = (o, h, i = 0) => [u - s * i, o, slope(o) + h]; m.flat(f, [p(MID, 0.04), p(e, 0.04), p(e, -0.15), p(MID, -0.15)], [s, 0, 0], UPVC); m.flat(f, [p(MID, -0.15), p(e, -0.15), p(e, -0.15, 0.3), p(MID, -0.15, 0.3)], [0, 0, -1], UPVC);
  }
  m.box(f, 3.0, 3.5, -4.32, -3.83, 8.4, 9.12, of('render', 0xf0eee6), { back: true }); if (m.level > 0) { m.box(f, 2.92, 3.57, -4.4, -3.75, 9.12, 9.17, FELT, { back: true, under: true }); m.box(f, 2.97, 3.53, -4.35, -3.8, 8.6, 8.85, LEAD, { back: true }); }

  // the dormer: slates hung on its face and cheeks, white windows on lead sills, a felt roof that runs back to the ridge behind a white gutter
  const [a, b, face, y0, y1] = [3.71, 10.84, W + 0.06, 6.0, 8.6], high = (o) => 8.68 + ((face - o) / (face - MID)) * 0.3;
  m.wall(f, { u0: a, u1: b, o: face, y0, top: [[a, y1], [b, y1]], look: HUNG, holes: [pane(3.8, 5.1, 6.81, 8.2, [0.49]), pane(6.04, 8.54, 6.81, 8.2, [0.25, 0.755]), pane(9.42, 10.64, 6.81, 8.2, [0.49])] });
  for (const [u, s] of [[a, -1], [b, 1]]) m.flat(f, [[u, face, y0], [u, face, high(face)], [u, MID, high(MID)], [u, MID, TOP - 0.1]], [s, 0, 0], HUNG);
  m.flat(f, [[a - 0.12, face + 0.1, high(face) + 0.03], [b + 0.08, face + 0.1, high(face) + 0.03], [b + 0.08, MID - 0.1, high(MID) + 0.03], [a - 0.12, MID - 0.1, high(MID) + 0.03]], [0, 0, 1], FELT);
  for (const [u, s] of [[a - 0.12, -1], [b + 0.08, 1]]) m.flat(f, [[u, face + 0.1, high(face) + 0.03], [u, MID - 0.1, high(MID) + 0.03], [u, MID - 0.1, high(MID) - 0.09], [u, face + 0.1, high(face) - 0.09]], [s, 0, 0], FELT);
  m.flat(f, [[a - 0.12, MID - 0.1, high(MID) + 0.03], [b + 0.08, MID - 0.1, high(MID) + 0.03], [b + 0.08, MID - 0.1, TOP - 0.1], [a - 0.12, MID - 0.1, TOP - 0.1]], [0, -1, 0], FELT);
  if (m.level > 0) box(a - 0.12, b + 0.08, face, face + 0.1, 8.55, 8.67, UPVC);
  if (near) { // the slates on its face one by one: great square ones, each its own shade, cut round the windows
    const rows = 9, tall = (8.56 - 6.25) / rows, gaps = [[3.73, 5.15], [5.98, 8.59], [9.35, 10.69]]; for (let j = 0; j < rows; j++) for (let u = a + 0.02 - 0.2 * (j % 2), i = 0; u < b - 0.02; i++) {
      const l = 0.3 + 0.22 * chance(i * 3.3 + j * 7.1), p = Math.max(a, u), q = Math.min(b, u + l), y = 6.25 + j * tall, z = y + tall, tone = 0.72 + 0.6 * chance(i * 5.9 + j * 2.7), look = { layer: LAYER.concrete, color: lin(0x6d665d).map((v) => v * tone) }; u += l; let bits = [[p, q]]; if (z > 6.7 && y < 8.17) for (const [g, h] of gaps) bits = bits.flatMap(([c, d]) => (d <= g || c >= h ? [[c, d]] : [[c, g], [h, d]].filter(([e, k]) => k - e > 0.03)));
      for (const [c, d] of bits) { m.flat(f, [[c + 0.004, face + 0.026, y - 0.03], [d - 0.004, face + 0.026, y - 0.03], [d - 0.004, face + 0.012, z], [c + 0.004, face + 0.012, z]], [0, 1, 0.1], look); m.flat(f, [[c + 0.004, face, y - 0.03], [d - 0.004, face, y - 0.03], [d - 0.004, face + 0.026, y - 0.03], [c + 0.004, face + 0.026, y - 0.03]], [0, 0, -1], PAINTS.black); }
    }
  }
  if (fine) {
    for (const [p, q] of [[3.8, 5.1], [6.04, 8.54], [9.42, 10.64]]) { box(p - 0.03, q + 0.03, face - 0.01, face + 0.05, 6.775, 6.81, UPVC); box(p - 0.07, q + 0.05, face, face + 0.035, 6.69, 6.775, LEAD); }
    box(a - 0.02, b, face, face + 0.06, 6.13, 6.25, LEAD); m.mesh.bar(f.at(a - 0.02, face + 0.06, 6.28), f.at(a - 0.02, face + 0.06, 8.5), 0.036, UPVC, 8); box(a - 0.09, a + 0.05, face + 0.01, face + 0.12, 8.36, 8.52, UPVC); // the pipe down its corner
    if (near) for (let u = a + 0.5; u < b; u += 1.15) box(u, u + 0.05, face + 0.1, face + 0.145, 8.56, 8.68, UPVC);
    m.pipe(f, C0 + 0.05, W, FOOT + 0.5, 5.8, UPVC); m.pipe(f, C1 - 0.02, W, FOOT + 0.5, 5.8, UPVC); for (const [u, e] of [[C0 + 0.05, W + 0.25], [C1 - 0.02, W + 0.25]]) m.mesh.bar(f.at(u, e, 5.96), f.at(u, W + 0.06, 5.72), 0.034, UPVC, 8);
    m.mesh.bar(left.at(-4.83, 0.1, FOOT + 0.4), left.at(-4.83, 0.1, 6.8), 0.055, GREY, 10); for (const y of [5.0, 5.9, 6.55]) m.mesh.bar(left.at(-4.83, 0.1, y), left.at(-4.83, 0.1, y + 0.07), 0.066, GREY, 10); // the grey soil pipe up the gable
  }
  // behind: a low wing under a sloping sheet of felt
  { const [p, q, o0, h0, h1] = [6.4, 10.65, -10.9, 5.75, 6.5], roof = [[p - 0.1, B, h1], [q + 0.1, B, h1], [q + 0.1, o0 - 0.15, h0], [p - 0.1, o0 - 0.15, h0]]; m.wall(back, { u0: -q, u1: -p, o: -o0, y0: FOOT, top: [[-q, h0], [-p, h0]], look: CREAM, holes: [pane(-10.0, -8.8, 4.7, 5.5, [0.5]), { u0: -8.0, u1: -7.1, y0: FLOOR - 0.1, y1: 5.6, style: 'door', leaf: 'half', paint: UPVC, sill: false, deep: 0.05 }] });
    for (const [u, s] of [[p, -1], [q, 1]]) m.flat(f, [[u, B, FOOT], [u, o0, FOOT], [u, o0, h0], [u, B, h1]], [s, 0, 0], CREAM); m.flat(f, roof, [0, -0.2, 1], FELT); if (m.level > 0) box(p - 0.1, q + 0.1, o0 - 0.17, o0 - 0.12, h0 - 0.14, h0 + 0.02, UPVC, { back: true }); }

  // the garden wall. Its face stands at o = 7.1; behind it earth to within a hand of its top
  const face1 = 7.1, soil = of('concrete', 0x6b5a45), dark = of('concrete', 0x3a3128), end = 11.2, top1 = 3.98, l0 = 0.28;
  m.wall(f, { u0: l0, u1: end, o: face1 - (fine ? 0.2 : 0), y0: 2.7, top: [[l0, top1 - 0.06], [end, top1 - 0.06]], look: fine ? dark : of('rubble', 0xb89b7b) });
  for (const [o0, o1, h0, h1] of [[face1 - 0.2, face1 - 0.7, top1 - 0.06, 3.9], [face1 - 0.7, face1 - 2.2, 3.9, 3.5]]) m.flat(f, [[l0, o0, h0], [end, o0, h0], [end, o1, h1], [l0, o1, h1]], [0, -0.1, 1], soil); m.flat(f, [[l0, face1 - 0.2, 2.7], [l0, face1 - 2.2, 2.7], [l0, face1 - 2.2, 3.5], [l0, face1 - 0.7, 3.9], [l0, face1 - 0.2, top1 - 0.06]], [-1, 0, 0], fine ? soil : of('rubble', 0xb89b7b));
  if (fine) {
    const stone = (u0, u1, h0, h1, i) => { faced(m, f, u0 - 0.012, u1 + 0.012, face1 - 0.09 + 0.04 * (chance(i * 5.3) - 0.5), h0 - 0.012, h1 + 0.012, 0.07 + 0.04 * Math.min(1, (u1 - u0) * 2), i * 1.9, TONES[Math.floor(chance(i * 7.7) * 7)]); };
    PX.forEach(([x0, h, x1, g], i) => { const [p, y] = onFace(x0, h, face1), [q, z] = onFace(x1, g, face1); stone(p, q, z, y, i); });
    const tail = onFace(1192, 540, face1)[0]; // beyond the photograph's edge, and behind the hedge that hides it: more of the same
    for (const [from, to] of [[onFace(884, 540, face1)[0], onFace(1042, 540, face1)[0]], [tail, end]]) for (const [row, y, h] of [[0, 3.0, 0.4], [1, 3.4, 0.3], [2, 3.7, 0.25]]) for (let u = from, i = 0; u < to - 0.08; i++) { const l = Math.min(to - u, (row ? 0.22 : 0.38) + 0.25 * chance(i * 3.7 + row * 11 + from)); stone(u + 0.01, u + l, y, y + h, 200 + i * 3 + row * 40 + from); u += l; }
    for (let k = 0; k < 6; k++) stone(l0 - 0.02, l0 + 0.3, 3.02 + 0.32 * (k % 3), 3.32 + 0.32 * (k % 3), 400 + k); // the corner's inner stones
  }
  // the fence at the left: brown slats, then two weathered panels
  if (m.level > 0) {
    const o = 0.6, slat = of('boards', 0x7a6040), worn = of('boards', 0x77797a), pale = of('boards', 0x9a9a92); for (let i = 0; i < (fine ? 8 : 4); i++) { const y = 3.5 + i * (fine ? 0.172 : 0.344); box(-3.2, 0.52, o, o + 0.022, y, y + (fine ? 0.125 : 0.25), slat, { back: true }); }
    for (const u of [-3.2, -1.35, 0.5]) box(u - 0.04, u + 0.045, o - 0.08, o, FOOT, 4.92, slat, { back: true });
    box(0.58, 1.72, o + 0.03, o + 0.05, 3.42, 4.6, worn, { back: true }); if (fine) { for (let i = 0; i < 9; i++) block(m, f, 0.62, 1.7, 0, 0.018, 0, 0.15, worn, { c: 0.003, way: ([u, d, y]) => [u, o + 0.05 + d + (0.13 - y) * 0.12, 3.45 + i * 0.125 + y] }); for (const u of [0.6, 1.1]) box(u - 0.02, u + 0.02, o + 0.05, o + 0.085, 3.42, 4.62, pale); box(0.56, 1.72, o + 0.03, o + 0.09, 4.59, 4.63, pale); }
    box(1.72, 1.8, o - 0.02, o + 0.08, FOOT, 4.77, worn, { back: true });
  }
  if (fine) for (const [u, o, y, k] of [[-0.35, 5.6, 4.41, 1], [0.24, 5.6, 4.36, 2], [0.44, 5.7, 4.44, 3], [-1.35, 5.8, 3.98, 4]]) for (const [d, e, h, w] of [[0, 0, 0, 0.095], [0.05, 0.03, 0.03, 0.065], [-0.3, 0.05, -0.22, 0.07]]) faced(m, f, u - w / 2 + d * 0.3, u + w / 2 + d * 0.3, o + e, y - w / 2 + h * 0.3, y + w / 2 + h * 0.3, 0.05, k, of('render', d ? 0xd8202c : 0xb0101c)); // the red roses
  // a stone wall across the garden's far side, where the survey has one
  m.box(f, 14.5, 14.95, -5.0, 4.6, 3.0, 4.78, of('rubble', 0xa08a70), { back: true });
}

const by = (build) => (mesh, level, b, Maker) => build(new Maker(mesh, level));
export const OLD_TOWN = { 233134936: by((m) => { gilstone(m); if (m.level > 0 && gardens.gilstone) plant(m.mesh, m.level > 1 ? gardens.gilstone : gardens.gilstone.filter(([, , , , size]) => size > 1), m.level); }) };
