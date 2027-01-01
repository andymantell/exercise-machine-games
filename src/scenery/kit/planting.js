// Plants of a place, from its rows in tools/scenery/own/ or given in the house's own frame. The plants themselves are in garden.js.
import { clippedHedge, plant } from '../garden.js';
import { chance } from '../kit.js';
import own from '../made/own.gen.js';
import { lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { oval } from '../thicket.js';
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

// An agapanthus gone to seed: a tall bare stem from a to b ([u, o, y]) and a round green head of pods on it (P1080)
export function seedHead(m, f, a, b, seed = 1) {
  if (m.level < 3) return; const green = of('render', 0x8f9f5c), pale = of('render', 0xb3bb84), stem = of('render', 0x7f8f4a), k = [a[0] + (b[0] - a[0]) * 0.55, a[1] + (b[1] - a[1]) * 0.5, a[2] + (b[2] - a[2]) * 0.55]; m.mesh.bar(f.at(...a), f.at(...k), 0.009, stem, 6); m.mesh.bar(f.at(...k), f.at(...b), 0.008, stem, 6);
  for (let i = 0; i < 46; i++) { const y = 1 - (1.7 * (i + 0.5)) / 46, e = Math.sqrt(1 - y * y), t = i * 2.4, r = 0.085 + 0.02 * chance(i * 3.1 + seed), d = [Math.cos(t) * e, Math.sin(t) * e, y], q = b.map((v, j) => v + d[j] * r); m.mesh.bar(f.at(...b), f.at(...q), 0.0018, stem, 3); m.mesh.bar(f.at(...q), f.at(...q.map((v, j) => v + d[j] * 0.022)), 0.006, i % 3 ? green : pale, 5); }
}

// One shoot of bramble or another climber up a wall, from its foot [u, o, y] to its tip [u, y], with n pairs of leaves (P1080)
export function climber(m, f, [u, o, y], [u1, y1], n = 24, seed = 1, tones = [0x4e6a34, 0x5d7a3c, 0x3f5a2c]) {
  if (m.level < 3) return; const stem = of('render', 0x7f8f4a), looks = tones.map((c) => of('render', c));
  for (let i = 0; i < n; i++) { const at = (k) => [u + (u1 - u) * k + 0.05 * Math.sin(k * 9 + seed), o + 0.06 + 0.02 * Math.sin(k * 14), y + (y1 - y) * k], p = at(i / n); m.mesh.bar(f.at(...p), f.at(...at((i + 1) / n)), 0.004, stem, 4); for (const w of [-1, 1]) oval(m, f, [p[0] + w * (0.03 + 0.05 * chance(i * 3 + seed)), p[1] + 0.02, p[2] + 0.02], [0.5 * w, 1, 0.5], 0.035 + 0.03 * chance(i * 5 + seed), looks[i % looks.length], 0.9, i + seed); }
}
