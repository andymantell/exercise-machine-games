// Two sheds by the most westerly house of Bryher (westerlyhouse.js): the gabled one between its bushes (OpenStreetMap 232374991) and the long low one along the lane behind the hedge (1025182518).
// From P94 (from the air over the sea to the west, 9 pixels to a metre: roofs, the west gable, the north side of the long one) and P1461 (from the hill to the east, 5 pixels to a metre: the open east gable, the grey end of the long one, the white post), with the laser survey's roofs.
// G: along the gabled shed's ridge from its west gable, o out to the south. S: along the long shed's north side from its east end, o out to the north-west. Heights are metres over mean sea.
// Judged: the gabled shed's long sides (bushes hide them), what is in it, the long shed's south side and far end, whether its dark roof is felt. The blue boat and pink flowers are as P94 has them; the house itself is made as it was a few years earlier.
import { Frame } from '../parts.js';
import { built, edged, gloss, of } from '../kit/basics.js';
import { leafMound } from '../kit/planting.js';
import { laidUpBoat } from '../kit/quayside.js';
import { feltedSlope, oldSheets } from '../kit/roofs.js';
import { boardedBarn, pentBlock, uprightBoards } from '../kit/walls.js';

const G = new Frame(-2589.55, -4736.43, 0.9245, -0.3811), S = new Frame(-2568.18, -4727.64, -0.9411, 0.3381), box = edged(0.006), LONG = 6.42, EAST = 2.95, WEST = -1.0;
const WORN = [0x857b6f, 0x796f64, 0x91877a, 0x6f665c], DARK = [0x55504b, 0x4b4743, 0x605a54, 0x45413e], SILVERED = [0xa7a6a8, 0x9a999d, 0xb1b0b0, 0x918f93], BLUED = [0x9aa4ad, 0x8e99a3, 0xa5adb4, 0x87929b], BROWNED = [0x6b5d50, 0x5f5349, 0x776857, 0x564b42], BOARD = of('boards', 0x857b6f);

function gabled(m) {
  const T = [1.0, 5.62], eave = 5.22, face = { tones: WORN, look: BOARD };
  boardedBarn(m, G, { u0: 0, u1: LONG, ridge: T, front: { o: EAST, eave: [EAST + 0.13, eave] }, back: { o: WEST, eave: [WEST - 0.13, eave] }, foot: 2.4, cover: { sheet: of('sheet', 0xb5b0aa), waves: { pitch: 0.146, deep: 0.03, vary: 0.14 } }, tones: WORN, look: BOARD, verge: of('boards', 0x9a948a), cap: of('sheet', 0xe3e1dd), over: 0.1, seed: 3, walls: { left: { tones: DARK, look: of('boards', 0x55504b) }, right: { open: true } } });
  // its east gable: boards to the left, a wide way in with nothing to shut it, boards over that; a strip and a post at the right
  const g = G.across(LONG, 0, 1), s = Math.sign(g.t[0] * G.n[0] + g.t[1] * G.n[1]), y = (o) => T[1] - 0.09 - ((T[1] - eave) / (EAST + 0.13 - T[0])) * Math.abs(o - T[0]), part = (a, b, y0, n) => { const [p, q] = [s * a, s * b].sort((c, d) => c - d), mid = s * T[0], line = [p, ...(mid > p && mid < q ? [mid] : []), q]; for (const [f, k] of [[g, 1], [G.across(LONG - 0.03, 0, -1), -1]]) { const L = k > 0 ? line : line.map((v) => -v).reverse(); uprightBoards(m, f, { u0: L[0], u1: L.at(-1), y0, top: L.map((v) => [v, y(s * k * v)]), ...face, wide: 0.15, seed: n }); } };
  part(1.25, EAST, 2.4, 5); part(WEST, -0.53, 2.4, 7); part(-0.53, 1.25, 4.92, 9); if (m.level > 1) { for (const o of [-0.5, 1.22]) box(m, G, LONG - 0.12, LONG - 0.03, o - 0.05, o + 0.05, 2.4, 4.95, BOARD); m.mesh.bar(G.at(LONG - 0.08, 1.62, 2.7), G.at(LONG - 0.08, 1.24, 4.6), 0.04, BOARD, 4); }
}

function low(m) {
  const M = 6.1, E = 9.29, F = 0.1, B = -2.15, grey = { boards: { tones: SILVERED, look: of('boards', 0xa09fa1), wide: 0.15 } }, brown = { boards: { tones: BROWNED, look: of('boards', 0x66594d), wide: 0.15 } }, FELT = of('render', 0x4f5e62), PALE = [0xdcdad8, 0xd2d0cf, 0xe3e1de], LINE = of('boards', 0xb9b6ae);
  const felt = (M2, f, { u0, u1, rows: [p, q] }) => feltedSlope(M2, f, [[u0, ...p], [u1, ...p], [u1, ...q], [u0, ...q]], { out: [0, -1], laps: 1.1, look: FELT, edge: LINE, deep: 0.12, thick: 0.02, seed: 5 });
  pentBlock(m, S, { u0: 0, u1: M, high: [F, 5.62], low: [B, 5.42], foot: 2.6, over: [0.08, 0, 0.1, 0.12], lay: felt, cover: FELT, verge: LINE, deep: 0.13, seed: 11, walls: { front: grey, back: brown, left: { boards: { tones: BLUED, look: of('boards', 0x96a0a9), wide: 0.15 } }, right: grey } });
  pentBlock(m, S, { u0: M, u1: E, high: [F - 0.04, 5.55], low: [B, 5.35], foot: 2.6, over: [0, 0.1, 0.1, 0.12], lay: (M2, f, { u0, u1, rows }) => oldSheets(M2, f, { u0, u1, rows, wide: 0.82, tones: PALE, seed: 7 }, { pitch: 0.076, deep: 0.02 }), cover: of('sheet', 0xdcdad8), verge: LINE, deep: 0.13, seed: 13, walls: { front: grey, back: brown, right: grey } });
  if (m.level > 1) { box(m, S, 3.0, 3.13, B - 0.1, F + 0.08, 5.45, 5.5, LINE); m.flat(S, [[3.0, F + 0.1, 5.69], [3.13, F + 0.1, 5.69], [3.13, B - 0.1, 5.48], [3.0, B - 0.1, 5.48]], [0, -0.1, 1], of('sheet', 0xd4d6d4)); // the pale strip across the dark roof
    const g = S.across(0, 0, -1), s = Math.sign(g.t[0] * S.n[0] + g.t[1] * S.n[1]), c = s * -0.95; m.box(g, c - 0.012, c + 0.012, 0, 0.012, 3.1, 5.2, of('render', 0x3f4347), { under: true }); } // where the two leaves at its end meet
  m.box(S, -0.2, -0.1, F + 0.02, F + 0.12, 2.7, 6.3, { ...of('render', 0xe6e6e1), whole: true }, { back: true });
}

function yard(m) {
  const at = (x, z) => { const [dx, dz] = [x - G.x, z - G.z]; return [dx * G.t[0] + dz * G.t[1], dx * G.n[0] + dz * G.n[1]]; }, [u, o] = at(-2578.3, -4732.3); laidUpBoat(m, G, u, o, 2.78, { long: 3.9, beam: 1.5, deep: 0.5, turn: 1.4, over: true, look: gloss(0x3c62b4, 'blue'), rail: gloss(0x2f4f96, 'blue'), seed: 3 });
  for (const [x, z, r, h, c, n] of [[-2577.4, -4729.5, 0.7, 0.45, 0xd75a9c, 1], [-2576.6, -4728.6, 0.55, 0.4, 0xe58bb8, 2], [-2578.0, -4727.0, 0.6, 0.45, 0xcf4f93, 3]]) leafMound(m, [x, z, 2.85], r, h, { looks: [0x55703a, 0x48622f, 0x647f45].map((k) => of('render', k)), flowers: 0.45, flower: of('render', c), petal: 0.05, many: 1500, afar: [of('render', 0x9a6a78)], loose: 1.6, crown: 1, seed: n });
}

export const WESTERLY_SHEDS = { 232374991: built(gabled, yard), 1025182518: built(low) };
