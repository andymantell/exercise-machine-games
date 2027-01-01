// The white flat-roofed house above the shore east of Halangy Point, St Mary's (OpenStreetMap 233425749): two low flat-roofed blocks let into the foot of a bank, a white one behind a deep white board and a lower grey-roofed one behind it, and a small store under the bank.
// P424 (from the air, from the west) shows its roof and west side, P1703 its south and east sides, P356 the south side from further off; the three cameras were solved together with the laser survey's roofs, to 2.5 pixels.
// Judged: the whole north side and the lower block's walls, which no photograph shows; the door in the recess (a dark opening in P356, a shadow of the palm in P1703); how the windows are divided, except the one at the south-west corner.
// u runs along the south front from its south-west corner, o out over the field; heights are above mean sea level. Palm, bushes and ground: tools/scenery/own/northshorewhitehouse.json.
import { Frame } from '../parts.js';
import { built, flipped, gloss, of, outward } from '../kit/basics.js';
import { domedVent, hollowLid } from '../kit/roofs.js';
import { casement, sillsAt } from '../kit/windows.js';
import { downpipe } from '../kit/fittings.js';
import { forkedPalm } from '../kit/planting.js';

const F = new Frame(1015.189, -2635.533, 0.9301, 0.3673), FOOT = 17.6, FLOOR = 18.35;
const WALL = of('render', 0xf4f3ef), BOARD = gloss(0xf6f6f3), SILL = of('render', 0xe9e7e0), DARK = gloss(0x2f3336, 'black'), FELT = of('concrete', 0xe2e0dc), GREY = of('concrete', 0x9a9ca3), STACK = of('render', 0xeeece6), PAVING = of('concrete', 0xc4bbaa);
const L = 10.47, D = 6.75, ARM = 5.42, BACK = 11.03, IN = [4.85, 9.0, 1.15], LOW = [ARM, 11.18, -12.64, -D]; // the front; the main block's depth; the west arm; the recess in the front; the lower block
const pane = (u0, u1, y0, y1, split = [], more = {}) => casement(u0, u1, y0, y1, { split, ...more }, { deep: 0.1 });

function walls(m) {
  const B = F.back(0, 0), some = m.level > 0.5, wall = (g, a, b, o, top, holes = []) => { m.wall(g, { u0: a, u1: b, o, y0: FOOT, top: [[a, top], [b, top]], look: WALL, holes: some ? holes : [] }); sillsAt(m, g, o, holes.filter((h) => h.make === 'casement'), SILL, 0.05); };
  const side = (u, way, o0, o1, top, holes = []) => { const { g, s } = outward(F, u, way), [a, b] = [s * o0, s * o1].sort((p, q) => p - q); wall(g, a, b, 0, top, flipped(s, holes)); }, T = 21.45, t = 20.95;
  // the south front: the sash by the corner (two panes across, four down), a slit, then the recess with a small window and the way in
  const door = { u0: 7.05, u1: 7.9, y0: FLOOR, y1: 20.4, style: 'door', leaf: 'glazed', paint: BOARD, sill: false, step: false, deep: 0.1 };
  wall(F, 0, IN[0], 0, T, [{ ...pane(1.45, 2.25, 19.5, 20.8), style: { split: [], sash: true, grid: [2, 4] } }, pane(3.9, 4.15, 19.07, 20.8)]); wall(F, IN[0], IN[1], -IN[2], T, [pane(5.3, 5.75, 19.6, 20.5), door]); wall(F, IN[1], L, 0, T);
  side(IN[0], 1, -IN[2], 0, T); side(IN[1], -1, -IN[2], 0, T);
  side(L, 1, -D, 0, T, [pane(-5.4, -1.5, 19.7, 20.75, [0.34, 0.67], { vent: [0.7, null, 0.7] })]);
  side(0, -1, -BACK, 0, T, [pane(-6.55, -6.0, 19.1, 20.95), pane(-4.85, -4.05, 19.1, 20.95, [0.5]), pane(-3.7, -0.75, 19.3, 20.35, [0.34, 0.67])]);
  wall(B, -ARM, 0, BACK, T, [pane(-3.6, -2.4, 19.7, 20.75, [0.5])]); wall(B, -L, -ARM, D, T); side(ARM, 1, -BACK, -D, T);
  // the lower block behind, and the store against the arm's north-west corner
  side(LOW[1], 1, LOW[2], LOW[3], t, [pane(-9.9, -8.5, 19.5, 20.55, [0.5])]); wall(B, -LOW[1], -LOW[0], -LOW[2], t, [pane(-10.0, -8.9, 19.6, 20.55, [0.5])]); side(LOW[0], -1, LOW[2], -BACK, t); wall(F, L, LOW[1], LOW[3], t);
  wall(F, -3.5, 0, -8.6, 20.6, [{ u0: -1.6, u1: -0.75, y0: FLOOR, y1: 20.3, style: 'door', leaf: 'plank', paint: BOARD, sill: false, step: false, deep: 0.08 }]); wall(B, 0, 3.5, 11, 20.6); side(-3.5, -1, -11, -8.6, 20.6);
  downpipe(m, F, 4.55, 0, FOOT, 21.1, DARK);
}
function roofs(m) {
  const ring = [[0, 0], [IN[0], 0], [IN[0], -IN[2]], [IN[1], -IN[2]], [IN[1], 0], [L, 0], [L, -D], [ARM, -D], [ARM, -BACK], [0, -BACK]], box = (a, b, p, q) => [[a, q], [b, q], [b, p], [a, p]];
  hollowLid(m, F, box(LOW[0], LOW[1], LOW[2], LOW[3]), [LOW], { y0: 20.9, y1: 21.2, out: 0.08, look: BOARD, felt: GREY, grime: [[0x6f7177, 0xb4b4b6], 0.45], seed: 5 });
  hollowLid(m, F, ring, [[0, IN[0], -IN[2], 0], [IN[1], L, -IN[2], 0], [0, L, -D, -IN[2]], [0, ARM, -BACK, -D]], { y0: 21.4, y1: 21.9, out: 0.1, look: BOARD, felt: FELT, grime: [[0x9a9896, 0x8a8683, 0xb3aaa6], 0.5], seed: 2 });
  hollowLid(m, F, box(-3.5, 0, -11, -8.6), [[-3.5, 0, -11, -8.6]], { y0: 20.6, y1: 20.8, out: 0.08, look: BOARD, felt: FELT, grime: [[0xaaa8a4], 0.3], seed: 9 });
  // what stands on them: a low white stack at the east end, a dome on the grey roof, dark vent pipes
  m.box(F, 9.75, 10.3, -4.6, -4.05, 21.8, 22.3, STACK, { back: true }); m.box(F, 9.7, 10.35, -4.65, -4.0, 22.3, 22.37, of('concrete', 0x8d8a84), { back: true, under: true });
  domedVent(m, F, 7.74, -11.2, 21.15, 0.38, gloss(0xe9eaea), 0.3); for (const [u, o] of [[7.64, -4.43], [3.34, -5.08], [8.0, -1.7], [5.16, -2.8], [3.16, -0.75]]) domedVent(m, F, u, o, 21.85, 0.15, DARK, 0.13);
}
function paving(m) { const y = FLOOR - 0.06; for (const [a, b, p, q] of [[-1.3, L + 0.2, 0, 1.5], [IN[0], IN[1], -IN[2], 0], [-1.3, 0, -8.6, 0]]) m.box(F, a, b, p, q, m.level > 1 ? y - 0.3 : y - 0.7, y, PAVING, { back: true }); }
// The two cabbage palms before its east half, the larger with many heads (P1703; places from the laser survey). u is east, o south.
function palms(m) {
  const g = new Frame(0, 0, 1, 0), more = { kind: 'crown', afar: 0x5f6a3c };
  forkedPalm(m, g, { at: [1024.5, -2624.1], foot: 18.4, fork: 19.9, r: 0.2, heads: [[1024.6, -2623.6, 24.1, 2.8], [1023.9, -2624.6, 23.4, 2.8], [1025.4, -2624.4, 23.5, 2.7], [1023.1, -2623.4, 22.5, 2.7], [1026.2, -2623.7, 22.3, 2.6], [1022.6, -2624.5, 21.3, 2.6], [1026.6, -2624.6, 21.2, 2.5], [1024.6, -2622.6, 22.1, 2.8], [1024.2, -2625.3, 21.9, 2.6], [1023.4, -2624.0, 20.6, 2.4], [1025.7, -2624.0, 20.5, 2.4], [1025.0, -2623.2, 23.0, 2.6]], ...more });
  forkedPalm(m, g, { at: [1030.2, -2629.3], foot: 18.9, fork: 20.3, r: 0.15, heads: [[1030.1, -2629.0, 23.1, 2.7], [1031.0, -2629.8, 22.6, 2.6], [1029.2, -2629.6, 21.8, 2.5], [1030.6, -2628.7, 21.5, 2.5]], ...more });
}

export const NORTHSHOREWHITEHOUSE = { 233425749: built(walls, roofs, paving, palms) };
