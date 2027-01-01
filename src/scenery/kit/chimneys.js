// Chimneys: shafts, pots and cowls.
import { stump } from '../hewn.js';
import { block, chance } from '../kit.js';
import { gloss, hexes, of } from './basics.js';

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

const WEATHERED = hexes([0x8a8068, 0x7c7462, 0x968b74, 0x716a5d]);
const WEATHERED_FAR = of('concrete', 0x857c68);
// An old stone stack worn to a rounded block, lichen on it; courses: heights of its joints over y0. Two, one on the other, make a stack that steps in.
export const oldStack = (m, f, [u0, u1, o0, o1, y0, y1], { far = WEATHERED_FAR, ...more } = {}) => (m.level > 1 ? stump(m, f, { u0, u1, o0, o1, y0, y1 }, { tones: WEATHERED, moss: 0.15, pale: 0.5, ragged: 0.02, ...more }) : m.box(f, u0, u1, o0, o1, y0, y1, far, { back: true }));

// A pot or cowl of any outline, turned: rings are [[how wide from its middle, height], ...] from the foot up.
export const turnedPot = (m, f, u, o, rings, look) => { if (m.level < 0.5) return; const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 18 : 8, rings, ...look }); };

const STEEL = gloss(0x9a9da0, 'grey');
// A short clay pot with a steel cowl on it: a pipe across, an upright open drum at each end, in the shape of an H (P1190). y: the top of the stack; the drums stand `wide` apart along u.
export function drumCowl(m, f, u, o, y, pot, { look = STEEL, wide = 0.5 } = {}) {
  const near = m.level > 2, n = near ? 18 : 8, h = y + 0.55, turn = (U, rings, l) => { const [x, , z] = f.at(U, o, 0); m.mesh.lathe({ x, z, sides: n, rings, ...l }); }, bar = (a, b, p, q) => m.mesh.bar(f.at(a, o, p), f.at(b, o, q), 0.085, look, near ? 14 : 7);
  turn(u, [[0.13, y], [0.12, y + 0.34], [0.14, y + 0.36], [0.14, y + 0.42], [0.1, y + 0.42]], pot); bar(u, u, y + 0.38, h); bar(u - wide / 2, u + wide / 2, h, h); for (const s of [-1, 1]) turn(u + (s * wide) / 2, [[0.075, h - 0.22], [0.1, h - 0.22], [0.1, h + 0.24], [0.075, h + 0.24], [0.07, h - 0.2]], look);
}
