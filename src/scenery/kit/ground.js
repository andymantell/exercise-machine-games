// What is underfoot: paving, flags, brick.
import { block, chance } from '../kit.js';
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

const BAY = [0x66635c, 0x5f5c55, 0x6c6860].map((h) => of('concrete', h)), WET = of('concrete', 0x4a4841), KERB = [0x6e6962, 0x65605a, 0x767069].map((h) => of('concrete', h));
// A street's pavement along a front from u0 to u1, out to `wide`: grey concrete in long bays, darker along the wall where the rain runs, a granite kerb. y: its height at u, so that it climbs with the street; kerb: how far it stands over the road (0.01 where it is dropped for cars).
export function pavement(m, f, u0, u1, y, { wide = 1.15, kerb = 0.1, seed = 1, wet = true } = {}) {
  if (m.level < 1) return; const near = m.level > 2, n = Math.max(1, Math.round((u1 - u0) / 2.4)), at = (i, k) => u0 + ((u1 - u0) * i) / k, W = wet ? 0.22 : 0;
  for (let i = 0; i < n; i++) { const a = at(i, n), b = at(i + 1, n) - (near ? 0.012 : 0); m.flat(f, [[a, W, y(a)], [b, W, y(b)], [b, wide, y(b) - 0.02], [a, wide, y(a) - 0.02]], [0, 0, 1], BAY[Math.floor(chance(i + seed) * 3)]); }
  if (wet) m.flat(f, [[u0, 0, y(u0) + 0.01], [u1, 0, y(u1) + 0.01], [u1, W, y(u1)], [u0, W, y(u0)]], [0, 0, 1], WET);
  const k = m.level > 1 ? Math.round((u1 - u0) / 0.95) : 1; for (let i = 0; i < k; i++) { const a = at(i, k), b = at(i + 1, k) - 0.01; if (kerb > 0.05) block(m, f, a, b, wide, wide + 0.14, -0.5, -0.015, KERB[i % 3], { c: 0.012, way: ([u, o, d]) => [u, o, y(u) + d] }); else m.flat(f, [[a, wide, y(a) - 0.02], [b, wide, y(b) - 0.02], [b, wide + 0.2, y(b) - 0.09], [a, wide + 0.2, y(a) - 0.09]], [0, 0.1, 1], KERB[i % 3]); }
}
