// The small house behind the brown-tiled one on the Strand's east end, Hugh Town (OpenStreetMap 992434283; the brown-tiled one is in strandeast.js): a gable of brown rubble under red-brown tiles, and a cream side.
// Only P131 shows it, through the gap beside the brown house: the upper half of the north-west gable and the south-west side, 13 pixels to the metre, with a shared camera; its roof is the laser survey's, within 0.4 m of the photograph.
// Not seen, so judged: everything below about 9.5 m, the north-east side and the south-east gable.
// u runs along the north-east side from the south-east end, o out towards the Strand; heights are above mean sea level.
import { Frame } from '../parts.js';
import { pipe } from '../kit.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { oldwall } from '../hewn.js';
import { crest, eaveBoards, tiledFace } from '../kit/roofs.js';
import { casement, sillsAt } from '../kit/windows.js';

const T = new Frame(593.9, -621.5, -0.4856, -0.8742), B = T.back(0, 0), L = 7.2, W = -6.1, MID = -3.3, TOP = 12.45, K = 0.557, FOOT = 5.2, at = (o) => TOP - K * Math.abs(o - MID);
const CREAM = of('render', 0xd9cbb4), GREY = of('render', 0xb9b2a5), WHITE = gloss(0xeff0ec), DARK = gloss(0x3a332c, 'brown'), PIPE = gloss(0xa9a69e, 'grey'), SILL = of('concrete', 0x8b867b), RED = { far: 0x6b4f41, tones: [0x705345, 0x654a3d, 0x795c4c, 0x60473b], wide: 0.3, gauge: 0.32 };
const pane = (u0, u1, y0, y1, split = [], more = {}) => casement(u0, u1, y0, y1, { split, net: 'full', ...more }, { deep: 0.1 });

function house(m) {
  const some = m.level > 0.5, near = m.level > 2, holes = (l) => (some ? l : []), a = W - 0.25, b = 0.25, u0 = -0.3, u1 = L + 0.38;
  // the gable to the north-west: rubble, a small light, a grey pipe from under the verge
  const g = T.across(L, 0, 1), tops = [[0, at(0) - 0.03], [-MID, TOP - 0.05], [-W, at(W) - 0.03]], slit = pane(4.28, 4.5, 10.0, 10.45);
  const wall = { u0: 0, u1: -W, y0: near ? FOOT : FOOT - 0.2, top: tops, holes: holes([slit, pane(1.5, 2.6, 6.9, 8.1, [0.5])]) }; if (m.level > 1) oldwall(m, g, wall, { tones: hexes([0x77695a, 0x6b5e50, 0x837463, 0x5f5447, 0x8a7a68]), mortar: of('concrete', 0x756a5c), pale: 0.12, moss: 0.05, seed: 83, fit: true, high: near ? [0.13, 0.3] : [0.26, 0.42], long: near ? [0.8, 1.9] : [1.3, 2.4], slips: near ? 0.5 : 0, joint: 0.02, cell: near ? 0.09 : undefined }); else m.wall(g, { ...wall, look: of('rubble', 0x75685a) });
  if (m.level > 1) pipe(m, g, 5.22, 0.07, FOOT, 11.1, PIPE);
  // the cream side, one light near its middle; the other side and end
  const side = [pane(-3.65, -2.15, 9.55, 10.5, [0.6]), pane(-3.5, -2.3, 6.9, 8.1, [0.5]), pane(-6.0, -5.5, 9.6, 10.5)]; m.wall(B, { u0: -L, u1: 0, o: -W, y0: FOOT, top: [[-L, at(W)], [0, at(W)]], look: CREAM, holes: holes(side) }); sillsAt(m, B, -W, side, SILL, 0.06);
  const front = [pane(1.2, 2.3, 9.3, 10.3, [0.5]), pane(4.8, 5.9, 9.3, 10.3, [0.5]), pane(1.2, 2.3, 6.9, 8.1, [0.5]), pane(4.8, 5.9, 6.9, 8.1, [0.5])]; m.wall(T, { u0: 0, u1: L, y0: FOOT, top: [[0, at(0)], [L, at(0)]], look: GREY, holes: holes(front) }); sillsAt(m, T, 0, front, SILL, 0.06);
  m.wall(T.across(0, 0, -1), { u0: W, u1: 0, y0: FOOT, top: tops.map(([x, y]) => [-x, y]).reverse(), look: GREY });
  // the roof, its verge well out over the gable with a dark board and soffit
  tiledFace(m, T, [[u0, MID, TOP], [u1, MID, TOP], [u1, a, at(a)], [u0, a, at(a)]], RED, 1); tiledFace(m, T, [[u0, MID, TOP], [u1, MID, TOP], [u1, b, at(b)], [u0, b, at(b)]], RED, 2); crest(m, T, [u0, MID, TOP + 0.04], [u1, MID, TOP + 0.04], of('concrete', 0x6b4a3b), 0.11);
  eaveBoards(m, T, u0, u1, a, at(a), { look: WHITE, spout: WHITE, way: -1 }); eaveBoards(m, T, u0, u1, b, at(b), { look: WHITE, spout: WHITE });
  for (const o of [a, b]) for (const [u, s, w] of [[u1, 1, L], [u0, -1, 0]]) { const p = [[u, o, at(o) - 0.2], [u, MID, TOP - 0.2], [u, MID, TOP + 0.03], [u, o, at(o) + 0.03]]; m.flat(T, p, [s, 0, 0], { ...DARK, whole: true }); m.flat(T, p.map(([x, q, y]) => [x - s * 0.03, q, y]), [-s, 0, 0], { ...DARK, whole: true }); m.flat(T, [[u, o, at(o) - 0.06], [w, o, at(o) - 0.06], [w, MID, TOP - 0.06], [u, MID, TOP - 0.06]], [0, 0, -1], DARK); }
}

export const STRAND_BACK_HOUSE = { 992434283: built(house) };
