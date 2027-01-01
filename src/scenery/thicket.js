// Wild growth against a house or along a lane, for close to: a bank of bracken whose fronds lap over each other and arch down to the ground, small oval leaves at its foot, long grass, an airy shrub one can see through.
// First made for The Forge, Bryher (P1082). Leaves are one-sided where only one side can be seen, half the triangles of garden.js's. All sizes are metres, in a Frame: u along, o out, y up. No three.js.
import { sways } from './sway.js';
import { leafy } from '../app/air.js';
import { chance } from './kit.js';
import { noise, sheet } from './hewn.js';
import { lin } from './looks.js';
import { LAYER } from './textures.js';

const leaf = (hex) => ({ layer: LAYER.render, color: lin(hex).map((v, i) => v * leafy[i] * 1.15) }), mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };
export const FROND = [0x3f6a2b, 0x4b7a30, 0x5a8a38, 0x35602a, 0x679440].map(leaf), BRAMBLE = [0x4e7a30, 0x5c8a38, 0x3d6828, 0x6d9640, 0x476f2c].map(leaf), GRASS = [0x6f9a34, 0x7fae3c, 0x5f8a2e, 0x8cb548, 0x6b8f3a].map(leaf);
const HEART = leaf(0x1d2e16), HULL = leaf(0x3a5529), world = (f, [a, b, c]) => [f.t[0] * a + f.n[0] * b, c, f.t[1] * a + f.n[1] * b];

// One frond from p [u, o, y], towards `turn` (0 along u, a quarter turn out along o), `long`; rise: how steeply it starts, fall: how far it has turned over at its tip, radians.
export function frond(m, f, p, { turn, long, rise = 1.15, fall = 1.9, shade = 1, pairs = 15, once = false, seed = 1, looks = FROND }) {
  const c = Math.cos(turn), s = Math.sin(turn), n = 7, line = [p], look = looks[Math.floor(chance(seed * 5.1) * looks.length)], bend = 0.5 * (chance(seed * 2.3) - 0.5), dirs = []; let q = p;
  for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, e = rise - fall * k ** 1.25, d = [c * Math.cos(e) - s * bend * k, s * Math.cos(e) + c * bend * k, Math.sin(e)], l = long / n; dirs.push(d); q = q.map((v, j) => v + d[j] * l); line.push(q); }
  const on = (k) => { const t = Math.min(n - 1e-6, Math.max(0, k * n)), i = Math.floor(t); return [mix(line[i], line[i + 1], t - i), dirs[i]]; }, W = (v) => f.at(...v);
  for (let i = 0; i < n; i += 2) { const a = line[i], b = line[Math.min(n, i + 2)], w = 0.0045; m.mesh.blade([W([a[0] - s * w, a[1] + c * w, a[2]]), W([a[0] + s * w, a[1] - c * w, a[2]]), W([b[0], b[1], b[2]])], world(f, [c * 0.3, s * 0.3, 0.9]), looks[2], [0.75 * shade, 0.75 * shade, shade]); }
  for (let j = 0; j < pairs; j++) {
    const t = (j + 0.6) / pairs, k = 0.2 + 0.8 * t, [b, d] = on(k), w = long * 0.27 * Math.min(1, 0.6 + t * 2.6) * (1 - t) ** 0.85 + 0.012, half = (long * 0.8 * 0.5) / pairs * (pairs < 8 ? 1.7 : 1.08), up = unit([-d[2] * c, -d[2] * s, Math.hypot(d[0], d[1]) + 0.25]), dark = shade * (0.55 + 0.5 * k + 0.2 * (chance(seed * 9 + j) - 0.5));
    for (const g of [1, -1]) { // a leaflet: narrow at the stalk, widest soon after, drawn out to a point, sloping forward and hanging a little
      const r = chance(seed + j * 3 + g), hang = 0.2 + 0.3 * r, side = [-s * g, c * g, 0], to = (x, y) => b.map((v, i) => v + side[i] * w * x * 0.94 + d[i] * (w * x * 0.42 + half * y) - (i === 2 ? w * hang * x * x : 0)), N = world(f, unit([up[0] + side[0] * (0.1 + 0.3 * r), up[1] + side[1] * (0.1 + 0.3 * r), up[2]])), sh = [dark * 0.62, dark * 0.95, dark * (1.1 + 0.3 * r), dark * 0.95], pts = [to(0, -0.3), to(0.3, -0.98), to(1, 0.15), to(0.26, 0.9)];
      if (once && g < 0) { pts.reverse(); sh.reverse(); } m.mesh.blade(pts.map(W), N, look, sh, once);
    }
  }
}

// Oval leaves lying outward on something: at p, facing `out` [u, o, y], `size` long
export function oval(m, f, p, out, size, look, shade, seed, both = false, plain = false) { // plain: four corners and not six, for leaves seen small or by the thousand
  const n = unit(out), a = chance(seed) * 6.28318, h = Math.abs(n[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], x = unit([h[1] * n[2] - h[2] * n[1], h[2] * n[0] - h[0] * n[2], h[0] * n[1] - h[1] * n[0]]), y = [n[1] * x[2] - n[2] * x[1], n[2] * x[0] - n[0] * x[2], n[0] * x[1] - n[1] * x[0]], at = (r, t, z = 0) => f.at(...p.map((v, i) => v + (x[i] * (Math.cos(a) * r - Math.sin(a) * t) + y[i] * (Math.sin(a) * r + Math.cos(a) * t) + n[i] * z) * size));
  const N = world(f, unit([n[0] + 0.5 * (chance(seed + 3) - 0.5), n[1] + 0.5 * (chance(seed + 4) - 0.5), n[2] + 0.35])); if (plain) { m.mesh.blade([at(0.5, 0.32, 0.04), at(1, 0, -0.1), at(0.42, -0.32, 0.04), at(0, 0)], N, look, [0.95, 1.1, 1.05, 0.75].map((v) => v * shade), !both); return; } const P = [at(0, 0), at(0.3, -0.32, 0.05), at(0.72, -0.24, 0.02), at(1, 0, -0.12), at(0.72, 0.24, 0.02), at(0.3, 0.32, 0.05)]; m.mesh.blade(P.reverse(), N, look, [0.9, 1, 1.15, 1, 0.9, 0.7].map((v) => v * shade), !both);
}

// A bank from its foot, `front` [[u, o], ...], to where it leans on a wall, `back` [[u, o, height of its top], ...], as many of each. floor: (u, o) => the ground's height there.
// fronds, leaves: how many to a square metre of it; size: a frond's length; low: how far up the bank the oval leaves climb, 0 to 1; fine: its fronds cut fine (else fewer leaflets, for a side hardly seen).
// eye: fronds that start higher than this over the bank's foot are seen from below too; stalks, litter: bare stems between the lower leaves, and dead leaves and small green ones strewn out from its foot, to a metre of it.
const SOIL = lin(0x261e14), SHADE = lin(0x10170c), MOULD = lin(0x1b2a13), DEAD = [0x6b4f30, 0x54402a, 0x80623c, 0x463726].map((c) => ({ layer: LAYER.render, color: lin(c) })), STALK = [0x5d6330, 0x6b5a34, 0x4b5a2a].map((c) => ({ layer: LAYER.render, color: lin(c) }));
export function bank(m, f, { front, back, floor, fronds = 26, leaves = 260, size = 0.9, low = 0.3, fine = true, shade = 1, eye = 0.9, stalks = 0, litter = 0, seed = 1 }) {
  const near = m.level > 2, legs = front.length - 1; let i = seed * 100;
  const skin = (k, t, v, deep = 0) => { const p = mix(front[k - 1], front[k], t), q = mix(back[k - 1], back[k], t), g = floor(...p), r = mix(p, q, deep + v * (1 - deep)), lump = 0.1 * Math.sin(r[0] * 2.3 + r[1] * 1.7 + seed) + 0.07 * Math.sin(r[0] * 5.1 - r[1] * 4.3); return [r[0], r[1], Math.max(floor(r[0], r[1]) - 0.05, g + (q[2] - g) * Math.sin(Math.min(1, v * 1.15) * 1.5708) ** 0.85 + lump * v - deep * 0.6)]; };
  if (near) { // its dark middle, well inside: lumpy, its foot running in and out, earth and dead leaves low down and shaded green above, so that no smooth sheet shows between the leaves
    const cuts = front.slice(1).flatMap((p, k) => { const n = Math.max(1, Math.round(Math.hypot(p[0] - front[k][0], p[1] - front[k][1]) / (fine ? 0.16 : 0.4))); return Array.from({ length: n }, (_, a) => [k + 1, a / n]); }); cuts.push([legs, 1]); const rows = fine ? 8 : 4;
    sheet(m, f, rows, cuts.length - 1, (a, b) => { const v = a / rows, [k, t] = cuts[b], along = front[k][0] * t + front[k - 1][0] * (1 - t) + front[k][1] * t + front[k - 1][1] * (1 - t), n = noise(along / 0.22 + 40, a * 1.7, seed + 50) - 0.5, [u, o, y] = skin(k, t, Math.max(0, v + (a && a < rows ? 0.1 * n : 0)), 0.3 + 0.28 * n * (1 - v)); return [u, o, a ? y + 0.12 * n * (1 - v) : floor(u, o) - 0.04]; },
      (a, b, [u, o, y]) => { const v = a / rows, n = noise((u - o) / 0.11 + 60, y / 0.1, 51); return mix(mix(SOIL, MOULD, Math.min(1, v * 2.5 + n * 0.5)), SHADE, Math.min(1, Math.max(0, (n - 0.35) * 2.2))).map((c) => c * shade); }, { out: [0, 0, 1] });
  }
  for (let k = 1; k <= legs; k++) {
    const [A, B, C, D] = [front[k - 1], front[k], back[k - 1], back[k]], N = [B[1] - A[1], A[0] - B[0]], s = Math.sign(N[0] * ((A[0] + B[0] - C[0] - D[0])) + N[1] * ((A[1] + B[1] - C[1] - D[1]))) || 1, L = Math.hypot(...N), out = [(N[0] * s) / L, (N[1] * s) / L], deep = Math.hypot((A[0] + B[0] - C[0] - D[0]) / 2, (A[1] + B[1] - C[1] - D[1]) / 2), rise = (C[2] + D[2]) / 2 - floor(...A), area = L * (deep + rise) * 0.8;
    if (!near) { const rows = m.level < 1 ? 1 : 3; for (let a = 0; a < rows; a++) { const P = [skin(k, 0, a / rows), skin(k, 1, a / rows), skin(k, 1, (a + 1) / rows), skin(k, 0, (a + 1) / rows)], v = a / rows; m.flat(f, P, [out[0] * (1.1 - v), out[1] * (1.1 - v), 0.3 + v], { ...HULL, color: HULL.color.map((c) => c * (m.level < 2 ? 1 : 0.5) * (0.75 + 0.5 * v) * (0.8 + 0.4 * chance(a * 3 + k * 7))) }); } } // from far off the bank itself
    if (m.level < 2) continue;
    const w = Math.atan2(out[1], out[0]), many = Math.round(area * fronds * (near ? 1 : 0.3));
    for (let e = 0; e < many; e++, i++) { const v = 1.02 * chance(i * 2.17 + 5) ** 0.95, inner = near && e % 4 === 0, p = skin(k, chance(i * 1.31 + 2), v, inner ? 0.12 : 0.03), long = size * (0.7 + 0.55 * chance(i * 3.7)) * (near ? 1 : 1.25) * (v < 0.25 ? 0.8 : 1); frond(m, f, p, { turn: w + 2.3 * (chance(i * 4.9) - 0.5), long, rise: 0.75 + 0.55 * chance(i * 1.9) - (v < 0.3 ? 0.35 : 0), fall: 1.5 + 0.9 * chance(i * 2.9), shade: shade * (inner ? 0.42 : 0.62 + 0.5 * v) * (0.85 + 0.3 * chance(i * 6.1)), once: inner || p[2] - floor(...A) < eye, pairs: near ? (inner ? 9 : fine ? 17 : 13) : 5, seed: i }); }
    if (!near) continue;
    for (let e = 0; e < area * leaves * low; e++, i++) { const v = low * chance(i * 2.71) ** 1.5, p = skin(k, chance(i * 1.37 + 4), v, 0.12 * chance(i * 1.9)), far = 0.12 * (chance(i * 4.1) - 0.3); oval(m, f, [p[0] + out[0] * far, p[1] + out[1] * far, Math.max(floor(p[0], p[1]) + 0.01, p[2] + 0.07 * chance(i * 3.3))], [out[0] * (1 - v) + 0.7 * (chance(i * 5.7) - 0.5), out[1] * (1 - v) + 0.7 * (chance(i * 7.7) - 0.5), 0.35 + v], 0.045 + 0.05 * chance(i * 1.7), BRAMBLE[i % 5], (0.5 + 0.65 * chance(i * 8.3)) * (v > 0.35 ? 0.62 : 1), i, false, i % 3 > 0); }
    for (let e = 0; e < L * stalks; e++, i++) { const p = skin(k, chance(i * 1.53 + 6), 0, 0.02 + 0.2 * chance(i * 2.3)), h = (0.35 + 0.45 * chance(i * 3.1)) * Math.min(1, rise), g = floor(p[0], p[1]) - 0.02, a = 0.5 * (chance(i * 4.7) - 0.5), t = [-out[1], out[0]], W = 0.0045 + 0.003 * chance(i * 5.9), c = 0.5 + 0.6 * chance(i * 6.7), at = (x, y, z) => f.at(p[0] + t[0] * x + out[0] * y, p[1] + t[1] * x + out[1] * y, g + z); m.mesh.blade([at(-W, 0, 0), at(W, 0, 0), at(a * h + W * 0.6, 0.06, h), at(a * h - W * 0.6, 0.06, h)], world(f, unit([out[0], out[1], 0.4])), STALK[i % 3], [0.5 * c, 0.5 * c, c, c]); }
    for (let e = 0; e < L * litter; e++, i++) { const r = chance(i * 2.9), green = e % 3 === 0, d = -0.28 + 0.62 * r ** (green ? 1.5 : 1.15), p = mix(A, B, chance(i * 1.59 + 7)), u = p[0] + out[0] * d, o = p[1] + out[1] * d; oval(m, f, [u, o, floor(u, o) + 0.012 + (green ? 0.05 * chance(i * 3.7) * (1 - r) : 0)], [0.5 * (chance(i * 5.3) - 0.5), 0.5 * (chance(i * 6.1) - 0.5), 1], (green ? 0.05 : 0.04) * (0.6 + 0.8 * chance(i * 7.3)), green ? BRAMBLE[i % 5] : DEAD[i % 4], 0.6 + 0.5 * chance(i * 8.9), i, false, true); }
  }
}

// A low mound of bramble or ivy at u, o: r across, high
export function mound(m, f, { u, o, floor, r, high, size = 0.07, looks = BRAMBLE, many = 620, seed = 1, shade = 1 }) {
  const near = m.level > 2, y = floor(u, o) - 0.05, n = near ? 9 : 5, R = (a) => r * (0.88 + 0.2 * Math.sin(a * 2 + seed) + 0.1 * Math.sin(a * 5 + seed * 3)), at = (a, b, k = 1) => [u + Math.cos(a) * Math.cos(b) * R(a) * k, o + Math.sin(a) * Math.cos(b) * R(a) * k, y + Math.sin(b) * high * k * (1 + 0.14 * Math.sin(a * 3 + seed))], far = m.level < 2, look = near ? HEART : far ? HULL : { ...HULL, color: HULL.color.map((c) => c * 0.5) }, k = near ? 0.62 : far ? 1 : 0.8;
  for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const a = (i / n) * 6.28318, b = ((i + 1) / n) * 6.28318, c = j * 0.785, d = (j + 1) * 0.785; m.flat(f, j ? [at(a, c, k), at(b, c, k), at(a, d, k)] : [at(a, c, k), at(b, c, k), at(b, d, k), at(a, d, k)], [Math.cos(a + 0.3), Math.sin(a + 0.3), 0.4 + j], look); }
  if (!far) for (let i = 0; i < many * r * (r + high) * (near ? 1.6 : 0.3); i++) { const a = i * 2.39996 + seed, b = Math.asin(chance(i * 1.9 + seed)), p = at(a, b, 0.7 + 0.38 * chance(i * 3.1)); oval(m, f, p, [Math.cos(a) * Math.cos(b) + 0.6 * (chance(i * 5.3) - 0.5), Math.sin(a) * Math.cos(b) + 0.6 * (chance(i * 7.9) - 0.5), Math.sin(b) + 0.3], size * (0.65 + 0.7 * chance(i * 2.3)) * (near ? 1 : 2), looks[i % looks.length], shade * (0.5 + 0.35 * Math.sin(b) + 0.4 * chance(i * 4.1)), i + seed, false, !near || i % 2 > 0); }
}

// Long grass over a ring [[u, o], ...]: many blades to a square metre, high from and to; thin: 0 to 1, how patchy; fine: each blade bends with its full width, for grass seen from a metre or two (without it a bent blade is drawn as one wide leaf)
export function sward(m, f, { ring, floor, many = 420, high = [0.08, 0.2], wide = 0.007, thin = 0.35, looks = GRASS, fine = false, seed = 1 }) {
  if (m.level < 3) return; const us = ring.map((p) => p[0]), os = ring.map((p) => p[1]), u0 = Math.min(...us), o0 = Math.min(...os), w = Math.max(...us) - u0, h = Math.max(...os) - o0, inside = (u, o) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, b] = ring[i], [p, q] = ring[j]; if (b > o !== q > o && u < ((p - a) * (o - b)) / (q - b) + a) c = !c; } return c; };
  for (let i = 0; i < w * h * many; i++) {
    const u = u0 + w * chance(i * 1.13 + seed), o = o0 + h * chance(i * 2.57 + seed * 3); if (!inside(u, o) || 0.5 + 0.25 * Math.sin(u * 7.1 + o * 3.3 + seed) + 0.25 * Math.sin(o * 8.3 - u * 4.1) < thin + 0.25 * (chance(i * 4.7) - 0.5)) continue;
    const l = high[0] + (high[1] - high[0]) * chance(i * 3.9) ** 1.4, a = chance(i * 5.9) * 6.28318, c = Math.cos(a), s = Math.sin(a), lean = 0.15 + 0.5 * chance(i * 7.3), y = floor(u, o) - 0.01, x = wide * (0.7 + 0.8 * chance(i * 6.7)), p = (r, z, e) => f.at(u + c * r - s * e, o + s * r + c * e, y + z), look = looks[i % looks.length], k = 0.75 + 0.45 * chance(i * 8.9);
    const up = world(f, unit([c * 0.4, s * 0.4, 0.85])), rooted = m.mesh.vertices;
    if (fine) { const a = p(l * lean * 0.5, l * 0.62, -x * 0.7), b = p(l * lean * 0.5, l * 0.62, x * 0.7); m.mesh.blade([p(0, 0, -x), p(0, 0, x), b, a], up, look, [0.45 * k, 0.45 * k, 0.9 * k, 0.9 * k]); m.mesh.blade([a, b, p(l * lean * 1.25, l * 0.95, 0)], up, look, [0.9 * k, 0.9 * k, 1.15 * k]); }
    else m.mesh.blade([p(0, 0, -x), p(0, 0, x), p(l * lean * 0.5, l * 0.62, x * 0.7), p(l * lean * 1.25, l * 0.95, 0)], up, look, [0.45 * k, 0.45 * k, 0.9 * k, 1.2 * k]);
    sways(m.mesh, rooted, p(0, 0, 0), 0.95, l);
  }
}

// An open shrub or small tree with the sky between its branches: from `at` [u, o], `stems` [[turn, lean from upright, length], ...], each forking `forks` times, small leaves in sprays at the ends.
export function airy(m, f, { at: [u, o], floor, stems, forks = 4, thick = 0.035, bark, looks, size = 0.055, spray = 11, leafy: green = 2, seed = 1 }) {
  const near = m.level > 2, fine = m.level > 1; let i = seed * 50;
  const grow = (p, d, long, r, k) => {
    const q = p.map((v, j) => v + d[j] * long); if (near || k > forks - 2) m.mesh.bar(f.at(...p), f.at(...q), r, bark, k > forks - 2 && near ? 5 : 3);
    if (k <= green && (near || k === 1)) for (let e = 0; e < (near ? spray : 4); e++) { const t = chance(++i * 1.7), c = p.map((v, j) => v + d[j] * long * (0.15 + 0.95 * t) + (near ? 0.13 : 0.2) * (chance(i * (2.3 + j)) - 0.5)); oval(m, f, c, [chance(i * 3.1) - 0.5, chance(i * 4.3) - 0.5, 0.25 + 0.5 * chance(i * 5.9)], size * (0.7 + 0.7 * chance(i * 6.1)) * (near ? 1 : 2.3), looks[i % looks.length], 0.6 + 0.6 * chance(i * 7.7), i, true, true); }
    if (k > 1) for (const g of k > 2 ? [1, -1, 0] : [1, -1]) { i++; const a = g * (0.35 + 0.35 * chance(i * 2.9)), b = 0.75 * (chance(i * 3.7) - 0.45), c = Math.cos(a), s = Math.sin(a); grow(q, unit([d[0] * c - d[1] * s + 0.25 * (chance(i * 4.7) - 0.5), d[0] * s + d[1] * c + 0.25 * (chance(i * 5.3) - 0.5), d[2] * (1 - Math.abs(b) * 0.4) + b * 0.45]), long * (0.62 + 0.25 * chance(i * 6.7)), r * 0.62, k - 1); }
  };
  if (fine) stems.forEach(([turn, lean, long]) => grow([u, o, floor(u, o) - 0.05], [Math.cos(turn) * Math.sin(lean), Math.sin(turn) * Math.sin(lean), Math.cos(lean)], long, thick, forks));
}
