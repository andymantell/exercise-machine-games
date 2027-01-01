// Railings and steps.
import { block, pipe } from '../kit.js';
import { gloss, of } from './basics.js';

const BLACK_FLUE = gloss(0x1e2023, 'black');

// Plain iron railings on a kerb: round bars through a flat rail, each with a small pointed head (P1389). At the middle level fewer bars and two rails.
export function kerbRailings(m, f, u0, u1, o, foot, rail, look) {
  if (m.level > 2) { const n = Math.round((u1 - u0) / 0.15); for (const y of [foot + 0.08, rail - 0.02]) m.box(f, u0, u1, o - 0.018, o + 0.018, y - 0.006, y + 0.006, look, { under: true, back: true }); for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n, [x, , z] = f.at(u, o, 0); m.mesh.bar(f.at(u, o, foot - 0.02), f.at(u, o, rail + 0.03), 0.0095, look, 6); m.mesh.lathe({ x, z, sides: 5, rings: [[0.009, rail + 0.02], [0.021, rail + 0.045], [0.016, rail + 0.07], [0.001, rail + 0.13]], ...look }); } } else if (m.level > 1) { for (const y of [foot + 0.1, rail]) m.box(f, u0, u1, o - 0.012, o + 0.012, y - 0.015, y + 0.015, look, { under: true, back: true }); for (let u = u0; u <= u1; u += 0.3) m.box(f, u - 0.01, u + 0.01, o - 0.01, o + 0.01, foot, rail + 0.12, look, { back: true }); }
}

// Thin upright bars between a top and a bottom rail along [u, o] places, from height y0 to y1.
export function thinRails(m, f, line, y0, y1, look, gap = 0.12) { for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / (m.level > 2 ? gap : gap * 2.4)), P = (t, y) => f.at(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, y); m.mesh.bar(P(0, y1), P(1, y1), 0.025, look, 5); m.mesh.bar(P(0, y0), P(1, y0), 0.016, look, 4); for (let k = 0; k <= n; k++) m.mesh.bar(P(k / n, y0), P(k / n, y1), 0.008, look, m.level > 2 ? 5 : 3); } }

const OAK = of('boards', 0xb29c7c);
const GREYED = of('boards', 0x8f8674);
// A flight of timber steps between u = a and b, from its foot at [o, y] up to its head, with a board and a handrail each side.
export function timberSteps(m, f, [a, b], [o0, y0], [o1, y1], { n = m.level > 1 ? 14 : 5, tread = OAK, side = GREYED, rail = OAK } = {}) {
  const at = (k) => [o0 + ((o1 - o0) * k) / n, y0 + ((y1 - y0) * k) / n];
  for (let k = 0; k < n; k++) { const [o, y] = at(k), [p, z] = at(k + 1); m.flat(f, [[a, o, y - 0.05], [b, o, y - 0.05], [b, o, z], [a, o, z]], [0, 1, 0], side); m.flat(f, [[a, o, z], [b, o, z], [b, p, z], [a, p, z]], [0, 0, 1], tread); }
  for (const [u, s] of [[a, -1], [b, 1]]) { // a board up each side, and a handrail on posts
    const g = u + s * 0.05; for (const d of [1, -1]) m.flat(f, [[g + d * 0.03, o0, y0 - 0.3], [g + d * 0.03, o1, y1 - 0.2], [g + d * 0.03, o1, y1 + 0.24], [g + d * 0.03, o0, y0 + 0.24]], [d, 0, 0], side);
    m.flat(f, [[g - 0.03, o0, y0 + 0.24], [g + 0.03, o0, y0 + 0.24], [g + 0.03, o1, y1 + 0.24], [g - 0.03, o1, y1 + 0.24]], [0, 0.4, 1], rail);
    if (m.level < 2) continue; m.mesh.bar(f.at(g, o0, y0 + 0.95), f.at(g, o1, y1 + 0.95), 0.035, rail, 6); for (const k of [0, n / 2, n]) { const [o, y] = at(k); m.box(f, g - 0.045, g + 0.045, o - 0.045, o + 0.045, y - 0.4, y + 1.0, rail, { back: true }); }
  }
}

// A round stove flue out of a flat roof at [u, o], from y0 to y1, a collar at its foot and its head.
export const stoveFlue = (m, f, u, o, y0, y1, look = BLACK_FLUE, r = 0.1) => { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 16 : 8, rings: [[r * 1.6, y0], [r * 1.3, y0 + 0.11], [r, y0 + 0.13], [r, y1 - 0.12], [r * 1.15, y1 - 0.11], [r * 1.15, y1 - 0.02], [0.001, y1]], ...look }); };
// A rain hopper under a flat roof's edge, its box u0..u1 from y1 down 0.17, and its pipe down the wall to y0.
export function hopperPipe(m, f, { u, y0, y1, look = BLACK_FLUE, wide = 0.22 }) { if (m.level < 1) return; block(m, f, u - wide / 2, u + wide / 2, 0, 0.17, y1 - 0.17, y1, look, { c: 0.02 }); if (m.level > 1) block(m, f, u - wide / 3, u + wide / 3, 0, 0.13, y1 - 0.26, y1 - 0.16, look, { c: 0.03 }); pipe(m, f, u, 0.02, y0, y1 - 0.15, look); }
