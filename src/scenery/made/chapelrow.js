// The white row before the Old Wesleyan Chapel, Hugh Town, that climbs the lane in three steps of two houses each with a lower house at its top end (OpenStreetMap 232762956, 992434027 to 992434032), and the small low house between its foot and the blue-fronted shop (992434026).
// P24 and P1403 look at the front over the harbour, P22 (2018), P92 (older) and P1121 (2024) at the back and the roofs. Solved together with the chapel and the laser survey's roofs: corners within 1 to 3 pixels. The solar panels came after P92 and are made.
// Judged, as no photograph shows them: the ground floor of the lowest pair's front, which the chapel hides (made like its neighbours'), all the back's ground floors with the walls of their flat-roofed rooms, and the walls of the house at the top, of which only the roof is seen.
// R: u from the foot of the row up the lane (west), o out to the lane (north); B the same seen from behind. Heights are above mean sea level.
import { coping } from '../kit.js';
import { lichen } from '../recipes.js';
import { Frame } from '../parts.js';
import { built, gloss, mirrored, of } from '../kit/basics.js';
import { plainPot, wornStack } from '../kit/chimneys.js';
import { pipeRun, telegraphPole } from '../kit/fittings.js';
import { uncutWalls } from '../kit/parapets.js';
import { slabCanopy } from '../kit/porches.js';
import { edgedFelt, shedDormer, slopeRib, solarPanels } from '../kit/roofs.js';
import { gabledBlock, laidFlank, laidWall, uprightBoards } from '../kit/walls.js';
import { casement, halfDoor, sillsAt } from '../kit/windows.js';
import { looseHedge } from '../kit/planting.js';

const R = new Frame(208.4, -522.1, -0.98893, -0.1484), B = R.back(0, 0), FOOT = 3.6;
const WHITE = of('render', 0xeeeeea), TRIM = gloss(0xf3f4f3), SILL = of('concrete', 0xd5d3cc), COPE = of('render', 0xe6e4dc), LEADEN = of('concrete', 0x33373b), SHEET = of('concrete', 0x9ba7ae), FELT = of('concrete', 0x4b4d4e), CREST = of('concrete', 0x5d5b57), GREYDOOR = gloss(0x5d6a72, 'grey', 150), BLUEDOOR = gloss(0x35506b, 'blue'), REDPOT = of('pantile', 0xa5563a);
const SLATES = { slate: [0x4f5458, 0x585d60, 0x474c50, 0x606463], growth: [0x77735f, 0x6d6a58, 0x858068], vary: 0.16 }, BROWNED = { slate: [0x66625a, 0x6f6a61, 0x5d5952, 0x77726a], growth: [0x86795c, 0x7a6f57], vary: 0.2 };
const PANELS = of('render', 0x1d2638), RAILS = of('render', 0x15181d); // matt, or a low sun turns them white
const DIM = of('slate', 0x4f5458), FENCE = [0x9a7145, 0x8d663d, 0xa67c4e, 0x94703f];
const win = (u0, u1, y0, y1, split = [0.5], more) => casement(u0, u1, y0, y1, { split }, { deep: 0.1, ...more }), wide = (c, w, y0, y1, split) => win(c - w / 2, c + w / 2, y0, y1, split), door = (u0, u1, y0, y1, paint) => halfDoor(u0, u1, y0, y1, paint, { frame: TRIM, step: false });

// The three pairs and the top house: ridge [o, y]; front, rear: where the walls stand and the eaves end.
const A = { ridge: [-5.76, 12.31], front: [-1.0, [-0.8, 8.91]], rear: [-10.55, [-10.75, 8.94]] }, M = { ridge: [-4.8, 13.04], front: [0, [0.2, 9.61]], rear: [-9.55, [-9.75, 9.7]] }, H = { ridge: [-3.92, 13.72], front: [0.9, [1.1, 10.28]], rear: [-8.7, [-8.9, 10.36]] }, T = { ridge: [-3.85, 11.48], front: [0.7, [0.88, 8.17]], rear: [-7.65, [-7.85, 8.72]] };

// One house: walls with a gable at each side, slates, white gutters, sills.
function house(m, [u0, u1], { ridge, front: [of0, e0], rear: [ob, e1] }, front, back, seed, joined = [false, false], slates = SLATES, over = [0, 0]) { // joined: where the next house goes on at the same height
  const k = uncutWalls(m); gabledBlock(k, R, { u0, u1, ridge, front: { o: of0, eave: e0 }, back: { o: ob, eave: e1 }, foot: FOOT, walls: { front: { look: WHITE, holes: front }, back: { look: WHITE, holes: back }, left: { look: WHITE, verge: joined[0] ? DIM : TRIM }, right: { look: WHITE, verge: joined[1] ? DIM : TRIM } }, over, fascia: TRIM, spout: TRIM, slates: { ...slates, grown: lichen({ ridge: 0.2, all: 0.08, long: u1 - u0, seed }) }, cover: of('slate', slates.slate[0]), crest: CREST, seed });
  const lit = (l) => l.filter((h) => h.style !== 'door'); sillsAt(m, R, of0, lit(front), SILL); sillsAt(m, B, -ob, lit(mirrored(back)), SILL);
  if (m.level > 1) for (const h of front) if (h.style === 'door') m.box(R, h.u0 - 0.12, h.u1 + 0.12, of0 - 0.02, of0 + 0.55, FOOT, h.y0, SILL, { under: true });
}
const on = (o) => { const [x, , z] = R.at(0, o, 0); return new Frame(x, z, ...R.t); };
const shelter = (m, u0, u1, o, y) => slabCanopy(m, on(o), { u0, u1, out: 0.9, low: y - 0.1, top: y, wall: y + 0.1, look: LEADEN, edge: LEADEN });
const stack = (m, u0, u1, o, foot, top, pots) => { wornStack(m, R, [u0, u1, o - 0.36, o + 0.36, foot, top], { look: COPE, slump: 0 }); for (const u of pots) plainPot(m, R, u, o, top, { high: 0.32, look: REDPOT }); };
const rib = (m, u, { ridge, front: [, e] }, all) => { slopeRib(m, R, u, e, ridge, { look: COPE }); if (all) slopeRib(m, R, u, all, ridge, { look: COPE }); };
// A room built on behind under flat felt.
const annexe = (m, u0, u1, o0, o1, top, holes, open) => { // open: the side where the next house's goes on, 0 or 1
  const k = uncutWalls(m), line = [[-u1, top - 0.1], [-u0, top - 0.1]]; laidWall(k, B, { u0: -u1, u1: -u0, o: -o0, y0: FOOT, top: line }, { look: WHITE, holes: mirrored(holes) }); for (const [u, s] of [[u0, -1], [u1, 1]]) laidFlank(k, R, u, s, { o0, o1, y0: FOOT, top: top - 0.1 }, { look: WHITE }); if (m.level < 1) m.box(R, u0, u1, o0, o1, top - 0.15, top, FELT, { back: true }); else edgedFelt(m, R, { u0, u1, o0, o1, y: top, look: FELT, edge: TRIM, sides: [false, true, open !== 0, open !== 1] }); };

function foot1(m) { // 232762956
  house(m, [-0.1, 5.1], A, [wide(1.8, 0.85, 7.6, 8.75), wide(3.98, 0.85, 7.6, 8.75), win(1.0, 2.9, 5.0, 6.2, [0.5]), door(3.85, 4.8, 4.38, 6.32, GREYDOOR)], [wide(1.4, 1.0, 7.7, 8.75), wide(3.7, 1.0, 7.7, 8.75), win(1.0, 2.3, 5.1, 6.3)], 3, [false, true]);
  const G = R.across(-0.1, 0, -1); coping(m, G, 0, { mid: -5.76, top: 12.31, ends: [[-0.8, 8.91], [-10.75, 8.94]], up: 0.14, wide: 0.28, look: COPE });
  stack(m, -0.08, 0.72, -5.76, 11.5, 13.3, [0.32]); shelter(m, 3.3, 6.8, -1.0, 6.5); annexe(m, 3.2, 5.1, -14.75, -10.55, 6.85, [win(3.6, 4.7, 5.0, 6.1)], 1);
  if (m.level > 1) pipeRun(m, R, [[1.2, -8.6, 10.2], [1.2, -8.6, 11.3]], TRIM, 0.055);
}
function foot2(m) { // 992434027
  house(m, [5.1, 9.95], A, [wide(6.05, 0.85, 7.6, 8.75), wide(8.0, 0.85, 7.6, 8.75), door(5.3, 6.25, 4.38, 6.32, BLUEDOOR), win(7.1, 9.0, 5.0, 6.2, [0.5])], [wide(5.9, 1.0, 7.7, 8.75), wide(8.3, 1.0, 7.7, 8.75), win(7.6, 9.0, 5.1, 6.3)], 9, [true, false]);
  const y = (o) => 12.31 + 0.675 * (o + 5.76); solarPanels(m, B, { u0: -9.5, u1: -4.95, top: [7.2, y(-7.2)], foot: [10.0, y(-10)], across: 4, down: 2, cells: PANELS, frame: RAILS });
  annexe(m, 5.1, 7.0, -14.75, -10.55, 6.85, [win(5.5, 6.6, 5.0, 6.1)], 0); if (m.level > 1) pipeRun(m, R, [[7.25, -10.7, 8.8], [7.25, -10.62, 8.6], [7.25, -10.62, 4.2]], TRIM, 0.04);
}
function mid1(m) { // 992434028
  house(m, [9.95, 14.9], M, [wide(11.45, 1.0, 8.4, 9.45), wide(13.5, 1.0, 8.45, 9.5), win(10.6, 12.9, 5.8, 6.95, [0.33, 0.67]), door(13.45, 14.45, 4.75, 6.75, GREYDOOR)], [wide(11.0, 1.0, 8.0, 9.2), wide(13.9, 1.3, 8.0, 9.2), win(10.6, 11.8, 5.5, 6.7)], 15, [false, true]);
  rib(m, 10.05, M, M.rear[1]); stack(m, 9.97, 10.7, -5.1, 12.3, 14.05, [10.2, 10.5]); shelter(m, 12.75, 16.6, 0, 7.2);
  for (let i = 0; i < 4; i++) { if (m.level > 0.5) m.skylight(R, { u0: 10.72 + i * 0.82, u1: 11.46 + i * 0.82, mid: -4.8, ridge: 13.04, o: 0.2, y: 9.61, from: 0.48, to: 0.7, sash: TRIM }); }
  shedDormer(m, B, { u0: -13.6, u1: -10.5, o: 8.6, y0: 10.5, y1: 12.2, slope: 0.675, rise: 0.16, look: TRIM, edge: TRIM, trim: TRIM, cover: SHEET, over: 0.14, holes: mirrored([win(10.72, 11.45, 10.8, 11.82, []), win(11.6, 12.5, 10.8, 11.82, []), win(12.65, 13.38, 10.8, 11.82, [])]) });
  looseHedge(m, R, [[11.2, 2.4], [13.3, 2.7]], 4.3, { high: 1.5, wide: 1.5, looks: [0x3f4f2c, 0x4a5a33, 0x36452a], loose: 0.7, size: 0.05, many: 1800, seed: 61 }); looseHedge(m, R, [[15.9, 2.8], [18.6, 2.9]], 4.6, { high: 0.85, wide: 1.1, looks: [0x6e5138, 0x7a5a3e, 0x5f4a33, 0x59603a], loose: 0.7, size: 0.05, many: 1800, seed: 67 });
  annexe(m, 12.65, 14.9, -13.3, -9.55, 7.35, [win(13.1, 14.4, 5.4, 6.6)], 1);
}
function mid2(m) { // 992434029
  house(m, [14.9, 19.62], M, [wide(15.7, 1.1, 8.25, 9.4), wide(17.75, 1.1, 8.25, 9.4), door(14.95, 15.9, 4.82, 6.78, TRIM), win(16.8, 19.1, 5.8, 6.95, [0.33, 0.67])], [wide(16.0, 0.6, 8.2, 9.2, []), wide(18.2, 1.1, 8.0, 9.2), win(17.6, 18.9, 5.5, 6.7)], 21, [true, false]);
  annexe(m, 14.9, 17.0, -13.3, -9.55, 7.35, [win(15.4, 16.5, 5.4, 6.6)], 0); if (m.level > 1) pipeRun(m, R, [[17.4, -9.7, 9.6], [17.4, -9.62, 9.4], [17.4, -9.62, 4.6]], TRIM, 0.04);
}
function high1(m) { // 992434030
  house(m, [19.62, 24.5], H, [wide(21.1, 1.1, 8.5, 9.95), wide(23.35, 0.8, 8.9, 9.75), win(20.3, 21.9, 6.7, 7.7), door(23.25, 24.25, 5.42, 7.42, TRIM)], [wide(21.0, 1.1, 8.6, 9.8), wide(23.3, 1.1, 8.6, 9.8), win(20.2, 21.5, 6.1, 7.3)], 27, [false, true]);
  rib(m, 19.72, H, H.rear[1]); stack(m, 19.64, 20.34, -4.1, 12.9, 14.65, [19.85, 20.13]); shelter(m, 22.55, 26.2, 0.9, 7.75);
  const y = (o) => 13.72 + 0.675 * (o + 3.92); solarPanels(m, B, { u0: -24.4, u1: -20.5, top: [5.3, y(-5.3)], foot: [8.2, y(-8.2)], across: 4, down: 2, cells: PANELS, frame: RAILS }); annexe(m, 22.5, 24.5, -12.3, -8.7, 8.25, [win(22.9, 24.1, 6.2, 7.4)], 1);
}
function high2(m) { // 992434031
  house(m, [24.5, 29.14], H, [wide(25.4, 1.0, 8.9, 10.0), wide(27.5, 1.0, 8.9, 10.0), door(25.1, 26.1, 5.62, 7.52, GREYDOOR), win(26.6, 28.4, 6.5, 7.75)], [wide(25.7, 1.1, 8.6, 9.8), wide(28.0, 1.1, 8.6, 9.8), win(27.3, 28.6, 6.1, 7.3)], 33, [true, false]);
  stack(m, 28.4, 29.12, -3.92, 12.9, 14.6, [28.62, 28.9]); annexe(m, 24.5, 26.5, -12.3, -8.7, 8.25, [win(24.9, 26.1, 6.2, 7.4)], 0);
}
function topHouse(m) { // 992434032
  house(m, [29.14, 34.1], T, [door(29.9, 30.8, 6.15, 8.0, GREYDOOR), wide(32.4, 1.3, 7.05, 7.95)], [wide(30.6, 1.0, 7.2, 8.3), wide(32.7, 1.0, 7.2, 8.3)], 39, [false, false], BROWNED, [0, 0.08]);
}
function small(m) { // 992434026: a low roof, the rooms before it under a nearly flat one
  const k = uncutWalls(m), [u0, u1, out] = [-4.6, -0.12, 2.1]; gabledBlock(k, R, { u0, u1, ridge: [-5.3, 9.7], front: { o: -2, eave: [-1.95, 7.43] }, back: { o: -9.2, eave: [-9.4, 7.08] }, foot: FOOT, walls: { front: { look: WHITE }, back: { look: WHITE, holes: [win(-3.9, -2.6, 5.2, 6.4)] }, left: { look: WHITE, verge: TRIM } }, over: [0.04, 0], fascia: TRIM, spout: TRIM, slates: { ...SLATES, grown: lichen({ ridge: 0.2, all: 0.1, long: 4.5, seed: 45 }) }, cover: of('slate', SLATES.slate[0]), crest: CREST, seed: 45 });
  laidWall(k, R, { u0, u1, o: out, y0: FOOT, top: [[u0, 7.1], [u1, 7.1]] }, { look: WHITE, holes: [win(-4.45, -3.65, 5.9, 7.0, [])] }); for (const [u, s] of [[u0, -1], [u1, 1]]) laidFlank(k, R, u, s, { o0: -2, o1: out, y0: FOOT, top: [[-2, 7.35], [out, 7.1]] }, { look: WHITE });
  m.flat(R, [[u0 - 0.05, -2.1, 7.47], [u1, -2.1, 7.47], [u1, out + 0.12, 7.2], [u0 - 0.05, out + 0.12, 7.2]], [0, 0.06, 1], { ...of('concrete', 0x3c4043), whole: true }); m.box(R, u0 - 0.05, u1, out, out + 0.13, 7.02, 7.22, { ...TRIM, whole: true }, { under: true });
  // the white screen that closes the way between it and the shop, and the tawny board fence before both
  m.box(R, -7.2, u0, 1.95, out, FOOT, 6.95, { ...WHITE, whole: true }, { back: true }); const line = [[-7.4, 5.75], [-5.9, 5.7], [-5.5, 5.4], [-0.2, 5.4]];
  if (m.level > 1) { pipeRun(m, R, [[-5.35, out + 0.06, 7.0], [-5.35, out + 0.06, 4.0]], gloss(0x34373a, 'black'), 0.045); m.box(R, -7.2, u0, 1.9, out + 0.05, 6.95, 7.0, SILL, { under: true, back: true }); uprightBoards(m, R, { u0: -7.4, u1: -0.2, o: 2.9, y0: FOOT, top: line, tones: FENCE, look: of('boards', FENCE[0]), wide: 0.15, seed: 51 }); }
  for (let i = 1; i < line.length; i++) { const [[a, p], [b, q]] = [line[i - 1], line[i]], face = (o, way) => m.flat(R, [[a, o, FOOT], [b, o, FOOT], [b, o, q], [a, o, p]], [0, way, 0], { ...of('boards', FENCE[0]), whole: true }); face(2.86, -1); if (m.level <= 1) face(2.9, 1); }
  telegraphPole(m, R.at(-2.8, -15.7, 0).filter((_, i) => i !== 1), 4.2, 12.8); // in the yard behind (P92, P22, P24)
  if (m.level > 0.5) for (const u of [-3.1, -1.5]) m.skylight(R, { u0: u - 0.3, u1: u + 0.3, mid: -5.3, ridge: 9.7, o: -1.95, y: 7.43, from: 0.38, to: 0.66 });
}
export const CHAPEL_ROW = { 232762956: built(foot1), 992434027: built(foot2), 992434028: built(mid1), 992434029: built(mid2), 992434030: built(high1), 992434031: built(high2), 992434032: built(topHouse), 992434026: built(small) };
