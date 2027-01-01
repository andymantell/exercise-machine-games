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

// Bricks laid herringbone over the ground inside u0..u1, o0..o1, its height `y` a number or a sum of (u, o); `bare(u, o)`: true where beds leave it out. One sheet from further off.
export function herringbone(m, f, u0, u1, o0, o1, y, { unit = 0.11, tones = [0x8b7a6e, 0x7c6c62, 0x95857a, 0x827066, 0x8f7c6c], bed = 0x5c5149, bare = () => false } = {}) {
  const Y = typeof y === 'function' ? y : () => y, near = m.level > 2, K = tones.map((h) => of('concrete', h)), step = near ? 0.5 : m.level > 1 ? 1 : 2.5, nu = Math.ceil((u1 - u0) / step), no = Math.ceil((o1 - o0) / step), du = (u1 - u0) / nu, dq = (o1 - o0) / no;
  for (let i = 0; i < nu; i++) { // the bed, in strips as long as nothing leaves them out
    let from = null; for (let j = 0; j <= no; j++) { const a = u0 + i * du, open = j < no && !bare(a + du / 2, o0 + (j + 0.5) * dq); if (open && from === null) from = j; if (!open && from !== null) { const p = o0 + from * dq, q = o0 + j * dq, b = a + du; m.flat(f, [[a, p, Y(a, p)], [b, p, Y(b, p)], [b, q, Y(b, q)], [a, q, Y(a, q)]], [0, 0, 1], near ? of('concrete', bed) : K[0]); from = null; } }
  }
  if (!near) return; const n = Math.ceil((u1 - u0) / unit), k = Math.ceil((o1 - o0) / unit), g = 0.005;
  for (let i = -1; i < n; i++) for (let j = -1; j < k; j++) { const s = (((i - j) % 4) + 4) % 4; if (s !== 0 && s !== 3) continue; const a = Math.max(u0, u0 + i * unit) + g, b = Math.min(u1, u0 + (i + (s ? 1 : 2)) * unit) - g, p = Math.max(o0, o0 + j * unit) + g, q = Math.min(o1, o0 + (j + (s ? 2 : 1)) * unit) - g; if (b - a < 0.02 || q - p < 0.02 || bare((a + b) / 2, (p + q) / 2)) continue; const c = chance(i * 3.3 + j * 7.7), e = 0.006 + 0.003 * chance(i * 5.1 + j), l = K[Math.floor(c * K.length)], t = 0.9 + 0.2 * chance(i + j * 2.3); m.flat(f, [[a, p, Y(a, p) + e], [b, p, Y(b, p) + e], [b, q, Y(b, q) + e], [a, q, Y(a, q) + e]], [0, 0, 1], { ...l, color: l.color.map((v) => v * t) }); }
}
