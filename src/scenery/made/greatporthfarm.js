// The white farmhouse above Great Porth, Bryher, with the long outbuildings that run down from it (OpenStreetMap 232405619), the stone shed by the lane behind the white terrace (232451861), and the two sheds at the corner where the lanes meet: the dark one under a green roof (1025182522) and the low grey one behind it (232451868), with the fruit cages beside them.
// Read from P94 alone, from the air over the sea to the west at about 8 pixels to a metre, with the laser survey for every roof. Photograph and survey agree within about 0.2 m.
// Seen: all roofs, the farmhouse's west gable with its one window, both its stacks, the west sides of the outbuildings with the window in the white-roofed part, the stone shed's north-west side with its openings, the dark doorway of the green-roofed shed, the cages.
// Judged, for no photograph shows it: every wall that looks east or south, with its doors and windows; the north side of the old part (a word printed on the picture lies over it); what the walls of the outbuildings are made of; what the low grey shed's walls are.
// H: the farmhouse, u east from its west gable, o south of its south wall. S: the outbuildings, u north from their south end, o east of their east wall. D, G, K: a long wall each. Heights are metres over mean sea.
import { plant } from '../garden.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, landTable, of } from '../kit/basics.js';
import { chimneyPot, slabStack } from '../kit/chimneys.js';
import { flags } from '../kit/ground.js';
import { leafMound } from '../kit/planting.js';
import { fruitCage } from '../kit/porches.js';
import { oldSheets } from '../kit/roofs.js';
import { boardedBarn, FAWN_RUBBLE, gabledBlock, leanBlock, pentBlock } from '../kit/walls.js';
import { casement, sillsAt } from '../kit/windows.js';
import OWN from './own.gen.js';

const H = new Frame(-2372.45, -4707.25, 1, 0), S = new Frame(-2375.6, -4685.0, 0.3263, -0.9453), Q = new Frame(-2375.6, -4685.0, 0.9453, 0.3263), D = new Frame(-2402.1, -4737.8, -0.6533, 0.7571), G = new Frame(-2443.8, -4724.4, -0.771, -0.6369), K = new Frame(-2438.7, -4717.3, 0.6883, -0.7254), LAND = new Frame(0, 0, 1, 0);
const WHITE = gloss(0xefefeb), BLACK = gloss(0x25272a, 'black'), LIME = of('render', 0xe3e3da), CEMENT = of('concrete', 0x9a958b), SHEET = of('sheet', 0xaaa9a4), TIMBER = of('boards', 0x8d877d), NIGHT = of('render', 0x1d1b1a), GREEN = of('sheet', 0x5f9a6a), CLAY = of('concrete', 0xa9503a);
const SLATE = { slate: [0x6a6a76, 0x62636f, 0x72727c, 0x6d6b74], growth: [0x7f7c74, 0x8a8678] }, WASHED = { slate: [0xb9b5a8, 0xaeaa9f, 0xc4bfb1, 0xa9a69d], growth: [0xa8956a, 0xb89a5e, 0xc9c3b4] }, LIGHT = { slate: [0x8f8d93, 0x87868d, 0x98959a, 0x8b8990], growth: [0x9d8d6e, 0xa8a195] }, OLD = { slate: [0x858280, 0x7c7a79, 0x8e8a87, 0x817d7a], growth: [0x979184, 0x8b887b] };
const laid = (k, all, ridge, seed) => ({ ...k, wide: 0.27, gauge: 0.2, thick: 0.015, vary: 0.08, grown: lichen({ ridge, all, seed }) }), cover = (k) => of('slate', k.slate[0]), some = (m, list) => (m.level > 0.5 ? list : []);
const white = (u0, u1, y0, y1, split = [0.5], more = {}) => casement(u0, u1, y0, y1, { split, ...more }, { paint: WHITE, frame: 0.07, deep: 0.1 }), door = (u0, u1, y0, y1, paint, leaf = 'boards') => ({ u0, u1, y0, y1, style: 'door', leaf, paint, frame: paint, sill: false, step: false, straps: false, deep: 0.1 });
const STONE = { ...FAWN_RUBBLE, tones: hexes([0x98938d, 0x8b8782, 0xa5a099, 0x7f7b77, 0x9c948a, 0x918e8b, 0xada8a0, 0x8d8478]), mortar: of('concrete', 0x8f8a82), far: of('rubble', 0x95908a) }, LINTEL = of('squared', 0x9a958d);

// --- the farmhouse: the wing with the west gable, and the older, higher part behind it, its roof carried down low on the north ------------------
function farmhouse(m) {
  const fine = m.level > 1, W = 8.75, E = 14.65, blue = gloss(0x4c6b78, 'blue'), low = [white(6.0, 7.1, 10.0, 11.1, [0.5], { grid: [1, 2] })], up = [white(2.0, 2.8, 11.75, 12.5), white(6.1, 7.0, 11.6, 12.5, [0.5], { grid: [1, 2] })], old = [white(9.5, 10.5, 10.0, 11.1, [0.5], { grid: [1, 2] }), white(12.9, 13.9, 10.0, 11.1, [0.5], { grid: [1, 2] }), white(9.55, 10.45, 11.9, 12.75, [0.5], { grid: [1, 2] }), white(12.95, 13.85, 11.9, 12.75, [0.5], { grid: [1, 2] })];
  gabledBlock(m, H, { u0: 0, u1: W, ridge: [-2.6, 14.25], front: { o: 0, eave: [0.17, 12.72] }, back: { o: -5.05, eave: [-5.22, 12.75] }, foot: 8.2, cover: cover(LIGHT), slates: { ...laid(LIGHT, 0.04, 0.35, 11), back: laid(SLATE, 0.02, 0.1, 12) }, crest: of('concrete', 0x9d8a66), over: [0.07, 0], barge: { look: CEMENT, high: 0.08 }, fascia: WHITE, spout: BLACK, seed: 11, walls: { front: { look: LIME, holes: some(m, [...low, ...up]) }, back: { look: LIME, holes: [] }, left: { look: LIME, holes: some(m, [white(-3.98, -3.42, 10.42, 11.05, [])]) } } });
  gabledBlock(m, H, { u0: W, u1: E, ridge: [-2.25, 14.72], front: { o: 0.1, eave: [0.26, 13.13] }, back: { o: -5.05, eave: [-5.05, 12.85] }, foot: 8.5, cover: cover(WASHED), slates: { ...laid(WASHED, 0.16, 0.5, 21), back: laid(SLATE, 0.03, 0.16, 22) }, crest: of('concrete', 0xa48d62), over: [0.1, 0.08], barge: { look: CEMENT, high: 0.1 }, spout: BLACK, seed: 21, walls: { front: { look: LIME, holes: some(m, [...old, door(11.2, 12.15, 9.15, 11.15, blue, 'half')]) }, left: { look: LIME, holes: [], foot: 11.5 }, right: { look: LIME, holes: some(m, [white(-4.3, -3.5, 10.1, 11.1)]) } } });
  leanBlock(m, H, { u0: W, u1: E, o0: -5.05, o1: -8.2, top: [-5.0, 12.9], foot: [-8.36, 11.5], base: 8.8, over: [0.1, 0.08], slates: SLATE, grown: lichen({ ridge: 0.02, all: 0.04, seed: 5 }), spout: BLACK, seed: 27, walls: { left: { look: LIME, holes: some(m, [white(-5.75, -5.3, 10.6, 11.2, [])]) }, right: { look: LIME, holes: [] }, long: { look: LIME, holes: some(m, [white(10.0, 10.8, 10.35, 11.05), door(12.3, 13.2, 9.6, 11.2, blue)]) } } });
  sillsAt(m, H, 0, [...low, ...up], LINTEL, 0.07); sillsAt(m, H, 0.1, old, LINTEL, 0.07);
  slabStack(m, H, { u0: 14.02, u1: 14.62, o0: -2.6, o1: -1.9, foot: 14.1, cap: 15.65, tip: 16.05, look: CEMENT, over: 0.06 });
  m.box(H, 0.05, 0.5, -2.98, -2.22, 13.7, 14.62, of('concrete', 0x6f6a63), { back: true, under: true }); if (fine) chimneyPot(m, H, 0.28, -2.6, 14.6, 0.42, CLAY, 0.12); else m.box(H, 0.18, 0.38, -2.7, -2.5, 14.6, 15.0, CLAY, { back: true });
}

// --- the outbuildings, from the house down to the south end -------------------------------------------------------------------------------------
const WAVES = { pitch: 0.146, deep: 0.045, hollow: 0.35 }, GREYS = [0xa9a7a2, 0xa19f9b, 0xb1aea8, 0x9b9a97];
const sheets = (tones, cuts = [0.5]) => (m, f, { u0, u1, rows: [a, b], seed = 1 }) => oldSheets(m, f, { u0, u1, rows: [0, ...cuts, 1].map((t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]), wide: 1.05, tones, seed }, WAVES);
function outbuildings(m) {
  const RENDER = of('render', 0xb4b3ae), plain = { look: LIME, holes: [] }, stone = (holes = []) => ({ worn: STONE, holes: some(m, holes) }), green = gloss(0x50695c, 'green');
  // next to the house: one slope of pale sheets that falls away from it
  pentBlock(m, Q, { u0: -4.35, u1: 0.3, high: [-23.6, 11.33], low: [-14.25, 9.93], foot: 7.4, over: [0.1, 0.1, 0, 0.08], lay: sheets(GREYS, [0.25, 0.5, 0.75]), cover: SHEET, verge: of('boards', 0xb7b3aa), seed: 31, walls: { front: { look: LIME, holes: [] }, left: { look: RENDER, holes: [] }, right: { look: LIME, holes: some(m, [white(-22.3, -21.3, 9.6, 10.6), door(-19.6, -18.7, 8.5, 10.3, green, 'half'), white(-17.4, -16.3, 9.1, 10.0)]) } } });
  // the part that stands out to the west under a white roof
  pentBlock(m, S, { u0: 12.7, u1: 17.95, high: [-4.3, 10.24], low: [-7.3, 9.9], foot: 7.2, over: [0.12, 0.12, 0, 0.14], cover: of('sheet', 0xe9e9e6), verge: of('boards', 0xe6e5e0), deep: 0.13, seed: 33, walls: { back: { look: RENDER, holes: some(m, [white(14.3, 14.85, 8.75, 9.65, [])]) }, left: { look: RENDER, holes: [] }, right: { look: RENDER, holes: [] } } });
  // the low middle, falling to the east
  pentBlock(m, S, { u0: 7.6, u1: 14.3, high: [-4.35, 9.95], low: [0, 9.42], foot: 6.2, over: [0, 0, 0.08, 0.14], lay: sheets([0x94928f, 0x8b8a88, 0x9c9a95]), cover: of('sheet', 0x94928f), verge: TIMBER, seed: 35, walls: { front: stone([door(8.6, 9.6, 7.1, 9.1, green), white(11.0, 12.0, 8.0, 8.9)]), back: stone() } });
  // the long shed at the end, higher, its south gable white
  const lay = (m2, f, { u0, u1, top, foot, seed }) => sheets(GREYS)(m2, f, { u0, u1, rows: [top, foot], seed });
  gabledBlock(m, S, { u0: 0, u1: 7.7, ridge: [-2.15, 10.58], front: { o: 0, eave: [0.14, 9.5] }, back: { o: -4.35, eave: [-4.5, 9.48] }, foot: 5.6, cover: SHEET, lay, crest: of('concrete', 0xb3b1ab), over: [0.1, 0.06], barge: { look: of('boards', 0xdad8d0), high: 0.14 }, fascia: TIMBER, spout: null, seed: 37, walls: { front: stone([door(2.6, 4.9, 6.45, 8.9, green), white(0.8, 1.7, 7.5, 8.5), white(5.9, 6.8, 7.6, 8.6)]), back: stone(), left: plain, right: { look: RENDER, holes: [] } } });
  if (m.level > 1) m.flat(S, [[6.5, -3.5, 10.01], [7.0, -3.5, 10.01], [7.0, -3.05, 10.24], [6.5, -3.05, 10.24]], [0, -0.48, 1], gloss(0x3d474b, 'varnish'));
}
// Flags at the south-east corner, a round clipped bush on the lawn, the beds beyond it
const TRIM = [0x3c5a2c, 0x47672f, 0x335026, 0x527538].map((h) => of('render', h)), SHRUB = [0x4f6b34, 0x5d7a3c, 0x43592e, 0x6d8a47].map((h) => of('render', h)), PINK = [0xd9a9b4, 0xe3bcc4, 0xcf98a6].map((h) => of('render', h));
function lawn(m) {
  if (m.level > 1) flags(m, H, [[9.2, 0.15], [14.4, 0.15], [14.0, 2.6], [9.2, 2.9]], 9.12, 3, [0xc9bba6, 0xd6c9b6, 0xbfb09b, 0xcdbfae].map((h) => of('concrete', h)));
  for (const [i, [, x, z, y, r, h]] of OWN.gardens['greatporthfarm mounds'].entries()) leafMound(m, [x, z, y - 0.1], r, h, i === 0 ? { looks: TRIM, many: 1500, core: 0.95, crown: 1, seed: 1 } : i === 1 ? { looks: SHRUB, flower: PINK, flowers: 0.5, petal: 0.08, many: 1100, size: 0.08, crown: 0.6, seed: 2 } : { looks: SHRUB, many: 800, size: 0.08, crown: 0.7, loose: 1.4, seed: i + 1 });
  if (m.level > 1) plant(m.mesh, OWN.gardens.greatporthfarm, m.level);
}

// --- the stone shed behind the white terrace -----------------------------------------------------------------------------------------------------
function stoneShed(m) {
  const front = [white(1.85, 2.6, 9.6, 10.35), { ...door(4.1, 4.95, 8.1, 10.15, of('boards', 0x3b3833)), deep: 0.25 }, white(6.5, 8.1, 9.35, 10.3, [0.25, 0.5, 0.75], { grid: [1, 2] })];
  gabledBlock(m, D, { u0: 1.35, u1: 9.35, ridge: [-2.6, 11.68], front: { o: -0.28, eave: [-0.08, 10.68] }, back: { o: -4.95, eave: [-5.14, 10.65] }, foot: 7.3, cover: cover(OLD), slates: laid(OLD, 0.14, 0.1, 41), crest: of('concrete', 0x8b8780), over: [0.08, 0.08], barge: { look: CEMENT, high: 0.09 }, fascia: TIMBER, spout: null, seed: 41, walls: { front: { worn: STONE, holes: some(m, front), blocks: m.level > 1 ? [[3.85, 5.2, 10.17, 10.36]] : [], block: LINTEL }, back: { worn: STONE, holes: [] }, left: { worn: STONE, holes: [] }, right: { worn: STONE, holes: [] } } });
  sillsAt(m, D, -0.28, [front[0], front[2]], LINTEL, 0.06);
}

// --- the corner by the shore: the shed under its green roof, the cages, the grey shed ---------------------------------------------------------------
const C1 = new Frame(-2445.6, -4731.3, 0.63, 0.7766), C2 = new Frame(-2433.3, -4739.3, 0.8, 0.6);
function greenShed(m) {
  const dark = [0x5a5651, 0x524e4a, 0x625e58, 0x4c4945], pale = of('sheet', 0xb0aca6);
  boardedBarn(m, G, { u0: 0.05, u1: 6.0, ridge: [-1.9, 7.08], front: { o: -0.1, eave: [0.1, 6.72] }, back: { o: -3.7, eave: [-3.9, 6.7] }, foot: 3.8, cover: { sheet: GREEN, waves: { pitch: 0.2, deep: 0.03, hollow: 0.3 } }, tones: dark, look: of('boards', dark[0]), verge: of('boards', 0x6f7a6c), cap: of('sheet', 0x86b58c), fascia: pale, seed: 51, walls: { back: { look: pale, holes: some(m, [white(2.3, 3.5, 5.2, 6.1)]) }, right: { holes: [door(-1.75, -0.6, 4.25, 6.35, NIGHT)] } } });
}
function cages(m) {
  fruitCage(m, C1, { u0: 0, u1: 8.1, o0: -6.7, o1: 0, top: 6.6, land: landTable([0, 4, 8.1], [-6.7, -3.3, 0], [[5.35, 5.35, 5.2], [5.2, 5.1, 4.9], [4.85, 4.7, 4.55]]), bays: 8, rows: 4, bare: [3, 6], seed: 3 });
  fruitCage(m, C2, { u0: 0, u1: 5.6, o0: -1.3, o1: 0, top: 7.25, land: () => 6.3, bays: 2, rows: 3, seed: 8 });
}
function greyShed(m) {
  const wall = { look: of('render', 0xd2d0c8), holes: [] };
  pentBlock(m, K, { u0: -0.85, u1: 5.1, high: [-1.65, 7.32], low: [-3.8, 6.95], foot: 3.8, over: [0.1, 0.06, 0.1, 0.12], lay: sheets([0x8c8b92, 0x84838a, 0x95939a], []), cover: of('sheet', 0x8c8b92), verge: TIMBER, seed: 61, walls: { front: { ...wall, holes: some(m, [door(0.6, 1.5, 4.25, 6.25, TIMBER), white(2.6, 3.8, 5.3, 6.3)]) }, back: wall, left: { look: of('boards', 0xc9c6bc), holes: [] }, right: wall } });
  // its lower end under sheets gone milky
  pentBlock(m, K, { u0: 5.1, u1: 6.9, high: [-1.75, 7.1], low: [-3.65, 6.75], foot: 3.9, over: [0, 0.12, 0.08, 0.1], lay: sheets([0xe3e4e6, 0xdadcdf], []), cover: of('sheet', 0xe3e4e6), verge: WHITE, deep: 0.1, seed: 63, walls: { front: { look: TIMBER, holes: [] }, back: { look: TIMBER, holes: [] }, right: { look: TIMBER, holes: [] } } });
}

export const GREAT_PORTH_FARM = { 232405619: built(farmhouse, outbuildings, lawn), 232451861: built(stoneShed), 1025182522: built(greenShed, cages), 232451868: built(greyShed) };
