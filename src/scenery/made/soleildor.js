// Soleil d'Or, a holiday bungalow over the east shore of Bryher (OpenStreetMap 232244406), from the beach in P1466, with P153, P627 and P149 over the water; the four cameras were solved together with the house:
// smooth white walls, a long roof of flat grey-purple concrete tiles whose ridge has gone gold with lichen, dark brown boards and frames, a door set back in the front, a terrace with a grey-green rail,
// and a garden of cabbage palms in flower and New Zealand flax. What lies below it, from the hedge to the beach, is in soleilbeach.js.
// Judged: the back wall and the north end, which no photograph shows; how deep the terrace is; what a palm and a bush hide of two windows. The carved name board is there without its letters: they can't be read.
// u runs along the front from its south corner, o out to the sea; heights are above mean sea level.
import { plant } from '../garden.js';
import { PAINTS, block, chance, gutter } from '../kit.js';
import { Maker, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import OWN from './own.gen.js';
import { M } from './soleilbeach.js';

const L = 16.9, B = -7.74, MID = -3.87, RIDGE = 15.82, FALL = 0.585, SOFFIT = 13.3, FLOOR = 11.1, FOOT = 9.7, LEFT = -0.29, RIGHT = L + 0.33, OUT = 0.38, top = (o) => RIDGE - Math.abs(o - MID) * FALL;
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
const WHITE = of('render', 0xfdfcfa), TILE = of('concrete', 0x625f64), BROWN = gloss(0x2d211e, 'black', 120), EDGE = of('concrete', 0x262226), SAGE = gloss(0x76857b, 'grey', 160), PAVE = of('concrete', 0x9d978c), CLAY = of('concrete', 0xb4694c), UPVC = gloss(0xe4e4e0), BARK = of('concrete', 0x8a7c6a), OLD = of('concrete', 0x6a5d4f);
const pane = (u0, u1, y0, y1, split, more) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)) }, make: 'casement', paint: BROWN, frame: 0.075, deep: 0.09, ajar: false, sill: false, seed: 12, ...more });
const DOORS = pane(1.82, 4.18, FLOOR + 0.02, 13.28, [2.97], { frame: 0.1 }), NOOK = { u0: 6.08, u1: 7.42, y0: FLOOR, y1: 13.28, style: null, deep: 1.0, sill: false };

// Lichen: gold on the ridge and down the top of the north edge, a few spots elsewhere, as P1466 has it
const GOLD = [0xd9a52a, 0xc99428, 0xe2b438, 0xb58830].map(lin);
const grown = (u, d) => { const n = chance(Math.floor(u * 9) * 1.7 + Math.floor(d * 11) * 5.3), r = RIGHT - u; return d < 0.1 ? 0.75 + 0.25 * n : d < 0.35 ? (n > 0.72 ? 0.7 : 0.05) : r < 0.22 && d < 2.2 ? (n > 0.35 + d * 0.2 ? 0.8 : 0.1) : u - LEFT < 0.2 ? (n > 0.75 ? 0.6 : 0) : n > 0.988 ? 0.45 : 0; };
const tint = (base, u, d, k) => { const g = grown(u, d), c = GOLD[Math.floor(chance(u * 31 + d * 17) * 4)]; return base.map((v, i) => (v + (c[i] - v) * g) * k); };

function house(m) {
  const f = M, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, S = f.across(0, 0, -1), N = f.across(L, 0, 1), rear = f.back(0, 0), box = (a, b, p, q, y, z, look) => m.box(f, a, b, p, q, y, z, look, { under: true, back: true });
  m.wall(f, { u0: 0, u1: L, y0: FOOT, top: [[0, SOFFIT + 0.02], [L, SOFFIT + 0.02]], look: WHITE, holes: some ? [DOORS, NOOK, pane(8.5, 9.7, 12.08, 13.28, [9.1]), pane(11.55, 12.75, 12.1, 13.28, [12.15]), pane(14.6, 15.85, 12.15, 13.28, [15.15])] : [] });
  if (some) for (const [a, b, y] of [[8.45, 9.75, 12.08], [11.5, 12.8, 12.1], [14.55, 15.9, 12.15], [1.76, 4.24, FLOOR + 0.02]]) block(m, f, a, b, -0.09, 0.035, y - 0.045, y, BROWN, { c: 0.005 });
  if (some) { // the nook: a half-glazed door in its back, a globe lamp under its ceiling
    m.wall(f, { u0: NOOK.u0, u1: NOOK.u1, o: -1.0, y0: FLOOR, top: [[NOOK.u0, 13.28], [NOOK.u1, 13.28]], look: WHITE, holes: [{ u0: 6.42, u1: 7.34, y0: FLOOR + 0.02, y1: 13.18, style: 'door', leaf: 'half', paint: BROWN, frame: BROWN, sill: false, deep: 0.07, step: false }] });
    m.flat(f, [[6.08, -1, FLOOR + 0.01], [7.42, -1, FLOOR + 0.01], [7.42, 0, FLOOR + 0.01], [6.08, 0, FLOOR + 0.01]], [0, 0, 1], PAVE);
    if (fine) { const [x, , z] = f.at(6.75, -0.12, 0); m.mesh.lathe({ x, z, sides: near ? 12 : 6, rings: [[0.01, 13.02], [0.055, 13.04], [0.08, 13.1], [0.055, 13.17], [0.03, 13.19], [0.03, 13.28]], ...gloss(0xf4f2ea) }); }
  }
  // the carved board with the name, its edge left as the wood grew
  if (fine) { const n = near ? 14 : 4, high = (i) => [12.6 - 0.02 * chance(i * 3), 12.745 + 0.02 * chance(i * 5) - (i === 0 || i === n ? 0.03 : 0)]; for (let i = 0; i < n; i++) { const a = 4.6 + (0.75 * i) / n, b = 4.6 + (0.75 * (i + 1)) / n, [p, q] = high(i), [r, s] = high(i + 1), look = of('boards', 0x44251f); m.flat(f, [[a, 0.035, p], [b, 0.035, r], [b, 0.035, s], [a, 0.035, q]], [0, 1, 0], look); m.flat(f, [[a, 0, q], [a, 0.035, q], [b, 0.035, s], [b, 0, s]], [0, 0, 1], look); m.flat(f, [[a, 0, p], [a, 0.035, p], [b, 0.035, r], [b, 0, r]], [0, 0, -1], look); } }
  // the two gable ends and the back; the one window in the south end shows in P153 and P627
  m.wall(S, { u0: B, u1: 0, y0: FOOT, top: [[B, top(B) - 0.05], [MID, RIDGE - 0.05], [0, top(0) - 0.05]], look: WHITE, holes: some ? [pane(-7.0, -5.85, 11.95, 13.1, [-6.43])] : [] });
  m.wall(N, { u0: 0, u1: -B, y0: FOOT, top: [[0, top(0) - 0.05], [-MID, RIDGE - 0.05], [-B, top(B) - 0.05]], look: WHITE });
  m.wall(rear, { u0: -L, u1: 0, o: -B, y0: FOOT + 0.6, top: [[-L, SOFFIT + 0.02], [0, SOFFIT + 0.02]], look: WHITE, holes: some ? [pane(-15.6, -14.4, 12.1, 13.28, [-15]), pane(-11.7, -10.9, 12.4, 13.28, []), { u0: -8.6, u1: -7.7, y0: 11.25, y1: 13.25, style: 'door', leaf: 'half', paint: BROWN, frame: BROWN, sill: false, deep: 0.08, step: false }, pane(-6.4, -5.2, 12.1, 13.28, [-5.8]), pane(-3.2, -2, 12.1, 13.28, [-2.6])] : [] });
  // the roof: broad flat tiles laid in courses, each lying on the one below and showing a dark edge
  m.roof(f, { u0: LEFT, u1: RIGHT, mid: MID, ridge: RIDGE, front: [0, top(0)], back: [B, top(B)], cover: TILE, eaves: OUT, spout: BROWN, tiles: of('concrete', 0xb98f35), gutter: false });
  for (const s of [1, -1]) {
    const run = -MID + OUT, y = (d) => RIDGE - d * FALL, courses = 14.5, n = Math.ceil(courses), g = run / courses, o = (d) => MID + s * d; if (!fine) break;
    for (let i = 0; i < n; i++) { const d0 = Math.max(0, (i - 0.5) * g), d1 = (i + 0.5) * g, h = 0.052, lap = near ? 0.036 : 0.055, front = s > 0, parts = near ? 57 : front ? 12 : 6, wide = (RIGHT - LEFT) / parts;
      for (let j = 0; j < parts; j++) { const a = LEFT + j * wide, b = a + wide, k = near ? 0.93 + 0.14 * chance(i * 7.1 + j * 3.3 + s) : 1, color = (p) => { const u = (p[0] - M.x) * M.t[0] + (p[2] - M.z) * M.t[1], q = (p[0] - M.x) * M.n[0] + (p[2] - M.z) * M.n[1]; return near ? tint(TILE.color, u, Math.abs(q - MID), k) : TILE.color; }; m.flat(f, [[a, o(d0), y(d0) + h], [b, o(d0), y(d0) + h], [b, o(d1), y(d1) + h + lap], [a, o(d1), y(d1) + h + lap]], [0, s * FALL, 1], { ...TILE, color, whole: true }); }
      m.flat(f, [[LEFT, o(d1), y(d1) + 0.05], [RIGHT, o(d1), y(d1) + 0.05], [RIGHT, o(d1), y(d1) + h + lap], [LEFT, o(d1), y(d1) + h + lap]], [0, s, 0], EDGE);
      if (near && s > 0) for (let j = 0; j < parts; j += 1) { const u = LEFT + (j + (i % 2) / 2) * wide; if (u > LEFT) m.flat(f, [[u, o(d0), y(d0) + h + 0.002], [u + 0.005, o(d0), y(d0) + h + 0.002], [u + 0.005, o(d1), y(d1) + h + lap + 0.002], [u, o(d1), y(d1) + h + lap + 0.002]], [0, s * FALL, 1], EDGE); } }
    // lichen in crusts on the edge tiles at the top and the north end
    if (near && s > 0) for (let i = 0; i < 420; i++) { const top1 = i < 250, d = top1 ? 0.06 + 0.4 * chance(i * 2.7) ** 3 : 0.1 + 2.1 * chance(i * 2.7) ** 1.5, u = top1 ? LEFT + (RIGHT - LEFT) * chance(i * 4.3) : RIGHT - 0.3 * chance(i * 4.3) ** 2, r = 0.015 + 0.035 * chance(i * 6.1), h = y(d) + 0.088; m.flat(f, Array.from({ length: 7 }, (_, k) => { const a = (k / 7) * 6.283, q = r * (0.7 + 0.5 * chance(i * 9 + k)), e = d - Math.sin(a) * q; return [u + Math.cos(a) * q * 1.4, o(e), h + (d - e) * FALL]; }), [0, FALL, 1], { ...TILE, color: GOLD[i % 4] }); }
  }
  if (fine) { const n = near ? 38 : 4; for (let i = 0; i < n; i++) { const a = LEFT + ((RIGHT - LEFT) * i) / n, b = LEFT + ((RIGHT - LEFT) * (i + 0.985)) / n, q = chance(i * 3.7), c = GOLD[i % 4].map((v, k) => (v * (0.72 + 0.28 * q) + TILE.color[k] * 0.28 * (1 - q)) * 0.98); m.mesh.bar(f.at(a, MID, RIDGE + 0.035), f.at(b, MID, RIDGE + 0.035), 0.115, { ...TILE, color: c }, near ? 10 : 5); } }
  // dark brown boards up both ends, one over another, and the box and gutter along the eaves
  for (const [g, s, over] of [[S, 1, -LEFT], [N, -1, RIGHT - L]]) for (const end of [OUT, B - OUT]) { const at = (o, p, h) => [s * o, p, top(o) + h], strip = (p, a, b) => m.flat(g, [at(MID, p, a), at(end, p, a), at(end, p, b), at(MID, p, b)], [0, 1, 0], BROWN); strip(over + 0.012, -0.1, 0.06); strip(over, -0.24, -0.1); m.flat(g, [at(MID, 0, -0.2), at(end, 0, -0.2), at(end, over, -0.24), at(MID, over, -0.24)], [0, 0, -1], BROWN); }
  for (const [p, q] of [[0, OUT - 0.02], [B - OUT + 0.02, B]]) box(LEFT + 0.02, RIGHT - 0.02, p, q, SOFFIT, SOFFIT + 0.17, BROWN);
  if (fine) { gutter(m, f, LEFT, RIGHT, OUT - 0.02, SOFFIT + 0.11, BROWN); gutter(m, rear, -RIGHT, -LEFT, -B + OUT - 0.02, SOFFIT + 0.11, BROWN); for (const [p, q] of [[[17.5, OUT, 13.3], [16.96, 0.05, 13.07]], [[16.96, 0.05, 13.09], [16.96, 0.05, 10.2]]]) m.mesh.bar(f.at(...p), f.at(...q), 0.034, UPVC, near ? 9 : 5); }
}

// The terrace before the doors, its rail of upright pales between posts of all heights, and two pots
const POSTS = [[-1.45, 11.75], [0.33, 11.8], [2.24, 12.12], [3.23, 11.72], [3.58, 11.86], [5.7, 11.86]];
function terrace(m) {
  const f = M, fine = m.level > 1, near = m.level > 2, o = 2.4; m.box(f, -1.5, 9.3, 0, 2.6, 9.3, FLOOR - 0.02, PAVE, { back: true }); if (m.level < 1) return;
  for (const [u, y] of POSTS) block(m, f, u - 0.055, u + 0.055, o - 0.055, o + 0.055, 10.6, y, SAGE, { c: 0.008, back: true });
  if (fine) for (let i = 1; i < POSTS.length; i++) { const a = POSTS[i - 1][0], b = POSTS[i][0]; for (const y of [11.2, 11.63]) block(m, f, a, b, o - 0.03, o + 0.015, y - 0.03, y + 0.03, SAGE, { c: 0.005, back: true }); const n = Math.round((b - a) / 0.2); for (let k = 1; k < n; k++) { const u = a + ((b - a) * k) / n; block(m, f, u - 0.019, u + 0.019, o + 0.015, o + 0.04, 11.1, 11.67 + 0.02 * chance(k + i * 9), SAGE, { c: 0.003, back: true }); } }
  if (fine) for (const [u, p] of [[5.55, 1.2], [7.47, 1.2]]) { const [x, , z] = f.at(u, p, 0), y = FLOOR - 0.02; m.mesh.lathe({ x, z, sides: near ? 16 : 8, rings: [[0.15, y], [0.215, y + 0.33], [0.245, y + 0.335], [0.25, y + 0.46], [0.22, y + 0.46], [0.2, y + 0.4]], ...CLAY }); m.mesh.lathe({ x, z, sides: 8, rings: [[0.21, y + 0.4], [0.01, y + 0.42]], ...of('render', 0x4a3c2c) }); plant(m.mesh, [['geranium', x, z, y + 0.42, 0.42, u, 0]], m.level, true); }
}

// The cabbage palms, each on the trunk and with the heads P1466 shows: [u, o, foot, u, o, height of the fork], heads [u, o, height, size], flower heads [u, o, height, size, kind]
const PALMS = [
  { low: [-1.1, 2.7, 10.0], fork: [-1.32, 2.6, 13.0], r: 0.14, kind: 'crown', heads: [[-2.59, 2.7, 14.7, 1.35], [-1.66, 3.0, 14.4, 1.3], [-1.23, 2.2, 15.25, 1.6], [-2.13, 2.2, 15.2, 1.4], [-0.46, 2.6, 14.45, 1.35], [0.33, 2.7, 14.2, 1.25], [-0.78, 1.8, 14.95, 1.4]], flowers: [[-1.89, 2.5, 15.5, 0.75], [-2.49, 3.1, 14.9, 0.85], [-1.54, 3.3, 14.74, 0.8], [-0.08, 3.0, 14.87, 0.95], [0.89, 3.0, 14.31, 0.75], [-0.35, 3.2, 14.72, 0.7]], pale: true },
  { low: [27.15, -9.5, 11.3], fork: [26.95, -9.5, 14.41], r: 0.13, kind: 'crown', heads: [[26.52, -9.5, 15.5, 1.7], [27.47, -9.5, 15.6, 1.7], [26.95, -9.9, 15.2, 1.5]], flowers: [[26.14, -9.1, 15.13, 0.95], [25.58, -9.3, 15.25, 0.8], [27.46, -9.0, 15.5, 0.95], [28.1, -9.2, 15.55, 0.7]] },
  { low: [5.84, 19, 8.2], fork: [5.63, 19, 10.0], r: 0.17, kind: 'darkcrown', heads: [[4.73, 18.8, 11.9, 1.7], [6.3, 19.1, 11.85, 1.8], [5.18, 19.5, 11.05, 1.7], [6.92, 19.2, 11.1, 1.6], [3.65, 18.6, 12.2, 1.5], [5.06, 18.5, 12.6, 1.7], [5.9, 18.4, 12.2, 1.7]], flowers: [[4.81, 19.9, 11.17, 0.75], [6.77, 19.9, 11.66, 0.8], [7.86, 19.5, 10.45, 0.65], [5.32, 20, 10.5, 0.55], [3.96, 19.2, 12.15, 0.7]] },
  { low: [-3.2, 31, 7.2], fork: [-3.2, 31, 9.6], r: 0.17, kind: 'darkcrown', heads: [[-3.9, 31, 11.4, 1.7], [-2.7, 31.2, 11.6, 1.7], [-3.4, 30.4, 11.9, 1.6], [-4.6, 31.1, 10.8, 1.5]], flowers: [[-2.3, 31.8, 11.3, 0.75], [-3.6, 31.9, 11.1, 0.75]] },
];
function palms(m) {
  if (m.level < 0.5) return; const fine = m.level > 1, near = m.level > 2, xz = (u, o) => { const [x, , z] = M.at(u, o, 0); return [x, z]; }, rows = [];
  PALMS.forEach(({ low, fork, r, kind, heads, flowers, pale }, n) => {
    const S = near ? 11 : fine ? 7 : 4; if (fine) { const mid = low.map((v, i) => v * 0.45 + fork[i] * 0.55 + (i ? 0 : 0.05)); m.mesh.bar(M.at(...low), M.at(...mid), r, BARK, S); m.mesh.bar(M.at(...mid), M.at(...fork), r * 0.88, BARK, S); } else { const up = heads.reduce((q, h) => q.map((v, k) => v + h[k] / heads.length), [0, 0, 0]); m.mesh.bar(M.at(...low), M.at(...up), r, BARK, S); }
    heads.forEach(([u, o, y, s], i) => { const to = [u, o, y - s * 0.12], knee = fork.map((v, k) => v + (to[k] - v) * (k === 2 ? 0.45 : 0.65)); if (fine) { m.mesh.bar(M.at(...fork), M.at(...knee), r * 0.62, OLD, near ? 8 : 5); m.mesh.bar(M.at(...knee), M.at(...to), r * 0.5, OLD, near ? 8 : 5); rows.push([kind, ...xz(u, o), y, s * (n < 2 ? 1.25 : 1.4), i * 1.7 + n, 0]); if (near) rows.push([n < 2 ? kind : 'saltcrown', ...xz(u, o), y - 0.12, s * 1.1, i * 2.9 + n + 1, 0]); }
      else { const [x, z] = xz(u, o); m.mesh.lathe({ x, z, sides: 5, rings: [[0.001, y - s * 0.6], [s * 0.6, y - s * 0.15], [s * 0.45, y + s * 0.38], [0.001, y + s * 0.55]], ...of('render', n < 2 ? 0x66763c : 0x505e34) }); } });
    if (fine) { for (const [u, o, y, s] of flowers) for (let i = 0; i < 4; i++) { const a = i * 1.7 + u * 3; rows.push([pale ? 'creamplume' : 'tanplume', ...xz(u + Math.cos(a) * s * 0.27, o + 0.1 * i), y + Math.sin(a) * s * 0.2, s * (0.44 + 0.12 * chance(u * 7 + i)), u * 5 + i, 0]); } // each a spray of several
      // dead leaves hanging about the fork
      const dry = [0x9a8a62, 0x86754f, 0xb09c70].map((h) => of('render', h)), [x, z] = xz(fork[0], fork[1]); for (let i = 0, k = near ? 70 : 20; i < k; i++) { const t = i * 2.4, c = Math.cos(t), s = Math.sin(t), q = r + 0.1 * chance(i), y = fork[2] + 0.25 - 0.5 * chance(i * 1.7), l = 0.4 + 0.45 * chance(i * 5.3), w = near ? 0.016 : 0.035, R = q + 0.14; m.mesh.blade([[x + c * q - s * w, y, z + s * q + c * w], [x + c * q + s * w, y, z + s * q - c * w], [x + c * R, y - l, z + s * R]], [c, 0.3, s], dry[i % 3], [0.8, 0.8, 0.6]); } }
  });
  m.mesh.bar(M.at(7.8, 6.1, 9.3), M.at(7.8, 6.1, 12.2), 0.13, BARK, near ? 9 : 5); for (const [k, y, z] of [['crown', 12.35, 2.3], ['crown', 12.2, 2.2], ['saltcrown', 12.05, 2.1]]) if (near || y > 12.1) rows.push([k, ...xz(7.8, 6.1), y, z, y * 9, 0]); plant(m.mesh, rows, m.level, true);
}

function garden(m) {
  if (m.level < 1) return; const fine = m.level > 1, G = OWN.gardens.soleil; plant(m.mesh, fine ? G : G.filter(([kind], i) => (/flax/.test(kind) ? i % 6 === 0 : /laurel|roundbush|hebe/.test(kind))), m.level, true);
}

export const SOLEIL_DOR = { 232244406: (mesh, level) => { const m = new Maker(mesh, level); house(m); terrace(m); palms(m); garden(m); } };
