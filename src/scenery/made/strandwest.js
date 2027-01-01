// The Strand, Hugh Town, west of Lower Strand: O, the granite house with the oriel window (OpenStreetMap 232960426); P, the pink house with an old shop front (992434231); G, Lyonesse, tall and green behind its parapet (232830731). P182, P668, P320, P207, P80, P112, P24.
// Seven cameras and the fronts of these three and of the three next to them (strandchurch.js) were solved together, the laser survey's roofs as ties. Colours and windows as in P182, the newest.
// Not seen, so judged: everything behind (roofs from the survey, openings by rule; P22 shows a little of Lyonesse's back wing), what is in the shop, the foot of each front behind the people. Left out: the bare patch where P's render had come off in P668 (since made good), the letters on Lyonesse's small plate.
// u runs along each front from its left end as seen from the street, o out from the wall's face; heights are above mean sea level.
import { PAINTS, ashlar, block, carriageLamp, pipe, ridge } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { LAYER } from '../textures.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { chimneyPot, shoulderedStack, taperPot, wornStack } from '../kit/chimneys.js';
import { boomAerial, gutterEither as rain, pipeRun } from '../kit/fittings.js';
import { pavement, roadLine, roadWord } from '../kit/ground.js';
import own from './own.gen.js';
import { flatRoom } from '../kit/porches.js';
import { hippedRoof, orielRoof, solarPanels, twoSlopes } from '../kit/roofs.js';
import { backWing, wallFlank, wallRear } from '../kit/walls.js';
import { boxSash, doorSlab, halfDoor, paintedReveal, pilasterDoorcase, roundHeads, sills } from '../kit/windows.js';

const O = new Frame(466.2, -569.42, -0.939, 0.3439), P = new Frame(457.1, -566.42, -0.9578, 0.2874), G = new Frame(447.86, -563.92, -0.9602, 0.2793), OW = 9.6, PW = 9.54, GW = 10.21, FOOT = 3.7;
const WHITE = gloss(0xeeefec), TEAL = gloss(0x5f9f9b, 'green'), TURQUOISE = gloss(0x2fb3ad, 'green'), AQUA = gloss(0x9fd6cb, 'green'), PALE = gloss(0xbfd8cc, 'green'), DARKRED = gloss(0x4a191a, 'red'), BLACK = gloss(0x1f2124, 'black'), YELLOW = gloss(0xe2b71f, 'cream'), PLATE = gloss(0xd7d8d4);
const SQUARE = hexes([0x9d8a73, 0x96836b, 0xa59178, 0x8f7d68, 0xa08a70, 0xac9981, 0x98866e]), GRANITE = { tones: SQUARE, look: of('coursed', 0x9f8c73), mortar: of('concrete', 0x7b705f), high: [0.19, 0.36], long: [0.26, 0.72], joint: 0.007, rag: 0.02, vary: 0.16, swell: 0.014, split: 0.3 };
const PINK = of('render', 0xefdacd), GREEN = of('render', 0xd0d8b4), BAND = of('render', 0xbac59f), CREAM = of('render', 0xd9d3ae), REDDISH = of('render', 0xa5846a), BACK = of('render', 0xd6cfb6), DULL = of('render', 0xb9b3a3), CEMENT = of('render', 0x8d8472), OCHRE = of('render', 0xb3a882), LIMED = of('render', 0xe2dfd4);
const SILL = of('slate', 0x55534f), STONESILL = of('concrete', 0xa9ad86), STEP = of('concrete', 0x8c877b), COPE = of('concrete', 0x8b8873), RIDGE = of('slate', 0x6d675a), CLAY = of('concrete', 0xa8543a), REDPOT = gloss(0xb0492f, 'red'), BUFF = of('concrete', 0xb89a72), DARK = gloss(0x141414, 'black');
const SLATES = { slate: [0x5b5a56, 0x64625c, 0x53534f, 0x6b6860], growth: [0x857a4b, 0x77704a, 0x8f8450, 0x6f6c50] }, BLUE = { slate: [0x50555b, 0x585d63, 0x4a4f55, 0x60656a], growth: [0x7d7650, 0x8a7d48, 0x6f6c50, 0x857a4b] };

const sash = (u0, u1, y0, y1, more) => boxSash(u0, u1, y0, y1, 2, { paint: WHITE, frame: 0.09, deep: 0.05, ...more }), plain = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: { split: [0.5] }, make: 'casement', paint: WHITE, frame: 0.07, deep: 0.08, ajar: false, sill: false });
const single = { style: { split: [], grid: [1, 2] } }, STREET = (u) => 4.52 + 0.006 * u; // the pavement along these fronts, which climbs a hand's breadth to the west
const masonry = (m, f, wall) => { if (m.level < 1) m.wall(f, { ...wall, look: GRANITE.look }); else ashlar(m, f, wall, { ...GRANITE, seed: 5 }); };
const notice = (m, f, u, y, o = 0.12) => { if (m.level > 1) { m.box(f, u - 0.14, u + 0.14, o, o + 0.01, y - 0.1, y + 0.1, YELLOW); for (const d of [0.03, -0.045]) m.box(f, u - 0.09, u + 0.09, o + 0.01, o + 0.013, y + d - 0.012, y + d + 0.012, BLACK); } };

// ---- O: granite, the oriel window on its left

const OW_UP = [sash(4.3, 5.18, 7.65, 9.0), sash(6.97, 7.83, 7.65, 9.0)], OW_LOW = [sash(1.97, 2.8, 5.2, 6.67), sash(6.64, 7.5, 5.12, 6.6), sash(8.12, 9.06, 5.12, 6.6)], DOOR = { u0: 4.08, u1: 5.25, y0: 4.56, y1: 6.8 };
const RO = { mid: -2.65, top: 11.5, front: [0.14, 9.68], back: [-5.9, 9.55] }, upO = (o) => RO.front[1] + ((RO.front[0] - o) * (RO.top - RO.front[1])) / (RO.front[0] - RO.mid);
function houseO(m) {
  const f = O, fine = m.level > 1, a = -0.36, gone = { ...DOOR, style: null, sill: false, deep: 0.5 };
  masonry(m, f, { u0: a, u1: OW, y0: FOOT, top: [[a, 9.62], [OW, 9.62]], holes: [...OW_UP, ...OW_LOW, gone] }); sills(m, f, [...OW_UP, ...OW_LOW], SILL);
  // the white plinth, the deep white sides of the door, and the door far back in them with a light over it
  const { u0, u1, y0, y1 } = DOOR, D = -0.5; if (m.level > 0.5) { for (const [p, q] of [[a, u0 - 0.12], [u1 + 0.12, OW]]) m.box(f, p, q, 0, 0.035, FOOT, 4.86, LIMED); for (const [p, q, y, z] of [[u0 - 0.12, u0, FOOT, y1 + 0.12], [u1, u1 + 0.12, FOOT, y1 + 0.12], [u0, u1, y1, y1 + 0.12]]) m.box(f, p, q, -0.02, 0.03, y, z, WHITE, { under: true }); for (const [u, s] of [[u0 + 0.004, 1], [u1 - 0.004, -1]]) m.flat(f, [[u, 0.03, y0 - 0.1], [u, D, y0 - 0.1], [u, D, y1], [u, 0.03, y1]], [s, 0, 0], WHITE); m.flat(f, [[u0, 0, y1 - 0.004], [u1, 0, y1 - 0.004], [u1, D, y1 - 0.004], [u0, D, y1 - 0.004]], [0, 0, -1], WHITE); }
  m.window(f, D + 0.01, { u0, u1, y0, y1: 6.42, style: 'door', leaf: 'panel', paint: TURQUOISE, frame: TURQUOISE, step: false, lock: 'left', leaves: 1 }); m.window(f, D + 0.01, { u0, u1, y0: 6.42, y1, style: { split: [] }, make: 'casement', paint: TURQUOISE, frame: 0.05, ajar: false }); doorSlab(m, f, u0, u1, y0, 4.4, STEP, 0.06);
  if (fine) { m.box(f, 4.38, 4.86, 0, 0.02, 6.98, 7.1, BLACK); m.mesh.bar(f.at(8.0, 0, 9.5), f.at(8.0, 0.32, 9.56), 0.012, CLAY, 5); m.mesh.bar(f.at(8.0, 0.02, 9.3), f.at(8.0, 0.2, 9.53), 0.01, CLAY, 5); } // the name plate (not readable) and a bracket, all rust
  oriel(m, f);
  if (m.level > 0.5) m.box(f, a, OW, 0, 0.1, 9.46, 9.63, TEAL, { under: true }); rain(m, f, a, 0.8, RO.front[0] - 0.02, 9.68, BLACK); rain(m, f, 3.55, OW, RO.front[0] - 0.02, 9.68, BLACK);
  twoSlopes(m, f, { u0: a, u1: OW, ...RO, ...SLATES, grown: lichen({ ridge: 0.25, all: 0.1 }), along: RIDGE, seed: 3 });
  for (const [u, w] of [[a, -1], [OW, 1]]) wallFlank(m, f, u, w, { o0: -5.75, o1: 0, y0: FOOT, top: [[-5.75, 9.55], [RO.mid, 11.45], [0, 9.68]], look: DULL });
  if (m.level > 2) { pipe(m, f, 9.12, 0.02, 4.55, 9.6, WHITE, 0.17); pipe(m, f, -0.3, 0.02, 4.55, 9.6, WHITE, 0.17); } else if (fine) for (const u of [9.12, -0.3]) m.pipe(f, u, 0, 4.55, 9.6, WHITE);
  // the big stack at its east end, and its pots: one buff, two red (P207, P80)
  wornStack(m, f, [-0.3, 0.95, -3.2, -2.0, 10.2, 13.7], { look: CEMENT, pots: [[0.05, -2.6, 0.55]], clay: BUFF, r: 0.14 }); for (const u of [0.42, 0.74]) chimneyPot(m, f, u, -2.6, 13.7, 0.75, REDPOT, 0.12);
  backO(m);
}
// The oriel: three sides of sashes on a boarded apron, its own little slate roof with a clay finial.
function oriel(m, f) {
  const plan = [[0.93, 0], [1.59, 0.62], [2.74, 0.62], [3.4, 0]], board = (k, y0, y1, look, holes = () => []) => { for (let i = 1; i < 4; i++) { const A = f.at(...plan[i - 1], 0), B = f.at(...plan[i], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]); m.wall(g, { u0: 0, u1: L, o: k, y0, top: [[0, y1], [L, y1]], look, holes: holes(L) }); if (k && m.level > 0.5) for (const [y, s] of [[y0, -1], [y1, 1]]) m.flat(g, [[0, 0, y], [L, 0, y], [L, k, y], [0, k, y]], [0, 0, s], look); } };
  board(0, 6.8, 9.55, WHITE, (L) => [sash(0.06, L - 0.06, 7.58, 9.36, { deep: 0.03, frame: 0.1 })]); if (m.level > 0.5) { board(0.04, 7.44, 7.53, WHITE); board(0.05, 9.4, 9.52, WHITE); } m.flat(f, plan.map(([u, o]) => [u, o, 6.8]), [0, 0, -1], WHITE);
  if (m.level > 0.5) for (let i = 1; i < 4; i++) { const A = f.at(...plan[i - 1], 0), B = f.at(...plan[i], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]); m.box(g, -0.05, L + 0.05, 0, 0.13, 9.53, 9.66, TEAL, { under: true }); }
  const y = 10.72; orielRoof(m, f, { plan: [[0.72, 0.1], [1.5, 0.82], [2.83, 0.82], [3.61, 0.1]], eave: 9.68, tip: [2.2, -0.15, y], back: [RO.front[0] - ((y - RO.front[1]) * (RO.front[0] - RO.mid)) / (RO.top - RO.front[1]), y], look: of('slate', 0x66635c), clay: CLAY });
}
function backO(m) {
  const f = O; wallRear(m, f, { u0: -0.36, u1: OW, o: -5.75, y0: FOOT, top: [[-0.36, 9.55], [OW, 9.55]], look: DULL, holes: [plain(0, 0.8, 7.9, 9.1)] });
  backWing(m, f, { foot: FOOT, mid: 7.1, half: 2.35, top: 11.75, eave: 10.1, o0: -10.0, o1: -2.2, look: LIMED, slates: SLATES, end: [plain(5.5, 6.5, 8.1, 9.2), plain(7.6, 8.6, 8.1, 9.2), plain(6.6, 7.6, 5.7, 7.0)], side: [plain(-9.3, -8.4, 8.1, 9.2)] });
  backWing(m, f, { foot: FOOT, mid: 2.75, half: 1.85, top: 10.55, eave: 9.5, o0: -8.5, o1: -4.0, look: LIMED, slates: SLATES, end: [plain(2.2, 3.3, 8.0, 9.1)] }); flatRoom(m, f, 0.9, 9.2, 8.3, 12.5, FOOT, 7.7, LIMED, [plain(-8.2, -7.0, 6.2, 7.2), plain(-5.4, -4.2, 6.2, 7.2), halfDoor(-2.9, -2.0, 5.1, 7.1, WHITE, { deep: 0.08 })]);
}
// ---- P: pink, with the old shop front

const RP = { mid: -2.65, top: 11.5, front: [0.14, 9.68], back: [-5.7, 9.7] }, UP = [[1.85, 2.75], [4.61, 5.45], [7.2, 8.05]].map(([a, b]) => ({ u0: a, u1: b, y0: 8.02, y1: 9.27, style: null, sill: false, deep: 0.16 })), BELOW = { u0: 7.2, u1: 8.05, y0: 5.5, y1: 6.85, style: null, sill: false, deep: 0.16 };
const SHOP = { u0: 1.72, u1: 6.58, y0: 4.66, y1: 7.42 }, LOBBY = [3.72, 5.02];
function houseP(m) {
  const f = P, fine = m.level > 1, a = -0.2, hole = (h) => ({ ...h, style: null, sill: false, deep: 0.02 });
  m.wall(f, { u0: a, u1: PW, y0: FOOT, top: [[a, 9.62], [PW, 9.62]], look: PINK, holes: [...UP, BELOW, hole(SHOP)] }); for (const h of [...UP, BELOW]) paintedReveal(m, f, h, AQUA);
  m.flat(f, [[a, 0, FOOT], [a, -0.5, FOOT], [a, -0.5, 9.62], [a, 0, 9.62]], [-1, 0, 0], PINK);
  if (m.level > 0.5) for (const [p, q] of [[a, SHOP.u0], [SHOP.u1, PW]]) m.box(f, p, q, 0, 0.03, FOOT, 5.06, AQUA);
  shop(m, f);
  if (m.level > 0.5) m.box(f, a, PW, 0, 0.09, 9.49, 9.63, WHITE, { under: true }); rain(m, f, a, PW, RP.front[0] - 0.02, 9.68, WHITE);
  twoSlopes(m, f, { u0: a, u1: PW + 0.05, ...RP, ...SLATES, grown: lichen({ ridge: 0.15, all: 0.14, right: 0.55, long: PW }), along: RIDGE, seed: 21 });
  wallFlank(m, f, a, -1, { o0: -5.55, o1: -0.4, y0: FOOT, top: [[-5.55, 9.7], [RP.mid, 11.45], [-0.4, 9.95]], look: DULL }); wallFlank(m, f, PW, 1, { o0: -5.55, o1: 0, y0: FOOT, top: [[-5.55, 9.7], [RP.mid, 11.45], [0, 9.68]], look: DULL });
  if (m.level > 2) pipe(m, f, PW - 0.16, 0.02, 4.58, 9.6, WHITE, 0.17); else if (fine) m.pipe(f, PW - 0.16, 0, 4.58, 9.6, WHITE);
  shoulderedStack(m, f, { u: 0.55, o: -2.65, l: 1.1, w: 0.75, y0: 11.0, y1: 12.35, y2: 12.75, pot: 0.7, look: CEMENT, clay: BUFF });
  wallRear(m, f, { u0: a, u1: PW, o: -5.55, y0: FOOT, top: [[a, 9.7], [PW, 9.7]], look: DULL }); // behind: two flat roofs (survey), their openings by rule
  flatRoom(m, f, 0.1, 8.9, 5.5, 8.4, FOOT, 9.6, BACK, [plain(-8.3, -7.2, 7.9, 9.0), plain(-6.2, -5.1, 7.9, 9.0), plain(-8.3, -7.2, 5.7, 6.9)]); flatRoom(m, f, 0.5, 4.6, 8.3, 10.5, FOOT, 9.5, BACK, [plain(-3.9, -2.8, 7.8, 8.9), plain(-2.2, -1.1, 7.8, 8.9), halfDoor(-3.6, -2.7, 5.1, 7.1, WHITE, { deep: 0.08 })]);
}
// Two windows of three round-headed lights, a lobby between them with a dark red door, all under a moulded hood.
function shop(m, f) {
  const { u0, u1, y1 } = SHOP, [l, r] = LOBBY, deep = -0.95, floor = 4.68, sill = 5.42, B = (a, b, p, q, y, z, look) => m.box(f, a, b, p, q, y, z, look, { under: true });
  if (m.level < 1) { m.flat(f, [[u0, 0, FOOT], [u1, 0, FOOT], [u1, 0, y1], [u0, 0, y1]], [0, 1, 0], WHITE); for (const [a, b] of [[u0 + 0.3, l], [r, u1 - 0.3]]) m.window(f, 0.02, { u0: a, u1: b, y0: sill, y1: 6.86, style: 3, paint: WHITE }); m.window(f, 0.02, { u0: 3.95, u1: 4.85, y0: floor, y1: 6.75, style: 'door', leaf: 'panel', paint: DARKRED }); return; }
  for (const [a, b] of [[u0 + 0.16, l], [r, u1 - 0.16]]) { // a stall board, the lights, and white boards over them up to the hood
    m.wall(f, { u0: a, u1: b, o: 0.02, y0: FOOT, top: [[a, sill - 0.06], [b, sill - 0.06]], look: AQUA }); B(a, b, -0.1, 0.07, sill - 0.06, sill, WHITE); m.window(f, -0.03, { u0: a + 0.04, u1: b - 0.04, y0: sill, y1: 6.95, style: { split: [1 / 3, 2 / 3], grid: [1, 2] }, make: 'casement', paint: WHITE, frame: 0.05, ajar: false }); roundHeads(m, f, { u0: a, u1: b, spring: 6.74, rise: 0.15, y1, n: 3, o: 0.03, look: WHITE, edge: 0.07 }); if (m.level < 2) m.flat(f, [[a, 0.03, 6.95], [b, 0.03, 6.95], [b, 0.03, y1], [a, 0.03, y1]], [0, 1, 0], WHITE);
    m.flat(f, [[a, 0.03, y1], [b, 0.03, y1], [b, -0.1, y1], [a, -0.1, y1]], [0, 0, 1], WHITE); }
  for (const [u, w] of [[l, 1], [r, -1]]) wallFlank(m, f, u, w, { o0: deep, o1: 0.02, y0: FOOT, top: y1, look: WHITE, holes: [{ ...plain(deep + 0.25, -0.12, sill, 6.6), style: { split: [], grid: [1, 2] }, frame: 0.05 }] }); // the lobby's glazed sides
  m.flat(f, [[l, deep, floor], [r, deep, floor], [r, 0.02, floor], [l, 0.02, floor]], [0, 0, 1], STEP); m.flat(f, [[l, 0.02, FOOT], [r, 0.02, FOOT], [r, 0.02, floor], [l, 0.02, floor]], [0, 1, 0], STEP); m.flat(f, [[l, deep, 7.1], [r, deep, 7.1], [r, 0.02, 7.1], [l, 0.02, 7.1]], [0, 0, -1], WHITE); m.flat(f, [[l, 0.02, 7.1], [r, 0.02, 7.1], [r, 0.02, y1], [l, 0.02, y1]], [0, 1, 0], WHITE);
  m.wall(f, { u0: l, u1: r, o: deep, y0: floor, top: [[l, 7.1], [r, 7.1]], look: WHITE, holes: [{ u0: 3.95, u1: 4.85, y0: floor, y1: 6.75, style: 'door', leaf: 'half', panes: [2, 2], paint: DARKRED, frame: DARKRED, step: false, sill: false, deep: 0.05, lock: 'left' }] });
  for (const [a, b] of [[u0 - 0.06, u0 + 0.16], [u1 - 0.16, u1 + 0.06]]) { B(a, b, -0.02, 0.09, FOOT, y1, PALE); B(a - 0.02, b + 0.02, 0, 0.12, FOOT, 5.06, AQUA); }
  B(u0 - 0.1, u1 + 0.1, 0, 0.12, y1 - 0.06, y1 + 0.03, PALE); B(u0 - 0.14, u1 + 0.14, 0, 0.2, y1 + 0.03, y1 + 0.1, PALE); B(u0 - 0.2, u1 + 0.2, 0, 0.34, y1 + 0.1, y1 + 0.16, PALE);
}

// ---- G: Lyonesse

const WIN = [...[[2.35, 3.02], [4.88, 5.52], [7.46, 8.12]].map(([a, b]) => sash(a, b, 10.65, 11.85, single)), ...[[2.1, 3.12], [4.72, 5.62], [7.24, 8.26]].map(([a, b]) => sash(a, b, 8.43, 9.86)), sash(2.1, 3.12, 5.8, 7.37), sash(7.42, 8.42, 5.8, 7.37)], HALL = { u0: 5.23, u1: 6.22, y0: 4.84, y1: 7.42 };
const TOP = 12.35, RG = { mid: -2.4, top: 12.95, front: [-0.3, 11.75], back: [-7.1, 10.15] };
function lyonesse(m) {
  const f = G, fine = m.level > 1, D = -0.22, pil = [[0, 0.56], [GW - 0.56, GW]];
  m.wall(f, { u0: 0, u1: GW, y0: FOOT, top: [[0, TOP], [GW, TOP]], look: GREEN, holes: [...WIN, { ...HALL, style: null, sill: false, deep: -D }] }); sills(m, f, WIN, STONESILL);
  if (m.level > 0.5) { for (const [a, b] of pil) { m.box(f, a, b, 0, 0.09, FOOT, TOP - 0.02, BAND); m.box(f, a - 0.03, b + 0.03, 0, 0.13, TOP - 0.37, TOP + 0.04, GREEN, { under: true }); } m.box(f, 0.56, GW - 0.56, 0, 0.05, TOP - 0.37, TOP - 0.31, GREEN, { under: true }); m.box(f, 0.56, GW - 0.56, 0, 0.03, TOP - 0.31, TOP, GREEN); m.box(f, -0.03, GW + 0.03, -0.32, 0.07, TOP, TOP + 0.07, GREEN, { under: true, back: true }); m.box(f, 0.56, GW - 0.56, 0, 0.03, FOOT, 4.98, BAND); }
  m.flat(f, [[0, -0.3, 11.6], [GW, -0.3, 11.6], [GW, -0.3, TOP], [0, -0.3, TOP]], [0, -1, 0], GREEN); m.flat(f, [[0, 0, TOP], [GW, 0, TOP], [GW, -0.3, TOP], [0, -0.3, TOP]], [0, 0, 1], GREEN);
  // the doorway: a white case, a half-glazed door in small panes, a light over it, two steps
  pilasterDoorcase(m, f, { ...HALL, foot: STREET(20), head: HALL.y1, top: 8.13, look: WHITE }); m.window(f, D, { ...HALL, y1: 7.0, style: 'door', leaf: 'half', panes: [3, 3], paint: WHITE, frame: PLATE, step: false, lock: 'right', plain: true }); m.window(f, D, { ...HALL, y0: 7.0, style: { split: [] }, make: 'casement', paint: WHITE, frame: 0.05, ajar: false });
  if (m.level > 0.5) { m.box(f, HALL.u0 - 0.34, HALL.u1 + 0.34, D - 0.05, 0.3, 4.3, HALL.y0 - 0.005, STEP); m.box(f, HALL.u0 - 0.5, HALL.u1 + 0.5, 0, 0.62, 4.3, 4.72, STEP); } if (m.level > 2) { const u = (HALL.u0 + HALL.u1) / 2; carriageLamp(m, f, u, 0.16, 7.5); } if (fine) m.box(f, 6.98, 7.22, 0, 0.015, 6.15, 6.42, PLATE);
  for (const u of [GW + 0.02]) if (m.level > 2) pipe(m, f, u + 0.02, 0.05, 4.62, 10.35, BLACK); else if (fine) m.pipe(f, u, 0.02, 4.62, 10.35, BLACK); notice(m, f, GW + 0.06, 6.75, 0.16);
  // the east side: a smooth return with its pipe and hopper, then the old reddish gable, both over the pink house's roof
  for (const [w, u, side] of [[-1, 0, REDDISH], [1, GW, REDDISH]]) { wallFlank(m, f, u, w, { o0: -0.95, o1: 0, y0: FOOT, top: TOP, look: CREAM }); m.flat(f, [[u, -0.95, 11], [u - w * 0.28, -0.95, 11], [u - w * 0.28, -0.95, TOP], [u, -0.95, TOP]], [0, -1, 0], CREAM); m.flat(f, [[u, 0, TOP + 0.01], [u - w * 0.28, 0, TOP + 0.01], [u - w * 0.28, -0.95, TOP + 0.01], [u, -0.95, TOP + 0.01]], [0, 0, 1], CREAM); m.flat(f, [[u - w * 0.28, 0, 11], [u - w * 0.28, -0.95, 11], [u - w * 0.28, -0.95, TOP], [u - w * 0.28, 0, TOP]], [-w, 0, 0], CREAM);
    wallFlank(m, f, u, w, { o0: -7.0, o1: -0.95, y0: FOOT, top: [[-7.0, 10.28], [RG.mid, 13.05], [-0.95, 12.2]], look: side }); if (m.level > 0.5) { const e = (p, y, q, z) => { m.flat(f, [[u + w * 0.06, p, y], [u - w * 0.2, p, y], [u - w * 0.2, q, z], [u + w * 0.06, q, z]], [0, 0, 1], COPE); m.flat(f, [[u + w * 0.06, p, y - 0.1], [u + w * 0.06, q, z - 0.1], [u + w * 0.06, q, z], [u + w * 0.06, p, y]], [w, 0, 0], COPE); m.flat(f, [[u - w * 0.2, p, y - 0.25], [u - w * 0.2, q, z - 0.25], [u - w * 0.2, q, z], [u - w * 0.2, p, y]], [-w, 0, 0], COPE); }; e(-7.05, 10.3, RG.mid, 13.12); e(RG.mid, 13.12, -0.95, 12.26); } }
  if (fine) { block(m, f, -0.2, 0, -0.72, -0.5, 11.35, 11.6, CREAM, { c: 0.01 }); pipeRun(m, f, [[-0.07, -0.6, 11.4], [-0.07, -0.6, 9.9]], CREAM, 0.04); }
  twoSlopes(m, f, { u0: 0.1, u1: GW - 0.1, ...RG, ...BLUE, grown: lichen({ ridge: 0.15, all: 0.06 }), along: RIDGE, seed: 31 }); if (m.level > 0.5) solarPanels(m, f, { u0: 0.55, u1: 8.65, top: [RG.mid + 0.1, RG.top - 0.02], foot: [-0.75, 12.02], across: 16 }); // black panels show over the parapet in P182
  wallRear(m, f, { u0: 0, u1: GW, o: -7.0, y0: FOOT, top: [[0, 10.2], [GW, 10.2]], look: BACK, holes: [plain(0.5, 1.5, 7.9, 9.2), plain(7.7, 8.5, 7.9, 9.1), plain(9.0, 9.8, 7.9, 9.1)] });
  stacks(m, f); wingG(m, f);
}
function stacks(m, f) {
  wornStack(m, f, [-0.15, 0.68, -3.75, -2.35, 10.2, 13.5], { look: CEMENT, slump: 0.06 }); for (const [u, h] of [[0.1, 0.72], [0.5, 0.52]]) taperPot(m, f, u, -2.75, 13.5, h, 0.14, REDPOT);
  wornStack(m, f, [9.62, 10.2, -3.3, -1.9, 10.2, 14.2], { look: OCHRE, slump: 0.03 }); if (m.level > 1) { const [x, , z] = f.at(9.9, -2.3, 0); m.mesh.lathe({ x, z, sides: 12, rings: [[0.11, 14.15], [0.11, 14.4], [0.19, 14.42], [0.2, 14.5], [0.14, 14.6], [0.01, 14.63]], ...PLATE }); pipeRun(m, f, [[9.54, -2.1, 12.9], [9.54, -2.1, 14.1]], gloss(0x8b8f92, 'grey'), 0.014); boomAerial(m, f, [9.54, -2.1, 13.95], [8.85, -2.1, 14.0], 7, 0.5); }
}
// The back wing: three storeys under hipped slates with solar panels to the west (P24, P22), then a lower one with a gable.
function wingG(m, f) {
  const a = 2.35, b = 7.2, o = -14.1, eave = 12.35, mid = (a + b) / 2, tall = (p, q, y) => plain(p, q, y, y + 1.35);
  wallRear(m, f, { u0: a, u1: b, o, y0: FOOT, top: [[a, eave], [b, eave]], look: BACK, holes: [tall(3.0, 3.9, 10.7), tall(5.6, 6.5, 10.7), tall(3.0, 3.9, 8.0)] }); wallFlank(m, f, b, 1, { o0: o, o1: -3, y0: FOOT, top: eave, look: BACK, holes: [[-13, -12], [-10.8, -9.8], [-8.7, -7.7]].flatMap(([p, q]) => [tall(p, q, 10.6), tall(p, q, 7.9), tall(p, q, 5.6)]) }); wallFlank(m, f, a, -1, { o0: o, o1: -3, y0: FOOT, top: eave, look: BACK, holes: [[-12.6, -11.6], [-10, -9]].flatMap(([p, q]) => [tall(p, q, 10.6), tall(p, q, 7.9)]) });
  hippedRoof(m, f, { u0: a, u1: b, o0: -3.7, o1: o, R: [[mid, -6.1], [mid, -11.8]], top: 13.15, eave, over: 0.22, ...BLUE, grown: lichen({ ridge: 0.3, all: 0.08 }), fascia: WHITE, hips: COPE, seed: 41 });
  if (m.level > 0.5) { const g = f.across(mid, 0, 1), s = g.at(1, 0, 0), k = (s[0] - g.x) * f.n[0] + (s[2] - g.z) * f.n[1] > 0 ? 1 : -1; solarPanels(m, g, { u0: Math.min(k * -11.4, k * -6.4), u1: Math.max(k * -11.4, k * -6.4), top: [0.35, 13.04], foot: [2.1, 12.45], across: 6 }); } // in two rows they would be too small to tell apart in P24
  backWing(m, f, { foot: FOOT, mid: 7.55, half: 2.65, top: 10.95, eave: 9.65, o0: -22, o1: -13.5, look: BACK, slates: SLATES, end: [plain(6.9, 8.2, 7.6, 8.9), plain(5.6, 6.7, 5.4, 6.6), halfDoor(8.4, 9.3, 5.1, 7.1, WHITE, { deep: 0.08 })], side: [plain(-20.5, -19.4, 7.8, 9.0), plain(-17.5, -16.4, 7.8, 9.0)], other: [plain(-20, -18.9, 7.8, 9.0)], seed: 51 });
}

// On the road (P320, P24): the yellow line along the kerb, the bus stop's words and the broken line along its edge, on the ground's own heights.
const [LINE, BAY] = ['yellow', 'bay'].map((n) => own.gardens[`strandwest ${n}`].map(([, x, z, y]) => [x, z, y])), OCHRELINE = of('concrete', 0xb39a55);
const bay = (u, o) => { const a = Math.max(0, Math.min(8.999, (u + 6) / 2)), b = Math.max(0, Math.min(1.999, (o - 6.6) / 1.4)), i = Math.floor(a), j = Math.floor(b), h = (p, q) => BAY[p * 3 + q][2], s = a - i, t = b - j; return (h(i, j) * (1 - s) + h(i + 1, j) * s) * (1 - t) + (h(i, j + 1) * (1 - s) + h(i + 1, j + 1) * s) * t; };
function road(m) {
  roadLine(m, LINE, { wide: 0.08, look: OCHRELINE, up: 0.07 }); roadWord(m, P, 'road bus', { foot: 5.6, o0: 8.5, o1: 6.95, high: 1.45, y: bay }); roadWord(m, P, 'road stop', { foot: 8.1, o0: 8.6, o1: 6.85, high: 1.45, y: bay });
  const mark = (u, o) => { const [x, , z] = P.at(u, o, 0); return [x, z, bay(u, o)]; }; for (let u = -3.2; u < 11; u += 2.05) roadLine(m, [mark(u, 6.6), mark(u + 1, 6.6)]);
}

// The pavement across the road, along the edge of the green, from the hedge to past the bus stop (P24, P320).
const WALK = own.gardens['strandwest walk'].map(([, x, z, y]) => [x, z, y]), FAR = new Frame(...WALK[0].slice(0, 2), WALK[8][0] - WALK[0][0], WALK[8][1] - WALK[0][1]), FARLONG = Math.hypot(WALK[8][0] - WALK[0][0], WALK[8][1] - WALK[0][1]);
const farHigh = (u) => { const a = Math.max(0, Math.min(7.999, (u / FARLONG) * 8)), i = Math.floor(a); return WALK[i][2] + (WALK[i + 1][2] - WALK[i][2]) * (a - i) + 0.07; };

const WIDE = 2.2, out = (u) => 1.4 + (WIDE - 1.4) * Math.min(1, Math.max(0, (u + 0.36) / 3)); // it widens from the neighbours' (P320, P24)
export const STRAND_WEST = {
  232960426: built((m) => { houseO(m); pavement(m, O, -0.36, OW, (u) => STREET(u), { wide: out }); road(m); pavement(m, FAR, 0, FARLONG, farHigh, { wide: 2.15, wet: false, seed: 7 }); }), 992434231: built((m) => { houseP(m); pavement(m, P, -0.2, PW, (u) => STREET(u + 9.6), { wide: WIDE }); }), 232830731: built((m) => { lyonesse(m); pavement(m, G, 0, GW, (u) => STREET(u + 19), { wide: WIDE }); }),
};
