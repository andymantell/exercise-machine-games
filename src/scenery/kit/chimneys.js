// Chimneys: shafts, pots and cowls.
import { block, chance } from '../kit.js';
import { granite } from '../recipes.js';
import { gloss, hexes, of, outward } from './basics.js';

// A clay pot, a little wider at its foot and head, `high` tall.
export const chimneyPot = (m, f, u, o, y, high, look, r = 0.12) => { const [x, , z] = f.at(u, o, 0); if (m.level > 1) m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 7, rings: [[r * 1.12, y - 0.02], [r * 1.05, y + 0.05], [r * 0.9, y + high * 0.82], [r * 1.12, y + high * 0.86], [r * 1.12, y + high], [r * 0.75, y + high], [r * 0.7, y + high - 0.12], [0.001, y + high - 0.12]], ...look }); else if (m.level > 0.5) m.box(f, u - r, u + r, o - r, o + r, y, y + high, look, { back: true }); };

// A shaft of cement or stone with a course standing out near its top.
export function shaft(m, f, u0, u1, o0, o1, y0, y1, look, cap = look) { if (m.level < 1) { m.box(f, u0, u1, o0, o1, y0, y1, look, { back: true }); return; } block(m, f, u0, u1, o0, o1, y0, y1 - 0.2, look, { c: 0.015, back: true }); block(m, f, u0 - 0.05, u1 + 0.05, o0 - 0.05, o1 + 0.05, y1 - 0.2, y1 - 0.08, cap, { c: 0.02, back: true }); block(m, f, u0 + 0.01, u1 - 0.01, o0 + 0.01, o1 - 0.01, y1 - 0.08, y1, cap, { c: 0.03, back: true }); }

const POT = of('render', 0x7f4c3a);
// A pot on a stack: a plain red one, with or without a cowl on top.
export function plainPot(m, f, u, o, y, { high = 0.55, look = POT, cowl } = {}) {
  const [x, , z] = f.at(u, o, 0), n = m.level > 2 ? 12 : 6, k = y + high; if (m.level < 0.6) return; m.mesh.lathe({ x, z, sides: n, rings: [[0.13, y - 0.03], [0.12, y + 0.05], [0.105, k - 0.08], [0.13, k - 0.06], [0.13, k], [0.05, k + 0.01]], ...look });
  if (cowl && m.level > 1) m.mesh.lathe({ x, z, sides: n, rings: [[0.09, k], [0.09, k + 0.12], [0.16, k + 0.14], [0.15, k + 0.3], [0.02, k + 0.36]], ...cowl });
}

const ENAMEL = gloss(0x24262a, 'black');
// A dark cowl on a chimney's pot.
export const cowl = (m, f, u, o, y) => { if (m.level < 2) return; const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[0.05, y - 0.06], [0.06, y + 0.08], [0.15, y + 0.09], [0.15, y + 0.12], [0.07, y + 0.15], [0.14, y + 0.19], [0.13, y + 0.23], [0.01, y + 0.27]], ...ENAMEL }); };

// A low stack on a ridge at u, S its { o, y }: rendered, a flat cap, one pot and its cowl.
export function lowStack(m, f, S, u, look, pot, high = 0.52) {
  const top = S.y + high, [x, , z] = f.at(u, S.o, 0); m.box(f, u - 0.37, u + 0.37, S.o - 0.37, S.o + 0.37, S.y - 0.6, top, look, { back: true }); if (m.level < 0.6) return; m.box(f, u - 0.44, u + 0.44, S.o - 0.44, S.o + 0.44, top, top + 0.06, of('concrete', 0x8b8780), { back: true, under: true });
  m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[0.13, top + 0.06], [0.13, top + 0.2], [0.15, top + 0.21], [0.15, top + 0.26], [0.1, top + 0.28], [0.01, top + 0.28]], ...pot }); cowl(m, f, u, S.o, top + 0.28);
}

// A shaft of eight flat sides: rings of [half its width, y].
export function octagon(m, f, u, o, rings, look, seed = 1) {
  if (m.level < 2) look = { ...look, whole: true }; // its sides are narrow, and must not be dropped one by one from far off
  const n = 8, k = 1 / Math.cos(Math.PI / 8), P = (r, i, y) => { const a = ((i + 0.5) / n) * 2 * Math.PI; return [u + r * k * Math.cos(a), o + r * k * Math.sin(a), y]; };
  for (let j = 1; j < rings.length; j++) for (let i = 0; i < n; i++) { const [a, y] = rings[j - 1], [b, z] = rings[j], c = ((i + 1) / n) * 2 * Math.PI, tone = m.level > 2 ? 0.92 + 0.14 * chance(seed + j * 3.1 + i * 7.3) : 1; m.flat(f, [P(a, i, y), P(a, i + 1, y), P(b, i + 1, z), P(b, i, z)], [Math.cos(c), Math.sin(c), (a - b) / (Math.abs(z - y) + 0.001)], { ...look, color: look.color.map((v) => v * tone) }); }
  const [r, y] = rings.at(-1); m.flat(f, Array.from({ length: n }, (_, i) => P(r, i, y)), [0, 0, 1], look);
}

// A pot that narrows upward to a collar, h tall and r wide.
export const taperPot = (m, f, u, o, y, h, r, look) => { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 1 ? 14 : 6, rings: [[r * 1.05, y], [r * 0.95, y + h * 0.75], [r * 1.15, y + h * 0.82], [r * 1.12, y + h], [r * 0.75, y + h], [r * 0.7, y + h - 0.08], [0.001, y + h - 0.08]], ...look }); };

// A stack of bare cement from `foot`: its shaft, a thin course standing out at `band`, more shaft, and a top that slopes in to its pots.
export function cementStack(m, f, u0, u1, o0, o1, { foot, band, top, look, inn = 0.14, rise = 0.1 }) {
  const B = (g, y0, y1, l = look, way) => block(m, f, u0 - g, u1 + g, o0 - g, o1 + g, y0, y1, l, { c: 0.02, back: true, ...(way && { way }) }); B(0, foot, band); if (m.level > 1) B(0.045, band, band + 0.05); B(0, band + 0.05, top);
  const cu = (u0 + u1) / 2, co = (o0 + o1) / 2; B(0, top, top + rise, look, ([u, o, y]) => { const t = 1 - (inn * 2 * (y - top)) / rise / 0.6; return [cu + (u - cu) * t, co + (o - co) * Math.min(1, t + 0.15), y]; });
}

const LICHENED = { tones: hexes([0x6f6656, 0x625a4c, 0x7a5f35, 0x595348, 0x7b7262, 0x6e5c3c, 0x675f53]), look: of('rubble', 0x6c6350), mortar: of('concrete', 0x5c5343), high: [0.17, 0.3], long: [0.24, 0.6], rag: 0.03, joint: 0.006, swell: 0.014, rough: 0.008, split: 0.2, vary: 0.2 };
// A stack of old granite blocks gone gold with lichen, a course of slabs standing out at `slab` if it has one (P1226, P1266). Give its pots yourself.
export function oldStack(m, f, u0, u1, o0, o1, { foot, top, slab, how = LICHENED, seed = 1 }) {
  if (m.level < 2) { m.box(f, u0, u1, o0, o1, foot, top, how.look, { back: true }); return; } const part = (a, b, y0, y1, k, c = 0) => { for (const [g, p, q, o, i] of [[f, a, b, o1 - c, 0], [f.back(0, 0), -b, -a, -o0 - c, 1]]) granite(m, g, { u0: p, u1: q, o, y0, top: [[p, y1], [q, y1]] }, 'coursed', { ...how, seed: seed + k + i }); for (const [u, way] of [[a, -1], [b, 1]]) { const { g, s } = outward(f, u, way), p = Math.min(s * (o0 + c), s * (o1 - c)), q = Math.max(s * (o0 + c), s * (o1 - c)); granite(m, g, { u0: p, u1: q, y0, top: [[p, y1], [q, y1]] }, 'coursed', { ...how, seed: seed + k + 3 + way }); } m.flat(f, [[a, o0 + c, y1], [b, o0 + c, y1], [b, o1 - c, y1], [a, o1 - c, y1]], [0, 0, 1], of('concrete', 0x6e634a)); };
  if (!slab) { part(u0, u1, foot, top, 0); return; } part(u0, u1, foot, slab, 0); const T = of('concrete', 0x645a48); block(m, f, u0 - 0.09, u1 + 0.09, o0 - 0.09, o1 + 0.09, slab, slab + 0.11, T, { back: true, c: 0.03 }); part(u0 + 0.04, u1 - 0.04, slab + 0.11, top, 10, 0.04);
}
