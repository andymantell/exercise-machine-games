// Porth Hellick House, St Mary's (OpenStreetMap 233169416): a long white bungalow under hipped slate roofs, with a raised terrace, a blue rail and a blue pergola along its south front.
// Read from P594 (August 2015), taken through a long lens from Porth Hellick Down, 840 m to the south-east; its camera was solved together with the laser survey. u runs along the south front from its west end, o out from it, metres over mean sea. The land's own plants: tools/scenery/own/porthhellickhouse.json.
// Judged, not seen: the west and north sides and the back, whose roofs come from the survey, are left without openings; the terrace's west end.
// Not certain: the blue box on the lawn with flowers on it may be a planter or a covered tub; it is made as the photograph has it.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { fitted } from '../hewn.js';
import { block } from '../kit.js';
import { built, gloss, hexes, of, xz } from '../kit/basics.js';
import { blockStack, turnedPot } from '../kit/chimneys.js';
import { bentPipe, flagpole, hoseCoil, ironWheel } from '../kit/fittings.js';
import { flowerpot, whiteChair, whiteTable } from '../kit/furniture.js';
import { grow, leafMound, set, spikeClump, youngSpruce } from '../kit/planting.js';
import { crest, slateSlope, solarPanels } from '../kit/roofs.js';
import { laidFlank, laidWall, OLD_RUBBLE } from '../kit/walls.js';
import { boxSash, casement } from '../kit/windows.js';
import { slatPergola, veeRail } from '../kit/yardwalls.js';

const AT = [1989.003, -1002.831, 0.9503, -0.3113], FOOT = 20.6, FLOOR = 22.14, EAVE = 24.66, TOP = 26.77, OVER = 0.345, BACK = -7.5, IN = -1.36, NORTH = -16.16;
const WHITE = of('render', 0xeceeef), TRIM = gloss(0xf2f4f5), BLUE = gloss(0x294f70), SILL = of('concrete', 0xcfd2d2), PALE = of('concrete', 0x8f8d85), BLACK = gloss(0x1b1d20, 'black');
const SLATES = { slate: [0x45464d, 0x4d4e55, 0x3f4047, 0x55555a], growth: [0x6a6862, 0x77746a, 0x5d5c5a], wide: 0.3, gauge: 0.22, vary: 0.1 };
const light = (a, b, c, d, split, vent = 0.52, more) => casement(a, b, c, d, { split, vent: Array.from({ length: split.length + 1 }, () => vent), grid: [3, 2], head: [3, 2] }, { paint: TRIM, frame: 0.07, deep: 0.1, ...more }), glazed = (a, b, c, d) => ({ u0: a, u1: b, y0: c, y1: d, make: 'casement', style: { split: [], vent: [0], grid: [3, 5] }, paint: TRIM, frame: 0.08, deep: 0.12, ajar: false, sill: false });
const three = (a, b) => light(a, b, 22.65, 24.42, [0.2, 0.8]);
const WEST = [light(1.38, 4.6, 22.45, 24.2, [0.2, 0.46, 0.73])], CORNER = [light(-0.98, -0.06, 22.45, 24.2, [0.5])], MIDDLE = [glazed(6.2, 7.1, FLOOR, 24.3), glazed(7.1, 8.0, FLOOR, 24.3), three(9.9, 11.7), glazed(13.4, 14.1, FLOOR, 24.35), light(14.1, 14.75, FLOOR + 0.1, 24.35, [], 0)], EASTWING = [three(18.0, 19.9)];
const SASH = [boxSash(-5.82, -5.18, 23.1, 24.45, 2, { paint: TRIM, frame: 0.07, deep: 0.09 })], LEAN = [light(-9.69, -7.72, 22.4, 23.65, [0.33, 0.67], 0.64), glazed(-10.65, -9.69, FLOOR, 23.65), light(-13.8, -12.6, 22.4, 23.65, [0.5], 0.64)];

function walls(m) {
  const f = new Frame(...AT), W = { look: WHITE }, flat = (list) => (m.level > 1 ? list ?? [] : (list ?? []).map((h) => ({ ...h, deep: 0.01 }))), r = f.back(0, 0), level = (a, b, y = EAVE + 0.04) => [[a, y], [b, y]], face = (g, u0, u1, o, holes, y, seed) => laidWall(m, g, { u0, u1, o, y0: FOOT, top: level(u0, u1, y) }, { ...W, holes: flat(holes) }, 1, seed), flank = (u, way, o0, o1, holes, y = EAVE + 0.04) => laidFlank(m, f, u, way, { o0, o1, y0: FOOT, top: y }, { ...W, holes: flat(holes) });
  face(f, 0, 4.68, 0, WEST); face(f, 4.68, 16.9, IN, MIDDLE); face(f, 16.9, 21.33, 0, EASTWING); flank(0, -1, BACK, 0); flank(4.68, 1, IN, 0, CORNER); flank(16.9, -1, IN, 0); flank(21.33, 1, -7.35, 0, SASH);
  face(f, 21.3, 21.54, -7.35); face(r, -12.8, 0, -BACK); flank(12.8, -1, NORTH, BACK); flank(21.54, 1, NORTH, -7.35, LEAN, 23.98); laidWall(m, r, { u0: -21.54, u1: -12.8, o: -NORTH, y0: FOOT, top: [[-21.54, 23.98], [-18.3, 24.66], [-12.8, 24.66]] }, W);
  if (m.level < 2) return;
  for (const [o, list] of [[0, [...WEST, ...EASTWING]], [IN, [MIDDLE[2]]]]) for (const h of list) m.box(f, h.u0 - 0.06, h.u1 + 0.06, o - 0.06, o + 0.07, h.y0 - 0.07, h.y0, SILL, { under: true });
  const e = f.across(21.33, 0, 1); m.box(e, 5.1, 5.9, -0.05, 0.08, 23.02, 23.1, SILL, { under: true }); hoseCoil(m, e, 6.2, 22.35, gloss(0x1f7a55, 'green')); bentPipe(m, e, [[7.2, 0.3, 24.55], [7.2, 0.07, 24.35], [7.2, 0.07, 21.3]], TRIM, 0.04);
  turnedOrnament(m, f);
}
// The round thing on the wall between door and window: dark, about 25 cm across.
function turnedOrnament(m, f) { const n = 14, R = Array.from({ length: n }, (_, i) => [9.35 + 0.13 * Math.cos((i / n) * 6.2832), IN + 0.03, 23.6 + 0.13 * Math.sin((i / n) * 6.2832)]); m.flat(f, R, [0, 1, 0], of('concrete', 0x5d5f63)); R.forEach((p, i) => { const q = R[(i + 1) % n]; m.flat(f, [[p[0], IN, p[2]], [q[0], IN, q[2]], q, p], [p[0] - 9.35, 0, p[2] - 23.6], of('concrete', 0x5d5f63)); }); }

function roofs(m) {
  const f = new Frame(...AT), w = f.across(0, 0, -1), e = f.across(0, 0, 1), b = f.back(0, 0), A = -4.29, B = BACK - OVER, low = IN + OVER, mix = (p, q, run) => (v) => p + ((q - p) * v) / run; let n = 0;
  const slope = (g, top, foot, [a, c], [p, q], more) => { const run = Math.hypot(foot[0] - top[0], foot[1] - top[1]); slateSlope(m, g, { top, foot, left: mix(a, p, run), right: mix(c, q, run), kind: SLATES, gold: lichen({ ridge: 0.08, all: 0.04, seed: 3 + n }), seed: 11 + n++, wide: 0.3, gauge: 0.22, eave: TRIM, trough: false, ...more }); };
  const hip = (...P) => { for (let i = 1; i < P.length; i++) crest(m, f, P[i - 1], P[i], PALE, 0.075); };
  slope(f, [A, TOP], [low, EAVE], [2.93, 19.13], [5.03, 16.555]); slope(b, [-A, TOP], [-B, EAVE], [-19.13, -2.93], [-21.675, OVER]); // the long range
  slope(w, [-2.93, TOP], [OVER, EAVE], [A, -2.72], [B, OVER]); slope(f, [-2.72, TOP], [OVER, EAVE], [2.93, 2.93], [-OVER, 5.03]); slope(e, [2.93, TOP], [5.03, EAVE], [2.72, -A], [-OVER, -low]); // its west end
  slope(w, [-19.13, TOP], [-16.555, EAVE], [A, -2.59], [low, OVER]); slope(f, [-2.59, TOP], [OVER, EAVE], [19.13, 19.13], [16.555, 21.675]); slope(e, [19.13, TOP], [21.675, EAVE], [2.59, 4.29], [-OVER, 7.845]); // and its east
  const T = 26.31, N = NORTH - OVER; slope(w, [-15.65, T], [-12.455, EAVE], [-13.8, -4.8], [N, -6.2]); slope(b, [13.8, T], [-N, EAVE], [-15.65, -15.65], [-18.77, -12.455]); slope(e, [15.65, T], [18.3, 24.91], [4.8, 13.8], [6.9, 16.1]); slope(e, [18.3, 24.9], [21.86, 23.94], [7.35, 16.1], [7.35, 16.505], { eave: BLUE }); // the range behind, and the long lean-to at its foot
  hip([2.93, A, TOP + 0.04], [19.13, A, TOP + 0.04]); hip([-OVER, OVER, EAVE], [2.93, -2.72, TOP + 0.04], [2.93, A, TOP + 0.04], [-OVER, B, EAVE]); hip([16.555, OVER, EAVE], [19.13, -2.59, TOP + 0.04], [19.13, A, TOP + 0.04], [21.675, B, EAVE]); hip([21.675, OVER, EAVE], [19.13, -2.59, TOP + 0.04]); hip([5.03, OVER, EAVE], [2.93, -2.72, TOP + 0.04]); hip([15.65, -6, T + 0.03], [15.65, -13.8, T + 0.03], [18.3, -16.1, 24.93]); hip([15.65, -13.8, T + 0.03], [12.455, N, EAVE]);
  // white gutters along the eaves that show
  if (m.level > 1) for (const [g, a, c, o] of [[f, -OVER, 5.03, OVER], [f, 5.03, 16.555, low], [f, 16.555, 21.675, OVER], [e, -OVER, 7.845, 21.675], [e, -OVER, -low, 5.03], [w, low, OVER, -16.555], [w, B, OVER, OVER]]) m.box(g, a, c, o, o + 0.09, EAVE - 0.09, EAVE - 0.01, TRIM, { under: true, back: true });
  solarPanels(m, f, { u0: 6.3, u1: 14.85, top: [-4.0, 26.58], foot: [-1.45, 24.94], across: 9, lift: 0.13, cells: gloss(0xcfd6dd, 'grey') });
}
function stacks(m) {
  const f = new Frame(...AT), pot = (u, o, y, look, k) => m.level >= 1 && turnedPot(m, f, u, o, [[0.15, y], [0.15, y + 0.3 * k], [0.17, y + 0.31 * k], [0.17, y + 0.37 * k], [0.1, y + 0.37 * k], [0.001, y + 0.34 * k]], look);
  for (const [u, o, y0, y1] of [[4.83, -4.29, 26.2, 27.66], [16.55, -4.29, 26.2, 27.7], [15.65, -12.9, 25.8, 27.15]]) { blockStack(m, f, u, o, 0.64, 0.64, y0, y1, WHITE); if (m.level > 1) m.box(f, u - 0.35, u + 0.35, o - 0.35, o + 0.35, y1 - 0.02, y1 + 0.08, WHITE, { back: true, under: true }); }
  pot(4.83, -4.29, 27.74, of('concrete', 0x33353a), 0.85); pot(15.65, -12.9, 27.23, WHITE, 0.45); if (m.level > 1) { for (const s of [-1, 1]) m.box(f, 16.55 + s * 0.11 - 0.035, 16.55 + s * 0.11 + 0.035, -4.42, -4.16, 27.78, 28.1, WHITE, { back: true }); m.box(f, 16.39, 16.71, -4.45, -4.13, 28.1, 28.2, WHITE, { back: true, under: true }); m.box(f, 16.5, 16.6, -4.38, -4.2, 27.78, 28.05, BLACK, { back: true }); m.mesh.bar(f.at(5.35, -4.6, 26.3), f.at(5.35, -4.6, 29.35), 0.025, gloss(0x9a9ea2, 'grey'), 6); m.mesh.bar(f.at(17.4, -6.9, 25), f.at(17.4, -6.9, 25.55), 0.05, TRIM, 8); }
}
const STONE = { tones: hexes([0x7d7266, 0x8c8073, 0x6e655b, 0x978a7a, 0x857462]), mortar: of('concrete', 0x8a7f70), lay: fitted, size: [0.3, 0.2], big: 0.2, small: 0.4, joint: 0.03, pale: 0.2, cell: 0.08, out: 0.016 }, RUB = { ...OLD_RUBBLE, tones: STONE.tones, mortar: STONE.mortar, look: of('coursed', 0x7f7468) };
function terrace(m) {
  const f = new Frame(...AT), fine = m.level > 1, flag = of('concrete', 0xa19a8e), R = 1.95, E = 21.6, face = { hewn: STONE, stone: RUB, look: RUB.look };
  m.flat(f, [[4.68, IN, FLOOR], [4.68, R, FLOOR], [E, R, FLOOR], [E, -0.01, FLOOR], [16.9, -0.01, FLOOR], [16.9, IN, FLOOR]].slice(0, 3).concat([[E, IN, FLOOR]]), [0, 0, 1], flag);
  laidWall(m, f, { u0: 4.68, u1: E, o: R, y0: FOOT, top: [[4.68, FLOOR], [E, FLOOR]] }, face, 1, 5); laidFlank(m, f, E, 1, { o0: 0, o1: R, y0: FOOT, top: FLOOR }, { look: of('render', 0x2c2b2b) }); laidFlank(m, f, 4.68, -1, { o0: 0, o1: R, y0: FOOT, top: FLOOR }, face, 7);
  veeRail(m, f, [[12.3, R - 0.07], [E - 0.06, R - 0.07], [E - 0.06, 0.05]], FLOOR, { high: 0.8, posts: 1.95, paint: BLUE });
  // the pergola: blue posts and beams, a pale cover of laths nearly shut
  const y = (o) => 24.33 + 0.27 * ((1.9 - o) / 3.2); for (const u of [7.9, 10.0, 12.3]) m.box(f, u - 0.055, u + 0.055, 1.84, 1.95, 21.4, y(1.9), BLUE, { back: true }); m.box(f, 4.7, 12.4, 1.84, 1.96, 24.16, 24.33, BLUE, { back: true, under: true }); m.box(f, 4.7, 12.4, IN + 0.0, IN + 0.09, 24.4, 24.55, BLUE, { under: true });
  for (const u of [7.9, 10.0, 12.3]) { m.flat(f, [[u + 0.05, 1.9, 24.16], [u + 0.05, IN, 24.42], [u + 0.05, IN, 24.58], [u + 0.05, 1.9, 24.33]], [1, 0, 0], BLUE); m.flat(f, [[u - 0.05, 1.9, 24.16], [u - 0.05, IN, 24.42], [u - 0.05, IN, 24.58], [u - 0.05, 1.9, 24.33]], [-1, 0, 0], BLUE); if (fine) m.box(f, u - 0.05, u + 0.05, -0.85, -0.75, FLOOR, 24.5, BLUE, { back: true }); }
  const lath = of('boards', 0xb9a88c), k = m.level > 2 ? 26 : m.level > 1 ? 10 : 1; for (let i = 0; i < k; i++) { const a = 2.05 - (3.35 * i) / k, c = 2.05 - (3.35 * (i + (k > 1 ? 0.86 : 1))) / k; m.flat(f, [[4.7, a, y(a) + 0.02], [12.45, a, y(a) + 0.02], [12.45, c, y(c) + 0.02], [4.7, c, y(c) + 0.02]], [0, 0, 1], lath); m.flat(f, [[4.7, a, y(a)], [12.45, a, y(a)], [12.45, c, y(c)], [4.7, c, y(c)]], [0, 0, -1], lath); }
  if (!fine) return;
  // steps down to the lawn between two posts, tables and chairs, pots
  for (const [i, h] of [[0, 21.96], [1, 21.78]]) m.box(f, 8.05, 9.85, R, R + 0.32 * (i + 1), 21.2, h, flag, { back: true });
  whiteTable(m, f, 11.0, 0.4, FLOOR, 0.42); whiteTable(m, f, 12.9, 0.2, FLOOR, 0.5); for (const [u, o, a] of [[10.3, 0.5, 1.4], [11.7, 0.3, -1.5], [12.2, 0.9, 2.6], [13.6, 0.0, -1.3], [12.9, -0.6, 0.1]]) whiteChair(m, f, u, o, FLOOR, a);
  for (const [u, o, s] of [[9.0, -0.9, 0.7], [12.6, -1.0, 0.8], [15.4, -0.9, 0.55], [16.4, 1.4, 0.5], [18.2, 1.5, 0.5], [13.9, 1.5, 0.55], [20.3, 1.5, 0.45]]) flowerpot(m, f, u, o, FLOOR, s);
  set(m, f, [['redpetunias', 9.0, -0.9, 22.5, 0.5, 1], ['leafy', 12.6, -1.0, 22.5, 0.9, 2], ['redpetunias', 13.9, 1.5, 22.4, 0.4, 3], ['leafy', 15.4, -0.9, 22.4, 0.4, 4], ['redpetunias', 11.0, 0.4, 22.85, 0.25, 5]]);
  // the cart wheel leaning at the terrace's east end, the flagpole and the blue box
  const g = f.across(E, 0, 1), cart = gloss(0xc9b45c, 'yellow'); ironWheel(m, g, -1.15, 0.28, 20.85, 0.55, { spokes: 14, lean: 0.2, look: cart });
}
function lawn(m) {
  const f = new Frame(...AT), fine = m.level > 1; grow(m, 'porthhellickhouse'); flagpole(m, f, 20.45, 5.5, 20.6, 27.0, { r: 0.05, look: gloss(0xe9ecee) });
  const box = [9.3, 10.9, 5.2, 6.7]; m.box(f, ...box, 21.1, 22.12, BLUE, { back: true }); if (fine) { const dark = gloss(0x24496a), [a, b, c, d] = box; for (let i = 1; i < 11; i++) { const u = a + ((b - a) * i) / 11; m.box(f, u - 0.008, u + 0.008, d, d + 0.006, 21.2, 22.02, dark); } for (let i = 1; i < 10; i++) { const o = c + ((d - c) * i) / 10; const q = f.across(b, 0, 1); m.box(q, -o - 0.008, -o + 0.008, 0, 0.006, 21.2, 22.02, dark); } m.box(f, a - 0.05, b + 0.05, c - 0.05, d + 0.05, 22.1, 22.2, gloss(0x3a5f80), { back: true, under: true }); set(m, f, [['redpetunias', 9.8, 5.9, 22.2, 0.4, 1], ['greenmadeira', 10.2, 6.1, 22.2, 0.4, 2], ['redpetunias', 10.6, 5.8, 22.2, 0.4, 3]]); }
  if (m.level > 1) m.mesh.bar(f.at(16.5, 4.3, 21.3), f.at(20.2, 4.1, 21.12), 0.04, gloss(0xdad6c6), 6);
  const G = (...l) => l.map((c) => of('render', c)), at = (u, o, y) => { const [x, z] = xz(f, u, o); return [x, z, y]; }, dark = G(0x3b4a24, 0x475830, 0x31401e, 0x52623a), vine = G(0x5d7436, 0x6f853e, 0x4b602c, 0x88914a);
  leafMound(m, at(22.9, -1.1, 20.9), 1.75, 3.6, { looks: dark, many: 420, size: 0.07, core: 0.93, seed: 3 }); leafMound(m, at(-3.5, 3.5, 21.9), 1.9, 2.9, { looks: G(0x6d7546, 0x7d8450, 0x5c663a), flower: G(0xc9bd7a), flowers: 0.2, many: 380, size: 0.07, core: 0.93, seed: 5 }); leafMound(m, at(1.5, 11.5, 21.4), 1.45, 2.2, { looks: dark, many: 420, size: 0.07, core: 0.9, seed: 7 }); leafMound(m, at(8.6, 13.2, 21.0), 1.5, 1.7, { looks: dark, many: 420, size: 0.07, core: 0.88, seed: 9 }); leafMound(m, at(10.6, 13.0, 21.0), 1.2, 1.5, { looks: dark, many: 420, size: 0.07, core: 0.88, seed: 10 });
  const green = (u, o, y, r, h, n) => leafMound(m, at(u, o, y), r, h, { looks: dark, many: 380, size: 0.075, core: 0.9, seed: n }); for (const [i, p] of [[23.6, -12.6, 21.3, 1.5, 2.2], [25.2, -14.2, 21.1, 1.6, 2.4], [24.4, -16.4, 21.2, 1.7, 2.6], [23.5, -7.9, 21.3, 0.9, 1.1], [-1.3, 4.3, 21.9, 1.0, 1.5], [-5.8, 0.8, 22.1, 1.9, 2.9], [-7.8, 5.5, 21.9, 1.7, 2.5], [11.5, 2.5, 21.6, 0.5, 0.8], [13.3, 2.6, 21.5, 0.55, 0.9], [14.3, 2.6, 21.4, 0.7, 1.15]].entries()) green(...p, i + 40);
  youngSpruce(m, at(24.3, -10.4, 21.2), 1.35, 3.1, { seed: 3 }); const coral = G(0xe0684a, 0xd8583f, 0xe98560, 0xcf5040);
  for (const [i, [u, o, y, r, h, k]] of [[22.3, 1.2, 20.9, 0.4, 1.05], [22.5, 0.5, 20.9, 0.45, 1.25], [22.2, -0.1, 21.0, 0.4, 1.2], [22.9, 1.0, 20.9, 0.4, 1.0], [21.95, -4.6, 21.3, 0.35, 0.8, 1], [22.0, -5.2, 21.3, 0.4, 0.85, 1], [22.1, -5.8, 21.4, 0.4, 0.8, 1], [14.7, 2.9, 21.5, 0.5, 1.05, 1]].entries()) spikeClump(m, at(u, o, y), r, h, { n: 20, seed: i + 3, ...(k && { looks: coral }) });
  // the creeper on the west wing's corner and along the pergola's end
  for (const [i, [u, o, y, r, h]] of [[0.25, 0.25, 21.6, 0.75, 1.6], [0.15, 0.1, 22.8, 0.5, 1.9], [1.35, 0.3, 22.2, 0.45, 1.5], [1.6, 0.35, 23.5, 0.42, 0.9], [2.6, 0.5, 24.15, 0.5, 0.4], [3.7, 0.3, 24.3, 0.6, 0.65], [4.7, 1.2, 24.3, 0.6, 0.35]].entries()) leafMound(m, at(u, o, y), r, h, { looks: vine, many: 520, size: 0.07, core: 0.75, seed: i + 20 });
}
export const PORTH_HELLICK_HOUSE = { 233169416: built(walls, roofs, stacks, terrace, lawn) };
