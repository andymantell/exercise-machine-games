// The Strand, Hugh Town, its west end: W, the white house that is the Catholic church, Our Lady Star of the Sea (OpenStreetMap 992434249; the map gives the name to Anjeric by mistake); S, the small white house set back beside it (992434248); A, Anjeric, the guest house with the slate mansard (232960431). P182, P668, P112, P24, P80, P22.
// Solved together with the three houses east of them (strandwest.js). Colours and windows as in P182.
// Not seen, so judged: the backs but for a glimpse from the air (P22: a row of windows in Anjeric's mansard, three behind the church, one in the slates behind S); inside the porch. The words on the church's board are its name set as the four blurred lines are; those on the board over Anjeric's door are too soft to read and take the name from its side (P112).
// Left out: the van and the bins before S.
// u runs along each front from its left end as seen from the street, o out from the wall's face; heights are above mean sea level.
import { pipe, sashBay } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { built, gloss, hexes, of, stretch, turnedAt } from '../kit/basics.js';
import { chimneyPot, corbelFoot, coursedStack, steppedStack } from '../kit/chimneys.js';
import { discLamp, gutterEither as rain, roundPlaque } from '../kit/fittings.js';
import { bowBench, squarePicnic } from '../kit/furniture.js';
import { pavement } from '../kit/ground.js';
import { lettering } from '../kit/lettering.js';
import { lowForkedPalm } from '../kit/planting.js';
import { bargeLine, crossSlope, halfHip, hippedRoof, mansardLight, mansardSide } from '../kit/roofs.js';
import { hungSlates, wallFlank, wallRear } from '../kit/walls.js';
import { blockedJambs, boxSash, sills } from '../kit/windows.js';

const W = new Frame(438.07, -561.15, -0.9572, 0.2895), S = new Frame(429.71, -557.06, -0.9875, 0.1575), A = new Frame(422.47, -556.47, -0.9385, 0.3452), WW = 8.42, AW = 7.6, FOOT = 3.6;
const WHITE = gloss(0xeeefec), BLACK = gloss(0x1f2124, 'black'), BROWN = gloss(0x33291f, 'brown'), DARKRED = gloss(0x5a1f22, 'red'), YELLOW = gloss(0xd9b548, 'cream'), SAGE = gloss(0x4f7f78, 'green'), PALEGREEN = gloss(0xa9b98c, 'sage'), CREAMY = gloss(0xd8d6c8, 'cream');
const LIME = of('render', 0xeceae4), GREY = of('render', 0xb5b1a7), WARM = of('render', 0xe3dcd0), SILL = of('slate', 0x4a4a48), PLINTH = of('concrete', 0x55534e), STONE = of('concrete', 0x94897a), LINTEL = of('slate', 0x55605c), RED = gloss(0xa8402f, 'red'), BUFF = of('concrete', 0xc4a67c), SLATEHUNG = of('slate', 0x464b50), DARK = of('render', 0x17171a), RIDGE = of('slate', 0x6d675a);
const STONES = hexes([0x948874, 0x877b68, 0xa19580, 0x7d7262, 0x8f8069]), STACK = { tones: hexes([0xa79a82, 0x9f927b, 0xaea28b, 0x988b75]), vary: 0.12, look: of('coursed', 0x91856f), mortar: of('concrete', 0x857a68), split: 0.3, swell: 0.01 };
const OLD = { slate: [0x5d5a54, 0x67635b, 0x55524d, 0x6e6a61], growth: [0x9a7a3c, 0x8d7038, 0xa68545, 0x7f6c40] }, NEW = { slate: [0x4f5256, 0x575a5e, 0x494c50, 0x5f6266], growth: [0x77704f, 0x827a52, 0x6f6a50] }, HUNG = { slate: [0x6b6861, 0x746f67, 0x625f59, 0x7b766c], growth: [0x857c5e, 0x8d8462, 0x7a7258] };
const plain = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [0.5] }, make: 'casement', paint: WHITE, frame: 0.07, deep: 0.08, ajar: false, sill: false, ...more }), small = (u0, u1, y0, y1) => plain(u0, u1, y0, y1, { style: { split: [], grid: [5, 4] }, frame: 0.06, deep: 0.06 }), one = (u0, u1, y0, y1, paint = BLACK) => plain(u0, u1, y0, y1, { style: { split: [] }, paint, frame: 0.05, deep: 0.16 });
const fall = (m, f, u, y0, y1, look) => { if (m.level > 2) pipe(m, f, u, 0.02, y0, y1, look, 0.12); else if (m.level > 1) m.pipe(f, u, 0, y0, y1, look); };

// ---- W: the church

const K = 0.559, main = (o) => 10.42 + K * (0.14 - o), HIGH = 11.93, MID = 6.4, [KL, KR] = [0.71, 0.8], RIDGE_O = -3.85; // its main slope; the front gable's ridge, and how steeply it falls to each side
const PORCH = { u0: 5.38, u1: 7.1, y0: 4.66, y1: 6.95 }, LIGHTS = [small(0.3, 1.76, 9.0, 10.36), small(0.44, 1.86, 5.78, 7.33), one(4.67, 5.05, 8.05, 9.0), one(7.2, 7.45, 7.02, 7.48, GREY)];
function church(m) {
  const f = W, fine = m.level > 1, y = (u) => (u < MID ? HIGH - KL * (MID - u) : HIGH - KR * (u - MID)), L = MID - (HIGH - 10.42) / KL, top = [[0, 10.42], [L, 10.42], [MID, HIGH - 0.04], [WW, y(WW)]];
  m.wall(f, { u0: 0, u1: WW, y0: FOOT, top, look: LIME, holes: [...LIGHTS, { ...PORCH, style: null, sill: false, deep: 0.02 }] }); sills(m, f, LIGHTS.slice(0, 3), SILL); if (m.level > 0.5) for (const [a, b] of [[0, PORCH.u0], [PORCH.u1, WW]]) m.box(f, a, b, 0, 0.03, FOOT, 4.74, PLINTH);
  // the porch: granite blocks, a dark room behind them, old boards at its back
  const { u0, u1, y0, y1 } = PORCH, D = -1.7; blockedJambs(m, f, { ...PORCH, tones: STONES, lintel: LINTEL, over: 0.28, high: 0.38, seed: 4 });
  for (const [u, s] of [[u0, 1], [u1, -1]]) m.flat(f, [[u, -0.3, FOOT], [u, D, FOOT], [u, D, y1], [u, -0.3, y1]], [s, 0, 0], STONE); m.flat(f, [[u0, 0, y0], [u1, 0, y0], [u1, D, y0], [u0, D, y0]], [0, 0, 1], PLINTH); m.flat(f, [[u0, -0.3, y1], [u1, -0.3, y1], [u1, D, y1], [u0, D, y1]], [0, 0, -1], DARK); m.flat(f, [[u0, D, y0], [u1, D, y0], [u1, D, y1], [u0, D, y1]], [0, 1, 0], DARK);
  if (m.level > 0.5) { m.window(f, D + 0.04, { u0: u0 + 0.2, u1: u1 - 0.2, y0, y1: y1 - 0.2, style: 'door', leaf: 'boards', paint: BROWN, frame: BROWN, step: false, leaves: 2 }); m.box(f, u0 - 0.2, u1 + 0.2, 0, 0.3, 4.3, y0, PLINTH); }
  signs(m, f); roofW(m, f, y);
  fall(m, f, 0.1, 4.62, 10.3, BLACK); fall(m, f, WW - 0.08, 4.62, 8.2, BLACK);
  coursedStack(m, f, 5.97, 6.79, -0.5, 0.3, 10.58, 13.62, [], { how: STACK, band: 0, seed: 7 }); corbelFoot(m, f, { u0: 5.97, u1: 6.79, out: 0.3, y: 10.58, drop: 0.3, tongue: [0.36, 0.44], look: of('concrete', 0x8b806e) }); if (m.level > 0.5) m.box(f, 5.85, 6.91, -0.6, 0.42, 13.42, 13.55, STONE, { under: true, back: true }); chimneyPot(m, f, 6.38, -0.1, 13.6, 0.5, RED, 0.15);
  wallFlank(m, f, 0, -1, { o0: -8, o1: 0, y0: FOOT, top: [[-8, 10.72], [RIDGE_O, 12.6], [0, 10.42]], look: LIME }); wallFlank(m, f, WW, 1, { o0: -8, o1: 0, y0: FOOT, top: [[-8, 10.72], [RIDGE_O, 12.6], [0, 10.38]], look: LIME });
  const back = [[0.8, 1.9], [3.2, 4.3], [5.6, 6.7]].map(([a, b]) => plain(a, b, 9.1, 10.2)); wallRear(m, f, { u0: 0, u1: WW, o: -8, y0: FOOT, top: [[0, 10.7], [WW, 10.7]], look: LIME, holes: [...back, plain(1.2, 2.5, 6.2, 7.3)] });
}
function signs(m, f) {
  if (m.level < 0.5) return; m.box(f, 3.16, 4.02, 0, 0.03, 6.3, 6.78, BLACK); if (m.level > 1) for (const [name, y, high, wide] of [['star our lady', 6.67, 0.06, 0.4], ['star of the sea', 6.55, 0.066, 0.7], ['star catholic', 6.44, 0.064, 0.48], ['star church', 6.33, 0.064, 0.46]]) lettering(m, f, name, { mid: 3.59, o: 0.034, y, high, wide, look: WHITE });
  // green ground, a pale star's rays over waves, for what shows as green and gold (P182); the one over the porch is grey stone with a pale figure
  roundPlaque(m, f, 3.24, 8.74, 0.3, { rim: SAGE, field: PALEGREEN, bits: [[YELLOW, [[-0.7, 0.05], [-0.12, 0.12], [0, 0.75], [0.12, 0.12], [0.7, 0.05], [0, -0.08]]], [SAGE, [[-0.75, -0.18], [0.75, -0.18], [0.6, -0.5], [-0.6, -0.5]]]] }); roundPlaque(m, f, 6.24, 7.5, 0.25, { rim: of('concrete', 0x6f6a62), field: CREAMY, bits: [[of('concrete', 0x8f8a80), [[-0.25, -0.6], [0.25, -0.6], [0.2, 0.15], [0, 0.6], [-0.2, 0.15]]]] });
}
// The main roof, cut where the front gable's own two slopes rise through it, and that gable's black boards.
function roofW(m, f, y) {
  const e = 0.14, low = 10.42, top = [RIDGE_O, main(RIDGE_O)], more = { kind: OLD, trough: false, lip: 0.06, wide: 0.27 }, run = Math.hypot(RIDGE_O - e, top[1] - low), at = (v) => top[1] + ((low - top[1]) * v) / run, h = (HIGH - top[1]) / (low - top[1]), cut = [RIDGE_O + (e - RIDGE_O) * h, HIGH], r2 = run * (1 - h), at2 = (v) => HIGH + ((low - HIGH) * v) / r2, E = WW + 0.12;
  const grown = lichen({ ridge: 0.3, all: 0.12, left: 0.5, long: WW }), how = { wide: 0.27, gauge: 0.2, ...OLD, grown }; slated(m, f, { left: () => 0, right: () => E, top, foot: cut, ...how, seed: 3 }); slated(m, f, { left: () => 0, right: (v) => MID - (HIGH - at2(v)) / KL, top: cut, foot: [e, low], ...how, seed: 5 }); slated(m, f, { left: (v) => Math.min(E, MID + (HIGH - at2(v)) / KR), right: () => E, top: cut, foot: [e, low], ...how, seed: 7 });
  slated(m, f, { left: () => 0, right: () => E, top, foot: [-8.15, 10.68], ...how, seed: 9 }); if (m.level > 1) { for (let u = 0; u < E - 0.1; u += 0.45) m.mesh.bar(f.at(u, RIDGE_O, top[1] + 0.05), f.at(Math.min(E, u + 0.44), RIDGE_O, top[1] + 0.05), 0.09, RIDGE, 7); m.flat(f, [[0, e, low - 0.1], [E, e, low - 0.1], [E, RIDGE_O, top[1] - 0.06], [0, RIDGE_O, top[1] - 0.06]], [0, 1, -1], BROWN); }
  if (m.level > 0.5) { const V = MID - (HIGH - low) / KL; m.box(f, 0, V, 0, e - 0.02, low - 0.11, low - 0.02, BLACK, { under: true }); rain(m, f, 0, V, e - 0.02, low, BLACK); rain(m, f, 0, E, -8.13, 10.66, BLACK, -1); }
  const O1 = 0.26, back = (t, span, k) => (e - (HIGH - k * span * t - low) / K); for (const [w, k, span] of [[-1, KL, (HIGH - low) / KL], [1, KR, E - MID]]) crossSlope(m, f, MID, w, [0, HIGH], [span, HIGH - k * span], (t) => back(t, span, k), O1, { ...more, gold: lichen({ ridge: 0.2, all: 0.1 }), seed: 11 + w });
  if (m.level > 1) m.mesh.bar(f.at(MID, O1, HIGH + 0.05), f.at(MID, back(0, 0, 0), HIGH + 0.05), 0.09, RIDGE, 7);
  bargeLine(m, f, [[MID - (HIGH - low) / KL, low + 0.03], [MID, HIGH + 0.03], [E, y(E) + 0.03]], O1 + 0.01, 0.26, BLACK); m.flat(f, [[E, e, low - 0.16], [E, RIDGE_O, top[1] - 0.16], [E, RIDGE_O, top[1] + 0.04], [E, e, low + 0.04]], [1, 0, 0], BLACK); m.flat(f, [[E, -8.15, 10.52], [E, RIDGE_O, top[1] - 0.16], [E, RIDGE_O, top[1] + 0.04], [E, -8.15, 10.72]], [1, 0, 0], BLACK);
}

// ---- S: the small house, set back, and the lean-to that fills the corner between it and the church

const RS = { mid: 1.87, top: 10.75, k: 0.7, clip: 9.85, hip: 1.55 }, SW = 4.14;
function smallHouse(m) {
  const f = S, L = -0.55, { mid, top, k, clip } = RS, half = SW + 0.16 - mid, low = top - k * half, flat = (top - clip) / k, more = { kind: NEW, trough: false, lip: 0.05, gold: lichen({ ridge: 0.25, all: 0.1 }) }, two = { style: { split: [0.5], grid: [1, 2] }, paint: BROWN, deep: 0.12 }, H = [plain(1.08, 2.36, 8.5, 9.68, two), plain(1.62, 2.82, 5.62, 6.98, two), one(-0.25, -0.02, 8.3, 8.95)], yS = (u) => Math.min(clip - 0.07, top - k * (u - mid) - 0.03), a = L - 0.1, b = mid + flat;
  m.wall(f, { u0: L, u1: SW, y0: FOOT, top: [[L, yS(L)], [a, clip - 0.07], [b, clip - 0.07], [SW, yS(SW)]], look: LIME, holes: H }); sills(m, f, H.slice(0, 2), SILL);
  crossSlope(m, f, mid, -1, [0, top], [mid - a, clip], -8.1, (t) => -RS.hip + 0.12 + (RS.hip + 0.03) * t, { ...more, seed: 14 }); crossSlope(m, f, mid, 1, [0, top], [half, low], -8.1, (t) => Math.min(0.15, -RS.hip + 0.12 + ((top - low) * t * RS.hip) / (top - clip)), { ...more, knees: [Math.hypot(half, top - low) * ((top - clip) / (top - low))], seed: 16 });
  halfHip(m, turnedAt(f, 0, 0.12, 0), [a, b], mid, clip, RS.hip, top, { ...NEW, grown: lichen({ ridge: 0.2, all: 0.08 }), seed: 19 }); if (m.level > 1) { m.mesh.bar(f.at(mid, 0.12 - RS.hip, top + 0.04), f.at(mid, -8.1, top + 0.04), 0.08, RIDGE, 7); for (const u of [a, b]) m.mesh.bar(f.at(mid, 0.12 - RS.hip, top + 0.03), f.at(u, 0.15, clip + 0.03), 0.05, RIDGE, 5); }
  bargeLine(m, f, [[b, clip + 0.02], [mid + half, low + 0.02]], 0.16, 0.17, WHITE); if (m.level > 0.5) { m.box(f, a, b, 0, 0.13, clip - 0.15, clip - 0.02, WHITE, { under: true }); const g = stretch(f, [SW, 0.15], [SW, -8.1])[0]; m.box(g, 0, 8.2, 0, 0.14, low - 0.1, low, WHITE, { under: true }); }
  wallFlank(m, f, SW, 1, { o0: -8, o1: 0, y0: FOOT, top: yS(SW), look: GREY, holes: [plain(-5.6, -4.6, 7.9, 8.9)] }); wallFlank(m, f, L, -1, { o0: -8, o1: 0, y0: FOOT, top: yS(L), look: LIME });
  // behind: slates hung under the gable with a white window in them, white boards up its edges (P22)
  wallRear(m, f, { u0: L, u1: SW, o: -8, y0: FOOT, top: [[L, 8.0], [SW, 8.0]], look: LIME, holes: [plain(0.3, 1.4, 5.7, 6.9), plain(2.4, 3.5, 5.7, 6.9)] }); const g = f.back(0, -8); hungSlates(m, g, { u0: -SW, u1: -L, y0: 8.0, y1: top - 0.05, holes: [plain(-2.5, -1.3, 8.5, 9.7)], seed: 3, size: [0.25, 0.17], tones: HUNG.slate.map((c) => [lin(c), 0.25]), hung: of('slate', HUNG.slate[0]), under: [[-SW, yS(SW)], [-mid, top - 0.05], [-L, clip - 0.05]] }); bargeLine(m, g, [[-mid - half, low], [-mid, top], [-a, clip]], 0.1, 0.17, WHITE);
  steppedStack(m, f, 0.95, 2.25, -4.65, -4.0, [[10.0, 11.75, 0], [11.75, 11.95, 0.06], [11.95, 12.05, 0]], STACK_S, []); for (let i = 0; i < 4; i++) chimneyPot(m, f, 1.13 + i * 0.31, -4.32, 12.05, 0.42, BUFF, 0.115);
  leanTo(m); yard(m);
}
const STACK_S = of('concrete', 0x8a7d66);
function leanTo(m) {
  const f = W, a = WW, b = 9.98, y = (u) => 7.95 - ((u - a) * 1.05) / (b - a), D = -1.75, win = one(8.9, 9.3, 6.45, 6.75); m.wall(f, { u0: a, u1: b, y0: FOOT, top: [[a, y(a)], [b, y(b)]], look: LIME, holes: [win] }); sills(m, f, [win], SILL); wallFlank(m, f, b, 1, { o0: D, o1: 0, y0: FOOT, top: y(b), look: LIME });
  crossSlope(m, f, a, 1, [0, y(a) + 0.03], [b - a + 0.1, y(b) - 0.04], D, 0.06, { kind: NEW, trough: false, lip: 0.05, seed: 23, gold: lichen({ ridge: 0.1, all: 0.1 }) }); bargeLine(m, f, [[a, y(a) + 0.04], [b + 0.1, y(b) - 0.03]], 0.065, 0.09, BLACK); fall(m, f, b - 0.06, 4.6, y(b) - 0.1, BLACK);
}
// The white wall along the pavement from the lean-to to Anjeric's corner, lower before the window, slate on its top; pots stand along it.
function yard(m) {
  const P = W.at(9.98, 0, 0), Q = A.at(0, 0, 0), L = Math.hypot(Q[0] - P[0], Q[2] - P[2]), g = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]); for (const [a, b, y] of [[0, 2.5, 5.45], [2.5, L, 6.25]]) { const far = m.level < 2; m.box(g, a, b, -0.3, 0, FOOT, far ? y + 0.05 : y, LIME, { back: true }); if (!far) m.box(g, a, b, -0.33, 0.03, y, y + 0.05, SILL, { under: true, back: true }); }
}

// ---- A: Anjeric

const Y0 = 9.94, Y1 = 12.5, INN = 0.2, DEEP = 6.8, E1 = [-1.22, -3.35], dir = [0.983, 0.185], BL = 12.72, BW = 6.3; // the front block is DEEP; the back one stands at a slight turn to it, its corner at E1
const B = stretch(A, E1, [E1[0] + dir[0], E1[1] + dir[1]])[0];
const UPPER = boxSash(0.8, 1.66, 7.95, 9.48, 1, { style: { grid: [1, 2] }, paint: WHITE, frame: 0.1 }), SHOPWIN = plain(3.75, 6.2, 5.4, 7.12, { style: { split: [0.25, 0.5, 0.75], vent: [0.72, 0.72, 0.72, 0.72] }, frame: 0.1, deep: 0.1 }), LOW = plain(0.2, 0.96, 5.5, 7.1, { style: { split: [], vent: [0.66] } }), DOOR = { u0: 1.98, u1: 2.72, y0: 4.72, y1: 7.1, style: 'door', leaf: 'half', panes: [1, 1], paint: DARKRED, frame: WHITE, step: false, sill: false, deep: 0.16, lock: 'left' };
function anjeric(m) {
  const f = A, rows = (list, y, h, more) => list.map(([p, q]) => plain(p, q, y, y + h, more)); m.wall(f, { u0: 0, u1: AW, y0: FOOT, top: [[0, Y0], [AW, Y0]], look: WARM, holes: [UPPER, LOW, DOOR, SHOPWIN] }); sills(m, f, [UPPER, LOW, SHOPWIN], SILL); if (m.level > 0.5) { m.box(f, 1.9, 2.8, -0.16, 0.22, 4.2, 4.72, PLINTH); m.box(f, 3.6, 6.35, 0, 0.06, 7.16, 7.28, WHITE, { under: true }); }
  sashBay(m, f, 0, { u0: 4.08, u1: 6.12, deep: 0.52, splay: 0.42, y0: 7.75, y1: 9.42, look: WHITE, style: { split: [0.5], grid: [1, 2] }, ends: { split: [], grid: [1, 2] }, post: 0.09, rail: 0.12, head: 0.12, teeth: false, foot: { y: 7.42, in: 0.24, look: WHITE }, cap: { y: 9.93, in: 0.55, over: 0.14, look: of('slate', 0x57544d), hip: RIDGE } });
  if (m.level > 0.5) { m.box(f, 1.95, 2.92, 0, 0.04, 7.34, 7.62, BLACK); if (m.level > 1) { lettering(m, f, 'anjeric', { mid: 2.43, o: 0.045, y: 7.5, high: 0.075, wide: 0.6, look: CREAMY }); lettering(m, f, 'anjeric guest house', { mid: 2.43, o: 0.045, y: 7.39, high: 0.055, wide: 0.6, look: CREAMY }); } discLamp(m, f, 1.84, 7.25); }
  // the sides and the back of both blocks, as plain walls under the mansard
  const F = (fr, p, q) => stretch(fr, p, q), wall = (fr, p, q, holes, look = WARM) => { const [g, l] = F(fr, p, q); m.wall(g, { u0: 0, u1: l, y0: FOOT, top: [[0, Y0], [l, Y0]], look, holes }); sills(m, g, holes, SILL); return [g, l]; }, WB = -4.7;
  wall(f, [0, -3.12], [0, 0], []); wall(B, [0, 0], [1.24, 0], [plain(0.32, 1.02, 7.4, 8.72, { style: { split: [], vent: [0.55] } })]); wall(f, [AW, -DEEP], [5.84, -DEEP], []); wall(B, [BW, WB], [BW, -BL], rows([[1.0, 2.1], [3.4, 4.5], [6.0, 7.1]], 7.8, 1.3).concat(rows([[1.0, 2.1], [6.0, 7.1]], 5.5, 1.4))); wall(B, [0, -BL], [0, 0], rows([[1.0, 2.1], [4.0, 5.1], [7.0, 8.1]], 7.7, 1.35).concat(rows([[1.0, 2.1], [4.0, 5.1]], 5.5, 1.4))); wall(B, [BW, -BL], [0, -BL], rows([[1.0, 2.1], [3.9, 5.0]], 7.8, 1.3));
  westSide(m, f); mansard(m, f);
}
function westSide(m, f) {
  const [g, l] = stretch(f, [AW, 0], [AW, -DEEP]); m.wall(g, { u0: 0, u1: l, y0: FOOT, top: [[0, Y0], [l, Y0]], look: WARM }); hungSlates(m, g, { u0: 0.42, u1: l, y0: 6.3, y1: Y0 - 0.04, holes: [], seed: 9, size: [0.25, 0.18], uneven: 0.1, tones: [0x3c4146, 0x43484d, 0x373c41, 0x4a4e52].map((c) => [lin(c), 0.25]), hung: SLATEHUNG });
  if (m.level > 0.5) { m.box(g, 0.48, 1.4, 0.05, 0.09, 9.02, 9.46, WHITE, { under: true }); if (m.level > 1) { lettering(m, g, 'anjeric', { mid: 0.94, o: 0.095, y: 9.27, high: 0.11, wide: 0.7, look: of('render', 0x6e6a66) }); lettering(m, g, 'anjeric guest house', { mid: 0.94, o: 0.095, y: 9.11, high: 0.085, wide: 0.74, look: gloss(0xb0695f, 'red') }); } m.pipe(g, 2.3, 0.05, 8.2, 10.4, gloss(0xb4b8ba, 'grey')); }
}
// Slates on all its leaning walls, white boards at the corners, upright windows; over them two hipped roofs run into one another.
function mansard(m, f) {
  const side = (fr, p, q, ends, boards, lights, seed) => { const [g, l] = stretch(fr, p, q); mansardSide(m, g, { u0: 0, u1: l, y0: Y0, y1: Y1, inn: INN, ends: ends.map((e) => e * INN), boards, ...HUNG, seed }); for (const [a, b, split, y0 = 10.92, y1 = 12.38, vent] of lights) mansardLight(m, g, { u0: a, u1: b, y0, y1, split, vent, look: WHITE }); }, w = 0.17, three = [0.35, 0.67];
  side(f, [0, 0], [AW, 0], [1, 1], [w, w], [[0.95, 2.97, three], [4.08, 6.08, three]], 3); side(f, [AW, 0], [AW, -DEEP], [1, 1], [w, w], [[1.6, 3.65, three], [4.4, 5.9, [0.5]]], 13); side(f, [0, -3.12], [0, 0], [-1, 1], [0, w], [[0.3, 1.0, [], 11.0, 12.35, [0.72]]], 23); side(B, [0, 0], [1.24, 0], [1, -1], [w, 0], [[0.43, 1.1, [], 11.0, 12.35, [0.72]]], 33); side(f, [AW, -DEEP], [5.84, -DEEP], [1, -1], [w, 0], [], 43);
  side(B, [BW, -4.7], [BW, -BL], [-1, 1], [0, w], [[1.2, 2.6, [0.5]], [4.2, 5.6, [0.5]]], 53); side(B, [BW, -BL], [0, -BL], [1, 1], [w, w], [[1.1, 2.3, [0.5]], [3.9, 5.1, [0.5]]], 63); side(B, [0, -BL], [0, 0], [1, 1], [w, w], [[1.2, 2.6, [0.5]], [3.6, 5.0, [0.5]], [6.0, 7.4, [0.5]]], 73);
  const how = { eave: Y1, over: 0.32, ...NEW, grown: lichen({ ridge: 0.25, all: 0.07 }), fascia: WHITE, hips: RIDGE }; hippedRoof(m, f, { u0: INN, u1: AW - INN, o0: -INN, o1: -DEEP + INN, R: [[4.1, -3.9], [4.1, -3.95]], top: 14.05, ...how, seed: 5 }); hippedRoof(m, B, { u0: INN, u1: BW - INN, o0: -INN, o1: -BL + INN, R: [[3.15, -2.9], [3.15, -BL + 3.1]], top: 14.0, ...how, seed: 15 });
  if (m.level > 0.5) { const g = B.across(3.15, 0, -1), s = (() => { const p = g.at(1, 0, 0); return Math.sign((p[0] - g.x) * B.n[0] + (p[2] - g.z) * B.n[1]); })(); m.skylight(g, { u0: Math.min(s * -4.6, s * -5.5), u1: Math.max(s * -4.6, s * -5.5), mid: 0, ridge: 14.05, o: 3.15, y: Y1 + 0.05, from: 0.45, to: 0.75 }); } // the roof light on its east slope (P668)
}

// On the green across the road (P182): the new teak bench, two square picnic tables, and the two cabbage palms at the end of the hedge (P24).
const NEW_TEAK = [0xc08a4e, 0xca965a, 0xb57f45].map((h) => of('boards', h)), TABLES = [[438.3, -578.5, 4.74], [425.9, -577.2, 4.68]], PALMS = [[420.4, -569.0, 4.5, 4.9, 7, 3], [420.4, -574.6, 4.5, 4.5, 6, 8]];
function green(m) {
  bowBench(m, new Frame(441.2, -574.4, -0.95, 0.31), -0.8, 0.8, 0, 4.72, NEW_TEAK, 0); for (const [x, z, y] of TABLES) squarePicnic(m, new Frame(x, z, -0.9, 0.43), 0, 0, y);
  for (const [x, z, y, high, heads, seed] of PALMS) lowForkedPalm(m, new Frame(x, z, 1, 0), 0, 0, y, high, heads, seed);
}

const STREET = () => 4.6, LANE = (u) => 4.4 - 0.03 * u;
export const STRAND_CHURCH = {
  992434249: built((m) => { church(m); pavement(m, W, 0, WW, STREET, { wide: 2.2 }); green(m); }), 992434248: built((m) => { smallHouse(m); pavement(m, W, WW, 15.4, (u) => 4.6 - 0.02 * (u - WW), { wide: 2.2 }); }), 232960431: built((m) => { anjeric(m); pavement(m, A, 0, AW, LANE, { wide: 2.2 }); }),
};
