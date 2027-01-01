// The corner at the foot of The Bank, Hugh Town: the long white house by the road to the Garrison (OpenStreetMap 232762959, with its lower half 992434174), the white cottage behind a hedge on a curved wall
// (233004574), the slated white house behind it (992434159), the old stone house up The Bank (992434158), and the granite house over the road (233006486).
// Read from P119, P218, P227, P1691, P1692, P196, P1166, P1122 and P313, their cameras solved together with the laser survey within about two pixels.
// Not in any photograph, so judged: every wall that looks away from the roads, the cottage's west side, the far half of the granite house (its plan and heights are the survey's), and the garden's plants behind the old house
// beyond the few P1122 shows. Left out: people, a parked bicycle, a notice on the sign.
// L: along the long house from its end by The Bank; C: along the cottage's side to the road, from the south; H: along the slated house from its end by the street; G: along the old house's low wing from The Bank's edge;
// K: along the granite house from its corner. In each u runs from left to right as seen from outside, o is out; heights are metres over mean sea level.
import { ashlar, block, ridge } from '../kit.js';
import { blunt, hewn, oldwall } from '../hewn.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { LAYER } from '../textures.js';
import { built, gloss, of } from '../kit/basics.js';
import { aerial, bentPipe, fingerPost, glassKiosk, hydrantPlate } from '../kit/fittings.js';
import { chimneyPot, oldStack, steppedStack } from '../kit/chimneys.js';
import { clippedHedge } from '../garden.js';
import { kerbedPavement } from '../kit/ground.js';
import { grow } from '../kit/planting.js';
import { mortarVerge, slatePitch } from '../kit/roofs.js';
import { slateSlope } from '../kit/roofs.js';
import { backBlock } from '../kit/walls.js';
import { dryWall, lineWall, roundTopWall } from '../kit/yardwalls.js';

const L = new Frame(146.72, -660.8, -0.6435, -0.7654), C = new Frame(160.36, -651.6, -0.1344, -0.9909), H = new Frame(166.95, -653.57, -0.9991, 0.0419), G = new Frame(149.206, -642.506, 0.9927, -0.1205), K = new Frame(137.77, -646.2, -0.9999, 0.0139);
const WHITE = gloss(0xf0f1ee), BLUE = gloss(0x2b5f9a, 'blue'), BLACK = gloss(0x1f2123, 'black'), IRON = gloss(0x3a3d3f, 'black'), GREEN = gloss(0x1e6b45, 'green'), EAVES = gloss(0xd9dad6), LEAD = of('concrete', 0x8b8e90);
const LIME = of('render', 0xeff0ed), SHADE = of('render', 0xe4e5e1), PITCH = of('render', 0x26272a), CEMENT = of('concrete', 0x8b867b), POT = of('concrete', 0x9a4a35), BRICK = [0x59382c, 0x4e3027, 0x634032, 0x452b23], SILL = of('concrete', 0x3c3f42), PALE = of('concrete', 0x8f897b), RIDGE = of('concrete', 0x6a675f);
const PAINTED = [0xf2f2ef, 0xeeefeb, 0xf4f4f1, 0xebece8].map(lin), thick = { tones: PAINTED, look: LIME, mortar: of('render', 0xe6e7e3), high: [0.18, 0.38], long: [0.28, 0.8], joint: 0.006, rag: 0.07, vary: 0.035, split: 0.4, skin: LAYER.render };
const STONES = [0x766d63, 0x6f685e, 0x7c7265, 0x696259, 0x786c60, 0x807768, 0x706356, 0x6c675f].map(lin), old = { tones: STONES, look: of('coursed', 0x80746a), mortar: of('concrete', 0x6f675c), high: [0.14, 0.36], long: [0.22, 0.8], joint: 0.008, rag: 0.05, vary: 0.2, split: 0.4 };
const cut = { tones: [0x978e7f, 0x91887a, 0x9d9482, 0x8c8374, 0x9a8e7c].map(lin), look: of('squared', 0x80776a), mortar: of('concrete', 0x7b7468), high: [0.2, 0.32], long: [0.3, 0.8], joint: 0.007, rag: 0.014, vary: 0.2 }, warm = { ...old, tones: [0x9e917a, 0x938670, 0xa89b82, 0x897d6a, 0x9b8b72].map(lin), look: of('coursed', 0x988b75), mortar: of('concrete', 0xa09480) };
const SLATE = { slate: [0x4f5054, 0x58595b, 0x47484c, 0x5f5f62], growth: [0x6f6c5a, 0x7d7862, 0x626052], wide: 0.3, gauge: 0.2 }, WORN = { slate: [0x464547, 0x4e4d4c, 0x3f3e40, 0x555351], growth: [0x5a574b, 0x656151, 0x514f47], wide: 0.3, gauge: 0.19 };

const sash = (u0, u1, y0, y1, grid = [2, 4], more = {}) => ({ u0, u1, y0, y1, style: { split: [], grid }, make: 'sash', paint: WHITE, frame: 0.07, deep: 0.12, sill: false, ajar: false, ...more });
const box = (m, f, a, b, p, q, y, z, look, c = 0.008) => block(m, f, a, b, p, q, y, z, look, { back: true, c });
const ledge = (m, f, holes, look = SILL, out = 0.07) => { if (m.level > 0.5) for (const h of holes) m.box(f, h.u0 - 0.07, h.u1 + 0.07, -0.05, out, h.y0 - 0.08, h.y0, look, { under: true }); };
const painted = (m, f, wall, seed) => ashlar(m, f, { ...wall, look: LIME }, { ...thick, seed }), plinth = (m, f, a, b, y0, y1) => m.level > 0.5 && m.box(f, a, b, 0, 0.022, y0, y1, PITCH, { under: true });
// A pipe and gutter's drop at the end of an eave.
const drop = (m, f, u, e, y0, y1, look) => bentPipe(m, f, [[u, e, y1], [u, 0.05, y1 - 0.3], [u, 0.05, y0]], look, 0.036);
const pots = (m, f, list, look = POT) => { if (m.level > 0.5) for (const [u, o, y, h, r = 0.12] of list) chimneyPot(m, f, u, o, y, h, look, r); };

// ---- the long white house: two storeys of white paint with blue boards, the half toward the quay a metre lower
const JL = 11.09, LL = 20.72, MID = -3.35, HIGH = { eave: 12.14, top: 14.32, back: -6.55 }, LOWER = { eave: 10.98, top: 13.72, back: -6.4 }, A0 = -0.28;
function bayOf(m) { // two storeys of sashes in a splayed bay, a flat lead top under the eave, cornices between
  const a = 7.55, b = 9.85, d = 0.5, s = 0.55, P = [[a, 0], [a + s, d], [b - s, d], [b, 0]], some = m.level > 0.5, fine = m.level > 1, band = (g, y, z, look = WHITE) => { const k = g * 0.5, q = [[a - g, 0], [a + s - k, d + g], [b - s + k, d + g], [b + g, 0]]; for (let i = 1; i < 4; i++) m.flat(L, [[...q[i - 1], y], [...q[i], y], [...q[i], z], [...q[i - 1], z]], [-(q[i][1] - q[i - 1][1]), q[i][0] - q[i - 1][0], 0], look); m.flat(L, q.map((v) => [...v, z]), [0, 0, 1], look); m.flat(L, q.map((v) => [...v, y]), [0, 0, -1], look); };
  for (let k = 1; k < 4; k++) { const p = L.at(...P[k - 1], 0), q = L.at(...P[k], 0), l = Math.hypot(q[0] - p[0], q[2] - p[2]), g = new Frame(p[0], p[2], q[0] - p[0], q[2] - p[2]), holes = [[7.96, 9.52], [10.3, 11.86]].map(([y0, y1]) => sash(0.1, l - 0.1, y0, y1, k === 2 ? [3, 4] : [1, 4], { deep: 0.04, frame: 0.05 })); m.wall(g, { u0: 0, u1: l, y0: 7.58, top: [[0, 12.0], [l, 12.0]], look: WHITE, holes: some ? holes : [] }); if (!some) for (const h of holes) m.window(g, 0.02, h); }
  band(0.02, 7.3, 7.6, PITCH); band(0.08, 7.74, 7.82); band(0.03, 9.56, 9.66); if (fine) { band(0.1, 9.66, 9.74); band(0.08, 10.08, 10.16); band(0.03, 11.9, 12.0); } band(0.13, 12.0, 12.1); band(0.14, 12.1, 12.14, LEAD);
}
function longHouse(m) {
  const some = m.level > 0.5, fine = m.level > 1, R = HIGH, holes = [sash(5.92, 6.56, 10.66, 11.68, [3, 4]), sash(1.7, 2.35, 10.66, 11.68, [3, 4]), sash(1.6, 2.35, 8.2, 9.4, [3, 4])], D = { u0: 5.82, u1: 6.68, y0: 7.6, y1: 9.5, style: null, deep: 0.2, sill: false };
  // what the first five metres hold no photograph shows: one window over another, as its neighbours have
  m.wall(L, { u0: A0, u1: JL, y0: 5.8, top: [[A0, R.eave], [JL, R.eave]], look: LIME, holes: some ? [...holes, D] : holes }); ledge(m, L, holes, WHITE, 0.05); plinth(m, L, A0, JL, 7.0, 7.56);
  if (some) { m.door(L, -0.18, { u0: 5.86, u1: 6.64, y0: 7.62, y1: 9.46, kind: 'slit', pane: [0.24, 1.4, 1.74], look: WHITE, frame: WHITE, step: false, plate: [0.7, 0.76], platelook: BLACK }); box(m, L, 5.75, 6.75, -0.15, 0.2, 7.0, 7.6, PALE); }
  if (fine) { box(m, L, 5.16, 5.48, 0, 0.03, 8.76, 8.9, of('slate', 0x30353a), 0.004); box(m, L, 5.24, 5.42, 0, 0.1, 9.12, 9.5, BLACK, 0.03); } bayOf(m);
  // the end by The Bank and its stack; the wall that shows over the lower roof, with a blue board down it
  const W = L.across(A0, 0, -1), E = L.across(JL, 0, 1), line = [[R.back, R.eave], [MID, R.top], [0, R.eave]]; m.wall(W, { u0: R.back, u1: 0, y0: 5.8, top: line, look: LIME }); m.wall(E, { u0: 0, u1: -R.back, y0: 9.5, top: line.map(([o, y]) => [-o, y]).reverse(), look: LIME });
  const rise = (R.top - R.eave) / -MID, e = 0.14, foot = R.eave - rise * e + 0.06; for (const way of [1, -1]) slatePitch(m, L, { u0: A0 - 0.06, u1: JL + 0.1, top: [MID, R.top + 0.03], foot: [way > 0 ? e : R.back - e, foot], kind: WORN, grown: lichen({ ridge: 0.3, all: 0.2, left: 0.2, long: JL, seed: 4 }), seed: 41 + way, fascia: BLUE, spout: BLUE, high: 0.15 });
  for (const [g, s] of [[W, 1], [E, -1]]) mortarVerge(m, g, [[s > 0 ? R.back - e : -e, foot], [s * MID, R.top + 0.03], [s > 0 ? e : -R.back + e, foot]], 0.13, 0.09, BLUE); if (fine) ridge(m, L, A0, JL, MID, R.top + 0.06, rise, RIDGE, { r: 0.1 });
  if (fine) { m.box(L, JL - 0.06, JL + 0.1, 0, 0.1, 10.98, 12.1, BLUE, { under: true }); drop(m, L, 1.4, 0.18, 7.1, foot - 0.02, BLUE); }
  steppedStack(m, L, -0.24, 0.34, MID - 0.42, MID + 0.42, [[13.2, 14.98, 0], [14.98, 15.1, 0.05], [15.1, 15.18, 0]], CEMENT, [[0.05, MID, 15.16, 0.6, 0x9c8a72]]);
  const bricks = BRICK.map((c) => of('concrete', c)); steppedStack(m, L, 10.5, 11.05, -1.75, -1.2, [[12.4, 14.0, 0, bricks[0]], [14.0, 14.16, 0.05, bricks[1]], [14.16, 14.24, 0, CEMENT]], bricks[0], []); pots(m, L, [[10.78, -1.48, 14.2, 0.75, 0.13]], of('concrete', 0x7a3428));
  m.wall(L.back(0, 0), { u0: -JL, u1: -A0, o: -R.back, y0: 5.8, top: [[-JL, R.eave], [-A0, R.eave]], look: SHADE, holes: some ? [sash(-9.5, -8.6, 10.6, 11.7), sash(-5.4, -4.5, 10.8, 11.8), sash(-2.6, -1.7, 10.6, 11.7)] : [] }); backBlock(m, L, 4.9, 9.6, -7.9, R.back, 10.65, 10.65, SHADE, { foot: 6 });
}
function lowHalf(m) {
  const some = m.level > 0.5, fine = m.level > 1, R = LOWER, near = m.level > 2, holes = [sash(11.94, 12.34, 8.5, 9.1, [1, 2]), sash(13.55, 14.2, 7.9, 9.12, [2, 2]), sash(13.55, 14.2, 9.66, 10.72, [1, 2]), sash(21.44 - 2.1, 22.5 - 2.4, 8.55, 9.45, [2, 2])], D = { u0: 18.2, u1: 18.95, y0: 7.3, y1: 9.35, style: null, deep: 0.15, sill: false };
  painted(m, L, { u0: JL, u1: LL, y0: near ? 6.6 : 5.6, top: [[JL, R.eave], [LL, R.eave]], holes: some ? [...holes, D] : holes }, 5); ledge(m, L, holes, WHITE, 0.06); plinth(m, L, JL, 15.6, 6.8, 7.5);
  if (some) { m.door(L, -0.13, { u0: 18.24, u1: 18.91, y0: 7.32, y1: 9.3, kind: 'boards', look: WHITE, frame: WHITE, step: false, straps: false }); box(m, L, 11.6, 12.65, -0.02, 0.04, 9.12, 9.28, LIME, 0.02); m.box(L, 12.12, 12.34, -0.04, -0.01, 8.52, 9.08, LIME, { under: true }); }
  const E = L.across(LL, 0, 1), line = [[0, R.eave], [-MID, R.top], [-R.back, R.eave]]; painted(m, E, { u0: 0, u1: -R.back, y0: 5.4, top: line }, 15); m.wall(L.back(0, 0), { u0: -LL, u1: -JL, o: -R.back, y0: 5.4, top: [[-LL, R.eave], [-JL, R.eave]], look: SHADE, holes: some ? [sash(-18.6, -17.7, 9.4, 10.5), sash(-14.2, -13.3, 9.4, 10.5)] : [] });
  const rise = (R.top - R.eave) / -MID, e = 0.14, foot = R.eave - rise * e + 0.06; for (const way of [1, -1]) slatePitch(m, L, { u0: JL, u1: LL + 0.08, top: [MID, R.top + 0.03], foot: [way > 0 ? e : R.back - e, foot], kind: WORN, grown: lichen({ ridge: 0.25, all: 0.12, long: 9.6, seed: 8 }), seed: 51 + way, fascia: BLUE, spout: BLUE, high: 0.15 });
  mortarVerge(m, E, [[-e, foot], [-MID, R.top + 0.03], [-R.back + e, foot]], 0.13, 0.09, BLUE); if (fine) ridge(m, L, JL, LL, MID, R.top + 0.06, rise, RIDGE, { r: 0.1 });
}

// ---- the corner cottage: white paint on rubble, its gable to the road
const LC = 11.01, CW = -5.37, CT = 12.05, CM = -2.53, CE = 10.01;
function cottage(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, side = [sash(1.75, 2.42, 9.1, 9.9, [2, 2]), sash(5.66, 6.5, 8.98, 9.94, [1, 2]), sash(9.15, 9.98, 9.06, 9.94, [1, 2])], end = [sash(2.11, 3.07, 9.76, 10.68, [1, 2]), sash(2.08, 3.07, 7.64, 8.5, [1, 2])];
  painted(m, C, { u0: 0, u1: LC, y0: near ? 6 : 5.2, top: [[0, CE + 0.05], [LC, CE + 0.05]], holes: side }, 3); ledge(m, C, side); const N = C.across(LC, 0, 1), W = C.back(0, 0), S = C.across(0, 0, -1), line = [[0, CE], [-CM, CT], [-CW, CE + 0.06]];
  painted(m, N, { u0: 0, u1: -CW, y0: near ? 6 : 5.2, top: line, holes: end }, 7); ledge(m, N, end, of('slate', 0x2f3438), 0.09); m.wall(S, { u0: CW, u1: 0, y0: 6, top: line.map(([o, y]) => [-o, y]).reverse(), look: SHADE }); m.wall(W, { u0: -LC, u1: 0, o: -CW, y0: 5.4, top: [[-LC, CE + 0.05], [0, CE + 0.05]], look: LIME, holes: some ? [sash(-9.0, -8.1, 8.8, 9.8, [1, 2])] : [] });
  if (fine) { m.box(N, 2.86, 3.02, 0, 0.012, 11.24, 11.4, of('concrete', 0xb5a98c)); m.box(C, 8.48, 8.76, 0, 0.02, 9.82, 9.95, IRON); m.flat(N, [[2.5, 0.006, 7.68], [3.03, 0.006, 7.68], [3.03, 0.006, 8.4], [2.5, 0.006, 8.4]], [0, -1, 0], BLUE); }
  const rise = (CT - CE) / -CM, e = 0.12, foot = CE - rise * e + 0.05; slatePitch(m, C, { u0: -0.05, u1: LC + 0.12, top: [CM, CT + 0.03], foot: [e, foot], kind: WORN, grown: lichen({ ridge: 0.35, all: 0.3, right: 0.2, long: LC, seed: 6 }), seed: 61, fascia: WHITE, spout: EAVES }); slatePitch(m, C, { u0: -0.05, u1: LC + 0.12, top: [CM, CT + 0.03], foot: [CW - e, foot + 0.05], kind: WORN, seed: 63, fascia: WHITE, spout: EAVES });
  mortarVerge(m, N, [[-e, foot], [-CM, CT + 0.03], [-CW + e, foot + 0.05]], 0.1, 0.11, BLACK); if (fine) { const v = [[0, CE - 0.12], [-CM, CT - 0.13], [-CW, CE - 0.06]]; for (let i = 1; i < 3; i++) m.mesh.bar(N.at(v[i - 1][0], 0.02, v[i - 1][1]), N.at(v[i][0], 0.02, v[i][1]), 0.05, WHITE, 4); ridge(m, C, 0, LC + 0.1, CM, CT + 0.06, rise, RIDGE, { r: 0.1 }); }
  // its white stack on the street slope, a red pot on it, an aerial
  box(m, C, 7.8, 8.6, -2.8, -2.15, 11.2, 12.86, LIME, 0.02); pots(m, C, [[8.2, -2.48, 12.84, 0.52, 0.13]]); aerial(m, C, 7.7, -2.5, 12.3, 0.9, -1);
  if (fine) { drop(m, C, LC - 0.1, 0.16, 6.6, foot - 0.02, EAVES); m.mesh.bar(N.at(-CW - 0.1, 0.05, 10), N.at(-CW - 0.1, 0.05, 7.1), 0.03, IRON, 5); box(m, C, 10.25, 10.9, 0.12, 0.5, 6.9, 8.0, GREEN, 0.02); }
  garden(m);
}
// The hedge on its curved wall, the black finger post at the corner, the yellow sign of a hydrant.
const ROUND = [[11.02, 0.08, 6.2, 7.42], [10.85, 1.2, 6.15, 7.36], [10.45, 2.5, 6.05, 7.3], [9.7, 3.95, 5.9, 7.2], [8.6, 5.35, 5.8, 7.08], [7.2, 6.6, 5.65, 6.92], [5.8, 7.5, 5.5, 6.76], [4.58, 8.13, 5.4, 6.64], [4.2, 7.9, 5.4, 6.64], [3.9, 7.1, 5.5, 6.64]];
function garden(m) {
  const walled = { tones: [0x6b5f53, 0x756859, 0x5f554b, 0x7f7160, 0x655748].map(lin), look: of('coursed', 0x6b6054), mortar: of('concrete', 0x62574b), high: [0.2, 0.36], long: [0.3, 0.9], joint: 0.006, rag: 0.03, vary: 0.24, split: 0.4, swell: m.level > 2 ? 0.014 : 0 }; roundTopWall(m, C, ROUND.map(([u, o, a, b]) => [u - 0.18, o - 0.12, a - 0.3, b]), { how: walled, wide: 0.4, seed: 4, cap: of('concrete', 0x7c7466), high: 0.1 });
  // the hedge: clipped once a year or so, its top rising toward the cottage
  const top = [[10.15, 0.7, 7.15], [9.75, 1.95, 7.05], [9.0, 3.2, 6.95], [7.95, 4.5, 6.85], [6.7, 5.6, 6.75], [5.5, 6.45, 6.65], [4.55, 7.0, 6.55]].map(([u, o, y]) => { const [x, , z] = C.at(u, o, 0); return [x, z, y]; }); clippedHedge(m.mesh, top, { high: 1.85, wide: 1.5, leaf: 1.05, tint: [0x7a9450, 0x668040, 0x98aa62, 0x56703a, 0xaab272], under: m.level > 1 ? 0x2c4220 : 0x4a6233 }, m.level);
  // the low wall of the bed beyond it, and the pavement round the corner with its yellow line
  roundTopWall(m, C, [[3.75, 8.05, 5.2, 6.02], [1.26, 8.9, 5.0, 5.9], [-1.7, 10.1, 4.8, 5.65]], { how: walled, wide: 0.35, seed: 14, cap: of('concrete', 0x7c7466), high: 0.1 });
  roundTopWall(m, C, [[10.9, -5.6, 6.9, 8.5], [10.73, -7.7, 7.0, 8.75], [7.85, -10.3, 7.4, 9.0], [3.44, -12.0, 7.7, 9.2]], { how: walled, wide: 0.45, seed: 24, cap: of('concrete', 0x7c7466), high: 0.12 });
  kerbedPavement(m, C, [[11.02, -5.3, 6.86], [11.02, 0.1, 6.33], [10.95, 1.5, 6.2], [10.5, 2.9, 6.05], [9.75, 4.2, 5.9], [8.6, 5.6, 5.68], [7.2, 6.85, 5.45], [5.8, 7.75, 5.33], [4.5, 8.3, 5.3], [3, 8.5, 5.24], [1.2, 9.1, 5.14], [-1.7, 10.3, 4.95]], [[11.35, -5.3, 6.83], [12.0, -0.22, 6.3], [11.95, 1.4, 6.1], [11.5, 2.7, 5.95], [10.6, 4.3, 5.79], [9.6, 5.8, 5.62], [8.5, 7.1, 5.44], [6.9, 8.4, 5.28], [5.3, 9.35, 5.19], [3.5, 9.95, 5.1], [1.6, 10.5, 4.99], [-1.5, 11.4, 4.85]], { line: 0.25 });
  fingerPost(m, C, 11.28, -0.5, 6.5, { high: 2.7, arms: [[2.5, 0.72, [0, 1]], [2.34, 0.72, [0, 1]], [2.16, 0.62, [0, -1]]], plates: [[1.55, 1.8, 0.17, [0, -1], gloss(0xa8323a, 'red')], [1.25, 1.52, 0.17, [0, -1], gloss(0xa8323a, 'red')]] }); const P = C.at(10.55, 2.68, 0), Q = C.at(10.09, 3.57, 0); hydrantPlate(m, new Frame(P[0], P[2], P[0] - Q[0], P[2] - Q[2]), 0, 0.12, 6.05); grow(m, 'bankcorner');
}

// ---- the slated white house: limewashed to both sides, its end to the street bare stone under a half hip, a lean-to before its south side
const HR = { top: 12.38, mid: -3.4, eave: 9.67, back: -6.01, rear: 9.85 }, HE = 9.3, HY = 11.15;
function slated(m) {
  const some = m.level > 0.5, fine = m.level > 1, R = HR, near = m.level > 2, front = [sash(3.2, 3.8, 8.75, 9.55, [2, 2]), sash(6.6, 7.2, 8.75, 9.55, [2, 2])], rear = [sash(-6.95, -6.24, 8.35, 9.66, [3, 4]), sash(-6.9, -6.15, 6.6, 7.92, [3, 4])];
  painted(m, H, { u0: 0, u1: HE - 0.3, y0: near ? 6 : 5, top: [[0, R.eave], [HE - 0.3, R.eave]], holes: front }, 9); const B = H.back(0, 0); painted(m, B, { u0: -HE + 0.3, u1: 0, o: -R.back, y0: near ? 6 : 5, top: [[-HE + 0.3, R.rear], [0, R.rear]], holes: rear }, 12);
  const E = H.across(0, 0, -1), cutN = R.mid + ((R.top - HY) * -R.mid) / (R.top - R.eave), cutS = R.mid - ((R.top - HY) * (R.mid - R.back)) / (R.top - R.rear), attic = [sash(-2.95, -2.25, 9.5, 10.5, [1, 2]), sash(-2.95, -2.25, 6.9, 8.0, [1, 2])];
  ashlar(m, E, { u0: R.back, u1: 0, y0: 5, top: [[R.back, R.rear], [cutS, HY], [cutN, HY], [0, R.eave]], holes: some ? attic : [] }, { ...old, seed: 14 }); ledge(m, E, attic, PALE);
  // the slopes, drawn in at the street end where the half hip begins
  const e = 0.14, hi = 1.06, N = (R.top - R.eave) / -R.mid, Q = (R.top - R.rear) / (R.mid - R.back), runN = Math.hypot(R.mid - e, R.top - R.eave + N * e), runS = Math.hypot(R.mid - R.back + e, R.top - R.rear + Q * e), lid = (run, drop2) => (v) => Math.max(-0.1, hi - (hi + 0.1) * (v / run) * (drop2 / (R.top - HY)));
  const more = { kind: WORN, gold: lichen({ ridge: 0.3, all: 0.16, left: 0.25, long: HE, seed: 5 }), gauge: 0.2, wide: 0.3 }; slateSlope(m, H, { top: [R.mid, R.top], foot: [e, R.eave - N * e + 0.04], left: lid(runN, R.top - R.eave), right: () => HE - 0.2, knees: [(runN * (R.top - HY)) / (R.top - R.eave)], seed: 71, eave: BLACK, ...more }); slateSlope(m, H, { top: [R.mid, R.top], foot: [R.back - e, R.rear - Q * e + 0.04], left: lid(runS, R.top - R.rear), right: () => HE - 0.2, knees: [(runS * (R.top - HY)) / (R.top - R.rear)], seed: 73, eave: EAVES, ...more });
  const g = H.across(0, 0, -1), wide = (v) => v / Math.hypot(hi + 0.1, R.top - HY); slateSlope(m, g, { top: [-hi, R.top], foot: [0.1, HY - 0.02], left: (v) => R.mid + (cutS - R.mid) * wide(v), right: (v) => R.mid + (cutN - R.mid) * wide(v), seed: 75, trough: false, ...more });
  if (fine) { ridge(m, H, hi, HE - 0.3, R.mid, R.top + 0.05, N, RIDGE, { r: 0.1 }); for (const o of [cutN, cutS]) m.mesh.bar(H.at(hi, R.mid, R.top + 0.03), H.at(-0.1, o, HY + 0.02), 0.06, RIDGE, near ? 7 : 4); drop(m, H, 0.08, 0.18, 5.4, R.eave - 0.05, BLACK); drop(m, B, -7.05, -R.back + 0.16, 6.3, R.rear - 0.1, EAVES); }
  // its cement stack at the south eave, lead round its foot, a tile on its head
  box(m, H, 1.69, 2.45, -6.2, -5.62, 9.6, 12.1, of('concrete', 0x6f695c), 0.03); for (const [p, q] of [[1.69, 1.83], [2.02, 2.12], [2.31, 2.45]]) box(m, H, p, q, -6.2, -5.62, 12.1, 12.3, of('concrete', 0x6f695c), 0.01); box(m, H, 1.62, 2.52, -6.27, -5.55, 12.3, 12.38, CEMENT, 0.02); if (some) { box(m, H, 1.78, 2.36, -6.1, -5.72, 12.38, 12.5, of('concrete', 0x9a8450), 0.06); box(m, H, 1.65, 2.49, -6.24, -5.58, 9.7, 10.3, LEAD, 0.01); } bentPipe(m, B, [[-4.72, -R.back + 0.03, 9.6], [-4.45, -R.back + 0.03, 6.2]], of('concrete', 0x55585a), 0.02);
  // the lean-to: white boards, glass at its corner, old slates
  const a = 0.35, b = 4.38, d = -7.95, lo = 7.95, hiY = 9.06; m.wall(B, { u0: -b, u1: -a, o: -d, y0: 5.4, top: [[-b, lo], [-a, lo]], look: LIME, holes: some ? [sash(-2.0, -0.95, 6.75, 7.78, [2, 2])] : [] }); const V = H.across(b, 0, 1); m.wall(V, { u0: -R.back, u1: -d, y0: 5.4, top: [[-R.back, hiY], [-d, lo]], look: LIME, holes: some ? [{ u0: 6.05, u1: 6.85, y0: 7.95, y1: 8.5, style: { split: [0.5] }, make: 'casement', paint: WHITE, sill: false, ajar: false, deep: 0.05 }, { u0: 6.05, u1: 6.85, y0: 6.5, y1: 7.8, style: 'one', make: 'casement', paint: WHITE, sill: false, ajar: false, deep: 0.05 }] : [] });
  m.wall(H.across(a, 0, -1), { u0: d, u1: R.back, y0: 5.4, top: [[d, lo], [R.back, hiY]], look: LIME }); slatePitch(m, H, { u0: a - 0.1, u1: b + 0.12, top: [R.back, hiY + 0.06], foot: [d - 0.12, lo - 0.03], kind: WORN, grown: lichen({ ridge: 0.5, all: 0.4, long: 3.6, seed: 3 }), seed: 77, fascia: BLACK, trough: false, high: 0.16 });
}

// ---- the old house up The Bank: rubble walls, two stacks of cement and one of great stones worn round
const GW = 3.95, GR = 12.74, GU = 1.68, GE = 11.8, MU = -0.03, MF = -3.85, MB = -7.9, MM = -5.68, MR = 13.3, ME = 8.8, UP = 0.8, FE = -3.2, yAt = (o) => MR - UP * Math.abs(o - MM);
function oldHouse(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, worn = { mortar: of('concrete', 0x77706a), high: near ? [0.13, 0.33] : [0.22, 0.38], long: near ? [0.9, 2.3] : [1.2, 2.4], slips: near ? 0.4 : 0.1, joint: 0.024, cell: near ? 0.075 : undefined, pale: 0.12, moss: 0.05 }, quoin = [[3.11, 3.9, 10.67, 11.15], [2.7, 3.48, 10.2, 10.62], [0.37, 0.96, 9.78, 10.18], [0.04, 0.58, 9.4, 9.78], [1.95, 2.36, 11.78, 12.2], [1.4, 1.87, 9.33, 9.73], [2.12, 2.6, 9.86, 10.16]].map(([u0, u1, y0, y1]) => ({ u0, u1, y0, y1 }));
  // the low wing: its gable over the garden, its side to The Bank
  oldwall(m, G, { u0: 0, u1: GW, y0: near ? 7.6 : 6.6, top: [[0, GE], [GU, GR], [GW, GE]] }, { ...worn, tones: STONES, skip: fine ? quoin : [], seed: 23 }); if (fine) quoin.forEach((q, i) => hewn(m, G, blunt(q.u0 + 0.01, q.u1 - 0.01, q.y0 + 0.01, q.y1 - 0.01, i + 2), { color: i === 4 ? lin(0x6a554a) : STONES[(i * 3) % 8].map((v) => v * 1.08) }, { seed: i + 3, out: 0.02, pale: 0.05, cell: near ? 0.07 : 0.3 }));
  const W = G.across(0, 0, -1), rubbed = { tones: [0x877b6d, 0x7f7467, 0x8e8274, 0x786e61, 0x857668].map(lin), mortar: of('concrete', 0x85796a) }; oldwall(m, W, { u0: MF, u1: 0, y0: near ? 7.9 : 6.8, top: [[MF, GE], [0, GE]] }, { ...worn, ...rubbed, seed: 25 }); m.wall(G.across(GW, 0, 1), { u0: 0, u1: -FE, y0: 6, top: [[0, GE], [-FE, GE]], look: old.look });
  // the main part: its gable to The Bank, the long wall over the garden, the back
  const V = G.across(MU, 0, -1), slit = [sash(-7.66, -6.95, 10.62, 11.7, [1, 2])]; oldwall(m, V, { u0: MB, u1: MF, y0: near ? 7.4 : 6.6, top: [[MB, yAt(MB)], [MM, MR], [MF, yAt(MF)]], holes: slit }, { ...worn, ...rubbed, seed: 27 }); ledge(m, V, slit, PALE, 0.04);
  ashlar(m, G, { u0: GW, u1: ME, o: FE, y0: 5.8, top: [[GW, yAt(FE)], [ME, yAt(FE)]], holes: some ? [sash(5.6, 6.4, 9.5, 10.7), sash(6.9, 7.7, 7.2, 8.5)] : [] }, { ...old, seed: 29 }); const B = G.back(0, 0); ashlar(m, B, { u0: -ME, u1: -MU, o: -MB, y0: 5.8, top: [[-ME, yAt(MB)], [-MU, yAt(MB)]], holes: some ? [sash(-1.9, -1.1, 9.4, 10.6)] : [] }, { ...old, seed: 31 }); m.wall(G.across(ME, 0, 1), { u0: -FE, u1: -MB, y0: 7, top: [[-FE, yAt(FE)], [-MM, MR], [-MB, yAt(MB)]], look: old.look });
  const e = 0.1, gold = lichen({ ridge: 0.15, all: 0.06, long: 9, seed: 4 }), mossy = lichen({ ridge: 0.35, all: 0.3, seed: 9 }), slates = { grown: gold, kind: SLATE, fascia: of('boards', 0x6d6558), spout: IRON, high: 0.1 };
  slatePitch(m, G, { u0: MU - 0.05, u1: ME + 0.05, top: [MM, MR + 0.03], foot: [MB - e, yAt(MB - e) + 0.03], ...slates, seed: 80 }); slatePitch(m, G, { u0: MU - 0.05, u1: GU, top: [MM, MR + 0.03], foot: [MF + 0.05, yAt(MF + 0.05) + 0.03], ...slates, seed: 82, trough: false }); slatePitch(m, G, { u0: GU, u1: ME + 0.05, top: [MM, MR + 0.03], foot: [FE + e, yAt(FE + e) + 0.03], ...slates, seed: 83 });
  const deep = MM + (MR - GR) / UP - 0.1, run = Math.hypot(GU, GR - GE), P = (v) => G.across(GU, 0, v); for (const v of [-1, 1]) { const w = v < 0 ? GU : GW - GU, back = (d) => deep + (MF + 0.1 - deep) * Math.min(1, d / run), side = v < 0 ? { left: back, right: () => 0.08 } : { left: () => -0.08, right: (d) => -back(d) }; slateSlope(m, P(v), { top: [0, GR + 0.02], foot: [w + e, GE - (e * (GR - GE)) / w + 0.04], ...side, kind: WORN, gold: mossy, seed: 84 + v, eave: of('boards', 0x6d6558), trough: v < 0 }); }
  mortarVerge(m, G, [[-e, GE], [GU, GR + 0.02], [GW + e, GE - 0.02]], 0.1, 0.09, of('concrete', 0x5d6064)); mortarVerge(m, V, [[MB - e, yAt(MB - e)], [MM, MR + 0.03], [MF, yAt(MF) + 0.02]], 0.08, 0.05, of('concrete', 0x8a877d)); if (fine) ridge(m, G, MU + 0.6, ME, MM, MR + 0.06, UP, of('concrete', 0x4c4f54), { r: 0.1 });
  // stacks: the gable's, cement grown over with lichen, two clay pots; The Bank's end; the worn one of great stones, and a thin one behind it
  const gritty = of('concrete', 0x605e58); steppedStack(m, G, 1.42, 2.22, -0.56, 0.02, [[12.0, 13.38, 0], [13.38, 13.56, 0.06], [13.56, 13.78, 0.01]], gritty, []); pots(m, G, [[1.62, -0.28, 13.76, 0.62, 0.12]], of('concrete', 0x6e3f38)); pots(m, G, [[1.98, -0.28, 13.76, 0.64, 0.125]], POT);
  steppedStack(m, G, MU, 0.62, MM - 0.3, MM + 0.3, [[12.7, 14.12, 0], [14.12, 14.2, -0.05]], of('concrete', 0x73716a), []); pots(m, G, [[0.3, MM, 14.18, 0.58, 0.14]]);
  oldStack(m, G, [8.5, 10.2, -7.6, -6.1, 10.6, 13.75], { courses: [0.5, 1.0, 1.5, 2.0, 2.5], ragged: 0.05 }); oldStack(m, G, [8.75, 9.95, -7.35, -6.3, 13.6, 14.5], { courses: [0.45], ragged: 0.05 }); pots(m, G, [[9.1, -6.8, 14.45, 0.55, 0.12], [9.55, -6.9, 14.45, 0.48, 0.13]], of('concrete', 0x4f3b36));
  steppedStack(m, G, 8.5, 9.05, -8.6, -8.05, [[11.0, 14.0, 0], [14.0, 14.1, 0.04]], of('concrete', 0x5f5a50), [[8.77, -8.32, 14.08, 0.75, 0x5b3a33]]);
  for (const g of ['bankhouse', 'bankbed']) grow(m, g); // the garden
  // the wing behind, lower: its roof by the survey
  backBlockRoof(m); if (fine) { const J = IRON; box(m, G, 0.13, 0.3, 0, 0.16, 11.45, 11.66, J, 0.01); bentPipe(m, G, [[0.2, 0.06, 11.45], [0.2, 0.06, 9.1]], J, 0.04); bentPipe(m, G, [[1.22, 0.1, 11.2], [1.08, 0.05, 11.3], [1.05, 0.05, 10.9], [1.0, 0.05, 8.85]], of('concrete', 0x8c8c88), 0.022); box(m, G, 1.13, 1.28, 0, 0.14, 11.2, 11.33, J, 0.01); bentPipe(m, W, [[MF + 0.12, 0.14, 11.55], [MF + 0.12, 0.06, 11.2], [MF + 0.12, 0.06, 7.8]], J, 0.045); }
  yard(m);
}
function backBlockRoof(m) { const a = 2.45, b = 6.0, c = 4.25, E0 = 10.05, T = 11.15, N = -13.7, q = { ...old, seed: 33 }; ashlar(m, G.across(a, 0, -1), { u0: N, u1: MB, y0: 5.8, top: [[N, E0], [MB, E0]], holes: m.level > 0.5 ? [sash(-11.4, -10.6, 8.5, 9.6)] : [] }, q); ashlar(m, G.back(0, 0), { u0: -b, u1: -a, o: -N, y0: 5.8, top: [[-b, E0], [-c, T], [-a, E0]] }, q);
  for (const s of [-1, 1]) { const w = s < 0 ? c - a : b - c; slateSlope(m, G.across(c, 0, s), { top: [0, T + 0.02], foot: [w + 0.1, E0], left: () => (s < 0 ? N - 0.08 : -MB), right: () => (s < 0 ? MB : -N + 0.08), kind: WORN, seed: 91 + s, eave: IRON }); } }
// The garden below the low wing: rough stones along The Bank's edge, a bed held by a dry wall before the white house, plants.
function yard(m) { dryWall(m, G, [[3.3, 0.25, 7.9, 8.95], [3.9, 0.75, 7.6, 8.7], [4.6, 1.4, 7.4, 8.4]], 1, 9, 0.42); dryWall(m, H, [[8.4, -7.5, 6.0, 7.1], [6.6, -7.8, 5.9, 7.05], [4.6, -8.0, 5.8, 7.0]], -1, 5, 0.3); }

// ---- the granite house over the road, three windows wide behind a round wall of its own
const KL = 10.9, KE = 16.25, KT = 18.25, KM = -2.95, KB = -5.9;
function granite(m) {
  const some = m.level > 0.5, fine = m.level > 1, up = [[2.05, 2.95], [4.18, 5.08], [6.35, 7.25], [8.7, 9.6]].map(([a, b]) => sash(a, b, 14.3, 15.38, [3, 4])), low = [[2.05, 2.95], [6.35, 7.25], [8.7, 9.6]].map(([a, b]) => sash(a, b, 12.28, 13.34, [3, 4])), D = { u0: 4.2, u1: 5.08, y0: 11.4, y1: 13.4, style: 'door', leaf: 'panel', paint: GREEN, frame: GREEN, sill: false, step: false, deep: 0.12 };
  ashlar(m, K, { u0: 0, u1: KL, y0: 9, top: [[0, KE], [KL, KE]], holes: [...up, ...low, D] }, { ...cut, seed: 43 }); ledge(m, K, [...up, ...low], of('slate', 0x4a4c4c), 0.08);
  // the end: pale rubble in the sun, its roof shallow over the top and steep below, a stack on it
  const E = K.across(0, 0, -1), prof = [[KB, KE - 0.1], [-4.5, 17.35], [KM, KT - 0.15], [-1.5, 17.45], [0, KE]], win = [sash(-1.55, -0.95, 12.3, 13.35, [1, 2])]; ashlar(m, E, { u0: KB, u1: 0, y0: 9, top: prof, holes: win }, { ...warm, seed: 45 }); ledge(m, E, win, PALE); ashlar(m, K.across(KL, 0, 1), { u0: 0, u1: -KB, y0: 10, top: prof.map(([o, y]) => [-o, y]).reverse() }, { ...old, seed: 47 });
  for (const s of [1, -1]) { const o = s > 0 ? [0.12, -1.5] : [KB - 0.12, -4.5], y = s > 0 ? KE - 0.06 : KE - 0.16, y2 = s > 0 ? 17.45 : 17.35; slatePitch(m, K, { u0: -0.05, u1: KL + 0.05, top: [o[1], y2 + 0.04], foot: [o[0], y], kind: SLATE, seed: 95 + s, fascia: BLACK, spout: BLACK }); slatePitch(m, K, { u0: -0.05, u1: KL + 0.05, top: [KM, KT + 0.03], foot: [o[1], y2 + 0.05], kind: SLATE, seed: 99 + s, trough: false, fascia: SLATEY, high: 0.02 }); }
  if (fine) { ridge(m, K, 0.5, KL, KM, KT + 0.06, 0.55, RIDGE, { r: 0.1 }); drop(m, E, -0.2, 0.06, 10.5, KE - 0.1, gloss(0xb9b7ae, 'grey')); }
  steppedStack(m, K, -0.02, 0.62, KM - 0.35, KM + 0.75, [[17.2, 19.05, 0], [19.05, 19.17, 0.05]], of('concrete', 0xa39a86), []); pots(m, K, [[0.3, KM - 0.05, 19.15, 0.5, 0.14], [0.3, KM + 0.45, 19.15, 0.5, 0.14]]);
  for (const u of [2.42, 6.9]) m.dormer(K, -0.5, { u0: u - 0.33, u1: u + 0.33, y0: 16.72, y1: 17.62, peak: 0.36, into: 2.2, wide: 0.17, foot: 0.3, eave: 0.06, style: { split: [], grid: [1, 2] }, make: 'sash', frame: 0.06, paint: WHITE, look: WHITE, cheeks: of('render', 0xb5aa93), cover: of('slate', 0x56585a), trim: WHITE, lip: 0.07, over: 0.08, sill: false, ajar: false, ridge: RIDGE });
  m.wall(K.back(0, 0), { u0: -KL, u1: 0, o: -KB, y0: 10, top: [[-KL, KE - 0.1], [0, KE - 0.1]], look: old.look }); backBlock(m, K, 5.6, KL, -9.0, KB, 16.1, 16.1, of('coursed', 0x80766a), { foot: 10 }); backBlock(m, K, 0.1, 5.5, -8.3, KB, 13.1, 13.4, SHADE, { foot: 9 });
  // the wall before it: rubble going round the corner, loose stones along its top; the telephone box at its foot
  const walled = { ...old, tones: STONES.map((c) => c.map((v) => v * 1.05)) }; lineWall(m, K, [[0.25, 0.2], [-0.3, 0.9], [-0.5, 1.7], [-0.2, 2.4], [0.6, 2.75], [4.2, 2.75], [10.8, 2.6]], { foot: 8.6, top: [11.5, 12.15], wide: 0.45, seed: 8, how: walled, sides: [1], capLong: [0.3, 0.6] });
  glassKiosk(m, K, -2.45, 1.95, 8.9, { high: 2.05 }); }
const SLATEY = of('slate', 0x54565a);

export const BANK_CORNER = { 232762959: built(longHouse), 992434174: built(lowHalf), 233004574: built(cottage), 992434159: built(slated), 992434158: built(oldHouse), 233006486: built(granite) };
