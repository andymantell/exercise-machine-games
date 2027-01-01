// The cream house with two dormers behind Telegraph Tower, St Mary's, OpenStreetMap 233413386: a tall range and a lower east wing under grey-blue slates with red ridge tiles, white dormers and sashes, a slated porch, two rooflights, and its garden of cabbage palm and daisy bushes.
// From P409, taken from the top of Telegraph Tower, whose camera was solved with the laser survey (0.9 pixels), and the survey for the arm behind. T: u along the front from its west end, o out towards the tower. Metres over mean sea.
// Judged, not seen: the back, the arm behind but for the end of its ridge, the west and east ends, how deep the porch is, and the ground floor right of it, which the bushes hide in the photo.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { forkedPalm, leafMound, set } from '../kit/planting.js';
import { hippedArm, slatedDormer } from '../kit/roofs.js';
import { gabledBlock, gabledCross } from '../kit/walls.js';
import { boxSash } from '../kit/windows.js';

const T = new Frame(1225.3, -2139.55, 0.9346, -0.3558), W = 9.42, E = 15.15, R = -3.76, FOOT = 47.8, G = 48.5, P = 4.74, A = 12.05;
const CREAM = { look: of('render', 0xefe0b8) }, TRIM = of('render', 0xf7f5f0), BLACK = gloss(0x26292d, 'black'), PIPE = gloss(0x3f2c27, 'black'), LEAD = gloss(0xd5d8da, 'grey');
const COVER = of('slate', 0x666a74), SLATES = { slate: [0x646872, 0x686c76, 0x60646e, 0x6c707a, 0x666a73], growth: [0x7f8079, 0x8a8a80], wide: 0.25, gauge: 0.18, vary: 0.03, grown: lichen({ ridge: 0.02, all: 0.02, long: E, seed: 5 }) }, CREST = of('concrete', 0x7d5446), DARK_CREST = of('concrete', 0x4a4c52);
const sash = (u0, u1, y0, y1, more) => boxSash(u0, u1, y0, y1, 2, { frame: 0.06, style: { curtains: false }, ...more });
const FRONT = [sash(2.3, 2.98, 49.3, 50.55), sash(7.2, 7.88, 49.3, 50.55)], WING = [sash(10.9, 11.6, 49.3, 50.45), sash(13.3, 14.0, 49.3, 50.45)];
const roofed = { cover: COVER, slates: SLATES, crest: CREST, foot: FOOT, spout: BLACK };

function house(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2;
  gabledBlock(m, T, { u0: 0, u1: W, ridge: [R, 55.24], gaps: [[2.0, 3.22], [6.25, 7.47]], front: { o: 0, eave: [0.28, 52.4] }, back: { o: -7.52, eave: [-7.8, 52.4] }, over: [0.04, 0.04], barge: { look: TRIM, high: 0.15 }, ...roofed, seed: 3, walls: {
    front: { ...CREAM, sill: 52.0, holes: FRONT }, back: { ...CREAM, holes: [sash(1.6, 2.5, 49.4, 50.55), sash(5.2, 6.1, 49.4, 50.55)] }, left: { ...CREAM }, right: { ...CREAM } } });
  gabledBlock(m, T, { u0: W, u1: E, ridge: [-4.1, 54.12], front: { o: -0.39, eave: [-0.11, 51.32] }, back: { o: -7.8, eave: [-8.08, 51.32] }, over: [0, 0.06], barge: { look: TRIM, high: 0.15 }, fascia: BLACK, ...roofed, seed: 11, walls: {
    front: { ...CREAM, holes: WING }, back: { ...CREAM }, left: { ...CREAM }, right: { ...CREAM } } });
  gabledCross(m, T, { way: -1, mid: A, half: 2.85, from: -4.1, to: -10.4, top: 53.9, eave: [3.1, 51.64], over: 0.06, barge: { look: TRIM, high: 0.15 }, fascia: BLACK, ...roofed, seed: 19, walls: {
    low: { ...CREAM }, high: { ...CREAM }, end: { ...CREAM, holes: [sash(A - 0.55, A + 0.55, 49.4, 50.6)] } } });
  for (const [a, b] of [[-0.04, 2], [3.22, 6.25], [7.47, W]]) m.box(T, a, b, 0, 0.23, 52.22, 52.36, BLACK, { under: true, back: true });
  for (const mid of [2.61, 6.86]) {
    slatedDormer(m, T, { mid, half: 0.6, face: 0.01, back: -2.1, foot: 51.9, eave: 53.38, top: 53.9, lip: 0.1, over: 0.12, clad: TRIM, cheeks: of('slate', 0x4a4d54), slates: { ...SLATES, grown: () => 0.02 }, board: TRIM, ridge: CREST, seed: Math.round(mid * 7), holes: [sash(mid - 0.38, mid + 0.38, 52.14, 53.25, { deep: 0.06 })], win: { half: 0.38, y0: 52.14, y1: 53.25 } });
    if (some) m.box(T, mid - 0.44, mid + 0.44, -0.06, 0.09, 52.05, 52.13, TRIM, { under: true });
    if (fine) for (const s of [-1, 1]) { const u = mid + s * 0.68; m.flat(T, [[u - 0.07, -0.95, 53.3], [u + 0.07, -0.95, 53.3], [u + 0.07, -1.13, 53.45], [u - 0.07, -1.13, 53.45]], [0, 1, 1.3], { ...LEAD, whole: true }); }
  }
  // the porch, its black boards outside a white one
  gabledCross(m, T, { way: 1, mid: P, half: 1.02, from: 0, to: 1.2, top: 51.84, eave: [1.3, 50.86], over: 0.14, cover: COVER, slates: { ...SLATES, slate: [0x4f5259, 0x54575e, 0x4b4e55], grown: () => 0.03 }, crest: DARK_CREST, foot: FOOT, spout: null, barge: { look: BLACK, high: 0.14 }, seed: 17, walls: {
    low: { ...CREAM }, high: { ...CREAM }, end: { ...CREAM, holes: [{ u0: P - 0.44, u1: P + 0.46, y0: 48.56, y1: 50.42, style: 'door', leaf: 'half', paint: gloss(0x3c3f42, 'black'), sill: false, deep: 0.1 }] } } });
  if (some) { for (const s of [-1, 1]) m.flat(T, [[P, 1.3, 51.68], [P + s * 1.2, 1.3, 50.78], [P + s * 1.2, 1.3, 50.66], [P, 1.3, 51.55]], [0, 1, 0], { ...TRIM, whole: true }); m.box(T, P - 0.75, P + 0.75, 1.2, 1.85, FOOT, 48.55, of('concrete', 0x9d998f), { back: true }); }
  // the open store at the east end, its hipped roof on posts
  hippedArm(m, T, { u0: E, u1: 17.05, ridge: [-4.4, 51.65], front: [-3.25, 50.8], back: [-5.55, 50.8], hip: { right: 0.55 }, slates: { ...SLATES, grown: () => 0.03 }, cover: COVER, tones: [0x754e42, 0x7f5647], spout: some ? PIPE : null, seed: 23 });
  m.flat(T, [[E, -3.3, 50.72], [17, -3.3, 50.72], [17, -5.5, 50.72], [E, -5.5, 50.72]], [0, 0, -1], { ...of('boards', 0x4a3a30), whole: true }); m.box(T, E, 16.95, -5.45, -5.35, FOOT, 50.74, { ...of('boards', 0x5b4a3c), whole: true }, { back: true });
  for (const o of [-3.35, -5.4]) m.box(T, 16.85, 16.97, o - 0.06, o + 0.06, FOOT, 50.74, { ...of('boards', 0x5b4a3c), whole: true }, { back: true });
  if (!some) return;
  for (const [u0, u1] of [[10.87, 11.58], [13.3, 14.0]]) m.skylight(T, { u0, u1, mid: -4.1, ridge: 54.16, o: -0.11, y: 51.36, from: 0.27, to: 0.53, sash: BLACK });
  if (!fine) return;
  if (near) m.mesh.bar(T.at(E + 0.05, -4.4, 51.68), T.at(16.5, -4.4, 51.68), 0.07, CREST, 8);
  for (const [u, o, top] of [[0.45, 0.06, 52.3], [3.5, 0.06, 52.3], [9.25, 0.06, 52.3], [14.95, -0.33, 51.2]]) { m.pipe(T, u, o, G - 0.1, top, PIPE); if (near) for (const y of [49.2, 50.4, 51.5]) if (y < top - 0.2) m.box(T, u - 0.07, u + 0.07, o - 0.06, o + 0.05, y - 0.025, y + 0.025, PIPE, { under: true }); }
  for (const [list, o] of [[FRONT, 0], [WING, -0.39]]) for (const w of list) m.box(T, w.u0 - 0.06, w.u1 + 0.06, o - 0.05, o + 0.05, w.y0 - 0.07, w.y0, TRIM, { under: true });
  // the black lantern over the porch door
  m.box(T, P + 0.08, P + 0.2, 1.2, 1.32, 50.72, 50.92, BLACK, { under: true });
}

const look = (list) => list.map((c) => of('render', c)), GREY_LEAF = look([0x5a6448, 0x667052, 0x4b553b, 0x737d60, 0x404a31]), DARK_LEAF = look([0x34472a, 0x3f5433, 0x2b3c24, 0x4a603a]), HEADS = look([0xc3c2ab, 0xb2b49a, 0xd0ceb8]), CLIPPED = look([0x4d6b2c, 0x587836, 0x425d26, 0x638440]);
function garden(m) {
  const at = (u, o, y = G) => { const [x, , z] = T.at(u, o, 0); return [x, z, y]; };
  // the clipped green shrub at the corner
  for (const [u, o, r, h] of [[-0.3, 3.1, 0.8, 2.15], [0.7, 3.0, 0.8, 2.25]]) leafMound(m, at(u, o, G - 0.2), r, h, { looks: CLIPPED, many: 900, size: 0.055, crown: 0.8, afar: look([0x50702f]), seed: 3 + Math.round(u * 2 + 2) });
  forkedPalm(m, T, { at: [8.3, 2.4], foot: G, fork: 51.2, r: 0.13, heads: [[8.25, 2.4, 51.75, 2.1], [8.6, 2.6, 51.3, 1.9], [7.9, 2.5, 51.2, 1.7]], kind: 'mosscrown', afar: 0x5a6a3c });
  // the great daisy bushes, grey leaves and pale heads, dark shrubs among them
  for (const [u, o, r, h, k] of [[2.4, 5.0, 1.3, 1.35, 0], [4.3, 5.3, 1.5, 2.0, 0], [6.5, 4.7, 1.6, 2.45, 0], [8.6, 5.2, 1.6, 2.85, 1], [10.6, 4.8, 1.6, 2.4, 0], [12.7, 4.9, 1.7, 2.7, 0], [14.9, 4.7, 1.7, 2.5, 1], [5.2, 8.2, 1.9, 2.5, 0], [8.4, 8.6, 2.0, 2.8, 0], [11.7, 8.3, 2.0, 2.8, 1], [14.6, 8.2, 2.0, 2.9, 0], [17.4, 6.6, 1.9, 2.8, 0]]) leafMound(m, at(u, o, G - 0.25), r, h, { looks: k ? DARK_LEAF : GREY_LEAF, flowers: k ? 0.01 : 0.08, flower: HEADS, petal: 0.08, many: 420, size: 0.09, crown: 0.7, loose: 1.7, afar: look([k ? 0x3d5030 : 0x5b6548]), seed: Math.round(u * 3 + o) });
  // a shrub gone bronze by the wing
  leafMound(m, at(11.3, 1.4, G - 0.1), 0.7, 2.8, { looks: look([0x7a6a35, 0x6a6a38, 0x8a7440, 0x585f30]), many: 700, size: 0.08, loose: 2, afar: look([0x72683a]), seed: 8 });
  if (m.level > 1) set(m, T, [['tuft', 1.9, 1.1, G, 0.28], ['tuft', 6.6, 1.3, G, 0.25], ['tuft', 3.3, 0.5, G, 0.22]]);
}

export const TWO_DORMERS = { 233413386: built(house, garden) };
