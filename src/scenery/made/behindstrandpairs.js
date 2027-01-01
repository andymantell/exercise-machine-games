// Two pairs of white gabled houses end to end behind the stone cottages of the Strand, Hugh Town: from the east, one pair (OpenStreetMap 992433895 and ..896), a passage, and the other (992433897 and ..894). And the low white house on the slope behind them, beside the hospital's old power station (233161931).
// From P131, P127, P207 and P120 over the Strand and P84 from the air, solved together within two pixels, with the laser survey; the low house from P131 and P472; P84 shows it before it was made longer at its east end.
// R: u along the side to the harbour from the row's east end, o out to the harbour. H: the same for the low house. Heights are above mean sea level.
// Judged: of the row, everything on the lowest floor and the whole side to the hill but the flat-roofed dormer, which the survey shows; no photograph has either. Of the low house, its back and its west end, and the foot of its walls.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { plainPot } from '../kit/chimneys.js';
import { downpipe } from '../kit/fittings.js';

import { slabBalcony } from '../kit/porches.js';
import { panelFence } from '../kit/yardwalls.js';
import { shedDormer, tileSlope } from '../kit/roofs.js';
import { gabledBlock, gabledCross } from '../kit/walls.js';

const UPVC = gloss(0xf3f4f3), WHITE = of('render', 0xeeece6), PARTY = of('render', 0xb9b6ae);
const pane = (u0, u1, y0, y1, split = [], more = {}) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)) }, make: 'casement', paint: UPVC, frame: 0.07, deep: 0.1, ajar: false, sill: false, ledge: UPVC, ...more });
const doors = (u0, u1, y0, y1, n = 2) => ({ u0, u1, y0, y1, style: { split: Array.from({ length: n - 1 }, (_, i) => (i + 1) / n) }, make: 'casement', paint: UPVC, frame: 0.09, deep: 0.1, ajar: false, sill: false, curtains: false });
// a window of three lights and the glazed door on to the balcony beside it, as one
const lights = (u0, u1, y, wide = 0.9) => [pane(u0, u1 - wide, y, 16.5, [u0 + (u1 - wide - u0) / 3, u0 + (2 * (u1 - wide - u0)) / 3]), { ...doors(u1 - wide + 0.06, u1, FLOOR, 16.5, 1), leaf: 'casement' }];
const door = (u0, y0, paint = UPVC, more = {}) => ({ u0, u1: u0 + 0.92, y0, y1: y0 + 2.05, style: 'door', leaf: 'half', paint, frame: UPVC, deep: 0.12, sill: false, ...more });
const tiles = (far, tones, moss, grown) => ({ far, tones, wide: 0.3, gauge: 0.33, high: 0.02, growth: { tones: moss, grown: lichen(grown) } });
const laid = (kind) => (m, f, { u0: a, u1: b, top, foot, seed }) => tileSlope(m, f, { left: () => a, right: () => b, top, foot, kind, seed });
const SLATY = tiles(0x585a60, [0x5a5c62, 0x54565c, 0x606268, 0x515359], [0x77776c, 0x6d6d64], { ridge: 0.12, all: 0.03, seed: 7 });

// ---- the two pairs
const R = new Frame(659.875, -450.905, -0.9557, -0.2945), BACK = -10, FLOOR = 14.1, LOW = 11.62, HILL = 14.0;
const EAST = { ridge: [-4.96, 21.96], front: [0.2, 18.97], back: [-10.2, 18.97] }, WEST = { ridge: [-4.82, 21.78], front: [0.2, 18.75], back: [-10.2, 18.72] };
// One house of a pair: u0 to u1 of it; gable: the end it shows, -1 to less u, 1 to more; its other end is the wall the two share.
function half(m, P, u0, u1, gable, { north, south, end = [] }, seed) {
  const some = m.level > 0.5, l = (v) => (some ? v : []), E = gable < 0, party = m.level <= 1 ? { look: PARTY } : null, side = { look: WHITE, foot: LOW, holes: l(end) };
  gabledBlock(m, R, { u0, u1: E ? u1 + 0.02 : u1, ridge: P.ridge, front: { o: 0, eave: P.front }, back: { o: BACK, eave: P.back }, foot: LOW - 0.4, over: E ? [0.14, 0] : [0, 0.14], cover: of('slate', SLATY.far), lay: laid(SLATY), crest: of('concrete', 0x655c56), spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.2 }, seed,
    walls: { front: { look: WHITE, holes: l(north) }, back: { look: WHITE, foot: HILL - 0.4, holes: l(south) }, left: E ? side : party, right: E ? party : side } });
  if (m.level > 1) { const u = E ? u0 + 0.12 : u1 - 0.12; downpipe(m, R, u, 0, LOW, P.front[1] - 0.1, UPVC); downpipe(m, R.back(0, 0), -u, -BACK, HILL, P.back[1] - 0.1, UPVC); }
}
const light = (m, P, u0, u1) => m.skylight(R, { u0, u1, mid: P.ridge[0], ridge: P.ridge[1] + 0.03, o: P.front[0], y: P.front[1] + 0.03, from: 0.25, to: 0.45 });
const PALE = gloss(0xe9e9e4), SHEET = gloss(0x97a7b2), RAIL = gloss(0xf1f2f0), CAST = of('concrete', 0xcfccc2), posts = (m, at, o, y1) => { for (const u of at) m.box(R, u - 0.07, u + 0.07, o - 0.14, o, LOW - 0.3, y1, { ...RAIL, whole: true }, { back: true }); };
const walk = (m, u0, u1, infill) => slabBalcony(m, R, { u0, u1, out: 1.35, y: FLOOR, high: 1.0, deep: 0.2, infill, slab: CAST, steel: RAIL, sheet: SHEET, side: PALE });

const A1 = (m) => {
  half(m, EAST, 0.255, 5.255, -1, { north: [pane(1.25, 2.65, 18.0, 18.72, [1.95]), pane(3.72, 4.88, 18.0, 18.72, [4.3]), ...lights(1.2, 4.7, 15.45), door(0.9, LOW), pane(2.7, 4.3, 12.6, 13.6, [3.5])], south: [pane(3, 4.6, 17.6, 18.65, [3.8]), pane(0.9, 1.9, 17.75, 18.65), pane(2.9, 4.5, 15.1, 16.3, [3.7]), door(0.98, HILL + 0.1)], end: [pane(-4.55, -3.72, 18.2, 18.95)] }, 3);
  walk(m, 0.5, 5.255, 'sheets'); posts(m, [0.65, 3.0], 1.3, FLOOR - 0.15);
};
const A2 = (m) => {
  half(m, EAST, 5.255, 10.255, 1, { north: [pane(6.02, 7.1, 18.0, 18.72, [6.56]), pane(8.25, 9.65, 18.0, 18.72, [8.95]), ...lights(6.3, 9.8, 15.45), door(8.7, LOW), pane(6.1, 7.7, 12.6, 13.6, [6.9])], south: [pane(5.9, 7.5, 15.1, 16.3, [6.7]), door(8.68, HILL + 0.1), pane(9.1, 9.7, 17.75, 18.65)] }, 5);
  walk(m, 5.255, 10.3, 'sheets'); posts(m, [7.7, 10.15], 1.3, FLOOR - 0.15);
  if (m.level > 0.5) for (const u of [5.33, 7.12, 8.77]) light(m, EAST, u, u + 1.0);
  // the long dormer to the hill, flat on top
  const slope = (EAST.ridge[1] - EAST.back[1]) / (EAST.ridge[0] - EAST.back[0]), o = 9.4;
  shedDormer(m, R.back(0, 0), { u0: -8.9, u1: -6.0, o, y0: EAST.ridge[1] - slope * (o + EAST.ridge[0]), y1: 21.4, slope, rise: 0.03, holes: m.level > 0.5 ? [pane(-8.6, -6.3, 20.0, 21.15, [-7.83, -7.07], { deep: 0.06 })] : [], look: gloss(0xeceeec), cover: of('concrete', 0x7b7c7e), edge: UPVC, trim: UPVC, over: 0.1, high: 0.18 });
  if (m.level > 1) plainPot(m, R, 8.2, EAST.ridge[0], EAST.ridge[1] + 0.03, { high: 0.4, look: of('concrete', 0x3d3c3c) });
};
const B1 = (m) => {
  half(m, WEST, 11.88, 16.855, -1, { north: [pane(13.2, 14.3, 17.95, 18.6, [13.75]), pane(15.4, 16.3, 17.95, 18.6, [15.85]), ...lights(13.0, 16.3, 15.6), door(12.3, LOW), pane(13.9, 15.5, 12.6, 13.6, [14.7])], south: [pane(14.6, 16.2, 17.5, 18.45, [15.4]), pane(12.5, 13.5, 17.6, 18.45), pane(14.5, 16.1, 15.1, 16.3, [15.3]), door(12.58, HILL + 0.1)] }, 7);
  walk(m, 12.0, 16.855, 'bars'); posts(m, [12.1, 14.6], 1.3, FLOOR - 0.15);
};
const B2 = (m) => {
  half(m, WEST, 16.855, 21.83, 1, { north: [pane(17.8, 18.65, 17.95, 18.6), pane(20.0, 21.3, 17.95, 18.6, [20.65]), doors(18.0, 20.8, FLOOR, 16.6, 3), door(20.6, LOW, gloss(0x24463a)), pane(17.9, 19.5, 12.6, 13.6, [18.7])], south: [pane(19.6, 21.2, 17.5, 18.45, [20.4]), pane(17.5, 18.5, 17.6, 18.45), pane(19.5, 21.1, 15.1, 16.3, [20.3]), door(17.58, HILL + 0.1)] }, 9);
  walk(m, 16.855, 21.8, 'bars'); posts(m, [16.8, 19.3, 21.7], 1.3, FLOOR - 0.15);
};

// ---- the low white house
const H = new Frame(702.9, -392.3, -0.9553, -0.2955), N = 14.45, DEEP = -4.1, JOIN = 5.5, WING = 9.4, G = 27.62, MID = -2.04, TOP = 30.84, BROWN = gloss(0x4a3226, 'brown');
const NEWER = tiles(0x626872, [0x636974, 0x5c626c, 0x69707a, 0x585e68], [0x7c7c70, 0x737368], { ridge: 0.06, all: 0.02, seed: 3 }), OLDER = tiles(0x6c6157, [0x6d6258, 0x645a52, 0x756a5e, 0x5e564f], [0x8a8168, 0x7d7460, 0x94875f], { ridge: 0.3, all: 0.16, seed: 5 });
const GREYER = { ...NEWER, far: 0x63656a, tones: [0x64666b, 0x5c5e63, 0x6b6c70, 0x585a5f], growth: { ...NEWER.growth, grown: lichen({ ridge: 0.15, all: 0.06, seed: 9 }) } };
function low(m) {
  const some = m.level > 0.5, l = (v) => (some ? v : []), eaves = { front: { o: 0, eave: [0.2, 29.55] }, back: { o: DEEP, eave: [-4.3, 29.5] } };
  const part = (u0, u1, kind, over, seed, walls) => gabledBlock(m, H, { u0, u1, ridge: [MID, TOP], ...eaves, foot: G - 0.5, over, cover: of('slate', kind.far), lay: laid(kind), crest: of('concrete', 0x5f5a55), spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.17 }, seed, walls });
  part(0, JOIN, NEWER, [0.16, 0], 3, { front: { look: WHITE, holes: l([doors(2.75, 4.35, G + 0.1, 29.35)]) }, back: { look: WHITE, holes: l([pane(2.9, 4.2, 28.45, 29.3, [3.55])]) }, left: { look: WHITE, holes: l([{ ...door(-2.5, G + 0.08, BROWN), frame: BROWN }]) } });
  part(JOIN, WING, OLDER, [0, 0], 5, { front: { look: WHITE, holes: l([pane(7.1, 7.85, 28.4, 29.3)]) }, back: { look: WHITE, holes: l([pane(7.7, 9, 28.45, 29.3, [8.35])]) } });
  part(WING, N, GREYER, [0, 0.16], 6, { front: { look: WHITE, holes: l([pane(12.6, 13.4, 28.4, 29.3)]) }, back: { look: WHITE, holes: l([pane(11.6, 12.6, 28.45, 29.3)]) }, right: { look: WHITE } });
  // the white wing under a gable of its own, nearly as high as the long roof
  gabledCross(m, H, { way: 1, mid: 10.33, half: 1.28, from: MID, to: 0.85, top: 30.72, eave: [1.44, 29.5], foot: G - 0.5, cover: of('slate', GREYER.far), lay: laid(GREYER), crest: of('concrete', 0x5f5a55), spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.18 }, seed: 8, walls: { low: { look: WHITE }, high: { look: WHITE }, end: { look: WHITE, holes: l([pane(9.8, 10.86, 28.25, 29.35, [10.33])]) } } });
  if (m.level > 1) { downpipe(m, H, 0.12, 0, G, 29.45, UPVC); downpipe(m, H, N - 0.12, 0, G, 29.45, UPVC); }
}
// the low board fence across the lane from it (P131)
const fence = (m) => panelFence(m, H, [[-3, 4.3], [8.4, 3.9]], 27.25, { high: 0.95 });
export const BEHIND_STRAND_PAIRS = { 992433895: built(A1), 992433896: built(A2), 992433897: built(B1), 992433894: built(B2), 233161931: built(low, fence) };
