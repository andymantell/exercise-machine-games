// The cabin behind Blockhouse Cottages, Blockhouse Point, Tresco: one room deep, silver boards under blue slates and red ridge tiles, a row of solar panels towards the sea, and white glazed doors under the deep overhang of its north gable.
// On no map, so it stands among the landmarks. Read from P1223 (over the lawn, at the right) and the laser survey, which gives its place, length and ridge (photo-tools/house).
// u runs from its south gable to the north one, o out to the east, towards the cottages. Metres over mean sea. Planting: tools/scenery/own/blockhousecabin.json.
// Judged, not seen: the south gable and the west side, left plain; how many panels stand behind the tree (six show, eight are drawn); the window beside the tree, of which two white corners show.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { gloss, of } from '../kit/basics.js';
import { deck } from '../kit/ground.js';
import { flowerpot } from '../kit/furniture.js';
import { grow } from '../kit/planting.js';
import { solarPanels } from '../kit/roofs.js';
import { gabledBlock } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

export const BLOCKHOUSE_CABIN = [-418.3, -5427];
const C = new Frame(-415.66, -5421.65, -0.038, -0.9993), A = 0.75, E = 10.0, R = -2.62, TOP = 9.4, EAVE = 8.05, F = -0.05, B = -5.19, FLOOR = 5.95;
const WHITE = gloss(0xe9e6dc), BLACK = gloss(0x24262a, 'black'), CEDAR = of('boards', 0xd3ab8c), SILVER = { boards: { tones: [0x8f8a86, 0x827d7a, 0x9c9793, 0x77736f, 0x8d837b], look: of('boards', 0x888380), wide: 0.15 } }, NEW = { boards: { tones: [0xcfa488, 0xc4987b, 0xd8b096], look: CEDAR, wide: 0.13 } };
const CELLS = of('render', 0x171d2b), RACK = of('render', 0x2b2e36), COVER = of('slate', 0x5f6b70), SLATE = { slate: [0x5f6b70, 0x677378, 0x566267, 0x707b7f], growth: [0x7f8482, 0x8a8c88], wide: 0.3, gauge: 0.2, vary: 0.12, grown: lichen({ ridge: 0, all: 0.02, seed: 5 }) };

export function blockhouseCabin(mesh, level, b, Make) {
  const m = new Make(mesh, level), fine = m.level > 1, doors = casement(-3.45, -0.7, FLOOR + 0.03, 7.92, 4, { paint: WHITE, frame: 0.09, deep: 0.06, sill: false, curtains: false });
  gabledBlock(m, C, { u0: A, u1: E, ridge: [R, TOP], front: { o: F, eave: [0.12, EAVE] }, back: { o: B, eave: [-5.36, EAVE] }, foot: 5.4, cover: COVER, slates: SLATE, crest: of('concrete', 0x9a5f4d), over: [0.45, 0.55], barge: { look: of('boards', 0xe0c2a8), high: 0.17 }, fascia: BLACK, spout: BLACK, seed: 5, walls: { front: { ...SILVER, holes: [casement(2.6, 3.9, 7.0, 7.7, 2, { paint: WHITE, frame: 0.07, deep: 0.05 })] }, back: SILVER, left: SILVER, right: { ...NEW, holes: [doors] } } });
  const k = (TOP - EAVE) / (0.12 - R), at = (o) => [o, TOP - k * (o - R)]; solarPanels(m, C, { u0: 1.73, u1: 9.25, top: at(-2.28), foot: at(-0.5), across: 8, cells: CELLS, frame: RACK });
  for (const o of [F - 0.07, B + 0.07]) m.box(C, E + 0.33, E + 0.47, o - 0.07, o + 0.07, 5.5, EAVE - 0.02, CEDAR, { back: true }); m.pipe(C, E - 0.1, F + 0.02, 5.7, EAVE - 0.1, BLACK);
  if (m.level < 1) return; deck(m, C, [[E, B - 0.1], [E + 1.6, B - 0.1], [E + 1.6, 0.05], [E, 0.05]], FLOOR); if (fine) for (const [u, k] of [[7.0, 1.1], [8.15, 1], [9.0, 1.1]]) flowerpot(m, C, u, 1.5, 5.85, k); grow(m, 'blockhousecabin');
}
