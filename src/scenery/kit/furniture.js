// What stands in a garden or on a terrace: chairs, tables, parasols, barbecues, pots. Most of it stands at u, o of a frame, at height y; `turn` is round from the way the frame looks.
import { block, timber } from '../kit.js';
import { Frame } from '../parts.js';
import { gloss, of } from './basics.js';
import { lettering } from './lettering.js';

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
export function aBoard(m, f, u, o, y, { wide = 0.62, high = 0.95, words = [], turn = 0, wood = 0xb08a5c } = {}) {
  if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g0 = new Frame(x, z, f.t[0] * c + f.n[0] * s, f.t[1] * c + f.n[1] * s), lean = 0.2; for (const g of [g0, g0.back(0, 0)]) {
    const at = ([a, p, h]) => [a, 0.24 - (lean * h) / high + p, y + h], B = (a, b, p, q, h, t, look) => block(m, g, a, b, p, q, h, t, look, { c: 0.003, back: true, way: at }), W = timber(g, wood, 'y', u), h = wide / 2; B(-h, -h + 0.05, 0, 0.03, 0, high, W); B(h - 0.05, h, 0, 0.03, 0, high, W); B(-h + 0.05, h - 0.05, 0, 0.03, high - 0.05, high, W); B(-h + 0.05, h - 0.05, 0, 0.03, 0.12, 0.17, W); B(-h + 0.05, h - 0.05, 0.005, 0.018, 0.17, high - 0.05, CHALKBOARD);
    if (g === g0 && m.level > 1) for (const [name, foot, tall, across] of words) lettering(m, g, name, { mid: 0, o: 0.24 - (lean * foot) / high + 0.026, y: y + foot, high: tall, wide: across, look: of('render', 0xe6e4da) });
  }
}

// A folding chair of oiled slats, without arms: two crossed frames, a slatted back and seat (P702). turn: round from the way the frame looks to the way its sitter does.
export function foldingChair(m, f, u, o, y, turn, hex = 0x5f4536) {
  if (m.level < 2) return; const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), W = timber(g, hex, 'y', u), P = (a, p, h) => g.at(a, p, y + h), bar = (a, b, r = 0.016) => m.mesh.bar(P(...a), P(...b), r, W, 4);
  for (const e of [-0.2, 0.2]) { bar([e, 0.24, 0], [e, -0.27, 0.92], 0.018); bar([e * 0.86, -0.26, 0], [e * 0.86, 0.2, 0.45], 0.018); bar([e * 0.86, -0.17, 0.42], [e * 0.86, 0.22, 0.46]); } bar([-0.2, 0.21, 0.06], [0.2, 0.21, 0.06]); bar([-0.17, -0.23, 0.06], [0.17, -0.23, 0.06]);
  const slat = (p0, h0, p1, h1, way) => m.flat(g, [[-0.2, p0, y + h0], [0.2, p0, y + h0], [0.2, p1, y + h1], [-0.2, p1, y + h1]], way, W); for (let i = 0; i < 6; i++) { const p = -0.17 + i * 0.068; for (const w of [1, -1]) slat(p, 0.437 + i * 0.006, p + 0.05, 0.441 + i * 0.006, [0, 0, w]); } for (let i = 0; i < 6; i++) { const h = 0.54 + i * 0.066, at = (k) => 0.24 - (0.51 * k) / 0.92; for (const w of [1, -1]) slat(at(h) + 0.02, h, at(h + 0.045) + 0.02, h + 0.045, [0, w, 0]); }
}

// A round folding table of the same slats on crossed legs.
export function foldingTable(m, f, u, o, y, r = 0.45, hex = 0x77604f) {
  if (m.level < 2) return; const [x, , z] = f.at(u, o, 0), W = timber(f, hex, 'u', u); m.mesh.lathe({ x, z, sides: m.level > 2 ? 22 : 9, rings: [[0.001, y + 0.69], [r - 0.01, y + 0.69], [r, y + 0.7], [r, y + 0.715], [0.001, y + 0.72]], ...W }); for (const e of [-0.24, 0.24]) { m.mesh.bar(f.at(u - 0.3, o + e, y), f.at(u + 0.28, o + e, y + 0.69), 0.019, W, 4); m.mesh.bar(f.at(u + 0.3, o + e * 0.85, y), f.at(u - 0.28, o + e * 0.85, y + 0.69), 0.019, W, 4); } for (const s of [-1, 1]) m.mesh.bar(f.at(u + s * 0.26, o - 0.24, y + 0.06), f.at(u + s * 0.26, o + 0.24, y + 0.06), 0.014, W, 4);
}
