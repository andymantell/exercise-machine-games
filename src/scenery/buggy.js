// A golf buggy with a boarded box behind, as many people on St Mary's drive instead of a car (P1413). Its rear axle's middle stands at u, o in the frame f, its nose towards -u turned by `turn`; the ground is y.
import { PAINTS, block } from './kit.js';
import { Frame, lin } from './parts.js';
import { LAYER } from './textures.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', door = 70) => ({ ...PAINTS[as], color: lin(hex), door });
const BODY = gloss(0xe6e4de), CANOPY = gloss(0xeae6da, 'white', 150), SEAT = gloss(0x1c1c1e, 'black', 130), FRAME = gloss(0x202123, 'black', 90), TYRE = of('render', 0x24252a), HUB = gloss(0xb9bbbc, 'grey', 80), WOOD = of('boards', 0x9b8060), GLASSY = gloss(0x93a0a4, 'grey', 25);

export function buggy(m, f, u, o, y, turn = 0) {
  const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.t[1] * s, f.t[1] * c + f.t[0] * s), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, W = 0.58;
  const box = (a, b, p, q, lo, hi, look) => m.box(g, a, b, p, q, y + lo, y + hi, look, { under: true, back: true }), lean = (a, b, lo, hi, thick, w0, w1, look) => block(m, g, 0, 1, w0, w1, 0, thick, look, { back: true, c: 0.01, way: ([k, q, h]) => { const L = Math.hypot(b - a, hi - lo); return [a + (b - a) * k - ((hi - lo) / L) * h, q, y + lo + (hi - lo) * k + ((b - a) / L) * h]; } });
  if (!some) { box(-2.2, 0.55, -W, W, 0.25, 0.75, BODY); return; }
  // the canopy on four posts; its edge turned down
  box(-1.75, 0.1, -0.56, 0.56, 1.8, 1.86, CANOPY); if (fine) box(-1.79, 0.14, -0.6, 0.6, 1.76, 1.81, CANOPY);
  for (const e of [-1, 1]) for (const [a, b, lo, hi] of [[-1.92, -1.66, 0.75, 1.8], [-0.12, -0.02, 0.6, 1.8]]) m.mesh.bar(g.at(a, e * 0.5, y + lo), g.at(b, e * 0.5, y + hi), 0.018, FRAME, near ? 8 : 4);
  if (fine) { m.flat(g, [[-1.91, -0.48, y + 0.8], [-1.91, 0.48, y + 0.8], [-1.71, 0.48, y + 1.62], [-1.71, -0.48, y + 1.62]], [1, 0, 0.2], GLASSY); m.flat(g, [[-1.915, -0.48, y + 0.8], [-1.915, 0.48, y + 0.8], [-1.715, 0.48, y + 1.62], [-1.715, -0.48, y + 1.62]], [-1, 0, 0.2], GLASSY); }
  // nose, floor, seat
  if (fine) { lean(-2.42, -1.9, 0.62, 0.82, 0.05, -0.52, 0.52, BODY); lean(-2.5, -2.42, 0.3, 0.64, 0.05, -0.5, 0.5, BODY); } box(-2.42, -1.86, -0.5, 0.5, 0.3, 0.62, BODY); box(-1.86, -0.8, -0.52, 0.52, 0.27, 0.34, SEAT); box(-0.98, 0.0, -0.55, 0.55, 0.34, 0.64, BODY);
  box(-0.95, -0.42, -0.5, 0.5, 0.64, 0.78, SEAT); if (fine) lean(-0.42, -0.3, 0.82, 1.22, 0.08, -0.5, 0.5, SEAT); else box(-0.42, -0.3, -0.5, 0.5, 0.78, 1.2, SEAT);
  // the box behind, boards in a pale frame
  if (fine) { for (const [a, b, p, q] of [[-0.2, 0.68, 0.5, 0.53], [-0.2, 0.68, -0.53, -0.5], [0.65, 0.68, -0.5, 0.5], [-0.2, -0.17, -0.5, 0.5]]) for (let i = 0; i < 3; i++) box(a, b, p, q, 0.68 + i * 0.13, 0.795 + i * 0.13, WOOD); box(-0.2, 0.68, -0.5, 0.5, 0.62, 0.68, WOOD); for (const [a, b] of [[-0.22, -0.16], [0.63, 0.7]]) for (const e of [-0.55, 0.49]) box(a, b, e, e + 0.06, 0.62, 1.09, BODY); } else box(-0.2, 0.68, -0.53, 0.53, 0.62, 1.07, WOOD);
  for (const e of [-1, 1]) for (const a of [-1.98, 0]) {
    const n = near ? 16 : fine ? 10 : 6, r = 0.225, p = 0.36 * e, q = 0.56 * e, P = (i, k, d) => { const t = (i / n) * 6.2832; return [a + Math.cos(t) * k, d, y + r + Math.sin(t) * k]; };
    for (let i = 0; i < n; i++) { const t = ((i + 0.5) / n) * 6.2832; m.flat(g, [P(i, r, p), P(i + 1, r, p), P(i + 1, r, q), P(i, r, q)], [Math.cos(t), 0, Math.sin(t)], TYRE); } for (const [d, w] of [[p, -e], [q, e]]) m.flat(g, Array.from({ length: n }, (_, i) => P(i, r, d)), [0, w, 0], TYRE);
    if (fine) m.flat(g, Array.from({ length: n }, (_, i) => P(i, 0.12, q + 0.006 * e)), [0, e, 0], HUB);
    if (fine) for (let i = 0; i < 5; i++) { const t0 = 0.35 + (i / 5) * 2.45, t1 = 0.35 + ((i + 1) / 5) * 2.45, R = (t, k, d) => [a + Math.cos(t) * k, d, y + r + Math.sin(t) * k]; m.flat(g, [R(t0, 0.29, 0.3 * e), R(t1, 0.29, 0.3 * e), R(t1, 0.29, 0.6 * e), R(t0, 0.29, 0.6 * e)], [Math.cos(t0), 0, Math.sin(t0)], BODY); } // its mudguard
  }
  if (near) { m.mesh.bar(g.at(-1.62, 0.22, y + 0.55), g.at(-1.36, 0.22, y + 0.9), 0.02, FRAME, 6); for (let i = 0; i < 12; i++) { const P = (k) => { const t = (k / 12) * 6.2832; return g.at(-1.36 + Math.cos(t) * 0.1, 0.22 + Math.sin(t) * 0.17, y + 0.91 - Math.cos(t) * 0.09); }; m.mesh.bar(P(i), P(i + 1), 0.013, FRAME, 5); } } // the wheel
}
