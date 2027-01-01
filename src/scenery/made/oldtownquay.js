// The quay road at Old Town, St Mary's, where small boats are laid up between the lane and the shore: the great granite trough called the Cat's Coffin with the boat club's stone beside it, and what lay about it (P1127). It stands by no house, so it is made beside the landmarks.
// T: the trough's middle, u along it to its end by the lane. W: the world. Heights are above mean sea level, the ground's those the game draws. The lane, the verge and the turf are in tools/scenery/own/oldtownquay.json; the kayaks and boats of P1684 in close.js.
// Judged: the trough's far side and how deep it is; the sign's stone behind its plate. P1684 (2018) shows none of this, only boats: P1127 is of another year.
import { Frame } from '../parts.js';
import { block } from '../kit.js';
import { greatBoulder } from '../kit/ground.js';
import { gloss, of, turnedAt } from '../kit/basics.js';
import { graniteTrough, tyre } from '../kit/furniture.js';
import { lettering } from '../kit/lettering.js';
import { looseHedge, turningStraps } from '../kit/planting.js';
import { creels, laidUpBoat } from '../kit/quayside.js';
import { sward } from '../thicket.js';

const T = new Frame(1385.84, -156.7, 0.868, -0.496), W = new Frame(0, 0, 1, 0), LONG = 2.57, WIDE = 0.92, FLOOR = 5.78;
const WHITE = gloss(0xe9e8e2), CREAM = of('render', 0xdad5c6), BLUE = gloss(0x2f4f8e, 'blue'), POLE = gloss(0x8fb9d2), STONE = [0x8f8674, 0x9b917e].map((c) => of('concrete', c)), PLATE = gloss(0xc9d8e2), NAVY = gloss(0x232a5e, 'blue'), GREENS = [0x274414, 0x335218, 0x203a10, 0x3f621c, 0x4a6a24, 0x274515, 0x6c7838].map((c) => of('render', c));
const BRAMBLES = [0x33451f, 0x29381b, 0x1f2c15, 0x42542a, 0x55582c, 0x36301c], DRY = [0xa8945c, 0xbba76c, 0x8c8a4a, 0xc7b57e, 0x7b8240].map((c) => of('render', c));
export const OLD_TOWN_QUAY = [1385.8, -156.7];
export function oldTownQuay(mesh, level, b, Make) {
  const m = new Make(mesh, level);
  graniteTrough(m, T, 0, 0, FLOOR - 0.03, { l: LONG, w: WIDE, h: 0.48, seed: 3 });
  laidUpBoat(m, W, 1384.0, -160.6, 5.62, { long: 4.0, beam: 1.45, deep: 0.43, turn: 1.5, look: WHITE, rail: BLUE, inside: of('render', 0xa9a79c), chocks: false, seed: 2 });
  laidUpBoat(m, W, 1382.75, -162.2, 5.55, { long: 3.6, beam: 1.5, deep: 0.62, turn: 1.5, over: true, look: WHITE, seed: 5 });
  greatBoulder(m, W, 1379.6, -151.3, 4.47, [3.4, 3.0, 3.15], { turn: 0.4, square: 0.25, cut: 3, tones: [0x6f6a5f, 0x5d594f, 0x827c6e], lichen: 0.25, seed: 4 }); greatBoulder(m, W, 1380.35, -152.95, 4.6, [1.9, 1.5, 1.35], { turn: 0.9, square: 0.2, cut: 2, tones: [0x6f6a5f, 0x5d594f], lichen: 0.3, seed: 9 }); // the big round boulder on the shore that P536 shows from across the bay, and the one at its foot
  if (level < 2) return;
  const near = level > 2, S = turnedAt(W, 1386.72, -158.22, 1.1), B = FLOOR + 0.07; // the boat club's stone, its plate to the lane
  for (const [u0, u1, o0, h, t] of [[-0.19, 0.19, -0.26, 0.29, 0], [-0.44, -0.2, -0.24, 0.21, 1]]) block(m, S, u0, u1, o0, -0.022, B - 0.15, B + h, STONE[t], { c: 0.045, back: true, way: ([u, o, y]) => [u + 0.02 * Math.sin(y * 23 + o * 9), o + 0.015 * Math.sin(u * 31 + y * 17) * (o < -0.1 ? 1 : 0), y + 0.05 * (u - u0) + 0.012 * Math.sin(u * 27 + o * 19)] });
  m.box(S, -0.15, 0.15, -0.02, 0.0, B - 0.04, B + 0.15, PLATE, { back: true }); m.box(S, -0.16, 0.16, -0.02, 0.006, B + 0.15, B + 0.172, NAVY, { back: true });
  if (near) { lettering(m, S, 'boat club old town', { mid: 0, o: 0.002, y: B + 0.088, high: 0.029, wide: 0.225, look: NAVY }); lettering(m, S, 'boat club boat', { mid: 0, o: 0.002, y: B + 0.048, high: 0.022, wide: 0.135, look: NAVY }); for (const [a, c, d, e] of [[-0.13, 0.13, 0.127, 0.13], [-0.13, -0.127, 0.03, 0.13], [0.127, 0.13, 0.03, 0.13], [-0.13, 0.13, 0.03, 0.033]]) m.flat(S, [[a, 0.002, B + d], [c, 0.002, B + d], [c, 0.002, B + e], [a, 0.002, B + e]], [0, 1, 0], NAVY); }
  // the dark hedge of bramble and shrubs close on the lane's other side, as high as one can reach, dry grass at its foot (P1684)
  [[[1389.9, -158.6], [1391.3, -155.8], 5.95], [[1391.4, -155.6], [1393.1, -152.6], 6.0], [[1393.2, -152.4], [1395.0, -149.2], 6.4], [[1395.1, -149.0], [1397.3, -145.2], 6.5], [[1397.4, -145.0], [1399.5, -140.8], 6.5]].forEach(([a, c, y], i) => looseHedge(m, W, [a, c], y, { high: 2.5, wide: 1.9, looks: BRAMBLES, ...(i === 2 || i === 3 ? { step: 0.65, many: 1900, size: 0.052 } : { step: 0.8, many: 900, size: 0.07 }), loose: 1.6, shade: 0.22, seed: 31 + i }));
  // the cream deck of some small craft lying in the grass with two pale blue poles across it, its launching wheel by the lane
  const D = turnedAt(W, 1386.25, -154.95, 0.25); m.box(D, -1.25, 1.1, -0.42, 0.42, FLOOR - 0.02, FLOOR + 0.13, CREAM, { back: true }); m.box(D, -1.25, 1.1, -0.43, -0.37, FLOOR + 0.13, FLOOR + 0.17, CREAM, { back: true });
  for (const [a, p, c, q, r] of [[-1.3, -0.3, 0.9, 0.2, 0.022], [-1.2, 0.25, 0.4, -0.1, 0.018]]) m.mesh.bar(D.at(a, p, FLOOR + 0.17), D.at(c, q, FLOOR + 0.19), r, POLE, near ? 8 : 4);
  tyre(m, turnedAt(W, 1387.25, -156.18, 0.35), 0, 0, FLOOR, 0.17, 0.09, gloss(0xb4b8b8, 'grey')); m.mesh.bar([1387.25, FLOOR + 0.17, -156.18], [1386.5, FLOOR + 0.14, -155.75], 0.02, CREAM, near ? 7 : 4);
  for (const [x, z, r, h, k] of [[1383.75, -157.45, 0.95, 0.95, 1], [1383.2, -158.0, 0.9, 0.95, 2], [1383.15, -157.0, 0.85, 0.9, 3], [1382.6, -157.55, 0.85, 0.9, 4]]) turningStraps(m, [x, z, 5.5], r, h, { leaves: 420, turned: 0.03, greens: [0x1f2f1a, 0x2a3c20, 0x35492a], golds: [0x8a7a4a, 0x7c6f45, 0x9a8a58], seed: k }); creels(m, turnedAt(W, 1384.0, -159.75, 1.5), 0, 0, 6.0, { n: [1, 1, 1], ropes: [0x35373a, 0x4a4c4e, 0x2c2e30] });
  if (!near) return;
  const g = (ring, many, high, seed) => sward(m, W, { ring, floor: () => FLOOR - 0.03, many, high, wide: 0.005, thin: 0.02, fine: true, looks: GREENS, seed });
  g([[1387.55, -156.1], [1387.35, -157.1], [1386.95, -157.9], [1386.7, -157.72], [1387.14, -156.9], [1384.95, -155.6], [1384.5, -154.6], [1386, -154.3]], 2600, [0.12, 0.34], 3);
  g([[1386.95, -157.95], [1387.2, -158.2], [1386.95, -159.6], [1386.5, -161], [1385.3, -161.2], [1385.25, -158.6], [1385.6, -157.9], [1386.6, -157.9]], 2300, [0.1, 0.34], 5);
  g([[1384.4, -156.5], [1384.9, -155.7], [1384.3, -154.8], [1383, -155.3], [1383.3, -156.3]], 1900, [0.12, 0.3], 7); g([[1384.5, -158.9], [1385.2, -158.0], [1384.8, -157.5], [1384.3, -158.1]], 1900, [0.1, 0.26], 9);
  sward(m, W, { ring: [[1390.9, -154.4], [1392.0, -152.4], [1393.3, -149.6], [1395, -146.8], [1395.6, -147.2], [1394.1, -150.1], [1392.7, -152.9], [1391.5, -154.9]], floor: (u) => 5.95 + Math.min(0.5, Math.max(0, (u - 1391) * 0.2)), many: 1300, high: [0.15, 0.42], wide: 0.005, thin: 0.15, fine: true, looks: DRY, seed: 11 });
}
