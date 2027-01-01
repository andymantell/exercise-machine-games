// The three plastic tunnels in the field below Longstone, St Mary's (OpenStreetMap 233081357 and 1314400363): milky film over pale hoops, side by side.
// P85 looks down on them from the air, from the east; its camera was set right on the farmhouse beside them. The map has the two outer ones; the one between them is in the photograph alone. None of the three stood when the laser survey was flown, so their heights come from the photograph and are good to about 0.3 m.
// Judged: their far sides, and how the doors at their southern ends are made, which the shrubs hide. The wood behind them is the own file's. Left out: the blue-and-white tent, put up for a while, and what lies about loose in the yard.
// u runs along them to the north-north-east, o to the east; heights are above mean sea level.
import { chance } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { built, gloss, of, turnedAt } from '../kit/basics.js';
import { polytunnel } from '../kit/porches.js';
import { laidUpBoat } from '../kit/quayside.js';
import { footballGoal } from '../kit/play.js';
import { bulkBag } from '../kit/quayside.js';
import { featheryTree } from '../kit/planting.js';

const T = new Frame(1477.45, -761.6, 0.467, -0.8843), G = (u) => 5.5 + u * 0.036;
const HOOP = of('render', 0xe3e1da), END = of('render', 0xb9b39a);
// Clear film gone milky: cloudiest a third of the way up, where the sun lies along it, with what is inside half seen above and below that.
const tones = (hexes, foot, seed, much = 1) => { const H = hexes.map(lin), F = lin(foot), W = lin(0xe6e7e5); return (x, h, far, i) => { const c = H[i % H.length], at = x - i, hoop = Math.max(0, 1 - Math.min(at, 1 - at) * 3.2), lie = Math.exp(-(((h - 0.4) / 0.17) ** 2)), w = Math.min(0.9, much * lie * (0.12 + 0.3 * chance(seed + i * 3.7) + 0.5 * hoop)), low = Math.max(0, 1 - h / 0.3) * 0.8; return c.map((v, k) => { const p = (v + (F[k] - v) * low) * (0.94 + 0.12 * Math.min(1, h)); return p + (W[k] - p) * w; }); }; };
const CLOUDY = tones([0xa2a5a2, 0x93918c, 0x979c9f, 0x949a9d, 0x90959b, 0x969b9d, 0x919699, 0x9499a0, 0x9c9fa3], 0x919185, 2), MILKY = tones([0x999289, 0xa2a7a4, 0x9fa5a3, 0xa5a8a4, 0xa3a8a6, 0xa4a7a5, 0xa9aca9, 0xa3a8a5, 0xa5a8a4], 0x8c8c7d, 5);
const CLEAR = tones([0x817c7b, 0x7d847f, 0x78746e, 0x868581, 0x7d746c, 0x8e8a8b, 0x8b7f79, 0x83736f, 0x7a6a62, 0x787d93], 0x626651, 9);
const tunnel = (m, o, u0, u1, high, hoops, tone, seed) => polytunnel(m, T, { u0, u1, o, half: 2.7, y: [G(u0), G(u1)], high, hoops, tone, ends: ['shut', 'open'], beds: [], film: END, steel: HOOP, ribs: HOOP, seed });
function east(m) { tunnel(m, 5.8, -9.9, 8.0, 2.6, 11, CLEAR, 3); tunnel(m, -0.93, -8.3, 7.6, 2.9, 10, MILKY, 5); }
function west(m) { tunnel(m, -7.58, -8.4, 8.3, 3.6, 10, CLOUDY, 8); }

// The row of thin young trees along them, gone brown, seen against the film.
const BROWN = [0x7d5f47, 0x8c6a4e, 0x6c5540, 0x95745a, 0x6f6a42];
function saplings(m) { for (const [u, o, h] of [[-10.2, 12.6, 2.6], [-8.3, 11.8, 2.4], [-6.0, 12.9, 2.5], [-3.9, 11.7, 2.8], [-0.4, 12.6, 3.3], [0.3, 11.8, 2.3], [2.2, 12.6, 2.6], [4.2, 11.8, 2.5], [5.8, 12.2, 2.9], [7.5, 11.9, 2.6], [9.4, 12.3, 2.4], [-9.4, 11.6, 3.6], [-7.2, 12.4, 3.2], [-4.8, 12.0, 4.0], [-3.0, 12.8, 4.9], [-1.6, 12.2, 4.7], [1.0, 12.9, 3.1], [3.4, 12.4, 3.5], [5.0, 13.0, 3.9], [6.6, 12.5, 4.1], [8.2, 12.9, 3.6], [12.9, 11.2, 4.2], [14.2, 12.2, 3.5], [20.8, 15.2, 3.7]]) if (m.level < 1) m.box(T, u - 0.5, u + 0.5, o - 0.45, o + 0.45, G(u) + h * 0.3, G(u) + h * 0.9, of('render', BROWN[0]), { back: true, under: true }); else featheryTree(m, T, u, o, G(u), h, 1.1, Math.round(u * 7 + 90), BROWN, { wide: 0.5, full: 1.4 }); }

// Laid up in the grass beyond their southern ends: a small white cabin boat, one under a blue sheet, one blue; a blue barrel and two white bags by the northern ends.
function yard(m) {
  const WHITE = gloss(0xe9eae6), BLUE = gloss(0x3c8fb0), NAVY = gloss(0x37479c), DARK = gloss(0x23282b, 'black', 60);
  laidUpBoat(m, T, -14.0, -6.4, 5.0, { long: 4.6, beam: 1.9, deep: 0.85, turn: 1.15, look: WHITE, inside: WHITE, seed: 3 }); const C = turnedAt(T, -14.0, -6.4, 1.15); m.box(C, -0.7, 1.0, -0.62, 0.62, 5.8, 6.55, WHITE, { back: true }); if (m.level > 0.5) m.box(C, -0.45, 0.85, -0.64, 0.64, 6.12, 6.4, DARK, { back: true, under: true });
  laidUpBoat(m, T, -17.2, -7.7, 5.0, { long: 3.8, beam: 1.6, deep: 0.6, turn: 0.9, look: BLUE, inside: of('render', 0x3a9cc0), seed: 5 }); laidUpBoat(m, T, -10.4, -8.4, 5.1, { long: 2.7, beam: 1.2, deep: 0.5, turn: 1.55, look: NAVY, inside: NAVY, seed: 7 });
  footballGoal(m, T, 12.05, 29.5, 6.1, { wide: 4.2, high: 0.95, deep: 0.6, turn: 0.28, net: false }); // low and white, out on the mown field
  if (m.level < 1) return; const [x, , z] = T.at(10.5, 1.7, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 7, rings: [[0.27, 5.9], [0.3, 6.1], [0.29, 6.4], [0.3, 6.7], [0.26, 6.88], [0.01, 6.9]], ...gloss(0x2f63b8) }); bulkBag(m, T, 10.2, 8.9, 6.05, { turn: 0.3, seed: 2 }); bulkBag(m, T, 11.2, 9.3, 6.08, { high: 0.6, turn: -0.2, seed: 4 });
}

export const PLASTIC_TUNNELS = { 233081357: built(east, saplings), 1314400363: built(west, yard) };
