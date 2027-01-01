// The granite cottage at Borough, St Mary's (OpenStreetMap 233404361), from P515 (2018), its camera solved with the laser survey: an old front of great dark squared stones in new sandy pointing, a porch of stone slabs, a low wing to the west, a walled front garden.
// u runs along the front from its north end, o out from it to the west, metres over mean sea level; the wing has a frame of its own, V, along its south wall from the west end.
// Judged: everything behind the front range, of which P515 shows one end and a chimney: the second range, as long as the first, and the block to the north have their roofs from the survey, the same slates and stone, and no windows, since none is seen. So do the wing's west end and back.
import { lichen } from '../recipes.js';
import { fitted } from '../hewn.js';
import { Frame } from '../parts.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { gabledBlock, laidWall, lichenFreckles, OLD_RUBBLE } from '../kit/walls.js';
import { hornedPot, laidStack, turnedPot } from '../kit/chimneys.js';
import { vergeSlates } from '../kit/roofs.js';
import { slabPorch } from '../kit/porches.js';
import { boxSash } from '../kit/windows.js';
import { bentPipe } from '../kit/fittings.js';
import { hoopGate, stoveFlue } from '../kit/metal.js';
import { beddedWall, looseStone, strapGate } from '../kit/yardwalls.js';
import { gravel } from '../kit/ground.js';
import { grow } from '../kit/planting.js';

const AT = [2006.55, -1953.73, 0.1363, 0.9907], WEST = [1998.17, -1953.24, 0.9826, -0.1859], L = 9.13, FOOT = 36.6, G = 37.1, RIDGE = [-2.65, 42.35], VALLEY = [-4.83, 41.03];
const CREAM = gloss(0xdedccb), SAGE = gloss(0xb9bea6), SLAB = of('slate', 0x4a4b4c), GREY = gloss(0x8d9690, 'grey'), LEAD = of('concrete', 0x858b92), ORANGE = of('concrete', 0xb8593a), CLAY = of('concrete', 0xa9523a), IRON = of('concrete', 0x8a5233);
const DARKS = hexes([0x524b42, 0x5c5449, 0x49433b, 0x62594f, 0x574e43, 0x46413a, 0x5e564c]), WARM = hexes([0x7f7563, 0x8c816d, 0x746a5a, 0x968a75, 0x857762, 0x6c6355, 0x8b7a68]), SANDY = hexes([0xa29376, 0xb0a184, 0x95876c, 0xa88f72, 0x8b7f68, 0xb5a88c, 0x9d8069]), SAND = of('concrete', 0xa99775), PALE = of('concrete', 0xb9a984);
const FRONT = { tones: DARKS, mortar: SAND, high: [0.25, 0.43], long: [0.8, 1.8], slips: 0.13, joint: 0.024, fit: true, pale: 0.16, cell: 0.08, out: 0.012, grow: 0.002 }, FIELD = { tones: WARM, mortar: PALE, lay: fitted, size: [0.33, 0.23], big: 0.16, small: 0.35, joint: 0.038, pale: 0.14, cell: 0.08, out: 0.014, grow: 0.002 }, LOW = { ...FIELD, tones: SANDY, size: [0.34, 0.17], joint: 0.036, pale: 0.06 };
const stone = (hewn, more) => { const far = { ...OLD_RUBBLE, tones: hewn.tones, mortar: hewn.mortar, joint: 0.02, look: { ...of('coursed', 0x777777), color: [0, 1, 2].map((i) => hewn.tones[2][i] * 0.68 + hewn.mortar.color[i] * 0.32) } }; return { hewn, stone: far, look: far.look, ...more }; };
const SLATES = { slate: [0x4d5660, 0x566069, 0x464f59, 0x5d666e], growth: [0x67706f, 0x737a74, 0x5c6664, 0x7d827a], wide: 0.25, gauge: 0.15, vary: 0.13, grown: lichen({ ridge: 0.05, all: 0.03 }) }, ROOF = of('slate', 0x4f5862), EDGES = [0x39414c, 0x424b56, 0x333b45, 0x4a525c].map((h) => of('slate', h));
const front = () => new Frame(...AT), wingAt = () => new Frame(...WEST), sash = (u0, u1, y0, y1, more) => boxSash(u0, u1, y0, y1, 2, { paint: CREAM, frame: 0.085, deep: 0.06, ledge: SLAB, ...more });
const roofed = { foot: FOOT, cover: ROOF, slates: SLATES, crest: ORANGE, spout: GREY, over: [0.03, 0.03], barge: { look: ROOF, high: 0.1 } };
const verge = (m, g, s, om, ym, sides) => { for (const [e, y] of sides) vergeSlates(m, g, [s * om, ym], [s * e, y], e, { looks: EDGES, wide: 0.2, deep: 0.13 }); };

const SASHES = [sash(2.28, 3.0, 39.3, 40.42), sash(6.4, 7.12, 39.3, 40.45, { ajar: 0 }), sash(2.15, 3.0, 37.6, 38.9), sash(6.3, 7.17, 37.65, 38.95)];
function range(m) {
  const f = front(), fine = m.level > 1, hole = { u0: 4.2, u1: 4.97, y0: 37.12, y1: 38.98, style: 'door', leaf: 'boards', straps: false, paint: SAGE, frame: SAGE, deep: 0.14, sill: false }, blocks = [[1.98, 3.16, 38.92, 39.2], [6.16, 7.3, 38.98, 39.2]];
  gabledBlock(m, f, { ...roofed, u0: 0, u1: L, ridge: RIDGE, front: { o: 0, eave: [0.1, 40.63] }, back: { o: VALLEY[0], eave: VALLEY }, seed: 3, walls: { front: stone(FRONT, { holes: [...SASHES, hole], blocks, block: of('ashlar', 0x7b7264) }), left: stone(FIELD), right: stone({ ...FIELD, quoins: ['right'] }) } });
  for (const [u, way] of [[L, -1], [0, 1]]) { const g = f.across(u, 0, way), s = way > 0 ? -1 : 1; if (fine) verge(m, g, s, ...RIDGE, [[0.1, 40.63], VALLEY]); }
  if (fine) for (const [a, b, y] of [[1.95, 3.1, 39.27], [6.22, 7.22, 39.26], [1.92, 3.12, 37.57], [6.18, 7.24, 37.61]]) m.box(f, a, b, -0.06, 0.1, y - 0.055, y + 0.01, SLAB, { under: true });
  lichenFreckles(m, f, { u0: 0, u1: L, o: -0.012, y0: G, top: [[0, 40.5], [L, 40.5]], holes: [...SASHES, hole, { u0: 3.9, u1: 5.2, y0: 37, y1: 39.3 }] }, { many: 46, black: 0.12, pale: [0xb3b2a8, 0xc4c3b9, 0x9c9b91], big: 1.35, seed: 6 });
  slabPorch(m, f, { left: [3.93, 4.2], right: [4.97, 5.17], out: 1.0, foot: 37.0, head: 38.98, peak: 39.34, over: 0.1, tones: DARKS, mortar: SAND, slab: of('concrete', 0x8d8b80), patches: [0xd9d8cf, 0xcac9bf, 0xe0dfd7, 0x5b584f], seed: 5 });
  // the gutter goes on round the corner to a pipe down the gable; the brackets that hold it have rusted
  bentPipe(m, f, [[L - 0.02, 0.14, 40.57], [L + 0.12, 0.14, 40.56], [L + 0.12, -0.95, 40.53]], GREY, 0.05); bentPipe(m, f, [[L + 0.12, -0.8, 40.5], [L + 0.07, -0.8, 40.4], [L + 0.07, -0.8, 37.1]], GREY, 0.038); if (m.level > 2) for (let u = 0.5; u < L; u += 0.86) m.mesh.bar(f.at(u, 0, 40.53), f.at(u, 0.15, 40.5), 0.009, IRON, 4);
}
const tower = (m, f, [u0, u1, o0, o1], [foot, band, top], seed) => { const w = stone({ ...FRONT, high: [0.28, 0.38], long: [0.8, 1.5], slips: 0, joint: 0.03 }), cap = of('concrete', 0xa69a80), ledge = of('ashlar', 0x8a806e); laidStack(m, f, { u0, u1, o0, o1, y0: foot, y1: band }, w, { look: ledge, high: 0.05, over: 0.045 }, [], cap, seed); laidStack(m, f, { u0: u0 + 0.005, u1: u1 - 0.005, o0: o0 + 0.005, o1: o1 - 0.005, y0: band + 0.04, y1: top - 0.07 }, stone({ ...FRONT, tones: hexes([0xa0957f, 0x978b75, 0xaa9f88]), high: [0.3, 0.4], long: [0.9, 1.6], slips: 0 }), { look: cap, high: 0.09, over: 0, hip: 0.09 }, [], cap, seed + 9);
  if (m.level > 1) m.box(f, u0 > 4 ? u0 - 0.03 : 0.1, u0 > 4 ? L - 0.1 : u1 + 0.03, o0 - 0.06, o1 + 0.06, foot, foot + 0.24, LEAD, { under: true }); };
function stacks(m) {
  const f = front(), red = (y, k = 1) => [[0.14, y], [0.135, y + 0.3 * k], [0.15, y + 0.32 * k], [0.15, y + 0.36 * k], [0.132, y + 0.38 * k], [0.132, y + 0.48 * k], [0.152, y + 0.5 * k], [0.152, y + 0.62 * k], [0.1, y + 0.62 * k], [0.001, y + 0.5 * k]];
  tower(m, f, [8.55, L + 0.03, -3.25, -2.42], [41.75, 43.08, 43.44], 51); hornedPot(m, f, 8.84, -2.83, 43.42, { high: 0.6, r: 0.145, look: CLAY, turn: 0.35 }); tower(m, f, [-0.2, 0.55, -2.95, -2.2], [41.75, 43.02, 43.45], 55); turnedPot(m, f, 0.17, -2.57, red(43.43, 1.08), CLAY);
  tower(m, f, [8.5, L + 0.03, -7.95, -7.2], [41.6, 42.62, 42.95], 57); turnedPot(m, f, 8.82, -7.58, red(42.93), CLAY);
}
function behind(m) { // the second range, its front slope down to the valley, and the block north of both
  const f = front(), plain = stone(FIELD); gabledBlock(m, f, { ...roofed, u0: 0, u1: L, ridge: [-7.3, 42.4], front: { o: VALLEY[0], eave: VALLEY }, back: { o: -9.6, eave: [-9.72, 40.45] }, seed: 13, walls: { back: plain, left: plain, right: plain } }); if (m.level > 1) verge(m, f.across(L, 0, -1), 1, -7.3, 42.4, [VALLEY, [-9.72, 40.45]]); if (m.level > 0.5) m.box(f, 0, L, VALLEY[0] - 0.16, VALLEY[0] + 0.16, 40.98, 41.05, LEAD);
  gabledBlock(m, f, { ...roofed, u0: -6.35, u1: -0.02, ridge: [-5.6, 41.05], front: { o: -3.1, eave: [-3.0, 39.5] }, back: { o: -8.1, eave: [-8.22, 39.5] }, seed: 17, walls: { front: stone(LOW), back: stone(LOW), left: stone(LOW) } });
}
const DOOR = { u0: 3.6, u1: 4.35, y0: 37.15, y1: 38.86, style: 'door', leaf: 'half', paint: SAGE, frame: SAGE, deep: 0.14, sill: false }, PAIR = { u0: 6.83, u1: 7.45, y0: 37.55, y1: 38.5, style: 'pair', make: 'casement', paint: CREAM, frame: 0.06, deep: 0.12, sill: false, ledge: SLAB, ajar: false };
function wing(m) {
  const v = wingAt(), lintel = { block: of('ashlar', 0x9b9078), blocks: [[3.3, 4.62, 38.87, 39.1], [6.66, 7.6, 38.51, 38.68]] }; gabledBlock(m, v, { ...roofed, u0: 0, u1: 13.3, ridge: [-2.55, 41.09], front: { o: 0, eave: [0.1, 39.28] }, back: { o: -5.1, eave: [-5.2, 39.28] }, seed: 23, walls: { front: stone(LOW, { holes: [DOOR, PAIR], ...lintel }), back: stone(LOW), left: stone(LOW) } });
  if (m.level > 2) laidWall(m, v, { u0: 7.72, u1: 11, o: 0.012, y0: FOOT, top: [[7.72, 39.2], [11, 39.2]] }, stone({ ...FIELD, tones: DARKS, mortar: of('concrete', 0x8f8164), size: [0.3, 0.15], joint: 0.035 }), 1, 29); if (m.level > 1) { m.box(v, 3.55, 4.4, -0.14, 0.32, 36.9, 37.16, of('ashlar', 0x8a806e), { under: true }); verge(m, v.across(0, 0, 1), -1, -2.55, 41.09, [[0.1, 39.28], [-5.2, 39.28]]); } stoveFlue(m, v, 8.27, -2.9, 40.9, 41.55, gloss(0x1b1c1e, 'black'), 0.1);
}
const WALL = [[9.26, 0.46, 37.84], ...Array.from({ length: 7 }, (_, i) => [8.5 + 0.76 * Math.cos(i * 0.2618), 3.42 + 0.78 * Math.sin(i * 0.2618), 37.82]), [5.05, 4.12, 37.84]];
function garden(m) {
  const f = front(), fine = m.level > 1, face = stone({ ...FIELD, tones: [...DARKS, ...WARM.slice(0, 3)], mortar: SAND, size: [0.26, 0.18], joint: 0.034, pale: 0.12 }), at = { foot: 36.7, face, bed: of('concrete', 0xbcab88) };
  beddedWall(m, f, WALL, { ...at, ends: [false, true], seed: 3 }); beddedWall(m, f, [[3.42, 3.72, 37.9], [-0.9, 3.64, 37.8]], { ...at, ends: [true, false], seed: 31 }); beddedWall(m, f, [[10.46, 0.3, 38.7], [13.9, 0.2, 38.6]], { ...at, ends: [true, true], seed: 61 });
  strapGate(m, f, 9.5, 10.44, 0.42, 37.1, 38.57, gloss(0x2b1a19, 'brown'), { boards: 7 }); grow(m, 'borough'); if (m.level < 1) return;
  hoopGate(m, f, [3.62, 3.6], [3.95, 4.5], 37.12, 1.12, of('concrete', 0x8a5c3e)); m.mesh.bar(f.at(3.6, 3.56, 37), f.at(3.6, 3.56, 38.32), 0.032, gloss(0xc9ccca, 'grey'), 6); if (fine) m.box(f, 3.75, 4.9, 3.85, 4.25, 36.95, 37.16, of('ashlar', 0x867c6a), { under: true });
  const pale = { look: of('concrete', 0x8f8b84), stones: [0xa9a6a0, 0x8b8780, 0xc0bdb6, 0x77736d, 0x9b958b], many: 260 }, land = (u, o) => 37.13 - 0.015 * Math.max(0, o); gravel(m, f, [[9.56, 0.5], [9.56, 3.2], [9.4, 4.4], [9.4, 6.5]], [[10.5, 0.5], [10.62, 1.6], [11.0, 3.2], [11.9, 6.5]], land, { ...pale, seed: 3 }); gravel(m, f, [[-1.3, 4.0], [1.5, 4.05], [3.5, 4.1], [4.5, 4.35]], [[-1.6, 9], [2, 8.6], [4.0, 7.6], [5.1, 5.6]], land, { ...pale, seed: 7 });
  if (!fine) return; const KERB = [[5.1, 5.72], [5.55, 5.68], [6.05, 5.62], [6.6, 5.52], [7.1, 5.42], [7.65, 5.34], [8.2, 5.3], [10.72, 1.05], [10.85, 1.5], [10.98, 2.0], [11.14, 2.5], [11.3, 3.05], [11.55, 3.6]]; KERB.forEach(([u, o], i) => { const q = f.at(u, o, 0), up = i > 6; looseStone(m, new Frame(q[0], q[2], ...(up ? f.n : f.t)), 36.88, { l: 0.6, w: 0.24, h: 0.26 + 0.025 * (i % 3) }, of('ashlar', [0x8b8170, 0x9a9080, 0x7d7464][i % 3]), i + 3); });
}
export const BOROUGH = { 233404361: built(range, stacks, behind, wing, garden) };
