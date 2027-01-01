// Behind the Parade's west end, Hugh Town: the white barn with the blue loading door high in its gable (OpenStreetMap 992434299), the white house with a flat-topped dormer (992434300), and the tall granite house that stands behind it in line (992434302).
// Solved together from P121, P122, P198, P187 and, from the air, P1403 and P24, with the laser survey. Heights are metres over mean sea. The map's outlines lie about 0.1 m west and 0.9 m north of where the cameras have them.
// A: along the barn's north-east wall, left to right from outside, o out from it; its gable with the blue doors is at u = L. W: along the house's side to the harbour, the granite house going on from it at u = 5.17.
// Judged: the barn's row of low windows, seen from the air alone; the panes of its small one; the granite house's windows but for the sash in P122. In no photograph: the backs of both houses and the barn's far gable, which have no openings here.
import { LAYER } from '../textures.js';
import { lichen } from '../recipes.js';
import { Frame } from '../parts.js';
import { built, gloss, hexes, of, outward, paint } from '../kit/basics.js';
import { bentPipe } from '../kit/fittings.js';
import { boxDormer, hippedRoof } from '../kit/roofs.js';
import { backBlock, gabledBlock, wallFace, wallFlank, wallRear } from '../kit/walls.js';
import { boxSash, oakLight, sillsAt, strapLeaf } from '../kit/windows.js';

const A = new Frame(282.32, -565.01, -0.8067, -0.591), L = 12.65, W = new Frame(264.06, -570.28, -0.624, 0.7814), K = 5.17, END = 15.7, FOOT = 2.6;
const WHITE = of('render', 0xe2e2df), CREAM = of('render', 0xd9d5c8), BOARD = gloss(0xf0f0ed), BLUE = [0x25476f, 0x284b75, 0x224268], BROWN = gloss(0x3a2b24, 'brown'), SILL = of('concrete', 0x77736c), PALE = of('concrete', 0xd9d8d2), CHEEK = of('slate', 0x4a4643);
const SLATES = { slate: [0x393b3f, 0x404246, 0x34363a, 0x46484b], growth: [0x66655a, 0x727064], grown: lichen({ ridge: 0.15, all: 0.05 }) };
const BROWNED = { slate: [0x554d45, 0x5e564c, 0x4d4640, 0x665d50], growth: [0x8a6a38, 0x97763c, 0x7c6740, 0x94804c], grown: lichen({ ridge: 0.7, all: 0.07, long: 3 }) }, GOLDEN = { ...BROWNED, grown: lichen({ ridge: 0.6, all: 0.22, long: 3 }) };
const TAN = { tones: hexes([0xa8957d, 0x9c8a74, 0xb3a088, 0x948370, 0xaa927a, 0xbcaa92]), look: of('coursed', 0xa8967f), mortar: of('concrete', 0x8f806d) };
const LOW = { tones: hexes([0x8a7f70, 0x7d7366, 0x958a7a, 0x736a5e]), look: of('coursed', 0x867b6d), mortar: of('concrete', 0x756c60) };

function barn(m) {
  const low = [[1.3, 5.15, 6.0], [3.5, 4.75, 5.95], [5.7, 4.75, 5.95], [7.85, 4.75, 5.95], [9.8, 4.75, 5.95], [11.4, 4.75, 5.95]].map(([c, y0, y1]) => oakLight(c - 0.42, c + 0.42, y0, y1, [0.5], { paint: BROWN, sill: false, deep: 0.12, ajar: false }));
  const dark = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: null, deep: 0.12, sill: false }), loft = dark(-3.87, -2.96, 6.14, 8.29), gates = dark(-5.0, -2.3, 3.5, 5.7);
  gabledBlock(m, A, { u0: 0, u1: L, ridge: [-3.48, 9.56], front: { o: 0, eave: [0.16, 6.4] }, back: { o: -6.55, eave: [-6.7, 6.98] }, foot: FOOT, over: [0.1, 0.12], barge: { look: BOARD, high: 0.22 }, slates: SLATES, cover: paint(0x484b50, LAYER.slate), crest: of('concrete', 0x5d5c5a), spout: BOARD, seed: 3, walls: {
    front: { look: CREAM, holes: low }, back: { look: WHITE }, left: { look: WHITE }, right: { look: WHITE, holes: [loft, gates, oakLight(-6.15, -5.62, 4.2, 4.8, [], { paint: BOARD, sill: false, deep: 0.1, ajar: false })] } } });
  const { g, s } = outward(A, L, 1), leaf = (from, w, y0, y1, dir, more) => strapLeaf(m, g, s * from, -0.06, w, y0, y1, { dir, tones: BLUE, wide: 0.15, ...more });
  leaf(-3.87, 0.91, 6.14, 8.29, s, { seed: 2, straps: [] }); leaf(-5.0, 1.345, 3.5, 5.7, s, { seed: 5 }); leaf(-2.3, 1.345, 3.5, 5.7, -s, { seed: 8 });
  if (m.level > 1) { sillsAt(m, A, 0, low, SILL); m.box(g, Math.min(-3.95 * s, -2.88 * s), Math.max(-3.95 * s, -2.88 * s), -0.1, 0.07, 6.06, 6.14, PALE, { under: true }); }
  if (m.level > 0.5) for (const u of [4.0, 7.2, 10.45]) m.skylight(A, { u0: u - 0.3, u1: u + 0.3, mid: -3.48, ridge: 9.6, o: 0.16, y: 6.44, from: 0.27, to: 0.52 });
}

function white(m) {
  const line = 5.1, wide = boxSash(0.88, 2.42, 6.5, 7.95, 1, { make: 'casement', style: { split: [0.46], vent: [0, 0.68], net: 'full' }, paint: BOARD, sill: false, ajar: false, deep: 0.1 }), three = { ...wide, u0: -4.0, u1: -1.35, y0: 6.4, y1: 7.85, style: { split: [0.22, 0.78], net: 'full' } }, slim = { ...wide, u0: -3.2, u1: -2.5, y0: 9.15, y1: 10.1, style: { split: [] } };
  const ridge = [-2.77, 11.48], eave = [0.16, 9.17], roof = [ridge, eave];
  gabledBlock(m, W, { u0: 0, u1: K, ridge, front: { o: 0, eave }, back: { o: -5.51, eave: [-5.66, 9.1] }, foot: line, over: [0.1, 0], barge: { look: BOARD, high: 0.17 }, slates: BROWNED, cover: paint(0x5c544a, LAYER.slate), crest: of('concrete', 0x8a7350), spout: BOARD, fascia: BOARD, seed: 7, walls: { front: { look: WHITE, holes: [wide] }, back: { look: WHITE }, left: { look: WHITE, holes: [three, slim] } } });
  wallFace(m, W, { u0: 0, u1: K, y0: FOOT, top: [[0, line], [K, line]], stone: LOW, seed: 3 }); wallFlank(m, W, 0, -1, { o0: -5.51, o1: 0, y0: FOOT, top: line, stone: LOW, seed: 4 }); wallRear(m, W, { u0: 0, u1: K, o: -5.51, y0: FOOT, top: [[0, line], [K, line]], stone: LOW, seed: 5 });
  const light = { u0: 1.2, u1: 3.8, y0: 9.6, y1: 10.72, style: { split: [0.25, 0.75], vent: [0.72, 0, 0.72], net: 'full' }, make: 'casement', paint: BOARD, sill: false, ajar: false, deep: 0.08 };
  boxDormer(m, W, { u0: 1.1, u1: 3.9, o: -0.35, foot: 9.45, lid: 10.76, slope: roof, holes: [light], look: WHITE, cheeks: CHEEK, edge: BOARD, thick: 0.19, over: 0.12 });
  if (m.level > 1) { sillsAt(m, W, 0, [wide], PALE, 0.08); const g = W.across(0, 0, -1); sillsAt(m, g, 0, [three, slim], SILL); bentPipe(m, W, [[K - 0.12, 0.24, 9.02], [K - 0.12, 0.1, 8.75], [K - 0.12, 0.07, 8.6], [K - 0.12, 0.07, 3.4]], BOARD, 0.036); }
}

// The granite house behind, a little proud of the white one: old brown slates gone orange along the ridge, hipped steeply at the near end
function granite(m) {
  const top = (c, y0 = 9.29, y1 = 10.61) => boxSash(c - 0.48, c + 0.48, y0, y1, 1, { paint: BOARD, sill: false, deep: 0.14, ajar: false }), o = 0.18, F = new Frame(...[0, 2].map((i) => W.at(0, o, 0)[i]), ...W.t), D = -6.0, eave = 10.98, holes = [7.66, 10.1, 12.8, 15.0].flatMap((c, i) => [top(c, i ? 9.2 : 9.29, i ? 10.5 : 10.61), top(c, 6.1, 7.4)]);
  const line = [[K, eave], [END, eave]]; wallFace(m, F, { u0: K, u1: END, y0: FOOT, top: line, stone: TAN, holes, seed: 21 }); wallRear(m, F, { u0: K, u1: END, o: D, y0: FOOT, top: line, stone: TAN, seed: 22 });
  wallFlank(m, F, K, -1, { o0: D, o1: 0, y0: FOOT, top: eave, stone: TAN, seed: 23 }); wallFlank(m, F, END, 1, { o0: D, o1: 0, y0: FOOT, top: [[D, eave], [-3.05, 12.6], [0, eave]], stone: TAN, seed: 24 });
  hippedRoof(m, F, { u0: K, u1: END, o0: 0, o1: D, R: [[K + 1.05, -3.05], [END + 0.05, -3.05]], top: 12.72, eave, over: 0.15, slate: GOLDEN.slate, growth: GOLDEN.growth, grown: GOLDEN.grown, sides: ['front', 'left', 'back'], fascia: gloss(0x3b3a38, 'black'), hips: of('concrete', 0x75674f), seed: 31 });
  if (m.level > 1) sillsAt(m, F, 0, holes, SILL);
  backBlock(m, F, 6.9, END, -8.5, D, 8.7, 8.85, of('render', 0xbfbab0), { foot: FOOT, roof: of('concrete', 0x5f666b) });
}

export const BARN_AND_WHITE_HOUSE = { 992434299: built(barn), 992434300: built(white), 992434302: built(granite) };
