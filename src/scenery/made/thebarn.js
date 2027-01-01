// The Barn, St Mary's (P1477, its camera solved with the house within about 2 pixels): a long low barn of very old granite, gable on to its lawn, with one white window, a row of nest holes under the roof, a big clipped
// shrub at its corner and a bank of lilies, palms and daisies behind a little stone wall.
// Judged: the whole back and the far end, which no photograph shows, the slates (only the edge of the roof is seen), what stands in the deep doorway, and the front behind the shrub.
// u runs along the front from its west end, o out to the south; heights are above mean sea level.
import { plant } from '../garden.js';
import { tub } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { nestBox, pipeRun, wire } from '../kit/fittings.js';
import { bowBench } from '../kit/furniture.js';
import { flatRing } from '../kit/ground.js';
import { forkedPalm, grow, youngPalm } from '../kit/planting.js';
import { bargeLine, crest, slatePitch } from '../kit/roofs.js';
import { lichenPatches, limeFlakes, tracedWall } from '../kit/walls.js';
import { boxSash } from '../kit/windows.js';
import { dryWall } from '../kit/yardwalls.js';
import { oldwall } from '../hewn.js';

const G = new Frame(785.91, -502.74, 0.9401, -0.341), L = 10.83, W = 5.42, MID = -2.73, RIDGE = 25.51, FRONT = [0.07, 23.98], BACK = [-5.53, 23.83], FOOT = 21.2, EAST = 0.07, WEST = -0.11;
const WHITE = gloss(0xf1f2f0), STONES = { tones: hexes([0x9b9486, 0x8f8a7c, 0xa49a84, 0x857c69, 0x989078, 0xa8a395]), mortar: of('concrete', 0xa5a298) }, RUBBLE = { ...STONES, tones: hexes([0x9a8f7c, 0x8a7f6d, 0xa79c88, 0x7d7362, 0x94876f]), mortar: of('concrete', 0x9a9384), cell: 0.1, pale: 0.3 };
const SLATE = { slate: [0x4a4c4e, 0x525455, 0x434547, 0x595a58], growth: [0x8a7a4c, 0x7c7454, 0x95875a, 0x6f6c56] }, CONCRETE = of('concrete', 0x8e8d88), POTS = gloss(0x1e1f21, 'black', 120), POLE = gloss(0xa9abaa, 'grey'), LINE = gloss(0x1f9a8e), DARKDOOR = gloss(0x3a322b, 'brown');
const slope = ([o, y]) => (p) => RIDGE + ((y - RIDGE) * (p - MID)) / (o - MID), south = slope(FRONT), north = slope(BACK), UNDER = 0.05;

// The big stones of the gable, left to right as one faces it: [from, to, foot, head, colour]
const TRACED = [[2.66, 2.97, 24.89, 25.13, 0x7b7f6b], [2.81, 3.44, 24.57, 24.98, 0x989383], [2.54, 2.79, 24.57, 24.84, 0x9f9b8d], [1.83, 2.53, 24.62, 25.01, 0x8e8770], [3.41, 3.78, 24.23, 24.62, 0xa09a80], [3.21, 3.38, 24.35, 24.56, 0x9d9a82], [3.06, 3.19, 24.37, 24.56, 0x908c71], [2.52, 3, 24.36, 24.56, 0x9b967a],
  [1.94, 2.48, 24.35, 24.58, 0x928c6a], [1.5, 1.91, 24.29, 24.52, 0x928a6f], [2.87, 3.41, 23.99, 24.27, 0x988866], [2.19, 2.84, 24.01, 24.33, 0x988d72], [1.52, 1.97, 24.02, 24.27, 0x989387], [3.79, 4, 24.23, 24.45, 0x989587], [4.16, 4.75, 23.79, 24.13, 0xa09575], [3.64, 4.12, 23.99, 24.21, 0xa09a8c], [2.34, 3.61, 23.59, 23.97, 0x93876d],
  [1.72, 2.32, 23.63, 23.99, 0x9d8d68], [1.19, 1.7, 23.68, 24.01, 0x9f9a87], [3.62, 3.78, 23.57, 23.79, 0xa29b84], [3.66, 3.94, 23.28, 23.48, 0x9d8e6d], [3.35, 3.94, 22.88, 23.25, 0x5f5e57], [3.96, 4.17, 22.88, 23.23, 0xa6a493], [4.18, 4.94, 22.93, 23.44, 0x8d8b79], [4.95, 5.38, 22.99, 23.41, 0x857d69], [4.41, 4.94, 22.51, 22.91, 0x999485],
  [3.74, 4.38, 22.49, 22.83, 0x988d70], [3.35, 3.72, 22.49, 22.85, 0xa39d8a], [4.96, 5.34, 22.51, 22.97, 0x928a72], [1.97, 2.47, 22.96, 23.33, 0xafaba0], [1.53, 1.94, 22.94, 23.32, 0x9b9384], [2.21, 2.47, 23.35, 23.58, 0xa19a7a], [1.62, 2.19, 23.34, 23.61, 0x9d9472], [2.22, 2.47, 22.54, 22.94, 0xaea99e], [1.81, 2.19, 22.63, 22.94, 0x959072],
  [2.58, 2.97, 22.2, 22.44, 0x927e5b], [2.99, 3.31, 22.18, 22.44, 0x928c79], [1.97, 2.53, 22.22, 22.44, 0x858561]];

function walls(m) {
  const E = G.across(L, 0, 1), Q = G.across(0, 0, -1), B = G.back(0, 0), fine = m.level > 1, near = m.level > 2, gable = [[0, south(0) - UNDER], [-MID, RIDGE - UNDER], [W, north(-W) - UNDER]];
  const pane = boxSash(2.5, 3.32, 22.48, 23.53, 1, { deep: 0.04, frame: 0.13 });
  tracedWall(m, E, { u0: 0, u1: W, y0: FOOT, top: gable, holes: [pane] }, TRACED, { ...STONES, high: [0.1, 0.22], seed: 5 });
  if (fine) m.box(E, 2.46, 3.36, -0.03, 0.06, 22.43, 22.485, WHITE, { under: true });
  if (near) { // black lichen on the two dark stones, lime left from some older coat near the eave
    const BLACK = hexes([0x45454a, 0x4e4d4e, 0x3c3c40]), LIME = hexes([0xc9c8c2, 0xd2d1cb, 0xbdbbb3]);
    lichenPatches(m, E, { u0: 2.55, u1: 3.15, o: 0.024, y0: 23.62, y1: 23.94, n: 70, size: [0.02, 0.07], tones: BLACK, seed: 3 }); lichenPatches(m, E, { u0: 3.37, u1: 3.92, o: 0.024, y0: 22.9, y1: 23.23, n: 46, size: [0.02, 0.06], tones: BLACK, seed: 7 }); lichenPatches(m, E, { u0: 1.17, u1: 1.5, o: 0.022, y0: 23.98, y1: 24.3, n: 22, size: [0.02, 0.06], tones: LIME, seed: 9 });
  }
  nestBox(m, E, 3.92, 5.06, 23.46, 23.7, { n: 6, out: 0.2 });
  // the front: a small window, a deep doorway with a pier of its own stone beside it
  const small = boxSash(1.5, 2.25, 22.6, 23.35, 1, { deep: 0.1, frame: 0.08 }), deep = [5.55, 6.75, 21.8, 23.62], top = [[0, south(0) - UNDER], [L, south(0) - UNDER]], gap = { u0: deep[0], u1: deep[1], y0: deep[2], y1: deep[3], style: 'door', leaf: 'plank', deep: 0.5, paint: DARKDOOR, sill: false, step: false };
  oldwall(m, G, { u0: 0, u1: L, y0: FOOT, top, holes: [small, gap] }, { ...RUBBLE, seed: 11, fit: true }); if (fine) m.box(G, 1.44, 2.31, -0.03, 0.06, 22.54, 22.6, WHITE, { under: true });
  if (near) limeFlakes(m, G, { u0: 6.9, u1: L - 0.1, o: 0.022, y0: 22.7, y1: 23.85, many: 420, patches: 9, seed: 4 });
  // not in any photograph: the back, dug into the bank, and the far end
  oldwall(m, B, { u0: -L, u1: 0, o: W, y0: FOOT + 0.6, top: [[-L, north(-W) - UNDER], [0, north(-W) - UNDER]] }, { ...RUBBLE, seed: 17, cell: 0.14 }); oldwall(m, Q, { u0: -W, u1: 0, y0: FOOT, top: [[-W, north(-W) - UNDER], [MID, RIDGE - UNDER], [0, south(0) - UNDER]] }, { ...RUBBLE, seed: 23, cell: 0.14 });
}

function roof(m) {
  const a = WEST, b = L + EAST, fine = m.level > 1, E = G.across(L, 0, 1), Q = G.across(0, 0, -1), grown = lichen({ ridge: 0.35, all: 0.1, long: L, seed: 3 });
  slatePitch(m, G, { u0: a, u1: b, top: [MID, RIDGE], foot: FRONT, kind: SLATE, grown, seed: 2, fascia: WHITE, spout: WHITE, high: 0.17 }); slatePitch(m, G, { u0: a, u1: b, top: [MID, RIDGE], foot: BACK, kind: SLATE, grown, seed: 6, fascia: WHITE, spout: WHITE, high: 0.17 });
  if (fine) crest(m, G, [a, MID, RIDGE + 0.02], [b, MID, RIDGE + 0.02], of('concrete', 0x5d5c58), 0.09);
  const line = [[-FRONT[0], FRONT[1]], [-MID, RIDGE], [-BACK[0], BACK[1]]].map(([u, y]) => [u, y - 0.015]); if (m.level > 0.5) { bargeLine(m, E, line, EAST + 0.01, 0.23, WHITE); bargeLine(m, Q, line.map(([u, y]) => [-u, y]).reverse(), -WEST + 0.01, 0.23, WHITE); }
  if (!fine) return;
  for (const u of [L - 0.1, 0.12]) m.pipe(G, u, 0, 21.8, 23.85, WHITE);
  // the aerial's pole on the gable, a loop of cable, its little box, and a wire that goes off over the lawn
  m.box(E, 2.57, 2.64, 0, 0.12, 24.86, 24.94, POLE, { under: true }); m.box(E, 2.57, 2.64, 0, 0.12, 25.1, 25.16, POLE, { under: true }); pipeRun(m, E, [[2.6, 0.12, 24.84], [2.58, 0.12, 27.1]], POLE, 0.017); m.box(E, 2.4, 2.48, 0.08, 0.13, 25.13, 25.2, POLE, { under: true });
  wire(m, E, [[2.48, 0.1, 25.45], [2.62, 0.1, 25.3], [2.8, 0.1, 25.22], [3.0, 0.1, 25.24], [3.12, 0.1, 25.33]], gloss(0x2a2a2c, 'black'), 0.005); wire(m, E, [[2.58, 0.12, 25.43], [1.2, 1.2, 25.72], [-3.5, 5.0, 26.9]], gloss(0x3a3a3c, 'black'), 0.005);
  wire(m, G, [[L, -W + 0.05, 23.7], [12.6, -5.85, 23.63], [14.6, -6.25, 23.72], [18.2, -7.0, 24.1]], LINE, 0.006); m.mesh.bar(G.at(18.2, -7.0, 21.2), G.at(18.2, -7.0, 24.2), 0.035, POLE, 7);
}

function garden(m) {
  const fine = m.level > 1, BLEACHED = [0x8f8a80, 0x9b958a, 0x837e74].map((h) => of('boards', h));
  // the yard before the front, its raised bed, two white tubs
  if (m.level > 0.5) { flatRing(m, G, [[0.2, 0], [10.1, 0], [10.25, 0.9], [9.8, 2.4], [0.2, 2.4]], 21.93, CONCRETE); m.box(G, 2.5, 4.7, 0, 0.95, 21.5, 22.3, of('concrete', 0x5f5a50), { back: true }); }
  if (fine) { for (const [u, o, r, h] of [[8.6, 0.67, 0.19, 0.44], [9.95, 0.52, 0.16, 0.42]]) { const [x, , z] = G.at(u, o, 0); m.mesh.lathe({ x, z, sides: 14, rings: [[r * 0.93, 21.93], [r, 21.93 + h - 0.05], [r * 1.06, 21.93 + h - 0.04], [r * 1.06, 21.93 + h], [r * 0.9, 21.93 + h], [0.001, 21.93 + h - 0.06]], ...WHITE }); } }
  // against the gable: black tubs and a clay pot, stones along the edge of the grass
  if (fine) { for (const [u, o, s, look] of [[11.95, -2.3, 0.42, POTS], [11.85, -2.75, 0.34, POTS], [12.0, -1.95, 0.3, POTS], [11.7, -1.45, 0.3, of('concrete', 0x8a5138)], [11.55, -4.6, 0.36, POTS]]) tub(m, G, u, o, 21.82, s, look); dryWall(m, G, [[12.3, -1.2, 21.65, 21.9], [12.45, -2.2, 21.65, 21.92], [12.35, -3.3, 21.68, 21.94]], -1, 4, 0.24); }
  // the bank: a low wall of boulders before it, rocks among the flowers, an old dry wall behind with a bench below it
  dryWall(m, G, [[L + 0.1, -5.05, 21.95, 22.55], [11.75, -5.1, 21.95, 22.36], [12.7, -5.5, 21.9, 22.36], [13.5, -6.15, 21.9, 22.34], [14.6, -6.3, 21.8, 22.2]], -1, 21, 0.36);
  for (const [a, b, c, d, y, s] of [[12.0, -7.3, 12.7, -7.25, 22.95, 1], [12.95, -7.05, 13.4, -7.1, 22.8, 2], [13.6, -7.8, 14.2, -7.7, 22.9, 3]]) dryWall(m, G, [[a, b, y - 0.5, y], [c, d, y - 0.5, y]], -1, 30 + s, 0.34);
  dryWall(m, G, [[4.6, -9.4, 23.5, 24.85], [7.4, -9.7, 23.4, 24.95], [9.6, -10.95, 23.3, 24.7], [12.4, -12.2, 23.0, 24.5]], -1, 41, 0.36); bowBench(m, G, 8.5, 9.75, -10.6, 23.55, BLEACHED);
  const palm = { r: 0.085, kind: 'darkcrown', plume: 0.55 };
  forkedPalm(m, G, { ...palm, at: [9.59, -10.41], foot: 23.5, fork: 25.1, heads: [[9.2, -10.15, 26.1, 1.9], [9.78, -10.55, 25.85, 1.35]], plumes: [[9.62, -10.2, 26.25], [9.72, -10.3, 25.85]] });
  forkedPalm(m, G, { ...palm, at: [10.26, -10.0], foot: 23.35, fork: 24.55, heads: [[10.46, -10.14, 26.5, 1.9], [11.02, -10.43, 26.15, 1.6]], plumes: [[10.68, -10.0, 26.15], [11.34, -10.5, 25.7]] });
  forkedPalm(m, G, { ...palm, at: [-2.3, 0.35], foot: 21.8, fork: 23.6, heads: [[-2.35, 0.3, 24.7, 2.1]] }); youngPalm(m, G, 10.98, -6.47, 22.6, 1.5);
  if (fine) { const put = (rows) => plant(m.mesh, rows.map(([kind, u, o, y, size], i) => { const [x, , z] = G.at(u, o, 0); return [kind, x, z, y, size, i * 1.7, 0]; }), m.level, true); put([['roundbush', 3.9, 0.5, 22.3, 0.95], ['roundbush', 3.0, 0.5, 22.3, 0.7], ['goldmat', 11.95, -2.3, 22.14, 0.5], ['daisybush', 11.85, -2.75, 22.08, 0.4], ['straps', 12.0, -1.95, 22.05, 0.45], ['geranium', 11.7, -1.45, 22.05, 0.45], ['silverbush', 11.35, -1.6, 21.9, 0.75]]); }
  grow(m, 'thebarn');
}

export const THE_BARN = { 233004457: built(walls, roof, garden) };
