// Plants of a place, from its rows in tools/scenery/own/ or given in the house's own frame. The plants themselves are in garden.js.
import own from '../made/own.gen.js';
import { clippedHedge, plant } from '../garden.js';
import { fernsNow } from '../season.js';
import { chance } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { inside, of, xz } from './basics.js';
import { noise } from '../hewn.js';
import { sways } from '../sway.js';
import { oval, frond, sward } from '../thicket.js';

// The plants of a place by its name in tools/scenery/own/: all of them close to, and from further off only those a metre or more across.
export const grow = (m, name) => { const rows = own.gardens[name] ?? []; if (m.level > 0) plant(m.mesh, m.level > 1 ? rows : rows.filter((r) => r[4] >= (m.level < 1 ? 0.97 : 0.9) || r[0] === 'olearhead'), m.level); };

const DOME = of('render', 0x4c6c2e);
// The great leafy shrubs of a place (`limeshrub`, `whorlshrub` and others made by `leaved`), which have a lighter shape of their own for the middle distance, and are plain green domes from afar.
export function growShrubs(m, name) {
  const rows = own.gardens[name] ?? []; if (m.level >= 1) plant(m.mesh, rows, m.level === 2 ? 1.5 : m.level);
  else if (m.level > 0) for (const [, x, z, y, size, , up = 0] of rows) { const r = size * 0.55, h = size * 1.05, b = y + up; m.mesh.lathe({ x, z, sides: 6, rings: [[r * 0.9, b - 0.1], [r, b + h * 0.5], [r * 0.7, b + h * 0.85], [0.01, b + h]], ...DOME }); }
}

// The plants of a garden: from afar only what is big enough to tell.
const BIG = new Set(['bush', 'roundbush', 'leafy', 'silverbush', 'laurel', 'mirrorbush', 'cabbage', 'mophead', 'hebe', 'olearia', 'euonymus']);
// The same, where a garden is thick: from further off only its big shrubs and palms, every other one.
export const growBig = (m, name) => { const rows = own.gardens[name] ?? [], big = rows.filter((r) => BIG.has(r[0]) && r[4] > 1.5); plant(m.mesh, m.level > 1 ? rows : m.level < 1 ? big.filter((r) => !['cabbage', 'mophead'].includes(r[0])) : big.filter((r, i) => (r[0] === 'cabbage' ? r[4] > 4 : i % 2 === 0)), m.level); };

// The same, for gardens of low cushions: from further off only the tall shrubs and palms. thin: leaves out every other small one from the middle distance on.
export const growTall = (m, name, thin = false) => { const rows = own.gardens[name] ?? [], tall = rows.filter((r) => ['roundbush', 'olearia', 'cabbage', 'pelargonium', 'daisybush', 'redfuchsia', 'flax'].includes(r[0]) && r[4] > 1.2); plant(m.mesh, m.level > 2 ? rows : m.level > 1 ? (thin ? rows.filter((r, i) => r[4] > 1.2 || i % 2) : rows) : tall, m.level); };

// Plants given in a frame, on ground that is the model's own: [kind, u, o, y, size, turn].
export const set = (m, f, rows) => plant(m.mesh, rows.map(([kind, u, o, y, size, turn = 0]) => { const [x, , z] = f.at(u, o, 0); return [kind, x, z, y, size, turn + Math.atan2(f.n[1], f.n[0])]; }), m.level, true);

// A clipped hedge along [u, o] places at height y; how: as `clippedHedge` in garden.js.
export const hedgeAlong = (m, f, line, y, how) => clippedHedge(m.mesh, line.map(([u, o]) => { const [x, , z] = f.at(u, o, 0); return [x, z, y]; }), how, m.level);

const LEAFY = [0x5c7029, 0x6d802f, 0x4a5f25, 0x7a8638, 0x3f5422];
const BENEATH = [0x4a5c23, 0x586b2a, 0x3c4e1e];
const STRAW = [0x8f8850, 0x7f8046];
// A mown lawn lying level at y from o0 to o1 (numbers, or functions of u where its edges bend), where the game's own ground falls short of it: nearly flat, with short blades close to (P1258, P1321).
export function mownLawn(m, f, [u0, u1], o0, o1, y, { seed = 1, leaves = [0x56662c, 0x616f32, 0x4b5b27, 0x6c7838], under = [0x4c5d28, 0x57672e, 0x435320], grass = 0 } = {}) { // grass: blades standing to a square metre, for a lawn with a photograph's camera on it
  const A = typeof o0 === 'function' ? o0 : () => o0, B = typeof o1 === 'function' ? o1 : () => o1, n = A() === o0 && B() === o1 ? 1 : Math.ceil((u1 - u0) / (m.level > 1 ? 0.6 : 2.5)); for (let i = 0; i < n; i++) { const p = u0 + 0.02 + ((u1 - u0 - 0.04) * i) / n, q = u0 + 0.02 + ((u1 - u0 - 0.04) * (i + 1)) / n, lo = Math.max(A(p), A(q)), hi = Math.min(B(p), B(q)); if (hi - lo > 0.1) m.box(f, p, q, lo + 0.02, hi - 0.02, y - 0.6, y - 0.03, of('render', under[0]), { back: true }); }
  if (m.level > 1) mat(m, f, [u0, u1], A, B, (u, o) => y - 0.03 + 0.012 * Math.sin(u * 2.3 + o * 1.7 + seed), { rough: 0.1, thick: grass ? 0 : 70, tall: 0.5, long: 0.09, leaf: 0.35, leaves, under, blades: leaves, ...(grass && { layer: LAYER.render }) });
  if (grass) { const k = Array.from({ length: 13 }, (_, i) => u0 + 0.05 + ((u1 - u0 - 0.1) * i) / 12); sward(m, f, { ring: [...k.map((u) => [u, A(u) + 0.05]), ...k.reverse().map((u) => [u, B(u) - 0.05])], floor: () => y + 0.07, many: grass, high: [0.03, 0.085], wide: 0.008, thin: 0.05, fine: true, looks: leaves.map((h) => of('render', h)), seed }); }
}

// A mat of low growth in frame f from u0 to u1, between o = from(u) and to(u): one lumpy sheet over the `land` (u, o => height), with leaves standing out of it close to: lawn, green bank or dry grass. rough: how deep its lumps are; thick: leaves a square metre; tall: how many of them are long blades, and `long` how long those are; lip: what it rises by at its far edge.
export function mat(m, f, [u0, u1], from, to, land, { lip = () => 0, rough = 1, thick = 26, tall = 0.07, long = 0.42, leaves = LEAFY, under = BENEATH, blades = STRAW, step = m.level > 2 ? 0.5 : m.level > 1 ? 1.2 : 4, leaf = 1, layer = LAYER.limewash } = {}) {
  const GREENS = leaves.map((h) => of('render', h)), BASE = under.map(lin), grass = blades.map((h) => of('render', h));
  const lump = (u, o) => rough * (0.24 + 0.13 * Math.sin(u * 1.7 + o * 0.9) * Math.sin(o * 1.9 - u * 0.6) + 0.1 * Math.sin(u * 3.9 - o * 2.7) + 0.09 * chance(Math.round(u * 4) * 3.1 + Math.round(o * 4) * 7.7));
  const color = ([x, , z]) => { const t = 0.5 + 0.5 * Math.sin(x * 0.9 + z * 0.37) * Math.sin(z * 1.1 - x * 0.5), [a, b] = t > 0.5 ? [BASE[0], BASE[1]] : [BASE[2], BASE[0]], k = (t * 2) % 1; return a.map((v, i) => v + (b[i] - v) * k); };
  const n = Math.max(1, Math.round((u1 - u0) / step)), k = Math.max(2, Math.round((to((u0 + u1) / 2) - from((u0 + u1) / 2)) / step)), at = (i, j) => { const u = u0 + ((u1 - u0) * i) / n, o = from(u) + ((to(u) - from(u)) * j) / k, rim = i === 0 || j === 0 || i === n ? 0 : j === k ? 0.5 : 1; return [u, o, land(u, o) + (rim ? lump(u, o) * rim + 0.08 : -0.06) + (j === k ? lip(u, o) : 0)]; };
  // one sheet with its normals from its neighbours, so that it is lit as something soft
  const M = m.mesh, first = M.vertices, e = 0.3; for (let i = 0; i <= n; i++) for (let j = 0; j <= k; j++) {
    const [u, o, y] = at(i, j), p = f.at(u, o, y), du = (land(u + e, o) + lump(u + e, o) - land(u - e, o) - lump(u - e, o)) / (2 * e), dv = (land(u, o + e) + lump(u, o + e) - land(u, o - e) - lump(u, o - e)) / (2 * e), l = Math.hypot(du, dv, 1), c = color(p), q = 0.72 + Math.min(0.5, Math.max(0, lump(u, o)));
    M.position.push(...p); M.normal.push((-du * f.t[0] - dv * f.n[0]) / l, 1 / l, (-du * f.t[1] - dv * f.n[1]) / l); M.color.push(...c.map((v) => v * q)); M.uv.push(u, o); M.face.push(0, 0); M.kind.push(layer, 0, 0, 0);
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
const AFAR = [0x3a5228, 0x445e2f, 0x34491f].map((c) => ({ ...of('render', c), whole: true })); // what the leaves come to, seen from further off
const INSIDE = of('render', 0x26351a);
const OVER_ALL = new Frame(0, 0, 1, 0);
const slow = (x, z, s) => { const n = (p, q) => chance(Math.floor(p) * 1.7 + Math.floor(q) * 9.1 + s), a = x - Math.floor(x), b = z - Math.floor(z), e = a * a * (3 - 2 * a), g = b * b * (3 - 2 * b); return (n(x, z) * (1 - e) + n(x + 1, z) * e) * (1 - g) + (n(x, z + 1) * (1 - e) + n(x + 1, z + 1) * e) * g; }; // 0 to 1, changing slowly from place to place
const lumpy = (x, z) => 0.42 * (slow(x * 1.3, z * 1.3, 3) - 0.5) + 0.22 * (slow(x * 3.1, z * 3.1, 7) - 0.5);
// A garden grown over into one thicket of shrubs and climbers, leaf by leaf, over ground given in squares: at: [x, z] of the first; cell: metres to a square; base: the height nothing stands for;
// heights: rows of centimetres over base its leaves reach, 0 where there are none; foot: how low its sides come, and no more than `deep` below its leaves, on ground that falls; wild: (x, z) => how much more of it is brier there; few: (x, z) => what share of the leaves is drawn there, each so much larger, 0 to 1, for the part nobody gets near; inside: the dark that shows between them. Gives back (x, z) => how high it stands.
export function thicket(m, { at: [X, Z], cell = 0.5, base, heights, foot, deep = Infinity, wild = () => 0, brier = BRIER, bush = BUSHY, leaves = 1520, few = () => 1, inside = INSIDE }) {
  const near = m.level > 2, fine = m.level > 1, f = OVER_ALL, v = (i, j) => heights[j]?.[i] || 0;
  const over = (x, z) => { const a = (x - X) / cell, b = (z - Z) / cell, i = Math.floor(a), j = Math.floor(b), q = [v(i, j), v(i + 1, j), v(i, j + 1), v(i + 1, j + 1)]; return q.every(Boolean) ? base + ((q[0] * (1 - a + i) + q[1] * (a - i)) * (1 - b + j) + (q[2] * (1 - a + i) + q[3] * (a - i)) * (b - j)) / 100 + lumpy(x, z) : -Infinity; };
  if (m.level < 0.5) return over;
  if (m.level < 1 && cell < 1.6) { // from afar three squares to one, each as high as the highest round it
    const n = 3, near = [-2, -1, 0, 1, 2], rows = Array.from({ length: Math.ceil(heights.length / n) + 1 }, (_, j) => Array.from({ length: Math.ceil(heights[0].length / n) + 1 }, (_, i) => Math.max(0, ...near.flatMap((b) => near.map((a) => v(i * n + a, j * n + b))))));
    thicket(m, { at: [X, Z], cell: cell * n, base, heights: rows, foot, deep: deep + 1.5 }); return over;
  }
  for (let j = -1; j < heights.length; j++) for (let i = -1; i < heights[0].length; i++) {
    const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], h = c.map(([a, b]) => v(a, b)), all = h.filter(Boolean); if (!all.length) continue;
    const low = Math.min(Math.min(...all) / 100 + base - 0.3, Math.max(foot, Math.min(...all) / 100 + base - deep)), p = c.map(([a, b], k) => { const x = X + a * cell, z = Z + b * cell; return [x, z, h[k] ? base + h[k] / 100 + lumpy(x, z) : low]; }), sink = fine ? 0.16 : 0.02;
    for (const t of [[0, 1, 2], [0, 2, 3]]) m.flat(f, t.map((k) => [p[k][0], p[k][1], p[k][2] - sink]), [0, 0, 1], fine ? inside : AFAR[(i * 3 + j + 4) % 3]); if (!fine) continue;
    // leaves lie on the same two triangles as the dark inside, or a cell with one low corner would hide its own
    const place = (a, b) => [0, 1, 2].map((k) => (a >= b ? p[0][k] + (p[1][k] - p[0][k]) * a + (p[2][k] - p[1][k]) * b : p[0][k] + (p[3][k] - p[0][k]) * b + (p[2][k] - p[3][k]) * a)), face = [[p[1][2] - p[0][2], p[2][2] - p[1][2]], [p[2][2] - p[3][2], p[3][2] - p[0][2]]].map(([x, z]) => { const l = Math.hypot(cell, x, z); return { steep: l / cell, n: [-x / l, -z / l, cell / l] }; }), slope = (face[0].steep + face[1].steep) / 2, share = near ? few(p[0][0], p[0][1]) : 1; // the sink is straight down, so on a steep side the leaves are put further out, clear of the dark inside
    for (let k = 0; k < cell * cell * (near ? leaves * share : leaves / 15) * Math.min(3, slope); k++) {
      const s = i * 131 + j * 977 + k * 1.37, [ta, tb] = [chance(s), chance(s * 1.9 + 3)], q = place(ta, tb), { n: N, steep } = face[ta >= tb ? 0 : 1], out = deep < 9 && steep > 1.3 ? 0.14 : 0, e = chance(s * 2.7) * 0.2 - 0.08, rose = slow(q[0] * 0.8, q[1] * 0.8, 21) + wild(q[0], q[1]) > 0.5, set = rose ? brier : bush;
      oval(m, f, [q[0] + N[0] * (e + out), q[1] + N[1] * (e + out), q[2] + N[2] * (e + out)], [N[0] + 1.1 * (chance(s * 3.1) - 0.5), N[1] + 1.1 * (chance(s * 4.3) - 0.5), N[2] + 0.3], (near ? (rose ? 0.05 : 0.065) / Math.sqrt(share) : 0.2) * (0.65 + 0.75 * chance(s * 5.9)), set[Math.floor(chance(s * 6.7) ** (rose ? 1.4 : 1) * set.length)], (0.55 + 2.4 * (e + 0.08)) * (0.85 + 0.3 * chance(s * 7.3)), s, false, true);
    }
    if (near) for (let k = 0; k < 2; k++) { // new shoots that stand out of it
      const s = i * 31 + j * 57 + k * 7.7; if (chance(s) > 0.55) continue; const q = place(chance(s + 1), chance(s + 2)), L = 0.16 + 0.34 * chance(s + 3) ** 2, a = chance(s + 4) * 6.283, w = 0.25 + 0.5 * chance(s + 5), tip = (t) => [q[0] + Math.cos(a) * w * L * t * t, q[1] + Math.sin(a) * w * L * t * t, q[2] + L * t];
      m.mesh.bar(f.at(...tip(0)), f.at(...tip(1)), 0.004, brier[4], 3); for (let b = 0; b < 9; b++) oval(m, f, tip(0.25 + b * 0.094), [Math.cos(b * 2.4), Math.sin(b * 2.4), 0.7], 0.05 - b * 0.0025, brier[b > 6 ? 6 : b % 4], 1.05, s + b, true, true);
    }
  }
  return over;
}

const CREAMY = of('render', 0xd8d3ae);
// One round shrub of the thicket's leaves standing by itself, foot at y, r across from its middle and h high. flowers: how many of its leaves are small flowers, 0 to 1, cream unless `flower` gives another look or a list of them; petal: how long such a flower is; many: leaves to a square metre, fewer drawn larger; afar: its colours from further off; thick: how many times as many without changing their size, for a tall one; size: a leaf's own; core: how near its dark middle comes to them, about 1 for a close glossy bush; inside: that middle's look, if not dark; crown: how many more leaves lie over its top, 1 as thick as its sides, for one looked down on; dapple: true for flowers and leaves seen from further off too, few and large.
export function leafMound(m, [x, z, y], r, h, { looks = BUSHY, flowers = 0, flower = CREAMY, many = 2600, thick = 1, size = 0.06, petal = 0.035, core = 0.84, afar = AFAR, inside = INSIDE, loose = 1, crown = 0, seed = 1, dapple = false } = {}) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, [x, y, z], 0.13, r + h);
  if (m.level < 0.5) return; const near = m.level > 2, fine = m.level > 1, f = OVER_ALL, e = fine ? core : 1, mix = dapple && m.level === 1, n = fine ? 8 : m.level < 1 ? 4 : 6, k3 = m.level < 1 ? 2 : 3, at = (a, b, k = 1) => { const R = r * (m.level < 1 ? 1.15 : 1) * (1 + 0.16 * Math.sin(a * 3 + seed) + 0.08 * Math.sin(a * 7)) * k; return [x + Math.cos(a) * Math.cos(b) ** 0.6 * R, z + Math.sin(a) * Math.cos(b) ** 0.6 * R, y + Math.sin(b) * h * k]; };
  for (let i = 0; i < n; i++) for (let j = 0; j < k3; j++) { const [a, b] = [i, i + 1].map((q) => (q / n) * 6.28318), [c, d] = [j, j + 1].map((q) => (q / k3) * 1.5); m.flat(f, [at(a, c, e), at(b, c, e), at(b, d, e), at(a, d, e)], [Math.cos(a + 0.4), Math.sin(a + 0.4), 0.3 + j * 0.5], fine ? inside : afar[seed % afar.length]); }
  if (fine && crown) m.flat(f, Array.from({ length: n }, (_, i) => at((i / n) * 6.28318, 1.5, e)), [0, 0, 1], inside);
  if (fine || mix) for (let i = 0; i < (r * (r + h) * thick + r * r * crown) * (near ? many : mix ? 26 : 170); i++) { const s = seed * 313 + i * 1.37, a = chance(s) * 6.28318, b = i < r * (r + h) * thick * (near ? many : mix ? 26 : 170) ? Math.asin(chance(s * 1.9 + 2)) : Math.acos(chance(s * 1.9 + 2) ** 0.83), bloom = chance(s * 9.1) < flowers; oval(m, f, at(a, b, core === 0.84 ? 0.86 + 0.24 * chance(s * 2.7) : core - 0.03 + 0.09 * chance(s * 2.7)), [Math.cos(a) * Math.cos(b) + loose * (chance(s * 3.1) - 0.5), Math.sin(a) * Math.cos(b) + loose * (chance(s * 4.3) - 0.5), Math.sin(b) + 0.3], (near ? (bloom ? petal : size) * Math.sqrt(2600 / many) : mix ? 0.38 : 0.18) * (0.65 + 0.7 * chance(s * 5.9)), bloom ? (Array.isArray(flower) ? flower[Math.floor(chance(s * 6.7) * flower.length)] : flower) : looks[Math.floor(chance(s * 6.7) * looks.length)], 0.6 + 0.6 * chance(s * 7.3), s, false, true); }
  stir();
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

// A palm or yucca of its own shape: a trunk from `low` to `fork` ([u, o, y]), a branch to each of `heads` [u, o, y, size], a crown of `kind` on it, and `skirt` dead leaves hanging against the trunk; limb: a branch's thickness for the trunk's, knee: how far each leans out (0 to 1) before it turns up. far: the colour of its heads from further off.
export function palmTree(m, f, { low, fork, r = 0.1, heads, kind = 'palecrown', bark = of('concrete', 0x8c8070), far = 0x66763c, skirt = 0, limb = 0.75, knee = 0 }) {
  if (m.level < 0.5) return; const fine = m.level > 1, near = m.level > 2, rows = [], dry = [0x9b8a63, 0x857452, 0xb29f74, 0x6f6046].map((h) => of('render', h)), A = f.at(...low), B = f.at(...fork);
  m.mesh.bar(A, B, r, bark, near ? 12 : 5);
  for (const [u, o, y, s] of heads) {
    const [x, , z] = f.at(u, o, 0); if (fine && knee) { const e = (v, w) => v + (w - v) * (0.5 + knee * 0.4), K = [e(B[0], x), B[1] + (y - B[1]) * (0.5 - knee * 0.15), e(B[2], z)]; m.mesh.bar([B[0], B[1] - 0.1, B[2]], K, r * limb * 1.2, bark, near ? 9 : 4); m.mesh.bar(K, [x, y, z], r * limb, bark, near ? 8 : 4); } else if (fine || heads.length > 1) m.mesh.bar([B[0], B[1] - 0.1, B[2]], [x, y, z], r * limb, bark, near ? 9 : 4);
    if (fine) rows.push([kind, x, z, y, s, u * 7 + o, 0]); else m.mesh.lathe({ x, z, sides: 5, rings: [[0.001, y - s * 0.38], [s * 0.42, y - s * 0.1], [s * 0.34, y + s * 0.3], [0.001, y + s * 0.47]], ...of('render', far) });
  }
  if (fine) for (let i = 0, k = near ? skirt : Math.round(skirt / 4); i < k; i++) { // longest and thickest just under the head
    const q = (i * 0.618) % 1, a = i * 2.4, c = Math.cos(a), s = Math.sin(a), t = 1 - q * 0.5, [x, y, z] = A.map((v, j) => v + (B[j] - v) * t), high = q < 0.35, l = (high ? 0.75 : 0.4) + 0.4 * ((i * 0.37) % 1), v = near ? 0.024 : 0.045, R0 = r + 0.01, R1 = r + 0.05 + (high ? 0.24 : 0.12) * ((i * 0.71) % 1);
    m.mesh.blade([[x + c * R0 - s * v, y, z + s * R0 + c * v], [x + c * R0 + s * v, y, z + s * R0 - c * v], [x + c * R1, y - l, z + s * R1]], [c, 0.3, s], dry[i % 4], [0.9, 0.9, 0.65]);
  }
  plant(m.mesh, rows, m.level, true);
}

const LIMB_BARK = of('concrete', 0x7a6b59);
// An old cabbage palm built limb by limb, as a photograph has it: its trunk at `at` [u, o] from `foot` to `fork`, r thick, a limb to each of `heads` [u, o, y, size], and its dead flower stalks where `plumes` [u, o, y] says. kind: the leaves, a head of garden.js; bloom: its flowers, `tanplume` going over or `creamplume` full out. fork: a height, or [u, o, y] where the trunk leans. afar: a colour, for a palm that stands so clear that it must still be there from far off.
export function forkedPalm(m, f, { at: [u, o], foot, fork, r = 0.12, heads, plumes = [], kind = 'darkcrown', plume = 0.62, bloom = 'tanplume', afar = null }) {
  if (m.level < 1) { if (afar && m.level > 0) { const [a, b] = xz(f, u, o), y = heads[0][2] - heads[0][3] * 0.55; m.mesh.lathe({ x: a, z: b, sides: 4, rings: [[0.2, foot - 0.3], [0.17, y]], ...LIMB_BARK }); for (const [a, b, y, s] of heads.slice(0, 2)) { const [x, z] = xz(f, a, b); lump(m, [x, y - s * 0.5, z], s * 0.6, s, afar); } } return; } const [fu, fo, fy] = Array.isArray(fork) ? fork : [u, o, fork]; const near = m.level > 2, fine = m.level > 1; if (!fine) r = Math.max(r, 0.13); const S = near ? 12 : 5, rows = [], put = (name, [a, b, y], size, turn) => { const [x, z] = xz(f, a, b); rows.push([name, x, z, y, size, turn, 0]); };
  m.mesh.bar(f.at(u, o, foot - 0.3), f.at(u, o, foot + 0.3), r * 1.3, LIMB_BARK, S); m.mesh.bar(f.at(u, o, foot + 0.2), f.at(fu, fo, fy), r, LIMB_BARK, S); if (!fine) m.mesh.bar(f.at(fu, fo, fy - 0.1), f.at(heads[0][0], heads[0][1], heads[0][2]), r * 0.8, LIMB_BARK, S);
  heads.forEach(([a, b, y, s], i) => { if (!fine && i > 2) return; if (fine && heads.length > 1) { const knee = [fu + (a - fu) * 0.65, fo + (b - fo) * 0.65, fy + (y - fy) * 0.5]; m.mesh.bar(f.at(fu, fo, fy - 0.1), f.at(...knee), r * 0.55, LIMB_BARK, near ? 8 : 4); m.mesh.bar(f.at(...knee), f.at(a, b, y - 0.1), r * 0.42, LIMB_BARK, near ? 7 : 4); } if (fine && heads.length === 1 && Array.isArray(fork)) m.mesh.bar(f.at(fu, fo, fy - 0.1), f.at(a, b, y), r * 0.9, LIMB_BARK, S); put(kind, [a, b, y], s * (fine ? 1 : 1.3), i * 1.7 + u); });
  if (fine) plumes.forEach((p, i) => { if (near || i % 2) for (let k = 0; k < (near ? 4 : 1); k++) { const q = (v) => (chance(i * 3.7 + k * 1.9 + v) - 0.5) * plume * (near ? 1.5 : 0); put(bloom, [p[0] + q(1), p[1] + q(2), p[2] + q(3)], plume * (near ? 0.62 : 1), i * 2.3 + k); } }); plant(m.mesh, rows, fine ? m.level : 1, true);
}

// A small tree grown open by the wind (Townshill, P1313): a stem from `foot` to `fork` at `at` [u, o], a limb to each of `heads` [u, o, y, size], and a loose ball of leaves on each with sky between.
export function boughTree(m, f, { at: [u, o], foot, fork, r = 0.08, heads }) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, f.at(u, o, foot), 0.12, Math.max(...heads.map((h) => h[2])) - foot, { whole: true });
  if (m.level < 1) return; const near = m.level > 2, fine = m.level > 1, A = f.at(u, o, fork); m.mesh.bar(f.at(u, o, foot - 0.3), A, r, LIMB_BARK, near ? 9 : 4);
  if (fine) for (const [a, b, y] of heads) { const B = f.at(a, b, y), K = A.map((v, i) => v + (B[i] - v) * (i === 1 ? 0.4 : 0.6)); m.mesh.bar(A, K, r * 0.5, LIMB_BARK, near ? 6 : 3); m.mesh.bar(K, B, r * 0.28, LIMB_BARK, near ? 5 : 3); }
  plant(m.mesh, heads.filter((h, i) => near || i % 2 === 0).map(([a, b, y, s], i) => { const [x, z] = xz(f, a, b); return ['bough', x, z, y, near ? s : s * 1.3, i * 1.7, 0]; }), fine ? m.level : 1, true);
  stir();
}

// An old palm, its two heads gone brown in the wind (P1240, P1241).
export function brownPalm(m, f, u, o, y, high) { if (m.level < 1) return; const B = of('rubble', 0x96897a), fork = f.at(u, o, y + high * 0.62), base = f.at(u, o, y - 0.2); m.mesh.bar(base, fork, 0.1, B, 7); for (const [a, h] of [[-0.35, 0.95], [0.4, 0.86]]) { const t = f.at(u + a, o - 0.1, y + high * h); m.mesh.bar(fork, t, 0.075, B, 6); plant(m.mesh, [['saltcrown', t[0], t[2], t[1], 1.7, a * 3]], m.level, true); } }

const BARK = of('rubble', 0x8f8474);
// A cabbage palm with a thin stem that forks low, each limb a small round head of blades; dead: bare limbs as well (P1311, P1251).
export function lowForkedPalm(m, f, u, o, y, high, heads, seed, dead = 0) {
  if (m.level < 1) { const [x, , z] = f.at(u, o, 0); m.mesh.bar(f.at(u, o, y - 0.3), f.at(u, o, y + high * 0.7), 0.13, BARK, 3); plant(m.mesh, [['roundbush', x, z, y + high * 0.5, high * 0.42, seed]], m.level, true); return; }
  const fine = m.level > 1, r = 0.055 + 0.012 * high, rnd = (i) => { const s = Math.sin(seed * 12.9 + i * 78.2) * 43758.5; return s - Math.floor(s); }, fork = high * 0.42, lean = 0.12 * (rnd(0) - 0.5) * high, F = f.at(u + lean * 0.4, o, y + fork), n = fine ? 7 : 4;
  m.mesh.bar(f.at(u, o, y - 0.3), F, r, BARK, n);
  for (let i = 0; i < heads + dead; i++) {
    const a = i * 2.39996 + seed, out = (0.1 + 0.135 * Math.sqrt(i)) * high * 0.55, top = y + high * (1 - 0.085 * i * (0.7 + 0.5 * rnd(i + 3))), at = (k) => f.at(u + lean * 0.4 + Math.cos(a) * out * k ** 0.7, o + Math.sin(a) * out * k ** 0.7, y + fork + (top - y - fork) * k), bare = i >= heads;
    if (fine) { m.mesh.bar(F, at(0.45), r * 0.62, BARK, 6); m.mesh.bar(at(0.45), at(1), r * 0.45, BARK, 5); } else m.mesh.bar(F, at(1), r * 0.5, BARK, 3); if (bare) continue;
    const [x, h, z] = at(1); plant(m.mesh, [['crown', x, z, h, 1.2 + 0.25 * rnd(i + 9), a * 3]], m.level, true);
  }
}

// A young cabbage palm, all blades from the ground (P1291).
export const youngPalm = (m, f, u, o, y, size) => { if (m.level < 2) return; const [x, , z] = f.at(u, o, 0); plant(m.mesh, [['crown', x, z, y + 0.12 * size, size, u]], m.level, true); };

const BUFF = [0xc3b184, 0xb19c6c, 0xcfc096, 0x9f8a5e, 0xd6c9a4].map((h) => of('concrete', h));
const luck = (n) => { const v = Math.sin(n * 91.7) * 43758.5453; return v - Math.floor(v); };
// Loose plumes of thin sprigs standing out of a palm's head at [x, y, z], each an arching stalk with the sprigs all round it.
export function flowerPlumes(m, [x, y, z], r, plumes, sprigs, seed) {
  for (let p = 0; p < plumes; p++) { const a = seed + p * 6.2832 / plumes + luck(seed + p), c = Math.cos(a), s = Math.sin(a), L = r * (1.15 + 0.3 * luck(seed + p * 3)), at = (t) => [x + c * L * t, y + L * (0.75 * t - 0.45 * t * t) + 0.1, z + s * L * t];
    for (let i = 0; i < sprigs; i++) { const t = 0.3 + 0.7 * luck(seed * 1.3 + i * 2.1 + p), q = at(t), b = i * 2.4, k = r * (0.34 - 0.12 * t) * (0.6 + 0.6 * luck(i + seed)), d = [Math.cos(b) * 0.8 + c * 0.4, 0.75 * Math.sin(b * 1.7) + 0.1, Math.sin(b) * 0.8 + s * 0.4], w = sprigs > 40 ? 0.035 : 0.055; m.mesh.blade([[q[0] - s * w, q[1], q[2] + c * w], [q[0] + s * w, q[1], q[2] - c * w], [q[0] + d[0] * k, q[1] + d[1] * k, q[2] + d[2] * k]], [d[0] * 0.5, 0.8, d[2] * 0.5], BUFF[(i + p) % 5], [0.75, 0.75, 1]); } }
}

// A cabbage palm with its tan flower heads (P1229): a grey trunk that forks, a great shock of leaves on each arm. heads: [along, out, height, size]; plumes: the same.
const BARK_PLUMEDPALM = of('rubble', 0x8f8577);
// A cabbage palm forking at `fork` of its height, its heads at [a, b, height, size] from its foot, and tan plumes of flowers.
export function plumedPalm(m, f, u, o, y, heads, plumes = [], fork = 0.55, { crown = 'darkcrown', thick = 0.13 } = {}) { // crown: which head of leaves; thick: half the trunk's width
  const at = (a, b, h) => { const [x, , z] = f.at(u + a, o + b, 0); return [x, h, z]; }, n = m.level > 2 ? 10 : m.level > 1 ? 7 : 3, mid = y + (Math.min(...heads.map((h) => h[2])) - y) * fork;
  m.mesh.bar(at(0, 0, y - 0.2), at(0.05, 0, mid), thick, BARK_PLUMEDPALM, n); for (const [a, b, h] of heads) m.mesh.bar(at(0.05, 0, mid - 0.06), at(a, b, h), thick * 0.65, BARK_PLUMEDPALM, n);
  const rows = (kind, l) => l.map(([a, b, h, size], i) => { const [x, , z] = at(a, b, 0); return [kind, x, z, h, size * (kind === 'tanplume' ? 1.3 : 1.12), i * 1.7]; }); plant(m.mesh, rows(crown, heads), m.level); if (m.level > 1) plant(m.mesh, rows('tanplume', plumes), m.level);
}

const PALM_STEM = of('boards', 0x8a7f6f);
const DEAD_LEAF = [0xa58a5c, 0x8d7448, 0xb89c6c, 0x756040].map((c) => of('render', c));
// The dead leaves that hang under a cabbage palm's head, `many` of them, folded down against its limb.
function deadLeaves(m, [x, y, z], across, many, seed) {
  for (let i = 0; i < many; i++) { const a = i * 2.39996 + seed, c = Math.cos(a), s = Math.sin(a), L = across * (0.24 + 0.2 * chance(i * 3.1 + seed)), out = L * (0.45 + 0.45 * chance(i * 1.7 + seed)), P = (t, w) => [x + c * (0.05 + out * t) - s * w, y - 0.05 + 0.12 * L * t - L * 0.85 * t * t, z + s * (0.05 + out * t) + c * w], n = [c * 0.7, 0.7, s * 0.7], look = DEAD_LEAF[i % 4]; for (const [t0, t1] of [[0, 0.5], [0.5, 1]]) m.mesh.blade([P(t0, -0.016), P(t0, 0.016), P(t1, t1 < 1 ? 0.016 : 0.003), P(t1, t1 < 1 ? -0.016 : -0.003)], n, look); }
}
// A cabbage palm (from afar with thicker stems, or they would not be drawn) as its photograph has it: trunks from the fork to each head, [u, o, height over the sea, how wide across]. thick: half the trunk's width; kind: which head of leaves; skirt: how many dead leaves hang under each head.
export function cabbagePalm(m, f, u, o, y, fork, heads, thick = 0.16, kind = 'crown', { skirt = 0 } = {}) {
  const bent = (q, t) => [0, 1, 2].map((j) => q[j] * 0.45 + t[j] * 0.55 + (j === 1 ? -0.15 : 0)); if (m.level < 1) { const q = f.at(u, o, fork); m.mesh.bar(f.at(u, o, y), q, 0.17, PALM_STEM, 3); for (const h of heads) { const t = f.at(h[0], h[1], h[2]), k = bent(q, t); if (Math.hypot(t[0] - q[0], t[1] - q[1], t[2] - q[2]) < 1.8) m.mesh.bar(q, t, 0.16, PALM_STEM, 3); else { m.mesh.bar(q, k, 0.16, PALM_STEM, 3); m.mesh.bar(k, t, 0.16, PALM_STEM, 3); } } return; } const B = of('rubble', 0x8d7f6d), far = m.level < 2, q = f.at(u, o, fork); m.mesh.bar(f.at(u, o, y - 0.3), q, far ? 0.16 : thick, B, far ? 4 : 9);
  (far ? heads.slice(0, 4) : heads).forEach(([a, b, h, s], i) => { const t = f.at(a, b, h), k = bent(q, t); m.mesh.bar(q, k, far ? 0.095 : thick * 0.6, B, far ? 3 : 7); m.mesh.bar(k, t, far ? 0.075 : thick * 0.47, B, far ? 3 : 7); plant(m.mesh, [[kind, t[0], t[2], t[1], s, i * 1.7]], m.level, true); if (m.level > 2) deadLeaves(m, t, s, skirt, i); });
}

// Rank grass and weeds along the foot of a wall: [from, to, how many, how high].
export const weeds = (m, f, rows, o, y) => { const out = []; rows.forEach(([a, b, n, high], j) => { for (let i = 0; i < n; i++) { const c = (k) => chance(i * 3.7 + j * 17.1 + k * 5.3), [x, , z] = f.at(a + (b - a) * c(1), o + 0.12 + 0.55 * c(2) ** 1.5, 0); if (m.level > 2 || i % 4 === 0) out.push([c(3) < 0.86 ? 'tuft' : 'leafy', x, z, y - 0.08, high * (0.7 + 0.6 * c(4)) * (c(3) < 0.86 ? 1 : 0.8), c(5) * 6.28, 0]); } }); plant(m.mesh, out, m.level > 2 ? 3 : 1, true); };

// A spire of blue flowers over a few leaves (P370): florets all round it, fewer and smaller to the tip.
export function flowerSpire(m, x, y, z, high, seed, { tones = [0x6f78c4, 0x8890d6, 0x5d63b0, 0x9aa0e0], r: fat = 0.075, from = 0.42, many = 90, petal = 0.026, stem: wood = 0x5a7038 } = {}) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, [x, y, z], 0.35, high);
  const looks = tones.map((h) => of('render', h)), STEM = of('render', wood), n = m.level > 2 ? many : 16; m.mesh.bar([x, y - 0.05, z], [x, y + high, z], 0.012, STEM, 4);
  for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, h = y + high * (from + (1 - from) * k), a = i * 2.39996 + seed, r = fat * (1 - 0.75 * k), c = Math.cos(a), s = Math.sin(a), w = (m.level > 2 ? petal : 0.06) * (1 - 0.5 * k) * (0.8 + 0.5 * chance(i + seed)); m.mesh.blade([[x + c * r - s * w, h - w, z + s * r + c * w], [x + c * r + s * w, h - w, z + s * r - c * w], [x + c * (r + w * 0.5), h + w, z + s * (r + w * 0.5)]], [c, 0.3, s], looks[i % 4]); }
  stir();
}

// A clipped hedge through places [x, z, y], a plain green block from afar; more: as `clippedHedge` in garden.js.
export const hedgeOrBlock = (m, pts, more) => { if (m.level < 1) { for (let i = 1; i < pts.length; i++) { const [a, b, y] = pts[i - 1], [c, d, z] = pts[i], g = new Frame(a, b, c - a, d - b), l = Math.hypot(c - a, d - b), w = more.wide / 2; m.box(g, 0, l, -w, w, Math.min(y, z) - 0.2, Math.max(y, z) + more.high, { ...of('render', 0x33451f) }, { back: true }); } return; } clippedHedge(m.mesh, pts, { coat: 1.7, leaf: 0.95, under: 0x35452a, ...more }, m.level > 2 ? 3 : m.level); };

// A shrub or a crown as seen from afar, the same at the plain and the light level: a shut dome of one colour.
const lump = (m, [x, y, z], r, h, hex) => m.mesh.lathe({ x, z, sides: 5, rings: [[r * 0.8, y - 0.1], [r, y + h * 0.4], [r * 0.6, y + h * 0.85], [0.01, y + h]], ...of('render', hex) });
// A silver tree (Leucadendron argenteum, P1447): a grey ringed trunk that forks low, and at every twig's end an upright brush of narrow silver leaves.
export function silverTree(m, f, u, o, y, high) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, f.at(u, o, y), 0.12, high, { whole: true });
  const near = m.level > 2, bark = of('rubble', 0x7a6d60), looks = [0x64785f, 0x788b76, 0x526650, 0x90a08c, 0x43563f].map((h) => of('render', h)); let n = 0; const r = () => chance(++n * 1.73 + 4);
  const brush = (p, d, size) => { const k = near ? 30 : 5; for (let i = 0; i < k; i++) { const t = i / k, a = i * 2.39996 + n, tilt = 0.2 + 1.6 * t, c = Math.cos(a) * Math.sin(tilt), s = Math.sin(a) * Math.sin(tilt), up = Math.cos(tilt), e = [c + d[0] * 0.5, up + 0.15, s + d[2] * 0.5], l = Math.hypot(...e), long = size * (0.75 + 0.4 * r()), w = near ? 0.021 : 0.13, q = [-Math.sin(a) * w, 0, Math.cos(a) * w], b = [p[0], p[1] - 0.22 * t * size, p[2]], at = (h, v) => b.map((x, j) => x + (e[j] / l) * long * h + q[j] * v); m.mesh.blade([at(0, 0), at(0.55, 1), at(1, 0), at(0.55, -1)], [c * 0.4, 1, s * 0.4], looks[(i + n) % 5], [0.6, 1, 1.15, 1]); } };
  const grow = (p, d, long, thick, depth) => { const bits = 3; for (let i = 0; i < bits; i++) { const q = p.map((v, j) => v + (d[j] * long) / bits); if (depth < 3 || near) m.mesh.bar(p, q, thick * (1 - 0.12 * i), bark, near ? (depth < 2 ? 9 : 5) : 4); p = q; d = [d[0] + (r() - 0.5) * 0.3, d[1] + 0.08, d[2] + (r() - 0.5) * 0.3]; const l = Math.hypot(...d); d = d.map((v) => v / l); if (depth > 2 && near) brush(p, d, 0.3); } if (depth === (near ? 4 : 3)) { brush(p, d, near ? 0.34 : 0.6); stir(); return; } const kids = depth ? 3 : 3, turn = r() * 6.28; for (let i = 0; i < kids; i++) { const a = turn + (i / kids) * 6.28, e = [d[0] * 0.7 + Math.cos(a) * 0.62, d[1] * 0.8 + 0.12, d[2] * 0.7 + Math.sin(a) * 0.62], l = Math.hypot(...e); grow(p, e.map((v) => v / l), long * (0.68 + 0.14 * r()), thick * 0.62, depth + 1); } };
  if (m.level < 2) { m.mesh.bar(f.at(u, o, y - 0.2), f.at(u, o, y + high * 0.5), 0.15, bark, 5); lump(m, f.at(u, o, y + high * 0.42), high * 0.38, high * 0.55, 0x7f8f7c); stir(); return; } grow(f.at(u, o, y - 0.15), [0.02, 1, 0.03], high * 0.25, 0.17, 0);
  stir();
}

// The head of a windmill palm: fans on stalks, a skirt of dead ones hanging round the trunk (P1406 shows little but the skirt). size: how much larger than that one, whose fans reach about 1.2 m; withered: a tier of its dead fans still held out on their stalks, for under a living head (Higher Trenoweth, P335).
export function windmillPalm(m, f, u, o, y, size = 1, withered = false) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, [xz(f, u, o)[0], y, xz(f, u, o)[1]], 0.5, 1.4 * size);
  const fine = m.level > 1, near = m.level > 2, [x, z] = xz(f, u, o), green = [0x4b5f30, 0x5c7038, 0x3e5028], dead = [0x5d4838, 0x86705b, 0x463527, 0x9a866e];
  for (let i = 0, n = near ? 44 : fine ? 26 : m.level > 0.5 ? 22 : 7; i < n; i++) {
    const k = (i + 0.5) / n, old = withered || k > 0.52, q = chance(i * 3.7), a = i * 2.39996, c = Math.cos(a), s = Math.sin(a), t = withered ? 1.25 + 1.2 * k : old ? 2.25 + 0.6 * ((k - 0.52) / 0.48) + 0.15 * q : 0.3 + 1.35 * (k / 0.52), stalk = (old && !withered ? 0.34 + 0.22 * q : 0.6 + 0.2 * q) * size, R = (fine ? 0.62 : 0.8) * (old ? 0.72 : 1) * size, hub = [x + c * (0.12 + Math.sin(t) * stalk), y - (old ? 0.15 : 0) + Math.cos(t) * stalk, z + s * (0.12 + Math.sin(t) * stalk)];
    const look = of('render', withered && i % 4 === 1 ? 0x6b7038 : (old ? dead : green)[i % (old ? 4 : 3)]), d = [c * Math.sin(t), Math.cos(t) - 0.15, s * Math.sin(t)], e = [-s, 0, c]; if (fine) m.mesh.bar([x + c * 0.08, y - (old ? 0.15 : 0), z + s * 0.08], hub, 0.011, of('render', old ? 0x6a5545 : 0x59693a), 4);
    for (let j = 0, f = near ? (old ? 11 : 15) : fine ? 7 : 3; j < f; j++) { const b = (j / (f - 1) - 0.5) * (old ? 1.15 : 3.6), L = R * (old && near ? 0.55 + 0.6 * chance(i * 5 + j) : 0.75 + 0.3 * chance(i * 5 + j)) * (1 - 0.1 * Math.abs(b)), w = (near ? (old ? 0.0085 : 0.022) : fine ? 0.05 : 0.16) * size, C = Math.cos(b), S = Math.sin(b), v = [0, 1, 2].map((r) => d[r] * C + e[r] * S), p = [0, 1, 2].map((r) => e[r] * C - d[r] * S), mid = [0, 1, 2].map((r) => hub[r] + v[r] * L * 0.55), end = [hub[0] + v[0] * L, hub[1] + v[1] * L - (old ? 0.12 : 0.07), hub[2] + v[2] * L]; m.mesh.blade([hub, mid.map((h, r) => h + p[r] * w), end, mid.map((h, r) => h - p[r] * w)], [c * 0.5, 0.8, s * 0.5], old && !(withered && i % 4 === 1) ? of('render', dead[(i * 3 + j) % 4]) : look, [0.75, 0.95, 1, 0.95]); }
  }
  stir();
}

// Variegated agaves, a dozen stiff blades edged with cream.
export function agave(m, f, u, o, y, size) {
  const [x, z] = xz(f, u, o); for (let i = 0, n = m.level > 2 ? 17 : 9; i < n; i++) { const a = i * 2.39996, k = i / n, t = 0.12 + 1.0 * k, L = size * (1.05 - 0.2 * k), c = Math.cos(a), s = Math.sin(a), at2 = (d, w) => [x + c * (0.04 + Math.sin(t) * L * d + 0.12 * d * d * k) - s * w, y + Math.cos(t) * L * d - 0.1 * d * d * k, z + s * (0.04 + Math.sin(t) * L * d + 0.12 * d * d * k) + c * w], W = size * 0.085, n3 = [-c * Math.cos(t), Math.sin(t) + 0.2, -s * Math.cos(t)];
    for (const [p, q, hex] of [[-1, -0.62, 0xb9ad62], [-0.62, 0.62, 0x5d7350], [0.62, 1, 0xb9ad62]]) { const w = (d) => W * [0.7, 1, 0.72, 0.05][d * 3]; for (let d = 0; d < 3; d++) m.mesh.blade([at2(d / 3, p * w(d / 3)), at2(d / 3, q * w(d / 3)), at2((d + 1) / 3, q * w((d + 1) / 3)), at2((d + 1) / 3, p * w((d + 1) / 3))], n3, of('render', hex)); } }
}

// An agapanthus gone to seed: a tall bare stem from a to b ([u, o, y]) and a round green head of pods on it (P1080); dry: straw-coloured, as in winter
export function seedHead(m, f, a, b, seed = 1, dry = false) {
  if (m.level < 3) return; const green = of('render', dry ? 0xa5825e : 0x8f9f5c), pale = of('render', dry ? 0xc2a27c : 0xb3bb84), stem = of('render', dry ? 0xa08a66 : 0x7f8f4a), k = [a[0] + (b[0] - a[0]) * 0.55, a[1] + (b[1] - a[1]) * 0.5, a[2] + (b[2] - a[2]) * 0.55]; m.mesh.bar(f.at(...a), f.at(...k), 0.009, stem, 6); m.mesh.bar(f.at(...k), f.at(...b), 0.008, stem, 6);
  for (let i = 0; i < 46; i++) { const y = 1 - (1.7 * (i + 0.5)) / 46, e = Math.sqrt(1 - y * y), t = i * 2.4, r = 0.085 + 0.02 * chance(i * 3.1 + seed), d = [Math.cos(t) * e, Math.sin(t) * e, y], q = b.map((v, j) => v + d[j] * r); m.mesh.bar(f.at(...b), f.at(...q), 0.0018, stem, 3); m.mesh.bar(f.at(...q), f.at(...q.map((v, j) => v + d[j] * 0.022)), 0.006, i % 3 ? green : pale, 5); }
}

// One shoot of bramble or another climber up a wall, from its foot [u, o, y] to its tip [u, y], with n pairs of leaves (P1080)
export function climber(m, f, [u, o, y], [u1, y1], n = 24, seed = 1, tones = [0x4e6a34, 0x5d7a3c, 0x3f5a2c]) {
  if (m.level < 3) return; const stem = of('render', 0x7f8f4a), looks = tones.map((c) => of('render', c));
  for (let i = 0; i < n; i++) { const at = (k) => [u + (u1 - u) * k + 0.05 * Math.sin(k * 9 + seed), o + 0.06 + 0.02 * Math.sin(k * 14), y + (y1 - y) * k], p = at(i / n); m.mesh.bar(f.at(...p), f.at(...at((i + 1) / n)), 0.004, stem, 4); for (const w of [-1, 1]) oval(m, f, [p[0] + w * (0.03 + 0.05 * chance(i * 3 + seed)), p[1] + 0.02, p[2] + 0.02], [0.5 * w, 1, 0.5], 0.035 + 0.03 * chance(i * 5 + seed), looks[i % looks.length], 0.9, i + seed); }
}

// An agave or a large aloe: thick leaves out of one heart, each hollow along its middle and drawn to a point. size: how high and how far out the longest reach; slim: under 1 for an aloe's narrow ones; lift: how steeply the inmost stand, lower for one that lies open (P1568).
export function aloe(m, f, u, o, y, size, { leaves = 22, slim = 1, droop = 0.35, lift: steep = 1.35, tones = [0x5f7a63, 0x527058, 0x6c866c, 0x48654f], tip = 0x8a6a48, seed = u * 5 + o } = {}) {
  if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), n = m.level > 2 ? leaves : m.level > 1 ? Math.round(leaves * 0.7) : 7, parts = m.level > 2 ? 6 : 2, K = tones.map((h) => of('render', h)), T = of('render', tip);
  for (let i = 0; i < n; i++) {
    const a = i * 2.39996 + chance(seed + i) * 0.4, out = 0.18 + 0.82 * (i / n), L = size * (0.8 + 0.3 * chance(seed + i * 3)), lift = steep - 1.0 * out, w0 = 0.1 * size * slim, at = (t) => { const r = L * (Math.cos(lift) * t + 0.04), h = L * (Math.sin(lift) * t - droop * out * t * t * 0.9); return [x + Math.cos(a) * r, y + 0.04 + h, z + Math.sin(a) * r]; }, wide = (t) => w0 * (0.75 + 0.9 * t) * Math.pow(1 - t, 0.62) + 0.002, k = K[i % K.length], s = [-Math.sin(a), 0, Math.cos(a)];
    for (let j = 0; j < parts; j++) { const t0 = j / parts, t1 = (j + 1) / parts, p = at(t0), q = at(t1), c0 = wide(t0), c1 = wide(t1), look = j === parts - 1 ? { ...k, color: k.color.map((v, c) => v * 0.55 + T.color[c] * 0.45) } : k, shade = [0.55 + 0.5 * t0, 0.55 + 0.5 * t0, 0.55 + 0.5 * t1, 0.55 + 0.5 * t1]; for (const e of [-1, 1]) { const N = [Math.cos(a) * -0.5 - s[0] * e * 0.45, 0.8, Math.sin(a) * -0.5 - s[2] * e * 0.45], l = Math.hypot(...N); m.mesh.blade([[p[0], p[1], p[2]], [p[0] + s[0] * e * c0, p[1] + c0 * 0.45, p[2] + s[2] * e * c0], [q[0] + s[0] * e * c1, q[1] + c1 * 0.45, q[2] + s[2] * e * c1], [q[0], q[1], q[2]]], N.map((v) => v / l), look, shade); } }
  }
}
// Pampas grass: a mound of long fine leaves and pale plumes standing out of it.
export function pampas(m, f, u, o, y, { high = 2.4, r = 1.1, plumes = 16, tones = [0x7d8560, 0x6b7450, 0x929670, 0x5d6644], plume = [0xd9bfa6, 0xcbb096, 0xe3cdb6] } = {}) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, f.at(u, o, y), 0.6, high);
  if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), near = m.level > 2, n = near ? 700 : m.level > 1 ? 180 : 24, K = tones.map((h) => of('render', h)), Q = plume.map((h) => of('render', h)), s = u * 3 + o; m.mesh.lathe({ x, z, sides: near ? 9 : 6, rings: [[r * 0.55, y - 0.1], [r * 0.6, y + high * 0.2], [r * 0.25, y + high * 0.4], [0.02, y + high * 0.45]], ...K[3], color: K[3].color.map((v) => v * 0.6) });
  for (let i = 0; i < n; i++) { const a = chance(s + i * 1.7) * 6.283, e = 0.35 + 0.75 * chance(s + i * 2.9), R = r * e * 1.15, h = high * (0.62 - 0.22 * e) * (0.7 + 0.5 * chance(s + i * 4.3)), w = near ? 0.011 : m.level > 1 ? 0.025 : 0.14, c = [Math.cos(a), Math.sin(a)], P = (t) => [x + c[0] * R * (0.12 + 0.88 * t), y + h * Math.sin(Math.min(1, t * 1.25) * 1.9) * 1.05, z + c[1] * R * (0.12 + 0.88 * t)], d = [-c[1] * w, c[0] * w], parts = near ? 4 : 2; for (let j = 0; j < parts; j++) { const p = P(j / parts), q = P((j + 1) / parts), v = 1 - ((j + 1) / parts) * 0.8; m.mesh.blade([[p[0] - d[0], p[1], p[2] - d[1]], [p[0] + d[0], p[1], p[2] + d[1]], [q[0] + d[0] * v, q[1], q[2] + d[1] * v], [q[0] - d[0] * v, q[1], q[2] - d[1] * v]], [c[0] * 0.5, 0.86, c[1] * 0.5], K[i % 4], [0.5 + 0.5 * (j / parts), 0.5 + 0.5 * (j / parts), 1, 1]); } }
  for (let i = 0; i < (m.level > 1 ? plumes : 5); i++) { const a = i * 2.4, k = 0.28 * r * Math.sqrt(i / plumes + 0.1), h = high * (0.82 + 0.25 * chance(s + i * 7)), b = [x + Math.cos(a) * k, y + high * 0.3, z + Math.sin(a) * k], t = [x + Math.cos(a) * k * 2.4, y + h, z + Math.sin(a) * k * 2.4]; m.mesh.bar(b, t, 0.008, K[2], 3); const at = (v) => b.map((c, j) => c + (t[j] - c) * (0.62 + 0.42 * v)), q = near ? 70 : m.level > 1 ? 16 : 2; for (let j = 0; j < q; j++) { const v = (j + chance(j + i)) / q, c = at(v), g = j * 2.4, w = (near ? 0.065 : m.level > 1 ? 0.1 : 0.16) * Math.sin(Math.PI * (0.12 + 0.8 * v)) + 0.01, d = [Math.cos(g) * w, 0.07 + w * 0.6, Math.sin(g) * w]; m.mesh.blade([[c[0] - d[2] * 0.22, c[1], c[2] + d[0] * 0.22], [c[0] + d[2] * 0.22, c[1], c[2] - d[0] * 0.22], [c[0] + d[0], c[1] + d[1], c[2] + d[2]]], [Math.cos(g) * 0.6, 0.8, Math.sin(g) * 0.6], Q[(i + j) % 3], [0.85, 0.85, 1.1]); } }
  stir();
}

const IVY_COAT = [0x31471b, 0x3c5423, 0x2a3e18, 0x466028, 0x516630, 0x364b22].map((h) => of('render', h));
const IVY_DEEP = of('render', 0x2b3d1b);
const IVY_BROAD = of('render', 0x3a5023);
// Ivy grown over the face of a wall, hung in lumps, leaf by leaf close to. Any frame, a leaning one too. spread: (u, y) => how thick it is there, nothing at 0 and a full coat from 1; deep: how far the thickest stands off the wall; shade: what is dark behind its leaves, if not green.
export function ivyCoat(m, f, { u0, u1, y0, y1, o = 0, spread, deep = 0.22, leaves = 190, size = 0.125, looks = IVY_COAT, shade = null, seed = 1 }) {
  const near = m.level > 2, fine = m.level > 1;
  const lump = (u, y) => 0.55 + 0.45 * Math.sin(u * 2.1 + seed) * Math.sin(y * 1.7 + seed * 1.9), out = (u, y) => o + 0.03 + deep * Math.min(1, spread(u, y)) * lump(u, y);
  // The shade behind the leaves, and from further off all there is of it: strips, each from the lowest to the highest that it grows at that place.
  const n = Math.max(2, Math.round((u1 - u0) / (near ? 0.14 : fine ? 0.4 : m.level < 1 ? 2.8 : 0.8))), broad = shade ?? (near ? IVY_DEEP : IVY_BROAD), ends = Array.from({ length: n + 1 }, (_, i) => { const u = u0 + ((u1 - u0) * i) / n, on = Array.from({ length: 33 }, (_, k) => y0 + ((y1 - y0) * k) / 32).filter((y) => spread(u, y) > (near ? 0.95 : 0.4)); return on.length ? [u, on[0], on.at(-1)] : null; });
  for (let i = 1; i <= n; i++) {
    const [a, b] = [ends[i - 1], ends[i]], w = (u1 - u0) / n; if (!a && !b) continue; const p = a ?? [b[0] - w / 2, (b[1] + b[2]) / 2, (b[1] + b[2]) / 2], r = b ?? [a[0] + w / 2, (a[1] + a[2]) / 2, (a[1] + a[2]) / 2], at = (u, y) => [u, o + 0.03 + deep * (near ? 0.15 : 0.5), y];
    const ring = [at(p[0], p[1]), at(r[0], r[1]), at(r[0], r[2]), at(p[0], p[2])].filter((v, k, l) => { const e = l[(k + 1) % 4]; return Math.hypot(v[0] - e[0], v[2] - e[2]) > 0.01; }); if (ring.length > 2) m.flat(f, ring, [0, 1, 0], { ...broad, color: broad.color.map((v) => v * (near ? 1 : 0.9 + 0.2 * chance(seed + i * 3.1))) });
  }
  if (!fine) return; const many = (u1 - u0) * (y1 - y0) * (near ? leaves : leaves / 14), s0 = near ? size : size * 3;
  for (let i = 0; i < many; i++) {
    const s = seed * 131 + i, u = u0 + (u1 - u0) * chance(s * 1.17), y = y0 + (y1 - y0) * chance(s * 2.31), k = spread(u, y); if (k < 0.15 + 0.85 * chance(s * 3.3)) continue;
    oval(m, f, [u, out(u, y) + 0.05 * chance(s * 5.1), y], [0.7 * (chance(s * 4.7) - 0.5), 1, 0.15 + 0.5 * chance(s * 6.3)], s0 * (0.7 + 0.7 * chance(s * 6.1)), looks[Math.floor(chance(s * 7.7) * looks.length)], 0.55 + 0.35 * lump(u, y) + 0.3 * chance(s * 8.9), s, false, true);
  }
}

// A nursery tray of bedding plants in flower, for sale or waiting to be planted (P831): a shallow black tray from u0 to u1, o0 to o1, its foot at y; kinds: plants of garden.js, one tuft every 20 cm of whichever comes up.
export function flowerTray(m, f, [u0, u1], [o0, o1], y, kinds, { high = 0.26, seed = 1 } = {}) {
  if (m.level < 1) return; m.box(f, u0, u1, o0, o1, y, y + 0.07, of('render', 0x1d1e1f), { back: true }); const rows = [], nu = Math.max(1, Math.round((u1 - u0) / (m.level > 2 ? 0.2 : 0.4))), no = Math.max(1, Math.round((o1 - o0) / (m.level > 2 ? 0.22 : 0.45)));
  for (let i = 0; i < nu; i++) for (let k = 0; k < no; k++) { const c = (n) => chance(seed + i * 3.3 + k * 11.7 + n * 5.1), u = u0 + ((u1 - u0) * (i + 0.3 + 0.4 * c(1))) / nu, o = o0 + ((o1 - o0) * (k + 0.3 + 0.4 * c(2))) / no, s = high * (0.85 + 0.5 * c(3)) * (m.level > 2 ? 1 : 1.5); rows.push(['leafy', u, o, y + 0.05, s, c(4) * 6]); if (m.level > 1) rows.push([kinds[Math.floor(c(5) * kinds.length)], u, o, y + 0.07, s * 1.12, c(6) * 6]); }
  set(m, f, rows);
}

const CLUSTER = [0xee6eb0, 0xf288bf, 0xe4549c, 0xf6a8d0, 0xda468e, 0xf8c0dc].map((c) => of('render', c));
// The heads of a rambling rose in full flower, each a bunch of small ruffled blooms packed into a ball (P748). list: [x, z, y, how far across from its middle]; looks: their pinks, or another colour. From further off each is a few flat dabs of colour.
export function roseClusters(m, list, { looks = CLUSTER, seed = 1 } = {}) {
  if (m.level < 1) return; const near = m.level > 2, n = near ? 74 : m.level > 1 ? 7 : 2, dim = { ...looks[2], color: looks[2].color.map((v) => v * 0.72) };
  list.forEach(([x, z, y, r], i) => { if (m.level < 2 && i % 2) return;
    if (near) for (let k = 0; k < 8; k++) { const a = (k % 4) * 1.5708 + i, b = a + 1.5708, t = k < 4 ? 1 : -1, R = r * 0.76; m.flat(OVER_ALL, [[x + Math.cos(a) * R, z + Math.sin(a) * R, y], [x + Math.cos(b) * R, z + Math.sin(b) * R, y], [x, z, y + t * R * 0.9]], [Math.cos(a + 0.785), Math.sin(a + 0.785), t], dim); } // its shaded heart
    for (let k = 0; k < n; k++) {
      const s = seed * 31 + i * 7.7 + k * 1.37, b = k * 2.39996 + i, v = 1 - 1.55 * ((k + 0.5) / n), e = Math.sqrt(1 - v * v), q = r * (0.68 + 0.3 * chance(s)), N = [Math.cos(b) * e, Math.sin(b) * e, v], look = looks[Math.floor(chance(s * 6.1) * looks.length)];
      oval(m, OVER_ALL, [x + N[0] * q * 1.1, z + N[1] * q * 1.1, y + v * q * 0.85], [N[0] + 0.9 * (chance(s * 3.1) - 0.5), N[1] + 0.9 * (chance(s * 4.3) - 0.5), N[2] + 0.5 * chance(s * 5.9)], near ? r * (0.3 + 0.16 * chance(s * 2.3)) : r * (m.level > 1 ? 0.8 : 1.5), look, Math.min(215 / Math.max(...look.color), 0.74 + 0.2 * v + 0.3 * chance(s * 7.9)), s, false, true); // a pale petal shaded brighter than white would come out blue
    } });
}

// A tree fern or a great old male fern: a shuttlecock of long arching fronds on a short shaggy trunk (P748). high: how far its tips stand over y; r: how far out they reach.
export function treeFern(m, f, u, o, y, { high = 2.6, trunk = 0.6, fronds = 26, looks, seed = 1 } = {}) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, f.at(u, o, y + trunk), 0.55, high - trunk, { leaves: true });
  if (m.level < 1) return; const near = m.level > 2, n = near ? fronds : m.level > 1 ? 14 : 7, top = y + trunk, [x, , z] = f.at(u, o, 0);
  m.mesh.lathe({ x, z, sides: near ? 11 : 6, rings: [[0.2, y - 0.15], [0.15, y + trunk * 0.5], [0.19, top], [0.02, top + 0.08]], ...of('rubble', 0x4a3524) });
  for (let i = 0; i < n; i++) { const q = chance(seed + i * 3.3), inner = i % 3 === 0; frond(m, f, [u, o, top], { turn: i * 2.39996 + 0.5 * q, long: (high - trunk) * (1.05 + 0.25 * q), rise: inner ? 1.42 : 1.12 + 0.15 * q, fall: inner ? 1.1 : 1.75 + 0.3 * q, pairs: near ? 24 : 8, shade: inner ? 0.9 : 1.05, seed: seed + i, ...(looks && { looks }) }); }
  stir();
}

// Osteospermums (P1446): bright narrow leaves, and on long stalks daisies half shut, white inside and rose behind. size: across; pink: how many of them are, 0 to 1, and under 0.3 smaller flowers wide open; many: times as many flowers, then from top to bottom and turned to face along o, as a drift of them does (P257); full: broad petals, well open, over full-sized leaves (P514).
export function osteospermums(m, f, u, o, y, size, seed, pink = 0.55, many = 1, full = false) {
  const small = full ? 0.68 : pink < 0.3 ? 0.55 : 1, near = m.level > 2, wide = near ? 1 : 1.8, leaf = [0x5a8a34, 0x4a7a2e, 0x6d9c40, 0x3f6a2a].map((h) => of('render', h)), inner = [0xf3eef2, 0xe7cfe2, 0xf0e6ee, 0xd3a5cc].map((h) => of('render', h)), behind = (pink < 0.3 && many > 1 ? [0xf0e9ee, 0xe6d6e1, 0xf4eff2, 0xd8bccf] : [0xb67aa8, 0xc592b6, 0x9c5f92, 0xb58a86]).map((h) => of('render', h)), stem = of('render', 0x55702f), R = size * 0.6, r = (k) => chance(seed + k * 1.31), up = (h) => y + h;
  for (let i = 0, n = Math.round(((near ? 230 : 90) * size * size) / small ** 1.6); i < n; i++) { const a = i * 2.39996, q = R * Math.sqrt((i + 0.5) / n), t = a + (r(i) - 0.5) * 3, l = (0.13 + 0.13 * r(i + 7)) * small, h = 0.05 + 0.24 * r(i + 3) * (1 - 0.5 * (q / R)), p = [u + Math.cos(a) * q, o + Math.sin(a) * q], c = Math.cos(t), s = Math.sin(t), w = 0.016 + 0.01 * r(i + 5), lift = 0.35 + 0.6 * r(i + 9), at = (k, v, d) => f.at(p[0] + c * l * k * (1 - lift * 0.5) - s * w * v, p[1] + s * l * k * (1 - lift * 0.5) + c * w * v, up(h + l * k * lift - d)); m.mesh.blade([at(0, 0, 0), at(0.6, wide, 0), at(1, 0, 0.02), at(0.6, -wide, 0)], [0.2 * c, 1, 0.2 * s], leaf[i % 4], [0.55, 1, 1.15, 1]); }
  for (let i = 0, n = Math.round(24 * size * size * many); i < n; i++) {
    const a = i * 2.39996 + 1, q = R * Math.sqrt(r(i + 40)) * 1.05, h = many > 1 ? 0.12 + 0.38 * r(i + 50) : 0.32 + 0.2 * r(i + 50), lean = [(r(i + 60) - 0.5) * 0.14, (r(i + 70) - 0.5) * 0.14], b = [u + Math.cos(a) * q, o + Math.sin(a) * q], top = [b[0] + lean[0], b[1] + lean[1]], open = (0.3 + 0.95 * r(i + 80)) * (pink < 0.3 ? 0.5 : 1) + (pink < 0.3 ? 0.75 : 0), long = 0.036 + 0.012 * r(i + 90), k = near ? 12 : 6, broad = (near ? 0.0068 : 0.013) * (full ? 1.75 : 1), white = r(i + 95) > pink ? (i % 2) * 2 : 1 + (i % 2) * 2; m.mesh.bar(f.at(b[0], b[1], y), f.at(top[0], top[1], up(h)), 0.0028, stem, 3);
    for (let j = 0; j < k; j++) { const t = (j / k) * 6.2832, c = Math.cos(t), s = Math.sin(t), out = Math.sin(open), high = Math.cos(open), at = (e, v) => f.at(top[0] + c * long * e * out - s * broad * v, top[1] + s * long * e * out + c * broad * v, up(h) + long * e * high - (many > 1 ? 0.8 * s * long * e * out : 0)); const quad = [at(0.08, 0.3), at(0.7, 1), at(1.05, 0), at(0.7, -1)]; m.mesh.blade(quad, [-c * high, out, -s * high], inner[white], [0.7, 1, 1, 1]); m.mesh.blade(quad.map((p) => [p[0], p[1] - 0.0015, p[2]]).reverse(), [c, 0.2, s], behind[(i + j) % 4], [0.7, 1, 1, 1]); }
    m.mesh.bar(f.at(top[0], top[1], up(h) - 0.004), f.at(top[0], top[1], up(h) + 0.007), 0.007, of('render', 0x4d3550), 6);
  }
}
// Tree aeoniums in flower (P1446): red-stalked rosettes of thick leaves, each head a tall cone of small yellow stars.
export function yellowAeonium(m, f, u, o, y, size, seed, tones = [0xd0ba20, 0xbda71b, 0xdccb38, 0xa8951c, 0x969028]) {
  const near = m.level > 2, gold = tones.map((h) => of('render', h)), thick = [0x5e7d38, 0x6f8c3f, 0x8a6a34, 0x4d6a30].map((h) => of('render', h)), stalk = of('render', 0x6b4630), r = (k) => chance(seed + k * 1.71), [x, , z] = f.at(u, o, 0), lobes = [[0, 0, 0.36, 0.29], [0.24, 0.05, 0.2, 0.22], [-0.17, 0.2, 0.17, 0.23], [-0.1, -0.23, 0.22, 0.21], [0.04, 0.02, 0.6, 0.2], [0.15, -0.14, 0.42, 0.17], [-0.15, -0.02, 0.45, 0.17]];
  m.mesh.bar([x, y - 0.7, z], [x, y + 0.1, z], 0.013, stalk, 5);
  for (const [a, b, c, q] of lobes) { const X = x + a * size, Y = y + c * size, Z = z + b * size, R = q * size; m.mesh.lathe({ x: X, z: Z, sides: 9, rings: [[0.01, Y - R * 0.8], [R * 0.72, Y - R * 0.45], [R * 0.86, Y], [R * 0.6, Y + R * 0.6], [0.01, Y + R * 0.92]], ...of('render', 0x8a7a1a) }); const n = Math.round((near ? 420 : 110) * (R / 0.12) ** 1.2); for (let i = 0; i < n; i++) { const h = 1 - (2 * (i + 0.5)) / n, t = i * 2.39996 + seed, e = Math.sqrt(1 - h * h), g = R * (0.82 + 0.3 * r(i)), d = [Math.cos(t) * e, h, Math.sin(t) * e], p = [X + d[0] * g, Y + d[1] * g, Z + d[2] * g], w = (0.005 + 0.0035 * r(i + 3)) * (near ? 1 : 1.9), v = r(i + 9) * 6.28, c1 = [Math.cos(v) * w, Math.sin(v) * w * 0.7, Math.sin(v + 1) * w], c2 = [-Math.sin(v) * w, Math.cos(v) * w, Math.cos(v + 1) * w]; m.mesh.blade([p.map((k, j) => k - c1[j]), p.map((k, j) => k - c2[j]), p.map((k, j) => k + c1[j]), p.map((k, j) => k + c2[j])], [d[0], d[1] + 0.4, d[2]], gold[Math.floor(r(i + 21) * 5)]); } }
  for (let k = 0; k < 4; k++) { const a = k * 1.7 + seed, X = x + Math.cos(a) * size * 0.42, Z = z + Math.sin(a) * size * 0.42, Y = y - 0.12 - 0.1 * r(k); m.mesh.bar([x, y - 0.5, z], [X, Y, Z], 0.011, stalk, 5); for (let i = 0; i < 26; i++) { const t = i * 2.39996, q = i / 26, l = 0.05 + 0.07 * q, c = Math.cos(t), s = Math.sin(t), rise = 0.9 - 0.95 * q, w = 0.018, at = (e, v) => [X + c * l * e - s * w * v, Y + l * e * rise, Z + s * l * e + c * w * v]; m.mesh.blade([at(0.1, 0.4), at(0.7, 1), at(1, 0), at(0.7, -1), at(0.1, -0.4)], [c * -rise, 1, s * -rise], thick[i % 4], [0.7, 1, 1.1, 1, 0.7]); } }
}

const TREE_LEAF = [0x5d7a2c, 0x6f8c36, 0x4b6626, 0x86a044, 0x3f5822].map((c) => of('render', c));
const IVY_GREEN = [0x4a6a26, 0x5f822f, 0x385420, 0x769a3c, 0x6a7a2a].map((c) => of('render', c));
// A round, tapering stem through [[x, y, z, r], ...], its skin knobbly by `rough` of its thickness: one smooth sheet, so that it is lit as something round.
export function stem(m, pts, look, { sides = 8, rough = 0, seed = 1 } = {}) {
  const M = m.mesh, first = M.vertices, unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((c) => c / l); }; let run = 0, x = null;
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], w = unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]); if (i) run += Math.hypot(p[0] - a[0], p[1] - a[1], p[2] - a[2]);
    const h = x ?? (Math.abs(w[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]), k = h[0] * w[0] + h[1] * w[1] + h[2] * w[2]; x = unit(h.map((v, j) => v - k * w[j])); const y = [w[1] * x[2] - w[2] * x[1], w[2] * x[0] - w[0] * x[2], w[0] * x[1] - w[1] * x[0]];
    for (let s = 0; s <= sides; s++) { const t = ((s % sides) / sides) * 6.28318, c = Math.cos(t), e = Math.sin(t), n = [0, 1, 2].map((j) => x[j] * c + y[j] * e), q = chance(seed + i * 7.3 + (s % sides) * 3.1), r = p[3] * (1 + rough * (q * 2 - 1)), shade = 0.8 + 0.4 * q; M.position.push(p[0] + n[0] * r, p[1] + n[1] * r, p[2] + n[2] * r); M.normal.push(...n); M.color.push(...look.color.map((v) => Math.min(255, v * (rough ? shade : 1)))); M.uv.push((s / sides) * 6.28318 * pts[0][3], run); M.face.push(0, 0); M.kind.push(look.layer, 0, 0, 0); if (i && s) { const d = first + i * (sides + 1) + s, u = d - sides - 1; M.index.push(d, d - 1, u - 1, d, u - 1, u); } }
  });
}
// An old tree as a photograph has it, seen right through: a trunk and limbs put where they stand, each [[u, o, y, r], ...] from its foot, and twigs that part again and again from the limbs (P1088, P1670).
// twigs: how often they part; reach: the first ones' length; up: how much they turn upward (below 0 they hang); from: how far along a limb they begin, 0 to 1; leaves: to a twig's end, `leaf` long, of `looks`; stumps: numbers of limbs that are cut off short, with no twigs; bare: how many of the ends carry none, 0 to 1.
// ivy: [{ on: the limb's number (0 the trunk), from, to: how far along it, thick, many: leaves to a square metre of it }].
export function oldTree(m, f, { stems, twigs = 3, reach = 1.2, up = 0.25, from = 0.4, every = 0.5, leaves = 12, leaf = 0.1, bare = 0, looks = TREE_LEAF, bark = 0x6d6052, twig = bark, rough = 0.12, stumps = [], ivy = [], ivies = IVY_GREEN, seed = 1 }) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, f.at(...stems[0][0].slice(0, 3)), 0.09, Math.max(...stems.map((t) => t.at(-1)[2])) - stems[0][0][2] + reach, { whole: true });
  const near = m.level > 2, fine = m.level > 1, BARK = of('concrete', bark), TWIG = of('concrete', twig), at = ([u, o, y, r]) => [...f.at(u, o, y), r], all = stems.map((s) => s.map(at)); let n = seed * 31; const r = () => chance(++n * 1.37 + seed), unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((c) => c / l); };
  const along = (s, t) => { const q = t * (s.length - 1), i = Math.min(s.length - 2, Math.floor(q)), k = q - i; return s[i].map((v, j) => v + (s[i + 1][j] - v) * k); };
  const soft = (s) => { const k = (s.length - 1) * 4, P = (i) => s[Math.max(0, Math.min(s.length - 1, i))]; return Array.from({ length: k + 1 }, (_, j) => { const i = Math.min(s.length - 2, Math.floor(j / 4)), t = j / 4 - i, [a, b, c, d] = [P(i - 1), P(i), P(i + 1), P(i + 2)]; return b.map((v, q) => 0.5 * (2 * v + (c[q] - a[q]) * t + (2 * a[q] - 5 * v + 4 * c[q] - d[q]) * t * t + (3 * v - a[q] - 3 * c[q] + d[q]) * t * t * t)); }); };
  if (!fine) { for (const s of all.slice(0, m.level < 1 ? 3 : 7)) for (const [a, b] of m.level < 1 ? [[s[0], s.at(-1)]] : [[s[0], along(s, 0.5)], [along(s, 0.5), s.at(-1)]]) m.mesh.bar(a, b, (s[0][3] + s.at(-1)[3]) / 2, BARK, 3);
    if (leaves > 5) for (const s of all.slice(m.level < 1 ? -2 : -7)) { const [x, y, z] = s.at(-1), R = reach * (m.level < 1 ? 1.9 : 1.3); m.mesh.lathe({ x, z, sides: 5, rings: [[0.01, y - R * 0.6], [R * 0.9, y - R * 0.1], [R * 0.7, y + R * 0.5], [0.01, y + R * 0.8]], layer: looks[2].layer, color: looks[2].color }); } stir(); return; }
  const K = near ? twigs : Math.max(1, twigs - 1), spray = (p, d) => { if (r() < bare) return; for (let i = 0, k = near ? leaves : Math.ceil(leaves / 4); i < k; i++) { const t = r() * 0.45, q = [0, 1, 2].map((j) => p[j] - d[j] * t + (r() - 0.5) * 0.3), e = [d[0] * 0.3 + r() - 0.5, r() * 0.9 + 0.15, d[2] * 0.3 + r() - 0.5]; oval(m, OVER_ALL, [q[0], q[2], q[1]], [e[0], e[2], e[1]], leaf * (near ? 1 : 2) * (0.6 + 0.7 * r()), looks[Math.floor(r() * looks.length)], 0.65 + 0.6 * r(), ++n, true, true); } };
  const part = (p, d, long, thick, depth) => { const bits = !near ? 1 : depth < 2 ? 3 : 2, line = [[...p, thick]]; let q = p; for (let i = 0; i < bits; i++) { d = unit([d[0] + (r() - 0.5) * 0.75, d[1] + (r() - 0.5) * 0.6 + up * 0.35, d[2] + (r() - 0.5) * 0.75]); q = q.map((v, j) => v + (d[j] * long) / bits); line.push([...q, thick * (1 - (0.45 * (i + 1)) / bits)]); } stem(m, line, TWIG, { sides: near && thick > 0.012 ? 5 : 3 }); if (depth >= K) { spray(q, d); stir(); return; }
    for (let i = 0, k = depth ? 2 + (r() > 0.45) : 3; i < k; i++) { const s = line[Math.min(line.length - 1, 1 + Math.floor(r() * bits))], e = unit([d[0] + (r() - 0.5) * 1.7, d[1] + (r() - 0.5) * 1.1 + up * 0.5, d[2] + (r() - 0.5) * 1.7]); part((i ? s : line.at(-1)).slice(0, 3), e, long * (0.62 + 0.2 * r()), thick * 0.55, depth + 1); } };
  all.forEach((s, i) => { const c = soft(s), L = s.slice(1).reduce((t, p, k) => t + Math.hypot(p[0] - s[k][0], p[1] - s[k][1], p[2] - s[k][2]), 0); stem(m, c, BARK, { sides: near ? Math.max(6, Math.min(14, Math.round(s[0][3] * 50))) : 6, rough, seed: seed + i * 5 }); if ((!i && stems.length > 1) || stumps.includes(i)) { if (i) m.mesh.bar(s.at(-1).slice(0, 3), s.at(-1).slice(0, 3).map((v, j) => v + (s.at(-1)[j] - s.at(-2)[j]) * 0.02), s.at(-1)[3] * 0.98, of('boards', 0xa58a66), 9); return; }
    const k = Math.max(1, Math.round((L * (1 - from)) / every)); for (let j = 0; j <= k; j++) { const t = from + ((1 - from) * j) / k, p = along(s, t), q = along(s, Math.min(1, t + 0.05)), e = along(s, Math.max(0, t - 0.05)), d = unit([q[0] - e[0], q[1] - e[1], q[2] - e[2]]), a = r() * 6.28, o = j === k ? 0.2 : 0.95; part(p.slice(0, 3), unit([d[0] + Math.cos(a) * o, d[1] + (r() - 0.35) * o, d[2] + Math.sin(a) * o]), reach * (0.7 + 0.5 * r()), Math.min(0.045, Math.max(0.012, p[3] * 0.5)), 0); } });
  for (const { on = 0, from: a = 0, to: b = 1, thick = 0.12, many = 500, size = 0.075 } of ivy) { const s = soft(all[on]), L = all[on].slice(1).reduce((t, p, k) => t + Math.hypot(p[0] - all[on][k][0], p[1] - all[on][k][1], p[2] - all[on][k][2]), 0) * (b - a); for (let i = 0, k = L * 6.28 * (all[on][0][3] + thick) * (near ? many : many / 9); i < k; i++) { const t = a + (b - a) * r(), p = along(s, t), g = r() * 6.28318, c = Math.cos(g), e = Math.sin(g), lump = thick * (0.35 + 0.9 * slow(p[1] * 2.1 + seed, g * 1.3, 11)) * (0.4 + 0.6 * r()), R = p[3] + lump, q = along(s, Math.min(1, t + 0.02)), w = along(s, Math.max(0, t - 0.02)), d = unit([q[0] - w[0], q[1] - w[1], q[2] - w[2]]), x = unit([1 - d[0] * d[0], -d[0] * d[1], -d[0] * d[2]]), y = [d[1] * x[2] - d[2] * x[1], d[2] * x[0] - d[0] * x[2], d[0] * x[1] - d[1] * x[0]], v = [0, 1, 2].map((j) => x[j] * c + y[j] * e); oval(m, OVER_ALL, [p[0] + v[0] * R, p[2] + v[2] * R, p[1] + v[1] * R], [v[0] + 0.5 * (r() - 0.5), v[2] + 0.5 * (r() - 0.5), v[1] + 0.35], size * (near ? 1 : 2.6) * (0.6 + 0.8 * r()), ivies[Math.floor(r() * ivies.length)], 0.38 + 0.62 * (lump / thick), ++n); } }
  stir();
}

const ECHIUM_LEAF = [0x7fa03a, 0x6f9034, 0x8fb045, 0x62822f].map((c) => of('render', c));
// A tree echium in its first years, no spire yet: one big rosette of long pointed leaves, each creased along its rib, the young ones upright in the middle (P1088). y: the ground; high: its bare stem; size: a leaf's length.
export function echiumRosette(m, f, u, o, y, size, { high = 0.25, leaves = 34, looks = ECHIUM_LEAF, seed = 1 } = {}) {
  if (m.level < 2) return; const near = m.level > 2, [x, , z] = f.at(u, o, 0), h = y + high, bits = near ? 5 : 2; m.mesh.bar([x, y - 0.1, z], [x, h, z], 0.03, of('concrete', 0x8a8468), 6);
  for (let i = 0, n = near ? leaves : Math.round(leaves / 2); i < n; i++) { const k = i / n, a = i * 2.39996 + seed, c = Math.cos(a), s = Math.sin(a), L = size * (0.35 + 0.65 * Math.sqrt(k)) * (0.85 + 0.3 * chance(seed + i * 3.3)), rise = 1.35 - 1.25 * k, w = L * 0.13, at = (t, v) => { const d = L * t * Math.cos(rise - t * 0.9 * k) + 0.02, up = L * (t * Math.sin(rise) - 0.5 * k * t * t) + 0.05 * (1 - k); return [x + c * d - s * v, h + up + Math.abs(v) * 0.35, z + s * d + c * v]; }, wide = (t) => w * Math.sin(Math.PI * Math.min(1, 0.12 + 0.88 * t ** 0.8)) * (near ? 1 : 1.2), look = looks[Math.floor(chance(seed + i * 5.1) * 4)];
    for (let b = 0; b < bits; b++) for (const q of [1, -1]) { const t0 = b / bits, t1 = (b + 1) / bits, p = [at(t0, 0), at(t0, q * wide(t0)), at(t1, q * wide(t1)), at(t1, 0)]; m.mesh.blade(p, [-c * 0.5 - q * s * 0.3, 1, -s * 0.5 + q * c * 0.3], look, [0.95 - 0.25 * (1 - t0), 1, 1.05, 1].map((v) => v * (0.75 + 0.3 * k))); } }
}

// A rounded heap under plants that grow close and high, such as an old clump of agapanthus, so that no light comes through between them (P354). us, os: where its corners stand; land(u, o) and high(u, o): the ground there and how far the heap stands over it.
export function heap(m, f, us, os, land, high, look = of('render', 0x26351a)) {
  if (m.level < 1) return; const P = (u, o) => f.at(u, o, land(u, o) + high(u, o)); for (let i = 1; i < us.length; i++) for (let j = 1; j < os.length; j++) { const q = [P(us[i - 1], os[j]), P(us[i], os[j]), P(us[i], os[j - 1]), P(us[i - 1], os[j - 1])]; m.mesh.poly([q[0], q[1], q[2]], look); m.mesh.poly([q[0], q[2], q[3]], look); }
}

const SPIRE_LEAF = [0x5d7d46, 0x6c8d52, 0x4d6b3a, 0x7a9a5e].map((h) => of('render', h));
// A tree echium as it stands in spring (P51, P1639): a bare brown stem, long narrow leaves all round it that arch out and hang at their tips, and, where `spire` is given, the flower spike over them, still dark with buds or gone over.
// y: the ground; bare: where its leaves begin; top: where they end in a bright tuft, or the spike begins; long: the longest leaf; spire: the spike's own tip; bend: how far that tip has swung along u; tones: the leaves' colours.
export function tallEchium(m, f, u, o, y, { bare, top, long = 0.6, spire = 0, bend = 0, tones, leaves = 190, seed = 1 }) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, f.at(u, o, y), 0.2, Math.max(top, spire) - y);
  if (m.level < 1) return; const near = m.level > 2, [x, , z] = f.at(u, o, 0), looks = tones ? tones.map((h) => of('render', h)) : SPIRE_LEAF, tuft = of('render', 0x8fae3e), n = near ? leaves : m.level > 1 ? 60 : 14, parts = near ? 4 : 2, H = top - bare, far = near ? 1 : m.level > 1 ? 1.9 : 3.4; m.mesh.bar([x, y - 0.1, z], [x, top, z], 0.032, of('concrete', 0x7d5a44), near ? 8 : 4);
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, a = i * 2.39996 + seed, c = Math.cos(a), s = Math.sin(a), L = long * (spire ? 1 - 0.55 * t : Math.min(1, 0.72 + 0.7 * t) * (1 - t ** 3 * 0.72)) * (0.85 + 0.3 * chance(seed + i * 3.3)), rise = spire ? -0.15 + 0.5 * t : -0.35 + 1.55 * t ** 1.2, drop = (spire ? 0.75 : 0.62) * (1 - 0.75 * t), w0 = L * (spire ? 0.085 : 0.062) * far, h = bare + H * t;
    const at = (v, e) => { const d = L * v * Math.cos(rise) + 0.03, q = L * (v * Math.sin(rise) + 0.22 * v - drop * v * v); return [x + c * d - s * e, h + q - Math.abs(e) * 0.3, z + s * d + c * e]; }, wide = (v) => w0 * Math.sin(Math.PI * Math.min(1, 0.16 + 0.84 * v ** 0.85)), look = !spire && t > 0.93 ? tuft : looks[Math.floor(chance(seed + i * 5.1) * looks.length)];
    for (let b = 0; b < parts; b++) { const v0 = b / parts, v1 = (b + 1) / parts; m.mesh.blade([at(v0, -wide(v0)), at(v0, wide(v0)), at(v1, wide(v1)), at(v1, -wide(v1))], [c * 0.35, 0.9, s * 0.35], look, [0.55 + 0.4 * v0, 0.55 + 0.4 * v0, 0.55 + 0.45 * v1, 0.55 + 0.45 * v1].map((k) => k * (0.8 + 0.35 * t))); }
  }
  if (!spire) { stir(); return; } const K = [0x5c5046, 0x6b5d52, 0x4b423a, 0x746a4e].map((h) => of('render', h)), S = spire - top, run = near ? 16 : 5, mid = (t) => { const p = f.at(u + bend * t * t, o, top + S * t); return p; }, r = (t) => 0.062 * Math.min(1, 0.45 + t * 4) * (1 - 0.75 * t) + 0.006;
  for (let i = 0; i < run; i++) m.mesh.bar(mid(i / run), mid((i + 1) / run), r((i + 0.5) / run), K[2], near ? 7 : 4); if (m.level < 2) { stir(); return; }
  for (let i = 0, N = near ? 620 : 120; i < N; i++) { const t = (i + 0.5) / N, a = i * 2.39996, p = mid(t), c = Math.cos(a), s = Math.sin(a), R = r(t), l = (0.05 + 0.03 * chance(i + seed)) * (1 - 0.55 * t) * (near ? 1 : 1.6), w = near ? 0.014 : 0.035; m.mesh.blade([[p[0] + c * R - s * w, p[1] - 0.01, p[2] + s * R + c * w], [p[0] + c * R + s * w, p[1] - 0.01, p[2] + s * R - c * w], [p[0] + c * (R + l), p[1] + l * 0.55, p[2] + s * (R + l)]], [c, 0.4, s], K[i % 4], [0.7, 0.7, 1.1]); }
  if (near) for (let i = 0; i < 46; i++) { const t = 0.55 * ((i + 0.5) / 46), a = i * 2.39996 + 1, p = mid(t), c = Math.cos(a), s = Math.sin(a), L = long * (0.4 - 0.45 * t), w = 0.014; m.mesh.blade([p, [p[0] + c * L * 0.5 - s * w, p[1] + 0.02, p[2] + s * L * 0.5 + c * w], [p[0] + c * L, p[1] - 0.04, p[2] + s * L], [p[0] + c * L * 0.5 + s * w, p[1] + 0.02, p[2] + s * L * 0.5 - c * w]], [c * 0.3, 0.9, s * 0.3], looks[i % looks.length], [0.6, 1, 1, 1]); }
  stir();
}

// A shrub whose leaves sit only at its twigs' ends, in whorls going dark red, over an open fan of pale bare branches (P1639). [u, o, y] its foot; r: half its width, high; base: the height under which nothing but wood shows, as a share; looks: its leaves, `leaf` how long one is.
export function redTipShrub(m, f, [u, o, y], { r, high, base = 0.5, heads = 120, looks = [0x6e3430, 0x7d4038, 0x5a2b2a, 0x8a5a48, 0x66603a, 0x95352f], wood = 0x8d8170, leaf = 0.11, seed = 1 }) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, f.at(u, o, y), 0.18, r + high, { whole: true });
  const near = m.level > 2, [x, , z] = f.at(u, o, 0), K = looks.map((h) => of('render', h)), W = of('concrete', wood); if (m.level < 1) { m.mesh.lathe({ x, z, sides: 6, rings: [[0.05, y - 0.1], [r * 0.3, y + high * base * 0.8], [r * 0.9, y + high * 0.75], [0.01, y + high]], ...K[3] }); stir(); return; }
  const n = near ? heads : m.level > 1 ? Math.round(heads / 2.5) : 18, limbs = 9, G = (v) => chance(seed + v), knee = Array.from({ length: limbs }, (_, i) => { const a = i * 2.39996 + seed, q = 0.25 + 0.5 * G(i * 3.1); return [x + Math.cos(a) * r * q * 0.8, y + high * (0.3 + 0.18 * G(i * 7.7)), z + Math.sin(a) * r * q * 0.8]; });
  if (m.level > 1) for (const k of knee) { const j = knee.indexOf(k), b = [x + (k[0] - x) * 0.3 + 0.05 * (G(j) - 0.5), y + high * 0.13, z + (k[2] - z) * 0.3]; m.mesh.bar([x + 0.1 * (G(j + 9) - 0.5), y - 0.1, z + 0.1 * (G(j + 5) - 0.5)], b, 0.02, W, near ? 6 : 3); m.mesh.bar(b, k, 0.014, W, near ? 6 : 3); }
  for (let i = 0; i < n; i++) {
    const a = i * 2.39996 + seed, e = Math.sqrt((i + 0.5) / n), t = 1 - 0.62 * e * e - 0.3 * G(i * 2.3) * (1 - base), p = [x + Math.cos(a) * r * e, y + high * Math.max(base, t), z + Math.sin(a) * r * e], k = knee.reduce((b, c) => (Math.hypot(c[0] - p[0], c[2] - p[2]) < Math.hypot(b[0] - p[0], b[2] - p[2]) ? c : b));
    if (near) { const q = [0, 1, 2].map((j) => k[j] + (p[j] - k[j]) * 0.55 + 0.08 * (G(i * 5 + j) - 0.5)); m.mesh.bar(k, q, 0.007, W, 4); m.mesh.bar(q, p, 0.005, W, 3); }
    for (let c = 0, N = near ? 26 : 5; c < N; c++) { const b = c * 2.39996 + i, v = c / N, l = leaf * (near ? 1 : 2) * (0.8 + 0.5 * G(i * 11 + c)), rise = 1.25 - 1.5 * v, C = Math.cos(b), S = Math.sin(b), w = l * 0.24, h = p[1] - 0.16 * v * G(i + c), P = (d, s, g) => [p[0] + C * d * Math.cos(rise) - S * s, h + d * Math.sin(rise) + g, p[2] + S * d * Math.cos(rise) + C * s]; m.mesh.blade([P(0, 0, 0), P(l * 0.5, w, 0), P(l, 0, -0.01), P(l * 0.5, -w, 0)], [C * 0.4, 0.8, S * 0.4], K[Math.floor(G(i * 1.3 + c * 0.7) * 1.4 * K.length) % K.length], [0.6, 0.95, 1.15, 0.95]); }
  }
  stir();
}

const PAD = [0x6f9a3c, 0x5c8a33, 0x82a84a, 0x4d7a2e, 0x93b052].map((h) => of('render', h)), FLAME = [0xe8461c, 0xf06a1e, 0xd93414].map((h) => of('render', h)), FLAME_HEART = of('render', 0xf0b02a);
// Nasturtiums: round flat leaves, each held out on its stalk to the light, over a wall or a bed, with flame red and orange flowers among them (P254). u, o, y: the middle of the clump; r: how far it reaches along u; out: the way it faces, [u, o]; drop: how far it hangs; flowers: how many. Close to, and fewer larger leaves at the middle distance.
export function nasturtiums(m, f, u, o, y, r, { out = [0, 1], drop = 0.5, flowers = 4, leaves = 60, seed = 1 } = {}) {
  if (m.level < 2) return; const near = m.level > 2, n = near ? leaves : Math.round(leaves / 4), q = (k) => chance(seed * 7.1 + k * 1.37), disc = (c, w, e, look, sides) => { const l = Math.hypot(...w), N = w.map((v) => v / l), a = Math.abs(N[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], X = [a[1] * N[2] - a[2] * N[1], a[2] * N[0] - a[0] * N[2], a[0] * N[1] - a[1] * N[0]], k = Math.hypot(...X), x = X.map((v) => v / k), z = [N[1] * x[2] - N[2] * x[1], N[2] * x[0] - N[0] * x[2], N[0] * x[1] - N[1] * x[0]]; m.flat(f, Array.from({ length: sides }, (_, i) => { const t = (i / sides) * 6.2832, g = e * (0.94 + 0.08 * Math.sin(t * 5)); return c.map((v, j) => v + (x[j] * Math.cos(t) + z[j] * Math.sin(t)) * g + N[j] * (i % 2 ? 0.006 : 0)); }), N, look); };
  const spot = (i, far) => { const a = (q(i) - 0.5) * 2, h = q(i + 400), v = far * (0.4 + 0.6 * h) * (1 - 0.4 * a * a); return [u - out[1] * a * r + out[0] * v, o + out[0] * a * r + out[1] * v, y + 0.12 - drop * (1 - h) * (1 - 0.5 * Math.abs(a))]; };
  for (let i = 0; i < n; i++) { const p = spot(i, 0.28), e = (0.03 + 0.035 * q(i + 90)) * (near ? 1 : 2), w = [out[0] * 0.8 + (q(i + 120) - 0.5), out[1] * 0.8 + (q(i + 150) - 0.5), 0.55 + 0.5 * q(i + 180)]; disc(p, w, e, PAD[Math.floor(q(i + 210) * 5)], near ? 9 : 6); if (near) { m.mesh.bar(f.at(p[0], p[1], p[2] - 0.002), f.at(p[0] - out[0] * 0.12, p[1] - out[1] * 0.12, p[2] - 0.1), 0.0022, PAD[2], 3); } }
  for (let i = 0; i < flowers; i++) { const p = spot(i + 700, 0.36); for (let k = 0; k < 5; k++) { const t = (k / 5) * 6.2832 + i, e = 0.022; disc([p[0] - out[1] * Math.cos(t) * e, p[1] + out[0] * Math.cos(t) * e, p[2] + Math.sin(t) * e + 0.05], [out[0] + 0.3 * Math.cos(t), out[1] + 0.3, 0.3 * Math.sin(t) + 0.2], near ? 0.024 : 0.035, FLAME[i % 3], 6); } disc([p[0] + out[0] * 0.012, p[1] + out[1] * 0.012, p[2] + 0.05], [...out, 0.2], 0.01, FLAME_HEART, 6); }
}

const TRUMPET = [0xe0a23a, 0xd98a34, 0xe8bd62].map((h) => of('render', h)), TRUMPET_LEAVES = [0x3f6230, 0x4d723a, 0x345428, 0x5d8442].map((h) => of('render', h));
// An angel's trumpet: a loose shrub r across from its middle and h high, its large soft leaves hanging, with long yellow trumpets upside down all over it (P630, P254). at: [x, z, its foot]; trumpets: how many; blooms, leaves: other colours, hex; slim: how wide each trumpet is for its length, 1 as P630's; loose: as for `leafMound`.
export function trumpetShrub(m, [x, z, y], r, h, { trumpets = 26, seed = 1, many = 900, size = 0.095, blooms, leaves, slim = 1, loose = 1 } = {}) {
  const petals = blooms?.map((c) => of('render', c)) ?? TRUMPET; leafMound(m, [x, z, y], r, h, { looks: leaves?.map((c) => of('render', c)) ?? TRUMPET_LEAVES, many, size, seed, loose, core: 0.8, inside: of('render', 0x2c4522) }); if (m.level < 2) return; const near = m.level > 2;
  for (let i = 0, n = near ? trumpets : Math.round(trumpets / 3); i < n; i++) { const q = (k) => chance(seed * 3.3 + i * 1.9 + k * 5.7), a = q(1) * 6.2832, b = loose > 1 ? 0.05 + 0.7 * q(2) : 0.1 + 0.9 * q(2), R = r * (1.0 + 0.06 * q(3) - (loose > 1 ? 0.07 : 0)) * Math.cos(b) ** 0.6, X = x + Math.cos(a) * R, Z = z + Math.sin(a) * R, T = y + Math.sin(b) * h * (loose > 1 ? 0.95 : 1.02), k = (near ? 1 : 1.5) * (0.8 + 0.4 * q(4)); m.mesh.lathe({ x: X, z: Z, sides: near ? 8 : 5, rings: [[0.055, -0.2], [0.028, -0.15], [0.014, -0.05], [0.008, 0]].map(([p, v]) => [p * k * slim, T + v * k]), ...petals[i % petals.length] }); }
}

// A great clump of montbretia or iris leaves in late summer, its broad straps arching out green and turning orange from their tips (P1644): r across from its middle, h high; turned: how many of them have gone over, 0 to 1. at: [x, z, its foot].
export function turningStraps(m, [x, z, y], r, h, { leaves = 150, turned = 0.5, greens = [0x5f9a2e, 0x74ac38, 0x4d8426], golds = [0xd88a34, 0xc46f2a, 0xe0a850], seed = 1 } = {}) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, [x, y, z], 0.8, r + h);
  if (m.level < 2) { stir(); return; } const near = m.level > 2, n = near ? leaves : Math.round(leaves / 3), G = greens.map((c) => of('render', c)), O = golds.map((c) => of('render', c)), q = (k) => chance(seed * 5.3 + k * 1.43);
  for (let i = 0; i < n; i++) { const a = i * 2.39996 + q(i), c = Math.cos(a), s = Math.sin(a), b = r * 0.35 * Math.sqrt(q(i + 90)), l = r * (0.55 + 0.6 * q(i + 30)), t = h * (0.6 + 0.5 * q(i + 60)), w = (near ? 0.009 : 0.024) * (0.8 + 0.6 * q(i + 120)), old = q(i + 150) < turned, fall = 0.25 + 0.75 * q(i + 180), P = (e, v) => [x + c * (b + l * e * e) - s * w * v, y + t * (1.5 * e - (0.5 + 0.55 * fall) * e * e * e), z + s * (b + l * e * e) + c * w * v], K = [0, 0.4, 0.72, 1];
    for (let j = 1; j < 4; j++) { const [e, g] = [K[j - 1], K[j]], look = old && j > 1 ? O[i % 3] : G[i % 3], u = j === 3 ? [P(e, 1), P(g, 0), P(e, -1)] : [P(e, j === 1 ? 0.6 : 1), P(g, 1), P(g, -1), P(e, j === 1 ? -0.6 : -1)]; m.mesh.blade(u, [-c * 0.4 * (1 - e), 1, -s * 0.4 * (1 - e)], look, j === 1 ? [0.45, 0.9, 0.9, 0.45] : u.map(() => 1)); } }
  stir();
}

const STEM_BARK = of('concrete', 0x6a5f50), DEEP_LEAF = [0x2c3c22, 0x35472a, 0x24321d, 0x42552f, 0x4c5e38, 0x303e26].map((c) => of('render', c));
// A dark evergreen tree grown into one dome of smaller domes on several leaning stems from one foot (P394, P1143). at: [x, z, y] of its foot; clear: how high its stems stand bare; r: half its breadth; high: to its top; clumps: how many domes round it; many: leaves to a square metre, fewer drawn larger.
export function domedTree(m, [x, z, y], { clear = 1.1, r = 2.6, high = 5.6, clumps = 11, stems = 6, looks = DEEP_LEAF, bark = STEM_BARK, many = 900, seed = 1 } = {}) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, [x, y, z], 0.08, high, { whole: true });
  if (m.level < 0.5) return; const up = high - clear, fine = m.level > 1, puff = (a, d, h, q, t, s) => leafMound(m, [x + Math.cos(a) * d, z + Math.sin(a) * d, y + h], q, t, { looks: looks.map((l) => ({ ...l, color: l.color.map((v) => v * (0.8 + 0.6 * chance(s * 2.3))) })), many, size: 0.088, afar: looks, seed: s }), q = (k) => chance(seed * 3.1 + k * 7.7);
  if (m.level < 1) { puff(0, 0, clear * 0.6, r * 0.97, up * 1.02, seed + 1); stir(); return; } puff(0, 0, clear + up * 0.42, r * 0.66, up * 0.58, seed + 1); if (!fine) { if (m.level > 0.5) puff(0, 0, clear + up * 0.04, r * 0.88, up * 0.78, seed + 2); m.mesh.bar([x, y - 0.2, z], [x, y + clear + 0.4, z], 0.16, bark, 4); stir(); return; }
  for (let i = 0; i < clumps; i++) { const a = (i / clumps) * 6.2832 + q(i), low = i % 2; puff(a, r * (low ? 0.66 : 0.5), clear + up * (low ? 0.02 + 0.08 * q(i + 20) : 0.3 + 0.1 * q(i + 20)), r * (0.4 + 0.1 * q(i + 40)), up * 0.38, seed + 3 + i); }
  const f = OVER_ALL; for (const [k, h, d] of [[0.72, 0.1, -1]]) m.flat(f, Array.from({ length: 10 }, (_, i) => { const a = i * 0.6283; return [x + Math.cos(a) * r * k, z + Math.sin(a) * r * k, y + clear + up * h]; }), [0, 0, d], INSIDE);
  for (let i = 0; i < stems; i++) { const a = (i / stems) * 6.2832 + q(i + 60) * 0.7, n = m.level > 2 ? 8 : 5, P = (d, h) => [x + Math.cos(a) * d, y + h, z + Math.sin(a) * d], b = clear * (0.55 + 0.3 * q(i + 70)), e = r * (0.5 + 0.25 * q(i + 80)); m.mesh.bar(P(0.1, -0.2), P(0.22, b), 0.11, bark, n); m.mesh.bar(P(0.22, b), P(e * 0.6, clear + up * 0.12), 0.085, bark, n); m.mesh.bar(P(e * 0.6, clear + up * 0.12), P(e, clear + up * 0.42), 0.055, bark, n); }
  stir();
}

// A lily of the Mexican highlands, beschorneria (P135): a rosette of soft grey-green swords, and out of it coral-red stems that lean right over, hung along their outer half with bracts of the same red. stems: [which way it leans, how far it reaches, how high it rises] each.
export function beschorneria(m, f, u, o, y, size, stems = [[0.4, 1.6, 1.5], [2.6, 1.3, 1.3]], seed = 1) {
  const near = m.level > 2; if (m.level < 1) return; const [x, , z] = f.at(u, o, 0); plant(m.mesh, [['blueflax', x, z, y, size, seed]], m.level, true); if (m.level < 2) return; const RED = [0xc4525a, 0xb5484f, 0xd06c6e, 0xd98a88].map((h) => of('render', h));
  stems.forEach(([way, reach, rise], i) => { const at = (t) => [u + Math.cos(way) * reach * t ** 1.5, o + Math.sin(way) * reach * t ** 1.5, y + 0.1 + rise * Math.sin(Math.min(1, t * 1.08) * Math.PI * 0.62)], n = near ? 12 : 5; for (let k = 0; k < n; k++) m.mesh.bar(f.at(...at(k / n)), f.at(...at((k + 1) / n)), 0.016 - 0.009 * (k / n), RED[i % 3], near ? 5 : 3);
    if (near) for (let k = 0; k < 34; k++) { const t = 0.42 + (0.58 * k) / 34, p = at(t), q = chance(seed * 7 + i * 31 + k * 1.7), a = q * 6.3, l = 0.05 + 0.07 * chance(k * 2.3 + i), e = [p[0] + Math.cos(a) * l * 0.7, p[1] + Math.sin(a) * l * 0.7, p[2] - l]; m.mesh.bar(f.at(...p), f.at(...e), 0.004 + 0.007 * q, RED[k % 4], 4); } });
}

// A bare brown shrub in winter, all fine twigs (Island Fish): `high` and `wide` its size, many: twigs from the foot, each of which forks twice.
export function twigBush(m, f, u, o, y, { high = 1.1, wide = 1.2, many = 150, tones = [0x6d4a34, 0x7c563c, 0x5c3f2e, 0x8a6547], seed = 1 } = {}) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, f.at(u, o, y), 0.22, high);
  if (m.level < 1) return; const near = m.level > 2, looks = tones.map((h) => of('render', h)), n = near ? many : m.level > 1 ? 40 : 9, r0 = near ? 0.006 : m.level > 1 ? 0.016 : 0.07, K = (i, j) => chance(seed * 13.1 + i * 3.7 + j * 9.3);
  for (let i = 0; i < n; i++) { const a = i * 2.39996 + seed, e = Math.sqrt((i + 0.5) / n), h = high * (1 - 0.45 * e * e) * (0.8 + 0.25 * K(i, 1)), P = (t, b = 0, k = 0) => [u + Math.cos(a + b) * e * (wide / 2) * t ** 0.8 + k * Math.cos(b * 7), o + Math.sin(a + b) * e * (wide / 2) * t ** 0.8 + k * Math.sin(b * 7), y + h * t], L = looks[i % looks.length]; m.mesh.bar(f.at(...P(0)), f.at(...P(0.5)), r0, L, 3); m.mesh.bar(f.at(...P(0.5)), f.at(...P(1)), r0 * 0.7, L, 3);
    if (near) for (let j = 0; j < 5; j++) { const t = 0.35 + 0.12 * j, b = (K(i, j + 2) - 0.5) * 1.1; m.mesh.bar(f.at(...P(t)), f.at(...P(Math.min(1.05, t + 0.28), b * 0.5, 0.05)), 0.0032, looks[(i + j) % looks.length], 3); } }
  stir();
}

const RUFF_LEAF = [0x7f9448, 0x6b823c, 0x93a65a, 0x5c7334].map((c) => of('render', c)), ECHIUM_SPIKE = of('render', 0x5d6f62), ECHIUM_BLUE = [0x5a6f9c, 0x4c5f8f, 0x7284a8, 0x8a93ab, 0x6b7f78].map((c) => of('render', c)), ECHIUM_BARK = of('concrete', 0x8b7c6c);
// An old tree echium in flower that has branched: a bare trunk at `at` [u, o] from `foot` to `fork`, a curving bough to each of heads [u, o, y, top], there a ruff of long leaves, and a tall spike of blue flowers from it up to `top` (P1259).
export function echiumTree(m, f, { at: [u, o], foot, fork, r = 0.06, heads }) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, f.at(u, o, foot), 0.2, Math.max(...heads.map((h) => h[3])) - foot, { whole: true });
  if (m.level < 1) return; const near = m.level > 2, bar = (a, b, w) => m.mesh.bar(f.at(...a), f.at(...b), w, ECHIUM_BARK, near ? 7 : 4); bar([u, o, foot - 0.2], [u, o, fork], r);
  heads.forEach(([p, q, y, top], h) => {
    const k1 = [u + (p - u) * 0.6, o + (q - o) * 0.6, fork + (y - fork) * 0.3]; bar([u, o, fork - 0.04], k1, r * 0.55); bar(k1, [p, q, y], r * 0.45); const L = top - y, R = 0.05 + 0.03 * L, lean = (p - u) * 0.12, mid = (k) => [p + lean * k * k * L, q, y + L * k], wide = (k) => R * Math.min(1, 0.55 + k * 2.2) * (1 - k ** 2.6) + 0.006, rings = near ? 10 : 4;
    for (let i = 0; i < rings; i++) { const a = mid(i / rings), b = mid((i + 1) / rings); m.mesh.bar(f.at(...a), f.at(...b), wide((i + 0.5) / rings) * 0.8, ECHIUM_SPIKE, near ? 7 : 5); } if (m.level < 2) return;
    for (let i = 0, n = near ? Math.round(300 * L) : 40; i < n; i++) { // the small flowers, standing out all round
      const k = (i + 0.5) / n, a = i * 2.39996, [cu, co, cy] = mid(k), w = wide(k), c = Math.cos(a), s = Math.sin(a), e = near ? 0.019 : 0.04, P = (d, t, v) => f.at(cu + c * d - s * t, co + s * d + c * t, cy + v), N = [c * f.t[0] + s * f.n[0], 0.3, c * f.t[1] + s * f.n[1]], l = Math.hypot(...N);
      m.mesh.blade([P(w * 0.72, -e, -e), P(w * 0.72, e, -e), P(w * 1.12, e * 0.9, e * 1.1), P(w * 1.12, -e * 0.9, e * 1.1)], N.map((v) => v / l), ECHIUM_BLUE[(i * 7 + h) % 5], [0.7, 0.7, 1.1, 1.1]);
    }
    for (let i = 0, n = near ? 34 : 12; i < n; i++) { // the ruff under it, its leaves arching out and down
      const k = i / n, a = i * 2.39996 + h, c = Math.cos(a), s = Math.sin(a), long = 0.34 * (0.7 + 0.5 * chance(i * 3.3 + h)), up = 0.75 - 1.1 * k, w = near ? 0.022 : 0.045, P = (t, x) => { const d = 0.02 + long * t; return f.at(p + c * d - s * x, q + s * d + c * x, y + 0.04 - 0.14 * k + long * (up * t - 0.75 * t * t)); };
      m.mesh.blade([P(0, -w * 0.5), P(0, w * 0.5), P(0.55, w), P(1, 0), P(0.55, -w)], [0, 1, 0], RUFF_LEAF[(i + h) % 4], [0.5, 0.5, 1, 1.15, 1]);
    }
  });
  stir();
}

const MOP = [0x57653a, 0x667243, 0x48552b, 0x777f52].map((c) => of('render', c));
// The heads of cabbage palms seen over water or from across a field, where the full ones cost too much: each of `heads` [x, z, y, size] a ball of pointed leaves, the lowest ones hanging. leaves: how many a head; tones: their colours, as looks.
export function palmMops(m, heads, leaves = 60, tones = MOP) {
  heads.forEach(([x, z, y, size], k) => { const rooted = m.mesh.vertices; for (let i = 0; i < leaves; i++) {
    const up = 1 - (1.75 * (i + 0.5)) / leaves, a = i * 2.39996 + k * 1.3, c = Math.cos(a), s = Math.sin(a), flat = Math.sqrt(Math.max(0, 1 - up * up)), R = size * (0.46 + 0.12 * chance(i * 3.1 + k * 7.7)), v = size * 0.035, h = y + up * R * 0.8, mid = [x + c * flat * R * 0.5, y + up * R * 0.5 + R * 0.06, z + s * flat * R * 0.5];
    m.mesh.blade([[x, y, z], [mid[0] - s * v, mid[1], mid[2] + c * v], [x + c * flat * R, h - R * 0.12, z + s * flat * R], [mid[0] + s * v, mid[1], mid[2] - c * v]], [c * 0.5, 0.8, s * 0.5], tones[(i + k) % tones.length], [0.55, 0.9, 1.05, 0.9]);
  } sways(m.mesh, rooted, [x, y, z], 0.8, size * 0.6); });
}

// A hedge let grow: round shrubs of `leafMound` run together along [u, o] points from y, lumpy on top and at the sides, no two alike; from further off one plain clipped body. looks: its leaves' colours as hex; step: metres between shrubs; many: leaves to a square metre; size, loose: as for `leafMound`, smaller and looser ones beside a camera; shade: how light the dark between its leaves is, a share of their own colour; core: how near the dark comes to the leaves, about 0.9 for a dense one with a clean outline; heads: [how many to a metre, side], small heads of leaves standing out of one side and the top, side 1 on the left going along the line, -1 on the right; shoots: [how many to a metre, side, looks], rosettes of narrow pale leaves at the ends of its twigs, close to.
export function looseHedge(m, f, line, y, { high = 1.8, wide = 2, looks, step = 0.85, many = 1000, size, loose, shade = 0.45, core, heads = null, shoots = null, under, seed = 1 }) {
  if (m.level < 2) { hedgeAlong(m, f, line, y, { high: high * 0.96, wide: wide * 0.95, tint: looks.slice(0, 4), coat: 0.7, under }); return; }
  const tones = looks.map((h) => of('render', h)); let n = seed * 17; const inside = { ...tones[2], color: tones[2].color.map((v) => v * shade) };
  for (let i = 1; i < line.length; i++) { const [a, b] = line[i - 1], [c, d] = line[i], L = Math.hypot(c - a, d - b), k = Math.max(1, Math.round((L - (i < line.length - 1 ? 0 : wide * 0.5)) / step)), e = [(c - a) / L, (d - b) / L], from = i > 1 ? 0 : wide * 0.42, to = L - (i < line.length - 1 ? 0 : wide * 0.42);
    for (let j = 0; j <= k; j++) { n += 1; if (i > 1 && !j) continue; const t = from + ((to - from) * j) / k, off = (chance(n * 3.1) - 0.5) * wide * 0.14, r = wide * (0.44 + 0.1 * chance(n * 1.7)), [x, , z] = f.at(a + e[0] * t - e[1] * off, b + e[1] * t + e[0] * off, 0), turn = n % tones.length; leafMound(m, [x, z, y], r, high * (0.9 + 0.17 * chance(n * 2.3)), { looks: [tones[turn], tones[turn], ...tones], many, size, loose, inside, core, seed: n }); }
    if (shoots && m.level > 2) for (let j = 0, N = Math.round(L * shoots[0]); j < N; j++) {
      const q = (v) => chance(seed * 7.1 + i * 31 + j * 1.37 + v * 5.3), top = q(1) < 0.28, up = top ? 0.93 + 0.1 * q(2) : 0.06 + 0.9 * q(2), t = L * q(3), off = shoots[1] * wide * (top ? 0.4 - 0.75 * q(4) : 0.56 - 0.14 * up ** 4 + 0.05 * q(4)), [x, , z] = f.at(a + e[0] * t - e[1] * off, b + e[1] * t + e[0] * off, 0), h = y + high * up, [ox, , oz] = f.at(a - e[1] * shoots[1], b + e[0] * shoots[1], 0), [bx, , bz] = f.at(a, b, 0), w = top ? 0.15 : 0.75, D = [(ox - bx) * w + 0.5 * (q(5) - 0.5), 0.75, (oz - bz) * w + 0.5 * (q(6) - 0.5)], l = Math.hypot(...D), d = D.map((v) => v / l), s0 = Math.hypot(d[1], d[0]), p = [d[1] / s0, -d[0] / s0, 0], r = [d[1] * p[2] - d[2] * p[1], d[2] * p[0] - d[0] * p[2], d[0] * p[1] - d[1] * p[0]], look = shoots[2][Math.floor(q(7) * shoots[2].length)];
      for (let k = 0; k < 11; k++) { const g = k * 2.39996, wide2 = 0.25 + 0.085 * k, o = [0, 1, 2].map((v) => p[v] * Math.cos(g) + r[v] * Math.sin(g)), c = [0, 1, 2].map((v) => r[v] * Math.cos(g) - p[v] * Math.sin(g)), R = (0.06 + 0.04 * q(k + 9)) * (1.1 - 0.02 * k), P = (u, v) => [x, h, z].map((m0, n) => m0 + (d[n] * (1 - 0.35 * wide2) + o[n] * wide2) * R * u + c[n] * R * v); m.mesh.blade([P(0, 0), P(0.55, 0.14), P(1, 0), P(0.55, -0.14)], [0, 1, 2].map((v) => d[v] * 0.7 + o[v] * 0.4), look, [0.5, 1, 1.25, 1]); }
    }
    if (heads) for (let j = 0, N = Math.round(L * heads[0]); j < N; j++) { n += 1; const q = (v) => chance(n * 2.7 + v * 5.3), up = 0.08 + 0.8 * q(1), t = L * q(2), off = heads[1] * wide * (0.47 - 0.42 * up ** 4) - (up > 0.72 ? heads[1] * wide * 0.5 * q(3) : 0), r = 0.17 + 0.17 * q(4), [x, , z] = f.at(a + e[0] * t - e[1] * off, b + e[1] * t + e[0] * off, 0), turn = Math.floor(q(5) * tones.length); leafMound(m, [x, z, y + high * up], r, r * (0.9 + 0.8 * q(6)), { looks: [tones[turn], tones[turn], ...tones], many: many * 1.15, size, loose, inside, core, seed: n }); }
  }
}

const LITTER = [0x8a5a34, 0x9c6a3e, 0x74492b, 0xa87c4c, 0x6a4a34, 0xb58e5e].map((h) => of('render', h));
// Dry brown leaves lying heaped along a strip from a to b ([u, o] each, `wide` across), thickest along its middle where they lie `high` (Pelistry, P1068). y: the ground.
export function leafLitter(m, f, a, b, y, { wide = 1.2, high = 0.14, many = 420, size = 0.05, tones = LITTER, seed = 1 } = {}) {
  if (m.level < 2) return; const d = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(...d), e = [d[0] / L, d[1] / L], n = Math.round(L * wide * many * (m.level > 2 ? 1 : 0.2)), big = m.level > 2 ? size : size * 2;
  for (let i = 0; i < n; i++) { const c = (k) => chance(seed + i * 1.37 + k * 3.11), t = c(1), s = (c(2) + c(3) - 1) * 0.5, lump = 0.6 + 0.4 * Math.sin(t * L * 3.1 + seed) * Math.cos(s * 9), x = a[0] + d[0] * t - e[1] * s * wide, z = a[1] + d[1] * t + e[0] * s * wide, h = high * Math.max(0, 1 - Math.abs(s) * 2.4) * lump; oval(m, f, [x, z, y + 0.015 + h * (0.6 + 0.4 * c(4))], [c(5) - 0.5, c(6) - 0.5, 0.9], big * (0.7 + 0.6 * c(7)), tones[Math.floor(c(8) * tones.length)], 0.75 + 0.5 * c(9), i, false, true); }
}

const VALERIAN_LEAF = [0x5f8a4c, 0x4c763e, 0x739c5c, 0x3e6634, 0x86ab6c].map((h) => of('render', h)), VALERIAN_BLOOM = [0xc42a68, 0xd84580, 0xa81c52, 0xe06a98].map((h) => of('render', h));
// Red valerian rooted in a wall's joints, close to: soft stems that arch up and out with broad pointed leaves in pairs, a few round heads of crimson flowers at their tips (the Garrison, P1688). at: its root, [u, o, y] on the wall's face; f's o points out from the wall. high: how far the tallest stems reach; heads: how many of them flower, 0 to 1.
export function wallValerian(m, f, [u, o, y], { high = 0.8, stems = 26, heads = 0.45, leaf = 0.11, seed = 1 } = {}) {
  if (m.level < 1) return; if (m.level < 2) { const [x, , z] = f.at(u, o + high * 0.25, 0); leafMound(m, [x, z, y - high * 0.15], high * 0.4, high * 0.9, { afar: VALERIAN_LEAF, seed }); return; }
  const near = m.level > 2, q = (i, k) => chance(seed * 5.1 + i * 3.7 + k * 1.618);
  for (let i = 0; i < stems; i += near ? 1 : 2) {
    const side = (q(i, 1) - 0.5) * 1.7, out = 0.25 + 0.6 * q(i, 2), L = high * (0.5 + 0.55 * q(i, 3)), rise = 1.15 * q(i, 4) ** 0.6, at = (t) => [u + side * L * t * 0.75, o + out * L * (t - 0.25 * t * t), y + L * (rise * t - 0.42 * t * t * (1.2 - rise * 0.6))], n = near ? 7 : 4;
    for (let j = 0; j < 3; j++) m.mesh.bar(f.at(...at(j / 3)), f.at(...at((j + 1) / 3)), 0.0045, VALERIAN_LEAF[1], 3);
    for (let j = 1; j <= n; j++) for (const s of [-1, 1]) { const t = j / n, p = at(t), a = j * 1.57 + i + (s > 0 ? 0 : 3.14), l = leaf * (near ? 1 : 1.6) * (1.15 - 0.55 * t) * (0.8 + 0.4 * q(i * 9 + j, 6)), w = l * 0.21, d = [Math.cos(a), Math.abs(Math.sin(a)) * 0.8 + 0.15, -0.1 - 0.5 * q(i + j, 7)], r = [-Math.sin(a), Math.cos(a)], P = (x, v) => f.at(p[0] + d[0] * l * x + r[0] * v, p[1] + d[1] * l * x + r[1] * v, p[2] + d[2] * l * x * x + 0.15 * l * x), k = VALERIAN_LEAF[Math.floor(q(i * 7 + j, 8 + s) * 5)]; m.mesh.blade([P(0, 0), P(0.35, w), P(1, 0), P(0.35, -w)], [f.n[0] * 0.5, 0.85, f.n[1] * 0.5], k, [0.6, 1, 1.15, 0.9]); }
    if (q(i, 9) > heads) continue; const c = at(1.04), N = near ? 46 : 8; for (let b = 0; b < N; b++) { const a = b * 2.39996, v = 1 - (1.7 * (b + 0.5)) / N, e = Math.sqrt(1 - v * v), R = 0.034 * (b % 5 ? 1 : 0.6); oval(m, f, [c[0] + Math.cos(a) * e * R * 1.2, c[1] + Math.sin(a) * e * R, c[2] + v * R + 0.02], [Math.cos(a) * e, Math.sin(a) * e, v + 0.2], near ? 0.013 : 0.035, VALERIAN_BLOOM[(b + i) % 4], 0.8 + 0.4 * q(b, 5), b, true); }
  }
}

const PINE_BARK = 0x8f6748, PINE_LEAF = [0x3f5a2c, 0x4c6a34, 0x35502a, 0x5b7a3c, 0x6c8444].map((c) => of('render', c));
// A pine as a photograph has it, seen through: a bare trunk through [[u, o, y, r], ...] and a limb to each of `boughs` [u, o, y, how far across], where tufts of long needles stand (Garabeara, P1643, P1671). from: how far up the trunk the limbs begin, 0 to 1; many: tufts to a bough a metre across; core: how big a dark body each bough holds, 0 to 1, for a great dense crown seen against the sky from far off (Middle Town, P995).
export function tallPine(m, f, { trunk, boughs, from = 0.55, many = 46, needle = 0.2, deep = 1, core = 0, looks = PINE_LEAF, bark = PINE_BARK, seed = 1 }) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, f.at(...trunk[0].slice(0, 3)), 0.08, trunk.at(-1)[2] - trunk[0][2], { whole: true });
  const near = m.level > 2, fine = m.level > 1, BARK = of('concrete', bark), at = ([u, o, y]) => f.at(u, o, y), line = trunk.map((p) => [...at(p), p[3]]), q = (k) => chance(seed * 3.7 + k * 1.618), on = (t) => { const s = t * (line.length - 1), i = Math.min(line.length - 2, Math.floor(s)); return line[i].map((v, j) => v + (line[i + 1][j] - v) * (s - i)); };
  if (fine) stem(m, line, BARK, { sides: near ? 11 : 6, rough: 0.1, seed }); else m.mesh.bar(line[0].slice(0, 3), line.at(-1).slice(0, 3), line[0][3], BARK, 3);
  boughs.forEach((b, i) => {
    const c = at(b), R = b[3] / 2, a = on(Math.min(1, from + (1 - from) * ((i + 0.5) / boughs.length))), r = a[3]; if (fine) { const mid = a.slice(0, 3).map((v, j) => (v + c[j]) / 2 + (j === 1 ? -0.08 : 0.06 * (q(i) - 0.5))); stem(m, [[...a.slice(0, 3), Math.max(0.018, r * 0.5)], [...mid, Math.max(0.014, r * 0.35)], [...c, 0.01]], BARK, { sides: near ? 6 : 3 }); }
    if (fine && core) for (let k = 0; k < 5; k++) { const w = k * 1.2566 + i, e = k ? R * 0.5 : 0, K = R * core * (k ? 0.52 : 0.66), y = c[1] + R * 0.12 * Math.sin(k * 2.3 + i); m.mesh.lathe({ x: c[0] + Math.cos(w) * e, z: c[2] + Math.sin(w) * e, sides: near ? 9 : 6, rings: [[0.01, y - K * 0.35 * deep], [K * 0.8, y - K * 0.2 * deep], [K, y], [K * 0.7, y + K * 0.4 * deep], [0.01, y + K * 0.58 * deep]], ...looks[2 % looks.length] }); }
    if (!fine) { m.mesh.lathe({ x: c[0], z: c[2], sides: m.level < 1 ? 4 : 6, rings: m.level < 1 ? [[0.01, c[1] - R * 0.45 * deep], [R * 1.1, c[1]], [0.01, c[1] + R * 0.6 * deep]] : [[0.01, c[1] - R * 0.35 * deep], [R * 0.95, c[1] - R * 0.05], [R * 0.7, c[1] + R * 0.4 * deep], [0.01, c[1] + R * 0.6 * deep]], ...looks[0] }); return; }
    const n = Math.round(many * b[3] * b[3] * (near ? 1 : 0.28)), L = needle * (near ? 1 : 1.9), parts = 7; // the bough parts into clumps, each thick in itself, with sky between them
    for (let j = 0; j < n; j++) { const k = i * 97 + j * 5, z = j % parts, g = z * 2.4 + i, w = q(k + 1) * 6.2832, v = Math.sqrt(q(k)) * R * 0.46, far = z ? R * (0.42 + 0.16 * (z % 3)) : 0, h = deep * ((q(k + 2) - 0.4) * R * 0.34 + R * 0.2 * Math.sin(z * 1.9 + i)), p = [c[0] + Math.cos(g) * far + Math.cos(w) * v, c[1] + h, c[2] + Math.sin(g) * far + Math.sin(w) * v], d = [Math.cos(g) * 0.5 + Math.cos(w) * 0.3, 0.55 + 0.4 * q(k + 3), Math.sin(g) * 0.5 + Math.sin(w) * 0.3], look = looks[Math.floor(q(k + 4) * looks.length)], N = near ? 9 : 4, low = 0.5 + 0.5 * Math.min(1, Math.max(0, h / (R * 0.3 * deep) + 0.5));
      for (let e = 0; e < N; e++) { const a2 = (e / N) * 6.2832 + q(k + e), u = [d[0] + Math.cos(a2) * 0.7, d[1] + (q(k + e * 3) - 0.4) * 0.6, d[2] + Math.sin(a2) * 0.7], l = Math.hypot(...u), x = [-u[2] / l, 0, u[0] / l].map((t) => t * (near ? 0.011 : 0.03)), tip = p.map((t, y) => t + (u[y] / l) * L * (0.75 + 0.45 * q(k + e))); m.mesh.blade([p.map((t, y) => t - x[y]), p.map((t, y) => t + x[y]), tip], [(u[0] / l) * 0.4, 0.9, (u[2] / l) * 0.4], look, [0.45 * low, 0.45 * low, 1.2 * low]); } }
  });
  stir();
}

const CYPRESS_LEAF = [0x2c431b, 0x3b5620, 0x223418, 0x4b6a24, 0x6a8a2c].map((h) => of('render', h)), CYPRESS_DARK = of('render', 0x25361a), CYPRESS_BARK = 0x5d564d;
// A great Monterey cypress as a photograph has it, seen right through (the Garrison, P1688): thick trunks and bent limbs put where they stand, and flat plates of dark sprays one over another with sky between. stems: [[x, z, y, r], ...] each, from its foot or from where it leaves another; plates: [x, z, y, how far it reaches from its middle], the large ones first, as from afar only every other one is drawn. From light level 0.5 the limbs thicker than 8 cm stay.
export function layeredCypress(m, { stems, plates, looks = CYPRESS_LEAF, bark = CYPRESS_BARK, many = 175, seed = 1 }) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, [stems[0][0][0], stems[0][0][2], stems[0][0][1]], 0.06, stems[0].at(-1)[2] - stems[0][0][2], { whole: true });
  const near = m.level > 2, fine = m.level > 1, light = m.level < 1, BARK = { ...of('concrete', bark), whole: true }, q = (i, k) => chance(seed * 2.7 + i * 7.3 + k * 1.618);
  stems.forEach((line, i) => { const p = line.map(([x, z, y, r]) => [x, y, z, r]); if (fine) { stem(m, p, BARK, { sides: near ? (p[0][3] > 0.3 ? 16 : 8) : 5, rough: near ? 0.12 : 0, seed: seed + i }); return; } const n = light ? p.length - 1 : 1; for (let j = 0; j + n < p.length; j += n) if (p[j][3] > (light ? 0.14 : 0.05)) m.mesh.bar(p[j].slice(0, 3), p[j + n].slice(0, 3), (p[j][3] + p[j + n][3]) / 2, BARK, light ? 3 : 4); });
  plates.forEach(([x, z, y, r], i) => {
    if (light && i % 2) return; const a = q(i, 1) * 6.2832, C = Math.cos(a), S = Math.sin(a), R = r * (light ? 1.3 : 1), K = near ? 14 : fine ? 7 : light ? 4 : 6, edge = (k) => 0.78 + 0.34 * q(i, 20 + (k % K)), lean = 0.1 * (q(i, 2) - 0.5);
    const P = (e, b, up) => { const u = Math.cos(b) * e * R, v = Math.sin(b) * e * R * 0.74; return [x + C * u - S * v, y + u * lean + up * R + e * e * 0.07 * R, z + S * u + C * v]; }; // a plate: thin, turned up a little at its rim
    const over = { ...(fine ? CYPRESS_DARK : looks[i % 3]), whole: true }, under = { ...(fine ? CYPRESS_DARK : looks[2]), whole: true }, e = fine ? 0.5 : 0.95;
    for (let k = 0; k < K; k++) { const b = (k / K) * 6.2832, d = ((k + 1) / K) * 6.2832, top = P(0, 0, fine ? 0.1 : 0.2), low = P(0, 0, -0.08), rag = (n) => (near ? (n % 2 ? 0.45 + 0.3 * q(i, 60 + (n % K)) : 1.25) : 1), p = P(e * edge(k) * rag(k % K), b, 0), w = P(e * edge(k + 1) * rag((k + 1) % K), d, 0); m.mesh.poly([w, p, top], over); m.mesh.poly([p, w, low], under); }
    if (!fine) return; const n = Math.round(many * r * (r + 0.6) * (near ? 1 : 0.07)) + 6, big = near ? 1 : 3.2;
    for (let j = 0; j < n; j++) {
      const b = q(j, i + 23) * 6.2832, t = Math.sqrt(q(j, i + 11)) * 1.02 * edge(Math.round((b / 6.2832) * K)), low = q(j, i + 31) < 0.42, o = P(t, b, (low ? 0.04 - 0.14 * q(j, 41) : 0.16 + 0.07 * Math.sin(b * 3 + i) * Math.sin(t * 7)) * (1.15 - t)), w = b + a + 0.9 * (q(j, 5) - 0.5), l = (0.09 + 0.13 * q(j, 7)) * big, d = [Math.cos(w), low ? -0.1 : 0.15 + 0.8 * q(j, 8), Math.sin(w)], s = [-d[2] * 0.42, (q(j, 9) - 0.5) * 0.3, d[0] * 0.42], g = (u, v) => [0, 1, 2].map((c) => o[c] + d[c] * l * u + s[c] * l * v);
      m.mesh.blade([g(-0.2, 0), g(0.3, 0.5), g(1, 0.06), g(0.35, -0.5)], [d[0] * 0.4, 0.85, d[2] * 0.4], looks[low ? 2 : Math.floor(q(j, i) * looks.length)], low ? [0.5, 0.6, 0.8, 0.6] : [0.5, 0.85, 1.3, 0.85]);
    }
  });
  stir();
}

// A young date palm in a tub: a short rough stem and feathered fronds that arch out, close to with every leaflet (the curved shop, Hugh Town, P45). It stands at u, o of f, its soil at y.
export function tubPalm(m, f, u, o, y) {
  const near = m.level > 2, n = near ? 32 : 8, stem = of('concrete', 0x6a5138), G = [0x56702f, 0x6a8238, 0x48612a, 0x7d8c45]; m.mesh.bar(f.at(u, o, y - 0.05), f.at(u, o, y + 0.3), 0.06, stem, 6);
  for (let i = 0; i < n; i++) { const t = i * 2.39996, k = i / n, lean = 0.35 + 0.85 * k, L = 1.05 + 0.25 * Math.sin(i * 7.3), at = (s) => { const r = L * Math.sin(lean * (0.35 + 0.75 * s)) * s, h = L * Math.cos(lean * (0.35 + 0.9 * s)) * s; return f.at(u + Math.cos(t) * r, o + Math.max(-0.3, Math.sin(t) * r), y + 0.26 + h); }, look = of('concrete', G[i % 4]), q = near ? 18 : 3, side = [-Math.sin(t) * f.t[0] + Math.cos(t) * f.n[0], 0, -Math.sin(t) * f.t[1] + Math.cos(t) * f.n[1]];
    for (let j = 0; j < q; j++) { const a = at(j / q), b = at((j + 1) / q); m.mesh.bar(a, b, 0.006, look, 3); if (j < (near ? 3 : 1)) continue; const w = (near ? 0.2 : 0.14) * Math.sin(Math.PI * (0.12 + 0.8 * (j / q))); for (const s of [-1, 1]) { const tip = b.map((v, c) => v + s * side[c] * w + (b[c] - a[c]) * 0.9 - (c === 1 ? 0.03 : 0)), e = near ? 0.34 : 0.9, root = a.map((v, c) => v + (b[c] - v) * e); for (const p of [[a, root, tip], [a, tip, root]]) m.mesh.poly(p, { ...look, whole: true }); } } }
}

const CLAW = [0x6e2a22, 0x7c3a2c, 0x54241f].map((c) => of('render', c)), SPIRE = of('boards', 0x4a2a22);
// The flower stalks of New Zealand flax: dark stems that lean out of the clump and bear, along their upper half, short side shoots of dark red claws (P1661). stems: [how far it leans along u, along o, how high], each from u, o at height y.
export function flaxSpires(m, f, u, o, y, stems, seed = 1) {
  if (m.level < 2) return; const near = m.level > 2;
  stems.forEach(([du, dO, high], i) => { const at = (t) => [u + du * (0.06 + 0.94 * t ** 1.5), o + dO * (0.06 + 0.94 * t ** 1.5), y + high * t], n = near ? 8 : 3; for (let k = 0; k < n; k++) m.mesh.bar(f.at(...at(k / n)), f.at(...at((k + 1) / n)), 0.017 - 0.009 * (k / n), SPIRE, near ? 5 : 3);
    for (let k = 0, N = near ? 11 : 5; k < N; k++) { const t = 0.48 + (0.52 * k) / (N - 1), p = at(t), side = k % 2 ? 1 : -1, l = 0.24 * (1.25 - t) + 0.06, q = [p[0] + side * l, p[1] + 0.1 * (chance(seed + i * 7 + k) - 0.5), p[2] + l * 0.45]; m.mesh.bar(f.at(...p), f.at(...q), 0.006, SPIRE, 3);
      for (let j = 0, J = near ? 4 : 1; j < J; j++) { const r = 0.45 + (0.55 * (j + 1)) / J, b = p.map((v, a) => v + (q[a] - v) * r), c = [b[0] + side * 0.025, b[1] + 0.05 * (chance(seed + k * 3 + j) - 0.5), b[2] + 0.085]; m.mesh.bar(f.at(...b), f.at(...c), near ? 0.008 : 0.03, CLAW[(i + k + j) % 3], near ? 4 : 3); } } });
}

const GREENFERN = [0x365722, 0x426529, 0x2e4c24, 0x4e7032, 0x28421f].map((h) => of('render', h)), UNDER_GREEN = of('render', 0x1f2c17), FAR_GREEN = of('render', 0x36501f);
const UNDER_BRACKEN = of('render', 0x33241a), FAR_BRACKEN = of('render', 0x70401f), RUSTY = [0x8e4f24, 0x7c431f, 0x9a602e, 0x69391d, 0x905a2d, 0x5b341e, 0xa06c39].map((h) => of('render', h)), OLD_STALK = [0x9a7a4c, 0x7f5c38, 0xa8875a].map((h) => of('render', h));
// A stand of last year's bracken gone rust brown, its fronds broken over and hanging every way among bare stalks (P1677). ring: [u, o] places round it; floor: (u, o) => the ground; high: [from, to]; many: plants to a square metre; lie: how far it has sunk together, 0 standing to 1 flat. A lumpy brown bed from further off.
export function deadBracken(m, f, ring, floor, { high = [0.7, 1.15], many = 7, lie = 0.3, looks = RUSTY, stalks = OLD_STALK, seed = 1 } = {}) {
  const green = fernsNow() === 'green'; if (green) { looks = GREENFERN; lie = 0; high = high.map((v) => v * 1.1); } // the same hillside in summer
  const us = ring.map((p) => p[0]), os = ring.map((p) => p[1]), U = Math.min(...us), O = Math.min(...os), W = Math.max(...us) - U, H = Math.max(...os) - O, tall = (high[0] + high[1]) / 2, near = m.level > 2, c = near ? 0.45 : m.level > 1 ? 0.5 : 0.8, top = (u, o) => { const e = [[c, 0], [-c, 0], [0, c], [0, -c]].filter(([a, b]) => inside(ring, u + a * 0.6, o + b * 0.6)).length / 4; return floor(u, o) - 0.06 + tall * (near ? 0.2 : m.level > 1 ? 0.45 : 0.7) * (near ? Math.max(0, e * 2 - 1) : e) * (0.6 + 0.7 * chance(Math.round(u * 9) * 1.7 + Math.round(o * 9) * 5.3 + seed)); };
  if (m.level < 1) return; for (let u = U; u < U + W; u += c) for (let o = O; o < O + H; o += c) if (inside(ring, u + c / 2, o + c / 2)) { const P = [[u, o], [u + c, o], [u + c, o + c], [u, o + c]].map(([a, b]) => [a, b, top(a, b)]), k = (near ? 0.6 : 0.75) + 0.4 * chance(u * 3.1 + o * 7.3); m.mesh.blade(P.map((p) => f.at(...p)), [0, 1, 0], near ? (green ? UNDER_GREEN : UNDER_BRACKEN) : green ? FAR_GREEN : FAR_BRACKEN, P.map((p, i) => k * (0.8 + 0.4 * chance(i + u))), false); } // the brown heart of it
  if (m.level < 2) return; const n = Math.round(W * H * many * (near ? 1 : 0.6));
  for (let i = 0; i < n; i++) {
    const q = (k) => chance(i * 1.37 + k * 17.3 + seed), u = U + W * q(1), o = O + H * q(2); if (!inside(ring, u, o)) continue; const y = floor(u, o) - 0.03, h = (high[0] + (high[1] - high[0]) * q(3)) * (1 - lie * q(4)), a = q(5) * 6.28318, lean = 0.1 + 0.5 * lie + 0.35 * q(6), at = (k) => [u + Math.cos(a) * lean * h * k * k, o + Math.sin(a) * lean * h * k * k, y + h * k], s = near ? 0.006 : 0.012, shade = 0.75 + 0.45 * q(7);
    for (const [k, l] of [[0, 0.5], [0.5, 1]]) { const p = at(k), r = at(l), w = [-Math.sin(a) * s, Math.cos(a) * s]; m.mesh.blade([f.at(p[0] - w[0], p[1] - w[1], p[2]), f.at(p[0] + w[0], p[1] + w[1], p[2]), f.at(r[0] + w[0], r[1] + w[1], r[2]), f.at(r[0] - w[0], r[1] - w[1], r[2])], [0.3, 0.8, 0.3], stalks[i % 3], [0.7, 0.7, 1, 1]); }
    for (let j = 0; j < (near ? 6 : 3); j++) { const k = near && j > 2 ? 0.1 + 0.45 * q(10 + j) : 0.45 + 0.55 * q(10 + j), p = at(k); frond(m, f, p, { turn: a + (q(20 + j) - 0.5) * 5, long: (0.3 + 0.36 * q(30 + j)) * (near ? 1 : 1.3), rise: 0.9 - 1.3 * q(40 + j), fall: 1.2 + 1.5 * q(50 + j), pairs: near ? (j > 2 ? 6 : 9) : 4, looks, shade: shade * (0.6 + 0.5 * k), seed: i * 3.1 + j }); }
  }
}

const GORSE_GREENS = [0x3b5226, 0x4a602b, 0x2f431c, 0x5d7034, 0x425629].map((h) => of('render', h)), GORSE_HEART = of('render', 0x1b2614);
// A gorse bush out of flower: upright shoots set all round with soft spines, darker within (P1677). [u, o, y]: its foot; r: half its width; high: to its top; shoots: how many; flowers: how many of each hundred spines near the tips are yellow.
export function gorseBush(m, f, [u, o, y], r, high, { shoots = 150, flowers = 0, looks = GORSE_GREENS, yellow = of('render', 0xd9a81f), seed = 1 } = {}) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, f.at(u, o, y), 0.1, r + high);
  if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), near = m.level > 2; m.mesh.lathe({ x, z, sides: near ? 10 : 6, rings: [[r * 0.5, y - 0.1], [r * 0.72, y + high * 0.35], [r * 0.5, y + high * 0.66], [0.01, y + high * 0.78]], ...(m.level < 2 ? looks[0] : GORSE_HEART) }); if (m.level < 2) { stir(); return; }
  const n = near ? shoots : Math.round(shoots * 0.4), W = ([a, b, c]) => f.at(a, b, c);
  for (let i = 0; i < n; i++) {
    const q = (k) => chance(i * 1.71 + k * 13.7 + seed), a = i * 2.39996, d = Math.sqrt((i + 0.5) / n), lump = 0.62 + 0.66 * noise(Math.cos(a) * 1.6 + 9, Math.sin(a) * 2.1 + 9, seed), R = r * d * lump, roof = high * (1 - 0.62 * d * d) * lump, long = Math.min(roof * 0.75, 0.3 + 0.22 * q(1)), lean = 0.25 + 0.75 * d, dir = [Math.cos(a) * lean * 0.6 + 0.3 * (q(2) - 0.5), Math.sin(a) * lean * 0.6 + 0.3 * (q(3) - 0.5), 1], l = Math.hypot(...dir), D = dir.map((v) => v / l), tip = [u + Math.cos(a) * R, o + Math.sin(a) * R, y + roof], k0 = 0.7 + 0.5 * q(4), rows = near ? 9 : 4;
    for (let j = 0; j < rows; j++) { const t = (j + 0.3) / rows, p = tip.map((v, c) => v - D[c] * long * (1 - t)), s = (near ? 0.075 : 0.13) * (1.15 - 0.65 * t), b = j * 2.4 + q(5) * 6; for (const g of near ? [0, 2.09, 4.19] : [0, 3.14]) { const e = [Math.cos(b + g), Math.sin(b + g)], w = near ? 0.011 : 0.03, look = q(60 + j * 3 + g) * 100 < flowers && t > 0.5 ? yellow : looks[Math.floor(q(7 + j) * looks.length)], c = k0 * (0.45 + 0.75 * t);
      m.mesh.blade([W([p[0] - e[1] * w, p[1] + e[0] * w, p[2]]), W([p[0] + e[1] * w, p[1] - e[0] * w, p[2]]), W([p[0] + e[0] * s, p[1] + e[1] * s, p[2] + s * 1.1])], [f.t[0] * e[0] * 0.6 + f.n[0] * e[1] * 0.6, 0.8, f.t[1] * e[0] * 0.6 + f.n[1] * e[1] * 0.6], look, [c * 0.7, c * 0.7, c * 1.2]); } }
  }
  stir();
}

const CORALSPIKE = [0xc2405c, 0xd15a68, 0xb5364f, 0xdb7468].map((c) => of('render', c)), STRAP = [0x5b7134, 0x4b602b, 0x6a7d3c].map((c) => of('render', c));
// A clump of straps with many flower spikes standing up out of it, each thick with small flowers and tapering to its tip (Porth Hellick House, P594): [x, z, y] its foot, r from its middle, h to the tips. n: how many spikes; looks: the flowers' colours.
export function spikeClump(m, [x, z, y], r, h, { n = 16, looks = CORALSPIKE, seed = 1 } = {}) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, [x, y, z], 0.5, h);
  if (m.level < 1) return; const near = m.level > 2, N = near ? n : Math.ceil(n * 0.6);
  for (let i = 0; i < N * (near ? 3 : 1); i++) { const a = i * 2.39996 + seed, d = r * 0.7 * Math.sqrt(chance(i * 1.3 + seed)), X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d, l = h * (0.45 + 0.25 * chance(i * 2.1 + seed)), c = Math.cos(a), s = Math.sin(a), w = near ? 0.014 : 0.035, b = r * 0.35; m.mesh.blade([[X - s * w, y, Z + c * w], [X + s * w, y, Z - c * w], [X + c * b * 0.5 + s * w, y + l * 0.75, Z + s * b * 0.5 - c * w], [X + c * b, y + l, Z + s * b]], [c * 0.6, 0.6, s * 0.6], STRAP[i % 3], [0.6, 0.6, 0.95, 1]); }
  for (let i = 0; i < N; i++) {
    const a = i * 2.39996 + seed * 2, d = r * Math.sqrt((i + 0.5) / N), X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d, t = y + h * (0.78 + 0.22 * chance(i * 3.3 + seed)), f = y + h * 0.5, look = looks[Math.floor(chance(i * 1.9 + seed) * looks.length)]; if (near) m.mesh.bar([X, y, Z], [X, t, Z], 0.007, STRAP[1], 4);
    if (!near) { m.mesh.lathe({ x: X, z: Z, sides: 4, rings: [[0.02, f], [0.05, f + (t - f) * 0.25], [0.001, t]], ...look }); continue; }
    for (let k = 0; k < 15; k++) { const q = k / 15, e = k * 2.4 + i, c = Math.cos(e), s = Math.sin(e), o = 0.055 * (1 - 0.75 * q), v = f + (t - f) * q, w = 0.02 * (1 - 0.5 * q); m.mesh.blade([[X, v, Z], [X + c * o - s * w, v + 0.03, Z + s * o + c * w], [X + c * o * 1.2, v + 0.07 * (1 - 0.5 * q), Z + s * o * 1.2], [X + c * o + s * w, v + 0.03, Z + s * o - c * w]], [c, 0.4, s], look); }
  }
  stir();
}

const FIR = [0x33452c, 0x2a3a25, 0x3d5033, 0x475a3a].map((c) => of('render', c));
// A young spruce standing by itself: whorl over whorl of flat boughs, each drooping a little and turned up at its tip, from the ground to a point (Porth Hellick House, P594). [x, z, y]: its foot; r: how far its lowest boughs reach; h: to its tip.
export function youngSpruce(m, [x, z, y], r, h, { seed = 1 } = {}) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, [x, y, z], 0.1, h);
  if (m.level < 2) { m.mesh.lathe({ x, z, sides: 7, rings: [[r * 0.5, y], [r * 0.9, y + h * 0.1], [0.001, y + h]], ...FIR[0] }); stir(); return; }
  const near = m.level > 2, tiers = near ? Math.round(h / 0.22) : 7; m.mesh.bar([x, y, z], [x, y + h * 0.97, z], 0.05, of('render', 0x4a3d30), 5);
  for (let i = 0; i < tiers; i++) { const t = (i + 0.3) / tiers, R = r * (1 - t) ** 0.85 * (0.9 + 0.2 * chance(i + seed)), Y = y + h * (0.05 + 0.93 * t), n = near ? 11 : 7;
    for (let k = 0; k < n; k++) { const a = (k / n) * 6.2832 + i * 0.7 + seed, c = Math.cos(a), s = Math.sin(a), L = R * (0.8 + 0.3 * chance(i * 7 + k)), at = (d, w) => [x + c * L * d - s * w, Y - 0.16 * L * Math.sin(d * 2.6), z + s * L * d + c * w], look = FIR[(i + k) % 4], W = L * (near ? 0.13 : 0.3);
      m.mesh.blade([at(0, 0), at(0.55, W), at(1, 0), at(0.55, -W)], [c * 0.3, 1, s * 0.3], look, [0.45, 0.85, 1.1, 0.85]); if (near) for (let j = 1; j < 6; j++) for (const e of [-1, 1]) { const d = 0.16 * j + 0.08, w = W * 1.5 * (1.15 - d), p = at(d, 0), q = at(d + 0.2, e * w * 1.5); m.mesh.blade([p, at(d + 0.05, e * w * 0.8), [q[0], q[1] - 0.05 * L, q[2]], at(d + 0.2, e * w * 0.5)], [c * 0.3, 1, s * 0.3], FIR[(i + k + j) % 4], [0.6, 0.9, 1.1, 0.9]); } } }
  stir();
}

const MADEIRA_LEAF = [0x34592a, 0x3f6630, 0x2b4b22, 0x4b7238, 0x3a5e2d].map((c) => of('render', c)), MADEIRA_BLUE = [0x3f439c, 0x2c3a24, 0x35357a, 0x332f2a, 0x5054b0, 0x2a3422, 0x443f8c].map((c) => of('render', c)), MADEIRA_CORE = of('render', 0x262b2c), MADEIRA_WOOD = of('concrete', 0x5c5246), MADEIRA_DARK = of('render', 0x161e11), MADEIRA_FAR = [0x46652f, 0x4f7036, 0x3f5c2c].map((c) => of('render', c));
// Pride of Madeira as a hedge of it stands in May beside a path, looked at from a step away (P505): grey branches, at every shoot a big rosette of soft pointed leaves, and out of many of them a fat spike of small blue flowers that leans its own way.
// [x, z, y]: its middle and the ground there; r: half its width; top: how high over the sea its leaves come; spikes: what share of its shoots flower; long: the longest spike; shoots: how many, by its size if not given; leaf: the longest leaf.
export function prideOfMadeira(m, [x, z, y], { r, top, spikes = 0.4, long = 0.55, leaf = 0.3, shoots = Math.round(24 * r * (r + top - y)), seed = 1 }) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, [x, y, z], 0.2, r + top - y, { whole: true });
  if (m.level < 1) { if (m.level > 0) leafMound(m, [x, z, y], r, (top - y) * 0.95, { afar: MADEIRA_FAR, seed: Math.round(seed) }); stir(); return; }
  const near = m.level > 2, fine = m.level > 1, h = top - y; if (!fine) leafMound(m, [x, z, y], r * 0.95, h * 0.95, { afar: MADEIRA_FAR, seed: Math.round(seed) });
  const n = fine ? 8 : 0, dome = (i, j) => { const a = (i / n) * 6.28318, b = (j / 3) * 1.5; const q = r * (j ? 0.74 : 0.5) * Math.cos(b) ** 0.6; return [x + Math.cos(a) * q, y - 0.1 + Math.sin(b) * h * 0.72, z + Math.sin(a) * q]; }; for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) m.mesh.poly([dome(i, j), dome(i, j + 1), dome(i + 1, j + 1), dome(i + 1, j)], MADEIRA_DARK); // what is dark inside it
  const N = near ? shoots : fine ? Math.round(shoots * 0.7) : Math.round(shoots * 0.3); for (let i = 0; i < N; i++) {
    const s = seed * 17.3 + i * 3.7, a = i * 2.39996 + seed, t = (i + 0.5) / N, b = Math.asin(1 - t * 0.9), k = 0.86 + 0.24 * chance(s), c = Math.cos(a), d = Math.sin(a), P = [x + c * Math.cos(b) * r * k, y + 0.12 + Math.sin(b) * (h - 0.2) * k, z + d * Math.cos(b) * r * k], V = [c * Math.cos(b) + 0.5 * (chance(s + 1) - 0.5), 0.35 + Math.sin(b), d * Math.cos(b) + 0.5 * (chance(s + 2) - 0.5)], l = Math.hypot(...V), v = V.map((q) => q / l), bloom = chance(s + 3) < spikes;
    const e = Math.abs(v[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0], p = [v[1] * e[2] - v[2] * e[1], v[2] * e[0] - v[0] * e[2], v[0] * e[1] - v[1] * e[0]], pl = Math.hypot(...p), A = p.map((q) => q / pl), B = [v[1] * A[2] - v[2] * A[1], v[2] * A[0] - v[0] * A[2], v[0] * A[1] - v[1] * A[0]], at = (w, q, u) => P.map((o, j) => o + v[j] * w + A[j] * q + B[j] * u);
    if (near) m.mesh.bar([x + c * r * 0.25, y - 0.1, z + d * r * 0.25], P, 0.014, MADEIRA_WOOD, 4);
    if (fine) for (let j = 0, M = near ? 17 : 8; j < M; j++) { // its leaves: the outer ones arch over and hang, the inner ones stand
      const g = j * 2.39996 + s, q = (j + 0.5) / M, cg = Math.cos(g), sg = Math.sin(g), L = leaf * (0.62 + 0.45 * chance(s + j * 1.7)) * (1 - 0.35 * q), up = -0.15 + 1.25 * q, w = L * (near ? 0.155 : 0.22), R = (f, side) => { const o = 0.015 + L * f * (1 - 0.3 * q), z1 = -0.1 * (1 - q) + L * (up * f - 0.55 * f * f); const Q = at(z1, cg * o - sg * side, sg * o + cg * side); return Q; }, look = MADEIRA_LEAF[(i + j) % 5], nn = [v[0] * 0.5 + c * 0.2, 0.85, v[2] * 0.5 + d * 0.2], nl = Math.hypot(...nn), nm = nn.map((q1) => q1 / nl), sh = (0.62 + 0.4 * q) * (0.82 + 0.3 * chance(s + j));
      if (near) { m.mesh.blade([R(0, -w * 0.35), R(0.45, -w), R(1, 0), R(0.45, 0)], nm, look, [0.55, 0.8, 1, 0.9].map((z2) => z2 * sh)); m.mesh.blade([R(0, w * 0.35), R(0.45, w), R(1, 0), R(0.45, 0)], nm, look, [0.6, 1, 1.15, 1].map((z2) => z2 * sh)); } else m.mesh.blade([R(0, 0), R(0.5, -w), R(1, 0), R(0.5, w)], nm, look, [0.6, 0.9, 1.1, 1].map((z2) => z2 * sh));
    }
    if (!bloom) continue; const S = long * (0.55 + 0.5 * chance(s + 4)), rad = 0.05 + 0.035 * S, bow = (chance(s + 5) - 0.5) * 0.3, mid = (f) => { const o = at(0.03 + S * f, bow * f * f * S, 0); o[1] += 0.12 * S * f * f; return o; }, wide = (f) => rad * 1.12 * Math.min(1, 0.6 + f * 2.5) * (1 - 0.72 * f ** 2.2);
    for (let j = 0, K = near ? 6 : fine ? 3 : 1; j < K; j++) m.mesh.bar(mid(j / K), mid((j + 1) / K), wide((j + 0.5) / K) * (fine ? 0.82 : 1.1), fine ? MADEIRA_CORE : MADEIRA_BLUE[(i % 2) * 2], near ? 7 : 4);
    if (fine) for (let j = 0, K = near ? Math.round(330 * S) : 26; j < K; j++) { const f = (j + 0.5) / K, g = j * 2.39996, W = wide(f), o = mid(f), cg = Math.cos(g), sg = Math.sin(g), z3 = (near ? 0.0115 : 0.034) * (0.8 + 0.5 * chance(s + j)), dir = A.map((q, t2) => q * cg + B[t2] * sg), sd = A.map((q, t2) => -q * sg + B[t2] * cg), X = (out, side, up) => o.map((q, t2) => q + dir[t2] * out + sd[t2] * side + v[t2] * up), nn = [dir[0], dir[1] + 0.35, dir[2]], nl = Math.hypot(...nn); m.mesh.blade([X(W * 0.8, -z3, -z3), X(W * 0.8, z3, -z3), X(W * 1.2, z3 * 0.9, z3), X(W * 1.2, -z3 * 0.9, z3)], nn.map((q) => q / nl), MADEIRA_BLUE[(i + j * 3) % 7], [0.65, 0.65, 1.2, 1.2]); }
  }
  stir();
}

const CUT = [0x4c5630, 0x424d2a, 0x586138, 0x3a4526].map((h) => of('render', h)), CUT_BODY = of('render', 0x3a4326);
// A great clipped hedge cut to one flat top, whatever its plan, as the walls of green round the terrace of Tresco Abbey are (P93): `ring` its corners [x, z, top] in order round a convex plan, land (x, z) => the ground.
// looks: its leaves; body: what stands behind them and what it comes to from afar; many: leaves to a square metre close to, `size` how long each; slope: how far its sides lean in on the way up; open: sides, by number, that run into another and need no leaves.
export function clippedMass(m, ring, land, { looks = CUT, body = CUT_BODY, many = 38, size = 0.17, slope = 0.4, open = [], seed = 1 } = {}) {
  if (m.level < 0.5) return; const n = ring.length, mid = [0, 1].map((k) => ring.reduce((a, p) => a + p[k], 0) / n), f = OVER_ALL, solid = { ...body, whole: true }, near = m.level > 2, e = m.level > 1 ? 0.06 : 0;
  const head = ring.map(([x, z, y]) => { const l = Math.hypot(x - mid[0], z - mid[1]), k = (l - slope) / l; return [mid[0] + (x - mid[0]) * k, mid[1] + (z - mid[1]) * k, y - e]; }), foot = ring.map(([x, z]) => [x, z, land(x, z) - 0.4]), leaf = (p, out, s, shade) => oval(m, f, p, out.map((v) => v + 0.7 * (chance(s * 3.1 + v) - 0.5)), (near ? size : size * 1.9) * (0.7 + 0.6 * chance(s * 5.9)), looks[Math.floor(chance(s * 6.7) * looks.length)], shade * (0.8 + 0.4 * chance(s * 7.3)), s, false, true);
  m.flat(f, head, [0, 0, 1], { ...solid, color: solid.color.map((v) => v * (near ? 1 : 1.35)) }); const thick = near ? many : many / 4, scatter = (A, B, C, out, shade, k) => { const u = [0, 1, 2].map((i) => B[i] - A[i]), v = [0, 1, 2].map((i) => C[i] - A[i]), area = Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) / 2; for (let i = 0; i < area * thick; i++) { const s = seed * 91 + k * 37.1 + i * 1.37; let a = chance(s), b = chance(s * 1.9 + 3); if (a + b > 1) [a, b] = [1 - a, 1 - b]; leaf([0, 1, 2].map((q) => A[q] + u[q] * a + v[q] * b + out[q] * 0.05), out, s, shade(A[2] + u[2] * a + v[2] * b)); } };
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = ring[i], b = ring[j]; let out = [b[1] - a[1], a[0] - b[0]]; const l = Math.hypot(...out), s = Math.sign(out[0] * (a[0] - mid[0]) + out[1] * (a[1] - mid[1])); out = [(out[0] / l) * s, (out[1] / l) * s, 0.15];
    m.flat(f, [foot[i], foot[j], head[j], head[i]], out, solid); if (m.level < 2) continue; const low = Math.min(foot[i][2], foot[j][2]), high = Math.max(a[2], b[2]) - low, dark = (y) => 0.6 + 0.42 * Math.max(0, (y - low) / high);
    if (!open.includes(i)) { scatter(foot[i], foot[j], head[j], out, dark, i * 2); scatter(foot[i], head[j], head[i], out, dark, i * 2 + 1); } scatter([mid[0], mid[1], ring.reduce((q, p) => q + p[2], 0) / n - e], head[i], head[j], [0, 0, 1], () => 1.05, 50 + i);
  }
}

const TRAIL_LEAF = [0x6f7a3e, 0x8a7440, 0x9a6a3c, 0x7f8448, 0x8f5a3a, 0x5f6a38].map((c) => of('render', c)), TRAIL_BLOOM = [0xd58bd0, 0xc873c4, 0xe3a6de, 0xbf66ba].map((c) => of('render', c)), TRAIL_EYE = of('render', 0xf4e6cc), TRAIL_UNDER = of('render', 0x5a4c2c);
// Mesembryanthemum hanging down a wall in a thick curtain (Smugglers, P1306): stubby fleshy leaves going red and brown, and open flowers of many narrow petals in drifts over them. from, to: where it goes along u; top, foot, out: sums of u, its upper and lower edge and how far out its face stands at the foot (`top` stands at `o`); deep: how thick it is; bloom: how much of it is in flower, 0 to 1; looks, flowers: the colours.
export function trailingBloom(m, f, { from, to, top, foot, o, out, deep = 0.16, bloom = 0.5, leaves = 7500, flowers = TRAIL_BLOOM, looks = TRAIL_LEAF, big = 0.0165, seed = 1 }) {
  if (m.level < 0.5) return; const near = m.level > 2, N = near ? Math.ceil((to - from) / 0.035) : m.level > 1 ? Math.ceil((to - from) / 0.3) : Math.ceil((to - from) / 0.9), V = near ? 26 : m.level > 1 ? 4 : 2, whole = { whole: true };
  const lump = (u, v) => deep * (0.5 + 0.35 * Math.sin(u * 13 + seed + 2.5 * Math.sin(v * 5 + seed)) * Math.cos(v * 9 + u * 3 + seed) + 0.25 * Math.sin(u * 31 + v * 9 + seed) * Math.sin(v * 23 + u * 7)), at = (u, v) => { const w = Math.min(1, Math.max(0, v)), y = top(u) + (foot(u) - top(u)) * w, e = Math.min(1, (u - from) / 0.12, (to - u) / 0.12); return [u, o(u) + (out(u) - o(u)) * w ** 1.3 + (lump(u, w) + deep * 0.3) * Math.max(0, e) * Math.sin(Math.min(1, w * 6) * 1.5708) - 0.02 - 0.3 * (1 - Math.max(0, e)) ** 2, y + 0.07 * Math.min(1, w * 8) * (1 - w)]; }, tone = near ? TRAIL_UNDER : { ...looks[1], ...whole };
  for (let i = 0; i < N; i++) for (let j = 0; j < V; j++) { const a = from + ((to - from) * i) / N, b = from + ((to - from) * (i + 1)) / N, p = at(a, j / V), q = at(b, j / V), r = at(b, (j + 1) / V), s = at(a, (j + 1) / V), look = near ? tone : chance(i * 3.1 + j * 7.7 + seed) < bloom * 0.7 ? { ...flowers[(i + j) % flowers.length], ...whole } : tone; m.flat(f, [s, r, q, p], [0, 1, 0.4], look); }
  if (!near) return;
  const area = (to - from) * 0.9, unit = (v) => { const r = Math.hypot(...v) || 1; return v.map((x) => x / r); }, normal = (u, v) => { const p = at(u, v), a = at(u + 0.02, v), b = at(u, v - 0.03), q = [a[0] - p[0], a[1] - p[1], a[2] - p[2]], r = [b[0] - p[0], b[1] - p[1], b[2] - p[2]], n = unit([q[1] * r[2] - q[2] * r[1], q[2] * r[0] - q[0] * r[2], q[0] * r[1] - q[1] * r[0]]); return n[1] < 0 ? n.map((x) => -x) : n; }, O = f.at(0, 0, 0), turn = (d) => { const p = f.at(d[0], d[1], d[2]); return [p[0] - O[0], p[1] - O[1], p[2] - O[2]]; };
  for (let i = 0; i < area * leaves; i++) {
    const c = (k) => chance(i * 2.71 + k * 11.3 + seed), u = from + 0.03 + (to - from - 0.06) * c(1), v = c(2), p = at(u, v), n = normal(u, v), d = unit([n[0] + 0.9 * (c(3) - 0.5), n[1] * 0.8, n[2] + 0.35 + 0.6 * (c(4) - 0.5)]), l = 0.028 + 0.022 * c(5), s = unit([d[1], -d[0], 0.01]), w = 0.006, e = (a, b) => f.at(p[0] + d[0] * a + s[0] * b, p[1] + d[1] * a + s[1] * b, p[2] + d[2] * a + s[2] * b), red = Math.sin(u * 5 + seed) * Math.cos(v * 6 + u) * 0.3 + c(6);
    m.mesh.blade([e(0, -w), e(l * 0.7, -w * 1.3), e(l, 0), e(l * 0.7, w * 1.3), e(0, w)], turn(unit([n[0], n[1], n[2] + 0.5])), looks[Math.min(looks.length - 1, Math.floor(Math.max(0, Math.min(0.999, red)) * looks.length))], [0.6, 0.95, 1.15, 0.95, 0.6]);
  }
  for (let i = 0; i < area * 2400; i++) {
    const c = (k) => chance(i * 3.37 + k * 7.9 + seed * 2), u = from + 0.03 + (to - from - 0.06) * c(1), v = c(2) * 0.97, drift = 0.5 + 0.5 * Math.sin(u * 6.3 + seed * 2 + 2 * Math.sin(v * 5)) * Math.cos(v * 5.5 + u * 2.3 + seed); if (c(3) > bloom * (0.25 + 1.5 * drift ** 1.5)) continue;
    const g = at(u, v), n = unit(normal(u, v).map((x, k) => x + (c(4 + k) - 0.5) * 0.7 + (k === 2 ? 0.25 : 0))), s = unit([n[1], -n[0], 0.001]), t = [n[1] * s[2] - n[2] * s[1], n[2] * s[0] - n[0] * s[2], n[0] * s[1] - n[1] * s[0]], r = big * (0.75 + 0.5 * c(8)), w0 = c(9) * 6.28, e = (w, q, up) => f.at(...[0, 1, 2].map((k) => g[k] + (s[k] * Math.cos(w) + t[k] * Math.sin(w)) * q + n[k] * up)), look = flowers[Math.floor(c(10) * flowers.length)], W = turn(n), P = 12;
    m.mesh.blade(Array.from({ length: P }, (_, j) => e(w0 + (j / P) * 6.2832, j % 2 ? r * 0.7 : r, 0.03)), W, look, Array.from({ length: P }, (_, j) => (j % 2 ? 0.75 : 1.1)), false); m.mesh.blade(Array.from({ length: 5 }, (_, j) => e((j / 5) * 6.2832, r * 0.27, 0.034)), W, TRAIL_EYE, null, false);
  }
}

const DRY_GRASS = [0xa08a5c, 0x8c7648, 0xb49c6a, 0x77633c, 0x94804f].map((c) => of('render', c)), FRESH_GRASS = [0x5f7434, 0x6f8440, 0x4e6229].map((c) => of('render', c));
// Old grass hanging down over the top of a stone wall in ragged locks, straw brown below and green where it is rooted (the terrace by the Turk's Head, P1095).
// line: [u, o, top] places from left to right as one stands before the wall, which it hangs over towards; drop: how far the short locks and the long hang; bare: the share of the wall with hardly any; out: how far it stands off the stones; many: blades to a metre; green: how many of them are still fresh.
export function hangingGrass(m, f, line, { drop = [0.25, 1.0], bare = 0.2, out = 0.2, many = 700, green = 0.2, seed = 1 } = {}) {
  if (m.level < 0.5) return; const near = m.level > 2, fine = m.level > 1, c = (i) => chance(seed * 17.3 + i * 2.71); let n = 0;
  for (let k = 1; k < line.length; k++) {
    const [a, p, y0] = line[k - 1], [b, q, y1] = line[k], A = f.at(a, p, 0), B = f.at(b, q, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]), top = (u) => y0 + ((y1 - y0) * u) / L, locks = Math.max(1, Math.round(L / (fine ? 0.19 : 0.8)));
    for (let j = 0; j < locks; j++, n += 7) {
      const few = c(n) < bare, d = few ? drop[0] * (0.4 + 0.6 * c(n + 1)) : drop[0] + (drop[1] - drop[0]) * c(n + 1) ** 0.8, mid = (L * (j + 0.2 + 0.6 * c(n + 2))) / locks, w = (L / locks) * (0.55 + 0.45 * c(n + 3)), lean = 0.55 * (c(n + 4) - 0.5), y = top(mid), thick = out * (0.4 + 1.3 * c(n + 5)), hue = c(n + 6), look = DRY_GRASS[Math.floor(hue * 5)];
      // the matted heart of the lock, tapering to its foot
      const H = d * (fine ? 0.62 : 0.95), P = (x, t) => [Math.max(0, Math.min(L, mid + x * w * (1 - 0.55 * t) + lean * t * d)), thick * 0.75 * (1 - 0.7 * t * t) + 0.02 - 0.05 * Math.abs(x), y + 0.03 - H * t]; for (const [t, e] of near ? [[0, 0.5], [0.5, 1]] : [[0, 1]]) m.flat(g, [P(-1, t), P(1, t), P(1, e), P(-1, e)], [0, 1, 0.1], fine ? { ...look, color: look.color.map((v) => v * 0.5) } : look);
      if (!fine) { m.flat(g, [[Math.max(0, mid - w), -0.3, top(mid) + 0.05], [Math.min(L, mid + w), -0.3, top(mid) + 0.05], P(1, 0), P(-1, 0)], [0, 0.2, 1], FRESH_GRASS[0]); continue; }
      for (let i = 0, all = ((L / locks) * many * (near ? 1 : 0.12) * (few ? 0.6 : 1)); i < all; i++) {
        const s = seed * 91 + n * 3.7 + i * 1.31, x = (chance(s) + chance(s * 1.3 + 5) - 1) * 1.25, r = chance(s * 1.7 + 3), fresh = chance(s * 2.9) < green + 0.45 * (r < 0.25), root = -0.5 * chance(s * 3.7) ** 1.5, stray = 0.35 * (chance(s * 4.9) - 0.5), l = d * (0.25 + 0.85 * r), e = (near ? 0.008 : 0.03) * (0.7 + 0.9 * chance(s * 4.3)), side = 0.5 * (chance(s * 5.9) - 0.5), lift = thick * (0.6 + 0.9 * chance(s * 6.1)), from = mid + x * w, high = 0.05 + 0.09 * chance(s * 6.7), leaf = (fresh ? FRESH_GRASS : DRY_GRASS)[Math.floor(chance(s * 7.7) * (fresh ? 3 : 5))], tone = (0.6 + 0.55 * chance(s * 8.3)) * (0.7 + 0.5 * hue);
        const Q = (t, v) => g.at(from + stray * Math.max(0, 1 - t / 0.4) + side * t + lean * t * l - x * w * 0.35 * t + v, t < 0.3 ? root + (lift - root) * (t / 0.3) : lift * (1 - 0.45 * ((t - 0.3) / 0.7) ** 2), y + (t < 0.3 ? high * Math.sin((t / 0.3) * 1.9) : high * 0.946 - l * ((t - 0.3) / 0.7))), N = [g.n[0] * 0.75 + 0.6 * (chance(s * 9.1) - 0.5), 0.6, g.n[1] * 0.75 + 0.6 * (chance(s * 9.7) - 0.5)];
        if (near) { m.mesh.blade([Q(0, -e), Q(0, e), Q(0.3, e), Q(0.3, -e)], [0, 1, 0], r < 0.7 ? FRESH_GRASS[Math.floor(r * 4.2)] : leaf, [0.8, 0.8, 1.15, 1.15].map((v) => v * tone)); m.mesh.blade([Q(0.3, -e), Q(0.3, e), Q(0.7, e * 0.8), Q(0.7, -e * 0.8)], N, leaf, [1.15, 1.15, 0.95, 0.95].map((v) => v * tone)); m.mesh.blade([Q(0.7, -e * 0.8), Q(0.7, e * 0.8), Q(1, 0)], N, leaf, [0.95, 0.95, 0.75].map((v) => v * tone)); }
        else m.mesh.blade([Q(0.25, -e), Q(0.25, e), Q(1, 0)], N, leaf, [1.1 * tone, 1.1 * tone, 0.75 * tone]);
      }
    }
  }
}

const NIKAU_BARK = of('concrete', 0x6c655a), NIKAU_SCAR = of('concrete', 0xaaa190), NIKAU_SHAFT = of('render', 0x5d5f42), NIKAU_FROND = [0x4a3f2e, 0x5c4f3a, 0x3c3527, 0x74664f, 0x434429, 0x4f5030, 0x655842].map((h) => of('render', h)), NIKAU_NEW = [0x5d6632, 0x6d733c, 0x4d5829, 0x6a5c40].map((h) => of('render', h)), NIKAU_RIB = of('render', 0x51482f), NIKAU_SEED = of('render', 0x4a3424);
// A nikau palm, the shuttlecock one (Racket Town, P1281, P1282): a straight trunk ringed with pale leaf scars, a smooth swollen shaft above it, and feathers of fronds that stand nearly upright, the old ones browning in the wind. at: [u, o]; foot, neck, crown: the heights of its foot, of the top of the ringed trunk and of the shaft; r: half the trunk; reach: how long a frond is; fronds: how many; lean: how far the outermost leans out, radians from upright; fresh: what share is still green; seeds: old flower stalks that hang below the shaft.
export function nikauPalm(m, f, { at: [u, o], foot, neck, crown, r = 0.115, reach = 2.6, fronds = 20, lean = 0.7, fresh = 0.3, seeds = 3, seed = 1 }) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, f.at(u, o, crown), 0.6, reach, { leaves: true });
  const near = m.level > 2, fine = m.level > 1, [x, , z] = f.at(u, o, 0);
  if (!fine) { m.mesh.bar([x, foot, z], [x, crown, z], r, NIKAU_BARK, 5); const t = reach * 0.62; m.mesh.lathe({ x, z, sides: 5, rings: [[r, crown], [t * 0.62, crown + reach * 0.42], [t * 0.95, crown + reach * 0.72], [t * 0.5, crown + reach * 0.95], [0.001, crown + reach * 0.85]], ...of('render', 0x63583a) }); stir(); return; }
  const sides = near ? 18 : 7, rings = [[r * 1.12, foot - 0.3]], looks = []; for (let y = foot, i = 0; y < neck - 0.03; i++) { const h = near ? 0.045 + 0.035 * chance(seed + i * 3.1) : (neck - foot) / 2, e = Math.min(neck, y + h), k = 1.12 - 0.12 * ((e - foot) / (neck - foot)); rings.push([r * k, e - 0.012]); looks.push(NIKAU_BARK); if (near) { rings.push([r * k * 1.05, e - 0.009], [r * k * 1.05, e]); looks.push(NIKAU_SCAR, NIKAU_SCAR); } y = e; }
  m.mesh.lathe({ x, z, sides, rings, looks, ...NIKAU_BARK }); m.mesh.lathe({ x, z, sides, rings: [[r * 1.02, neck - 0.01], [r * 1.3, neck + 0.05], [r * 1.34, neck + (crown - neck) * 0.35], [r * 1.05, neck + (crown - neck) * 0.8], [r * 1.1, crown], [r * 1.5, crown + 0.2]], ...NIKAU_SHAFT });
  for (let i = 0; i < fronds; i++) {
    const c = (v) => chance(seed * 7 + i * 5.3 + v), a = i * 2.39996 + seed, age = (i + 0.5) / fronds, tilt = lean * (0.12 + 0.88 * age), L = reach * (0.82 + 0.25 * c(1)) * (1 - 0.15 * (1 - age)), d = [Math.cos(a), Math.sin(a)], droop = 0.25 + 0.3 * c(2), n = near ? 84 : 11, leaves = age < fresh ? NIKAU_NEW : NIKAU_FROND, side = [-d[1], d[0]], twist = 0.5 * (c(3) - 0.5);
    const P = (t) => { const b = tilt + droop * t * t, s = t * L, mid = tilt + (droop * t * t) / 3; return [[x + d[0] * (r * 0.8 + Math.sin(mid) * s), crown + 0.05 + Math.cos(mid) * s, z + d[1] * (r * 0.8 + Math.sin(mid) * s)], [d[0] * Math.sin(b), Math.cos(b), d[1] * Math.sin(b)]]; };
    for (let j = 0, k = near ? 6 : 2; j < k; j++) m.mesh.bar(P(j / k)[0], P((j + 1) / k)[0], 0.032 * (1 - j / k) + 0.008, NIKAU_RIB, near ? 6 : 3);
    for (let j = 0; j < n; j++) for (const s of [-1, 1]) { // the leaflets, pointing forward along the frond, the old ones with their tips hanging
      const t = 0.13 + 0.87 * ((j + 0.3 * c(j + 9)) / n), [p, e] = P(t), q = c(j * 1.7 + s + 20), l = (0.2 + 0.42 * Math.sin(Math.PI * Math.min(1, t * 0.85 + 0.12))) * (0.65 + 0.6 * q) * (reach / 2.6), w = near ? 0.016 : 0.07, up = [-d[0] * Math.cos(tilt), Math.sin(tilt), -d[1] * Math.cos(tilt)], g = [0, 1, 2].map((v) => e[v] * 0.72 + s * [side[0], twist * s, side[1]][v] * (0.35 + 0.45 * c(j * 3.1 + s + 80)) + up[v] * 0.5 * (c(j * 1.3 + s + 90) - 0.3)), m1 = p.map((v, z) => v + g[z] * l * 0.55), tip = p.map((v, z) => v + g[z] * l); const fall = l * (age < fresh ? 0.05 : 0.1 + 0.6 * c(j + s * 3 + 40) ** 2), W = e.map((v) => v * w), look = leaves[Math.floor(c(j * 2.3 + s + 60) * leaves.length)], lit = [up[0] + d[0] * 0.3, up[1] + 0.5, up[2] + d[1] * 0.3], off = (q, h) => q.map((v, z) => v + W[z] * h); m1[1] -= fall * 0.2; tip[1] -= fall;
      m.mesh.blade([off(p, -0.6), off(p, 0.6), off(m1, 1), off(m1, -1)], lit, look, [0.6, 0.6, 1, 1]); m.mesh.blade([off(m1, -1), off(m1, 1), tip], lit, look, [1, 1, 1.15]);
    }
  }
  for (let i = 0; i < seeds; i++) { const a = i * 2.1 + seed * 1.3, b = [x + Math.cos(a) * 0.2, neck + 0.02, z + Math.sin(a) * 0.2]; m.mesh.bar([x, neck + 0.01, z], b, 0.02, NIKAU_SEED, 4); for (let j = 0; j < (near ? 26 : 6); j++) { const c = (v) => chance(i * 31 + j * 3.3 + v), t = a + 1.5 * (c(1) - 0.5), l = 0.22 + 0.14 * c(2); m.mesh.bar(b, [b[0] + Math.cos(t) * l * (0.4 + 0.6 * c(3)), b[1] - l * (0.25 + 0.7 * c(4)), b[2] + Math.sin(t) * l * (0.4 + 0.6 * c(3))], near ? 0.009 : 0.025, NIKAU_SEED, 3); } }
  stir();
}

const THRIFT_LEAF = [0x5c6b34, 0x4b592b, 0x707b42].map((h) => of('render', h)), THRIFT_PINK = [0xc8588c, 0xd873a0, 0xb34778].map((h) => of('render', h)), THRIFT_STEM = of('render', 0x7d7a4a);
// A cushion of thrift in flower: short needles, round pink heads on thin bare stems (Racket Town, P1282). r: half its width; heads: how many.
export function thriftCushion(m, f, u, o, y, { r = 0.13, heads = 13, high = 0.24, seed = 1 } = {}) {
  if (m.level < 2) return; const near = m.level > 2, c = (i, v) => chance(seed * 3.7 + i * 2.3 + v * 11.1);
  for (let i = 0; i < (near ? 60 : 9); i++) { const a = c(i, 1) * 6.283, q = r * c(i, 2) ** 0.6, l = (near ? 0.07 : 0.1) * (0.7 + 0.6 * c(i, 3)), w = near ? 0.006 : 0.04, p = f.at(u + Math.cos(a) * q, o + Math.sin(a) * q, y), t = f.at(u + Math.cos(a) * (q + l * 0.7), o + Math.sin(a) * (q + l * 0.7), y + l); m.mesh.blade([[p[0] - w, p[1], p[2] + w], [p[0] + w, p[1], p[2] - w], t], [0.2, 1, 0.1], THRIFT_LEAF[i % 3], [0.6, 0.6, 1.1]); }
  for (let i = 0; i < (near ? heads : Math.ceil(heads / 3)); i++) { const a = c(i, 5) * 6.283, q = r * 0.7 * c(i, 6), h = high * (0.6 + 0.5 * c(i, 7)), p = f.at(u + Math.cos(a) * q, o + Math.sin(a) * q, y), t = f.at(u + Math.cos(a) * q * 1.9, o + Math.sin(a) * q * 1.9, y + h), s = near ? 0.014 : 0.03; if (near) m.mesh.bar(p, t, 0.0018, THRIFT_STEM, 3); m.mesh.lathe({ x: t[0], z: t[2], sides: near ? 6 : 4, rings: [[0.001, t[1] - s * 0.7], [s, t[1]], [s * 0.7, t[1] + s * 0.7], [0.001, t[1] + s]], ...THRIFT_PINK[i % 3] }); }
}

const THRIFT_HEADS = [0xcf9fa4, 0xdcb9b4, 0xb98b86, 0xd9c6b8, 0xc27f95], CUSHION_LEAF = [0x5d6a42, 0x6d7a4c, 0x505c3a];
// Thrift going over (Blockhouse Cottages, P1223): a low green cushion, and over it round heads of faded pink, each on a thin stalk. places: [u, o, y, how wide the cushion is]; close to only.
export function thriftHeads(m, f, places, { high = 0.26, heads = THRIFT_HEADS, leaves = CUSHION_LEAF, seed = 1 } = {}) {
  if (m.level < 3) return; const hue = (h, k) => ({ ...of('concrete', h), color: of('concrete', h).color.map((v) => v * (0.85 + 0.3 * chance(k))) }), stalk = of('concrete', 0x7b6a4e);
  places.forEach(([u, o, y, w], i) => { const s = seed + i * 9.1, r = w / 2, [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: 9, rings: [[r, y - 0.03], [r * 0.95, y + 0.04], [r * 0.6, y + 0.09], [0.01, y + 0.1]], ...hue(leaves[i % leaves.length], s) });
    for (let j = 0, n = Math.round(9 + 14 * chance(s)); j < n; j++) { const a = j * 2.4 + s, d = r * 0.9 * Math.sqrt((j + 0.5) / n), t = d * 0.35, h = y + high * (0.6 + 0.5 * chance(s + j * 1.7)), A = f.at(u + Math.cos(a) * d * 0.5, o + Math.sin(a) * d * 0.5, y + 0.05), p = [u + Math.cos(a) * (d + t), o + Math.sin(a) * (d + t)], B = f.at(...p, h); m.mesh.bar(A, B, 0.003, stalk, 3); m.mesh.lathe({ x: B[0], z: B[2], sides: 5, rings: [[0.002, h - 0.012], [0.016, h], [0.011, h + 0.016], [0.002, h + 0.02]], ...hue(heads[Math.floor(chance(s + j * 3.3) * heads.length)], s + j) }); } });
}

const NORFOLK_LEAF = [0x3f6331, 0x4b7239, 0x35562a, 0x5b8243, 0x466b30].map((c) => of('render', c)), NORFOLK_BARK = of('concrete', 0x6f5f50);
// A Norfolk Island pine (Pentle House, P1276, P1107): a straight trunk with its boughs in rings one over another, each bough a level feather of thick green ropes that stand up in a trough on either side of it, longest low down. at: [u, o] of its foot; high: to its tip; r: how far its lowest boughs reach; rings, boughs: how many; bare: how much of the trunk has none, 0 to 1.
export function norfolkPine(m, f, { at: [u, o], foot, high = 10, r = 3, rings = 13, boughs = 6, bare = 0.12, seed = 1 }) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, f.at(u, o, foot), 0.07, high, { whole: true });
  const near = m.level > 2, fine = m.level > 1, q = (k) => chance(seed * 5.3 + k * 2.17), P = (a, d, y, side = 0) => f.at(u + Math.cos(a) * d - Math.sin(a) * side, o + Math.sin(a) * d + Math.cos(a) * side, y), look = (k, by = 1) => { const l = NORFOLK_LEAF[Math.floor(q(k) * NORFOLK_LEAF.length)]; return { ...l, color: l.color.map((v) => v * by) }; };
  for (let i = 0; i < (near ? 6 : 1); i++) { const n = near ? 6 : 1, k = (i + 0.3) / n; m.mesh.bar(f.at(u, o, foot - 0.3 + ((high + 0.3) * i) / n), f.at(u, o, foot + (high * (i + 1)) / n), 0.022 * high * (1 - k) + 0.02, NORFOLK_BARK, near ? 9 : 4); }
  if (m.level < 1) { const [x, , z] = f.at(u, o, 0), y = (k) => foot + high * (bare + (1 - bare) * k); m.mesh.lathe({ x, z, sides: 6, rings: [[0.05, y(0)], [r * 0.92, y(0.03)], [r * 0.66, y(0.3)], [r * 0.42, y(0.6)], [0.05, y(1)]], ...look(1, 0.75) }); stir(); return; } // from afar one dark cone
  const R = fine ? rings : 10, B = near ? boughs : boughs + 1; for (let i = 0; i < R; i++) { const s = i / R, y0 = foot + high * (bare + (1 - bare) * s ** 0.93), reach = r * (1 - s) ** 0.72 * (0.9 + 0.2 * q(i)) + 0.18, turn = i * 0.9 + q(i + 50);
    for (let b = 0; b < B; b++) { const a = turn + ((b + 0.25 * q(i * 7 + b)) / B) * 6.28318, L = reach * (0.82 + 0.3 * q(i * 11 + b * 3)), lift = (d) => y0 + L * (0.02 + 0.26 * s) * (d / L) + L * (0.05 + 0.2 * q(i * 3 + b * 5)) * (d / L) ** 2 - L * 0.06 * Math.sin((d / L) * 3.14), W = (d) => Math.min(0.5, 0.16 + L * 0.13) * (1 - 0.55 * (d / L) ** 2), k0 = i * 31 + b * 7;
      if (!near) { const n = fine ? 3 : 1; for (let j = 0; j < n; j++) { const c = (L * j) / n + 0.03, d = (L * (j + 1)) / n, w = fine ? 1.5 : 2.2; for (const t of [-1, 1]) m.flat(f, [P(a, c, lift(c)), P(a, d, lift(d)), P(a, d, lift(d) + W(d) * 1.1, t * W(d) * w), P(a, c, lift(c) + W(c) * 1.1, t * W(c) * w)].map((p) => { const [x, , z] = f.at(0, 0, 0), e = [p[0] - x, p[2] - z]; return [e[0] * f.t[0] + e[1] * f.t[1], e[0] * f.n[0] + e[1] * f.n[1], p[1]]; }), [0, 0, 1], { ...look(k0 + j, t > 0 ? 1.05 : 0.8), whole: true }); } continue; }
      for (let j = 0; j < 4; j++) m.mesh.bar(P(a, (L * j) / 4, lift((L * j) / 4)), P(a, (L * (j + 1)) / 4, lift((L * (j + 1)) / 4)), 0.032 - 0.004 * j, j < 2 ? NORFOLK_BARK : look(k0, 0.8), 4);
      for (let d = 0.12 + 0.1 * q(k0), j = 0; d < L; d += 0.085, j++) for (const t of [-1, 1]) { const w = W(d) * (0.85 + 0.3 * q(k0 + j * 1.3 + t)), h = lift(d); m.mesh.bar(P(a, d, h), P(a, d + w * 0.55, h + w * 0.75, t * w * 0.85), 0.021, look(k0 + j * 2.1 + t, 0.8 + 0.5 * q(j + t)), 3); } } }
  stir();
}

const OLD_PALM = of('concrete', 0x746e5e);
// An old cabbage palm whose trunk and limbs bend as they grew (Pentle House, P1276): limbs: [[u, o, y, r], ...] each, the trunk first, drawn as one smooth stem; heads: [u, o, y, size]; kind: the leaves, a head of garden.js; afar: their colour from further off.
export function bentPalm(m, f, { limbs, heads, kind = 'saltcrown', bark = OLD_PALM, afar = 0x66763c, seed = 1 }) {
  if (m.level < 0.5) { const a = limbs[0], b = heads[0]; m.mesh.bar(f.at(...a[0].slice(0, 3)), f.at(b[0], b[1], b[2]), Math.max(0.14, a[0][3]), bark, 3); }
  else limbs.forEach((l, i) => { const P = l.map(([u, o, y, r]) => [...f.at(u, o, y), r]); if (m.level > 1) stem(m, P, bark, { sides: m.level > 2 ? 12 : 6, rough: 0.14, seed: seed + i }); else m.mesh.bar(P[0].slice(0, 3), P.at(-1).slice(0, 3), P[0][3], bark, 4); });
  heads.forEach(([u, o, y, s], i) => { const [x, , z] = f.at(u, o, 0); if (m.level > 1) plant(m.mesh, [[kind, x, z, y, s, i * 2 + seed, 0]], m.level, true); else m.mesh.lathe({ x, z, sides: 5, rings: [[0.001, y - s * 0.38], [s * 0.42, y - s * 0.1], [s * 0.34, y + s * 0.3], [0.001, y + s * 0.47]], ...of('render', afar) }); });
}

const FEATHERY = [0x4c5a34, 0x5c6b3c, 0x3f4c2c, 0x6e7a48];
// A tall feathery tree, a tamarisk by its look: boughs that all reach upwards, thin green sprays along the twigs (Polreath, P1446; the Island Hall, St Agnes, P1566). It stands at u, o of f, its foot at y; leaf: how much of it is in leaf; greens: the sprays' colours, pink among them where it flowers.
export function featheryTree(m, F, u, o, y, high, leaf = 1, seed = 1, greens = FEATHERY, { wide = 0.55, full = 1 } = {}) {
  const rooted = m.mesh.vertices, stir = () => sways(m.mesh, rooted, F.at(u, o, y), 0.16, high, { whole: true });
  if (m.level < 2) { if (m.level < 1) return; const b = of('rubble', 0x5b4e40), g = of('render', greens[0]); m.mesh.bar(F.at(u, o, y), F.at(u, o, y + high * 0.9), 0.07, b, 4); for (let i = 0; i < 26; i++) { const a = i * 2.4, k = i / 26, h = y + high * (0.3 + 0.6 * k), q = high * 0.3 * (1 - 0.7 * k), c = Math.cos(a), e = Math.sin(a), w = 0.12 + 0.3 * leaf; m.mesh.blade([F.at(u, o, h), F.at(u + c * q * 0.6 - e * w, o + e * q * 0.6 + c * w, h + q * 0.7), F.at(u + c * q, o + e * q, h + q * 1.3), F.at(u + c * q * 0.6 + e * w, o + e * q * 0.6 - c * w, h + q * 0.7)], [c, 0.6, e], g); } stir(); return; }
  const near = m.level > 2, bark = of('rubble', 0x5b4e40), tones = greens.map((h) => of('render', h)); let n = seed; const r = () => chance(++n * 1.37), P = F.at(u, o, y - 0.2), lean = (r() - 0.5) * 0.1;
  const spray = (p, d, size) => { for (let i = 0, k = Math.round((near ? 9 : 5) * leaf); i < k; i++) { const e = d.map((v, j) => v * 0.8 + (r() - 0.5) * 1.1 + (j === 1 ? 0.25 : 0)), l = Math.hypot(...e), g = size * (near || full === 1 ? 1 : 1.5) * (0.6 + 0.7 * r()), w = near ? 0.009 * (full > 1 ? 1.7 : 1) : full > 1 ? 0.1 : 0.022, s = [-e[2] / l, 0, e[0] / l], at = (t, v) => p.map((x, j) => x + (e[j] / l) * g * t + s[j] * w * v); m.mesh.blade([at(0, 0), at(0.5, 1), at(1, 0), at(0.5, -1)], [e[0] * 0.3, 1, e[2] * 0.3], tones[Math.floor(r() * tones.length)], [0.7, 1, 1.1, 1]); } };
  const twig = (p, d, long, thick, depth) => { const bits = depth ? 4 : 6; for (let i = 0; i < bits; i++) { const q = p.map((v, j) => v + (d[j] * long) / bits); m.mesh.bar(p, q, thick * (1 - (0.75 * i) / bits), bark, near ? (depth ? (full > 1 && depth > 1 ? 3 : 4) : 8) : 3); const kids = depth === 0 ? (i ? 4 : 0) : depth === 1 ? (near ? 3 : 2) : 0; for (let k = 0; k < kids; k++) { const a = r() * 6.28, e = [d[0] * 0.6 + Math.cos(a) * wide, 0.55 + d[1] * 0.35, d[2] * 0.6 + Math.sin(a) * wide], l = Math.hypot(...e); twig(q, e.map((v) => v / l), depth ? 0.55 + 0.35 * r() : long * (0.42 - 0.045 * i), thick * (depth ? 0.45 : 0.36), depth + 1); } if (depth) spray(q, d, 0.3); p = q; d = [d[0] + (r() - 0.5) * 0.16, d[1] + 0.05, d[2] + (r() - 0.5) * 0.16]; const l = Math.hypot(...d); d = d.map((v) => v / l); } };
  twig(P, [lean, 1, lean], high * 0.92, high * 0.017, 0);
  stir();
}

const VINE_LEAF = [0x55672c, 0x6a7a36, 0x48592a, 0x7c7a3c].map((c) => of('render', c));
// Old climbers trained along wires across a wall (the cream house by Telegraph Tower, P409): wires: [[u0, u1, y], ...], drawn taut a little off the face `o`; arms: stems [[u, y], ...] with their thickness at the root, { line, r }, gnarled and tapering; leaves: how many young leaves to a metre of stem, in small bunches.
export function wiredClimber(m, f, { o = 0, wires = [], arms = [], leaves = 26, wood = 0x5b4938, looks = VINE_LEAF, seed = 1 } = {}) {
  if (m.level < 1) return; const near = m.level > 2, bark = of('render', wood), wire = of('render', 0x77736a);
  if (near) for (const [a, b, y] of wires) m.mesh.bar(f.at(a, o + 0.045, y), f.at(b, o + 0.045, y), 0.005, wire, 3);
  arms.forEach(({ line, r = 0.025 }, j) => { const S = seed + j * 31, pts = []; for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / (near ? 0.14 : 0.6))); for (let k = i > 1 ? 1 : 0; k <= n; k++) pts.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]); }
    const at = pts.map(([u, y], i) => { const t = i / (pts.length - 1), w = near ? 0.05 * (chance(S + i * 3.3) - 0.5) : 0; return [...f.at(u + w, o + 0.06 + w * 0.4, y + 0.05 * (near ? chance(S + i * 5.7) - 0.5 : 0)), r * (1 - 0.65 * t)]; }); stem(m, at, bark, { sides: near ? 6 : 3, rough: near ? 0.3 : 0, seed: S }); if (m.level < 2) return;
    for (let i = 1; i < pts.length; i++) { const [[a, y], [b, z]] = [pts[i - 1], pts[i]], n = Math.round(Math.hypot(b - a, z - y) * leaves * (near ? 1 : 0.35)), bunch = chance(S + Math.floor(i / 3) * 7.1); if (bunch < 0.35) continue; for (let k = 0; k < n; k++) { const s = S + i * 17 + k * 2.9, t = chance(s); oval(m, f, [a + (b - a) * t + 0.16 * (chance(s * 1.3) - 0.5), o + 0.07 + 0.11 * chance(s * 1.9), y + (z - y) * t + 0.24 * (chance(s * 2.3) - 0.35)], [chance(s * 3.1) - 0.5, 1, 0.5], (near ? 0.045 : 0.085) * (0.7 + 0.7 * chance(s * 4.1)), looks[Math.floor(chance(s * 5.3) * looks.length)], 0.95, Math.floor(s)); } }
  });
}

const VINEYARD = [0xb4bb3e, 0xc7c955, 0x9cab38, 0x87992f, 0xd2cb6a, 0xa9b548].map((c) => of('render', c)), OLD_VINE = of('render', 0x43332a), VINE_POST = of('concrete', 0x716a55), VINE_WIRE = of('render', 0x85847e);
// A row of vines in a vineyard in spring, straight along u at o (St Martin's, P836): round weathered posts, leaning struts at the row's two ends, wires from post to post, and old twisted stems whose arms lie along the lowest wire under young leaves.
// posts: where they stand along u, the first and last being the row's ends; vines: where the stems are; floor: (u, o) => the ground; high: of a post; wires: how high each is, the lowest carrying the arms; looks: the leaves' colours; leaves: how many to a vine close to. From afar the posts and a low band of leaves.
export function vineRow(m, f, { o = 0, posts, vines, floor, high = 1.85, wires = [0.7, 1.1, 1.4, 1.7], looks = VINEYARD, leaves = 190, seed = 1 }) {
  const near = m.level > 2, fine = m.level > 1, M = m.mesh, last = posts.length - 1, c = (k) => chance(seed * 5.3 + k * 1.71), low = wires[0];
  posts.forEach((u, i) => { if (m.level < 1 && i % last) return; const end = i % last === 0, g = floor(u, o), r = end ? 0.075 : 0.05, lean = 0.05 * (c(i) - 0.5), P = f.at(u, o, g - 0.3), T = f.at(u + lean, o + lean * 0.6, g + high * (end ? 1 : 0.9 + 0.08 * c(i + 9))); M.bar(P, T, m.level < 1 ? 0.13 : r, VINE_POST, near ? 10 : fine ? 5 : 3);
    if (near) M.bar(T, T.map((v, k) => v + (k === 1 ? 0.012 : 0)), r * 1.02, of('concrete', 0x8a8069), 10); if (end && fine) { const way = i ? -1 : 1, v = u + way * 1.15; M.bar(f.at(v, o, floor(v, o) - 0.05), f.at(u + way * 0.05, o, g + 0.95), 0.05, VINE_POST, near ? 8 : 4); } });
  if (m.level < 1) { for (let i = 0; i < last; i++) { const [a, b] = [posts[i], posts[i + 1]]; M.bar(f.at(a, o, floor(a, o) + low), f.at(b, o, floor(b, o) + low), 0.2, looks[i % looks.length], 3); } return; }
  if (near) wires.forEach((h) => { for (let i = 0; i < last; i++) M.bar(f.at(posts[i], o + 0.05, floor(posts[i], o) + h), f.at(posts[i + 1], o + 0.05, floor(posts[i + 1], o) + h), 0.004, VINE_WIRE, 3); });
  vines.forEach((u, j) => { const S = seed * 31 + j * 17, r = (k) => chance(S + k * 2.37), g = floor(u, o), n = near ? 7 : 3, wander = (k) => 0.075 * (r(k) - 0.5), top = low - 0.06, lean = 0.3 * (r(1) - 0.5);
    const trunk = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [...f.at(u + lean * t + (i ? wander(i + 3) : 0), o + (i ? wander(i + 13) : 0), g - 0.05 + (top + 0.05) * t), 0.038 - 0.012 * t]; }); stem(m, trunk, OLD_VINE, { sides: near ? 7 : 3, rough: near ? 0.35 : 0, seed: S });
    for (const s of [-1, 1]) { const long = 0.55 + 0.35 * r(20 + s), k = near ? 6 : 2, arm = Array.from({ length: k + 1 }, (_, i) => { const t = i / k, v = u + lean + s * long * t; return [...f.at(v, o + 0.05 * (r(i + 40 + s * 9) - 0.5), floor(v, o) + low - 0.06 * (1 - t) + 0.05 * (r(i + 60 + s * 9) - 0.5)), 0.019 - 0.011 * t]; }); stem(m, arm, OLD_VINE, { sides: near ? 6 : 3, rough: near ? 0.3 : 0, seed: S + s });
      const many = Math.round((near ? leaves : fine ? 44 : 9) / 2), big = near ? 0.075 : fine ? 0.14 : 0.25, shoots = 6; for (let i = 0; i < many; i++) { const shoot = Math.floor(r(i + 100) * shoots), t = (shoot + 0.5) / shoots, tall = 0.1 + 0.26 * r(shoot + 300 + s * 20), e = r(i + 500 + s * 50), v = u + lean + s * long * t + 0.16 * (r(i + 700 + s) - 0.5), y = floor(v, o) + low - 0.03 + tall * e; oval(m, f, [v, o + 0.2 * (r(i + 900 + s) - 0.5), y], [r(i + 1100) - 0.5, r(i + 1300 + s) - 0.5, 0.35 + 0.5 * r(i + 1500)], big * (0.6 + 0.8 * r(i + 1700)) * (1.15 - 0.4 * e), looks[Math.floor(r(i + 1900 + s) * looks.length)], 0.8 + 0.4 * e, i + j * 97, false, true); } } });
}

const SEEDED = [0xb79a86, 0xa58a76, 0xc4a994, 0x967a66, 0xae8f80].map((c) => of('render', c)), SEEDED_LEAF = [0x5f7430, 0x708438, 0x4f642a].map((c) => of('render', c)), SEEDED_UNDER = [0x3d4722, 0x53502e, 0x63563a, 0x6b5b40].map((c) => ({ ...of('render', c), whole: true })), SEEDED_FAR = [0x86735a, 0x7f7050, 0x8f7a62].map((c) => ({ ...of('render', c), whole: true }));
// A great old cushion of thrift in turf by the sea, its flowers gone to brown paper, one of many that run into one another (Round Island, P1613): round its middle [x, z, y], r across from there and h high. heads, leaf: looks of the dry heads and of the green between them; many: heads to a square metre close to.
export function seedThrift(m, [x, z, y], r, h, { heads = SEEDED, leaf = SEEDED_LEAF, many = 1000, seed = 1 } = {}) {
  const near = m.level > 2, fine = m.level > 1, rings = [[r, y - 0.1], [r * 0.86, y + h * 0.3], [r * 0.62, y + h * 0.7], [r * 0.32, y + h * 0.94], [0, y + h]], far = SEEDED_FAR[seed % 3];
  if (!fine) { m.mesh.lathe({ x, z, sides: 5, rings: m.level < 1 ? [rings[0], rings[4]] : [rings[0], rings[2], rings[4]], looks: [far, far] }); return; }
  m.mesh.lathe({ x, z, sides: near ? 10 : 7, rings, looks: near ? SEEDED_UNDER : [SEEDED_UNDER[1], far, far, far] });
  const n = Math.round(Math.PI * r * r * (near ? many : 125)), size = near ? 0.017 : 0.037;
  for (let i = 0; i < n; i++) {
    const s = seed * 17.3 + i * 2.17, t = Math.sqrt(chance(s)) * 1.04, w = chance(s + 0.7) * 6.28318, c = Math.cos(w), e = Math.sin(w), q = Math.min(1, t), up = q < 0.32 ? 1 - 0.19 * q : q < 0.62 ? 0.94 - 0.8 * (q - 0.32) : q < 0.86 ? 0.7 - 1.67 * (q - 0.62) : 0.3 - 2.2 * (q - 0.86), patch = Math.sin(x * 1.9 + c * r * t * 2.3 + seed) * Math.sin(z * 1.7 + e * r * t * 2.1), green = chance(s * 1.3 + 5) < 0.05 + 0.75 * t ** 5 + 0.3 * Math.max(0, patch), k = size * (0.7 + 0.7 * chance(s * 2.1)), p = [x + c * r * t, y + h * up + (near ? 0.035 : 0.02), z + e * r * t];
    if (green) { const l = (near ? 0.07 : 0.1) * (0.6 + chance(s * 3.1)), b = chance(s * 4.7) * 6.28318, dx = Math.cos(b), dz = Math.sin(b), v = near ? 0.006 : 0.018; m.mesh.blade([[p[0] - dz * v, p[1] - 0.05, p[2] + dx * v], [p[0] + dz * v, p[1] - 0.05, p[2] - dx * v], [p[0] + dx * l * 0.5, p[1] - 0.03 + l, p[2] + dz * l * 0.5]], [c * t, 1.2, e * t], leaf[i % leaf.length]); }
    else m.mesh.blade([0, 1, 2].map((j) => { const a = j * -2.0944 + s; return [p[0] + Math.cos(a) * k, p[1] - (Math.cos(a) * c + Math.sin(a) * e) * k * t * 0.9, p[2] + Math.sin(a) * k]; }), [c * t * 0.8, 1, e * t * 0.8], heads[i % heads.length]);
  }
}

// A climber grown over a roof (the old Heritage Centre at Longstone, P1659): a lumpy coat of leaves on one slope and a low mane along the ridge. f: the house's front; u0, u1: how far it may reach; top, foot: [o, y] of the ridge and of the eave; spread: (u, t) => how thick it grows at u, t of the way down from the ridge, nothing at 0, a full coat from 1; mane: how high it stands over the ridge; looks: its leaves, as looks; the rest as `ivyCoat` has it.
export function roofIvy(m, f, { u0, u1, top: [oa, ya], foot: [ob, yb], spread, deep = 0.2, mane = 0.3, leaves = 190, size = 0.125, looks = ROOF_IVY, seed = 1 }) {
  const L = Math.hypot(ob - oa, yb - ya), e = [(oa - ob) / L, (ya - yb) / L], n = [-e[1] * Math.sign(oa - ob), Math.abs(e[0])], g = { t: f.t, n: f.n, at: (u, o, v) => f.at(u, ob + e[0] * v + n[0] * o, yb + e[1] * v + n[1] * o) };
  ivyCoat(m, g, { u0, u1, y0: 0, y1: L, spread: (u, v) => spread(u, 1 - v / L), deep, leaves, size, looks, seed, shade: m.level > 2 ? null : looks[0] });
  if (!mane || m.level < 1) return; const step = m.level > 2 ? 0.75 : 1.5;
  for (let u = u0, i = 0; u < u1; u += step, i++) { const k = Math.min(1, spread(u, 0.02)); if (k < 0.3) continue; const [x, , z] = f.at(u, oa, 0), j = chance(seed + i * 3.7); leafMound(m, [x, z, ya - 0.12], 0.42 + 0.3 * j, mane * (0.6 + 0.9 * j) * k + 0.12, { looks, afar: looks, many: 900, size: 0.085, loose: 1.6, inside: looks[0], seed: seed * 7 + i }); }
}
const ROOF_IVY = [0x5d7430, 0x6f8638, 0x4d6428, 0x86984a, 0x798c3e].map((h) => of('render', h));

const CLIMBING = [0x24381f, 0x2c4427, 0x1e3020, 0x36502d, 0x293f2c].map((c) => of('render', c)), CLIMBING_STEM = of('concrete', 0x5d5142);
// A climber trained up a wall in one narrow column of small dark leaves, ragged at its edges (the outbuilding behind Porthcressa, P1121): its middle at u on the face o = 0 of f, from y0 to y1; wide: how wide at its foot, half that at its top.
export function wallClimber(m, f, u, y0, y1, { wide = 0.6, looks = CLIMBING, seed = 1 } = {}) {
  if (m.level < 1) return; const high = y1 - y0, half = (t) => (wide / 2) * (1 - 0.5 * t) * (0.85 + 0.25 * Math.sin(t * 17 + seed)), n = m.level > 2 ? 10 : 4;
  for (let i = 0; i < n; i++) { const [a, b] = [i / n, (i + 1) / n], k = m.level > 2 ? 0.6 : 1; m.flat(f, [[u - half(a) * k, 0.06, y0 + a * high], [u + half(a) * k, 0.06, y0 + a * high], [u + half(b) * k, 0.06, y0 + b * high], [u - half(b) * k, 0.06, y0 + b * high]], [0, 1, 0.1], looks[(i * 3) % looks.length]); }
  if (m.level < 3) return; m.mesh.bar(f.at(u, 0.05, y0 - 0.2), f.at(u + 0.03, 0.05, y1 - 0.3), 0.02, CLIMBING_STEM, 5);
  for (let i = 0, N = Math.round(high * wide * 620); i < N; i++) { const t = chance(i * 3.1 + seed), p = (chance(i * 5.3 + seed) - 0.5) * 2, x = u + half(t) * p * 1.25, y = y0 + t * high, d = 0.05 + 0.13 * chance(i * 7.7 + seed) * (1 - 0.5 * Math.abs(p)), a = chance(i * 9.1 + seed) * 6.28, r = 0.045 + 0.03 * chance(i * 2.3), c = Math.cos(a) * r, s = Math.sin(a) * r; m.flat(f, [[x - c, d, y - s], [x + s * 0.5, d + 0.02, y - c * 0.5], [x + c, d, y + s], [x - s * 0.5, d + 0.02, y + c * 0.5]], [p * 0.5, 1, 0.4], looks[i % looks.length]); }
}

const ROSETTE = [[[0x6f8240, 0x627838, 0x7f9049, 0x7d6a3e], 0x95483a, 0x9c743c], [[0x688740, 0x5a7838, 0x78964c, 0x4d6c32], 0x7f8440, 0x8ca656], [[0x45292b, 0x553434, 0x38211f, 0x5e4038], 0x6b4a42, 0x4a2c2a]].map(([a, b, c]) => [a.map((h) => of('render', h)), of('render', b), of('render', c)]);
// Great aeonium rosettes growing out of the face of a wall, each of many broad leaves cupped round its heart and turned a little to the light (Teania, P982). spots: [frame of the face, u, o, y, across, kind]: kind 0 red at its leaves' edges, 1 green, 2 withered dark.
export function wallRosettes(m, spots, { up = 0.38, seed = 1 } = {}) {
  if (m.level < 1) return; const near = m.level > 2, rings = near ? [[10, 1, 0.02], [9, 0.84, 0.2], [8, 0.64, 0.36], [6, 0.44, 0.46], [4, 0.26, 0.48]] : m.level > 1 ? [[7, 1, 0.12], [5, 0.58, 0.4]] : [[5, 1, 0.15]];
  spots.forEach(([f, u, o, y, wide, kind], n) => {
    const s = seed + n * 7.3, c = f.at(u, o, y), r = wide / 2, [looks, rim, heart] = ROSETTE[kind], side = 0.5 * (chance(s) - 0.5), v = [f.n[0] + f.t[0] * side, up + 0.3 * (chance(s + 1) - 0.5), f.n[1] + f.t[1] * side], l = Math.hypot(...v), N = v.map((k) => k / l), q = Math.hypot(N[0], N[2]), A = [-N[2] / q, 0, N[0] / q], B = [N[1] * A[2], N[2] * A[0] - N[0] * A[2], -N[1] * A[0]], crush = kind === 2 ? 0.45 : 0;
    const P = (t, d, h) => c.map((k, i) => k + (A[i] * Math.cos(t) + B[i] * Math.sin(t)) * d * r + N[i] * h * r);
    if (near) m.mesh.bar(c.map((k, i) => k - N[i] * 0.1), c, 0.014, of('render', 0x7a6650), 5);
    rings.forEach(([many, out, lift], j) => { for (let i = 0; i < many; i++) {
      const g = s + i * 3.7 + j * 11, t = (i / many) * 6.2832 + j * 1.9 + s + crush * (chance(g) - 0.5), k = out * (0.9 + 0.2 * chance(g + 1)), h = lift + crush * (chance(g + 2) - 0.3), w = (kind === 2 ? 4.5 : 7.6) / many, look = j === rings.length - 1 && near ? heart : looks[Math.floor(chance(g + 3) * 4)], leaf = (e, z) => [P(t, k * 0.12, h * 0.2 + z), P(t - w * 0.5 * e, k * 0.42, h * 0.45 + z), P(t - w * 0.52 * e, k * (0.78 + 0.08 * (e - 1)), h * 0.85 + 0.06 + z), P(t - w * 0.24 * e, k * (1 - 0.4 * (1 - e)), h + 0.1 + z), P(t + w * 0.24 * e, k * (1 - 0.4 * (1 - e)), h + 0.1 + z), P(t + w * 0.52 * e, k * (0.78 + 0.08 * (e - 1)), h * 0.85 + 0.06 + z), P(t + w * 0.5 * e, k * 0.42, h * 0.45 + z)];
      const a = P(t, 1, 0), turned = N.map((b, x) => b - 0.35 * ((a[x] - c[x]) / r)), shade = [0.45, 0.75, 1, 1.08, 1.08, 1, 0.75]; if (near && kind < 2) { m.mesh.blade(leaf(1, 0), turned, rim, shade); m.mesh.blade(leaf(0.84, 0.025), turned, look, shade); } else m.mesh.blade(leaf(1, 0), turned, look, shade);
    } });
  });
}
// The flower of a great aeonium gone over, a cone of small orange florets on a leafy orange stalk (Teania, P982): foot at u, o, y, h high; lean: how far its head hangs along u, a share of h.
export function aeoniumSpire(m, f, u, o, y, h, { lean = 0, tones = [0xc98a2e, 0xb5762a, 0xd69c42, 0x9c6a2c], stalk = 0xc97a42, seed = 1 } = {}) {
  if (m.level < 1) return; const near = m.level > 2, looks = tones.map((k) => of('render', k)), S = of('render', stalk), at = (k) => f.at(u + lean * h * k * k, o + 0.05 * h * k, y + h * k * (1 - 0.25 * Math.abs(lean) * k)), n = near ? 800 : m.level > 1 ? 90 : 16, size = near ? 0.011 : m.level > 1 ? 0.032 : 0.075;
  m.mesh.bar(at(-0.3), at(0.5), 0.014, S, 5); m.mesh.bar(at(0.5), at(0.98), 0.01, S, 4);
  if (near) for (let i = 0; i < 34; i++) { const k = -0.1 + 0.5 * (i / 34), t = i * 2.39996 + seed, p = at(k), c = Math.cos(t), s = Math.sin(t), l = 0.07 - 0.07 * k, w = 0.013; m.mesh.blade([[p[0] - s * w, p[1], p[2] + c * w], [p[0] + s * w, p[1], p[2] - c * w], [p[0] + c * l, p[1] + 0.03, p[2] + s * l]], [c * 0.6, 0.7, s * 0.6], i % 3 ? S : looks[2]); }
  for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, t = i * 2.39996 + seed, e = 0.3 + 0.7 * k, p = at(e), R = h * 0.21 * Math.min(1, k * 5 + 0.25) * (1 - k) ** 0.75 * (0.45 + 0.75 * chance(seed + i * 1.9)) + 0.01, c = Math.cos(t), s = Math.sin(t), q = [p[0] + c * R, p[1] + R * 0.25, p[2] + s * R]; m.mesh.blade([[q[0] - s * size, q[1], q[2] + c * size], [q[0], q[1] - size, q[2]], [q[0] + s * size, q[1], q[2] - c * size], [q[0], q[1] + size, q[2]]], [c * 0.8, 0.5, s * 0.8], looks[Math.floor(chance(seed + i * 3.1) * 4)]); }
}

const LING = [0x4e3c22, 0x5e4828, 0x3f301b, 0x6d572f, 0x3a301a, 0x58562a].map((h) => of('render', h)), LING_UNDER = of('render', 0x352817);
// Heather grazed and blown down to cushions in the turf of a headland, brown when its flower is over (Carn Adnis, P568): at each of `places` [u, o, how far across from its middle] over `floor` (u, o) => the ground, a low mat of short twigs, each with small leaves up it. many: twigs to a square metre.
export function heatherCushions(m, f, places, floor, { high = 0.07, many = 1900, looks = LING, seed = 1 } = {}) {
  if (m.level < 2) return; const near = m.level > 2;
  places.forEach(([u, o, r], k) => {
    const n = near ? 10 : 6, rim = (i) => { const t = (i / n) * 6.2832, e = r * (0.72 + 0.4 * chance(k * 3.1 + (i % n) * 1.7 + seed)); return [u + Math.cos(t) * e, o + Math.sin(t) * e * 0.8]; }, y = (a, b) => floor(a, b); for (let i = 0; i < n; i++) { const a = rim(i), b = rim(i + 1); m.flat(f, [[...a, y(...a) - 0.01], [...b, y(...b) - 0.01], [u, o, y(u, o) + high * 0.55]], [0, 0, 1], near ? LING_UNDER : looks[k % 3]); }
    for (let i = 0; i < r * r * 2.5 * (near ? many : many * 0.06); i++) { const q = (v) => chance(k * 7.3 + i * 1.37 + v * 11.9 + seed), t = q(1) * 6.2832, d = Math.sqrt(q(2)) * r, a = u + Math.cos(t) * d, b = o + Math.sin(t) * d * 0.8, h = high * (1 - 0.6 * (d / r) ** 2) * (0.7 + 0.6 * q(3)), w = (near ? 0.008 : 0.03) * (0.8 + 0.5 * q(4)), g = y(a, b), T = q(5) * 6.2832, lean = (0.5 + 1.1 * q(7)) * h, [x, , z] = f.at(a, b, 0); m.mesh.blade([[x - Math.cos(T) * w, g, z - Math.sin(T) * w], [x + Math.cos(T) * w, g, z + Math.sin(T) * w], [x - Math.sin(T) * lean, g + h * 1.25, z + Math.cos(T) * lean]], [0, 1, 0], looks[Math.floor(q(6) ** 1.3 * looks.length)], [0.7, 0.8, 1.25]); }
  });
}
