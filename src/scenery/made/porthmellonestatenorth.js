// The north end of the Porthmellon estate, St Mary's: the big pale shed in the middle of the yard (OpenStreetMap 232838219), the tall flat-roofed one beside it (..220), the long dark shed by the track with a cross gable at its end (..238), the grey one behind it in the hedge (233007289),
// and two small ones, the low shed with four clear strips (232838225) and the little grey-roofed one in the yard (..237).
// Read from two photographs from the air that look at them from opposite sides: P84, undated, from the north-east, and P431, of May 2013, from the south-west, with the laser survey; the same corners in both come out within half a metre. P1154 shows the grey roof behind from the road above.
// The sheds are as in 2013. By then the big one had its pale sheets (in P84 it is dark, with two long clear strips), and the long one still had its old low roof: where the same lights show in both photographs its ridge comes out at 7.1 m. The survey of 2023 has a newer and higher roof there.
// Judged, as no photograph shows them: every door but the open bay and the narrow door in the long shed's yard side; the big shed's low annex (survey and map; P431 has only a grey-brown patch there); the small sheds' doors and lower walls; all walls that stand in the hedge.
// Each shed has its ridge along u, its middle at 0, 0, o out from the ridge; heights are metres over mean sea level.
import { corrugated } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { boardCrate, bulkBag, pallets, tarpaulin } from '../kit/quayside.js';
import { boardedBarn, laidWall, openBay, pentBlock, railDoor, sheetShed } from '../kit/walls.js';
import { plankDoors } from '../kit/windows.js';

const turned = (x, z, deg) => new Frame(x, z, Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)), LAND = new Frame(0, 0, 1, 0), sheet = (hex) => of('sheet', hex), cement = (hex) => of('concrete', hex);
const both = (wall, half, y) => ({ front: { o: wall, eave: [half, y] }, back: { o: -wall, eave: [-half, y] } }), clad = (hex, pitch = 0.2) => ({ look: sheet(hex), sheets: { pitch, deep: 0.035, streaks: 0.1 } });
const boards = (...tones) => ({ look: of('boards', tones[0]), boards: { tones, look: of('boards', tones[0]), wide: 0.17, vary: 0.25, from: 2 } }), plate = (hex) => ({ look: of('render', hex) });
// A door on a shed's end wall, o0..o1 in the shed's own o.
const atEnd = (f, u, way, o0, o1) => { const { g, s } = outward(f, u, way), [a, b] = [s * o0, s * o1].sort((p, q) => p - q); return { g, u0: a, u1: b }; };

// ---- the big shed: cream-white ribbed sheets all over; its ridge runs north-east, o to the south-east
const G = () => turned(868.64, -667.09, -40.6), PALE = sheet(0xd9dcd0), TRIM = sheet(0xbfc2b8), LEAF = sheet(0x8d958f), BROWNISH = cement(0x948c84);
function big(m) {
  const f = G(), wall = clad(0xcfd1c5); boardedBarn(m, f, { u0: -8.95, u1: 8.95, ridge: [0.1, 8.28], ...both(6.0, 6.2, 7.0), foot: 2.1, cover: { sheet: PALE, waves: { pitch: 0.2, deep: 0.035, hollow: 0.14, vary: 0.05 } }, verge: TRIM, cap: TRIM, over: 0.16, spout: TRIM, seed: 3, walls: { front: wall, back: wall, left: wall, right: wall } });
  for (const [a, b] of [[-6.6, -2.4], [2.2, 6.4]]) railDoor(m, f, { u0: a, u1: b, y0: 2.5, y1: 5.9, o: 6.0, look: LEAF, trim: TRIM, way: 0, seed: a + 9 });
  const d = atEnd(f, 8.95, 1, -4.6, -3.7); railDoor(m, d.g, { u0: d.u0, u1: d.u1, y0: 2.75, y1: 4.8, leaves: 1, look: LEAF, trim: TRIM, way: 0, seed: 5 });
  // the low annex on its north-west side
  const low = plate(0x9a948a); pentBlock(m, f, { u0: -3.1, u1: 3.5, high: [-6.0, 5.35], low: [-10.0, 4.95], foot: 2.1, walls: { back: low, left: low, right: low }, over: [0.1, 0.1, 0, 0.12], lay: (q, g, { u0, u1, rows: [a, b] }) => corrugated(q, g, { u0, u1, o0: a[0], y0: a[1], o1: b[0], y1: b[1] }, BROWNISH, { pitch: 0.146, deep: 0.04, vary: 0.14, seed: 8 }), cover: BROWNISH, verge: of('boards', 0x857c70), seed: 6 });
}

// ---- the tall one: a flat white roof, upright sheets of a pale grey-green; u runs south-east, o to the south-west
const T = () => turned(865.37, -683.79, 51.5), WHITE = sheet(0xe3e7ea), SAGE = 0xb9c2bd;
function tall(m) {
  const f = T(), W = (hex) => ({ look: sheet(hex), sheets: { pitch: 0.2, deep: 0.03, streaks: 0.1 } }), [A, B, back, front] = [-7.12, 7.12, -3.45, 3.35], roof = (o) => 9.14 + (o - back) * 0.016, K = f.back(0, 0);
  boardedBarn(m, f, { u0: A, u1: B, ridge: [front - 0.02, roof(front)], front: { o: front, eave: [front + 0.1, roof(front) - 0.005] }, back: { o: back, eave: [back - 0.12, roof(back)] }, foot: 2.3, cover: { sheet: WHITE, waves: { pitch: 0.2, deep: 0.03, hollow: 0.08, vary: 0.04 } }, verge: sheet(0xcfd6d9), cap: null, over: 0.12, seed: 7, walls: { front: W(0xdfe1dc), back: W(SAGE), left: W(SAGE), right: W(SAGE) } });
  if (m.level > 0.5) m.box(K, -5.45, -4.15, -back, -back + 0.06, 6.3, 7.0, gloss(0x9fb4c6, 'blue', 130), { under: true }); // a pale blue plate high on the yard side
  railDoor(m, f, { u0: 2.6, u1: 6.2, y0: 2.75, y1: 6.2, o: front, look: sheet(0xa9b2af), trim: sheet(0xd3d8d6), way: -1, seed: 4 });
}

// ---- the long shed: wavy cement sheets with a row of small clear ones in each slope, two of them still bright. u runs north-west from the yard's inland end, o to the north-east; X is the cross gable at its far end, u along the other's o
const L = () => turned(844.53, -646.54, -136.8), X = () => turned(835.27, -655.23, -46.8), GREY = cement(0x6f6b6b), DUST = cement(0x787373), BARN = boards(0x6a6163, 0x625a5c, 0x736a6a, 0x585153);
const NEAR = [0x918d8c, 0x8f8b8b, 0x958e88, 0x9a928a, 0x8f898a, 0x969397, 0xd0cfcb, 0xcdd0bd, 0x959299, 0x978e8c, 0x8b8688, 0x989597], FAR = [0xb7b5b2, 0xc2c0ba, 0xbdbab4, 0xaeaaa8, 0x9f9b9b, 0x9a9698, 0x9f9b9b, 0x979395, 0x9c9898, 0x959193, 0x999596];
function long(m) {
  const f = L(), FLOOR = 2.45, bay = { u0: -10.6, u1: -7.95, y0: FLOOR, y1: 4.35 }, door = { u0: -15.0, u1: -14.15, y0: FLOOR, y1: 4.6 }, EAVE = 7.12 - (1.13 / 6.5) * 6.25 - 0.07, cut = (h) => ({ ...h, style: null, sill: false, deep: 0.1 });
  const strips = (list, side) => list.map((hex, i) => ({ side, u0: -16.3 + 2 * i, u1: -15.3 + 2 * i, from: 2.2, to: 3.45, look: sheet(hex) }));
  sheetShed(m, f, { u0: -16.9, u1: 11.2, ridge: [0, 7.12], front: { o: 6.25, eave: [6.5, 5.99] }, back: { o: -6.45, eave: [-6.7, 5.95] }, foot: 2.0, sheet: { front: GREY, back: DUST }, lengths: [0.52], lights: [...strips(NEAR, 1), ...strips(FAR, -1)], walls: { back: BARN, left: BARN }, over: 0.17, seed: 5 });
  // the yard side: blue-grey as far as its middle, brown boards from there on (the bushes hide most of those)
  laidWall(m, f, { u0: -16.9, u1: 0, o: 6.25, y0: 2.0, top: [[-16.9, EAVE], [0, EAVE]] }, { ...plate(0x858890), stain: { marks: [0x777a83, 0x93969c, 0x6c6e76], much: 0.35, cell: 0.14 }, holes: m.level > 0.5 ? [cut(door), cut(bay)] : [] }, 1, 3);
  laidWall(m, f, { u0: 0, u1: 11.2, o: 6.25, y0: 2.0, top: [[0, EAVE], [11.2, EAVE]] }, BARN, 1, 4);
  openBay(m, f, { ...bay, o: 6.15 }); if (m.level > 0.5) plankDoors(m, f, { ...door, o: 6.17, wide: 0.14, tones: [0x3a3740, 0x34313a, 0x413e47], seed: 2 });
}
// The pale concrete edge of the lane along it (P431), a few centimetres over the survey's ground.
const EDGE = [[839.6, -667.9, 2.66], [841.5, -665.5, 2.55], [843.3, -663.1, 2.43], [845.7, -660.6, 2.3], [848.0, -658.1, 2.3], [850.4, -655.7, 2.31], [852.8, -653.2, 2.33]];
function edge(m) {
  for (let i = 0; i + 1 < EDGE.length; i++) { const [[x, z, y], [X1, Z1, Y1]] = [EDGE[i], EDGE[i + 1]], l = Math.hypot(X1 - x, Z1 - z), [a, b] = [(-(Z1 - z) / l) * 0.7, ((X1 - x) / l) * 0.7]; m.flat(LAND, [[x - a, z - b, y], [x + a, z + b, y], [X1 + a, Z1 + b, Y1], [X1 - a, Z1 - b, Y1]], [0, 0, 1], cement(i % 2 ? 0xb0aca3 : 0xaaa69d)); }
}
function cross(m) {
  const g = X(), rows = [[-1.0, 0xc9c9c6, 0xbdbab6], [2.4, 0xe4e6e4, 0xd6d4cf], [5.45, 0xcfcfcc, 0x867c75], [-4.4, 0xa9a6a4, 0x8d8886]];
  sheetShed(m, g, { u0: -6.8, u1: 6.75, ridge: [0, 7.55], front: { o: 4.45, eave: [4.7, 6.5] }, back: { o: -4.8, eave: [-5.05, 6.45] }, foot: 2.0, sheet: { front: cement(0x6c6768), back: cement(0x69635f) }, lengths: [0.55], lights: rows.flatMap(([u, a, b]) => [{ side: 1, u0: u - 0.5, u1: u + 0.5, from: 0.7, to: 2.35, look: sheet(a) }, { side: -1, u0: u - 0.5, u1: u + 0.5, from: 0.8, to: 2.3, look: sheet(b) }]), walls: { front: BARN, back: BARN, left: BARN, right: BARN }, over: 0.2, seed: 9 });
}

// ---- the grey shed in the hedge behind: steeper, narrow clear strips, a pale wall on the lane side; u runs south-east, o to the south-west
const H = () => turned(826.31, -640.19, 44.6);
function hedge(m) {
  const f = H(), DARK = boards(0x655f59, 0x5d5751, 0x6e6861), S = (side, u, from, to) => ({ side, u0: u - 0.25, u1: u + 0.25, from, to, look: sheet(0xd5d4cf) });
  sheetShed(m, f, { u0: -9.95, u1: 7.8, ridge: [0.15, 7.92], front: { o: 3.85, eave: [4.15, 5.5] }, back: { o: -3.85, eave: [-4.12, 5.37] }, foot: 2.1, sheet: { front: cement(0x68666c), back: cement(0x6e6965) }, lengths: [0.5], waves: { vary: 0.16 }, lights: [S(-1, 5.4, 0.6, 2.4), S(-1, 0.4, 0.4, 2.2), S(1, 0.4, 0.4, 1.9), S(1, -3.7, 2.1, 3.8)], walls: { front: plate(0xc3bfb5), back: DARK, left: DARK, right: DARK }, over: 0.18, seed: 13 });
  if (m.level > 0.5) { const d = atEnd(f, -9.95, -1, -1.2, 1.2); plankDoors(m, d.g, { ...d, y0: 2.6, y1: 5.0, o: 0.05, wide: 0.15, tones: [0x4f4b47, 0x58534e, 0x474340], seed: 6 }); }
}

// ---- the low shed between them: dark sheets, four clear strips from the ridge down each slope; u runs south-east, o to the south-west
const S = () => turned(851.86, -671.78, 48.8);
function low(m) {
  const f = S(), OLD = boards(0x6f665e, 0x665d56, 0x7a7168, 0x5d554e), strips = [1, -1].flatMap((side) => [-3.32, -1.35, 0.62, 3.28].map((u) => ({ side, u0: u - 0.33, u1: u + 0.33, from: 0.15, to: 2.75, look: sheet(side < 0 ? 0xdfe0e3 : 0x938a8e) })));
  sheetShed(m, f, { u0: -4.9, u1: 4.9, ridge: [0.1, 7.45], front: { o: 3.0, eave: [3.25, 5.18] }, back: { o: -2.85, eave: [-3.1, 5.13] }, foot: 2.1, sheet: { front: cement(0x716b6f), back: cement(0x6b6d78) }, lengths: [0.55], lights: strips, walls: { front: OLD, back: OLD, left: OLD, right: OLD }, over: 0.16, seed: 21 });
  if (m.level > 0.5) { const d = atEnd(f, 4.9, 1, -1.3, 1.3); plankDoors(m, d.g, { ...d, y0: 2.6, y1: 4.9, o: 0.05, wide: 0.15, tones: [0x554e48, 0x4d4741, 0x5d564f], seed: 7 }); }
}

// ---- the little one in the yard: slate-grey sheets, a cream gable to the south-west; u runs north-east, o to the south-east
const Y = () => turned(855.66, -694.3, -38.7);
function little(m) {
  const f = Y(), CREAM = plate(0xd8d3c6), SIDE = plate(0xa7a49d);
  sheetShed(m, f, { u0: -3.8, u1: 3.8, ridge: [0.15, 7.34], front: { o: 1.95, eave: [2.2, 6.28] }, back: { o: -1.95, eave: [-2.18, 6.18] }, foot: 3.1, sheet: cement(0x6c6f7d), lengths: [], walls: { front: SIDE, back: SIDE, left: CREAM, right: CREAM }, over: 0.14, seed: 25 });
  if (m.level > 0.5) { const d = atEnd(f, 3.8, 1, -0.85, 0.85); plankDoors(m, d.g, { ...d, y0: 3.75, y1: 5.85, o: 0.05, wide: 0.14, tones: [0x6d7377, 0x656b6f, 0x757b7f], seed: 8 }); }
}

// ---- what lies between them (P431): timber, sheets and pallets behind the low shed, blue covers in the yard, a white bag by the track
function yard(m) {
  const B = (u0, u1, o0, o1, y0, y1, hex) => m.box(S(), u0, u1, o0, o1, y0, y1, of('boards', hex), { under: true, back: true });
  tarpaulin(m, LAND, 880.4, -692.6, 3.1, [2.3, 2.0, 1.5], 4, of('render', 0x3f78b4)); tarpaulin(m, LAND, 876.0, -690.4, 3.05, [2.6, 1.5, 0.95], 9, of('render', 0x7f9fc4));
  for (const [i, [u0, u1, o0, o1, y, hex]] of [[-4.2, -0.6, -5.9, -5.1, 0.55, 0xa98f88], [-4.0, -0.9, -4.9, -4.2, 0.4, 0xb9b4b0], [-0.2, 2.9, -5.7, -4.9, 0.5, 0xc9c6c4], [0.1, 2.4, -4.7, -4.1, 0.3, 0x8f8a8c]].entries()) B(u0, u1, o0, o1, 2.5, 3.0 + y + i * 0.02, hex);
  // more of it loose on the ground towards the tall shed, white and pinkish lengths lying all ways
  for (const [i, [u, o, l, turn, hex]] of [[-5.2, -8.4, 2.6, 0.5, 0xc4bfbb], [-3.6, -7.3, 3.0, -0.35, 0xd6d3d0], [-2.0, -8.6, 2.4, 1.1, 0xb59d96], [-0.6, -7.4, 3.2, 0.15, 0xc9c5c2], [0.9, -9.0, 2.7, -0.8, 0xd9d7d5], [2.2, -7.6, 2.2, 0.75, 0xa58f88], [-3.0, -10.2, 2.9, 0.2, 0xbdb8b4], [-0.4, -10.5, 2.5, -0.5, 0xcfccc9]].entries()) { const q = S().at(u, o, 0), g = new Frame(q[0], q[2], Math.cos(turn + 0.85), Math.sin(turn + 0.85)); m.box(g, -l / 2, l / 2, -0.35, 0.35, 2.4, 2.95 + 0.09 * (i % 4), of('boards', hex), { back: true }); }
  if (m.level < 1) { // from afar the same things as plain boxes
    for (const [u0, u1, o0, o1, y1, hex] of [[3.3, 4.5, -5.8, -4.6, 3.85, 0x8b8276], [-6.45, -4.75, -5.3, -4.1, 3.8, 0xa08a66]]) m.box(S(), u0, u1, o0, o1, 2.5, y1, of('boards', hex), { back: true });
    for (const [x, z, a, b, y1, hex] of [[880.4, -692.6, 1.1, 0.95, 4.45, 0x3f78b4], [876.0, -690.4, 1.25, 0.7, 3.95, 0x7f9fc4], [841.2, -675.6, 0.48, 0.48, 3.85, 0xe4e7ea]]) m.box(LAND, x - a, x + a, z - b, z + b, 2.5, y1, of('render', hex), { back: true });
    return;
  }
  pallets(m, S(), 3.9, -5.2, 2.85, { high: 7, turn: 0.2, paints: [0x8b8276, 0x7d7468, 0xa39a8e], seed: 3 }); boardCrate(m, S(), -5.6, -4.7, 3.0, { l: 1.7, w: 1.2, h: 0.8, turn: 0.4, seed: 2 }); bulkBag(m, LAND, 841.2, -675.6, 2.9, { turn: 0.5, seed: 2 });
}

export const PORTHMELLON_ESTATE_NORTH = { 232838219: built(big), 232838220: built(tall), 232838238: built(long, cross, edge), 233007289: built(hedge), 232838225: built(low, yard), 232838237: built(little) };
