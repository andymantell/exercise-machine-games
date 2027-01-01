// The inland sheds of Porthmellon estate, St Mary's: the big one under a pale green roof with its open loft, the one under white sheets, and two dark ones (OpenStreetMap 233007282, 233007291, 233077232, 233007286), with the boats and the scrapyard between them.
// Read from P84, from the air over the bay, about 8 pixels to a metre: roofs, their clear sheets, the gables towards the bay and what colour they are can be seen; their corners lie within a pixel and a half of it. Roof shapes and all that lies out of its sight come from the laser survey.
// Judged: every sliding door; that the dark band across the green shed's front is an open loft with things kept in it, and what they are; the dark shed's low parts, which the survey and the map have and the photograph, older perhaps, does not show clearly; the long walls towards the land.
// Left out: two flat-topped things 4 m high that the survey has among the scrub, hidden in the photograph behind its lettering; planks and scrap by the lane, too blurred to tell; the dark shed by the road's end cut off by the picture's edge has no clear sheets on the half that is not seen.
// Heights are metres over mean sea level. Each shed's frame: u along a long side, o out of it.
import { corrugated } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { boardCrate, laidUpBoat, pallets, tarpaulin } from '../kit/quayside.js';
import { milkyStrip, paleRuns } from '../kit/roofs.js';
import { minibus, smallCar } from '../kit/vehicles.js';
import { boardedBarn, pentBlock, railDoor, sheetGable } from '../kit/walls.js';
import { casement } from '../kit/windows.js';
import OWN from './own.gen.js';

const LAND = new Frame(0, 0, 1, 0), marks = (name) => OWN.gardens[`porthmellon inland ${name}`].map(([, x, z, y]) => [x, z, y]), sheet = (hex) => of('sheet', hex), BIG = { pitch: 0.2, deep: 0.035, hollow: 0.18 };
const clad = (hex, pitch = 0.2) => ({ look: sheet(hex), sheets: { pitch, deep: 0.035, streaks: 0.12 } }), lay = (look, seed) => (m, f, { u0, u1, rows: [a, b] }) => corrugated(m, f, { u0, u1, o0: a[0], y0: a[1], o1: b[0], y1: b[1] }, look, { ...BIG, seed });
// A shed's end wall, for a door on it: o0, o1 in the shed's own o.
const endDoor = (m, f, u, way, o0, o1, y0, y1, more) => { const { g, s } = outward(f, u, way), [a, b] = [s * o0, s * o1].sort((p, q) => p - q); railDoor(m, g, { u0: a, u1: b, y0, y1, ...more }); };

// ---- The green roof. G: its gable towards the bay, from the left; L: the same corner, u running back along its left side, so that L's o is G's u
const G = new Frame(910.09, -657.23, -0.6457, -0.7636), L = new Frame(910.09, -657.23, -0.7636, 0.6457), GREEN = sheet(0xa9bd9f), STEEL = sheet(0x5d626b), BLOCK = of('render', 0x8a8b93), LOFT = 5.5, NIGHT = of('render', 0x22242a);
function green(m) {
  const wall = clad(0x5f646e), back = { ...wall }; boardedBarn(m, L, { u0: 0.3, u1: 18.3, ridge: [7.31, 10.08], front: { o: 14.72, eave: [14.98, 8.42] }, back: { o: 0.26, eave: [0, 8.34] }, foot: 1.5, cover: { sheet: GREEN, waves: BIG }, verge: STEEL, cap: sheet(0x6f7a70), inside: NIGHT, over: 0.2, seed: 3, walls: { front: wall, back, right: wall, left: { open: true } } });
  // the front: a wall of blocks with a door and two small windows, the loft open over it between posts, sheets in the gable's head
  const o = -0.3, pane = (a, b) => casement(a, b, 4.35, 4.95, { split: [] }, { paint: gloss(0xa6abb0, 'grey'), deep: 0.06, frame: 0.05 }); m.wall(G, { u0: 0.26, u1: 14.72, o, y0: 1.5, top: [[0.26, LOFT], [14.72, LOFT]], look: BLOCK, holes: m.level > 0.5 ? [{ u0: 0.7, u1: 1.65, y0: 2.6, y1: 5.0, style: 'door', leaf: 'plain', paint: gloss(0x23272f, 'black'), frame: gloss(0x3a3f47, 'grey'), sill: false, step: false, deep: 0.08 }, pane(10.2, 10.8), pane(11.6, 12.5)] : [] });
  sheetGable(m, G, { o: o + 0.01, y0: 8.02, top: [[0.26, 8.24], [7.31, 9.95], [14.72, 8.33]] }, STEEL, { pitch: 0.2, deep: 0.03, streaks: 0.12, seed: 5 });
  m.box(L, 0.34, 6, 0.4, 14.6, LOFT - 0.14, LOFT - 0.01, of('boards', 0x4c463e), { back: true }); if (m.level < 1) return;
  m.box(G, 0.26, 14.72, o - 0.02, o + 0.07, 7.9, 8.1, STEEL, { under: true }); for (const u of [0.26, 5.1, 9.9, 14.5]) m.box(G, u, u + 0.2, o - 0.16, o + 0.05, LOFT, 7.95, sheet(0x8d9299), { back: true });
}
// What is kept in the loft: blue sheets over something long, boxes on a shelf behind, a dark red stack, timber.
function loft(m) {
  if (m.level < 1) { m.box(G, 0.4, 14.5, -2.6, -0.6, LOFT, 7.3, of('render', 0x3d4c66), { back: true }); return; } const B = (u0, u1, o0, o1, y0, y1, look) => m.box(G, u0, u1, o0, o1, y0, y1, look, { under: true, back: true });
  tarpaulin(m, G, 1.3, -1.3, LOFT, [1.9, 1.5, 1.45], 3, of('render', 0x8ea6cf)); tarpaulin(m, G, 4.0, -1.35, LOFT, [3.5, 1.6, 1.55], 8, of('render', 0x2f5f93));
  B(0.5, 10.2, -3.4, -2.4, 7.0, 7.08, of('boards', 0x6a6157)); for (const u of [0.6, 5.4, 10.0]) B(u, u + 0.09, -2.5, -2.41, LOFT, 7.0, of('boards', 0x6a6157)); B(2.5, 4.2, -3.2, -2.5, 7.08, 7.85, of('render', 0xd8cfb8)); B(5.8, 6.8, -3.2, -2.55, 7.08, 7.75, of('render', 0xc9b6b0)); B(7.1, 9.8, -3.2, -2.55, 7.08, 7.6, of('render', 0x6d2f3a));
  boardCrate(m, G, 6.9, -1.3, LOFT, { l: 1.9, w: 1.2, h: 1.1, tones: [0x5a3c3a, 0x664440, 0x50383a] }); pallets(m, G, 8.9, -1.35, LOFT, { high: 8, paints: [0x5a3c3a, 0x4d3a3c, 0x66473f], seed: 4 }); for (let i = 0; i < 6; i++) B(10.4 + 0.07 * i, 13.9 - 0.12 * (i % 3), -1.9, -0.9, LOFT + i * 0.2, LOFT + 0.17 + i * 0.2, of('boards', [0x6b6a70, 0x5d5c63, 0x77757a][i % 3]));
}
// Down its left side a narrow steep strip of pale sheets under the eave, and a low lean-to below it
function lean(m) {
  const pale = sheet(0xd5cbc3), dark = clad(0x54525c); pentBlock(m, L, { u0: 0.35, u1: 15.3, high: [0.22, 8.2], low: [-1.2, 7.42], foot: 4.9, walls: { back: { look: sheet(0x54525c) }, left: { look: sheet(0x54525c) }, right: { look: sheet(0x54525c) } }, over: [0.1, 0.1, 0, 0.12], lay: lay(pale, 5), cover: pale, verge: pale, seed: 4 });
  pentBlock(m, L, { u0: 0.1, u1: 15.6, high: [0.22, 5.25], low: [-3.2, 4.95], foot: 1.4, walls: { back: { look: dark.look }, left: { look: dark.look }, right: { look: dark.look } }, over: [0.1, 0.1, 0, 0.14], lay: lay(sheet(0x6d6c74), 9), cover: sheet(0x6d6c74), verge: STEEL, seed: 6 });
}
// Three boats laid up before it, white covers on, and a dark blue heap by the wall
function boats(m) {
  if (m.level < 1) { marks('boats').forEach(([x, z, y], i) => { const f = new Frame(x, z, -0.66, -0.75), l = [1.7, 2.3, 1.7][i]; m.box(f, -l, l, -0.7, 0.7, y, y + [1.2, 1.4, 1.1][i], of('render', 0xe3e7ea), { back: true }); }); const [[x, z, y]] = marks('heap'); m.box(LAND, x - 0.6, x + 0.6, z - 0.6, z + 0.6, y, y + 1.2, of('render', 0x2b2f5c), { back: true }); return; }
  marks('boats').forEach(([x, z, y], i) => laidUpBoat(m, LAND, x, z, y, { long: [3.9, 5.2, 3.9][i], beam: [1.5, 1.95, 1.6][i], deep: [0.75, 0.95, 0.7][i], turn: [2.27, 2.3, 2.2][i], wrap: 0.35, look: of('render', [0xe3e7ea, 0xeceef0, 0xdde2e5][i]), seed: 2 + i })); const [[x, z, y]] = marks('heap'); tarpaulin(m, LAND, x, z, y, [1.5, 1.4, 1.35], 6, of('render', 0x2b2f5c));
}

// ---- The white roof. W: u running back from the gable towards the bay, along its left side
const W = new Frame(887.33, -621.1, -0.8261, 0.5636), WHITE = sheet(0xe6ecf0);
function white(m) {
  const wall = clad(0x3f4552); boardedBarn(m, W, { u0: 0.25, u1: 15.7, ridge: [4.66, 6.72], front: { o: 9.05, eave: [9.28, 6.26] }, back: { o: 0.23, eave: [0, 6.31] }, foot: 1.5, cover: { sheet: WHITE, waves: { ...BIG, hollow: 0.1, vary: 0.06 } }, verge: sheet(0xc9d0d6), cap: WHITE, over: 0.22, seed: 7, walls: { front: wall, back: wall, left: wall, right: wall } });
  endDoor(m, W, 0.25, -1, 2.5, 6.7, 2.25, 5.3, { look: sheet(0x4b515f), way: 0, seed: 3 });
}

// ---- The dark shed by the lane. D: along its side towards the fields, from the south
const D = new Frame(953.81, -675.65, -0.2321, -0.9727), SLATY = sheet(0x5a5d6e), DIM = sheet(0xa9ada6), CREAM = of('render', 0xcbbdb2);
function dark(m) {
  const wall = clad(0x5c5965), near = (o) => 7.86 + ((o + 4.76) * (6.94 - 7.86)) / 4.76, far = (o) => 7.86 - ((-4.76 - o) * (7.86 - 6.92)) / 4.37; boardedBarn(m, D, { u0: 0.22, u1: 17.7, ridge: [-4.76, 7.86], front: { o: -0.24, eave: [0, 6.94] }, back: { o: -8.9, eave: [-9.13, 6.92] }, foot: 2.2, cover: { sheet: SLATY, waves: BIG }, verge: sheet(0x4b4c58), cap: SLATY, over: 0.2, seed: 11, walls: { front: wall, back: wall, left: wall, right: wall } });
  for (const u of [1.5, 5.65, 10.4, 14.4]) { milkyStrip(m, D, { u0: u, u1: u + 0.85, top: [-4.55, near(-4.55)], foot: [-2.35, near(-2.35)], look: DIM, pitch: 0.2, lift: 0.06 }); milkyStrip(m, D, { u0: u, u1: u + 0.85, top: [-4.98, far(-4.98)], foot: [-7.4, far(-7.4)], look: DIM, pitch: 0.2, lift: 0.06 }); }
  endDoor(m, D, 17.7, 1, -6.7, -2.5, 3.2, 6.0, { look: sheet(0x65626e), way: 0, seed: 5 });
  // a cream store with a blue edge at the south end, and a low wing towards the fields
  const cream = { look: CREAM }; pentBlock(m, D, { u0: -3.0, u1: 0.22, high: [-6.5, 5.85], low: [-1.3, 5.65], foot: 2.2, walls: { front: cream, back: cream, left: cream }, over: [0.1, 0, 0.1, 0.1], lay: lay(sheet(0xb5b3a2), 3), cover: sheet(0xb5b3a2), verge: gloss(0x5b76b4, 'blue', 120), deep: 0.26, seed: 8 });
  const low = { look: sheet(0x5c5965) }; pentBlock(m, D, { u0: 11, u1: 15.9, high: [-0.24, 6.05], low: [5.1, 5.85], foot: 2.2, walls: { front: low, left: low, right: low }, over: [0.1, 0.1, 0, 0.12], lay: lay(sheet(0x62646f), 6), cover: sheet(0x62646f), verge: sheet(0x4b4c58), seed: 9 });
}
// The yard behind it: a white van, a white car, a blue heap and a white one
function yard(m) {
  const [van, car, blue, heap, wood] = marks('yard'); minibus(m, LAND, van[0], van[1], van[2], { turn: 0.75, long: 5.4, wide: 2.0, high: 2.4 }); smallCar(m, LAND, car[0], car[1], car[2], { turn: 2.2, look: gloss(0xe3e6e8, 'white', 70) });
  tarpaulin(m, LAND, blue[0], blue[1], blue[2], [1.6, 1.5, 1.6], 5, of('render', 0x3f86cf)); tarpaulin(m, LAND, heap[0], heap[1], heap[2], [1.9, 3.4, 1.0], 9); pallets(m, LAND, wood[0], wood[1], wood[2], { high: 7, turn: 0.6, paints: [0x7d7468, 0x8b8276, 0x6c6459], seed: 6 });
}

// ---- The long dark shed inland. S: along its side towards the bay, from the left
const S = new Frame(914.07, -612.71, -0.7951, -0.6065), MAUVE = sheet(0x7d7a82), CLEAR = sheet(0xdcdde0);
function long(m) {
  const wall = clad(0x56525d), y = (o) => 7.97 + ((o + 4.92) * (6.97 - 7.97)) / 4.92; boardedBarn(m, S, { u0: 0.22, u1: 22.1, ridge: [-4.92, 7.97], front: { o: -0.24, eave: [0, 6.97] }, back: { o: -9.68, eave: [-9.9, 6.95] }, foot: 1.6, cover: { sheet: MAUVE, waves: { ...BIG, pitch: 0.15 } }, verge: sheet(0x5b5862), cap: sheet(0x85827f), over: 0.2, seed: 15, walls: { front: wall, back: wall, left: wall, right: wall } });
  for (const [a, b] of [[14.1, 15.22], [18.2, 19.38]]) milkyStrip(m, S, { u0: a, u1: b, top: [-3.3, y(-3.3)], foot: [-0.55, y(-0.55)], look: CLEAR, pitch: 0.15, lift: 0.06 });
  paleRuns(m, S, { top: [-4.85, 7.98], foot: [0, 6.97], from: 0, lift: 0.06, u0: 0.4, u1: 21.8, to: 1.6, many: 120, look: of('concrete', 0x8d7c6a), seed: 4 }); // lichen along the crest
  endDoor(m, S, 22.1, 1, -7.2, -2.7, 2.3, 5.9, { look: sheet(0x625e69), way: 0, seed: 9 });
  const store = { look: sheet(0x5b5862) }; pentBlock(m, S, { u0: -4.5, u1: 0.22, high: [-0.3, 4.2], low: [-2.5, 4.0], foot: 1.5, walls: { front: store, back: store, left: store }, over: [0.1, 0, 0.1, 0.12], lay: lay(MAUVE, 2), cover: MAUVE, verge: sheet(0x5b5862), seed: 7 });
}

export const PORTHMELLON_INLAND = { 233007282: built(green, loft, lean, boats), 233007291: built(white), 233077232: built(dark, yard), 233007286: built(long) };
