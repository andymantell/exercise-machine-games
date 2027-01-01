// Three houses by the lane west of the Vine Cafe, Bryher: the white one with a glazed gable on its north side (OpenStreetMap 232371385), the stone one with its back to the lane (232371386) and the rendered one beyond (232369166).
// Read from P272 (1994, its camera found from six corners and the laser survey), P145 (about 2009, over the beach: the stone house's far side) and P268 (the rendered house's west gable). Roofs and their heights are the survey's.
// A: along the white house's side to the lane, from the west; B: along the stone one's side to the lane, from the east; C: along the rendered one's gable to the east, from the south. o runs outward, heights are metres over mean sea.
// Judged, for no photograph shows them: the white house's two wings behind, its west end and its door; the stone house's side to the lane and its porch; the rendered one's long sides and south wing. The great stack of 1994 on the stone house's east end is left out: it was gone by 2009.
import { glazing } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { squareStack } from '../kit/chimneys.js';
import { ovalSign } from '../kit/fittings.js';
import { forkedPalm, grow } from '../kit/planting.js';
import { slatePitch } from '../kit/roofs.js';
import { gabledBlock, gabledCross, GREY_RUBBLE, wallFace, wallFlank } from '../kit/walls.js';
import { boxSash, casement } from '../kit/windows.js';
import { boulderLine } from '../kit/yardwalls.js';

const A = new Frame(-2092.0, -5116.7, 10.1, -1.7), B = new Frame(-2074.0, -5112.1, -9, 1.6), C = new Frame(-2091.8, -5097.1, -1.1, -7.7);
const WHITE = gloss(0xe9eae6), BOARD = of('render', 0xd9dad4), BLACK = gloss(0x1b1c1e, 'black'), GREY = of('render', 0xb5ad9a), TEAL = gloss(0x4f7975, 'grey');
const COVER = of('slate', 0x5b6269), slates = (slate, ridge, all, seed) => ({ slate, growth: [0x85825f, 0x92884f, 0x7c7a63, 0x9a8c4c], wide: 0.28, gauge: 0.2, vary: 0.13, grown: lichen({ ridge, all, seed }) });
const DARK = [0x4b5056, 0x53585e, 0x454a50, 0x5b6066], BLUE = [0x5d6a78, 0x667381, 0x566270, 0x707c89], CREST = of('concrete', 0x6d6a5c), GOLD = of('concrete', 0x8a7d4e);
const PALE = { ...GREY_RUBBLE, tones: hexes([0xa69e91, 0x989084, 0xb3ab9e, 0x8a8277, 0xa0978a, 0xbab3a6]), look: of('rubble', 0xa1998c) };

// The white house: a low range along the lane, its gable to the east all glass under black boards, and two wings behind
function white(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, L = 10.24, RO = -1.93, TOP = 27.72, E = 26.42, D = -3.9, w = (u0, u1, y0 = 25.35, y1 = 26.2) => casement(u0, u1, y0, y1, { split: [0.5] }, { paint: WHITE }), FOOT = 22.8;
  gabledBlock(m, A, { u0: 0.4, u1: L, ridge: [RO, TOP], front: { o: 0, eave: [0.16, E - 0.08] }, back: { o: D, eave: [D - 0.16, E - 0.08] }, foot: FOOT, cover: COVER, slates: slates(DARK, 0.35, 0.05, 4), crest: CREST, over: [0.06, 0.14], barge: { look: BLACK, high: 0.3 }, seed: 3, walls: {
    front: { look: BOARD, holes: some ? [w(2, 3.1), w(4.9, 6), w(7.6, 8.7)] : [] }, back: { look: BOARD }, left: { look: BOARD, holes: some ? [w(-2.5, -1.4)] : [] }, right: { look: BOARD, holes: [] } } });
  gabledCross(m, A, { way: -1, mid: 5.0, half: 2.75, from: -2.2, to: -7.25, top: 27.5, eave: [2.9, 26.45], foot: 23.6, cover: COVER, slates: slates(DARK, 0.3, 0.05, 6), crest: CREST, over: 0.08, barge: { look: BLACK, high: 0.16 }, seed: 9, walls: { low: { look: BOARD }, high: { look: BOARD }, end: { look: BOARD, holes: some ? [w(4.4, 5.6)] : [] } } });
  gabledCross(m, A, { way: -1, mid: 10.1, half: 1.45, from: -3.2, to: -7.0, top: 27.1, eave: [1.58, 26.45], foot: 23.6, cover: COVER, slates: slates(DARK, 0.3, 0.05, 7), crest: CREST, over: 0.08, barge: { look: BLACK, high: 0.16 }, seed: 11, walls: { low: { look: BOARD }, high: { look: BOARD, holes: some ? [w(-5.6, -4.6)] : [] }, end: { look: BOARD } } });
  if (!some) return; const { g, s } = outward(A, L, 1), G = (o) => s * o, line = (d) => [[G(-0.04), 26.3 - d], [G(-1.28), 27.12 - d], [G(-2.58), 27.12 - d], [G(-3.82), 26.3 - d]].sort((p, q) => p[0] - q[0]), at = [-0.52, -1.03, -1.54, -2.04, -2.55, -3.06, -3.5].map(G).sort((p, q) => p - q), lo = Math.min(G(-0.04), G(-3.82)), hi = Math.max(G(-0.04), G(-3.82));
  glazing(m, g, 0.05, { u0: lo, u1: hi, y0: 25.35, top: line(0), at, rails: [26.72, 26.93], look: WHITE, w: 0.06, seed: 14 });
  m.flat(g, [[G(-1.93) - 0.98, 0.156, 27.1], [G(-1.93) + 0.98, 0.156, 27.1], [G(-1.93), 0.156, 27.7]], [0, 1, 0], BLACK); m.box(g, lo - 0.05, hi + 0.05, 0.02, 0.2, 25.27, 25.34, WHITE, { under: true }); if (!fine) return;
  ovalSign(m, g, G(-1.93), 0.185, 27.38, [0.86, 0.24], { face: gloss(0xeeeee6), rim: gloss(0xd9d9d0) });
  const P = (o, y, t = 0.056) => [G(o), t, y], CLOTH = of('render', 0xe3e2e6), drape = (a, b, way) => m.flat(g, way > 0 ? [P(a, 25.42), P(a, 26.66), P(b, 26.66), P(a + (b - a) * 0.3, 25.9), P(a + (b - a) * 0.34, 25.42)] : [P(b, 25.42), P(b, 26.66), P(a, 26.66), P(b + (a - b) * 0.3, 25.9), P(b + (a - b) * 0.34, 25.42)], [0, 1, 0], CLOTH); // curtains drawn back to the sides of its panes
  if (near) { drape(-0.1, -0.49, 1); drape(-0.55, -1.0, -1); drape(-1.06, -1.51, 1); drape(-2.07, -2.52, -1); drape(-2.58, -3.03, 1); m.flat(g, [P(-0.6, 26.42, 0.06), P(-0.95, 26.42, 0.06), P(-0.95, 26.64, 0.06), P(-0.6, 26.64, 0.06)], [0, 1, 0], of('render', 0xf0efe9)); }
  m.box(g, G(-1.79) - 0.3, G(-1.79) + 0.3, 0.05, 0.085, 25.35, 25.42, WHITE); m.pipe(A, L - 0.12, 0.01, 23.3, E - 0.1, WHITE);
}

// The stone house: slates down low over its side to the lane, with a gabled bay through them, and a window up in its far side (P145)
function stone(m) {
  const some = m.level > 0.5, RO = -6.15, TOP = 27.1, N = -1.25, NE = 23.75, sash = (u0, u1, y0, y1) => boxSash(u0, u1, y0, y1, 2, { paint: WHITE }), FOOT = 20.3, W0 = -0.32, W1 = 7.55, set = slates(BLUE, 0.15, 0.03, 2);
  gabledBlock(m, B, { u0: W0, u1: W1, ridge: [RO, TOP], front: { o: N, eave: [N + 0.16, NE] }, back: { o: -7.95, eave: [-8.1, 25.5] }, foot: FOOT, cover: COVER, slates: set, crest: CREST, over: [0.1, 0.06], barge: { look: BLACK, high: 0.14 }, seed: 13, walls: {
    front: { stone: PALE, holes: some ? [sash(1.0, 1.75, 22.5, 23.4)] : [] }, back: { stone: PALE, holes: some ? [sash(0.75, 1.5, 24.3, 25.25), sash(0.75, 1.55, 21.7, 22.9), sash(5.5, 6.25, 24.3, 25.25)] : [] }, left: { stone: PALE }, right: { stone: PALE } } });
  gabledCross(m, B, { way: 1, mid: 3.95, half: 1.25, from: -5.4, to: -0.7, top: 26.75, eave: [1.38, 25.85], foot: 21.2, cover: COVER, slates: set, crest: CREST, over: 0.08, barge: { look: BLACK, high: 0.14 }, seed: 17, walls: { low: { stone: PALE }, high: { stone: PALE }, end: { stone: PALE, holes: some ? [sash(3.5, 4.4, 24.3, 25.5)] : [] } } });
  gabledCross(m, B, { way: -1, mid: 3.7, half: 1.15, from: -7.9, to: -10.9, top: 24.2, eave: [1.3, 23.35], foot: FOOT, cover: COVER, slates: set, crest: CREST, over: 0.08, barge: { look: BLACK, high: 0.14 }, seed: 19, walls: { low: { stone: PALE }, high: { stone: PALE }, end: { stone: PALE, holes: some ? [{ u0: 3.25, u1: 4.15, y0: 21.15, y1: 23.1, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, deep: 0.1 }] : [] } } });
  slatePitch(m, B, { u0: W1, u1: 8.95, top: [-4.3, 25.25], foot: [-0.75, 23.75], kind: set, grown: set.grown, seed: 23, fascia: BLACK, spout: BLACK, high: 0.14 }); const roof = [[-4.3, 25.18], [-0.9, 23.75]]; wallFlank(m, B, 8.9, 1, { o0: -4.3, o1: -0.9, y0: FOOT, top: roof, stone: PALE, seed: 25 }); wallFace(m, B, { u0: W1, u1: 8.9, o: -0.9, y0: FOOT, top: [[W1, 23.75], [8.9, 23.75]], stone: PALE, seed: 26 }); const K = B.back(0, 0); wallFace(m, K, { u0: -8.9, u1: -W1, o: 4.3, y0: FOOT, top: [[-8.9, 25.18], [-W1, 25.18]], stone: PALE, seed: 27 });
  squareStack(m, B, W1 - 0.34, RO, 0.5, TOP - 0.4, TOP + 0.5, 0.6, of('concrete', 0x96918a), 0);
}

// The rendered house: two gables under dark slates, greenish blue boards on them (P268), a wing to the south and a low slated room to the north (P272)
function rendered(m) {
  const some = m.level > 0.5, fine = m.level > 1, RO = 3.5, TOP = 27.9, D = of('render', 0xa39c8c), two = (u0, u1, y0, y1, more) => casement(u0, u1, y0, y1, { split: [0.5] }, { paint: WHITE, ...more }), F = outward(C, 0, -1).g, k = outward(C, 0, -1).s; // F: along its south side, o out to the south
  const q = (o) => k * o, V = (u) => -u, a = Math.min(q(0), q(-12.2)), b = Math.max(q(0), q(-12.2)), east = q(0) === b ? 'right' : 'left', west = east === 'right' ? 'left' : 'right', turn = (list) => list.map((h) => ({ ...h, u0: Math.min(V(h.u0), V(h.u1)), u1: Math.max(V(h.u0), V(h.u1)) })), side = (list) => list.map((h) => ({ ...h, u0: Math.min(q(h.u0), q(h.u1)), u1: Math.max(q(h.u0), q(h.u1)) }));
  gabledBlock(m, F, { u0: a, u1: b, ridge: [V(RO), TOP], front: { o: 0, eave: [0.2, 25.45] }, back: { o: -7.75, eave: [-7.95, 25.1] }, foot: 20.9, cover: COVER, slates: slates(DARK, 0.7, 0.06, 8), crest: GOLD, over: [0.16, 0.16], barge: { look: TEAL, high: 0.13 }, seed: 31, walls: {
    front: { look: GREY, holes: some ? side([two(-10.9, -9.8, 23.5, 24.5), two(-9.3, -8.2, 23.5, 24.5)]) : [] }, back: { look: GREY, holes: some ? side([two(-10.8, -9.7, 23.5, 24.5), two(-3.2, -2.1, 23.6, 24.6)]) : [] }, [east]: { look: GREY, drip: D, lines: [25.45], holes: [] }, [west]: { look: GREY, drip: D, lines: [25.5], holes: some ? turn([two(4.4, 5.75, 23.45, 24.42, { paint: gloss(0xe8e6dc) })]) : [] } } });
  const M = q(-4.1); gabledCross(m, F, { way: 1, mid: M, half: 2.7, from: -2.9, to: 4.0, top: 27.0, eave: [2.85, 25.1], foot: 20.9, cover: COVER, slates: slates(DARK, 0.5, 0.05, 9), crest: GOLD, over: 0.14, barge: { look: TEAL, high: 0.13 }, seed: 37, walls: { low: { look: GREY }, high: { look: GREY }, end: { look: GREY, holes: some ? [two(M - 1.3, M + 1.3, 22.6, 23.8), two(M - 0.6, M + 0.6, 24.6, 25.6)] : [] } } });
  gabledCross(m, F, { way: -1, mid: q(-6.6), half: 1.55, from: -6.9, to: -9.2, top: 25.75, eave: [1.7, 24.75], foot: 21, cover: COVER, slates: slates(DARK, 0.3, 0.05, 10), crest: CREST, over: 0.1, barge: { look: TEAL, high: 0.14 }, seed: 41, walls: { low: { look: GREY }, high: { look: GREY }, end: { look: GREY, holes: some ? [{ u0: q(-6.6) - 0.45, u1: q(-6.6) + 0.45, y0: 22.55, y1: 24.55, style: 'door', leaf: 'half', paint: TEAL, frame: WHITE, deep: 0.1 }] : [] } } });
  if (fine) for (const [u, o] of [[a + 0.3, 0], [b - 0.3, 0]]) m.pipe(F, u, o + 0.01, 21.6, 25.3, gloss(0x8f9290, 'grey'));
}

const S = new Frame(-2039.893, -5133.91, 0.9785, -0.2065); // the Vine Cafe's, for the lane between
// The walls along the lane: granite on its south side, boulders on the bank to the north (P272)
function lane(m) {
  if (m.level < 1) return; boulderLine(m, S, [[-31, 12.6, 23.5], [-26, 12.5, 23.25], [-20, 12.4, 23.0], [-15, 12.3, 22.85], [-12, 12.2, 22.7]], 21.4, 23.3, { size: 0.42, wide: 0.55, seed: 51 });
  boulderLine(m, S, [[-29, 5.6, 24.95], [-24, 4.3, 24.8], [-19.5, 3, 24.4], [-15.8, 1.6, 24.05]], 22.6, 24.5, { size: 0.55, wide: 0.6, seed: 57 });
  forkedPalm(m, A, { at: [15.4, -0.9], foot: 23.9, fork: 25.1, r: 0.12, kind: 'darkcrown', heads: [[15.4, -0.9, 25.5, 1.5], [14.9, -0.6, 25.2, 1.2]] }); grow(m, 'vinelane');
}

export const VINE_LANE = { 232371385: built(white, lane), 232371386: built(stone), 232369166: built(rendered) };
