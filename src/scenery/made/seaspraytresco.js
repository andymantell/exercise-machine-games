// Seaspray, by the school green at Old Grimsby, Tresco: a white house under new slates with a gabled porch towards the green, its end wall of old rubble under many coats of paint, and a long dashed wing of older slates behind, turquoise windows all round.
// Read from P1304 (the garden side), P1680 (the front, from the green) and P1354 (the porch), each camera solved with the laser survey (photo-tools/house). Not Sea Spray in Hugh Town (seaspray.js).
// M: u along the front from its north-east end, o out from it to the path beside School House. Metres over mean sea. Its garden: seaspraygarden.js.
// Judged, not seen: the front beyond its third upper window, the south-west end, the wing's far end and its other side, the porch's door.
import { Frame } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { nameplate, ovalLamp } from '../kit/fittings.js';
import { capTiles, slatedDormer, vergeSlates } from '../kit/roofs.js';
import { PAINTED_RUBBLE, gabledBlock, gabledCross } from '../kit/walls.js';
import { halfDoor, lightPane } from '../kit/windows.js';
import { seasprayGarden } from './seaspraygarden.js';

export const SEASPRAY_FRAME = [-682.42, -5518.58, -0.8046, 0.5938];
const FOOT = 2.2, L = 9.36, BACK = -5.52, R = -2.69, TOP = 8.33, SIDE = 2.58, MID = 5.535, HALF = MID - SIDE, END = -13.12, WEST = MID + HALF;
const TURQUOISE = gloss(0x7fb5b3), BLACK = gloss(0x1f2123, 'black'), WHITE = gloss(0xe9eae7), BARE_LEDGE = of('concrete', 0xaaa397), SLATE_EDGE = of('slate', 0x3d444c);
const LIME = { look: of('render', 0xe6e7e4) }, DASH = { look: of('render', 0xcfbba8), stain: { marks: [0xb39482, 0xa28a7e, 0xbfa08c, 0xd8c6a6], much: 0.5, cell: 0.062, dash: 0.02 } };
const NEW_COVER = of('slate', 0x8b9698), NEW_SLATE = { slate: [0x8a9698, 0x929d9f, 0x838f92, 0x98a3a4], growth: [0xa3a69d, 0xafafa4], wide: 0.25, gauge: 0.17, vary: 0.1, grown: lichen({ ridge: 0.1, all: 0.03, long: L, seed: 3 }) };
const OLD_COVER = of('slate', 0x77706b), OLD_SLATE = { slate: [0x6b6266, 0x7a7174, 0x5e565a, 0x857c7c, 0x716a6e], growth: [0xa3a59a, 0xb0b1a6, 0x979a8f, 0x9c8f6a], wide: 0.2, gauge: 0.135, vary: 0.34, grown: lichen({ ridge: 0.12, all: 0.34, long: 10, seed: 8 }) };
const RED_CREST = of('concrete', 0xb2583a), ORANGE = [0xc8683f, 0xd07347, 0xbf5f38, 0xca6c44], CEMENT = { look: of('render', 0xb3ab9c) }, CLAY = of('concrete', 0x9c4f35);
// A light of its turquoise frames: `n` panes one over another in each half, a pale stone under it.
const light = (u0, u1, y0, y1, split = [], n = 2, more) => lightPane(u0, u1, y0, y1, TURQUOISE, { style: { split, grid: [1, n] }, frame: 0.09, deep: 0.07, ledge: BARE_LEDGE, ...more });

function house(m) {
  const f = new Frame(...SEASPRAY_FRAME), near = m.level > 2, fine = m.level > 1;
  // the front range: white render to the green, painted rubble on its end
  gabledBlock(m, f, { u0: 0, u1: L, ridge: [R, TOP], front: { o: 0, eave: [0.2, 6.44] }, back: { o: BACK, eave: [BACK - 0.16, 5.95] }, foot: FOOT, cover: NEW_COVER, slates: NEW_SLATE, crest: RED_CREST, over: [0.1, 0.1], barge: { look: SLATE_EDGE, high: 0.3 }, seed: 11, walls: {
    front: { ...LIME, holes: [light(1.83, 2.42, 5.3, 6.36), light(3.63, 4.22, 5.3, 6.36), light(5.43, 6.05, 5.3, 6.36), light(7.25, 7.87, 5.3, 6.36), light(5.43, 6.15, 3.5, 4.7), light(7.2, 7.92, 3.5, 4.7), light(1.75, 2.47, 3.5, 4.7)] },
    back: { ...LIME }, right: { ...LIME, holes: [light(-3.1, -2.3, 5.1, 6.2, [], 2)] },
    left: { stone: { ...PAINTED_RUBBLE, tones: hexes([0xf1f3f3, 0xebeeee, 0xf6f7f5, 0xeef0ef]), swell: 0.05, rough: 0.024, rag: 0.085, joint: 0.008, high: [0.1, 0.34], long: [0.14, 0.58], split: 0.5, mortar: of('render', 0xe6e9e9) }, block: of('render', 0xe9ebe9), holes: [light(-3.16, -2.2, 5.0, 6.22, [], 2, { style: { split: [], grid: [2, 2] }, deep: 0.16 })], blocks: [[-3.42, -1.95, 6.25, 6.46]] } } });
  // the wing behind, its lower wall towards the garden; the upper window breaks the eave under a gable of its own
  const g = f.across(MID, 0, -1), D = -10.77; // here u is M's o, and o is how far towards the garden from the ridge
  gabledBlock(m, g, { u0: END, u1: R - 0.5, ridge: [0, 7.93], front: { o: HALF, eave: [HALF + 0.13, 6.55] }, back: { o: -HALF, eave: [-HALF - 0.13, 6.55] }, gaps: [[D - 0.66, D + 0.66]], foot: FOOT, cover: OLD_COVER, slates: OLD_SLATE, over: [0.06, 0], barge: { look: SLATE_EDGE, high: 0.12 }, seed: 23, walls: {
    front: { ...DASH, sill: 5.4, holes: [light(-11.55, -10.45, 2.95, 4.36, [0.5]), light(-9.25, -8.68, 3.17, 4.3), light(-6.43, -5.56, 5.45, 6.18, [0.5], 1), light(-6.43, -5.58, 2.5, 4.3, [], 3, { frame: 0.13, ledge: null })] },
    back: { ...DASH, holes: [light(-11.4, -10.4, 3.2, 4.3, [0.5]), light(-8.0, -7.0, 3.2, 4.3, [0.5])] }, left: { ...DASH, holes: [light(-0.55, 0.55, 5.2, 6.3, [0.5])] } } });
  slatedDormer(m, g, { mid: D, half: 0.66, face: HALF, back: 0.75, foot: 5.35, eave: 6.72, top: 7.46, kick: 0.13, lip: 0.17, over: 0.14, clad: DASH.look, win: { half: 0.43, y0: 5.47, y1: 6.66, style: { split: [0.5], grid: [1, 2] }, more: { paint: TURQUOISE, frame: 0.08 } }, slates: { ...OLD_SLATE, thick: 0.03 }, board: of('concrete', 0xa9a195), ridge: of('concrete', 0x7a4a40), seed: 37 });
  // the porch towards School House: its door in the gable end, the house's name on the side you come from
  const P = 4.02, W = 0.83;
  gabledCross(m, f, { way: 1, mid: P, half: W, from: 0, to: 1.75, top: 5.26, eave: [W + 0.14, 4.6], foot: FOOT, cover: NEW_COVER, slates: { ...NEW_SLATE, grown: () => 0.02 }, crest: RED_CREST, barge: { look: BLACK, high: 0.13 }, over: 0.1, seed: 31, walls: {
    low: { ...LIME }, high: { ...LIME }, end: { ...LIME, holes: [halfDoor(P - 0.43, P + 0.43, 3.02, 4.62, TURQUOISE, { plain: true })] } } });
  laidStack(m, f, { u0: L - 0.82, u1: L - 0.12, o0: R - 0.02, o1: R + 0.7, y0: 7.6, y1: 8.62 }, CEMENT, { look: of('concrete', 0x9f978a), high: 0.13, over: 0.07 }, [[L - 0.47, R + 0.34, 'red']], CLAY, 41);
  if (!fine) return;
  // slates hung along the painted gable's edges, the long roll of new clay tiles on the old wing
  { const e = f.across(0, 0, -1), k = (TOP - 5.95) / (R - BACK + 0.16), q = (TOP - 6.44) / (0.2 - R); vergeSlates(m, e, [R, TOP + 0.02], [BACK - 0.14, TOP - k * (R - BACK + 0.14)], 3, { looks: hexes([0x3e464e, 0x454d55, 0x383f47, 0x4b535a]).map((c) => ({ ...SLATE_EDGE, color: c })), wide: 0.3, deep: 0.27 }); vergeSlates(m, e, [R, TOP + 0.02], [0.16, TOP - q * (0.16 - R)], 7, { looks: hexes([0x3e464e, 0x454d55, 0x383f47, 0x4b535a]).map((c) => ({ ...SLATE_EDGE, color: c })), wide: 0.3, deep: 0.27 }); ovalLamp(m, e, -2.64, 7.62, { wide: 0.12, high: 0.2, deep: 0.16 }); }
  capTiles(m, g, [END - 0.05, 0, 8.0], [R - 0.62, 0, 8.0], { r: 0.085, long: 0.46, tones: ORANGE, much: 0 });
  ovalLamp(m, g, -6.82, 4.36, { o: HALF, wide: 0.3, high: 0.17 });
  for (const o of [-12.8, -7.8]) { m.pipe(g, o, HALF + 0.03, FOOT, 6.5, BLACK); if (near) for (const y of [3.1, 4.9]) m.box(g, o - 0.075, o + 0.075, HALF, HALF + 0.11, y - 0.03, y + 0.03, BLACK, { under: true }); }
  m.pipe(f, 0.15, 0.03, FOOT, 6.4, BLACK); m.pipe(f, L - 0.15, 0.03, FOOT, 6.4, BLACK);
  m.box(g, -9.3, -8.63, HALF, HALF + 0.06, 3.09, 3.17, BARE_LEDGE, { under: true });
  nameplate(m, f.across(P + W, 0, 1), -1.66, -1.16, 4.42, 4.54, [['seaspray tresco', 4.455, 0.38]], 0.05, 0.012);
  m.box(f, P - 0.45, P + 0.45, 1.75, 2.1, 2.6, 2.99, of('concrete', 0x8f887b), { back: true }); m.box(f, P - 0.4, P + 0.4, 2.15, 2.65, 2.97, 3.03, of('render', 0x2c2c2b), { back: true });
}

export const SEASPRAY_TRESCO = { 493959695: built(house, seasprayGarden) };
