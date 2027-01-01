// The white house under Buzza Hill, Hugh Town (OpenStreetMap 992433971 and 232919304, one house on two outlines): two gables side by side towards the old cottage across the passage, a wing across behind them, a range with
// red ridge tiles down to Monaveen's back, a low wing to the garden and a low store at the corner of the lane. Its west half was raised after August 2015: P466 (2015) and P1690 (2006) have it low, P1070 and P1185 (about 2024) as it is here.
// The roofs are the laser survey's of 2023, 0.15 m lower, held against P1070, P466 and P102; P1185 gives the blank wall on the passage with its level joint, the white pipe, the kerb of spiky grass and the white boards;
// P466 and P102 both chimneys and the red ridges; P1690 the four upper windows on the garden side.
// Judged, as no photograph shows them: every other window and door, the walls round the small yard, the low wing's and the store's fronts.
// u runs along the passage wall from its garden corner up to the lane, o out of it; heights are above mean sea level. In A the same place has u running back from the passage and o along that wall.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { cementStack, plainPot } from '../kit/chimneys.js';
import { grow } from '../kit/planting.js';
import { crest, hippedArm } from '../kit/roofs.js';
import { gabledBlock, pentBlock } from '../kit/walls.js';
import { boxSash } from '../kit/windows.js';

const N = new Frame(532.7, -436.3, -0.87, -0.493), A = N.across(0, 0, 1), FOOT = 5.7, FACE = 0.35; // the passage wall stands a little in front of the map's line: P1070, P1185 and the survey agree
const WALL = of('render', 0xf1f1ed), WHITE = gloss(0xf3f4f2), SLATE = of('slate', 0x4b4f54), RED = of('concrete', 0x6f4639), GREY = of('concrete', 0x55585b), CLAY = of('render', 0x94503a), FELT = of('concrete', 0x77797a), CEMENT = of('concrete', 0x9a958b);
const ROOF = { foot: FOOT, over: [0.06, 0.06], cover: SLATE, slates: { slate: [0x4b4f54, 0x555a5f, 0x44484d, 0x5d6165], growth: [0x77766a, 0x6c6c62], grown: lichen({ ridge: 0.2, all: 0.05, seed: 3 }), wide: 0.27, gauge: 0.19 }, crest: RED, fascia: WHITE, spout: WHITE, barge: { look: WHITE, high: 0.16 } };
const small = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: { split: [], grid: [3, 3] }, make: 'casement', paint: WHITE, frame: 0.07, deep: 0.08, sill: false, ajar: false }), plain = { look: WALL }, holed = (...holes) => ({ look: WALL, holes });
const back = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'door', leaf: 'half', paint: WHITE, step: false, deep: 0.12, sill: false });

const stack = (m, u0, u1, o0, o1, foot, top, look, pots, high) => { cementStack(m, A, u0, u1, o0, o1, { foot, band: top - 0.3, top, look, inn: 0.05, rise: 0.05 }); if (m.level > 0.5) for (let i = 0; i < pots; i++) plainPot(m, A, (u0 + u1) / 2, o0 + ((o1 - o0) * (i + 0.5)) / pots, top + 0.03, { high, look: CLAY }); };

// 992433971: the two gables, and the store on the lane
function gables(m) {
  // the half by the garden, and the one by the lane that was raised
  gabledBlock(m, A, { u0: -FACE, u1: 10.3, ridge: [2.4, 12.45], front: { o: 4.6, eave: [4.64, 11.5] }, back: { o: 0, eave: [-0.14, 10.92] }, ...ROOF, seed: 3, walls: { left: plain, right: plain, front: plain,
    back: holed(small(2.0, 2.75, 9.35, 10.35), small(4.5, 5.2, 9.35, 10.35), small(5.85, 6.6, 9.35, 10.35), small(8.1, 8.85, 9.5, 10.4), boxSash(1.9, 2.85, 6.95, 8.05), back(4.4, 5.25, 6.55, 8.55), boxSash(6.1, 7.05, 6.95, 8.05)) } });
  gabledBlock(m, A, { u0: -FACE, u1: 6.2, ridge: [7.1, 12.8], front: { o: 10.34, eave: [10.48, 11.1] }, back: { o: 4.6, eave: [4.56, 11.45] }, ...ROOF, crest: GREY, seed: 7, walls: { left: plain, right: plain, front: holed(boxSash(3.9, 4.8, 9.3, 10.5)) } });
  pentBlock(m, N, { u0: 10.4, u1: 13.3, high: [-5.0, 9.6], low: [-1.3, 8.7], foot: FOOT, cover: FELT, verge: WHITE, deep: 0.16, seed: 19, walls: { front: holed(back(11.4, 12.25, 6.1, 8.1)), back: plain, left: plain, right: plain } });
  stack(m, 10.0, 10.75, 1.75, 3.05, 10.4, 12.95, WALL, 4, 0.45); // broad and white, with red pots; the other bare, over the passage
  stack(m, 0.0, 0.65, 1.8, 2.8, 11.6, 13.02, CEMENT, 2, 0.45);
  if (m.level > 1) { m.box(N, 0, 10.34, FACE, FACE + 0.006, 10.56, 10.585, of('render', 0xd6d6d1)); m.pipe(N, 0.22, FACE, 6.3, 10.9, WHITE); m.pipe(A.back(0, 0), -7.75, 0, 6.6, 10.8, WHITE); }
}

// 232919304: what lies behind them
function ranges(m) {
  // the wing across behind them, its end to the lane
  gabledBlock(m, N, { u0: 4.6, u1: 11.45, ridge: [-7, 11.95], front: { o: -5.6, eave: [-5.48, 11.3] }, back: { o: -8.9, eave: [-9.04, 10.98] }, ...ROOF, crest: GREY, seed: 11, walls: { front: plain, back: holed(boxSash(9.3, 10.3, 9.1, 10.3)), right: holed(boxSash(-7.65, -6.75, 9.1, 10.3), boxSash(-7.65, -6.75, 6.9, 8.1)) } });
  // the roof that ties them together, hipped towards the lane, its ridge along the passage wall
  hippedArm(m, N, { u0: 2.4, u1: 7.6, ridge: [-8, 12.47], front: [-5.9, 11.3], back: [-10.1, 11.2], hip: { right: 1.9 }, slates: ROOF.slates, cover: SLATE, tones: [0x3c4045, 0x46494d], spout: WHITE, seed: 21 }); crest(m, N, [2.4, -8, 12.5], [5.7, -8, 12.5], RED, 0.1);
  m.wall(N.back(0, 0), { u0: -7.5, u1: -4.0, o: 9.98, y0: FOOT, top: [[-7.5, 11.2], [-4.0, 11.2]], look: WALL }); m.wall(N.across(7.5, 0, 1), { u0: 8.8, u1: 9.98, y0: FOOT, top: [[8.8, 11.2], [9.98, 11.2]], look: WALL });
  // the small gabled range that runs back to Monaveen, and the long low slope beside it
  gabledBlock(m, A, { u0: 10.3, u1: 14.8, ridge: [5.7, 12.42], front: { o: 7.3, eave: [7.4, 11.26] }, back: { o: 4.1, eave: [4.0, 11.26] }, ...ROOF, seed: 13, walls: { left: plain, right: plain, front: plain, back: holed(boxSash(11.4, 12.3, 9.2, 10.4), back(12.9, 13.75, 6.6, 8.6)) } });
  pentBlock(m, A, { u0: 10.4, u1: 14.6, high: [7.25, 11.2], low: [11, 10.72], foot: FOOT, cover: SLATE, verge: WHITE, deep: 0.2, over: [0.08, 0.08, 0, 0.15], seed: 15, walls: { front: holed(boxSash(11.9, 12.9, 9.1, 10.2)), left: plain, right: plain } });
  // the low wing to the garden
  pentBlock(m, A, { u0: 7.9, u1: 15.7, high: [1.45, 9.6], low: [-1.6, 8.55], foot: FOOT, cover: FELT, verge: WHITE, deep: 0.16, seed: 17, walls: { front: plain, back: holed(boxSash(9.3, 10.3, 7.0, 8.1), boxSash(12.2, 13.2, 7.0, 8.1)), left: plain, right: plain } });
}

// Along the passage: a kerb of stone with spiky grass behind it, and white boards across its far end
function passage(m) {
  const STONE = of('coursed', 0x9a9284), P = N.at(-2.4, 0.35, 0), Q = N.at(-2.4, 2.15, 0), g = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), y = [7.95, 7.74, 7.53, 7.32, 7.11, 6.9, 6.69];
  m.box(N, 6.2, 9.9, FACE + 0.3, FACE + 0.44, 5.7, 6.42, STONE, { back: true }); for (const u of [6.2, 9.9]) m.box(N, u - 0.08, u + 0.08, FACE, FACE + 0.44, 5.7, 6.42, STONE, { back: true }); m.box(N, 6.2, 9.9, FACE, FACE + 0.32, 5.7, 6.34, of('concrete', 0x5f5242));
  for (const v of y) m.box(g, 0, 1.8, -0.02, 0.005, v - 0.17, v, WHITE, { under: true, back: true }); for (const u of [0.06, 0.95, 1.74]) m.box(g, u - 0.045, u + 0.045, -0.11, -0.02, 6.3, 8.05, WHITE, { back: true });
  if (m.level > 1) grow(m, 'buzzatwingables');
}

export const BUZZA_TWIN_GABLES = { 992433971: built(gables, passage), 232919304: built(ranges) };
