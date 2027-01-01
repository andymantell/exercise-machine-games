// Plants of a place, from its rows in tools/scenery/own/ or given in the house's own frame. The plants themselves are in garden.js.
import { clippedHedge, plant } from '../garden.js';
import { chance } from '../kit.js';
import own from '../made/own.gen.js';
import { lin } from '../parts.js';
import { LAYER } from '../textures.js';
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

const PALM_BARK = of('concrete', 0x7a6b59);
// An old cabbage palm built limb by limb, as a photograph has it: its trunk at `at` [u, o] from `foot` to `fork`, r thick, a limb to each of `heads` [u, o, y, size], and its dead flower stalks where `plumes` [u, o, y] says. kind: the leaves, a head of garden.js.
export function forkedPalm(m, f, { at: [u, o], foot, fork, r = 0.12, heads, plumes = [], kind = 'darkcrown', plume = 0.62 }) {
  if (m.level < 1) return; const near = m.level > 2, fine = m.level > 1, S = near ? 12 : 5, rows = [], put = (name, [a, b, y], size, turn) => { const [x, z] = xz(f, a, b); rows.push([name, x, z, y, size, turn, 0]); };
  m.mesh.bar(f.at(u, o, foot - 0.3), f.at(u, o, foot + 0.3), r * 1.3, PALM_BARK, S); m.mesh.bar(f.at(u, o, foot + 0.2), f.at(u, o, fork), r, PALM_BARK, S); if (!fine) m.mesh.bar(f.at(u, o, fork - 0.1), f.at(heads[0][0], heads[0][1], heads[0][2]), r * 0.8, PALM_BARK, S);
  heads.forEach(([a, b, y, s], i) => { if (!fine && i > 2) return; if (fine && heads.length > 1) { const knee = [u + (a - u) * 0.65, o + (b - o) * 0.65, fork + (y - fork) * 0.5]; m.mesh.bar(f.at(u, o, fork - 0.1), f.at(...knee), r * 0.55, PALM_BARK, near ? 8 : 4); m.mesh.bar(f.at(...knee), f.at(a, b, y - 0.1), r * 0.42, PALM_BARK, near ? 7 : 4); } put(kind, [a, b, y], s * (fine ? 1 : 1.3), i * 1.7 + u); });
  if (fine) plumes.forEach((p, i) => { if (near || i % 2) for (let k = 0; k < (near ? 4 : 1); k++) { const q = (v) => (chance(i * 3.7 + k * 1.9 + v) - 0.5) * plume * (near ? 1.5 : 0); put('tanplume', [p[0] + q(1), p[1] + q(2), p[2] + q(3)], plume * (near ? 0.62 : 1), i * 2.3 + k); } }); plant(m.mesh, rows, fine ? m.level : 1, true);
}
