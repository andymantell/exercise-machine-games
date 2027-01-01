// The row below Carron Farm's long house, on the lane at the top of Higher Town, St Martin's: a low house of big cream granite blocks in ochre mortar, and a taller grey one built on to it up the hill.
// Read from P829 and P830 close to, P1432 and P1434 from its two ends, P54 and P784 from further off, solved together with the laser survey (photo-tools/house).
// R: u along the front from the west corner, up the lane; o out (south-east) from the wall. Both houses stand on one line. Metres over mean sea.
// Judged: everything behind but the roofs (the survey's), the lower windows that the porches and plants hide, what grows beyond the lower porch. Left out: the notice in its porch's window, the plaque's words.
import { fitted } from '../hewn.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, hexes, of, outward } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { bentPipe } from '../kit/fittings.js';
import { roundPot, splayedBench, wallPot } from '../kit/furniture.js';
import { grow, palmTree, set } from '../kit/planting.js';
import { leanRoof } from '../kit/roofs.js';
import { gabledBlock, gabledCross, jambStones, laidWall } from '../kit/walls.js';
import { boxSash, casement, sills } from '../kit/windows.js';

const R = new Frame(2888.68, -5402.66, 0.8744, -0.4852), J = 14.66, L = 31.95, SPLIT = 18.3, box = edged(0.006);
const WHITE = gloss(0xf1f1ee), BROWN = gloss(0x38211e, 'brown'), RED = gloss(0x7c2a26, 'red'), GREEN = gloss(0x2f6f60, 'green'), BLACK = gloss(0x2c2e31, 'black'), PALE = of('concrete', 0x9b9182), SILL = of('concrete', 0x6a655e), SLAB = of('slate', 0x4b4d52);
const CREAM = { tones: hexes([0xc7b69d, 0xbbaa92, 0xcfc1aa, 0xb4a187, 0xc4b197, 0xd3c6b2]), look: of('squared', 0xaf9f86), mortar: of('concrete', 0x9c8c72), high: [0.34, 0.52], long: [0.5, 1.15], rag: 0.02, joint: 0.016, swell: 0.012, rough: 0.012, split: 0.14, vary: 0.16 };
const GREY = { tones: hexes([0x9b8f83, 0x8e8479, 0xa99f92, 0xa18e79, 0x887f77, 0xb0a498]), look: of('coursed', 0x91897f), mortar: of('concrete', 0xcbc6bb), high: [0.26, 0.5], long: [0.35, 0.95], rag: 0.04, joint: 0.036, swell: 0.01, rough: 0.012, split: 0.24, vary: 0.2 };
const SMALL = { ...GREY, high: [0.15, 0.32], long: [0.2, 0.6], joint: 0.04 }, DARK = { ...GREY, tones: hexes([0x665d54, 0x5b534c, 0x716860, 0x6c6157]), look: of('coursed', 0x665e56), mortar: of('concrete', 0x7b746a) };
const old = (stone, high, long, slips, joint) => ({ stone, look: stone.look, hewn: { tones: stone.tones, mortar: stone.mortar, high, long, slips, joint, pale: 0.16, cell: 0.13 } });
const LOWER = { ...old(CREAM, [0.36, 0.54], [1.1, 2.4], 0.6, 0.014), block: of('concrete', 0xc2b199) }, TALL = { ...old(GREY, [0.28, 0.52], [0.9, 2.3], 0.45, 0.036), block: of('concrete', 0x9f9387) }, WEST = old(SMALL, [0.15, 0.34], [0.9, 2.1], 0.7, 0.05);
const COVER = of('slate', 0x55575c), SLATE = { slate: [0x55575c, 0x5d5f63, 0x4c4e53, 0x64666a], growth: [0x8a7d58, 0x7c7560, 0x96875e], wide: 0.27, gauge: 0.2, vary: 0.15 }, CREST = of('concrete', 0x7c766c), CLAY = of('render', 0x9a4f38), SOOT = of('render', 0x4b4038), CAP = of('concrete', 0x8c8577);
const RENDER = of('render', 0xa79f92), sash = (u0, u1, y0, y1) => boxSash(u0, u1, y0, y1, 2, { paint: WHITE, deep: 0.13, frame: 0.1 }), pair = (u0, u1, y0, y1, at = 0.52) => casement(u0, u1, y0, y1, { split: [0.5], vent: [at, at] }, { paint: BROWN, deep: 0.17, frame: 0.065 });
const leaf = (u0, u1, y0, y1, paint) => ({ u0, u1, y0, y1, style: 'door', leaf: 'boards', paint, frame: paint, deep: 0.07, sill: false, step: false });
const lay = (stone, mortar) => ({ stone, look: stone.look, hewn: { tones: stone.tones, mortar, lay: fitted, size: [0.44, 0.27], big: 0.25, small: 0.4, joint: 0.03, pale: 0.16, cell: 0.13 } }), PORCH = lay({ ...CREAM, high: [0.2, 0.36], long: [0.25, 0.6] }, CREAM.mortar), REDPORCH = lay({ ...SMALL, high: [0.2, 0.36], long: [0.25, 0.6] }, of('concrete', 0x8b857a));
const grown = (ridge, long, seed, all = 0.05) => ({ ...SLATE, grown: lichen({ ridge, all, long, seed }) });

// The low house: white sashes, a porch of its own stone with a white door, and two wings side by side behind it.
function lower(m) {
  const up = [sash(2.5, 3.35, 24.2, 25.4), sash(4.8, 5.6, 24.25, 25.42), sash(7.0, 7.8, 24.35, 25.42), sash(11.85, 12.65, 24.35, 25.42)], down = [sash(2.5, 3.35, 22.4, 23.65), sash(7.0, 7.8, 22.6, 23.8), sash(12.0, 12.7, 22.85, 23.95)], door = leaf(10.0, 10.8, 21.9, 23.9, WHITE);
  const roof = { cover: COVER, crest: CREST, spout: BLACK, foot: 20.9 };
  gabledBlock(m, R, { ...roof, u0: 0, u1: J, ridge: [-2.63, 27.55], front: { o: 0, eave: [0.1, 25.95] }, back: { o: -4.9, eave: [-5.02, 26.25] }, fascia: WHITE, barge: { look: of('concrete', 0x6a655d), high: 0.12 }, slates: grown(0.5, J, 4), over: [0.07, 0], seed: 5, walls: { front: { ...LOWER, holes: [...up, ...down, door], blocks: jambStones([...up, ...down, door], { long: [0.62, 0.42], over: 0.3, keep: [0, J] }) }, back: { look: CREAM.look }, left: { ...LOWER } } });
  sills(m, R, [...up, ...down], PALE, 0.11); if (m.level > 1) { box(m, R, 9.9, 10.9, 0, 0.35, 21.7, 21.9, PALE); }
  const cream = { look: CREAM.look };
  for (const [mid, half, n, more] of [[5.25, 2.2, 31, { low: cream, high: cream }], [9.95, 2.45, 37, { low: cream, high: cream }]]) gabledCross(m, R, { ...roof, way: -1, mid, half, from: -3.6, to: -10, top: 27.0, eave: [half + 0.05, n === 31 ? 25.8 : 25.75], over: 0.08, slates: grown(0.4, 6, n), seed: n, barge: { look: WHITE, high: 0.14 }, walls: { ...more, end: { look: RENDER, holes: [casement(mid - 0.6, mid + 0.6, 24.2, 25.3, 2), casement(mid - 0.6, mid + 0.6, 22.3, 23.4, 2)] } } });
  // the porch
  const side = { ...PORCH, holes: [{ u0: 0.16, u1: 0.45, y0: 23.17, y1: 23.41, style: 'one', paint: BLACK, frame: 0.02, deep: 0.06, sill: false }] };
  gabledCross(m, R, { ...roof, crest: SLAB, way: 1, mid: 5.44, half: 0.77, from: -0.05, to: 0.89, top: 24.25, eave: [1.15, 23.66], over: 0.14, fascia: WHITE, slates: { ...SLATE, slate: [0x4c4e54, 0x55575c, 0x44464b], wide: 0.2, gauge: 0.11, grown: lichen({ ridge: 0.1, all: 0.03, seed: 2 }) }, barge: { look: BLACK, high: 0.05 }, seed: 25, walls: { low: side, high: PORCH, end: { ...PORCH, holes: [leaf(5.02, 5.76, 21.68, 23.5, WHITE)] } } });
  if (m.level > 1) { box(m, R, 4.75, 6.13, 0.88, 0.93, 23.5, 23.68, WHITE); m.flat(R, [[4.72, 0.925, 23.68], [6.16, 0.925, 23.68], [5.44, 0.925, 24.14]], [0, 1, 0], WHITE); box(m, R, 5.36, 5.52, 0.92, 1.03, 23.72, 23.84, of('render', 0xd9ccaa)); box(m, R, 4.85, 5.95, 0.86, 1.25, 21.45, 21.66, PALE); m.mesh.bar(R.at(5.64, 0.9, 22.55), R.at(5.64, 0.9, 22.78), 0.014, BLACK, 5); const S = outward(R, 4.67, -1), [a, b] = [0.1, 0.52].map((o) => o * S.s).sort((p, q) => p - q); box(m, S.g, a, b, -0.05, 0.07, 23.1, 23.17, SLAB); }
  laidStack(m, R, { u0: 0.08, u1: 0.98, o0: -3.0, o1: -2.26, y0: 26.5, y1: 28.85 }, { stone: { ...CREAM, high: [0.2, 0.3], long: [0.3, 0.5] }, look: CREAM.look }, { look: CAP, high: 0.16, over: 0.07 }, [[0.32, -2.63, 'red'], [0.74, -2.63, 'red']], CLAY, 21);
}

// The tall house: brown casements, a porch with red boards, and the join in its stones near the west end, small ones before it and large after.
function tall(m) {
  const up = [pair(16.0, 16.95, 26.0, 27.06), pair(20.42, 21.18, 25.7, 26.98), pair(22.78, 23.5, 25.7, 26.94), pair(24.75, 25.55, 25.6, 26.9), pair(28.82, 29.58, 25.67, 26.93)], down = [pair(15.9, 16.96, 23.33, 24.94, 0.66), pair(20.4, 21.18, 23.58, 24.75), pair(24.85, 25.65, 23.49, 24.71), pair(29.62, 30.36, 23.9, 24.9)], all = [...up, ...down], top = (a, b) => [[a, 27.42], [b, 27.42]];
  const roof = { cover: COVER, crest: CREST, spout: BLACK, foot: 21.3 };
  gabledBlock(m, R, { ...roof, u0: J, u1: L, ridge: [-2.63, 28.95], front: { o: 0, eave: [0.15, 27.42] }, back: { o: -5.3, eave: [-5.43, 27.25] }, barge: { look: of('concrete', 0x4e4a46), high: 0.13 }, fascia: of('boards', 0x8f897e), slates: grown(0.45, L - J, 8), over: [0.05, 0.1], seed: 45, walls: { back: { look: GREY.look }, left: { ...old(CREAM, [0.24, 0.44], [1, 2.4], 0.5, 0.02), foot: 25.5 }, right: old(DARK, [0.18, 0.4], [0.9, 2.1], 0.6, 0.02) } });
  const big = of('concrete', 0xa79b8e); laidWall(m, R, { u0: J, u1: SPLIT, y0: 21.3, top: top(J, SPLIT) }, { ...WEST, holes: [up[0], down[0]], block: big, blocks: jambStones([up[0], down[0]], { high: 0.62, over: 0.4, keep: [J, SPLIT] }) }, 1, 51);
  laidWall(m, R, { u0: SPLIT, u1: L, y0: 21.3, top: top(SPLIT, L) }, { ...TALL, holes: all.filter((h) => h.u0 > SPLIT), blocks: jambStones(all.filter((h) => h.u0 > SPLIT), { long: [0.6, 0.4], over: 0.34, keep: [SPLIT, L] }) }, 1, 57);
  sills(m, R, all, SILL, 0.1); if (m.level > 1) bentPipe(m, R, [[L - 0.14, 0.2, 27.2], [L - 0.14, 0.08, 26.95], [L - 0.14, 0.08, 23.4]], gloss(0xc9cac6), 0.045);
  // the porch: five courses of large slates, red boards, a green window in the side, tiles along its ridge
  const window = { u0: 0.27, u1: 0.5, y0: 24.25, y1: 24.52, style: 'one', paint: GREEN, frame: 0.018, deep: 0.04, sill: false };
  gabledCross(m, R, { ...roof, crest: of('pantile', 0xa5765a), way: 1, mid: 23.26, half: 0.88, from: -0.05, to: 0.97, top: 25.28, eave: [1.13, 24.58], over: 0.07, fascia: RED, slates: { ...SLATE, slate: [0x66676b, 0x6f7074, 0x5d5e63], wide: 0.3, gauge: 0.2, grown: lichen({ ridge: 0.2, all: 0.05, seed: 3 }) }, barge: { look: RED, high: 0.15 }, seed: 65, walls: { low: { ...REDPORCH, holes: [window] }, high: REDPORCH, end: { ...REDPORCH, holes: [leaf(22.56, 23.3, 22.85, 24.62, RED)] } } });
  if (m.level > 1) { box(m, R, 22.48, 23.9, 0.95, 1.2, 22.6, 22.82, PALE); const S = outward(R, 22.38, -1), [a, b] = [0.23, 0.55].map((o) => o * S.s).sort((p, q) => p - q); box(m, S.g, a, b, -0.02, 0.05, 24.21, 24.25, GREEN); }
  laidStack(m, R, { u0: 14.8, u1: 15.95, o0: -3.0, o1: -2.26, y0: 27.9, y1: 30.3 }, { stone: { ...DARK, high: [0.2, 0.32], long: [0.3, 0.55], joint: 0.02 }, look: DARK.look }, { look: CAP, high: 0.14, over: 0.06 }, [[15.05, -2.63, 'red'], [15.38, -2.63, 'red'], [15.7, -2.63, 'red']], SOOT, 71);
  laidStack(m, R, { u0: 27.35, u1: 28.25, o0: -3.02, o1: -2.24, y0: 27.9, y1: 30.45 }, { stone: { ...DARK, high: [0.2, 0.32], long: [0.3, 0.55], joint: 0.02 }, look: DARK.look }, { look: CAP, high: 0.14, over: 0.07 }, [[27.8, -2.63, 'ringed']], CLAY, 74);
  // two lean-tos behind it
  for (const [a, b] of [[22.5, 25.0], [28.6, 31.9]]) { leanRoof(m, R, a - 0.08, b + 0.08, [5.28, 26.3], [7.3, 25.55], COVER, WHITE); m.wall(R.back(0, -7.2), { u0: -b, u1: -a, y0: 21.5, top: [[-b, 25.54], [-a, 25.54]], look: GREY.look, holes: [casement(-(a + b) / 2 - 0.5, -(a + b) / 2 + 0.5, 24.75, 25.35, 2)] }); for (const [u, w] of [[a, -1], [b, 1]]) { const { g, s } = outward(R, u, w), p = [[-7.2 * s, 25.54], [-5.25 * s, 26.26]].sort((x, y) => x[0] - y[0]); m.wall(g, { u0: p[0][0], u1: p[1][0], y0: 21.5, top: p, look: GREY.look }); } }
}

// What stands along the foot of the low house: a red bench between an old copper and a blue pot, a pot and a plaque on the porch, and more pots beyond it.
const COPPER = [0x4a7c74, 0x426c69, 0x466261, 0x588a80, 0x3b5a5b], BLUE = [0x3d7280], BROWNPOT = [0x7d6c5c];
function things(m) {
  palmTree(m, R, { kind: 'darkcrown', low: [0.95, 0.65, 21.2], fork: [1.05, 0.68, 22.3], r: 0.09, heads: [[1.1, 0.72, 22.55, 1.15]], skirt: 0.95 });
  if (m.level < 1) return; roundPot(m, R, 1.42, 1.3, 21.3, { r: 0.36, high: 0.46, foot: 0.72, swell: 0.02, tones: COPPER, seed: 3 }); splayedBench(m, R, 1.75, 3.95, 0.34, 0.86, 21.42, { hex: 0x7a3d38 }); roundPot(m, R, 4.28, 0.72, 21.5, { r: 0.22, high: 0.44, foot: 0.72, tones: [0x3f7f86, 0x2f666c, 0x4b8c90], seed: 9 });
  const P = outward(R, 4.67, -1), o = (v) => v * P.s; wallPot(m, R, 4.28, 0, 23.0); if (m.level > 1) { const [a, b] = [0.02, 0.4].map(o).sort((p, q) => p - q); box(m, P.g, a, b, 0.005, 0.03, 22.82, 22.92, of('render', 0xd5dee0)); }
  roundPot(m, R, 8.6, 1.05, 21.8, { r: 0.4, high: 0.5, foot: 0.7, tones: BLUE }); for (const [u, v, r] of [[7.9, 1.15, 0.22], [7.5, 0.95, 0.2], [7.0, 1.0, 0.18]]) roundPot(m, R, u, v, 21.75, { r, high: 0.26, foot: 0.85, tones: BROWNPOT }); splayedBench(m, R, 6.35, 7.6, 0.3, 0.8, 21.7, { hex: 0x7a3d38, back: 0.72 });
  if (m.level > 1) set(m, R, [['agapanthus', 1.3, 1.2, 21.7, 0.5, 1], ['lushstraps', 1.6, 1.35, 21.68, 0.5, 2], ['leafy', 1.28, 1.42, 21.72, 0.3, 4], ['redpetunias', 4.28, 0.05, 22.98, 0.16, 1], ['russet', 8.6, 1.05, 22.22, 0.62, 1], ['leafy', 7.9, 1.15, 21.98, 0.22, 2], ['leafy', 7.5, 0.95, 21.98, 0.2, 5], ['redvalerian', 7.0, 1.0, 21.98, 0.25, 3]]);
}
export const CARRON_ROW = { 233939244: built(lower, tall, things, (m) => grow(m, 'carronrow')) };
