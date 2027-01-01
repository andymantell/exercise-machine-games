// Three houses on the slope below Santamana, over Porthmellon, St Mary's, and the garage and hut between them: P84 and P85, both from the air and far off (about 6 and 3 pixels to a metre), P1631 from high above, and the laser survey, solved together within 3 pixels.
// A (OpenStreetMap 233004448): two storeys under a brown roof with clipped ends, white over stone, a dark boarded bay in its front. B (233004414): a white house with one gable to the front and a long roof beside it, a glazed lean-to at its left. C (233004437): a steep roof, a gable and a balcony in front, a lower wing behind that widens at its end.
// In each, u runs along the front from its left end as seen from outside, o outward; the fronts look north-east, C's nearly east. Heights are above mean sea level.
// Made as the photographs show them: by 2023 the survey has a flat-roofed part at A's left end and another before B's front, in no photograph, so they are left out.
// Judged: every back; A's stair to its side door, and that the opening in its bay is a window; B's stack in the valley; the lights of all windows; C's front below its balcony, which P85 has only at 3 pixels to a metre.
import { Frame, lin } from '../parts.js';
import { plant } from '../garden.js';
import OWN from './own.gen.js';
import { granite, lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { downpipe } from '../kit/fittings.js';
import { smallCar } from '../kit/vehicles.js';
import { castFlight } from '../kit/metal.js';
import { squareRails } from '../kit/porches.js';
import { bargeLine, crest, tiledFace } from '../kit/roofs.js';
import { flatBlock, gabledBlock, laidFlank, laidWall } from '../kit/walls.js';

const A = new Frame(821.6, -542.9, -0.4258, -0.9048), B = new Frame(844.2, -558.8, -0.3867, -0.9222), C = new Frame(833.7, -522.4, -0.3285, -0.9445);
const WHITE = of('render', 0xe3e1dc), CREAM = of('render', 0xe6e2d4), UPVC = gloss(0xf1f2f2), GREY = of('concrete', 0x9a958c), SHADE = of('render', 0xcfcdc8);
const UNDER = { ...of('concrete', 0x35332f), whole: true }, STONE = { tones: [0x6b6464, 0x766e6c, 0x605a5b, 0x807775, 0x676061].map(lin), look: of('rubble', 0x6b6565), swell: 0 };
const pane = (u0, u1, y0, y1, split = [], more = {}) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)) }, make: 'casement', paint: UPVC, frame: 0.065, deep: 0.1, ajar: false, sill: false, ledge: UPVC, ...more });
const door = (u0, u1, y0, y1, more = {}) => ({ u0, u1, y0, y1, style: 'door', leaf: 'half', paint: UPVC, frame: UPVC, deep: 0.1, sill: false, step: false, ...more });
const glass = (u0, u1, y0, y1) => door(u0, u1, y0, y1, { leaf: 'glazed', leaves: 2 });
const solid = (m, f) => (a, b, p, q, y, z, look) => m.box(f, a, b, p, q, y, z, { ...look, whole: true }, { under: true, back: true });
// One face of a roof with a dark sheet under its tiles, so that no light comes between them.
const face = (m, f, corners, kind, seed) => { tiledFace(m, f, corners, kind, seed); if (m.level > 2) { const [p, q, r] = corners, a = q.map((v, i) => v - p[i]), b = r.map((v, i) => v - p[i]), n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], k = 0.07 / Math.hypot(...n) * Math.sign(n[2]), low = corners.map((c) => c.map((v, i) => v - n[i] * k)); m.flat(f, low, n.map((v) => -v * Math.sign(n[2])), UNDER); m.flat(f, low, n.map((v) => v * Math.sign(n[2])), UNDER); } };
const tiles = (far, tones, moss, much, seed) => ({ far, tones, wide: 0.3, gauge: 0.34, growth: { tones: moss, grown: lichen({ ridge: 0.15, all: much, seed }) } });
// The edge of a roof along a wall: its board, its underside and a gutter, from the wall's face o to the tiles' foot e at height y.
const eaves = (m, f, a, b, o, e, y) => { const way = Math.sign(e - o); solid(m, f)(a, b, Math.min(o - way * 0.12, e), Math.max(o - way * 0.12, e), y - 0.2, y - 0.03, UPVC); if (m.level > 1) solid(m, f)(a, b, Math.min(e, e + way * 0.1), Math.max(e, e + way * 0.1), y - 0.11, y - 0.02, UPVC); };

// --- A: the house with the dark bay
const ROOF = tiles(0x56443f, [0x58463f, 0x4f3f3a, 0x604d45, 0x5b4840], [0x6b5443, 0x735a45], 0.04, 4), NAVY = { boards: { tones: [0x2f3344, 0x2b2f3f, 0x34394b, 0x31364a], look: of('boards', 0x2f3344), wide: 0.14, joint: of('render', 0x181a22), vary: 0.12 } };
function darkBay(m) {
  const f = A, some = m.level > 0.5, fine = m.level > 1, l = (v) => (some ? v : []), box = solid(m, f), L = 14.8, D = -9.3, M = -4.49, TOP = 24.2, K = 0.574, SPLIT = 19.1, y = (o) => TOP - K * Math.abs(o - M), F = 0.3, P = -9.6;
  const end = (foot) => { const d = (TOP - foot) / K; return [[D, y(D) - 0.06], [M - d, foot - 0.06], [M + d, foot - 0.06], [0, y(0) - 0.06]]; }, high = [[0, y(0) - 0.06], [L, y(0) - 0.06]];
  // white over stone; the stone stands a little proud
  laidWall(m, f, { u0: 0, u1: L, y0: SPLIT - 0.1, top: high }, { look: WHITE, holes: l([pane(1.1, 3.5, 20.25, 21.15, [1.9, 2.7]), pane(7.3, 9.0, 20.25, 21.15, [8.15])]) }, 1, 3);
  const low = { u0: -0.05, u1: L + 0.05, o: 0.06, y0: 15.2, top: [[-0.05, SPLIT], [L + 0.05, SPLIT]], holes: l([pane(0.9, 3.5, 17.4, 18.45, [1.77, 2.63]), glass(4.75, 6.0, 16.52, 18.5), pane(7.3, 8.95, 17.55, 18.45, [8.1]), pane(9.9, 12.6, 17.4, 18.45, [10.8, 11.7])].map((h) => ({ ...h, deep: 0.06, ledge: UPVC }))) };
  if (fine) granite(m, f, low, 'coursed', { ...STONE, seed: 6 }); else m.wall(f, { ...low, look: STONE.look }); box(-0.05, L + 0.05, 0, 0.1, SPLIT - 0.02, SPLIT + 0.06, UPVC);
  laidFlank(m, f, 0, -1, { o0: D, o1: 0, y0: 15.2, top: end(23.0) }, { look: WHITE, holes: l([pane(-5.2, -4.0, 20.3, 21.3, [-4.6])]) }, 5);
  laidFlank(m, f, L, 1, { o0: D, o1: 0, y0: 15.2, top: end(22.7) }, { look: WHITE, holes: l([pane(-2.15, -1.3, 20.35, 21.5)]) }, 7);
  laidWall(m, f.back(0, D), { u0: -17.2, u1: 0, y0: 17.5, top: [[-17.2, y(D) - 0.06], [0, y(D) - 0.06]] }, { look: WHITE, holes: l([pane(-15.9, -14.9, 20.2, 21.2), pane(-12.2, -10.6, 20.1, 21.2, [-11.4]), door(-8.6, -7.7, 18.5, 20.6), pane(-5.9, -4.6, 20.1, 21.2, [-5.25]), pane(-2.9, -1.4, 20.1, 21.2, [-2.15])]) }, 1, 9);
  // the wing on the north-west, under the same slope and a hip that runs on over it
  const H = (22.67 - 21.33) / (17.43 - 14.95), hip = (u) => 22.67 - H * (u - 14.95);
  laidWall(m, f, { u0: L, u1: 17.2, o: -5.1, y0: 16.5, top: [[L, hip(L) - 0.1], [17.2, hip(17.2) - 0.1]] }, { look: CREAM, holes: l([door(15.2, 16.1, 18.95, 21.0)]) }, 1, 11);
  laidFlank(m, f, 17.2, 1, { o0: D, o1: -5.1, y0: 16.5, top: hip(17.2) - 0.1 }, { look: CREAM, holes: l([pane(-7.8, -6.7, 20.1, 21.1, [-7.25])]) }, 13);
  // the roof
  const gl = { ...ROOF, growth: { ...ROOF.growth, grown: lichen({ ridge: 0.25, all: 0.1, seed: 8 }) } }, a = [2.2, M, TOP], b = [12.1, M, TOP], d0 = (TOP - 23.0) / K, d1 = (TOP - 22.67) / K, x0 = -0.2, x1 = 14.95;
  face(m, f, [a, b, [x1, M + d1, 22.67], [x1, F, y(F)], [x0, F, y(F)], [x0, M + d0, 23.0]], gl, 21);
  face(m, f, [a, b, [17.43, P, y(P)], [x0, P, y(P)], [x0, M - d0, 23.0]], ROOF, 23);
  face(m, f, [a, [x0, M + d0, 23.0], [x0, M - d0, 23.0]], gl, 25); face(m, f, [b, [x1, M + d1, 22.67], [x1, M - d1, 22.67]], ROOF, 27);
  face(m, f, [[x1 - 0.02, M - 0.42, 22.67], [x1 - 0.02, M - d1, 22.67], [17.43, P, y(P)], [17.43, M - 0.42, y(P)]], ROOF, 29);
  if (fine) { const r = of('concrete', 0x66524a), pale = of('concrete', 0xb5aca2), q = 0.02; crest(m, f, [a[0], M, TOP + q], [b[0], M, TOP + q], r, 0.09); crest(m, f, [b[0], M, TOP + q], [x1, M + d1, 22.67 + q], pale, 0.08); crest(m, f, [b[0], M, TOP + q], [17.43, P, y(P) + q], pale, 0.08); for (const s of [1, -1]) crest(m, f, [a[0], M, TOP + q], [x0, M + s * d0, 23 + q], r, 0.08); }
  eaves(m, f, x0, 9.8, 0, F, y(F)); eaves(m, f, 13.75, x1, 0, F, y(F)); eaves(m, f, x0, 17.43, D, P, y(P)); const g = f.across(0, 0, 1); eaves(m, g, 4.49 + 0.42, -P, 17.2, 17.43, y(P)); eaves(m, g, 4.49 - d1, 4.49 + 0.42, L, x1, 22.67); eaves(m, f.across(0, 0, -1), M - d0, M + d0, 0, -x0, 23.0);
  for (const [w, u, s, h, sides] of [[f.across(0, 0, -1), -x0 + 0.01, 1, 23.0, [1, -1]], [g, x1 + 0.01, -1, 22.67, [1]]]) for (const k of sides) { const d = (TOP - h) / K, far = k > 0 ? F : P; bargeLine(m, w, [[s * (M + k * d), h + 0.03], [s * far, y(far) + 0.03]].sort((p, q) => p[0] - q[0]), u, 0.2, { ...UPVC, whole: true }); }
  bargeLine(m, f, [[x1, 22.7], [17.43, y(P) + 0.03]], M - 0.41, 0.2, { ...UPVC, whole: true });
  // the bay: dark boards round a wide window, under a gable of its own
  const u0 = 9.85, u1 = 13.7, mid = 11.775, O = 0.5, top = 22.62, side = (u) => top - K * Math.abs(u - mid), v = 2.1;
  laidWall(m, f, { u0, u1, o: O, y0: 18.9, top: [[u0, side(u0) - 0.06], [mid, top - 0.06], [u1, side(u1) - 0.06]] }, { ...NAVY, look: NAVY.boards.look, holes: l([pane(10.3, 12.7, 19.98, 21.1, [11.1, 11.9], { deep: 0.06, style: { split: [1 / 3, 2 / 3], rails: [0.62] } })]) }, 1, 31);
  for (const [u, w] of [[u0, -1], [u1, 1]]) laidFlank(m, f, u, w, { o0: 0, o1: O, y0: 18.9, top: side(u) - 0.06 }, { ...NAVY, look: NAVY.boards.look }, 33); box(u0, u1, 0, O, 18.86, 18.95, UPVC); if (some) box(10.24, 12.76, O, O + 0.03, 19.55, 19.98, of('render', 0xc9ccd0));
  const e = O + 0.22, back = M + (TOP - top) / K; for (const s of [-1, 1]) { const q = [mid + s * v, top - K * v]; face(m, f, [[mid, e, top], [mid, back, top], [q[0], 0.15, q[1]], [q[0], e, q[1]]], ROOF, 35 + s); eaves(m, f.across(mid, 0, s), ...(s > 0 ? [-e, -0.1] : [0.1, e]), 1.925, v, q[1]); }
  bargeLine(m, f, [[mid - v, top - K * v + 0.03], [mid, top + 0.03], [mid + v, top - K * v + 0.03]], e + 0.01, 0.2, { ...UPVC, whole: true }); crest(m, f, [mid, e, top + 0.02], [mid, back, top + 0.02], of('concrete', 0x66524a), 0.08);
  box(11.65, 12.35, M - 0.3, M + 0.3, 23.6, 24.72, WHITE); box(11.58, 12.42, M - 0.37, M + 0.37, 24.7, 24.8, GREY);
  if (fine) { downpipe(m, f, 0.12, 0.06, 16.5, 21.3, UPVC); downpipe(m, f, 14.3, 0.06, 16.5, 21.3, UPVC); }
  // the stair along its end wall, up to the landing at the wing's door
  const DARK = of('render', 0x4a4440); box(L, 16.4, -5.1, -3.9, 18.72, 18.9, DARK); box(L + 0.02, 16.4, -5.1, -4.95, 16.5, 18.72, DARK); box(16.22, 16.38, -4.08, -3.92, 16, 18.72, DARK);
  castFlight(m, f, [L + 0.05, 15.95], [-0.05, 16.5], [-3.9, 18.9], { n: 13, look: DARK }); if (some) squareRails(m, f, [[16.34, -5.0], [16.34, -3.95], [16.0, -3.95]], 18.9, { high: 0.95, gap: 0.11, tones: [0x3b3431, 0x433b37] });
  if (fine) smallCar(m, f, 6.4, 4.7, 14.72, { turn: 0.06, look: gloss(0x3f7f9e, 'blue') }); // on the drive below it in P84
  // the walled terrace before the front
  const wall = { u0: 1.5, u1: 16.4, o: 1.7, y0: 13.6, top: [[1.5, 16.74], [16.4, 16.74]] }, rough = { ...STONE, tones: [0x57504d, 0x625a56, 0x4e4846, 0x6b625d].map(lin) };
  box(0, 16.4, 0, 1.4, 16.1, 16.5, of('concrete', 0x8d867c)); if (fine) granite(m, f, wall, 'coursed', { ...rough, seed: 12 }); else m.wall(f, { ...wall, look: STONE.look }); box(1.45, 16.45, 1.36, 1.76, 16.72, 16.82, of('concrete', 0xaaa194)); box(1.5, 16.4, 1.4, 1.69, 13.6, 16.72, STONE.look);
}

// --- B: the white house with the glazed lean-to
const PALE = tiles(0x746f6b, [0x76716c, 0x6e6965, 0x7e7973, 0x736d68], [0x827b6d, 0x87806f], 0.05, 14);
function whiteGables(m) {
  const f = B, some = m.level > 0.5, fine = m.level > 1, l = (v) => (some ? v : []), box = solid(m, f), F = -4.2, E = -3.95, N = -13.9, NE = -14.15, R = 3.75, T1 = 17.25, KL = 0.595, KR = 0.548, W = 7.4, r = -7.68, T2 = 16.85, KF = 0.569, KB = 0.552, BK = -11.6, BE = -11.85, L = 15.75, X = 15.98;
  const y1 = (u) => T1 - (u < R ? KL : KR) * Math.abs(u - R), y2 = (o) => T2 - (o > r ? KF : KB) * Math.abs(o - r), at = (y) => R + (T1 - y) / KR, j = at(y2(F)), d = 0.06, foot = 8.3, TOPW = y2(F) - d;
  laidWall(m, f, { u0: 0, u1: L, o: F, y0: foot, top: [[0, y1(0) - d], [R, T1 - d], [j, TOPW], [L, TOPW]] }, { look: WHITE, stain: { much: 0.12, cell: 0.14 }, holes: l([pane(1.2, 2.2, 13.95, 14.9, [1.7]), pane(3.5, 5.0, 13.95, 14.95, [4.0, 4.5]), pane(6.5, 7.35, 13.95, 14.9, [6.92]), pane(9.1, 9.8, 13.95, 14.65), pane(10.6, 11.35, 13.95, 14.65), pane(12.6, 14.8, 13.8, 14.68, [13.33, 14.07]), pane(1.1, 2.95, 11.3, 12.2, [2.0]), pane(4.3, 5.2, 11.3, 12.2), pane(7.5, 8.9, 11.3, 12.2, [8.2]), pane(11.15, 11.75, 11.3, 12.2), pane(12.3, 14.55, 11.25, 12.2, [13.05, 13.8])]) }, 1, 41);
  laidFlank(m, f, 0, -1, { o0: N, o1: F, y0: foot, top: y1(0) - d }, { look: WHITE }, 43);
  laidFlank(m, f, L, 1, { o0: BK, o1: F, y0: foot, top: [[BK, y2(BK) - d], [r, T2 - d], [F, TOPW]] }, { look: CREAM, holes: l([pane(-8.3, -7.2, 14.0, 15.0, [-7.75])]) }, 45);
  const back = f.back(0, N); laidWall(m, back, { u0: -W, u1: 0, y0: 10.5, top: [[-W, y1(W) - d], [-R, T1 - d], [0, y1(0) - d]] }, { look: WHITE, holes: l([pane(-4.6, -3.2, 14.1, 15.2, [-3.9])]) }, 1, 47); laidFlank(m, f, W, 1, { o0: N, o1: BK, y0: 10.5, top: y1(W) - d }, { look: WHITE }, 49);
  laidWall(m, f.back(0, BK), { u0: -L, u1: -W, y0: 10.5, top: [[-L, y2(BK) - d], [-W, y2(BK) - d]] }, { look: WHITE, holes: l([pane(-14.4, -13.0, 13.3, 14.35, [-13.7]), door(-11.6, -10.7, 12.3, 14.35), pane(-9.9, -8.7, 13.3, 14.35, [-9.3])]) }, 1, 51);
  // two roofs that meet in valleys
  const el = -0.4, er = 7.7, jf = at(y2(E)), ms = at(T2), ob = r - (T2 - y1(er)) / KB;
  face(m, f, [[R, E, T1], [R, NE, T1], [el, NE, y1(el)], [el, E, y1(el)]], PALE, 53); face(m, f, [[R, E, T1], [jf, E, y2(E)], [ms, r, T2], [R, r, T1]], PALE, 55); face(m, f, [[R, r, T1], [ms, r, T2], [er, ob, y1(er)], [er, NE, y1(er)], [R, NE, T1]], PALE, 57);
  face(m, f, [[ms, r, T2], [X, r, T2], [X, E, y2(E)], [jf, E, y2(E)]], PALE, 59); face(m, f, [[ms, r, T2], [X, r, T2], [X, BE, y2(BE)], [er, BE, y2(BE)], [er, ob, y1(er)]], PALE, 61);
  if (fine) { const c = of('concrete', 0x7a746e), q = 0.02, lead = of('concrete', 0x8f9194); crest(m, f, [R, E, T1 + q], [R, NE, T1 + q], c, 0.09); crest(m, f, [ms, r, T2 + q], [X, r, T2 + q], c, 0.09); crest(m, f, [ms, r, T2 - 0.01], [jf, E, y2(E) - 0.01], lead, 0.06); crest(m, f, [ms, r, T2 - 0.01], [er, ob, y1(er) - 0.01], lead, 0.06); }
  eaves(m, f, jf - 0.1, X, F, E, y2(E)); eaves(m, f, er, X, BK, BE, y2(BE)); eaves(m, f.across(0, 0, -1), NE, E, 0, -el, y1(el)); eaves(m, f.across(0, 0, 1), -BE, -NE, W, er, y1(er));
  const edge = { ...UPVC, whole: true }; bargeLine(m, f, [[el, y1(el) + 0.03], [R, T1 + 0.03], [jf, y2(E) + 0.03]], E + 0.01, 0.2, edge); bargeLine(m, f.back(0, 0), [[-er, y1(er) + 0.03], [-R, T1 + 0.03], [-el, y1(el) + 0.03]], -NE + 0.01, 0.2, edge); bargeLine(m, f.across(0, 0, 1), [[-E, y2(E) + 0.03], [-r, T2 + 0.03], [-BE, y2(BE) + 0.03]], X + 0.01, 0.2, edge);
  box(7.15, 7.95, -5.4, -4.65, 14.6, 16.6, WHITE); box(7.08, 8.02, -5.47, -4.58, 16.58, 16.68, GREY); if (some) { const [x, , z] = f.at(7.55, -5.02, 0); m.mesh.lathe({ x, z, sides: fine ? 12 : 6, rings: [[0.13, 16.66], [0.11, 16.95], [0.14, 16.97], [0.1, 17.0]], ...of('pantile', 0x9a6a52) }); }
  // the lean-to: glass over a white base in front and round its corner, rendered behind
  const U = -3.5, h = (u) => 14.2 + (u * 1.75) / 3.5, over = -3.7, G = (a, b, y0, y1, n) => pane(a, b, y0, y1, [], { frame: 0.05, deep: 0.05, style: { split: Array.from({ length: n - 1 }, (_, i) => (i + 1) / n), rails: [0.5], curtains: false } });
  laidWall(m, f, { u0: U, u1: 0, o: F + 0.02, y0: foot, top: [[U, h(U) - 0.12], [0, h(0) - 0.12]] }, { look: UPVC, holes: l([G(U + 0.12, -0.15, 10.75, 12.25, 4)]) }, 1, 63); laidFlank(m, f, U, -1, { o0: N + 0.7, o1: F + 0.02, y0: foot, top: h(U) - 0.12 }, { look: UPVC, holes: l([G(-7.3, F - 0.12, 10.75, 12.2, 4), door(-9.4, -8.5, 10.45, 12.22)]) }, 65);
  laidWall(m, f.back(0, N + 0.7), { u0: 0, u1: -U, y0: foot, top: [[0, h(0) - 0.12], [-U, h(U) - 0.12]] }, { look: WHITE }, 1, 67); const lid = { ...of('concrete', 0xb9bbba), whole: true }, p = F + 0.25, n = N + 0.5;
  m.flat(f, [[0, p, h(0)], [over, p, h(over)], [over, n, h(over)], [0, n, h(0)]], [-0.5, 0, 1], lid); bargeLine(m, f, [[over, h(over) + 0.02], [0, h(0) + 0.02]], p, 0.17, edge); bargeLine(m, f.back(0, 0), [[0, h(0) + 0.02], [-over, h(over) + 0.02]], -n, 0.17, edge); eaves(m, f.across(0, 0, -1), n, p, -U, -over, h(over) + 0.02);
  if (fine) { for (let o = p - 0.6; o > n; o -= 0.9) m.mesh.bar(f.at(0, o, h(0) + 0.02), f.at(over, o, h(over) + 0.02), 0.022, UPVC, 4); downpipe(m, f, 15.6, F, 9, 14.5, UPVC); downpipe(m, f, 0.1, F, 9, 14.6, UPVC); }
  box(-3.9, 16.2, F, F + 1.3, 8.2, 8.95, of('concrete', 0xb3aa9b)); // the pale path along its foot
}

// --- C: the steep-roofed house with the balcony
const BROWN = tiles(0x605a56, [0x625c57, 0x5a5450, 0x6a645e, 0x5e5853], [0x736b5d, 0x7a7160], 0.05, 24);
function steepRoof(m) {
  const f = C, some = m.level > 0.5, fine = m.level > 1, l = (v) => (some ? v : []), box = solid(m, f), L = 12.2, M = -5.67, TOP = 22.2, KF = 1.145, KB = 1.01, F = -2.4, E = -2.2, BK = -9.2, BE = -9.4, y = (o) => TOP - (o > M ? KF : KB) * Math.abs(o - M), d = 0.06, DECK = 16.6, x0 = -0.15, x1 = L + 0.15, edge = { ...UPVC, whole: true };
  laidWall(m, f, { u0: 0, u1: L, o: F, y0: 13, top: [[0, y(F) - d], [L, y(F) - d]] }, { look: WHITE, holes: l([glass(1.9, 3.6, DECK + 0.05, 18.2), glass(5.2, 6.8, DECK + 0.05, 18.2), pane(1.2, 3.0, 14.6, 15.9, [1.8, 2.4]), door(4.0, 4.9, 13.9, 15.95), pane(5.4, 6.8, 14.6, 15.9, [6.1])]) }, 1, 71);
  for (const [u, w, q] of [[0, -1, [pane(-6.6, -5.0, 19.4, 20.5, [-5.8]), pane(-7.6, -6.2, 17.3, 18.4, [-6.9])]], [L, 1, [pane(-6.4, -5.0, 19.4, 20.5, [-5.7]), pane(-5.2, -3.6, 17.3, 18.3, [-4.4])]]]) laidFlank(m, f, u, w, { o0: BK, o1: F, y0: 13, top: [[BK, y(BK) - d], [M, TOP - d], [F, y(F) - d]] }, { look: WHITE, holes: l(q) }, 73 + w);
  laidWall(m, f.back(0, BK), { u0: -L, u1: 0, y0: 15.5, top: [[-L, y(BK) - d], [0, y(BK) - d]] }, { look: WHITE, holes: l([pane(-3.9, -2.4, 17.2, 18.2, [-3.15]), door(-5.6, -4.75, 16.52, 18.4)]) }, 1, 77);
  face(m, f, [[x0, M, TOP], [x1, M, TOP], [x1, E, y(E)], [x0, E, y(E)]], BROWN, 79); face(m, f, [[x0, M, TOP], [x1, M, TOP], [x1, BE, y(BE)], [x0, BE, y(BE)]], BROWN, 81);
  eaves(m, f, x0, 7.2, F, E, y(E)); eaves(m, f, 11.2, x1, F, E, y(E)); eaves(m, f, x0, 6.5, BK, BE, y(BE)); eaves(m, f, 11.1, x1, BK, BE, y(BE)); for (const [w, s, u] of [[f.across(0, 0, 1), -1, x1], [f.across(0, 0, -1), 1, -x0]]) bargeLine(m, w, [[s * E, y(E) + 0.03], [s * M, TOP + 0.03], [s * BE, y(BE) + 0.03]].sort((p, q) => p[0] - q[0]), u + 0.01, 0.2, edge);
  // the front gable
  const g = f.across(9.2, 0, -1), c = of('concrete', 0x6b655f), T = 19.8, O = -0.65, hs = 2.0, K = 1.15, s1 = (u) => T - K * Math.abs(u - 9.2);
  laidWall(m, f, { u0: 7.2, u1: 11.2, o: O, y0: 13, top: [[7.2, s1(7.2) - d], [9.2, T - d], [11.2, s1(11.2) - d]] }, { look: WHITE, holes: l([pane(8.2, 10.2, 16.95, 18.15, [8.87, 9.53]), pane(8.2, 10.2, 14.6, 15.9, [8.87, 9.53])]) }, 1, 83); for (const [u, w] of [[7.2, -1], [11.2, 1]]) laidFlank(m, f, u, w, { o0: F, o1: O, y0: 13, top: s1(u) - d }, { look: WHITE }, 85 + w);
  const ob = M + (TOP - T) / KF, v = 2.12, e = O + 0.22; for (const s of [-1, 1]) face(m, f, [[9.2, e, T], [9.2, ob, T], [9.2 + s * v, F - 0.05, T - K * v], [9.2 + s * v, e, T - K * v]], BROWN, 87 + s); bargeLine(m, f, [[9.2 - v, T - K * v + 0.03], [9.2, T + 0.03], [9.2 + v, T - K * v + 0.03]], e + 0.01, 0.2, edge);
  eaves(m, f.across(9.2, 0, 1), -e, -F, hs, v, T - K * v); eaves(m, g, F, e, hs, v, T - K * v);
  // the balcony on both sides of it
  const WOOD = of('boards', 0x6e5a48), rails = { high: 0.85, gap: 0.12, tones: [0xb9b2a6, 0xc4bdb1, 0xaea799] }; for (const [a, b] of [[0, 7.2], [11.2, L]]) { box(a, b, F, -0.6, DECK - 0.22, DECK, WOOD); if (!some) box(a, b, -0.68, -0.6, DECK, DECK + 0.85, of('boards', 0xb9b2a6)); } for (const u of [0.1, 3.6]) box(u - 0.07, u + 0.07, -0.78, -0.64, 13, DECK - 0.2, WOOD);
  if (some) { squareRails(m, f, [[0.05, F + 0.05], [0.05, -0.66], [7.15, -0.66]], DECK, rails); squareRails(m, f, [[11.25, -0.66], [L - 0.05, -0.66], [L - 0.05, F + 0.05]], DECK, rails); }
  // the wing behind, lower, its ridge running back
  const R = 8.8, T3 = 21.0, N = -15.5, S = -11.6, meet = (h) => M - (TOP - h) / KB, white = { look: WHITE }, PARTS = [{ a: 6.6, b: 11.0, k: 0.85, o0: S, o1: BK + 0.5, seed: 91 }, { a: 5.8, b: 12.4, k: 0.42, o0: N, o1: S, seed: 95, holes: [[pane(-14.2, -12.9, 17.3, 18.5, [-13.55])], [pane(-14.2, -12.9, 17.3, 18.5, [-13.55])]] }];
  PARTS.forEach(({ a, b, k, o0, o1, seed, holes = [[], []] }, i) => {
    const h = (u) => T3 - k * Math.abs(u - R), last = i === 1, lip = last ? 0.2 : 0, line = (s) => (s > 0 ? [a, R, b] : [-b, -R, -a]).map((u) => [u, h(s * u) - d]);
    for (const [u, w, q] of [[a, -1, holes[0]], [b, 1, holes[1]]]) { laidFlank(m, f, u, w, { o0, o1, y0: 15.5, top: h(u) - d }, { ...white, holes: l(q) }, seed + w); const e = u + w * 0.2, g = last ? o1 + lip : meet(h(e)); face(m, f, [[R, last ? g : meet(T3), T3], [R, o0 - lip, T3], [e, o0 - lip, h(e)], [e, g, h(e)]], BROWN, seed + 2 + w); eaves(m, f.across(0, 0, w), ...(w < 0 ? [o0 - lip, last ? g : BE] : [last ? -g : -BE, lip - o0]), w * u, w * e, h(e)); }
    if (!last) return; laidWall(m, f, { u0: a, u1: b, o: o1, y0: 15.5, top: line(1) }, white, 1, seed + 5); laidWall(m, f.back(0, o0), { u0: -b, u1: -a, y0: 15.5, top: line(-1) }, { ...white, holes: l([pane(-9.8, -7.8, 17.3, 18.6, [-9.13, -8.47])]) }, 1, seed + 7);
    for (const [g, out, s] of [[f, o1 + lip, 1], [f.back(0, 0), lip - o0, -1]]) bargeLine(m, g, [a - 0.2, R, b + 0.2].map((u) => [s * u, h(u) + 0.03]).sort((p, q) => p[0] - q[0]), out + 0.01, 0.2, edge);
  });
  if (fine) { const q = 0.02; crest(m, f, [x0, M, TOP + q], [x1, M, TOP + q], c, 0.09); crest(m, f, [9.2, e, T + q], [9.2, ob, T + q], c, 0.08); crest(m, f, [R, N - 0.2, T3 + q], [R, meet(T3), T3 + q], c, 0.09); downpipe(m, f, 0.12, F, DECK, 18.1, UPVC); }
  box(5.05, 5.75, M - 0.35, M + 0.25, 21.5, 23.1, WHITE); box(4.98, 5.82, M - 0.42, M + 0.32, 23.08, 23.18, GREY);
}

// --- the garage under A's drive, and the white hut beside B
const spot = (f) => (u, o) => { const p = f.at(u, o, 0); return [p[0], p[2]]; };
function garage(m) { const at = spot(A); flatBlock(m, [at(-5.6, 5.6), at(0, 5.6), at(0, 1.8), at(-5.6, 1.8)], { y0: 13.2, top: 17.4, look: of('render', 0x8f867c), sunk: 0.05, cope: of('concrete', 0x8b867f), roof: of('concrete', 0x77736f) }); }
function hut(m) {
  const l = (v) => (m.level > 0.5 ? v : []), RED = gloss(0x6b2420, 'red');
  gabledBlock(m, B, { u0: -11, u1: -5.5, ridge: [-16.55, 16.4], front: { o: -14.7, eave: [-14.45, 15.45] }, back: { o: -18.4, eave: [-18.65, 15.45] }, foot: 11.2, over: [0.15, 0.15], cover: of('concrete', 0xa3a5a6), spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.16 }, seed: 5, walls: {
    front: { look: WHITE, holes: l([pane(-10.1, -9.3, 14.0, 14.8), pane(-7.7, -5.95, 13.75, 14.95, [-6.8])]) }, back: { look: WHITE }, left: { look: WHITE }, right: { look: RED, boards: { tones: [0x5e2622, 0x672a25, 0x572320], look: RED }, holes: l([door(-16.5, -15.6, 12.9, 14.95, { paint: RED, frame: RED })]) } } });
}
const garden = (m) => { if (m.level > 0.5) plant(m.mesh, OWN.gardens.belowsantamana, m.level); };
export const BELOW_SANTAMANA = { 233004448: built(darkBay, garden), 233004414: built(whiteGables), 233004437: built(steepRoof), 992580422: built(garage), 992580421: built(hut) };
