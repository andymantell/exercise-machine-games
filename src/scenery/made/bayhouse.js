// Bay House, over the lane at New Grimsby, Tresco: a granite house in the shape of an L under new blue slates, its gabled wing towards the lane, with clipped hedges on a boulder wall before it and a gravel drive at its side.
// Read from P1219 (from the air over the lane) and P1218 (from the bank across it), solved together with the laser survey (photo-tools/house). P1218 is older: old slates gone gold and blue-grey barge boards then; the newer roof is built.
// u runs along the front from the wing's outer corner, o out from the wing's gable to the lane; the main front stands back at o = -D. Metres over mean sea. The plants that stand on the land, the drive and the ground: tools/scenery/own/bayhouse.json.
// Judged, not seen: the back and the side to the drive (their windows), how the roof turns its far corner (the survey's heights say a hip), the far gable's boards below the low house that stands against it, the rooms.
import { block } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, landTable, of, outward } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { meterBox, nameplate, wallCable } from '../kit/fittings.js';
import { leaningParasol, ovalTable, plankBench, seat, slatArmchair, steamer } from '../kit/furniture.js';
import { bigFlags, gravel } from '../kit/ground.js';
import { forkedPalm, growTall, looseHedge, set } from '../kit/planting.js';
import { hipCorner, slatePitch } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidWall, wallFlank, wallRear } from '../kit/walls.js';
import { halfDoor, hungSash } from '../kit/windows.js';
import { bracedGate, heapedWall, picketGate, wornPost } from '../kit/yardwalls.js';

export const BAY = [-1034.289, -5049.12, 0.813, 0.5822];
const W = 4.89, D = 5.43, L = 11.88, T = 5.1, MID = W / 2, BACK = -D - T, O = -D - T / 2, FOOT = 5.9, EAVE = 11.62, WING = 13.5, MAIN = 13.36;
const WHITE = gloss(0xf3f2ee), BROWN = gloss(0x3a201a, 'brown'), BLACK = gloss(0x24262a, 'black'), LEDGE = of('slate', 0x595b5c), CEMENT = of('concrete', 0x9a9486), SMOOTH = of('render', 0xa89f8f), POT = of('concrete', 0xb06038), PALE = of('concrete', 0xb1aa9c), DARK_CAP = of('concrete', 0x8f8a7e);
const STONE = { tones: hexes([0xaea089, 0xa2947e, 0xb9ac97, 0x9b8f7d, 0xb5a283, 0xa69c8d, 0xbdb3a2, 0xab9673]), far: of('coursed', 0xa59a87), mortar: of('concrete', 0x8f8778), high: [0.24, 0.46], long: [1.1, 2.3], slips: 0.16, joint: 0.034, out: 0.008, grow: 0.012, pale: 0.34, moss: 0.02, cell: 0.1, fit: true };
const COVER = of('slate', 0x3d4650), SLATES = { slate: [0x38414c, 0x414b57, 0x323b46, 0x3c4754], growth: [0x46505b], wide: 0.25, gauge: 0.2, vary: 0.16, grown: () => 0 };
const OLD_COVER = of('slate', 0x4f4c4c), OLD_SLATES = { slate: [0x4c494a, 0x565353, 0x444243, 0x5d5959], growth: [0x77726a, 0x6c6860], wide: 0.32, gauge: 0.24, vary: 0.2, grown: lichen({ ridge: 0.1, all: 0.16, long: 5, seed: 3 }) };
const TARRED = { tones: [0x232323, 0x2b2a29, 0x1d1d1e, 0x353332], look: of('boards', 0x262626), wide: 0.16 };
const sash = (a, b, c, d, more) => hungSash(a, b, c, d, WHITE, { frame: 0.09, deep: 0.07, ledge: LEDGE, ...more });

// A grey cement stack with a broad band and a cap that slopes in to its pots.
function stack(m, f, [u0, u1, o0, o1], y0, y1, look, pots) { laidStack(m, f, { u0, u1, o0, o1, y0, y1 }, { look }, { look: DARK_CAP, high: 0.3, hip: 0.1, over: 0.07 }, pots, POT, 5); if (m.level > 1) { block(m, f, u0 - 0.07, u1 + 0.07, o0 - 0.07, o1 + 0.07, y1 - 0.02, y1 + 0.13, DARK_CAP, { back: true, c: 0.02 }); m.box(f, u0 - 0.03, u1 + 0.03, o0 - 0.03, o1 + 0.03, y0, y0 + 0.22, of('concrete', 0x8b9093), { back: true }); } }

function house(m) {
  const f = new Frame(...BAY), near = m.level > 2, fine = m.level > 1;
  // the long block behind, from where the wing's ridge meets its own to its tarred gable
  gabledBlock(m, f, { u0: MID, u1: L, ridge: [O, MAIN], front: { o: -D, eave: [-D + 0.1, EAVE - 0.02] }, back: { o: BACK, eave: [BACK - 0.12, EAVE] }, foot: FOOT, cover: COVER, slates: SLATES, crest: of('concrete', 0x2e3238), over: [0, 0.04], spout: BLACK, seed: 7, walls: { right: { boards: TARRED, verge: BLACK } } });
  laidWall(m, f, { u0: W, u1: L, o: -D, y0: FOOT, top: [[W, EAVE - 0.08], [L, EAVE - 0.08]] }, { worn: STONE, holes: [sash(6.27, 7.12, 10.38, 11.53), sash(7.98, 8.85, 10.38, 11.53), sash(9.68, 10.53, 10.38, 11.53), { ...halfDoor(6.37, 7.1, 7.15, 9.0, BROWN), deep: 0.16 }, sash(8.0, 8.85, 7.75, 8.77), sash(9.7, 10.5, 7.8, 8.77)] }, 1, 21);
  m.box(f, W, L, -D, -D + 0.05, EAVE - 0.2, EAVE - 0.05, WHITE, { under: true });
  wallRear(m, f, { u0: 0, u1: L, o: BACK, y0: FOOT, top: [[0, EAVE - 0.08], [L, EAVE - 0.08]], worn: STONE, look: STONE.far, holes: [sash(2.0, 2.85, 10.35, 11.45), sash(7.2, 8.05, 10.35, 11.45), sash(5.0, 5.8, 8.3, 9.3), sash(9.3, 10.15, 8.3, 9.3)], seed: 31 });
  // the wing, its gable to the lane
  gabledCross(m, f, { way: 1, mid: MID, half: MID, from: O, to: 0, top: WING, eave: [MID + 0.12, EAVE], foot: FOOT, cover: COVER, slates: SLATES, crest: of('concrete', 0x2e3238), barge: { look: WHITE, high: 0.2 }, over: 0.135, spout: BLACK, seed: 3, walls: {
    high: { worn: STONE, holes: [sash(-2.72, -1.95, 10.38, 11.53), sash(-5.28, -4.55, 10.38, 11.53), sash(-2.8, -1.98, 7.95, 9.35)] },
    end: { worn: STONE, holes: [sash(1.95, 2.95, 10.43, 11.6), sash(1.92, 3.0, 7.97, 9.42)] } } });
  wallFlank(m, f, 0, -1, { o0: BACK, o1: 0, y0: FOOT, top: EAVE - 0.08, worn: STONE, look: STONE.far, holes: [sash(-4.2, -3.35, 8.0, 9.3), sash(-4.2, -3.35, 10.38, 11.5), sash(-8.6, -7.75, 10.38, 11.5)], seed: 41 });
  hipCorner(m, f, { at: [MID, O], side: { y: WING, eave: [-0.12, EAVE] }, behind: { y: MAIN, eave: [BACK - 0.12, EAVE] }, slates: SLATES, cover: COVER, spout: BLACK, seed: 13 });
  // the lead in the valley between the two roofs
  if (fine) { const lead = of('concrete', 0x9fa9b2), a = [MID + 0.2, O + 0.02, MAIN + 0.03], b = [W + 0.05, -D + 0.07, EAVE + 0.06]; m.flat(f, [[a[0] - 0.05, a[1] - 0.05, a[2] + 0.03], [a[0] + 0.05, a[1] + 0.05, a[2]], [b[0] + 0.05, b[1] + 0.05, b[2]], [b[0] - 0.05, b[1] - 0.05, b[2] + 0.03]], [0.4, 0.4, 1], lead); }
  stack(m, f, [MID - 0.38, MID + 0.38, -5.62, -4.82], 13.0, 13.85, PALE, [[MID - 0.16, -5.24, 'red'], [MID + 0.17, -5.16, 'red']]);
  stack(m, f, [4.24, 4.86, O - 0.32, O + 0.32], 12.9, 13.8, CEMENT, [[4.55, O, 'red']]);
  stack(m, f, [11.27, 11.86, O - 0.32, O + 0.32], 12.9, 13.95, CEMENT, [[11.56, O, 'red']]);
  // the smooth cement that the gable's foot was patched with
  if (fine) m.flat(f, [[1.35, 0.02, FOOT], [W, 0.02, FOOT], [W, 0.02, 6.95], [4.55, 0.02, 7.3], [3.95, 0.02, 7.42], [3.1, 0.02, 7.82], [1.9, 0.02, 7.84], [1.5, 0.02, 7.45], [1.42, 0.02, 6.7]], [0, 1, 0], SMOOTH);
  if (!fine) return;
  m.box(f, 2.3, 2.52, 0.02, 0.035, 7.0, 7.08, of('concrete', 0x6a3f33)); m.box(f, 8.3, 8.52, -D, -D + 0.015, 6.95, 7.1, of('concrete', 0x5b4a40)); // air bricks
  nameplate(m, f, 5.84, 6.24, 8.44, 8.67, [['bay', 8.575, 0.2], ['bay house', 8.475, 0.29]], 0.062, -D);
  { const [x, , z] = f.at(0, -D, 0), g = new Frame(x, z, ...f.t); meterBox(m, g, 5.68, 6.2, 7.5, 8.2); wallCable(m, g, [[5.72, 8.2], [5.72, 9.22], [5.8, 9.3], [11.62, 9.3], [11.7, 9.38], [11.7, 10.35], [11.84, 10.45]]); block(m, g, 6.25, 7.22, 0, 0.42, 6.85, 7.14, of('concrete', 0x8c8577), { c: 0.02 }); }
  m.pipe(f.across(W, -1.72, 1), 0, 0.02, 6.5, 11.5, BLACK); block(m, f, 0.1, 0.17, 0.0, 0.1, 11.28, 11.4, WHITE, { c: 0.01 });
  leaningParasol(m, f, [11.62, -4.95, 6.95], [11.95, -5.25, 9.25], gloss(0x7b3d2c, 'brown'));
}

// The low house against its tarred gable, which the map has as a house of its own: the low end under old slates is from P1218 and P1219, the taller part beyond it from the laser survey alone, its windows judged.
function neighbour(m) {
  const f = new Frame(...BAY), near = m.level > 2, fine = m.level > 1, g = new Frame(-1023.1, -5044.1, 0.8797, 0.4755);
  // the low house that stands against its tarred gable: its near end, under old slates
  { const Y = (o) => 8.66 + ((10.86 - 8.66) * (o + 4.3)) / (-6.6 + 4.3), to = 18.0; slatePitch(m, f, { u0: L + 0.02, u1: to, top: [-6.6, 10.86], foot: [-4.3, 8.66], kind: OLD_SLATES, grown: OLD_SLATES.grown, wide: 0.32, gauge: 0.24, seed: 51, spout: BLACK }); { const B = f.back(0, 0); slatePitch(m, B, { u0: -to, u1: -L - 0.02, top: [6.6, 10.86], foot: [8.95, 8.66], kind: OLD_SLATES, grown: OLD_SLATES.grown, wide: 0.32, gauge: 0.24, seed: 53, spout: BLACK }); }
    if (fine) m.box(f, L + 0.3, to, -6.72, -6.48, 10.84, 10.93, of('concrete', 0x8a7256)); if (near) m.box(f, L + 0.03, L + 0.42, -6.76, -6.44, 10.83, 10.95, of('render', 0xdfe2e4));
    laidWall(m, f, { u0: L, u1: to, o: -4.5, y0: FOOT, top: [[L, 8.75], [to, 8.75]] }, { worn: STONE, holes: [sash(13.3, 14.15, 7.8, 8.55, { ledge: null }), sash(15.3, 16.1, 7.8, 8.55, { ledge: null })] }, 1, 55); wallRear(m, f, { u0: L, u1: to, o: -8.75, y0: FOOT, top: [[L, 8.75], [to, 8.75]], worn: STONE, look: STONE.far, seed: 57 });
    wallFlank(m, f, to, 1, { o0: -8.75, o1: -4.5, y0: FOOT, top: [[-8.75, 8.75], [-6.6, 10.75], [-4.5, 8.75]], worn: STONE, look: STONE.far, seed: 59 }); }
  gabledBlock(m, g, { u0: 5.95, u1: 12.6, ridge: [-3.3, 12.3], front: { o: -0.65, eave: [-0.5, 10.3] }, back: { o: -5.95, eave: [-6.1, 10.3] }, foot: FOOT, cover: OLD_COVER, slates: OLD_SLATES, crest: of('concrete', 0x8a7256), spout: BLACK, seed: 61, walls: {
    front: { worn: STONE, holes: [sash(7.3, 8.15, 9.1, 10.1), sash(10.4, 11.25, 9.1, 10.1), sash(7.3, 8.15, 7.5, 8.5), sash(10.4, 11.25, 7.5, 8.5)] }, back: { worn: STONE, holes: [sash(-8.3, -7.5, 9.1, 10.0), sash(-11.2, -10.4, 9.1, 10.0)] }, left: { worn: STONE }, right: { worn: STONE } } });
}

// How high the land lies, from the survey: across, every two metres from u -12; down the rows, o from -10 to 11.
const LAND = landTable([-9, -6, -4, -2, 0, 2, 4, 6, 8, 10, 12, 14], [-12, -10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10], [[8.5, 8.4, 8.4, 8.3, 7.9, 7.8, 7.7, 7.6, 7.9, 8.0, 8.0, 8.2], [7.9, 7.9, 7.8, 7.5, 7.2, 7.3, 7.4, 7.4, 7.5, 7.5, 7.6, 7.6], [7.6, 7.7, 7.1, 7.0, 7.0, 7.0, 7.2, 7.3, 7.3, 7.3, 7.4, 7.4], [7.3, 7.0, 6.8, 6.7, 6.8, 6.9, 7.0, 7.2, 7.2, 7.2, 7.2, 7.2], [7.2, 6.7, 6.5, 6.5, 6.6, 6.7, 6.9, 6.95, 7.0, 7.0, 7.0, 7.1], [7.0, 6.5, 6.4, 6.35, 6.4, 6.5, 6.6, 6.7, 6.9, 6.9, 7.0, 7.0], [7.0, 6.4, 6.3, 6.25, 6.25, 6.3, 6.3, 6.4, 6.85, 6.9, 6.9, 6.8], [6.6, 6.1, 6.1, 6.1, 6.1, 6.1, 6.1, 6.15, 6.4, 6.6, 6.5, 6.2], [6.2, 6.0, 6.0, 6.0, 5.95, 5.95, 6.0, 6.0, 6.1, 6.1, 5.9, 5.7], [5.8, 5.7, 5.75, 5.75, 5.75, 5.7, 5.7, 5.8, 5.7, 5.7, 5.7, 5.7], [5.5, 5.5, 5.55, 5.55, 5.6, 5.6, 5.55, 5.6, 5.6, 5.65, 5.65, 5.6], [5.4, 5.4, 5.45, 5.5, 5.5, 5.5, 5.55, 5.55, 5.6, 5.6, 5.65, 5.65]]);
const SLABS = [0x8d8579, 0x817a6f, 0x989084, 0x888176].map((h) => of('concrete', h)), TONES = hexes([0xa39782, 0x8f8472, 0xb0a590, 0x7f776a, 0x9a8d76]), EARTH = of('rubble', 0x7f7462), RUST = of('boards', 0xb5a58c);
const LEFT = [0x3e4d24, 0x4b592a, 0x303e1e, 0x374623, 0x556032], RUSSET = [0x424b27, 0x554b30, 0x384323, 0x4b442a, 0x485327], RIGHT = [0x495927, 0x3e4e23, 0x596732, 0x33411f, 0x4f5f2b];

function yard(m) {
  const f = new Frame(...BAY), near = m.level > 2, fine = m.level > 1;
  // the thick clipped hedges, and the boulder wall they grow out of
  const loose = (looks, high, wide, seed) => ({ looks, high, wide, seed, many: 1500, core: 0.78 });
  looseHedge(m, f, [[-1.8, 6.7], [0.6, 6.5], [2.4, 6.4]], 5.75, loose(LEFT, 2.0, 2.3, 1)); looseHedge(m, f, [[1.7, 6.4], [3.6, 6.4], [5.6, 6.45]], 5.75, loose(RUSSET, 1.85, 2.3, 2));
  looseHedge(m, f, [[6.95, 5.2], [8.4, 4.95], [10, 4.75], [12.3, 4.6]], 5.95, { ...loose(RIGHT, 1.85, 3.0, 3), step: 1.1 });
  looseHedge(m, f, [[13.0, -2.8], [13.05, 0.5], [13.1, 3.8]], 6.15, loose(RIGHT, 2.4, 2.1, 4)); looseHedge(m, f, [[-11, 1.6], [-7.5, 2.5], [-5.4, 4.0], [-4.9, 5.7]], 6.0, loose(LEFT, 1.7, 2.3, 5));
  if (fine) looseHedge(m, f, [[8.6, -4.75], [11.1, -4.7]], 6.75, { ...loose(RIGHT, 1.2, 1.15, 6), step: 0.6 });
  if (m.level < 1) return;
  const cobbles = (line, size, wide, seed) => { heapedWall(m, f, line, { tones: TONES, size, wide, seed, shape: { square: 0.45, rough: 0.05, cut: 0.25 } }); for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], A = f.at(a[0], a[1], 0), B = f.at(b[0], b[1], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]); m.box(g, 0, Math.hypot(B[0] - A[0], B[2] - A[2]), -wide / 2 + 0.04, wide / 2 - 0.1, Math.min(a[2], b[2]) - 0.3, Math.min(a[3], b[3]) - 0.06, EARTH, { back: true }); } };
  for (const [line, seed] of [[[[-1.4, 7.95], [0.6, 8.05], [2.6, 8.25], [4.4, 8.2], [5.55, 7.95]], 3], [[[7.55, 7.45], [9.4, 7.3], [11.4, 7.15], [13.6, 6.9]], 9]]) cobbles(line.map(([u, o], i) => [u, o, LAND(u, o) - 0.15, 6.55 + 0.06 * Math.sin(i * 2.3 + seed)]), 0.25, 0.5, seed);
  // the field gate on the drive and the white wicket on the path
  bracedGate(m, f, [-3.5, 7.0], [-1.75, 7.55], [6.0, 5.9], { high: 1.08, hex: 0xb5a88f, post: 0xa79a82, stout: 0.07, tall: 1.2 });
  picketGate(m, f, 6.1, 7.05, 7.35, 5.72, { high: 1.12, rise: -0.05, paint: WHITE, gap: 0.045, boards: 11 }); m.box(f, 7.07, 7.17, 7.3, 7.4, 5.4, 6.95, RUST, { back: true }); wornPost(m, f, 5.8, 7.75, 5.4, 6.68, { wide: 0.42, deep: 0.3, hex: 0xb3a48a, seed: 3 });
  // the seats and the oval table on the lawn
  ovalTable(m, f, 9.45, 0.5, 2.2, 1.3, LAND(9.4, 1), Math.PI / 2);
  for (const [u, o, t] of [[8.85, -1.15, 0.25], [9.95, -1.2, -0.25], [8.3, 0.0, -1.4], [8.35, 1.3, -1.6], [10.65, -0.1, 1.5], [10.7, 1.2, 1.6]]) slatArmchair(m, f, u, o, LAND(u, o), t, [0xa79c86, 0xb3a891, 0x988d78]);
  seat(m, f, -7.7, -14.9, 8.98, { wide: 1.55, wood: 0xa79f92 }); steamer(m, f, -6.45, -12.9, 8.42, 0.1, true); steamer(m, f, -5.5, -13.0, 8.4, 0.05, true); plankBench(m, f, -7.9, -6.3, -16.9, -16.5, 9.3, 0x9a9284, 0.45);
  // the cabbage palms: two before the gable, one by the drive, an old one behind
  forkedPalm(m, f, { at: [0.55, 0.45], foot: 6.1, fork: [0.05, 0.6, 7.55], r: 0.075, kind: 'crown', heads: [[-0.3, 0.75, 8.2, 2.1], [1.2, 0.8, 7.95, 2.0]] }); forkedPalm(m, f, { at: [3.62, 0.45], foot: 6.1, fork: 7.5, r: 0.07, kind: 'crown', heads: [[3.75, 0.6, 8.1, 1.7]] });
  forkedPalm(m, f, { at: [-7.4, -11.5], foot: 8.1, fork: 9.9, r: 0.12, kind: 'crown', heads: [[-7.7, -11.3, 12.4, 1.9], [-8.3, -11.2, 11.7, 1.8], [-6.9, -11.8, 11.5, 1.8], [-7.5, -11.0, 10.8, 1.7], [-7.3, -11.3, 9.3, 1.1]] }); forkedPalm(m, f, { at: [-7.0, -11.9], foot: 8.1, fork: [-6.6, -12.2, 9.7], r: 0.1, kind: 'crown', heads: [[-6.2, -12.3, 10.9, 1.7]] });
  forkedPalm(m, f, { at: [-10.6, -6.2], foot: 7.1, fork: [-10.3, -6.1, 8.1], r: 0.11, kind: 'crown', heads: [[-9.9, -6.1, 8.9, 2.0], [-11.2, -6.0, 8.5, 1.8]] });
  growTall(m, 'bayhouse', true); if (!fine) return;
  m.mesh.bar(f.at(-7.7, -11.3, 12.6), f.at(-7.6, -11.4, 14.0), 0.035, of('concrete', 0xa89a86), 5); m.mesh.bar(f.at(-7.6, -11.4, 13.95), f.at(-7.4, -11.4, 14.6), 0.028, of('concrete', 0xa89a86), 5); // a dead stem that stands out of its top
  cobbles([[-3.7, -9.0, 7.0, 7.62], [-3.8, -6.6, 6.7, 7.3], [-4.05, -4.9, 6.5, 7.05], [-4.5, -3.4, 6.4, 6.75]], 0.24, 0.4, 15); // holds up the lawn over the drive
  cobbles([[0.3, 1.0, 5.95, 6.26], [2.4, 1.15, 5.95, 6.24], [4.6, 1.25, 5.95, 6.26], [5.75, 1.3, 6.0, 6.3]], 0.22, 0.24, 17); cobbles([[5.72, 1.4, 6.0, 6.3], [5.78, 4, 5.9, 6.16], [5.86, 7.2, 5.6, 6.0]], 0.22, 0.24, 19);
  // the path: a landing at the door, one step down, then slabs that fall to the gate
  bigFlags(m, f, 5.75, 7.25, -5.35, -2.3, 6.98, SLABS, { size: 0.6, deep: 0.3, seed: 2 }); bigFlags(m, f, 5.85, 7.25, -2.3, -0.95, 6.72, SLABS, { size: 0.6, deep: 0.3, seed: 4 }); bigFlags(m, f, 6.0, 6.95, -0.95, 7.3, (u, o) => 6.62 - (o + 0.95) * 0.105, SLABS, { size: 0.5, deep: 0.2, seed: 6 });
  gravel(m, f, [[-3.5, -7], [-3.7, -3], [-3.6, 1], [-3.4, 6.8]], [[-0.15, -7], [-0.15, -3], [-0.15, 1], [-1.9, 6.8]], (u, o) => LAND(u, o) + 0.1, { look: of('concrete', 0x8c8479), stones: [0x9a9186, 0x857a6e, 0xb0a79b, 0x736a5f], many: 60, seed: 8 }); gravel(m, f, [[-0.3, 1.25], [2.6, 1.4], [5.55, 1.5]], [[-1.2, 5.4], [2.4, 5.2], [5.65, 5.3]], (u, o) => LAND(u, o) + 0.08, { look: of('concrete', 0x8c8479), stones: [0x9a9186, 0x857a6e, 0xb0a79b, 0x736a5f], many: 50, seed: 12 });
}

export const BAY_HOUSE = { 232632903: built(house, yard), 232632901: built(neighbour) };
