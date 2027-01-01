// What stands outside an inn: canopies on posts, strings of bulbs, hanging baskets, a blackboard, benches and garden tables, and rooflights on a flat roof.
// First made for the New Inn on Tresco (P1212, P1358). `f` is a Frame: u along, o out, y up, in metres; `m` the maker.
import { PAINTS, block, chance, timber } from './kit.js';
import { Frame, lin } from './parts.js';
import { LAYER } from './textures.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), CANVAS = of('render', 0xe9e8e4), BULB = { ...PAINTS.cream, color: lin(0xfff0c8) }, WIRE = of('render', 0x2b2a29), OAK = 0x9a7a55, TEAK = 0x8d857a, BLACK = PAINTS.black;
const turned = (f, u, o, turn) => { const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn); return new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s); };

// A string of bulbs hung through `points` [u, o, y], one each `every` metres, sagging between them.
export function bulbs(m, f, points, { every = 0.32, sag = 0.05, r = 0.024 } = {}) {
  if (m.level < 2) return;
  for (let k = 1; k < points.length; k++) {
    const a = points[k - 1], b = points[k], L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(2, Math.round(L / every)), at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - sag * 4 * t * (1 - t)], parts = m.level > 2 ? Math.min(n, 12) : 2;
    for (let i = 0; i < parts; i++) m.mesh.bar(f.at(...at(i / parts)), f.at(...at((i + 1) / parts)), 0.006, WIRE, 3);
    for (let i = 0; i < n; i++) { const [u, o, y] = at((i + 0.5) / n), [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 6 : 4, rings: [[0.004, y - 2.6 * r], [r, y - 1.5 * r], [r * 0.6, y - 0.3 * r], [0.004, y]], ...BULB }); }
  }
}

// A square canopy of white cloth drawn up to a peak, on four timber posts tied by rails, with bulbs under its edge. u, o: its middle; half: from there to a side; `edge`, `peak`: heights.
export function canopy(m, f, { u, o, half = 1.8, y, edge, peak, turn = 0, look = CANVAS, wood = OAK, lit = true }) {
  const g = turned(f, u, o, turn), C = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([a, b]) => [a * half, b * half]), D = 0.1, post = half - 0.14, n = m.level > 2 ? 6 : m.level > 1 ? 3 : 1, dark = { ...look, color: look.color.map((c) => c * 0.72) };
  // each side hangs in a little between its edge and the peak, as cloth under strain does
  const at = (i, s, t, d) => { const a = C[i], b = C[(i + 1) % 4], k = 1 - t, in2 = 0.07 * Math.sin(Math.PI * s) * k; return [(a[0] + (b[0] - a[0]) * s) * k * (1 - in2 / half), (a[1] + (b[1] - a[1]) * s) * k * (1 - in2 / half), edge + (peak - edge) * (t - 0.045 * Math.sin(Math.PI * t)) - d]; };
  for (let i = 0; i < 4; i++) {
    const out = [(C[i][0] + C[(i + 1) % 4][0]) / 2, (C[i][1] + C[(i + 1) % 4][1]) / 2], N = [out[0], out[1], half * 1.6];
    for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) {
      const s0 = k / n, s1 = (k + 1) / n, t0 = j / n, t1 = (j + 1) / n, top = j === n - 1, q = (d) => [at(i, s0, t0, d), at(i, s1, t0, d), ...(top ? [[0, 0, peak - d]] : [at(i, s1, t1, d), at(i, s0, t1, d)])];
      m.flat(g, q(0), N, look); m.flat(g, q(0.015), N.map((v) => -v), dark);
      if (j === 0) m.flat(g, [at(i, s0, 0, D), at(i, s1, 0, D), at(i, s1, 0, 0), at(i, s0, 0, 0)], [out[0], out[1], 0], look);
    }
  }
  const w = m.level < 1 ? 0.13 : 0.06; for (const a of [-post, post]) for (const b of [-post, post]) m.box(g, a - w, a + w, b - w, b + w, y - 0.05, edge + 0.02, timber(g, wood, 'y', a + b), { back: true });
  if (m.level < 1) return;
  for (const s of [-post, post]) { m.box(g, -post, post, s - 0.045, s + 0.045, edge - 0.14, edge - 0.01, timber(g, wood, 'u', s), { back: true, under: true }); m.box(g, s - 0.045, s + 0.045, -post, post, edge - 0.14, edge - 0.01, timber(g, wood, 'u', s + 1), { back: true, under: true }); }
  if (m.level < 2) return;
  for (const a of [-1, 1]) for (const b of [-1, 1]) { m.mesh.bar(g.at(a * post, b * post, edge - 0.55), g.at(a * (post - 0.5), b * post, edge - 0.08), 0.03, timber(g, wood, 'y', 3), 4); m.mesh.bar(g.at(a * post, b * post, edge - 0.55), g.at(a * post, b * (post - 0.5), edge - 0.08), 0.03, timber(g, wood, 'y', 4), 4); m.box(g, a * post - 0.1, a * post + 0.1, b * post - 0.1, b * post + 0.1, y - 0.02, y + 0.03, of('render', 0x8d8f8e), { back: true }); m.mesh.bar(g.at(a * post, b * post, edge - 0.04), g.at(0, 0, peak - 0.16), 0.03, timber(g, wood, 'u', 5), 4); }
  if (lit) { const e = half - 0.05; bulbs(m, g, [[-e, e], [e, e], [e, -e], [-e, -e], [-e, e]].map(([a, b]) => [a, b, edge - 0.13]), { every: 0.45, sag: 0.03, r: 0.034 }); }
}

// A ball of small leaves and flowers in a wire basket, hung by chains from a bracket on the wall at o. y: the basket's rim.
export function basket(m, f, u, o, y, { r = 0.27, out = 0.34, leaf = [0x59693f, 0x46552f, 0x6c7a4c, 0x8b9168], bloom = [0xe6dfd8, 0xc9a5b4], seed = u * 7 } = {}) {
  if (m.level < 1) return; const c = o + out, [x, , z] = f.at(u, c, 0), near = m.level > 2, B = of('render', leaf[1]), b = y + 0.72;
  m.mesh.lathe({ x, z, sides: near ? 10 : 6, rings: [[0.02, y - r * 0.85], [r * 0.6, y - r * 0.6], [r * 0.86, y - 0.02], [r * 0.6, y + r * 0.45], [0.02, y + r * 0.6]], ...B, color: B.color.map((v) => v * 0.6) }); if (m.level < 2) return;
  m.mesh.bar(f.at(u, o, b), f.at(u, c + 0.05, b + 0.06), 0.016, BLACK, 4); m.mesh.bar(f.at(u, o, b - 0.28), f.at(u, c - 0.06, b + 0.03), 0.012, BLACK, 4); for (let i = 0; i < 3; i++) m.mesh.bar([x + Math.cos(i * 2.1) * r * 0.8, y, z + Math.sin(i * 2.1) * r * 0.8], f.at(u, c, b + 0.04), 0.005, BLACK, 3);
  for (let i = 0, n = near ? 420 : 110; i < n; i++) {
    const a = chance(seed + i * 1.3) * 6.283, h = chance(seed + i * 2.7) * 1.75 - 0.95, k = Math.sqrt(Math.max(0, 1 - h * h * 0.8)), R = r * (0.92 + 0.22 * chance(seed + i * 4.1)), p = [x + Math.cos(a) * k * R, y + h * R * 0.95, z + Math.sin(a) * k * R], w = (near ? 0.022 : 0.045) * (0.8 + 0.6 * chance(seed + i)), e = chance(seed + i * 6.1) * 6.283, N = [Math.cos(a) * k, h + 0.35, Math.sin(a) * k], L = Math.hypot(...N), s = [-Math.sin(a), 0, Math.cos(a)];
    const q = (g, d) => [p[0] + s[0] * Math.cos(g) * d, p[1] + Math.sin(g) * d, p[2] + s[2] * Math.cos(g) * d], pick = chance(seed + i * 8.3), look = pick > 0.84 ? of('render', bloom[i % bloom.length]) : of('render', leaf[i % leaf.length]); m.mesh.blade([q(e, w), q(e + 2.1, w), q(e + 4.2, w * 1.3)], N.map((v) => v / L), look, h < -0.3 ? [0.6, 0.6, 0.8] : [0.8, 0.8, 1.1]);
  }
}

// A blackboard that stands like a letter A, its broad face to +o of the turned frame.
export function easel(m, f, u, o, y, { turn = 0, wide = 0.62, high = 1.05 } = {}) {
  if (m.level < 1) return; const g = turned(f, u, o, turn), s = 0.27, h = wide / 2, D = timber(g, 0x3a332e, 'y'), K = of('render', 0x3b3e42);
  for (const k of [1, -1]) { const at = (a, t, d = 0) => [a, k * (s * (1 - t) + 0.015 + d), y + high * t]; m.flat(g, [at(-h, 0.1), at(h, 0.1), at(h, 1), at(-h, 1)], [0, k, 0.25], K); m.flat(g, [at(-h, 0.1, -0.02), at(h, 0.1, -0.02), at(h, 1, -0.02), at(-h, 1, -0.02)], [0, -k, -0.25], D); if (m.level > 1) { for (const a of [-h, h]) m.mesh.bar(g.at(...at(a, 0)), g.at(...at(a, 1.01)), 0.022, D, 4); for (const t of [0.12, 1]) m.mesh.bar(g.at(...at(-h, t)), g.at(...at(h, t)), 0.02, D, 4); } }
  if (m.level > 2) for (const [t, a, b] of [[0.86, -0.2, 0.02], [0.76, -0.12, 0.14], [0.6, -0.22, 0.2], [0.52, -0.2, 0.12], [0.44, -0.22, 0.2]]) { const c = s * (1 - t) + 0.03; let p = null; for (let i = 0; i < 16; i++) { const q = g.at(a + ((b - a) * i) / 15, c, y + high * t + 0.016 * Math.sin(i * 2.4) + 0.008 * chance(i * 3 + t * 9)); if (p && i % 5) m.mesh.bar(p, q, 0.0035, of('render', 0xd9d8d2), 3); p = q; } }
}

const slats = (m, g, u0, u1, o0, o1, y0, y1, n, wood, along = 'u', seed = 0) => { for (let i = 0; i < n; i++) { const a = i / n, b = (i + 0.86) / n, t = timber(g, wood, along, seed + i * 0.7); if (along === 'u') m.box(g, u0, u1, o0 + (o1 - o0) * a, o0 + (o1 - o0) * b, y0, y1, t, { back: true, under: true }); else m.box(g, u0 + (u1 - u0) * a, u0 + (u1 - u0) * b, o0, o1, y0, y1, t, { back: true, under: true }); } };
// A garden seat of slatted teak with arms: a bench when `wide`, a chair at 0.58. Its middle is at u, o, and it looks along +o of the turned frame.
export function seat(m, f, u, o, y, { turn = 0, wide = 0.58, wood = TEAK, back = 0.92 } = {}) {
  if (m.level < 1) return; const g = turned(f, u, o, turn), h = wide / 2, W = (s, way = 'y') => timber(g, wood, way, s + u), P = { back: true, under: true };
  if (m.level < 2) { m.box(g, -h, h, -0.25, 0.25, y + 0.36, y + 0.43, W(1, 'u'), P); m.box(g, -h, h, -0.29, -0.23, y + 0.43, y + back, W(2), P); return; }
  for (const a of [-h, h - 0.055]) { m.box(g, a, a + 0.055, 0.2, 0.255, y, y + 0.63, W(a), P); m.box(g, a, a + 0.055, -0.29, -0.235, y, y + back - 0.02, W(a + 1), P); m.box(g, a - 0.01, a + 0.065, -0.25, 0.3, y + 0.62, y + 0.65, W(a + 2), P); m.box(g, a + 0.01, a + 0.045, -0.24, 0.2, y + 0.32, y + 0.39, W(a + 3), P); }
  const near = m.level > 2; slats(m, g, -h + 0.01, h - 0.01, -0.22, 0.27, y + 0.4, y + 0.425, near ? 6 : 2, wood); m.box(g, -h, h, -0.29, -0.24, y + back - 0.09, y + back, W(4, 'u'), P); m.box(g, -h + 0.05, h - 0.05, -0.285, -0.245, y + 0.5, y + 0.55, W(5, 'u'), P); slats(m, g, -h + 0.07, h - 0.05, -0.275, -0.255, y + 0.55, y + back - 0.09, near ? Math.round(wide / 0.085) : Math.round(wide / 0.2), wood, 'o', 3);
}
// A slatted teak table, round or square-cornered (`long` by `wide`).
export function slatTable(m, f, u, o, y, { turn = 0, long = 1.4, wide = 0.85, round = false, wood = TEAK } = {}) {
  if (m.level < 1) return; const g = turned(f, u, o, turn), T = y + 0.72, near = m.level > 2, r = wide / 2, P = { back: true, under: true };
  if (round) { const n = near ? 9 : 4; for (let i = 0; i < n; i++) { const a = -r + (2 * r * i) / n, b = a + (2 * r) / n - (near ? 0.012 : 0), at = (v) => Math.sqrt(Math.max(0.01, r * r - v * v)), t = timber(g, wood, 'u', i), e = [[-at(a), a], [at(a), a], [at(b), b], [-at(b), b]]; m.flat(g, e.map(([p, q]) => [p, q, T]), [0, 0, 1], t); if (near) m.flat(g, e.map(([p, q]) => [p, q, T - 0.025]), [0, 0, -1], t); } const ring = near ? 20 : 8; for (let i = 0; i < ring; i++) { const a = (i * 6.2832) / ring, b = ((i + 1) * 6.2832) / ring, c = (a + b) / 2; m.flat(g, [[Math.cos(a) * r, Math.sin(a) * r, T - 0.07], [Math.cos(b) * r, Math.sin(b) * r, T - 0.07], [Math.cos(b) * r, Math.sin(b) * r, T + 0.002], [Math.cos(a) * r, Math.sin(a) * r, T + 0.002]], [Math.cos(c), Math.sin(c), 0], timber(g, wood, 'u', i)); } }
  else { slats(m, g, -long / 2, long / 2, -r, r, T - 0.03, T, near ? 8 : 2, wood); m.box(g, -long / 2 + 0.06, long / 2 - 0.06, -r + 0.05, r - 0.05, T - 0.1, T - 0.035, timber(g, wood, 'u', 9), P); }
  const a = round ? r * 0.6 : long / 2 - 0.12, b = round ? r * 0.6 : r - 0.1; if (m.level > 1) for (const p of [-a, a]) for (const q of [-b, b]) m.box(g, p - 0.035, p + 0.035, q - 0.035, q + 0.035, y, T - 0.04, timber(g, wood, 'y', p + q), P); else m.box(g, -0.1, 0.1, -0.1, 0.1, y, T - 0.05, timber(g, wood), P);
}
// A parasol shut and tied round its pole.
export function furled(m, f, u, o, y, { top = 2.6, look = of('render', 0xd6cdb6), wood = OAK } = {}) {
  if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), n = m.level > 2 ? 14 : 6; m.mesh.bar(f.at(u, o, y), f.at(u, o, y + top + 0.05), 0.024, timber(f, wood, 'y'), 6);
  m.mesh.lathe({ x, z, sides: n, rings: [[0.03, y + top - 1.55], [0.15, y + top - 1.5], [0.12, y + top - 1.0], [0.07, y + top - 0.85], [0.12, y + top - 0.55], [0.08, y + top - 0.15], [0.01, y + top]], ...look }); m.mesh.lathe({ x, z, sides: n, rings: [[0.26, y], [0.26, y + 0.06], [0.05, y + 0.1]], ...of('concrete', 0x77736c) });
}
// A white domed rooflight on a kerb, over a flat roof whose top is at y.
export function dome(m, f, u0, u1, o0, o1, y, { up = 0.16, rise = 0.16, kerb = of('render', 0xd9dad8), look = { ...PAINTS.white, color: lin(0xdfe6ea) } } = {}) {
  if (m.level < 1) return; block(m, f, u0, u1, o0, o1, y - 0.03, y + up, kerb, { c: 0.01, back: true }); const n = m.level > 2 ? 8 : 2, h = (s, t) => y + up + rise * Math.min(1, 1.5 * Math.sin(Math.PI * s)) * Math.min(1, 1.5 * Math.sin(Math.PI * t)), P = (i, j) => [u0 + 0.03 + ((u1 - u0 - 0.06) * i) / n, o0 + 0.03 + ((o1 - o0 - 0.06) * j) / n, h(i / n, j / n)];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const s = (i + 0.5) / n - 0.5, t = (j + 0.5) / n - 0.5; m.flat(f, [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], [s * 0.9, t * 0.9, 1], look); }
}
// A cowl of thin rings, one over another, as stoves and gas fires have, on a fired pot.
export function louvredPot(m, f, u, o, y, { high = 1.0, look = of('render', 0xcdbd9a), cap = of('render', 0x6e2b28) } = {}) {
  if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), sides = m.level > 2 ? 16 : 6, r = 0.14, rings = [[r + 0.02, y - 0.03], [r + 0.01, y + high * 0.52]]; for (let i = 0; i < 4; i++) { const h = y + high * (0.52 + i * 0.09); rings.push([r + 0.06, h], [r + 0.05, h + high * 0.035], [r - 0.02, h + high * 0.05]); }
  m.mesh.lathe({ x, z, sides, rings: [...rings, [r - 0.02, y + high * 0.9]], ...look }); m.mesh.lathe({ x, z, sides, rings: [[r + 0.08, y + high * 0.88], [r + 0.08, y + high * 0.91], [r * 0.7, y + high * 0.98], [0.01, y + high]], ...cap });
}
// Bricks laid herringbone over the ground inside u0..u1, o0..o1, its height `y` a number or a sum of (u, o); `bare(u, o)`: true where beds leave it out. One sheet from further off.
export function herringbone(m, f, u0, u1, o0, o1, y, { unit = 0.11, tones = [0x8b7a6e, 0x7c6c62, 0x95857a, 0x827066, 0x8f7c6c], bed = 0x5c5149, bare = () => false } = {}) {
  const Y = typeof y === 'function' ? y : () => y, near = m.level > 2, K = tones.map((h) => of('concrete', h)), step = near ? 0.5 : m.level > 1 ? 1 : 2.5, nu = Math.ceil((u1 - u0) / step), no = Math.ceil((o1 - o0) / step), du = (u1 - u0) / nu, dq = (o1 - o0) / no;
  for (let i = 0; i < nu; i++) { // the bed, in strips as long as nothing leaves them out
    let from = null; for (let j = 0; j <= no; j++) { const a = u0 + i * du, open = j < no && !bare(a + du / 2, o0 + (j + 0.5) * dq); if (open && from === null) from = j; if (!open && from !== null) { const p = o0 + from * dq, q = o0 + j * dq, b = a + du; m.flat(f, [[a, p, Y(a, p)], [b, p, Y(b, p)], [b, q, Y(b, q)], [a, q, Y(a, q)]], [0, 0, 1], near ? of('concrete', bed) : K[0]); from = null; } }
  }
  if (!near) return; const n = Math.ceil((u1 - u0) / unit), k = Math.ceil((o1 - o0) / unit), g = 0.005;
  for (let i = -1; i < n; i++) for (let j = -1; j < k; j++) { const s = (((i - j) % 4) + 4) % 4; if (s !== 0 && s !== 3) continue; const a = Math.max(u0, u0 + i * unit) + g, b = Math.min(u1, u0 + (i + (s ? 1 : 2)) * unit) - g, p = Math.max(o0, o0 + j * unit) + g, q = Math.min(o1, o0 + (j + (s ? 2 : 1)) * unit) - g; if (b - a < 0.02 || q - p < 0.02 || bare((a + b) / 2, (p + q) / 2)) continue; const c = chance(i * 3.3 + j * 7.7), e = 0.006 + 0.003 * chance(i * 5.1 + j), l = K[Math.floor(c * K.length)], t = 0.9 + 0.2 * chance(i + j * 2.3); m.flat(f, [[a, p, Y(a, p) + e], [b, p, Y(b, p) + e], [b, q, Y(b, q) + e], [a, q, Y(a, q) + e]], [0, 0, 1], { ...l, color: l.color.map((v) => v * t) }); }
}
// An agave or a large aloe: thick leaves out of one heart, each hollow along its middle and drawn to a point. size: how high and how far out the longest reach; slim: under 1 for an aloe's narrow ones.
export function agave(m, f, u, o, y, size, { leaves = 22, slim = 1, droop = 0.35, tones = [0x5f7a63, 0x527058, 0x6c866c, 0x48654f], tip = 0x8a6a48, seed = u * 5 + o } = {}) {
  if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), n = m.level > 2 ? leaves : m.level > 1 ? Math.round(leaves * 0.7) : 7, parts = m.level > 2 ? 6 : 2, K = tones.map((h) => of('render', h)), T = of('render', tip);
  for (let i = 0; i < n; i++) {
    const a = i * 2.39996 + chance(seed + i) * 0.4, out = 0.18 + 0.82 * (i / n), L = size * (0.8 + 0.3 * chance(seed + i * 3)), lift = 1.35 - 1.0 * out, w0 = 0.1 * size * slim, at = (t) => { const r = L * (Math.cos(lift) * t + 0.04), h = L * (Math.sin(lift) * t - droop * out * t * t * 0.9); return [x + Math.cos(a) * r, y + 0.04 + h, z + Math.sin(a) * r]; }, wide = (t) => w0 * (0.75 + 0.9 * t) * Math.pow(1 - t, 0.62) + 0.002, k = K[i % K.length], s = [-Math.sin(a), 0, Math.cos(a)];
    for (let j = 0; j < parts; j++) { const t0 = j / parts, t1 = (j + 1) / parts, p = at(t0), q = at(t1), c0 = wide(t0), c1 = wide(t1), look = j === parts - 1 ? { ...k, color: k.color.map((v, c) => v * 0.55 + T.color[c] * 0.45) } : k, shade = [0.55 + 0.5 * t0, 0.55 + 0.5 * t0, 0.55 + 0.5 * t1, 0.55 + 0.5 * t1]; for (const e of [-1, 1]) { const N = [Math.cos(a) * -0.5 - s[0] * e * 0.45, 0.8, Math.sin(a) * -0.5 - s[2] * e * 0.45], l = Math.hypot(...N); m.mesh.blade([[p[0], p[1], p[2]], [p[0] + s[0] * e * c0, p[1] + c0 * 0.45, p[2] + s[2] * e * c0], [q[0] + s[0] * e * c1, q[1] + c1 * 0.45, q[2] + s[2] * e * c1], [q[0], q[1], q[2]]], N.map((v) => v / l), look, shade); } }
  }
}
// Pampas grass: a mound of long fine leaves and pale plumes standing out of it.
export function pampas(m, f, u, o, y, { high = 2.4, r = 1.1, plumes = 16, tones = [0x7d8560, 0x6b7450, 0x929670, 0x5d6644], plume = [0xd9bfa6, 0xcbb096, 0xe3cdb6] } = {}) {
  if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), near = m.level > 2, n = near ? 700 : m.level > 1 ? 180 : 24, K = tones.map((h) => of('render', h)), Q = plume.map((h) => of('render', h)), s = u * 3 + o; m.mesh.lathe({ x, z, sides: near ? 9 : 6, rings: [[r * 0.55, y - 0.1], [r * 0.6, y + high * 0.2], [r * 0.25, y + high * 0.4], [0.02, y + high * 0.45]], ...K[3], color: K[3].color.map((v) => v * 0.6) });
  for (let i = 0; i < n; i++) { const a = chance(s + i * 1.7) * 6.283, e = 0.35 + 0.75 * chance(s + i * 2.9), R = r * e * 1.15, h = high * (0.62 - 0.22 * e) * (0.7 + 0.5 * chance(s + i * 4.3)), w = near ? 0.011 : m.level > 1 ? 0.025 : 0.14, c = [Math.cos(a), Math.sin(a)], P = (t) => [x + c[0] * R * (0.12 + 0.88 * t), y + h * Math.sin(Math.min(1, t * 1.25) * 1.9) * 1.05, z + c[1] * R * (0.12 + 0.88 * t)], d = [-c[1] * w, c[0] * w], parts = near ? 4 : 2; for (let j = 0; j < parts; j++) { const p = P(j / parts), q = P((j + 1) / parts), v = 1 - ((j + 1) / parts) * 0.8; m.mesh.blade([[p[0] - d[0], p[1], p[2] - d[1]], [p[0] + d[0], p[1], p[2] + d[1]], [q[0] + d[0] * v, q[1], q[2] + d[1] * v], [q[0] - d[0] * v, q[1], q[2] - d[1] * v]], [c[0] * 0.5, 0.86, c[1] * 0.5], K[i % 4], [0.5 + 0.5 * (j / parts), 0.5 + 0.5 * (j / parts), 1, 1]); } }
  for (let i = 0; i < (m.level > 1 ? plumes : 5); i++) { const a = i * 2.4, k = 0.28 * r * Math.sqrt(i / plumes + 0.1), h = high * (0.82 + 0.25 * chance(s + i * 7)), b = [x + Math.cos(a) * k, y + high * 0.3, z + Math.sin(a) * k], t = [x + Math.cos(a) * k * 2.4, y + h, z + Math.sin(a) * k * 2.4]; m.mesh.bar(b, t, 0.008, K[2], 3); const at = (v) => b.map((c, j) => c + (t[j] - c) * (0.62 + 0.42 * v)), q = near ? 70 : m.level > 1 ? 16 : 2; for (let j = 0; j < q; j++) { const v = (j + chance(j + i)) / q, c = at(v), g = j * 2.4, w = (near ? 0.065 : m.level > 1 ? 0.1 : 0.16) * Math.sin(Math.PI * (0.12 + 0.8 * v)) + 0.01, d = [Math.cos(g) * w, 0.07 + w * 0.6, Math.sin(g) * w]; m.mesh.blade([[c[0] - d[2] * 0.22, c[1], c[2] + d[0] * 0.22], [c[0] + d[2] * 0.22, c[1], c[2] - d[0] * 0.22], [c[0] + d[0], c[1] + d[1], c[2] + d[2]]], [Math.cos(g) * 0.6, 0.8, Math.sin(g) * 0.6], Q[(i + j) % 3], [0.85, 0.85, 1.1]); } }
}
