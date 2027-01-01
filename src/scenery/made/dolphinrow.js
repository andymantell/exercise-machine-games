// The long white row below Dolphin Town, Tresco: three cottages in one range with pale blue doors, four short stacks and two gabled wings behind; and the low slated house beside it, whose slates have been washed with cement and worn bare again under the ridge.
// Read from P1285 (the fronts, from the air), P1203 (from further up the hill) and P99 (the backs and the south gable, from high up), all three solved together with the laser survey, which the roofs fit to 2 cm (photo-tools/house).
// R: u along the row's front from its south end, o out to the forecourt. W: u along the low house's front from its north corner, o out to the lawn. Metres over mean sea. Hedges, trees, lane and ground: tools/scenery/own/dolphinrow.json.
// The roofs are as P1285 shows them, newer than in P99. Judged, not seen: the front beyond u 15 (a tree and a clipped hedge hide it), most of what opens in the backs, both north gables, the low house's front below its eaves, which shrubs hide.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { laidStack, plainPot } from '../kit/chimneys.js';
import { ovalLamp } from '../kit/fittings.js';
import { greatBoulder } from '../kit/ground.js';
import { forkedPalm, leafMound } from '../kit/planting.js';
import { wornWash } from '../kit/roofs.js';
import { GREY_RUBBLE, gabledBlock, gabledCross, leanBlock } from '../kit/walls.js';
import { casement, halfDoor, lightPane } from '../kit/windows.js';
import { roughWall } from '../kit/yardwalls.js';

export const ROW = [-1005.92, -5321.05, -0.0619, -0.9981], LOW = [-998.15, -5347.6, -0.4729, -0.8811];
const FOOT = 9.9, L = 21.45, STEP = 12.38, R = -3.17, TOP = 16.11, UP = 0.22, FLOOR = 11.28, BACK = -6.7;
const CREAM = { look: of('render', 0xe4e1d6) }, LIME = { look: of('render', 0xe9ecee) }, BLUE = gloss(0xaed2e2, 'blue'), WHITE = gloss(0xe8ecec), LEDGE = of('concrete', 0xd4d4ce), SPOUT = gloss(0x2a2e33, 'black'), PALE = of('boards', 0xc3c7c8), TAWNY = { look: of('render', 0xa59987) }, CAP = of('render', 0x8f7f6a), CREST = of('concrete', 0x6d6a69), POT = of('concrete', 0x5c4338);
const COVER = of('slate', 0x39444f), SLATES = { slate: [0x36414c, 0x3f4a56, 0x303a45, 0x45515c, 0x3b4651], growth: [0x6c747b, 0x7a8086, 0x5f676e], wide: 0.25, gauge: 0.18, vary: 0.06, grown: lichen({ ridge: 0.14, all: 0.05, long: L, seed: 9 }) };
// two lights side by side, three panes high, with a broad white post between them
const pair = (a, b, c, d) => casement(a - 0.05, b + 0.05, c - 0.02, d + 0.02, { split: [0.5], grid: [1, 3] }, { paint: WHITE, frame: 0.085, deep: 0.1, ledge: LEDGE });
const small = (a, b, c, d) => lightPane(a, b, c, d, WHITE, { frame: 0.065, deep: 0.1, ledge: LEDGE });
const door = (a, b, top = 13.17, leaf = 'boards') => ({ ...halfDoor(a, b, FLOOR, top, BLUE), leaf, deep: 0.1 });

function row(m) {
  const f = new Frame(...ROW), fine = m.level > 1, near = m.level > 2, roof = { foot: FOOT, cover: COVER, slates: SLATES, crest: CREST, spout: SPOUT, fascia: PALE }, back = { o: BACK, eave: [BACK - 0.14, 13.71] };
  // two cottages under one line of slates, the third under a roof a hand higher
  gabledBlock(m, f, { ...roof, u0: 0, u1: STEP, ridge: [R, TOP], front: { o: 0, eave: [0.23, 13.67] }, back, over: [0.07, 0], barge: { look: PALE, high: 0.1 }, seed: 3, walls: {
    front: { ...CREAM, holes: [pair(0.72, 1.46, 12.24, 13.14), door(2.22, 3.08), pair(4.98, 5.72, 12.2, 13.12), door(6.25, 7.08, 13.0, 'half'), door(9.46, 10.3), pair(11.08, 11.82, 12.2, 13.14)] },
    back: { ...LIME, holes: [small(0.4, 1.05, 12.2, 13.15), small(2.45, 3.05, 12.2, 13.15), { ...door(4.3, 5.1, 12.45), y0: 10.45 }, small(11.1, 11.75, 12.3, 13.1)] },
    left: { ...LIME, holes: [small(-1.68, -1.0, 11.98, 12.95)] } } });
  gabledBlock(m, f, { ...roof, u0: STEP, u1: L, ridge: [R, TOP + UP], front: { o: 0.01, eave: [0.23, 13.67 + UP] }, back: { o: BACK, eave: [BACK - 0.14, 13.71 + UP] }, over: [0.02, 0.07], seed: 5, walls: {
    front: { ...LIME, holes: [pair(13.26, 14.0, 12.36, 13.28), door(14.05, 14.85, 13.3), pair(17.0, 17.74, 12.36, 13.28), pair(19.2, 19.94, 12.36, 13.28)] },
    back: { ...LIME, holes: [small(13.2, 13.9, 12.55, 13.35), small(19.9, 20.5, 12.5, 13.3)] }, left: { look: COVER, verge: COVER }, right: { ...LIME, verge: PALE } } });
  // the two gabled wings behind, white, each with a window in its end
  for (const [mid, half, to, top, hole, side, seed] of [[8.55, 1.85, -8.1, 14.82, small(8.5, 9.45, 12.25, 13.3), door(-7.75, -7.0, 12.5), 21], [17.15, 1.95, -8.65, 15.12, small(15.75, 16.4, 12.4, 13.45), door(-8.2, -7.4, 12.5), 23]]) gabledCross(m, f, { way: -1, mid, half, from: -4.2, to, top, eave: [half + 0.1, top - 0.69 * (half + 0.1)], foot: FOOT, cover: COVER, slates: SLATES, crest: CREST, barge: { look: PALE, high: 0.1 }, over: 0.07, spout: SPOUT, seed, walls: { low: { ...LIME, holes: [{ ...side, y0: 10.45 }] }, high: { ...LIME }, end: { ...LIME, holes: [hole] } } });
  // the slated lean-to against the south gable
  leanBlock(m, f.across(0, 0, 1).back(0, 0), { u0: -5.1, u1: -2.55, o0: 0, o1: 1.3, top: [0, 13.95], foot: [1.42, 12.75], base: FOOT, slates: SLATES, spout: SPOUT, seed: 31, walls: { left: LIME, right: LIME, long: { ...LIME, holes: [{ ...door(-4.3, -3.55, 12.6), y0: 10.6 }] } } });
  for (const [i, u] of [0.36, 6.48, 12.72, L - 0.38].entries()) { const y = TOP + (i > 1 ? UP : 0); laidStack(m, f, { u0: u - 0.31, u1: u + 0.31, o0: R - 0.33, o1: R + 0.33, y0: y - 0.5, y1: y + 0.64 }, TAWNY, { look: CAP, high: 0.1, over: 0.06 }, [[u, R, 'low']], POT, 41 + i); }
  if (!fine) return;
  for (const [u, y] of [[6.02, 13.1], [10.5, 13.1]]) ovalLamp(m, f, u, y, { wide: 0.2, high: 0.15, deep: 0.16 }); ovalLamp(m, f, 14.99, 13.28, { o: 0.01, wide: 0.2, high: 0.15, deep: 0.16 });
  for (const u of [STEP, 4.2]) m.pipe(f, u, 0.04, FLOOR - 0.2, 13.6, WHITE); m.pipe(f.back(0, 0), -6.2, -BACK + 0.04, 10.2, 13.5, WHITE);
  m.box(f, 5.05, 5.95, 0.08, 0.5, FLOOR - 0.3, 11.72, of('boards', 0x59564c), { back: true }); if (near) for (let i = 0; i < 6; i++) m.box(f, 5.04 + i * 0.152, 5.17 + i * 0.152, 0.07, 0.515, 11.72, 11.745, of('boards', 0x6b675b), { back: true }); // a low chest under the window
}

const STONE = { ...GREY_RUBBLE, tones: hexes([0x8d8474, 0x7f7667, 0x9b917f, 0x736b5e, 0x877c69, 0xa39a89]), look: of('rubble', 0x877d6d) };
const WASHED = of('slate', 0x7e8891), WASH = { slate: [0x7c8690, 0x89929b, 0x717b85, 0x929aa1, 0x838c95], growth: [0xa9aeb0, 0xb3b6b5, 0x9ba1a4], wide: 0.3, gauge: 0.22, vary: 0.13, grown: lichen({ ridge: 0, all: 0.16, long: 14.4, seed: 4 }), back: { slate: [0x4f555e, 0x5a616a, 0x474d56, 0x646a72], growth: [0x7b7c78, 0x888982] } };
function low(m) {
  const f = new Frame(...LOW), fine = m.level > 1, r = -1.91, top = 15.78, B = -3.75, eave = [-3.88, 14.48], grey = { look: of('render', 0xa59c8d), stain: { cell: 0.13 } }, OLD = gloss(0x3f4a4c, 'grey');
  gabledBlock(m, f, { u0: 0, u1: 14.39, ridge: [r, top], front: { o: 0, eave: [0.17, 14.41] }, back: { o: B, eave }, foot: 10.9, cover: WASHED, slates: WASH, crest: of('concrete', 0x6f6257), over: [0.05, 0.05], barge: { look: of('concrete', 0x8b8b86), high: 0.07 }, spout: null, fascia: of('boards', 0x5f5a50), seed: 61, walls: {
    front: { ...grey }, back: { stone: STONE, holes: [lightPane(11.55, 12.35, 13.2, 14.05, OLD), lightPane(13.05, 13.8, 13.2, 14.05, OLD), { ...halfDoor(12.45, 12.97, 11.4, 13.3, OLD), leaf: 'boards' }] }, left: { ...grey }, right: { ...grey } } });
  wornWash(m, f, { u0: 0.15, u1: 14.25, top: [r, top], foot: [0.17, 14.41], many: 4.4, long: [0.16, 0.9], seed: 7 });
  // the flatter slope carried on behind, open under its eave between posts of stone
  leanBlock(m, f, { u0: 6.4, u1: 11.4, o0: B, o1: -5.15, top: [B, 14.36], foot: [-5.32, 13.55], base: 10.9, slates: { ...WASH, ...WASH.back }, cover: WASHED, seed: 71, walls: { left: { stone: STONE }, right: { stone: STONE }, long: { ...grey, holes: [{ u0: 6.75, u1: 8.7, y0: 11.3, y1: 13.15, style: null, sill: false, deep: 0.5 }, { u0: 9.15, u1: 11.05, y0: 11.3, y1: 13.15, style: null, sill: false, deep: 0.5 }] } } });
  laidStack(m, f, { u0: 4.87, u1: 5.5, o0: -1.75, o1: -1.1, y0: 14.9, y1: 16.4 }, { look: of('render', 0x7d6a54) }, { look: of('render', 0x9d8a70), high: 0.09, over: 0.05 }, [], POT, 81); plainPot(m, f, 5.18, -1.42, 16.48, { high: 0.8, look: POT });
  if (fine) m.box(f, 4.8, 5.57, -1.1, -1.0, 15.02, 15.3, of('render', 0x9aa1a6), { back: true });
}

const leaves = (list) => list.map((h) => of('render', h)), DEEP = leaves([0x2f4226, 0x384d2c, 0x27381f, 0x435934]), FRESH = leaves([0x5a7036, 0x697f40, 0x4c602e, 0x778c4b]), SILVER = leaves([0x737d70, 0x808a7b, 0x646e60, 0x8d9685, 0x59634f]), BARK = 0x66763c;
const STONES = { tones: hexes([0x7d766a, 0x6f695f, 0x8b8476, 0x635e55]), look: of('rubble', 0x79736a) };
// Before the row: cabbage palms at its south end, pots and low plants along the foot of the wall, the clipped block of hedge (in the own file) with a dark tree over it (there too), a rubble wall across to the low house with two pale boulders by it, and silver shrubs on the bank before that house.
function garden(m) {
  const f = new Frame(...ROW), g = new Frame(...LOW), on = (k, u, o, y, r, h, looks, seed, more) => { const [x, , z] = k.at(u, o, 0); leafMound(m, [x, z, y - 0.1], r, h, { looks, afar: looks, many: 1100, size: 0.07, inside: of('render', 0x232f1a), seed, ...more }); };
  for (const [u, o, y, fork, heads, r] of [[-1.7, -2.6, 10.5, 12.6, [[-1.7, -2.9, 14.2, 1.3], [-2.3, -2.3, 13.7, 1.15], [-1.2, -2.2, 13.3, 1.0]], 0.13], [-3.3, -3.6, 10.4, 12.9, [[-3.4, -3.8, 14.7, 1.35], [-3.9, -3.1, 14.1, 1.2], [-2.8, -4.2, 13.9, 1.1]], 0.14], [-3.0, -6.3, 10.1, 12.1, [[-3.0, -6.3, 13.6, 1.25], [-3.6, -5.8, 13.0, 1.05]], 0.12], [-5.4, -4.9, 10.1, 12.4, [[-5.4, -4.9, 13.9, 1.3], [-6.0, -5.4, 13.3, 1.1]], 0.12]]) forkedPalm(m, f, { at: [u, o], foot: y, fork, r, heads, afar: BARK });
  for (const [u, o, y, r, h, k, n] of [[-1.5, -1.5, 10.7, 0.9, 1.3, DEEP, 1], [-2.9, -2.0, 10.6, 1.1, 1.5, DEEP, 2], [-4.4, -3.2, 10.4, 1.2, 1.4, FRESH, 3], [-2.2, -4.9, 10.3, 1.1, 1.4, DEEP, 4], [-4.6, -6.2, 10.1, 1.2, 1.3, DEEP, 5], [17.1, 8.9, 12.1, 1.5, 2.0, FRESH, 6], [15.4, 9.9, 12.2, 1.1, 1.4, FRESH, 7]]) on(f, u, o, y, r, h, k, n);
  if (m.level > 1) for (const [u, o, r, h, k, n] of [[0.5, 0.38, 0.33, 0.5, DEEP, 11], [1.1, 0.34, 0.28, 0.4, FRESH, 12], [1.75, 0.3, 0.22, 0.34, DEEP, 13], [3.75, 0.32, 0.26, 0.42, DEEP, 14], [8.1, 0.3, 0.24, 0.36, FRESH, 15], [13.0, 0.42, 0.4, 0.62, DEEP, 16], [13.75, 0.4, 0.34, 0.5, DEEP, 17], [15.3, 0.5, 0.45, 0.7, DEEP, 18], [16.3, 0.5, 0.42, 0.62, DEEP, 19]]) on(f, u, o, 11.15, r, h, k, n, { many: 1100, size: 0.06 });
  if (m.level > 0.5) roughWall(m, f, [[18.9, 6.95, 11.9, 13.05], [21.6, 6.6, 11.8, 13.0], [24.5, 6.2, 11.7, 12.95]], { how: { ...STONE, high: [0.2, 0.36], long: [0.4, 1.0] }, thick: 0.45, seed: 61 });
  if (m.level > 1) for (const [u, o, y, size, turn, seed] of [[19.0, 7.45, 12.15, [0.75, 0.55, 0.6], 0.4, 1], [25.0, 9.5, 12.1, [1.2, 0.85, 0.8], 0.9, 3], [24.1, 9.1, 12.0, [0.6, 0.5, 0.7], 0.2, 5]]) greatBoulder(m, f, u, o, y, size, { turn, seed, tones: [0xaaa599, 0x98938a, 0xb9b4a8] });
  for (const [u, o, y, r, h, n] of [[1.9, 3.5, 12.8, 0.95, 1.25, 31], [3.2, 4.0, 13.0, 1.2, 1.75, 32], [4.6, 4.6, 13.3, 1.3, 1.8, 33], [5.9, 5.2, 13.7, 0.95, 1.35, 34], [7.2, 5.9, 14.2, 1.0, 1.15, 35], [8.4, 5.6, 14.0, 1.15, 1.45, 36], [9.6, 5.0, 13.6, 0.95, 1.2, 37]]) on(g, u, o, y, r, h, SILVER, n, { size: 0.07, many: 1000, inside: of('render', 0x4a5346) });
  forkedPalm(m, g, { at: [6.6, 14.6], foot: 14.4, fork: 15.7, r: 0.09, heads: [[6.5, 14.6, 16.7, 0.95], [7.05, 14.3, 16.35, 0.75]], afar: BARK });
}

export const DOLPHIN_ROW = { 232609987: built(row, garden), 232609996: built(low) };
