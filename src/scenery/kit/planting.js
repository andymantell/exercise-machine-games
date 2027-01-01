// Plants of a place, from its rows in tools/scenery/own/ or given in the house's own frame. The plants themselves are in garden.js.
import { clippedHedge, plant } from '../garden.js';
import { chance } from '../kit.js';
import own from '../made/own.gen.js';
import { lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { of } from './basics.js';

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

const PALM_STEM = of('rubble', 0x8d7f6d);
// A cabbage palm (from afar with thicker stems, or they would not be drawn) as its photograph has it: trunks from the fork to each head, [u, o, height over the sea, how wide across].
export function cabbagePalm(m, f, u, o, y, fork, heads) {
  if (m.level < 1) { m.mesh.bar(f.at(u, o, y), f.at(u, o, fork), 0.17, PALM_STEM, 3); for (const h of heads.slice(0, 3)) m.mesh.bar(f.at(u, o, fork), f.at(h[0], h[1], h[2]), 0.16, PALM_STEM, 3); return; } const B = of('rubble', 0x8d7f6d), far = m.level < 2, q = f.at(u, o, fork); m.mesh.bar(f.at(u, o, y - 0.3), q, 0.16, B, far ? 4 : 9);
  (far ? heads.slice(0, 3) : heads).forEach(([a, b, h, s], i) => { const t = f.at(a, b, h), k = [0, 1, 2].map((j) => q[j] * 0.45 + t[j] * 0.55 + (j === 1 ? -0.15 : 0)); m.mesh.bar(q, k, 0.095, B, far ? 3 : 7); m.mesh.bar(k, t, 0.075, B, far ? 3 : 7); plant(m.mesh, [['crown', t[0], t[2], t[1], s, i * 1.7]], m.level, true); });
}
