// The ground round the Flying Boat houses at New Grimsby, Tresco: the brick terrace before the timber ones with its teak tables and planted boulders (P1563, P1331), the brick yards behind the
// two terraces and the thicket with cabbage palms beyond them (P1210). Places are read off the photos on the survey's ground, in flyingboat.js's frame F. The plants are listed in tools/scenery/gardens.json.
// Judged: each plant's own place within its bed, the bricks' pattern, where the paving ends under the plants.
import { chance, faced } from '../kit.js';
import { plant } from '../garden.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { F, crag } from './flyingboat.js';
import gardens from './gardens.gen.js';

const of = (hex) => ({ layer: LAYER.concrete, color: lin(hex) }), BRICK = [0x5f4c45, 0x54433e, 0x66524a, 0x4d3f3b, 0x5f5049, 0x6c5a50].map(of), JOINT = of(0x453d38), TEAK = [0xa89d8c, 0x9a8f7f, 0xb0a593].map((h) => ({ layer: LAYER.boards, color: lin(h) })), CHAIR = -Math.PI / 2, POTTERY = of(0xb9b2a2), BLACK = of(0x26272a);
const inside = (ring, u, o) => { let odd = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, p] = ring[i], [b, q] = ring[j]; if (p > o !== q > o && u < a + ((b - a) * (o - p)) / (q - p)) odd = !odd; } return odd; };

// Paving within `ring` at height y: one flat sheet, with the bricks over it close to. The sheet's strips run along u, each as wide as the ring is there.
function paving(m, ring, y, bare = []) {
  const os = ring.map((p) => p[1]), us = ring.map((p) => p[0]), O0 = Math.min(...os), O1 = Math.max(...os), near = m.level > 2, step = m.level < 2 ? 1.5 : 0.5, D = 0.21, L = 0.42;
  const spans = (o) => { const x = []; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, p] = ring[i], [b, q] = ring[j]; if (p > o !== q > o) x.push(a + ((b - a) * (o - p)) / (q - p)); } return x.sort((a, b) => a - b); };
  for (let o = O0; o < O1 - 0.01; o += step) { const e = Math.min(O1, o + step), x = spans((o + e) / 2), p = spans(o + 0.001), q = spans(e - 0.001), s = p.length === x.length && q.length === x.length; for (let i = 1; i < x.length; i += 2) m.flat(F, [[(s ? p : x)[i - 1], o, y], [(s ? p : x)[i], o, y], [(s ? q : x)[i], e, y], [(s ? q : x)[i - 1], e, y]], [0, 0, 1], near ? JOINT : BRICK[0]); }
  if (!near) return;
  const U0 = Math.min(...us), U1 = Math.max(...us); for (let j = 0, o = O0; o < O1; j++, o += D) { const x = spans(o + D / 2), lo = spans(o + 0.006), hi = spans(o + D - 0.006), same = lo.length === x.length && hi.length === x.length, cut = (e, k, v) => (same ? (k % 2 ? Math.min(e[k], v) : Math.max(e[k], v)) : v); for (let i = 0, u = U0 - (j % 2) * (L / 2); u < U1; i++, u += L) for (let k = 1; k < x.length; k += 2) { // two bricks to a piece, cut where the edge runs
    const l = u + 0.006, t = u + L - 0.006, a = Math.max(x[k - 1], l), b = Math.min(x[k], t), A = same ? [cut(lo, k - 1, l), cut(lo, k, t), cut(hi, k, t), cut(hi, k - 1, l)] : [a, b, b, a]; if (b - a < 0.03 || A[1] < A[0] || A[2] < A[3] || bare.some((r) => inside(r, (a + b) / 2, o + D / 2))) continue;
    m.flat(F, [[A[0], o + 0.006, y + 0.012], [A[1], o + 0.006, y + 0.012], [A[2], o + D - 0.006, y + 0.012], [A[3], o + D - 0.006, y + 0.012]], [0, 0, 1], BRICK[Math.floor(chance(i * 7.3 + j * 3.9 + U0) * BRICK.length)]);
  } }
}
const footprint = (T, s0, s1, d0, d1) => [[s0, d0], [s1, d0], [s1, d1], [s0, d1]].map(([s, d]) => [T.at[0] + s * Math.cos(T.th) + d * Math.sin(T.th), T.at[1] - d * Math.cos(T.th) + s * Math.sin(T.th)]);
const set = (kind, u, o, y, size, turn = 0) => { const [x, , z] = F.at(u, o, 0); return [kind, x, z, y, size, turn]; };
const SOUTH = Math.atan2(F.t[1], F.t[0]); // along the houses

// The terrace of brick, from Colossus to Endeavour, along the top of the bank.
export function terraceOfBrick(m) {
  if (!m.level) return; if (m.level < 1) { plant(m.mesh, gardens.slippatio.filter((r) => r[0] === 'bush'), m.level); return; }
  const y = 5.545, near = m.level > 2;
  paving(m, [[8.3, 1.0], [48.6, 0.6], [48.4, -4.9], [43.4, -5.4], [43.0, -8.2], [37.2, -8.4], [36.4, -4.0], [24.8, -3.2], [24.4, -6.5], [21.6, -6.5], [15.8, -5.0], [9.4, -3.0], [8.3, -3.0]], y);
  const tables = [[12.2, -0.75], [18.75, -2.3], [26.4, -1.0], [33.0, -2.0], [41.6, -4.1]];
  if (m.level > 1) tables.forEach(([u, o], i) => { // of teak gone silver: a slatted top 1.8 by 0.9 m, chairs down both sides and at one end or both
    const w = 0.92, d = 0.46, top = y + 0.73, n = near ? 9 : 1; for (let k = 0; k < n; k++) m.box(F, u - w, u + w, o - d + (2 * d * k) / n + (near ? 0.006 : 0), o - d + (2 * d * (k + 1)) / n - (near ? 0.006 : 0), top - 0.03, top, TEAK[k % 3], { under: true, back: true });
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.box(F, u + a * (w - 0.1) - 0.035, u + a * (w - 0.1) + 0.035, o + b * (d - 0.08) - 0.035, o + b * (d - 0.08) + 0.035, y, top - 0.03, TEAK[1], { back: true }); m.box(F, u - w + 0.08, u + w - 0.08, o - d + 0.05, o + d - 0.05, top - 0.11, top - 0.03, TEAK[2], { back: true });
    const chairs = [[-0.55, 0.78, 0], [0.55, 0.8, 0], [-0.5, -0.8, 2], [0.5, -0.76, 2], ...(i % 2 ? [[1.3, 0.05, 3]] : [[-1.28, 0, 1], [1.32, -0.05, 3]])]; plant(m.mesh, chairs.map(([a, b, q], k) => set('seat', u + a, o + b, y, 0.58, SOUTH + CHAIR + q * 1.5708 + 0.25 * (chance(i * 9 + k) - 0.5))), m.level, true);
  });
  // boulders with things planted among them, a pair to each two houses and at the ends of the terrace
  const ROCKS = [[14.7, -0.5, 0.42, 6.1], [15.2, 0.1, 0.36, 5.9], [15.0, -1.1, 0.33, 5.95], [30.1, -1.0, 0.45, 6.15], [30.6, -0.4, 0.38, 5.95], [29.7, -0.4, 0.3, 5.9], [23.2, -2.9, 0.42, 6.2], [23.6, -2.2, 0.36, 5.95], [22.9, -1.7, 0.36, 5.9], [37.4, -2.4, 0.36, 5.95], [44.4, -1.0, 0.33, 5.9]];
  if (m.level > 1) ROCKS.forEach(([u, o, r, top], n) => crag(m, F.at(u, o, 0), r, top, n + 300));
  if (m.level > 1) { for (const u of [45.4, 46.3]) m.box(F, u - 0.32, u + 0.32, -3.55, -3.0, y, y + 0.45, POTTERY, { back: true }); for (const [u, o] of [[16.4, -2.9], [24.5, -4.6]]) { m.box(F, u - 0.3, u + 0.3, o - 0.25, o + 0.25, 6.1, 6.5, BLACK, { under: true, back: true }); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.mesh.bar(F.at(u + a * 0.26, o + b * 0.2, y), F.at(u + a * 0.2, o + b * 0.17, 6.1), 0.018, BLACK, 4); } } // covered grills
  plant(m.mesh, near || m.level > 1 ? gardens.slippatio : gardens.slippatio.filter((r) => r[0] === 'bush' && r[4] > 1.1), m.level);
}
// The yard behind each terrace of rendered houses.
export function yardBehind(m, T, name, ring, wings) { if (!m.level) return; if (m.level < 1) { plant(m.mesh, gardens[name].filter((r) => r[0] === 'bush'), m.level); return; } paving(m, ring, T.at[0] < -30 ? 5.735 : 5.715, wings.map((w) => footprint(T, ...w))); plant(m.mesh, m.level > 1 ? gardens[name] : gardens[name].filter((r, i) => (r[0] === 'bush' && i % 2) || (r[0] === 'cordyline' && r[4] > 2.5)), m.level); }

// A bed held up by a wall of boulders without mortar, along `line` ([u, o], its outer side to the right as one walks it), closed by `back`, filled with earth to just under the top.
const GOLD = [0x9c8461, 0x877150, 0xa8906c, 0x776449, 0x917a58, 0xa19276].map(of), SOIL = of(0x4d4234), GAP = of(0x3a3126);
function bed(m, line, back, y, top, seed, round = true) { // `round`: stones along the back and ends too, where no other bed stands against it
  const near = m.level > 2; m.flat(F, [...line, ...back].map(([u, o]) => [u, o, top - 0.1]), [0, 0, 1], SOIL);
  const run = round ? [...line, ...back, line[0]] : line; for (let i = 1; i < run.length; i++) {
    const [a, p] = run[i - 1], [b, q] = run[i], L = Math.hypot(b - a, q - p), A = F.at(a, p, 0), B = F.at(b, q, 0), f = new Frame(A[0], A[2], (B[0] - A[0]) / L, (B[2] - A[2]) / L);
    m.wall(f, { u0: 0, u1: L, y0: y - 0.25, top: [[0, top - 0.06], [L, top - 0.06]], look: near ? GAP : GOLD[0] }); m.flat(f, [[0, 0, top - 0.06], [L, 0, top - 0.06], [L, -0.32, top - 0.06], [0, -0.32, top - 0.06]], [0, 0, 1], GOLD[1]); if (m.level < 2) continue;
    for (let h = y - 0.12, j = 0; h < top - 0.08; j++) { const tall = Math.min(top + 0.05 - h, 0.17 + 0.13 * chance(seed + j * 3.3 + i)); for (let u = -0.05, k = 0; u < L; k++) { const w = Math.min(0.2 + 0.36 * chance(seed + i * 7 + j * 5.1 + k * 1.9), L + 0.08 - u), lift = 0.05 * (chance(k * 3.7 + j + seed) - 0.5); faced(m, f, u + 0.006, u + w - 0.006, 0.02, h + 0.008 + lift, h + tall - 0.004 + lift, 0.09 + 0.07 * chance(k + j * 9 + seed), seed + i * 100 + j * 17 + k, GOLD[Math.floor(chance(seed + k * 2.3 + j * 7.9 + i) * GOLD.length)]); u += w; } h += tall; }
  }
}
// Behind Seaflower and Garland: the brick yard, three beds with shrubs hanging over their boulders, and the bank of stone and shrubs that parts their lawn from the field (P1210).
export function yardNorth(m) {
  if (!m.level) return; const rows = gardens.slipnorth;
  bed(m, [[-42.7, -28.9], [-43.4, -30.2], [-46.2, -27.6], [-45.8, -26.9]], [[-44.2, -27.8]], 5.95, 6.6, 3); bed(m, [[-46.1, -25.5], [-46.7, -26.7], [-50.3, -22.0], [-49.6, -21.0]], [[-47.9, -22.9]], 5.95, 6.62, 5); bed(m, [[-50.3, -20.1], [-50.9, -21.4], [-52.4, -18.0], [-54.0, -15.4]], [[-53.7, -14.6], [-52.4, -15.6], [-51.4, -18.0]], 5.95, 6.62, 7);
  bed(m, [[-53.6, -10.8], [-52.8, -7], [-50.9, 0.4]].map(([u, o]) => [u, o]), [[-49.3, 0.2], [-50.8, -5.9], [-52.0, -10.9]], 5.6, 6.5, 9, false); bed(m, [[-49.3, 0.2], [-50.8, -5.9], [-52.0, -10.9]], [[-53.6, -10.8], [-52.8, -7], [-50.9, 0.4]], 5.55, 6.45, 11, false);
  if (m.level < 1) { plant(m.mesh, rows.filter((r) => r[0] === 'bush'), m.level); return; }
  paving(m, [[-49.9, -14.6], [-38.2, -20.8], [-39.6, -24.5], [-41.2, -28.8], [-41.0, -33.0], [-43.2, -34.4], [-49.6, -28.6], [-56.8, -22.4], [-55.0, -19.6], [-52.6, -18.2], [-50.6, -19.0]], 5.99);
  if (m.level > 1) for (let i = 0; i < 15; i++) { const t = i / 14, u = -49.0 - 3.1 * t, o = -13.3 + 1.6 * t; m.box(F, u - 0.09, u + 0.09, o - 0.03, o + 0.03, 5.6, 6.5 + 0.12 * chance(i * 3), TEAK[i % 3], { back: true }); } // a low fence of split pales
  plant(m.mesh, m.level > 1 ? rows : rows.filter((r, i) => (r[0] === 'bush' && i % 2) || r[0] === 'cordyline'), m.level);
}
