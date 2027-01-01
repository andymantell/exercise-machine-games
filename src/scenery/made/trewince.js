// Trewince Cottage and its three neighbours at the top of the fields inland of Porthloo, St Mary's: the little stone cottage (OpenStreetMap 233101581), the barn with one slope before it (1140837009), the low white house under slates
// (1140837000) and the white-gabled house beside that (233101580).
// Seen only from far off: P466 (August 2015, from Peninnis over the church, 6 pixels a metre), P133 (from the sea to the west, 4) and P125 (from the quay, 3). The roofs are the laser survey's, and the photographs agree with them to about 0.3 m.
// The barn: P125 has its old wall of rubble rising to the south, P466 has that wall broken down to a stump at its south corner, and the survey, which is newer, has a whole roof on it again. Made as the survey has it, over the old wall.
// Judged: all that looks north or east, every opening on the lower floors (field walls and hedges hide them), and what the barn is roofed with.
// T, L, K, B: u along each house's side to the sea or the south, o out. Heights are above mean sea level.
import { Frame } from '../parts.js';
import { fitted } from '../hewn.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { pottedStack } from '../kit/chimneys.js';
import { glazing } from '../kit.js';
import { gabledBlock, gabledCross, laidWall, pentBlock } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

const UPVC = gloss(0xf2f4f4), WHITE = of('render', 0xe6e3dc), LIME = of('render', 0xd9d0c5), SILL = of('concrete', 0xbdb7ab), GUTTER = gloss(0x55585c), CLAY = of('pantile', 0xa9604a);
// pale rubble, much of it lime: pinkish grey in the sun from across the harbour
const TONES = hexes([0xbcaa9a, 0xab9b8d, 0xc6b7a8, 0xa4968a, 0xb6a697, 0xc0ad9a, 0xb0a399, 0x9f9286]);
const RUBBLE = { worn: { far: of('coursed', 0xb8a99b), tones: TONES, mortar: of('concrete', 0xb9ad9f), lay: fitted, size: [0.42, 0.26], big: 0.2, small: 0.3, joint: 0.022, pale: 0.2, cell: 0.12 } };
const slates = (slate, seed, long, much = 0.05) => ({ slate, growth: [0x8a8266, 0x7d785f], wide: 0.3, gauge: 0.22, vary: 0.2, grown: lichen({ ridge: 0.15, all: much, long, seed }) });
const pane = (a, b, p, q, split = [0.5], more = {}) => casement(a, b, p, q, { split }, { paint: UPVC, frame: 0.07, deep: 0.1, ledge: SILL, ...more });
const door = (a, y, paint = UPVC, more = {}) => ({ u0: a, u1: a + 0.92, y0: y, y1: y + 2.02, style: 'door', leaf: 'half', paint, frame: UPVC, deep: 0.12, step: false, sill: false, ...more });

// ---- the cottage: two roofs side by side, the seaward one of bare stone with a stack on each gable, the one behind it limewashed and set back at its west end; a small porch to the south
const T = new Frame(1274.0, -1377.8, 0.996, -0.086), TS = of('slate', 0x5b626c), THUES = [0x59606a, 0x636972, 0x525963, 0x5f666f];
function cottage(m) {
  const all = { foot: 33.2, cover: TS, crest: of('concrete', 0x777066), spout: GUTTER, barge: { look: of('concrete', 0xa79c8e), high: 0.08 } };
  gabledBlock(m, T, { ...all, u0: 0, u1: 10.2, ridge: [-2.36, 38.62], front: { o: 0, eave: [0.14, 36.88] }, back: { o: -4.55, eave: [-4.6, 37.6] }, over: [0.05, 0.05], slates: slates(THUES, 3, 10), seed: 5, walls: {
    front: { ...RUBBLE, holes: [pane(1.3, 2.3, 34.7, 35.9), pane(7.9, 8.9, 34.7, 35.9)] },
    left: { ...RUBBLE, holes: [pane(-1.42, -0.3, 35.55, 36.8)] }, right: { ...RUBBLE, holes: [] } } });
  gabledBlock(m, T, { ...all, u0: 1.6, u1: 9.7, ridge: [-6.05, 38.5], front: { o: -4.5, eave: [-4.5, 37.62] }, back: { o: -8.05, eave: [-8.2, 37.15] }, over: [0.06, 0.05], spout: null, slates: slates(THUES, 8, 8), seed: 11, walls: {
    left: { look: LIME, holes: [pane(-6.25, -5.85, 37.1, 37.6, [])] }, right: { look: LIME, holes: [pane(-6.5, -5.6, 36.2, 37.1)] }, back: { look: LIME, holes: [pane(6.6, 7.6, 34.9, 35.9), door(8.2, 33.9)] } } });
  pentBlock(m, T, { u0: 1.95, u1: 6.1, high: [-8.0, 36.6], low: [-9.3, 35.9], foot: 33.2, walls: { back: { look: LIME, holes: [pane(3.4, 4.3, 34.9, 35.6)] }, left: { look: LIME }, right: { look: LIME } }, over: [0.06, 0.06, 0, 0.12], cover: TS, verge: UPVC, deep: 0.12, seed: 2 });
  gabledCross(m, T, { way: 1, mid: 5.0, half: 1.6, from: -0.05, to: 1.5, top: 35.95, eave: [1.72, 35.0], foot: 33.2, cover: TS, slates: slates(THUES, 4, 2), spout: null, over: 0.08, barge: { look: UPVC, high: 0.13 }, seed: 13, walls: { low: { look: LIME, holes: [pane(0.35, 1.15, 34.5, 35.0, [])] }, high: { look: LIME, holes: [pane(0.35, 1.15, 34.5, 35.0, [])] }, end: { look: LIME, holes: [door(4.54, 33.75)] } } });
  const STACK = of('render', 0xaba297);
  pottedStack(m, T, { u0: 0.02, u1: 0.72, o0: -3.0, o1: -1.75, foot: 37.6, top: 39.3, look: STACK, pots: 2, high: 0.25, clay: CLAY, lip: of('concrete', 0xa19a8e) });
  pottedStack(m, T, { u0: 9.55, u1: 10.15, o0: -2.85, o1: -1.9, foot: 37.6, top: 39.2, look: of('render', 0xcfc7bc), pots: 2, high: 0.4, clay: CLAY });
}

// ---- the barn, an L under one slope that falls away to the north-west. u along its tall wall, o out to the south
const L = new Frame(1261.9, -1358.7, 0.8808, -0.4735), FALL = 0.175, at = (o) => 36.85 + FALL * o;
function barn(m) {
  const SHEET = of('concrete', 0x8b8f92), w = (holes = []) => ({ ...RUBBLE, holes }), all = { foot: 32.9, cover: SHEET, verge: of('boards', 0x7f7a72), deep: 0.14 };
  pentBlock(m, L, { ...all, u0: 0, u1: 9.08, high: [0, at(0)], low: [-5.5, at(-5.5)], over: [0.1, 0.1, 0.12, 0.12], seed: 3, walls: { front: w(), left: w(), right: w([{ u0: -3.6, u1: -1.6, y0: 33.55, y1: 35.6, style: 'door', leaf: 'boards', paint: of('boards', 0x6e6a62), frame: of('boards', 0x6e6a62), deep: 0.2, step: false, sill: false }]), back: w() } });
  pentBlock(m, L, { ...all, u0: -0.02, u1: 4.75, high: [-5.46, at(-5.46)], low: [-10.5, at(-10.5)], over: [0.1, 0.1, 0, 0.12], seed: 9, walls: { left: w(), right: w(), back: w() } });
}

// ---- the low white house: one roof of dark slates from north to south, a lower one running on from it to the south, a lean-to at its north end. u from its north-west corner southwards, o out to the sea
const K = new Frame(1289.0, -1376.1, 0.139, 0.990), KS = of('slate', 0x5f656d), KHUES = [0x5e646c, 0x686d75, 0x555b64, 0x646a72];
function low(m) {
  const all = { foot: 33.0, cover: KS, crest: of('slate', 0x4f5359), spout: GUTTER, fascia: UPVC, barge: { look: UPVC, high: 0.17 } };
  gabledBlock(m, K, { ...all, u0: -0.6, u1: 6.95, ridge: [-3.6, 38.3], front: { o: 0, eave: [0.25, 35.85] }, back: { o: -6.3, eave: [-6.5, 36.4] }, over: [0.12, 0.08], slates: slates(KHUES, 6, 8, 0.03), seed: 7, walls: {
    front: { look: WHITE, holes: [] }, left: { look: WHITE, holes: [] }, right: { look: WHITE, holes: [pane(-5.9, -5.0, 34.5, 35.6)] }, back: { look: WHITE, holes: [pane(0.6, 2.0, 34.6, 35.7), door(3.0, 33.65), pane(4.7, 6.1, 34.6, 35.7)] } } });
  gabledBlock(m, K, { ...all, u0: 6.9, u1: 9.4, ridge: [-2.2, 37.3], front: { o: 0, eave: [0.25, 35.83] }, back: { o: -3.95, eave: [-4.1, 36.1] }, over: [0, 0.1], slates: slates(KHUES, 9, 3, 0.03), seed: 17, walls: { front: { look: WHITE }, right: { look: WHITE, holes: [pane(-2.7, -1.7, 34.6, 35.7)] }, back: { look: WHITE } } });
  pentBlock(m, K, { u0: -1.75, u1: -0.55, high: [-1.0, 35.35], low: [-5.4, 35.2], foot: 33.0, over: [0.1, 0, 0.1, 0.1], cover: of('concrete', 0x86888a), verge: UPVC, deep: 0.16, seed: 4, walls: { front: { look: WHITE }, back: { look: WHITE }, left: { look: WHITE } } });
}

// ---- the white-gabled house: a long roof with a deep white edge, a second behind it, both running into a higher one across their east end, and low rooms along the south, glazed in the middle. u along its south side from the west, o out
const B = new Frame(1295.7, -1357.4, 0.986, -0.168), BS = of('slate', 0x666d76), BHUES = [0x656c75, 0x6f757e, 0x5d646d, 0x6b7179];
function gables(m) {
  const all = { foot: 33.0, cover: BS, crest: of('slate', 0x565b61), spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.28 } }, ASH = of('render', 0xc3b9ad), fine = m.level > 1;
  gabledBlock(m, B, { ...all, u0: -0.15, u1: 10.3, ridge: [-5.05, 39.35], front: { o: -2.5, eave: [-2.2, 37.7] }, back: { o: -7.5, eave: [-7.55, 37.9] }, over: [0.35, 0], slates: slates(BHUES, 2, 10, 0.04), seed: 21, walls: {
    front: { look: WHITE, holes: [pane(1.9, 3.5, 36.75, 37.45, [0.5]), pane(7.9, 9.3, 36.75, 37.45, [0.5])] }, left: { look: ASH, holes: [pane(-4.65, -2.75, 35.8, 37.35, [0.5], { frame: 0.11 })] } } });
  gabledBlock(m, B, { ...all, u0: 1.9, u1: 9.6, ridge: [-9.35, 38.9], front: { o: -7.5, eave: [-7.5, 37.92] }, back: { o: -10.95, eave: [-11.2, 37.9] }, over: [0.3, 0], spout: null, fascia: null, slates: slates(BHUES, 5, 8, 0.04), seed: 23, walls: {
    left: { look: WHITE }, back: { look: WHITE, holes: [pane(3.0, 4.4, 34.7, 35.9), pane(6.2, 7.6, 34.7, 35.9)] } } });
  gabledBlock(m, B, { ...all, u0: 9.5, u1: 14.75, ridge: [-7.1, 39.5], front: { o: -3.85, eave: [-3.55, 37.5] }, back: { o: -10.3, eave: [-10.35, 37.6] }, over: [0.1, 0.3], slates: slates(BHUES, 7, 5, 0.04), seed: 25, walls: {
    front: { look: WHITE, holes: [pane(11.9, 13.5, 34.7, 35.9)] }, left: { look: WHITE }, right: { look: WHITE, holes: [pane(-8.0, -6.3, 36.4, 37.5), pane(-8.0, -6.3, 34.5, 35.7)] } } });
  pentBlock(m, B, { u0: 9.5, u1: 15.0, high: [-10.25, 37.5], low: [-14.3, 35.95], foot: 33.0, over: [0.12, 0.12, 0, 0.2], cover: BS, verge: UPVC, deep: 0.16, seed: 27, walls: { back: { look: WHITE, holes: [pane(10.6, 11.9, 34.6, 35.6), door(13.0, 33.65)] }, left: { look: WHITE }, right: { look: WHITE } } });
  // the low rooms before it, and the glazed one between them
  const felt = { cover: of('concrete', 0x8d908f), verge: UPVC, deep: 0.2, foot: 33.0 };
  for (const [u0, u1, hole, n] of [[0.1, 2.2, [], 31], [7.2, 11.85, [pane(8.2, 10.2, 34.5, 35.65, [0.34, 0.67])], 33]]) pentBlock(m, B, { ...felt, u0, u1, high: [-2.45, 36.45], low: [0, 35.95], over: [0.08, 0.08, 0, 0.12], seed: n, walls: { front: { look: WHITE, holes: hole }, left: { look: WHITE }, right: { look: WHITE } } });
  const GLASS = gloss(0x8fa2b4), hi = 37.2, lo = 36.0;
  pentBlock(m, B, { u0: 2.2, u1: 7.2, high: [-2.45, hi], low: [-0.02, lo], foot: 33.0, over: [0.03, 0.03, 0, 0.14], cover: GLASS, under: GLASS, verge: UPVC, deep: 0.17, seed: 35, walls: { left: { look: UPVC }, right: { look: UPVC } } });
  laidWall(m, B, { u0: 2.2, u1: 7.2, o: -0.02, y0: 33.0, top: [[2.2, 34.35], [7.2, 34.35]] }, { look: WHITE });
  glazing(m, B, -0.02, { u0: 2.2, u1: 7.2, y0: 34.35, top: [[2.2, lo - 0.06], [7.2, lo - 0.06]], at: [3.2, 4.2, 5.2, 6.2], rails: [35.45], look: UPVC });
  if (fine) for (let u = 2.2; u < 7.3; u += 1) m.mesh.bar(B.at(u, -2.45, hi + 0.04), B.at(u, 0.1, lo), 0.035, UPVC, 4);
  pottedStack(m, B, { u0: 9.0, u1: 9.65, o0: -5.5, o1: -4.65, foot: 38.0, top: 40.0, look: WHITE, pots: 1, high: 0.35, clay: CLAY });
  pottedStack(m, B, { u0: 4.1, u1: 4.6, o0: -10.5, o1: -10.0, foot: 37.6, top: 39.75, look: of('render', 0xd6c6bb), pots: 1, high: 0.4, clay: CLAY });
}

export const TREWINCE = { 233101581: built(cottage), 1140837009: built(barn), 1140837000: built(low), 233101580: built(gables) };
