// Railings and steps.
import { PAINTS } from '../kit.js';
import { of } from './basics.js';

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

// A rail of tube in clamps along a line of [u, o, y] from post to post: two rails, feet bolted down. high: of the top rail
export function tubeRail(m, f, posts, { high = 1.05, r = 0.026, mid = 0.52, look = PAINTS.black } = {}) {
  if (m.level < 1) { for (let i = 0; i < posts.length - 1; i += 3) { const a = posts[i], b = posts[Math.min(posts.length - 1, i + 3)], P = ([u, o, y], h) => [u, o, y + h]; for (const s of [1, -1]) for (const h of [high, high * mid]) m.flat(f, [P(a, h - 0.15), P(b, h - 0.15), P(b, h + 0.15), P(a, h + 0.15)], [(a[1] - b[1]) * s, (b[0] - a[0]) * s, 0], { ...look, color: look.color.map((v) => v * 0.45 + 0.17) }); } return; } // from afar two bands, as pale as thin rails look against what is behind them
  const near = m.level > 2, n = near ? 9 : 4, R = m.level < 2 ? 0.072 : r, P = ([u, o, y], h) => f.at(u, o, y + h);
  posts.forEach((p, i) => { m.mesh.bar(P(p, -0.1), P(p, high), R, look, n); if (near) { m.mesh.bar(P(p, 0), P(p, 0.09), r * 1.5, look, 9); for (const h of [high, high * mid]) m.mesh.bar(P(p, h - 0.045), P(p, h + 0.04), r * 1.4, look, 9); }
    if (i) for (const h of [high, high * mid]) { m.mesh.bar(P(posts[i - 1], h), P(p, h), R, look, n); if (near) for (const [a, b] of [[posts[i - 1], p], [p, posts[i - 1]]]) { const k = 0.06 / Math.hypot(a[0] - b[0], a[1] - b[1]), q = a.map((v, j) => v + (b[j] - v) * k); m.mesh.bar(P(a, h), P(q, h), r * 1.35, look, 9); } } });
}
