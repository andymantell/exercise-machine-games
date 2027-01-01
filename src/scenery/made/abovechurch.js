// The cream house below the slope beside St Mary's church, Hugh Town (OpenStreetMap 233006952), and the long white house in the trees behind the church, named Chaplaincy on the map (232961110).
// The cream house: P124 from the harbour, P463 from the Garrison, P466 from across the bay and P131 from the quay, solved together within about a pixel, with the laser survey: two steep gables side by side towards the town, a very tall white stack up its harbour side, a long low range running on behind the trees, and a brown boarded hut behind.
// Its gables' edges are white as in P124; in P463 (2015) and P466 they are black.
// The Chaplaincy: its roof, both white stacks and a strip of white wall show over the trees in P102, P463 and P84; the survey gives its two long ridges with the valley between.
// C: u along the front to the town from where the long range begins, o out to the south-west. H: the same for the Chaplaincy from its north-west end. Heights are above mean sea level.
// Judged: the cream house's back and the long range's front below its eaves, with all their windows, and what stands low at the back; every window and door of the Chaplaincy.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { plainPot, pottedStack } from '../kit/chimneys.js';
import { downpipe } from '../kit/fittings.js';
import { leafMound } from '../kit/planting.js';
import { gabledBlock, laidBox, valleyBlock } from '../kit/walls.js';
import { boxedWindow } from '../kit/windows.js';

const UPVC = gloss(0xf3f4f2), pane = (u0, u1, y0, y1, split = [], more = {}) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)) }, make: 'casement', paint: UPVC, frame: 0.07, deep: 0.12, ajar: false, sill: false, ledge: UPVC, ...more });
const door = (u0, y0, more) => ({ u0, u1: u0 + 0.92, y0, y1: y0 + 2.0, style: 'door', leaf: 'half', paint: UPVC, frame: UPVC, deep: 0.12, sill: false, ...more });

// ---- the cream house
const C = new Frame(651.34, -602.16, 0.7547, 0.6561), G = C.across(0, 0, 1), CREAM = of('render', 0xece5d9), A = -12.07, B = -7.77, PEAK = 16.68, RIDGE = [-2.43, 16.83], EAVE = [0.35, 15.02], FOOT = 9.5, END = 11.95;
const SLATES = { slate: [0x5b5550, 0x554f4b, 0x625b55, 0x4f4946], growth: [0x7a6b4a, 0x86774f, 0x6c6450], wide: 0.3, gauge: 0.2, vary: 0.25, grown: lichen({ ridge: 0.22, all: 0.07, seed: 5 }) }, COVER = of('slate', 0x58514c), CREST = of('concrete', 0x6b5f52);
const roofed = { cover: COVER, slates: SLATES, crest: CREST, spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.2 } };
function cream(m) {
  const some = m.level > 0.5, l = (v) => (some ? v : []), slim = { frame: 0.06, deep: 0.14 };
  // the pair of gables: u of this frame runs back from the town, so its o is the house's u
  valleyBlock(m, G, { ...roofed, u0: -1.75, u1: 3.97, ridges: [[B, PEAK], [A, PEAK]], valley: [-9.92, 15.4], front: { o: -5.78, eave: [-5.62, 15.13] }, back: { o: -14.04, eave: [-14.2, 15.15] }, foot: FOOT, over: [0.15, 0.12], seed: 3, walls: {
    front: { look: CREAM }, back: { look: CREAM, holes: l([pane(2.3, 3.3, 13.7, 14.75, [2.8]), pane(2.2, 3.3, 11.3, 12.5, [2.75]), pane(-1.3, -0.1, 11.2, 12.5, [-0.7])]) },
    left: { look: CREAM, holes: l([pane(-13.72, -13.12, 13.85, 15.0, [], slim), pane(-8.65, -8.05, 14.2, 15.35, [], slim), pane(-12.9, -11.5, 11.0, 12.3, [-12.2]), pane(-8.9, -7.3, 11.0, 12.3, [-8.1])]) },
    right: { look: CREAM, holes: l([pane(-12.6, -11.6, 13.8, 14.9, [-12.1]), pane(-8.3, -7.3, 13.8, 14.9, [-7.8])]) } } });
  boxedWindow(m, C.across(-14.04, 0, -1), { u0: -0.35, u1: 1.3, y0: 13.9, y1: 15.02, split: [0.05, 0.5, 0.95], rails: [14.2], out: 0.3, look: UPVC });
  // the long range behind, its ridge run on into the second gable's
  const range = { ...roofed, ridge: RIDGE, front: { o: 0, eave: EAVE }, foot: FOOT + 1 };
  gabledBlock(m, C, { ...range, u0: B, u1: -5.6, back: { o: -3.7, eave: [-3.93, 15.85] }, spout: null, fascia: null, seed: 11, walls: {} });
  gabledBlock(m, C, { ...range, u0: -5.6, u1: END, back: { o: -7.8, eave: [-7.95, 13.24] }, over: [0, 0.15], seed: 7, walls: {
    front: { look: CREAM, holes: l([pane(-4.6, -3.3, 12.2, 13.5, [-3.95]), door(-1.9, 11.5), pane(0.3, 1.9, 12.2, 13.5, [1.1]), pane(3.7, 5.3, 12.2, 13.5, [4.5]), pane(7.0, 8.6, 12.2, 13.5, [7.8]), pane(9.7, 11.0, 12.2, 13.5, [10.35])]) },
    back: { look: CREAM, holes: l([pane(9.4, 10.6, 11.9, 12.9, [10]), door(6.68, 11.6, { y1: 13.05 }), pane(3.9, 5.2, 11.9, 12.9, [4.55]), pane(0.5, 1.8, 11.9, 12.9, [1.15])]) }, left: { look: CREAM }, right: { look: CREAM, holes: l([pane(-6.2, -4.9, 12.1, 13.3, [-5.55])]) } } });
  // the stacks: the tall one up the harbour side, one on the ridge, one with rounded shoulders on the far gable
  pottedStack(m, C, { u0: -14.55, u1: -13.72, o0: -1.48, o1: -0.57, foot: FOOT, top: 18.75, look: CREAM, pots: 2, high: 0.3, wide: 0.27 });
  pottedStack(m, C, { u0: 2.96, u1: 3.87, o0: -2.92, o1: -2.2, foot: 16.0, top: 17.39, look: CREAM, pots: 3, high: 0.5, wide: 0.24 });
  m.box(C, END - 0.15, END + 0.5, -2.95, -1.95, FOOT + 1, 16.85, CREAM, { back: true }); if (some) m.box(C, END - 0.08, END + 0.43, -2.8, -2.1, 16.85, 17.1, CREAM, { back: true }); plainPot(m, C, END + 0.17, -2.45, 17.1, { high: 0.5, look: of('render', 0xded6c8) });
  if (m.level > 1) { downpipe(m, C, -9.92, 1.75, 10.3, 15.3, UPVC); downpipe(m, C.across(-14.04, 0, -1), 1.62, 0, 10.2, 15.0, UPVC); downpipe(m, C, 0, 0, 11.4, 14.9, UPVC); }
  hut(m, l);
}
// The boarded hut behind (P463): red-brown boards, two white windows, a pale tiled roof, and a flat-roofed part beside it that only the survey shows.
const HUT = { boards: { level: true, look: of('boards', 0x5d3823), high: 0.16, vary: 0.18 } };
function hut(m, l) {
  gabledBlock(m, G, { u0: 5.9, u1: 10.1, ridge: [-12.3, 14.72], front: { o: -10.75, eave: [-10.55, 13.75] }, back: { o: -13.85, eave: [-14.05, 13.75] }, foot: 10.6, over: [0.12, 0.12], cover: of('slate', 0x8d7a62), slates: { slate: [0x93806a, 0x8a7760, 0x9c8a72], growth: [0xa08f6d, 0x8a8058], wide: 0.3, gauge: 0.28, grown: lichen({ ridge: 0.3, all: 0.12, seed: 9 }) }, crest: of('concrete', 0x8d7c66), spout: null, fascia: gloss(0x4a2c1c, 'brown'), barge: { look: gloss(0x4a2c1c, 'brown'), high: 0.12 }, seed: 13, walls: {
    front: { ...HUT }, back: { ...HUT, holes: l([pane(9.1, 9.75, 12.35, 13.35, [], { style: { split: [], rails: [0.5] } }), pane(5.98, 6.6, 12.35, 13.35)]) }, right: { ...HUT }, left: { ...HUT, holes: l([pane(-13.78, -13.1, 12.35, 13.35)]) } } });
  laidBox(m, C, { u0: -10.7, u1: -7.5, o0: -9.9, o1: -5.9, y0: 10.6, top: 13.9, edge: gloss(0x4a2c1c, 'brown'), high: 0.2, lid: of('concrete', 0x8a867b), seed: 15, walls: { front: { ...HUT, holes: l([door(-9.6, 11.2)]) }, back: { ...HUT }, right: { ...HUT, holes: l([pane(-8.6, -7.3, 12.3, 13.3, [-7.95])]) } } });
}
const GREEN = { looks: [0x4c5a26, 0x3d4b21, 0x5e6a2c, 0x344220].map((h) => of('render', h)), afar: [0x45522a, 0x54602b].map((h) => of('render', h)), inside: of('render', 0x232c17) };
function creamGarden(m) {
  const mound = (u, o, y, r, h, n) => { const [x, , z] = C.at(u, o, 0); leafMound(m, [x, z, y], r, h, { ...GREEN, many: m.level > 2 ? 800 : 450, size: 0.1, core: 0.9, crown: 1, seed: n }); };
  [[-3.6, 2.6, 10.7, 1.0, 1.5], [-2.3, 3.3, 10.7, 1.2, 1.9], [0.0, 3.1, 10.9, 1.1, 1.6], [6.3, 3.0, 11, 1.2, 1.7], [8.0, 2.6, 11, 1.1, 1.5]].forEach((p, i) => mound(...p, i + 1));
}

// ---- the Chaplaincy
const H = new Frame(707.0, -550.8, 0.5561, 0.8311), LIME = of('render', 0xebe9e2), BLUE = { slate: [0x5d646c, 0x565d66, 0x666d74, 0x50575f], growth: [0x7f8176, 0x757867], wide: 0.28, gauge: 0.19, vary: 0.25, grown: lichen({ ridge: 0.1, all: 0.05, seed: 3 }) };
function chaplaincy(m) {
  const some = m.level > 0.5, l = (v) => (some ? v : []), pair = (c, y, h = 1.3) => pane(c - 0.65, c + 0.65, y, y + h, [c]);
  valleyBlock(m, H, { u0: 0, u1: 16.9, short: [16.9, 14.2], ridges: [[-3.4, 21.0], [-8.9, 21.05]], valley: [-6.0, 19.95], front: { o: 0, eave: [0.2, 19.55] }, back: { o: -11.05, eave: [-11.25, 19.95] }, foot: 13.1, over: [0.12, 0.12], cover: of('slate', 0x596069), slates: BLUE, crest: of('concrete', 0x5d6166), spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.16 }, seed: 5, walls: {
    front: { look: LIME, holes: l([...[2.2, 5.4, 8.6, 11.6, 14.8].map((c) => pair(c, 17.6)), ...[2.2, 5.4, 11.6, 14.8].map((c) => pair(c, 14.9, 1.4)), door(8.1, 14.3)]) }, back: { look: LIME, holes: l([...[12.2, 8.4, 5.2, 1.9].map((c) => pair(c, 17.6, 1.2)), ...[12.2, 5.2, 1.9].map((c) => pair(c, 15.1)), door(7.98, 14.4)]) },
    left: { look: LIME, holes: l([pair(-1.7, 17.6), pair(-1.7, 14.9), pair(-8.9, 18.0, 1.1)]) }, right: { look: LIME, holes: l([pair(-1.7, 17.6), pair(-1.7, 14.9), pair(-8.6, 17.6), pair(-8.6, 14.9)]) } } });
  laidBox(m, H, { u0: -2.7, u1: 0.02, o0: -9.7, o1: -4.9, y0: 13.6, top: 16.75, edge: UPVC, high: 0.2, lid: of('concrete', 0x85837c), seed: 8, walls: { front: { look: LIME, holes: l([door(-1.9, 14.4)]) }, back: { look: LIME }, left: { look: LIME, holes: l([pair(-7.3, 15.2, 1.1)]) } } });
  pottedStack(m, H, { u0: 0.15, u1: 1.0, o0: -3.75, o1: -3.05, foot: 19.8, top: 22.3, look: LIME, pots: 2, high: 0.36 }); pottedStack(m, H, { u0: 15.85, u1: 16.7, o0: -3.75, o1: -3.05, foot: 19.8, top: 22.2, look: LIME, pots: 1, high: 0.6 });
  if (m.level > 1) { downpipe(m, H, 0.2, 0, 13.9, 19.4, UPVC); downpipe(m, H, 16.7, 0, 13.9, 19.4, UPVC); }
}
export const ABOVE_CHURCH = { 233006952: built(cream, creamGarden), 232961110: built(chaplaincy) };
