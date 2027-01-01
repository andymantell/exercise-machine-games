// Washing pegged to a line: sheets, towels, shirts, trousers and socks, cloth that the wind moves (cloth.js). No three.js, so it runs in the worker and in Node.
import { clothOn } from './cloth.js';
import { lin } from './parts.js';
import { LAYER } from './textures.js';

const chance = (n) => { const s = Math.sin(n * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); }, SAG = 0.025; // how far a line hangs down in the middle, as a share of its length
// What hangs there, in pieces of four corners [u, d], metres along the line and down from it, in order round from the peg at the left: shirts by the hem with their sleeves falling, trousers by the waist.
const box = (u0, u1, d0, d1) => [[u0, d0], [u1, d0], [u1, d1], [u0, d1]];
const SHAPES = {
  sheet: (w, k) => [box(0, w, 0, 0.85 + 0.3 * k)], cloth: (w) => [box(0, Math.min(w, 0.5), 0, 0.5)],
  towel: (w, k) => { const b = Math.min(w, 0.7), h = 0.8 + 0.4 * k; return [box(0, b, 0, h * 0.84), box(0, b, h * 0.84, h * 0.91), box(0, b, h * 0.91, h)]; }, // the middle piece is its band
  shirt: (w, k) => { const b = Math.min(w * 0.8, 0.54), h = 0.6 + 0.16 * k, s = 0.08, l = k > 0.5 ? 0.5 : 0.2; return [[[s, 0], [s + b, 0], [s + b * 0.97, h - 0.06], [s + b * 0.03, h - 0.06]], [[s + b * 0.03, h - 0.06], [s + b * 0.97, h - 0.06], [s + b * 0.68, h], [s + b * 0.32, h]], [[s + 0.01, h - 0.24], [s + b * 0.03, h - 0.06], [s - 0.02, h + l - 0.1], [s - 0.1, h + l - 0.13]], [[s + b * 0.97, h - 0.06], [s + b - 0.01, h - 0.24], [s + b + 0.1, h + l - 0.13], [s + b + 0.02, h + l - 0.1]]]; },
  trousers: (w, k) => { const b = Math.min(w, 0.4), h = k > 0.3 ? 0.9 + 0.15 * k : 0.48, m = b / 2, c = h > 0.6 ? 0.1 : 0.17; return [box(0, b, 0, 0.24), [[-0.01, 0.24], [m, 0.24], [m - 0.03, h], [m - 0.03 - c, h]], [[m, 0.24], [b + 0.01, 0.24], [m + 0.03 + c, h], [m + 0.03, h]]]; },
  socks: (w) => Array.from({ length: Math.max(1, Math.floor(w / 0.17)) }, (_, i) => box(i * 0.17, i * 0.17 + 0.09, 0, 0.3)),
};
const NARROW = ['towel', 'shirt', 'trousers', 'shirt', 'cloth', 'socks'];

// The place on a line from a to b, [x, y, z] each, a share t of the way along.
export const onLine = (a, b, t) => { const L = Math.hypot(b[0] - a[0], b[2] - a[2]); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - SAG * L * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t]; };

// wash: the colours of what hangs there from a to b, in order; 0 leaves a gap. fine: in pieces small enough to wave.
export function hangOut(mesh, a, b, wash, seed = 1, fine = true) {
  const L = Math.hypot(b[0] - a[0], b[2] - a[2]), n = [-(b[2] - a[2]) / L, (b[0] - a[0]) / L], slot = (0.94 * L) / wash.length, cloth = clothOn(mesh), up = [n[0] * 0.5, 0.8, n[1] * 0.5];
  wash.forEach((hex, i) => {
    if (!hex) return; const k = chance(seed + i * 5.1), w = slot * (0.72 + 0.24 * chance(seed + i * 2.3)), kind = w > 1.15 || (w > 0.75 && k > 0.6) ? 'sheet' : NARROW[Math.floor(chance(seed * 1.7 + i * 3.3) * NARROW.length)], from = 0.03 * L + slot * i, c = lin(hex);
    for (const [j, [A, B, C, D]] of SHAPES[kind](Math.min(w, 2.3), k).entries()) {
      const wide = Math.max(Math.hypot(B[0] - A[0], B[1] - A[1]), Math.hypot(C[0] - D[0], C[1] - D[1])), high = Math.hypot(D[0] - A[0], D[1] - A[1]), U = fine ? Math.max(1, Math.round(wide / 0.24)) : 1, V = fine ? Math.max(1, Math.round(high / 0.26)) : 1, tone = kind === 'towel' && j === 1 ? 0.55 : 1, color = c.map((v) => v * tone);
      const on = (q, r) => { const s = q / U, v = r / V; return [0, 1].map((n) => (A[n] * (1 - s) + B[n] * s) * (1 - v) + (D[n] * (1 - s) + C[n] * s) * v); };
      const p = (q, r) => { const [s, d] = on(q, r), u = from + s, [x, y, z] = onLine(a, b, u / L); return cloth.hung([x, y - d, z], n, u, d, true); }, fold = (q, r) => { const [s, d] = on(q, r); return 0.9 + 0.1 * Math.sin(s * 15 + seed + i * 2 + d * 1.5); };
      for (let q = 0; q < U; q++) for (let r = 0; r < V; r++) { const e = [[q, r], [q + 1, r], [q + 1, r + 1], [q, r + 1]]; mesh.blade(e.map((m) => p(...m)), up, { color, layer: LAYER.render }, e.map((m) => fold(...m))); }
    }
  });
  cloth.done();
}
