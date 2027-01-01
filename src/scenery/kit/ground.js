// What is underfoot: paving, flags, brick.
import { chance } from '../kit.js';
import { of } from './basics.js';

const FLAGS = [0x8d8172, 0x978b7a, 0x82776a, 0x9f9382].map((h) => of('concrete', h));
const BED = of('concrete', 0x6d6356);
// Paving inside a ring of [u, o] that turns no corner inwards along o: one bed, and close to a flag to each 0.6 by 0.45 m on it.
export function flags(m, f, ring, y, seed) {
  const us = ring.map((p) => p[0]), os = ring.map((p) => p[1]), O0 = Math.min(...os), O1 = Math.max(...os), near = m.level > 2, step = near ? 0.45 : 0.9, span = (o) => { const x = []; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, p] = ring[i], [b, q] = ring[j]; if (p > o !== q > o) x.push(a + ((b - a) * (o - p)) / (q - p)); } return x.sort((a, b) => a - b); };
  for (let o = O0, j = 0; o < O1 - 0.02; o += step, j++) { const e = Math.min(O1, o + step), x = span((o + e) / 2); for (let k = 1; k < x.length; k += 2) { m.flat(f, [[x[k - 1], o, y], [x[k], o, y], [x[k], e, y], [x[k - 1], e, y]], [0, 0, 1], near ? BED : FLAGS[1]); if (near) for (let u = x[k - 1] - 0.3 * (j % 2), i = 0; u < x[k]; i++) { const w = 0.45 + 0.3 * chance(seed + i * 3.1 + j * 7.7), a = Math.max(u, x[k - 1]) + 0.008, b = Math.min(u + w, x[k]) - 0.008; if (b - a > 0.05) m.flat(f, [[a, o + 0.008, y + 0.012], [b, o + 0.008, y + 0.012], [b, e - 0.008, y + 0.012 + 0.004 * chance(i + j)], [a, e - 0.008, y + 0.012]], [0, 0, 1], FLAGS[Math.floor(chance(seed + i * 5.3 + j * 2.9) * 4)]); u += w; } } }
  for (let i = 0; i < ring.length; i++) { const [a, p] = ring[i], [b, q] = ring[(i + 1) % ring.length]; m.flat(f, [[a, p, y - 0.45], [b, q, y - 0.45], [b, q, y], [a, p, y]], [q - p, a - b, 0], BED); m.flat(f, [[a, p, y - 0.45], [b, q, y - 0.45], [b, q, y], [a, p, y]], [p - q, b - a, 0], BED); }
}

const PAVE = [0x9b8574, 0x8c7768, 0xa59080, 0x927a68].map((h) => of('concrete', h));
// Brick paving inside u0..u1, o0..o1: one bed, and close to each brick to itself.
export function brickPaving(m, f, u0, u1, o0, o1, y) {
  m.box(f, u0, u1, o0, o1, y - 0.35, y, m.level > 2 ? of('concrete', 0x6f6052) : PAVE[0], { back: true }); if (m.level < 3) return;
  for (let j = 0, o = o0; o < o1 - 0.05; o += 0.21, j++) for (let i = 0, u = u0 - (j % 2) * 0.1; u < u1; u += 0.21, i++) { const a = Math.max(u0, u) + 0.004, b = Math.min(u1, u + 0.21) - 0.004; if (b - a > 0.02) m.flat(f, [[a, o + 0.004, y + 0.005], [b, o + 0.004, y + 0.005], [b, Math.min(o1, o + 0.206), y + 0.005], [a, Math.min(o1, o + 0.206), y + 0.005]], [0, 0, 1], PAVE[Math.floor(chance(i * 3.3 + j * 7.7) * 4)]); }
}

// One level sheet inside a ring of [u, o] at height y: a lawn, a bed, a terrace.
export const flatRing = (m, f, ring, y, look) => { const p = ring.map(([u, o]) => { const [x, , z] = f.at(u, o, 0); return [x, y, z]; }); let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[2] - q[0] * p[i][2]; } m.mesh.poly(a < 0 ? p : p.reverse(), look); };

// Gravel of a drive between two lines of [u, o] places, `near` and `far`, as many in each, over the `land` (u, o => height); close to, loose stones on it.
export function gravel(m, f, near, far, land, { look = of('concrete', 0x7d746b), stones = [0x9a9186, 0x6a625a, 0xb0a79b, 0x857a6e, 0x58524c], many = 130, seed = 1 } = {}) {
  const at = ([u, o], y = 0) => [u, o, land(u, o) + y], kinds = stones.map((h) => of('concrete', h));
  for (let i = 1; i < near.length; i++) {
    const [a, b, c, d] = [near[i - 1], near[i], far[i], far[i - 1]]; for (const t of [[a, b, c], [a, c, d]]) m.flat(f, t.map((p) => at(p)), [0, 0, 1], look); if (m.level < 3) continue;
    const n = Math.round(many * Math.abs((c[0] - a[0]) * (d[1] - b[1]) - (c[1] - a[1]) * (d[0] - b[0])) / 2);
    for (let k = 0; k < n; k++) { const q = (j) => chance(seed + i * 31 + k * 1.37 + j * 7.7), g = q(1), h = q(2), u = (a[0] + (b[0] - a[0]) * g) * (1 - h) + (d[0] + (c[0] - d[0]) * g) * h, o = (a[1] + (b[1] - a[1]) * g) * (1 - h) + (d[1] + (c[1] - d[1]) * g) * h, r = 0.008 + 0.014 * q(3) ** 2, y = land(u, o), t = q(4) * 6.28, P = (w, e) => f.at(u + Math.cos(t + w) * r * e, o + Math.sin(t + w) * r * e, y + 0.002); m.mesh.blade([P(0, 1), P(1.5, 0.8), P(3.1, 1.1), P(4.6, 0.75)], [0.25 * Math.cos(t), 0.95, 0.25 * Math.sin(t)], kinds[k % kinds.length], [1, 0.9, 1.1, 1], true); }
  }
}
