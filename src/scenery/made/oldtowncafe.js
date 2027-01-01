// Old Town Cafe, St Mary's (OpenStreetMap 112445603), and the white bungalow west of it (233134947): a tall gable of white boards to the road, big shed dormers on both slopes, a flat-roofed shop built on, and the
// walls, bank and planting before it. Read off P1573 and P42 (June 2018), P1574, P1564 (older: cream walls and another sign, its bank bare enough to show the boulder wall), P536 and P1650 (the west slope's dormers).
// Judged, as no photograph found shows them: the back gable, the east wall behind the shop, the windows in the bungalow's front, which a fence and a hedge hide. Left without words: the painted planks that cannot be read.
// Four photographs agree that the road lies 0.3 m lower under the eaves than the laser survey's roofs and ground do between them: the houses stand UP of that higher than the survey's roofs.
// G: u runs along the gable from its west corner, o out to the road; heights are above mean sea level. M and E are the long walls, N the back.
import { built, gloss, of, raised } from '../kit/basics.js';
import { ridge } from '../kit.js';
import { Frame } from '../parts.js';
import { casement, sillsAt } from '../kit/windows.js';
import { bargeBoard, bargeLine, crest, eaveBox, shedDormer, tileSlope } from '../kit/roofs.js';
import { paintedBoards, plainAfar, post } from '../kit/walls.js';
import { castWall, cobbleTopWall, concretePostFence } from '../kit/yardwalls.js';
import { eaveGutter, hangingBasket, hungNet, lampPost, markerPost, wordBoards } from '../kit/fittings.js';
import { ironCover } from '../kit/ground.js';
import { cafeTable, poleParasol, slatChair } from '../kit/furniture.js';
import { grow } from '../kit/planting.js';
import { lettering } from '../kit/lettering.js';

const G = new Frame(1361.03, -221.13, 0.99428, -0.10679), W = 11.05, L = 15.4, FOOT = 3.0, FLOOR = 3.95, UP = 0.2, MID = 5.6, TOP = 10.45, FALL = 0.71, roofAt = (g) => TOP - FALL * Math.abs(g - MID);
const M = G.across(0, 0, -1), E = G.across(W, 0, 1), N = G.back(W, -L); // M's u is G's o, E's is o turned round
const BOARD = gloss(0xeceef1), PALE = of('render', 0xccd2da), UPVC = gloss(0xf3f4f5), BLACK = gloss(0x25272a, 'black'), DARK = gloss(0x3b332e, 'brown'), CREAM = gloss(0xd9d6cb), YARD = of('concrete', 0x9b968c), EARTH = of('concrete', 0x5b4e3e), CEMENT = of('concrete', 0x716b62);
const TILE = { far: 0x574f46, tones: [0x5a5249, 0x544c43, 0x62584c, 0x5e5546], wide: 0.3, gauge: 0.34 }, GOLD = of('concrete', 0x84714a), line = (d = 0, a = 0, b = W) => [[a, roofAt(a) - d], [MID, TOP - d], [b, roofAt(b) - d]];
const lit = (u0, u1, y0, y1, split, more) => casement(u0, u1, y0, y1, { split, curtains: false }, more);

const CLOTH = [0xa9b2b4, 0xc3cbcc].map((c) => of('render', c));
const FRONT = [[1.05, 3.55, 'full'], [4.3, 6.85, 'full'], [7.6, 10.1, null]].map(([a, b, net]) => casement(a, b, 4.45, 5.65, { split: [0.755], vent: [0, 0.68], ...(net ? { net, cloth: CLOTH } : { curtains: false }) }, { ajar: 1, deep: 0.1 }));
const UPPER = lit(4.3, 6.9, 7.33, 8.64, [0.26, 0.75], { deep: 0.04 });
function gable(m) {
  const some = m.level > 0.5, fine = m.level > 1;
  plainAfar(m, G, { u0: 0, u1: W, y0: FOOT, top: [[0, 6.0], [W, 6.0]], look: PALE, holes: FRONT }); paintedBoards(m, G, 0.035, 0.1, W - 0.1, 5.95, TOP, BOARD, some ? [UPPER] : [], [[0.1, roofAt(0.1) - 0.05], [MID, TOP - 0.05], [W - 0.1, roofAt(W - 0.1) - 0.05]]); if (!some) m.window(G, 0.06, UPPER);
  for (const [a, b, t] of [[0, -0.36, 1.0], [W, W + 0.49, W - 1.0]]) { const y = roofAt(b); m.box(G, Math.min(a, b), Math.max(a, b), -0.6, 0.05, y - 0.22, y - 0.05, DARK, { under: true }); if (fine) eaveBox(m, G, { tip: [b, y - 0.12], foot: [a ? W + 0.01 : -0.01, 5.82], top: [t, roofAt(t) - 0.1], o: 0.06, look: DARK }); }
  for (const [a, b] of [[[-0.38, 0.2, roofAt(-0.38)], [MID, 0.2, TOP]], [[MID, 0.2, TOP], [W + 0.51, 0.2, roofAt(W + 0.51)]]]) bargeBoard(m, G, a, b, [0, 1, 0], UPVC, 0.17);
  if (some) bargeLine(m, G, [[-0.3, roofAt(-0.3) - 0.17], [MID, TOP - 0.17], [W + 0.43, roofAt(W + 0.43) - 0.17]], 0.07, 0.15, BLACK);
  if (!fine) return;
  m.box(G, 0.05, W - 0.05, 0, 0.055, 5.92, 5.965, gloss(0xa9adb3, 'grey'), { under: true }); for (const h of FRONT) m.box(G, h.u0 - 0.1, h.u1 + 0.1, 0, 0.05, 5.7, 5.735, DARK, { under: true }); sillsAt(m, G, 0, FRONT, UPVC, 0.06); sillsAt(m, G, 0.04, [UPPER], UPVC);
  m.box(G, 4.18, 7.02, 0.035, 0.05, 7.2, 7.26, gloss(0x55585c, 'grey')); for (const u of [3.93, 7.2, 10.75]) { m.box(G, u - 0.03, u + 0.03, 0, 0.04, 5.45, 5.86, gloss(0x8b9096, 'grey'), { under: true }); m.box(G, u - 0.045, u + 0.045, 0.02, 0.11, 5.42, 5.52, gloss(0x6b7076, 'grey'), { under: true }); }
  m.box(G, 4.24, 6.93, 0.035, 0.075, 6.47, 7.16, gloss(0x8bb4d6, 'blue'), { under: true }); lettering(m, G, 'old town café', { mid: 5.585, o: 0.08, y: 6.68, high: 0.245, wide: 2.3, look: gloss(0x2c5a92, 'navy') });
  wordBoards(m, G, { u0: 0.05, u1: 0.95, y0: 4.5, y1: 5.55, planks: [[0x8b857b], [0x9a9388], [0x9fb9bf], [0xa49a8c], [0xc3ccc6], [0x7d6f60], [0x7fa3a6], [0xa59c93], [0xb4b2ac]], seed: 3 });
  wordBoards(m, G, { u0: 10.22, u1: 11.0, y0: 4.5, y1: 5.6, planks: [[0xdad9d2, 'plank oldtowncafe'], [0x6fa39e, 'plank welcome'], [0x7aa39b, 'plank coffee'], [0xa99c98], [0x9ba39a], [0x77756c], [0x97948a, 'plank cakes', 0x4b4f50], [0xa8a59b], [0x8d8b80]], seed: 8 });
}

const SIDE = [[2.6, 3.7, 4.75, 5.65], [9.4, 10.6, 4.75, 5.65], [12.6, 13.6, 4.75, 5.65]], ZDOOR = { y0: 3.85, y1: 5.8, style: 'door', leaf: 'half', paint: gloss(0x4a4d50, 'grey'), frame: UPVC, deep: 0.1, sill: false, step: false };
function long(m) {
  const some = m.level > 0.5, list = (l) => (some ? l : []), eave = roofAt(0) - 0.02, side = SIDE.map(([a, b, y0, y1]) => lit(-L + a, -L + b, y0, y1, [0.62])), back = [lit(1.6, 3.2, 4.6, 5.7, [0.5]), lit(7.4, 9.0, 4.6, 5.7, [0.5]), lit(4.6, 6.2, 7.4, 8.5, [0.5])];
  m.wall(M, { u0: -L, u1: 0, y0: FOOT, top: [[-L, eave], [0, eave]], look: PALE, holes: list([...side, { ...ZDOOR, u0: -7.9, u1: -7.0 }]) }); sillsAt(m, M, 0, side, UPVC);
  m.wall(E, { u0: 0, u1: L, y0: FOOT, top: [[0, eave], [L, eave]], look: PALE, holes: list([lit(10, 11.4, 4.7, 5.7, [0.5])]) });
  m.wall(N, { u0: 0, u1: W, y0: FOOT, top: line(0.03).map(([g, y]) => [W - g, y]).reverse(), look: of('render', 0xe2e4e5), holes: list(back) }); sillsAt(m, N, 0, back, UPVC); bargeBoard(m, N, [W - MID, 0.18, TOP], [W + 0.38, 0.18, roofAt(-0.38)], [0, 1, 0], UPVC, 0.2); bargeBoard(m, N, [-0.51, 0.18, roofAt(W + 0.51)], [W - MID, 0.18, TOP], [0, 1, 0], UPVC, 0.2);
  // the two slopes, and the eaves
  tileSlope(m, M, { left: () => -L - 0.18, right: () => 0.18, top: [-MID, TOP], foot: [0.36, roofAt(-0.36)], kind: TILE, seed: 5 }); tileSlope(m, E, { left: () => -0.18, right: () => L + 0.18, top: [MID - W, TOP], foot: [0.49, roofAt(W + 0.49)], kind: TILE, seed: 9 }); if (m.level > 2) ridge(m, M, -L - 0.18, 0.18, -MID, TOP + 0.05, FALL, GOLD); else crest(m, M, [-L - 0.18, -MID, TOP], [0.18, -MID, TOP], GOLD, 0.09);
  for (const [f, a, b, o, y] of [[M, -L - 0.15, 0.15, 0.36, roofAt(-0.36)], [E, -0.15, L + 0.15, 0.49, roofAt(W + 0.49)]]) { m.box(f, a, b, -0.02, o - 0.02, y - 0.28, y - 0.03, DARK, { under: true }); if (some) m.box(f, a, b, o - 0.03, o, y - 0.2, y - 0.01, UPVC, { under: true, back: true }); eaveGutter(m, f, a, b, o, y - 0.02, UPVC); }
  // the dormers: three look west, one east
  const wide = (a, b, y0 = 7.6) => [lit(a, b, y0, 8.72, [0.66], { deep: 0.05 })], how = { y0: roofAt(1.05), slope: FALL, look: BOARD };
  for (const [a, b] of [[-4.35, -1.03], [-9.3, -6.79], [-14.1, -11.6]]) { const c = (a + b) / 2, w = Math.min(0.95, (b - a) * 0.3); shedDormer(m, M, { ...how, u0: a, u1: b, o: -1.05, y1: 9.17, holes: wide(c - w, c + w) }); } shedDormer(m, E, { ...how, u0: 6.0, u1: 9.3, o: 10.15 - W, y1: 9.2, y0: roofAt(10.15), holes: wide(6.7, 8.6) });
}

const B0 = -2.9, B1 = -7.8, BE = 14.15, ROOF = 5.95;
function shop(m) { // the flat-roofed block on the east side, and the terrace on its roof
  const some = m.level > 0.5, fine = m.level > 1, S = G.across(BE, 0, 1), R = G.back(0, 0), door = { ...ZDOOR, u0: 11.25, u1: 12.05, y1: 5.58, leaf: 'glazed' };
  m.wall(G, { u0: W - 0.05, u1: BE, o: B0, y0: FOOT, top: [[W - 0.05, ROOF - 0.1], [BE, ROOF - 0.1]], look: PALE, holes: some ? [door] : [] }); m.wall(S, { u0: -B0, u1: -B1, y0: FOOT, top: [[-B0, ROOF - 0.1], [-B1, ROOF - 0.1]], look: PALE }); m.wall(R, { u0: -BE, u1: -W + 0.05, o: -B1, y0: FOOT, top: [[-BE, ROOF - 0.1], [-W + 0.05, ROOF - 0.1]], look: PALE });
  m.box(G, W, BE + 0.18, B1 - 0.15, B0 + 0.2, ROOF - 0.15, ROOF, CREAM, { under: true, back: true }); if (!fine) return; m.box(G, W, BE + 0.1, B1 - 0.05, B0 + 0.1, ROOF - 0.3, ROOF - 0.15, gloss(0x4a3f3b, 'brown'), { under: true, back: true });
  m.box(G, 13.05, 13.27, B0, B0 + 0.03, 5.2, 5.33, gloss(0xa8483c, 'red'), { under: true }); hungNet(m, G, { u0: 12.25, u1: 14.05, o: B0 + 0.03, y0: 4.15, y1: 5.2 }); hangingBasket(m, E, 0.35, 5.2);
  const o = B0 - 0.2, P = (u, d, y = 6.8) => post(m, G, u - 0.045, u + 0.045, d - 0.045, d + 0.045, ROOF, y, 0x8c8378), rail = (a, b, d, y) => post(m, G, a, b, d - 0.02, d + 0.02, y - 0.045, y + 0.045, 0x9a9083, 'u'), deep = (u, a, b, y) => post(m, G, u - 0.02, u + 0.02, a, b, y - 0.045, y + 0.045, 0x9a9083, 'u');
  P(11.7, o); P(12.87, o); P(BE - 0.1, o); P(13.56, o + 0.1, 6.36); for (const d of [-5.3, -7.6]) P(BE - 0.1, d); rail(11.7, BE - 0.1, o, 6.55); rail(12.82, BE - 0.05, o, 6.79); rail(11.7, BE - 0.1, o, 6.02); rail(12.9, 13.6, o + 0.1, 6.33); for (const y of [6.55, 6.79]) deep(BE - 0.1, -7.6, o, y); m.mesh.bar(G.at(13.2, o + 0.1, 6.3), G.at(13.54, o + 0.1, 5.98), 0.03, of('boards', 0x9a9083), 4);
}

// ---- before it: the sunk yard, its tables, the wall, bank and planting
const WALL = [[-3.0, -7.5, 3.9, 4.5], [-3.0, -3.0, 4.2, 4.55], [-3.0, 0.2, 4.35, 4.66], [-2.8, 1.4, 4.35, 4.72], [-2.3, 2.5, 4.35, 4.75], [-1.4, 3.55, 4.35, 4.76], [0, 4.45, 4.34, 4.77], [1.6, 4.95, 4.33, 4.77], [3.4, 5.1, 4.28, 4.77], [5.9, 5.0, 4.2, 4.74]];
const BED = [[-1.7, -7.5], [-1.7, -3], [-1.7, 0], [-1.55, 1], [-1.0, 1.9], [-0.3, 2.6], [0.6, 3.15], [1.9, 3.45], [3.4, 3.5], [5.9, 3.5]], BANK = [[6.0, 4.8], [7.0, 4.7], [8.0, 4.7], [9.6, 4.75], [11.3, 4.8], [12.25, 4.75]];
function yard(m) {
  const fine = m.level > 1; m.flat(G, [[-1.7, -0.1, FLOOR], [14.3, -0.1, FLOOR], [14.3, 3.5, FLOOR], [-0.3, 3.5, FLOOR], [-1.7, 1, FLOOR]], [0, 0, 1], YARD); m.flat(G, [[W, B0, FLOOR], [14.3, B0, FLOOR], [14.3, 0, FLOOR], [W, 0, FLOOR]], [0, 0, 1], YARD);
  castWall(m, G, m.level > 0.5 ? WALL : [0, 2, 4, 6, 9].map((i) => WALL[i]), { look: CEMENT, cap: of('concrete', 0x827c72) }); cobbleTopWall(m, G, fine ? BANK : [BANK[0], BANK[2], BANK[5]], { foot: (t) => 4.12 - 0.012 * t, high: 0.68, wide: 0.5, seed: 41 });
  for (let i = 1; i < WALL.length; i++) { const [a, b, c, d] = [WALL[i - 1], WALL[i], BED[i], BED[i - 1]]; m.flat(G, [[a[0], a[1], a[3] - 0.12], [b[0], b[1], b[3] - 0.12], [...c, b[3] - 0.4], [...d, a[3] - 0.4]], [0, 0, 1], EARTH); if (fine) m.flat(G, [[...d, FLOOR - 0.6], [...c, FLOOR - 0.6], [...c, b[3] - 0.4], [...d, a[3] - 0.4]], [1, -1, 0], of('rubble', 0x8c8274)); }
  m.flat(G, [[5.9, 3.5, 4.42], [12.3, 3.7, 4.42], [12.3, 4.9, 4.55], [5.9, 4.9, 4.55]], [0, 0, 1], EARTH); if (fine) cobbleTopWall(m, G, [[5.9, 3.45], [9, 3.45], [12.3, 3.65]], { foot: () => FLOOR, high: 0.68, wide: 0.3, seed: 57 });
  lampPost(m, G, -3.3, 3.7, 4.36, { high: 5.35 }); for (const [u, plate] of [[8.55, 0xb9b7b0], [9.02, 0xe0b322]]) markerPost(m, G, u, 5.72, 4.15, { plate });
  const MINT = of('render', 0xa3dcc2); for (const [u, o, y] of [[0.5, 1.6, 2.5], [5.85, 1.9, 2.45], [12.15, 0.6, 2.2]]) { poleParasol(m, G, u, o, FLOOR, { top: y, r: 1.45, look: MINT }); cafeTable(m, G, u, o, FLOOR, { round: true, l: 0.9, look: UPVC }); for (const a of [0.5, 2.3, 4.2]) slatChair(m, G, u + 0.72 * Math.sin(a), o - 0.72 * Math.cos(a), FLOOR, a, UPVC); }
  ironCover(m, G, 4.76, 14.44, 4.36, { round: true, w: 0.75 }); ironCover(m, G, 6.6, 14.82, 4.312, { w: 0.7, l: 0.45 }); ironCover(m, G, 8.88, 10.3, 4.152, { w: 0.6, l: 0.45 });
  grow(m, 'oldtowncafe');
}

// ---- the bungalow
const H = new Frame(1336.28, -233.09, 0.99864, -0.05214), HL = 12.3, HR = -3.96, HT = 7.82, HF = 0.49, HB = -7.95, CREAMY = of('render', 0xe6e3dc), BROWN = { far: 0x574e46, tones: [0x5b524a, 0x554c45, 0x61574d], wide: 0.3, gauge: 0.34 };
function bungalow(m) {
  const some = m.level > 0.5, fine = m.level > 1, list = (l) => (some ? l : []), at = (o) => HT - HF * Math.abs(o - HR), S = H.across(HL, 0, 1), P = H.across(0, 0, -1), R = H.back(0, 0), win = [lit(1.2, 2.9, 4.5, 5.5, [0.5]), { ...ZDOOR, u0: 4.6, u1: 5.5, y0: 3.55, y1: 5.5, paint: UPVC }, lit(6.9, 8.6, 4.5, 5.5, [0.5]), lit(9.8, 11.5, 4.5, 5.5, [0.5])];
  m.wall(H, { u0: 0, u1: HL, y0: 2.9, top: [[0, at(0)], [HL, at(0)]], look: CREAMY, holes: list(win) }); m.wall(R, { u0: -HL, u1: 0, o: -HB, y0: 2.9, top: [[-HL, at(HB)], [0, at(HB)]], look: CREAMY, holes: list([lit(-11, -9.6, 4.5, 5.5, [0.5]), lit(-4, -2.6, 4.5, 5.5, [0.5])]) });
  m.wall(S, { u0: 0, u1: -HB, y0: 2.9, top: [[0, at(0)], [-HR, HT - 0.02], [-HB, at(HB)]], look: CREAMY }); m.wall(P, { u0: HB, u1: 0, y0: 2.9, top: [[HB, at(HB)], [HR, HT - 0.02], [0, at(0)]], look: CREAMY });
  tileSlope(m, H, { left: () => -0.12, right: () => HL + 0.12, top: [HR, HT], foot: [0.25, at(0.25)], kind: BROWN, seed: 15 }); tileSlope(m, R, { left: () => -HL - 0.12, right: () => 0.12, top: [-HR, HT], foot: [-HB + 0.25, at(HB - 0.25)], kind: BROWN, seed: 19 }); if (m.level > 2) ridge(m, H, -0.12, HL + 0.12, HR, HT + 0.05, HF, GOLD); else crest(m, H, [-0.12, HR, HT], [HL + 0.12, HR, HT], GOLD, 0.08);
  for (const [f, s] of [[S, 1], [P, -1]]) { const o = 0.12, q = (v) => (s > 0 ? -v : v); for (const e of [0.27, HB - 0.27]) { const a = [q(e), o, at(e)], b = [q(HR), o, HT]; bargeBoard(m, f, ...(a[0] < b[0] ? [a, b] : [b, a]), [0, 1, 0], UPVC, 0.2); } }
  for (const [f, a, b, o] of [[H, -0.1, HL + 0.1, 0.25], [R, -HL - 0.1, 0.1, -HB + 0.25]]) { const y = at(0.25); m.box(f, a, b, o - 0.27, o - 0.01, y - 0.26, y - 0.02, UPVC, { under: true }); eaveGutter(m, f, a, b, o, y - 0.02, UPVC); }
  m.chimney(H, { u: 4.6, o: HR - 0.15, y0: HT - 0.5, y1: 8.72, l: 0.85, w: 0.6, look: CREAMY, pots: 1 });
}
// the boarded fence between concrete posts down the lane to the cafe, and the low grey wall before its hedge on the road (P1650, and the survey): [x, z, foot, top]
const LAND = new Frame(0, 0, 1, 0), FENCE = [[1340.5, -221.05, 4.5, 6.2], [1342.4, -220.95, 4.5, 6.18], [1344.3, -220.9, 4.5, 6.15], [1346.2, -220.9, 4.45, 6.12], [1348, -221.2, 4.4, 6.1], [1348.75, -222.9, 4.35, 6.08], [1349.45, -224.62, 4.3, 6.05], [1350.15, -226.38, 4.25, 5.76], [1350.86, -228.15, 4.15, 5.55], [1351.56, -229.9, 4.1, 5.3], [1352.16, -231.4, 4.0, 5.26], [1352.68, -232.7, 3.9, 5.02], [1353.2, -234, 3.8, 4.8]];
const LOW = [[1312, -219.7], [1320, -219.45], [1328, -219.35], [1336, -219.35], [1342.5, -219.5]];
const fence = (m) => { castWall(m, LAND, LOW.map(([x, z]) => [x, z, 4.4, 4.96]), { wide: 0.28 }); concretePostFence(m, LAND, m.level > 1 ? FENCE : FENCE.filter((_, i) => i % 3 === 0 || i === 4 || i === 12), { seed: 4 }); grow(m, 'oldtownbungalow'); };

export const OLD_TOWN_CAFE = {
  112445603: built(raised(UP, gable, long, shop), yard),
  233134947: built(raised(UP, bungalow), fence),
};
