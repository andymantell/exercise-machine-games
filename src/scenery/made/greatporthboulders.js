// The band of pale boulders along the head of the beach at Great Porth, Bryher, below the lane: about 95 m of it, from the boat shed westward (P94, from the air). Where it lies and how wide it is are seen; each stone is placed by chance.
import { landTable, of } from '../kit/basics.js';
import { Frame, lin } from '../parts.js';
import { boulder, chance } from '../kit.js';

export const GREAT_PORTH_BOULDERS = [-2453, -4697];
// Along the band: [x, z of its upper edge, x, z of its lower edge, the survey's ground at the upper edge, half way and at the lower edge]
const BAND = [
  [-2417.2, -4667.4, -2417.8, -4666.9, 4.83, 4.59, 4.41],
  [-2420.8, -4672.1, -2421.6, -4670.7, 5.26, 4.81, 4.37],
  [-2425.0, -4676.3, -2425.6, -4674.4, 5.1, 4.71, 4.09],
  [-2429.0, -4680.7, -2429.8, -4677.9, 5.27, 4.76, 4.05],
  [-2433.0, -4685.2, -2434.2, -4681.1, 5.31, 4.29, 3.54],
  [-2437.5, -4689.0, -2438.4, -4684.5, 5.06, 3.97, 3.46],
  [-2442.2, -4692.7, -2442.6, -4688.0, 4.92, 3.85, 3.28],
  [-2446.7, -4696.6, -2446.6, -4691.6, 5.05, 4.02, 3.36],
  [-2451.0, -4700.7, -2450.7, -4695.1, 4.85, 3.94, 3.28],
  [-2455.1, -4705.0, -2455.2, -4698.2, 4.18, 3.83, 3.09],
  [-2459.7, -4708.7, -2459.8, -4701.0, 4.46, 3.77, 2.94],
  [-2464.7, -4711.8, -2464.8, -4703.2, 4.57, 3.61, 2.64],
  [-2469.6, -4715.2, -2469.9, -4705.1, 4.55, 3.21, 2.38],
  [-2474.7, -4718.2, -2475.1, -4706.6, 4.59, 2.96, 1.99],
  [-2480.3, -4720.2, -2480.0, -4708.7, 4.56, 2.62, 1.88],
  [-2485.8, -4722.4, -2484.8, -4711.2, 4.29, 2.44, 1.8],
  [-2491.0, -4725.4, -2489.3, -4714.3, 4.33, 2.79, 1.82],
];
const LAST = BAND.length - 1, W = new Frame(0, 0, 1, 0), TONES = [0xc3beb3, 0xb2ada3, 0xd0cbc0, 0xa19c93, 0xbdb5a5, 0x8f8b84].map(lin), BED = of('concrete', 0xa8a297);
const ground = landTable(BAND.map((_, i) => i), [0, 0.5, 1], [4, 5, 6].map((k) => BAND.map((r) => r[k]))), place = (s, t) => { const i = Math.min(LAST - 1, Math.floor(s)), q = s - i, v = (k) => BAND[i][k] + (BAND[i + 1][k] - BAND[i][k]) * q; return [v(0) + (v(2) - v(0)) * t, v(1) + (v(3) - v(1)) * t, ground(s, t)]; };
export function greatPorthBoulders(mesh, level, b, Make) {
  const m = new Make(mesh, level), many = level > 1 ? 900 : level > 0.5 ? 180 : 22, big = level > 1 ? 1 : level > 0.5 ? 1.5 : 2.6, lay = (s, t, h) => { const [x, z, y] = place(s, t); return [x, z, y + h]; };
  for (let i = 0; i < LAST; i++) for (const [a, c] of [[-0.02, 0.5], [0.5, 1]]) m.flat(W, [lay(i, a, 0.1), lay(i + 1, a, 0.1), lay(i + 1, c, 0.1), lay(i, c, 0.1)], [0, 0, 1], BED); // the stones too small to see one by one
  for (let n = 0; n < many; n++) { const q = (k) => chance(n * 1.37 + k * 11.3 + 5), [x, z, y] = place(LAST * ((n + q(1)) / many) * 0.9999, Math.min(1.06, Math.max(-0.05, q(2)))), l = (0.45 + 1.05 * q(3) ** 2) * big, h = l * (0.5 + 0.22 * q(4)); boulder(m, W, x, z, y + h * 0.28, [l, l * (0.66 + 0.28 * q(5)), h], q(6) * 3.14, n * 1.9 + 3, { tones: TONES, sides: [10, 6], square: 0.3 + 0.35 * q(7), rough: 0.06, cut: level > 1 ? 3 : 0 }); }
}
