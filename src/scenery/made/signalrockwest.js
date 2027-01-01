// The long white west half of the house by Signal Rock, Higher Town, St Martin's, and the small red-tiled stone store behind its granite end (townplace.js has the granite end, the rock and the cottage).
// Read from P54 (2016, from the air), P337 (1995, from the air) and P784 (the chimneys and the ridge from the beach), laid on the laser survey of 2023, which alone shows the buildings behind (photo-tools/house).
// W: the white house, u east along its south front from its west end, o south. T: the store, u north along the side that looks east, o east. Metres over mean sea.
// Judged: every window's size (a pixel is 25 to 30 cm here) and their bars, the door in the side of the front room, all openings behind, how the store's west side and south gable are closed. The windows of the long front are where they were in 1995; the wide one in the front room is P54's.
import { Frame } from '../parts.js';
import { coping } from '../kit.js';
import { lichen, pantiles } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { grow } from '../kit/planting.js';
import { flatRoom } from '../kit/porches.js';
import { longLight } from '../kit/roofs.js';
import { gabledBlock, gabledCross, jambStones } from '../kit/walls.js';
import { casement, sills } from '../kit/windows.js';

const W = new Frame(2929.07, -5486.69, 0.94, 0.3411), T = new Frame(2958.43, -5488.18, 0.2874, -0.9578);
const WHITE = gloss(0xf1f1ee), BLACK = gloss(0x2c2e31, 'black'), BLUE = gloss(0x3d5263, 'blue'), LIME = of('limewash', 0xeceae2), PALE = of('concrete', 0xb3ada0), CAP = of('concrete', 0x8f8a80), CLAY = of('render', 0x9a4e36);
const OLD = of('slate', 0x605a5b), OLDSLATE = { slate: [0x605a5b, 0x6a6364, 0x575153, 0x736963], growth: [0x93876a, 0x857c64], wide: 0.27, gauge: 0.18, vary: 0.16 };
const NEW = of('slate', 0x464c55), NEWSLATE = { slate: [0x464c55, 0x4d535b, 0x3f454d, 0x555a61], growth: [0x7c7c6c, 0x8a8668], wide: 0.26, gauge: 0.18, vary: 0.14 };
const MOSSY = of('slate', 0x4f4f49), MOSSYSLATE = { slate: [0x504f4b, 0x5a5852, 0x474743, 0x625f56], growth: [0x6d6c48, 0x7c7650], wide: 0.28, gauge: 0.2, vary: 0.18 };
const GRANITE = { tones: hexes([0x8f857a, 0x83796e, 0x9a8f83, 0x786f65]), look: of('coursed', 0x8a8075), mortar: of('concrete', 0xa89f92), high: [0.16, 0.36], long: [0.22, 0.7], rag: 0.04, joint: 0.03, swell: 0, rough: 0.012, split: 0.24, vary: 0.2 }, STONE = { stone: GRANITE, look: GRANITE.look, block: of('concrete', 0x968b7f) };
const slates = (kind, ridge, long, seed, all = 0.06) => ({ ...kind, grown: lichen({ ridge, all, long, seed }) }), two = (u0, u1, y0, y1, more) => casement(u0, u1, y0, y1, 2, { paint: WHITE, deep: 0.13, frame: 0.07, ...more }), one = (u0, u1, y0, y1) => casement(u0, u1, y0, y1, 'one', { paint: WHITE, deep: 0.13, frame: 0.07 });
const leaf = (u0, u1, y0, y1, paint) => ({ u0, u1, y0, y1, style: 'door', leaf: 'boards', paint, frame: paint, deep: 0.15, sill: false, step: false });

// The long white house: four small windows, a gabled room built out before it, a white stack on its west gable and a broader one on the ridge.
function house(m) {
  const front = [[1.4, 2.2], [5.0, 5.8], [9.95, 10.75], [14.0, 14.8]].map(([a, b]) => two(a, b, 32.45, 33.45)), roof = { crest: OLD, spout: BLACK, foot: 31.3 };
  gabledBlock(m, W, { ...roof, cover: OLD, u0: 0, u1: 17.2, ridge: [-2.44, 36.36], front: { o: 0, eave: [0.15, 34.36] }, back: { o: -4.8, eave: [-4.94, 34.36] }, over: [0.07, 0], barge: { look: LIME, high: 0.1 }, slates: slates(OLDSLATE, 0.3, 17, 11, 0.08), seed: 3, walls: { front: { look: LIME, holes: front }, back: { look: LIME, holes: [one(1.6, 2.3, 32.6, 33.5)] }, left: { look: LIME }, right: { look: LIME, foot: 34.0 } } });
  sills(m, W, front, LIME, 0.06);
  const wide = casement(6.85, 8.85, 32.5, 33.3, 3, { paint: WHITE, deep: 0.1, frame: 0.07 });
  gabledCross(m, W, { ...roof, cover: NEW, crest: NEW, way: 1, mid: 7.85, half: 1.35, from: -0.05, to: 1.85, top: 34.34, eave: [1.47, 33.5], over: 0.07, barge: { look: WHITE, high: 0.12 }, slates: slates(NEWSLATE, 0.1, 2, 13, 0.03), seed: 19, walls: { low: { look: LIME }, high: { look: LIME, holes: [leaf(0.55, 1.4, 31.9, 33.3, BLUE)] }, end: { look: LIME, holes: [wide] } } }); if (m.level > 1) m.box(W, 6.78, 8.92, 1.84, 1.92, 32.42, 32.5, LIME);
  for (const [a, b, top, n] of [[0.08, 0.76, 37.25, 5], [9.1, 9.95, 37.2, 8]]) laidStack(m, W, { u0: a, u1: b, o0: -2.78, o1: -2.1, y0: 35.8, y1: top }, { look: LIME }, { look: CAP, high: 0.1, over: 0.05 }, [[(a + b) / 2, -2.44, 'short']], CLAY, n);
}

// Behind it, from the survey: a flat-roofed room with a long rooflight, a slated range across its end and a mossy wing out from that.
function behind(m) {
  flatRoom(m, W, 3.9, 17.3, 4.75, 9.5, 31.3, 34.5, LIME, [two(-7.6, -6.4, 32.7, 33.8), leaf(-5.5, -4.6, 31.9, 33.95, WHITE)], [], of('concrete', 0x5d5653)); longLight(m, W, 10.3, 15.9, -6.9, -8.0, 34.56, { n: 6 });
  const roof = { spout: BLACK, foot: 31.0 };
  gabledBlock(m, W, { ...roof, cover: NEW, crest: NEW, u0: 9.7, u1: 18.1, ridge: [-11.6, 35.5], front: { o: -9.25, eave: [-9.1, 34.3] }, back: { o: -14.0, eave: [-14.15, 34.2] }, over: [0.07, 0.07], slates: slates(NEWSLATE, 0.15, 8, 17, 0.04), seed: 41, walls: { front: STONE, back: { look: GRANITE.look, holes: [two(16.3, 17.1, 32.6, 33.5)] }, left: STONE, right: { ...STONE, holes: [one(-12.0, -11.2, 32.5, 33.4)] } } });
  // the wing: old slates deep in moss, and new ones over its far half (P54)
  const wing = { ...roof, way: -1, mid: 12.8, half: 3.1, top: 35.2, eave: [3.24, 33.65], seed: 47 };
  gabledCross(m, W, { ...wing, cover: MOSSY, crest: MOSSY, from: -11.9, to: -15.2, over: 0, slates: slates(MOSSYSLATE, 0.5, 3, 23, 0.3), walls: { low: STONE, high: STONE } });
  gabledCross(m, W, { ...wing, cover: NEW, crest: NEW, from: -15.2, to: -17.8, over: 0.07, slates: slates(NEWSLATE, 0.1, 3, 29, 0.05), walls: { low: STONE, high: { ...STONE, holes: [leaf(-16.6, -15.6, 31.4, 33.3, BLUE)] }, end: { ...STONE, holes: [two(12.3, 13.3, 32.5, 33.5)] } } });
}

// The store: one low room of brown granite under clay tiles gone dull, orange in 1995, with a cement coping on its north gable.
function store(m) {
  const TILE = of('pantile', 0x745749), lay = (k, f, { u0, u1, top, foot, seed }) => pantiles(k, f, { u0, u1, top, foot, clay: [0x7d5b4d, 0x735244, 0x876657, 0x6b4c40], growth: [0x857262, 0x766556, 0x93806d], grown: lichen({ ridge: 0.35, all: 0.14, long: 8.3, seed }), under: 0x4a322b, seed });
  const south = [leaf(-3.35, -2.35, 30.75, 32.6, BLUE), one(-1.35, -0.65, 31.75, 32.45)];
  gabledBlock(m, T, { cover: TILE, crest: TILE, spout: null, lay, foot: 30.0, u0: 0, u1: 8.33, ridge: [-1.95, 34.02], front: { o: 0, eave: [0.14, 32.55] }, back: { o: -3.9, eave: [-4.04, 32.55] }, over: [0.06, 0], seed: 53, walls: { front: STONE, back: STONE, left: { ...STONE, holes: south, blocks: jambStones(south) }, right: STONE } });
  const g = T.across(8.33, 0, 1); coping(m, g, -0.02, { mid: 1.95, top: 34.1, ends: [[-0.08, 32.6], [3.98, 32.6]], up: 0.08, wide: 0.34, look: PALE });
}
export const SIGNAL_ROCK_WEST = { 233563479: built(house, behind, (m) => grow(m, 'signalrockwest')), 233563483: built(store) };
