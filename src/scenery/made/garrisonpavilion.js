// The Pavilion on the Garrison, St Mary's: the boarded hut beside the field where the smallest football league in the world is played.
// Read from P1607 (2024, from the track to the north-east), solved with P1685 and the laser survey; u runs along the front from its south end, o out to the east. Heights are metres over mean sea level.
// Judged: the back and the south end, seen in no photograph; the goal's far post; what the dark board over the doors and the posters say cannot be read, so no words are on them.
import { Frame } from '../parts.js';
import { block, chance, gutter, pipe, timber } from '../kit.js';
import { built, gloss, of } from '../kit/basics.js';
import { boardedBarn } from '../kit/walls.js';
import { plankDoors } from '../kit/windows.js';
import { lichenSpots } from '../kit/round.js';
import { bowedIronSign } from '../kit/lettering.js';
import { leaningGoal } from '../kit/furniture.js';
import { plant } from '../garden.js';
import OWN from './own.gen.js';

const F = new Frame(-182.957, -379.461, 0.3157, -0.9489), LONG = 10.29, FOOT = 40.1, TONES = [0x888376, 0x7d786c, 0x928d80, 0x757065, 0x837f72], SHEET = of('concrete', 0xb3b3aa), PALE = timber(F, 0xb3afa2, 'y', 0.3), BOARD = timber(F, 0xb6b2a5, 'u', 0.7), BARGE = timber(F, 0x74726a, 'o', 0.2), IRON = gloss(0x1f2022, 'black'), WHITE = gloss(0xe6e6e0);
const DOOR = { u0: 1.2, u1: 2.15, y0: 40.25, y1: 42.03 }, PAIR = { u0: 5.45, u1: 6.85, y0: 40.28, y1: 42.03 }, bare = (h) => ({ ...h, style: null, deep: 0.08, sill: false });

function hut(m) {
  const fine = m.level > 1, near = m.level > 2;
  boardedBarn(m, F, { u0: 0, u1: LONG, ridge: [-2.6, 43.14], front: { o: 0, eave: [0.2, 42.32] }, back: { o: -5.05, eave: [-5.22, 42.33] }, foot: FOOT - 0.3, cover: { sheet: SHEET, waves: { pitch: 0.146, deep: 0.045, vary: 0.12, grown: { color: of('concrete', 0xa98a3c).color, from: 0.95, all: 0.05 } } }, tones: TONES, look: of('render', 0x7a7468), wide: 0.1075, lapped: { shade: 0.42, out: 0.03 }, verge: BARGE, cap: SHEET, over: 0.12, walls: { front: { holes: m.level > 1 ? [bare(DOOR), bare(PAIR)] : [] } }, seed: 4 });
  plankDoors(m, F, { ...DOOR, tones: TONES, trim: { w: 0.07, look: of('boards', 0x98948a) }, pull: [1.42, 41.15], hinges: [40.6, 41.7], seed: 2 }); plankDoors(m, F, { ...PAIR, leaves: [6.2], tones: [0x8a8478, 0x7f796e, 0x958f82], trim: { w: 0.07, look: of('boards', 0x98948a) }, bolt: [6.1, 6.55, 41.2], hinges: [40.55, 41.75], seed: 7 });
  if (!fine) return;
  block(m, F, -0.1, LONG + 0.1, 0.06, 0.1, 42.07, 42.19, BOARD); gutter(m, F, -0.12, LONG + 0.12, 0.13, 42.24, IRON); pipe(m, F, 10.07, 0.02, FOOT, 42.2, IRON, 0.2); // fascia, gutter, downpipe
  for (const [u0, u1] of [[LONG - 0.09, LONG + 0.03], [-0.03, 0.09]]) block(m, F, u0, u1, 0, 0.065, FOOT, 42.07, PALE);
  // what hangs on the front: a white notice board, a dark name board, two small boxes, a poster on the left leaf
  block(m, F, 0.15, 0.9, 0.04, 0.075, 41.2, 41.93, WHITE); if (near) for (const [a, b, p, q, c] of [[0.2, 0.5, 41.45, 41.88, 0xcfd6d8], [0.54, 0.85, 41.5, 41.85, 0xd9d3bd], [0.24, 0.48, 41.24, 41.4, 0xb9c6b4]]) m.flat(F, [[a, 0.078, p], [b, 0.078, p], [b, 0.078, q], [a, 0.078, q]], [0, 1, 0], of('concrete', c));
  block(m, F, 2.95, 4.5, 0.04, 0.07, 41.76, 42.0, of('boards', 0x3a3733)); block(m, F, 5.18, 5.29, 0.04, 0.1, 41.4, 41.56, gloss(0x54575a, 'grey')); block(m, F, 5.19, 5.27, 0.04, 0.09, 41.2, 41.3, WHITE);
  const sheet = (a, b, p, q, c, o = -0.058) => m.flat(F, [[a, o, p], [b, o, p], [b, o, q], [a, o, q]], [0, 1, 0], of('concrete', c)); sheet(5.6, 6.14, 41.37, 41.76, 0xdfe6e6); sheet(5.6, 6.14, 41.37, 41.655, 0xb8312c, -0.056); sheet(5.6, 6.14, 41.405, 41.61, 0xe0b62c, -0.054);
  if (near) { for (const [a, b, o] of [[3.0, 5.05, 0.16], [9.05, 9.5, 0.14]]) block(m, F, a, b, o - 0.03, o + 0.02, FOOT - 0.02, FOOT + 0.14, { ...timber(F, 0xc9c6bb, 'u', a) }); m.flat(F, [[5.4, 0.02, 40.27], [6.9, 0.02, 40.25], [6.86, 0.3, 40.13], [5.46, 0.26, 40.17]], [0, 0.2, 1], timber(F, 0xb5b0a2, 'u', 3)); m.flat(F, [[5.46, 0.26, 40.08], [6.86, 0.3, 40.06], [6.86, 0.3, 40.13], [5.46, 0.26, 40.17]], [0, 1, 0], timber(F, 0x8b877b, 'u', 3)); const hose = [[9.55, 0.06, 40.62], [9.6, 0.09, 40.3], [9.68, 0.2, FOOT + 0.02], [9.95, 0.32, FOOT + 0.015], [10.25, 0.25, FOOT + 0.02]]; for (let i = 1; i < hose.length; i++) m.mesh.bar(F.at(...hose[i - 1]), F.at(...hose[i]), 0.01, gloss(0x3f7a48), 8); }
}
function sign(m) {
  bowedIronSign(m, F, { o: 0.07, bar: 0.016, bows: [[[7.25, 41.79], [8.5, 42.05], [9.97, 41.76]], [[7.25, 41.53], [8.6, 41.8], [9.97, 41.5]], [[7.2, 41.34], [8.62, 41.66], [9.99, 41.31]]], discs: [[7.48, 41.77, 0.12], [9.76, 41.72, 0.125]],
    rows: [{ on: 1, high: 0.215, words: [['GARRISON', 7.72, 8.9], ['FIELD', 9.0, 9.56]] }, { on: 2, high: 0.09, words: [['HOME', 7.35, 7.58], ['OF', 7.64, 7.74], ['THE', 7.8, 7.96], ['SMALLEST', 8.02, 8.38], ['FOOTBALL', 8.44, 8.82], ['LEAGUE', 8.89, 9.2], ['IN', 9.28, 9.36], ['THE', 9.43, 9.56], ['WORLD', 9.62, 9.9]] }] });
}
const N = F.across(LONG, 0, 1), s = Math.sign((N.at(1, 0, 0)[0] - N.at(0, 0, 0)[0]) * F.n[0] + (N.at(1, 0, 0)[2] - N.at(0, 0, 0)[2]) * F.n[1]);
const gold = (m) => lichenSpots(m, N, { o: 0.136, tones: [0xb08a34, 0xc39b3f, 0x957632, 0x8b8455], spots: Array.from({ length: 70 }, (_, i) => { const t = chance(i * 3.1), o = 0.15 - 2.7 * t; return [s * o, 42.345 + 0.293 * (0.2 - o) - 0.005 - 0.06 * chance(i * 5.7) ** 1.6, 0.014 + 0.03 * chance(i * 7.3)]; }) }); // lichen along the sheets' edge over the north gable
const goal = (m) => leaningGoal(m, N, { u0: s * -0.83, u1: s * -3.85, foot: FOOT, head: 41.69, out: 0.6, r: 0.034, stays: [[s * -1.04, 41.62, s * -1.85, 40.65]] });
const garden = (m) => { const all = OWN.gardens.garrisonpavilion ?? []; plant(m.mesh, m.level > 1 ? all : all.filter((g) => g[4] > 4.6), m.level > 2 ? 3 : m.level > 0.9 ? 1.5 : 0); }; // only the trees from further off
export const GARRISON_PAVILION = { 233008129: built(hut, sign, gold, goal, garden) };
