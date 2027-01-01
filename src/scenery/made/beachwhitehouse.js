// The tall white house at the south end of the cottages under the Garrison, Porthcressa, Hugh Town (OpenStreetMap 233003469; beachrow.js has the cottages): three windows above three, old brown slates, a stack at each end with plants growing out of the south one,
// a lean-to against its south end; and the grey shed on the bank behind it (992434067).
// P447 has its front from across the bay (August 2015), P1121 its roof, south end and the shed from the Garrison (2024), whose solar panels are shown. Cameras solved with beachrow.js, within 1.4 pixels.
// Judged, for trees hide them: the whole back below the eave, the low room at the north end.
// u runs along the front from south to north, o out to the beach; heights are above mean sea level.
import { lichen } from '../recipes.js';
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { gabledBlock } from '../kit/walls.js';
import { flatRoom, steppedLean } from '../kit/porches.js';
import { solarPanels, vergeBed } from '../kit/roofs.js';
import { casement, sillsAt } from '../kit/windows.js';
import { pipeRun } from '../kit/fittings.js';
import { cappedStack } from '../kit/chimneys.js';
import { treesBehind } from './beachgardens.js';

const BLACK_CELLS = gloss(0x17181c, 'black', 24); // the panels look almost black in P1121
const F = new Frame(146.212, -397.703, 0.09774, -0.99521), WHITE = of('render', 0xeff0ee), TRIM = gloss(0xe9ebea), BLACK = gloss(0x1c1d20, 'black'), FOOT = 7.8;
const SLATES = { slate: [0x6b645c, 0x716a61, 0x655e56, 0x777066], growth: [0x9c7038, 0x8a7350, 0x8f8266], grown: lichen({ ridge: 0.55, right: 0.25, all: 0.14 }), wide: 0.2, gauge: 0.15, vary: 0.14 };
const sash = (u0, u1, y0, y1) => casement(u0, u1, y0, y1, { split: [], grid: [2, 2] }, { make: 'sash', frame: 0.07, deep: 0.12 });

function house(m) {
  const a = -0.094, b = 9.198, eave = [0.266, 14.697], rear = [-7.54, 14.35], ridge = [-3.586, 17.242], holes = [1.55, 4.1, 6.7].flatMap((u) => [sash(u, u + 0.9, 13.3, 14.55), sash(u, u + 0.9, 10.95, 12.3)]), behind = [1.6, 6.8].flatMap((u) => [sash(u, u + 0.9, 13.0, 14.1), sash(u, u + 0.9, 10.75, 12.0)]);
  gabledBlock(m, F, { u0: a, u1: b, ridge, front: { o: 0, eave }, back: { o: -7.27, eave: rear }, over: [0.08, 0.08], foot: FOOT, cover: of('slate', 0x6c655c), slates: SLATES, crest: of('concrete', 0x8d6b3e), fascia: BLACK, spout: BLACK, barge: { look: BLACK, high: 0.16 }, seed: 5, walls: { front: { look: WHITE, holes }, back: { look: WHITE, holes: behind }, left: { look: WHITE }, right: { look: WHITE } } });
  sillsAt(m, F, 0, holes, WHITE, 0.09); for (const u of [a, b]) vergeBed(m, F, u, [eave, ridge, rear], { w: 0.14 });
  cappedStack(m, F, { u: 0.34, o: -3.59, l: 0.66, w: 1.25, y0: 16.4, y1: 18.2, look: WHITE, tuft: 0.36 }); cappedStack(m, F, { u: 8.85, o: -3.59, l: 0.66, w: 1.15, y0: 16.4, y1: 18.15, look: of('render', 0xe6e4da), cap: of('concrete', 0xa09672) });
  solarPanels(m, F, { cells: BLACK_CELLS, u0: 1.2, u1: 8.5, top: [-4.68, 16.47], foot: [-6.35, 15.27], across: 7 });
  // the lean-to at the south end, its eave away from the house, and the low room at the north
  steppedLean(m, F, { u: a, way: -1, wide: 2.0, o0: -5.5, o1: -1.1, top: 12.75, low: 11.9, foot: FOOT, look: WHITE, cover: of('slate', 0x9a8a6d), slates: { ...SLATES, slate: [0x7d705c, 0x857762, 0x766955] }, edge: BLACK, holes: [casement(-1.5, -0.8, 10.6, 11.4, { split: [] }, { ajar: false })] });
  m.wall(F, { u0: b, u1: b + 1.5, o: -1.2, y0: FOOT, top: [[b, 11.5], [b + 1.5, 11.5]], look: WHITE }); flatRoom(m, F, b, b + 1.5, 1.2, 4.2, FOOT, 11.5, WHITE);
  // the white steps up to the front, along the wall
  if (m.level > 0.5) { const n = m.level > 1 ? 7 : 3; for (let i = 0; i < n; i++) m.box(F, 2.9 - ((i + 1) * 2.1) / n, 2.9 - (i * 2.1) / n, 0.02, 1.0, FOOT, 8.75 + ((i + 1) * 1.15) / n, of('concrete', 0xd9d8d2), { back: true }); m.wall(F, { u0: -0.1, u1: 3.0, o: 1.15, y0: FOOT, top: [[-0.1, 10.45], [0.9, 10.45], [3.0, 9.35]], look: WHITE }); m.wall(F.back(0, 1.02), { u0: -3.0, u1: 0.1, y0: FOOT, top: [[-3.0, 9.35], [-0.9, 10.45], [0.1, 10.45]], look: WHITE }); for (const [p, q] of [[[-0.1, 10.45], [0.9, 10.45]], [[0.9, 10.45], [3.0, 9.35]]]) m.flat(F, [[p[0], 1.02, p[1]], [q[0], 1.02, q[1]], [q[0], 1.15, q[1]], [p[0], 1.15, p[1]]], [q[0] - p[0] > 1.5 ? 0.4 : 0, 0, 1], WHITE); m.flat(F, [[3.0, 1.02, FOOT], [3.0, 1.15, FOOT], [3.0, 1.15, 9.35], [3.0, 1.02, 9.35]], [1, 0, 0], WHITE); m.flat(F, [[-0.1, 1.02, FOOT], [-0.1, 1.15, FOOT], [-0.1, 1.15, 10.45], [-0.1, 1.02, 10.45]], [-1, 0, 0], WHITE); }
  if (m.level > 1) { pipeRun(m, F, [[9.05, 0.07, 14.6], [9.05, 0.07, 8.9]], BLACK); pipeRun(m, F, [[-0.15, -4.5, 14.6], [-0.75, -4.4, 14.5]], BLACK, 0.02); m.box(F, -0.26, -0.1, -4.62, -4.42, 14.35, 14.62, gloss(0x8a8d90, 'grey'), { under: true }); m.box(F, -0.24, -0.1, -2.95, -2.8, 13.75, 13.95, gloss(0xdfe2e3), { under: true }); }
}

// The grey boarded shed: a low roof of dark felt, five white squares of light let into its west slope.
function shed(m) {
  const S = new Frame(134.6, -392.1, 0, -1), L = 4.9, D = -2.55, GREYED = of('boards', 0x8f9697), FELT = of('concrete', 0x3c3d42), top = 14.4, eave = 13.55, y0 = 9.6; // S looks east
  gabledBlock(m, S, { u0: 0, u1: L, ridge: [D / 2, top], front: { o: 0, eave: [0.12, eave] }, back: { o: D, eave: [D - 0.12, eave] }, over: [0.12, 0.12], foot: y0, cover: FELT, barge: { look: gloss(0x2c2d31, 'black'), high: 0.1 }, spout: null, seed: 7, walls: { front: { look: GREYED, holes: [{ u0: 2.0, u1: 2.9, y0: 11.3, y1: 13.2, style: 'door', leaf: 'boards', paint: gloss(0x858b8b, 'grey'), step: false, sill: false, deep: 0.04 }] }, back: { look: GREYED }, left: { look: GREYED }, right: { look: GREYED } } });
  const k = (top - eave) / (D / -2 + 0.12); if (m.level > 0.5) for (let i = 0; i < 5; i++) { const u = 0.3 + i * 0.98, P = (v, o) => [v, o, top - k * (D / 2 - o) + 0.06]; m.flat(S, [P(u, -1.6), P(u + 0.3, -1.6), P(u + 0.3, -1.9), P(u, -1.9)], [0, -k, 1], gloss(0xdfe6ea)); }
  treesBehind(m);
}

export const BEACH_WHITE_HOUSE = { 233003469: built(house), 992434067: built(shed) };
