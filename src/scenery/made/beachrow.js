// The four cottages in a row under the Garrison, behind the west end of Porthcressa, Hugh Town (OpenStreetMap 992434064, 992434063, 992434062, 992434060, from the south end north): cream, white, white, and a pale pink one that stands
// a step higher, white at its back, with a glass garden room and a lower wing at its far end.
// P453 and P447 look at the fronts from across the bay, in August 2015; P1121 at the backs from the Garrison, in 2024. The cameras were solved together with the white house and the bungalows (beachwhitehouse.js, beachbungalows.js) and the
// laser survey, within 1.4 pixels. The solar panels on the backs are of 2024, the fronts of 2015.
// Judged, for no photograph shows them: what stands below the hedges behind, the pink house's windows under its eave, its garden room's sides and its far wing's openings.
// u runs along the fronts from south to north, o out to the beach; heights are above mean sea level.
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { gabledBlock } from '../kit/walls.js';
import { bayedConservatory, flatRoom, gabledPorch, steppedLean } from '../kit/porches.js';
import { crest, slopeRib, solarPanels, vergeBed } from '../kit/roofs.js';
import { casement, sillsAt } from '../kit/windows.js';
import { pipeRun, swanPipe, wallDish } from '../kit/fittings.js';
import { cappedStack } from '../kit/chimneys.js';
import { lichen } from '../recipes.js';
import { behindRow, creamGarden, wallEast, whiteGarden } from './beachgardens.js';

const BLACK_CELLS = gloss(0x17181c, 'black', 24); // the panels look almost black in P1121
const F = new Frame(146.209, -414.536, -0.17469, -0.98462);
const CREAM = of('render', 0xe2d8c8), WHITE = of('render', 0xefefec), PINK = of('render', 0xcdbcab), TRIM = gloss(0xf1f2f0), GREY = gloss(0x55585a, 'grey'), BLACK = gloss(0x1d1e20, 'black'), COVER = of('slate', 0x67615a), DARK = of('slate', 0x303235);
const OLD = { slate: [0x66605a, 0x6b655f, 0x605a55, 0x706a63], growth: [0x7d7560, 0x8a7d5e, 0x77705f], grown: lichen({ ridge: 0.4, all: 0.14, seed: 5 }), wide: 0.2, gauge: 0.15, vary: 0.12 }, ORANGE = of('concrete', 0x836b48), FOOT = 8.4;
const pane = { ajar: false }, bars = (u0, u1, y0, y1, ajar = false, more) => casement(u0, u1, y0, y1, { split: [], vent: [0.52], grid: [3, 1], head: [3, 2] }, { ajar, ...more }); // a top light of six panes over a lower one of three
const plain = (u0, u1, y0, y1) => casement(u0, u1, y0, y1, { split: [], vent: [0.5] }, { ajar: false }), small = (u0, u1, y0, y1, ajar = false) => casement(u0, u1, y0, y1, { split: [], vent: [0.66], grid: [2, 2] }, { ajar }), back = (u0, u1, y0, y1) => casement(u0, u1, y0, y1, { split: [0.5], grid: [1, 3] }, pane);

function cottage(m, { u0, u1, ridge, front, rear, look, backs = look, holes, behind, left, right, seed }) {
  gabledBlock(m, F, { u0, u1, ridge, front, back: rear, foot: FOOT, cover: COVER, slates: OLD, crest: ORANGE, fascia: BLACK, spout: BLACK, seed, walls: { front: { look, holes }, back: { look: backs, holes: behind }, left, right } });
  sillsAt(m, F, front.o, holes, look); sillsAt(m, F.back(0, 0), -rear.o, behind.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })), backs);
}

// The cream end house: a porch, a lean-to under brown tiles against its end.
function cream(m) {
  const holes = [bars(0.69, 1.58, 10.3, 11.84), bars(4.97, 5.87, 10.3, 11.84, 0), bars(1.64, 2.44, 12.72, 14.0), bars(5.2, 6.1, 12.72, 14.0)];
  cottage(m, { u0: -0.564, u1: 7.574, ridge: [-3.372, 16.86], front: { o: 0, eave: [0.182, 14.185] }, rear: { o: -6.669, eave: [-6.86, 14.1] }, look: CREAM, holes, behind: [back(5.55, 6.35, 13.0, 13.95), back(1.2, 2.0, 13.0, 13.95)], left: { look: CREAM, verge: BLACK }, seed: 3 });
  gabledPorch(m, F, { u: 3.42, half: 1.27, out: 1.4, peak: 12.66, eave: 11.82, look: CREAM, cover: COVER, tiles: COVER, boards: false, foot: FOOT, front: [small(3.16, 3.76, 10.5, 11.66)], side: [] });
  solarPanels(m, F, { cells: BLACK_CELLS, u0: 0.6, u1: 7.0, top: [-4.6, 15.86], foot: [-6.3, 14.56], across: 6, down: 1 });
  cappedStack(m, F, { u: -0.1, o: -3.37, l: 0.92, w: 0.62, y0: 16.2, y1: 17.66, look: WHITE });
  steppedLean(m, F, { u: -0.57, way: -1, wide: 1.97, o0: -6.3, o1: -0.9, top: 13.25, low: 12.0, foot: FOOT, look: CREAM, slates: { ...OLD, seed: 21 }, cover: COVER, edge: BLACK, holes: [small(-1.98, -1.49, 11.15, 11.85)] });
  if (m.level > 1) { wallDish(m, F, 6.95, 0.1, 11.62, GREY, 0.33, 0.5); pipeRun(m, F, [[-0.3, 0.07, 14.1], [-0.3, 0.07, 9.4]], GREY); pipeRun(m, F, [[2.25, 0.07, 11.9], [2.25, 0.07, 9.4]], BLACK); }
  creamGarden(m);
}

// The white house next to it: a gabled porch and a glazed one side by side, and a slated wing behind.
function white(m) {
  const holes = [casement(8.68, 9.7, 10.6, 12.1, { split: [], vent: [0.5] }, { ajar: 0 }), bars(9.7, 10.52, 13.1, 14.5), bars(13.28, 14.1, 13.1, 14.5)];
  cottage(m, { u0: 7.574, u1: 15.63, ridge: [-3.372, 17.44], front: { o: 0, eave: [0.182, 14.82] }, rear: { o: -6.051, eave: [-6.24, 14.64] }, look: WHITE, holes, behind: [small(8.95, 9.75, 13.3, 14.4), plain(11.15, 11.9, 13.2, 14.4), plain(14.0, 14.9, 13.05, 14.4)], left: { look: WHITE }, seed: 13 });
  vergeBed(m, F, 7.6, [[0.18, 14.82], [-3.37, 17.44], [-6.24, 14.64]], { w: 0.16, look: of('concrete', 0xbdb7a8), side: -1 });
  cappedStack(m, F, { u: 7.62, o: -3.37, l: 0.72, w: 0.62, y0: 16.7, y1: 18.06, look: of('concrete', 0xb7a584), cap: of('concrete', 0x9a7c4a) });
  gabledPorch(m, F, { u: 11.12, half: 1.24, out: 2.3, peak: 13.2, eave: 12.22, look: WHITE, cover: COVER, tiles: COVER, boards: false, foot: FOOT, front: [casement(10.8, 11.43, 10.72, 11.9, { split: [], vent: [0.5] }, { ajar: 0 })] });
  // its glazed half: posts, two lights over white panels and a door between, under a lean of slates
  const a = 12.19, b = 15.11, out = 2.3, R = F.across(b, 0, 1), lights = [casement(12.34, 12.98, 10.95, 12.08, { split: [] }, pane), casement(14.02, 14.95, 10.95, 12.08, { split: [] }, pane)], door = { u0: 13.1, u1: 13.9, y0: 9.95, y1: 12.1, style: 'door', leaf: 'glazed', paint: TRIM, frame: TRIM, step: false, sill: false, deep: 0.05 };
  m.wall(F, { u0: a, u1: b, o: out, y0: FOOT, top: [[a, 12.3], [b, 12.3]], look: TRIM, holes: [lights[0], door, lights[1]] }); m.wall(R, { u0: -out, u1: 0, y0: FOOT, top: [[-out, 12.3], [0, 13.0]], look: WHITE, holes: [casement(-1.9, -0.7, 10.95, 12.0, { split: [0.5] }, pane)] });
  m.roof(F, { u0: a, u1: b + 0.1, mid: 0, ridge: 13.06, front: [out, 12.34], back: null, cover: COVER, eaves: 0.15, spout: BLACK, tiles: null }); m.flat(F, [[b + 0.1, 0, 12.98], [b + 0.1, out + 0.15, 12.2], [b + 0.1, out + 0.15, 12.36], [b + 0.1, 0, 13.12]], [1, 0, 0], BLACK);
  // behind: the wing with its end to the Garrison, and the low link beside it
  const light = (o0, o1, y0, y1, split = [], vent = [0.5]) => ({ u0: o0, u1: o1, y0, y1, style: { split, vent }, make: 'casement', paint: TRIM, sill: false, ajar: false, deep: 0.08 }), [p, q] = [8.8, 12.9];
  gabledBlock(m, F, { u0: p, u1: q, ridge: [-8.75, 13.86], front: { o: -7.5, eave: [-7.38, 12.62] }, back: { o: -9.98, eave: [-10.14, 12.6] }, over: [0.1, 0.1], foot: FOOT, cover: DARK, slates: { ...OLD, slate: [0x2b2c2e, 0x323335, 0x262829], growth: [0x5c594d, 0x8a877b] }, crest: of('concrete', 0x565349), spout: BLACK, seed: 53, walls: { front: { look: WHITE }, back: { look: WHITE, holes: [light(10.2, 11.1, 10.9, 11.9, [0.5], [0, 0])] }, left: { look: WHITE, verge: BLACK, holes: [light(-9.1, -8.62, 11.55, 12.5)] }, right: { look: WHITE, verge: BLACK } } });
  flatRoom(m, F, p, q, 6.05, 7.55, FOOT, 12.45, WHITE, [], [light(-7.42, -6.82, 11.0, 12.25), light(-6.55, -6.2, 11.0, 11.9, [], [])]);
  if (m.level > 1) { pipeRun(m, F, [[7.72, 0.07, 14.7], [7.72, 0.07, 9.4]], GREY); pipeRun(m, F, [[13.67, -6.12, 14.5], [13.67, -6.12, 10]], BLACK); pipeRun(m, F, [[10.0, 2.36, 12.2], [10.0, 2.36, 9.6]], GREY); }
  whiteGarden(m);
}

// Its twin, with a small porch and a tall light beside it.
function twin(m) {
  const holes = [bars(16.0, 16.92, 10.6, 11.98, 0), casement(20.8, 21.88, 10.0, 11.95, { split: [], vent: [0.5], grid: [2, 1], head: [3, 2] }, { ajar: 0 }), bars(16.9, 17.72, 13.1, 14.5), bars(20.42, 21.34, 13.1, 14.5)];
  cottage(m, { u0: 15.63, u1: 23.01, ridge: [-3.372, 17.44], front: { o: 0, eave: [0.182, 14.82] }, rear: { o: -6.051, eave: [-6.24, 14.64] }, look: WHITE, holes, behind: [bars(17.5, 18.1, 13.15, 14.35), bars(20.6, 21.2, 13.15, 14.35), bars(22.3, 22.75, 13.15, 14.35)], seed: 23 });
  cappedStack(m, F, { u: 15.63, o: -3.37, l: 0.95, w: 0.62, y0: 16.7, y1: 18.12, look: WHITE }); slopeRib(m, F, 15.63, [-6.2, 14.72], [-3.4, 17.42], { wide: 0.14, up: 0.07, look: of('concrete', 0xaaa394) });
  gabledPorch(m, F, { u: 19.24, half: 1.18, out: 1.5, peak: 12.95, eave: 12.02, look: WHITE, cover: COVER, tiles: COVER, boards: false, foot: FOOT, front: [small(18.92, 19.49, 10.6, 11.85)] });
  solarPanels(m, F, { cells: BLACK_CELLS, u0: 16.5, u1: 22.0, top: [-4.35, 16.48], foot: [-5.75, 15.1], across: 5, down: 2 });
  if (m.level > 1) { pipeRun(m, F, [[18.05, 0.07, 12.0], [18.05, 0.07, 9.5]], GREY); pipeRun(m, F, [[22.9, 0.07, 14.7], [22.9, 0.07, 9.6]], GREY); pipeRun(m, F, [[18.5, -6.12, 14.5], [18.5, -6.12, 10]], BLACK); }
  behindRow(m);
}

// The pink house: higher, its white end wall standing over the others' roof under a big white stack, glass along its front, a lower wing beyond.
function pink(m) {
  const o = -0.35, holes = [bars(24.38, 25.22, 13.3, 14.55), bars(27.75, 28.58, 13.3, 14.55)], rear = { o: -7.35, eave: [-7.6, 15.0] };
  cottage(m, { u0: 23.01, u1: 30.55, ridge: [-3.7, 17.98], front: { o, eave: [-0.15, 15.05] }, rear, look: PINK, backs: WHITE, holes, behind: [back(25.5, 26.45, 13.2, 14.5), back(28.6, 29.5, 13.2, 14.5)], left: { look: WHITE }, right: { look: PINK }, seed: 33 });
  if (m.level > 0.5) for (const [e, y] of [[-0.15, 15.05], [-7.6, 15.0]]) m.flat(F, [[22.95, e, y - 0.5], [22.95, -3.7, 17.42], [22.95, -3.7, 18.04], [22.95, e, y + 0.06]], [-1, 0, 0], WHITE);
  cappedStack(m, F, { u: 23.2, o: -3.55, l: 1.05, w: 0.72, y0: 16.9, y1: 18.95, look: WHITE }); cappedStack(m, F, { u: 30.45, o: -3.7, l: 0.7, w: 0.62, y0: 17.2, y1: 18.75, look: of('render', 0xe2dac9) });
  // the wing at its north end, lower and set back, and the room behind it
  gabledBlock(m, F, { u0: 30.55, u1: 33.85, ridge: [-3.7, 16.95], front: { o: -1.3, eave: [-1.15, 15.2] }, back: { o: -6.6, eave: [-6.8, 14.6] }, foot: FOOT, cover: of('slate', 0x8a857a), slates: { ...OLD, slate: [0x857f74, 0x8d877b, 0x7c766c] }, crest: ORANGE, spout: BLACK, seed: 43, walls: { front: { look: PINK, holes: [casement(31.6, 32.4, 13.2, 14.3, { split: [0.5] }, pane)] }, back: { look: WHITE }, right: { look: PINK, verge: WHITE } } });
  cappedStack(m, F, { u: 33.45, o: -3.7, l: 0.66, w: 0.6, y0: 16.3, y1: 17.9, look: of('concrete', 0xb29f88) }); solarPanels(m, F, { cells: BLACK_CELLS, u0: 31.3, u1: 33.2, top: [-4.2, 16.58], foot: [-5.7, 15.5], across: 2 });
  flatRoom(m, F, 31.5, 34.1, 6.6, 10.5, FOOT, 13.7, WHITE, [casement(-33.4, -32.2, 11.9, 13.1, { split: [0.5] }, pane)]);
  bayedConservatory(m, F, { u0: 23.55, u1: 29.9, o, out: 1.6, bay: [24.7, 29.2, 1.1], foot: FOOT, floor: 10.0, sill: 10.6, head: 12.15, top: 13.25, gable: [26.05, 27.55, 13.0], door: [26.35, 27.25], look: TRIM });
  if (m.level > 1) { swanPipe(m, F, 30.3, o, 9.9, 14.95, 0.15); pipeRun(m, F, [[23.4, -7.42, 14.9], [23.4, -7.42, 10]], BLACK); crest(m, F, [30.6, -3.7, 17.0], [33.9, -3.7, 17.0], ORANGE); }
  wallEast(m);
}

export const BEACH_ROW = { 992434064: built(cream), 992434063: built(white), 992434062: built(twin), 992434060: built(pink) };
