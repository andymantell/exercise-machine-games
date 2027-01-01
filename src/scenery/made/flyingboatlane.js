// Three buildings by the lane behind the Flying Boat houses, New Grimsby, Tresco: a long low house in orange render with a stack at each end (OpenStreetMap 232632557), an L-shaped two-storey store under hipped slates, buff to the lane and dark boards to the yard (232632647), and the small store with red tiles against the boathouse gable (232632904).
// Read from P104 and P1260 (both from the air, from opposite sides), solved on the roofs as the laser survey has them, with P1256 and P86. P86, of the 2000s, shows the store's yard side still in pale stone; the dark boards are P1260's.
// Each has a frame of its own: H, u along the orange house to its yard end, o out to the sea side; L, u along the store's yard side to the east, o out to the yard; R, u along the red roof to its east end, o to the yard. Metres over mean sea.
// Judged, as no photograph shows them: the orange house's far side and its door, the two sides of the store that look into its own angle, the lower windows on the lane side behind the trees, the red store's back.
import { lichen } from '../recipes.js';
import { Frame } from '../parts.js';
import { plant } from '../garden.js';
import { built, gloss, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { dishAt } from '../kit/fittings.js';
import { passengerWagon, tarpaulin } from '../kit/quayside.js';
import { capTiles, hipCorner, hippedArm, tileSlope } from '../kit/roofs.js';
import { minibus } from '../kit/vehicles.js';
import { gabledBlock, GREY_RUBBLE, laidFlank, laidWall } from '../kit/walls.js';
import { casement, plankDoors } from '../kit/windows.js';
import { lineWall, panelFence } from '../kit/yardwalls.js';
import OWN from './own.gen.js';

const WHITE = gloss(0xe9e7e2), DARK = gloss(0x2c2e31, 'black'), BLUE = gloss(0x2a5fa8, 'blue'), TERRACOTTA = [0x9c5c46, 0x8e523e, 0xa8664e];
const SLATES = { slate: [0x7f8791, 0x8a929b, 0x778089, 0x90979f, 0x838a94], growth: [0x8f9289, 0x9a9b90], wide: 0.28, gauge: 0.2, vary: 0.1, grown: lichen({ ridge: 0.12, all: 0.05 }) }, SLATE = of('slate', 0x828a93);
const light = (u0, u1, y0, y1, paint = WHITE, split = [0.5]) => casement(u0, u1, y0, y1, { split, rails: [] }, { paint });

// ---- the orange house
const H = () => new Frame(-994.8, -4998.3, 0.56535, 0.82485), ORANGE = of('render', 0xcda276), SHADE = of('render', 0xc4986c), TOP = 11.8, MID = 5.52;
function orange(m) {
  const f = H(), fine = m.level > 1, pane = (u0, u1, y0 = 8.35, y1 = 9.3) => light(u0, u1, y0, y1, DARK, u1 - u0 > 0.8 ? [0.5] : []);
  const stain = { marks: [0xc69a6e, 0xd4ab80, 0xbb9064], much: 0.3, cell: 0.16 };
  gabledBlock(m, f, { u0: -0.7, u1: 14.38, ridge: [MID, TOP], front: { o: 9.12, eave: [9.38, 9.56] }, back: { o: 2.07, eave: [1.81, 9.64] }, foot: 5.9, over: [0.06, 0.06], slates: SLATES, cover: SLATE, spout: DARK, seed: 3, walls: {
    front: { look: ORANGE, stain, holes: [pane(1.6, 2.5), pane(4.75, 5.65), pane(7.6, 8.2, 8.2), pane(9.4, 10.35, 7.15), pane(11.5, 12.3), pane(12.95, 13.6, 8.45)] },
    back: { look: SHADE, stain, holes: [pane(1.8, 2.7), pane(4.6, 5.5), { ...light(6.7, 7.7, 7.2, 9.25, DARK, [0.5]) }, pane(9.2, 10.1), pane(11.7, 12.6)] }, left: { look: ORANGE, stain }, right: { look: ORANGE, stain } } });
  if (fine) capTiles(m, f, [-0.7, MID, TOP + 0.04], [14.38, MID, TOP + 0.04], { tones: TERRACOTTA, much: 0.15, seed: 4 });
  for (const [a, b, k] of [[-0.62, 0.28, 1], [13.4, 14.3, 2]]) laidStack(m, f, { u0: a, u1: b, o0: MID - 0.6, o1: MID + 0.6, y0: TOP - 0.75, y1: 12.85 }, { look: of('render', 0xb98a5e) }, { look: of('render', 0xa98a5c), high: 0.09, over: 0.07 }, [[(a + b) / 2, MID, 'short']], of('concrete', 0x94694e), k);
  if (!fine) return; const g = f.across(14.38, 0, 1), s = Math.sign(g.t[0] * f.n[0] + g.t[1] * f.n[1]); dishAt(m, f.at(14.68, 3.95, 9.6), [f.t[0] * 0.8 - f.n[0] * 0.4, 0.35, f.t[1] * 0.8 - f.n[1] * 0.4], WHITE); m.box(g, s * 3.3 - 0.12, s * 3.3 + 0.12, 0, 0.12, 9.05, 9.35, DARK, { back: true });
}
function orangeGarden(m) {
  const f = H(), line = [[6.2, 17.6], [5.4, 14.2], [6.6, 10.9]]; if (m.level < 1) { for (let i = 0; i < 2; i++) { const [a, b] = [f.at(...line[i], 0), f.at(...line[i + 1], 0)], g = new Frame(a[0], a[2], b[0] - a[0], b[2] - a[2]); m.box(g, 0, Math.hypot(b[0] - a[0], b[2] - a[2]), -0.15, 0.15, 6.2, 8.0, { ...of('boards', 0x8d8783), whole: true }, { back: true }); } return; }
  panelFence(m, f, line, 6.3, { high: 1.7, tones: [0x8d8783, 0x827c78, 0x98918c, 0x878179] });
  m.box(f, 8.0, 9.4, 11.1, 12.3, 6.3, 7.35, of('render', 0xd98a45), { back: true }); m.box(f, 10.2, 11.5, 10.9, 11.9, 6.2, 7.0, of('render', 0xd8d4cf), { back: true });
  m.flat(f, [[-1.2, -0.6, 7.16], [14.9, -0.6, 7.12], [14.9, 1.9, 7.08], [-1.2, 1.9, 7.12]], [0, 0, 1], of('concrete', 0x8c8680)); if (m.level > 1) plant(m.mesh, OWN.gardens.orange, m.level);
}

// ---- the L-shaped store: N has u to the north along its lane wing and o to the east
const E = [0.91293, -0.40812], L = () => new Frame(-985, -4948.5, ...E), W = () => new Frame(-985, -4948.5, E[1], -E[0]), HIGH = 11.9, EAVE = 9.72, CO = -2.66, CU = 5.67;
const NIGHT = { look: of('boards', 0x55555a), boards: { tones: [0x56565b, 0x4e4e53, 0x5f5f63, 0x49494d], look: of('boards', 0x55555a), wide: 0.15, vary: 0.2, from: 2 } }, STONE = { look: of('render', 0xae9d86), stain: { marks: [0xa4937c, 0xb9a992, 0x9a8a75], much: 0.4, cell: 0.16 } };
function store(m) {
  const f = L(), w = W(), fine = m.level > 1, roof = { slates: { ...SLATES, slate: [0x6c7078, 0x737780, 0x656970, 0x7a7e86, 0x6f7279] }, cover: of('slate', 0x6f737b), tones: TERRACOTTA, spout: DARK };
  hippedArm(m, f, { ...roof, u0: CU, u1: 18.03, ridge: [CO, HIGH], front: [0.47, EAVE], back: [-5.31, EAVE], hip: { right: 3.5 }, under: 0.3, seed: 11 });
  hippedArm(m, w, { ...roof, u0: -CO, u1: 20.24, ridge: [CU, HIGH], front: [8.45, EAVE], back: [2.86, EAVE], hip: { right: 3.9 }, under: 0.3, seed: 15 });
  hipCorner(m, w, { ...roof, at: [-CO, CU], side: { y: HIGH, eave: [-0.47, EAVE] }, behind: { y: HIGH, eave: [2.86, EAVE] }, seed: 19 });
  if (fine) { capTiles(m, f, [CU, CO, HIGH + 0.03], [14.5, CO, HIGH + 0.03], { tones: TERRACOTTA, much: 0.1, seed: 2 }); capTiles(m, w, [-CO, CU, HIGH + 0.03], [16.3, CU, HIGH + 0.03], { tones: TERRACOTTA, much: 0.1, seed: 3 }); }
  const Y = 9.66, slit = (u, y0, y1) => light(u - 0.28, u + 0.28, y0, y1, WHITE, []), pane = (u, y0, y1, half = 0.5) => light(u - half, u + half, y0, y1), at = (g, a, b, o, how, s, k) => laidWall(m, g, { u0: a, u1: b, o, y0: 5.0, top: [[a, Y], [b, Y]] }, how, s, k);
  at(f, 3.14, 17.75, 0.2, { ...NIGHT, holes: [...[6.2, 9.3, 13.4, 16.2].map((u) => slit(u, 8.55, 9.5)), slit(6.4, 6.6, 7.6), slit(13.5, 6.6, 7.6), slit(16.2, 6.6, 7.6), { ...light(8.7, 10.4, 5.62, 7.65, DARK), y0: 5.62 }] }, 1, 21);
  at(w.back(0, 0), -19.95, 0.2, -3.14, { ...STONE, holes: [17.9, 10.8, 6.6, 3.6].map((u) => pane(u, 8.5, 9.5)).concat([pane(17.9, 5.65, 7.6, 0.45), pane(6.6, 6.5, 7.6), pane(12.6, 6.5, 7.6)]) }, -1, 23);
  at(w, 5.03, 19.95, 8.17, { ...NIGHT, holes: [pane(8, 8.5, 9.45), pane(13, 8.5, 9.45), { ...light(10, 12.2, 5.62, 7.7, DARK), y0: 5.62 }] }, 1, 25); at(f.back(0, 0), -17.75, -8.17, 5.03, { ...NIGHT, holes: [pane(11, 8.5, 9.45), pane(15, 8.5, 9.45)] }, -1, 27);
  laidFlank(m, f, 17.75, 1, { o0: -5.03, o1: 0.2, y0: 5.0, top: Y }, { look: of('render', 0xb9ac9c), holes: [pane(-2.4, 8.4, 9.4)] }, 29); laidFlank(m, w, 19.95, 1, { o0: 3.14, o1: 8.17, y0: 5.0, top: Y }, STONE, 31);
}
function storeYard(m) { // the yard on its lane side: the island's green van and the canvas-topped wagon that meets visitors
  const f = new Frame(-993.6, -4959.35, 0.81, -0.59), g = new Frame(-995.4, -4953.6, 0.939, -0.344); if (m.level < 1) { m.box(f, -2.45, 2.45, -0.95, 0.95, 5.5, 7.6, of('sheet', 0x0d8a63), { back: true }); m.box(g, 0, 5.2, -1.05, 1.05, 5.6, 8.0, of('sheet', 0x3a6a58), { back: true }); return; } minibus(m, f, 0, 0, 5.62, { turn: Math.PI, long: 4.9, wide: 1.95, high: 2.0, look: gloss(0x0d8a63, 'green') }); if (m.level > 1) m.box(f, -0.8, 1.9, -0.75, 0.75, 7.62, 7.72, WHITE, { under: true, back: true });
  passengerWagon(m, g, 0, 5.2, 0, 5.6); if (m.level > 1) plant(m.mesh, OWN.gardens.storeYard, m.level);
}

// ---- the small red-tiled store
const R = () => new Frame(-1022, -4963.4, 0.95309, 0.30269), RED = { far: of('pantile', 0xab6254), tones: [0xab6254, 0xa65d50, 0xb0675a, 0xa25a4d], wide: 0.24, gauge: 0.32, high: 0.045 };
function red(m) {
  const f = R(), lime = { look: of('render', 0xd9d4cb) };
  gabledBlock(m, f, { u0: -1.9, u1: 7.66, ridge: [-1.04, 9.1], front: { o: 0.85, eave: [1.06, 6.95] }, back: { o: -3.15, eave: [-3.34, 7.5] }, foot: 4.9, over: [0, 0.1], cover: RED.far, lay: (q, g, { u0, u1, top, foot, seed }) => tileSlope(q, g, { left: () => u0, right: () => u1, top, foot, kind: RED, seed }), crest: of('pantile', 0xc46a45), spout: DARK, seed: 41, walls: { front: { ...lime, holes: [light(2.2, 3.0, 5.9, 6.6, DARK)] }, back: { look: of('render', 0x8f8880) }, right: NIGHT } });
  if (m.level > 0.5) { const g = f.across(7.66, 0, 1), s = Math.sign(g.t[0] * f.n[0] + g.t[1] * f.n[1]), [a, b] = [s * 0.55, s * -1.5].sort((p, q) => p - q); plankDoors(m, g, { u0: a, u1: b, y0: 5.4, y1: 6.75, o: 0.1, leaves: [(a + b) / 2], tones: [0x2a5fa8, 0x2858a0, 0x3067b0], trim: { w: 0.07, look: BLUE }, seed: 3 }); }
}
function redYard(m) { // a white lorry against the wall, and something under a dark green sheet
  const f = new Frame(-1012.6, -4953.0, 0.94, 0.34), wall = new Frame(-1024, -4953.8, 18.2, 6.1); if (m.level < 1) { m.box(f, -3.3, 3.3, -1.1, 1.1, 5.4, 8.2, of('sheet', 0xdad5cd), { back: true }); m.box(wall, 0, 19.2, -0.3, 0.3, 5.0, 6.6, GREY_RUBBLE.look, { back: true }); m.box(wall, 4.6, 7.2, -7.3, -5.3, 5.2, 7.0, of('render', 0x2f5f55), { back: true }); return; } minibus(m, f, 0, 0, 5.45, { long: 6.6, wide: 2.3, high: 2.75, look: gloss(0xdad5cd) }); tarpaulin(m, new Frame(0, 0, 1, 0), -1016.4, -4957.9, 5.45, [2.6, 2.0, 1.6], 3, of('render', 0x2f5f55));
  lineWall(m, wall, [[0, 0], [9.5, 0.2], [19.2, 0]], { foot: 5.0, top: [6.5, 6.45], wide: 0.5, seed: 7, how: GREY_RUBBLE });
}

export const FLYING_BOAT_LANE = { 232632557: built(orange, orangeGarden), 232632647: built(store, storeYard), 232632904: built(red, redYard) };
