// The bank below Soleil d'Or, Bryher, from the beach to the clipped hedge over it, and the low shed behind that hedge (OpenStreetMap 232235950), whose grey roof stands over the hedge in P1466.
// Boulders: each is the outline P1466 shows, laid where the laser survey's ground meets its foot, and rounded towards the beach; how deep each is behind its face is judged.
// What grows on the bank is where the photograph has it: Hottentot fig with cream flowers at both ends, long straw grass over the biggest boulder, a dead white patch at the foot. Beyond the picture's edges it is carried on.
// The shed: roof from P1466 and the survey; walls of dark boards, white boards up its gable and a white door frame from P627, over the water, so only roughly. Its back and far end are not in any photograph.
// Drawn with the shed and not with the house, as it is nearer to the beach. u runs along the house's front from its south corner, o out to the sea: the frame of soleildor.js.
import { plant, clippedHedge } from '../garden.js';
import { block, chance, shiplap } from '../kit.js';
import { Frame, Maker, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { crag } from '../kit/yardwalls.js';
import { mat } from '../kit/planting.js';
import { of } from '../kit/basics.js';

export const M = new Frame(-1900.96, -5317.42, -0.2689, -0.9632);
const xz = (u, o) => { const [x, , z] = M.at(u, o, 0); return [x, z]; };
// The ground in the laser survey, dm: every 2 m along from u = -84, every metre out from o = 66
const LAND = [[51,51,52,56,61,63,62,61,60,57,57,55,51,50,52,52,51,49,45,41,37,34,32,32,30,29,28,27,26],[51,51,50,52,56,58,58,57,58,57,57,54,51,51,53,52,50,48,44,41,37,34,32,31,30,29,28,26,25],[51,51,51,52,53,54,54,54,55,55,53,52,50,51,52,51,49,46,42,39,35,32,31,30,29,28,26,25,24],[51,51,51,52,53,55,54,54,53,52,51,51,52,53,52,50,48,45,42,38,35,32,30,29,28,27,26,24,23],[51,51,51,51,51,52,52,53,52,52,53,54,55,55,55,52,50,46,42,38,34,31,29,28,27,26,24,23,22],[51,52,52,51,51,51,52,52,53,53,54,55,57,57,56,51,48,46,42,38,34,30,29,28,26,25,24,22,21],[51,51,52,52,51,51,52,53,53,53,53,56,59,58,55,52,49,46,42,37,31,29,28,27,26,24,23,22,20],[51,51,52,52,52,51,52,53,53,53,54,57,59,58,54,50,47,44,40,34,30,28,27,26,25,23,22,21,20],[51,51,51,51,51,51,51,53,52,52,53,56,56,53,53,52,48,43,38,32,29,27,26,25,24,22,21,20,19],[51,51,51,51,51,51,52,53,53,53,53,53,52,51,50,49,44,39,35,31,28,26,25,24,23,22,20,19,18],[51,51,51,51,51,51,51,52,53,52,52,51,49,48,46,42,38,35,32,30,28,26,25,24,22,21,20,19,17],[51,51,50,51,51,51,51,50,49,48,47,46,44,42,39,37,35,33,31,29,27,25,24,22,22,21,19,18,17],[50,50,50,50,50,50,50,49,48,47,46,44,42,40,38,36,34,32,30,28,26,25,23,22,21,20,19,17,16],[50,50,50,51,51,51,51,51,51,49,47,45,42,40,38,36,34,32,29,27,25,24,23,22,21,19,18,17,16],[49,50,51,51,52,51,51,51,51,50,47,45,43,40,38,36,34,31,28,26,24,23,22,21,20,19,18,17,15],[49,50,51,51,51,51,52,52,51,50,48,46,43,41,39,36,33,30,27,25,24,23,22,21,19,18,17,16,15],[48,49,50,51,51,51,52,52,51,51,50,48,46,42,36,33,31,28,26,25,24,23,21,20,19,18,17,16,15],[48,48,49,50,52,52,52,53,52,50,48,46,43,37,34,31,29,27,26,24,23,22,21,20,19,18,17,16,14],[48,48,49,51,52,53,52,51,49,47,45,42,39,35,32,30,28,27,26,24,23,22,21,20,19,18,16,15,14],[47,48,49,51,52,51,49,47,45,44,42,38,35,33,31,29,28,27,25,24,23,22,21,20,19,17,16,15,14],[47,48,49,51,50,48,47,45,43,41,38,35,33,31,30,29,28,26,25,24,23,22,21,20,19,17,16,15,14],[47,48,49,49,48,48,48,47,45,42,39,36,33,31,30,29,28,26,25,24,23,22,21,20,19,18,16,15,14],[48,48,48,48,48,48,48,48,48,45,42,38,34,31,29,28,27,26,25,24,23,22,21,20,19,18,16,15,14]];
const land = (u, o) => { const i = Math.min(LAND.length - 1.001, Math.max(0, (u + 84) / 2)), j = Math.min(LAND[0].length - 1.001, Math.max(0, o - 66)), a = Math.floor(i), b = Math.floor(j), s = i - a, t = j - b; return ((LAND[a][b] * (1 - s) + LAND[a + 1][b] * s) * (1 - t) + (LAND[a][b + 1] * (1 - s) + LAND[a + 1][b + 1] * s) * t) / 10; };

// [u, o, colour, outline as seen from the beach: metres to the right of that place, height over the sea]
const STONES = [
  [-69.6,84.35,0,[[-0.21,4.22],[-0.11,4.2],[0.16,4.21],[0.24,4.13],[0.15,4.03],[0.07,3.97],[-0.01,3.75],[-0.08,3.75],[-0.09,3.99],[-0.13,4.15]]],
  [-66.21,82.85,0,[[-0.28,4.31],[-0.13,4.33],[0.13,4.28],[0.29,4.26],[0.25,4.13],[0.06,4.05],[-0.09,4.1],[-0.22,4.16]]],
  [-66.21,83.11,0,[[-0.17,4.03],[0.07,4.08],[0.13,4.02],[0.09,3.94],[-0.11,3.92]]],
  [-66.96,84.3,0,[[-0.31,3.92],[-0.1,3.98],[0.15,3.97],[0.24,3.85],[0.26,3.68],[0.21,3.45],[-0.07,3.49],[-0.13,3.68],[-0.25,3.79]]],
  [-66.6,84.74,0,[[-0.45,3.99],[-0.24,4.14],[-0.11,4.19],[-0.01,4.05],[0.22,3.8],[0.43,3.63],[0.49,3.46],[0.44,3.25],[0.13,3.23],[-0.2,3.3],[-0.37,3.45],[-0.33,3.72]]],
  [-63.71,82.22,1,[[-0.04,3.93],[0.1,4.02],[0.19,3.89],[0.2,3.71],[-0.02,3.63],[-0.24,3.67],[-0.19,3.8]]],
  [-61.67,80.68,1,[[-0.26,4.22],[-0.0,4.38],[0.2,4.4],[0.28,4.28],[0.29,4.03],[0.1,3.75],[-0.06,3.71],[-0.27,3.8],[-0.29,4.03]]],
  [-65.57,84.57,1,[[-0.22,3.62],[-0.07,3.67],[0.12,3.68],[0.18,3.54],[0.2,3.32],[0.11,3.23],[-0.12,3.24],[-0.2,3.33]]],
  [-63.68,83.04,0,[[-0.29,3.66],[0.26,3.66],[0.26,3.5],[-0.01,3.39],[-0.23,3.42]]],
  [-61.75,81.14,2,[[-0.18,3.73],[-0.07,3.86],[0.1,3.95],[0.21,3.82],[0.09,3.64],[-0.14,3.62]]],
  [-65.55,85.26,1,[[-0.33,3.16],[-0.1,3.37],[0.13,3.45],[0.27,3.37],[0.32,3.02],[-0.29,3.01]]],
  [-63.05,83.74,0,[[-0.7,3.7],[-0.49,3.87],[-0.23,4.02],[0.06,4.15],[0.3,4.08],[0.52,3.88],[0.69,3.53],[0.64,3.24],[0.51,3.18],[0.16,3.34],[-0.28,3.5],[-0.54,3.48],[-0.65,3.57]]],
  [-64.4,85.22,1,[[-0.57,3.44],[-0.32,3.52],[0.02,3.39],[0.21,3.26],[0.57,3.17],[0.62,2.98],[-0.54,2.97]]],
  [-57.97,82.52,1,[[-0.23,3.49],[0.08,3.64],[0.16,3.58],[0.15,3.42],[0.03,3.28],[-0.18,3.37]]],
  [-58.23,83.25,1,[[-0.24,3.42],[-0.05,3.56],[0.21,3.37],[0.25,3.2],[-0.03,3.09],[-0.15,3.19]]],
  [-59.91,84.25,0,[[-0.39,3.21],[-0.18,3.37],[0.09,3.32],[0.45,3.13],[0.36,2.97],[0.04,2.95],[-0.37,3.07]]],
  [-58.74,84.16,0,[[-0.48,2.9],[-0.32,3.1],[0.05,3.18],[0.33,3.07],[0.41,2.88]]],
  [-58.13,84.06,1,[[-0.3,3.32],[-0.02,3.34],[0.25,3.18],[0.27,2.9],[0.02,2.93],[-0.21,3.18]]],
];
const VIEW = [0.6667, -0.7453]; // the way P1466 looks, in u and o
const TONES = [[0xbdb9b1, 0xb1ada5, 0xc9c5bc], [0xbfb5a2, 0xc9bfad, 0xb3a893], [0xbb9d6c, 0xc4a878, 0xae9060]].map((l) => l.map(lin)), RUST = lin(0xb08443), DARK = lin(0x77705f);

function stone(m, [u, o, tone, line], n) {
  const near = m.level > 2, [x, z] = xz(u, o), r = [-VIEW[1], VIEW[0]], f = new Frame(x, z, M.t[0] * r[0] + M.n[0] * r[1], M.t[1] * r[0] + M.n[1] * r[1]), q = (i) => chance(n * 7.3 + i * 3.1);
  const us = line.map((p) => p[0]), ys = line.map((p) => p[1]), mid = [(Math.min(...us) + Math.max(...us)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], w = Math.max(...us) - Math.min(...us), h = Math.max(...ys) - Math.min(...ys), D = 0.42 * Math.min(w, h * 1.6), across = near ? 30 : m.level > 1 ? 14 : 8;
  // the outline walked round in even steps, its corners a little worn
  const legs = line.map((p, i) => Math.hypot(line[(i + 1) % line.length][0] - p[0], line[(i + 1) % line.length][1] - p[1])), all = legs.reduce((a, b) => a + b, 0), on = (d) => { d = ((d % all) + all) % all; let i = 0; while (d > legs[i]) d -= legs[i++]; const a = line[i], b = line[(i + 1) % line.length], t = d / legs[i]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
  const edge = Array.from({ length: across }, (_, i) => { const d = (all * i) / across, e = all * 0.028, [a, b, c] = [on(d - e), on(d), on(d + e)]; return [0, 1].map((k) => a[k] * 0.25 + b[k] * 0.5 + c[k] * 0.25); });
  // how far it stands out towards the beach: a dome cut by a few planes, as granite breaks
  const cuts = Array.from({ length: 5 }, (_, i) => { const a = q(i) * 6.28, s = 0.35 + 0.75 * q(i + 9); return [Math.cos(a) * s, Math.sin(a) * s, D * (0.55 + 0.4 * q(i + 20))]; }), peak = [mid[0] + w * 0.12 * (q(30) - 0.5), mid[1] - h * 0.08];
  const rings = near ? [1, 0.97, 0.88, 0.72, 0.5, 0.25] : m.level > 1 ? [1, 0.9, 0.6] : [1, 0.6], out = (p, k) => { let d = D * Math.sqrt(Math.max(0, 1 - k ** 2.6)); for (const [a, b, c] of cuts) d = Math.min(d, Math.max(0, c - a * (p[0] - mid[0]) - b * (p[1] - mid[1]))); return d + (near && k < 1 ? 0.012 * Math.sin(p[0] * 17 + n) * Math.sin(p[1] * 15 - n) : 0); };
  const P = [], K = [], UV = [], tri = [], base = TONES[tone][Math.floor(q(40) * 3)];
  let half = 0; for (const s of [1, -1]) { // its face, then its back
    if (s < 0) half = tri.length;
    const from = P.length, list = s > 0 ? rings : rings.filter((_, i) => i % 2 === 0), put = (p, k) => { const d = s * out(p, k) * (s > 0 ? 1 : 1.25); P.push(f.at(p[0], d, p[1])); const t = Math.min(1, Math.max(0, (p[1] - (mid[1] - h / 2)) / h)), rust = Math.max(0, Math.sin(p[0] * 3.1 + n * 1.7) * Math.sin(p[1] * 4.3 + n) - 0.45) * (tone ? 1.3 : 0.5), low = Math.max(0, 0.3 - t) * 1.6, g = 0.9 + 0.12 * t + 0.09 * (chance(p[0] * 91 + p[1] * 37) - 0.5); K.push(base.map((v, i) => { v += (RUST[i] - v) * Math.min(0.8, rust); return (v + (DARK[i] - v) * low) * g; })); UV.push([p[0] * 1.3 + d * 0.8 + n, p[1] * 1.3 + d * 0.5]); };
    for (const k of list) for (const e of edge) put([peak[0] + (e[0] - peak[0]) * k, peak[1] + (e[1] - peak[1]) * k], k); put(peak, 0);
    for (let j = 0; j < list.length; j++) for (let i = 0; i < across; i++) { const a = from + j * across + i, b = from + j * across + ((i + 1) % across), end = j === list.length - 1, c = end ? P.length - 1 : a + across, d = end ? c : b + across; for (const t of end ? [[a, b, c]] : [[a, b, d], [a, d, c]]) tri.push(...t); }
  }
  // each triangle turned to face out of the stone, the face's towards the beach and the back's away from it; normals shared by all that meet at a place
  const sum = new Map(), key = (p) => p.map((v) => Math.round(v * 500)).join(); for (let i = 0; i < tri.length; i += 3) {
    const [a, b, c] = [P[tri[i]], P[tri[i + 1]], P[tri[i + 2]]], v = b.map((t, k) => t - a[k]), y = c.map((t, k) => t - a[k]), g = [v[1] * y[2] - v[2] * y[1], v[2] * y[0] - v[0] * y[2], v[0] * y[1] - v[1] * y[0]]; if ((g[0] * f.n[0] + g[2] * f.n[1]) * (i < half ? 1 : -1) < 0) { [tri[i + 1], tri[i + 2]] = [tri[i + 2], tri[i + 1]]; g.forEach((t, k) => { g[k] = -t; }); }
    for (const p of [a, b, c]) { const k = key(p), q = sum.get(k) ?? [0, 0, 0]; sum.set(k, q.map((t, j) => t + g[j])); } }
  m.mesh.patch(P, P.map((p) => { const g = sum.get(key(p)), l = Math.hypot(...g) || 1; return g.map((t) => t / l); }), K, UV, tri, LAYER.concrete);
}

function bank(m) {
  if (m.level < 1) return; const fine = m.level > 1, near = m.level > 2, step = near ? 0.4 : fine ? 1.2 : 4;
  STONES.forEach((s, n) => (fine || n === 4 || n === 11 || n === 12) && stone(m, s, n));
  // the head of the bank, all sorts grown together; it ends behind the boulders
  const EDGE = [[-82, 84.9], [-67.3, 84.6], [-66.6, 82.5], [-63.7, 81.8], [-61.9, 80.3], [-61, 80.3], [-60.2, 82], [-58, 82.3], [-42, 82.6]], foot = (u) => { const i = Math.max(1, EDGE.findIndex(([v]) => v >= u)), [[a, p], [b, q]] = [EDGE[i - 1], EDGE[i]]; return p + ((q - p) * (u - a)) / (b - a); };
  mat(m, M, [-82, -42], () => 70.9, foot, land, { rough: 0.8, step, thick: 95, tall: 0.3, long: 0.42, leaf: 0.5, leaves: [0x5d7032, 0x6f8138, 0x4c6029, 0x7f8c46, 0x46582a, 0x87944f], under: [0x55652f, 0x65733a, 0x475727], blades: [0x8d8c5a, 0x6d7f48, 0x7a7d4c, 0x5f7440] });
  if (!fine) return;
  // Hottentot fig in two sheets, its tips turning red
  const fig = { rough: 0.45, step, thick: 300, tall: 0, leaf: 0.45, leaves: [0x35531f, 0x416226, 0x2c451a, 0x4c6b2b, 0x35531f, 0x3a5a22, 0x2f4a1c, 0x456528, 0x7a4a2a], under: [0x2f451c, 0x3a5222, 0x293c18] }, up = (more) => (u, o) => land(u, o) + more;
  mat(m, M, [-73.5, -66.6], (u) => 81.6 + Math.max(0, u + 69) * 0.75, (u) => 85.6 - Math.max(0, u + 69.5) * 0.12, up(0.14), fig); mat(m, M, [-57.4, -47.5], (u) => 80.9 - Math.min(2, (u + 57.4) * 0.5), () => 82.9, up(0.14), fig);
  const rows = [], put = (kind, u, o, size, lift = 0) => rows.push([kind, ...xz(u, o), land(u, o) + lift, size, u * 3 + o, 0]), CREAM = [0xf0e6b4, 0xf4edd0, 0xe8d77c, 0xefd9c0].map((h) => of('render', h));
  for (let i = 0; i < 150; i++) { const left = i % 3 > 0, u = left ? -73.2 + 6.4 * chance(i * 3.1) : -57 + 9 * chance(i * 3.1), o = left ? 82 + Math.max(0, u + 69) * 0.75 + (3.3 - Math.max(0, u + 69) * 0.8) * chance(i * 5.7) : 80.2 + 2.6 * chance(i * 5.7), [x, z] = xz(u, o), y = land(u, o) + 0.36 + 0.09 * chance(i), r = 0.045, look = CREAM[i % 4];
    m.mesh.blade(Array.from({ length: near ? 12 : 5 }, (_, k, l = near ? 12 : 5) => { const a = (k / l) * 6.283, q = r * (near && k % 2 ? 0.75 : 1); return [x + Math.cos(a) * q, y + 0.02 * Math.sin(a * 2 + i), z + Math.sin(a) * q]; }), [0.35, 0.85, -0.2], look); }
  // the long straw grass that hangs over the boulders, thickest above the biggest; the dead white patch
  const blades = (n, at, [lo, hi], looks, wide, droop, stand = 0.78) => { for (let i = 0; i < n; i++) { const [u, o] = at(i), [x, z] = xz(u, o), y = land(u, o) + 0.05, l = lo + (hi - lo) * chance(i * 2.3 + n), a = 6.283 * chance(i * 4.1 + n), lean = (0.25 + 0.75 * chance(i * 6.7)) * l, dx = Math.cos(a) * 0.55 + M.n[0] * droop, dz = Math.sin(a) * 0.55 + M.n[1] * droop, s = [-Math.sin(a) * wide, Math.cos(a) * wide], h = l * stand * (stand < 0.5 ? 0.4 + 1.2 * chance(i * 8.3) : 1), mid = [x + dx * lean * 0.45, y + h, z + dz * lean * 0.45]; const A = [mid[0] + s[0] * 0.75, mid[1], mid[2] + s[1] * 0.75], B = [mid[0] - s[0] * 0.75, mid[1], mid[2] - s[1] * 0.75], N = [dx * 0.5, 0.8, dz * 0.5], look = looks[i % looks.length]; m.mesh.blade([[x - s[0], y, z - s[1]], [x + s[0], y, z + s[1]], A, B], N, look, [0.5, 0.5, 1, 1]); m.mesh.blade([B, A, [x + dx * lean, y + h * 0.86, z + dz * lean]], N, look, [1, 1, 1.15]); } };
  const many = near ? 1 : 0.35, STRAW = [0xa39870, 0x8c8556, 0xb0a47c, 0x7f8450, 0x94865c, 0x6f7a46].map((h) => of('render', h)), GREEN = [0x62783e, 0x718648, 0x536a38, 0x7e8c54].map((h) => of('render', h)), WHITE = [0xdfd9cc, 0xcabfac, 0xebe6dc, 0xa89a84].map((h) => of('render', h));
  blades(Math.round(5200 * many), (i) => { const t = chance(i * 1.9), a = 6.28 * chance(i * 3.7), r = Math.sqrt(chance(i * 5.3)); return [-64.2 + t * 4 + Math.cos(a) * r * 1.0, 81.2 - t * 4.4 + Math.sin(a) * r * 0.9]; }, [0.45, 0.95], STRAW, near ? 0.006 : 0.016, 0.8);
  blades(Math.round(3600 * many), (i) => [-78 + 35 * chance(i * 1.7), 72 + 8.5 * chance(i * 3.3)], [0.35, 0.7], [...GREEN, ...GREEN, STRAW[0]], near ? 0.006 : 0.018, 0.4);
  for (const [cu, co, size, n] of [[-59.7, 82.4, 0.75, 1500], [-58.7, 82.5, 0.7, 1300], [-60.4, 82.7, 0.45, 500], [-58, 82.9, 0.4, 400], [-59.2, 83.1, 0.6, 600]]) blades(Math.round(n * many), (i) => { const a = 6.28 * chance(i * 3.9 + cu), r = Math.sqrt(chance(i * 2.1 + co)); return [cu + Math.cos(a) * r * size, co + Math.sin(a) * r * size * 0.6]; }, [0.15, 0.2 + 0.4 * size], WHITE, near ? 0.013 : 0.03, 0.3, 0.32);
  // the green shrubs by the big boulder, geraniums at their foot, pink mesembryanthemum on the right, tufts everywhere
  for (const [u, o, s] of [[-60.3, 79.6, 0.8], [-59.7, 78.7, 0.95], [-59.2, 77.6, 0.85], [-58.8, 79.3, 0.7], [-57.6, 78.0, 0.75], [-56.6, 79.6, 0.7], [-55.4, 78.6, 0.65], [-65.8, 78.2, 0.6], [-68.5, 77.4, 0.7]]) put(u > -59.5 && s < 0.8 ? 'bramble' : 'leafy', u, o, s, 0.1);
  // bramble, bracken and young shrubs all over the bank, and thick against the foot of the hedge but for a bare dark gap in the middle
  const KINDS = ['mirrorbush', 'olearia', 'roundbush', 'mirrorbush', 'bramble', 'heathery']; for (let i = 0; i < 150; i++) { const u = -80 + 37 * chance(i * 5.1), o = 73 + 7.2 * chance(i * 7.3); if (u > -65.5 && u < -59.5 && o > 76.5) continue; put(KINDS[i % 6], u, o, 0.38 + 0.42 * chance(i * 2.9), 0.12); }
  for (let u = -80, i = 0; u < -42; u += 0.62, i++) if (u < -56.2 || u > -49.5) put(KINDS[(i * 5) % 6], u, 71.7 + 0.8 * chance(i * 3.3), 0.8 + 0.45 * chance(i * 1.3), 0.1);
  for (const [u, o] of [[-61.2, 80.4], [-60.7, 80.7], [-61.5, 79.9]]) put('geranium', u, o, 0.5, 0.05); for (const [u, o] of [[-53.9, 77.2], [-53.2, 77.0], [-52.2, 78.0], [-51.4, 78.3], [-50.6, 78.6], [-54.6, 77.6]]) put('mesem', u, o, 0.42, 0.3); for (let i = 0; i < 26; i++) put('tuft', -80 + 36 * chance(i * 2.9), 72.5 + 8 * chance(i * 4.3), 0.4 + 0.3 * chance(i), 0.15);
  plant(m.mesh, near ? rows : rows.filter((_, i) => i % 2 === 0), m.level, true);
  // the white stones of the beach's head, a few under each boulder and a scatter all along
  const PEBBLES = [0xd2c8ba, 0xc4b8a8, 0xdcd4c8, 0xb8a894, 0xcbb49c].map(lin), small = { level: near ? 2 : 1, mesh: m.mesh }; for (let i = 0; i < (near ? 260 : 60); i++) { const u = -71 + 17 * chance(i * 2.7), t = chance(i * 4.9), o = 85.0 + t * 1.6 - Math.max(0, u + 66) * 0.12, r = 0.045 + 0.12 * chance(i * 7.1) ** 2.5; crag(small, [...xz(u, o)].reduce((a, v, k) => (k ? [a[0], 0, v] : [v]), []), r, land(u, o) + r * 0.75, i + 60, PEBBLES); }
}

// The hedge along the bank's head, clipped square, white with flower on its top (escallonia, by its look)
function hedge(m) {
  const line = [[-63, 70.6], [-57.6, 70.1], [-52, 69.6], [-46, 69.3], [-40, 69.2], [-34.5, 69.0]].map(([u, o]) => [...xz(u, o), land(u, o) - 0.62]), high = 2.2, wide = 1.7;
  clippedHedge(m.mesh, line, { high, wide, tint: [0x6a833c, 0x587332, 0x829850, 0x48612b], under: 0x2c3b1c, leaf: 0.95, coat: m.level > 2 ? 1.8 : 0.6 }, m.level); if (m.level < 2) return;
  const near = m.level > 2, F = [0xf0ebcf, 0xe3dcb4, 0xf5f1de].map((h) => of('render', h)), n = near ? 17000 : 2400, w = near ? 0.026 : 0.055; // every flower a pinch of petals
  for (let i = 0; i < n; i++) { const t = chance(i * 1.9) * (line.length - 1), k = Math.floor(t), [a, b] = [line[k], line[k + 1]], s = t - k, l = Math.hypot(b[0] - a[0], b[2 - 1] - a[1]), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], side = [-d[1], d[0]], q = chance(i * 3.7), clump = Math.sin(t * 9) * Math.sin(t * 23 + 1) > -0.45, top = q < 0.5, down = top ? 0 : chance(i * 5.9) ** 2 * 1.3; if (!clump && !top) continue; const v = top ? (chance(i * 7.7) - 0.5) * wide : (chance(i * 2.2) < 0.5 ? 1 : -1) * (wide / 2 + 0.03), p = [a[0] + (b[0] - a[0]) * s + side[0] * v, a[2] + (b[2] - a[2]) * s + high + 0.03 - down, a[1] + (b[1] - a[1]) * s + side[1] * v];
    m.mesh.blade([[p[0] - w, p[1], p[2] - w * 0.6], [p[0] + w * 0.7, p[1] - w * 0.4, p[2] - w], [p[0] + w, p[1] + w * 0.6, p[2] + w * 0.6], [p[0] - w * 0.6, p[1] + w, p[2] + w]], top ? [0, 1, 0] : [side[0] * Math.sign(v), 0.4, side[1] * Math.sign(v)], F[i % 3]); }
}

const S = new Frame(-1850.08, -5291.28, 0.261, 0.9653), SL = 15.4, MID = -2.39, TOP = 8.76, FALL = 0.45, BACK = -5.05;
function shed(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, WOOD = of('boards', 0x4a3d33), WHITE = of('render', 0xe9e8e4), ROOF = of('concrete', 0xb3b1b8), ROLL = of('concrete', 0xc3c1c6), DARKER = of('concrete', 0x8b8990), y = (o) => TOP - Math.abs(o - MID) * FALL, rear = S.back(0, 0), foot = 4.6;
  const door = { u0: 1.6, u1: 3.5, y0: 5.35, y1: 7.35, style: 'door', kind: 'boards', paint: of('boards', 0x4f4238), frame: WHITE, sill: false, step: false, deep: 0.05 }, pane = (u0, u1) => ({ u0, u1, y0: 6.3, y1: 7.15, style: { split: [0.5] }, make: 'casement', paint: WHITE, frame: 0.06, deep: 0.05, sill: false, ajar: false });
  m.wall(S, { u0: 0, u1: SL, y0: foot, top: [[0, y(0) - 0.03], [SL, y(0) - 0.03]], look: WOOD, holes: some ? [pane(3.4, 4.5), pane(10.2, 11.3)] : [] }); m.wall(rear, { u0: -SL, u1: 0, o: -BACK, y0: foot, top: [[-SL, y(BACK) - 0.03], [0, y(BACK) - 0.03]], look: WOOD });
  for (const [u, way] of [[0, -1], [SL, 1]]) { const g = S.across(u, 0, way), s = -way, line = [[BACK, y(BACK)], [MID, TOP], [0, y(0)]].map(([o, h]) => [s * o, h - 0.03]).sort((a, b) => a[0] - b[0]); m.wall(g, { u0: line[0][0], u1: line[2][0], y0: foot, top: line, look: WOOD, holes: some && way > 0 ? [door] : [] });
    if (some) for (const [a, b] of [[MID, 0.3], [MID, BACK - 0.3]]) { const w = 0.17; m.flat(g, [[s * a, 0.19, y(a) - w], [s * b, 0.19, y(b) - w], [s * b, 0.19, y(b) + 0.02], [s * a, 0.19, y(a) + 0.02]], [0, 1, 0], way > 0 ? WHITE : ROLL); m.flat(g, [[s * a, 0, y(a) - w], [s * b, 0, y(b) - w], [s * b, 0.19, y(b) - w], [s * a, 0.19, y(a) - w]], [0, 0, -1], WOOD); } }
  // the roof: flat grey sheets with a joint every 1.2 m, a rolled cap along the ridge and up the edges
  for (const [end, s] of [[0.3, 1], [BACK - 0.3, -1]]) { m.flat(S, [[-0.18, MID, TOP + 0.03], [SL + 0.18, MID, TOP + 0.03], [SL + 0.18, end, y(end) + 0.03], [-0.18, end, y(end) + 0.03]], [0, s * FALL, 1], { ...ROOF, whole: true }); m.flat(S, [[-0.18, end, y(end) - 0.05], [SL + 0.18, end, y(end) - 0.05], [SL + 0.18, end, y(end) + 0.03], [-0.18, end, y(end) + 0.03]], [0, s, 0], DARKER); m.flat(S, [[-0.18, end, y(end) - 0.05], [SL + 0.18, end, y(end) - 0.05], [SL + 0.18, end - s * 0.35, y(end) - 0.02], [-0.18, end - s * 0.35, y(end) - 0.02]], [0, 0, -1], WOOD);
    if (fine) { for (let u = 1.1; u < SL; u += 1.2) m.flat(S, [[u, MID, TOP + 0.036], [u + 0.03, MID, TOP + 0.036], [u + 0.03, end, y(end) + 0.036], [u, end, y(end) + 0.036]], [0, s * FALL, 1], DARKER); for (const u of [-0.12, SL + 0.12]) m.mesh.bar(S.at(u, MID, TOP + 0.03), S.at(u, end, y(end) + 0.03), 0.06, ROLL, near ? 8 : 4); } }
  if (fine) m.mesh.bar(S.at(-0.2, MID, TOP + 0.05), S.at(SL + 0.2, MID, TOP + 0.05), 0.095, ROLL, near ? 10 : 5);
  if (near) { shiplap(m, S, { o: 0, y0: 5.2, y1: y(0) - 0.06, span: () => [0.02, SL - 0.02], holes: [pane(3.4, 4.5), pane(10.2, 11.3)] }, WOOD, { high: 0.17, thick: 0.018, seed: 4, vary: 0.12 }); for (const u of [0.05, SL - 0.05]) block(m, S, u - 0.06, u + 0.06, 0, 0.03, 5, y(0) - 0.05, u > 1 ? WHITE : WOOD, { c: 0.004 }); }
}

export const SOLEIL_BEACH = { 232235950: (mesh, level) => { const m = new Maker(mesh, level); shed(m); hedge(m); bank(m); } };
