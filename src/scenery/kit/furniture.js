// What stands in a garden or on a terrace: chairs, tables, parasols, barbecues, pots. Most of it stands at u, o of a frame, at height y; `turn` is round from the way the frame looks.
import { block, timber, chance, tub } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { gloss, of, edged, facing, paint, tint, turnedAt, xz, stretch } from './basics.js';
import { lettering } from './lettering.js';
import { LAYER } from '../textures.js';
import { bulbs, writing } from './fittings.js';
import { set } from './planting.js';

const CANVAS = of('render', 0xd9cfb6);
// A cream parasol, tied up.
export function tiedParasol(m, f, u, o, y, top) { const [x, , z] = f.at(u, o, 0), k = top - y; m.mesh.lathe({ x, z, sides: m.level > 2 ? 10 : 6, rings: [[0.21, y + k * 0.42], [0.17, y + k * 0.62], [0.12, y + k * 0.8], [0.06, y + k * 0.93], [0.01, y + k * 0.97]], ...CANVAS }); m.mesh.bar([x, y, z], [x, top, z], 0.02, timber(f, 0x8a6f52, 'y'), 6); }

const WICKER = of('boards', 0x66564a);
const CUSHION = of('render', 0xb9b4a6);
// A low tub chair of woven cane with a pale seat, its middle at u, o, looking the way `turn` says.
export function tubChair(m, f, u, o, y, turn, back = 0.42, { look = WICKER, seat = CUSHION } = {}) {
  const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), B2 = (...a) => m.box(g, ...a, look, { back: true });
  B2(-0.32, 0.32, -0.3, 0.3, y + 0.08, y + 0.36); m.box(g, -0.24, 0.24, -0.22, 0.31, y + 0.36, y + 0.44, seat); B2(-0.36, -0.25, -0.32, 0.3, y + 0.05, y + 0.6); B2(0.25, 0.36, -0.32, 0.3, y + 0.05, y + 0.6); B2(-0.34, 0.34, -0.36, -0.25, y + 0.05, y + 0.4 + back);
}

// A white slatted garden chair with arms.
export function whiteChair(m, f, u, o, y, turn, W = of('render', 0xd6d3cc)) { const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), b = (...a) => m.box(g, ...a, W, { back: true, under: true }); b(-0.25, 0.25, -0.24, 0.24, y + 0.4, y + 0.44); for (const p of [-0.25, 0.21]) for (const q of [-0.24, 0.2]) b(p, p + 0.04, q, q + 0.04, y, y + (q < 0 ? 0.95 : 0.64)); for (let i = 0; i < 5; i++) b(-0.19 + i * 0.09, -0.15 + i * 0.09, -0.24, -0.21, y + 0.46, y + 0.93); b(-0.25, 0.25, -0.25, -0.2, y + 0.9, y + 0.96); for (const p of [-0.27, 0.21]) b(p, p + 0.06, -0.24, 0.26, y + 0.63, y + 0.67); }

// A square white garden table, w to each side of its middle.
export function whiteTable(m, f, u, o, y, w = 0.36) { const W = of('render', 0xdedbd4); m.box(f, u - w, u + w, o - w, o + w, y + 0.68, y + 0.72, W, { back: true, under: true }); for (const p of [-1, 1]) for (const q of [-1, 1]) m.box(f, u + p * (w - 0.06) - 0.025, u + p * (w - 0.06) + 0.025, o + q * (w - 0.06) - 0.025, o + q * (w - 0.06) + 0.025, y, y + 0.68, W, { back: true }); }

// A cream parasol, open.
export function openParasol(m, f, u, o, y, r = 1.2) { const [x, , z] = f.at(u, o, 0), n = m.level > 2 ? 8 : 6, C = of('render', 0xe2d9c4), rim = Array.from({ length: n }, (_, i) => { const t = (i / n) * 6.2832; return [x + Math.cos(t) * r, y + 1.85, z + Math.sin(t) * r]; }), tip = [x, y + 2.32, z]; for (let i = 0; i < n; i++) { const a = rim[i], b = rim[(i + 1) % n]; m.mesh.poly([a, tip, b], C); m.mesh.poly([a, b, tip], { ...C, color: C.color.map((v) => v * 0.8) }); const d = (p) => [p[0], p[1] - 0.14, p[2]]; m.mesh.poly([a, b, d(b), d(a)], C); m.mesh.poly([a, d(a), d(b), b], C); } m.mesh.bar([x, y, z], [x, y + 2.4, z], 0.025, timber(f, 0x8a6f52, 'y'), 6); }

// A lounger: a woven bed on four feet with a pale mattress, its back raised at the end away from `turn`. weave, pad: other colours; skirt: how far down the weave comes, 0.1 off the ground if not said; thick: of the mattress.
export function lounger(m, f, u, o, y, turn, { weave = 0x8a7556, pad = 0xe3e0d8, skirt = 0.1, thick = 0.08 } = {}) { const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), W = of('boards', weave), P = of('render', pad); m.box(g, -0.36, 0.36, -1.0, 1.0, y + skirt, y + 0.32, W, { back: true, under: true }); m.box(g, -0.33, 0.33, -0.35, 0.98, y + 0.32, y + 0.32 + thick, P, { back: true });
  m.flat(g, [[-0.33, -0.35, y + 0.4], [0.33, -0.35, y + 0.4], [0.33, -0.95, y + 0.92], [-0.33, -0.95, y + 0.92]], [0, 0.7, 0.7], P); m.flat(g, [[-0.33, -0.35, y + 0.32], [0.33, -0.35, y + 0.32], [0.33, -1.0, y + 0.88], [-0.33, -1.0, y + 0.88]], [0, -0.7, -0.7], W); for (const k of [-1, 1]) m.flat(g, [[k * 0.33, -0.35, y + 0.32], [k * 0.33, -0.35, y + 0.4], [k * 0.33, -0.95, y + 0.92], [k * 0.33, -1.0, y + 0.88]], [k, 0, 0], P); }

const ENAMEL = gloss(0x24262a, 'black');
const CHALKBOARD = of('render', 0x2c3236);
const STEEL = of('render', 0xc3c7ca);
// A kettle barbecue of black enamel on three steel legs.
export function kettleGrill(m, f, u, o, y) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[0.06, y + 0.52], [0.24, y + 0.62], [0.29, y + 0.78], [0.29, y + 0.82], [0.24, y + 0.97], [0.08, y + 1.04], [0.01, y + 1.05]], ...ENAMEL }); for (const t of [0, 2.09, 4.19]) m.mesh.bar([x + 0.12 * Math.cos(t), y + 0.6, z + 0.12 * Math.sin(t)], [x + 0.28 * Math.cos(t), y, z + 0.28 * Math.sin(t)], 0.012, STEEL, 5); }

// A terracotta pot, 47 cm high or k times that, full of earth.
export function flowerpot(m, f, u, o, y, k = 1) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 16 : 7, rings: [[0.15, 0], [0.2, 0.38], [0.23, 0.39], [0.23, 0.47], [0.18, 0.46], [0.01, 0.44]].map(([r, h]) => [r * k, y + h * k]), ...of('concrete', 0xa35f41) }); }

// A round black kettle barbecue on three legs.
export function barbecue(m, f, u, o, y) { const [x, , z] = f.at(u, o, 0), K = of('render', 0x1c1d1f); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 7, rings: [[0.02, y + 0.5], [0.2, y + 0.56], [0.28, y + 0.7], [0.28, y + 0.76], [0.2, y + 0.92], [0.03, y + 0.98], [0.01, y + 1.02]], ...K }); for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.4; m.mesh.bar([x + 0.3 * Math.cos(a), y, z + 0.3 * Math.sin(a)], [x + 0.14 * Math.cos(a), y + 0.56, z + 0.14 * Math.sin(a)], 0.012, K, 4); } }

const PALE_CANVAS = of('render', 0xeeebe2);
// A square parasol of pale canvas, up: eight sides, a skirt round its edge, on a wooden pole.
export function sunshade(m, f, u, o, y, { top = 2.5, r = 1.6, turn = 0.2, canvas = PALE_CANVAS } = {}) { // canvas: its cloth, if not pale
  const n = 8, rim = (i, k, h) => [u + r * k * Math.cos(turn + (i * 2 * Math.PI) / n), o + r * k * Math.sin(turn + (i * 2 * Math.PI) / n), y + h], tone = (v) => ({ ...canvas, color: canvas.color.map((c) => c * v) });
  for (let i = 0; i < n; i++) { const c = Math.cos(turn + ((i + 0.5) * 2 * Math.PI) / n), s = Math.sin(turn + ((i + 0.5) * 2 * Math.PI) / n); m.flat(f, [rim(i, 1, top - 0.52), rim(i + 1, 1, top - 0.52), [u, o, y + top]], [c, s, 2], tone(1)); m.flat(f, [rim(i, 0.99, top - 0.53), rim(i + 1, 0.99, top - 0.53), [u, o, y + top - 0.03]], [0, 0, -1], tone(0.8)); if (m.level < 2) continue; m.flat(f, [rim(i, 1, top - 0.52), rim(i + 1, 1, top - 0.52), rim(i + 1, 1.01, top - 0.68), rim(i, 1.01, top - 0.68)], [c, s, 0], tone(0.94)); }
  if (m.level > 1) { m.mesh.bar(f.at(u, o, y), f.at(u, o, y + top + 0.06), 0.025, timber(f, 0x8a6a48, 'y'), 6); m.mesh.lathe({ x: f.at(u, o, 0)[0], z: f.at(u, o, 0)[2], sides: 10, rings: [[0.24, y], [0.24, y + 0.07], [0.05, y + 0.1]], ...of('concrete', 0x6d6963) }); }
}

const TEAL = of('render', 0x1f4d45);
const WOOD = [0xa89c8a, 0x9a8e7c, 0xb3a896];
// A steamer chair of teak gone grey with a green cushion on it: head at u, o, its feet `turn` round from +o.
export function steamer(m, f, u, o, y, turn = 0, bare = false, cloth = TEAL) { // bare: its slats, no cushion on them; cloth: the cushion's look, if not green
  if (m.level < 2) return; const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), W = timber(g, WOOD[0], 'o', u), line = [[-0.1, 1.0], [0.68, 0.36], [1.12, 0.4], [1.9, 0.28]];
  for (let i = 1; i < 4; i++) { const [a, p] = line[i - 1], [b, q] = line[i], w = 0.27; if (bare) { for (let k = -3; k < 4; k++) { const x = k * 0.085; m.flat(g, [[x - 0.033, a, y + p], [x + 0.033, a, y + p], [x + 0.033, b, y + q], [x - 0.033, b, y + q]], [0, i === 1 ? 1 : 0, 1], W); m.flat(g, [[x - 0.033, a, y + p - 0.015], [x + 0.033, a, y + p - 0.015], [x + 0.033, b, y + q - 0.015], [x - 0.033, b, y + q - 0.015]], [0, 0, -1], W); } for (const k of [-1, 1]) m.mesh.bar(g.at(k * 0.31, a, y + p), g.at(k * 0.31, b, y + q), 0.025, W, 4); continue; } m.flat(g, [[-w, a, y + p + 0.07], [w, a, y + p + 0.07], [w, b, y + q + 0.07], [-w, b, y + q + 0.07]], [0, i === 1 ? 1 : 0, 1], cloth); m.flat(g, [[-w, a, y + p], [w, a, y + p], [w, b, y + q], [-w, b, y + q]], [0, 0, -1], cloth); for (const k of [-1, 1]) { m.flat(g, [[k * w, a, y + p], [k * w, b, y + q], [k * w, b, y + q + 0.07], [k * w, a, y + p + 0.07]], [k, 0, 0], cloth); m.mesh.bar(g.at(k * 0.31, a, y + p), g.at(k * 0.31, b, y + q), 0.025, W, 4); } }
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

const CLOTH = of('render', 0xe9e8e4), OAK_POST = 0x9a7a55, SILVER_TEAK = 0x8d857a;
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
export function seat(m, f, u, o, y, { turn = 0, wide = 0.58, wood = SILVER_TEAK, back = 0.92 } = {}) {
  if (m.level < 1) return; const g = turned(f, u, o, turn), h = wide / 2, W = (s, way = 'y') => timber(g, wood, way, s + u), P = { back: true, under: true };
  if (m.level < 2) { m.box(g, -h, h, -0.25, 0.25, y + 0.36, y + 0.43, W(1, 'u'), P); m.box(g, -h, h, -0.29, -0.23, y + 0.43, y + back, W(2), P); return; }
  for (const a of [-h, h - 0.055]) { m.box(g, a, a + 0.055, 0.2, 0.255, y, y + 0.63, W(a), P); m.box(g, a, a + 0.055, -0.29, -0.235, y, y + back - 0.02, W(a + 1), P); m.box(g, a - 0.01, a + 0.065, -0.25, 0.3, y + 0.62, y + 0.65, W(a + 2), P); m.box(g, a + 0.01, a + 0.045, -0.24, 0.2, y + 0.32, y + 0.39, W(a + 3), P); }
  const near = m.level > 2; slats(m, g, -h + 0.01, h - 0.01, -0.22, 0.27, y + 0.4, y + 0.425, near ? 6 : 2, wood); m.box(g, -h, h, -0.29, -0.24, y + back - 0.09, y + back, W(4, 'u'), P); m.box(g, -h + 0.05, h - 0.05, -0.285, -0.245, y + 0.5, y + 0.55, W(5, 'u'), P); slats(m, g, -h + 0.07, h - 0.05, -0.275, -0.255, y + 0.55, y + back - 0.09, near ? Math.round(wide / 0.085) : Math.round(wide / 0.2), wood, 'o', 3);
}
// A slatted teak table, round or square-cornered (`long` by `wide`).
export function slatTable(m, f, u, o, y, { turn = 0, long = 1.4, wide = 0.85, round = false, wood = SILVER_TEAK } = {}) {
  if (m.level < 1) return; const g = turned(f, u, o, turn), T = y + 0.72, near = m.level > 2, r = wide / 2, P = { back: true, under: true };
  if (round) { const n = near ? 9 : 4; for (let i = 0; i < n; i++) { const a = -r + (2 * r * i) / n, b = a + (2 * r) / n - (near ? 0.012 : 0), at = (v) => Math.sqrt(Math.max(0.01, r * r - v * v)), t = timber(g, wood, 'u', i), e = [[-at(a), a], [at(a), a], [at(b), b], [-at(b), b]]; m.flat(g, e.map(([p, q]) => [p, q, T]), [0, 0, 1], t); if (near) m.flat(g, e.map(([p, q]) => [p, q, T - 0.025]), [0, 0, -1], t); } const ring = near ? 20 : 8; for (let i = 0; i < ring; i++) { const a = (i * 6.2832) / ring, b = ((i + 1) * 6.2832) / ring, c = (a + b) / 2; m.flat(g, [[Math.cos(a) * r, Math.sin(a) * r, T - 0.07], [Math.cos(b) * r, Math.sin(b) * r, T - 0.07], [Math.cos(b) * r, Math.sin(b) * r, T + 0.002], [Math.cos(a) * r, Math.sin(a) * r, T + 0.002]], [Math.cos(c), Math.sin(c), 0], timber(g, wood, 'u', i)); } }
  else { slats(m, g, -long / 2, long / 2, -r, r, T - 0.03, T, near ? 8 : 2, wood); m.box(g, -long / 2 + 0.06, long / 2 - 0.06, -r + 0.05, r - 0.05, T - 0.1, T - 0.035, timber(g, wood, 'u', 9), P); }
  const a = round ? r * 0.6 : long / 2 - 0.12, b = round ? r * 0.6 : r - 0.1; if (m.level > 1) for (const p of [-a, a]) for (const q of [-b, b]) m.box(g, p - 0.035, p + 0.035, q - 0.035, q + 0.035, y, T - 0.04, timber(g, wood, 'y', p + q), P); else m.box(g, -0.1, 0.1, -0.1, 0.1, y, T - 0.05, timber(g, wood), P);
}

// A big sunshade of eight panels in two colours by turns, with a hanging edge; lean: how far it tips along u, seed: turns it on its pole.
export function panelSunshade(m, f, u, o, y, { lean = 0, seed = 0, r = 1.12, high = 2.32, colours = [0x5b2f86, 0xf0eef2] } = {}) {
  const n = 8, near = m.level > 2, k = near ? 4 : 1, WHITE = gloss(0xecebe4), V = colours.map((h) => gloss(h)), tip = [u + lean * 0.3, o, y + high], R = (i, t) => { const a = (i / (n * k)) * 6.2832 + seed, c = 1 - 0.045 * Math.sin((i / k) * 3.1416) ** 2 * t; return f.at(tip[0] + Math.cos(a) * r * t * c, tip[1] + Math.sin(a) * r * t * c, tip[2] - 0.5 * t ** 1.35 + Math.cos(a) * r * t * -lean * 0.35); };
  m.mesh.bar(f.at(u, o, y), f.at(...tip), 0.02, WHITE, 6); for (let i = 0; i < n * k; i++) { const look = V[Math.floor(i / k) % 2], dark = { ...look, color: look.color.map((v) => v * 0.6) }, e = f.at(tip[0], tip[1], tip[2] + 0.02); m.mesh.poly([R(i + 1, 1), R(i, 1), R(i, 0.5), R(i + 1, 0.5)], look); m.mesh.poly([R(i + 1, 0.5), R(i, 0.5), e], look); m.mesh.poly([R(i, 1), R(i + 1, 1), f.at(tip[0], tip[1], tip[2] - 0.03)], dark); if (near) { const a = R(i, 1), b = R(i + 1, 1), d = (p) => [p[0], p[1] - 0.1, p[2]]; m.mesh.poly([a, b, d(b), d(a)], look); m.mesh.poly([b, a, d(a), d(b)], dark); } }
  if (near) for (let i = 0; i < n; i++) m.mesh.bar(f.at(tip[0], tip[1], tip[2] - 0.34), R(i * k, 0.55), 0.005, WHITE, 3);
}

// A painted garden seat: three boards to its back, its scrolled ends of cast iron. u, o: the end it starts from, at the back; `long` runs from there.
export function castSeat(m, f, u0, o0, y, turn, { long: len = 1.5, paint = 0xefeee8 } = {}) {
  const p = f.at(u0, o0, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(p[0], p[2], f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), W = gloss(paint), near = m.level > 2, slat = (o0, o1, y0, y1) => m.box(g, 0, len, o0, o1, y + y0, y + y1, W, { under: true, back: true }); for (let i = 0; i < 5; i++) slat(0.02 + i * 0.095, 0.095 + i * 0.095, 0.42, 0.445); for (const [h, o] of [[0.5, -0.02], [0.62, -0.06], [0.74, -0.1]]) slat(o - 0.02, o + 0.005, h, h + 0.09);
  const iron = (u, line, r) => { for (let i = 1; i < line.length; i++) m.mesh.bar(g.at(u, line[i - 1][0], y + line[i - 1][1]), g.at(u, line[i][0], y + line[i][1]), r, W, near ? 6 : 4); }, curl = (v, h, r, a, b) => Array.from({ length: 11 }, (_, i) => { const t = a + ((b - a) * i) / 10, q = r * (1 - i * 0.045); return [v + Math.cos(t) * q, h + Math.sin(t) * q]; });
  for (const u of [0.07, len - 0.07]) { iron(u, [[-0.16, 0], [-0.07, 0.1], [-0.02, 0.25], [0.0, 0.42], [-0.04, 0.6], [-0.12, 0.88]], 0.02); iron(u, [[0.58, 0], [0.5, 0.08], [0.45, 0.25], [0.47, 0.42]], 0.02); iron(u, [[0.0, 0.41], [0.5, 0.41]], 0.018); iron(u, [[-0.05, 0.64], [0.15, 0.66], [0.38, 0.65], ...curl(0.44, 0.57, 0.08, 1.57, -3.6)], 0.018); if (near) { iron(u, [[0.47, 0.42], [0.5, 0.5]], 0.016); iron(u, curl(0.22, 0.25, 0.12, 2.4, -3.6), 0.012); iron(u, curl(0.22, 0.54, 0.075, 0.6, 6.6), 0.01); } }
}

// A milk churn: a straight can, a sloped shoulder, a narrow neck under a lid like a mushroom, two handles. look: its paint (blue at Moonrock, P564).
export function milkChurn(m, f, u, o, y, look, k = 1) {
  if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), R = [[0.001, 0], [0.13, 0], [0.135, 0.02], [0.13, 0.04], [0.13, 0.33], [0.135, 0.345], [0.125, 0.365], [0.09, 0.43], [0.088, 0.47], [0.115, 0.475], [0.118, 0.5], [0.06, 0.52], [0.02, 0.525], [0.02, 0.545], [0.001, 0.55]]; m.mesh.lathe({ x, z, sides: m.level > 2 ? 20 : 8, rings: R.map(([r, h]) => [r * k, y + h * k]), ...look }); if (m.level < 3) return;
  for (const s of [-1, 1]) { const P = [[0.1, 0.4], [0.16, 0.42], [0.16, 0.46], [0.1, 0.475]].map(([r, h]) => f.at(u + s * r * k, o, y + h * k)); for (let i = 1; i < P.length; i++) m.mesh.bar(P[i - 1], P[i], 0.008 * k, look, 5); }
}

// A barbecue like a small barrel: a long enamelled bowl and lid on black legs, two of them with wheels (P564). lid: the colour of its lid, faded.
export function barrelGrill(m, f, u, o, y, turn, lid) {
  if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c + f.n[0] * s, f.t[1] * c + f.n[1] * s), K = ENAMEL, w = 0.3, n = m.level > 2 ? 10 : 4, LID = gloss(lid, 'grey', 120);
  const arc = (r, up, look, h) => { const at = (i) => { const a = (Math.PI * i) / n; return [Math.cos(a) * r, h + up * Math.sin(a)]; }; for (let i = 0; i < n; i++) { const [p, a] = at(i), [q, b] = at(i + 1); m.flat(g, [[-w, p, a], [w, p, a], [w, q, b], [-w, q, b]], [0, p + q, (a + b - 2 * h) * 3], look); } for (const e of [-1, 1]) m.flat(g, Array.from({ length: n + 1 }, (_, i) => { const [p, a] = at(i); return [e * w, p, a]; }), [e, 0, 0], look); };
  arc(0.24, -0.2, K, y + 0.82); arc(0.245, 0.19, LID, y + 0.835); m.box(g, -w - 0.01, w + 0.01, -0.255, 0.255, y + 0.8, y + 0.835, K, { under: true, back: true }); if (m.level < 2) return;
  for (const a of [-1, 1]) for (const b of [-1, 1]) m.mesh.bar(g.at(a * 0.2, b * 0.13, y + 0.66), g.at(a * 0.27, b * 0.24, y), 0.014, K, 5); m.mesh.bar(g.at(-0.14, 0.27, y + 0.93), g.at(0.14, 0.27, y + 0.93), 0.014, timber(g, 0x5a4636, 'u'), 6); m.mesh.bar(g.at(-0.26, -0.2, y + 0.24), g.at(0.26, -0.2, y + 0.24), 0.01, K, 4);
  for (const b of [-1, 1]) { m.mesh.bar(g.at(0.29, b * 0.25 - 0.02, y + 0.085), g.at(0.29, b * 0.25 + 0.02, y + 0.085), 0.085, K, 12); m.mesh.bar(g.at(0.29, b * 0.25 - 0.023, y + 0.085), g.at(0.29, b * 0.25 + 0.023, y + 0.085), 0.045, gloss(0xd8d8d4), 10); }
}

// A plain bench of two planks on short legs, as it stands against a wall.
export function plankBench(m, f, u0, u1, o0, o1, y, hex = 0x8b8072, high = 0.46) {
  if (m.level < 1) return; const W = timber(f, hex, 'u', u0), mid = (o0 + o1) / 2, B = (...q) => m.box(f, ...q, W, { under: true, back: true }); B(u0, u1, o0, mid - 0.006, y + high - 0.04, y + high); B(u0, u1, mid + 0.006, o1, y + high - 0.04, y + high); if (m.level < 2) return; B(u0 + 0.06, u1 - 0.06, o1 - 0.05, o1 - 0.025, y + high - 0.13, y + high - 0.04);
  for (const u of [u0 + 0.12, u1 - 0.17]) for (const o of [o0 + 0.03, o1 - 0.08]) m.box(f, u, u + 0.055, o, o + 0.055, y - 0.05, y + high - 0.04, timber(f, hex, 'y', u), { back: true });
}

// A blackboard in a wooden frame that stands on the ground, two leaves leaning together (P702). words: [name in lettering.py, foot over the ground, capitals' height, wide], written on its front.
export function aBoard(m, f, u, o, y, { wide = 0.62, high = 0.95, words = [], turn = 0, wood = 0xb08a5c, face = CHALKBOARD } = {}) {
  if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g0 = new Frame(x, z, f.t[0] * c + f.n[0] * s, f.t[1] * c + f.n[1] * s), lean = 0.2; for (const g of [g0, g0.back(0, 0)]) {
    const at = ([a, p, h]) => [a, 0.24 - (lean * h) / high + p, y + h], B = (a, b, p, q, h, t, look) => block(m, g, a, b, p, q, h, t, look, { c: 0.003, back: true, way: at }), W = timber(g, wood, 'y', u), h = wide / 2; B(-h, -h + 0.05, 0, 0.03, 0, high, W); B(h - 0.05, h, 0, 0.03, 0, high, W); B(-h + 0.05, h - 0.05, 0, 0.03, high - 0.05, high, W); B(-h + 0.05, h - 0.05, 0, 0.03, 0.12, 0.17, W); B(-h + 0.05, h - 0.05, 0.005, 0.018, 0.17, high - 0.05, face);
    if (g === g0 && m.level > 1) for (const [name, foot, tall, across] of words) lettering(m, g, name, { mid: 0, o: 0.24 - (lean * foot) / high + 0.026, y: y + foot, high: tall, wide: across, look: of('render', 0xe6e4da) });
  }
}

// A folding chair of oiled slats, without arms: two crossed frames, a slatted back and seat (P702). turn: round from the way the frame looks to the way its sitter does.
export function bistroChair(m, f, u, o, y, turn, hex = 0x5f4536) {
  if (m.level < 2) return; const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), W = timber(g, hex, 'y', u), P = (a, p, h) => g.at(a, p, y + h), bar = (a, b, r = 0.016) => m.mesh.bar(P(...a), P(...b), r, W, 4);
  for (const e of [-0.2, 0.2]) { bar([e, 0.24, 0], [e, -0.27, 0.92], 0.018); bar([e * 0.86, -0.26, 0], [e * 0.86, 0.2, 0.45], 0.018); bar([e * 0.86, -0.17, 0.42], [e * 0.86, 0.22, 0.46]); } bar([-0.2, 0.21, 0.06], [0.2, 0.21, 0.06]); bar([-0.17, -0.23, 0.06], [0.17, -0.23, 0.06]);
  const slat = (p0, h0, p1, h1, way) => m.flat(g, [[-0.2, p0, y + h0], [0.2, p0, y + h0], [0.2, p1, y + h1], [-0.2, p1, y + h1]], way, W); for (let i = 0; i < 6; i++) { const p = -0.17 + i * 0.068; for (const w of [1, -1]) slat(p, 0.437 + i * 0.006, p + 0.05, 0.441 + i * 0.006, [0, 0, w]); } for (let i = 0; i < 6; i++) { const h = 0.54 + i * 0.066, at = (k) => 0.24 - (0.51 * k) / 0.92; for (const w of [1, -1]) slat(at(h) + 0.02, h, at(h + 0.045) + 0.02, h + 0.045, [0, w, 0]); }
}

// A round folding table of the same slats on crossed legs.
export function foldingTable(m, f, u, o, y, r = 0.45, hex = 0x77604f) {
  if (m.level < 2) return; const [x, , z] = f.at(u, o, 0), W = timber(f, hex, 'u', u); m.mesh.lathe({ x, z, sides: m.level > 2 ? 22 : 9, rings: [[0.001, y + 0.69], [r - 0.01, y + 0.69], [r, y + 0.7], [r, y + 0.715], [0.001, y + 0.72]], ...W }); for (const e of [-0.24, 0.24]) { m.mesh.bar(f.at(u - 0.3, o + e, y), f.at(u + 0.28, o + e, y + 0.69), 0.019, W, 4); m.mesh.bar(f.at(u + 0.3, o + e * 0.85, y), f.at(u - 0.28, o + e * 0.85, y + 0.69), 0.019, W, 4); } for (const s of [-1, 1]) m.mesh.bar(f.at(u + s * 0.26, o - 0.24, y + 0.06), f.at(u + s * 0.26, o + 0.24, y + 0.06), 0.014, W, 4);
}

const NET = of('boards', 0x1c1e21), TUBE = gloss(0x2a2c2f, 'black', 110);
// A garden chair of black net stretched on a tube frame, with arms (P1524).
export function netChair(m, f, u, o, y, turn) {
  const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), bar = (p, q, r = 0.013) => m.mesh.bar(g.at(p[0], p[1], y + p[2]), g.at(q[0], q[1], y + q[2]), r, TUBE, 6);
  for (const a of [-0.26, 0.26]) { bar([a, 0.24, 0.42], [a, -0.22, 0.38]); bar([a, -0.22, 0.38], [a, -0.42, 0.95]); bar([a, 0.24, 0.42], [a, 0.28, 0]); bar([a, -0.18, 0.4], [a, -0.34, 0]); bar([a, 0.26, 0.62], [a, -0.31, 0.64], 0.016); bar([a, 0.24, 0.42], [a, 0.26, 0.62]); } bar([-0.26, -0.42, 0.95], [0.26, -0.42, 0.95]); bar([-0.26, 0.24, 0.42], [0.26, 0.24, 0.42]);
  for (const s2 of [1, -1]) { m.flat(g, [[-0.25, 0.24, y + 0.425], [0.25, 0.24, y + 0.425], [0.25, -0.22, y + 0.385], [-0.25, -0.22, y + 0.385]], [0, 0, s2], NET); m.flat(g, [[-0.25, -0.22, y + 0.385], [0.25, -0.22, y + 0.385], [0.25, -0.415, y + 0.94], [-0.25, -0.415, y + 0.94]], [0, s2, 0.3 * s2], NET); }
}

const ALLOY = gloss(0xb6babd, 'grey', 90);
// A stacking armchair of aluminium, its back four slats, each arm one tube with the front leg. y: the ground. turn: the way its sitter looks, 0 along o, a quarter turn to -u.
export function slatChair(m, f, u, o, y0, turn = 0, look = ALLOY) {
  if (m.level < 2) return; const near = m.level > 2, c = Math.cos(turn), s = Math.sin(turn), P = (a, b, y) => f.at(u + a * c - b * s, o + a * s + b * c, y0 + y), bar = (a, b, r = 0.0135) => m.mesh.bar(P(...a), P(...b), r, look, near ? 7 : 3), slat = (...p) => { const q = p.map((v) => P(...v)); m.mesh.poly(q, look); m.mesh.poly(q.reverse(), look); }; // a runs to the sitter's side, b ahead
  for (const x of [-0.25, 0.25]) { bar([x * 0.84, -0.2, 0.44], [x * 0.84, -0.3, 0.8]); bar([x, 0.22, 0], [x * 1.08, 0.18, 0.61]); bar([x * 1.08, 0.18, 0.61], [x * 1.08, -0.22, 0.65]); bar([x, -0.3, 0], [x * 0.84, -0.2, 0.44]); if (near) { bar([x * 1.08, -0.22, 0.65], [x * 0.84, -0.25, 0.64]); bar([x * 0.84, -0.2, 0.43], [x * 0.9, 0.2, 0.43]); } }
  bar([-0.21, -0.3, 0.8], [0.21, -0.3, 0.8]); if (!near) { slat([-0.21, -0.22, 0.48], [0.21, -0.22, 0.48], [0.21, -0.28, 0.77], [-0.21, -0.28, 0.77]); slat([-0.22, -0.17, 0.445], [0.22, -0.17, 0.445], [0.22, 0.21, 0.445], [-0.22, 0.21, 0.445]); return; }
  for (const y of [0.5, 0.58, 0.66, 0.74]) { const b = -0.2 - ((y - 0.44) * 0.1) / 0.36; slat([-0.21, b, y - 0.025], [0.21, b, y - 0.025], [0.21, b - 0.014, y + 0.025], [-0.21, b - 0.014, y + 0.025]); } for (let i = 0; i < 6; i++) { const b = -0.17 + i * 0.066; slat([-0.22, b, 0.445], [0.22, b, 0.445], [0.22, b + 0.05, 0.445], [-0.22, b + 0.05, 0.445]); }
}

// A square or long table of the same, l along u and w along o; round: on one foot, l across.
export function cafeTable(m, f, u, o, y, { l = 0.75, w = 0.75, high = 0.735, round = false, look = ALLOY } = {}) {
  if (m.level < 2) return; const near = m.level > 2;
  if (round) { const [x, , z] = f.at(u, o, 0), r = l / 2; m.mesh.lathe({ x, z, sides: near ? 24 : 8, rings: [[0.2, y], [0.2, y + 0.02], [0.03, y + 0.04], [0.03, y + high - 0.035], [r, y + high - 0.035], [r + 0.01, y + high - 0.017], [r, y + high], [0.001, y + high]], ...look }); return; }
  edged(0.008)(m, f, u - l / 2, u + l / 2, o - w / 2, o + w / 2, y + high - 0.035, y + high, look); for (const a of [-1, 1]) for (const b of [-1, 1]) m.mesh.bar(f.at(u + a * (l / 2 - 0.05), o + b * (w / 2 - 0.05), y), f.at(u + a * (l / 2 - 0.05), o + b * (w / 2 - 0.05), y + high - 0.035), 0.018, look, near ? 8 : 3);
}

// A board that leans back, its foot at o and y0; lean: how far back for each metre up. write(g) letters it: g is a frame bent to its face, o outward from it. from: the level of detail from which its writing is drawn (2: also from further off, for a big sign).
export function leaningBoard(m, f, { u0, u1, o, y0, y1, lean = 0.14, look, thick = 0.03, from = 3 }, write = null) {
  const g = Object.create(f); g.at = (u, out, y) => f.at(u, o + out - (y - y0) * lean, y); if (m.level > 1) m.box(g, u0, u1, -thick, 0, y0, y1, look, { back: true, under: true }); if (m.level >= from) write?.(g);
}

// A parasol folded and leant, from its foot p to its tip q, both [u, o, y]: a pole in hanging folds of cloth.
export function leaningParasol(m, f, p, q, look = gloss(0x1d1e20, 'black')) {
  if (m.level < 2) return; m.mesh.bar(f.at(...p), f.at(...q), 0.022, look, m.level > 2 ? 7 : 4); const n = m.level > 2 ? 12 : 6, P = (t, r, i) => { const a = (i / n) * 6.2832, [u, o, y] = p.map((v, k) => v + (q[k] - v) * t); return f.at(u + Math.cos(a) * r, o + Math.sin(a) * r, y); }, R = [[0.42, 0.17], [0.55, 0.16], [0.8, 0.1], [0.97, 0.035]];
  for (let j = 1; j < R.length; j++) for (let i = 0; i < n; i++) { const k = i % 2 ? 0.7 : 1, l = i % 2 ? 1 : 0.7; m.mesh.poly([P(R[j - 1][0], R[j - 1][1] * k, i), P(R[j - 1][0], R[j - 1][1] * l, i + 1), P(R[j][0], R[j][1] * l, i + 1), P(R[j][0], R[j][1] * k, i)], look); }
}

// A clothes airer that turns on its post, open. r: how long its arms are; pegs: how many clothes pegs are left on its lines (P1126).
export function openAirer(m, f, u, o, y, top, r = 1.25, { pegs = 0, turn = 0.4, rise = 0.7, lines = [0.55, 0.75, 0.98] } = {}) { const near = m.level > 2, T = of('render', 0x8f9598), hub = top - 0.35, A = f.at(u, o, y); m.mesh.bar(A, [A[0], top, A[2]], 0.025, T, 6); for (let i = 0; i < 4; i++) { const a = turn + (i * Math.PI) / 2, e = [A[0] + r * Math.cos(a), hub + rise, A[2] + r * Math.sin(a)], a2 = a + Math.PI / 2; m.mesh.bar([A[0], hub, A[2]], e, 0.013, T, 4); for (const k of near ? lines : [0.98]) m.mesh.bar([A[0] + (e[0] - A[0]) * k, hub + rise * k, A[2] + (e[2] - A[2]) * k], [A[0] + r * k * Math.cos(a2), hub + rise * k, A[2] + r * k * Math.sin(a2)], 0.004, T, 3); }
  if (near) for (let i = 0; i < pegs; i++) { const k = lines[i % lines.length], a = turn + (Math.floor(chance(i * 3.1) * 4) * Math.PI) / 2, b = a + Math.PI / 2, t = 0.1 + 0.8 * chance(Math.floor(i / 4) * 5.3 + 1) + 0.09 * (i % 4) * 0.5, p = (c, s) => r * k * (Math.cos(a) * (1 - t) * c + Math.cos(b) * t * c + Math.sin(a) * (1 - t) * s + Math.sin(b) * t * s), x = A[0] + p(1, 0), z = A[2] + p(0, 1), q = hub + rise * k; m.mesh.bar([x, q + 0.02, z], [x, q - 0.075, z], 0.008, of('render', [0xe9ecee, 0xd5dadd, 0x9fc3d4, 0xe9ecee, 0xc4c9cc][i % 5]), 4); }
}

const TEAL_LOWEREDAIRER = of('render', 0x2f9c88);
const POLE = gloss(0x9aa3a0, 'grey');
// A rotary airer, its arms half let down (P1505 has one by each chalet, blue-green).
export function loweredAirer(m, [x, y, z], turn) {
  if (m.level < 2) return; const near = m.level > 2, top = y + 1.5; m.mesh.bar([x, y, z], [x, top, z], 0.022, POLE, 6);
  for (let i = 0; i < 4; i++) { const a = turn + (i * Math.PI) / 2, b = a + Math.PI / 2, p = (t, k) => [x + Math.cos(k) * 0.95 * t, top - 0.25 + 0.28 * t, z + Math.sin(k) * 0.95 * t]; m.mesh.bar([x, top - 0.25, z], p(1, a), 0.012, POLE, 4); if (near) for (const t of [0.4, 0.55, 0.7, 0.85, 1]) m.mesh.bar(p(t, a), p(t, b), 0.005, TEAL_LOWEREDAIRER, 3); else m.mesh.bar(p(1, a), p(1, b), 0.01, TEAL_LOWEREDAIRER, 3); }
}

const IRON = gloss(0x26282b, 'black');
const PEWTER = gloss(0x8f9295, 'grey');
// A round table of cast metal with six chairs, and a parasol through it (P1421).
export function castTableSet(m, f, u, o, y) {
  const ring = (cu, co, r, h, t, look, n = 28) => { for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, b = ((i + 1) / n) * Math.PI * 2; m.mesh.bar(f.at(cu + r * Math.cos(a), co + r * Math.sin(a), h), f.at(cu + r * Math.cos(b), co + r * Math.sin(b), h), t, look, 5); } }, [x, , z] = f.at(u, o, 0), disc = (r, h0, h1, look, sides = 30) => m.mesh.lathe({ x, z, sides, rings: [[0.001, h0], [r, h0], [r, h1], [0.001, h1]], ...look });
  const DARK = gloss(0x55585a, 'grey'), CLOTH = of('render', 0x8f8478); disc(0.62, y + 0.7, y + 0.725, DARK); ring(u, o, 0.63, y + 0.712, 0.014, PEWTER); for (const r of [0.2, 0.4]) ring(u, o, r, y + 0.727, 0.005, PEWTER, 20); for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.4, p = (r, h) => f.at(u + r * Math.cos(a), o + r * Math.sin(a), y + h); m.mesh.bar(p(0.1, 0.7), p(0.14, 0.3), 0.016, PEWTER, 6); m.mesh.bar(p(0.14, 0.3), p(0.42, 0.02), 0.016, PEWTER, 6); }
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.2 + 0.15 * chance(i), c = Math.cos(a), s = Math.sin(a), at = (l, r, h) => f.at(u + c * (0.98 + r) - s * l, o + s * (0.98 + r) + c * l, y + h), bar = (p, q, r = 0.011) => m.mesh.bar(at(...p), at(...q), r, PEWTER, 6);
    for (const l of [-0.21, 0.21]) { bar([l, -0.2, 0], [l * 0.9, -0.18, 0.43]); bar([l, 0.24, 0], [l * 0.95, 0.19, 0.43]); bar([l * 0.95, 0.19, 0.43], [l * 0.9, 0.27, 0.88]); bar([l * 1.1, -0.16, 0.64], [l * 1.05, 0.22, 0.66]); bar([l * 1.1, -0.16, 0.64], [l, -0.18, 0.43]); }
    for (let k = 0; k < 7; k++) { const r = -0.18 + k * 0.062; bar([-0.2, r, 0.43], [0.2, r, 0.43], 0.008); } for (let k = -2; k <= 2; k++) bar([k * 0.07, 0.19, 0.46], [k * 0.075, 0.27, 0.86 + 0.03 * (2 - Math.abs(k))], 0.007); for (let k = -3; k < 3; k++) bar([k * 0.063, 0.27, 0.88 + 0.045 * (1 - Math.abs(k) / 3)], [(k + 1) * 0.063, 0.27, 0.88 + 0.045 * (1 - Math.abs(k + 1) / 3)], 0.011); }
  m.mesh.bar([x, y, z], [x, y + 2.45, z], 0.022, IRON, 8); m.mesh.lathe({ x, z, sides: 16, rings: [[0.24, y], [0.24, y + 0.06], [0.05, y + 0.1], [0.04, y + 0.3], [0.001, y + 0.3]], ...IRON });
  const R = 1.45, rib = (i, r, h) => { const a = (i / 8) * Math.PI * 2; return [u + r * Math.cos(a), o + r * Math.sin(a), h]; }; for (let i = 0; i < 8; i++) { const lo = y + 1.98, hi = y + 2.42, e = [rib(i, R, lo), rib(i + 1, R, lo)], n = [Math.cos(((i + 0.5) / 8) * Math.PI * 2), Math.sin(((i + 0.5) / 8) * Math.PI * 2)]; m.flat(f, [[u, o, hi], ...e], [n[0], n[1], 3], CLOTH); m.flat(f, [[u, o, hi - 0.012], ...e.map(([a, b, h]) => [a, b, h - 0.012])], [-n[0], -n[1], -3], CLOTH); m.flat(f, [e[0], e[1], [e[1][0], e[1][1], lo - 0.11], [e[0][0], e[0][1], lo - 0.11]], [n[0], n[1], 0], CLOTH); m.flat(f, [e[0], e[1], [e[1][0], e[1][1], lo - 0.11], [e[0][0], e[0][1], lo - 0.11]].map(([a, b, h]) => [a - n[0] * 0.008, b - n[1] * 0.008, h]), [-n[0], -n[1], 0], CLOTH); }
}

const CHEST = of('render', 0x8a979b);
const LID = of('render', 0xa9b4b6);
// A box for cushions; look: its sides, lid: its lid, if not the usual.
export const cushionBox = (m, f, u0, u1, o0, o1, y, { look = CHEST, lid = LID } = {}) => { if (m.level < 2) return; m.box(f, u0, u1, o0, o1, y, y + 0.58, look, { back: true }); m.box(f, u0 - 0.03, u1 + 0.03, o0 - 0.03, o1 + 0.03, y + 0.58, y + 0.64, lid, { back: true, under: true }); };

const PI = Math.PI;
// A table for so many a side, a chair at each end, with a parasol shut over it.
export function diningSet(m, f, u, o, y, { l = 1.9, w = 0.95, side = 2, ends = 2, shade = 2.4, turn = false } = {}) {
  if (m.level < 1) return; if (shade) tiedParasol(m, f, u, o, y, y + shade); if (m.level < 2) return; if (turn) { const g = f.across(u, o, 1); return diningSet(m, g, 0, 0, y, { l, w, side, ends, shade: 0 }); }
  teakTable(m, f, u, o, l, w, y); const rows = []; for (let i = 0; i < side; i++) { const d = ((i + 0.5) / side - 0.5) * l * 0.95; rows.push(['seat', u + d, o - w / 2 - 0.35, y + 0.05, 0.58, 0.04 * i], ['seat', u + d, o + w / 2 + 0.38, y + 0.05, 0.58, PI]); } if (ends > 0) rows.push(['seat', u - l / 2 - 0.4, o, y + 0.05, 0.58, -PI / 2]); if (ends > 1) rows.push(['seat', u + l / 2 + 0.42, o + 0.05, y + 0.05, 0.58, PI / 2]); set(m, f, rows);
}

const WICKER_WICKERCHAIR = [0x6a5d52, 0x5f5349, 0x75675b];
// A wicker armchair, dark brown, looking `a` round from +o.
export function wickerChair(m, f, u, o, y, a) {
  const [x, , z] = f.at(u, o, 0), c = Math.cos(a), s = Math.sin(a), g = new Frame(x, z, f.t[0] * c + f.n[0] * s, f.t[1] * c + f.n[1] * s), B = (p, q, r, t, lo, hi, k = 0) => m.box(g, p, q, r, t, y + lo, y + hi, of('boards', WICKER_WICKERCHAIR[k]), { under: true, back: true });
  B(-0.33, 0.33, -0.33, 0.36, 0.08, 0.4); B(-0.36, 0.36, -0.42, -0.32, 0.08, 0.95, 2); for (const k of [-1, 1]) B(k * 0.36 - 0.055, k * 0.36 + 0.055, -0.36, 0.36, 0.05, 0.63, 1); if (m.level > 2) for (let i = 1; i < 11; i++) { const h = 0.05 + i * 0.052; B(-0.418, 0.418, -0.425, 0.364, h, h + 0.008, 1); }
}

const TEAK = of('boards', 0xa3968a);
// A weathered teak chair with arms, standing at the middle of its own frame f (`turnedAt`) and looking to +o.
export function weatheredChair(m, f, y) { // weathered teak with arms, sat in looking to +o
  const B = (a, b, p, q, lo, hi) => m.box(f, a, b, p, q, y + lo, y + hi, TEAK, { under: true, back: true }); B(-0.27, 0.27, -0.25, 0.25, 0.41, 0.45); if (m.level < 3) { B(-0.27, 0.27, -0.29, -0.24, 0.45, 0.92); return; }
  for (const s of [-1, 1]) { B(s * 0.27 - 0.025, s * 0.27 + 0.025, -0.29, -0.24, 0, 0.92); B(s * 0.27 - 0.025, s * 0.27 + 0.025, 0.21, 0.26, 0, 0.62); B(s * 0.27 - 0.03, s * 0.27 + 0.03, -0.27, 0.3, 0.62, 0.65); } B(-0.25, 0.25, -0.285, -0.25, 0.84, 0.93); B(-0.25, 0.25, -0.28, -0.255, 0.48, 0.53); for (let i = 0; i < 6; i++) B(-0.215 + i * 0.08, -0.18 + i * 0.08, -0.276, -0.26, 0.53, 0.84);
}

const RED = [0x45292a, 0x4e2f2e, 0x3b2424];
// A store for bins: boards with gaps between them, under a sloping lid of the same. Its front is at o. wood: the boards' three colours, dark red if none are said; deep: from its front to its back.
export function binStore(m, f, u0, u1, o, y, high, doors, { wood = RED, deep: d = 0.85 } = {}) {
  const W = (i, way = 'y') => timber(f, wood[i % 3], way, i); if (m.level < 2) { m.box(f, u0, u1, o - d, o, y, y + high, of('boards', wood[0]), { back: true }); return; } m.box(f, u0 + 0.03, u1 - 0.03, o - d + 0.03, o - 0.03, y, y + high - 0.06, of('boards', 0x2a1514), { back: true });
  const n = Math.round((u1 - u0) / 0.115); for (let i = 0; i < n; i++) m.box(f, u0 + ((u1 - u0) * i) / n + 0.008, u0 + ((u1 - u0) * (i + 1)) / n - 0.008, o - 0.03, o, y + 0.04, y + high - 0.05, W(i), { back: true }); for (let i = 0; i < 7; i++) for (const [a, b] of [[u0 - 0.02, u0 + 0.03], [u1 - 0.03, u1 + 0.02]]) m.box(f, a, b, o - d + (i * d) / 7 + 0.006, o - d + ((i + 1) * d) / 7 - 0.006, y + 0.04, y + high - 0.05, W(i + 3), { back: true });
  const g = [[u0 - 0.06, o + 0.06, y + high - 0.04], [u1 + 0.06, o + 0.06, y + high - 0.04], [u1 + 0.06, o - d - 0.05, y + high + 0.1], [u0 - 0.06, o - d - 0.05, y + high + 0.1]]; m.flat(f, g, [0, 0.2, 1], W(1, 'u')); m.box(f, u0 - 0.06, u1 + 0.06, o + 0.03, o + 0.06, y + high - 0.12, y + high - 0.035, W(2, 'u'), { under: true });
  for (const [a, b, pane] of doors) { for (const [p, q, r, s] of [[a, a + 0.07, 0.06, high - 0.16], [b - 0.07, b, 0.06, high - 0.16], [a, b, 0.06, 0.15], [a, b, high - 0.25, high - 0.16]]) m.box(f, p, q, o, o + 0.025, y + r, y + s, W(5), { back: true }); for (const h of [0.25, high - 0.35]) m.box(f, a, a + 0.3, o + 0.025, o + 0.035, y + h, y + h + 0.04, of('render', 0xb9bcbc)); if (pane) m.box(f, (a + b) / 2 - 0.12, (a + b) / 2 + 0.12, o, o + 0.03, y + high * 0.52, y + high * 0.52 + 0.3, of('render', 0xcfd3d2)); }
}

// A garden armchair of teak gone grey: slats up its back and along its seat. turn: 0 faces along +o.
export function slattedArmchair(m, f, u, o, y, turn) {
  const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), W = (i) => timber(g, [0x877d70, 0x7b7165, 0x958b7d][i % 3], i % 2 ? 'u' : 'y', i), b = (i, ...a) => m.box(g, ...a, W(i), { back: true, under: true });
  for (const p of [-0.29, 0.23]) { b(0, p, p + 0.06, -0.26, -0.2, y, y + 0.96); b(2, p, p + 0.06, 0.22, 0.28, y, y + 0.64); b(1, p - 0.01, p + 0.07, -0.24, 0.32, y + 0.64, y + 0.67); } for (let i = 0; i < 6; i++) b(1, -0.27, 0.27, -0.18 + i * 0.08, -0.115 + i * 0.08, y + 0.42, y + 0.44); for (let i = 0; i < 7; i++) b(2, -0.2 + i * 0.062, -0.165 + i * 0.062, -0.24, -0.22, y + 0.47, y + 0.88); b(1, -0.27, 0.27, -0.26, -0.2, y + 0.88, y + 0.97); b(3, -0.27, 0.27, 0.22, 0.25, y + 0.36, y + 0.42); b(5, -0.27, 0.27, -0.26, -0.22, y + 0.4, y + 0.47);
}

const CANE_CANECHAIR = [0x9a8163, 0x8a7154, 0xa88e6e].map((c) => of('boards', c));
const CUSHION_CANECHAIR = of('render', 0x857f84);
// A garden chair of cane with grey cushions, turned by `a` (`facing`). wide: over 1 a seat for two.
export function caneChair(m, f, u, o, y, a, wide = 0.66) {
  const g = facing(f, u, o, a), w = wide / 2, near = m.level > 2, L = (i) => CANE_CANECHAIR[i % 3], box = (p, q, r, s, lo, hi, look, c, way) => block(m, g, p, q, r, s, y + lo, y + hi, look, { back: true, c, way });
  if (!near) { box(-w, w, -0.33, 0.32, 0.05, 0.38, L(0)); box(-w, w, -0.4, -0.27, 0.05, 0.92, L(1)); for (const s of [-1, 1]) box(s * w - 0.05, s * w + 0.05, -0.3, 0.32, 0.05, 0.62, L(0)); m.box(g, -w + 0.06, w - 0.06, -0.26, 0.33, y + 0.38, y + 0.47, CUSHION_CANECHAIR); return; }
  const lie = ([p, q, h]) => [p * (1 - 0.06 * (h - y - 0.4)), q - 0.16 * Math.max(0, h - y - 0.45), h]; // the back leans
  for (let i = 0; i < 11; i++) { const h = 0.06 + i * 0.03; box(-w, w, -0.33, 0.32, h, h + 0.027, L(i), 0.006); } // rounds of cane below the seat
  for (let i = 0; i < 19; i++) { const h = 0.39 + i * 0.029, t = Math.max(0, (i - 13) / 6), n = w * Math.sqrt(1 - 0.55 * t * t); box(-n, n, -0.4, -0.31, h, h + 0.026, L(i * 2), 0.008, lie); }
  for (const s of [-1, 1]) { for (let i = 0; i < 8; i++) { const h = 0.39 + i * 0.029, e = 0.33 - 0.03 * Math.max(0, i - 5); box(s * w - 0.035, s * w + 0.035, -0.35, e, h, h + 0.026, L(i + s + 1), 0.008); } const P = [[s * w, -0.4, 0.78], [s * (w + 0.01), -0.3, 0.66], [s * (w + 0.015), 0.1, 0.635], [s * (w + 0.01), 0.33, 0.6], [s * w, 0.36, 0.45], [s * w, 0.34, 0.05]]; for (let i = 1; i < P.length; i++) m.mesh.bar(g.at(P[i - 1][0], P[i - 1][1], y + P[i - 1][2]), g.at(P[i][0], P[i][1], y + P[i][2]), 0.036, L(i), 7); }
  for (let k = 0, n = wide > 1 ? 2 : 1; k < n; k++) { const a0 = -w + 0.05 + ((2 * w - 0.1) * k) / n, a1 = a0 + (2 * w - 0.1) / n; box(a0 + 0.006, a1 - 0.006, -0.29, 0.34, 0.385, 0.485, CUSHION_CANECHAIR, 0.035); box(a0 + 0.02, a1 - 0.02, -0.33, -0.2, 0.47, 0.96, of('render', 0x8e888c), 0.05, lie); }
}

// A small round table on three crossed legs, r its half width, h high.
export function tripodTable(m, f, u, o, y, r, h, look) { const [x, z] = xz(f, u, o), n = m.level > 2 ? 18 : 8; m.mesh.lathe({ x, z, sides: n, rings: [[0.001, y + h - 0.03], [r, y + h - 0.03], [r, y + h], [0.001, y + h]], ...look }); for (let i = 0; i < 3; i++) m.mesh.bar([x + Math.cos(i * 2.1) * r * 0.9, y, z + Math.sin(i * 2.1) * r * 0.9], [x - Math.cos(i * 2.1) * r * 0.5, y + h, z - Math.sin(i * 2.1) * r * 0.5], 0.014, look, 5); }

const WHITE = gloss(0xf3f3f0);
// An oval table of cane with a glass top, a pot of pinks on it.
export function ovalCaneTable(m, f, u, o, y, a, b) {
  const n = m.level > 2 ? 22 : 10, ring = (k, h) => Array.from({ length: n }, (_, i) => [u + a * k * Math.cos((i * 6.2832) / n), o + b * k * Math.sin((i * 6.2832) / n), y + h]), band = (k0, h0, k1, h1, look) => { const p = ring(k0, h0), q = ring(k1, h1); for (let i = 0; i < n; i++) { const j = (i + 1) % n, c = Math.cos(((i + 0.5) * 6.2832) / n), s = Math.sin(((i + 0.5) * 6.2832) / n); m.flat(f, [p[i], p[j], q[j], q[i]], [c, s, k0 > k1 ? 0.5 : 0], look); } };
  for (let i = 0; i < 9; i++) band(0.62 + 0.012 * (i % 2), i * 0.068, 0.62 + 0.012 * (i % 2), (i + 1) * 0.068, CANE_CANECHAIR[i % 3]); for (let i = 0; i < 3; i++) band(1, 0.61 + i * 0.036, 1, 0.645 + i * 0.036, CANE_CANECHAIR[(i + 1) % 3]); m.flat(f, ring(1, 0.72), [0, 0, 1], gloss(0xb5b7b2, 'grey')); tub(m, f, u + 0.12, o - 0.1, y + 0.72, 0.2, WHITE);
}

// A trunk from the sea set on end, rust red where its bark has gone, silver at its broken top, with a small notice on it.
export function driftwood(m, f, u, o, y) {
  const near = m.level > 2, n = near ? 20 : 8, P = [[0, 0.17, 0], [0.5, 0.16, 0.02], [1.0, 0.17, 0.01], [1.25, 0.125, -0.02], [1.42, 0.075, -0.05], [1.62, 0.05, -0.03], [1.8, 0.055, -0.04], [2.05, 0.014, -0.02]], [X, Z] = xz(f, u, o), ring = (i) => Array.from({ length: n }, (_, k) => { const [h, r, lean] = P[i], a = (k * 6.2832) / n, q = r * (0.82 + 0.36 * chance(k * 3.1 + i * 0.7)); return [X + f.t[0] * lean + Math.cos(a) * q, y + h + 0.05 * (chance(k + i * 5) - 0.5) * (i ? 1 : 0), Z + f.t[1] * lean + Math.sin(a) * q]; });
  for (let i = 1; i < P.length; i++) { const p = ring(i - 1), q = ring(i); for (let k = 0; k < n; k++) { const j = (k + 1) % n, grey = i > 4 || k % 9 === 1 || (i === 4 && k % 3 === 0); m.mesh.poly([p[k], q[k], q[j], p[j]], of('render', grey ? [0xa89f95, 0x8a827a, 0x6d655d][k % 3] : [0x8a4526, 0x773c22, 0x955233, 0x5f3424][(k * 3) % 4])); } }
  m.box(f, u - 0.1, u + 0.12, o + 0.16, o + 0.19, y + 0.95, y + 1.1, WHITE, { back: true });
}

const GREY = gloss(0x8e9294, 'grey');
// A square grey cafe table, its middle at [x, z].
export function squareTable(m, x, y, z, a) { const P = (u, v) => [x + Math.cos(a) * u - Math.sin(a) * v, z + Math.sin(a) * u + Math.cos(a) * v], box = (u, v, l, w, lo, hi, k) => { const [p, q] = P(u, v); m.mesh.box({ x: p, z: q, a, l, w, y0: y + lo, y1: y + hi, ...k }); }; box(0, 0, 0.92, 0.92, 0.7, 0.735, GREY); box(0, 0, 0.84, 0.84, 0.735, 0.742, gloss(0x2f3a40, 'black')); for (const u of [-0.4, 0.4]) for (const v of [-0.4, 0.4]) box(u, v, 0.05, 0.05, 0, 0.7, GREY); }

const STEEL_BASKETCHAIR = gloss(0xb9bcbd, 'grey');
// A tall-backed chair of grey basketwork on tube legs at [x, z]. a: the way its sitter looks.
export function basketChair(m, x, y, z, a) { // grey basketwork, one curve from the seat up the tall back, on tube legs. a: the way its sitter looks
  const c = Math.cos(a), s = Math.sin(a), P = (u, v, h) => [x + c * u - s * v, y + h, z + s * u + c * v], WEAVE = [0xa3a6a6, 0x959899].map((h) => of('concrete', h)), line = [[0.26, 0.43], [-0.05, 0.42], [-0.2, 0.46], [-0.26, 0.62], [-0.31, 0.84], [-0.36, 1.0]], near = m.level > 2;
  for (let i = 1; i < line.length; i++) { const [p, q] = [line[i - 1], line[i]], n = near ? 7 : 1; for (let j = 0; j < n; j++) { const v0 = -0.25 + (0.5 * j) / n, v1 = -0.25 + (0.5 * (j + 1)) / n, f = [P(p[0], v0, p[1]), P(p[0], v1, p[1]), P(q[0], v1, q[1]), P(q[0], v0, q[1])]; m.mesh.poly(f, WEAVE[(i + j) % 2]); m.mesh.poly(f.slice().reverse(), WEAVE[(i + j) % 2]); } }
  for (const v of [-0.25, 0.25]) { m.mesh.bar(P(0.24, v, 0), P(0.24, v, 0.64), 0.012, STEEL_BASKETCHAIR, 5); m.mesh.bar(P(-0.24, v, 0), P(-0.24, v, 0.5), 0.012, STEEL_BASKETCHAIR, 5); m.mesh.bar(P(0.24, v, 0.64), P(-0.3, v, 0.66), 0.014, STEEL_BASKETCHAIR, 5); }
}

const IRON_QUAYBENCH = paint(0x1b1c1f);
const SEAT = { layer: LAYER.boards, color: lin(0x5a4540) };
// A bench with iron ends and boards for a seat and a back.
export function quayBench(m, f, u, o, y) { // iron ends, boards for a seat and a back
  for (const s of [-0.75, 0.75]) { m.box(f, u + s - 0.04, u + s + 0.04, o - 0.05, o + 0.5, y, y + 0.74, IRON_QUAYBENCH, { back: true }); m.box(f, u + s - 0.04, u + s + 0.04, o - 0.12, o - 0.04, y + 0.7, y + 1.24, IRON_QUAYBENCH, { back: true }); }
  m.box(f, u - 0.95, u + 0.95, o - 0.05, o + 0.45, y + 0.74, y + 0.79, SEAT, { under: true, back: true }); m.box(f, u - 0.95, u + 0.95, o - 0.06, o - 0.01, y + 0.96, y + 1.26, SEAT, { under: true, back: true });
}

// A picnic table with its two benches.
export function picnicTable(m, f, u, o, y, look = SEAT) { // look: its boards, if not brown
  if (m.level < 2) return;
  m.box(f, u - 0.85, u + 0.85, o - 0.36, o + 0.36, y + 0.7, y + 0.75, look, { under: true, back: true }); for (const s of [-0.72, 0.72]) m.box(f, u - 0.85, u + 0.85, o + s - 0.13, o + s + 0.13, y + 0.42, y + 0.46, look, { under: true, back: true });
  for (const s of [-0.6, 0.6]) for (const w of [-1, 1]) m.mesh.bar(f.at(u + s, o + w * 0.75, y), f.at(u + s, o + w * 0.15, y + 0.7), 0.035, look, 4);
}

const SILVERED = [0xa9a499, 0x9a958a, 0xb5b0a5, 0x8d887e, 0xa19b8f];
// A picnic table of heavy boards gone silver in the weather (below the Turk's Head, P1095): a top of five planks with gaps between them, a bench of two along each side, all on two frames of crossed legs with a brace from each to the top.
// u, o: its middle, y: the ground; turn: as in `turnedAt`; long: of its top; tones: the boards' colours.
export function boardPicnic(m, f, u, o, y, { turn = 0, long = 1.8, tones = SILVERED, seed = 1 } = {}) {
  if (m.level < 2) return; const near = m.level > 2, g = turnedAt(f, u, o, turn), h = long / 2, c = (i) => chance(seed * 7.1 + i * 3.3), wood = (i) => (near ? timber(g, tones[Math.floor(c(i) * tones.length)], 'u', seed + i * 0.37) : of('boards', tones[i % tones.length])), box = edged(0.007);
  const planks = (o0, o1, n, y0, y1, k) => { const w = (o1 - o0) / n; if (!near) return m.box(g, -h, h, o0, o1, y0, y1, wood(k), { under: true, back: true }); for (let i = 0; i < n; i++) box(m, g, -h + 0.02 * c(i + k), h - 0.02 * c(i + k + 5), o0 + i * w + 0.005, o0 + (i + 1) * w - 0.005, y0, y1 - 0.004 * c(i + k + 9), wood(i + k)); };
  planks(-0.37, 0.37, 5, y + 0.71, y + 0.755, 1); for (const s of [-1, 1]) planks(s > 0 ? 0.58 : -0.86, s > 0 ? 0.86 : -0.58, 2, y + 0.42, y + 0.46, 11 + s * 3);
  for (const e of [-1, 1]) { const u0 = e * (h - 0.28), LEG = of('boards', tones[1]), a = u0 - 0.024, b = u0 + 0.024; for (const s of [-1, 1]) { const P = [[s * 0.77, y - 0.03], [s * 0.67, y - 0.03], [s * 0.2, y + 0.71], [s * 0.3, y + 0.71]]; for (const [v, w] of [[a, -1], [b, 1]]) m.flat(g, P.map(([p, q]) => [v, p, q]), [w, 0, 0], LEG); for (const [i, j, n] of [[0, 3, s], [1, 2, -s]]) m.flat(g, [[a, ...P[i]], [b, ...P[i]], [b, ...P[j]], [a, ...P[j]]], [0, n, 0.3], LEG); }
    box(m, g, b, b + 0.045, -0.84, 0.84, y + 0.325, y + 0.42, LEG); box(m, g, b, b + 0.045, -0.35, 0.35, y + 0.62, y + 0.71, LEG); if (near) m.mesh.bar(g.at(u0, 0, y + 0.4), g.at(u0 - e * 0.5, 0, y + 0.7), 0.03, LEG, 4); }
}

// A square picnic table for eight: a planked top on sloping struts and a bench along each side on its own posts, the whole 2 r across (P182). Close to only.
export function squarePicnic(m, f, u, o, y, { r = 1.02, hex = 0x8a6a48 } = {}) {
  if (m.level < 2) return; const near = m.level > 2, t = r * 0.56, n = near ? 6 : 1;
  for (let i = 0; i < n; i++) m.box(f, u - t, u + t, o - t + (2 * t * i) / n + 0.005, o - t + (2 * t * (i + 1)) / n - 0.005, y + 0.71, y + 0.75, timber(f, hex, 'u', i), { under: true, back: true });
  for (let k = 0; k < 4; k++) {
    const g = turned(f, u, o, (k * Math.PI) / 2), W = (way, s) => timber(g, hex, way, s + k), P = { under: true, back: true };
    for (const [p, q] of near ? [[r - 0.27, r - 0.14], [r - 0.13, r]] : [[r - 0.27, r]]) m.box(g, -t, t, p, q, y + 0.42, y + 0.46, W('u', p), P);
    for (const s of [-1, 1]) { const a = s * (t - 0.14); m.box(g, a - 0.045, a + 0.045, r - 0.2, r - 0.1, y - 0.1, y + 0.42, W('y', s), P); m.mesh.bar(g.at(a * 0.8, t - 0.1, y + 0.71), g.at(a * 0.8, r - 0.2, y + 0.36), 0.035, W('y', s), 4); if (near) m.box(g, a - 0.02, a + 0.02, t - 0.3, r - 0.1, y + 0.35, y + 0.42, W('u', s), P); }
  }
}

const OAK = of('concrete', 0x6f6354);
// A small slatted table (s 0) or a folding chair looking along s
export function foldingChair(m, f, u, o, y, s) {
  const b = (...q) => m.box(f, ...q, OAK, { under: true, back: true }), leg = (p, q) => m.mesh.bar(f.at(...p), f.at(...q), 0.014, OAK, 4);
  if (!s) { for (let i = 0; i < 5; i++) b(u - 0.28 + i * 0.115, u - 0.18 + i * 0.115, o - 0.28, o + 0.28, y + 0.68, y + 0.7); for (const e of [-1, 1]) for (const d of [-1, 1]) leg([u + e * 0.24, o + d * 0.24, y], [u - e * 0.22, o + d * 0.24, y + 0.68]); return; }
  for (let i = 0; i < 4; i++) b(u - 0.19 + i * 0.1, u - 0.1 + i * 0.1, o - 0.21, o + 0.21, y + 0.42, y + 0.44); for (const d of [-0.2, 0.2]) { leg([u + s * 0.2, o + d, y], [u - s * 0.24, o + d, y + 0.88]); leg([u - s * 0.2, o + d, y], [u + s * 0.18, o + d, y + 0.43]); }
  for (const h of [0.56, 0.68, 0.8]) { const v = u - s * (h - 0.42) * 0.52 - s * 0.03; b(v - 0.01, v + 0.01, o - 0.2, o + 0.2, y + h, y + h + 0.08); }
}

// An armchair of tan basketwork looking along s (1 or -1).
export function tanChair(m, f, u, o, y, s) { // an armchair of tan basketwork
  const T = of('concrete', 0x9a7550), b = (...q) => m.box(f, ...q, T, { under: true, back: true }); b(u - 0.3, u + 0.3, o - 0.28, o + 0.3, y + 0.05, y + 0.4); b(u - 0.32, u + 0.32, o - 0.34, o - 0.25, y + 0.05, y + 0.85); for (const e of [-1, 1]) b(u + e * 0.3 - 0.05, u + e * 0.3 + 0.05, o - 0.28, o + 0.32, y + 0.05, y + 0.62);
  m.box(f, u - 0.24, u + 0.24, o - 0.24, o + 0.27, y + 0.4, y + 0.48, of('render', 0xe8e0cf));
}

// A teak table gone grey, slatted, from u0 to u1 and o0 to o1.
export function slattedTable(m, f, u0, u1, o0, o1, y, hex = 0xa59a88) {
  const W = timber(f, hex, 'u', u0), b = (...a) => m.box(f, ...a, W, { back: true, under: true }), n = m.level > 2 ? Math.round((o1 - o0) / 0.1) : 1, d = (o1 - o0) / n; for (let i = 0; i < n; i++) b(u0, u1, o0 + i * d, o0 + (i + 1) * d - (n > 1 ? 0.008 : 0), y + 0.7, y + 0.735);
  for (const u of [u0 + 0.05, u1 - 0.13]) for (const o of [o0 + 0.05, o1 - 0.13]) b(u, u + 0.08, o, o + 0.08, y, y + 0.7); b(u0 + 0.08, u1 - 0.08, o0 + 0.07, o0 + 0.1, y + 0.61, y + 0.7); b(u0 + 0.08, u1 - 0.08, o1 - 0.1, o1 - 0.07, y + 0.61, y + 0.7);
}

// A teak armchair of upright slats whose sitter looks the way `turn` says (0 out of the wall).
export function slattedChair(m, f, u, o, y, turn, hex = 0xa59a88) {
  const g = turnedAt(f, u, o, turn), W = timber(g, hex, 'y', u), b = (...a) => m.box(g, ...a, W, { back: true, under: true }); b(-0.25, 0.25, -0.22, 0.25, y + 0.4, y + 0.44); b(-0.27, 0.27, -0.25, -0.21, y + 0.84, y + 0.93);
  if (m.level < 3) { b(-0.25, 0.25, -0.25, -0.22, y, y + 0.9); return; } for (const p of [-0.28, 0.23]) { b(p, p + 0.05, -0.25, -0.2, y, y + 0.9); b(p, p + 0.05, 0.2, 0.25, y, y + 0.64); b(p - 0.01, p + 0.06, -0.24, 0.28, y + 0.64, y + 0.67); } for (let i = 0; i < 7; i++) b(-0.2 + i * 0.061, -0.165 + i * 0.061, -0.24, -0.215, y + 0.46, y + 0.85); b(-0.23, 0.23, -0.245, -0.21, y + 0.44, y + 0.49);
}

// A whole set: the table, its chairs along both sides and one at either end if `ends`.
export function teakSet(m, f, u0, u1, o0, o1, y, { side: n = 2, ends = true, hex } = {}) {
  slattedTable(m, f, u0, u1, o0, o1, y, hex); for (let i = 0; i < n; i++) { const u = u0 + ((u1 - u0) * (i + 0.5)) / n; slattedChair(m, f, u, o0 - 0.3, y, 0, hex); slattedChair(m, f, u, o1 + 0.3, y, Math.PI, hex); } if (ends) { slattedChair(m, f, u0 - 0.32, (o0 + o1) / 2, y, -Math.PI / 2, hex); slattedChair(m, f, u1 + 0.32, (o0 + o1) / 2, y, Math.PI / 2, hex); }
}

// A parasol tied up (`shut`) or open, r its half width; drop: how far its rim hangs below its tip; lip: how deep the edge of its cloth; pole: its wood.
export function poleParasol(m, f, u, o, y, { top = 2.35, r = 1.3, shut = false, look = of('render', 0xded5c0), drop = 0.45, lip = 0.12, pole = of('boards', 0x8a6f52) } = {}) {
  const [x, , z] = f.at(u, o, 0), h = y + top; m.mesh.bar([x, y, z], [x, h + 0.05, z], 0.022, pole, 6); m.mesh.lathe({ x, z, sides: 8, rings: [[0.24, y], [0.24, y + 0.05], [0.04, y + 0.08]], ...of('concrete', 0x5d5a55) });
  if (shut) { m.mesh.lathe({ x, z, sides: m.level > 2 ? 10 : 6, rings: [[0.16, h - 1.45], [0.17, h - 1.2], [0.11, h - 0.75], [0.12, h - 0.55], [0.05, h - 0.06], [0.01, h]], ...look }); return; }
  const n = 8, rim = Array.from({ length: n }, (_, i) => [x + Math.cos((i / n) * 6.2832) * r, h - drop, z + Math.sin((i / n) * 6.2832) * r]), tip = [x, h, z], dark = { ...look, color: look.color.map((v) => v * 0.7) }; for (let i = 0; i < n; i++) { const a = rim[i], b = rim[(i + 1) % n], d = (p) => [p[0], p[1] - lip, p[2]]; m.mesh.poly([a, tip, b], look); m.mesh.poly([a, b, tip], dark); m.mesh.poly([a, b, d(b), d(a)], look); m.mesh.poly([a, d(a), d(b), b], look); }
}

const BLACK = gloss(0x24262a, 'black');
// A chair of woven cane like an egg, hung from a bent pole.
export function eggChair(m, f, u, o, y) {
  const CANE = of('boards', 0x3b3431), at = (a, b, c) => f.at(u + a, o + b, y + c), n = m.level > 2 ? 16 : 7, rings = [[0.1, 0.42], [0.32, 0.55], [0.44, 0.8], [0.47, 1.05], [0.43, 1.35], [0.3, 1.65], [0.1, 1.85]]; const P = (i, [r, h]) => { const t = (i / n) * 6.2832; return at(Math.cos(t) * r, Math.sin(t) * r * 0.85, h); };
  for (let i = 0; i < n; i++) for (let j = 1; j < rings.length; j++) { const open = Math.sin(((i + 0.5) / n) * 6.2832) > 0.25 && rings[j][1] > 0.85; if (!open) m.mesh.bar(P(i, rings[j - 1]), P(i, rings[j]), 0.009, CANE, 3); if (!open || j === rings.length - 1) m.mesh.bar(P(i, rings[j]), P(i + 1, rings[j]), 0.009, CANE, 3); }
  m.box(f, u - 0.3, u + 0.3, o - 0.25, o + 0.25, y + 0.55, y + 0.68, of('render', 0x77706a), { back: true, under: true }); const pole = [[0, -0.55, 0.03], [0, -0.68, 1.0], [0, -0.55, 1.75], [0, -0.25, 2.1], [0, 0, 2.1], [0, 0, 1.85]]; for (let i = 1; i < pole.length; i++) m.mesh.bar(at(...pole[i - 1]), at(...pole[i]), 0.025, BLACK, 6); const [x, , z] = at(0, 0, 0); m.mesh.lathe({ x, z, sides: 12, rings: [[0.5, y], [0.5, y + 0.04], [0.02, y + 0.05]], ...BLACK });
}

// A low broad chair of boards with wide arms, pale oak.
export function boardLounge(m, f, u, o, y, turn) {
  const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), W = timber(g, 0xc4ab8b, 'y', u); for (let i = 0; i < 5; i++) { const a = -0.28 + i * 0.115, h = 0.95 - 0.02 * (i - 2) ** 2; for (const [k, d] of [[0, 1], [0.03, -1]]) m.flat(g, [[a, -0.2 - k, y + 0.28], [a + 0.1, -0.2 - k, y + 0.28], [a + 0.1, -0.55 - k, y + h], [a, -0.55 - k, y + h]], [0, d, 0.4 * d], W); }
  m.flat(g, [[-0.28, -0.22, y + 0.28], [0.28, -0.22, y + 0.28], [0.28, 0.32, y + 0.4], [-0.28, 0.32, y + 0.4]], [0, 0, 1], W); m.box(g, -0.28, 0.28, 0.3, 0.33, y + 0.05, y + 0.4, W, { back: true }); for (const p of [-0.4, 0.28]) { m.box(g, p, p + 0.12, -0.4, 0.4, y + 0.56, y + 0.59, W, { back: true, under: true }); for (const q of [-0.35, 0.28]) m.box(g, p + 0.03, p + 0.07, q, q + 0.08, y, y + 0.56, W, { back: true }); }
}

const TEAK_FURLEDSHADE = of('boards', 0x8d8776);
// A sunshade tied shut, `high` tall, its cloth in deep folds round the pole. low: the share of its height at which the cloth ends, if not near the ground; full: how much wider than usual it hangs (Covean Cottage, P630).
export function furledShade(m, f, u, o, y, high, look, { low = 0.14, full = 1 } = {}) {
  const n = m.level > 2 ? 22 : 8, [x, , z] = f.at(u, o, 0), rings = [[0.03, 0.97], [0.12, 0.93], [0.17, 0.78], [0.13, 0.6], [0.19, 0.4], [0.16, 0.24], [0.2, 0.14]].map(([r, h]) => [r * full, 1 - ((1 - h) * (1 - low)) / 0.86]), P = (i, [r, h], j) => { const a = (i / n) * 6.2832 + j * 0.12, q = r * (i % 2 ? 0.62 : 1.06 + 0.12 * Math.sin(i * 2.1 + j)); return [x + Math.cos(a) * q, y + h * high - (i % 2 ? 0 : 0.05 * chance(i + j * 3)), z + Math.sin(a) * q]; };
  for (let j = 1; j < rings.length; j++) for (let i = 0; i < n; i++) { const k = i % 2 ? 0.8 : 1.05; m.mesh.poly([P(i, rings[j - 1], j - 1), P(i + 1, rings[j - 1], j - 1), P(i + 1, rings[j], j), P(i, rings[j], j)], { ...look, color: look.color.map((v) => v * k) }); }
  m.mesh.bar([x, y, z], [x, y + high, z], 0.022, TEAK_FURLEDSHADE, 5); m.mesh.lathe({ x, z, sides: 8, rings: [[0.03, y + high * 0.96], [0.045, y + high], [0.02, y + high + 0.03], [0.04, y + high + 0.06], [0.001, y + high + 0.12]], ...TEAK_FURLEDSHADE });
}

// A grey teak chair with no arms, slats up its back.
export function armlessChair(m, f, u, o, y, a) { // grey teak, no arms, slats up its back; sat in looking to its frame's +o
  const g = facing(f, u, o, a), B = (p, q, r, t, lo, hi) => m.box(g, p, q, r, t, y + lo, y + hi, TEAK_FURLEDSHADE, { under: true, back: true }); if (m.level < 3) { B(-0.22, 0.22, -0.2, 0.2, 0.4, 0.44); B(-0.22, 0.22, -0.24, -0.2, 0.1, 0.9); return; }
  for (const s of [-1, 1]) { B(s * 0.21 - 0.022, s * 0.21 + 0.022, -0.24, -0.195, 0, 0.92); B(s * 0.21 - 0.022, s * 0.21 + 0.022, 0.17, 0.215, 0, 0.41); B(s * 0.21 - 0.015, s * 0.21 + 0.015, -0.2, 0.18, 0.2, 0.235); } for (let i = 0; i < 4; i++) B(-0.23, 0.23, -0.19 + i * 0.105, -0.1 + i * 0.105, 0.41, 0.435); B(-0.2, 0.2, -0.235, -0.205, 0.83, 0.92); B(-0.2, 0.2, -0.23, -0.21, 0.5, 0.55); for (let i = 0; i < 5; i++) B(-0.16 + i * 0.07, -0.12 + i * 0.07, -0.23, -0.215, 0.55, 0.83);
}

const IRON_SLATTEDROUNDTABLE = gloss(0x2a2622, 'black', 170);
// A round teak table, its slatted top on two crossed pairs of legs.
export function slattedRoundTable(m, f, u, o, y, r = 0.6) { // slatted top on two crossed pairs of legs
  const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 26 : 8, rings: [[0.001, y + 0.7], [r, y + 0.7], [r, y + 0.735], [0.001, y + 0.737]], ...TEAK_FURLEDSHADE }); if (m.level < 3) return;
  for (let i = -4; i < 5; i++) { const w = Math.sqrt(r * r - (i * 0.12) ** 2) * 0.97; block(m, f, u + i * 0.12 - 0.004, u + i * 0.12 + 0.004, o - w, o + w, y + 0.736, y + 0.7385, IRON_SLATTEDROUNDTABLE, { c: 0.0005 }); }
  for (const s of [-1, 1]) for (const t of [-1, 1]) m.mesh.bar(f.at(u + s * 0.24, o + t * 0.42, y), f.at(u + s * 0.24, o - t * 0.38, y + 0.7), 0.022, TEAK_FURLEDSHADE, 5);
}

// A top of n planks from u0 to u1 and o0 to o1 at height h: for a bench or a table.
export const plankTop = (m, f, u0, u1, o0, o1, h, look, n) => { if (m.level < 3) { m.box(f, u0, u1, o0, o1, h - 0.05, h, look, { under: true }); return; } for (let i = 0; i < n; i++) { const a = u0 + ((u1 - u0) * i) / n; m.box(f, a + 0.004, a + (u1 - u0) / n - 0.004, o0, o1, h - 0.035 + 0.004 * chance(i), h, look, { under: true }); } };

// n level slats one over another from y0 to y1: the side of a planter or a bin store.
export const slatSide = (m, f, u0, u1, o, y0, y1, look, n) => { if (m.level < 2) { m.box(f, u0, u1, o - 0.02, o + 0.02, y0, y1, look, { back: true, under: true }); return; } for (let i = 0; i < n; i++) { const a = y0 + ((y1 - y0) * i) / n; m.box(f, u0, u1, o - 0.012, o + 0.012, a, a + ((y1 - y0) / n) * 0.72, look, { back: true, under: true }); } };

// A small inflatable standing on its stern, its inside to the sea: two tubes that meet at the bow, a grey floor, a dark board across the foot.
export function standingTender(m, f, u, o, y) {
  const line = [[0.6, 0], [0.62, 1.35], [0.52, 1.85], [0.3, 2.3], [0.08, 2.48]], RUBBER = { layer: LAYER.render, color: lin(0xe9e7e0) }, FLOOR = { layer: LAYER.render, color: lin(0x4d5157) }, r = 0.17;
  m.flat(f, [...line.map(([a, h]) => [u + a, o - 0.08, y + h + 0.1]), ...line.slice().reverse().map(([a, h]) => [u - a, o - 0.08, y + h + 0.1])], [0, 1, 0], FLOOR);
  for (const s of [1, -1]) for (let i = 1; i < line.length; i++) { const [a, h] = line[i - 1], [b, k] = line[i], t = 0.05 / Math.hypot(b - a, k - h); m.mesh.bar(f.at(u + s * (a - (b - a) * t), o, y + h - (k - h) * t), f.at(u + s * (b + (b - a) * t), o, y + k + (k - h) * t), r, RUBBER, m.level > 1 ? 9 : 5); }
  m.box(f, u - 0.46, u + 0.46, o - 0.12, o + 0.16, y + 0.36, y + 0.41, { layer: LAYER.boards, color: lin(0x6b5a48) }, { under: true, back: true });
  m.box(f, u - 0.46, u + 0.46, o - 0.02, o + 0.06, y + 1.05, y + 1.27, { layer: LAYER.boards, color: lin(0x3b3f45) }, { under: true, back: true });
}

const RUB = of('render', 0x211f1e);
const HUB = of('sheet', 0x8e9192);
// A wheel standing on its tread, its axle along o: r its radius, w its width; lugs: as many as a tractor's tyre has.
export function tyre(m, g, u, o, y, r, w, hub = HUB, lugs = 0) { // standing, its axle along o
  const n = m.level > 2 ? 24 : 10, at = (i, q, d) => { const t = (i / n) * 6.2832; return [u + q * Math.cos(t), o + d, y + r + q * Math.sin(t)]; }; for (let i = 0; i < n; i++) { const t = ((i + 0.5) / n) * 6.2832, d = [Math.cos(t), 0, Math.sin(t)], k = lugs && i % 2 ? 0.93 : 1; m.flat(g, [at(i, r * k, -w / 2), at(i + 1, r * k, -w / 2), at(i + 1, r * k, w / 2), at(i, r * k, w / 2)], d, RUB); for (const s of [1, -1]) { m.flat(g, [at(i, r, (s * w) / 2), at(i + 1, r, (s * w) / 2), at(i + 1, r * 0.58, s * w * 0.52), at(i, r * 0.58, s * w * 0.52)], [0, s, 0], RUB); m.flat(g, [at(i, r * 0.58, s * w * 0.42), at(i + 1, r * 0.58, s * w * 0.42), [u, o + s * w * 0.3, y + r]], [d[0] * 0.3, s, d[2] * 0.3], hub); } }
}

const RUST = of('concrete', 0x5f3b26);
// A tyre on a rusty hub, standing on its tread, its axle across g.
export function rustyWheel(m, g, u, o, y, r, w, near) { // standing on its tread, its axle across g
  const n = near ? 22 : 10, T = of('render', 0x211f1c), at = (i, R, d) => { const t = (i / n) * 6.2832; return [u + R * Math.cos(t), o + d, y + r + R * Math.sin(t)]; };
  for (let i = 0; i < n; i++) { const t = ((i + 0.5) / n) * 6.2832, k = i % 2 ? 0.985 : 1; m.flat(g, [at(i, r * k, -w / 2), at(i + 1, r * k, -w / 2), at(i + 1, r * k, w / 2), at(i, r * k, w / 2)], [Math.cos(t), 0, Math.sin(t)], T); for (const s of [-1, 1]) { m.flat(g, [at(i, r, (s * w) / 2), at(i + 1, r, (s * w) / 2), at(i + 1, r * 0.55, s * w * 0.46), at(i, r * 0.55, s * w * 0.46)], [0, s, 0], T); m.flat(g, [at(i, r * 0.55, s * w * 0.4), at(i + 1, r * 0.55, s * w * 0.4), [u, o + s * w * 0.3, y + r]], [0, s, 0], RUST); } }
}

// An egg-shaped lump, for an ornament or a pebble: its middle, its half sizes along the wall, out and up, `lean` how far it tips up towards +u.
export function eggLump(m, f, [u, o, y], [a, b, c], look, { lean = 0, n = 10 } = {}) {
  const k = Math.max(3, n >> 1), cs = Math.cos(lean), sn = Math.sin(lean), P = (i, j) => { const t = (j / k - 0.5) * Math.PI, w = (i / n) * 6.2832, x = a * Math.cos(t) * Math.cos(w), z = c * Math.sin(t); return [u + x * cs - z * sn, o + b * Math.cos(t) * Math.sin(w), y + x * sn + z * cs]; };
  for (let j = 0; j < k; j++) for (let i = 0; i < n; i++) { const q = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], mid = [0, 1, 2].map((s) => (q[0][s] + q[1][s] + q[2][s] + q[3][s]) / 4), pts = j === 0 ? [q[0], q[2], q[3]] : j === k - 1 ? [q[0], q[1], q[2]] : q; m.flat(f, pts, [mid[0] - u, mid[1] - o, mid[2] - y], look); }
}

// Rings of an ellipse, [half its width, half its depth, height, out from the wall], joined into a body.
export function ovalBody(m, f, u, rings, look, n = m.level > 2 ? 22 : 8) {
  const at = ([a, b, y, o, du = 0], i) => { const t = (i / n) * Math.PI * 2; return [u + du + a * Math.cos(t), o + b * Math.sin(t), y]; };
  for (let r = 1; r < rings.length; r++) for (let i = 0; i < n; i++) { const t = ((i + 0.5) / n) * Math.PI * 2, [p, q] = [rings[r - 1], rings[r]], k = look.length ? look[r - 1] : look; m.flat(f, [at(p, i), at(p, i + 1), at(q, i + 1), at(q, i)], [Math.cos(t), Math.sin(t), (p[0] - q[0]) / (Math.abs(q[2] - p[2]) + 0.01)], k); }
  for (const [r, s] of [[rings[0], -1], [rings.at(-1), 1]]) if (r[0] > 0.01) m.flat(f, Array.from({ length: n }, (_, i) => at(r, i)), [0, 0, s], look.length ? look.at(s > 0 ? -1 : 0) : look);
}

const TEAKS = [0x56392c, 0x604334, 0x4d3327].map((h) => of('boards', h));
// A teak garden bench from u = a to b, its back at o and its front half a metre out, with a top rail over upright slats, bowed up by `rise` in the middle (P1535) or straight (P182). Close to only.
export function bowBench(m, f, a, b, o, y, woods = TEAKS, rise = 0.1) {
  if (m.level < 2) return; const near = m.level > 2, wood = (i) => woods[i % woods.length], e = o + 0.5, bow = (u) => rise * (1 - ((2 * (u - a)) / (b - a) - 1) ** 2), put = (u0, u1, p, q, c, d, l) => m.box(f, u0, u1, p, q, c, d, l, { back: true, under: true });
  for (const u of [a, b - 0.06]) { put(u, u + 0.06, o, o + 0.06, y - 0.1, y + 0.88, wood(0)); put(u, u + 0.06, e - 0.06, e, y - 0.1, y + 0.62, wood(1)); put(u - 0.01, u + 0.07, o, e + 0.03, y + 0.6, y + 0.64, wood(2)); put(u, u + 0.06, o, e, y + 0.34, y + 0.4, wood(0)); }
  for (let i = 0; i < 5; i++) put(a, b, o + 0.07 + i * 0.088, o + 0.145 + i * 0.088, y + 0.4, y + 0.425, wood(i)); put(a + 0.06, b - 0.06, o, o + 0.035, y + 0.46, y + 0.51, wood(1));
  for (let i = 0, n = near ? 14 : 5; i < n; i++) { const u = a + 0.05 + ((b - a - 0.1) * i) / n, v = a + 0.05 + ((b - a - 0.1) * (i + 1)) / n, [p, q] = [y + 0.8 + bow(u), y + 0.8 + bow(v)]; for (const [d, s] of [[o + 0.045, 1], [o, -1]]) m.flat(f, [[u, d, p], [v, d, q], [v, d, q + 0.085], [u, d, p + 0.085]], [0, s, 0], wood(0)); m.flat(f, [[u, o, p + 0.085], [v, o, q + 0.085], [v, o + 0.045, q + 0.085], [u, o + 0.045, p + 0.085]], [0, 0, 1], wood(1)); if (near && i) put(u - 0.022, u + 0.022, o + 0.008, o + 0.026, y + 0.5, p + 0.01, wood(i)); }
}

const OILED = [0x77594a, 0x836553, 0x6c5042].map((h) => of('boards', h));
// An oval table of teak slats in a rim, on two pairs of splayed legs (P1535): half its length and width, its height. Close to only.
export function ovalTrestle(m, f, u, o, y, { long = 0.68, wide = 0.48, high = 0.72, woods = OILED } = {}) {
  if (m.level < 2) return; const near = m.level > 2, h = y + high, k = near ? 11 : 4, wood = (i) => woods[i % woods.length], bar = (p, q, r, l) => m.mesh.bar(f.at(...p), f.at(...q), r, l, near ? 6 : 4);
  for (let i = 0; i < k; i++) { const p = -wide + (2 * wide * (i + 0.06)) / k, q = -wide + (2 * wide * (i + 0.94)) / k, half = long * Math.sqrt(Math.max(0.06, 1 - ((p + q) / 2 / wide) ** 2)); m.box(f, u - half, u + half, o + p, o + q, h - 0.028, h, wood(i), { back: true, under: true }); }
  const n = near ? 28 : 12, on = (i, r, t) => { const a = (i * 6.2832) / n; return [u + r * long * Math.cos(a), o + r * wide * Math.sin(a), t]; }; for (let i = 0; i < n; i++) { const a = ((i + 0.5) * 6.2832) / n; m.flat(f, [on(i, 1.02, h - 0.055), on(i + 1, 1.02, h - 0.055), on(i + 1, 1.02, h + 0.004), on(i, 1.02, h + 0.004)], [Math.cos(a), Math.sin(a), 0], wood(1)); m.flat(f, [on(i, 1.02, h + 0.004), on(i + 1, 1.02, h + 0.004), on(i + 1, 0.9, h + 0.004), on(i, 0.9, h + 0.004)], [0, 0, 1], wood(0)); }
  for (const s of [-1, 1]) { for (const t of [-1, 1]) for (const g of [-0.035, 0.035]) bar([u + s * long * 0.35 + g, o + t * 0.12, h - 0.04], [u + s * long * 0.62 + g, o + t * 0.34, y - 0.05], 0.032, wood(2)); bar([u + s * long * 0.5, o - 0.24, y + 0.3], [u + s * long * 0.5, o + 0.24, y + 0.3], 0.025, wood(1)); } bar([u - long * 0.5, o, y + 0.3], [u + long * 0.5, o, y + 0.3], 0.025, wood(0));
}

const SUNWORN = [0xa98f78, 0x9c826b, 0xb59c86, 0x8f7661];
// An Adirondack chair of sun-worn boards: a fan of slats for its back, broad flat arms, a seat that falls to the rear (P1327). turn: round from the way the frame looks; hexes: its boards.
export function adirondack(m, f, u, o, y, turn = 0, tones = SUNWORN) {
  if (m.level < 2) return; const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), W = (i, way = 'y') => timber(g, tones[i % tones.length], way, u + i * 0.3);
  const slab = (a, b, w, t, look) => { const [p, q, h] = a, [v, r, k] = b, l = Math.hypot(r - q, k - h), n = [0, -(k - h) / l, (r - q) / l], P = (e, j, d) => [(j ? v : p) + e, (j ? r : q) + n[1] * d, (j ? k : h) + n[2] * d]; for (const d of [0, -t]) m.flat(g, [P(-w, 0, d), P(w, 0, d), P(w, 1, d), P(-w, 1, d)], d ? n.map((e) => -e) : n, look); for (const e of [-w, w]) m.flat(g, [P(e, 0, 0), P(e, 1, 0), P(e, 1, -t), P(e, 0, -t)], [Math.sign(e), 0, 0], look); };
  for (let i = 0; i < 6; i++) { const t = i / 6; m.box(g, -0.27, 0.27, 0.38 - t * 0.62, 0.38 - t * 0.62 + 0.088, y + 0.345 - t * 0.12, y + 0.367 - t * 0.12, W(i, 'u'), { under: true, back: true }); } // the seat, its front board the highest
  for (let i = 0; i < 7; i++) { const e = i - 3; slab([e * 0.07, -0.16, y + 0.24], [e * 0.088, -0.5, y + 1.0 - e * e * 0.014], 0.034, 0.02, W(i + 1)); } // the back's fan, its top round
  for (const k of [-1, 1]) { m.box(g, k * 0.37 - 0.07, k * 0.37 + 0.07, -0.42, 0.42, y + 0.53, y + 0.553, W(k + 2, 'o'), { under: true, back: true }); m.box(g, k * 0.33 - 0.013, k * 0.33 + 0.013, 0.3, 0.4, y, y + 0.53, W(k + 3), { back: true }); slab([k * 0.3, 0.38, y + 0.34], [k * 0.3, -0.52, y + 0.03], 0.013, 0.12, W(k + 4, 'o')); m.box(g, k * 0.33 - 0.013, k * 0.33 + 0.013, -0.4, -0.3, y + 0.1, y + 0.53, W(k + 5), { back: true }); }
  m.box(g, -0.4, 0.4, -0.42, -0.38, y + 0.49, y + 0.53, W(3, 'u'), { under: true, back: true });
}

// An old oak table on two carved slabs for legs, a bar between them (P831): its middle at u, o, its top `long` along u and `wide` across, `high` over y.
export function pedestalTable(m, f, u, o, y, { long = 1.5, wide = 0.75, high = 0.72, look = of('boards', 0x7a4520) } = {}) {
  const box = (...q) => block(m, f, ...q, look, { c: 0.008, back: true }), h = y + high; box(u - long / 2, u + long / 2, o - wide / 2, o + wide / 2, h - 0.035, h); if (m.level < 2) return;
  const half = [[0, 0.3], [0.05, 0.3], [0.09, 0.15], [0.2, 0.11], [0.32, 0.2], [0.42, 0.22], [0.52, 0.12], [0.6, 0.14], [0.685, 0.26]], scale = high / 0.72;
  for (const s of [-1, 1]) { const U = u + s * long * 0.36; for (let i = 1; i < half.length; i++) { const [a, p] = half[i - 1], [b, q] = half[i], A = y + a * scale, B = y + b * scale; for (const w of [-1, 1]) m.flat(f, [[U + w * 0.025, o - p, A], [U + w * 0.025, o + p, A], [U + w * 0.025, o + q, B], [U + w * 0.025, o - q, B]], [w, 0, 0], look); for (const w of [-1, 1]) m.flat(f, [[U - 0.025, o + w * p, A], [U + 0.025, o + w * p, A], [U + 0.025, o + w * q, B], [U - 0.025, o + w * q, B]], [0, w, 0], look); } box(U - 0.04, U + 0.04, o - 0.34, o + 0.34, y, y + 0.05); }
  box(u - long * 0.36, u + long * 0.36, o - 0.02, o + 0.02, y + 0.22 * scale, y + 0.3 * scale);
}

// An oval table of teak gone grey on crossed legs, its middle at u, o: l long along u turned by `turn`, w wide.
export function ovalTable(m, f, u, o, l, w, y, turn = 0) {
  const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), near = m.level > 2, n = near ? 24 : 10, rim = (h) => Array.from({ length: n }, (_, i) => [(l / 2) * Math.cos((i / n) * 6.2832), (w / 2) * Math.sin((i / n) * 6.2832), h]);
  const A = rim(y + 0.735), B = rim(y + 0.7), W = timber(g, 0xa89c8b, 'u', u); m.flat(g, A, [0, 0, 1], W); m.flat(g, B, [0, 0, -1], W); for (let i = 0; i < n; i++) { const j = (i + 1) % n; m.flat(g, [B[i], B[j], A[j], A[i]], [Math.cos(((i + 0.5) / n) * 6.2832), Math.sin(((i + 0.5) / n) * 6.2832), 0], W); }
  if (near) { const GAP = of('boards', 0x6c6254), k = Math.round(w / 0.09); for (let i = 1; i < k; i++) { const p = -w / 2 + (w * i) / k, e = (l / 2) * Math.sqrt(Math.max(0, 1 - (2 * p / w) ** 2)) - 0.07; if (e > 0.1) m.flat(g, [[-e, p - 0.004, y + 0.7365], [e, p - 0.004, y + 0.7365], [e, p + 0.004, y + 0.7365], [-e, p + 0.004, y + 0.7365]], [0, 0, 1], GAP); } }
  for (const a of [-1, 1]) for (const b of [-1, 1]) m.mesh.bar(g.at(a * l * 0.3, b * w * 0.3, y), g.at(a * l * 0.24, -b * w * 0.3, y + 0.7), 0.03, W, 4); m.box(g, -l * 0.27, l * 0.27, -0.035, 0.035, y + 0.32, y + 0.38, W, { back: true, under: true });
}


const SHROUD = of('render', 0x2b2b36);
// A barbecue under its fitted cover of dark cloth, wider at its head than at its foot, its corners hanging. Its middle at u, o; w, d: how wide and deep it is.
export function coveredGrill(m, f, u, o, y, { w = 1.1, d = 0.6, high = 0.98, look = SHROUD } = {}) {
  const ring = (k, h) => [[-k * w, -k * d], [0, -k * d * 1.1], [k * w, -k * d], [k * w * 1.06, 0], [k * w, k * d], [0, k * d * 1.12], [-k * w, k * d], [-k * w * 1.06, 0]].map(([a, b]) => [u + a, o + b, y + h]), R = [ring(0.36, 0.03), ring(0.4, 0.45), ring(0.5, high * 0.82), ring(0.44, high)];
  for (let j = 1; j < R.length; j++) for (let i = 0; i < 8; i++) { const q = (i + 1) % 8, a = R[j - 1][i], b = R[j - 1][q], out = [(a[0] + b[0]) / 2 - u, (a[1] + b[1]) / 2 - o, j > 2 ? 0.5 : -0.1]; m.flat(f, [a, b, R[j][q], R[j][i]], out, { ...look, color: look.color.map((v) => v * (0.85 + 0.3 * ((i * 5 + j * 3) % 7) / 7)) }); } m.flat(f, R[3], [0, 0, 1], look);
}

// A low chest of grey boards with a slatted lid that falls a little to the front.
export function slattedChest(m, f, u0, u1, o0, o1, y, high = 0.5) {
  const W = (way, s) => timber(f, 0x9d968b, way, s); m.box(f, u0 + 0.03, u1 - 0.03, o0 + 0.03, o1 - 0.03, y - 0.1, y + high - 0.04, W('u', 1), { back: true }); const n = m.level > 2 ? Math.round((o1 - o0) / 0.13) : 1, d = (o1 - o0) / n; for (let i = 0; i < n; i++) m.box(f, u0, u1, o0 + i * d + 0.008, o0 + (i + 1) * d - 0.008, y + high - 0.04, y + high, W('u', i * 2.7), { back: true, under: true });
}

const ORANGE = [0xb9772f, 0xc28338, 0xab6c2a];
// An armchair of oiled hardwood slats, still orange: deep seat, upright slats in its back and under its arms.
export function slatArmchair(m, f, u, o, y, turn, tones = ORANGE) {
  const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), B = (i, ...a) => m.box(g, ...a, timber(g, tones[i % 3], 'y', i), { back: true, under: true }); B(0, -0.3, 0.3, -0.28, 0.3, y + 0.36, y + 0.42); for (const p of [-0.36, 0.3]) { B(1, p, p + 0.06, -0.3, 0.34, y + 0.6, y + 0.64); for (let i = 0; i < 5; i++) B(i, p + 0.01, p + 0.05, -0.27 + i * 0.13, -0.18 + i * 0.13, y, y + 0.6); } for (let i = 0; i < 6; i++) B(i + 2, -0.29 + i * 0.1, -0.21 + i * 0.1, -0.34, -0.3, y + 0.3, y + 0.92); B(2, -0.3, 0.3, -0.35, -0.29, y + 0.88, y + 0.94);
}

const TUB_CANE = [0xa8734f, 0xb37e5a, 0x996846].map((h) => of('concrete', h)), TUB_GLASS = gloss(0x8fb0c4, 'grey', 30);
// A tub chair of tan basketwork: arms and back one curved band that is highest behind, on four short feet. turn: the way its sitter looks, from o; cane: its three tones, if it is not tan.
export function basketTub(m, f, u, o, y, turn = 0, cane = TUB_CANE) {
  const g = turned(f, u, o, turn), near = m.level > 2, n = near ? 10 : 4, at = (i, r) => { const a = -2.05 + (4.1 * i) / n; return [Math.sin(a) * r, -Math.cos(a) * r]; }, high = (i) => 0.58 + 0.27 * Math.max(0, Math.cos(-2.05 + (4.1 * i) / n)) ** 1.5;
  for (let i = 0; i < n; i++) { const [a, b, c, d] = [at(i, 0.33), at(i + 1, 0.33), at(i, 0.27), at(i + 1, 0.27)], [h, k] = [high(i), high(i + 1)], t = cane[i % 3]; m.flat(g, [[a[0] * 0.84, a[1] * 0.84, y + 0.1], [b[0] * 0.84, b[1] * 0.84, y + 0.1], [b[0] * 1.06, b[1] * 1.06, y + k], [a[0] * 1.06, a[1] * 1.06, y + h]], [a[0], a[1], -0.05], t); m.flat(g, [[...c, y + 0.42], [...d, y + 0.42], [...d, y + k], [...c, y + h]], [-a[0], -a[1], 0], t); m.flat(g, [[a[0] * 1.06, a[1] * 1.06, y + h], [b[0] * 1.06, b[1] * 1.06, y + k], [...d, y + k], [...c, y + h]], [0, 0, 1], cane[1]); }
  m.box(g, -0.25, 0.25, -0.24, 0.3, y + 0.12, y + 0.44, cane[0], { back: true }); if (near) for (const p of [-0.23, 0.19]) for (const q of [-0.2, 0.24]) m.box(g, p, p + 0.04, q, q + 0.04, y, y + 0.12, cane[2], { back: true });
}
// A table of the same basketwork with a sheet of glass on it: round, r its half width, or `square`; chairs: the turns at which its chairs stand, each looking at it.
export function tubTable(m, f, u, o, y, { r = 0.55, square = false, turn = 0, chairs = [], cane = TUB_CANE } = {}) {
  const near = m.level > 2, n = square ? 4 : near ? 20 : 8, g = turned(f, u, o, turn), k = square ? r * 1.414 : r, ring = (q, h) => Array.from({ length: n }, (_, i) => { const a = ((i + 0.5) / n) * 6.2832; return [Math.cos(a) * q, Math.sin(a) * q, y + h]; }), band = (q, h, p, j, look) => { const A = ring(q, h), B = ring(p, j); for (let i = 0; i < n; i++) { const e = (i + 1) % n, a = ((i + 1) / n) * 6.2832; m.flat(g, [A[i], A[e], B[e], B[i]], [Math.cos(a), Math.sin(a), 0], look); } };
  band(k * 0.55, 0, k * 0.5, 0.35, cane[2]); band(k * 0.5, 0.35, k * 0.6, 0.64, cane[0]); band(k, 0.64, k, 0.72, cane[1]); m.flat(g, ring(k, 0.725), [0, 0, 1], { ...cane[1], whole: true }); m.flat(g, ring(k * 0.93, 0.735), [0, 0, 1], { ...TUB_GLASS, whole: true });
  for (const t of chairs) basketTub(m, g, -Math.sin(t) * (r + 0.42), -Math.cos(t) * (r + 0.42), y, t, cane);
}

// A square planter of weathered boards on four short feet, a flat rim round its top, full of earth: its middle at u, o, `wide` across (P838).
export function boxPlanter(m, f, u, o, y, { wide = 0.62, high = 0.44, turn = 0, hex = 0xa39a8c, others = [0x968d80, 0xafa698, 0x8b8276] } = {}) {
  if (m.level < 1) return; const g = turnedAt(f, u, o, turn), h = wide / 2, n = 4, wood = (i, way) => (m.level > 2 ? timber(g, [hex, ...others][i % 4], way, i * 0.7 + u) : of('boards', hex)), B = (a, b, p, q, c, d, l) => m.box(g, a, b, p, q, c, d, l, { under: true, back: true });
  for (const s of [-1, 1]) for (const t of [-1, 1]) B(s * (h - 0.06) - 0.035, s * (h - 0.06) + 0.035, t * (h - 0.06) - 0.035, t * (h - 0.06) + 0.035, y, y + 0.08, wood(1, 'y'));
  if (m.level < 3) B(-h, h, -h, h, y + 0.06, y + high - 0.04, wood(0, 'y')); else for (let i = 0; i < n; i++) { const a = -h + (wide * i) / n + 0.003, b = a + wide / n - 0.006; for (const s of [-1, 1]) { B(a, b, s > 0 ? h - 0.025 : -h, s > 0 ? h : -h + 0.025, y + 0.06, y + high - 0.04, wood(i, 'y')); B(s > 0 ? h - 0.025 : -h, s > 0 ? h : -h + 0.025, a, b, y + 0.06, y + high - 0.04, wood(i + 2, 'y')); } }
  for (const s of [-1, 1]) { B(-h - 0.03, h + 0.03, s > 0 ? h - 0.05 : -h - 0.03, s > 0 ? h + 0.03 : -h + 0.05, y + high - 0.04, y + high, wood(2, 'u')); B(s > 0 ? h - 0.05 : -h - 0.03, s > 0 ? h + 0.03 : -h + 0.05, -h + 0.05, h - 0.05, y + high - 0.04, y + high, wood(3, 'u')); }
  m.flat(g, [[-h, -h, y + high - 0.06], [h, -h, y + high - 0.06], [h, h, y + high - 0.06], [-h, h, y + high - 0.06]], [0, 0, 1], of('concrete', 0x4a3b2e));
}

// A long planter of weathered boards laid level, with gaps between them, on a dark plinth (the Parade's, P307): its middle at u, o of f, l long and w wide, h high; plate: a white notice screwed to its front.
export function boardedPlanter(m, f, u, o, y, { l = 1.5, w = 0.42, h = 0.58, turn = 0, boards = 5, tones = [0x5d5a4c, 0x646052, 0x565346], plate = false, seed = 1 } = {}) {
  const g = facing(f, u, o, turn), b = h / boards, near = m.level > 2, look = (i) => timber(g, tones[i % tones.length], 'u', seed + i * 0.7); m.box(g, -l / 2 + 0.06, l / 2 - 0.06, -w / 2 + 0.05, w / 2 - 0.05, y - 0.1, y + 0.08, of('boards', 0x2c2823)); m.box(g, -l / 2 + 0.02, l / 2 - 0.02, -w / 2 + 0.02, w / 2 - 0.02, y + 0.06, y + h - 0.06, of('concrete', 0x2f281f), { back: true });
  if (m.level < 2) { m.box(g, -l / 2, l / 2, -w / 2, w / 2, y + 0.06, y + h - 0.02, look(0), { back: true }); return; }
  for (let i = 0; i < boards; i++) { const a = y + 0.06 + (h - 0.06) * (i / boards), z = a + b * 0.86, L = look(i), c = { c: near ? 0.008 : 0.004, back: true }; for (const s of [-1, 1]) { block(m, g, -l / 2, l / 2, s > 0 ? w / 2 - 0.045 : -w / 2, s > 0 ? w / 2 : -w / 2 + 0.045, a, z, L, c); block(m, g, s > 0 ? l / 2 - 0.045 : -l / 2, s > 0 ? l / 2 - 0.002 : -l / 2 + 0.045, -w / 2 + 0.045, w / 2 - 0.045, a, z, timber(g, tones[(i + 1) % tones.length], 'o', seed + i), c); } }
  if (plate) { block(m, g, -0.1, 0.13, w / 2, w / 2 + 0.008, y + h * 0.52, y + h * 0.94, gloss(0xe6e8e8), { c: 0.003 }); writing(m, g, -0.07, 0.1, y + h * 0.58, y + h * 0.88, w / 2 + 0.011, of('concrete', 0x50545a), 0.04, seed); }
}
// A trolley of grey steel tube on castors with two trays, as plants for sale stand on (P308): from u0 to u1 and o0 to o1, high tall.
export function steelTrolley(m, f, u0, u1, o0, o1, y, high = 0.85, look = gloss(0x8e9294, 'grey')) {
  if (m.level < 2) return; for (const u of [u0, u1]) for (const o of [o0, o1]) { m.mesh.bar(f.at(u, o, y + 0.09), f.at(u, o, y + high), 0.013, look, 6); m.mesh.bar(f.at(u - 0.012, o, y + 0.045), f.at(u + 0.012, o, y + 0.045), 0.045, gloss(0x2a2a2b, 'black'), 8); } for (const h of [0.4, 0.97]) { m.box(f, u0, u1, o0, o1, y + high * h - 0.03, y + high * h, look, { under: true, back: true }); }
}

// A big parasol of eight panels with a hanging edge, open: cloth one colour or two by turns; eave, peak: how high over y its edge and its top are; pole: its colour. The green one behind Raven's Cottage (P1348) and the white ones on the beach cafe's terrace (P1349).
export function cantedParasol(m, f, u, o, y, { r = 1.5, eave = 2.1, peak = 2.65, cloth = [0xefeee9], pole = 0x8a6a45, turn = 0 } = {}) {
  if (m.level < 1) return; const C = cloth.map((h) => of('render', h)), P = (i, q, h) => { const t = turn + (i * Math.PI) / 4; return [u + Math.cos(t) * q, o + Math.sin(t) * q, y + h]; }, top = [u, o, y + peak];
  for (let i = 0; i < 8; i++) {
    const t = turn + ((i + 0.5) * Math.PI) / 4, n = [Math.cos(t), Math.sin(t)], look = C[i % C.length]; m.flat(f, [P(i, r, eave), P(i + 1, r, eave), top], [n[0], n[1], 2], look); m.flat(f, [P(i, r, eave - 0.01), P(i + 1, r, eave - 0.01), [u, o, y + peak - 0.02]], [0, 0, -1], { ...look, color: look.color.map((v) => v * 0.72) });
    if (m.level > 1) m.flat(f, [P(i, r, eave), P(i + 1, r, eave), P(i + 1, r + 0.015, eave - 0.15), P(i, r + 0.015, eave - 0.15)], [n[0], n[1], 0], look);
  }
  m.mesh.bar(f.at(u, o, y), f.at(u, o, y + peak + 0.06), 0.026, of('boards', pole), m.level > 2 ? 8 : 4);
}

// A low garden sofa: white cushions on a pale woven base along a line of [u, o] places, its back on the left hand as the line runs; seat: how deep; n: how many cushions to each stretch (P541).
export function gardenSofa(m, f, line, y, { deep = 0.75, seat = 0.36, high = 0.68, n = [3], base = of('render', 0xcfc9bb), cloth = of('render', 0xf0eee8) } = {}) {
  if (m.level < 1) return;
  for (let i = 1; i < line.length; i++) {
    const [g, L] = stretch(f, line[i - 1], line[i]), k = n[i - 1] ?? 2; m.box(g, 0, L, 0, deep, y, y + seat * 0.6, base, { back: true }); if (m.level < 2) { m.box(g, 0, L, 0, deep, y + seat * 0.6, y + seat, cloth, { back: true }); m.box(g, 0, L, 0, 0.2, y + seat, y + high, cloth, { back: true }); continue; }
    for (let j = 0; j < k; j++) { const a = (L * j) / k + 0.012, b = (L * (j + 1)) / k - 0.012, t = 0.05 * (j % 2 ? 1 : -1), slump = ([u, o, h]) => [u + t * (h - y - seat) * 0.5, o - 0.35 * Math.max(0, h - y - seat) + 0.1, h]; block(m, g, a, b, 0.02, deep, y + seat * 0.62, y + seat, cloth, { c: 0.045, back: true }); block(m, g, a + 0.02, b - 0.02, 0.06, 0.24, y + seat - 0.02, y + high, cloth, { c: 0.06, back: true, way: slump }); }
  }
}

// A bench cut like a boat's ribs: two thick rounded ends, each a quarter of a wheel, a broad plank to sit on and a bowed board along the top of its back (P1101, P1207). Its middle is at u, o, and it looks along +o turned by `turn`; l: how long it is.
export function boatBench(m, f, u, o, y, turn = 0, { l = 1.45, tones = [0x8d877d, 0x9b958a, 0x7b756c] } = {}) {
  const g = turnedAt(f, u, o, turn), [A, B, C] = tones.map((h) => of('boards', h)), n = m.level > 2 ? 9 : 4, h = l / 2;
  if (m.level < 2) { m.box(g, -h, h, -0.3, 0.3, y, y + 0.45, A, { back: true }); return; }
  for (const s of [-1, 1]) { // an end: its outline from the front foot round over the arm to the back
    const line = [[0.42, 0], ...Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * 1.45; return [-0.34 + 0.76 * Math.cos(t), 0.78 * Math.sin(t)]; }), [-0.42, 0.76], [-0.42, 0]], a = s * h - 0.045, b = s * h + 0.045, mid = [-0.3, 0.02];
    for (const [q, way] of [[a, -1], [b, 1]]) for (let i = 1; i < line.length; i++) m.flat(g, [[q, mid[0], y + mid[1]], [q, line[i - 1][0], y + line[i - 1][1]], [q, line[i][0], y + line[i][1]]], [way, 0, 0], s > 0 ? A : B);
    for (let i = 1; i < line.length; i++) { const [p, c] = line[i - 1], [r, d] = line[i]; m.flat(g, [[a, p, y + c], [b, p, y + c], [b, r, y + d], [a, r, y + d]], [0, (p + r) / 2 + 0.3, (c + d) / 2], C); }
  }
  m.box(g, -h, h, -0.3, 0.16, y + 0.37, y + 0.42, C, { under: true, back: true }); const k = m.level > 2 ? 8 : 3; // the back's board, its top a low bow
  for (let i = 0; i < k; i++) { const c = (v) => -h - 0.1 + ((l + 0.2) * v) / k, top = (v) => y + 0.86 + 0.16 * (1 - ((2 * v) / k - 1) ** 2), p = c(i), q = c(i + 1); for (const [e, way] of [[-0.34, 1], [-0.4, -1]]) m.flat(g, [[p, e, y + 0.66], [q, e, y + 0.66], [q, e, top(i + 1)], [p, e, top(i)]], [0, way, 0], B); m.flat(g, [[p, -0.34, top(i)], [q, -0.34, top(i + 1)], [q, -0.4, top(i + 1)], [p, -0.4, top(i)]], [0, 0, 1], A); m.flat(g, [[p, -0.34, y + 0.66], [q, -0.34, y + 0.66], [q, -0.4, y + 0.66], [p, -0.4, y + 0.66]], [0, 0, -1], C); }
}

const EARTH_POT = of('concrete', 0x3a2c20);
// A great round pot, full of earth, its middle at u, o: a rolled rim, sides that swell a little and draw in to the foot (P829). r: of its rim; tones: one all round, or several that run down it in streaks, as verdigris does on old copper; swell: how far the sides belly out under the rim.
export function roundPot(m, f, u, o, y, { r = 0.34, high = 0.46, foot = 0.74, swell = 0.02, tones = [0x3f6f78], look = 'render', seed = 1 } = {}) {
  if (m.level < 1) return; const n = m.level > 2 ? 36 : 9, P = (i, q, h) => { const a = (i / n) * 6.28319; return [u + q * Math.cos(a), o + q * Math.sin(a), y + h * high]; }, rings = m.level > 2 ? [[r * foot * 0.94, -0.05], [r * foot, 0.1], [r * (foot + 0.1) + swell, 0.38], [r * 0.93 + swell, 0.7], [r * 0.93, 0.9], [r * 1.03, 0.93], [r * 1.03, 1], [r * 0.94, 1], [r * 0.93, 0.9]] : [[r * foot, -0.05], [r * 0.98 + swell, 0.75], [r, 1]];
  for (let i = 0; i < n; i++) for (let k = 1; k < rings.length; k++) { const [p, h] = rings[k - 1], [q, t] = rings[k], a = ((i + 0.5) / n) * 6.28319, s = Math.floor(chance(seed + i * 3.7) * tones.length), c = of(look, tones[tones.length > 1 && chance(seed + i * 1.9 + k) > 0.7 ? (s + 1) % tones.length : s]), v = 0.85 + 0.3 * chance(seed + i * 2.3), inside = k > 7 ? -1 : 1; m.flat(f, [P(i, p, h), P(i + 1, p, h), P(i + 1, q, t), P(i, q, t)], [Math.cos(a) * inside, Math.sin(a) * inside, k === 7 ? 3 : 0.15 * inside], { ...c, color: c.color.map((w) => w * (tones.length > 1 ? v : 1)) }); }
  m.flat(f, Array.from({ length: n }, (_, i) => P(i, r * 0.94, 0.92)), [0, 0, 1], { ...EARTH_POT, whole: true });
}

// A bench made of two thick planks, one to sit on and one along its back, on two pairs of boards that splay: one leg forward, the other up behind to the back plank (P829). Its back stands at o0, its seat's front edge at o1.
export function splayedBench(m, f, u0, u1, o0, o1, y, { hex = 0x9c4740, high = 0.45, back = 0.78 } = {}) {
  if (m.level < 1) return; const W = of('boards', hex), wood = { ...W, color: W.color.map((v) => v * 1.05) }, B = (a, b, line, l) => { // a board seen side on, from [o, y] to [o, y], `w` broad
    const [[p, h], [q, t], w] = line, L = Math.hypot(q - p, t - h), x = ((t - h) / L) * w / 2, z = ((p - q) / L) * w / 2, c = [[p - x, h - z], [p + x, h + z], [q + x, t + z], [q - x, t - z]], mid = [(p + q) / 2, (h + t) / 2];
    for (const [s, k] of [[a, -1], [b, 1]]) m.flat(f, c.map(([e, v]) => [s, e, y + v]), [k, 0, 0], l); c.forEach((e, i) => { const g = c[(i + 1) % 4], n = [(e[0] + g[0]) / 2 - mid[0], (e[1] + g[1]) / 2 - mid[1]]; m.flat(f, [[a, e[0], y + e[1]], [b, e[0], y + e[1]], [b, g[0], y + g[1]], [a, g[0], y + g[1]]], [0, n[0], n[1]], l); }); };
  B(u0, u1, [[o0 + 0.12, high - 0.02], [o1, high - 0.02], 0.045], wood); B(u0 + 0.03, u1 - 0.03, [[o0 + 0.06, back - 0.17], [o0 + 0.015, back], 0.04], wood); if (m.level < 2) return;
  for (const u of [u0 + 0.28, u1 - 0.33]) { B(u, u + 0.05, [[o0 + 0.3, high - 0.1], [o1 + 0.05, -0.05], 0.1], W); B(u, u + 0.05, [[o0 + 0.36, 0], [o0 + 0.02, back - 0.03], 0.085], W); B(u, u + 0.05, [[o0 + 0.15, high - 0.085], [o1 - 0.04, high - 0.085], 0.09], W); }
}

// A half pot hung on a wall at o, its flat back against it, earth in it at y: a small glazed or painted thing for a plant or two (P829).
export function wallPot(m, f, u, o, y, { r = 0.11, high = 0.2, look = of('render', 0xd98a2e) } = {}) {
  if (m.level < 2) return; const n = m.level > 2 ? 10 : 5, P = (i, q, h) => { const a = (i / n) * Math.PI; return [u + q * Math.cos(a), o + q * 0.9 * Math.sin(a), y - high + h * high]; }, R = [[r * 0.3, 0], [r * 0.75, 0.3], [r, 0.75], [r * 0.98, 1.05]];
  for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * Math.PI; for (let k = 1; k < R.length; k++) m.flat(f, [P(i, ...R[k - 1]), P(i + 1, ...R[k - 1]), P(i + 1, ...R[k]), P(i, ...R[k])], [Math.cos(a), Math.sin(a), -0.2], look); } m.flat(f, Array.from({ length: n + 1 }, (_, i) => P(i, r * 0.95, 1)), [0, 0, 1], { ...EARTH_POT, whole: true });
}

// A plain painted table of boards, as cafes have outdoors (Island Fish): a top of planks with a rail under it and four square legs. long: along u; deep: along o; high: to the top. Made higher and narrower it is a bar to sit up at.
export function boardTable(m, f, u, o, y, { long = 1.2, deep = 0.7, high = 0.74, hex = 0x5b7d98, turn = 0, seed = 1 } = {}) {
  if (m.level < 1) return; const g = turnedAt(f, u, o, turn), L = long / 2, D = deep / 2, look = (k) => tint(gloss(hex, 'blue'), seed + k, 0.14), B = (a, b, c, d, e, h, k) => m.box(g, a, b, c, d, y + e, y + h, look(k), { under: true, back: true }); if (m.level < 2) { B(-L, L, -D, D, high - 0.1, high, 1); return; }
  const n = Math.max(2, Math.round(deep / 0.13)), w = deep / n; for (let i = 0; i < n; i++) B(-L, L, -D + i * w + 0.003, -D + (i + 1) * w - 0.003, high - 0.035, high, i); for (const p of [-1, 1]) { B(-L + 0.05, L - 0.05, p * (D - 0.05) - 0.014, p * (D - 0.05) + 0.014, high - 0.12, high - 0.035, 11); B(p * (L - 0.05) - 0.014, p * (L - 0.05) + 0.014, -D + 0.05, D - 0.05, high - 0.12, high - 0.035, 12); for (const q of [-1, 1]) B(p * (L - 0.06) - 0.035, p * (L - 0.06) + 0.035, q * (D - 0.06) - 0.035, q * (D - 0.06) + 0.035, 0, high - 0.035, 13 + p + q * 3); }
}
// A tall painted chair to sit at such a bar: square legs with a rung to put one's feet on, and a back of two rails, the upper of bare wood. turn: round from the way the frame looks to the way its sitter does.
export function barChair(m, f, u, o, y, turn, { hex = 0x5b7d98, seat = 0.74, high = 1.2, wood = 0xb98d5c } = {}) {
  if (m.level < 2) return; const g = facing(f, u, o, turn), look = gloss(hex, 'blue'), B = (a, b, c, d, e, h, l = look) => m.box(g, a, b, c, d, y + e, y + h, l, { under: true, back: true });
  for (const p of [-1, 1]) { B(p * 0.19 - 0.02, p * 0.19 + 0.02, -0.21, -0.17, 0, high); B(p * 0.19 - 0.02, p * 0.19 + 0.02, 0.17, 0.21, 0, seat); B(p * 0.19 - 0.012, p * 0.19 + 0.012, -0.17, 0.17, 0.3, 0.335); } for (const q of [-0.19, 0.19]) B(-0.19, 0.19, q - 0.012, q + 0.012, 0.24, 0.275); for (let i = 0; i < 4; i++) B(-0.22, 0.22, -0.2 + i * 0.105, -0.2 + i * 0.105 + 0.096, seat, seat + 0.025);
  B(-0.17, 0.17, -0.205, -0.18, high - 0.24, high - 0.2); B(-0.2, 0.2, -0.215, -0.17, high - 0.075, high - 0.01, timber(g, wood, 'u'));
}

// A washing line between two posts at [u, o], the line at height `top`, with a wash hung out on it (P135). wash: the colours of what hangs there, in order, as many as are wanted; 0 leaves a gap.
export function washingLine(m, f, [u0, o0], [u1, o1], foot, top, { wash = [0xe9ecef, 0xe4e7ea, 0x46506a, 0xeceeee, 0, 0x86a9cc, 0xdfe5ea, 0xf0f0ee, 0x9fb9d2, 0, 0xe9e9e6], seed = 1 } = {}) {
  if (m.level < 2) return; const near = m.level > 2, L = Math.hypot(u1 - u0, o1 - o0), n = [-(o1 - o0) / L, (u1 - u0) / L, 0], sag = (t) => top - 0.5 * L * 0.05 * 4 * t * (1 - t), at = (t, d = 0, k = 0) => [u0 + (u1 - u0) * t + n[0] * k, o0 + (o1 - o0) * t + n[1] * k, sag(t) - d], POST = of('render', 0x8f9598); for (const [u, o] of [[u0, o0], [u1, o1]]) m.mesh.bar(f.at(u, o, foot - 0.2), f.at(u, o, top + 0.06), 0.03, POST, near ? 8 : 4);
  const S = near ? 14 : 5; for (let i = 0; i < S; i++) m.mesh.bar(f.at(...at(i / S)), f.at(...at((i + 1) / S)), 0.006, of('render', 0xd8d8d2), 3);
  wash.forEach((hex, i) => { if (!hex) return; const w = (0.94 / wash.length) * (0.62 + 0.34 * chance(seed + i * 2.3)), a = 0.03 + (0.94 * i) / wash.length, d = 0.5 + 0.5 * chance(seed + i * 5.1), blow = 0.12 + 0.2 * chance(seed + i), K = near ? 4 : 1, look = of('render', hex); for (let j = 0; j < K; j++) for (let k = 0; k < (near ? 3 : 1); k++) { const J = near ? 3 : 1, p = (x, z) => at(a + w * (x / K), d * (z / J), blow * (z / J) ** 1.5 + 0.03 * Math.sin(x * 2.6 + i) * (z / J)), q = [p(j, k), p(j + 1, k), p(j + 1, k + 1), p(j, k + 1)], c = tint(look, i + j * 1.3, 0.1); m.flat(f, q, [n[0], n[1], 0.2], c); m.flat(f, q, [-n[0], -n[1], -0.2], c); } });
}

// A box of second-hand books for sale on an upturned tub (P1698): a shallow tray of boards full of books, some lying and some on edge, and a card stood up behind them. u, o: its middle, y: the ground; turn: as in `turnedAt`.
export function bookBox(m, f, u, o, y, { turn = 0, tub: pot = gloss(0x1f6a4c), tray = 0x9b6a3c, high = 0.5, seed = 1 } = {}) {
  if (m.level < 1) return; const g = turnedAt(f, u, o, turn), W = typeof tray === 'number' ? timber(g, tray, 'u', seed) : tray, a = 0.34, b = 0.24, t = y + high; m.box(g, -0.3, 0.3, -0.21, 0.21, y, t, pot, { back: true }); m.box(g, -a, a, b - 0.02, b, t, t + 0.15, W, { under: true, back: true }); m.box(g, -a, a, -b, 0.02 - b, t, t + 0.15, W, { under: true, back: true }); m.box(g, -a, 0.02 - a, -b, b, t, t + 0.15, W, { back: true }); m.box(g, a - 0.02, a, -b, b, t, t + 0.15, W, { back: true }); m.flat(g, [[-a, -b, t + 0.03], [a, -b, t + 0.03], [a, b, t + 0.03], [-a, b, t + 0.03]], [0, 0, 1], W); if (m.level < 2) return;
  const SPINES = [0x8c2f2a, 0x2d4a72, 0xd9d2c0, 0x3c5b44, 0xc9a24a, 0x5b3a5e, 0xe6e3d8, 0x22262c, 0xb5623a, 0x7d8f9a]; for (let i = 0; i < 16; i++) { const c = chance(seed + i * 3.1), d = chance(seed + i * 5.7), u0 = -a + 0.03 + i * 0.038, w = 0.03, h = 0.14 + 0.09 * c; for (const [o0, o1] of [[-b + 0.03, -0.02], [0.0, b - 0.03]]) block(m, g, u0, u0 + w, o0 + 0.03 * d, o1, t + 0.03, t + h + (o0 < 0 ? 0.02 : 0), gloss(SPINES[Math.floor(chance(seed + i * 1.9 + o0) * SPINES.length)]), { c: 0.003, back: true }); } for (const [x, z, k] of [[-0.14, 0.05, 1], [0.08, 0.02, 2], [0.2, -0.08, 3]]) block(m, g, x - 0.1, x + 0.1, z - 0.07, z + 0.07, t + 0.22, t + 0.25, gloss(SPINES[(k * 3) % 10]), { c: 0.003, back: true });
  leaningBoard(m, g, { u0: 0.06, u1: 0.29, o: -b - 0.01, y0: t + 0.08, y1: t + 0.43, lean: 0.1, look: gloss(0xe9e7df), thick: 0.012 }, (q) => { for (const [h, w, c] of [[0.28, 0.16, 0x3a5f86], [0.22, 0.12, 0x4a4a4a], [0.17, 0.14, 0x4a4a4a], [0.09, 0.07, 0xb5623a]]) m.flat(q, [[0.175 - w / 2, 0.002, t + 0.08 + h], [0.175 + w / 2, 0.002, t + 0.08 + h], [0.175 + w / 2, 0.002, t + 0.1 + h], [0.175 - w / 2, 0.002, t + 0.1 + h]], [0, 1, 0], gloss(c)); });
}

const GOALTUBE = gloss(0x9a9ea0, 'grey', 120), GOALSTRAP = gloss(0x24262a, 'black');
// A football goal of steel tube stood up on its end frames and leant on a wall (P1607). f: the wall's frame; u0, u1: where its posts come; foot, head: heights of its feet and its crossbar; out: how far off the wall its feet stand; twin: how far before the crossbar
// its second tube runs; stays: thin tubes across it [u, y, u, y]; strap: how far down the first post a strap holds it.
export function leaningGoal(m, f, { u0, u1, foot, head, out = 0.6, twin = 0.13, stays = [], strap = 0.35, r = 0.028, look = GOALTUBE }) {
  if (m.level < 1) return; const o = (y) => r + 0.02 + (out * (head - y)) / (head - foot), P = (u, y, d = 0) => f.at(u, o(y) + d, y), bar = (a, b, q = r, l = look) => m.mesh.bar(a, b, q, { ...l, whole: true }, m.level > 2 ? 10 : 4), low = foot - 0.12;
  for (const d of [0, twin]) { bar(P(u0, head, d), P(u1, head, d)); for (const u of [u0, u1]) bar(P(u, head, d), P(u, low, d)); }
  for (const u of [u0, u1]) for (const t of [0, 0.55, 0.96]) bar(P(u, head - (head - foot) * t), P(u, head - (head - foot) * t, twin), r * 0.8); for (const [a, p, b, q] of stays) bar(P(a, p, twin / 2), P(b, q, twin / 2), r * 0.4);
  if (m.level > 2 && strap) { const y = head - strap; for (const d of [-r * 1.3, twin + r * 1.3]) bar(P(u0 - 0.03, y, d), P(u0 + 0.03, y, d), 0.014, GOALSTRAP); for (const s of [-1, 1]) bar(P(u0 + s * 0.034, y, -r), P(u0 + s * 0.034, y, twin + r), 0.012, GOALSTRAP); }
}

const CAST_DARK = gloss(0x3d3b3a, 'black'), SLATE_TOP = gloss(0x57514d, 'grey', 120);
// A cast garden table, dark, on four legs that bow out and curl at the foot: its top pierced in rings, round or, with `long`, oblong with rounded ends (the cafe on Porthcressa, P1151). r: half its width.
export function scrollTable(m, f, u, o, y, { r = 0.52, long = 0, high = 0.72, turn = 0, top = SLATE_TOP, look = CAST_DARK } = {}) {
  if (m.level < 2) return; const near = m.level > 2, N = near ? 28 : 10, c = Math.cos(turn), s = Math.sin(turn), at = (a, b, h) => f.at(u + a * c - b * s, o + a * s + b * c, y + h), edge = (k, q = r) => { const t = (k / N) * Math.PI * 2, x = Math.cos(t); return [x * q + Math.sign(Math.round(x * 1e6)) * (long / 2), Math.sin(t) * q]; }, plate = (q, h, l) => { const ring = Array.from({ length: N }, (_, k) => edge(k, q)); m.flat(f, ring.map(([a, b]) => [u + a * c - b * s, o + a * s + b * c, y + h]), [0, 0, 1], l); m.flat(f, ring.map(([a, b]) => [u + a * c - b * s, o + a * s + b * c, y + h - 0.02]), [0, 0, -1], look); };
  plate(r, high, top); for (let k = 0; k < N; k++) m.mesh.bar(at(...edge(k), high - 0.008), at(...edge(k + 1), high - 0.008), 0.017, look, near ? 6 : 3);
  if (near) for (const q of [0.45, 0.72]) for (let k = 0; k < N; k++) m.mesh.bar(at(...edge(k, r * q), high + 0.001), at(...edge(k + 1, r * q), high + 0.001), 0.005, look, 4);
  for (const [i, j] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) { const leg = [[0.62, high - 0.03], [0.74, high * 0.8], [0.7, high * 0.55], [0.56, high * 0.3], [0.6, high * 0.1], [0.72, 0.015]], p = ([w, h]) => at(i * (long / 2 + r * w * 0.71), j * r * w * 0.71, h); for (let k = 1; k < leg.length; k++) m.mesh.bar(p(leg[k - 1]), p(leg[k]), 0.014, look, near ? 6 : 3); }
  if (near) { const q = 0.55 * r * 0.71, l = long / 2; for (const [a, b] of [[[l + q, q], [-l - q, -q]], [[-l - q, q], [l + q, -q]]]) m.mesh.bar(at(...a, high * 0.3), at(...b, high * 0.3), 0.009, look, 5); }
}

// A sign for the pavement outside a shop: a picture in a rounded frame that swings on a heavy round foot, its two faces alike (P36). u, o: its middle; turn: round from the way f looks towards more u; frame: its paint;
// bands: fields of colour across the picture from its foot up, [height at the left, in the middle, at the right, colour], shares of its height, the later over the earlier.
export function swingSign(m, f, u, o, y, { wide = 0.58, high = 0.95, turn = 0, frame, paper = 0xd9dcd8, bands = [] }) {
  if (m.level < 1) return; const g = turnedAt(f, u, o, turn), h = wide / 2, foot = 0.14, near = m.level > 2, [x, , z] = g.at(0, 0, 0);
  m.mesh.lathe({ x, z, sides: near ? 24 : 8, rings: [[h * 0.86, y], [h * 0.9, y + 0.03], [h * 0.8, y + 0.07], [h * 0.3, y + 0.1], [0.04, y + foot + 0.02]], ...frame });
  const round = (k, r) => { const a = h - k, lo = y + foot + k, hi = y + high - k, q = near ? 5 : 1; return [[a - r, lo + r, -1.5708], [a - r, hi - r, 0], [r - a, hi - r, 1.5708], [r - a, lo + r, 3.1416]].flatMap(([c, d, t]) => Array.from({ length: q + 1 }, (_, i) => { const e = t + (i / q) * 1.5708; return [c + r * Math.cos(e), d + r * Math.sin(e)]; })); };
  const rim = round(0, 0.07), T = 0.025, w = 2 * h - 0.09, low = y + foot + 0.045, tall = high - foot - 0.09; rim.forEach(([a, b], i) => { const [c, d] = rim[(i + 1) % rim.length]; m.flat(g, [[a, -T, b], [c, -T, d], [c, T, d], [a, T, b]], [d - b, 0, a - c], frame); });
  for (const s of [1, -1]) {
    const e = g.back(0, 0), k = s > 0 ? g : e, put = (pts, out, look) => m.flat(k, pts.map(([a, b]) => [a, T + out, b]), [0, 1, 0], look); put(rim, 0, frame); put(round(0.045, 0.045), 0.003, gloss(paper));
    const line = ([a, b, c], t) => a * (1 - t) * (1 - 2 * t) + b * 4 * t * (1 - t) + c * t * (2 * t - 1), n = near ? 9 : 3; bands.forEach((band, j) => { const look = gloss(band[3]); for (let i = 0; i < n; i++) { const p = 0.02 + (0.96 * i) / n, q = 0.02 + (0.96 * (i + 1)) / n, U = (t) => -w / 2 + w * t; put([[U(p), low + tall * 0.02], [U(q), low + tall * 0.02], [U(q), low + tall * line(band, q)], [U(p), low + tall * line(band, p)]], 0.005 + j * 0.0015, look); } });
  }
}

// A litter bin outside a shop: a plastic case a little narrower at its foot, a dark mouth under its lid (P36). u, o: its middle.
export function litterBin(m, f, u, o, y, { wide = 0.4, deep = 0.36, high = 0.9, look }) {
  if (m.level < 1) return; const k = ([a, b, c]) => { const t = 0.84 + (0.16 * (c - y)) / high; return [u + (a - u) * t, o + (b - o) * t, c]; }, B = (p, q, r, s, v, w, l, c = 0.02) => block(m, f, p, q, r, s, v, w, l, { back: true, c, way: k }), h = wide / 2, d = deep / 2;
  B(u - h, u + h, o - d, o + d, y, y + high * 0.72, look); if (m.level < 2) { B(u - h, u + h, o - d, o + d, y + high * 0.72, y + high, look); return; }
  B(u - h + 0.03, u + h - 0.03, o - d + 0.03, o + d - 0.03, y + high * 0.7, y + high * 0.9, gloss(0x141517, 'black')); for (const s of [-1, 1]) B(s < 0 ? u - h : u + h - 0.05, s < 0 ? u - h + 0.05 : u + h, o - d, o + d, y + high * 0.72, y + high * 0.88, look, 0.006); B(u - h, u + h, o - d, o + d, y + high * 0.88, y + high, look, 0.03);
}

// A china teapot, h tall with its lid, its spout the way `turn` says (Covean Cottage, P254, P630: a row of them on the sill of the tea room). Close to only.
export function teapot(m, f, u, o, y, { h = 0.17, turn = 0, look = WHITE, lid = look } = {}) {
  if (m.level < 3) return; const [x, , z] = f.at(u, o, 0), k = h / 0.17, c = Math.cos(turn) * k, s = Math.sin(turn) * k, P = (e, v) => f.at(u + c * e, o + s * e, y + v * k);
  m.mesh.lathe({ x, z, sides: 14, rings: [[0.035, 0], [0.062, 0.03], [0.072, 0.065], [0.06, 0.105], [0.035, 0.122]].map(([r, v]) => [r * k, y + v * k]), ...look }); m.mesh.lathe({ x, z, sides: 12, rings: [[0.042, 0.12], [0.034, 0.138], [0.01, 0.146], [0.014, 0.158], [0.001, 0.17]].map(([r, v]) => [r * k, y + v * k]), ...lid });
  for (const [a, b, r] of [[[0.055, 0.05], [0.095, 0.075], 0.015], [[0.095, 0.075], [0.115, 0.12], 0.01]]) m.mesh.bar(P(...a), P(...b), r * k, look, 7); const H = [[-0.055, 0.105], [-0.1, 0.108], [-0.115, 0.075], [-0.095, 0.042], [-0.06, 0.035]]; for (let i = 1; i < H.length; i++) m.mesh.bar(P(...H[i - 1]), P(...H[i]), 0.007 * k, look, 6);
}

// A cold frame on legs, or standing on the ground: a white-painted box from u0 to u1, o0 to o1, its top falling from y1 at the back to y1 - fall, trays of seedlings in it under green netting (P1644). foot: where its box begins.
export function seedlingFrame(m, f, u0, u1, o0, o1, foot, y1, { fall = 0.1, look = WHITE, net = of('render', 0x5f9a7c), legs = 0, seed = 1 } = {}) {
  if (m.level < 1) return; const B = (a, b, p, q, c, d, l = look) => m.box(f, a, b, p, q, c, d, l, { under: true, back: true }); B(u0, u1, o0, o0 + 0.03, foot, y1); B(u0, u1, o1 - 0.03, o1, foot, y1 - fall); for (const [a, b] of [[u0, u0 + 0.03], [u1 - 0.03, u1]]) for (const s of [1, -1]) m.flat(f, [[a + (s > 0 ? 0.03 : 0), o0, foot], [a + (s > 0 ? 0.03 : 0), o1, foot], [a + (s > 0 ? 0.03 : 0), o1, y1 - fall], [a + (s > 0 ? 0.03 : 0), o0, y1]], [s, 0, 0], look);
  m.flat(f, [[u0 + 0.03, o0 + 0.03, y1 - 0.04], [u1 - 0.03, o0 + 0.03, y1 - 0.04], [u1 - 0.03, o1 - 0.03, y1 - fall - 0.04], [u0 + 0.03, o1 - 0.03, y1 - fall - 0.04]], [0, 0, 1], net); if (legs) for (const u of [u0 + 0.05, u1 - 0.05]) for (const o of [o0 + 0.05, o1 - 0.05]) B(u - 0.03, u + 0.03, o - 0.03, o + 0.03, foot - legs, foot, of('boards', 0x6d6254));
  if (m.level > 2) for (let i = 0, n = Math.round((u1 - u0) * (o1 - o0) * 90); i < n; i++) { const r = (k) => chance(seed + i * 1.7 + k * 9.1), o = o0 + 0.06 + (o1 - o0 - 0.12) * r(1), u = u0 + 0.06 + (u1 - u0 - 0.12) * r(2), y = y1 - 0.04 - (fall * (o - o0)) / (o1 - o0), a = r(3) * 6.28, l = 0.05 + 0.05 * r(4), c = Math.cos(a) * l, s = Math.sin(a) * l; m.mesh.blade([f.at(u, o, y), f.at(u + c * 0.5 - s * 0.2, o + s * 0.5 + c * 0.2, y + l * 0.9), f.at(u + c, o + s, y + l), f.at(u + c * 0.5 + s * 0.2, o + s * 0.5 - c * 0.2, y + l * 0.9)], [0, 1, 0], of('render', [0x7fae86, 0x6b9c70, 0x93bd95][i % 3]), [0.7, 1, 1.1, 1]); }
}

const CARDS = [0x3f7fb8, 0x2f6aa6, 0x6fa5cc, 0x88b7c9, 0xd9dcd2, 0x6d8a4e, 0xc7ab5d, 0x4a90b5, 0xb8c9d2, 0x8f6f4e], WIRE = gloss(0xdfe1df);
// A rack of postcards that turns on a pole, as stands before a shop (the old Bryher Stores, P270, P1676): at u, o on ground y; high: how tall; rows of cards on each of its four sides, two abreast; cards: their colours; turn: which way it happens to stand.
export function cardSpinner(m, f, u, o, y, { high = 1.7, rows = 10, half = 0.2, turn = 0.4, cards = CARDS, foot = gloss(0x1f2123, 'black'), seed = 1 } = {}) {
  if (m.level < 1) return; const g = turnedAt(f, u, o, turn), low = y + high * 0.27, top = y + high; if (m.level < 2) { m.box(g, -half, half, -half, half, low, top, of('render', 0x7ba0bb), { back: true, under: true }); return; } const near = m.level > 2;
  m.mesh.bar(g.at(0, 0, y + 0.06), g.at(0, 0, top + 0.02), 0.022, WIRE, near ? 8 : 4); for (let i = 0; i < 5; i++) { const a = i * 1.2566 + turn; m.mesh.bar(g.at(0, 0, y + 0.09), g.at(0.29 * Math.cos(a), 0.29 * Math.sin(a), y + 0.06), 0.02, foot, near ? 5 : 3); if (near) m.mesh.bar(g.at(0.28 * Math.cos(a), 0.28 * Math.sin(a), y), g.at(0.28 * Math.cos(a), 0.28 * Math.sin(a), y + 0.05), 0.024, foot, 6); }
  for (let s = 0; s < 4; s++) { const k = turnedAt(g, 0, 0, s * 1.5708), d = (top - low) / rows, W = half * 0.94;
    m.flat(k, [[-W, half - 0.05, low], [W, half - 0.05, low], [W, half - 0.05, top], [-W, half - 0.05, top]], [0, 1, 0], of('render', 0x8f9795));
    for (let r = 0; r < rows; r++) { const y0 = low + r * d; for (let c = 0; c < 2; c++) { const n = seed + s * 37 + r * 7.1 + c * 3.3; if (chance(n + 9) < 0.06) continue; const a = -W + c * W + 0.012, b = a + W - 0.024; m.flat(k, [[a, half + 0.012, y0 + 0.02], [b, half + 0.012, y0 + 0.02], [b, half - 0.03, y0 + d * 0.93], [a, half - 0.03, y0 + d * 0.93]], [0, 1, 0.2], of('render', cards[Math.floor(chance(n) * cards.length)])); if (near) { const t = y0 + d * (0.3 + 0.4 * chance(n + 1)), e = 0.016 - 0.042 * ((t - y0 - 0.02) / (d * 0.91)); m.flat(k, [[a, half + 0.014, y0 + 0.02], [b, half + 0.014, y0 + 0.02], [b, half + e, t], [a, half + e, t]], [0, 1, 0.2], of('render', cards[Math.floor(chance(n + 2) * cards.length)])); } }
      if (near) for (const h of [0.018, 0.05]) m.mesh.bar(k.at(-W, half + 0.022, y0 + h), k.at(W, half + 0.022, y0 + h), 0.004, WIRE, 4); } if (near) for (const a of [-W, 0, W]) m.mesh.bar(k.at(a, half - 0.02, low), k.at(a, half - 0.02, top), 0.005, WIRE, 4); }
}

// A plastic garden chest (P1676): u0 to u1, o0 to o1, from the ground y up to `top`, grooved all round, with a lid: shut, or, where `open` is given, standing up that high along its back edge. look: the chest, lid: its lid.
export function lidChest(m, f, u0, u1, o0, o1, y, top, { open = 0, look = of('render', 0xb9b295), lid = gloss(0x1f4a3b, 'green'), rows = 4 } = {}) {
  if (m.level < 1) return; const near = m.level > 2; m.box(f, u0, u1, o0, o1, y, top, look, { back: true }); if (near) { const G = of('render', 0x8d8770); for (let i = 1; i < rows; i++) { const h = y + ((top - y) * i) / rows; m.box(f, u0 - 0.004, u1 + 0.004, o0 - 0.004, o1 + 0.004, h - 0.009, h + 0.009, G, { back: true, under: true }); } for (const u of [u0, u1]) for (const o of [o0, o1]) m.box(f, u - 0.03, u + 0.03, o - 0.03, o + 0.03, y, top, look, { back: true }); }
  if (!open) { m.box(f, u0 - 0.03, u1 + 0.03, o0 - 0.02, o1 + 0.04, top, top + 0.08, lid, { back: true, under: true }); return; }
  const E = 0.16; m.box(f, u0 - 0.03, u1 + 0.03, o0 - 0.04, o0, top, top + open, lid, { back: true, under: true }); for (const [a, b] of [[u0 - 0.03, u0 + 0.01], [u1 - 0.01, u1 + 0.03]]) m.box(f, a, b, o0, o0 + E, top, top + open, lid, { back: true, under: true }); m.box(f, u0 - 0.03, u1 + 0.03, o0, o0 + E, top + open - 0.04, top + open, lid, { back: true, under: true });
}

// Something round: a ball or a float, its middle at u, o, y.
const ballAt = (m, f, u, o, y, r, look) => { const [x, , z] = f.at(u, o, 0), n = m.level > 2 ? 6 : 3; m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: Array.from({ length: n + 1 }, (_, i) => { const a = (i / n - 0.5) * 3.1; return [Math.max(0.002, r * Math.cos(a)), y + r * Math.sin(a)]; }), ...look }); };
// A rack of white plastic pipe with a net slung in it, full of footballs and beach balls (P1676, P270): its plan u0..u1, o0..o1, foot y, head `top`; balls lie up to `full`.
export function ballRack(m, f, u0, u1, o0, o1, y, top, { full = y + 0.55, r = 0.034, look = gloss(0xeef0ee), balls = [0xe4e4de, 0xdedfd9, 0xd8452f, 0xe7e6df, 0xe8b83a, 0xd9dad4, 0x4f8fc4], seed = 1 } = {}) {
  if (m.level < 1) return; const near = m.level > 2, n = near ? 8 : 4, P = [[u0, o0], [u1, o0], [u1, o1], [u0, o1]], low = y + 0.1, mid = y + (top - y) * 0.5;
  P.forEach(([u, o], i) => { m.mesh.bar(f.at(u, o, y), f.at(u, o, top + 0.05), r, look, n); const [a, b] = P[(i + 1) % 4]; for (const h of [low, mid, top]) m.mesh.bar(f.at(u, o, h), f.at(a, b, h), r, look, n); }); if (m.level < 2) return;
  const R = 0.11, nu = Math.max(1, Math.floor((u1 - u0) / (2 * R))), no = Math.max(1, Math.floor((o1 - o0) / (2 * R))); let k = seed; for (let h = low + R; h < full; h += R * 1.75) for (let i = 0; i < nu; i++) for (let j = 0; j < no; j++) { k += 1.37; ballAt(m, f, u0 + ((i + 0.5 + 0.2 * (chance(k) - 0.5)) * (u1 - u0)) / nu, o0 + ((j + 0.5) * (o1 - o0)) / no, h + 0.03 * chance(k + 1), R * (0.9 + 0.15 * chance(k + 2)), of('render', balls[Math.floor(chance(k + 3) * balls.length)])); }
  if (!near) return; const N = of('render', 0xc9cfc9); P.forEach(([u, o], i) => { const [a, b] = P[(i + 1) % 4], L = Math.hypot(a - u, b - o), c = Math.round((mid - low) / 0.14), q = Math.round(L / 0.14); for (let s = 0; s < q; s++) for (const w of [1, -1]) { const e = Math.min(1, Math.max(0, (s + w * c * 0.5) / q)), t = s / q; m.mesh.bar(f.at(u + (a - u) * t, o + (b - o) * t, low), f.at(u + (a - u) * e, o + (b - o) * e, mid), 0.003, N, 3); } });
}

const SPADES = [0xd8386e, 0xe2b32c, 0xc8323c, 0xd85fa0, 0xe2b32c, 0x7e57a8];
// What a beach shop stands by its door (P270, P1676): a bundle of bamboo shrimping nets with green heads, and a tub of bright spades on wooden handles. nets, spades: [u, how many]; o: the middle of them; y: the ground.
export function beachNets(m, f, o, y, { nets, spades, green = of('render', 0x1f5a4c), cane = of('boards', 0xc9a66a), seed = 1 } = {}) {
  if (m.level < 2) return; const near = m.level > 2, n = near ? 6 : 3;
  for (const [u, many, high = 1.45] of nets ? [nets] : []) for (let i = 0; i < many; i++) { const s = seed + i * 3.1, a = (chance(s) - 0.5) * 0.22, b = (chance(s + 1) - 0.5) * 0.22, h = high - 0.3 + 0.1 * chance(s + 2), A = [u + a, o + b, y], B = [u + a * 2.2, o + b * 2, y + h]; m.mesh.bar(f.at(...A), f.at(...B), 0.011, cane, n); if (i % 2 === 0) { const [x, , z] = f.at(B[0], B[1], 0); m.mesh.lathe({ x, z, sides: near ? 9 : 5, rings: [[0.02, B[2] - 0.08], [0.1, B[2] + 0.06], [0.13, B[2] + 0.2], [0.1, B[2] + 0.3], [0.01, B[2] + 0.33]], ...green }); } }
  for (const [u, many, high = 0.95] of spades ? [spades] : []) for (let i = 0; i < many; i++) { const s = seed + 50 + i * 2.3, a = (chance(s) - 0.5) * 0.4, b = (chance(s + 1) - 0.5) * 0.25, h = high * (0.75 + 0.3 * chance(s + 2)), c = of('render', SPADES[i % SPADES.length]); m.mesh.bar(f.at(u + a * 0.7, o + b, y + 0.02), f.at(u + a, o + b, y + h - 0.16), 0.012, cane, n); m.box(f, u + a - 0.05, u + a + 0.05, o + b - 0.012, o + b + 0.012, y + h - 0.2, y + h, c, { back: true, under: true }); }
}

// Plastic clogs hung up for sale in bunches (P270, P1676): each of `bunches` [u, y, wide, high, colour] is a heap of them on a wall or screen at o.
export function clogBunches(m, f, o, bunches, { size = 0.13, seed = 1 } = {}) {
  if (m.level < 2) return; bunches.forEach(([u, y, w, h, hex], b) => { const n = Math.max(2, Math.round((w * h) / (size * size * (m.level > 2 ? 0.34 : 0.9)))); for (let i = 0; i < n; i++) { const s = seed + b * 17 + i * 2.9, a = u + (chance(s) - 0.5) * w, c = y + (chance(s + 1) - 0.5) * h, t = (chance(s + 2) - 0.5) * 1.6, d = o + 0.03 + 0.09 * chance(s + 3), L = size * 0.55; m.mesh.bar(f.at(a - Math.sin(t) * L, d, c - Math.cos(t) * L), f.at(a + Math.sin(t) * L, d + 0.03, c + Math.cos(t) * L), size * 0.3, tint(of('render', hex), s, 0.4), m.level > 2 ? 7 : 4); } });
}

// A trolley for plants and things for sale: a top of wide old boards, a slatted shelf low down, four square legs on black castors (Pelistry, P1068). From u0 to u1 and o0 to o1, `high` tall.
export function boardTrolley(m, f, u0, u1, o0, o1, y, high = 0.66, tones = [0x8a7458, 0x7b664c, 0x958064]) {
  if (m.level < 1) return; const w = (k, way) => timber(f, tones[k % tones.length], way, k), b = (a, c, p, q, h, k, n, way) => m.box(f, a, c, p, q, y + h, y + k, w(n, way), { under: true, back: true }), n = 3, d = (o1 - o0) / n;
  for (let i = 0; i < n; i++) b(u0 - 0.03, u1 + 0.03, o0 + i * d + 0.004, o0 + (i + 1) * d - 0.004, high - 0.035, high, i, 'u'); if (m.level < 2) { b(u0, u1, o0, o1, 0.2, 0.24, 1, 'u'); return; }
  for (const u of [u0, u1 - 0.045]) for (const o of [o0, o1 - 0.045]) { b(u, u + 0.045, o, o + 0.045, 0.09, high - 0.035, 1, 'y'); m.mesh.bar(f.at(u + 0.005, o + 0.022, y + 0.045), f.at(u + 0.04, o + 0.022, y + 0.045), 0.045, gloss(0x232324, 'black'), 9); }
  for (const o of [o0, o1 - 0.025]) b(u0, u1, o, o + 0.025, high - 0.11, high - 0.035, 2, 'u'); for (let u = u0 + 0.01, i = 0; u < u1 - 0.05; u += 0.085, i++) b(u, u + 0.055, o0, o1, 0.2, 0.222, i, 'o');
}

// An old trough hewn from one block of granite, full of earth, its middle at u, o: l long, w deep, h high, its sides uneven and spotted with white lichen (the cottage in Normandy, P558).
export function hewnTrough(m, f, u, o, y, { l = 1.6, w = 0.6, h = 0.5, wall = 0.1, hex = 0x8f8b80, spots = 0xc9c8bd, seed = 1 } = {}) {
  if (m.level < 1) return; const near = m.level > 2, n = near ? 9 : 1, k = near ? 4 : 1, G = lin(hex), S = lin(spots), c = (a) => chance(seed + a * 1.61), look = { layer: LAYER.concrete, color: ([x, yy, z]) => { const a = Math.sin(x * 21.3 + yy * 17.1) * Math.sin(z * 23.7 - yy * 13.9) * 0.5 + 0.5, t = near && a > 0.62 ? 0.75 : 0.1, d = 0.82 + 0.24 * a; return G.map((v, i) => (v + (S[i] - v) * t) * d); } };
  const face = (A, B, d, id) => { for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const P = (a, b) => { const q = near ? 0.03 * (c(id * 97 + a * 7 + b * 31) - 0.5) * (a && a < n ? 1 : 0) : 0, t = a / n, v = b / k; return [A[0] + (B[0] - A[0]) * t + d[0] * (q - 0.03 * v), A[1] + (B[1] - A[1]) * t + d[1] * (q - 0.03 * v), y - 0.08 + (h + 0.08) * v - (near && b === k ? 0.02 * c(id * 5 + a) : 0)]; }; m.flat(f, [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], [...d, 0], look); } };
  const U = [u - l / 2, u + l / 2], O = [o - w / 2, o + w / 2]; face([U[0], O[1]], [U[1], O[1]], [0, 1], 1); face([U[1], O[1]], [U[1], O[0]], [1, 0], 2); face([U[1], O[0]], [U[0], O[0]], [0, -1], 3); face([U[0], O[0]], [U[0], O[1]], [-1, 0], 4);
  const t = y + h - 0.012; for (const [a, b, p, q] of [[U[0] + 0.02, U[1] - 0.02, O[1] - wall, O[1] - 0.02], [U[0] + 0.02, U[1] - 0.02, O[0] + 0.02, O[0] + wall], [U[0] + 0.02, U[0] + wall, O[0] + wall, O[1] - wall], [U[1] - wall, U[1] - 0.02, O[0] + wall, O[1] - wall]]) m.flat(f, [[a, p, t], [b, p, t], [b, q, t], [a, q, t]], [0, 0, 1], look); m.flat(f, [[U[0] + wall, O[0] + wall, t - 0.04], [U[1] - wall, O[0] + wall, t - 0.04], [U[1] - wall, O[1] - wall, t - 0.04], [U[0] + wall, O[1] - wall, t - 0.04]], [0, 0, 1], of('concrete', 0x4a3c2c));
}

// A great empty trough cut from one block of granite, open to the sky, as stands by the lane at Old Town (P1127): thick walls, a worn round rim with a piece gone from one corner, grey and white lichen all over it.
// Its middle at u, o: l long, w wide, h high from y; wall: how thick; deep: how far down it is hollowed; chip: [which corner along u, along o (1 or -1)], null for none; tones: granite, pale lichen, dark lichen.
export function graniteTrough(m, f, u, o, y, { l = 2.5, w = 0.9, h = 0.5, wall = 0.15, deep = h * 0.72, chip = [1, 1], tones = [0x827f75, 0xb9b7ab, 0x47463d], seed = 1 } = {}) {
  const T = tones.map(lin); if (m.level < 1) { m.box(f, u - l / 2, u + l / 2, o - w / 2, o + w / 2, y - 0.1, y + h, of('concrete', tones[0]), { back: true }); return; }
  const near = m.level > 2, N = near ? 320 : 24, c = (k) => chance(seed + k * 1.61), D = (w - 2 * wall) / 2, prof = near ? [[0, -0.12], ...Array.from({ length: 24 }, (_, k) => [0, (0.03 + 0.038 * k) * h]), [0.01, h - 0.02], [0.035, h], [wall * 0.5, h + 0.006], [wall - 0.04, h], [wall - 0.012, h - 0.025], ...Array.from({ length: 14 }, (_, k) => [wall + 0.0025 * k, h - 0.05 - deep * 0.065 * k]), ...[0.07, 0.1, 0.125, 0.15, 0.175, 0.2, 0.225, 0.25, 0.275].filter((d) => d < D * 0.95).map((d) => [wall + d, h - deep - 0.01 * (d > 0.15)]), [wall + D, h - deep]] : [[0, -0.12], [0, h], [wall, h], [wall + 0.03, h - deep], [wall + D, h - deep]];
  const rim = Array.from({ length: N + 1 }, (_, i) => { const all = 2 * (l + w); let d = ((i % N) / N) * all; const H = [l / 2, w / 2]; if (d < l) return [d - H[0], H[1]]; d -= l; if (d < w) return [H[0], H[1] - d]; d -= w; if (d < l) return [H[0] - d, -H[1]]; d -= l; return [-H[0], d - H[1]]; });
  const cellAt = (x, y, z, k) => { const [i, j, l] = [x, y, z].map(Math.floor), [p, q, r] = [x - i, y - j, z - l].map((t) => t * t * (3 - 2 * t)), h = (a, b, e) => chance((i + a) * 3.17 + (j + b) * 7.93 + (l + e) * 13.71 + k), on = (b, e) => h(0, b, e) + (h(1, b, e) - h(0, b, e)) * p; return 2 * ((on(0, 0) * (1 - q) + on(1, 0) * q) * (1 - r) + (on(0, 1) * (1 - q) + on(1, 1) * q) * r) - 1; }, wave = (x, y, z, k) => 0.6 * cellAt(x * 7, y * 7, z * 7, k) + 0.4 * cellAt(x * 19, y * 19, z * 19, k + 5), P = (i, j) => {
    const [a, b] = rim[i], [inn, t] = prof[j], q = near ? 0.014 * wave(a, b + inn, t, seed) + 0.005 * (c(i * 2.3 + j * 9.1) - 0.5) : 0, x = Math.sign(a) * Math.max(0, Math.abs(a) - 0.0) * (1 - Math.min(1, (2 * inn) / l)), z = b * (1 - Math.min(1, (2 * inn) / w)), corner = Math.min(0.05, Math.max(0, Math.abs(a) - l / 2 + 0.05) * Math.max(0, Math.abs(b) - w / 2 + 0.05) * 8), cut = near && chip && t > h * 0.6 ? Math.max(0, 1 - Math.hypot(a - (chip[0] * l) / 2, b - (chip[1] * w) / 2) / 0.28) : 0;
    return [u + x - Math.sign(a) * (corner + q), o + z - Math.sign(b) * (corner + q), y + t + (near ? 0.012 * wave(a, b, inn, seed + 4) * (t > h * 0.5 ? 1 : 0) : 0) - cut * 0.055 * (t > h - 0.09 ? 1 : 0.3)]; };
  const rows = prof.length, pos = [], col = [], uv = [], tri = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i <= N; i++) { const p = P(i, j), n = wave(p[0] * 0.8, p[1] * 0.8, p[2] * 0.8, seed + 7) * 0.55 + wave(p[0] * 2.6, p[1] * 2.6, p[2] * 2.6, seed + 9) * 0.3 + (c(i * 3.1 + j * 7.7) - 0.5) * 0.75, t = prof[j][1], shade = (prof[j][0] > wall - 0.005 && near ? 0.62 : 1) * (t < 0.15 * h ? 0.72 : 1), to = n > 0 ? T[1] : T[2], much = Math.min(1, Math.max(0, Math.abs(n) * 2.6 - 0.12)); pos.push(f.at(...p)); col.push(T[0].map((v, q) => (v + (to[q] - v) * much) * shade)); uv.push([(i / N) * 2 * (l + w) * 4, (prof[j][0] + t) * 4]); if (i && j) { const d = pos.length - 1, e = d - 1, g = d - N - 1, b = g - 1; tri.push(b, e, d, b, d, g); } }
  const sum = pos.map(() => [0, 0, 0]), face = (A, B, C) => { const v = B.map((x, k) => x - A[k]), z = C.map((x, k) => x - A[k]); return [v[1] * z[2] - v[2] * z[1], v[2] * z[0] - v[0] * z[2], v[0] * z[1] - v[1] * z[0]]; }, rimTop = (near ? 27 : 2) * (N + 1) + 3, probe = tri.findIndex((v, k) => k % 3 === 0 && [v, tri[k + 1], tri[k + 2]].includes(rimTop)), up = face(pos[tri[probe]], pos[tri[probe + 1]], pos[tri[probe + 2]])[1]; if (up < 0) for (let k = 0; k < tri.length; k += 3) [tri[k + 1], tri[k + 2]] = [tri[k + 2], tri[k + 1]];
  for (let k = 0; k < tri.length; k += 3) { const t = [tri[k], tri[k + 1], tri[k + 2]], n = face(...t.map((v) => pos[v])); for (const v of t) n.forEach((x, i) => { sum[v][i] += x; }); }
  m.mesh.patch(pos, sum.map((n) => { const d = Math.hypot(...n) || 1; return n.map((x) => x / d); }), col, uv, tri, LAYER.concrete);
}

// An oblong tub of fired clay with a thick rim, narrower at its foot, full of earth: its middle at u, o, turned a little (the cottage in Normandy, P558).
export function clayTrough(m, f, u, o, y, { l = 0.8, w = 0.34, h = 0.36, turn = 0, hex = 0x8d5a45 } = {}) {
  if (m.level < 2) return; const g = turnedAt(f, u, o, turn), look = of('concrete', hex), dark = { ...look, color: look.color.map((v) => v * 0.8) }, t = h * 0.78, way = ([a, b, c]) => { const k = 0.84 + 0.16 * Math.min(1, (c - y) / t); return [a * k, b * k, c]; };
  block(m, g, -l / 2, l / 2, -w / 2, w / 2, y, y + t, dark, { c: 0.02, back: true, way }); for (const [a, b, p, q] of [[-l / 2 - 0.02, l / 2 + 0.02, w / 2 - 0.03, w / 2 + 0.02], [-l / 2 - 0.02, l / 2 + 0.02, -w / 2 - 0.02, -w / 2 + 0.03], [-l / 2 - 0.02, -l / 2 + 0.03, -w / 2 + 0.03, w / 2 - 0.03], [l / 2 - 0.03, l / 2 + 0.02, -w / 2 + 0.03, w / 2 - 0.03]]) block(m, g, a, b, p, q, y + t - 0.02, y + h, look, { c: 0.01, back: true });
}

const PITCHED = [0x3b3431, 0x332d2b, 0x443b36];
// A heavy old table or bench of sawn planks gone nearly black: the top in `boards` planks with a wavering edge, carried on two slabs of wood with a brace from each to the top (Juliet's Garden, P1655, P635). a, b: [u, o] of the top's two ends; y: the ground; wide, high: of the top.
export function slabTable(m, f, a, b, y, { wide = 0.5, high = 0.75, thick = 0.055, boards = 1, tones = PITCHED, top = 0x6b625b, seed = 1 } = {}) {
  const A = f.at(...a, 0), B = f.at(...b, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]), w = wide / 2, h = y + high, near = m.level > 2, WOOD = of('boards', tones[0]); if (m.level < 1) { if (high > 0.6) m.box(g, 0, L, -w, w, h - 0.2, h, WOOD, { under: true, back: true }); return; }
  const n = near ? Math.max(3, Math.round(L / 0.25)) : 1, each = wide / boards; for (let k = 0; k < boards; k++) {
    const o0 = -w + k * each, edge = (i, s) => (s < 0 ? o0 : o0 + each - (boards > 1 ? 0.012 : 0)) + (near ? 0.03 * (chance(seed + i * 2.7 + s + k) - 0.5) : 0), look = timber(g, top, 'u', seed + k);
    for (let i = 0; i < n; i++) { const p = (L * i) / n, q = (L * (i + 1)) / n, r = [[p, edge(i, -1), h], [q, edge(i + 1, -1), h], [q, edge(i + 1, 1), h], [p, edge(i, 1), h]]; m.flat(g, r, [0, 0, 1], look); m.flat(g, r.map(([u, o, v]) => [u, o, v - thick]), [0, 0, -1], WOOD); for (const [s, j, e] of [[-1, 0, 1], [1, 3, 2]]) m.flat(g, [r[j], r[e], [r[e][0], r[e][1], h - thick], [r[j][0], r[j][1], h - thick]], [0, s, 0], WOOD); }
    for (const [u, s, i] of [[0, -1, 0], [L, 1, n]]) m.flat(g, [[u, edge(i, -1), h - thick], [u, edge(i, 1), h - thick], [u, edge(i, 1), h], [u, edge(i, -1), h]], [s, 0, 0], WOOD);
  }
  for (const [u, s] of [[L * 0.12, 1], [L * 0.88, -1]]) { // the slabs, a little narrower half way up
    const look = of('boards', tones[1]), W = w * 0.86, side = [[-W, 0], [-W * 0.78, high * 0.5], [-W * 0.95, high - thick], [W * 0.95, high - thick], [W * 0.78, high * 0.5], [W, 0]]; for (const e of [1, -1]) m.flat(g, side.map(([o, v]) => [u + e * 0.035, o, y + v]), [e, 0, 0], look); for (const e of [1, -1]) for (let i = 1; i < 3; i++) { const q = side.map(([o, v]) => [e * o, v]); m.flat(g, [[u - 0.035, -q[i - 1][0], y + q[i - 1][1]], [u + 0.035, -q[i - 1][0], y + q[i - 1][1]], [u + 0.035, -q[i][0], y + q[i][1]], [u - 0.035, -q[i][0], y + q[i][1]]], [0, e, 0], look); }
    if (m.level > 1) m.mesh.bar(g.at(u, 0, y + high * 0.45), g.at(u + s * L * 0.2, 0, h - thick), 0.028, of('boards', tones[2]), 4);
  }
}

const BLEACHED = [0xd9d0bd, 0xcdc3ae, 0xe2dac8];
// A bench of great bleached planks by a lane: two slab ends that lean back, a plank to sit on and one broad backboard sawn in a shallow bow (the seats at New Grimsby, P1325, P169). Its middle at u, o; looks along +o, `turn` round from it.
export function plankSeat(m, f, u, o, y, { long = 1.9, turn = 0, tones = BLEACHED, rise = 0.07 } = {}) {
  if (m.level < 1) return; const g = turned(f, u, o, turn), h = long / 2, W = (i, way = 'u') => timber(g, tones[i % tones.length], way, u + i), near = m.level > 2, n = near ? 12 : 4, P = { back: true, under: true }, back = (t) => -0.2 - t * 0.16;
  m.box(g, -h, h, -0.2, 0.26, y + 0.4, y + 0.46, W(0), P);
  for (const k of [-1, 1]) { const e = k * (h - 0.05), end = [[0.3, 0], [0.18, 0], [-0.02, 0.4], [-0.38, 0.92], [-0.26, 0.92], [0.02, 0.56], [0.22, 0.46]].map(([p, q]) => [p, y + q]); for (const s of [-1, 1]) for (const r of [[0, 1, 2, 6], [2, 3, 4, 5], [2, 5, 6]]) m.flat(g, r.map((i) => [e + s * 0.05, ...end[i]]), [s, 0, 0], W(1, 'y')); end.forEach((p, i) => { const q = end[(i + 1) % end.length]; m.flat(g, [[e - 0.05, ...p], [e + 0.05, ...p], [e + 0.05, ...q], [e - 0.05, ...q]], [p[0] + q[0] > 0 ? 1 : -1, p[0] + q[0] > 0 ? 1 : -1, 0.3].map((v, j) => (j ? v : 0)), W(1, 'y')); }); }
  for (let i = 0; i < n; i++) { const at = (j) => -h + (long * j) / n, bow = (v) => rise * (1 - (v / h) ** 2), a = at(i), b = at(i + 1), ya = y + 0.94 + bow(a), yb = y + 0.94 + bow(b), lo = y + 0.62, O = (d) => [back(0.5) + d + 0.05, back(1) + d + 0.02]; for (const [d, s] of [[0.05, 1], [-0.02, -1]]) { const [p, q] = O(d); m.flat(g, [[a, p, lo + bow(a) * 0.7], [b, p, lo + bow(b) * 0.7], [b, q, yb], [a, q, ya]], [0, s, 0], W(2)); } m.flat(g, [[a, O(-0.02)[1], ya], [b, O(-0.02)[1], yb], [b, O(0.05)[1], yb], [a, O(0.05)[1], ya]], [0, 0, 1], W(0)); }
}

// A round picnic table of thick old planks with eight sides to its top, and four benches set round it, each on its own two boards (Veronica Farm, P1085). r: half the top's width; benches: how far out their middles stand.
export function ringTable(m, f, u, o, y, { r = 0.78, benches = 1.2, turn = 0.4, tones = [0x6f685d, 0x7c7468, 0x635c52], seed = 1 } = {}) {
  if (m.level < 2) return; const W = (i) => of('boards', tones[(i + seed) % tones.length]), g = facing(f, u, o, turn), cut = (v) => Math.min(r, r * Math.SQRT2 - Math.abs(v)), n = 8, w = (2 * r) / n, slab = (ring, y0, y1, look, q = g) => { m.flat(q, ring.map(([a, b]) => [a, b, y1]), [0, 0, 1], look); m.flat(q, ring.map(([a, b]) => [a, b, y0]), [0, 0, -1], look); ring.forEach(([a, b], i) => { const [c, d] = ring[(i + 1) % ring.length]; m.flat(q, [[a, b, y0], [c, d, y0], [c, d, y1], [a, b, y1]], [a + c, b + d, 0], look); }); };
  for (let i = 0; i < n; i++) { const a = -r + i * w + 0.004, b = a + w - 0.008, p = cut(a), q = cut(b); slab([[a, -p], [b, -q], [b, q], [a, p]], y + 0.69, y + 0.735, W(i)); }
  for (const [a, b, c, d] of [[-0.5, 0.5, -0.05, 0.05], [-0.05, 0.05, -0.5, 0.5]]) m.box(g, a, b, c, d, y + 0.6, y + 0.69, W(1), { under: true, back: true }); for (const a of [-0.38, 0.38]) for (const b of [-0.38, 0.38]) m.box(g, a - 0.045, a + 0.045, b - 0.045, b + 0.045, y - 0.05, y + 0.69, W(2), { back: true });
  for (let k = 0; k < 4; k++) { const h = facing(g, Math.sin(k * 1.5708) * benches, Math.cos(k * 1.5708) * benches, k * 1.5708), t = 0.52; slab([[-t, -0.13], [t, -0.13], [t + 0.16, 0.16], [-t - 0.16, 0.16]], y + 0.4, y + 0.45, W(k), h); for (const s of [-0.42, 0.42]) m.box(h, s - 0.04, s + 0.04, -0.12, 0.12, y - 0.05, y + 0.4, W(k + 1), { back: true }); }
}

const LICHEN_TEAK = [0xaeaa98, 0xa29d8b, 0xbab6a4, 0x989582];
// A stout teak garden armchair gone pale green-grey with age (Glen, P1248): thick posts, a top rail bowed up in the middle, five broad upright slats, a hollowed seat of slats let into each other, arms thickening to the front. turn: the way its sitter looks, 0 along +o.
export function stoutChair(m, f, u, o, y, turn, { tones = LICHEN_TEAK, seed = 1 } = {}) {
  const g = turnedAt(f, u, o, turn), near = m.level > 2, W = (i, way) => timber(g, tones[Math.floor(chance(seed * 3.7 + i * 1.9) * tones.length)], way, seed + i), b = (a, c, p, q, h, k, i, way = 'y') => block(m, g, a, c, p, q, h, k, W(i, way), { back: true, c: near ? 0.006 : 0.001 });
  if (m.level < 2) return; if (!near) { b(-0.29, 0.29, -0.27, 0.25, y + 0.36, y + 0.43, 1); b(-0.29, 0.29, -0.29, -0.24, y + 0.43, y + 0.93, 2); for (const a of [-0.3, 0.24]) { b(a, a + 0.06, -0.28, -0.22, y, y + 0.4, 3); b(a, a + 0.06, 0.2, 0.26, y, y + 0.64, 4); b(a, a + 0.06, -0.24, 0.27, y + 0.62, y + 0.66, 5); } return; }
  for (const [i, a] of [-0.315, 0.25].entries()) {
    const lean = (h) => -0.27 - 0.09 * Math.max(0, h - 0.42) * 1.3; for (let k = 0; k < 4; k++) { const h0 = [0, 0.42, 0.68, 0.84][k], h1 = [0.42, 0.68, 0.84, 0.95][k], d = (lean(h0) + lean(h1)) / 2; b(a, a + 0.065, d, d + 0.065, y + h0, y + h1, i); }
    b(a, a + 0.065, 0.2, 0.265, y, y + 0.63, 3 + i); b(a + 0.01, a + 0.055, -0.22, 0.21, y + 0.27, y + 0.37, 5 + i, 'o');
    for (let k = 0; k < 4; k++) { const q0 = -0.28 + k * 0.15, w = 0.03 + 0.008 * k; b(a + 0.033 - w, a + 0.033 + w, q0, q0 + 0.152, y + 0.632 + 0.012 * Math.sin(k * 1.1), y + 0.668 + 0.012 * Math.sin(k * 1.1), 7 + i, 'o'); }
  }
  b(-0.25, 0.25, 0.205, 0.25, y + 0.28, y + 0.37, 9, 'u'); b(-0.25, 0.25, -0.265, -0.225, y + 0.26, y + 0.37, 10, 'u'); b(-0.25, 0.25, -0.3, -0.262, y + 0.45, y + 0.54, 11, 'u');
  const bow = (a) => 0.045 * (1 - (a / 0.25) ** 2), n = 10; for (let k = 0; k < n; k++) { const a = -0.25 + k * 0.05, e = a + 0.05, h = bow(a), q = bow(e), L = W(12, 'u'), P = (v, d, t) => [v, d, y + t]; m.flat(g, [P(a, -0.305, 0.83), P(e, -0.305, 0.83), P(e, -0.325, 0.905 + q), P(a, -0.325, 0.905 + h)], [0, 1, 0.2], L); m.flat(g, [P(a, -0.342, 0.83), P(e, -0.342, 0.83), P(e, -0.362, 0.905 + q), P(a, -0.362, 0.905 + h)], [0, -1, -0.2], L); m.flat(g, [P(a, -0.325, 0.905 + h), P(e, -0.325, 0.905 + q), P(e, -0.362, 0.905 + q), P(a, -0.362, 0.905 + h)], [-(q - h) / 0.05, 0, 1], L); m.flat(g, [P(a, -0.305, 0.83), P(e, -0.305, 0.83), P(e, -0.342, 0.83), P(a, -0.342, 0.83)], [0, 0, -1], L); }
  for (let k = 0; k < 5; k++) { const a = -0.2 + k * 0.1, L = W(14 + k, 'y'); m.mesh.bar(g.at(a - 0.011, -0.285, y + 0.53), g.at(a - 0.011, -0.328, y + 0.84), 0.016, L, 4); m.mesh.bar(g.at(a + 0.011, -0.285, y + 0.53), g.at(a + 0.011, -0.328, y + 0.84), 0.016, L, 4); }
  for (let k = 0; k < 7; k++) for (let j = 0; j < 6; j++) { const a = -0.25 + j * (0.5 / 6), e = -0.215 + k * 0.068, dip = 0.028 * Math.sin((Math.PI * (k + 0.5)) / 7), up = (j + k) % 2 ? 0.006 : 0; b(a, a + 0.5 / 6 - 0.004, e, e + 0.052, y + 0.372 - dip + up, y + 0.4 - dip + up, 20 + k * 6 + j, 'u'); }
}

const CHINA = gloss(0xf2f2ee);
// A place laid at a table: a white plate, a bowl standing on it, and a knife and fork (Glen, P1248). y: the table's top; turn: which side the eater sits, 0 at +o.
export function placeSetting(m, f, u, o, y, turn = 0) {
  if (m.level < 3) return; const g = turnedAt(f, u, o, turn), [x, , z] = g.at(0, 0, 0), ring = (rings) => m.mesh.lathe({ x, z, sides: 20, rings, ...CHINA }), STEEL = gloss(0xb9bcbe, 'grey', 60);
  ring([[0.075, y + 0.002], [0.09, y + 0.008], [0.135, y + 0.02], [0.136, y + 0.025], [0.09, y + 0.014], [0.001, y + 0.012]]); ring([[0.035, y + 0.014], [0.04, y + 0.022], [0.068, y + 0.05], [0.078, y + 0.068], [0.074, y + 0.068], [0.06, y + 0.045], [0.001, y + 0.024]]);
  for (const s of [-1, 1]) m.box(g, s * 0.17 - 0.007, s * 0.17 + 0.007, -0.09, 0.1, y, y + 0.006, STEEL, { back: true });
}

const PALE_BENCH = of('render', 0xe2dfd6);
// A low seat cast in pale stone on a curve, without a back (Blockhouse Cottages, P1224): an arc round [u, o] of radius r from one turn to another (radians, from +u towards +o), `wide` from edge to edge, on a block at each end and one in the middle.
export function archSeat(m, f, u, o, y, { r = 3.2, from = -0.35, to = 0.35, wide = 0.45, high = 0.45, look = PALE_BENCH } = {}) {
  const n = m.level > 2 ? 10 : 4, P = (t, q, h) => [u + Math.cos(t) * q, o + Math.sin(t) * q, y + h], a = r - wide / 2, b = r + wide / 2, T = (i) => from + ((to - from) * i) / n, slab = (s, t, lo, hi, p, q) => { const c = (s + t) / 2, N = [Math.cos(c), Math.sin(c)]; m.flat(f, [P(s, p, hi), P(t, p, hi), P(t, q, hi), P(s, q, hi)], [0, 0, 1], look); m.flat(f, [P(s, q, lo), P(t, q, lo), P(t, q, hi), P(s, q, hi)], [...N, 0], look); m.flat(f, [P(s, p, lo), P(t, p, lo), P(t, p, hi), P(s, p, hi)], [-N[0], -N[1], 0], look); };
  for (let i = 0; i < n; i++) slab(T(i), T(i + 1), high - 0.11, high, a, b); for (const t of [from, to]) { const s = t === from ? 1 : -1; m.flat(f, [P(t, a, high - 0.11), P(t, b, high - 0.11), P(t, b, high), P(t, a, high)], [Math.sin(t) * s, -Math.cos(t) * s, 0], look); } if (m.level < 1) return;
  const d = 0.16 / r; for (const t of [from + d * 1.2, (from + to) / 2, to - d * 1.2]) { slab(t - d, t + d, 0, high - 0.1, a + 0.05, b - 0.05); for (const s of [-1, 1]) { const e = t + s * d; m.flat(f, [P(e, a + 0.05, 0), P(e, b - 0.05, 0), P(e, b - 0.05, high - 0.1), P(e, a + 0.05, high - 0.1)], [-Math.sin(e) * s, Math.cos(e) * s, 0], look); } }
}

const TENT_CLOTH = of('render', 0xf1f2f2);
const CLEAR_SHEET = of('render', 0x59646c);
// A white party tent with a ridge, as is put up beside a barn or a pub: cloth walls down to the ground, a short skirt under the eaves, and windows of clear sheet with arched heads and printed white bars (the 3 by 6 metre one by the barn on Bryher's north track, P94).
// Its ridge runs along u. y: the ground; eave, ridge: heights over it; windows: { left, right, front, back }, the middles of those in each wall as shares of its length; wide, sill, head: of a window, its arch included.
export function partyTent(m, f, { u0, u1, o0, o1, y, eave = 2, ridge = 3, windows = {}, wide = 0.8, sill = 0.68, head = 1.68, skirt = 0.2, cloth = TENT_CLOTH, clear = CLEAR_SHEET }) {
  const mid = (o0 + o1) / 2, E = y + eave, R = y + ridge, foot = y - 0.3, near = m.level > 2, look = { ...cloth, whole: true }, shade = { ...look, color: cloth.color.map((v) => v * 0.93) }, e = 0.05, n = near ? 6 : 1;
  const walls = [[f.back(0, 0), -u1, -u0, -o0, [[-u1, E], [-u0, E]], windows.back], [f, u0, u1, o1, [[u0, E], [u1, E]], windows.front]]; for (const [u, way, list] of [[u0, -1, windows.left], [u1, 1, windows.right]]) { const g = f.across(u, 0, way), s = Math.sign(g.t[0] * f.n[0] + g.t[1] * f.n[1]), line = [o0, mid, o1].map((o, i) => [s * o, i === 1 ? R : E]).sort((p, q) => p[0] - q[0]); walls.push([g, line[0][0], line[2][0], 0, line, list]); }
  for (const [g, a, b, o, top, list = []] of walls) {
    m.flat(g, [[a, o, foot], [b, o, foot], ...[...top].reverse().map(([u, h]) => [u, o, h])], [0, 1, 0], look); if (m.level < 1) continue;
    for (const t of list) { const c = a + (b - a) * t, w = wide / 2, spring = y + head - w, k = near ? 10 : 6, arch = Array.from({ length: k + 1 }, (_, i) => { const q = (i / k) * Math.PI; return [c + Math.cos(q) * w, o + 0.012, spring + Math.sin(q) * w]; }); m.flat(g, [[c - w, o + 0.012, y + sill], [c + w, o + 0.012, y + sill], ...arch], [0, 1, 0], clear);
      if (m.level > 1) { for (const u of [c - w / 3, c + w / 3]) m.box(g, u - 0.014, u + 0.014, o + 0.01, o + 0.018, y + sill, spring + w * 0.9, cloth); for (const h of [y + sill + 0.3, spring]) m.box(g, c - w, c + w, o + 0.01, o + 0.018, h - 0.014, h + 0.014, cloth); } }
    if (m.level > 1) { m.box(g, a - 0.02, b + 0.02, o, o + e, E - skirt, E + 0.01, shade, { under: true }); for (const u of [a + 0.03, b - 0.03]) m.mesh.bar(g.at(u, o + 0.02, foot), g.at(u, o + 0.02, E), 0.022, cloth, near ? 6 : 3); }
  }
  const at = (u, s, t) => [u, mid + s * t * (o1 - mid + e), R + (E - R) * t - (near ? 0.05 * Math.sin(Math.PI * t) * Math.abs(Math.sin(((u - u0) / (u1 - u0)) * Math.PI * 3)) : 0)]; // the cloth hangs a little between its frames
  const cols = near ? 12 : 1, U = (i) => u0 - e + ((u1 - u0 + 2 * e) * i) / cols; for (const s of [-1, 1]) for (let i = 0; i < cols; i++) for (let j = 0; j < n; j++) { const [p, q, a, b] = [U(i), U(i + 1), j / n, (j + 1) / n]; m.flat(f, [at(p, s, a), at(q, s, a), at(q, s, b), at(p, s, b)], [0, s * (R - E), (o1 - o0) / 2], look); }
}

const SEAT_PINE = of('boards', 0xc08a48), BUOY_RED = gloss(0xc4161c, 'red', 110), BUOY_FOOT = of('render', 0x6e2420);
// An old channel buoy set down on a quay as a seat, its cage on top with its name across it and a ring of boards round it to sit on (the Bacon buoy at Hugh Town, P590). turn: which way its name looks; name: one of `lettering`'s signs, `wide` across.
export function buoySeat(m, f, u, o, y, { r = 0.95, turn = 0, name = null, wide = 0.36, look = BUOY_RED, seat = SEAT_PINE } = {}) {
  const g = turnedAt(f, u, o, turn), [x, , z] = g.at(0, 0, 0), sides = m.level > 2 ? 40 : m.level > 1 ? 18 : 8, R = r * 0.98, h = 0.5; if (m.level < 2) { m.mesh.lathe({ x, z, sides, rings: [[R * 0.85, y], [R, y + 0.14], [R, y + h], [0.01, y + h]], ...look }); m.mesh.lathe({ x, z, sides: 4, rings: [[0.34, y + h], [0.19, y + 1.32], [0.01, y + 1.32]], ...look }); return; }
  m.mesh.lathe({ x, z, sides, rings: [[R * 0.84, y], [R * 0.9, y + 0.05]], ...BUOY_FOOT }); m.mesh.lathe({ x, z, sides, rings: [[R * 0.9, y + 0.05], [R, y + 0.15], [R, y + h], [r * 0.56, y + h], [r * 0.56, y + h - 0.05], [r * 0.24, y + h - 0.05], [r * 0.24, y + h + 0.2], [r * 0.27, y + h + 0.2], [r * 0.27, y + h + 0.24], [0.01, y + h + 0.24]], ...look });
  m.mesh.lathe({ x, z, sides, rings: [[r * 0.57, y + h + 0.001], [r * 0.57, y + h + 0.04], [r * 1.02, y + h + 0.04], [r * 1.02, y + h + 0.001]], looks: [seat, seat, seat], ...seat });
  for (let i = 0; i < 4; i++) { const a = (i + 0.5) * 1.5708, c = Math.cos(a), s = Math.sin(a); m.mesh.bar(g.at(c * 0.42, s * 0.42, y + h - 0.05), g.at(c * 0.235, s * 0.235, y + 1.34), 0.034, look, 4); const q = (k, v) => g.at(c * k, s * k, y + h + v); m.mesh.bar(q(0.25, 0.1), q(0.5, 0.1), 0.016, look, 5); m.mesh.bar(q(0.5, 0.1), q(0.5, -0.05), 0.016, look, 5); }
  for (const Y of [1.335]) for (let i = 0; i < 4; i++) { const p = (k) => { const a = (k + 0.5) * 1.5708; return g.at(Math.cos(a) * 0.24, Math.sin(a) * 0.24, y + Y); }; m.mesh.bar(p(i), p(i + 1), 0.03, look, 4); }
  for (const s of [1, -1]) { const b = s > 0 ? g : g.back(0, 0); m.box(b, -0.24, 0.24, 0.215, 0.235, y + 0.86, y + 1.1, look, { under: true, back: true }); if (name && m.level > 2 && s > 0) lettering(m, b, name, { mid: 0, o: 0.238, y: y + 0.91, high: 0.14, wide }); }
}

// A bench of two rough blocks with a long slab over them, set against a wall behind it (the old quay at Hugh Town, P202): from u0 to u1 at o, `deep` out from it.
export function slabBench(m, f, u0, u1, o, y, { deep = 0.42, high = 0.44, look = of('concrete', 0x968a76), seed = 1 } = {}) {
  const dark = { ...look, color: look.color.map((v) => v * 0.8) }; for (const [i, u] of [u0 + 0.25, u1 - 0.25].entries()) m.box(f, u - 0.16, u + 0.16, o, o + deep * 0.85, y - 0.1, y + high - 0.13, i ? dark : look, { back: true }); if (m.level > 2) edged(look)(m, f, u0, u1, o, o + deep, y + high - 0.14, y + high + 0.02 * chance(seed), look); else m.box(f, u0, u1, o, o + deep, y + high - 0.14, y + high, look, { under: true, back: true });
}

const SLING = of('render', 0xe6e2d8);
// A folding teak armchair with one sheet of pale cloth slung from its high leaning back to its seat (the balconies of Gem and Sophie, P1247, P1308): its middle at u, o, its floor at y; the sitter looks the way `turn` says (0 out of the wall). lean: how far the back's head stands behind its foot.
export function slungChair(m, f, u, o, y, turn = 0, { hex = 0x7d6c58, cloth = SLING, lean = 0.34, high = 1.12 } = {}) {
  if (m.level < 2) return; const g = turnedAt(f, u, o, turn), W = timber(g, hex, 'y', u), near = m.level > 2, bar = (p, q, r = 0.017) => m.mesh.bar(g.at(...p), g.at(...q), r, W, near ? 6 : 4), at = (t) => [-0.2 - lean * t, y + 0.4 + (high - 0.4) * t];
  const S = [[0.24, y + 0.47], [-0.02, y + 0.42], at(0.04), at(0.5), at(1)]; for (let i = 1; i < S.length; i++) { const [a, p] = S[i - 1], [b, q] = S[i], n = [p === q ? 0 : Math.abs(q - p), Math.abs(a - b)]; m.flat(g, [[-0.22, a, p], [0.22, a, p], [0.22, b, q], [-0.22, b, q]], [0, n[0], n[1]], cloth); m.flat(g, [[-0.22, a, p - 0.006], [0.22, a, p - 0.006], [0.22, b, q - 0.006], [-0.22, b, q - 0.006]], [0, -n[0], -n[1]], { ...cloth, color: cloth.color.map((v) => v * 0.8) }); }
  for (const s of [-0.245, 0.245]) { const [b, t] = at(1); bar([s, -0.16, y + 0.36], [s, b, t]); bar([s, 0.26, y + 0.46], [s, -0.2, y + 0.38]); bar([s * 1.06, 0.3, y], [s * 1.06, -0.24, y + 0.64]); bar([s * 1.06, -0.42, y], [s * 1.06, 0.22, y + 0.64]); m.box(g, s * 1.1 - 0.03, s * 1.1 + 0.03, -0.34, 0.27, y + 0.63, y + 0.655, W, { under: true, back: true }); } bar([-0.26, 0.3, y + 0.05], [0.26, 0.3, y + 0.05]); bar([-0.26, -0.42, y + 0.05], [0.26, -0.42, y + 0.05]);
}

const RUSTED = of('render', 0x4a342b);
// An open fire bowl of rusty iron with a broad flat rim, on three splayed legs, its dark lid lying in it (Sunbeam's terrace, P1247): its middle at u, o, r half the width of its rim, high its rim over y.
export function fireBowl(m, f, u, o, y, { r = 0.5, high = 0.78, look = RUSTED, lid = of('render', 0x2c2d31) } = {}) {
  if (m.level < 2) return; const [x, , z] = f.at(u, o, 0), n = m.level > 2 ? 20 : 8; m.mesh.lathe({ x, z, sides: n, rings: [[0.01, y + high - 0.3], [r * 0.45, y + high - 0.27], [r * 0.68, y + high - 0.12], [r * 0.72, y + high - 0.02], [r, y + high], [r, y + high + 0.015], [r * 0.7, y + high + 0.015], [r * 0.6, y + high - 0.03], [0.01, y + high - 0.05]], ...look }); m.mesh.lathe({ x, z, sides: n, rings: [[r * 0.62, y + high - 0.01], [r * 0.5, y + high + 0.07], [r * 0.2, y + high + 0.11], [0.01, y + high + 0.12]], ...lid });
  for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5, c = Math.cos(a), s = Math.sin(a); m.mesh.bar([x + c * r * 0.4, y + high - 0.16, z + s * r * 0.4], [x + c * r * 0.92, y, z + s * r * 0.92], 0.028, look, 5); } for (const a of [0.2, 3.34]) m.mesh.bar([x + Math.cos(a) * r * 0.9, y + high + 0.02, z + Math.sin(a) * r * 0.9], [x + Math.cos(a) * r * 1.3, y + high + 0.05, z + Math.sin(a) * r * 1.3], 0.014, look, 5);
}
