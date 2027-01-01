// The houses on the slope behind the Strand's roofs, Hugh Town: the one with sloping dormers (OpenStreetMap 232913853) and the long low bungalow with the conservatory (233003470) with a flat-roofed store behind it (992433872).
// From P207, P131, P127 and P120 over the Strand and P84 from the air, solved together within about a pixel, with the laser survey. Only the upper floors show over the roofs in front.
// D: u along the side to the harbour from its east end, o out to the harbour. K: u along the side to the harbour from its north-east end. Heights are above mean sea level.
// Judged: D's lower storey to the harbour (P84 shows dark glass there, no more), its south side and its east gable's window; K's back and its far gable, the door and the two windows its bushes hide. The store is in no photograph: the survey gives its size and its flat roof.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { plainPot } from '../kit/chimneys.js';
import { downpipe } from '../kit/fittings.js';
import { leafMound } from '../kit/planting.js';
import { glazedLean } from '../kit/porches.js';
import { edgedFelt, shedDormer, tileSlope } from '../kit/roofs.js';
import { gabledBlock, laidBox } from '../kit/walls.js';

const UPVC = gloss(0xf3f4f3);
const pane = (u0, u1, y0, y1, split = [], more = {}) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)) }, make: 'casement', paint: UPVC, frame: 0.07, deep: 0.1, ajar: false, sill: false, ledge: UPVC, ...more });
const door = (u0, y0, more) => ({ u0, u1: u0 + 0.92, y0, y1: y0 + 2.05, style: 'door', leaf: 'half', paint: UPVC, frame: UPVC, deep: 0.12, sill: false, ...more });
const tiled = (kind) => (m, f, { u0: a, u1: b, top, foot, seed }) => tileSlope(m, f, { left: () => a, right: () => b, top, foot, kind, seed });
const GREY = { far: 0x5b5d61, tones: [0x5d5f63, 0x57595d, 0x626468, 0x54565b], wide: 0.3, gauge: 0.33, high: 0.02, growth: { tones: [0x77766a, 0x6d6c62], grown: lichen({ ridge: 0.12, all: 0.03, seed: 7 }) } };
const BROWN = { far: 0x5d5655, tones: [0x5f5857, 0x595251, 0x645d5b, 0x554e4e], wide: 0.3, gauge: 0.33, high: 0.02, growth: { tones: [0x7c7666, 0x716a5c], grown: lichen({ ridge: 0.15, all: 0.04, seed: 11 }) } };

// ---- the house with the sloping dormers
const D = new Frame(631.32, -449.02, -0.9541, -0.2994), L = 11.76, MID = -3.19, TOP = 23.74, SLOPE = 2.9 / 3.44, BEIGE = of('render', 0xd9d0c4), WING = of('render', 0xe6e0d6), SLATY = of('slate', GREY.far), FOOT = 14.4, END = L - 0.5;
const main = (m, more) => gabledBlock(m, D, { ridge: [MID, TOP], front: { o: 0, eave: [0.25, 20.84] }, back: { o: -6.38, eave: [-6.63, 20.84] }, cover: SLATY, lay: tiled(GREY), crest: of('concrete', 0x5a5b5e), spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.2 }, ...more });
function dormers(m) {
  const some = m.level > 0.5, l = (v) => (some ? v : []);
  main(m, { u0: 0, u1: END, foot: FOOT, over: [0.15, 0], seed: 3, walls: {
    front: { look: BEIGE, holes: l([pane(0.75, 2.75, 18.6, 19.85, [1.4, 2.1]), pane(3.6, 4.9, 18.6, 19.85, [4.25]), pane(7.1, 9.3, 19.3, 20.4, [7.85, 8.55]), pane(0.9, 3.4, 15.5, 17.35, [1.7, 2.6]), door(5.2, 15.3), pane(7.5, 10.0, 15.5, 17.35, [8.3, 9.2])]) },
    back: { look: BEIGE, foot: 17.2, holes: l([pane(7.9, 9.6, 18.8, 20.0, [8.75]), door(5.48, 18.0), pane(2.3, 4.3, 18.8, 20.0, [3.3])]) },
    left: { look: of('render', 0xe9e6df), holes: l([pane(-3.75, -2.6, 21.3, 22.35, [-3.17])]) },
    right: { look: BEIGE, holes: l([pane(-0.92, -0.45, 19.45, 20.3), pane(-2.35, -1.25, 18.35, 20.4, [-1.8], { curtains: false }), pane(-4.3, -3.2, 19.3, 20.35, [-3.75])]) } } });
  // the west gable stands half a metre out over the wall below it, on a white post
  main(m, { u0: END, u1: L, foot: 20.55, over: [0, 0.16], seed: 5, walls: { front: { look: BEIGE }, back: { look: BEIGE }, right: { look: BEIGE, holes: l([pane(-3.47, -2.4, 21.6, 22.48, [-2.94])]) } } });
  m.flat(D, [[END, 0, 20.56], [L, 0, 20.56], [L, -6.38, 20.56], [END, -6.38, 20.56]], [0, 0, -1], UPVC); if (some) m.box(D, L - 0.16, L - 0.04, -2.72, -2.52, 17, 20.58, UPVC, { back: true });
  // the low white wing at that end, under a gable of its own
  gabledBlock(m, D, { u0: 10.9, u1: 13.5, ridge: [-5.54, 21.99], front: { o: -4.25, eave: [-4.08, 20.67] }, back: { o: -6.8, eave: [-6.97, 20.7] }, foot: 17, cover: SLATY, lay: tiled(GREY), crest: of('concrete', 0x5a5b5e), spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.17 }, over: [0, 0.15], seed: 9, walls: {
    front: { look: WING }, back: { look: WING }, left: { look: WING }, right: { look: WING, holes: l([pane(-6.2, -5.1, 19.5, 20.55, [-5.65])]) } } });
  // two dormers to the harbour, a long one behind; their white roofs fall forward from just under the ridge
  const shed = (f, u0, u1, o, y1, rise, holes) => shedDormer(m, f, { u0, u1, o, y0: TOP - SLOPE * (Math.abs(f === D ? o - MID : o + MID)), y1, slope: SLOPE, rise, holes: l(holes), look: gloss(0xeff0ee), edge: UPVC, cover: SLATY, trim: UPVC, over: 0.14, high: 0.2 });
  shed(D, 1.7, 4.2, -0.38, 22.72, 0.29, [pane(1.95, 3.95, 21.52, 22.5, [2.95], { deep: 0.06 })]); shed(D, 8.5, 11.0, -0.38, 22.72, 0.29, [pane(8.75, 10.75, 21.52, 22.5, [9.4, 10.1], { deep: 0.06 })]);
  shed(D.back(0, 0), -9.6, -2.6, 5.98, 22.9, 0.27, [pane(-9.2, -7.7, 21.65, 22.65, [-8.45], { deep: 0.06 }), pane(-6.9, -5.4, 21.65, 22.65, [-6.15], { deep: 0.06 }), pane(-4.5, -3.0, 21.65, 22.65, [-3.75], { deep: 0.06 })]);
  plainPot(m, D, 6.3, MID, TOP + 0.05, { high: 0.42, look: of('pantile', 0xa04a34) });
  if (m.level > 1) { downpipe(m, D, 0.15, 0, 15, 20.7, UPVC); downpipe(m, D, END - 0.15, 0, 15.2, 20.7, UPVC); }
}
const GREEN = { looks: [0x4c5a26, 0x3d4b21, 0x5e6a2c, 0x344220].map((h) => of('render', h)), afar: [0x45522a, 0x54602b].map((h) => of('render', h)), inside: of('render', 0x232c17) };
const PALE = { looks: [0x7d7b5c, 0x8f8470, 0x6a6c45, 0x9a8a80].map((h) => of('render', h)), afar: [0x76745a, 0x857b69].map((h) => of('render', h)), inside: of('render', 0x3a3a28) };
const mound = (m, f, [u, o, y, r, h], kind, n) => { const [x, , z] = f.at(u, o, 0); leafMound(m, [x, z, y], r, h, { ...kind, many: m.level > 2 ? 800 : 450, size: 0.1, core: 0.9, crown: 1, seed: n }); };
function dormersGarden(m) { [[14.6, -3.6, 16.3, 1.0, 3.2], [15.0, -5.2, 17.0, 1.0, 2.6], [14.3, -1.6, 15.5, 1.1, 2.6], [1.2, 2.6, 13.9, 1.1, 1.7], [4.4, 3.0, 13.9, 1.2, 1.5]].forEach((p, i) => mound(m, D, p, GREEN, i + 1)); }

// ---- the long bungalow with the conservatory
const K = new Frame(763.97, -425.21, -0.8139, 0.5811), N = 16.33, PINK = of('render', 0xdccfc4), WHITE = of('render', 0xf0eeea);
function bungalow(m) {
  const some = m.level > 0.5, l = (v) => (some ? v : []);
  gabledBlock(m, K, { u0: 0, u1: N, ridge: [-3.28, 26.82], front: { o: 0, eave: [0.25, 24.59] }, back: { o: -6.4, eave: [-6.65, 24.69] }, foot: 21.1, over: [0.12, 0.14], cover: of('slate', BROWN.far), lay: tiled(BROWN), crest: of('concrete', 0x5b5352), spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.18 }, seed: 4, walls: {
    front: { look: PINK, holes: l([pane(1.6, 3.2, 23.3, 24.4, [2.4]), door(4.3, 22.3), pane(6.2, 7.85, 23.3, 24.45, [7.0]), pane(10.7, 12.35, 23.3, 24.45, [11.5]), pane(13.45, 15.2, 22.95, 24.45, [14.33], { style: { split: [0.5], rails: [0.38] } })]) },
    back: { look: WHITE, foot: 22, holes: l([pane(13.6, 15.2, 23.3, 24.4, [14.4]), pane(10.2, 11.6, 23.3, 24.4, [10.9]), pane(1.2, 2.6, 23.3, 24.4, [1.9])]) }, left: { look: WHITE }, right: { look: WHITE, holes: l([{ ...pane(-3.9, -2.1, 22.32, 24.35, [-3.0]), style: { split: [0.5] } }]) } } });
  laidBox(m, K, { u0: 3.6, u1: 8.4, o0: -8.6, o1: -6.38, y0: 22, top: 25.02, edge: UPVC, high: 0.2, lid: of('concrete', 0x85837c), seed: 6, walls: { back: { look: WHITE, holes: l([pane(6.2, 7.6, 23.3, 24.4, [6.9]), door(4.28, 22.45)]) }, left: { look: WHITE }, right: { look: WHITE } } });
  glazedLean(m, K.across(N, 0, 1), { u0: 0.34, u1: 5.42, out: 2.05, y0: 22.35, dwarf: 0.8, top: 25.06, low: 24.5, wall: PINK, look: UPVC, bays: 5, foot: 21.4 });
  if (some) m.box(K, 14.0, 14.62, -3.5, -3.08, 26.6, 26.98, of('concrete', 0xa9ada8), { back: true }); if (m.level > 1) { downpipe(m, K, 0.15, 0, 21.8, 24.45, UPVC); downpipe(m, K, N - 0.5, 0, 22, 24.45, UPVC); }
}
function bungalowGarden(m) { [[5.0, 1.8, 21.3, 1.1, 2.1], [7.0, 2.6, 21.3, 1.3, 2.3], [8.6, 1.5, 21.3, 1.1, 2.7], [9.9, 2.9, 21.3, 1.5, 2.2], [10.7, 1.5, 21.4, 1.1, 2.75], [12.1, 2.7, 21.4, 1.4, 2.2], [13.2, 1.7, 21.5, 1.0, 1.9], [14.6, 2.3, 21.7, 1.1, 1.55], [16.0, 2.1, 21.9, 0.9, 1.45]].forEach((p, i) => mound(m, K, p, i % 3 === 1 ? PALE : GREEN, i + 21)); }

// ---- the flat-roofed store behind it
const S = new Frame(742.0, -411.0, 0.33, 0.944);
function store(m) {
  const look = of('render', 0xb9b4a8), T = 26.1; for (const [f, a, b, o] of [[S, 0, 4.55, 3.28], [S.back(0, 0), -4.55, 0, 0], [S.across(0, 0, -1), 0, 3.28, 0], [S.across(4.55, 0, 1), -3.28, 0, 0]]) m.wall(f, { u0: a, u1: b, o, y0: 23.2, top: [[a, T], [b, T]], look, holes: f === S && m.level > 0.5 ? [{ u0: 1.6, u1: 2.6, y0: 23.75, y1: 25.7, style: 'door', paint: of('boards', 0x6d7468), sill: false, deep: 0.1 }] : [] });
  edgedFelt(m, S, { u0: 0, u1: 4.55, o0: 0, o1: 3.28, y: T + 0.06, look: of('concrete', 0x8f8d86) }); if (m.level < 1) m.box(S, 0, 4.55, 0, 3.28, 23.2, T, look, { back: true });
}
export const STRAND_SLOPE = { 232913853: built(dormers, dormersGarden), 233003470: built(bungalow, bungalowGarden), 992433872: built(store) };
