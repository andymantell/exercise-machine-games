// The Vicarage, Tresco, among the trees west of Dolphin Town: a long low bungalow under brown slates with a pale grey ridge, a gabled wing to the south with pale boards up its verges, a square rendered stack and an aerial beside it.
// Read from P1205 and P1204, both taken from the air over Dolphin House, their cameras solved with the laser survey (photo-tools/house). Only the roof, the stack and the upper part of the south gable show over the trees.
// S: u along the south side from its west end, o out to the south. Metres over mean sea. The wood round it: tools/scenery/own/vicarage.json.
// Judged, not seen: every wall but the gable and all doors and windows but the gable's. The low gabled porch on the north side is known from the survey alone.
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { aerial } from '../kit/fittings.js';
import { forkedPalm, leafMound } from '../kit/planting.js';
import { gabledBlock, gabledCross } from '../kit/walls.js';
import { halfDoor, lightPane } from '../kit/windows.js';

export const VICARAGE_FRAME = [-888.57, -5405.15, 0.9345, 0.3559];
const FOOT = 7.8, R = -3.89, TOP = 15.05, EAVE = 12.33;
const WALL = { look: of('render', 0xb6bfc3) }, WHITE = gloss(0xeceeed), BOARD = gloss(0xdddfdc), CREST = of('concrete', 0x9a9c9b), COVER = of('slate', 0x6c625f), POT = of('concrete', 0x5e352d), SPOUT = gloss(0x4a4d4f, 'grey');
const SLATES = { slate: [0x655b58, 0x5e5552, 0x6b605d, 0x5a514f, 0x685e5a], growth: [0x8a8274, 0x7c7669], wide: 0.3, gauge: 0.21, vary: 0.14, grown: () => 0.05 };
const roof = { foot: FOOT, cover: COVER, slates: SLATES, crest: CREST, spout: SPOUT, barge: { look: BOARD, high: 0.2 } }, light = (u0, u1, y0, y1, split = [0.5]) => lightPane(u0, u1, y0, y1, WHITE, { style: { split } });

function house(m) {
  const f = new Frame(...VICARAGE_FRAME), near = m.level > 2, fine = m.level > 1;
  gabledBlock(m, f, { ...roof, u0: 0.4, u1: 17.65, ridge: [R, TOP], front: { o: -0.3, eave: [0, EAVE] }, back: { o: -7.55, eave: [-7.85, EAVE - 0.05] }, over: [0.15, 0.15], seed: 5, walls: {
    front: { ...WALL, holes: [light(1.6, 3.2, 10.9, 12.05), light(14.0, 15.8, 10.9, 12.05)] }, back: { ...WALL, holes: [light(2.0, 3.6, 10.5, 11.75), light(5.2, 6.4, 10.7, 11.75), light(12.2, 13.8, 10.5, 11.75), light(15.2, 16.4, 10.5, 11.75)] }, left: { ...WALL, holes: [light(-4.6, -3.1, 10.7, 12.0)] }, right: WALL } });
  gabledCross(m, f, { ...roof, way: 1, mid: 8.6, half: 3.5, from: -3.7, to: 1.95, top: TOP + 0.01, eave: [3.8, 12.4], over: 0.38, seed: 9, walls: { low: WALL, high: WALL, end: { ...WALL, holes: [light(10.3, 11.5, 10.75, 12.0)] } } });
  gabledCross(m, f, { ...roof, way: -1, mid: 9.1, half: 1.45, from: -6.9, to: -10.7, top: 12.62, eave: [1.65, 11.47], over: 0.15, seed: 15, walls: { low: WALL, high: WALL, end: { ...WALL, holes: [halfDoor(8.62, 9.58, 9.0, 11.1, WHITE)] } } });
  const s0 = 11.8, s1 = 12.98, o0 = -4.45, o1 = -3.33; laidStack(m, f, { u0: s0, u1: s1, o0, o1, y0: 14.0, y1: 16.3 }, { look: of('render', 0xb4b9b8) }, { look: of('concrete', 0x8f9493), high: 0.1, over: 0.06 }, [], POT, 21);
  const pot = (u, o, y, list, look) => { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: near ? 16 : 6, rings: list.map(([r, h]) => [r, y + h]), ...look }); };
  if (m.level < 1) return;
  pot(12.2, -3.9, 16.38, [[0.13, 0], [0.12, 0.34], [0.15, 0.36], [0.15, 0.42], [0.11, 0.43], [0.11, 0.62], [0.15, 0.64], [0.14, 0.7], [0.02, 0.66]], POT); pot(12.58, -3.9, 16.38, [[0.12, 0], [0.11, 0.24], [0.13, 0.26], [0.02, 0.25]], POT);
  if (!fine) return; for (const s of [-1, 1]) m.flat(f, [[8.6 + s * 0.05, -3.89, 15.1], [8.6 - s * 0.09, -3.89, 15.1], [8.6 + s * 3.71, -0.06, 12.44], [8.6 + s * 3.85, -0.06, 12.44]], [0, 0.5, 1], CREST); // the pale valleys
  aerial(m, f, 13.12, -3.75, 15.0, 2.35, 1);
  m.box(f, 8.3, 9.9, -11.9, -10.7, 8.4, 9.0, of('concrete', 0x8d8a84), { back: true }); // the step at the porch
}

// Cabbage palms before the south side, going over from flower, the nearest with creeper up its trunk; low shrubs along the walls.
function garden(m) {
  const f = new Frame(...VICARAGE_FRAME), palm = (at, foot, fork, heads, plumes) => forkedPalm(m, f, { at, foot, fork, r: 0.11, heads, plumes, kind: 'darkcrown', bloom: 'tanplume', plume: 0.7, afar: 0x6b6a40 }), L = [0x5d7a30, 0x6f8c3a, 0x4c6628, 0x82994a].map((h) => of('render', h)), mound = (u, o, y, r, h, seed) => { const [x, , z] = f.at(u, o, 0); leafMound(m, [x, z, y], r, h, { looks: L, afar: L, inside: of('render', 0x26331a), size: 0.07, many: 900, seed }); };
  palm([11.0, 2.9], 10.0, [10.95, 2.9, 14.2], [[10.95, 2.9, 15.6, 1.5], [10.6, 2.8, 15.3, 1.1]], [[10.55, 3.1, 15.7], [10.75, 3.2, 15.9]]); mound(11.0, 2.9, 11.0, 0.26, 3.0, 3);
  palm([13.2, 5.2], 10.6, 13.6, [[13.0, 5.2, 15.1, 1.4], [13.7, 5.0, 14.6, 1.3]], [[12.8, 5.4, 15.1], [13.6, 5.2, 14.9]]); palm([11.0, 6.0], 10.6, 13.3, [[11.0, 6.0, 14.9, 1.3], [11.5, 6.2, 14.3, 1.1]], [[10.9, 6.3, 14.9]]);
  palm([7.0, 13.3], 11.6, 12.6, [[6.8, 13.3, 13.9, 1.5], [7.7, 13.2, 13.7, 1.4]], [[7.5, 13.5, 14.0], [7.9, 13.3, 14.0]]);
  for (const [u, o, r, h, s] of [[5.6, 3.0, 0.9, 1.2, 1], [7.2, 3.4, 0.8, 1.0, 2], [8.6, 3.0, 0.7, 0.9, 3], [14.8, 1.2, 0.8, 1.1, 4], [16.4, 1.3, 0.9, 1.4, 5], [1.2, 1.4, 0.8, 1.2, 6], [3.0, 1.3, 0.7, 0.9, 7]]) mound(u, o, 9.9, r, h, s);
}
export const VICARAGE = { 232609989: built(house, garden) };
