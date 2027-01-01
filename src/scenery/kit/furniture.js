// What stands in a garden or on a terrace: chairs, tables, parasols, barbecues, pots. Most of it stands at u, o of a frame, at height y; `turn` is round from the way the frame looks.
import { chance, timber } from '../kit.js';
import { Frame } from '../parts.js';
import { gloss, of } from './basics.js';
import { bulbs } from './fittings.js';

const CANVAS = of('render', 0xd9cfb6);
// A cream parasol, tied up.
export function tiedParasol(m, f, u, o, y, top) { const [x, , z] = f.at(u, o, 0), k = top - y; m.mesh.lathe({ x, z, sides: m.level > 2 ? 10 : 6, rings: [[0.21, y + k * 0.42], [0.17, y + k * 0.62], [0.12, y + k * 0.8], [0.06, y + k * 0.93], [0.01, y + k * 0.97]], ...CANVAS }); m.mesh.bar([x, y, z], [x, top, z], 0.02, timber(f, 0x8a6f52, 'y'), 6); }

const WICKER = of('boards', 0x66564a);
const CUSHION = of('render', 0xb9b4a6);
// A low tub chair of woven cane with a pale seat, its middle at u, o, looking the way `turn` says.
export function tubChair(m, f, u, o, y, turn, back = 0.42) {
  const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), B2 = (...a) => m.box(g, ...a, WICKER, { back: true });
  B2(-0.32, 0.32, -0.3, 0.3, y + 0.08, y + 0.36); m.box(g, -0.24, 0.24, -0.22, 0.31, y + 0.36, y + 0.44, CUSHION); B2(-0.36, -0.25, -0.32, 0.3, y + 0.05, y + 0.6); B2(0.25, 0.36, -0.32, 0.3, y + 0.05, y + 0.6); B2(-0.34, 0.34, -0.36, -0.25, y + 0.05, y + 0.4 + back);
}

// A white slatted garden chair with arms.
export function whiteChair(m, f, u, o, y, turn) { const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), W = of('render', 0xd6d3cc), b = (...a) => m.box(g, ...a, W, { back: true, under: true }); b(-0.25, 0.25, -0.24, 0.24, y + 0.4, y + 0.44); for (const p of [-0.25, 0.21]) for (const q of [-0.24, 0.2]) b(p, p + 0.04, q, q + 0.04, y, y + (q < 0 ? 0.95 : 0.64)); for (let i = 0; i < 5; i++) b(-0.19 + i * 0.09, -0.15 + i * 0.09, -0.24, -0.21, y + 0.46, y + 0.93); b(-0.25, 0.25, -0.25, -0.2, y + 0.9, y + 0.96); for (const p of [-0.27, 0.21]) b(p, p + 0.06, -0.24, 0.26, y + 0.63, y + 0.67); }

// A square white garden table, w to each side of its middle.
export function whiteTable(m, f, u, o, y, w = 0.36) { const W = of('render', 0xdedbd4); m.box(f, u - w, u + w, o - w, o + w, y + 0.68, y + 0.72, W, { back: true, under: true }); for (const p of [-1, 1]) for (const q of [-1, 1]) m.box(f, u + p * (w - 0.06) - 0.025, u + p * (w - 0.06) + 0.025, o + q * (w - 0.06) - 0.025, o + q * (w - 0.06) + 0.025, y, y + 0.68, W, { back: true }); }

// A cream parasol, open.
export function openParasol(m, f, u, o, y, r = 1.2) { const [x, , z] = f.at(u, o, 0), n = m.level > 2 ? 8 : 6, C = of('render', 0xe2d9c4), rim = Array.from({ length: n }, (_, i) => { const t = (i / n) * 6.2832; return [x + Math.cos(t) * r, y + 1.85, z + Math.sin(t) * r]; }), tip = [x, y + 2.32, z]; for (let i = 0; i < n; i++) { const a = rim[i], b = rim[(i + 1) % n]; m.mesh.poly([a, tip, b], C); m.mesh.poly([a, b, tip], { ...C, color: C.color.map((v) => v * 0.8) }); const d = (p) => [p[0], p[1] - 0.14, p[2]]; m.mesh.poly([a, b, d(b), d(a)], C); m.mesh.poly([a, d(a), d(b), b], C); } m.mesh.bar([x, y, z], [x, y + 2.4, z], 0.025, timber(f, 0x8a6f52, 'y'), 6); }

// A lounger: a woven bed on four feet with a pale mattress, its back raised at the end away from `turn`.
export function lounger(m, f, u, o, y, turn) { const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), W = of('boards', 0x8a7556), P = of('render', 0xe3e0d8); m.box(g, -0.36, 0.36, -1.0, 1.0, y + 0.1, y + 0.32, W, { back: true, under: true }); m.box(g, -0.33, 0.33, -0.35, 0.98, y + 0.32, y + 0.4, P, { back: true });
  m.flat(g, [[-0.33, -0.35, y + 0.4], [0.33, -0.35, y + 0.4], [0.33, -0.95, y + 0.92], [-0.33, -0.95, y + 0.92]], [0, 0.7, 0.7], P); m.flat(g, [[-0.33, -0.35, y + 0.32], [0.33, -0.35, y + 0.32], [0.33, -1.0, y + 0.88], [-0.33, -1.0, y + 0.88]], [0, -0.7, -0.7], W); for (const k of [-1, 1]) m.flat(g, [[k * 0.33, -0.35, y + 0.32], [k * 0.33, -0.35, y + 0.4], [k * 0.33, -0.95, y + 0.92], [k * 0.33, -1.0, y + 0.88]], [k, 0, 0], P); }

const ENAMEL = gloss(0x24262a, 'black');
const STEEL = of('render', 0xc3c7ca);
// A kettle barbecue of black enamel on three steel legs.
export function kettleGrill(m, f, u, o, y) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[0.06, y + 0.52], [0.24, y + 0.62], [0.29, y + 0.78], [0.29, y + 0.82], [0.24, y + 0.97], [0.08, y + 1.04], [0.01, y + 1.05]], ...ENAMEL }); for (const t of [0, 2.09, 4.19]) m.mesh.bar([x + 0.12 * Math.cos(t), y + 0.6, z + 0.12 * Math.sin(t)], [x + 0.28 * Math.cos(t), y, z + 0.28 * Math.sin(t)], 0.012, STEEL, 5); }

// A terracotta pot, 47 cm high, full of earth.
export function flowerpot(m, f, u, o, y) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 16 : 7, rings: [[0.15, y], [0.2, y + 0.38], [0.23, y + 0.39], [0.23, y + 0.47], [0.18, y + 0.46], [0.01, y + 0.44]], ...of('concrete', 0xa35f41) }); }

// A round black kettle barbecue on three legs.
export function barbecue(m, f, u, o, y) { const [x, , z] = f.at(u, o, 0), K = of('render', 0x1c1d1f); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 7, rings: [[0.02, y + 0.5], [0.2, y + 0.56], [0.28, y + 0.7], [0.28, y + 0.76], [0.2, y + 0.92], [0.03, y + 0.98], [0.01, y + 1.02]], ...K }); for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.4; m.mesh.bar([x + 0.3 * Math.cos(a), y, z + 0.3 * Math.sin(a)], [x + 0.14 * Math.cos(a), y + 0.56, z + 0.14 * Math.sin(a)], 0.012, K, 4); } }

const PALE_CANVAS = of('render', 0xeeebe2);
// A square parasol of pale canvas, up: eight sides, a skirt round its edge, on a wooden pole.
export function sunshade(m, f, u, o, y, { top = 2.5, r = 1.6, turn = 0.2 } = {}) {
  const n = 8, rim = (i, k, h) => [u + r * k * Math.cos(turn + (i * 2 * Math.PI) / n), o + r * k * Math.sin(turn + (i * 2 * Math.PI) / n), y + h], tone = (v) => ({ ...PALE_CANVAS, color: PALE_CANVAS.color.map((c) => c * v) });
  for (let i = 0; i < n; i++) { const c = Math.cos(turn + ((i + 0.5) * 2 * Math.PI) / n), s = Math.sin(turn + ((i + 0.5) * 2 * Math.PI) / n); m.flat(f, [rim(i, 1, top - 0.52), rim(i + 1, 1, top - 0.52), [u, o, y + top]], [c, s, 2], tone(1)); m.flat(f, [rim(i, 0.99, top - 0.53), rim(i + 1, 0.99, top - 0.53), [u, o, y + top - 0.03]], [0, 0, -1], tone(0.8)); if (m.level < 2) continue; m.flat(f, [rim(i, 1, top - 0.52), rim(i + 1, 1, top - 0.52), rim(i + 1, 1.01, top - 0.68), rim(i, 1.01, top - 0.68)], [c, s, 0], tone(0.94)); }
  if (m.level > 1) { m.mesh.bar(f.at(u, o, y), f.at(u, o, y + top + 0.06), 0.025, timber(f, 0x8a6a48, 'y'), 6); m.mesh.lathe({ x: f.at(u, o, 0)[0], z: f.at(u, o, 0)[2], sides: 10, rings: [[0.24, y], [0.24, y + 0.07], [0.05, y + 0.1]], ...of('concrete', 0x6d6963) }); }
}

const TEAL = of('render', 0x1f4d45);
const WOOD = [0xa89c8a, 0x9a8e7c, 0xb3a896];
// A steamer chair of teak gone grey with a green cushion on it: head at u, o, its feet `turn` round from +o.
export function steamer(m, f, u, o, y, turn = 0, bare = false) { // bare: its slats, no cushion on them
  if (m.level < 2) return; const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), W = timber(g, WOOD[0], 'o', u), line = [[-0.1, 1.0], [0.68, 0.36], [1.12, 0.4], [1.9, 0.28]];
  for (let i = 1; i < 4; i++) { const [a, p] = line[i - 1], [b, q] = line[i], w = 0.27; if (bare) { for (let k = -3; k < 4; k++) { const x = k * 0.085; m.flat(g, [[x - 0.033, a, y + p], [x + 0.033, a, y + p], [x + 0.033, b, y + q], [x - 0.033, b, y + q]], [0, i === 1 ? 1 : 0, 1], W); m.flat(g, [[x - 0.033, a, y + p - 0.015], [x + 0.033, a, y + p - 0.015], [x + 0.033, b, y + q - 0.015], [x - 0.033, b, y + q - 0.015]], [0, 0, -1], W); } for (const k of [-1, 1]) m.mesh.bar(g.at(k * 0.31, a, y + p), g.at(k * 0.31, b, y + q), 0.025, W, 4); continue; } m.flat(g, [[-w, a, y + p + 0.07], [w, a, y + p + 0.07], [w, b, y + q + 0.07], [-w, b, y + q + 0.07]], [0, i === 1 ? 1 : 0, 1], TEAL); m.flat(g, [[-w, a, y + p], [w, a, y + p], [w, b, y + q], [-w, b, y + q]], [0, 0, -1], TEAL); for (const k of [-1, 1]) { m.flat(g, [[k * w, a, y + p], [k * w, b, y + q], [k * w, b, y + q + 0.07], [k * w, a, y + p + 0.07]], [k, 0, 0], TEAL); m.mesh.bar(g.at(k * 0.31, a, y + p), g.at(k * 0.31, b, y + q), 0.025, W, 4); } }
  for (const k of [-1, 1]) { m.mesh.bar(g.at(k * 0.31, 0.25, y), g.at(k * 0.31, 1.1, y + 0.62), 0.022, W, 4); m.mesh.bar(g.at(k * 0.31, 1.25, y), g.at(k * 0.31, 0.45, y + 0.6), 0.022, W, 4); m.mesh.bar(g.at(k * 0.31, 1.75, y), g.at(k * 0.31, 1.7, y + 0.3), 0.022, W, 4); m.box(g, k * 0.33 - 0.035, k * 0.33 + 0.035, 0.42, 1.12, y + 0.6, y + 0.63, W, { under: true, back: true }); }
}

const SILVER = [0xa9a192, 0x9b9384, 0xb4ac9c].map((h) => of('boards', h));
// A long table of teak gone silver, its middle at u, o: l by w.
export function teakTable(m, f, u, o, l, w, y) { const n = Math.round(w / 0.17), d = w / n; for (let k = 0; k < n; k++) m.box(f, u - l / 2, u + l / 2, o - w / 2 + k * d + 0.006, o - w / 2 + (k + 1) * d - 0.006, y + 0.68, y + 0.72, SILVER[k % 3], { under: true, back: true }); for (const a of [-1, 1]) for (const b of [-1, 1]) m.box(f, u + a * (l / 2 - 0.1) - 0.035, u + a * (l / 2 - 0.1) + 0.035, o + b * (w / 2 - 0.08) - 0.035, o + b * (w / 2 - 0.08) + 0.035, y, y + 0.68, SILVER[1], { back: true }); }

const CANE = of('boards', 0x7b6a55);
// A round table of woven cane with curved seats about it. turns: where each seat stands.
export function caneTable(m, f, u, o, y, turns, r = 0.75) {
  const [x, , z] = f.at(u, o, 0), n = m.level > 2 ? 22 : 9; m.mesh.lathe({ x, z, sides: n, rings: [[r * 0.45, y], [r * 0.5, y + 0.64], [r, y + 0.66], [r, y + 0.71], [0.01, y + 0.72]], ...CANE });
  for (const t of turns) for (let i = -3; i <= 3; i++) { const a = t + i * 0.2, [X, , Z] = f.at(u + Math.sin(a) * (r + 0.75), o + Math.cos(a) * (r + 0.75), 0), c = Math.cos(a), s = Math.sin(a), g = new Frame(X, Z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), w = 0.17; m.box(g, -w, w, -0.35, 0.22, y + 0.03, y + 0.42, CANE, { back: true }); m.box(g, -w, w, 0.14, 0.28, y + 0.4, y + 0.82, CANE, { back: true, under: true }); }
}

// A teak garden chair with arms, gone grey.
export function teakChair(m, f, u, o, y, turn, hex = 0xa39a8a) { const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), B = (...a) => m.box(g, ...a, timber(g, hex, 'y', u), { back: true, under: true }); B(-0.26, 0.26, -0.24, 0.24, y + 0.41, y + 0.45); for (const p of [-0.26, 0.21]) for (const q of [-0.24, 0.19]) B(p, p + 0.05, q, q + 0.05, y, y + (q < 0 ? 0.96 : 0.64)); for (let i = 0; i < 6; i++) B(-0.185 + i * 0.07, -0.145 + i * 0.07, -0.235, -0.21, y + 0.45, y + 0.9); B(-0.26, 0.26, -0.24, -0.195, y + 0.88, y + 0.96); for (const p of [-0.28, 0.22]) B(p, p + 0.06, -0.24, 0.27, y + 0.62, y + 0.66); }

const CLOTH = of('render', 0xe9e8e4), OAK_POST = 0x9a7a55, TEAK = 0x8d857a;
const turned = (f, u, o, turn) => { const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn); return new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s); };
// A square canopy of white cloth drawn up to a peak, on four timber posts tied by rails, with bulbs under its edge. u, o: its middle; half: from there to a side; `edge`, `peak`: heights.
export function canopy(m, f, { u, o, half = 1.8, y, edge, peak, turn = 0, look = CLOTH, wood = OAK_POST, lit = true }) {
  const g = turned(f, u, o, turn), C = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([a, b]) => [a * half, b * half]), D = 0.1, post = half - 0.14, n = m.level > 2 ? 6 : m.level > 1 ? 3 : 1, dark = { ...look, color: look.color.map((c) => c * 0.72) };
  // each side hangs in a little between its edge and the peak, as cloth under strain does
  const at = (i, s, t, d) => { const a = C[i], b = C[(i + 1) % 4], k = 1 - t, in2 = 0.07 * Math.sin(Math.PI * s) * k; return [(a[0] + (b[0] - a[0]) * s) * k * (1 - in2 / half), (a[1] + (b[1] - a[1]) * s) * k * (1 - in2 / half), edge + (peak - edge) * (t - 0.045 * Math.sin(Math.PI * t)) - d]; };
  for (let i = 0; i < 4; i++) {
    const out = [(C[i][0] + C[(i + 1) % 4][0]) / 2, (C[i][1] + C[(i + 1) % 4][1]) / 2], N = [out[0], out[1], half * 1.6];
    for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) {
      const s0 = k / n, s1 = (k + 1) / n, t0 = j / n, t1 = (j + 1) / n, top = j === n - 1, q = (d) => [at(i, s0, t0, d), at(i, s1, t0, d), ...(top ? [[0, 0, peak - d]] : [at(i, s1, t1, d), at(i, s0, t1, d)])];
      m.flat(g, q(0), N, look); m.flat(g, q(0.015), N.map((v) => -v), dark);
      if (j === 0) m.flat(g, [at(i, s0, 0, D), at(i, s1, 0, D), at(i, s1, 0, 0), at(i, s0, 0, 0)], [out[0], out[1], 0], look);
    }
  }
  const w = m.level < 1 ? 0.13 : 0.06; for (const a of [-post, post]) for (const b of [-post, post]) m.box(g, a - w, a + w, b - w, b + w, y - 0.05, edge + 0.02, timber(g, wood, 'y', a + b), { back: true });
  if (m.level < 1) return;
  for (const s of [-post, post]) { m.box(g, -post, post, s - 0.045, s + 0.045, edge - 0.14, edge - 0.01, timber(g, wood, 'u', s), { back: true, under: true }); m.box(g, s - 0.045, s + 0.045, -post, post, edge - 0.14, edge - 0.01, timber(g, wood, 'u', s + 1), { back: true, under: true }); }
  if (m.level < 2) return;
  for (const a of [-1, 1]) for (const b of [-1, 1]) { m.mesh.bar(g.at(a * post, b * post, edge - 0.55), g.at(a * (post - 0.5), b * post, edge - 0.08), 0.03, timber(g, wood, 'y', 3), 4); m.mesh.bar(g.at(a * post, b * post, edge - 0.55), g.at(a * post, b * (post - 0.5), edge - 0.08), 0.03, timber(g, wood, 'y', 4), 4); m.box(g, a * post - 0.1, a * post + 0.1, b * post - 0.1, b * post + 0.1, y - 0.02, y + 0.03, of('render', 0x8d8f8e), { back: true }); m.mesh.bar(g.at(a * post, b * post, edge - 0.04), g.at(0, 0, peak - 0.16), 0.03, timber(g, wood, 'u', 5), 4); }
  if (lit) { const e = half - 0.05; bulbs(m, g, [[-e, e], [e, e], [e, -e], [-e, -e], [-e, e]].map(([a, b]) => [a, b, edge - 0.13]), { every: 0.45, sag: 0.03, r: 0.034 }); }
}
// A blackboard that stands like a letter A, its broad face to +o of the turned frame.
export function easel(m, f, u, o, y, { turn = 0, wide = 0.62, high = 1.05 } = {}) {
  if (m.level < 1) return; const g = turned(f, u, o, turn), s = 0.27, h = wide / 2, D = timber(g, 0x3a332e, 'y'), K = of('render', 0x3b3e42);
  for (const k of [1, -1]) { const at = (a, t, d = 0) => [a, k * (s * (1 - t) + 0.015 + d), y + high * t]; m.flat(g, [at(-h, 0.1), at(h, 0.1), at(h, 1), at(-h, 1)], [0, k, 0.25], K); m.flat(g, [at(-h, 0.1, -0.02), at(h, 0.1, -0.02), at(h, 1, -0.02), at(-h, 1, -0.02)], [0, -k, -0.25], D); if (m.level > 1) { for (const a of [-h, h]) m.mesh.bar(g.at(...at(a, 0)), g.at(...at(a, 1.01)), 0.022, D, 4); for (const t of [0.12, 1]) m.mesh.bar(g.at(...at(-h, t)), g.at(...at(h, t)), 0.02, D, 4); } }
  if (m.level > 2) for (const [t, a, b] of [[0.86, -0.2, 0.02], [0.76, -0.12, 0.14], [0.6, -0.22, 0.2], [0.52, -0.2, 0.12], [0.44, -0.22, 0.2]]) { const c = s * (1 - t) + 0.03; let p = null; for (let i = 0; i < 16; i++) { const q = g.at(a + ((b - a) * i) / 15, c, y + high * t + 0.016 * Math.sin(i * 2.4) + 0.008 * chance(i * 3 + t * 9)); if (p && i % 5) m.mesh.bar(p, q, 0.0035, of('render', 0xd9d8d2), 3); p = q; } }
}
const slats = (m, g, u0, u1, o0, o1, y0, y1, n, wood, along = 'u', seed = 0) => { for (let i = 0; i < n; i++) { const a = i / n, b = (i + 0.86) / n, t = timber(g, wood, along, seed + i * 0.7); if (along === 'u') m.box(g, u0, u1, o0 + (o1 - o0) * a, o0 + (o1 - o0) * b, y0, y1, t, { back: true, under: true }); else m.box(g, u0 + (u1 - u0) * a, u0 + (u1 - u0) * b, o0, o1, y0, y1, t, { back: true, under: true }); } };
// A garden seat of slatted teak with arms: a bench when `wide`, a chair at 0.58. Its middle is at u, o, and it looks along +o of the turned frame.
export function seat(m, f, u, o, y, { turn = 0, wide = 0.58, wood = TEAK, back = 0.92 } = {}) {
  if (m.level < 1) return; const g = turned(f, u, o, turn), h = wide / 2, W = (s, way = 'y') => timber(g, wood, way, s + u), P = { back: true, under: true };
  if (m.level < 2) { m.box(g, -h, h, -0.25, 0.25, y + 0.36, y + 0.43, W(1, 'u'), P); m.box(g, -h, h, -0.29, -0.23, y + 0.43, y + back, W(2), P); return; }
  for (const a of [-h, h - 0.055]) { m.box(g, a, a + 0.055, 0.2, 0.255, y, y + 0.63, W(a), P); m.box(g, a, a + 0.055, -0.29, -0.235, y, y + back - 0.02, W(a + 1), P); m.box(g, a - 0.01, a + 0.065, -0.25, 0.3, y + 0.62, y + 0.65, W(a + 2), P); m.box(g, a + 0.01, a + 0.045, -0.24, 0.2, y + 0.32, y + 0.39, W(a + 3), P); }
  const near = m.level > 2; slats(m, g, -h + 0.01, h - 0.01, -0.22, 0.27, y + 0.4, y + 0.425, near ? 6 : 2, wood); m.box(g, -h, h, -0.29, -0.24, y + back - 0.09, y + back, W(4, 'u'), P); m.box(g, -h + 0.05, h - 0.05, -0.285, -0.245, y + 0.5, y + 0.55, W(5, 'u'), P); slats(m, g, -h + 0.07, h - 0.05, -0.275, -0.255, y + 0.55, y + back - 0.09, near ? Math.round(wide / 0.085) : Math.round(wide / 0.2), wood, 'o', 3);
}
// A slatted teak table, round or square-cornered (`long` by `wide`).
export function slatTable(m, f, u, o, y, { turn = 0, long = 1.4, wide = 0.85, round = false, wood = TEAK } = {}) {
  if (m.level < 1) return; const g = turned(f, u, o, turn), T = y + 0.72, near = m.level > 2, r = wide / 2, P = { back: true, under: true };
  if (round) { const n = near ? 9 : 4; for (let i = 0; i < n; i++) { const a = -r + (2 * r * i) / n, b = a + (2 * r) / n - (near ? 0.012 : 0), at = (v) => Math.sqrt(Math.max(0.01, r * r - v * v)), t = timber(g, wood, 'u', i), e = [[-at(a), a], [at(a), a], [at(b), b], [-at(b), b]]; m.flat(g, e.map(([p, q]) => [p, q, T]), [0, 0, 1], t); if (near) m.flat(g, e.map(([p, q]) => [p, q, T - 0.025]), [0, 0, -1], t); } const ring = near ? 20 : 8; for (let i = 0; i < ring; i++) { const a = (i * 6.2832) / ring, b = ((i + 1) * 6.2832) / ring, c = (a + b) / 2; m.flat(g, [[Math.cos(a) * r, Math.sin(a) * r, T - 0.07], [Math.cos(b) * r, Math.sin(b) * r, T - 0.07], [Math.cos(b) * r, Math.sin(b) * r, T + 0.002], [Math.cos(a) * r, Math.sin(a) * r, T + 0.002]], [Math.cos(c), Math.sin(c), 0], timber(g, wood, 'u', i)); } }
  else { slats(m, g, -long / 2, long / 2, -r, r, T - 0.03, T, near ? 8 : 2, wood); m.box(g, -long / 2 + 0.06, long / 2 - 0.06, -r + 0.05, r - 0.05, T - 0.1, T - 0.035, timber(g, wood, 'u', 9), P); }
  const a = round ? r * 0.6 : long / 2 - 0.12, b = round ? r * 0.6 : r - 0.1; if (m.level > 1) for (const p of [-a, a]) for (const q of [-b, b]) m.box(g, p - 0.035, p + 0.035, q - 0.035, q + 0.035, y, T - 0.04, timber(g, wood, 'y', p + q), P); else m.box(g, -0.1, 0.1, -0.1, 0.1, y, T - 0.05, timber(g, wood), P);
}
