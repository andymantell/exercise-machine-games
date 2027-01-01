// The gardens of the three white bungalows above the west end of Porthcressa (westbungalows.js), down to the path along the sea wall: a white wall and clipped hedges between them, hydrangeas, two bushy cabbage palms,
// long timber-edged beds, yellow and mauve flowers, a dark flax. P1431 and P1121 look down into them, P453 and P447 see their hedges from across the bay. The path, the sea wall, its rail and the teal fences are in beachgardens.js.
// Judged: the kinds of the plants, and what a hedge hides of the lawns. F is the bungalows' frame: u along the row, o out to the beach; heights are above mean sea level.
import { clippedHedge, plant } from '../garden.js';
import { Frame } from '../parts.js';
import { of, placed } from '../kit/basics.js';
import { cabbagePalm, leafMound } from '../kit/planting.js';
import OWN from './own.gen.js';

const F = new Frame(185.27, -455.12, 0.95652, -0.29166), PALE = [0x8f9c6a, 0x9aa878, 0x7f8f5c].map((c) => of('render', c)), GREENS = [0x4a6a2b, 0x3e5b26, 0x5d7c34, 0x34501f], LIGHT = [0x668339, 0x58742f, 0x76924a, 0x4a6528];
const PLUM = [0x7e3f78, 0x94508a, 0x6b3567].map((c) => of('render', c)), PINKS = [0xb56a8c, 0xc58aa4, 0x9a6fa8, 0xd0a3b4].map((c) => of('render', c)), MAUVE = [0x7a6bb0, 0x8f78ba, 0xa584b6, 0x6a62a6].map((c) => of('render', c)), YELLOW = [0xc9a92e, 0xd8be4a, 0xb9952a].map((c) => of('render', c)), OLIVE = [0x6a6a34, 0x7b7440, 0x59602f, 0x86794a].map((c) => of('render', c));
const hedge = (m, line, y, high, wide, tint = GREENS) => { if (m.level > 0) clippedHedge(m.mesh, placed(F, line, y), { high, wide, tint, coat: m.level > 2 ? 0.9 : 0.2, under: m.level > 1 ? 0x263518 : 0x45562a }, m.level); };
const mounds = (m, list) => { for (const [u, o, y, r, h, seed, flower, share = 0.28, looks] of list) { const [x, , z] = F.at(u, o, 0); leafMound(m, [x, z, y], r, h, { many: 1350, flowers: flower ? share : 0, flower, petal: 0.055, looks, seed }); } };

export function westPlot(m) {
  mounds(m, [[7.6, 17.4, 5.7, 1.0, 1.0, 53], [-0.3, 15.9, 5.8, 0.75, 0.95, 54, PINKS], [1.4, 19.4, 5.7, 0.95, 0.85, 55, YELLOW, 0.2], [3.6, 21.4, 5.65, 1.05, 0.9, 56, YELLOW, 0.24], [5.0, 18.6, 5.7, 0.9, 0.8, 57, undefined, 0, OLIVE], [2.2, 23.3, 5.6, 0.9, 0.7, 58, undefined, 0, OLIVE], [8.9, 23.6, 5.6, 0.85, 0.75, 59], [5.6, 23.9, 5.6, 0.8, 0.65, 60, YELLOW, 0.2],
    // the rest of the plot is as full as that, out to a bushy edge along the path: a purple heap and a pale green one at its west end (P1121), yellow and olive shrubs between (P1431)
    [-0.1, 17.6, 5.93, 0.9, 1.0, 71, undefined, 0, OLIVE], [2.9, 17.9, 5.7, 0.85, 0.75, 72], [0.4, 21.3, 5.85, 1.0, 1.0, 73], [0.9, 23.5, 5.86, 1.1, 1.15, 74], [2.6, 24.7, 5.89, 1.15, 1.1, 75], [5.0, 25.1, 5.6, 1.0, 0.95, 76], [7.2, 24.9, 5.6, 0.95, 0.95, 77], [-0.4, 25.0, 5.77, 1.1, 1.0, 78, YELLOW, 0.12], [-2.9, 25.2, 6.01, 1.05, 0.95, 79], [-5.3, 25.6, 5.74, 1.0, 0.85, 80, undefined, 0, OLIVE],
    [-6.4, 23.3, 6.04, 0.75, 0.75, 81, PLUM, 0.75], [-6.3, 24.7, 5.96, 0.85, 0.7, 82, undefined, 0, PALE], [-4.4, 23.4, 6.04, 0.8, 0.65, 83, YELLOW, 0.2], [-4.7, 21.6, 6.1, 0.85, 0.8, 84], [-3.9, 19.9, 6.13, 0.7, 0.6, 85, undefined, 0, OLIVE], [-3.3, 17.3, 6.18, 0.8, 0.9, 86]]);
  // shaggy crowns that hang down nearly to the shrubs
  cabbagePalm(m, F, -1.7, 18.9, 5.75, 7.1, [[-2.1, 18.6, 8.8, 1.9], [-0.9, 19.2, 8.6, 1.7], [-2.3, 19.7, 8.3, 1.7], [-1.3, 18.2, 8.1, 1.5], [-0.8, 18.4, 7.7, 1.6], [-2.5, 19.0, 7.6, 1.6]], 0.15, 'saltcrown', { skirt: 14 }); cabbagePalm(m, F, -1.3, 22.0, 5.7, 6.9, [[-1.7, 21.7, 8.3, 1.8], [-0.6, 22.4, 8.1, 1.6], [-1.9, 22.8, 7.9, 1.6], [-0.7, 21.3, 7.7, 1.4], [-2.0, 21.4, 7.3, 1.5], [-0.5, 22.9, 7.3, 1.5]], 0.14, 'saltcrown', { skirt: 14 });
  // three long beds edged in new timber (P1121 shows their pale boards from above; what they hold is a guess)
  if (m.level > 0) for (const o of [20.3, 21.15, 22.0]) { const WOOD = of('boards', 0xd0bb9b); m.box(F, 5.7, 8.9, o - 0.3, o + 0.3, 5.4, 6.0, of('render', 0x4a3c2c), { back: true }); for (const [p, q] of [[o - 0.34, o - 0.24], [o + 0.24, o + 0.34]]) m.box(F, 5.66, 8.94, p, q, 5.4, 6.05, WOOD, { back: true }); for (const u of [5.66, 8.84]) m.box(F, u, u + 0.1, o - 0.3, o + 0.3, 5.4, 6.05, WOOD, { back: true }); }
  plant(m.mesh, OWN.gardens.westplot ?? [], m.level);
}

// The wall between the first two gardens, white, its head a little broader; hedges go on from it to the path.
export function middlePlot(m) {
  const WHITE = of('render', 0xe9e9e4); m.box(F, 10.02, 10.22, 16.06, 18.9, 5.0, 7.4, WHITE, { back: true }); m.box(F, 9.98, 10.26, 16.06, 18.94, 7.4, 7.47, WHITE, { back: true, under: true });
  hedge(m, [[10.35, 19.1], [10.5, 21.6], [10.9, 24.3]], 5.6, 1.35, 1.25); hedge(m, [[18.9, 14.9], [19.1, 19.5], [19.4, 24.2]], 5.55, 0.95, 0.75); hedge(m, [[11.4, 24.7], [15.2, 24.9], [18.9, 24.8]], 5.5, 0.8, 1.0, LIGHT);
  mounds(m, [[11.7, 19.3, 5.6, 1.15, 1.35, 51, PINKS, 0.45], [12.4, 17.8, 5.6, 1.1, 1.3, 52, PINKS, 0.45], [11.6, 21.0, 5.55, 0.8, 0.9, 53, MAUVE, 0.4], [13.0, 16.6, 5.7, 0.75, 0.95, 54, PINKS, 0.4], [12.9, 20.9, 5.5, 0.55, 0.5, 50, YELLOW, 0.3], [16.6, 23.4, 5.5, 0.6, 0.6, 61], [12.1, 15.2, 5.8, 0.5, 0.55, 62], [17.2, 15.3, 5.8, 0.6, 0.6, 63, MAUVE]]);
}

export function eastPlot(m) {
  hedge(m, [[28.5, 10.6], [28.6, 15], [28.9, 19.5], [29.2, 23.6]], 5.2, 1.85, 1.3); hedge(m, [[19.9, 24.9], [23.0, 25.3], [26.4, 25.6], [30.2, 26.2]], 5.35, 1.25, 1.35, LIGHT);
  mounds(m, [[23.6, 15.4, 5.4, 0.85, 0.7, 64, YELLOW, 0.3], [21.7, 15.1, 5.5, 0.6, 0.6, 65], [22.0, 19.8, 5.35, 0.75, 0.75, 66, MAUVE, 0.34], [23.5, 20.1, 5.35, 0.6, 0.6, 67, PINKS], [25.8, 14.7, 5.3, 0.7, 0.65, 68, YELLOW, 0.22], [20.5, 22.6, 5.35, 0.7, 0.65, 69]]); plant(m.mesh, OWN.gardens.eastplot ?? [], m.level);
}
