// What is underfoot: paving, flags, brick.
import LETTERS from '../made/letters.gen.js';
import { boulder, chance, block, timber } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { edged, inside, of, gloss, tint } from './basics.js';
import { granite } from '../recipes.js';
import { LICHENS, hewn, laid, noise } from '../hewn.js';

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

const BUFF_BRICKS = [0xb9a684, 0xae9a78, 0xc4b28f, 0xa6906f, 0xb7a07c].map((h) => of('concrete', h));
// What is left of a tile, [[u, o], ...], inside a ring that turns no corner inwards.
function clipper(ring) {
  const area = ring.reduce((t, [a, b], i) => { const [c, d] = ring[(i + 1) % ring.length]; return t + a * d - b * c; }, 0), R = area > 0 ? ring : [...ring].reverse();
  return (p) => { for (let i = 0; i < R.length && p.length; i++) { const [a, b] = R[i], [c, d] = R[(i + 1) % R.length], side = ([u, o]) => (c - a) * (o - b) - (d - b) * (u - a), q = []; for (let j = 0; j < p.length; j++) { const A = p[j], B = p[(j + 1) % p.length], s = side(A), t = side(B); if (s >= 0) q.push(A); if (s * t < 0) q.push([A[0] + ((B[0] - A[0]) * s) / (s - t), A[1] + ((B[1] - A[1]) * s) / (s - t)]); } p = q; } return p; };
}
// Brick paving laid in a herringbone inside a ring of [u, o] that turns no corner inwards: one bed with each brick by itself close to. size: [long, wide] of a brick; turn: which way the pattern runs. y: its height, or (u, o) => its height, for a drive that climbs; from: [u, o] the pattern is measured from, one for all the rings of one drive, so that it runs on from each to the next.
export function herringboneRing(m, f, ring, y, { size: [L, W] = [0.21, 0.105], turn = Math.PI / 4, tones = BUFF_BRICKS, bed = of('concrete', 0x7f725c), seed = 1, from } = {}) {
  const up = typeof y === 'function' ? y : () => y; m.flat(f, ring.map(([u, o]) => [u, o, up(u, o) - (m.level > 2 ? (up === y ? 0.12 : 0.012) : 0)]), [0, 0, 1], m.level > 2 ? bed : tones[0]); if (m.level < 3) return;
  const clip = clipper(ring);
  const c = Math.cos(turn), s = Math.sin(turn), us = ring.map((p) => p[0]), os = ring.map((p) => p[1]), mid = from ?? [(Math.min(...us) + Math.max(...us)) / 2, (Math.min(...os) + Math.max(...os)) / 2], e = 0.004, turned = ring.map(([u, o]) => [((u - mid[0]) * c + (o - mid[1]) * s) / W, ((o - mid[1]) * c - (u - mid[0]) * s) / W]), [[i0, i1], [j0, j1]] = [0, 1].map((k) => [Math.floor(Math.min(...turned.map((p) => p[k]))) - 2, Math.ceil(Math.max(...turned.map((p) => p[k]))) + 1]);
  // each step of the stair is one brick lying and one standing, and a stair every two bricks' length
  for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const k = (((i - j) % 4) + 4) % 4; if (k !== 0 && k !== 3) continue; const a = i * W, b = j * W, [w, h] = k === 0 ? [L, W] : [W, L]; const P = clip([[a + e, b + e], [a + w - e, b + e], [a + w - e, b + h - e], [a + e, b + h - e]].map(([p, q]) => [mid[0] + p * c - q * s, mid[1] + p * s + q * c])); if (P.length > 2) m.flat(f, P.map(([u, o]) => [u, o, up(u, o)]), [0, 0, 1], tint(tones[Math.floor(chance(seed + i * 3.1 + j * 7.7) * tones.length)], i * 1.3 + j * 5.9 + seed, 0.16)); }
}

const QUARRY = [0x944b3b, 0x904838, 0x984f3e, 0x8d4536, 0x964d3d].map((h) => of('concrete', h));
// Oblong quarry tiles laid in straight rows with broken joints inside a ring of [u, o] that turns no corner inwards (the yard of the white house on the hill at Porthmellon, P1154): one bed, and close to each tile by itself. size: [along its row, across]; turn: which way the rows run, 0 along u. y: the height, or (u, o) => the height; from: the place the rows are measured from, one for all the rings of one yard.
export function tileRows(m, f, ring, y, { size: [L, W] = [0.3, 0.15], turn = Math.PI / 2, tones = QUARRY, bed = of('concrete', 0x8f6a58), joint = 0.008, from = ring[0], seed = 1 } = {}) {
  const up = typeof y === 'function' ? y : () => y, near = m.level > 2, clip = clipper(ring), us = ring.map((p) => p[0]), os = ring.map((p) => p[1]), step = up === y ? 0.7 : 99;
  for (let a = Math.min(...us); a < Math.max(...us); a += step) for (let b = Math.min(...os); b < Math.max(...os); b += step) { const q = clip([[a, b], [a + step, b], [a + step, b + step], [a, b + step]]); if (q.length > 2) m.flat(f, q.map(([u, o]) => [u, o, up(u, o) - (near ? 0.007 : 0)]), [0, 0, 1], near ? bed : tones[0]); } if (!near) return; // in pieces where the ground bends
  const c = Math.cos(turn), s = Math.sin(turn), P = ring.map(([u, o]) => [(u - from[0]) * c + (o - from[1]) * s, (o - from[1]) * c - (u - from[0]) * s]), lo = (k, l) => Math.floor(Math.min(...P.map((p) => p[k])) / l) - 1, hi = (k, l) => Math.ceil(Math.max(...P.map((p) => p[k])) / l) + 1, e = joint / 2;
  for (let j = lo(1, W); j <= hi(1, W); j++) for (let i = lo(0, L); i <= hi(0, L); i++) { const a = (i + 0.5 * (j & 1)) * L, b = j * W, q = clip([[a + e, b + e], [a + L - e, b + e], [a + L - e, b + W - e], [a + e, b + W - e]].map(([p, v]) => [from[0] + p * c - v * s, from[1] + p * s + v * c])); if (q.length > 2) m.flat(f, q.map(([u, o]) => [u, o, up(u, o)]), [0, 0, 1], tint(tones[Math.floor(chance(seed + i * 3.1 + j * 7.7) * tones.length)], i * 1.3 + j * 5.9 + seed, 0.07)); }
}

const IRON = of('render', 0x5d5a55);
// An iron cover over a drain in a lane, its plate cast in small squares. l by w, its middle at u, o.
export function drainCover(m, f, u, o, y, l = 0.62, w = 0.46) {
  if (m.level < 2) return; m.flat(f, [[u - l / 2 - 0.03, o - w / 2 - 0.03, y], [u + l / 2 + 0.03, o - w / 2 - 0.03, y], [u + l / 2 + 0.03, o + w / 2 + 0.03, y], [u - l / 2 - 0.03, o + w / 2 + 0.03, y]], [0, 0, 1], of('concrete', 0x8f8b82)); m.flat(f, [[u - l / 2, o - w / 2, y + 0.003], [u + l / 2, o - w / 2, y + 0.003], [u + l / 2, o + w / 2, y + 0.003], [u - l / 2, o + w / 2, y + 0.003]], [0, 0, 1], of('render', 0x3a3835)); if (m.level < 3) return;
  const n = Math.round(l / 0.065), k = Math.round(w / 0.065); for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const a = u - l / 2 + ((i + 0.16) * l) / n, b = o - w / 2 + ((j + 0.16) * w) / k, p = (0.68 * l) / n, q = (0.68 * w) / k; m.flat(f, [[a, b, y + 0.009], [a + p, b, y + 0.009], [a + p, b + q, y + 0.009], [a, b + q, y + 0.009]], [0, 0, 1], IRON); }
}

// Gravel of a drive between two lines of [u, o] places, `near` and `far`, as many in each, over the `land` (u, o => height); close to, loose stones on it. big: how large the stones are; look: null for loose stones alone, where the ground itself is right.
export function gravel(m, f, near, far, land, { look = of('concrete', 0x7d746b), stones = [0x9a9186, 0x6a625a, 0xb0a79b, 0x857a6e, 0x58524c], many = 130, big = 1, seed = 1 } = {}) {
  const at = ([u, o], y = 0) => [u, o, land(u, o) + y], kinds = stones.map((h) => of('concrete', h));
  for (let i = 1; i < near.length; i++) {
    const [a, b, c, d] = [near[i - 1], near[i], far[i], far[i - 1]]; if (look) for (const t of [[a, b, c], [a, c, d]]) m.flat(f, t.map((p) => at(p)), [0, 0, 1], look); if (m.level < 3) continue;
    const n = Math.round(many * Math.abs((c[0] - a[0]) * (d[1] - b[1]) - (c[1] - a[1]) * (d[0] - b[0])) / 2);
    for (let k = 0; k < n; k++) { const q = (j) => chance(seed + i * 31 + k * 1.37 + j * 7.7), g = q(1), h = q(2), u = (a[0] + (b[0] - a[0]) * g) * (1 - h) + (d[0] + (c[0] - d[0]) * g) * h, o = (a[1] + (b[1] - a[1]) * g) * (1 - h) + (d[1] + (c[1] - d[1]) * g) * h, r = (0.008 + 0.014 * q(3) ** 2) * big, y = land(u, o), t = q(4) * 6.28, P = (w, e) => f.at(u + Math.cos(t + w) * r * e, o + Math.sin(t + w) * r * e, y + 0.002); m.mesh.blade([P(0, 1), P(1.5, 0.8), P(3.1, 1.1), P(4.6, 0.75)], [0.25 * Math.cos(t), 0.95, 0.25 * Math.sin(t)], kinds[k % kinds.length], [1, 0.9, 1.1, 1], true); }
  }
}

// Flagstones inside u0..u1, o0..o1, their tops at y: a bed, and close to each stone by itself; square: all of one size, in straight rows both ways. y: their height, a number or a sum of (u, o) where the ground falls away.
export function bigFlags(m, f, u0, u1, o0, o1, y, looks, { size = 0.6, deep = 0.5, seed = 1, square = false } = {}) {
  const Y = typeof y === 'function' ? y : () => y, near = m.level > 2, bed = near ? of('concrete', 0x5b554b) : looks[0], n = near ? Math.max(1, Math.round((u1 - u0) / 1.2)) : 2, dip = near ? 0.012 : 0;
  if (Y === y) { const at = (i) => u0 + ((u1 - u0) * i) / n, side = (a, b, way) => m.flat(f, [[...a, Y(...a) - deep], [...b, Y(...b) - deep], [...b, Y(...b) - dip], [...a, Y(...a) - dip]], way, bed);
    for (let i = 0; i < n; i++) { const a = at(i), b = at(i + 1); m.flat(f, [[a, o0], [b, o0], [b, o1], [a, o1]].map(([u, o]) => [u, o, Y(u, o) - dip]), [0, 0, 1], bed); side([a, o0], [b, o0], [0, -1, 0]); side([a, o1], [b, o1], [0, 1, 0]); }
    side([u0, o0], [u0, o1], [-1, 0, 0]); side([u1, o0], [u1, o1], [1, 0, 0]); } else m.box(f, u0, u1, o0, o1, y - deep, y - dip, bed, { back: true });
  if (!near) return;
  const rows = Math.max(1, Math.round((o1 - o0) / size)), d = (o1 - o0) / rows, r = (i, j) => { const v = Math.sin(i * 12.99 + j * 78.23 + seed) * 43758.5; return v - Math.floor(v); }, G = 0.006;
  for (let j = 0; j < rows; j++) for (let u = u0, i = 0; u < u1 - 0.01; i++) { const w = square ? size : size * (0.75 + 0.7 * r(i, j)), e = u1 - u - w < 0.25 ? u1 : u + w, a = o0 + j * d + G, b = a + d - 2 * G; m.flat(f, [[u + G, a], [e - G, a], [e - G, b], [u + G, b]].map(([p, q]) => [p, q, Y(p, q)]), [0, 0, 1], looks[Math.floor(r(j, i + 9) * looks.length)]); u = e; }
}

const box = edged(0.008);
const SLABS = [0x86693d, 0x8c7043, 0x7f6339, 0x8f754a, 0x836740].map((h) => of('concrete', h));
const BED_SQUARESLABS = of('concrete', 0x5f5138);
// Square slabs of 60 cm from u0 to u1 and o0 to o1, each its own shade, their tops at y.
export function squareSlabs(m, f, u0, u1, o0, o1, y, seed) {
  if (m.level < 1) return; box(m, f, u0, u1, o0, o1, y - 0.4, y - 0.012, m.level > 2 ? BED_SQUARESLABS : SLABS[0]); if (m.level < 3) return;
  const a = Math.round((u1 - u0) / 0.6), b = Math.round((o1 - o0) / 0.6), w = (u1 - u0) / a, d = (o1 - o0) / b; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const h = y + 0.005 * chance(seed + i * 3.1 + j * 5.7), u = u0 + i * w + 0.006, o = o0 + j * d + 0.006; m.flat(f, [[u, o, h], [u + w - 0.012, o, h], [u + w - 0.012, o + d - 0.012, h], [u, o + d - 0.012, h]], [0, 0, 1], SLABS[Math.floor(chance(seed + i * 7.3 + j * 2.9) * 5)]); }
}

const concrete = (hex) => ({ layer: LAYER.concrete, color: lin(hex) });
const BRICK = [0x5f4c45, 0x54433e, 0x66524a, 0x4d3f3b, 0x5f5049, 0x6c5a50].map(concrete);
const JOINT = concrete(0x453d38);
// Paving within `ring` at height y: one flat sheet, with the bricks over it close to. The sheet's strips run along u, each as wide as the ring is there. y may be (u, o) => a height, for a lane that climbs (P171); tones, joint: looks for the bricks and for what is between them; size: [along u, along o] of one, grain: into how many strips of their own shade each is split along o, for slabs cast like old timber (P1247, P1308).
export function brickYard(m, f, ring, y, bare = [], { tones = BRICK, joint = JOINT, size = [0.42, 0.21], grain = 0 } = {}) {
  const slope = typeof y === 'function', up = slope ? y : () => y, long = m.level < 2 ? 2.5 : 1;
  const os = ring.map((p) => p[1]), us = ring.map((p) => p[0]), O0 = Math.min(...os), O1 = Math.max(...os), near = m.level > 2, step = m.level < 2 ? 1.5 : 0.5, [L, D] = size;
  const spans = (o) => { const x = []; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, p] = ring[i], [b, q] = ring[j]; if (p > o !== q > o) x.push(a + ((b - a) * (o - p)) / (q - p)); } return x.sort((a, b) => a - b); };
  for (let o = O0; o < O1 - 0.01; o += step) { const e = Math.min(O1, o + step), x = spans((o + e) / 2), p = spans(o + 0.001), q = spans(e - 0.001), s = p.length === x.length && q.length === x.length; for (let i = 1; i < x.length; i += 2) { const P = s ? p : x, Q = s ? q : x, n = slope ? Math.max(1, Math.round((x[i] - x[i - 1]) / long)) : 1, at = (R, k) => R[i - 1] + ((R[i] - R[i - 1]) * k) / n; for (let k = 0; k < n; k++) m.flat(f, [[at(P, k), o], [at(P, k + 1), o], [at(Q, k + 1), e], [at(Q, k), e]].map(([u, v]) => [u, v, up(u, v)]), [0, 0, 1], near ? joint : tones[0]); } }
  if (!near) return;
  const U0 = Math.min(...us), U1 = Math.max(...us); for (let j = 0, o = O0; o < O1; j++, o += D) { const x = spans(o + D / 2), lo = spans(o + 0.006), hi = spans(o + D - 0.006), same = lo.length === x.length && hi.length === x.length, cut = (e, k, v) => (same ? (k % 2 ? Math.min(e[k], v) : Math.max(e[k], v)) : v); for (let i = 0, u = U0 - (j % 2) * (L / 2); u < U1; i++, u += L) for (let k = 1; k < x.length; k += 2) { // two bricks to a piece, cut where the edge runs
    const l = u + 0.006, t = u + L - 0.006, a = Math.max(x[k - 1], l), b = Math.min(x[k], t), A = same ? [cut(lo, k - 1, l), cut(lo, k, t), cut(hi, k, t), cut(hi, k - 1, l)] : [a, b, b, a]; if (b - a < 0.03 || A[1] < A[0] || A[2] < A[3] || bare.some((r) => inside(r, (a + b) / 2, o + D / 2))) continue;
    const look = tones[Math.floor(chance(i * 7.3 + j * 3.9 + U0) * tones.length)], lift = slope ? 0.02 : 0.012, n = Math.max(1, grain), at = (t, e) => { const a = A[e] + (A[3 - e] - A[e]) * t; return [a, o + 0.006 + (D - 0.012) * t]; };
    for (let g = 0; g < n; g++) { const v = grain ? 0.8 + 0.34 * chance(i * 3.1 + j * 5.7 + g * 2.3) : 1; m.flat(f, [at(g / n, 0), at(g / n, 1), at((g + 1) / n, 1), at((g + 1) / n, 0)].map(([u, w]) => [u, w, up(u, w) + lift]), [0, 0, 1], grain ? { ...look, color: look.color.map((c) => c * v) } : look); }
  } }
}

const BRICKS = [0x86705c, 0x927c68, 0x7b6653, 0x998573].map((h) => of('concrete', h));
// A path of bricks that follows the ground along [u, o, height] places, its courses running across it.
export function brickPath(m, f, line, up, half = 0.35) {
  if (m.level < 2) return; for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]], A = f.at(a[0], a[1], 0), B = f.at(b[0], b[1], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(b[0] - a[0], b[1] - a[1]), y = (u) => up + a[2] + ((b[2] - a[2]) * u) / L;
    m.flat(g, [[-0.1, -half, y(0)], [L + 0.1, -half, y(L)], [L + 0.1, half, y(L)], [-0.1, half, y(0)]], [0, 0, 1], m.level > 2 ? of('concrete', 0x5f5348) : BRICKS[0]); if (m.level < 3) continue; const n = Math.round(L / 0.145), w = L / n;
    for (let j = 0; j < n; j++) for (let k = -1; k < 3; k++) { const c = -half + (k + (j % 2) / 2) * 0.235 + 0.006, p = Math.max(-half, c), q = Math.min(half, c + 0.223), u0 = j * w + 0.005, u1 = (j + 1) * w - 0.005, h = 0.008 + 0.005 * chance(j * 3.1 + k); if (q - p > 0.03) m.flat(g, [[u0, p, y(u0) + h], [u1, p, y(u1) + h], [u1, q, y(u1) + h], [u0, q, y(u0) + h]], [0, 0, 1], BRICKS[Math.floor(chance(j * 7.7 + k * 3.3 + i) * 4)]); }
  }
}

// Flags laid down a slope, a length at a time: line: [o, y] places.
export const flagPath = (m, f, u0, u1, line, seed) => { for (let i = 1; i < line.length; i++) flags(m, f, [[u0, line[i - 1][0]], [u1, line[i - 1][0]], [u1, line[i][0]], [u0, line[i][0]]], line[i - 1][1], seed + i); };

const BAY = [0x66635c, 0x5f5c55, 0x6c6860].map((h) => of('concrete', h)), WET = of('concrete', 0x4a4841), KERB = [0x6e6962, 0x65605a, 0x767069].map((h) => of('concrete', h));
// A street's pavement along a front from u0 to u1, out to `wide` (a number, or a sum of u where it narrows): grey concrete in long bays, darker along the wall where the rain runs, a granite kerb. y: its height at u, so that it climbs with the street; kerb: how far it stands over the road (0.01 where it is dropped for cars).
export function pavement(m, f, u0, u1, y, { wide = 1.15, kerb = 0.1, seed = 1, wet = true } = {}) {
  if (m.level < 1) return; const near = m.level > 2, out = typeof wide === 'function' ? wide : () => wide, n = Math.max(1, Math.round((u1 - u0) / 2.4)), at = (i, k) => u0 + ((u1 - u0) * i) / k, W = wet ? 0.22 : 0;
  for (let i = 0; i < n; i++) { const a = at(i, n), b = at(i + 1, n) - (near ? 0.012 : 0); m.flat(f, [[a, W, y(a)], [b, W, y(b)], [b, out(b), y(b) - 0.02], [a, out(a), y(a) - 0.02]], [0, 0, 1], BAY[Math.floor(chance(i + seed) * 3)]); }
  if (wet) m.flat(f, [[u0, 0, y(u0) + 0.01], [u1, 0, y(u1) + 0.01], [u1, W, y(u1)], [u0, W, y(u0)]], [0, 0, 1], WET);
  const k = m.level > 1 ? Math.round((u1 - u0) / 0.95) : 1; for (let i = 0; i < k; i++) { const a = at(i, k), b = at(i + 1, k) - 0.01; if (kerb > 0.05) block(m, f, a, b, 0, 0.14, -0.5, -0.015, KERB[i % 3], { c: 0.012, way: ([u, o, d]) => [u, out(u) + o, y(u) + d] }); else m.flat(f, [[a, wide, y(a) - 0.02], [b, wide, y(b) - 0.02], [b, wide + 0.2, y(b) - 0.09], [a, wide + 0.2, y(a) - 0.09]], [0, 0.1, 1], KERB[i % 3]); }
}

const ROADPAINT = of('concrete', 0xb9b4a4), LEVEL = new Frame(0, 0, 1, 0);
// Paint worn thin on a road, lifted a little off the tar: a line `wide` across through points [x, z, y]. Close to only, unless `afar`, as a runway's is.
export function roadLine(m, line, { wide = 0.1, look = ROADPAINT, up = 0.03, afar = false } = {}) {
  if (m.level < 2 && !afar) return; const way = (k) => { const a = line[Math.max(0, k - 1)], b = line[Math.min(line.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) * 2; return [(-(b[1] - a[1]) * wide) / l, ((b[0] - a[0]) * wide) / l]; }, at = (k, s) => { const [x, z, y] = line[k], [c, d] = way(k); return [x + s * c, z + s * d, y + up]; };
  for (let k = 1; k < line.length; k++) m.flat(LEVEL, [at(k - 1, -1), at(k, -1), at(k, 1), at(k - 1, 1)], [0, 0, 1], look);
}

// A word painted on a road for drivers to read: its name in lettering.py, its letters' feet along u = `foot` from o0 (its first letter) to o1, `high` long towards smaller u. y: the road's height at (u, o). Close to only, unless `afar`.
export function roadWord(m, f, name, { foot, o0, o1, high, y, look = ROADPAINT, up = 0.03, afar = false }) {
  if (m.level < 2 && !afar) return; const [w, t] = LETTERS[name];
  for (let i = 0; i < t.length; i += 6) m.flat(f, [0, 2, 4].map((k) => { const u = foot - (high * t[i + k + 1]) / 1000, o = o0 + ((o1 - o0) * t[i + k]) / w; return [u, o, y(u, o) + up]; }), [0, 0, 1], look);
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

const DARKBRICK = [0x655850, 0x6f5e55, 0x5b4f49, 0x776960, 0x6a6058].map((h) => of('concrete', h));
// A path of brick paving along places [u, o, y], `wide` across: each brick to itself close to, one ribbon from further off.
export function brickWalk(m, f, line, wide, tones = DARKBRICK) {
  const at = line.map((p, i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; return (t, up = 0) => [p[0] + n[0] * t, p[1] + n[1] * t, p[2] + up]; }), bed = of('concrete', 0x4f443c), h = wide / 2;
  for (let i = 1; i < line.length; i++) { const P = at[i - 1], Q = at[i], mix = (t, k, up) => P(t, up).map((v, j) => v + (Q(t, up)[j] - v) * k); m.flat(f, [P(-h), P(h), Q(h), Q(-h)], [0, 0, 1], m.level > 2 ? bed : tones[1]); for (const s of [-1, 1]) m.flat(f, [P(s * h), Q(s * h), Q(s * h, -0.3), P(s * h, -0.3)], [Q(s)[0] - Q(0)[0], Q(s)[1] - Q(0)[1], 0], bed); if (m.level < 3) continue;
    const L = Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]), n = Math.max(1, Math.round(L / 0.215)), c = Math.round(wide / 0.11), W = wide / c; for (let j = 0; j < n; j++) for (let k = 0; k < c; k++) { const a = -h + W * k + 0.004, b = a + W - 0.008, off = (k % 2) * 0.5, p = Math.max(0, (j - off) / n) + 0.004 / L, q = Math.min(1, (j + 1 - off) / n) - 0.004 / L; if (q > p) m.flat(f, [mix(a, p, 0.006), mix(b, p, 0.006), mix(b, q, 0.006), mix(a, q, 0.006)], [0, 0, 1], tones[Math.floor(chance(i * 31 + j * 3.3 + k * 7.7) * tones.length)]); } }
}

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

const PAVIOURS = [0x77716d, 0x6f6965, 0x7f7a75, 0x67615e, 0x7c7065, 0x726f6e, 0x827b74, 0x6d645c].map((c) => of('concrete', c));
// Small paving blocks laid in stretcher bond straight onto a deck or a road that is there already, its own colour showing in the joints (St Mary's Quay, P109, P228). tris: the surface as flat triangles of [x, y, z] in the world; f: u across the way, along each course, o along it;
// within: [u0, u1, o0, o1], the stretch to be laid; size: [long, wide] of a block; lift: how far above the deck; uneven: how unlike each other in length, 0 to 1. Close to only: from further off the deck's colour does it.
export function paviours(m, f, tris, { within: [A, B, C, D], size: [L, W] = [0.23, 0.115], gap = 0.012, lift = 0.012, looks = PAVIOURS, uneven = 0, seed = 1 } = {}) {
  if (m.level < 3) return; const end = (j, k) => k * L + (uneven ? uneven * L * (chance(seed + j * 5.3 + k * 2.9) - 0.5) : 0);
  const flat = tris.map((t) => t.map(([x, y, z]) => [(x - f.x) * f.t[0] + (z - f.z) * f.t[1], (x - f.x) * f.n[0] + (z - f.z) * f.n[1], y]));
  for (const t of flat) {
    const [a, b, c] = t, turn = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]), ring = turn > 0 ? [a, b, c] : [a, c, b], side = (i, u, o) => { const p = ring[i], q = ring[(i + 1) % 3]; return (q[0] - p[0]) * (o - p[1]) - (q[1] - p[1]) * (u - p[0]); }, d = Math.abs(turn), y = (u, o) => (ring[2][2] * side(0, u, o) + ring[0][2] * side(1, u, o) + ring[1][2] * side(2, u, o)) / d + lift;
    const o0 = Math.max(C, Math.min(a[1], b[1], c[1])), o1 = Math.min(D, Math.max(a[1], b[1], c[1])); if (o1 <= o0 || d < 0.01) continue;
    for (let j = Math.floor(o0 / W); j * W < o1; j++) {
      const P = Math.max(j * W + gap / 2, C), Q = Math.min((j + 1) * W - gap / 2, D), xs = [P, Q].flatMap((o) => ring.flatMap((p, i) => { const q = ring[(i + 1) % 3]; return p[1] > o !== q[1] > o ? [p[0] + ((q[0] - p[0]) * (o - p[1])) / (q[1] - p[1])] : []; })).concat(ring.filter((p) => p[1] > P && p[1] < Q).map((p) => p[0])); if (xs.length < 2 || Q <= P) continue;
      const u0 = Math.max(A, Math.min(...xs)), u1 = Math.min(B, Math.max(...xs)), shift = (j % 2 ? 0.5 : 0) * L;
      for (let k = Math.floor((u0 - shift) / L) - (uneven ? 1 : 0); k * L + shift < u1 + (uneven ? L : 0); k++) {
        const a0 = Math.max(A, end(j, k) + shift + gap / 2), b0 = Math.min(B, end(j, k + 1) + shift - gap / 2); let p = [[a0, P], [b0, P], [b0, Q], [a0, Q]]; if (p[1][0] <= p[0][0]) continue;
        if (p.some(([u, o]) => side(0, u, o) < 0 || side(1, u, o) < 0 || side(2, u, o) < 0)) for (let i = 0; i < 3 && p.length > 2; i++) p = p.flatMap((v, n) => { const w = p[(n + 1) % p.length], s = side(i, ...v), r = side(i, ...w), out = s >= 0 ? [v] : []; if (s >= 0 !== r >= 0) out.push([v[0] + ((w[0] - v[0]) * s) / (s - r), v[1] + ((w[1] - v[1]) * s) / (s - r)]); return out; });
        if (p.length < 3) continue; const look = looks[Math.floor(chance(seed + j * 7.31 + k * 3.17) * looks.length)], tone = 0.92 + 0.16 * chance(seed + j * 2.7 + k * 9.1); m.flat(f, p.map(([u, o]) => [u, o, y(u, o)]), [0, 0, 1], { ...look, color: look.color.map((v) => v * tone) });
      }
    }
  }
}

const DECKING = [0x8f857a, 0x847a70, 0x999085, 0x7b7268], UNDERDECK = of('boards', 0x3a3530);
// Decking inside a ring of [u, o] that turns no corner inwards along o: boards gone grey laid along u, a dark gap between each and the next, its edge `deep` high (P1327).
export function deck(m, f, ring, y, { wide = 0.14, deep = 0.22, tones = DECKING, seed = 1 } = {}) {
  const os = ring.map((p) => p[1]), O0 = Math.min(...os), O1 = Math.max(...os), n = Math.round((O1 - O0) / wide), d = (O1 - O0) / n, near = m.level > 2, B = of('boards', tones[0]); flatRing(m, f, ring, near ? y - 0.02 : y, near ? UNDERDECK : B);
  const span = (o) => { const x = []; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, p] = ring[i], [b, q] = ring[j]; if (p > o !== q > o) x.push(a + ((b - a) * (o - p)) / (q - p)); } return x.sort((a, b) => a - b); };
  if (near) for (let i = 0; i < n; i++) { const a = O0 + i * d + 0.004, b = a + d - 0.008, p = span(a + 1e-4), q = span(b - 1e-4); if (p.length > 1 && q.length > 1) m.flat(f, [[p[0], a, y], [p[1], a, y], [q[1], b, y], [q[0], b, y]], [0, 0, 1], timber(f, tones[Math.floor(chance(seed + i * 3.1) * tones.length)], 'u', i * 0.37)); }
  for (let i = 0; i < ring.length; i++) { const [a, p] = ring[i], [b, q] = ring[(i + 1) % ring.length], r = [[a, p, y - deep], [b, q, y - deep], [b, q, y], [a, p, y]]; m.flat(f, r, [q - p, a - b, 0], B); m.flat(f, r, [p - q, b - a, 0], B); }
}

const CAST_IRON = of('concrete', 0x57504a);
// An iron cover let into a road or pavement in its frame, ribbed close to, at height y (P1573): round, `w` across, or w by l; fall: how much it rises a metre along u and along o, on a road that slopes (P981).
export function ironCover(m, f, u, o, y, { w = 0.6, l = w, round = false, fall = null, look = CAST_IRON } = {}) {
  if (m.level < 2) return; const P = m.mesh.position, from = P.length, k = { ...look, color: look.color.map((v) => v * 0.7) }; if (round) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 24 : 10, rings: [[w / 2, y - 0.1], [w / 2, y + 0.012], [w / 2 - 0.05, y + 0.014], [w / 2 - 0.055, y + 0.006], [0.001, y + 0.006]], ...look }); } else { m.box(f, u - w / 2, u + w / 2, o - l / 2, o + l / 2, y - 0.1, y + 0.008, look, { back: true }); }
  if (m.level > 2) for (let i = -3; i <= 3; i++) { const a = (i / 4) * (w / 2), h = round ? Math.sqrt(Math.max(0, (w / 2 - 0.07) ** 2 - a * a)) : l / 2 - 0.04; m.box(f, u + a - 0.012, u + a + 0.012, o - h, o + h, y, y + 0.015, k, { back: true }); }
  if (fall) { const [a, , c] = f.at(u, o, 0); for (let i = from; i < P.length; i += 3) { const x = P[i] - a, z = P[i + 2] - c; P[i + 1] += fall[0] * (x * f.t[0] + z * f.t[1]) + fall[1] * (x * f.n[0] + z * f.n[1]); } }
}

const SANDY = [0xc9b28d, 0xbfa882, 0xd2bd9a, 0xc4ad88].map((h) => of('concrete', h)), POOL_RIM = of('concrete', 0xdedbd0), POOL_TILE = of('concrete', 0x8fc4d8);
// A swimming pool inside a ring of [u, o] places, its paving at y: a pale rim of stones `wide` across, a band of tiles down to the water, and the water itself, `down` below the rim; lanes: [u0, o0, u1, o1] dark lines seen through it; pieces: a ring with a hollow corner cut into parts that have none.
export function swimmingPool(m, f, ring, y, { wide = 0.32, down = 0.16, water = gloss(0x2f9fd0, 'blue', 25), rim = POOL_RIM, tile = POOL_TILE, lanes = [], pieces = [ring] } = {}) {
  const n = ring.length, area = ring.reduce((a, [u, o], i) => a + u * ring[(i + 1) % n][1] - ring[(i + 1) % n][0] * o, 0), way = Math.sign(area), edge = ring.map(([u, o], i) => { const [a, p] = ring[(i + n - 1) % n], [b, q] = ring[(i + 1) % n], n1 = [(o - p) * way, (a - u) * way], n2 = [(q - o) * way, (u - b) * way], l1 = Math.hypot(...n1), l2 = Math.hypot(...n2), s = [n1[0] / l1 + n2[0] / l2, n1[1] / l1 + n2[1] / l2], k = (2 * wide) / (s[0] ** 2 + s[1] ** 2); return [u + s[0] * k, o + s[1] * k]; });
  for (const p of pieces) m.flat(f, p.map(([u, o]) => [u, o, y - down]), [0, 0, 1], { ...water, whole: true }); if (m.level < 1) return;
  const lip = y + 0.03; for (let i = 0; i < n; i++) { const j = (i + 1) % n, [a, p] = ring[i], [b, q] = ring[j], [c, r] = edge[i], [d, s] = edge[j], out = [(q - p) * way, (a - b) * way, 0]; m.flat(f, [[a, p, lip - 0.05], [b, q, lip - 0.05], [b, q, y - down - 0.02], [a, p, y - down - 0.02]], out.map((v) => -v), tile); m.flat(f, [[a, p, lip - 0.05], [b, q, lip - 0.05], [b, q, lip], [a, p, lip]], out.map((v) => -v), rim); m.flat(f, [[c, r, lip - 0.06], [d, s, lip - 0.06], [d, s, lip], [c, r, lip]], out, rim);
    const long = Math.hypot(b - a, q - p), k = m.level > 2 ? Math.max(1, Math.round(long / 0.6)) : 1, at = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t], g = m.level > 2 ? 0.006 / long : 0; for (let t = 0; t < k; t++) { const [x0, x1] = [t / k + g, (t + 1) / k - g], tint = 0.96 + 0.06 * chance(i * 7 + t * 3.1); m.flat(f, [at(ring[i], ring[j], x0), at(ring[i], ring[j], x1), at(edge[i], edge[j], x1), at(edge[i], edge[j], x0)].map((v) => [...v, lip]), [0, 0, 1], { ...rim, color: rim.color.map((v) => v * tint) }); } }
  for (const [a, p, b, q] of lanes) { const l = Math.hypot(b - a, q - p), s = [(-(q - p) / l) * 0.12, ((b - a) / l) * 0.12]; m.flat(f, [[a - s[0], p - s[1]], [b - s[0], q - s[1]], [b + s[0], q + s[1]], [a + s[0], p + s[1]]].map((v) => [...v, y - down + 0.004]), [0, 0, 1], gloss(0x1f4f80, 'blue', 25)); }
}
// Sand-coloured slabs for `bigFlags`.
export const SAND_SLABS = SANDY;

// The roller a pool's cover winds on: a drum of blue quilted sheet between two stands, its axle from [u0, o0] to [u1, o1].
export function poolRoller(m, f, [u0, o0], [u1, o1], y, look = of('render', 0x1d4a86)) { if (m.level < 1) return; m.mesh.bar(f.at(u0, o0, y + 0.42), f.at(u1, o1, y + 0.42), 0.2, look, m.level > 2 ? 14 : 6); if (m.level > 1) for (const [u, o] of [[u0, o0], [u1, o1]]) m.box(f, u - 0.05, u + 0.05, o - 0.25, o + 0.25, y, y + 0.48, gloss(0xb9bdbf, 'grey'), { back: true }); }

// A raised floor with a curved front: `line` [u, o] places round its edge from left to right as one looks at it, and `inner` the place they all see; y0 the ground before it, y1 its floor. Rough stone in front, flat stones along the top.
export function raisedRound(m, f, line, inner, y0, y1, { stone, cope = of('concrete', 0xc9b99c), wide = 0.42, floor = SANDY[0], seed = 1 } = {}) {
  const c = f.at(...inner, 0); for (let i = 1; i < line.length; i++) { const A = f.at(...line[i - 1], 0), B = f.at(...line[i], 0), g0 = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), out = (c[0] - A[0]) * g0.n[0] + (c[2] - A[2]) * g0.n[1] < 0, g = out ? g0 : new Frame(B[0], B[2], A[0] - B[0], A[2] - B[2]), l = Math.hypot(B[0] - A[0], B[2] - A[2]), W = { u0: 0, u1: l, y0: y0 - 0.3, top: [[0, y1], [l, y1]], holes: [] };
    if (stone && m.level > 1) granite(m, g, W, 'coursed', { ...stone, seed: seed + i }); else m.wall(g, { ...W, look: stone ? stone.look : cope }); m.flat(f, [[...line[i - 1], y1 - 0.01], [...line[i], y1 - 0.01], [...inner, y1 - 0.01]], [0, 0, 1], floor);
    if (m.level > 0.5) { const e = wide * 0.22; m.flat(g, [[-e * 0.5, 0.06, y1 + 0.07], [l + e * 0.5, 0.06, y1 + 0.07], [l - e, -wide, y1 + 0.07], [e, -wide, y1 + 0.07]], [0, 0, 1], { ...cope, color: cope.color.map((v) => v * (0.9 + 0.14 * chance(seed + i * 3.7))) }); m.flat(g, [[-e * 0.5, 0.06, y1], [l + e * 0.5, 0.06, y1], [l + e * 0.5, 0.06, y1 + 0.07], [-e * 0.5, 0.06, y1 + 0.07]], [0, 1, 0], cope); m.flat(g, [[e, -wide, y1 - 0.02], [l - e, -wide, y1 - 0.02], [l - e, -wide, y1 + 0.07], [e, -wide, y1 + 0.07]], [0, -1, 0], cope); } }
}

const WORLD = new Frame(0, 0, 1, 0), KERBSTONES = [0x8f897e, 0x85807a, 0x999388, 0x7d7870].map((h) => of('concrete', h));
// A strip laid on the ground along places [x, z, y], `wide` across and `up` above it: a painted line on a road, or a band of pale setts or cement across tar. look: a colour, or several that change from one place to the next.
export function roadStrip(m, line, wide, look, up = 0.022) {
  if (m.level < 2) return; const side = (i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }; for (let i = 1; i < line.length; i++) { const [p, q] = [line[i - 1], line[i]], [g, h] = [side(i - 1), side(i)], w = wide / 2, at = (v, n, s) => [v[0] + n[0] * w * s, v[1] + n[1] * w * s, v[2] + up]; m.flat(WORLD, [at(p, g, -1), at(q, h, -1), at(q, h, 1), at(p, g, 1)], [0, 0, 1], Array.isArray(look) ? look[(i * 7) % look.length] : look); }
}
// A kerb of long granite stones along places [x, z, y], each stone from one place to the next, `wide` across and standing `up` over the road; the road is on the side to the left of the line as the map has it.
export function graniteKerb(m, line, { wide = 0.18, up = 0.1 } = {}) {
  if (m.level < 1) return;
  const turn = (i) => { const [a, b, c] = [line[i - 1], line[i], line[i + 1]]; if (!a || !c) return 0; const p = [b[0] - a[0], b[1] - a[1]], q = [c[0] - b[0], c[1] - b[1]]; return Math.tan(Math.atan2(p[0] * q[1] - p[1] * q[0], p[0] * q[0] + p[1] * q[1]) / 2); }; // the stones' ends are cut to the bend, so that they meet
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]], f = new Frame(a[0], a[1], b[0] - a[0], b[1] - a[1]), l = Math.hypot(b[0] - a[0], b[1] - a[1]), [j, k] = [turn(i - 1), turn(i)];
    block(m, f, 0.004, l - 0.004, -wide, 0, -0.3, up, KERBSTONES[(i * 7) % 4], { c: 0.014, back: true, way: ([u, o, d]) => [u + o * (j * (1 - u / l) - (k * u) / l), o, a[2] + ((b[2] - a[2]) * u) / l + d] });
  }
}

const TARMAC = of('concrete', 0x6a665f), KERBSTONE = of('concrete', 0x8a8377), YELLOWLINE = of('render', 0xc9a227);
// A pavement along a street that bends and falls: `inner` and `kerb` are as many [u, o, height of its top] places each, against the wall and at the kerb; granite kerb stones, and `line` metres out from them a yellow line.
export function kerbedPavement(m, f, inner, kerb, { look = TARMAC, stone = KERBSTONE, wide = 0.14, drop = 0.1, line = 0, paint = YELLOWLINE } = {}) {
  if (m.level < 0.5) return; const near = m.level > 2, flat = (p, l, n = [0, 0, 1]) => m.flat(f, p, n, l), mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  for (let i = 1; i < kerb.length; i++) {
    const a = kerb[i - 1], b = kerb[i], p = inner[i - 1], q = inner[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l], s = (p[0] - a[0]) * n[0] + (p[1] - a[1]) * n[1] > 0 ? -1 : 1, out = (c, d, h = 0) => [c[0] + n[0] * s * d, c[1] + n[1] * s * d, c[2] + h], A = out(a, -wide), B = out(b, -wide);
    flat([p, q, B], look); flat([p, B, A], look); const stones = near ? Math.max(1, Math.round(l / 0.9)) : 1;
    for (let k = 0; k < stones; k++) { const t0 = k / stones + (near ? 0.006 : 0), t1 = (k + 1) / stones - (near ? 0.006 : 0), tone = { ...stone, color: stone.color.map((c) => c * (near ? 0.82 + 0.34 * chance(k * 3.1 + i * 7.7 + a[0]) : 1)) }, c = mix(a, b, t0), d = mix(a, b, t1), e = mix(A, B, t0), g = mix(A, B, t1); flat([c, d, g, e], tone); flat([[c[0], c[1], c[2] - drop - 0.2], [d[0], d[1], d[2] - drop - 0.2], d, c], tone, [n[0] * s, n[1] * s, 0]); }
    if (line && m.level > 1) { const h = 0.025 - drop; flat([out(a, line, h), out(b, line, h), out(b, line + 0.07, h), out(a, line + 0.07, h)], paint); }
  }
}

const TOR = [0xa9a399, 0xb5afa4, 0x9c958a];
// A great slab of weathered granite of a shape taken from a photograph, as tors and standing heaps are made of (Signal Rock, P1056): `outline` is its edge as it is seen from in front, [u, y] all the way round, and it goes back from o0 to o1, its edges worn round. Each slab is laid by itself; let them run into one another. thin: how far its back is drawn in; lean: how far back its front lies for each metre up; round: how blunt its edges are, 0 to 1; rough: how uneven its faces; lichen: white and black spots, how much of it; n: its luck.
export function torSlab(m, f, outline, { o0, o1, thin = 0.18, lean = 0.2, round = 0.5, rough = 0.07, lichen = 0.3, tones = TOR, n: seed = 1 }) {
  const near = m.level > 2, U = near ? 96 : m.level > 1 ? 18 : 10, S = near ? [0, 0.12, 0.25, 0.38, 0.5, 0.61, 0.71, 0.8, 0.88, 0.95, 1, 1, 1, 1, 1, 1, 1, 1, 0.98, 0.8, 0] : [0, 0.8, 1, 1, 0], L = S.length, F = near ? 11 : 2, BACK = [0.1, 0.22, 0.35, 0.48, 0.61, 0.74, 0.87, 0.95, 0.99, 1], long = outline.map((p, i) => { const q = outline[(i + 1) % outline.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]); }), all = long.reduce((a, b) => a + b), deep = o0 - o1;
  const C = [0, 1].map((k) => outline.reduce((t, p) => t + p[k], 0) / outline.length), ring = Array.from({ length: U }, (_, i) => { let d = (i / U) * all, j = 0; while (d > long[j] && j < long.length - 1) d -= long[j++]; const a = outline[j], b = outline[(j + 1) % outline.length], t = d / long[j]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; });
  let xx = 0, xy = 0, yy = 0; for (const q of ring) { const a = q[0] - C[0], b = q[1] - C[1]; xx += a * a; xy += a * b; yy += b * b; } const way = 0.5 * Math.atan2(2 * xy, xx - yy), ax = [Math.cos(way), Math.sin(way)], reach = Math.max(...ring.map((q) => Math.abs((q[0] - C[0]) * ax[0] + (q[1] - C[1]) * ax[1]))), heart = ring.map((q) => { const d = ((q[0] - C[0]) * ax[0] + (q[1] - C[1]) * ax[1]) * 0.9, c = Math.max(-reach * 0.72, Math.min(reach * 0.72, d)); return [C[0] + ax[0] * c, C[1] + ax[1] * c]; }); // its faces close on a line down its length, not on a point
  const at = (i, j, k) => chance(i * 12.9 + j * 78.2 + k * 37.7 + seed * 4.1), lump = (x, y, z) => { const c = [x, y, z].map(Math.floor), t = [x - c[0], y - c[1], z - c[2]].map((v) => v * v * (3 - 2 * v)); let sum = 0; for (let n = 0; n < 8; n++) { const b = [n & 1, (n >> 1) & 1, n >> 2]; sum += at(c[0] + b[0], c[1] + b[1], c[2] + b[2]) * b.reduce((w, v, d) => w * (v ? t[d] : 1 - t[d]), 1); } return sum; }; // noise from where a point lies, so that no seam or ray shows
  const swell = (x, y, z) => 1.3 * (lump(x * 1.7, y * 2.6, z * 1.7) - 0.5) + 0.7 * (lump(x * 4.3, y * 6, z * 4.3) - 0.5) + 0.35 * (lump(x * 11, y * 13, z * 11) - 0.5) - 1.1 * Math.max(0, 0.12 - Math.abs(lump(x * 1.3 + 9, y * 3.1, z * 1.3) - 0.5)) * 4, P = [], K = [], UV = [], tri = [], N = [];
  for (let k = 0; k < L; k++) for (let i = 0; i <= U; i++) {
    const q = ring[i % U], back = k >= F, go = near && back ? BACK[k - F] : 1, s = S[k] * (back ? 1 - thin * go : 1), H = heart[i % U], u0 = H[0] + (q[0] - H[0]) * s, y0 = H[1] + (q[1] - H[1]) * s, edge = round * 0.3 * Math.min(deep, 1), o = back ? (near ? o0 - edge - (deep - edge) * go : o1 + (k === F ? 0.1 : 0)) : o0 - edge * S[k] ** 6, w = near ? rough * swell(u0, y0, o) * 2 : 0, r = Math.hypot(q[0] - C[0], q[1] - C[1]) || 1, side = k >= F - 2 && k < L - 1 ? 0.7 : 0;
    const u = u0 + (w * side * (q[0] - C[0])) / r, y = y0 + (w * side * (q[1] - C[1])) / r; P.push(f.at(u, o - lean * (y0 - C[1]) + (back ? 0 : w), y));
    const t = lump(u * 2.1 + 7, y * 2.9, o * 2.1) * (tones.length - 1), a = lin(tones[Math.floor(t)]), b = lin(tones[Math.min(tones.length - 1, Math.floor(t) + 1)]), spot = lump(u * 15, y * 15, o * 15 + 3), g = (spot < 0.2 + lichen * 0.3 ? 0.5 : spot > 0.84 - lichen * 0.45 ? 1.42 : 1) * (0.84 + 0.3 * lump(u * 7, y * 9 + 5, o * 7)); K.push(a.map((v, d) => (v + (b[d] - v) * (t % 1)) * g)); UV.push([u * 0.9 + (back ? o * 0.6 : 0), y * 0.9 + o * 0.4]);
  }
  for (let k = 0; k < L - 1; k++) for (let i = 0; i < U; i++) { const a = k * (U + 1) + i, b = a + U + 1; tri.push(a, a + 1, b, a + 1, b + 1, b); }
  const sum = new Map(), key = (i) => { const k = Math.floor(i / (U + 1)); return k * (U + 1) + (i % (U + 1)) % U; }, face = (a, b, c) => { const v = b.map((x, j) => x - a[j]), z = c.map((x, j) => x - a[j]); return [v[1] * z[2] - v[2] * z[1], v[2] * z[0] - v[0] * z[2], v[0] * z[1] - v[1] * z[0]]; };
  const mid = f.at(C[0], (o0 + o1) / 2, C[1]); let out = 0; for (let t = 0; t < tri.length; t += 3) { const [a, b, c] = [0, 1, 2].map((j) => P[tri[t + j]]), g = face(a, b, c); out += g.reduce((w, v, j) => w + v * (a[j] - mid[j]), 0); } if (out < 0) for (let t = 0; t < tri.length; t += 3) [tri[t + 1], tri[t + 2]] = [tri[t + 2], tri[t + 1]];
  for (let t = 0; t < tri.length; t += 3) { const g = face(...[0, 1, 2].map((j) => P[tri[t + j]])); for (const j of [0, 1, 2]) { const q = key(tri[t + j]), s = sum.get(q) ?? [0, 0, 0]; sum.set(q, s.map((v, d) => v + g[d])); } }
  P.forEach((_, i) => { const g = sum.get(key(i)) ?? [0, 1, 0], z = Math.hypot(...g) || 1, h = g.map((v) => v / z); N.push(h); K[i] = K[i].map((v) => v * (0.8 + 0.2 * h[1])); }); m.mesh.patch(P, N, K, UV, tri, LAYER.concrete);
}

const STANDING = { ...gloss(0x8fa3b4, 'varnish', 12), whole: true }, SODDEN = of('concrete', 0x5a5046);
// Puddles standing in the ruts of an unmade lane (Garabeara, P1643): a dark wet rim with the water in it, level. places: [u, o, y, how long along u, how wide, turn]; water: how it looks with the sky in it. Not drawn from far off.
export function puddles(m, f, places, { water = STANDING, wet = SODDEN, seed = 1 } = {}) {
  if (m.level < 2) return; const n = m.level > 2 ? 22 : 9;
  places.forEach(([u, o, y, l, w, turn = 0], k) => { const c = Math.cos(turn), s = Math.sin(turn), ring = (big, h) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.2832, r = 1 + 0.13 * Math.sin(a * 2 + seed + k * 2.1) + 0.09 * Math.sin(a * 3 + k * 4.3) + 0.05 * Math.sin(a * 5 + k), x = Math.cos(a) * r * (l / 2 + big), z = Math.sin(a) * r * (w / 2 + big); return [u + c * x - s * z, o + s * x + c * z, h]; }); for (const [big, h, look] of [[0.05, y, { ...wet, whole: true }], [0, y + 0.012, water]]) { const p = ring(big, h); for (let i = 1; i < n - 1; i++) m.flat(f, [p[0], p[i], p[i + 1]], [0, 0, 1], look); } });
}

const SEA_WORN = [0xd9d5ca, 0xc9c4b8, 0xe2dfd6, 0xbdb7aa, 0xd2c9b6, 0xaba69b].map(lin);
// Sea-worn cobbles lying on a beach or at the foot of a bank, close together where there are most (the white beach on the west of Bryher, P38). ring: [u, o] places round them; floor: (u, o) => the ground; many: to a square metre; size: [least, most] length; thin: (u, o) => how many of them stay there, 0 to 1.
export function seaCobbles(m, f, ring, floor, { many = 4, size = [0.16, 0.5], tones = SEA_WORN, thin = () => 1, seed = 1 } = {}) {
  if (m.level < 2) return; const us = ring.map((p) => p[0]), os = ring.map((p) => p[1]), U = Math.min(...us), O = Math.min(...os), W = Math.max(...us) - U, H = Math.max(...os) - O, n = Math.round(W * H * many * (m.level > 2 ? 1 : 0.35));
  for (let i = 0; i < n; i++) { const q = (k) => chance(i * 1.37 + k * 11.3 + seed), u = U + W * q(1), o = O + H * q(2); if (!inside(ring, u, o) || q(3) > thin(u, o)) continue; const l = (size[0] + (size[1] - size[0]) * q(4) ** 2.2) * (m.level > 2 ? 1 : 1.5), h = l * (0.45 + 0.25 * q(5)); boulder(m, f, u, o, floor(u, o) + h * 0.22, [l, l * (0.65 + 0.3 * q(6)), h], q(7) * 3.14, seed + i * 1.9, { tones, sides: [8, 5], square: 0.15 + 0.3 * q(8), rough: 0.05 }); }
}

// The slide of a swimming pool (P93): a trough of blue plastic down `line`, [u, o, y] places from its head to the water, `wide` across with a lip up each side, on a ladder with rails at its head.
export function poolSlide(m, f, line, { wide = 0.5, lip = 0.16, look = gloss(0x35b5c9, 'blue'), steel = gloss(0xb9bdbf, 'grey') } = {}) {
  if (m.level < 1) return; const n = line.length, way = (i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }, at = (i, s, up = 0) => { const [u, o, y] = line[i], w = way(i); return [u + (w[0] * s * wide) / 2, o + (w[1] * s * wide) / 2, y + up]; };
  for (let i = 1; i < n; i++) { m.flat(f, [at(i - 1, -1), at(i, -1), at(i, 1), at(i - 1, 1)], [0, 0, 1], look); for (const s of [-1, 1]) for (const t of [-1, 1]) { const w = way(i); m.flat(f, [at(i - 1, s), at(i, s), at(i, s, lip), at(i - 1, s, lip)], [w[0] * s * t, w[1] * s * t, 0], look); } }
  const a = line[0], w = way(0), b = line[1], l = Math.hypot(a[0] - b[0], a[1] - b[1]), back = [(a[0] - b[0]) / l, (a[1] - b[1]) / l], y0 = line[n - 1][2]; for (const s of [-1, 1]) { const p = at(0, s), q = [p[0] + back[0] * 0.7, p[1] + back[1] * 0.7]; m.mesh.bar(f.at(...q, y0), f.at(p[0], p[1], a[2] + 0.55), 0.022, steel, 6); m.mesh.bar(f.at(p[0], p[1], y0), f.at(p[0], p[1], a[2] + 0.55), 0.022, steel, 6); }
  if (m.level > 1) for (let y = y0 + 0.3; y < a[2]; y += 0.3) { const t = 0.7 * (1 - (y - y0) / (a[2] + 0.55 - y0)), c = [a[0] + back[0] * t, a[1] + back[1] * t]; m.mesh.bar(f.at(c[0] - (w[0] * wide) / 2, c[1] - (w[1] * wide) / 2, y), f.at(c[0] + (w[0] * wide) / 2, c[1] + (w[1] * wide) / 2, y), 0.018, steel, 5); }
}

const grainAt = (x, y, z, n) => { const c = [x, y, z].map(Math.floor), t = [x - c[0], y - c[1], z - c[2]].map((v) => v * v * (3 - 2 * v)); let sum = 0; for (let k = 0; k < 8; k++) { const b = [k & 1, (k >> 1) & 1, k >> 2]; sum += chance((c[0] + b[0]) * 12.9 + (c[1] + b[1]) * 78.2 + (c[2] + b[2]) * 37.7 + n * 4.1) * b.reduce((w, v, d) => w * (v ? t[d] : 1 - t[d]), 1); } return sum; };
// One great granite boulder as they lie about on the downs, seen from close by (P375, P1306): its points are spread evenly all over it, so its grain, its pits and the round white lichen on it are nowhere drawn out, as they are on a big `boulder`. u, o, y: its middle; [l, w, h]: how long, wide and high; turn: about the upright; tilt: its left end down by this angle; square: 0 an egg, 1 a block; cut: flat faces knocked off; rough: how uneven; tones: hexes of its stone; lichen: how much of it is white, 0 to 1; moss: how much of its top is brown with moss; fine: metres between its points close to.
export function greatBoulder(m, f, u, o, y, [l, w, h], { turn = 0, tilt = 0, square = 0.5, cut = 5, rough = 0.06, tones = [0x8a8882, 0x76746e, 0x9b9992], lichen = 0.3, moss = 0, fine = 0.05, seed = 1 } = {}) {
  const near = m.level > 2, n = near ? Math.round(Math.max(7, Math.min(60, Math.max(l, w, h) / fine / 1.3))) : m.level > 1 ? 4 : m.level < 1 ? 1 : 2, p = 2 + square * 5, size = Math.min(l, w, h), look = tones.map(lin), pale = lin(0xbcbab0), brown = lin(0x5f5a3c), P = [], K = [], UV = [], tri = [], at = new Map(), cs = Math.cos(turn), sn = Math.sin(turn), ct = Math.cos(tilt), st = Math.sin(tilt);
  const flats = Array.from({ length: cut }, (_, i) => { const a = i * 2.39996 + seed * 3.1, b = 1.3 * chance(seed * 2.3 + i * 4.7) - 0.35, r = Math.hypot(1, b); return [Math.cos(a) / r, b / r, Math.sin(a) / r, 0.72 + 0.22 * chance(seed + i * 6.1)]; });
  const put = (d) => {
    const key = d.map((v) => Math.round(v * 1e4)).join(), had = at.get(key); if (had !== undefined) return had;
    const r = d.reduce((t, v) => t + Math.abs(v) ** p, 0) ** (-1 / p); let s = d.map((v) => v * r);
    for (const F of flats) { const e = s[0] * F[0] + s[1] * F[1] + s[2] * F[2] - F[3]; if (e > 0) s = s.map((v, k) => v - e * F[k] * 0.9); }
    const q = [(s[0] * l) / 2, (s[1] * h) / 2, (s[2] * w) / 2], g = (k, a, b = k) => grainAt(q[0] * k, q[1] * b, q[2] * k, seed + a) - 0.5, e = 1 + (size * rough * (2.4 * g(1.6 / size, 1) + (near ? 1.1 * g(4.2 / size, 2) + 0.35 * g(11, 3) : 0))) / Math.hypot(...q);
    const [a, b, c] = q.map((v) => v * e), x = a * ct - b * st, up = a * st + b * ct; P.push(f.at(u + cs * x - sn * c, o + sn * x + cs * c, y + up));
    const t = Math.min(look.length - 1.001, Math.max(0, grainAt(a * 2.1, b * 2.1, c * 2.1, seed + 7) * look.length - 0.3)), i = Math.floor(t), spot = grainAt(a * 7, b * 7, c * 7, seed + 4), close = Math.min(34, Math.max(15, 0.5 / fine)), dots = grainAt(a * close, b * close, c * close, seed + 5), dark = 0.72 + 0.28 * Math.min(1, s[1] * 0.7 + 1.1), v = (0.84 + 0.32 * grainAt(a * close * 0.6, b * close * 0.7, c * close * 0.6, seed + 6)) * dark * (dots < 0.24 ? 0.66 : 1), white = near && (spot + 0.3 * (dots - 0.5) > 0.9 - lichen * 0.4 || dots > 0.94 - lichen * 0.3) ? 0.5 : 0, green = s[1] > 0.3 && grainAt(a * 3, b * 3, c * 3, seed + 8) < moss ? 0.6 : 0;
    K.push(look[i].map((z, k) => { const base = (z + (look[i + 1][k] - z) * (t - i)) * v, l1 = base + (pale[k] * dark - base) * white; return l1 + (brown[k] - l1) * green; })); UV.push([(Math.abs(d[0]) > 0.7 ? c : a) * 0.9 + seed, (Math.abs(d[1]) > 0.7 ? c : b) * 0.9]);
    at.set(key, P.length - 1); return P.length - 1;
  };
  for (const [A, B, C] of [[0, 1, 2], [1, 2, 0], [2, 0, 1]]) for (const way of [-1, 1]) {
    const point = (i, j) => { const d = [0, 0, 0]; d[A] = Math.tan(((i / n) * 2 - 1) * 0.785398); d[B] = Math.tan(((j / n) * 2 - 1) * 0.785398); d[C] = way; const r = Math.hypot(...d); return put(d.map((v) => v / r)); };
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = point(i, j), b = point(i + 1, j), c = point(i + 1, j + 1), d = point(i, j + 1); if (way > 0) tri.push(a, c, b, a, d, c); else tri.push(a, b, c, a, c, d); }
  }
  const N = P.map(() => [0, 0, 0]); for (let i = 0; i < tri.length; i += 3) { const [a, b, c] = [0, 1, 2].map((k) => P[tri[i + k]]), v = b.map((x, k) => x - a[k]), z = c.map((x, k) => x - a[k]), g = [v[1] * z[2] - v[2] * z[1], v[2] * z[0] - v[0] * z[2], v[0] * z[1] - v[1] * z[0]]; for (const k of [0, 1, 2]) for (const d of [0, 1, 2]) N[tri[i + k]][d] += g[d]; }
  const mid = f.at(u, o, y); let out = 0; P.forEach((q, i) => { out += q.reduce((t, v, k) => t + (v - mid[k]) * N[i][k], 0); }); if (out < 0) { for (let i = 0; i < tri.length; i += 3) [tri[i], tri[i + 1]] = [tri[i + 1], tri[i]]; N.forEach((g) => g.forEach((v, k) => { g[k] = -v; })); }
  m.mesh.patch(P, N.map((g) => { const r = Math.hypot(...g) || 1; return g.map((v) => v / r); }), K, UV, tri, LAYER.concrete);
}

const MOUNT_TONES = [0x84827c, 0x716f6b, 0x95938c], MOUNT_CORE = of('concrete', 0x3c382d), MOUNT_MOSS = [0x6b7a36, 0x56682b, 0x7f8a44].map((h) => of('render', h));
// A mounting block of old granite against a wall: great worn slabs one over another as steps, squared rubble under them, moss where each step meets the next (the Garrison, P1688). In f u runs up towards whoever mounts last: the lowest step's nose is at the largest u, o is out to the road, its face at 0. steps: [nose, top, thick] each, the lowest first; the last one is the slab stood on, from its nose back to `back`. wide: how deep it is to the wall; foot: the road; down: [[u0, u1, top], ...] the stones its far end comes down by.
export function mountingBlock(m, f, { steps, back, wide = 0.78, foot, down = [], tones = MOUNT_TONES, seed = 1 }) {
  const fine = m.level > 1, near = m.level > 2, q = (k) => chance(seed * 3.3 + k * 1.618), stone = (u0, u1, o0, o1, y0, y1, k, how) => greatBoulder(m, f, (u0 + u1) / 2, (o0 + o1) / 2, (y0 + y1) / 2, [u1 - u0, o1 - o0, y1 - y0], { square: 1.7, cut: 0, rough: 0.03, tones, lichen: 0.1, fine: 0.022, turn: (q(k + 50) - 0.5) * 0.03, seed: seed + k * 1.7, ...how });
  steps.forEach(([nose, top, thick], i) => {
    const last = i === steps.length - 1, to = last ? back : steps[i + 1][0] - 0.24, low = Math.max(foot - 0.12, top - thick);
    stone(to, nose, -wide, 0.02 + 0.03 * (q(i) - 0.5), low, top, i, { rough: last ? 0.02 : 0.03 });
    if (near && !last) for (let j = 0; j < 80; j++) { const o = -wide * (0.06 + 0.9 * q(j * 3.1 + i * 91)), r = 0.02 + 0.045 * q(j * 1.7 + i * 91), u = steps[i + 1][0] + 0.005 + 0.1 * q(j * 2.3 + i * 91) ** 2, y = top + 0.006; for (let b = 0; b < 5; b++) { const a = q(j + b * 7.7) * 6.283, d = [Math.cos(a) * 0.5, Math.sin(a) * 0.5], p = f.at(u, o, y), e = f.at(u + d[0] * r, o + d[1] * r, y + r * 0.9); m.mesh.blade([[p[0] - d[1] * 0.01, p[1], p[2] + d[0] * 0.01], [p[0] + d[1] * 0.01, p[1], p[2] - d[0] * 0.01], e], [0, 1, 0], MOUNT_MOSS[(j + b) % 3], [0.6, 0.6, 1.1]); } }
  });
  // what stands under them: a dark core, and close to its road side stone by stone
  const nose = steps.at(-1)[0], parts = [...down.map(([a, b, t]) => [a, b, t]), [back, nose - 0.06, steps.at(-1)[1] - steps.at(-1)[2]], ...steps.slice(0, -1).map(([u, top, thick], i) => [steps[i + 1][0] - 0.1, u - 0.05, top - thick]).filter((p) => p[2] > foot + 0.05)];
  parts.forEach(([a, b, t], i) => {
    m.box(f, a, b, -wide, fine ? -0.05 : 0, foot - 0.3, t + 0.01, fine ? MOUNT_CORE : of('concrete', tones[1]), { back: true }); if (!fine) return;
    const rows = Math.max(1, Math.round((t - foot) / 0.27)), h = (t - foot + 0.06) / rows;
    for (let r = 0; r < rows; r++) for (let u = a, j = 0; u < b - 0.02; j++) { let l = 0.26 + 0.34 * q(i * 13 + r * 5 + j); if (b - u - l < 0.16) l = b - u; const y = foot - 0.06 + r * h; stone(u + 0.006, u + l - 0.006, -0.32, 0.015 * (q(j + r * 3 + i) - 0.3), y + 0.005, y + h - 0.006, 20 + i * 13 + r * 5 + j, { fine: 0.026, rough: 0.045, square: 1.1 }); if (i < down.length && i === 0) stone(a - 0.02, a + 0.3, -wide + 0.02, -0.34, y + 0.005, y + h - 0.006, 80 + r, { fine: 0.04, rough: 0.045, square: 1.1 }); u += l; }
  });
}

// What `draw(m, f)` lays on a wall (u along it, y up it) laid down flat instead: u runs along f from u0, y goes back from o0, and it looks up from the height y, a number or a sum of (u, o). For stones of `hewn` and `laid` as paving or as the top of a wall.
export function laidFlat(m, f, y, draw) {
  const M = m.mesh, from = M.position.length, up = typeof y === 'function' ? y : () => y; draw(m, { t: [1, 0], n: [0, 1], x: 0, z: 0, at: (u, o, v) => [u, v, o] });
  for (let i = from; i < M.position.length; i += 3) { const [u, v, o] = M.position.slice(i, i + 3), [a, b, c] = M.normal.slice(i, i + 3), p = f.at(u, -v, up(u, -v) + o), n = [f.t[0] * a - f.n[0] * b, c, f.t[1] * a - f.n[1] * b]; for (let k = 0; k < 3; k++) { M.position[i + k] = p[k]; M.normal[i + k] = n[k]; } }
}

const WORN_FLAGS = [0xa8a092, 0x9a9385, 0xb0a795, 0x928b7e, 0xa79a85].map(lin), FLAG_BED = of('concrete', 0x6f6a4e);
// Old paving of great worn stones of every length in rough rows, each uneven and a little out of level, earth and moss between them (the gun platform at Cromwell's Castle, P1098), or the broken top of a thick old wall. ring: its edge, [u, o] all the way round, hollow nowhere; y: its height, a number or a sum of (u, o); leave: (u, o) => true where no stone is needed;
// stones: as `laid` in hewn.js takes them; heave: how far a stone may stand over its neighbour; tones: linear colours; bed: what lies between them.
export function wornPaving(m, f, ring, y, { stones = {}, tones = WORN_FLAGS, bed = FLAG_BED, far = null, heave = 0.02, pale = 0.15, moss = 0.05, rough = 2, cell = 0.22, leave = null, seed = 1 } = {}) {
  const up = typeof y === 'function' ? y : () => y, us = ring.map((p) => p[0]), vs = ring.map((p) => -p[1]), near = m.level > 1, low = typeof y === 'function' ? 0.03 : 0; let way = 0; ring.forEach(([a, b], i) => { const [c, d] = ring[(i + 1) % ring.length]; way += a * d - c * b; }); const R = ring.map(([u, o]) => [u, -o]); if (way > 0) R.reverse(); // turned so that its inside lies to the left
  m.flat(f, ring.map(([u, o]) => [u, o, up(u, o) - low]), [0, 0, 1], { ...(near ? bed : far ?? { layer: LAYER.ashlar, color: tones[0] }), whole: true }); if (!near) return;
  const clip = (p) => { for (let i = 0; i < R.length && p.length; i++) { const [a, b] = R[i], [c, d] = R[(i + 1) % R.length], side = ([u, v]) => (c - a) * (v - b) - (d - b) * (u - a), out = []; p.forEach((v, j) => { const w = p[(j + 1) % p.length], s = side(v), t = side(w); if (s >= 0) out.push(v); if (s > 0 !== t > 0 && s !== t) { const k = s / (s - t); out.push([v[0] + (w[0] - v[0]) * k, v[1] + (w[1] - v[1]) * k]); } }); p = out; } return p; };
  const top = Math.max(...vs); laidFlat(m, f, y, (_, g) => laid({ u0: Math.min(...us), u1: Math.max(...us), y0: Math.min(...vs), top: () => top + 0.3 }, { seed, high: [0.35, 0.6], long: [0.9, 2.2], widest: 1.2, joint: 0.03, slips: 0.2, ...stones }).forEach((p, i) => { const q = (k) => chance(seed + i * 2.3 + k * 4.9), c = clip(p); if (c.length < 3) return; const u = c.reduce((t, v) => t + v[0], 0) / c.length, v = c.reduce((t, w) => t + w[1], 0) / c.length; if (leave?.(u, -v)) return;
    hewn(m, g, c, { color: tones[Math.floor(q(1) * tones.length)].map((w) => w * (0.84 + 0.3 * q(2))) }, { seed: seed + i * 1.7, out: 0.016 + heave * q(3), pale: pale * 2 * q(4), moss, rough, cell, pits: 0.6, grow: 0 }); }));
}

const SHORE_ROCK = [0x8f7b67, 0x857566, 0x93836f, 0x7d7166, 0x8a715c, 0x877f73].map(lin);
// Bare granite running down to the sea, split by joints in two directions into blocks, each cut off sharp, a little higher or lower than the next and tipped its own way (below Cromwell's Castle, P155, P379). ring: its edge, [x, z] all the way round, in the map's own places; land: (x, z) => the survey's height there; way: the direction of its long joints, in radians from +x towards +z; block: how long and how broad a block is;
// step: how far one may stand over the next; tones: linear colours; grey: [foot, head] heights between which it goes from warm to grey with lichen; wet: the height below which the tide has blackened it; over: how high it lies over the survey; joint: how wide the cracks are. From far off it is one sheet over the survey's heights.
export function graniteShore(m, ring, land, { way = 0.4, block: [long, broad] = [2.5, 1.35], step = 0.4, tones = SHORE_ROCK, grey = [3, 6.5], wet = 1.4, over = 0.3, joint = 0.05, seed = 1 } = {}) {
  const c = Math.cos(way), s = Math.sin(way), r = (i, j, k) => chance(i * 12.7 + j * 71.3 + k * 9.7 + seed * 3.1), xs = ring.map((p) => p[0]), zs = ring.map((p) => p[1]), mixed = (a, b, t) => a.map((v, k) => v + (b[k] - v) * Math.min(1, Math.max(0, t))), P = [], K = [], T = [];
  const coat = (base, x, y, z) => { const spot = noise(x / 1.3, z / 1.3 + y, seed + 9) * 0.7 + noise(x / 0.55, z / 0.55 + y, seed + 10) * 0.3, up = (y - grey[0]) / (grey[1] - grey[0]), k = mixed(mixed(base.map((w) => w * (0.66 + 0.68 * spot)), LICHENS.pale, 0.5 * Math.min(1, Math.max(0, up)) * (0.2 + spot)), LICHENS.orange, y < grey[1] ? Math.max(0, spot - 0.55) * 0.7 : 0); return mixed(k, LICHENS.dark, Math.max(0, (wet + 0.5 * (spot - 0.5) - y) / 0.7) * 0.85); };
  if (m.level < 2) {
    const cell = m.level > 0.5 ? 2 : 4, x0 = Math.min(...xs), z0 = Math.min(...zs), nx = Math.ceil((Math.max(...xs) - x0) / cell), nz = Math.ceil((Math.max(...zs) - z0) / cell), id = (i, j) => i * (nz + 1) + j, keep = [];
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) { const x = x0 + i * cell, z = z0 + j * cell; keep.push(inside(ring, x, z)); const y = land(x, z) + over + 0.5 * step * (r(i, j, 3) - 0.5); P.push([x, y, z]); K.push(coat(tones[Math.floor(r(i, j, 6) * tones.length)], x, y, z)); }
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const q = [id(i, j), id(i, j + 1), id(i + 1, j + 1), id(i + 1, j)]; if (q.filter((v) => keep[v]).length > 2) T.push(q[0], q[1], q[2], q[0], q[2], q[3]); }
  } else {
    const fine = m.level > 2, back = (u, v) => [u * long * c - v * broad * s, u * long * s + v * broad * c], us = ring.map(([x, z]) => (x * c + z * s) / long), vs = ring.map(([x, z]) => (z * c - x * s) / broad), none = (i, j) => r(i, j, 13) < 0.3, heart = (i, j) => [i + 0.12 + 0.76 * r(i, j, 1), j + 0.12 + 0.76 * r(i, j, 2)];
    for (let a = Math.floor(Math.min(...us)); a <= Math.max(...us); a++) for (let b = Math.floor(Math.min(...vs)); b <= Math.max(...vs); b++) {
      const [hu, hv] = heart(a, b); if (none(a, b) || !inside(ring, ...back(hu, hv))) continue; // three in ten are left out, and those round them are the bigger for it
      let cut = [[-1.5, -1.5], [1.5, -1.5], [1.5, 1.5], [-1.5, 1.5]]; // what is nearer to this block's heart than to any other's
      for (let i = a - 3; i <= a + 3; i++) for (let j = b - 3; j <= b + 3; j++) if ((i !== a || j !== b) && !none(i, j)) { const [gu, gv] = heart(i, j), du = gu - hu, dv = gv - hv, half = (du * du + dv * dv) / 2, left = ([u, v]) => half - u * du - v * dv; cut = cut.flatMap((p, k) => { const q = cut[(k + 1) % cut.length], e = left(p), g = left(q), t = e / (e - g), on = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; return e >= 0 ? (g >= 0 ? [p] : [p, on]) : g >= 0 ? [on] : []; }); }
      if (cut.length < 3) continue; const mid = [0, 1].map((k) => cut.reduce((t, p) => t + p[k], 0) / cut.length), [X, Z] = back(hu + mid[0], hv + mid[1]), corners = cut.map(([u, v]) => { const [x, z] = back(hu + u, hv + v), l = Math.hypot(x - X, z - Z); return [(x - X) * Math.max(0.3, 1 - (joint * (0.6 + 1.6 * r(a, b, 11))) / l), (z - Z) * Math.max(0.3, 1 - (joint * (0.6 + 1.6 * r(a, b, 11))) / l)]; });
      const blunted = corners.flatMap((p, k) => { const q = corners[(k + 1) % corners.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = Math.min(0.3, 0.13 / Math.max(0.01, l)), n = fine ? Math.max(1, Math.round((l * (1 - 2 * t)) / 0.34)) : 1; return Array.from({ length: n + 1 }, (_, i) => { const w = t + ((1 - 2 * t) * i) / n; return [p[0] + (q[0] - p[0]) * w, p[1] + (q[1] - p[1]) * w]; }); });
      const e = 0.9, sx = (land(X + e, Z) - land(X - e, Z)) / (2 * e), sz = (land(X, Z + e) - land(X, Z - e)) / (2 * e), tx = sx * 0.9 + step * 0.8 * (r(a, b, 4) - 0.5), tz = sz * 0.9 + step * 0.8 * (r(a, b, 5) - 0.5), need = Math.max(...corners.map(([x, z]) => land(X + x, Z + z) - tx * x - tz * z), land(X, Z)), Y = land(X, Z) + over * 0.6 + 0.6 * (need - land(X, Z)) + step * 0.9 * (r(a, b, 3) - 0.35);
      const base = tones[Math.floor(Math.min(0.999, Math.max(0, 1.5 * noise(X / 6, Z / 6, seed + 3) - 0.25 + 0.35 * (r(a, b, 6) - 0.5))) * tones.length)].map((w) => w * (0.8 + 0.4 * r(a, b, 7))), n = blunted.length, first = P.length, rough = (x, y, z) => (fine ? 0.26 * (noise(x / 1.1, z / 1.1 + y, seed + 7) - 0.5) + 0.09 * (noise(x / 0.3, z / 0.3 + y, seed + 8) - 0.5) : 0);
      const rings = fine ? [[1.06, -1.5, 0.3], [1.02, -0.45, 0.7], [1, -0.07, 0.9], [1, -0.07, 1], [0.97, -0.01, 1], [0.8, 0, 1], [0.6, 0, 1], [0.4, 0, 1], [0.2, 0, 1]] : [[1.06, -1.4, 0.35], [1, -0.05, 0.9], [1, -0.05, 1], [0.6, 0, 1]];
      for (const [out, down, lit] of rings) for (const [x, z] of blunted) { const w = down < -0.1 ? 1 + rough(X + x * 2, down * 2, Z + z * 2) : 1, px = X + x * out * w, pz = Z + z * out * w, y = Y + tx * x * out + tz * z * out + down + (down > -0.4 ? rough(px, 0, pz) : 0); P.push([px, y, pz]); K.push(coat(base, px, y, pz).map((v) => v * lit)); }
      P.push([X, Y + rough(X, 0, Z), Z]); K.push(coat(base, X, Y, Z)); const L = rings.length;
      for (let i = 0; i < n; i++) { const q = (i + 1) % n; for (let k = 0; k < L - 1; k++) if (rings[k][1] !== rings[k + 1][1] || rings[k][0] !== rings[k + 1][0]) { const A = first + k * n + i, B = first + k * n + q; T.push(A, A + n, B + n, A, B + n, B); } T.push(first + (L - 1) * n + i, first + L * n, first + (L - 1) * n + q); }
    }
  }
  const N = P.map(() => [0, 0, 0]); let up = 0; for (let t = 0; t < T.length; t += 3) { const [a, b, d] = [P[T[t]], P[T[t + 1]], P[T[t + 2]]], g = [(b[1] - a[1]) * (d[2] - a[2]) - (b[2] - a[2]) * (d[1] - a[1]), (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]), (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0])]; up += g[1]; for (const k of [0, 1, 2]) N[T[t + k]] = N[T[t + k]].map((v, q) => v + g[q]); }
  if (up < 0) { for (let t = 0; t < T.length; t += 3) [T[t + 1], T[t + 2]] = [T[t + 2], T[t + 1]]; N.forEach((v, i) => { N[i] = v.map((w) => -w); }); }
  const used = [...new Set(T)], at = new Map(used.map((v, i) => [v, i])); m.mesh.patch(used.map((v) => P[v]), used.map((v) => { const l = Math.hypot(...N[v]) || 1; return N[v].map((w) => w / l); }), used.map((v) => K[v]), used.map((v) => [P[v][0] * 0.9 + P[v][1] * 0.5, P[v][2] * 0.9 + P[v][1] * 0.5]), T.map((v) => at.get(v)), LAYER.concrete);
}

const STEPPING = [0xb8afa4, 0xaea59a, 0xc2b9ad, 0xa69d93].map((h) => of('concrete', h));
// Sawn slabs let into a lawn one stride apart, a path to step along (Racket Town, P1281). spots: [u, o, turn], the middle of each and which way its length lies; y: the lawn, a number or (u, o) => height; long, wide: of a slab; proud: how far it stands out of the grass.
export function steppingSlabs(m, f, spots, y, { long = 1, wide = 0.38, proud = 0.03, tones = STEPPING } = {}) {
  const Y = typeof y === 'function' ? y : () => y; if (m.level < 1) return; for (const [i, [u, o, turn]] of spots.entries()) { const c = Math.cos(turn), s = Math.sin(turn), h = Y(u, o) + proud, look = tones[i % tones.length], P = (a, b, v) => [u + a * c - b * s, o + a * s + b * c, v], e = m.level > 2 ? 0.008 : 0, q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [(a * long) / 2, (b * wide) / 2]); m.flat(f, q.map(([a, b]) => P(a - Math.sign(a) * e, b - Math.sign(b) * e, h)), [0, 0, 1], look); q.forEach((a, j) => { const b = q[(j + 1) % 4], n = [a[0] + b[0], a[1] + b[1]]; m.flat(f, [P(...a, h - 0.14), P(...b, h - 0.14), P(...b, h - e), P(...a, h - e)], [n[0] * c - n[1] * s, n[0] * s + n[1] * c, 0], look); }); }
}

const RAW_EARTH = [0x987250, 0x866244, 0xa6815d, 0x7a583e];
// The raw earth where the sea has bitten into turf at the head of a beach, crumbling and uneven, a dark lip of roots along its top (Carn Adnis, P568). top, foot: as many [u, o, y] places each, along the turf's edge and along the beach below it.
export function earthEdge(m, f, top, foot, { tones = RAW_EARTH, lip = of('render', 0x4c4a26), seed = 1 } = {}) {
  const looks = tones.map(lin), along = m.level > 2 ? 0.3 : m.level > 1 ? 0.9 : 1.4, up = m.level > 2 ? 7 : m.level > 1 ? 3 : 1, wave = (s, t, k) => Math.sin(s * 2.3 + k) * 0.5 + Math.sin(s * 5.1 + t * 4 + k * 2.1) * 0.3 + (chance(Math.round(s / along) * 3.7 + Math.round(t * up) * 11.3 + k) - 0.5) * 0.9, rows = []; let gone = 0;
  for (let i = 1; i < top.length; i++) { const [a, b, c, e] = [top[i - 1], top[i], foot[i - 1], foot[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / along)); for (let j = i > 1 ? 1 : 0; j <= n; j++) { const t = j / n, mix = (p, q) => p.map((v, k) => v + (q[k] - v) * t), s = gone + l * t, [A, B] = [mix(a, b), mix(c, e)]; rows.push(Array.from({ length: up + 1 }, (_, k) => { const h = k / up, steep = h ** 0.6, w = k && m.level > 1 ? 0.13 * wave(s, h, seed) * (k < up ? 1 : 0.4) : 0; return [A[0] + (B[0] - A[0]) * h, A[1] + (B[1] - A[1]) * h + w, A[2] + (B[2] - A[2]) * steep + w * 0.5 + (k === up ? -0.1 : 0.04), s]; })); } gone += l; }
  const tone = (s, h) => { const t = (0.5 + 0.5 * Math.sin(s * 0.8 + h * 3) * Math.sin(s * 2.1 - h * 2)) * (looks.length - 1), i = Math.min(looks.length - 2, Math.floor(t)); return looks[i].map((v, k) => (v + (looks[i + 1][k] - v) * (t - i)) * (0.82 + 0.3 * chance(Math.round(s * 7) + Math.round(h * 9) * 3.3))); };
  for (let i = 1; i < rows.length; i++) for (let k = 0; k < up; k++) { const q = [rows[i - 1][k], rows[i][k], rows[i][k + 1], rows[i - 1][k + 1]]; m.flat(f, q.map((p) => p.slice(0, 3)), [0, 0.5, 1], { ...of('concrete', 0xffffff), color: tone(q[0][3], k / up) }); }
  if (m.level > 1) for (let i = 1; i < rows.length; i++) { const [p, q] = [rows[i - 1][0], rows[i][0]], h = (j) => 0.05 + 0.06 * chance(j * 1.9 + seed); m.flat(f, [[p[0], p[1] + 0.05, p[2] - h(i - 1)], [q[0], q[1] + 0.05, q[2] - h(i)], [q[0], q[1] - 0.12, q[2] + 0.05], [p[0], p[1] - 0.12, p[2] + 0.05]], [0, 0.6, 1], lip); }
}

// The body of an outcrop behind its slabs, dark where it shows in the cracks between them (the crag above Chafford, P1629): the survey's surface inside `ring` [x, z], `down` below it, rough and broken. land: (x, z) => its height; the slabs themselves are `torSlab`s set into it.
export function rockBody(m, ring, land, { down = 0.3, tones = [0x5f5850, 0x6d655b, 0x524c45], seed = 1 } = {}) {
  const f = new Frame(0, 0, 1, 0), looks = tones.map((h) => of('concrete', h)), xs = ring.map((p) => p[0]), zs = ring.map((p) => p[1]), [A, B, C, D] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)], s = m.level > 2 ? 0.35 : m.level > 1 ? 0.7 : 1.5, at = (i, j) => { const x = A + i * s, z = C + j * s, w = (k) => s * 0.5 * (chance(i * 3.1 + j * 7.7 + k + seed) - 0.5); return [x + w(1), z + w(2), land(x, z) - down + w(3) * 0.8]; };
  for (let i = 0; A + i * s < B; i++) for (let j = 0; C + j * s < D; j++) { if (!inside(ring, A + (i + 0.5) * s, C + (j + 0.5) * s)) continue; const q = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], look = looks[Math.floor(chance(i * 1.9 + j * 5.3 + seed) * looks.length)]; for (const [a, b, c] of [[0, 1, 2], [0, 2, 3]]) { const [p, r, t] = [q[a], q[b], q[c]], v = r.map((e, k) => e - p[k]), w = t.map((e, k) => e - p[k]), n = [v[1] * w[2] - v[2] * w[1], v[2] * w[0] - v[0] * w[2], v[0] * w[1] - v[1] * w[0]], up = n[2] < 0 ? -1 : 1; m.flat(f, [p, r, t], n.map((e) => e * up), look); } }
}
