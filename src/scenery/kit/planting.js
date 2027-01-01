// Plants of a place, from its rows in tools/scenery/own/ or given in the house's own frame. The plants themselves are in garden.js.
import { clippedHedge, plant } from '../garden.js';
import { chance } from '../kit.js';
import own from '../made/own.gen.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { oval } from '../thicket.js';
import { of, xz } from './basics.js';

// The plants of a place by its name in tools/scenery/own/: all of them close to, and from further off only those a metre or more across.
export const grow = (m, name) => { const rows = own.gardens[name] ?? []; if (m.level > 0) plant(m.mesh, m.level > 1 ? rows : rows.filter((r) => r[4] >= (m.level < 1 ? 0.97 : 0.9)), m.level); };

// The plants of a garden: from afar only what is big enough to tell.
const BIG = new Set(['bush', 'roundbush', 'leafy', 'silverbush', 'laurel', 'mirrorbush', 'cabbage', 'mophead', 'hebe', 'olearia', 'euonymus']);
// The same, where a garden is thick: from further off only its big shrubs and palms, every other one.
export const growBig = (m, name) => { const rows = own.gardens[name] ?? [], big = rows.filter((r) => BIG.has(r[0]) && r[4] > 1.5); plant(m.mesh, m.level > 1 ? rows : m.level < 1 ? big.filter((r) => !['cabbage', 'mophead'].includes(r[0])) : big.filter((r, i) => (r[0] === 'cabbage' ? r[4] > 4 : i % 2 === 0)), m.level); };

// The same, for gardens of low cushions: from further off only the tall shrubs and palms.
export const growTall = (m, name) => { const rows = own.gardens[name] ?? [], tall = rows.filter((r) => ['roundbush', 'olearia', 'cabbage', 'pelargonium', 'daisybush', 'redfuchsia', 'flax'].includes(r[0]) && r[4] > 1.2); plant(m.mesh, m.level > 1 ? rows : tall, m.level); };

// Plants given in a frame, on ground that is the model's own: [kind, u, o, y, size, turn].
export const set = (m, f, rows) => plant(m.mesh, rows.map(([kind, u, o, y, size, turn = 0]) => { const [x, , z] = f.at(u, o, 0); return [kind, x, z, y, size, turn + Math.atan2(f.n[1], f.n[0])]; }), m.level, true);

// A clipped hedge along [u, o] places at height y; how: as `clippedHedge` in garden.js.
export const hedgeAlong = (m, f, line, y, how) => clippedHedge(m.mesh, line.map(([u, o]) => { const [x, , z] = f.at(u, o, 0); return [x, z, y]; }), how, m.level);

const LEAFY = [0x5c7029, 0x6d802f, 0x4a5f25, 0x7a8638, 0x3f5422];
const BENEATH = [0x4a5c23, 0x586b2a, 0x3c4e1e];
const STRAW = [0x8f8850, 0x7f8046];
// A mat of low growth in frame f from u0 to u1, between o = from(u) and to(u): one lumpy sheet over the `land` (u, o => height), with leaves standing out of it close to: lawn, green bank or dry grass. rough: how deep its lumps are; thick: leaves a square metre; tall: how many of them are long blades, and `long` how long those are; lip: what it rises by at its far edge.
export function mat(m, f, [u0, u1], from, to, land, { lip = () => 0, rough = 1, thick = 26, tall = 0.07, long = 0.42, leaves = LEAFY, under = BENEATH, blades = STRAW, step = m.level > 2 ? 0.5 : m.level > 1 ? 1.2 : 4, leaf = 1 } = {}) {
  const GREENS = leaves.map((h) => of('render', h)), BASE = under.map(lin), grass = blades.map((h) => of('render', h));
  const lump = (u, o) => rough * (0.24 + 0.13 * Math.sin(u * 1.7 + o * 0.9) * Math.sin(o * 1.9 - u * 0.6) + 0.1 * Math.sin(u * 3.9 - o * 2.7) + 0.09 * chance(Math.round(u * 4) * 3.1 + Math.round(o * 4) * 7.7));
  const color = ([x, , z]) => { const t = 0.5 + 0.5 * Math.sin(x * 0.9 + z * 0.37) * Math.sin(z * 1.1 - x * 0.5), [a, b] = t > 0.5 ? [BASE[0], BASE[1]] : [BASE[2], BASE[0]], k = (t * 2) % 1; return a.map((v, i) => v + (b[i] - v) * k); };
  const n = Math.max(1, Math.round((u1 - u0) / step)), k = Math.max(2, Math.round((to((u0 + u1) / 2) - from((u0 + u1) / 2)) / step)), at = (i, j) => { const u = u0 + ((u1 - u0) * i) / n, o = from(u) + ((to(u) - from(u)) * j) / k, rim = i === 0 || j === 0 || i === n ? 0 : j === k ? 0.5 : 1; return [u, o, land(u, o) + (rim ? lump(u, o) * rim + 0.08 : -0.06) + (j === k ? lip(u, o) : 0)]; };
  // one sheet with its normals from its neighbours, so that it is lit as something soft
  const M = m.mesh, first = M.vertices, e = 0.3; for (let i = 0; i <= n; i++) for (let j = 0; j <= k; j++) {
    const [u, o, y] = at(i, j), p = f.at(u, o, y), du = (land(u + e, o) + lump(u + e, o) - land(u - e, o) - lump(u - e, o)) / (2 * e), dv = (land(u, o + e) + lump(u, o + e) - land(u, o - e) - lump(u, o - e)) / (2 * e), l = Math.hypot(du, dv, 1), c = color(p), q = 0.72 + Math.min(0.5, Math.max(0, lump(u, o)));
    M.position.push(...p); M.normal.push((-du * f.t[0] - dv * f.n[0]) / l, 1 / l, (-du * f.t[1] - dv * f.n[1]) / l); M.color.push(...c.map((v) => v * q)); M.uv.push(u, o); M.face.push(0, 0); M.kind.push(LAYER.limewash, 0, 0, 0);
    if (i && j) { const d = first + i * (k + 1) + j; M.index.push(d, d - 1, d - k - 2, d, d - k - 2, d - k - 1); }
  }
  if (m.level < 3) return;
  const many = Math.round((u1 - u0) * (to(u0) - from(u0)) * thick);
  for (let i = 0; i < many; i++) {
    const q = (v) => chance(i * 1.37 + v * 19.1 + u0), u = u0 + 0.1 + (u1 - u0 - 0.2) * q(1), a = from(u), b = to(u), o = a + 0.1 + (b - a - 0.15) * q(2), y = land(u, o) + lump(u, o) + 0.03, t = q(3) * 6.283, high = q(4) > 1 - tall, w = (high ? 0.035 : 0.11) * leaf, h = high ? long * (tall > 0.2 ? 0.6 + 0.6 * q(8) : 1) : (0.16 + 0.1 * q(5)) * leaf, [x, , z] = f.at(u, o, 0), c = Math.cos(t), s = Math.sin(t), g = 0.75 + 0.45 * q(6);
    m.mesh.blade([[x - c * w, y - 0.04, z - s * w], [x + c * w, y - 0.04, z + s * w], [x - s * h * 0.7, y + h, z + c * h * 0.7]], [-s * 0.35, 1, c * 0.35], high ? grass[i % grass.length] : GREENS[Math.floor(q(7) * GREENS.length)], [g * 0.65, g * 0.65, g * 1.2]);
  }
}

// Leaf colours of a rose gone wild, some of it bronze, for `thicket` and `leafMound`.
export const BRIER = [0x4c662c, 0x5f7c36, 0x3a5224, 0x72904a, 0x5c6a30, 0x88994c, 0x6b5a34].map((c) => of('render', c));
// Leaf colours of brambles and ivy, plain green, for the same.
export const BUSHY = [0x3f5f2c, 0x527838, 0x2f4a22, 0x678c42, 0x466a30].map((c) => of('render', c));
const AFAR = [0x3a5228, 0x445e2f, 0x34491f].map((c) => of('render', c)); // what the leaves come to, seen from further off
const INSIDE = of('render', 0x26351a);
const OVER_ALL = new Frame(0, 0, 1, 0);
const slow = (x, z, s) => { const n = (p, q) => chance(Math.floor(p) * 1.7 + Math.floor(q) * 9.1 + s), a = x - Math.floor(x), b = z - Math.floor(z), e = a * a * (3 - 2 * a), g = b * b * (3 - 2 * b); return (n(x, z) * (1 - e) + n(x + 1, z) * e) * (1 - g) + (n(x, z + 1) * (1 - e) + n(x + 1, z + 1) * e) * g; }; // 0 to 1, changing slowly from place to place
const lumpy = (x, z) => 0.42 * (slow(x * 1.3, z * 1.3, 3) - 0.5) + 0.22 * (slow(x * 3.1, z * 3.1, 7) - 0.5);
// A garden grown over into one thicket of shrubs and climbers, leaf by leaf, over ground given in squares: at: [x, z] of the first; cell: metres to a square; base: the height nothing stands for;
// heights: rows of centimetres over base its leaves reach, 0 where there are none; foot: how low its sides come; wild: (x, z) => how much more of it is brier there. Gives back (x, z) => how high it stands.
export function thicket(m, { at: [X, Z], cell = 0.5, base, heights, foot, wild = () => 0, brier = BRIER, bush = BUSHY, leaves = 1520 }) {
  const near = m.level > 2, fine = m.level > 1, f = OVER_ALL, v = (i, j) => heights[j]?.[i] || 0;
  const over = (x, z) => { const a = (x - X) / cell, b = (z - Z) / cell, i = Math.floor(a), j = Math.floor(b), q = [v(i, j), v(i + 1, j), v(i, j + 1), v(i + 1, j + 1)]; return q.every(Boolean) ? base + ((q[0] * (1 - a + i) + q[1] * (a - i)) * (1 - b + j) + (q[2] * (1 - a + i) + q[3] * (a - i)) * (b - j)) / 100 + lumpy(x, z) : -Infinity; };
  if (m.level < 0.5) return over;
  for (let j = -1; j < heights.length; j++) for (let i = -1; i < heights[0].length; i++) {
    const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], h = c.map(([a, b]) => v(a, b)), all = h.filter(Boolean); if (!all.length) continue;
    const low = Math.min(Math.min(...all) / 100 + base - 0.3, foot), p = c.map(([a, b], k) => { const x = X + a * cell, z = Z + b * cell; return [x, z, h[k] ? base + h[k] / 100 + lumpy(x, z) : low]; }), sink = fine ? 0.16 : 0.02;
    for (const t of [[0, 1, 2], [0, 2, 3]]) m.flat(f, t.map((k) => [p[k][0], p[k][1], p[k][2] - sink]), [0, 0, 1], fine ? INSIDE : AFAR[(i * 3 + j + 4) % 3]); if (!fine) continue;
    const place = (a, b) => [0, 1, 2].map((k) => (p[0][k] * (1 - a) + p[1][k] * a) * (1 - b) + (p[3][k] * (1 - a) + p[2][k] * a) * b), gx = (p[1][2] + p[2][2] - p[0][2] - p[3][2]) / 2 / cell, gz = (p[3][2] + p[2][2] - p[0][2] - p[1][2]) / 2 / cell, slope = Math.hypot(1, gx, gz), N = [-gx / slope, -gz / slope, 1 / slope];
    for (let k = 0; k < cell * cell * (near ? leaves : leaves / 15) * Math.min(3, slope); k++) {
      const s = i * 131 + j * 977 + k * 1.37, q = place(chance(s), chance(s * 1.9 + 3)), e = chance(s * 2.7) * 0.2 - 0.08, rose = slow(q[0] * 0.8, q[1] * 0.8, 21) + wild(q[0], q[1]) > 0.5, set = rose ? brier : bush;
      oval(m, f, [q[0] + N[0] * e, q[1] + N[1] * e, q[2] + N[2] * e], [N[0] + 1.1 * (chance(s * 3.1) - 0.5), N[1] + 1.1 * (chance(s * 4.3) - 0.5), N[2] + 0.3], (near ? (rose ? 0.05 : 0.065) : 0.2) * (0.65 + 0.75 * chance(s * 5.9)), set[Math.floor(chance(s * 6.7) ** (rose ? 1.4 : 1) * set.length)], (0.55 + 2.4 * (e + 0.08)) * (0.85 + 0.3 * chance(s * 7.3)), s, false, true);
    }
    if (near) for (let k = 0; k < 2; k++) { // new shoots that stand out of it
      const s = i * 31 + j * 57 + k * 7.7; if (chance(s) > 0.55) continue; const q = place(chance(s + 1), chance(s + 2)), L = 0.16 + 0.34 * chance(s + 3) ** 2, a = chance(s + 4) * 6.283, w = 0.25 + 0.5 * chance(s + 5), tip = (t) => [q[0] + Math.cos(a) * w * L * t * t, q[1] + Math.sin(a) * w * L * t * t, q[2] + L * t];
      m.mesh.bar(f.at(...tip(0)), f.at(...tip(1)), 0.004, brier[4], 3); for (let b = 0; b < 9; b++) oval(m, f, tip(0.25 + b * 0.094), [Math.cos(b * 2.4), Math.sin(b * 2.4), 0.7], 0.05 - b * 0.0025, brier[b > 6 ? 6 : b % 4], 1.05, s + b, true, true);
    }
  }
  return over;
}

const CREAMY = of('render', 0xd8d3ae);
// One round shrub of the thicket's leaves standing by itself, foot at y, r across from its middle and h high. flowers: how many of its leaves are small cream flowers, 0 to 1.
export function leafMound(m, [x, z, y], r, h, { looks = BUSHY, flowers = 0, flower = CREAMY, seed = 1 } = {}) {
  if (m.level < 0.5) return; const near = m.level > 2, fine = m.level > 1, f = OVER_ALL, e = fine ? 0.84 : 1, n = fine ? 8 : 6, at = (a, b, k = 1) => { const R = r * (1 + 0.16 * Math.sin(a * 3 + seed) + 0.08 * Math.sin(a * 7)) * k; return [x + Math.cos(a) * Math.cos(b) ** 0.6 * R, z + Math.sin(a) * Math.cos(b) ** 0.6 * R, y + Math.sin(b) * h * k]; };
  for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { const [a, b] = [i, i + 1].map((q) => (q / n) * 6.28318), [c, d] = [j, j + 1].map((q) => (q / 3) * 1.5); m.flat(f, [at(a, c, e), at(b, c, e), at(b, d, e), at(a, d, e)], [Math.cos(a + 0.4), Math.sin(a + 0.4), 0.3 + j * 0.5], fine ? INSIDE : AFAR[seed % 3]); }
  if (fine) for (let i = 0; i < r * (r + h) * (near ? 2600 : 170); i++) { const s = seed * 313 + i * 1.37, a = chance(s) * 6.28318, b = Math.asin(chance(s * 1.9 + 2)), bloom = chance(s * 9.1) < flowers; oval(m, f, at(a, b, 0.86 + 0.24 * chance(s * 2.7)), [Math.cos(a) * Math.cos(b) + chance(s * 3.1) - 0.5, Math.sin(a) * Math.cos(b) + chance(s * 4.3) - 0.5, Math.sin(b) + 0.3], (near ? (bloom ? 0.035 : 0.06) : 0.18) * (0.65 + 0.7 * chance(s * 5.9)), bloom ? flower : looks[Math.floor(chance(s * 6.7) * looks.length)], 0.6 + 0.6 * chance(s * 7.3), s, false, true); }
}

const PETAL = of('render', 0xf4f2ea);
const PETAL_HEART = of('render', 0xefe8c8);
// Full-blown roses on a thicket, each where a photograph has it: eye is where the photograph was taken from, rays which way each flower lies from there, over what `thicket` gave back.
export function roseHeads(m, over, eye, rays, { petal = PETAL, heart = PETAL_HEART, size = 0.055 } = {}) {
  if (m.level < 3) return;
  for (const [i, d] of rays.entries()) {
    const at = (t) => eye.map((v, n) => v + d[n] * t); let t = 1.5; while (t < 22 && at(t)[1] > over(at(t)[0], at(t)[2]) + 0.17) t += 0.03; if (t >= 22) continue; const [x, y, z] = at(t), r = size * (0.85 + 0.35 * chance(i * 3.3));
    for (let k = 0; k < 9; k++) { const a = k * 2.4 + i, e = k < 5 ? 0.5 : 0.15; oval(m, OVER_ALL, [x + Math.cos(a) * 0.012, z + Math.sin(a) * 0.012, y], [Math.cos(a) * e - 0.5 * d[0], Math.sin(a) * e - 0.5 * d[2], 0.75], r, k > 6 ? heart : petal, 1, i * 11 + k, true); }
  }
}

const PALM_BARK = of('rubble', 0x8f7c66);
// The bare trunk of an old cabbage palm that forks: at [x, z], from y0 to the fork, then a bough to each of heads [turn, how far out, height]. Put a `darkcrown` or `crown` on each in the garden's rows.
export function forkedTrunk(m, [x, z], y0, fork, heads, { r = 0.21, look = PALM_BARK } = {}) {
  if (m.level < 1) return; const n = m.level > 2 ? 10 : m.level > 1 ? 6 : 3, bar = (a, b, w) => m.mesh.bar(a, b, w, look, n); bar([x, y0, z], [x, y0 + 0.7, z], r * 1.28); bar([x, y0 + 0.6, z], [x, fork, z], r);
  for (const [t, d, y] of heads) { const at = (k, h) => [x + Math.cos(t) * d * k, h, z + Math.sin(t) * d * k], q = at(0.58, fork + (y - fork) * 0.45); bar([x, fork - 0.05, z], q, r * 0.52); bar(q, at(1, y), r * 0.4); }
}

// A palm or yucca of its own shape: a trunk from `low` to `fork` ([u, o, y]), a branch to each of `heads` [u, o, y, size], a crown of `kind` on it, and `skirt` dead leaves hanging against the trunk. far: the colour of its heads from further off.
export function palmTree(m, f, { low, fork, r = 0.1, heads, kind = 'palecrown', bark = of('concrete', 0x8c8070), far = 0x66763c, skirt = 0 }) {
  if (m.level < 0.5) return; const fine = m.level > 1, near = m.level > 2, rows = [], dry = [0x9b8a63, 0x857452, 0xb29f74, 0x6f6046].map((h) => of('render', h)), A = f.at(...low), B = f.at(...fork);
  m.mesh.bar(A, B, r, bark, near ? 12 : 5);
  for (const [u, o, y, s] of heads) {
    const [x, , z] = f.at(u, o, 0); if (fine || heads.length > 1) m.mesh.bar([B[0], B[1] - 0.1, B[2]], [x, y, z], r * 0.75, bark, near ? 9 : 4);
    if (fine) rows.push([kind, x, z, y, s, u * 7 + o, 0]); else m.mesh.lathe({ x, z, sides: 5, rings: [[0.001, y - s * 0.38], [s * 0.42, y - s * 0.1], [s * 0.34, y + s * 0.3], [0.001, y + s * 0.47]], ...of('render', far) });
  }
  if (fine) for (let i = 0, k = near ? skirt : Math.round(skirt / 4); i < k; i++) { // longest and thickest just under the head
    const q = (i * 0.618) % 1, a = i * 2.4, c = Math.cos(a), s = Math.sin(a), t = 1 - q * 0.5, [x, y, z] = A.map((v, j) => v + (B[j] - v) * t), high = q < 0.35, l = (high ? 0.75 : 0.4) + 0.4 * ((i * 0.37) % 1), v = near ? 0.024 : 0.045, R0 = r + 0.01, R1 = r + 0.05 + (high ? 0.24 : 0.12) * ((i * 0.71) % 1);
    m.mesh.blade([[x + c * R0 - s * v, y, z + s * R0 + c * v], [x + c * R0 + s * v, y, z + s * R0 - c * v], [x + c * R1, y - l, z + s * R1]], [c, 0.3, s], dry[i % 4], [0.9, 0.9, 0.65]);
  }
  plant(m.mesh, rows, m.level, true);
}

const LIMB_BARK = of('concrete', 0x7a6b59);
// An old cabbage palm built limb by limb, as a photograph has it: its trunk at `at` [u, o] from `foot` to `fork`, r thick, a limb to each of `heads` [u, o, y, size], and its dead flower stalks where `plumes` [u, o, y] says. kind: the leaves, a head of garden.js.
export function forkedPalm(m, f, { at: [u, o], foot, fork, r = 0.12, heads, plumes = [], kind = 'darkcrown', plume = 0.62 }) {
  if (m.level < 1) return; const near = m.level > 2, fine = m.level > 1, S = near ? 12 : 5, rows = [], put = (name, [a, b, y], size, turn) => { const [x, z] = xz(f, a, b); rows.push([name, x, z, y, size, turn, 0]); };
  m.mesh.bar(f.at(u, o, foot - 0.3), f.at(u, o, foot + 0.3), r * 1.3, LIMB_BARK, S); m.mesh.bar(f.at(u, o, foot + 0.2), f.at(u, o, fork), r, LIMB_BARK, S); if (!fine) m.mesh.bar(f.at(u, o, fork - 0.1), f.at(heads[0][0], heads[0][1], heads[0][2]), r * 0.8, LIMB_BARK, S);
  heads.forEach(([a, b, y, s], i) => { if (!fine && i > 2) return; if (fine && heads.length > 1) { const knee = [u + (a - u) * 0.65, o + (b - o) * 0.65, fork + (y - fork) * 0.5]; m.mesh.bar(f.at(u, o, fork - 0.1), f.at(...knee), r * 0.55, LIMB_BARK, near ? 8 : 4); m.mesh.bar(f.at(...knee), f.at(a, b, y - 0.1), r * 0.42, LIMB_BARK, near ? 7 : 4); } put(kind, [a, b, y], s * (fine ? 1 : 1.3), i * 1.7 + u); });
  if (fine) plumes.forEach((p, i) => { if (near || i % 2) for (let k = 0; k < (near ? 4 : 1); k++) { const q = (v) => (chance(i * 3.7 + k * 1.9 + v) - 0.5) * plume * (near ? 1.5 : 0); put('tanplume', [p[0] + q(1), p[1] + q(2), p[2] + q(3)], plume * (near ? 0.62 : 1), i * 2.3 + k); } }); plant(m.mesh, rows, fine ? m.level : 1, true);
}
