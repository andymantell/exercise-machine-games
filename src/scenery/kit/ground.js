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

const DARKBRICK = [0x655850, 0x6f5e55, 0x5b4f49, 0x776960, 0x6a6058].map((h) => of('concrete', h));
// A path of brick paving along places [u, o, y], `wide` across: each brick to itself close to, one ribbon from further off.
export function brickPath(m, f, line, wide, tones = DARKBRICK) {
  const at = line.map((p, i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; return (t, up = 0) => [p[0] + n[0] * t, p[1] + n[1] * t, p[2] + up]; }), bed = of('concrete', 0x4f443c), h = wide / 2;
  for (let i = 1; i < line.length; i++) { const P = at[i - 1], Q = at[i], mix = (t, k, up) => P(t, up).map((v, j) => v + (Q(t, up)[j] - v) * k); m.flat(f, [P(-h), P(h), Q(h), Q(-h)], [0, 0, 1], m.level > 2 ? bed : tones[1]); for (const s of [-1, 1]) m.flat(f, [P(s * h), Q(s * h), Q(s * h, -0.3), P(s * h, -0.3)], [Q(s)[0] - Q(0)[0], Q(s)[1] - Q(0)[1], 0], bed); if (m.level < 3) continue;
    const L = Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]), n = Math.max(1, Math.round(L / 0.215)), c = Math.round(wide / 0.11), W = wide / c; for (let j = 0; j < n; j++) for (let k = 0; k < c; k++) { const a = -h + W * k + 0.004, b = a + W - 0.008, off = (k % 2) * 0.5, p = Math.max(0, (j - off) / n) + 0.004 / L, q = Math.min(1, (j + 1 - off) / n) - 0.004 / L; if (q > p) m.flat(f, [mix(a, p, 0.006), mix(b, p, 0.006), mix(b, q, 0.006), mix(a, q, 0.006)], [0, 0, 1], tones[Math.floor(chance(i * 31 + j * 3.3 + k * 7.7) * tones.length)]); } }
}
