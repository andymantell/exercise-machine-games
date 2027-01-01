// The cream house with three dormers behind Telegraph Tower, St Mary's, OpenStreetMap 1239855430: one range under blue slates with black gutters, its slated porch with an oiled door, old climbers on wires across its front, the open lean-to at its west end and its garden.
// From P409, taken from the top of Telegraph Tower, whose camera was solved with the laser survey (0.7 pixels). H: u along the front from its west end, o out towards the tower. Metres over mean sea.
// Judged, not seen: the back, both end walls and what stands against them; how the lean-to goes on behind. Left out: the word on the plate over the door, too small to read, and some white frames behind the east end that could be anything.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { plankBench, roundPot } from '../kit/furniture.js';
import { leafMound, looseHedge, set, wiredClimber } from '../kit/planting.js';
import { rimBuoy, sheetedHeap } from '../kit/quayside.js';
import { slatedDormer } from '../kit/roofs.js';
import { gabledBlock, gabledCross } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

const H = new Frame(1212.63, -2129.06, 0.9336, -0.3582), L = 11.9, BACK = -8.56, R = -4.28, TOP = 55.5, EAVE = 52.25, FOOT = 47.9, G = 48.55, P = 6.02;
const CREAM = { look: of('render', 0xf7eadb) }, TRIM = of('render', 0xf7f5f0), BLACK = gloss(0x1f2226, 'black'), FRAME = gloss(0x39433f, 'black'), OILED = gloss(0xa05c1a, 'red'), LEAD = gloss(0xd5d8da, 'grey'), POSTS = of('boards', 0x5d3026);
const COVER = of('slate', 0x5e636e), SLATES = { slate: [0x5b606c, 0x60656f, 0x575c68, 0x646974, 0x5d626d], growth: [0x7f8079, 0x8a8a80], wide: 0.25, gauge: 0.17, vary: 0.03, grown: lichen({ ridge: 0.03, all: 0.02, long: L, seed: 5 }) }, CREST = of('concrete', 0x63676f);
// A black window of two lights with a bar across each.
const light = (u0, u1, y0, y1, more) => casement(u0, u1, y0, y1, { split: [0.5], grid: [1, 2], curtains: false }, { paint: FRAME, deep: 0.09, frame: 0.055, ...more });
const LOW = [[2.0, 3.05, 49.45, 50.76], [8.92, 9.98, 49.48, 50.8]];

function house(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2;
  gabledBlock(m, H, { u0: 0, u1: L, ridge: [R, TOP], front: { o: 0, eave: [0.31, EAVE] }, back: { o: BACK, eave: [BACK - 0.31, EAVE] }, foot: FOOT, over: [0.2, 0.2], barge: { look: BLACK, high: 0.17 }, fascia: BLACK, cover: COVER, slates: SLATES, crest: CREST, seed: 5, walls: {
    front: { ...CREAM, holes: LOW.map((w) => light(...w)) },
    back: { ...CREAM, holes: [light(1.6, 2.65, 49.6, 50.8), light(4.2, 5.25, 49.6, 50.8), { u0: 6.6, u1: 7.5, y0: 48.6, y1: 50.65, style: 'door', leaf: 'half', paint: OILED, sill: false, deep: 0.1 }, light(9.1, 10.15, 49.6, 50.8)] },
    left: { ...CREAM, holes: [light(R - 0.5, R + 0.5, 52.5, 53.6)] }, right: { ...CREAM, holes: [light(R - 0.5, R + 0.5, 52.5, 53.6)] } } });
  for (const mid of [2.6, 6.05, 9.5]) {
    slatedDormer(m, H, { mid, half: 0.75, face: -0.05, back: -2.3, foot: 52.2, eave: 53.66, top: 54.26, lip: 0.2, over: 0.14, clad: TRIM, cheeks: of('slate', 0x2f3238), slates: { ...SLATES, grown: () => 0.02 }, board: BLACK, ridge: CREST, seed: Math.round(mid * 7), win: { half: 0.5, y0: 52.43, y1: 53.4, style: { split: [0.5], grid: [1, 2], curtains: false }, more: { paint: FRAME, frame: 0.055 } } });
    if (some) for (const s of [-1, 1]) { const q = [[mid, 54.3], [mid + s * 0.97, 53.53], [mid + s * 0.97, 53.33], [mid, 54.08]]; m.flat(H, q.map(([u, y]) => [u, 0.1, y]), [0, 1, 0], { ...BLACK, whole: true }); m.flat(H, [[mid, 0.1, 54.08], [mid + s * 0.97, 0.1, 53.33], [mid + s * 0.97, -0.06, 53.33], [mid, -0.06, 54.08]], [0, 0, -1], BLACK); }
    if (fine) for (const s of [-1, 1]) { const u = mid + s * 0.98; m.flat(H, [[u - 0.09, -0.93, 53.48], [u + 0.09, -0.93, 53.48], [u + 0.09, -1.15, 53.67], [u - 0.09, -1.15, 53.67]], [0, 1, 1.3], { ...LEAD, whole: true }); m.box(H, mid + s * 0.62 - 0.07, mid + s * 0.62 + 0.07, -0.05, 0.02, 52.3, 52.42, TRIM); }
  }
  gabledCross(m, H, { way: 1, mid: P, half: 1.12, from: 0, to: 1.28, top: 51.65, eave: [1.32, 50.62], foot: FOOT, over: 0.13, cover: COVER, slates: { ...SLATES, grown: () => 0.03 }, crest: CREST, barge: { look: BLACK, high: 0.17 }, seed: 17, walls: {
    low: { ...CREAM }, high: { ...CREAM }, end: { ...CREAM, holes: [{ u0: P - 0.46, u1: P + 0.46, y0: 48.64, y1: 50.74, style: 'door', leaf: 'farm', paint: OILED, sill: false, deep: 0.09 }] } } });
  if (some) { const S = of('concrete', 0x8d8a82), edge = of('concrete', 0xb6b1a5); m.box(H, 5.42, 6.6, 1.28, 1.92, 47.9, 48.64, S, { back: true }); m.box(H, 5.38, 6.64, 1.9, 1.98, 47.9, 48.66, edge, { back: true }); }
  // the lean-to: a clear roof on brown posts, slats at its back
  { const clear = { ...gloss(0xdde3e4), whole: true }, y = (o) => 51.55 - 0.025 * o, q = [[-1.5, 0.05], [0.02, 0.05], [0.02, -3.25], [-1.5, -3.25]].map(([u, o]) => [u, o, y(o) + (u < 0 ? 0 : 0.12)]); m.flat(H, q, [0, 0, 1], clear); m.flat(H, q.map(([u, o, h]) => [u, o, h - 0.03]), [0, 0, -1], clear);
    for (const o of [0, -3.15]) { m.box(H, -1.42, -1.28, o - 0.07, o + 0.07, FOOT, y(o) - 0.02, { ...POSTS, whole: true }, { back: true }); if (some) m.box(H, -1.42, 0, o - 0.04, o + 0.04, y(o) - 0.17, y(o) - 0.03, POSTS, { back: true, under: true }); } if (some) m.box(H, -1.42, -1.33, -3.15, 0, 51.38, 51.54, POSTS, { back: true, under: true });
    if (some) for (let i = 0, n = fine ? 11 : 4; i < n; i++) { const h = 2.5 / n; m.box(H, -1.3, -0.02, -3.24, -3.2, 48.7 + i * h, 48.7 + i * h + h * 0.72, of('boards', i % 2 ? 0x6b6246 : 0x746a4c), { back: true, under: true }); } }
  if (!fine) return;
  for (const u of [1.65, 4.25, 7.9, 10.35]) { m.pipe(H, u, 0.05, G - 0.1, 52.2, gloss(0x3a2f2c, 'black')); if (near) for (const y of [49.1, 50.3, 51.5]) m.box(H, u - 0.07, u + 0.07, 0, 0.1, y - 0.025, y + 0.025, BLACK, { under: true }); }
  for (const [a, b, y, z] of LOW) { m.box(H, a - 0.06, b + 0.06, -0.05, 0.05, y - 0.07, y, TRIM, { under: true }); for (const [p, q, r, s] of [[a - 0.09, a, y, z + 0.08], [b, b + 0.09, y, z + 0.08], [a, b, z, z + 0.08]]) m.box(H, p, q, 0, 0.014, r, s, TRIM, { under: true }); }
  m.box(H, 5.85, 6.2, 1.28, 1.3, 50.89, 51.0, gloss(0x2c2926, 'black'), { under: true }); for (const u of [5.2, 6.85]) m.box(H, u - 0.05, u + 0.05, 1.28, 1.36, 50.42, 50.58, gloss(0xe7e5df), { under: true });
}

// The old climbers, each from its own root, along the lowest three of five wires; a green crown where one turns behind a pipe.
function climbers(m) {
  const wires = [51.5, 51.0, 50.5, 49.95, 49.3].flatMap((y) => [[0.1, 4.85, y], [7.2, L - 0.1, y]]).filter(([, , y]) => y > 50.9 || y < 49.4); for (const y of [50.5, 49.95]) wires.push([0.1, 1.95, y], [3.1, 4.85, y], [7.2, 8.86, y], [10.04, L - 0.1, y]);
  wiredClimber(m, H, { wires, seed: 3, leaves: 190, wood: 0x43382b, looks: [0x333c1d, 0x3f4a24, 0x2a321a, 0x4a522b, 0x463b24].map((c) => of('render', c)), arms: [
    { r: 0.05, line: [[2.62, 48.55], [2.5, 48.95], [1.95, 49.25], [1.5, 49.6], [1.25, 50.0], [1.15, 50.45], [0.25, 50.5]] }, { r: 0.028, line: [[1.3, 49.85], [0.8, 49.95], [0.02, 49.97]] }, { r: 0.025, line: [[1.15, 50.45], [1.7, 50.5]] }, { r: 0.03, line: [[1.3, 50.0], [0.95, 50.2], [0.75, 50.48]] },
    { r: 0.03, line: [[2.5, 48.95], [2.9, 49.25], [4.15, 49.3]] }, { r: 0.045, line: [[4.38, 48.5], [4.4, 49.3], [4.33, 50.2], [4.4, 50.75]] }, { r: 0.026, line: [[4.35, 50.4], [3.7, 50.5]] }, { r: 0.026, line: [[4.35, 50.45], [4.72, 50.1], [4.6, 49.3]] },
    { r: 0.04, line: [[7.72, 48.5], [7.75, 49.25], [7.25, 49.3]] }, { r: 0.034, line: [[7.75, 49.2], [8.6, 49.3], [9.7, 49.28]] }, { r: 0.03, line: [[7.75, 49.2], [7.72, 49.9], [8.8, 49.95]] }, { r: 0.022, line: [[7.74, 49.8], [7.7, 50.5], [8.25, 50.52]] }] });
}

const GREY_LEAF = [0x454f31, 0x515b3b, 0x384128, 0x5e6848, 0x2f3822].map((c) => of('render', c)), DARK_LEAF = [0x3f4f30, 0x4b5c38, 0x33422a, 0x586a42].map((c) => of('render', c)), HEADS = [0xb9b99c, 0xa9ab8c, 0xc6c4a8].map((c) => of('render', c));
function garden(m) {
  const at = (u, o, y = G) => { const [x, , z] = H.at(u, o, 0); return [x, z, y]; }, some = m.level > 0.5, fine = m.level > 1;
  looseHedge(m, H, [[5.2, 10.3], [7.9, 10.05], [10.9, 9.9]], G - 0.1, { high: 1.25, wide: 1.5, step: 0.5, many: 1500, looks: [0x46351f, 0x524024, 0x3a2d1b, 0x504b26, 0x493a1e], under: 0x3d2f1b, seed: 6 });
  // the patch of old concrete beside it, and the same tall bushes on along the bungalows' boundary
  { const C = { ...of('concrete', 0x9a948a), whole: true }, y = (u, o) => 48.72 - 0.035 * (u - 3.5) + 0.034 * (o - 6.5); for (let j = 0; j < (fine ? 4 : 1); j++) { const d = fine ? 1.1 : 4.5, a = 6.5 + j * d; m.flat(H, [[3.55, a], [5.15, a], [5.15, a + d], [3.55, a + d]].map(([u, o]) => [u, o, y(u, o) + 0.05]), [0, 0, 1], C); } }
  [[1230.9, -2117.4, 1.7, 3.6], [1233.4, -2117, 2.0, 4.5], [1236.3, -2116.6, 2.2, 5.0], [1239.3, -2117, 2.2, 5.3], [1242.4, -2117.2, 2.3, 5.1], [1245.4, -2117.6, 2.2, 5.5], [1248.4, -2117.8, 2.4, 6.3], [1251.4, -2118, 2.2, 5.7]].forEach(([x, z, r, h], i) => leafMound(m, [x, z, G - 0.3], r, h, { looks: GREY_LEAF, flowers: 0.05, flower: HEADS, petal: 0.1, many: 270, size: 0.115, crown: 0.5, loose: 1.8, afar: [of('render', 0x485237)], seed: 40 + i }));
  // the great daisy bushes towards the tower, grey leaves and pale heads
  for (const [u, o, r, h, k] of [[12.6, 3.4, 1.5, 2.3, 0], [13.6, 6.6, 1.9, 2.9, 0], [12.5, 9.6, 1.6, 2.4, 1], [15.2, 9.9, 2.1, 3.1, 0], [13.6, 12.8, 1.9, 2.7, 0], [16.6, 13.4, 2.0, 3.0, 1]]) leafMound(m, at(u, o, G - 0.2), r, h, { looks: k ? DARK_LEAF : GREY_LEAF, flowers: k ? 0.01 : 0.05, flower: HEADS, petal: 0.07, many: 520, size: 0.085, crown: 0.7, loose: 1.6, afar: [of('render', k ? 0x465534 : 0x485237)], seed: Math.round(u * 3 + o) });
  if (!some) return;
  for (const [u, o, r, h, k] of [[3.6, 5.1, 0.75, 0.85, 1], [0.7, 0.55, 0.45, 0.5, 1], [5.05, 1.75, 0.36, 0.5, 0], [7.15, 1.55, 0.4, 0.5, 0], [3.3, 0.45, 0.4, 0.42, 1]]) leafMound(m, at(u, o), r, h, { looks: k ? DARK_LEAF : GREY_LEAF, many: 900, size: 0.05, loose: 1.6, afar: [of('render', 0x4c5b3b)], seed: Math.round(u * 9) });
  if (!fine) return;
  roundPot(m, H, 2.95, 7.45, G + 0.1, { r: 0.29, high: 0.5, tones: [0xd9b32c] }); leafMound(m, at(2.95, 7.45, G + 0.54), 0.24, 0.2, { flowers: 0.35, flower: [0xc8568c, 0xd677a2].map((c) => of('render', c)), many: 1600, size: 0.035, seed: 4 }); rimBuoy(m, H, 3.6, 6.5, G + 0.1, { r: 0.36, w: 0.66, turn: 0.5, look: gloss(0x86cdaa), hole: 0.04 });
  for (const [u, t] of [[4.95, 0xa8a89e], [5.35, 0x8d5a42], [6.78, 0x8d5a42], [7.02, 0x77776f]]) roundPot(m, H, u, 1.55 + (u > 6 ? 0.1 : 0), G, { r: 0.15, high: 0.28, tones: [t] });
  plankBench(m, H, 7.3, 8.15, 0.12, 0.5, G, 0x24272a, 0.45); m.box(H, 7.4, 7.95, 0.62, 0.95, G - 0.05, G + 0.24, of('concrete', 0xb5b6b2), { back: true });
  // two things under pale sheets and a grey one on the lawn behind the hedge; a low store with a pale lid at the house's east side
  sheetedHeap(m, H, 8.1, 6.3, G, { l: 1.5, w: 0.9, high: 0.42, turn: 0.2, look: of('render', 0xe5e1cf), seed: 3 }); sheetedHeap(m, H, 10.35, 5.6, G, { l: 2.1, w: 1.1, high: 0.6, turn: 0.1, look: of('render', 0xe2e4e6), seed: 5 }); sheetedHeap(m, H, 11.1, 3.9, G, { l: 1.9, w: 1.2, high: 0.85, turn: -0.2, look: of('render', 0x8f9a98), seed: 8 });
  set(m, H, [['tuft', 1.9, 8.1, G, 0.3], ['tuft', 4.4, 4.2, G, 0.25], ['tuft', 0.5, 3.1, G, 0.28]]);
}
function store(m) { const W = of('boards', 0x6f7a6c); m.box(H, 13.9, 15, -7.8, -6.2, G - 0.6, 50.83, W, { back: true }); m.box(H, 13.8, 15.1, -7.92, -6.08, 50.83, 50.95, { ...of('sheet', 0xc9cfcf), whole: true }, { back: true, under: true }); }

export const THREE_DORMERS = { 1239855430: built(house, climbers, garden, store) };
