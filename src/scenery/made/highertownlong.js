// The long house at the top of Higher Town, St Martin's, across the lane from Carron Farm: two cottages under slates with four windows over four, a small gabled porch, and a low wing with long windows running on to the east.
// Read from P54 (2016), P224, P784 and P830, solved together with the laser survey (photo-tools/house). All of them stand 60 m off or more.
// T, the tall part: u along its front from the west corner, o out (south-east). W, the low wing, turned a little from it. Metres over mean sea.
// Judged: the backs, the windows' bars (only their white frames can be made out), the doors, what the porch hides.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { grow } from '../kit/planting.js';
import { gabledBlock, gabledCross } from '../kit/walls.js';
import { casement, boxSash, sills } from '../kit/windows.js';
import { roughWall } from '../kit/yardwalls.js';

const T = new Frame(2928.68, -5424.81, 0.8625, -0.506), W = new Frame(2941.83, -5433.91, 0.7156, -0.6985), L = 15.63, J = 8.85;
const WHITE = gloss(0xf1f1ee), DARK = gloss(0x35302c, 'brown'), SPOUT = gloss(0x3a3b3c, 'black'), PALE = of('concrete', 0xc9c2b2), CEMENT = of('render', 0x716d65), CAP = of('concrete', 0xa8a090), CLAY = of('render', 0xb98a62), BRICK = of('concrete', 0x6d5148);
const STONE = { tones: hexes([0x766d64, 0x6c635b, 0x81776e, 0x625a52, 0x786e64, 0x867e74]), look: of('coursed', 0x736a61), mortar: of('concrete', 0x665f57), high: [0.2, 0.42], long: [0.28, 0.9], rag: 0.04, joint: 0.014, swell: 0.014, rough: 0.012, split: 0.22, vary: 0.2 };
const PALEWALL = { ...STONE, tones: hexes([0xb0a38d, 0xa59781, 0xbaae9a, 0x9a8c77]), look: of('coursed', 0xac9e8a), mortar: of('concrete', 0x9d907e) };
const FRONT = { stone: STONE, look: STONE.look, hewn: { tones: STONE.tones, mortar: STONE.mortar, high: [0.22, 0.42], long: [1.0, 2.5], slips: 0.5, joint: 0.014, pale: 0.16, cell: 0.14 } }, LONG = { stone: PALEWALL, look: PALEWALL.look, hewn: { tones: PALEWALL.tones, mortar: PALEWALL.mortar, high: [0.2, 0.36], long: [1.0, 2.4], slips: 0.5, joint: 0.014, pale: 0.16, cell: 0.14 } };
const COVER = of('slate', 0x50525a), SLATE = { slate: [0x50525a, 0x585a61, 0x484a52, 0x5f6167], growth: [0x7c7560, 0x8a7d58, 0x6e6c62], wide: 0.27, gauge: 0.2, vary: 0.14 }, CREST = of('concrete', 0x8c8578);
const WORN = of('slate', 0x8d8073), WORNSLATE = { slate: [0x8d8073, 0x82766b, 0x978a7b, 0x7b7168], growth: [0xa08f62, 0xab9a72, 0x94886c], wide: 0.3, gauge: 0.22, vary: 0.16 };
const sash = (c, y0, y1) => boxSash(c - 0.48, c + 0.48, y0, y1, 2, { paint: WHITE, deep: 0.14 }), leaf = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'door', leaf: 'boards', paint: DARK, frame: DARK, deep: 0.2, sill: false, step: false });

function tall(m) {
  const roof = { cover: COVER, crest: CREST, spout: SPOUT, foot: 24.3, barge: { look: of('concrete', 0x5f5c57), high: 0.12 } }, back = { look: CEMENT };
  const west = [sash(2.25, 28.1, 29.05), sash(6.4, 28.1, 29.05), sash(2.25, 25.95, 27.2), sash(6.4, 25.95, 27.25)], east = [sash(10.4, 28.1, 29.05), sash(14.2, 28.1, 29.05), sash(10.4, 26.1, 27.4), sash(14.2, 26.15, 27.4)];
  gabledBlock(m, T, { ...roof, u0: 0, u1: J, ridge: [-2.24, 31.08], front: { o: 0, eave: [0.15, 29.2] }, back: { o: -6.3, eave: [-6.44, 29.62] }, slates: { ...SLATE, grown: lichen({ ridge: 0.5, all: 0.06, long: J, seed: 3 }) }, over: [0.07, 0], seed: 5, walls: { front: { ...FRONT, holes: [...west, leaf(3.55, 4.45, 25.0, 26.9)] }, back: { ...back, foot: 25.5 }, left: { look: CEMENT } } });
  gabledBlock(m, T, { ...roof, u0: J, u1: L, ridge: [-3.04, 31.76], front: { o: 0, eave: [0.15, 29.2] }, back: { o: -6.3, eave: [-6.44, 29.62] }, slates: { ...SLATE, grown: lichen({ ridge: 0.4, all: 0.05, long: L - J, seed: 6 }) }, over: [0.03, 0.07], seed: 15, walls: { front: { ...FRONT, holes: [...east, leaf(11.95, 12.8, 25.55, 27.4)] }, back: { ...back, foot: 25.5 }, left: { look: CEMENT, foot: 29.3 }, right: { look: CEMENT } } });
  sills(m, T, [...west, ...east], PALE, 0.09); if (m.level > 1) m.box(T, 11.8, 12.95, 0, 0.35, 25.2, 25.5, PALE, { under: true });
  // the porch, its ridge running out from the wall, white round its doorway
  const roofing = { cover: COVER, slates: { ...SLATE, grown: lichen({ ridge: 0.2, all: 0.1, seed: 2 }) }, crest: CREST, spout: SPOUT }, GREYED = { look: of('render', 0x6f665c) };
  gabledCross(m, T, { ...roofing, way: 1, mid: 4.0, half: 0.8, from: -0.05, to: 1.0, top: 27.45, eave: [0.92, 26.74], foot: 24.3, over: 0.1, barge: { look: WHITE, high: 0.12 }, seed: 25, walls: { low: { ...GREYED, holes: [{ u0: 0.25, u1: 0.63, y0: 26.33, y1: 26.66, style: 'one', paint: WHITE, frame: 0.05, deep: 0.05, sill: false }] }, high: GREYED, end: { ...GREYED, holes: [{ u0: 3.55, u1: 4.45, y0: 24.9, y1: 26.8, style: null, deep: 0.1, sill: false }] } } });
  if (m.level > 1) for (const [a, b, y, z] of [[3.47, 3.55, 24.9, 26.88], [4.45, 4.53, 24.9, 26.88], [3.55, 4.45, 26.8, 26.88]]) m.box(T, a, b, 0.96, 1.025, y, z, WHITE, { under: true }); m.flat(T, [[3.25, 0, 24.95], [4.75, 0, 24.95], [4.75, 1.02, 24.95], [3.25, 1.02, 24.95]], [0, 0, 1], PALE);
  // the chimneys, one at each end and one where the two roofs meet
  for (const [a, b, o, y, top, look, n] of [[0.03, 0.75, -2.24, 30.2, 31.85, BRICK, 31], [J - 0.15, J + 0.62, -2.9, 30.6, 32.35, CEMENT, 34], [L - 0.78, L - 0.04, -3.04, 30.9, 32.25, CEMENT, 37]]) laidStack(m, T, { u0: a, u1: b, o0: o - 0.45, o1: o + 0.45, y0: y, y1: top }, { look }, { look: CAP, high: 0.14, over: 0.08 }, [[(a + b) / 2, o, 'red']], CLAY, n);
}

function low(m) {
  const roof = { crest: CREST, spout: SPOUT, foot: 25.9, ridge: [-2.23, 30.83], front: { o: 0, eave: [0.14, 29.22] }, back: { o: -4.4, eave: [-4.53, 29.5] }, barge: { look: of('concrete', 0x77716a), high: 0.12 } }, wide = (u0, u1, n) => casement(u0, u1, 27.72, 28.95, n, { paint: WHITE, deep: 0.07, frame: 0.1 });
  const first = [leaf(0.55, 1.35, 26.85, 28.9), wide(2.2, 4.6, 3)], rest = [wide(5.35, 7.95, 4), wide(8.9, 11.7, 4)];
  gabledBlock(m, W, { ...roof, u0: 0, u1: 5.05, cover: COVER, slates: { ...SLATE, grown: lichen({ ridge: 0.3, all: 0.05, seed: 8 }) }, over: [0.03, 0], seed: 45, walls: { front: { ...LONG, holes: first }, back: { look: CEMENT, foot: 27 }, left: { look: CEMENT } } });
  gabledBlock(m, W, { ...roof, u0: 5.05, u1: 13.37, cover: WORN, slates: { ...WORNSLATE, grown: lichen({ ridge: 0.4, all: 0.2, long: 8, seed: 9 }) }, over: [0, 0.08], seed: 55, walls: { front: { ...LONG, holes: rest }, back: { look: CEMENT, foot: 27 }, right: { look: PALEWALL.look } } });
  sills(m, W, [first[1], ...rest], PALE, 0.09); if (m.level > 0.5) roughWall(m, W, [[7.6, 3.4, 25.3, 26.4], [13.2, 3.1, 25.5, 26.5]], { thick: 0.35, how: PALEWALL, seed: 7 });
}
export const HIGHER_TOWN_LONG = { 233939248: built(tall, low, (m) => grow(m, 'highertownlong')) };
