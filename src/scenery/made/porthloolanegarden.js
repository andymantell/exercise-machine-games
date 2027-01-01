// What grows along the lane by the grey bungalow at Porthloo, St Mary's, as P1657 has it in May 2016: a silvery hedge on each side, two old gate stones and a stony bank in flower beyond them, aeoniums under the bungalow's end wall,
// a white field gate where the lane bends, and a red kayak (close.js) laid up before the store. What stands on the land by itself, the lane, the hedges further off and the ground: tools/scenery/own/porthloolane.json.
// Judged: what the kayak lies on, which the hedge hides (two trestles here); which plants make the yellow bank and the far beds, too small in the picture to tell. The dark spires by the sea are taken for giant echiums before they flower.
import { Frame } from '../parts.js';
import { gloss, of } from '../kit/basics.js';
import { featheryTree, growTall, hedgeAlong, leafMound, looseHedge, set } from '../kit/planting.js';
import { barGate, standingStone } from '../kit/yardwalls.js';

const G = new Frame(936.98, -1057.47, 0.3362, 0.9418); // the bungalow's own: u along its lane side from its north end, o out to the west
const SILVERY = [0x5b713c, 0x486030, 0x6d8149, 0x3b5127, 0x5f7440, 0x8d9c6c, 0x506937], LEAFY = [0x66803a, 0x557030, 0x7c9448, 0x475f2a];
const leaves = (h) => h.map((c) => of('render', c)), YELLOW = leaves([0xa8a83a, 0xc0b23c, 0x8c9a3a, 0x748a38]), GREEN = leaves(LEAFY), GREY = leaves([0x8f9c86, 0xa2ad9a, 0x7c8a74]), RUST = leaves([0x8a5236, 0x9c6240, 0x7a6a3c, 0x66703a]), GOLD = leaves([0xe2b02c, 0xd8982a]), ORANGE = leaves([0xd0703a, 0xc25a34]), PLUM = leaves([0x7c3f6c, 0x93507e]);
const ROSETTE = leaves([0x8a9a3c, 0x9aa846, 0x748636, 0xa8a84a, 0x66762e]), WHITE = gloss(0xe6e7e2), TIMBER = of('boards', 0x7d7264);
const from = (looks) => looks.slice(0, 3).map((l) => ({ ...l, color: l.color.map((v) => v * 0.8), whole: true }));
// [u, o, y at its foot, r, h, looks, the colour of its flowers, how many of its leaves are flowers]
const MOUNDS = [
  // the bank on the left, from the gate stones to the bend: low by the lane, more on the stones behind
  [12.6, 5.75, 7.6, 0.42, 0.42, GREEN, GOLD, 0.22], [11.7, 5.85, 7.6, 0.45, 0.5, GREEN, GOLD, 0.14], [10.9, 6.1, 7.65, 0.5, 0.85, RUST, ORANGE, 0.34], [9.9, 5.95, 7.65, 0.5, 0.75, RUST, ORANGE, 0.3], [8.8, 6.1, 7.7, 0.55, 0.8, YELLOW, GOLD, 0.12], [7.7, 6.2, 7.7, 0.6, 0.95, GREEN, ORANGE, 0.1],
  [6.5, 6.3, 7.7, 0.62, 1.05, YELLOW, GOLD, 0.1], [5.2, 6.35, 7.75, 0.62, 1.1, RUST, ORANGE, 0.12], [3.9, 6.45, 7.8, 0.65, 1.15, YELLOW, GOLD, 0.06], [2.6, 6.5, 7.85, 0.6, 1.0, RUST, ORANGE, 0.1], [1.3, 6.55, 7.9, 0.65, 1.05, GREEN, GOLD, 0.08], [-0.1, 6.6, 7.95, 0.6, 0.95, RUST, ORANGE, 0.08], [-1.6, 6.7, 8.0, 0.65, 0.95, GREEN, GOLD, 0.05], [-3.2, 6.75, 8.0, 0.6, 0.9, GREEN, null, 0],
  [10.3, 6.9, 8.0, 0.5, 0.7, GREEN, GOLD, 0.06], [7.2, 7.1, 8.05, 0.6, 0.75, GREEN, null, 0], [4.5, 7.2, 8.1, 0.6, 0.8, GREEN, null, 0], [1.9, 7.3, 8.15, 0.6, 0.75, GREEN, null, 0],
  // the bed on the right, before the room built out and on to the bend
  [7.9, 2.28, 8.05, 0.36, 0.5, GREEN, GOLD, 0.25], [7.0, 2.35, 8.05, 0.38, 0.5, GREEN, PLUM, 0.3], [6.0, 2.3, 8.1, 0.45, 0.6, GREEN, ORANGE, 0.28], [4.9, 2.2, 8.1, 0.5, 0.7, GREY, null, 0], [3.7, 2.1, 8.15, 0.55, 0.85, GREY, GOLD, 0.1], [2.4, 2.2, 8.15, 0.55, 0.9, YELLOW, GOLD, 0.12], [1.0, 2.3, 8.2, 0.6, 1.05, GREEN, ORANGE, 0.1], [-0.5, 2.4, 8.2, 0.6, 1.1, RUST, ORANGE, 0.14], [-2.1, 2.5, 8.25, 0.65, 1.2, GREEN, GOLD, 0.08],
  [-3.6, 2.2, 8.3, 0.7, 1.75, GREEN, GOLD, 0.06], [-4.7, 1.3, 8.3, 0.75, 1.85, GREEN, null, 0], [-4.9, 0.2, 8.3, 0.75, 1.8, GREEN, GOLD, 0.05], [-6.2, 2.9, 8.3, 0.6, 1.2, GREEN, null, 0],
  // by the bend and behind the kayak; the yellow shrub by the spires
  [-9.2, 6.9, 8.1, 0.75, 1.85, GREEN, null, 0], [-8.6, 12.4, 7.85, 1.3, 2.1, YELLOW, null, 0], [-2.6, 31.6, 6.0, 1.5, 3.3, YELLOW, GOLD, 0.2],
];
const bed = (m) => MOUNDS.forEach(([u, o, y, r, h, looks, flower, flowers], i) => { const [x, , z] = G.at(u, o, 0), far = Math.hypot(u - 28, o - 1.4) > 24; leafMound(m, [x, z, y - 0.1], r, h + 0.1, { looks, flower: flower ?? undefined, flowers, many: far ? 700 : 1500, size: far ? 0.09 : 0.06, petal: far ? 0.07 : 0.045, inside: { ...looks[2], color: looks[2].color.map((v) => v * 0.35) }, afar: from(looks), crown: 1, seed: 11 + i * 3 }); });
const ROSETTES = [[15.45, -0.95, 0.42, 1.08], [15.4, -1.6, 0.52, 1.26], [15.45, -2.35, 0.5, 1.2], [15.4, -3.2, 0.6, 1.48], [15.6, -4.1, 0.6, 1.15]]; // behind the clipped hedge, against the end wall: hills of broad yellow-green rosettes up to the sills [u, o, r, h]
const DARK = [['greataeonium', 15.25, -1.15, 7.95, 1.25], ['greataeonium', 15.2, -2.75, 7.95, 1.6], ['aeonium', 10.95, 1.35, 7.95, 0.55], ['aeonium', 11.3, 0.8, 7.95, 0.5]]; // dark ones among them, and under the concrete step
const CONES = [[15.35, -1.95, 8.88, 0.2], [15.4, -3.1, 9.28, 0.24], [15.5, -2.3, 8.82, 0.15]];

export function laneGarden(m) {
  const how = { looks: SILVERY, step: 0.55, many: 2700, size: 0.048, loose: 1.6, shade: 0.2 };
  looseHedge(m, G, [[30.5, 4.7], [27.6, 4.3], [24, 4.35], [20.5, 4.75], [17, 5.2], [14.4, 5.75]], 7.65, { ...how, high: 1.18, wide: 1.25, seed: 3 });
  looseHedge(m, G, [[31, -0.2], [26.6, 0.15], [22, 0.45], [18.2, 0.5], [17.2, 0.1]], 7.75, { ...how, high: 1.08, wide: 1.1, seed: 9 });
  hedgeAlong(m, G, [[15.7, 0.1], [16.8, -2.65], [17.6, -5.6], [17.5, -8.3]], 7.87, { high: 1.1, wide: 0.95, tint: LEAFY, leaf: 0.8, coat: 2.6 }); // the clipped one across, before the end wall
  bed(m); growTall(m, 'porthloolane'); if (m.level > 1) set(m, G, DARK);
  for (const [i, [u, o, r, h]] of ROSETTES.entries()) { const [x, , z] = G.at(u, o, 0); leafMound(m, [x, z, 7.85], r, h, { looks: ROSETTE, many: 620, size: 0.12, loose: 1.2, crown: 1, inside: of('render', 0x3a451c), afar: from(ROSETTE), seed: 60 + i * 5 }); }
  if (m.level > 2) for (const [u, o, y, h] of CONES) { const [x, , z] = G.at(u, o, 0); leafMound(m, [x, z, y], h * 0.42, h, { looks: leaves([0xe6bc22, 0xd9a81c, 0xf0cc3a]), many: 5200, size: 0.03, inside: of('render', 0xa88a1c), seed: 5 }); }
  // the gate stones, and the field gate at the bend with its white post
  standingStone(m, G, 13.75, 5.75, 7.65, 1.32, 0.34, 4); standingStone(m, G, 13.2, 6.3, 7.65, 1.15, 0.42, 7);
  barGate(m, G.across(-11.4, 0, 1), -4.3, -1.3, 0, 8.3, { high: 1.0, hexes: [0xe4e5e0, 0xd8dad4, 0xeceee9], rope: false }); m.box(G, -11.5, -11.38, 4.84, 4.96, 8.0, 9.25, WHITE);
  featheryTree(m, G, -9.8, 25.2, 7.0, 2.75, 0.5, 5, [0x8a6a58, 0x7a5c4c, 0x66703f, 0x94756a], { wide: 0.75 });
  // stone slabs laid on brick in the grass by the hedge; the kayak's trestles
  m.box(G, 19.1, 20.4, -4.0, -1.55, 7.6, 7.92, of('concrete', 0xa97a5c)); m.box(G, 19.04, 20.46, -4.06, -1.5, 7.92, 7.98, of('concrete', 0x8f9290));
  if (m.level > 1) for (const t of [0.22, 0.78]) { const x = 921.6 + 3.65 * t, z = -1058.6 - 2.7 * t, K = new Frame(x, z, 0.595, 0.804); m.box(K, -0.5, 0.5, -0.05, 0.05, 8.98, 9.08, TIMBER, { under: true }); for (const u of [-0.42, 0.42]) for (const s of [-1, 1]) m.mesh.bar(K.at(u, s * 0.32, 7.6), K.at(u * 0.85, 0, 9.03), 0.035, TIMBER, 4); }
}
