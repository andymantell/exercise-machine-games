// What stands in a churchyard: gravestones, crosses, kerbs round graves, posts and chains, a hung bell.
import { block, chance } from '../kit.js';
import { lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { gloss, of } from './basics.js';

// A head rounded over from `from` up: two arcs that meet in a point (p over 1), or one.
const arch = (from, p = 1, half = 1, n = 9) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [half * (p > 1 ? 1 - t ** p * (0.72 + 0.28 * t) : Math.sqrt(Math.max(0, 1 - t * t))), from + (1 - from) * t]; });
// Gravestone heads, by name: half the breadth (of 1) at each height (of 1), from the foot up.
export const HEADS = {
  gothic: [[1, 0], ...arch(0.52, 2.3)], round: [[1, 0], ...arch(0.74)], flat: [[1, 0], [1, 0.97], [0.97, 1]], slab: [[1, 0], [1, 0.84], [0.9, 0.93], [0.55, 0.99], [0.2, 1]], low: [[1, 0], [1, 0.8], [0.93, 0.92], [0.6, 0.98], [0.2, 1]],
  peak: [[1, 0], [1, 0.72], [0.93, 0.79], [0.55, 0.91], [0.2, 0.98], [0, 1]], shoulder: [[1, 0], [1, 0.76], [0.94, 0.8], [0.84, 0.8], ...arch(0.82, 1, 0.82, 7)], wavy: [[1, 0], [1, 0.86], [0.8, 0.95], [0.5, 0.94], [0.25, 1]],
  step: [[1, 0], [1, 0.56], [0.88, 0.58], [0.88, 0.63], [0.76, 0.65], [0.76, 0.7], [0.62, 0.72], [0.62, 0.76], ...arch(0.77, 1.5, 0.52, 6)], ears: [[0.86, 0], [0.86, 0.44], [1, 0.47], [1, 0.56], [0.9, 0.58], ...arch(0.58, 2.7, 0.88)],
  trefoil: [[0.86, 0], [0.8, 0.5], [0.62, 0.58], [0.4, 0.64], [0.4, 0.68], [0.62, 0.7], [0.78, 0.755], [0.78, 0.8], [0.62, 0.85], [0.38, 0.865], [0.4, 0.9], [0.34, 0.96], [0.2, 0.99], [0, 1]], // a white cross of three lobes grown out of its shoulders (P1117)
  wheel: [[1, 0], [1, 0.5], [0.9, 0.58], [0.66, 0.64], [0.56, 0.68], [0.6, 0.71], [0.86, 0.745], [0.96, 0.8], [0.94, 0.86], [0.66, 0.9], [0.42, 0.91], [0.42, 0.96], [0.28, 0.99], [0, 1]], // the same, rounder and heavier (P393)
  gable: [[1, 0], [1, 0.03], [0.9, 0.05], [0.9, 0.66], [1, 0.67], [1, 0.72], [0.9, 0.73], [0.16, 0.9], [0.06, 0.91], [0.06, 0.93], [0.22, 0.935], [0.22, 0.955], [0.06, 0.96], [0.06, 1]], // little buttresses, a steep gable, a cross on it (P1117)
  ornate: [[1, 0], [1, 0.16], [0.97, 0.27], [0.88, 0.36], [0.74, 0.41], [0.66, 0.45], [0.66, 0.5], ...arch(0.52, 2.2, 0.62, 8)],
};
// Gravestones' colours: g grey, p pale, l green with lichen, d dark, b blue-grey, t near black, w white marble, k blackened slate green, r purple-grey, y red-brown, s the pale blue slab, o gold all over with lichen.
export const STONE = { g: [0x85888a, 0x777b7c, 0x939693], p: [0xaaa9a0, 0x9d9d94, 0xb5b3a8], l: [0x77765f, 0x8a8872, 0x66664f], d: [0x55564b, 0x474940, 0x63645a], b: [0x757a78, 0x676c6a, 0x828683], t: [0x3d4244, 0x454a4b, 0x363b3d], w: [0xc9c8be, 0xb9b8ad, 0xd8d6cc], k: [0x3f4845, 0x363f3c, 0x4b5450], r: [0x6f686a, 0x625b5e, 0x7f7777], y: [0x7d6a62, 0x6b5a54, 0x8f7b70], s: [0x8c98a2, 0x7e8a95, 0x9ba6ad], o: [0xa58a45, 0x8f7c48, 0xb89a50] };
for (const k of Object.keys(STONE)) STONE[k] = STONE[k].map(lin);

// A gravestone facing +u: [u, o, foot, broad, high, head (HEADS), stone (STONE), how far its top leans along o for each metre]. Worn blotches, a raised edge on the better ones, and its lettering only as marks no one can read: names are left off. i: its number, for its luck.
export function headstone(m, f, [u, o, y, w, h, head, tone, lean = 0], i) {
  const near = m.level > 2, mid = m.level > 0.5, set = STONE[tone], line = HEADS[near || !['ears', 'step', 'ornate', 'trefoil', 'wheel', 'gable'].includes(head) ? head : 'gothic'], q = (k) => chance(i * 7.3 + k * 3.1), T = (w < 0.62 ? 0.085 : 0.115) * (head === 'low' ? 1.9 : 1), back = 0.05 * (q(1) - 0.4), foot = y - 0.25, round = head === 'gothic' || head === 'ears' || head === 'step' || head === 'ornate';
  const P = (a, b, s) => { const t = b * h; return [u + s * T / 2 - back * t, o + (a * w) / 2 + lean * t, y + t - 0.02 * a * q(2)]; }, half = (t) => { for (let k = 1; k < line.length; k++) if (t <= line[k][1] + 1e-6) { const [a, p] = line[k - 1], [b, r] = line[k]; return r - p < 1e-5 ? b : a + ((b - a) * (t - p)) / (r - p); } return line.at(-1)[0]; };
  const flat = (k) => ({ layer: LAYER.concrete, color: set[0].map((v) => v * k) });
  const shape = near ? line : mid ? line.filter((_, k) => k < 2 || k === line.length - 1 || k % 3 === 0) : [[1, 0], [1, 0.72], [line.at(-1)[0] * 0.7 + 0.2, 1]], ring = [[1, -0.25 / h], ...shape.slice(1).map((p) => p), ...shape.slice(1).reverse().map(([a, b]) => [-a, b]), [-1, -0.25 / h]];
  if (!near) { for (const s of [1, -1]) m.flat(f, ring.map(([a, b]) => P(a, b, s)), [s, 0, 0], flat(0.97)); if (mid) for (let k = 1; k < ring.length; k++) { const [a, b] = ring[k - 1], [c, d] = ring[k]; if (Math.hypot(a - c, b - d) > 0.03) m.flat(f, [P(a, b, 1), P(c, d, 1), P(c, d, -1), P(a, b, -1)], [0, d - b, a - c + 0.01], flat(1.1)); } return; }
  // both faces in small pieces, each its own shade: paler or greener in blotches, darker along the foot and where the rain runs off the head
  const spot = (a, b, s) => { const x = a * w * 3 + i * 5.3, z = b * h * 6 + s * 9, n = 0.5 + 0.25 * Math.sin(x * 2.1 + z * 1.3) + 0.25 * Math.sin(z * 2.7 - x * 3.3 + i), n2 = chance(Math.round(x * 9) * 1.7 + Math.round(z * 9) * 3.9), c = set[1].map((v, k) => v + (set[2][k] - v) * (0.65 * n + 0.35 * n2)), edge = Math.abs(a) > half(b) * 0.88 || b > 0.94 ? 0.86 : 1, damp = b < 0.12 ? 0.75 + b * 2 : 1; return c.map((v) => Math.min(255, v * edge * damp * (0.94 + 0.12 * n2))); };
  const ys = [...new Set([-0.25 / h, ...line.slice(1).map((p) => p[1]), ...Array.from({ length: Math.ceil(h / 0.075) }, (_, k) => (k * 0.075) / h)])].sort((a, b) => a - b).filter((v, k, l) => !k || v - l[k - 1] > 1e-4), C = 8;
  for (const s of [1, -1]) { const pos = [], nor = [], col = [], uv = [], tri = [], [e0, , e1] = [f.t[0] * s, 0, f.t[1] * s];
    for (let r = 1; r < ys.length; r++) { const a = ys[r - 1], b = ys[r], ha = half(a + 1e-5), hb = half(b - 1e-5); for (let c = 0; c <= C; c++) for (const [t, hw] of [[a, ha], [b, hb]]) { const x = ((c / C) * 2 - 1) * hw; pos.push(f.at(...P(x, t, s))); nor.push([e0, 0, e1]); col.push(spot(x, Math.max(0, t), s)); uv.push([x * w * 0.9 + i, t * h * 0.9]); if (c && t === b) { const d = pos.length - 1; if (s > 0) tri.push(d - 3, d - 1, d - 2, d - 2, d - 1, d); else tri.push(d - 3, d - 2, d - 1, d - 2, d, d - 1); } } }
    const A = pos[tri[0]], B = pos[tri[1]], D = pos[tri[2]], v = B.map((x, k) => x - A[k]), z = D.map((x, k) => x - A[k]), up = (v[1] * z[2] - v[2] * z[1]) * e0 + (v[0] * z[1] - v[1] * z[0]) * e1; if (up < 0) for (let k = 0; k < tri.length; k += 3) [tri[k + 1], tri[k + 2]] = [tri[k + 2], tri[k + 1]];
    m.mesh.patch(pos, nor, col, uv, tri, LAYER.concrete); }
  for (let k = 1; k < ring.length; k++) { const [a, b] = ring[k - 1], [c, d] = ring[k]; m.flat(f, [P(a, b, 1), P(c, d, 1), P(c, d, -1), P(a, b, -1)], [0, (d - b) * h, ((a - c) * w) / 2 + 1e-4], flat(1.02)); }
  // a raised edge round the better ones, a small carving in the head, and the lines of writing as marks no one can read
  const over = (pts, k, e = 0.006) => m.flat(f, pts.map(([a, b]) => { const p = P(-a, b, 1); return [p[0] + e, p[1], p[2]]; }), [1, 0, 0], k); if (tone === 'd' && i % 2 || head === 'cross') return;
  if (round && tone !== 'd') { const r = 0.84, lo = 0.1, pts = line.filter((p) => p[1] >= 0.5), rim = [[1, lo], ...pts.map((p) => p)], light = flat(1.16), dark = flat(0.62); for (const s of [-1, 1]) for (let k = 1; k < rim.length; k++) { const [a, b] = rim[k - 1], [c, d] = rim[k], cb = (v) => v - (v > 0.7 ? 0.06 * (v - 0.7) / 0.3 : 0); over([[s * a * 0.99, b], [s * c * 0.99, d], [s * c * r, cb(d)], [s * a * r, cb(b)]], light, 0.014); over([[s * a * r, cb(b)], [s * c * r, cb(d)], [s * c * (r - 0.05), cb(d) - 0.004], [s * a * (r - 0.05), cb(b) - 0.004]], dark, 0.004); }
    for (let k = 0; k < 7; k++) { const a = k * 0.9, x = 0.13 * Math.cos(a), b = 0.765 + (0.045 * Math.sin(a) * w) / h * 1.4, d = 0.07; over([[x - d, b - 0.012], [x, b - 0.022], [x + d, b], [x, b + 0.024]], flat(k % 2 ? 1.22 : 1.08), 0.008 + 0.002 * k); } }
  const pale = tone === 't', ink = { layer: LAYER.concrete, color: pale ? lin(0xb9bcb8) : set[0].map((v) => v * 0.42) }, top = head === 'flat' || head === 'low' || head === 'slab' ? 0.8 : round ? 0.6 : 0.72, size = 0.032, step = (size * 1.75) / h; let n = 0;
  for (let b = top; b > (h > 0.9 ? 0.26 : 0.3) && n < 9; b -= step, n++) { const hw = Math.min(half(b), 0.86) * (0.35 + 0.42 * chance(i * 3.3 + n * 5.9)), big = n % 3 === 1 ? 1.3 : 0.9, cw = (0.021 * big * 2) / w; for (let x = -hw, k = 0; x < hw; x += cw, k++) { const c = chance(k * 3.7 + n * 11.3 + i); if (c < 0.16) continue; const th = (0.0065 * 2) / w, tall = (size * big) / h / 2, k2 = Math.floor(c * 50) % 4; over([[x, b - tall], [x + th, b - tall], [x + th, b + tall], [x, b + tall]], ink); if (k2) over([[x, b + (k2 - 2) * tall * 0.85 - 0.003], [x + cw * 0.62, b + (k2 - 2) * tall * 0.85 - 0.003], [x + cw * 0.62, b + (k2 - 2) * tall * 0.85 + 0.003], [x, b + (k2 - 2) * tall * 0.85 + 0.003]], ink); if (k2 === 2) over([[x + cw * 0.5, b - tall], [x + cw * 0.5 + th, b - tall], [x + cw * 0.5 + th, b + tall], [x + cw * 0.5, b + tall]], ink); } }
}
// A stone cross on a plinth whose arms are broken short (P143)
export function brokenCross(m, f, [u, o, y, , h]) {
  const S = (k) => ({ layer: LAYER.concrete, color: STONE.l[k] }), B = (a, b, c, d, k, e) => block(m, f, u - a / 2, u + a / 2, o - b / 2 + (e ?? 0), o + b / 2 + (e ?? 0), y + c, y + d, S(k), { c: 0.015 });
  if (m.level < 2) { m.box(f, u - 0.2, u + 0.2, o - 0.25, o + 0.25, y - 0.2, y + 0.3, S(0)); m.box(f, u - 0.08, u + 0.08, o - 0.1, o + 0.1, y + 0.3, y + h, S(1)); return; } B(0.62, 0.73, -0.25, 0.2, 0); B(0.4, 0.48, 0.2, 0.37, 1); B(0.15, 0.2, 0.37, h - 0.34, 1); B(0.16, 0.36, h - 0.34, h - 0.12, 0, 0.02); B(0.15, 0.2, h - 0.12, h, 1);
}

// A plain stone cross on three steps, its face to +u (P1117). y: the ground; high: all told, steps and all.
export function steppedCross(m, f, u, o, y, high, look = { layer: LAYER.concrete, color: STONE.w[0] }, wide = 0.42) {
  const B = (d, w, a, b) => (m.level > 2 ? block(m, f, u - d / 2, u + d / 2, o - w / 2, o + w / 2, y + a, y + b, look, { c: 0.008, back: true }) : m.box(f, u - d / 2, u + d / 2, o - w / 2, o + w / 2, y + a, y + b, look, { back: true })), top = high, arm = high - 0.2;
  if (m.level > 1) { B(0.62, 0.76, -0.25, 0.13); B(0.47, 0.6, 0.13, 0.28); B(0.33, 0.44, 0.28, 0.44); } else B(0.5, 0.6, -0.25, 0.4);
  B(0.1, 0.13, 0.4, top); B(0.1, wide, arm - 0.065, arm + 0.065);
}

// Kerb stones round a grave or a plot, along a line of [u, o, top] in f: squared blocks of uneven length, butted, each its own shade (P1117). wide, deep: across, and how far down they go; posts: a stump at every place of the line, `posts` high.
export function graveKerb(m, f, line, { wide = 0.16, deep = 0.3, long = 0.7, tones = [0x8f8d84, 0x9f9c91, 0x7f7d74, 0xb0ada2], posts = 0, seed = 1 } = {}) {
  const T = tones.map(lin), put = (A, B, t0, t1, k) => { // one block from A to B along the line
    const d = [B[0] - A[0], B[1] - A[1]], l = Math.hypot(...d) || 1, e = [d[0] / l, d[1] / l], w = wide / 2, n = [-e[1] * w, e[0] * w], c = T[Math.floor(chance(k * 3.3) * T.length)].map((v) => v * (0.9 + 0.2 * chance(k * 1.7))), look = { layer: LAYER.concrete, color: c }, r = m.level > 2 ? 0.02 : 0;
    const q = (s, h) => [[A[0] + n[0] * s, A[1] + n[1] * s, t0 - h], [B[0] + n[0] * s, B[1] + n[1] * s, t1 - h]], [a, b] = q(1, r), [p, z] = q(-1, r), [ai, bi] = q(1 - r * 2 / wide, 0), [pi, zi] = q(-1 + r * 2 / wide, 0), lo = (v) => [v[0], v[1], v[2] - deep];
    m.flat(f, [ai, bi, zi, pi], [0, 0, 1], look); for (const [x, y, X, Y, s] of [[a, b, ai, bi, 1], [p, z, pi, zi, -1]]) { m.flat(f, [lo(x), lo(y), y, x], [n[0] * s, n[1] * s, 0], look); if (r) m.flat(f, [x, y, Y, X], [n[0] * s, n[1] * s, wide / 2], look); }
    for (const [x, y, s] of [[a, p, -1], [b, z, 1]]) m.flat(f, [lo(x), lo(y), y, x], [e[0] * s, e[1] * s, 0], look);
  };
  for (let i = 1; i < line.length; i++) { const [A, B] = [line[i - 1], line[i]], l = Math.hypot(B[0] - A[0], B[1] - A[1]), n = m.level > 1 ? Math.max(1, Math.round(l / long)) : 1; let a = 0; for (let k = 0; k < n; k++) { const b = k === n - 1 ? 1 : (k + 1 + 0.4 * (chance(seed + i * 7 + k * 3) - 0.5)) / n, g = m.level > 2 ? 0.006 / l : 0, at = (t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t], h = m.level > 2 ? 0.025 * (chance(seed + i * 5 + k) - 0.5) : 0; put(at(a + g), at(b - g), A[2] + (B[2] - A[2]) * a + h, A[2] + (B[2] - A[2]) * b + h, seed + i * 11 + k); a = b; } }
  if (posts && m.level > 1) line.forEach(([u, o, y], i) => { const at = [u - 0.1, u + 0.1, o - 0.1, o + 0.1, y - deep, y + posts, { layer: LAYER.concrete, color: T[(i + 2) % T.length] }]; if (m.level > 2) block(m, f, ...at, { c: 0.03, back: true }); else m.box(f, ...at, { back: true }); });
}

// Cast iron posts with pointed heads and a chain hung between them, round a grave (P1117): places [u, o, ground]. high: of a post; closed: the chain comes back to the first.
export function chainPosts(m, f, places, { high = 0.62, look = gloss(0x6e7575, 'grey'), chain = gloss(0xa9adab, 'grey'), closed = false, sag = 0.16 } = {}) {
  if (m.level < 2) return; const near = m.level > 2, sides = near ? 8 : 4;
  for (const [u, o, y] of places) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides, rings: near ? [[0.055, y - 0.2], [0.055, y + 0.1], [0.042, y + 0.12], [0.036, y + high - 0.2], [0.052, y + high - 0.18], [0.052, y + high - 0.14], [0.03, y + high - 0.12], [0.05, y + high - 0.08], [0.001, y + high]] : [[0.045, y - 0.1], [0.045, y + high - 0.1], [0.001, y + high]], ...look }); }
  for (let i = closed ? 0 : 1; i < places.length; i++) { const A = places[(i + places.length - 1) % places.length], B = places[i], l = Math.hypot(B[0] - A[0], B[1] - A[1]), n = near ? Math.max(4, Math.round(l / 0.055)) : 4, p = (t) => f.at(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t + high - 0.16 - sag * 4 * t * (1 - t)); for (let k = 0; k < n; k++) m.mesh.bar(p(k / n), p((k + (near ? 0.86 : 1)) / n), near ? (k % 2 ? 0.013 : 0.008) : 0.008, chain, near ? 5 : 3); }
}

// A bell hung from an iron bar between two piers (P1117): its middle at u, o, its bar at y, the bar running along o from o0 to o1. wide: across its mouth.
export function hungBell(m, f, u, o, y, [o0, o1], wide = 0.42, look = gloss(0x2c3230, 'black'), iron = gloss(0x2a2724, 'black')) {
  const r = wide / 2, near = m.level > 2, [x, , z] = f.at(u, o, 0), t = y - 0.07, h = wide * 0.92; if (m.level > 0.5) m.mesh.bar(f.at(u, o0, y), f.at(u, o1, y), 0.02, iron, near ? 7 : 3);
  m.mesh.lathe({ x, z, sides: near ? 24 : m.level > 1 ? 10 : 5, rings: near ? [[0.02, t - h], [r * 0.95, t - h], [r, t - h], [r * 0.97, t - h + 0.03], [r * 0.76, t - h * 0.78], [r * 0.64, t - h * 0.5], [r * 0.6, t - h * 0.22], [r * 0.48, t - h * 0.1], [r * 0.2, t - h * 0.04], [0, t - h * 0.03]] : [[0.01, t - h], [r, t - h], [r * 0.64, t - h * 0.5], [r * 0.5, t - h * 0.1], [0, t]], ...look });
  if (near) { m.mesh.bar([x, t - h * 0.1, z], [x, y + 0.02, z], 0.03, iron, 6); m.mesh.bar(f.at(u, o - 0.1, y - 0.02), f.at(u, o + 0.1, y - 0.02), 0.032, iron, 7); m.mesh.bar([x, t - h * 0.5, z], [x, t - h - 0.03, z], 0.018, iron, 6); }
}

// A granite obelisk over a grave, its middle at u, o (P1156): steps [half its width, height, ...] from the foot up, each a ring of its four sides, so that [0.43, 0], [0.39, 0.85], [0.26, 0.94] is a plinth leaning in to a slope; the last ring runs up to a point `cap` over it.
// y: its foot; tones: the granite's two shades; lichen: [from what height, colour, colour], a crust that stands out from the stone and breaks off in a ragged line, none if null; spots: how much of the rest is flecked pale, and as much dark, 0 to 0.5; lines: [which side: 1 is +o, -1 is -o, lowest, highest, how wide, how many lines] of lettering, cut as marks that no one can read; grain: how fine its flecks are close to, in metres, coarser for one that is not walked up to.
export function obelisk(m, f, u, o, y, steps, { cap = 0.13, tones = [0x9a9a97, 0x85868a], lichen = null, spots = 0, lines = [], grain = 0.032, seed = 1 } = {}) {
  const near = m.level > 2, cell = near ? grain : m.level > 1 ? 0.2 : 9, T = tones.map(lin), L = lichen && lichen.slice(1).map(lin), [half, high] = steps.at(-1), rings = [...steps, [0, high + cap]], c = lin(tones[0]);
  const sides = [[0, 1], [1, 0], [0, -1], [-1, 0]], grown = (h, s, k) => (lichen ? h - lichen[0] + (near ? 0.03 * Math.sin(s * 2.1 + k * 0.9 + seed) + 0.05 * (chance(k * 5.3 + s) - 0.5) : 0) : -1);
  if (m.level < 1) { for (let i = 1; i < steps.length; i++) { const [a, p] = steps[i - 1], [b, q] = steps[i], w = (a + b) / 2; if (q - p > 0.15) m.box(f, u - w, u + w, o - w, o + w, y + p, y + q + (i === steps.length - 1 ? cap * 0.6 : 0), { layer: LAYER.concrete, color: c }); } return; }
  sides.forEach(([su, so], s) => { const at = (x, w, h) => f.at(u + su * w + so * x * w, o + so * w - su * x * w, y + h), out = [f.t[0] * su + f.n[0] * so, f.t[1] * su + f.n[1] * so];
    for (let i = 1; i < rings.length; i++) { const [a, p] = rings[i - 1], [b, q] = rings[i], rows = Math.max(1, Math.round((q - p) / cell)), cols = Math.max(1, Math.round((a + b) / cell)), e = Math.hypot(a - b, q - p), ny = (a - b) / e, pos = [], nor = [], col = [], uv = [], tri = [];
      for (let r = 0; r <= rows; r++) for (let k = 0; k <= cols; k++) { const t = r / rows, x = (k / cols) * 2 - 1, h = p + (q - p) * t, g = grown(h, s, k), on = g > 0 ? 0.006 + 0.022 * chance(r * 269.5 + k * 183.3 + s + seed) : 0, n = chance(r * 127.1 + k * 311.7 + s * 74.7 + i * 11.3 + seed), w = a + (b - a) * t + on;
        pos.push(at(x, w, h)); nor.push([out[0] * (q - p) / e, ny, out[1] * (q - p) / e]); uv.push([(x * w + s * 0.7) * 4, h * 4]);
        col.push(g > 0 ? L[0].map((v, j) => (v + (L[1][j] - v) * n) * (0.55 + 0.75 * chance(k * 419.2 + r * 371.9))) : T[0].map((v, j) => (v + (T[1][j] - v) * n) * (near && n < spots ? 1.22 : near && n > 1 - spots ? 0.7 : 1) * (Math.abs(x) > 0.94 && near ? 1.07 : 1)));
        if (r && k) { const d = pos.length - 1, l = d - 1, up = d - cols - 1, ul = up - 1; tri.push(ul, up, d, ul, d, l); } }
      const [A, B, D] = [pos[tri[0]], pos[tri[1]], pos[tri[2]]], v = B.map((x, k) => x - A[k]), z = D.map((x, k) => x - A[k]); if ((v[1] * z[2] - v[2] * z[1]) * out[0] + (v[0] * z[1] - v[1] * z[0]) * out[1] + (v[2] * z[0] - v[0] * z[2]) * ny < 0) for (let k = 0; k < tri.length; k += 3) [tri[k + 1], tri[k + 2]] = [tri[k + 2], tri[k + 1]];
      m.mesh.patch(pos, nor, col, uv, tri, LAYER.concrete); } });
  if (near) for (const [side, lo, hi, wide, n] of lines) for (let i = 0; i < n; i++) { const h = hi - ((hi - lo) * (i + 0.5)) / n, k = Math.max(1, steps.findIndex((s) => s[1] > h)), [a, p] = steps[k - 1], [b, q] = steps[k], w = (v) => a + ((b - a) * (v - p)) / (q - p) + 0.002, size = ((hi - lo) / n) * 0.5, ink = { layer: LAYER.concrete, color: lin(0x3c3b39) }, L0 = wide * (0.55 + 0.45 * chance(i * 3.1 + seed)) / 2;
    for (let x = -L0, j = 0; x < L0; x += size * 0.95, j++) { const r = chance(j * 3.7 + i * 7.9 + seed); if (r < 0.15) continue; const bar = (x0, x1, h0, h1) => m.flat(f, [[x0, h0], [x1, h0], [x1, h1], [x0, h1]].map(([d, g]) => [u + d * side, o + side * w(h + g), y + h + g]), [0, side, 0.05], ink), t = size * 0.16; bar(x, x + t, 0, size); if (r > 0.3) bar(x + size * 0.5, x + size * 0.5 + t, r > 0.7 ? size * 0.5 : 0, size); if (r > 0.45) bar(x, x + size * 0.58, r > 0.75 ? 0 : size - t, r > 0.75 ? t : size); } }
}
