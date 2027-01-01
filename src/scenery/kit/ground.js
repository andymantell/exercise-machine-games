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

const SETTS = [0x8b8b8b, 0x7f8083, 0x979693, 0x86827c, 0x9c9a98].map((c) => of('concrete', c));
const SAND = of('concrete', 0x8f8570);
// A path of worn grey setts laid in courses across it, their joints full of sand (P702). line: [u on the left, u on the right, o, y] at each bend, from one end to the other; size: [long, wide] of a sett.
export function settPath(m, f, line, { size = [0.21, 0.125], seed = 1, looks = SETTS } = {}) {
  for (let i = 1; i < line.length; i++) {
    const [a0, b0, o0, y0] = line[i - 1], [a1, b1, o1, y1] = line[i], run = Math.abs(o1 - o0), n = Math.max(1, Math.round(run / size[1])), mid = (p, q, t) => p + (q - p) * t, near = m.level > 2;
    m.flat(f, [[a0, o0, y0 - (near ? 0.012 : 0)], [b0, o0, y0 - (near ? 0.012 : 0)], [b1, o1, y1 - (near ? 0.012 : 0)], [a1, o1, y1 - (near ? 0.012 : 0)]], [0, 0, 1], near ? SAND : looks[0]); for (const [p, q, s] of [[a0, a1, -1], [b0, b1, 1]]) m.flat(f, [[p, o0, y0 - 0.2], [q, o1, y1 - 0.2], [q, o1, y1 - 0.012], [p, o0, y0 - 0.012]], [s, 0, 0], looks[3]); if (!near) continue;
    for (let j = 0; j < n; j++) { const t = (j + 0.5) / n, l = mid(a0, a1, t), r = mid(b0, b1, t), o = mid(o0, o1, t), y = mid(y0, y1, t), h = size[1] / 2 - 0.007; for (let u = l - size[0] * (j % 2 ? 0.5 : 0) - 0.05 * chance(seed + j), k = 0; u < r; k++) { const w = size[0] * (0.75 + 0.5 * chance(seed + j * 7.3 + k * 2.9)), p = Math.max(l, u) + 0.007, q = Math.min(r, u + w) - 0.007, v = 0.85 + 0.3 * chance(seed + j * 3.1 + k * 5.7), c = looks[Math.floor(chance(seed + j * 5.9 + k * 3.7) * looks.length)], up = 0.006 * chance(j + k * 9), e = 0.012, look = { ...c, color: c.color.map((x) => x * v) }; u += w; if (q - p < 0.03) continue;
      const T = [[p + e, o - h + e], [q - e, o - h + e], [q - e, o + h - e], [p + e, o + h - e]], B = [[p, o - h], [q, o - h], [q, o + h], [p, o + h]]; m.flat(f, T.map(([x, z]) => [x, z, y + up]), [0, 0, 1], look); for (let s = 0; s < 4; s++) { const z = (s + 1) % 4; m.flat(f, [[...B[s], y - 0.012], [...B[z], y - 0.012], [...T[z], y + up], [...T[s], y + up]], [[0, -1], [1, 0], [0, 1], [-1, 0]][s].concat(0.7), { ...look, color: look.color.map((x) => x * 0.8) }); } } }
  }
}
