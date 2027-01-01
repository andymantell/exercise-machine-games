// Plants of a place, from its rows in tools/scenery/own/ or given in the house's own frame. The plants themselves are in garden.js.
import { clippedHedge, plant } from '../garden.js';
import { chance } from '../kit.js';
import own from '../made/own.gen.js';
import { Frame, lin } from '../parts.js';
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

// An old palm, its two heads gone brown in the wind (P1240, P1241).
export function brownPalm(m, f, u, o, y, high) { if (m.level < 1) return; const B = of('rubble', 0x96897a), fork = f.at(u, o, y + high * 0.62), base = f.at(u, o, y - 0.2); m.mesh.bar(base, fork, 0.1, B, 7); for (const [a, h] of [[-0.35, 0.95], [0.4, 0.86]]) { const t = f.at(u + a, o - 0.1, y + high * h); m.mesh.bar(fork, t, 0.075, B, 6); plant(m.mesh, [['saltcrown', t[0], t[2], t[1], 1.7, a * 3]], m.level, true); } }

const BARK = of('rubble', 0x8f8474);
// A cabbage palm with a thin stem that forks low, each limb a small round head of blades; dead: bare limbs as well (P1311, P1251).
export function forkedPalm(m, f, u, o, y, high, heads, seed, dead = 0) {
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
export function plumedPalm(m, f, u, o, y, heads, plumes = [], fork = 0.55) {
  const at = (a, b, h) => { const [x, , z] = f.at(u + a, o + b, 0); return [x, h, z]; }, n = m.level > 2 ? 10 : m.level > 1 ? 7 : 3, mid = y + (Math.min(...heads.map((h) => h[2])) - y) * fork;
  m.mesh.bar(at(0, 0, y - 0.2), at(0.05, 0, mid), 0.13, BARK_PLUMEDPALM, n); for (const [a, b, h] of heads) m.mesh.bar(at(0.05, 0, mid - 0.06), at(a, b, h), 0.085, BARK_PLUMEDPALM, n);
  const rows = (kind, l) => l.map(([a, b, h, size], i) => { const [x, , z] = at(a, b, 0); return [kind, x, z, h, size * (kind === 'tanplume' ? 1.3 : 1.12), i * 1.7]; }); plant(m.mesh, rows('darkcrown', heads), m.level); if (m.level > 1) plant(m.mesh, rows('tanplume', plumes), m.level);
}

const GREY = of('boards', 0x8a7f6f);
// A cabbage palm as its photograph has it: trunks from the fork to each of its heads, [u, o, height over the sea, how wide across].
export function cabbagePalm(m, f, u, o, y, fork, heads) {
  if (m.level < 1) { m.mesh.bar(f.at(u, o, y), f.at(u, o, fork), 0.17, GREY, 3); for (const h of heads.slice(0, 3)) m.mesh.bar(f.at(u, o, fork), f.at(h[0], h[1], h[2]), 0.16, GREY, 3); return; } const B = of('rubble', 0x8d7f6d), far = m.level < 2, q = f.at(u, o, fork); m.mesh.bar(f.at(u, o, y - 0.3), q, 0.16, B, far ? 4 : 9);
  (far ? heads.slice(0, 3) : heads).forEach(([a, b, h, s], i) => { const t = f.at(a, b, h), k = [0, 1, 2].map((j) => q[j] * 0.45 + t[j] * 0.55 + (j === 1 ? -0.15 : 0)); m.mesh.bar(q, k, 0.095, B, far ? 3 : 7); m.mesh.bar(k, t, 0.075, B, far ? 3 : 7); plant(m.mesh, [['crown', t[0], t[2], t[1], s, i * 1.7]], m.level, true); });
}

// Rank grass and weeds along the foot of a wall: [from, to, how many, how high].
export const weeds = (m, f, rows, o, y) => { const out = []; rows.forEach(([a, b, n, high], j) => { for (let i = 0; i < n; i++) { const c = (k) => chance(i * 3.7 + j * 17.1 + k * 5.3), [x, , z] = f.at(a + (b - a) * c(1), o + 0.12 + 0.55 * c(2) ** 1.5, 0); if (m.level > 2 || i % 4 === 0) out.push([c(3) < 0.86 ? 'tuft' : 'leafy', x, z, y - 0.08, high * (0.7 + 0.6 * c(4)) * (c(3) < 0.86 ? 1 : 0.8), c(5) * 6.28, 0]); } }); plant(m.mesh, out, m.level > 2 ? 3 : 1, true); };

// A spire of blue flowers over a few leaves (P370): florets all round it, fewer and smaller to the tip.
export function flowerSpire(m, x, y, z, high, seed) {
  const looks = [0x6f78c4, 0x8890d6, 0x5d63b0, 0x9aa0e0].map((h) => of('render', h)), STEM = of('render', 0x5a7038), n = m.level > 2 ? 90 : 16; m.mesh.bar([x, y - 0.05, z], [x, y + high, z], 0.012, STEM, 4);
  for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, h = y + high * (0.42 + 0.58 * k), a = i * 2.39996 + seed, r = 0.075 * (1 - 0.75 * k), c = Math.cos(a), s = Math.sin(a), w = (m.level > 2 ? 0.026 : 0.06) * (1 - 0.5 * k) * (0.8 + 0.5 * chance(i + seed)); m.mesh.blade([[x + c * r - s * w, h - w, z + s * r + c * w], [x + c * r + s * w, h - w, z + s * r - c * w], [x + c * (r + w * 0.5), h + w, z + s * (r + w * 0.5)]], [c, 0.3, s], looks[i % 4]); }
}

// A clipped hedge through places [x, z, y], a plain green block from afar; more: as `clippedHedge` in garden.js.
export const hedgeOrBlock = (m, pts, more) => { if (m.level < 1) { for (let i = 1; i < pts.length; i++) { const [a, b, y] = pts[i - 1], [c, d, z] = pts[i], g = new Frame(a, b, c - a, d - b), l = Math.hypot(c - a, d - b), w = more.wide / 2; m.box(g, 0, l, -w, w, Math.min(y, z) - 0.2, Math.max(y, z) + more.high, { ...of('render', 0x33451f) }, { back: true }); } return; } clippedHedge(m.mesh, pts, { coat: 1.7, leaf: 0.95, under: 0x35452a, ...more }, m.level > 2 ? 3 : m.level); };

// A shrub or a crown as seen from afar, the same at the plain and the light level: a shut dome of one colour.
const lump = (m, [x, y, z], r, h, hex) => m.mesh.lathe({ x, z, sides: 5, rings: [[r * 0.8, y - 0.1], [r, y + h * 0.4], [r * 0.6, y + h * 0.85], [0.01, y + h]], ...of('render', hex) });
// A silver tree (Leucadendron argenteum, P1447): a grey ringed trunk that forks low, and at every twig's end an upright brush of narrow silver leaves.
export function silverTree(m, f, u, o, y, high) {
  const near = m.level > 2, bark = of('rubble', 0x7a6d60), looks = [0x64785f, 0x788b76, 0x526650, 0x90a08c, 0x43563f].map((h) => of('render', h)); let n = 0; const r = () => chance(++n * 1.73 + 4);
  const brush = (p, d, size) => { const k = near ? 30 : 5; for (let i = 0; i < k; i++) { const t = i / k, a = i * 2.39996 + n, tilt = 0.2 + 1.6 * t, c = Math.cos(a) * Math.sin(tilt), s = Math.sin(a) * Math.sin(tilt), up = Math.cos(tilt), e = [c + d[0] * 0.5, up + 0.15, s + d[2] * 0.5], l = Math.hypot(...e), long = size * (0.75 + 0.4 * r()), w = near ? 0.021 : 0.13, q = [-Math.sin(a) * w, 0, Math.cos(a) * w], b = [p[0], p[1] - 0.22 * t * size, p[2]], at = (h, v) => b.map((x, j) => x + (e[j] / l) * long * h + q[j] * v); m.mesh.blade([at(0, 0), at(0.55, 1), at(1, 0), at(0.55, -1)], [c * 0.4, 1, s * 0.4], looks[(i + n) % 5], [0.6, 1, 1.15, 1]); } };
  const grow = (p, d, long, thick, depth) => { const bits = 3; for (let i = 0; i < bits; i++) { const q = p.map((v, j) => v + (d[j] * long) / bits); if (depth < 3 || near) m.mesh.bar(p, q, thick * (1 - 0.12 * i), bark, near ? (depth < 2 ? 9 : 5) : 4); p = q; d = [d[0] + (r() - 0.5) * 0.3, d[1] + 0.08, d[2] + (r() - 0.5) * 0.3]; const l = Math.hypot(...d); d = d.map((v) => v / l); if (depth > 2 && near) brush(p, d, 0.3); } if (depth === (near ? 4 : 3)) { brush(p, d, near ? 0.34 : 0.6); return; } const kids = depth ? 3 : 3, turn = r() * 6.28; for (let i = 0; i < kids; i++) { const a = turn + (i / kids) * 6.28, e = [d[0] * 0.7 + Math.cos(a) * 0.62, d[1] * 0.8 + 0.12, d[2] * 0.7 + Math.sin(a) * 0.62], l = Math.hypot(...e); grow(p, e.map((v) => v / l), long * (0.68 + 0.14 * r()), thick * 0.62, depth + 1); } };
  if (m.level < 2) { m.mesh.bar(f.at(u, o, y - 0.2), f.at(u, o, y + high * 0.5), 0.15, bark, 5); lump(m, f.at(u, o, y + high * 0.42), high * 0.38, high * 0.55, 0x7f8f7c); return; } grow(f.at(u, o, y - 0.15), [0.02, 1, 0.03], high * 0.25, 0.17, 0);
}

// The head of a windmill palm: fans on stalks, a skirt of dead ones hanging round the trunk (P1406 shows little but the skirt).
export function windmillPalm(m, f, u, o, y) {
  const fine = m.level > 1, near = m.level > 2, [x, z] = xz(f, u, o), green = [0x4b5f30, 0x5c7038, 0x3e5028], dead = [0x5d4838, 0x86705b, 0x463527, 0x9a866e];
  for (let i = 0, n = near ? 44 : fine ? 26 : m.level > 0.5 ? 22 : 7; i < n; i++) {
    const k = (i + 0.5) / n, old = k > 0.52, q = chance(i * 3.7), a = i * 2.39996, c = Math.cos(a), s = Math.sin(a), t = old ? 2.25 + 0.6 * ((k - 0.52) / 0.48) + 0.15 * q : 0.3 + 1.35 * (k / 0.52), stalk = old ? 0.34 + 0.22 * q : 0.6 + 0.2 * q, R = (fine ? 0.62 : 0.8) * (old ? 0.72 : 1), hub = [x + c * (0.12 + Math.sin(t) * stalk), y - (old ? 0.15 : 0) + Math.cos(t) * stalk, z + s * (0.12 + Math.sin(t) * stalk)];
    const look = of('render', (old ? dead : green)[i % (old ? 4 : 3)]), d = [c * Math.sin(t), Math.cos(t) - 0.15, s * Math.sin(t)], e = [-s, 0, c]; if (fine) m.mesh.bar([x + c * 0.08, y - (old ? 0.15 : 0), z + s * 0.08], hub, 0.011, of('render', old ? 0x6a5545 : 0x59693a), 4);
    for (let j = 0, f = near ? (old ? 11 : 15) : fine ? 7 : 3; j < f; j++) { const b = (j / (f - 1) - 0.5) * (old ? 1.15 : 3.6), L = R * (old && near ? 0.55 + 0.6 * chance(i * 5 + j) : 0.75 + 0.3 * chance(i * 5 + j)) * (1 - 0.1 * Math.abs(b)), w = (near ? (old ? 0.0085 : 0.022) : fine ? 0.05 : 0.16), C = Math.cos(b), S = Math.sin(b), v = [0, 1, 2].map((r) => d[r] * C + e[r] * S), p = [0, 1, 2].map((r) => e[r] * C - d[r] * S), mid = [0, 1, 2].map((r) => hub[r] + v[r] * L * 0.55), end = [hub[0] + v[0] * L, hub[1] + v[1] * L - (old ? 0.12 : 0.07), hub[2] + v[2] * L]; m.mesh.blade([hub, mid.map((h, r) => h + p[r] * w), end, mid.map((h, r) => h - p[r] * w)], [c * 0.5, 0.8, s * 0.5], old ? of('render', dead[(i * 3 + j) % 4]) : look, [0.75, 0.95, 1, 0.95]); }
  }
}

// Variegated agaves, a dozen stiff blades edged with cream.
export function agave(m, f, u, o, y, size) {
  const [x, z] = xz(f, u, o); for (let i = 0, n = m.level > 2 ? 17 : 9; i < n; i++) { const a = i * 2.39996, k = i / n, t = 0.12 + 1.0 * k, L = size * (1.05 - 0.2 * k), c = Math.cos(a), s = Math.sin(a), at2 = (d, w) => [x + c * (0.04 + Math.sin(t) * L * d + 0.12 * d * d * k) - s * w, y + Math.cos(t) * L * d - 0.1 * d * d * k, z + s * (0.04 + Math.sin(t) * L * d + 0.12 * d * d * k) + c * w], W = size * 0.085, n3 = [-c * Math.cos(t), Math.sin(t) + 0.2, -s * Math.cos(t)];
    for (const [p, q, hex] of [[-1, -0.62, 0xb9ad62], [-0.62, 0.62, 0x5d7350], [0.62, 1, 0xb9ad62]]) { const w = (d) => W * [0.7, 1, 0.72, 0.05][d * 3]; for (let d = 0; d < 3; d++) m.mesh.blade([at2(d / 3, p * w(d / 3)), at2(d / 3, q * w(d / 3)), at2((d + 1) / 3, q * w((d + 1) / 3)), at2((d + 1) / 3, p * w((d + 1) / 3))], n3, of('render', hex)); } }
}
