// The big farm barns beside Carnwethers, Pelistry, St Mary's (OpenStreetMap 233137250 with 233137246): the near shed with its lean-to, the big barn, the long range across the yard's head and the west range, all under grey cement sheets, which the map has as two outlines.
// P1510 from the air, about 10 pixels to a metre, its camera as it was solved for carnwethersgarage.js. Every roof is the laser survey's, each slope fitted to within 3 cm, and the near shed's corners land within 0.3 m of the photograph's.
// Seen in P1510: all of the near shed with its gable and the lean-to beside it (four clear sheets, a pale ridge), the two low roofs on its west side and the two between it and the next shed (their heights judged), the near slope and wall of the long range behind, the telegraph pole.
// Judged, as the photograph's edge cuts them off: what covers the big barn and the west range (their shapes are the survey's; grey sheets are put on them as on the two roofs that can be seen), all their walls, and every door.
// Left plain, as no photograph shows them: the white house in the yard's south-west corner (1312786856), the small store (233137248) and the glasshouse (1312786857). Left out: a small pale thing on the near shed's far slope.
// Heights are metres over mean sea level. M runs away from Carnwethers along the near shed's ridge, o out to the west.
import { corrugated } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { gutterEither, telegraphPole } from '../kit/fittings.js';
import { clearSheets } from '../kit/roofs.js';
import { blockwork, laidWall, pentBlock, railDoor, sheetShed } from '../kit/walls.js';
import { halfDoor, lightPane } from '../kit/windows.js';

const M = new Frame(2461, -1796, 0.587, 0.8096), FOOT = 31.8, SILL = 32.35;
const WAVES = { pitch: 0.15, deep: 0.035, vary: 0.1, hollow: 0.2 }, EDGE = of('boards', 0x8a877f);
const sheets = (look, seed) => (m, f, { u0, u1, rows: [a, b] }) => corrugated(m, f, { u0, u1, o0: a[0], y0: a[1], o1: b[0], y1: b[1] }, look, { ...WAVES, seed });
const plain = (u0, u1, y0, y1, paint) => ({ ...halfDoor(u0, u1, y0, y1, paint), leaf: 'boards' });
const GREY = { look: of('render', 0x8a8a86), stain: { marks: [0x77756f, 0x6a6964, 0x9a9891, 0x5f5f59], much: 0.5, cell: 0.14 } }, BROWN = { look: of('render', 0x85786a), stain: { marks: [0x6f6357, 0x796c5f, 0x91857a], much: 0.35, cell: 0.14 } };
const CLAD = { sheet: of('sheet', 0x6c7076), streaks: 0.3 }, TIN = of('sheet', 0x7d8588), FRAME = gloss(0xb9bab4);
const line = (ridge, eave) => (o) => ridge[1] - 0.07 - ((ridge[1] - eave[1]) / Math.abs(eave[0] - ridge[0])) * Math.abs(o - ridge[0]); // where a wall ends under a slope, as sheetShed has it

// ---- the near shed: one low ridge, its blank gable of blocks to the gardens, a lean-to down its far side
const NEAR = of('sheet', 0x9d978d), LEAN = of('sheet', 0xa39d8f), BLOCKS = { tones: [0x83776a, 0x7e7266, 0x897d70, 0x7b6f63, 0x81766b], mortar: 0x93887b, look: of('concrete', 0x82766a) };
function near(m) {
  const ridge = [-2.75, 36.12], west = [0.45, 34.83], east = [-5.85, 34.82], a = 0.9, b = 9.2;
  sheetShed(m, M, { u0: a, u1: b, ridge, front: { o: 0.25, eave: west }, back: { o: -5.6, eave: east }, foot: FOOT, walls: { front: GREY, right: GREY }, sheet: { front: NEAR, back: of('sheet', 0x96928b) }, waves: WAVES, ridgeLook: of('sheet', 0xe8e4d9), verge: EDGE, seed: 3 });
  gutterEither(m, M, a - 0.16, b + 0.16, 0.47, 34.8, gloss(0xdad7ce)); // a pale gutter along the gardens' side
  const { g, s } = outward(M, a, -1), head = [[-5.6, line(ridge, east)(-5.6)], ridge.map((v, i) => v - 0.07 * i), [0.25, line(ridge, west)(0.25)]].map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]);
  blockwork(m, g, { u0: head[0][0], u1: head[2][0], y0: FOOT, top: head }, { ...BLOCKS, seed: 5 });
  // the lean-to, nearly flat
  const high = [-5.75, 34.85], low = [-9.72, 34.41], y = (o) => high[1] + ((o - high[0]) * (high[1] - low[1])) / (high[0] - low[0]);
  pentBlock(m, M, { u0: a, u1: b, high, low, foot: FOOT, walls: { left: BROWN, right: GREY, back: { ...GREY, holes: [plain(1.9, 2.9, SILL, 34.0, gloss(0x59636a)), lightPane(5.2, 6.4, 33.2, 34.0, FRAME)] } }, over: [0.14, 0.14, 0, 0.16], lay: sheets(LEAN, 9), cover: LEAN, verge: of('boards', 0xb5b1a5), deep: 0.14, seed: 7 });
  clearSheets(m, M, { at: [3.25, 4.88, 6.2, 7.42].map((u) => [u - 0.27, u + 0.27]), top: [-5.95, y(-5.95)], foot: [-8.85, y(-8.85)], look: of('sheet', 0xd9d4cf), waves: WAVES, seed: 6 });
}

// ---- between the lean-to and the old shed beyond: a low grey roof along its foot, and a white one against the other shed
function between(m) {
  const dull = of('sheet', 0x77766f), white = of('sheet', 0xe6e3dc);
  pentBlock(m, M, { u0: 4.2, u1: 8.9, high: [-10.1, 33.55], low: [-11.0, 33.35], foot: FOOT, walls: { left: GREY, right: GREY, back: GREY }, over: [0.06, 0.06, 0, 0.08], lay: sheets(dull, 61), cover: dull, verge: EDGE, deep: 0.1, seed: 61 });
  pentBlock(m, M, { u0: 2.35, u1: 5.5, high: [-11.9, 33.7], low: [-11.25, 33.5], foot: FOOT, walls: { left: GREY, right: GREY, front: GREY }, over: [0.05, 0.05, 0, 0.08], lay: sheets(white, 63), cover: white, verge: of('boards', 0xd8d5cd), deep: 0.1, seed: 63 });
}

// ---- the two low roofs on its west side: G runs along them, o away from the gardens
const G = new Frame(2461, -1796, 0.8096, -0.587), DRAB = of('sheet', 0x9d9999), PINKISH = of('sheet', 0xa9a29f), MILK = of('sheet', 0xece6e2), POST = of('boards', 0x8d8a82);
function low(m) {
  const rise = (o) => 34.55 + (o - 7.05) * 0.254;
  pentBlock(m, G, { u0: -5.35, u1: -0.55, high: [8.55, rise(8.55)], low: [7.2, rise(7.2)], foot: FOOT, walls: { front: GREY, left: GREY, right: GREY, back: { ...BROWN, holes: [plain(-4.2, -3.3, SILL, 34.2, gloss(0x5b5147))] } }, over: [0.1, 0.04, 0.05, 0.15], lay: sheets(DRAB, 11), cover: DRAB, verge: EDGE, deep: 0.12, seed: 11 });
  clearSheets(m, G, { at: [[-5.4, -4.45], [-4.4, -3.45], [-3.4, -2.45], [-2.4, -1.45], [-1.4, -0.52]], top: [7.5, rise(7.5)], foot: [7.06, rise(7.06)], look: MILK, waves: WAVES, vary: 0.14, seed: 12 }); // one row of clear sheets along its foot
  const fall = (o) => 34.16 + (o - 4.5) * 0.07; // the lower one, open to the gardens on two posts
  pentBlock(m, G, { u0: -2.75, u1: -0.6, high: [7.0, fall(7.0)], low: [4.65, fall(4.65)], foot: FOOT, walls: {}, over: [0.08, 0.02, 0, 0.15], lay: sheets(PINKISH, 15), cover: PINKISH, verge: of('boards', 0xc9c6bf), deep: 0.12, seed: 15 });
  clearSheets(m, G, { at: [[-2.8, -1.75], [-1.7, -0.6]], top: [5.25, fall(5.25)], foot: [4.52, fall(4.52)], look: MILK, waves: WAVES, seed: 16 });
  for (const u of [-2.7, -0.72]) m.box(G, u - 0.05, u + 0.05, 4.7, 4.8, FOOT, fall(4.75) - 0.05, POST, { back: true });
  m.box(G, -2.75, -0.55, 4.9, 7.1, FOOT, 32.42, of('render', 0x3f372f), { back: true }); // its trodden floor, dark in the photograph
  m.box(G, -2.65, -0.78, 5.45, 5.5, FOOT, 32.75, of('boards', 0x6b5340), { back: true }); // brown boards across it, low down
}

// ---- the big barn: its west slope short and high, the other long; its last bay is narrower
const BIG = of('sheet', 0x98968f);
function big(m) {
  const ridge = [-5.11, 37.77], west = [-0.35, 36.3], far = [-15, 34.77], short = [-11.6, 35.8], a = 10.55, step = 26.6, b = 32.15, more = { foot: FOOT, sheet: BIG, lengths: [0.36, 0.7], waves: WAVES, ridgeLook: of('sheet', 0xa9a69e), verge: of('sheet', 0x8d8b84) };
  sheetShed(m, M, { ...more, u0: a, u1: step, ridge, front: { o: -0.5, eave: west }, back: { o: -14.85, eave: far }, walls: { left: CLAD, right: CLAD, back: CLAD }, seed: 21 });
  sheetShed(m, M, { ...more, u0: step + 0.32, u1: b, ridge, front: { o: -0.5, eave: west }, back: { o: -11.45, eave: short }, walls: { right: CLAD, back: CLAD }, seed: 23 });
  const head = line(ridge, west)(-0.5); laidWall(m, M, { u0: a, u1: b, o: -0.5, y0: FOOT, top: [[a, head], [b, head]] }, GREY, 1, 25);
  railDoor(m, M, { u0: 20.2, u1: 24.2, y0: 32.2, y1: 35.3, o: -0.48, look: TIN, seed: 26 });
  const { g, s } = outward(M, b, 1), q = [-7.3, -2.9].map((o) => s * o).sort((p, r) => p - r); railDoor(m, g, { u0: q[0], u1: q[1], y0: 32.2, y1: 35.6, o: 0.05, look: TIN, seed: 27 });
}

// ---- the long range behind, across the yard's head, its ridge the highest: C from its west end, o out to the yard
const C = new Frame(2449.64, -1771.12, 0.8006, -0.5995), PALE = of('sheet', 0xa9aaa3);
function range(m) {
  sheetShed(m, C, { u0: 0.15, u1: 23.9, ridge: [0, 38.18], front: { o: 3.05, eave: [3.25, 35.97] }, back: { o: -3.0, eave: [-3.18, 36.02] }, foot: FOOT, sheet: PALE, waves: WAVES, verge: EDGE, seed: 31,
    walls: { back: GREY, left: GREY, right: GREY, front: { ...GREY, holes: [plain(9.3, 10.4, SILL, 34.5, gloss(0x566067)), lightPane(12.2, 13.5, 33.5, 34.6, FRAME), lightPane(16.6, 17.9, 33.5, 34.6, FRAME)] } } });
}

// ---- the pole before the near gable
const pole = (m) => { const [x, , z] = M.at(-0.25, -5.37, 0); telegraphPole(m, [x, z], 32.0, 38.55, { look: of('boards', 0x5f574e), r: 0.11, turn: 0.4 }); };

// ---- the west range (233137246): W runs along its ridge from the garden end, o out to the west; its other slope eases off over a lower part
const W = new Frame(2448.45, -1786.9, 0.6151, 0.7892), WESTERN = of('sheet', 0x93918b);
function westRange(m) {
  const a = 0.75, b = 9.45, ridge = [0, 37.49], knee = [-3.15, 35.62], foot = [-6.05, 34.73];
  sheetShed(m, W, { u0: a, u1: b, ridge, front: { o: 2.85, eave: [3.0, 35.66] }, back: { o: -3.1, eave: knee }, foot: FOOT, walls: { front: GREY, left: GREY, right: GREY }, sheet: WESTERN, waves: WAVES, verge: EDGE, seed: 51 });
  pentBlock(m, W, { u0: a, u1: b, high: [-3.05, 35.65], low: foot, foot: FOOT, walls: { left: GREY, right: GREY, back: { ...GREY, holes: [plain(3.5, 4.6, SILL, 34.3, gloss(0x566067)), lightPane(6.5, 7.8, 33.2, 34.1, FRAME)] } }, over: [0.16, 0.16, 0, 0.15], lay: sheets(WESTERN, 53), cover: WESTERN, verge: EDGE, seed: 53 });
}

export const CARNWETHERS_BARNS = { 233137250: built(near, between, low, big, range, pole), 233137246: built(westRange) };
