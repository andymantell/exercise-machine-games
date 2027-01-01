// What is underfoot: paving, flags, brick.
import { chance } from '../kit.js';
import { of, tint } from './basics.js';

const FLAGS = [0x8d8172, 0x978b7a, 0x82776a, 0x9f9382].map((h) => of('concrete', h));
const BED = of('concrete', 0x6d6356);
// Paving inside a ring of [u, o] that turns no corner inwards along o: one bed, and close to a flag to each 0.6 by 0.45 m on it. tones: four looks for the flags.
export function flags(m, f, ring, y, seed, tones = FLAGS) {
  const us = ring.map((p) => p[0]), os = ring.map((p) => p[1]), O0 = Math.min(...os), O1 = Math.max(...os), near = m.level > 2, step = near ? 0.45 : 0.9, span = (o) => { const x = []; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, p] = ring[i], [b, q] = ring[j]; if (p > o !== q > o) x.push(a + ((b - a) * (o - p)) / (q - p)); } return x.sort((a, b) => a - b); };
  for (let o = O0, j = 0; o < O1 - 0.02; o += step, j++) { const e = Math.min(O1, o + step), x = span((o + e) / 2); for (let k = 1; k < x.length; k += 2) { m.flat(f, [[x[k - 1], o, y], [x[k], o, y], [x[k], e, y], [x[k - 1], e, y]], [0, 0, 1], near ? BED : tones[1]); if (near) for (let u = x[k - 1] - 0.3 * (j % 2), i = 0; u < x[k]; i++) { const w = 0.45 + 0.3 * chance(seed + i * 3.1 + j * 7.7), a = Math.max(u, x[k - 1]) + 0.008, b = Math.min(u + w, x[k]) - 0.008; if (b - a > 0.05) m.flat(f, [[a, o + 0.008, y + 0.012], [b, o + 0.008, y + 0.012], [b, e - 0.008, y + 0.012 + 0.004 * chance(i + j)], [a, e - 0.008, y + 0.012]], [0, 0, 1], tones[Math.floor(chance(seed + i * 5.3 + j * 2.9) * 4)]); u += w; } } }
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

const BRICKS = [0xb9a684, 0xae9a78, 0xc4b28f, 0xa6906f, 0xb7a07c].map((h) => of('concrete', h));
// Brick paving laid in a herringbone inside a ring of [u, o] that turns no corner inwards: one bed with each brick by itself close to. size: [long, wide] of a brick; turn: which way the pattern runs.
export function herringbone(m, f, ring, y, { size: [L, W] = [0.21, 0.105], turn = Math.PI / 4, tones = BRICKS, bed = of('concrete', 0x7f725c), seed = 1 } = {}) {
  m.flat(f, ring.map(([u, o]) => [u, o, y - (m.level > 2 ? 0.012 : 0)]), [0, 0, 1], m.level > 2 ? bed : tones[0]); if (m.level < 3) return;
  const area = ring.reduce((t, [a, b], i) => { const [c, d] = ring[(i + 1) % ring.length]; return t + a * d - b * c; }, 0), R = area > 0 ? ring : [...ring].reverse(), clip = (p) => { for (let i = 0; i < R.length && p.length; i++) { const [a, b] = R[i], [c, d] = R[(i + 1) % R.length], side = ([u, o]) => (c - a) * (o - b) - (d - b) * (u - a), q = []; for (let j = 0; j < p.length; j++) { const A = p[j], B = p[(j + 1) % p.length], s = side(A), t = side(B); if (s >= 0) q.push(A); if (s * t < 0) q.push([A[0] + ((B[0] - A[0]) * s) / (s - t), A[1] + ((B[1] - A[1]) * s) / (s - t)]); } p = q; } return p; };
  const c = Math.cos(turn), s = Math.sin(turn), us = ring.map((p) => p[0]), os = ring.map((p) => p[1]), mid = [(Math.min(...us) + Math.max(...us)) / 2, (Math.min(...os) + Math.max(...os)) / 2], far = Math.hypot(Math.max(...us) - mid[0], Math.max(...os) - mid[1]) + L, N = Math.ceil(far / W), e = 0.004;
  // each step of the stair is one brick lying and one standing, and a stair every two bricks' length
  for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) { const k = (((i - j) % 4) + 4) % 4; if (k !== 0 && k !== 3) continue; const a = i * W, b = j * W, [w, h] = k === 0 ? [L, W] : [W, L]; const P = clip([[a + e, b + e], [a + w - e, b + e], [a + w - e, b + h - e], [a + e, b + h - e]].map(([p, q]) => [mid[0] + p * c - q * s, mid[1] + p * s + q * c])); if (P.length > 2) m.flat(f, P.map(([u, o]) => [u, o, y]), [0, 0, 1], tint(tones[Math.floor(chance(seed + i * 3.1 + j * 7.7) * tones.length)], i * 1.3 + j * 5.9 + seed, 0.16)); }
}

const IRON = of('render', 0x5d5a55);
// An iron cover over a drain in a lane, its plate cast in small squares. l by w, its middle at u, o.
export function drainCover(m, f, u, o, y, l = 0.62, w = 0.46) {
  if (m.level < 2) return; m.flat(f, [[u - l / 2 - 0.03, o - w / 2 - 0.03, y], [u + l / 2 + 0.03, o - w / 2 - 0.03, y], [u + l / 2 + 0.03, o + w / 2 + 0.03, y], [u - l / 2 - 0.03, o + w / 2 + 0.03, y]], [0, 0, 1], of('concrete', 0x8f8b82)); m.flat(f, [[u - l / 2, o - w / 2, y + 0.003], [u + l / 2, o - w / 2, y + 0.003], [u + l / 2, o + w / 2, y + 0.003], [u - l / 2, o + w / 2, y + 0.003]], [0, 0, 1], of('render', 0x3a3835)); if (m.level < 3) return;
  const n = Math.round(l / 0.065), k = Math.round(w / 0.065); for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const a = u - l / 2 + ((i + 0.16) * l) / n, b = o - w / 2 + ((j + 0.16) * w) / k, p = (0.68 * l) / n, q = (0.68 * w) / k; m.flat(f, [[a, b, y + 0.009], [a + p, b, y + 0.009], [a + p, b + q, y + 0.009], [a, b + q, y + 0.009]], [0, 0, 1], IRON); }
}
