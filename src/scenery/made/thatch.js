// Thatch, Dolphin Town, Tresco: a white cottage across the lane from the churchyard gate, its front of big limewashed stones over a black foot, and behind the ridge one long slope of slates that comes down low over the back rooms.
// Solved with St Nicholas' Church from eight photographs at once: P1312 (the front), P1204 and P1205 (from the air, years later). Two looks: P1312 has grey stacks and a red door; by P1204 the stacks are white and the door blue-grey. This is P1312's.
// F: u along the front from its left corner to the right, o out to the lane, heights over mean sea.
// Judged: the west gable, a small dark shape in P1204 and P1205, drawn as bare grey stone with the two pipes they show; the east gable and the back, which no photograph shows, left plain and white. The wire that comes to the left stack in P1312 is left out: where it comes from is not in any photograph.
import OWN from './own.gen.js';
import { plant } from '../garden.js';
import { boulder } from '../kit.js';
import { Frame } from '../parts.js';
import { gloss, hexes, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { bentPipe, nameplate } from '../kit/fittings.js';
import { roadLine } from '../kit/ground.js';
import { gabledBlock, GREY_RUBBLE, PAINTED_RUBBLE } from '../kit/walls.js';
import { paintedGap, paintedSash, twinDoor } from '../kit/windows.js';
import { heapedWall } from '../kit/yardwalls.js';

export const F = new Frame(-826.24, -5440.15, 0.9491, 0.3149);
const L = 8.67, FOOT = 4.28, RIDGE = [-2.17, 9.78], WHITE = of('render', 0xdcdeda), BLACK = gloss(0x25272b, 'black'), GREY = gloss(0x9ea39f, 'grey'), MAHOGANY = gloss(0x5f2a20, 'brown');
const LIME = { ...PAINTED_RUBBLE, high: [0.2, 0.42], long: [0.28, 0.95], rag: 0.055, swell: 0.022, rough: 0.014, split: 0.3 };
const pane = (u0, u1, y0, y1) => paintedGap(u0 - 0.035, u1 + 0.035, y0, y1 + 0.03, { band: 0.11, reveal: WHITE, tell: 0.05 }), PANES = [pane(1.94, 2.73, 6.95, 7.97), pane(5.98, 6.82, 6.89, 7.86), pane(1.81, 2.65, 5.17, 6.38), pane(6.2, 7.0, 5.15, 6.25)], DOOR = twinDoor(3.91, 4.66, 4.57, 6.3, MAHOGANY, { deep: 0.2, metal: gloss(0xc9a860, 'yellow') });
const SLATES = { wide: 0.33, gauge: 0.225, vary: 0.13, thick: 0.022, slate: [0x5d5b5a, 0x646261, 0x565555, 0x6a6764, 0x5b5a5b], growth: [0x857d70, 0x8d8474, 0x7c766c], grown: (u, v) => 0.04 + 0.5 * Math.max(0, Math.sin(u * 0.9 + 0.4) * Math.sin(v * 2.1 + u * 0.35) - 0.55) };

function house(m) {
  const fine = m.level > 1, near = m.level > 2; gabledBlock(m, F, { u0: 0, u1: L, ridge: RIDGE, front: { o: 0, eave: [0.1, 8.28] }, back: { o: -8.11, eave: [-8.21, 6.74] }, foot: FOOT, over: [0.11, 0.11], slates: SLATES, cover: of('slate', 0x5f5d5c), crest: of('concrete', 0x77736c), spout: GREY, barge: { look: BLACK, high: 0.13 },
    walls: { front: { stone: LIME, holes: [...PANES, DOOR] }, back: { stone: { ...LIME, swell: 0 } }, left: { stone: { ...GREY_RUBBLE, tones: hexes([0x6f6d69, 0x787570, 0x66645f, 0x7f7b73, 0x716c65]), look: of('rubble', 0x74716b) } }, right: { stone: { ...LIME, swell: 0 } } }, seed: 4 });
  m.box(F, 0.02, L - 0.02, 0, 0.075, 8.08, 8.24, BLACK, { under: true, back: true }); for (const [a, b, p, q] of [[-0.05, 3.91, 4.83, 4.803], [4.66, L + 0.05, 4.798, 4.77]]) { m.flat(F, [[a, 0.055, FOOT], [b, 0.055, FOOT], [b, 0.055, q], [a, 0.055, p]], [0, 1, 0], BLACK); m.flat(F, [[a, 0.055, p], [b, 0.055, q], [b, 0, q], [a, 0, p]], [0, 0, 1], BLACK); for (const [u, w] of [[a, -1], [b, 1]]) m.flat(F, [[u, -0.02, FOOT], [u, 0.055, FOOT], [u, 0.055, u === a ? p : q], [u, -0.02, u === a ? p : q]], [w, 0, 0], BLACK); }
  for (const h of PANES) { paintedSash(m, F, h, 0, BLACK); if (fine) { const a = h.u0 - 0.08, b = h.u1 + 0.07, y = h.y0 - 0.055; m.flat(F, [[a, -0.02, y + 0.03], [b, -0.02, y + 0.03], [b, 0.11, y], [a, 0.11, y]], [0, 0.3, 1], SILL); m.box(F, a, b, 0, 0.11, y - 0.045, y, SILL, { under: true }); } }
  const stack = (u0, u1, y1, pots, seed) => { laidStack(m, F, { u0, u1, o0: -2.5, o1: -1.8, y0: 8.9, y1: y1 - 0.2 }, { look: CEMENT, stain: { marks: [0x605e55, 0x8f8b7c, 0x55534b, 0x9a9583], much: 0.5 } }, { look: CEMENT, high: 0.2, over: 0.03 }, pots, of('concrete', 0xa2523a), seed); if (fine) m.box(F, u0 - 0.02, u1 + 0.02, -1.82, -1.72, 9.44, 9.57, of('render', 0xb9bab4), { under: true }); };
  stack(0.05, 0.76, 10.43, [[0.4, -2.15, 'red']], 3); stack(7.85, 8.56, 10.48, [], 5);
  if (!fine) return;
  m.box(F, 3.83, 4.75, -0.22, 0.2, 4.42, 4.57, of('concrete', 0x6a6c6c), { under: true }); nameplate(m, F, 3.37, 3.79, 6.07, 6.22, [['thatch', 6.11, 0.3]], 0.062, 0.045);
  m.box(F, 3.12, 3.54, 0, 0.17, 5.06, 5.69, gloss(0xb4b6b2, 'grey'), { under: true }); if (near) { m.box(F, 3.11, 3.55, 0.15, 0.175, 5.05, 5.705, gloss(0xbdbfbb, 'grey'), { under: true }); m.box(F, 3.17, 3.185, 0.17, 0.18, 5.34, 5.38, BLACK); for (const [a, b] of [[3.25, 3.2], [3.36, 3.28]]) bentPipe(m, F, [[a, 0.08, 5.07], [b + 0.05, 0.09, 4.88], [b, 0.1, 4.63], [3.2, 0.11, 4.48]], BLACK, 0.011); m.box(F, 6.74, 6.9, 0.04, 0.055, 4.5, 4.6, of('render', 0x17181a)); }
  bentPipe(m, F, [[-0.07, 0.15, 8.24], [-0.07, 0.06, 8.0], [-0.07, 0.06, 4.7]], GREY, 0.034); const W = F.across(0, 0, -1), k = Math.sign((W.at(1, 0, 0)[0] - W.at(0, 0, 0)[0]) * F.n[0] + (W.at(1, 0, 0)[2] - W.at(0, 0, 0)[2]) * F.n[1]); for (const [o, y] of [[-0.9, 8.6], [-3.6, 8.5]]) bentPipe(m, W, [[k * o, 0.06, y], [k * o, 0.06, 4.8]], GREY, 0.04);
}
const SILL = of('concrete', 0x53555a), CEMENT = of('concrete', 0x77756a);

// The lane before it: where old concrete meets the tar, the boulders on the verge, and the wall of field stones under a clipped hedge to the right.
function lane(m) {
  if (m.level < 2) return; const line = (pts) => pts.map(([u, o, y]) => { const [x, , z] = F.at(u, o, 0); return [x, z, y]; }), DARK = of('concrete', 0x4d4b48);
  if (m.level > 2) { roadLine(m, line([[0.08, 9.3, 4.96], [0.3, 8.2, 4.93], [0.7, 7.18, 4.89], [1.35, 5.95, 4.88], [2.21, 4.95, 4.86], [3.3, 4.35, 4.84], [4.6, 3.95, 4.81], [6.2, 3.4, 4.74], [7.85, 2.74, 4.67]]), { wide: 0.07, look: DARK }); roadLine(m, line([[3.7, 10.06, 4.91], [3.68, 9.1, 4.89], [3.82, 8.18, 4.87], [4.36, 7.32, 4.84], [5.2, 6.7, 4.81], [6.2, 6.15, 4.77]]), { wide: 0.06, look: DARK }); }
  const S = (u, o, y, size, turn, seed) => boulder(m, F, u, o, y + size[2] * 0.3, size, turn, seed, { tones: hexes([0xa8998a, 0x9c8e80, 0xb3a594]), square: 0.45, rough: 0.08 }); S(-1.52, 10.9, 4.98, [0.6, 0.45, 0.24], 0.2, 3); S(-0.6, 10.15, 4.88, [0.64, 0.45, 0.34], -0.15, 7); S(-0.35, 11.5, 4.95, [0.42, 0.4, 0.2], 0.5, 11);
  heapedWall(m, F, [[8.85, -0.4, 4.45, 5.18], [10.3, -0.8, 4.42, 5.16], [12.2, -1.55, 4.4, 5.14]], { tones: hexes([0x8a8074, 0x9a9083, 0x7b7267, 0xa59a8b]), side: 1, wide: 0.5, size: 0.3, seed: 5, shape: { square: 0.5, rough: 0.08, cut: 3 } });
}
export function thatch(mesh, level_, _, Maker) { const m = new Maker(mesh, level_); house(m); lane(m); if (m.level > 1) plant(m.mesh, OWN.gardens.thatch, m.level); }
export const THATCH = { 232610399: thatch };
