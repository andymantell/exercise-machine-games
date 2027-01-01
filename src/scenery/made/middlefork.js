// The planted bank where the lane forks in Middle Town, St Martin's, before the boarded shed and its glasshouse: a low heap of a wall ending in one big stone, ferns and shrubs behind it, a tree echium in front of the glass, and bracken over the wall across the way.
// Read from P747 (2017), its camera as it was lined up by hand, every place walked down to the laser survey's ground. W: world, u east from x 2060, o south from z -6200. Metres over mean sea.
// Judged: which shrubs stand behind the first row, and the wall's far side. Left out: the walkers, the bicycles by the shed's door, the cane stuck in the verge. The shed itself is ../close.js's.
import { Frame, lin } from '../parts.js';
import { chance } from '../kit.js';
import { built, of } from '../kit/basics.js';
import { greatBoulder } from '../kit/ground.js';
import { grow, leafMound, turningStraps } from '../kit/planting.js';
import { heapedWall, pillowWall } from '../kit/yardwalls.js';

const W = new Frame(2060, -6200, 1, 0), LINE = [[-5.5, -1.25, 9.5, 10.25], [-3.2, -0.45, 9.55, 10.4], [-0.6, 0.75, 9.6, 10.35], [2.2, 1.85, 9.65, 10.5], [4.2, 2.55, 9.7, 10.45], [5.3, 2.9, 9.75, 10.4]], STONES = [0x918d80, 0xa19c8d, 0x827e73, 0xb0ab9b, 0x77736a];

function wall(m) {
  pillowWall(m, W, LINE, { wide: 0.62, size: [0.34, 0.24], joint: 0.02, belly: 0.13, tones: STONES, lichen: 0.45, cope: [0.28, 0.55], far: of('rubble', 0x8f8b7e), seed: 3 });
  if (m.level > 1) heapedWall(m, W, LINE.map(([u, o, a, b]) => [u + 0.12, o + 0.3, a - 0.1, b - 0.3]), { tones: STONES.map(lin), side: 1, wide: 0.4, size: 0.34, seed: 7, shape: { square: 0.4, rough: 0.08, cut: 4, sides: [12, 7] } });
  greatBoulder(m, W, 5.95, 3.05, 10.12, [0.85, 0.7, 1.05], { turn: 0.5, square: 0.4, cut: 4, tones: [0xa39e90, 0x938e81, 0xb4afa1], lichen: 0.4, seed: 5 });
}
// The echium before the glass, its whole spike still in leaf: a thick green column that narrows to its tip.
function leafySpike(m, [x, z], y0, y1, wide) {
  const near = m.level > 2, n = near ? 900 : m.level > 1 ? 260 : 0, H = y1 - y0, r = (t) => wide * (1 - t) ** 0.55 * (0.8 + 0.2 * Math.min(1, t * 5)) + 0.01, tones = [0x6f8055, 0x7f9062, 0x5b6c45, 0x8c9a70].map((c) => of('render', c));
  m.mesh.lathe({ x, z, sides: near ? 9 : 5, rings: [0, 0.2, 0.45, 0.7, 0.88, 1].map((t) => [r(t) * (n ? 0.62 : 0.95), y0 + H * t]), ...of('render', n ? 0x3c4a2e : 0x66774e) });
  for (let i = 0; i < n; i++) {
    const t = ((i + 0.5) / n) ** 1.1, a = i * 2.39996, c = Math.cos(a), s = Math.sin(a), R = r(t), L = (0.5 * R + 0.07) * (0.8 + 0.5 * chance(i * 1.7)), w = (near ? 0.02 : 0.04) * (1 - 0.5 * t), y = y0 + H * t, at = (d, h, e) => [x + c * (R * 0.55 + d) - s * e, y + h, z + s * (R * 0.55 + d) + c * e];
    m.mesh.blade([at(0, 0, 0), at(L * 0.5, 0.03, w), at(L, -0.05 * (1 - t), 0), at(L * 0.5, 0.03, -w)], [c * 0.6, 0.75, s * 0.6], tones[i % 4], [0.6, 0.95, 1.1, 0.95]);
  }
}
function bank(m) {
  grow(m, 'middlefork'); if (m.level > 2) grow(m, 'middleforkclose'); const far = m.level > 0 && m.level < 1;
  if (far) for (const [u, o, r, h] of [[3.2, -2.2, 3.2, 1.0], [-3.6, -2.4, 2.4, 0.9]]) m.mesh.lathe({ x: 2060 + u, z: -6200 + o, sides: 7, rings: [[r, 9.6], [r * 0.8, 9.9 + h * 0.7], [0.1, 9.9 + h]], ...of('render', 0x3f5a2c) });
  if (m.level < 1) return;
  leafySpike(m, [2062.9, -6202.9], 10.0, 13.4, 0.25);
  const mound = (u, o, y, r, h, looks, seed, more) => leafMound(m, [2060 + u, -6200 + o, y], r, h, { looks: looks.map((c) => of('render', c)), size: 0.07, loose: 1.8, crown: 1, seed, ...more }), DEEP = [0x3f5f2c, 0x4d7036, 0x335024, 0x5e8342], RED = [0x6b4a34, 0x7d5a3c, 0x5a5230, 0x6f6a38], FRESH = [0x6a9038, 0x7ba346, 0x57792e];
  mound(3.4, -0.6, 9.85, 0.95, 0.75, DEEP, 3); mound(5.4, 0.1, 9.9, 0.85, 0.65, DEEP, 5); mound(1.4, -0.9, 9.8, 1.0, 0.7, FRESH, 7); mound(6.3, -2.3, 10.05, 0.9, 0.7, DEEP, 9); mound(-3.8, -2.6, 9.7, 0.85, 0.95, RED, 11); mound(-1.6, -1.6, 9.75, 0.7, 0.7, RED, 13, { flowers: 0.08, flower: of('render', 0xb8602c) }); mound(-5.6, -3.0, 9.7, 0.8, 0.85, FRESH, 15);
  for (let i = 0; i < 16; i++) { const u = 0.4 + 1.05 * (i % 7) + 0.5 * chance(i * 3.1), o = -4.3 + 1.25 * Math.floor(i / 7) + 0.3 * chance(i * 5.7) + 0.15 * u, q = chance(i * 7.3); if (o > -0.4 + 0.1 * u) continue; mound(u, o, 9.85 + 0.03 * u, 0.65 + 0.25 * q, 0.6 + 0.35 * chance(i * 9.1), [DEEP, FRESH, DEEP][i % 3], 20 + i, { many: 1500 }); }
  if (m.level > 1) mound(13.9, 5.2, 10.1, 0.9, 0.55, [0x35501f, 0x426028, 0x2b431b], 51, { many: 1500, size: 0.08 });
  for (const [u, o, r, h, i] of [[7.2, 0.0, 0.7, 0.45, 41], [6.6, 1.2, 0.6, 0.4, 42], [7.9, -1.7, 0.7, 0.45, 43], [4.3, 1.2, 0.6, 0.5, 44]]) mound(u, o, 9.95, r, h, DEEP, i, { many: 1500 });
  if (m.level > 1) { turningStraps(m, [2065.3, -6190.9, 9.35], 0.75, 0.95, { turned: 0.4, golds: [0xc9a544, 0xb98c34, 0xd8bb62], seed: 3 }); turningStraps(m, [2064.0, -6191.5, 9.3], 0.65, 0.85, { turned: 0.3, golds: [0xc9a544, 0xb98c34, 0xd8bb62], seed: 5 }); turningStraps(m, [2056.0, -6200.1, 9.6], 0.6, 0.7, { turned: 0.2, seed: 8 }); }
}
export const MIDDLE_FORK = { 233562843: built(wall, bank) };
