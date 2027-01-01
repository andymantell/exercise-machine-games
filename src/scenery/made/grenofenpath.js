// The coast path at Porthloo, St Mary's, where it comes round to Grenofen's garden gate, as P505 has it in May 2016: a sandy path between hedges of blue pride of Madeira, the garden wall with its grey gate,
// the clipped hedge behind it, the board to Harry's Walls on its rails, a cabbage palm, a lichened thorn leaning from the wind, and the white flagpole on the lawn beyond (placed from P505 and P125 together).
// Every place is where the solved camera puts it on the laser survey's ground. Judged: how far back the thorn and the far shrubs of each hedge stand, and the wall where the blue flowers hide it.
// Drawn with the house (grenofen.js). Its frame is the map's own: u is x, o is z; heights are above mean sea level.
import { Frame } from '../parts.js';
import { gloss, hexes, of } from '../kit/basics.js';
import { flagpole } from '../kit/fittings.js';
import { cabbagePalm, forkedPalm, grow, leafMound, looseHedge, oldTree, prideOfMadeira } from '../kit/planting.js';
import { arrowBoard, boardRails, boulders, pairedGate, roughWall, slanted } from '../kit/yardwalls.js';

const W = new Frame(0, 0, 1, 0), HEDGE = [0x5b6f46, 0x6c8256, 0x4a5d39, 0x8a9a74, 0x566a42];
const PALE = { high: [0.13, 0.3], long: [0.2, 0.55], rag: 0.045, joint: 0.012, split: 0.2, vary: 0.34, swell: 0.02, rough: 0.02, look: of('rubble', 0xa39c8e), mortar: of('concrete', 0x5d574b), tones: hexes([0xb5afa2, 0xa39b8c, 0xc2bcb0, 0x8f8778, 0x857c6c, 0xaaa294]) };
const MOSSY = { ...PALE, high: [0.16, 0.3], long: [0.22, 0.6], look: of('rubble', 0x8b8674), tones: hexes([0x8f8a76, 0x7f7a68, 0x9d9882, 0x86806a, 0x74705f]) };
// The two hedges of pride of Madeira: [x, z, ground, half its width, its leaves' top, share in flower].
const BLUE = [
  [876.4, -989, 9.8, 1, 11.3, 0.11], [877.6, -990, 9.5, 1, 11.3, 0.16], [879, -991, 9, 1.05, 11.1, 0.18], [880.6, -991.9, 8.7, 1.05, 10.6, 0.16], [882.2, -993.2, 8.5, 1, 10.2, 0.18], [883.7, -994.3, 8.35, 0.95, 9.9, 0.2], [885.2, -995.5, 8.3, 0.9, 9.6, 0.13], [875.2, -990.6, 9.6, 1.1, 11.4, 0.13], [877.2, -992, 9, 1.1, 11.2, 0.13], [879.6, -993.4, 8.5, 1.1, 10.7, 0.11],
  [878.9, -984.6, 9.7, 0.85, 10.75, 0.11], [880.4, -985.1, 9.8, 0.95, 10.95, 0.2], [882, -985.8, 9.8, 0.95, 10.9, 0.2], [883.7, -986.7, 9.8, 0.9, 10.7, 0.13], [885.4, -987.6, 9.9, 0.85, 10.65, 0.11], [886.9, -988.5, 9.8, 0.75, 10.45, 0.09], [880.2, -983.2, 10.5, 1.1, 11.6, 0.18], [882.4, -983.9, 10.6, 1.1, 11.6, 0.18], [884.9, -985, 10.4, 1.05, 11.4, 0.13],
];

export function gatePath(m) {
  const near = m.level > 2, fine = m.level > 1, x0 = 894.3;
  // the garden wall: whitish stones under the lawn's edge on the left, greener ones with boulders along their top on the right, a lichened pier at each side of the gate
  roughWall(m, W, [[x0, -1009.6, 8.3, 9.75], [x0 - 0.05, -1005.6, 8.3, 9.62], [x0 - 0.1, -1002, 8.4, 9.78], [x0 - 0.05, -997.2, 8.7, 10.02]], { thick: 0.5, how: PALE, seed: 3 });
  roughWall(m, W, [[x0 + 0.1, -994.6, 8.8, 10.28], [x0 + 0.35, -992.4, 9.0, 10.2], [x0 + 0.6, -990.4, 9.3, 10.42]], { thick: 0.52, how: MOSSY, seed: 5 }); roughWall(m, W, [[x0 + 0.6, -990.4, 9.3, 10.42], [898.5, -991.2, 9.2, 10.6], [903.4, -992.5, 9.1, 10.9]], { thick: 0.5, how: MOSSY, seed: 6 });
  for (const [z, top] of [[-997.02, 10.06], [-994.75, 10.3]]) m.box(W, x0 - 0.28, x0 + 0.3, z - 0.24, z + 0.24, 8.7, top, of('coursed', 0x8d8a72), { back: true });
  if (m.level > 0.5) boulders(m, [[894.42, -994.25, 0.22, 10.56], [894.47, -993.75, 0.18, 10.46], [894.5, -993.3, 0.2, 10.52], [894.56, -992.75, 0.22, 10.55], [894.62, -992.25, 0.17, 10.44], [894.7, -991.8, 0.2, 10.54], [894.76, -991.3, 0.24, 10.7], [894.84, -990.8, 0.23, 10.74], [895.0, -990.4, 0.25, 10.8], [895.8, -990.6, 0.2, 10.72], [896.6, -990.75, 0.22, 10.8]], { under: 0.3 });
  pairedGate(m, W, [x0 - 0.16, -996.67], [x0 - 0.22, -995.04], 9.2, { high: 1.13, post: 1.24, plate: gloss(0x2f4a3c, 'green') }); m.box(W, x0 - 0.5, x0 + 0.25, -996.8, -994.9, 9.0, 9.2, of('concrete', 0x8d8a80), { back: true });
  // the hedge behind the right-hand wall, and the round bush just inside the gate
  looseHedge(m, W, [[896.2, -996.1], [896.5, -993.0], [897.1, -990.9], [900.5, -991.9], [903.6, -993.0]].map((p) => p), 9.7, { high: 1.95, wide: 1.5, looks: HEDGE, step: 0.7, many: 850, seed: 4 });
  leafMound(m, [896.0, -997.75, 9.55], 0.78, 1.9, { looks: HEDGE.map((h) => of('render', h)), many: 1700, size: 0.07, core: 0.95, seed: 7 }); leafMound(m, [901.5, -989.4, 10.2], 1.3, 1.9, { looks: hexes([0x8f9a3a, 0xa8ad48, 0x76852f, 0xb9b75c]).map((c) => ({ ...of('render', 0), color: c })), many: 700, size: 0.1, seed: 9 });
  // the board to Harry's Walls, nailed along the upper of two rails that climb beside the path
  const P = [888.38, -991.57], Q = [889.6, -989.4], R = new Frame(P[0], P[1], Q[0] - P[0], Q[1] - P[1]); boardRails(m, R, 0, { posts: [[0, 8.7, 9.88], [2.47, 9.6, 10.95]], rails: [[[-0.34, 9.76], [2.55, 10.94], 0.16], [[0.02, 9.37], [2.5, 10.4], 0.16]] });
  arrowBoard(m, slanted(R, 0.62, 9.94, 0.41), { u0: 0, long: 1.38, o: 0.02, y: 0, high: 0.2, name: 'harrys walls', from: 0.11, cap: 0.082, wide: 0.86 });
  // the palm: one trunk, three limbs, heads run together, and a flower head gone over
  cabbagePalm(m, W, 893.2, -989.35, 9.9, 12.55, [[893.05, -989.95, 14.5, 2.7], [893.3, -989.3, 14.7, 2.8], [893.5, -988.7, 14.6, 2.6]], 0.13, 'darkcrown', { skirt: 70 }); if (fine) grow(m, 'grenofenpath');
  forkedPalm(m, W, { at: [904.6, -994.7], foot: 9.5, fork: 13.3, r: 0.07, heads: [[904.58, -994.95, 14.5, 0.9], [904.8, -994.2, 14.6, 0.9], [904.45, -995.15, 13.9, 0.95], [904.75, -994.25, 13.85, 0.8], [904.35, -995.4, 13.5, 0.95]] });
  flagpole(m, W, 902.0, -1024.5, 9.9, 16.3, { r: 0.075, lean: [-0.25, -0.15], look: { ...gloss(0xeceae0), whole: true } });
  // the thorn: crooked lichened limbs blown one way, leaves only towards their ends
  if (m.level > 0) oldTree(m, W, { stems: [[[884.3, -986.2, 10.3, 0.072], [884.48, -985.92, 11.8, 0.06], [884.5, -985.79, 12.1, 0.051], [884.48, -985.95, 12.4, 0.036], [884.45, -986.1, 12.8, 0.027], [884.48, -985.95, 13.3, 0.018], [884.6, -985.6, 13.5, 0.012]], [[884.5, -985.79, 12.09, 0.042], [884.53, -985.5, 12.52, 0.036], [884.54, -985.48, 13.0, 0.027], [884.6, -985.45, 13.5, 0.018], [884.7, -985.1, 13.75, 0.012]], [[884.54, -985.49, 13.1, 0.021], [884.6, -985.05, 13.3, 0.018], [884.7, -984.6, 13.6, 0.012]], [[884.5, -985.79, 12.09, 0.03], [884.6, -985.4, 12.3, 0.021], [884.7, -985.0, 12.3, 0.012]], [[883.4, -984.5, 10.4, 0.096], [883.3, -984.6, 12.3, 0.078], [883.4, -984.2, 12.8, 0.072], [883.5, -983.8, 13.4, 0.054], [883.7, -983.3, 14.1, 0.036]]], twigs: 2, reach: 0.5, up: 0.1, from: 0.3, every: 0.24, leaves: 26, leaf: 0.052, bare: 0.08, looks: hexes([0x5c6b2e, 0x6e7a38, 0x4b5a27, 0x7d8248]).map((c) => ({ ...of('render', 0), color: c })), bark: 0x4d4a40, twig: 0x6a675a, rough: 0.3, seed: 5 });
  BLUE.forEach(([x, z, y, r, top, spikes], i) => prideOfMadeira(m, [x, z, y], { r, top, spikes, long: i > 9 ? 0.62 : 0.5, leaf: i > 9 ? 0.3 : 0.24, seed: i * 1.9 + 1 }));
  if (near) boulders(m, [[885.3, -990.7, 0.36, 9.02], [886.0, -990.75, 0.24, 9.08], [886.9, -990.9, 0.19, 9.1], [887.5, -991.0, 0.17, 9.1]], { under: 0.3, pale: true });
}
