// Chimneys: shafts, pots and cowls.
import { stump } from '../hewn.js';
import { block, chance, brickStack } from '../kit.js';
import { gloss, hexes, of, outward as side, tint, xz } from './basics.js';
import { lin } from '../looks.js';
import { granite } from '../recipes.js';
import { laidWall, OLD_RUBBLE as OLD, stainedRender } from './walls.js';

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

// A stack that is one block, with nothing standing out round its top: its middle at u, o, w by l.
export const blockStack = (m, f, u, o, w, l, y0, y1, look) => (m.level > 2 ? block(m, f, u - w / 2, u + w / 2, o - l / 2, o + l / 2, y0, y1, look, { back: true, c: 0.03 }) : m.box(f, u - w / 2, u + w / 2, o - l / 2, o + l / 2, y0, y1, look, { back: true }));

const WALL = of('render', 0xf1eee6);
const BAND = of('render', 0xfaf8f3);
const BLACK = gloss(0x1c1d1f, 'black');
// A rendered stack: straight, then a band standing out, from which the cap leans in to its flat top; a black steel cowl of three rings.
export function cowledStack(m, f, u0, u1, o0, o1, foot, neck, top) {
  m.box(f, u0, u1, o0, o1, foot, neck + 0.06, WALL, { back: true }); const e = 0.07, t = -0.03, ring = (g, y) => [[u0 - g, o0 - g, y], [u1 + g, o0 - g, y], [u1 + g, o1 + g, y], [u0 - g, o1 + g, y]], rings = [ring(0, neck - 0.03), ring(e, neck), ring(e, neck + 0.07), ring(t, top)], N = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  for (let k = 1; k < 4; k++) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; m.flat(f, [rings[k - 1][i], rings[k - 1][j], rings[k][j], rings[k][i]], [...N[i], [-1, 0, 0.35][k - 1]], BAND); } m.flat(f, rings[3], [0, 0, 1], BAND); if (m.level < 1) return;
  const [x, z] = xz(f, (u0 + u1) / 2, (o0 + o1) / 2), n = m.level > 2 ? 18 : 8, r = 0.1; m.mesh.lathe({ x, z, sides: n, rings: [[r, top - 0.02], [r, top + 0.1], [r + 0.03, top + 0.1], [r + 0.03, top + 0.13], [r * 0.8, top + 0.14], [r * 0.8, top + 0.19], [r + 0.04, top + 0.2], [r + 0.04, top + 0.225], [r * 0.8, top + 0.24], [r * 0.8, top + 0.28], [r + 0.045, top + 0.29], [r + 0.02, top + 0.32], [0.001, top + 0.33]], ...BLACK });
}

// A stack of old stone: [y0, y1, how much it stands out] a stage.
export function steppedStack(m, f, u0, u1, o0, o1, stages, look, pots) { if (m.level < 1) { const e = Math.max(...stages.map((s) => s[2])) / 2; m.box(f, u0 - e, u1 + e, o0 - e, o1 + e, stages[0][0], stages.at(-1)[1], look, { back: true }); return; }
  for (const [y0, y1, e, l = look] of stages) if (m.level > 2) block(m, f, u0 - e, u1 + e, o0 - e, o1 + e, y0, y1, l, { back: true, c: 0.035 }); else m.box(f, u0 - e, u1 + e, o0 - e, o1 + e, y0, y1, l, { back: true }); for (const [u, o, y, high, c] of pots) plainPot(m, f, u, o, y, { high, look: of('render', c) }); }

const BUFF = of('render', 0xb3a38a);
const CAP = of('concrete', 0x8b8273);
const POT_SQUARESTACK = gloss(0xa8553a);
const LEAD = of('concrete', 0x7f848a);
// A rendered square stack, its middle at u, o: a slab for its cap, lead round its foot, one red pot (pot 0: none).
export function squareStack(m, f, u, o, l, y0, y1, w = 0.62, look = BUFF, pot = 1) { // rendered, square, a slab for its cap, one red pot
  m.box(f, u - l / 2, u + l / 2, o - w / 2, o + w / 2, y0, y1, look, { back: true }); if (m.level < 1) return; const b = (g, a, c, k) => m.box(f, u - l / 2 - g, u + l / 2 + g, o - w / 2 - g, o + w / 2 + g, a, c, k, { under: true, back: true });
  b(0.08, y1, y1 + 0.09, CAP); if (m.level > 1) { b(0.03, y0 + 0.28, y0 + 0.34, LEAD); if (pot) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[0.13, y1 + 0.08], [0.12, y1 + 0.27], [0.145, y1 + 0.29], [0.14, y1 + 0.36], [0.1, y1 + 0.36], [0.095, y1 + 0.2], [0.001, y1 + 0.2]], ...POT_SQUARESTACK }); } }
}

const LEAD_SLABSTACK = of('concrete', 0x868d93);
const FLUE = of('render', 0xe6e7e5);
const CLAY = of('render', 0xa4543c);
// A rendered stack with a flat slab for its cap, lead round its foot and one red pot, whose top is at `tip`.
export function slabStack(m, f, { u0, u1, o0, o1, foot, cap, tip, look = FLUE, over = 0.13 }) {
  if (m.level < 0.6) { const e = over / 2; m.box(f, u0 - e, u1 + e, o0 - e, o1 + e, foot, cap + 0.12, look, { back: true }); return; } // from afar its slab is too thin to be drawn
  m.box(f, u0, u1, o0, o1, foot, cap, look, { back: true }); m.box(f, u0 - over, u1 + over, o0 - over, o1 + over, cap, cap + 0.12, look, { back: true, under: true }); if (m.level > 1) m.box(f, u0 - 0.02, u1 + 0.02, o0 - 0.03, o1 + 0.03, foot, foot + 0.72, LEAD_SLABSTACK, { back: true });
  const [x, , z] = f.at((u0 + u1) / 2, (o0 + o1) / 2, 0), y = cap + 0.12; m.mesh.lathe({ x, z, sides: m.level > 2 ? 16 : 6, rings: [[0.13, y - 0.02], [0.125, tip - 0.1], [0.15, tip - 0.09], [0.15, tip], [0.09, tip], [0.085, tip - 0.1], [0.01, tip - 0.1]], ...CLAY });
}

const POT_OCTAGONSHAFT = of('concrete', 0x7a6650);
const STONE = [0x7f745c, 0x8a7e66, 0x756b57, 0x867a5f];
// An eight-sided shaft with a moulded foot and head, and a short pot.
export function octagonShaft(m, f, u, o, r, y0, y1, pot, seed) {
  const look = of('concrete', STONE[seed % 4]), h = m.level > 1; octagon(m, f, u, o, h ? [[r * 1.32, y0], [r * 1.32, y0 + 0.13], [r, y0 + 0.24], [r * 0.95, y1 - 0.42], [r * 1.14, y1 - 0.36], [r * 1.14, y1 - 0.28], [r, y1 - 0.24], [r * 1.02, y1 - 0.17], [r * 1.3, y1 - 0.07], [r * 1.3, y1]] : [[r * 1.1, y0], [r * 0.97, y1 - 0.3], [r * 1.25, y1 - 0.2], [r * 1.25, y1]], look, seed);
  if (pot && m.level > 0.5) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 7, rings: [[r * 0.62, y1 - 0.02], [r * 0.5, y1 + 0.12], [r * 0.46, y1 + pot - 0.08], [r * 0.58, y1 + pot - 0.05], [r * 0.58, y1 + pot]], ...POT_OCTAGONSHAFT }); }
}

// A stack from u0 to u1 and o0 to o1. w: a wall as above; slab: { look, high, hip: how far its top draws in }; pots: [u, o, kind] each, `red` a plain clay pot, `ringed` a tall one with collars, `short` a stub.
// their outlines; `tall`: two ringed lengths one on the other (Raven's Cottage, P1283)
const POTS = { tall: [[0.14, 0], [0.13, 0.3], [0.16, 0.31], [0.16, 0.37], [0.12, 0.38], [0.115, 0.62], [0.145, 0.63], [0.145, 0.68], [0.115, 0.7], [0.11, 0.88], [0.14, 0.89], [0.14, 0.95], [0.1, 0.96], [0.02, 0.9]], red: [[0.13, 0], [0.115, 0.3], [0.14, 0.32], [0.14, 0.38], [0.1, 0.39], [0.02, 0.36]], low: [[0.12, 0], [0.115, 0.17], [0.135, 0.18], [0.135, 0.22], [0.1, 0.22], [0.02, 0.16]], short: [[0.11, 0], [0.1, 0.12], [0.02, 0.12]], ringed: [[0.13, 0], [0.12, 0.22], [0.15, 0.23], [0.15, 0.28], [0.12, 0.29], [0.12, 0.35], [0.15, 0.36], [0.15, 0.41], [0.12, 0.42], [0.12, 0.48], [0.15, 0.49], [0.15, 0.55], [0.07, 0.6], [0.01, 0.6]] };
// A stack whose four sides are made by `laidWall` (w, or side => w where they differ: front, back, left, right), under a slab of `look`; hip: how far the slab leans in to its top; pots: [u, o, kind].
export function laidStack(m, f, { u0, u1, o0, o1, y0, y1 }, w, { look, high = 0.06, hip = 0, over = 0.08 }, pots, clay, seed = 1) {
  const P = [[u0, u1, f, 1, o1], [u0, u1, f.back(0, 0), -1, -o0]], top = (a, b) => [[a, y1], [b, y1]], on = (k) => (typeof w === 'function' ? w(k) : w); for (const [a, b, g, s, o] of P) laidWall(m, g, { u0: Math.min(s * a, s * b), u1: Math.max(s * a, s * b), o, y0, top: top(Math.min(s * a, s * b), Math.max(s * a, s * b)) }, on(s > 0 ? 'front' : 'back'), s, seed + s);
  for (const [u, way] of [[u0, -1], [u1, 1]]) { const { g, s } = side(f, u, way), a = Math.min(s * o0, s * o1), b = Math.max(s * o0, s * o1); laidWall(m, g, { u0: a, u1: b, y0, top: top(a, b) }, on(way > 0 ? 'right' : 'left'), s, seed + 5 + way); }
  if (m.level < 0.6) { m.box(f, u0 - over, u1 + over, o0 - over, o1 + over, y1, y1 + Math.max(high, 0.08), { ...look, whole: true }, { under: true, back: true }); return; } // from afar too, or the chimney loses its head
  const Q = (d, y) => [[u0 - d, o1 + d, y], [u1 + d, o1 + d, y], [u1 + d, o0 - d, y], [u0 - d, o0 - d, y]], y2 = y1 + (hip ? 0.08 : high); m.box(f, u0 - over, u1 + over, o0 - over, o1 + over, y1, y2, look, { under: true, back: true });
  if (hip) { const A = Q(over, y2), B = Q(-hip, y1 + high); for (let i = 0; i < 4; i++) m.flat(f, [A[i], A[(i + 1) % 4], B[(i + 1) % 4], B[i]], [[0, 1, 1], [1, 0, 1], [0, -1, 1], [-1, 0, 1]][i], look); m.flat(f, B, [0, 0, 1], look); }
  if (m.level > 1) for (const [u, o, kind] of pots) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: POTS[kind].map(([r, h]) => [r, y1 + high + h - 0.01]), ...clay }); }
}

const REDPOT = of('concrete', 0x7b3a2e);
const CEMENT = of('concrete', 0x8b867b);
const hexesOf = (...l) => l.map(lin);
const ANCIENT = { ...OLD, tones: hexesOf(0x8b8276, 0x7e766b, 0x9a9287, 0x84766a, 0x91877a, 0x767067, 0x9d9486, 0x866f63), size: [0.34, 0.18], big: 0.06, mortar: of('concrete', 0x857b69), look: of('coursed', 0x91856f), high: [0.13, 0.34], long: [0.18, 0.7], joint: 0.008, rag: 0.045, split: 0.3, swell: 0.014, vary: 0.22 };
const CAPS = [0x8a8270, 0x7c7564, 0x978f7c].map((c) => of('concrete', c));
const box = (m, f, a, b, p, q, y, z, look, c = 0.008) => block(m, f, a, b, p, q, y, z, look, { back: true, c });
// A stack of the house's own stone: coursed on its four sides, a band standing out, a head of cement drawn in, and its pots.
export function coursedStack(m, f, u0, u1, o0, o1, y0, y1, pots, { how = ANCIENT, band = y1 - 0.45, seed = 1, high = 0.45, cowl = false } = {}) {
  if (m.level < 1) { m.box(f, u0, u1, o0, o1, y0, y1, how.look, { back: true }); return; }
  const h = { ...how, high: [0.15, 0.26], long: [0.18, 0.42] }, top = y1 - 0.14; if (m.level > 1) {
    granite(m, f, { u0, u1, o: o1, y0, top: [[u0, top], [u1, top]] }, 'coursed', { ...h, seed }); granite(m, f.back(0, 0), { u0: -u1, u1: -u0, o: -o0, y0, top: [[-u1, top], [-u0, top]] }, 'coursed', { ...h, seed: seed + 1 });
    granite(m, f.across(u0, 0, -1), { u0: o0, u1: o1, y0, top: [[o0, top], [o1, top]] }, 'coursed', { ...h, seed: seed + 2 }); granite(m, f.across(u1, 0, 1), { u0: -o1, u1: -o0, y0, top: [[-o1, top], [-o0, top]] }, 'coursed', { ...h, seed: seed + 3 });
  } else m.box(f, u0, u1, o0, o1, y0, top, how.look, { back: true });
  if (band) box(m, f, u0 - 0.06, u1 + 0.06, o0 - 0.06, o1 + 0.06, band - 0.05, band + 0.05, CAPS[1], 0.02);
  box(m, f, u0 - 0.04, u1 + 0.04, o0 - 0.04, o1 + 0.04, top - 0.04, top + 0.06, CAPS[0], 0.02); if (m.level > 1) block(m, f, u0 + 0.02, u1 - 0.02, o0 + 0.02, o1 - 0.02, top + 0.04, y1, CEMENT, { back: true, c: 0.05 }); else m.box(f, u0 + 0.05, u1 - 0.05, o0 + 0.05, o1 - 0.05, top + 0.04, y1, CEMENT);
  for (const [u, o, k = high] of pots) { chimneyPot(m, f, u, o, y1, k, REDPOT, 0.13); if (cowl && m.level > 1) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: 10, rings: [[0.13, y1 + k], [0.17, y1 + k + 0.03], [0.02, y1 + k + 0.12], [0.001, y1 + k + 0.12]], ...REDPOT }); } }
}

const CLAY_RIDGESTACK = of('render', 0xb98f66);
const CAP_RIDGESTACK = of('slate', 0x5c6163);
// A stack on a ridge from u0 to u1, S its { o, y }: a slate cap and one ringed pot.
export function ridgeStack(m, f, S, u0, u1, look, pot = CLAY_RIDGESTACK) {
  const top = S.y + 0.96, near = m.level > 2; m.box(f, u0, u1, S.o - 0.38, S.o + 0.38, S.y - 0.6, top, look, { back: true }); if (m.level < 0.6) return;
  m.box(f, u0 - 0.08, u1 + 0.08, S.o - 0.46, S.o + 0.46, top, top + 0.06, CAP_RIDGESTACK, { back: true, under: true }); const [x, , z] = f.at((u0 + u1) / 2, S.o, 0), r = [0.06, 0.31, 0.32, 0.36, 0.37, 0.43, 0.44, 0.48, 0.49, 0.55, 0.56, 0.61, 0.71, 0.72].map((v) => top + v), w = [0.12, 0.11, 0.13, 0.13, 0.11, 0.11, 0.13, 0.13, 0.11, 0.11, 0.14, 0.14, 0.08, 0.01];
  m.mesh.lathe({ x, z, sides: near ? 14 : 6, rings: near ? r.map((y, i) => [w[i], y]) : [[0.12, top + 0.06], [0.12, top + 0.66], [0.01, top + 0.71]], ...pot });
}

// A round upright pipe from y0 to y1, r its radius, with a small hood if `cap`.
export const pipeStem = (m, f, u, o, y0, y1, r, look, cap) => { if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), n = m.level > 2 ? 12 : 6; m.mesh.lathe({ x, z, sides: n, rings: [[r, y0], [r, y1], ...(cap ? [[r * 0.6, y1 + 0.02], [r * 0.6, y1 + 0.07], [r * 1.7, y1 + 0.08], [0.02, y1 + 0.16]] : [[0.01, y1]])], ...look }); };

const STEEL = gloss(0x9a9da0, 'grey');
// A short clay pot with a steel cowl on it: a pipe across, an upright open drum at each end, in the shape of an H (P1190). y: the top of the stack; the drums stand `wide` apart along u.
export function drumCowl(m, f, u, o, y, pot, { look = STEEL, wide = 0.5 } = {}) {
  const near = m.level > 2, n = near ? 18 : 8, h = y + 0.55, turn = (U, rings, l) => { const [x, , z] = f.at(U, o, 0); m.mesh.lathe({ x, z, sides: n, rings, ...l }); }, bar = (a, b, p, q) => m.mesh.bar(f.at(a, o, p), f.at(b, o, q), 0.085, look, near ? 14 : 7);
  turn(u, [[0.13, y], [0.12, y + 0.34], [0.14, y + 0.36], [0.14, y + 0.42], [0.1, y + 0.42]], pot); bar(u, u, y + 0.38, h); bar(u - wide / 2, u + wide / 2, h, h); for (const s of [-1, 1]) turn(u + (s * wide) / 2, [[0.075, h - 0.22], [0.1, h - 0.22], [0.1, h + 0.24], [0.075, h + 0.24], [0.07, h - 0.2]], look);
}

const WORN = of('concrete', 0x8f897d), SKIRT = of('concrete', 0x77746c), RED = of('concrete', 0x8a4835);
// A stone stack rendered over long ago: one course standing out near its top, mortar drawn in round the pots, a skirt where it leaves the slates at height `skirt`. pots: [[u, o, high], ...]; slump: how far the mortar draws in, more for one rounded off.
export function wornStack(m, f, [u0, u1, o0, o1, foot, top], { look = WORN, skirt, pots = [], clay = RED, slump = 0.01, r = 0.105 }) {
  const B = (g, y0, y1, l, c) => block(m, f, u0 - g, u1 + g, o0 - g, o1 + g, y0, y1, l, { c, back: true });
  if (m.level < 2) m.box(f, u0, u1, o0, o1, foot, top, look, { back: true }); else { B(0, foot, top - 0.16, look, 0.03); B(0.045, top - 0.17, top - 0.09, look, 0.015); B(-slump, top - 0.09, top + slump, look, 0.045); if (skirt) B(0.035, skirt - 0.16, skirt + 0.16, SKIRT, 0.02); }
  for (const [u, o, high] of pots) chimneyPot(m, f, u, o, top, high, clay, r);
}

// A cowl of thin rings, one over another, as stoves and gas fires have, on a fired pot.
export function louvredPot(m, f, u, o, y, { high = 1.0, look = of('render', 0xcdbd9a), cap = of('render', 0x6e2b28) } = {}) {
  if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), sides = m.level > 2 ? 16 : 6, r = 0.14, rings = [[r + 0.02, y - 0.03], [r + 0.01, y + high * 0.52]]; for (let i = 0; i < 4; i++) { const h = y + high * (0.52 + i * 0.09); rings.push([r + 0.06, h], [r + 0.05, h + high * 0.035], [r - 0.02, h + high * 0.05]); }
  m.mesh.lathe({ x, z, sides, rings: [...rings, [r - 0.02, y + high * 0.9]], ...look }); m.mesh.lathe({ x, z, sides, rings: [[r + 0.08, y + high * 0.88], [r + 0.08, y + high * 0.91], [r * 0.7, y + high * 0.98], [0.01, y + high]], ...cap });
}

const LICHENED = { tones: hexes([0x6f6656, 0x625a4c, 0x7a5f35, 0x595348, 0x7b7262, 0x6e5c3c, 0x675f53]), look: of('rubble', 0x6c6350), mortar: of('concrete', 0x5c5343), high: [0.17, 0.3], long: [0.24, 0.6], rag: 0.03, joint: 0.006, swell: 0.014, rough: 0.008, split: 0.2, vary: 0.2 };
// A stack of old granite blocks gone gold with lichen, a course of slabs standing out at `slab` if it has one (P1226, P1266). Give its pots yourself.
export function lichenedStack(m, f, u0, u1, o0, o1, { foot, top, slab, how = LICHENED, seed = 1 }) {
  if (m.level < 2) { m.box(f, u0, u1, o0, o1, foot, top, how.look, { back: true }); return; } const part = (a, b, y0, y1, k, c = 0) => { for (const [g, p, q, o, i] of [[f, a, b, o1 - c, 0], [f.back(0, 0), -b, -a, -o0 - c, 1]]) granite(m, g, { u0: p, u1: q, o, y0, top: [[p, y1], [q, y1]] }, 'coursed', { ...how, seed: seed + k + i }); for (const [u, way] of [[a, -1], [b, 1]]) { const { g, s } = side(f, u, way), p = Math.min(s * (o0 + c), s * (o1 - c)), q = Math.max(s * (o0 + c), s * (o1 - c)); granite(m, g, { u0: p, u1: q, y0, top: [[p, y1], [q, y1]] }, 'coursed', { ...how, seed: seed + k + 3 + way }); } m.flat(f, [[a, o0 + c, y1], [b, o0 + c, y1], [b, o1 - c, y1], [a, o1 - c, y1]], [0, 0, 1], of('concrete', 0x6e634a)); };
  if (!slab) { part(u0, u1, foot, top, 0); return; } part(u0, u1, foot, slab, 0); const T = of('concrete', 0x645a48); block(m, f, u0 - 0.09, u1 + 0.09, o0 - 0.09, o1 + 0.09, slab, slab + 0.11, T, { back: true, c: 0.03 }); part(u0 + 0.04, u1 - 0.04, slab + 0.11, top, 10, 0.04);
}

// A clay pot with a half-round ridge tile laid over its mouth on two bits of brick to keep the rain out (P710). way: the way the tile runs, 'u' or 'o'.
export function tiledPot(m, f, u, o, y, { high = 0.42, r = 0.12, look = of('concrete', 0x8c4332), way = 'o' } = {}) {
  chimneyPot(m, f, u, o, y, high, look, r); if (m.level < 2) return; const n = m.level > 2 ? 9 : 4, R = r * 1.3, l = r * 1.25, h = y + high + 0.01, P = (a, e, k = R) => { const c = Math.cos(a) * k, s = h + Math.sin(a) * k * 0.95; return way === 'o' ? [u + c, o + e, s] : [u + e, o + c, s]; };
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI, b = ((i + 1) / n) * Math.PI, t = (a + b) / 2, out = way === 'o' ? [Math.cos(t), 0, Math.sin(t)] : [0, Math.cos(t), Math.sin(t)], k = R - 0.018; m.flat(f, [P(a, -l), P(b, -l), P(b, l), P(a, l)], out, look); m.flat(f, [P(a, -l, k), P(b, -l, k), P(b, l, k), P(a, l, k)], out.map((v) => -v), { ...look, color: look.color.map((v) => v * 0.5) });
    for (const e of [-l, l]) m.flat(f, [P(a, e), P(b, e), P(b, e, k), P(a, e, k)], way === 'o' ? [0, Math.sign(e), 0] : [Math.sign(e), 0, 0], look); }
}

// A plain broad stack that stands on a ridge across the wall between two houses (Church Street, P24, P22): cement, a thin course near its top, short pots in a row along o. y: the ridge.
export function partyStack(m, f, u, [o0, o1], y, top, look, { wide = 0.58, pots = 3, clay = of('pantile', 0x9a5a40), high = 0.28 } = {}) {
  const a = u - wide / 2, b = u + wide / 2; if (m.level < 1) { m.box(f, a, b, o0, o1, y - 0.5, top, look, { back: true }); return; }
  const c = { c: 0.02, back: true }; block(m, f, a, b, o0, o1, y - 0.6, top - 0.16, look, c); block(m, f, a - 0.05, b + 0.05, o0 - 0.05, o1 + 0.05, top - 0.16, top - 0.06, look, c); block(m, f, a, b, o0, o1, top - 0.06, top, look, c);
  for (let i = 0; i < pots; i++) chimneyPot(m, f, u, o0 + ((o1 - o0) * (i + 0.5)) / pots, top, high, tint(clay, i + u), 0.11);
}

// The foot of a stack that stands out on a wall above the ground (the Strand's Catholic church, P182, P668): a broad course under the shaft, and below it a narrow tongue with a round end. u0, u1: the shaft's sides; out: how far it stands from the wall; y: the shaft's foot; drop: how deep the broad course is, tongue: [its width, its height]; proud: how far the course stands out past the shaft.
export function corbelFoot(m, f, { u0, u1, out, y, drop = 0.34, tongue: [wide, high] = [0.34, 0.42], look, proud = 0.03 }) {
  m.box(f, u0 - proud, u1 + proud, -0.05, out + proud, y - drop, y, look, { under: true }); if (m.level < 2) return;
  const c = (u0 + u1) / 2, r = wide / 2, k = y - drop - (high - r), N = m.level > 2 ? 10 : 4, t = out * 0.62, at = (i) => { const a = Math.PI + (Math.PI * i) / N; return [c + r * Math.cos(a), k + r * Math.sin(a)]; };
  m.box(f, c - r, c + r, 0, t, k, y - drop, look); for (let i = 0; i < N; i++) { const [p, h] = at(i), [q, l] = at(i + 1); m.flat(f, [[p, t, h], [q, t, l], [q, t, k], [p, t, k]], [0, 1, 0], look); m.flat(f, [[p, 0, h], [q, 0, l], [q, t, l], [p, t, h]], [(p + q) / 2 - c, 0, (h + l) / 2 - k], look); }
}

// A low stack of cement whose shoulders draw in steeply to one square pot (the Strand, P207, P80). u, o: its middle; l, w: along u and o; y0: its foot, y1: where it begins to draw in, y2: under its pot.
export function shoulderedStack(m, f, { u, o, l = 1.0, w = 0.6, y0, y1, y2, pot = 0.65, look, clay }) {
  m.box(f, u - l / 2, u + l / 2, o - w / 2, o + w / 2, y0, y1, look, { back: true }); const s = 0.2, A = [[-l / 2, -w / 2], [l / 2, -w / 2], [l / 2, w / 2], [-l / 2, w / 2]], B = A.map(([a, b]) => [Math.sign(a) * s, Math.sign(b) * s]);
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; m.flat(f, [[u + A[i][0], o + A[i][1], y1], [u + A[j][0], o + A[j][1], y1], [u + B[j][0], o + B[j][1], y2], [u + B[i][0], o + B[i][1], y2]], [A[i][0] + A[j][0], A[i][1] + A[j][1], 0.5], look); } m.flat(f, B.map(([a, b]) => [u + a, o + b, y2]), [0, 0, 1], look);
  if (m.level > 0.5) { m.box(f, u - 0.14, u + 0.14, o - 0.14, o + 0.14, y2, y2 + pot, clay, { back: true }); if (m.level > 1) m.box(f, u - 0.17, u + 0.17, o - 0.17, o + 0.17, y2 + pot * 0.8, y2 + pot * 0.92, clay, { back: true, under: true }); }
}

// A tall clay pot with four short horns standing out round its shoulder to let the smoke out in a wind, its rim pierced with a row of holes (P515). u, o: its middle; y: its foot; turn: which way the first horn looks; horn: how far they reach from its middle, in times r.
export function hornedPot(m, f, u, o, y, { high = 0.56, r = 0.13, look = of('concrete', 0xb5603c), dark = of('concrete', 0x3a1d14), turn = 0.5, horn = 1.95 } = {}) {
  turnedPot(m, f, u, o, [[r * 1.12, y], [r * 1.1, y + high * 0.08], [r, y + high * 0.12], [r, y + high * 0.76], [r * 1.18, y + high * 0.79], [r * 1.18, y + high * 0.85], [r * 1.02, y + high * 0.87], [r * 1.02, y + high * 0.95], [r * 1.15, y + high], [r * 0.82, y + high], [r * 0.78, y + high * 0.8], [0.001, y + high * 0.8]], look); if (m.level < 2) return;
  const near = m.level > 2, at = (a, d, h) => f.at(u + Math.cos(a) * d, o + Math.sin(a) * d, y + high * h); for (let i = 0; i < 4; i++) { const a = turn + (i * Math.PI) / 2; m.mesh.bar(at(a, r * 0.7, 0.3), at(a, r * horn, 0.3 + (horn - 0.7) * 0.16), r * 0.36, look, near ? 12 : 6); if (near) m.mesh.bar(at(a, r * (horn - 0.05), 0.292 + (horn - 0.7) * 0.16), at(a, r * (horn + 0.015), 0.303 + (horn - 0.7) * 0.16), r * 0.28, dark, 10); }
  if (near) for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.2832; m.mesh.bar(at(a, r * 0.98, 0.91), at(a, r * 1.035, 0.91), r * 0.1, dark, 5); }
}

// A broad rendered stack under a cement cap that slopes in from a flat band to a row of short pots (P1120, P442). [u0, u1, o0, o1]: the shaft; foot, top: its height; slope: how far up the cap draws in, and by how much; pots: how many, along u; grown: lichen on the cap, and on the face `side` (1 towards more u, -1 towards less).
export function slopedStack(m, f, [u0, u1, o0, o1], { foot, top, slope = [0.4, 0.3], pots = 4, high = 0.44, look = of('render', 0xe9e8e2), cap = of('concrete', 0x9a9686), clay = [0xa9684c, 0xb98a68, 0xa2604a, 0xc19a78], grown = null, side = 1, seed = 1 }) {
  const fine = m.level > 1, near = m.level > 2, b = (p, y, z, l, c = 0.012) => (near ? block(m, f, u0 - p, u1 + p, o0 - p, o1 + p, y, z, l, { back: true, c }) : m.box(f, u0 - p, u1 + p, o0 - p, o1 + p, y, z, l, { back: true, under: true })); b(0, foot, top, look); if (m.level < 1) return;
  b(0.07, top, top + 0.1, cap, 0.02); const y = top + 0.1, [up, inn] = slope, P = [[u0 - 0.06, o0 - 0.06], [u1 + 0.06, o0 - 0.06], [u1 + 0.06, o1 + 0.06], [u0 - 0.06, o1 + 0.06]], Q = [[u0 + inn * 0.6, o0 + inn], [u1 - inn * 0.6, o0 + inn], [u1 - inn * 0.6, o1 - inn], [u0 + inn * 0.6, o1 - inn]], out = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  P.forEach((p, i) => { const j = (i + 1) % 4; m.flat(f, [[...p, y], [...P[j], y], [...Q[j], y + up], [...Q[i], y + up]], [...out[i], 0.6], cap); }); m.flat(f, Q.map((p) => [...p, y + up]), [0, 0, 1], cap);
  if (fine) for (let i = 0; i < pots; i++) { const u = u0 + inn * 0.6 + 0.13 + ((u1 - u0 - inn * 1.2 - 0.26) * i) / Math.max(1, pots - 1), o = (o0 + o1) / 2, [x, , z] = f.at(u, o, 0), h = y + up - 0.02, H = high * (0.92 + 0.16 * chance(i * 3.3 + seed)), C = of('concrete', clay[i % clay.length]); m.mesh.lathe({ x, z, sides: near ? 16 : 7, rings: [[0.118, h], [0.1, h + H * 0.75], [0.125, h + H * 0.8], [0.125, h + H], [0.085, h + H], [0.08, h + 0.1]], ...C }); }
  if (near && grown) { const spot = (g, [a, c], [d, e], o, n, k) => { for (let i = 0; i < n; i++) { const q = (w) => chance(i * 1.9 + w * 7.3 + seed + k), r = 0.02 + 0.07 * q(1) ** 2, u = a + r + (c - a - 2 * r) * q(2), h = d + r + (e - d - 2 * r) * q(3) ** 0.7; m.flat(g, Array.from({ length: 7 }, (_, v) => { const t = (v / 7) * 6.2832, w = r * (0.65 + 0.5 * q(v + 5)); return [u + Math.cos(t) * w, o + 0.004 + i * 1e-5, h + Math.sin(t) * w]; }), [0, 1, 0], of('concrete', grown[Math.floor(q(4) * grown.length)])); } };
    spot(f, [u0 - 0.06, u1 + 0.06], [top, top + 0.1], o1 + 0.07, 40, 1); const g = f.across(side > 0 ? u1 : u0, 0, side), s = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * f.n[1]), e = [s * o0, s * o1].sort((p, q) => p - q); spot(g, e, [foot + (top - foot) * 0.25, top], 0, 130, 3); }
}

// An H cowl of red clay: a tan pot with a cross piece on it and an open square tube stood up at each end (Lemon Hall's east stack, P1601, P1142). high: to the top of it all; wide: between the two tubes' middles, along u.
export function hCowl(m, f, u, o, y, { high = 1.25, wide = 0.36, pot = CLAY_TAN, look = CLAY_RED } = {}) {
  const t = y + high * 0.58; chimneyPot(m, f, u, o, y, high * 0.58, pot, 0.15); if (m.level < 1) return; const B = (a, b, p, q) => m.box(f, a, b, o - 0.1, o + 0.1, p, q, look, { under: true, back: true }); B(u - wide / 2, u + wide / 2, t, t + 0.17); for (const s of [-1, 1]) { const c = u + (s * wide) / 2; B(c - 0.1, c + 0.1, t - 0.16, y + high); if (m.level > 2) m.flat(f, [[c - 0.075, o - 0.075, y + high + 0.003], [c + 0.075, o - 0.075, y + high + 0.003], [c + 0.075, o + 0.075, y + high + 0.003], [c - 0.075, o + 0.075, y + high + 0.003]], [0, 0, 1], gloss(0x151210, 'black')); }
}
const CLAY_TAN = of('concrete', 0xb08d5f), CLAY_RED = of('concrete', 0x7c3828);

const PAINTED_BRICK = hexes([0xe9e6dd, 0xe2ded3, 0xefece4, 0xdad5c8, 0xe6e2d8, 0xd2cbbd]).map((color) => ({ ...of('concrete', 0xffffff), color })), SOOTED = of('concrete', 0x4b4640), FLASHED = of('render', 0x9da2a3), SQUAT = gloss(0x34302d, 'black');
// A square stack of brick painted white, the paint wearing off it, under a stained slab, with a squat dark pot and pale lead at its foot (Old Town, P1073, P701). y0: under the roof; lead: to what height the lead goes; y1: the slab's foot; over: how far the slab stands out.
export function paintedStack(m, f, { u, o, y0, lead, y1, w = 0.68, l = w, slab = 0.1, pot = 0.24, over = 0.02, seed = 1 }) {
  brickStack(m, f, { u, o, y0, y1, w, l, bricks: PAINTED_BRICK, mortar: of('concrete', 0xcfcabf), pots: 0, foot: lead - y0, footing: FLASHED, seed });
  m.box(f, u - w / 2 - over, u + w / 2 + over, o - l / 2 - over, o + l / 2 + over, y1, y1 + slab, SOOTED, { under: true, back: true }); const y = y1 + slab;
  if (m.level > 1 && pot) turnedPot(m, f, u, o, [[0.17, y - 0.01], [0.14, y + 0.04], [0.11, y + 0.05], [0.11, y + pot * 0.55], [0.17, y + pot * 0.6], [0.16, y + pot], [0.1, y + pot + 0.03]], SQUAT);
}

// A rendered chimney that stands against an outside wall and draws in as it goes up: from [u0, u1, o0, o1] at y0 to `head` [u0, u1, o0, o1] at y1, its top sloping in by `inn` over `rise`. growth: a colour the weather has left on it in patches and round its head (P558).
export function batteredStack(m, f, [a0, a1, b0, b1], y0, [c0, c1, d0, d1], y1, { look, rise = 0.16, inn = 0.14, growth } = {}) {
  const at = (t) => [a0 + (c0 - a0) * t, a1 + (c1 - a1) * t, b0 + (d0 - b0) * t, b1 + (d1 - b1) * t], n = m.level > 2 ? 14 : 1, top = [c0 + inn, c1 - inn, d0 + inn, d1 - inn], dirt = growth ? lin(growth) : null, corner = ([p, q, r, s], i) => [[p, s], [q, s], [q, r], [p, r]][i % 4];
  const tone = dirt ? { ...look, color: ([x, y, z]) => { const v = 0.5 + 0.5 * Math.sin(x * 3.1 + y * 1.3) * Math.sin(z * 2.9 - y * 0.9 + x), k = 0.45 * Math.max(0, v - 0.55) + 0.25 * Math.max(0, (y - y1 + 0.5) / 0.6); return look.color.map((c, i) => c + (dirt[i] - c) * Math.min(0.6, k)); } } : look;
  for (let i = 0; i < 4; i++) { const d = [[0, 1], [1, 0], [0, -1], [-1, 0]][i]; for (let k = 0; k < n; k++) { const s = at(k / n), t = at((k + 1) / n), p = y0 + ((y1 - y0) * k) / n, q = y0 + ((y1 - y0) * (k + 1)) / n; m.flat(f, [[...corner(s, i), p], [...corner(s, i + 1), p], [...corner(t, i + 1), q], [...corner(t, i), q]], [...d, 0.1], { ...tone, whole: true }); } const e = at(1); m.flat(f, [[...corner(e, i), y1], [...corner(e, i + 1), y1], [...corner(top, i + 1), y1 + rise], [...corner(top, i), y1 + rise]], [...d, 1], tone); }
  m.flat(f, [0, 1, 2, 3].map((i) => [...corner(top, i), y1 + rise]), [0, 0, 1], tone);
}

const TAR = of('render', 0x3b3c3f), SHORT_POT = of('concrete', 0x3a3634);
// A plain rendered stack painted black, under a slab with a sharp edge (Trinity Cottages, P698): plinth: [u0, u1, o0, o1, top] a broader foot it stands on; pots: [u, o, high, way] short dark pots, with a ridge tile laid over the mouth where `way` ('u' or 'o') is given; joint: the height of a
// seam round it; slab: the slab's thickness, `over` how far it stands out, `lid` what it is made of.
export function blackStack(m, f, { u0, u1, o0, o1, foot, top, slab = 0.13, over = 0.09, plinth, pots = [], joint, look = TAR, lid = look, clay = SHORT_POT }) {
  if (m.level < 1) { m.box(f, u0, u1, o0, o1, foot, top + slab, look, { back: true }); return; }
  block(m, f, u0, u1, o0, o1, foot, top, look, { back: true, c: 0.012 }); block(m, f, u0 - over, u1 + over, o0 - over, o1 + over, top, top + slab, lid, { back: true, c: 0.015 }); m.box(f, u0 - over, u1 + over, o0 - over, o1 + over, top, top + slab - 0.02, lid, { under: true, back: true });
  if (plinth) { const [a, b, p, q, y] = plinth; block(m, f, a, b, p, q, foot, y, look, { back: true, c: 0.02 }); } if (joint && m.level > 2) block(m, f, u0 - 0.008, u1 + 0.008, o0 - 0.008, o1 + 0.008, joint, joint + 0.02, look, { back: true, c: 0.004 });
  for (const [u, o, h, way] of pots) if (way) tiledPot(m, f, u, o, top + slab, { high: h, r: 0.13, look: clay, way }); else chimneyPot(m, f, u, o, top + slab, h, clay, 0.125);
}

const STACK_CAP = of('concrete', 0xa39d90), STACK_FOOT = of('concrete', 0x9b968a), TURF = [0x7d8a45, 0x66743a, 0x93924f].map((c) => of('render', c));
// A rendered stack with no pots under a plain slab that stands out all round, a fillet of cement where it meets the slates (the row behind Porthcressa, P1121): its middle at u, o, l along u by w across. cap: what the slab is made of; tuft: grass and weeds that have seeded in its top, so high.
export function cappedStack(m, f, { u, o, l, w, y0, y1, look, cap = STACK_CAP, tuft = 0 }) {
  const b = (g, p, q, k) => m.box(f, u - l / 2 - g, u + l / 2 + g, o - w / 2 - g, o + w / 2 + g, p, q, k, { under: true, back: true }); b(0, y0, m.level < 1 ? y1 : y1 - 0.1, look); if (m.level < 1) return;
  if (m.level > 2) block(m, f, u - l / 2 - 0.05, u + l / 2 + 0.05, o - w / 2 - 0.05, o + w / 2 + 0.05, y1 - 0.1, y1, cap, { c: 0.02, back: true }); else b(0.05, y1 - 0.1, y1, cap);
  if (m.level > 1) for (const [s, e] of [[1, w / 2], [-1, w / 2]]) { const y = (d) => y0 + 0.9 - (d - w / 2) * 0.75; if (s) m.flat(f, [[u - l / 2, o + s * e, y(e) + 0.12], [u + l / 2, o + s * e, y(e) + 0.12], [u + l / 2, o + s * (e + 0.14), y(e + 0.14)], [u - l / 2, o + s * (e + 0.14), y(e + 0.14)]], [0, s, 1], STACK_FOOT); }
  if (tuft && m.level > 1) for (let i = 0, n = m.level > 2 ? 70 : 16; i < n; i++) { const p = [u + (chance(i * 3.1 + u) - 0.5) * l * 0.8, o + (chance(i * 5.7) - 0.5) * w * 0.8], h = tuft * (0.4 + 0.6 * chance(i * 7.3)), a = chance(i * 9.1) * 6.28, d = [Math.cos(a) * h * 0.35, Math.sin(a) * h * 0.35], k = n < 20 ? 0.09 : 0.03, t = [p[0] + d[0], p[1] + d[1], y1 + h]; for (const s of [1, -1]) m.flat(f, [[p[0] - k * Math.sin(a), p[1] + k * Math.cos(a), y1 - 0.02], [p[0] + k * Math.sin(a), p[1] - k * Math.cos(a), y1 - 0.02], t], [s * Math.cos(a), s * Math.sin(a), 0.3], TURF[i % 3]); }
}

// A rendered chimney that runs up the outside of a gable and is wider at its foot on one side only (the cottage behind the Strand, P131, P124): f looks out of the gable. left, right: its two sides as lines of [u, y] from the foot up, as many points in each; deep: how far it stands out; into: how far back over the roof it goes above the last but one point; lines: heights where a thin course stands out; its flat cap is the last point's height.
export function leaningBreast(m, f, { left, right, deep = 0.55, into = 0.3, look, lines = [], cap = of('concrete', 0x9b968c) }) {
  const n = left.length - 1; for (let i = 0; i < n; i++) { const [[a, p], [b, q], [c, r], [d, v]] = [left[i], left[i + 1], right[i], right[i + 1]], back = i === n - 1 ? -into : 0; m.flat(f, [[a, deep, p], [c, deep, r], [d, deep, v], [b, deep, q]], [0, 1, 0], look); if (back) m.flat(f, [[a, back, p], [c, back, r], [d, back, v], [b, back, q]], [0, -1, 0], look);
    for (const [s, [e, g], [h, k]] of [[-1, left[i], left[i + 1]], [1, right[i], right[i + 1]]]) m.flat(f, [[e, back, g], [e, deep, g], [h, deep, k], [h, back, k]], [s * (k - g), 0, s * (e - h)], look); }
  const [a, y] = left[n], b = right[n][0]; m.box(f, a - 0.03, b + 0.03, -into - 0.03, deep + 0.03, y, y + 0.07, cap, { back: true, under: true }); if (m.level > 1) for (const h of lines) m.box(f, a - 0.025, b + 0.025, -into - 0.025, deep + 0.025, h, h + 0.05, look, { back: true, under: true });
}

// A tall rendered stack marked grey and black by damp and smoke, under two thin slabs, the upper standing out further, with one short dark pot (the gabled house by Porthcressa, P1072): its middle at u, o, l along o by w along u. marks, much: as for `stainedRender`.
export function stainedStack(m, f, { u, o, w, l, y0, y1, look, cap = of('concrete', 0x76746c), marks = [0x6d6a62, 0x83807a, 0x5b5952], much = 0.6, pot = 0.3, clay = of('concrete', 0x3e322e), seed = 1 }) {
  const a = w / 2, b = l / 2, h = y1 - 0.2, bx = (g, p, q, k) => m.box(f, u - a - g, u + a + g, o - b - g, o + b + g, p, q, k, { under: true, back: true });
  if (m.level < 3) bx(0, y0, h, { ...look, color: look.color.map((v, i) => v * 0.7 + lin(marks[0])[i] * 0.3) }); else for (const [g, p, q, d] of [[f, u - a, u + a, o + b], [f.back(0, 0), -u - a, -u + a, b - o], [f.across(u + a, 0, 1), -o - b, -o + b, 0], [f.across(u - a, 0, -1), o - b, o + b, 0]]) stainedRender(m, g, { u0: p, u1: q, o: d, y0, top: [[p, h], [q, h]] }, { look, marks, much, cell: 0.07, seed: seed + d });
  bx(0.05, h, y1 - 0.11, cap); bx(0.11, y1 - 0.11, y1 - 0.04, cap); bx(0.03, y1 - 0.04, y1, cap); if (pot) chimneyPot(m, f, u, o, y1, pot, clay, 0.13);
}

const POTTED = gloss(0x9c4230), POTTED_CAP = of('render', 0xddd6ca);
// A plain rendered stack, as tall as you like, with soft edges, a thin lip and a row of short red pots along it (the cream house below the church, P124, P463). pots: how many, in a row along its longer side; high: theirs; wide: theirs.
export function pottedStack(m, f, { u0, u1, o0, o1, foot, top, look, pots = 2, high = 0.34, wide = 0.25, clay = POTTED, lip = POTTED_CAP }) {
  if (m.level < 1) { m.box(f, u0, u1, o0, o1, foot, top, look, { back: true }); return; }
  block(m, f, u0, u1, o0, o1, foot, top - 0.07, look, { c: 0.03, back: true }); block(m, f, u0 - 0.025, u1 + 0.025, o0 - 0.025, o1 + 0.025, top - 0.09, top, lip, { c: 0.03, back: true });
  const along = u1 - u0 >= o1 - o0, r = wide / 2; for (let i = 0; i < pots; i++) { const t = (i + 0.5) / pots, [x, , z] = f.at(along ? u0 + (u1 - u0) * t : (u0 + u1) / 2, along ? (o0 + o1) / 2 : o0 + (o1 - o0) * t, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[r * 1.1, top - 0.02], [r, top + 0.05], [r * 0.92, top + high - 0.07], [r * 1.12, top + high - 0.05], [r * 1.1, top + high], [r * 0.8, top + high], [r * 0.75, top + high * 0.5], [0.001, top + high * 0.5]], ...clay }); }
}
