// What stands about a working quay and its sheds: walls of upright boards, rails of black tube, a lifebuoy's housing, stacks of pallets and of lobster pots, and the cast panels of a quay's wall.
// First made for Church Quay, Bryher, from P139, P138 and P273. All sizes are metres, in a Frame: u along, o out, y up. No three.js.
import { PAINTS, block, chance, timber } from './kit.js';
import { lin } from './looks.js';
import { LAYER } from './textures.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) });

// Upright boards, every other one laid over its neighbours' edges, over a wall standing at o. top: u => y; holes as in Maker.wall, which draws the wall behind and its windows.
// wide: how much of each shows; out: how far the outer ones stand off the inner; tones: hex colours, a board each; fade: how much paler or darker a board is at its foot.
export function uprights(m, f, { u0, u1, o = 0, y0, top, holes = [], wide = 0.19, out = 0.024, tones = [0xa09a92, 0x938c84, 0xaaa49c, 0x8b857e], seed = 1 }) {
  if (m.level < 2) return;
  const n = Math.max(1, Math.round((u1 - u0) / wide)), w = (u1 - u0) / n;
  for (let i = 0; i < n; i++) {
    const a = u0 + i * w, b = a + w, over = i % 2 === 0, lap = over ? 0.008 : 0, p = o + 0.006 + (over ? out : 0), look = timber(f, tones[Math.floor(chance(seed + i * 3.7) * tones.length)], 'y', seed + i * 0.31), tone = 0.86 + 0.26 * chance(seed + i * 5.3), wood = { ...look, color: look.color.map((v) => v * tone) };
    let parts = [[a - lap, b + lap, y0, null]];
    for (const h of holes) parts = parts.flatMap(([l, r, y, t]) => { if (h.u1 <= l || h.u0 >= r) return [[l, r, y, t]]; const bits = []; if (h.u0 > l + 0.01) bits.push([l, h.u0, y, t]); if (h.u1 < r - 0.01) bits.push([h.u1, r, y, t]); const c = Math.max(l, h.u0), d = Math.min(r, h.u1); if (h.y0 > y) bits.push([c, d, y, h.y0]); bits.push([c, d, h.y1, t]); return bits; });
    for (const [l, r, y, t] of parts) { const [s, e] = t === null ? [top(l), top(r)] : [t, t]; if (Math.max(s, e) < y + 0.01 || r - l < 0.005) continue;
      m.flat(f, [[l, p, y], [r, p, y], [r, p, e], [l, p, s]], [0, 1, 0], wood); if (over) for (const [u, k, g] of [[l, -1, s], [r, 1, e]]) m.flat(f, [[u, o, y], [u, p, y], [u, p, g], [u, o, g]], [k, 0, 0], { ...wood, color: wood.color.map((v) => v * 0.7) }); m.flat(f, [[l, o, y], [r, o, y], [r, p, y], [l, p, y]], [0, 0, -1], wood);
      if (m.level > 2 && over && r - l > 0.1) for (let k = y + 0.08; k < Math.min(s, e) - 0.05; k += 0.62) for (const q of [0.3, 0.7]) { const u = l + (r - l) * q, z = 0.004; m.flat(f, [[u - z, p + 0.001, k - z], [u + z, p + 0.001, k - z], [u + z, p + 0.001, k + z], [u - z, p + 0.001, k + z]], [0, 1, 0], of('concrete', 0x4b443d)); } } // nails
  }
}

// A rail of tube in clamps along a line of [u, o, y] from post to post: two rails, feet bolted down. high: of the top rail
export function tubeRail(m, f, posts, { high = 1.05, r = 0.026, mid = 0.52, look = PAINTS.black } = {}) {
  if (m.level < 1) return;
  const near = m.level > 2, n = near ? 9 : 4, R = m.level < 2 ? 0.05 : r, P = ([u, o, y], h) => f.at(u, o, y + h);
  posts.forEach((p, i) => { m.mesh.bar(P(p, -0.1), P(p, high), R, look, n); if (near) { m.mesh.bar(P(p, 0), P(p, 0.09), r * 1.5, look, 9); for (const h of [high, high * mid]) m.mesh.bar(P(p, h - 0.045), P(p, h + 0.04), r * 1.4, look, 9); }
    if (i) for (const h of [high, high * mid]) { m.mesh.bar(P(posts[i - 1], h), P(p, h), R, look, n); if (near) for (const [a, b] of [[posts[i - 1], p], [p, posts[i - 1]]]) { const k = 0.06 / Math.hypot(a[0] - b[0], a[1] - b[1]), q = a.map((v, j) => v + (b[j] - v) * k); m.mesh.bar(P(a, h), P(q, h), r * 1.35, look, 9); } } });
}

// A lifebuoy in its red housing on a wall, or on a post's board, standing out from o: two shells with their corners rounded, and white arcs where the ring's shape stands in the lid. u, y: its middle
export function buoyBox(m, f, u, o, y, { w = 0.72, h = 0.8, deep = 0.2, look = gloss(0xc8201c) } = {}) {
  if (m.level < 1) return; if (m.level < 2) { m.box(f, u - w / 2, u + w / 2, o, o + deep, y - h / 2, y + h / 2, look, { under: true }); return; }
  const near = m.level > 2, c = 0.14, N = near ? 5 : 2, ring = (g, d) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].flatMap(([s, t], k) => Array.from({ length: N + 1 }, (_, i) => { const a = (k + i / N) * 1.5708; return [u + s * (w / 2 - c) + Math.cos(a) * (c - g), o + d, y + t * (h / 2 - c) + Math.sin(a) * (c - g)]; }));
  const lines = [[0.02, 0], [0, 0.02], [0, deep * 0.46], [0.02, deep * 0.49], [0.02, deep * 0.53], [0, deep * 0.56], [0, deep * 0.9], [0.035, deep]].map(([g, d]) => ring(g, d));
  for (let j = 1; j < lines.length; j++) lines[0].forEach((_, i) => { const k = (i + 1) % lines[0].length, mid = lines[j][i]; m.flat(f, [lines[j - 1][i], lines[j - 1][k], lines[j][k], lines[j][i]], [mid[0] - u, j === 7 ? 0.5 : 0, mid[2] - y], look); }); m.flat(f, lines.at(-1), [0, 1, 0], look);
  if (near) { const W = gloss(0xf0efec); for (const s of [1, -1]) for (let i = 0; i < 8; i++) { const a = (k) => s * (0.55 + (k / 8) * 2.04), P = (k, r) => [u + Math.cos(a(k)) * r * 0.9, o + deep + 0.003, y + Math.sin(a(k)) * r]; m.flat(f, [P(i, 0.17), P(i + 1, 0.17), P(i + 1, 0.3), P(i, 0.3)], [0, 1, 0], W); } block(m, f, u + w / 2 - 0.1, u + w / 2 - 0.05, o + deep - 0.01, o + deep + 0.015, y - 0.05, y + 0.03, PAINTS.black); }
}

// Pallets stacked `high` deep, their long side along u: u, o the middle of the stack, y its foot. paints: hex colours, one picked for each
const WOOD = [0xa58a62, 0x947a56, 0xb39a72], BLUE = [0x24508c, 0x1f4680, 0x2c5a98];
export function pallets(m, f, u, o, y, { high = 12, l = 1.2, w = 1.0, paints = [...BLUE, ...BLUE, 0x8c3428, ...WOOD], turn = 0, seed = 1 } = {}) {
  const T = 0.144, near = m.level > 2; if (m.level < 1) { m.box(f, u - l / 2, u + l / 2, o - w / 2, o + w / 2, y, y + high * T, of('boards', paints[0])); return; }
  for (let i = 0; i < high; i++) {
    const s = seed + i * 4.1, hex = paints[Math.floor(chance(s) * paints.length)], a = turn + (chance(s + 1) - 0.5) * 0.05, c = Math.cos(a), k = Math.sin(a), du = (chance(s + 2) - 0.5) * 0.06, dp = (chance(s + 3) - 0.5) * 0.06, way = ([p, q, h]) => [u + du + c * p - k * q, o + dp + k * p + c * q, y + i * T + h];
    const b = (p0, p1, q0, q1, h0, h1, j = 0) => { const look = timber(f, hex, 'u', s + j), tone = 0.8 + 0.35 * chance(s + j * 2.3), q = { ...look, color: look.color.map((v) => v * tone) }, P = (x, z, h) => way([x, z, h]); for (const [pts, n] of [[[P(p0, q1, h0), P(p1, q1, h0), P(p1, q1, h1), P(p0, q1, h1)], [-k, c, 0]], [[P(p0, q0, h0), P(p1, q0, h0), P(p1, q0, h1), P(p0, q0, h1)], [k, -c, 0]], [[P(p0, q0, h0), P(p0, q1, h0), P(p0, q1, h1), P(p0, q0, h1)], [-c, -k, 0]], [[P(p1, q0, h0), P(p1, q1, h0), P(p1, q1, h1), P(p1, q0, h1)], [c, k, 0]], [[P(p0, q0, h1), P(p1, q0, h1), P(p1, q1, h1), P(p0, q1, h1)], [0, 0, 1]]]) m.flat(f, pts, n, q); if (i) m.flat(f, [P(p0, q0, h0), P(p1, q0, h0), P(p1, q1, h0), P(p0, q1, h0)], [0, 0, -1], q); };
    if (!near) { b(-l / 2, l / 2, -w / 2, w / 2, 0.1, 0.144); if (m.level > 1) for (const q of [-1, 0, 1]) b(-l / 2, l / 2, q * (w / 2 - 0.05) - 0.05, q * (w / 2 - 0.05) + 0.05, 0, 0.1, q); else b(-l / 2 + 0.1, l / 2 - 0.1, -w / 2 + 0.1, w / 2 - 0.1, 0, 0.1); continue; }
    for (const q of [-1, 0, 1]) { const v = q * (w / 2 - 0.05); b(-l / 2, l / 2, v - 0.05, v + 0.05, 0, 0.022, q + 3); for (const p of [-1, 0, 1]) b(p * (l / 2 - 0.07) - 0.07, p * (l / 2 - 0.07) + 0.07, v - 0.05, v + 0.05, 0.022, 0.1, q * 3 + p + 8); }
    for (const p of [-1, 0, 1]) b(p * (l / 2 - 0.07) - 0.07, p * (l / 2 - 0.07) + 0.07, -w / 2, w / 2, 0.1, 0.122, p + 20); for (let j = 0; j < 7; j++) { const v = -w / 2 + 0.05 + ((w - 0.1) * j) / 6; b(-l / 2, l / 2, v - 0.045, v + 0.045, 0.122, 0.144, j + 30); }
  }
}

// Lobster pots stacked in rows: each a bowed cage on a flat base, its frame bound with blue-green rope and dark netting over it. n: [along u, across o, high]; the ends of the pots face along o
export function creels(m, f, u, o, y, { n = [4, 2, 3], wide = 0.5, long = 0.68, tall = 0.4, ropes = [0x2f8f8c, 0x3a9c98, 0x277a7c, 0x5fb0a8, 0xbfc4b4], seed = 1 } = {}) {
  const near = m.level > 2, NET = of('render', 0x1d2624), S = near ? 7 : 4; if (m.level < 1.5) { m.box(f, u - (n[0] * wide) / 2, u + (n[0] * wide) / 2, o - (n[1] * long) / 2, o + (n[1] * long) / 2, y, y + n[2] * tall * 0.94, of('render', 0x2c4442)); return; }
  for (let h = 0; h < n[2]; h++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) {
    const s = seed + h * 31.7 + j * 11.3 + i * 5.9, c = u + (i - (n[0] - 1) / 2) * wide + (chance(s) - 0.5) * 0.06, q = o + (j - (n[1] - 1) / 2) * long + (chance(s + 1) - 0.5) * 0.06, b = y + h * tall * 0.94 + 0.02, rope = of('render', ropes[Math.floor(chance(s + 2) * ropes.length)]), W = wide * 0.46, lean = (chance(s + 3) - 0.5) * 0.05;
    const hoop = (k, v, g = 1) => { const t = (k / S) * Math.PI; return [c - Math.cos(t) * W * g + lean * Math.sin(t), q + v, b + Math.sin(t) ** 0.7 * tall * 0.9 * g]; }, L = long * 0.47;
    for (let k = 0; k < S; k++) { const a = hoop(k, 0, 0.94), e = hoop(k + 1, 0, 0.94), at = (p, v) => [p[0], q + v, p[2]]; m.flat(f, [at(a, -L), at(e, -L), at(e, L), at(a, L)], [(a[0] + e[0]) / 2 - c, 0, (a[2] + e[2]) / 2 - b], NET); } for (const v of [-L * 0.98, L * 0.98]) m.flat(f, Array.from({ length: S + 1 }, (_, k) => hoop(k, v, 0.94)), [0, Math.sign(v), 0], NET);
    if (!near) continue; for (const v of [-L, 0, L]) { for (let k = 0; k < S; k++) m.mesh.bar(f.at(...hoop(k, v)), f.at(...hoop(k + 1, v)), 0.012, rope, 4); m.mesh.bar(f.at(...hoop(0, v)), f.at(...hoop(S, v)), 0.012, rope, 4); } for (const k of [0, 3, S]) m.mesh.bar(f.at(...hoop(k, -L)), f.at(...hoop(k, L)), 0.011, rope, 4);
    for (const v of [-L, L]) for (let k = 1; k < S; k += 1) { const a = hoop(k, v, 0.99), e = hoop((k + 3) % S, v, 0.99); m.mesh.bar(f.at(...a), f.at(...e), 0.003, of('render', 0x6a9a94), 3); } // the mesh of its ends
  }
}

// The panels a quay's wall was cast in, standing a little proud of it, with open joints between. f: along the wall, o out to the water; top: u => y of the deck; joints: where the upright joints are;
// beds: how far the level ones lie under the deck; wet: below this height the tide has darkened them
export function castPanels(m, f, { u0, u1, o = 0, top, foot = 0.4, joints = [], beds = [0.5, 1.05], gap = 0.035, out = 0.035, tone = 0xb9b6ab, wet = 2.35, seed = 1 }) {
  if (m.level < 2) return; const near = m.level > 2, cuts = [u0, ...joints.filter((u) => u > u0 + 0.1 && u < u1 - 0.1), u1], base = lin(tone), green = lin(0x6f6a50), dark = lin(0x4a4634);
  for (let i = 1; i < cuts.length; i++) for (let j = 0; j <= beds.length; j++) {
    const a = cuts[i - 1] + gap / 2, b = cuts[i] - gap / 2, hi = (u) => (j ? top(u) - beds[j - 1] - gap : top(u) + 0.004), lo = (u) => (j < beds.length ? top(u) - beds[j] : foot), s = seed + i * 7.7 + j * 3.1, shade = 0.9 + 0.17 * chance(s), rows = near ? 4 : 2, cols = near ? Math.max(1, Math.round((b - a) / 0.5)) : 1;
    const paint = (u, y) => { const n = chance(Math.round(u * 2) * 3.1 + seed), run = chance(Math.round(u * 1.3) * 9.7 + seed) > 0.72 ? 0.2 : 0, w = Math.min(1, Math.max(0, (wet - y + 0.25 * n) / 0.5)), d = Math.min(1, Math.max(0, (wet - 0.7 - y) / 0.6)); return base.map((v, k) => { const c = v * shade * (1 - run) * (0.96 + 0.08 * n), g = c + (green[k] - c) * w * 0.55; return g + (dark[k] - g) * d * 0.8; }); };
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const U = [a + ((b - a) * c) / cols, a + ((b - a) * (c + 1)) / cols], Y = (u, k) => lo(u) + ((hi(u) - lo(u)) * k) / rows, pts = [[U[0], r], [U[1], r], [U[1], r + 1], [U[0], r + 1]].map(([u, k]) => [u, o + out, Y(u, k)]), key = new Map(pts.map((p) => [f.at(...p).join(), paint(p[0], p[2])])); m.flat(f, pts, [0, 1, 0], { layer: LAYER.concrete, color: (p) => key.get(p.join()) ?? base }); }
    const edge = { layer: LAYER.concrete, color: base.map((v) => v * 0.55) }; for (const [u, k] of [[a, -1], [b, 1]]) m.flat(f, [[u, o, lo(u)], [u, o + out, lo(u)], [u, o + out, hi(u)], [u, o, hi(u)]], [k, 0, 0], edge); m.flat(f, [[a, o, lo(a)], [b, o, lo(b)], [b, o + out, lo(b)], [a, o + out, lo(a)]], [0, 0, -1], edge); m.flat(f, [[a, o, hi(a)], [b, o, hi(b)], [b, o + out, hi(b)], [a, o + out, hi(a)]], [0, 0, 1], { layer: LAYER.concrete, color: base });
  }
}
