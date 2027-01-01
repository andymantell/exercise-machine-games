// What is fixed to a house: aerials, lamps, name slates, meters, pipes.
import { PAINTS, block, chance, gutter, timber } from '../kit.js';
import { Frame, LOOK, lin } from '../parts.js';
import { gloss, of, paint, turnedAt } from './basics.js';
import { lettering } from './lettering.js';
import { clothOn } from '../cloth.js';
import { plant, unionFlag } from '../garden.js';
import { post } from './walls.js';

// A television aerial on its pole, `high` over y; way: which way along u its boom points.
export function aerial(m, f, u, o, y, high, way = 1) {
  if (m.level < 3) return; const bar = (p, q, r = 0.005) => m.mesh.bar(f.at(...p), f.at(...q), r, gloss(0x8b8f92, 'grey'), 4), t = y + high; bar([u, o, y - 0.3], [u, o, t], 0.015); bar([u - 0.1 * way, o, t - 0.06], [u + 0.75 * way, o, t - 0.03], 0.008); for (let i = 0; i < 7; i++) { const v = u + way * (0.02 + i * 0.11); bar([v, o, t - 0.24], [v, o, t + 0.14]); }
}

// A rain pipe from y0 up to a square hopper at y1.
export const downpipe = (m, f, u, o, y0, y1, look = LOOK.white) => { if (m.level > 1) { m.mesh.bar(f.at(u, o + 0.07, y0), f.at(u, o + 0.07, y1), 0.045, look, 6); m.box(f, u - 0.1, u + 0.1, o, o + 0.18, y1, y1 + 0.2, look, { under: true }); } };

const ENAMEL = gloss(0x24262a, 'black');
const ENAMEL_WHITE = gloss(0xf2f2ef);
// A round black lamp on a wall.
export const roundLamp = (m, f, u, y, o = 0) => { const [x, , z] = f.at(u, o + 0.05, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[0.02, y - 0.09], [0.13, y - 0.06], [0.15, y], [0.13, y + 0.06], [0.02, y + 0.09]], ...ENAMEL }); };

// A name in white capitals on a slate, on a wall's stones, looking out to the sea.
export function nameSlate(m, f, name, u, o, y, long) { const [x, , z] = f.at(u, o, 0), g = new Frame(x, z, ...f.t); m.box(g, -long / 2 - 0.09, long / 2 + 0.09, -0.02, 0.012, y - 0.075, y + 0.075, of('slate', 0x34383d), { back: true, under: true }); lettering(m, g, name, { mid: 0, o: 0.0145, y: y - 0.035, high: 0.07, wide: long, look: of('render', 0xe6e6e1) }); }

const SLATY = gloss(0x2f3438, 'black');
const LETTER = of('render', 0xe8e8e4);
// A slate with a cottage's name on it, each line of it in white letters: [name, foot, how wide].
export function nameplate(m, f, u0, u1, y0, y1, lines, high, o = 0) { if (m.level < 2) return; block(m, f, u0, u1, o, o + 0.045, y0, y1, SLATY, { c: 0.004 }); for (const [n, y, wide] of lines) lettering(m, f, n, { mid: (u0 + u1) / 2, o: o + 0.047, y, high, wide, look: LETTER }); }

const OPAL = of('render', 0xb9b8ae), SHELL = gloss(0x1b1c1e, 'black');
// A bulkhead lamp lying across a wall: an oval of pale glass under a black hood that comes half way down it (Townshill, P1313). u, y: its middle; wide, high: its own.
export function ovalLamp(m, f, u, y, { o = 0, wide = 0.3, high = 0.19, deep = 0.13 } = {}) { if (m.level < 2) return; const n = m.level > 2 ? 9 : 4, k = m.level > 2 ? 5 : 2, at = (i, j, r) => { const t = (i / n) * Math.PI, e = (j / k) * (Math.PI / 2); return [u + (Math.cos(t) * Math.cos(e) * wide * r) / 2, o + Math.sin(e) * deep * r, y + Math.sin(t) * Math.cos(e) * high * r * 0.5]; }; for (const [s, r, look] of [[1, 1.06, SHELL], [-1, 0.92, OPAL]]) for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => { const [p, d, v] = at(a, b, r); return [p, d, y + s * (v - y)]; }), c = q.reduce((a, p) => a.map((v, h) => v + p[h] / 4), [0, 0, 0]); m.flat(f, j === k - 1 ? q.slice(0, 3) : q, [c[0] - u, c[1] - o + 0.01, (c[2] - y) * 1.6], look); } m.flat(f, [[u - wide * 0.53, o, y], [u + wide * 0.53, o, y], [u + wide * 0.4, o + deep * 0.8, y], [u - wide * 0.4, o + deep * 0.8, y]], [0, 0, -1], SHELL); }

const OVAL = of('boards', 0x7a4a26), CUT = of('concrete', 0x2c1d12);
// An oval board of varnished wood with a house's name cut in it, hung on a gate or a wall at o (Hilltop, P1253). u, y: its middle; wide, high: its own; word: [name, how wide, how high its letters], or null where a house letters it in two lines itself.
export function ovalBoard(m, f, u, y, word, { o = 0, wide = 0.62, high = 0.26, look = OVAL, cut = CUT } = {}) { if (m.level < 2) return; const n = m.level > 2 ? 28 : 12, at = (t, d) => [u + (Math.cos(t) * wide) / 2, d, y + (Math.sin(t) * high) / 2], T = Array.from({ length: n }, (_, i) => (i * 2 * Math.PI) / n); m.flat(f, T.map((t) => at(t, o + 0.025)), [0, 1, 0], look); for (const [i, t] of T.entries()) { const e = T[(i + 1) % n], c = (t + Math.PI / n); m.flat(f, [at(t, o), at(e, o), at(e, o + 0.025), at(t, o + 0.025)], [Math.cos(c), 0, Math.sin(c)], look); } if (!word) return; const [name, w, h] = word; lettering(m, f, name, { mid: u, o: o + 0.027, y: y - h / 2, high: h, wide: w, look: cut }); }

const BOX = of('render', 0xe2e3e1);
const RUBBER = of('render', 0x1d1e20);
// A white plastic meter box on a wall; stripe: a grey band across its door in place of a lock.
export function meterBox(m, f, u0, u1, y0, y1, stripe) { if (m.level < 1) return; block(m, f, u0, u1, 0, 0.24, y0, y1, BOX, { c: 0.012 }); if (m.level < 2) return; block(m, f, u0 - 0.012, u1 + 0.012, 0.19, 0.262, y0 + 0.01, y1 + 0.012, BOX, { c: 0.006 }); if (stripe) m.box(f, u0 + 0.16, u1 + 0.005, 0.25, 0.268, y0 + 0.36, y0 + 0.4, of('render', 0x6d7278)); else m.box(f, u0 + 0.08, u0 + 0.11, 0.25, 0.27, y1 - 0.22, y1 - 0.18, RUBBER); }

const FILAMENT = { ...PAINTS.cream, color: lin(0xfff0c8) }, FLEX = of('render', 0x2b2a29);
// A string of bulbs hung through `points` [u, o, y], one each `every` metres, sagging between them.
export function bulbs(m, f, points, { every = 0.32, sag = 0.05, r = 0.024 } = {}) {
  if (m.level < 2) return;
  for (let k = 1; k < points.length; k++) {
    const a = points[k - 1], b = points[k], L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(2, Math.round(L / every)), at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - sag * 4 * t * (1 - t)], parts = m.level > 2 ? Math.min(n, 12) : 2;
    for (let i = 0; i < parts; i++) m.mesh.bar(f.at(...at(i / parts)), f.at(...at((i + 1) / parts)), 0.006, FLEX, 3);
    for (let i = 0; i < n; i++) { const [u, o, y] = at((i + 0.5) / n), [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 6 : 4, rings: [[0.004, y - 2.6 * r], [r, y - 1.5 * r], [r * 0.6, y - 0.3 * r], [0.004, y]], ...FILAMENT }); }
  }
}
// A ball of small leaves and flowers in a wire basket, hung by chains from a bracket on the wall at o. y: the basket's rim; full: how much of it is in flower; hang: from its rim up to the bracket.
export function basket(m, f, u, o, y, { r = 0.27, out = 0.34, full = 0.16, hang = 0.72, leaf = [0x59693f, 0x46552f, 0x6c7a4c, 0x8b9168], bloom = [0xe6dfd8, 0xc9a5b4], seed = u * 7 } = {}) {
  if (m.level < 1) return; const c = o + out, [x, , z] = f.at(u, c, 0), near = m.level > 2, B = of('render', leaf[1]), b = y + hang;
  m.mesh.lathe({ x, z, sides: near ? 10 : 6, rings: [[0.02, y - r * 0.85], [r * 0.6, y - r * 0.6], [r * 0.86, y - 0.02], [r * 0.6, y + r * 0.45], [0.02, y + r * 0.6]], ...B, color: B.color.map((v) => v * 0.6) }); if (m.level < 2) return;
  m.mesh.bar(f.at(u, o, b), f.at(u, c + 0.05, b + 0.06), 0.016, PAINTS.black, 4); m.mesh.bar(f.at(u, o, b - 0.28), f.at(u, c - 0.06, b + 0.03), 0.012, PAINTS.black, 4); for (let i = 0; i < 3; i++) m.mesh.bar([x + Math.cos(i * 2.1) * r * 0.8, y, z + Math.sin(i * 2.1) * r * 0.8], f.at(u, c, b + 0.04), 0.005, PAINTS.black, 3);
  for (let i = 0, n = Math.round((near ? 420 : 110) * (full > 0.16 ? 2.4 * (r / 0.27) ** 2 : 1)); i < n; i++) {
    const a = chance(seed + i * 1.3) * 6.283, h = chance(seed + i * 2.7) * 1.75 - 0.95, k = Math.sqrt(Math.max(0, 1 - h * h * 0.8)), R = r * (0.92 + 0.22 * chance(seed + i * 4.1)), p = [x + Math.cos(a) * k * R, y + h * R * 0.95, z + Math.sin(a) * k * R], w = (near ? 0.022 : 0.045) * (0.8 + 0.6 * chance(seed + i)), e = chance(seed + i * 6.1) * 6.283, N = [Math.cos(a) * k, h + 0.35, Math.sin(a) * k], L = Math.hypot(...N), s = [-Math.sin(a), 0, Math.cos(a)];
    const q = (g, d) => [p[0] + s[0] * Math.cos(g) * d, p[1] + Math.sin(g) * d, p[2] + s[2] * Math.cos(g) * d], pick = chance(seed + i * 8.3), look = pick > 1 - full ? of('render', bloom[i % bloom.length]) : of('render', leaf[i % leaf.length]); m.mesh.blade([q(e, w), q(e + 2.1, w), q(e + 4.2, w * 1.3)], N.map((v) => v / L), look, h < -0.3 ? [0.6, 0.6, 0.8] : [0.8, 0.8, 1.1]);
  }
}

// Small white lamps on a dark wire, hung in shallow loops from one point [u, o, y] of a frame to another.
export function fairyLights(m, f, line, seed = 1) { if (m.level < 3) return; const WIRE = gloss(0x202124, 'black'), LAMP = gloss(0xecebe4); const [a, b] = line, l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.round(l / 0.17), at = (i) => { const t = i / n, s = 0.05 * Math.abs(Math.sin(t * l * 1.9 + seed)); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - s]; }; for (let i = 0; i < n; i++) { const p = at(i), q = at(i + 1); m.mesh.bar(f.at(...p), f.at(...q), 0.003, WIRE, 3); m.mesh.bar(f.at(...p), f.at(p[0] + 0.01 * (chance(i + seed) - 0.5), p[1] + 0.008, p[2] - 0.032), 0.006, LAMP, 5); } }

// A wooden telegraph pole, leaning a little, with step irons up it by turns and a black guard over the cable at its foot (P564). top: [u, o, y] of its head; guard: how high the cable's cover goes, and on which side along u; hex: its wood.
export function steppedPole(m, f, u, o, y, top, { r = 0.13, steps = 2.4, guard, hex = 0x8a8068 } = {}) {
  const W = timber(f, hex, 'y', 3), n = m.level > 2 ? 12 : m.level > 1 ? 7 : 4, h = top[2] - y, at = (k, a = 0, b = 0) => f.at(u + (top[0] - u) * k + a, o + (top[1] - o) * k + b, y + h * k), rad = (k) => r * (1 - 0.3 * k); m.mesh.bar(at(-0.02), at(0.34), r * 0.97, W, n); m.mesh.bar(at(0.34), at(0.67), r * 0.86, W, n); m.mesh.bar(at(0.67), at(1), r * 0.75, W, n);
  if (m.level < 2) return; const I = gloss(0x4b4a46, 'black'); for (let q = steps, i = 0; q < h - 1; q += 0.42, i++) { const s = i % 2 ? 1 : -1, k = q / h, a = rad(k) * s * 0.8; m.mesh.bar(at(k, a), at(k, a + s * 0.14), 0.011, I, 5); m.mesh.bar(at(k, a + s * 0.14), at(k + 0.05 / h, a + s * 0.15), 0.011, I, 5); }
  m.mesh.bar(at(1), at(1 + 0.05 / h), r * 0.8, I, n); if (guard) { const [q, s] = guard, k = q / h, a = (v) => s * (rad(v) + 0.03); m.mesh.bar(at(0.06, a(0.06)), at(k, a(k)), 0.055, gloss(0x17191b, 'black'), n); m.mesh.bar(at(0, a(0)), at(0.06, a(0.06)), 0.045, gloss(0x9b9d9c, 'grey'), n); }
}

// An enamelled oval sign with a rim, both faces, hung across a wall's line from a bracket or under a beam: its middle at u, y. words: [name in lettering.py, foot over the middle, capitals' height]; ink: what they are painted in.
export function ovalSign(m, f, u, o, y, [wide, high], { face, rim = ENAMEL_WHITE, words = [], ink }) {
  if (m.level < 1) return; const n = m.level > 2 ? 36 : 14, T = 0.014, ring = (k, p) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.2832; return [u + (Math.cos(a) * wide * k) / 2, p, y + (Math.sin(a) * high * k) / 2]; });
  for (const s of [1, -1]) { m.flat(f, ring(1, o + s * T), [0, s, 0], rim); m.flat(f, ring(0.94, o + s * (T + 0.002)), [0, s, 0], face); } const p = ring(1, o + T), q = ring(1, o - T); for (let i = 0; i < n; i++) { const j = (i + 1) % n; m.flat(f, [p[i], p[j], q[j], q[i]], [Math.cos((i / n) * 6.2832), 0, Math.sin((i / n) * 6.2832)], rim); }
  for (const s of [1, -1]) { const g = s > 0 ? f : f.back(0, 0); for (const [name, foot, tall, across] of words) lettering(m, g, name, { mid: s * u, o: s * o + T + 0.0045, y: y + foot, high: tall, wide: across, ...(ink && { look: ink }) }); }
}

// A glazed notice board of oak on a wall, its doors side by side, papers pinned on a pale back (P702). papers: [u, y, wide, high, colour] over its lower left corner.
export function noticeBoard(m, f, u0, u1, y0, y1, { o = 0, doors = 2, papers = [], wood = 0x9a7040 } = {}) {
  if (m.level < 1) return; const W = timber(f, wood, 'u', u0), B = (a, b, p, q, c, d) => m.box(f, a, b, p, q, c, d, W, { under: true, back: true }), P = o + 0.055; m.box(f, u0, u1, o, P - 0.03, y0, y1, of('render', 0xd9cfae), { under: true }); if (m.level < 2) return;
  B(u0, u1, o, P, y0, y0 + 0.045); B(u0, u1, o, P, y1 - 0.045, y1); for (let i = 0; i <= doors; i++) { const u = u0 + ((u1 - u0 - 0.045) * i) / doors; B(u, u + 0.045, o, P, y0 + 0.045, y1 - 0.045); } m.box(f, u0 - 0.03, u1 + 0.03, o, P + 0.05, y1, y1 + 0.02, of('render', 0xc9ccc6), { under: true });
  for (const [u, y, w, h, c] of papers) m.flat(f, [[u0 + u, P - 0.026, y0 + y], [u0 + u + w, P - 0.026, y0 + y], [u0 + u + w, P - 0.026, y0 + y + h], [u0 + u, P - 0.026, y0 + y + h]], [0, 1, 0], of('render', c));
}

// A thin round pipe through places [u, o, y], for a rain pipe that turns aside or runs out over a roof.
export const bentPipe = (m, f, places, look = LOOK.white, r = 0.034) => { if (m.level > 1) for (let i = 1; i < places.length; i++) m.mesh.bar(f.at(...places[i - 1]), f.at(...places[i]), r, look, m.level > 2 ? 10 : 5); };

const TARRED = of('concrete', 0x5d5346);
const STEPS = of('concrete', 0x3a3836);
// A telegraph pole at [x, z], from y0 to y1, with two short irons at its head; turn: which way those point.
export function telegraphPole(m, [x, z], y0, y1, { turn = 0.2, look = TARRED, r = 0.13 } = {}) {
  m.mesh.bar([x, y0, z], [x, y1, z], r, look, m.level > 2 ? 12 : m.level < 1 ? 4 : 5); if (m.level < 1) return; const c = 0.28 * Math.cos(turn), s = 0.28 * Math.sin(turn);
  if (m.level > 1) for (const d of [0.5, 0.9]) m.mesh.bar([x - c, y1 - d, z - s], [x + c, y1 - d, z + s], 0.025, STEPS, 5);
}

// Saint George's flag as it flies, a red cross on white: its foot by the staff at [x, y, z], `long` and `high`; turn: which way it blows, as for `unionFlag`.
export function georgeFlag(mesh, [x, y, z], { long: L = 1.5, high: H = 0.95, turn = 0, level = 3 } = {}) {
  const a = 0.607 + turn, c = Math.cos(a), s = Math.sin(a), n = level > 2 ? 24 : 6, arm = (0.1 * L) / H, rows = [0, 0.5 - arm, 0.5 + arm, 1], cols = [...new Set([...Array.from({ length: n + 1 }, (_, i) => i / n), 0.4, 0.6])].sort((p, q) => p - q), cloth = clothOn(mesh), at = (u, v) => { const d = u * L, w = Math.sin(u * 8) * 0.056 * L * (u + 0.3); return cloth.staff([x + d * c - w * s, y + v * H - d * 0.22, z + d * s + w * c], [x, y + v * H, z], d); }, WHITE = { layer: of('render', 0).layer, color: lin(0xf0f0ee) }, RED = { ...WHITE, color: lin(0xc4202e) };
  for (let i = 1; i < cols.length; i++) for (let j = 1; j < 4; j++) { const p = cols[i - 1], q = cols[i], mid = (p + q) / 2; mesh.blade([at(p, rows[j - 1]), at(q, rows[j - 1]), at(q, rows[j]), at(p, rows[j])], [0, 1, 0], j === 2 || (mid > 0.4 && mid < 0.6) ? RED : WHITE); }
  cloth.done();
}

// A tall white flagstaff from y0 to y1 with a flag at its head and wire guys: guys are where they are made fast, [u, o, y], from `hold` up the staff; flag: [long, high]; turn: which way it blows; draw: whose flag, `unionFlag` or `georgeFlag`.
export function flagstaff(m, f, u, o, y0, y1, { guys = [], hold = y1 - 2.2, flag = [1.3, 0.72], turn = 0, r = 0.07, draw = unionFlag } = {}) {
  const P = (y) => f.at(u, o, y), look = gloss(0xe9eae6), sides = m.level > 2 ? 10 : 4; if (m.level < 2) r *= 1.6; m.mesh.bar(P(y0), P((y0 + y1) / 2), r, look, sides); m.mesh.bar(P((y0 + y1) / 2), P(y1), m.level < 2 ? r : r * 0.72, look, sides);
  if (m.level > 1) { const [x, , z] = P(0); m.mesh.lathe({ x, z, sides: 8, rings: [[0.02, y1 - 0.02], [r * 1.3, y1 + 0.02], [r * 1.3, y1 + 0.08], [0.01, y1 + 0.13]], ...look }); m.mesh.bar(f.at(u + r, o, y0 + 1), f.at(u + r * 0.8, o, y1 - 0.1), 0.006, gloss(0xd6d3c8), 3); for (const g of guys) m.mesh.bar(P(hold), f.at(...g), 0.011, gloss(0xb9bcbc), 3); }
  const [x, , z] = P(0); draw(m.mesh, [x, y1 - flag[1] - 0.25, z], { long: flag[0], high: flag[1], turn, level: m.level });
}

const ORANGE = of('render', 0xd98a2b), SEA = of('render', 0x2b4a9c), CROSS = of('render', 0xf0f0ec);
// The Scillonian Cross, blowing from a pole at u, o that stands from y0 to y1: orange over blue, a white cross between, five small white stars in the orange away from the pole (P354). flag: [long, high]; turn: which way it blows, in radians from more u towards more o; drop: how far it hangs for each metre out.
export function scillonianFlag(m, f, u, o, y0, y1, { flag: [L, H] = [1, 0.55], turn = 0, drop = 0.3, r = 0.022, pole = of('boards', 0x4a4038) } = {}) {
  m.mesh.bar(f.at(u, o, y0), f.at(u, o, y1), m.level > 1 ? r : r * 2, pole, m.level > 2 ? 8 : 4); if (m.level < 0.5) return; const near = m.level > 2, c = Math.cos(turn), s = Math.sin(turn), cloth = clothOn(m.mesh), at = (a, b, out = 0) => { const w = Math.sin(a * 7.5) * 0.07 * L * (a + 0.25) + out, y = y1 - 0.04 - H + b * H; return cloth.staff(f.at(u + a * L * c - w * s, o + a * L * s + w * c, y - a * L * drop * (1 - 0.2 * a)), f.at(u, o, y), a * L, out); };
  const X = [0, 0.43, 0.57, 1], Y = [0, 0.4, 0.6, 1], n = near ? 6 : 1; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < n; k++) { const a = X[i] + ((X[i + 1] - X[i]) * k) / n, b = X[i] + ((X[i + 1] - X[i]) * (k + 1)) / n; m.mesh.blade([at(a, Y[j]), at(b, Y[j]), at(b, Y[j + 1]), at(a, Y[j + 1])], [0, 1, 0], i === 1 || j === 1 ? CROSS : j === 2 ? ORANGE : SEA); }
  if (near) for (const [a, b] of [[0.66, 0.72], [0.74, 0.85], [0.8, 0.7], [0.86, 0.88], [0.92, 0.76]]) for (const z of [0.004, -0.004]) m.mesh.blade([at(a - 0.017, b, z), at(a, b - 0.035, z), at(a + 0.017, b, z), at(a, b + 0.035, z)], [0, 1, 0], CROSS);
  cloth.done();
}

// A bracket on a wall with a hanging basket on it, the basket's earth at y; its plants are the house's own.
export function basketBracket(m, f, u, o, y, look = ENAMEL) {
  if (m.level < 2) return; m.mesh.bar(f.at(u, o + 0.02, y + 0.35), f.at(u, o + 0.02, y), 0.014, look, 5); m.mesh.bar(f.at(u, o + 0.02, y + 0.06), f.at(u, o + 0.28, y + 0.12), 0.01, look, 5);
  const [x, , z] = f.at(u, o + 0.2, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 7, rings: [[0.001, y - 0.16], [0.1, y - 0.14], [0.17, y - 0.04], [0.18, y], [0.001, y]], ...of('concrete', 0x3c2c20) });
}

const HOSE = gloss(0x1f5b3a, 'grey');
// A garden hose hung in a coil on a wall, its middle at u, y.
export function hoseCoil(m, f, u, y, look = HOSE) {
  if (m.level < 2) return; const near = m.level > 2, n = near ? 22 : 9; for (let k = 0; k < (near ? 3 : 1); k++) for (let i = 0; i < n; i++) { const p = (j) => { const a = (j / n) * 6.2832; return f.at(u + Math.cos(a) * (0.2 + 0.03 * k), 0.06 + 0.035 * k, y + Math.sin(a) * (0.27 + 0.02 * k)); }; m.mesh.bar(p(i), p(i + 1), near ? 0.016 : 0.05, look, near ? 6 : 4); }
}

const WHITE = gloss(0xeeeeea);
// A wire or thin pipe through points [u, o, y].
export const wire = (m, f, points, look = WHITE, r = 0.007) => { if (m.level > 1) for (let i = 1; i < points.length; i++) m.mesh.bar(f.at(...points[i - 1]), f.at(...points[i]), r, look, 5); };

const IRON = of('concrete', 0x33302d);
// A television aerial of the old sort: a boom from one point [u, o, y] to another, `n` rods across it, each `wide` long.
export const boomAerial = (m, f, a, b, n, wide, look = IRON) => { if (m.level < 2) return; const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d), c = [-d[1] / l, d[0] / l]; wire(m, f, [a, b], look, 0.009); for (let i = 0; i < n; i++) { const t = (i + 0.3) / n, w = wide * (0.62 + 0.38 * (1 - t)) * 0.5, p = a.map((v, k) => v + (b[k] - v) * t); wire(m, f, [[p[0] + c[0] * w, p[1] + c[1] * w, p[2]], [p[0] - c[0] * w, p[1] - c[1] * w, p[2]]], look, 0.0045); } };

const STEEL = gloss(0xb9bcbd, 'grey');
// A television aerial lying flat along a wall, l long.
export function wallAerial(m, f, u, o, y, l) { // a television aerial lying flat along a wall
  const b = (p, q, r = 0.007) => m.mesh.bar(f.at(...p), f.at(...q), r, STEEL, 4); b([u - l / 2, o + 0.12, y], [u + l / 2, o + 0.12, y], 0.01); b([u, o, y], [u, o + 0.13, y], 0.012); for (let i = 0; i < 6; i++) { const v = u - l / 2 + (l * i) / 5; b([v, o + 0.12, y - 0.2 + 0.012 * i], [v, o + 0.12, y + 0.2 - 0.012 * i]); }
}

const IRON_SLACKWIRE = gloss(0x232628, 'black');
// A wire between two places [x, y, z] that hangs `drop` at its middle.
export const slackWire = (m, a, b, drop, r = 0.012) => { if (m.level > 1) { const n = m.level > 2 ? 14 : 7, at = (t) => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t - (i === 1 ? 4 * drop * t * (1 - t) : 0)); for (let i = 0; i < n; i++) m.mesh.bar(at(i / n), at((i + 1) / n), r, IRON_SLACKWIRE, 4); } };

const box = (m, f, a, b, p, q, y, z, look, c = 0.008) => block(m, f, a, b, p, q, y, z, look, { back: true, c });
// A telegraph pole with the cap its wires run to.
export function cappedPole(m, f, u, o, y0, y1) {
  const wood = of('concrete', 0x6a6256), P = (h) => f.at(u, o, h); m.mesh.bar(P(y0 - 0.2), P((y0 + y1) / 2), 0.135, wood, m.level > 2 ? 14 : 6); m.mesh.bar(P((y0 + y1) / 2), P(y1), 0.115, wood, m.level > 2 ? 14 : 6); if (m.level < 2) return;
  m.mesh.bar(P(y1), P(y1 + 0.03), 0.13, IRON_SLACKWIRE, 12);
  box(m, f, u - 0.11, u + 0.11, o + 0.1, o + 0.2, y1 - 0.45, y1 - 0.15, IRON_SLACKWIRE); box(m, f, u - 0.05, u + 0.05, o + 0.11, o + 0.14, y0 + 1.5, y0 + 1.72, gloss(0xe8e2c0));
}

const WHITE_LIFEBUOY = gloss(0xf1f2f0);
// A cork lifebuoy hung on a wall, r its radius: white with four red bands, a line looped round it.
export function lifebuoy(m, f, u, o, y, r) {
  const n = m.level > 2 ? 40 : 16, k = m.level > 2 ? 10 : 5, t = r * 0.21, c = r - t, RED = gloss(0xc03a22, 'red'), P = (i, j) => { const a = ((i % n) / n) * 6.28318, b = ((j % k) / k) * 6.28318, q = c + t * Math.cos(b); return f.at(u + Math.cos(a) * q, o + t * 0.75 * Math.sin(b), y + Math.sin(a) * q); };
  for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * 360, red = (a > 58 && a < 122) || (a > 238 && a < 302); for (let j = 0; j < k; j++) m.mesh.poly([P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], red ? RED : WHITE_LIFEBUOY); }
  if (m.level < 3) return; const line = gloss(0xe6dcc4); for (let s = 0; s < 4; s++) for (let i = 0; i < 6; i++) { const a = 0.785 + s * 1.5708 + (i / 6) * 1.5708, b = a + 0.2618, q = (i2) => r + 0.03 * Math.sin((i2 / 6) * 3.1416) + 0.005; m.mesh.bar(f.at(u + Math.cos(a) * q(i), o, y + Math.sin(a) * q(i)), f.at(u + Math.cos(b) * q(i + 1), o, y + Math.sin(b) * q(i + 1)), 0.008, line, 5); }
}

// A street lamp: a black iron post, its glass wider above, a hood and a ball.
export function streetLamp(m, f, u, o, y0) {
  const [x, , z] = f.at(u, o, 0), L = (rings, look = IRON_SLACKWIRE, sides = m.level > 2 ? 16 : 7) => m.mesh.lathe({ x, z, sides, rings, ...look }); L([[0.1, y0 - 0.1], [0.1, y0 + 0.9], [0.075, y0 + 0.96], [0.085, y0 + 1.0], [0.05, y0 + 1.06], [0.045, y0 + 4.5], [0.08, y0 + 4.53], [0.05, y0 + 4.6], [0.04, y0 + 4.85]]);
  if (m.level < 1) { m.box(f, u - 0.15, u + 0.15, o - 0.15, o + 0.15, y0 + 4.85, y0 + 5.5, IRON_SLACKWIRE); return; } m.mesh.bar(f.at(u - 0.28, o, y0 + 4.4), f.at(u + 0.28, o, y0 + 4.4), 0.016, IRON_SLACKWIRE, 6);
  const sq = (r, h) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [u + a * r, o + b * r, h]), ring = (r0, h0, r1, h1, look) => { const A = sq(r0, h0), E = sq(r1, h1); A.forEach((p, i) => { const j = (i + 1) % 4; m.flat(f, [p, A[j], E[j], E[i]], [(p[0] + A[j][0]) / 2 - u, (p[1] + A[j][1]) / 2 - o, r0 > r1 ? 0.1 : 0], look); }); }, y = y0 + 4.85;
  ring(0.06, y - 0.03, 0.12, y + 0.03, IRON_SLACKWIRE); ring(0.115, y + 0.03, 0.19, y + 0.47, gloss(0xc6cbca)); ring(0.24, y + 0.47, 0.13, y + 0.66, IRON_SLACKWIRE); ring(0.13, y + 0.66, 0.06, y + 0.74, IRON_SLACKWIRE); m.flat(f, sq(0.24, y + 0.47), [0, 0, -1], IRON_SLACKWIRE); if (m.level > 1) for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.mesh.bar(f.at(u + a * 0.12, o + b * 0.12, y + 0.02), f.at(u + a * 0.196, o + b * 0.196, y + 0.48), 0.012, IRON_SLACKWIRE, 5); L([[0.05, y + 0.73], [0.045, y + 0.79], [0.02, y + 0.82], [0.045, y + 0.88], [0.001, y + 0.95]], IRON_SLACKWIRE, 8);
}

const CABLE = of('render', 0xd9dad7);
// A thin cable along a wall through places [u, y].
export const wallCable = (m, f, pts, o = 0.035) => { if (m.level > 2) for (let i = 1; i < pts.length; i++) m.mesh.bar(f.at(pts[i - 1][0], o, pts[i - 1][1]), f.at(pts[i][0], o, pts[i][1]), 0.006, CABLE, 4); };

// A gutter under an eave; from further off a plain strip, and nothing from afar.
export const eaveGutter = (m, f, u0, u1, o, y, look) => { if (m.level > 2) gutter(m, f, u0, u1, o, y, look); else if (m.level > 0.5) m.box(f, u0, u1, o, o + 0.11, y - 0.06, y + 0.01, look, { under: true }); };

const WHITE_PIPERUN = gloss(0xeceeec);
// A pipe or pole through points [u, o, y].
export const pipeRun = (m, f, points, look = WHITE_PIPERUN, r = 0.034) => { if (m.level > 0.5) for (let i = 1; i < points.length; i++) m.mesh.bar(f.at(...points[i - 1]), f.at(...points[i]), r, look, m.level > 2 ? 10 : 4); };

const BLACK = gloss(0x1c1d1f, 'black');
// A rain pipe from a gutter at `ou` out from the wall, bent back to the wall at o and down to y0.
export const swanPipe = (m, f, u, o, y0, y1, ou, look = BLACK) => { if (m.level < 2) return; const k = m.level > 2 ? 10 : 5, bar = (a, b, r = 0.036) => m.mesh.bar(f.at(...a), f.at(...b), r, look, k); bar([u, ou, y1], [u, ou, y1 - 0.1]); bar([u, ou, y1 - 0.09], [u, o + 0.055, y1 - 0.28]); bar([u, o + 0.055, y1 - 0.27], [u, o + 0.055, y0]); if (m.level > 2) for (let y = y1 - 0.4; y > y0; y -= 1.4) bar([u, o + 0.055, y], [u, o + 0.055, y + 0.06], 0.046); };

const warped = (m, way) => ({ level: m.level, mesh: m.mesh, flat(f, pts, out, look) {
  const n = pts.length === 4 ? Math.ceil(Math.abs(pts[1][0] - pts[0][0]) / 1.2) : 1, on = (p, q, t) => p.map((v, i) => v + (q[i] - v) * t); // a long piece goes in lengths, or it would cut across the bend
  for (let i = 0; i < n; i++) m.flat(f, (n > 1 ? [on(pts[0], pts[1], i / n), on(pts[0], pts[1], (i + 1) / n), on(pts[3], pts[2], (i + 1) / n), on(pts[3], pts[2], i / n)] : pts).map(way), out, look);
} });
// A gutter, and its board if one is given, along an eave that is not level: at(u) its height.
export const bentGutter = (m, f, u0, u1, at, look, board, deep = 0.27) => { if (m.level < 1) return; const g = warped(m, ([u, o, y]) => [u, o, y + at(u)]); if (board) block(g, f, u0, u1, -0.02, 0.035, -0.03 - deep, -0.03, board, { c: 0.004 }); gutter(g, f, u0, u1, board ? 0.035 : 0.005, 0, look); };

// A gutter on the front (way 1) or the back (-1).
export function gutterEither(m, f, u0, u1, o, y, look, way = 1) { if (m.level > 2) { if (way > 0) gutter(m, f, u0, u1, o, y, look); else gutter(m, f.back(0, 0), -u1, -u0, -o, y, look); } else if (m.level > 1) m.box(f, u0, u1, way > 0 ? o : o - 0.11, way > 0 ? o + 0.11 : o, y - 0.07, y + 0.01, look, { under: true, back: true }); }

// A dish for the television with its middle at c [x, y, z], looking along n.
export function dishAt(m, c, n, look = gloss(0x4a4e52, 'grey')) { const l = Math.hypot(...n), d = n.map((v) => v / l), a = [d[2], 0, -d[0]], k = Math.hypot(...a), e = a.map((v) => v / k), g = [d[1] * e[2] - d[2] * e[1], d[2] * e[0] - d[0] * e[2], d[0] * e[1] - d[1] * e[0]], P = (r, t, h) => [0, 1, 2].map((i) => c[i] + (e[i] * Math.cos(t) + g[i] * Math.sin(t)) * r + d[i] * h); for (let j = 0; j < 3; j++) for (let i = 0; i < 16; i++) { const t0 = (i / 16) * Math.PI * 2, t1 = ((i + 1) / 16) * Math.PI * 2, r0 = j * 0.1, r1 = r0 + 0.1, h = (r) => r * r * 0.9, q = [P(r0, t0, h(r0)), P(r1, t0, h(r1)), P(r1, t1, h(r1)), ...(j ? [P(r0, t1, h(r0))] : [])]; m.mesh.poly(q, look); m.mesh.poly([...q].reverse(), look); } m.mesh.bar(P(0.28, 0, 0.07), P(0, 0, 0.3), 0.008, look, 4); }

const BLACK_WALLDISH = gloss(0x24262a, 'black');
// A dish for the television on a wall: u, o where its bracket stands, y its middle, r its half width, turned `way` along the wall; rim: a look for its edge, where it hangs on a wall as white as itself.
export function wallDish(m, f, u, o, y, look, r = 0.34, way = 0.4, rim) {
  const [x, , z] = f.at(u, o + 0.3, 0), d = [f.n[0] + f.t[0] * way, 0.25, f.n[1] + f.t[1] * way], l = Math.hypot(...d), n = d.map((v) => v / l), h = Math.hypot(n[0], n[2]), s = [-n[2] / h, 0, n[0] / h], t = [s[1] * n[2] - s[2] * n[1], s[2] * n[0] - s[0] * n[2], s[0] * n[1] - s[1] * n[0]], N = m.level > 2 ? 20 : 8, ring = (q, k) => Array.from({ length: N }, (_, i) => { const c = Math.cos((i / N) * 6.2832) * q, e = Math.sin((i / N) * 6.2832) * q; return [x + s[0] * c + t[0] * e + n[0] * k, y + t[1] * e + n[1] * k, z + s[2] * c + t[2] * e + n[2] * k]; });
  if (rim && m.level > 1) { const E = ring(r * 1.01, 0.07); E.forEach((p, i) => m.mesh.bar(p, E[(i + 1) % N], 0.012, rim, 4)); }
  const A = ring(r, 0.07), B = ring(r * 0.55, 0.01), C = [x, y, z]; for (let i = 0; i < N; i++) { const j = (i + 1) % N; for (const q of [[A[i], A[j], B[j], B[i]], [B[i], B[j], A[j], A[i]], [B[i], B[j], C], [C, B[j], B[i]]]) m.mesh.poly(q, look); } m.mesh.bar(f.at(u, o, y - 0.05), C, 0.025, BLACK_WALLDISH, 5); const tip = C.map((v, k) => v + n[k] * r * 1.1 - t[k] * 0.1); m.mesh.bar(C.map((v, k) => v - t[k] * r), tip, 0.01, BLACK_WALLDISH, 4); m.mesh.bar(tip, tip.map((v, k) => v - n[k] * 0.09), 0.03, look, 6);
}

// A gas lantern of the old pattern: four panes wider at the top, a black hood with a ball on it, on a bar out from the wall at u with a stay under it. size: under 1 for a smaller one, its arm still `o` long.
export function bracketLantern(m, f, u, o, y, size = 1) {
  if (size !== 1) { const p = m.mesh.position, from = p.length, [x, , z] = f.at(u, 0, 0), C = [x, y, z]; bracketLantern(m, f, u, o / size, y); for (let i = from; i < p.length; i++) p[i] = C[(i - from) % 3] + (p[i] - C[(i - from) % 3]) * size; return; }
  const bar = (a, b, r, n = 6) => m.mesh.bar(f.at(...a), f.at(...b), r, BLACK, n), sq = (r, h) => [[u - r, o - r, h], [u + r, o - r, h], [u + r, o + r, h], [u - r, o + r, h]], ring = (r0, h0, r1, h1, look) => { const A = sq(r0, h0), B = sq(r1, h1); A.forEach((p, i) => { const j = (i + 1) % 4; m.flat(f, [p, A[j], B[j], B[i]], [(p[0] + A[j][0]) / 2 - u, (p[1] + A[j][1]) / 2 - o, r0 > r1 ? 0.25 : -0.1], look); }); };
  bar([u, 0, y], [u, o, y], 0.02); bar([u, 0, y - 0.3], [u, o * 0.55, y - 0.01], 0.013); block(m, f, u - 0.04, u + 0.04, 0, 0.03, y - 0.38, y + 0.117, BLACK); bar([u, o, y - 0.04], [u, o, y + 0.094], 0.028, 8);
  const glass = gloss(0xb9c0c2); ring(0.05, y + 0.094, 0.11, y + 0.152, BLACK); ring(0.11, y + 0.152, 0.175, y + 0.643, glass); ring(0.21, y + 0.643, 0.12, y + 0.819, BLACK); ring(0.12, y + 0.819, 0.05, y + 0.983, BLACK); m.flat(f, sq(0.21, y + 0.643), [0, 0, -1], BLACK);
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) bar([u + a * 0.11, o + b * 0.11, y + 0.152], [u + a * 0.178, o + b * 0.178, y + 0.655], 0.011, 5); const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: 10, rings: [[0.05, y + 0.983], [0.055, y + 1.018], [0.02, y + 1.053], [0.032, y + 1.1], [0.001, y + 1.17]], ...BLACK });
}

const BLACK_HANGINGSIGN = paint(0x17181a);
const IRON_HANGINGSIGN = paint(0x25272a);
// A sign hung out from the wall on an iron bracket, its two faces along the street.
export function hangingSign(m, f, u, o0, o1, y0, y1, bands) {
  m.box(f, u - 0.04, u + 0.04, o0, o1, y0, y1, BLACK_HANGINGSIGN, { under: true, back: true });
  if (m.level > 1) { let y = y0 + 0.07; const high = y1 - y0 - 0.14; for (const [share, look] of bands) { m.box(f, u - 0.05, u + 0.05, o0 + 0.07, o1 - 0.07, y, y + high * share, look); y += high * share; } }
  m.mesh.bar(f.at(u, 0, y1 + 0.08), f.at(u, o1, y1 + 0.08), 0.02, IRON_HANGINGSIGN, 5); m.mesh.bar(f.at(u, 0, y1 + 0.5), f.at(u, o1 * 0.75, y1 + 0.08), 0.015, IRON_HANGINGSIGN, 4);
}

const flowers = (m, f, u, o, y, size, kind = 'mesem') => { const [x, , z] = f.at(u, o, 0); plant(m.mesh, [[kind, x, z, y, size, 0]], m.level); };
// A basket of flowers hanging from an iron arm.
export function hangingBasket(m, f, u, y) { // hanging from an iron arm
  if (m.level < 2) return;
  m.mesh.bar(f.at(u, 0, y + 0.55), f.at(u, 0.6, y + 0.55), 0.018, IRON_HANGINGSIGN, 4); m.mesh.bar(f.at(u, 0, y + 0.1), f.at(u, 0.5, y + 0.53), 0.014, IRON_HANGINGSIGN, 4); m.mesh.bar(f.at(u, 0.55, y + 0.05), f.at(u, 0.55, y + 0.55), 0.008, IRON_HANGINGSIGN, 3);
  flowers(m, f, u, 0.5, y - 0.12, 0.75); flowers(m, f, u + 0.08, 0.56, y - 0.3, 0.55, 'bush');
}

const POT = paint(0xa55a3a);
// A trough of flowers on a sill.
export const windowTrough = (m, f, u0, u1, y, kind) => { m.box(f, u0, u1, 0.02, 0.24, y, y + 0.17, POT, { under: true }); if (m.level > 1) for (let u = u0 + 0.15; u < u1; u += 0.3) flowers(m, f, u, 0.13, y + 0.12, 0.34, kind); };

const LIME = of('render', 0xdcd9d0);
// Small pennants on a string under an eave, faded by the sun.
export function bunting(m, f, u0, u1, o, y, seed) { if (m.level < 2) return; const looks = [0xd8cfc4, 0xc99a96, 0x8fa3b5, 0xd9d3b4, 0x9db09a, 0xe2ddd6, 0xa57f8d].map((h) => of('render', h)), n = Math.round((u1 - u0) / 0.24), sag = (t) => -0.05 * Math.sin(((t * 4) % 1) * 3.1416), cloth = clothOn(m.mesh); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, u = u0 + (u1 - u0) * t, h = y + sag(t), w = (chance(i + seed) - 0.5) * 0.1, look = looks[Math.floor(chance(i * 3.3 + seed) * 7)]; const tri = [[-0.075, 0], [0.075, 0], [w, 0.27]].map(([a, d]) => cloth.hung(f.at(u + a, o, h - d), f.n, u + a, d)); for (const q of [tri, [...tri].reverse()]) m.mesh.poly(q, look); if (m.level > 2) m.mesh.bar(f.at(u - (u1 - u0) / n / 2, o, y + sag(i / n)), f.at(u + (u1 - u0) / n / 2, o, y + sag((i + 1) / n - 1e-6)), 0.004, LIME, 3); } cloth.done(); }

const IRON_LAMPPOST = gloss(0x1a1b1d, 'black');
// A black iron street lamp (P304): a fluted foot, a slim shaft, a four-sided lantern. high: to the lantern's foot (a taller one: P1573).
export function lampPost(m, f, u, o, y, { high = 4.35 } = {}) {
  const near = m.level > 2, fine = m.level > 1, [x, , z] = f.at(u, o, 0), T = y + high, up = high - 4.35, lathe = (rings, look = IRON_LAMPPOST, sides = near ? 12 : 6) => m.mesh.lathe({ x, z, sides, rings: rings.map(([r, h]) => [r, y + h]), ...look }); if (!fine) { m.mesh.bar([x, y, z], [x, T + 0.6, z], 0.06, IRON_LAMPPOST, 4); return; }
  lathe([[0.17, -0.2], [0.17, 0.12], [0.12, 0.2], [0.1, 0.75], [0.13, 0.82], [0.13, 0.88], [0.06, 1.0], [0.05, 3.1 + up], [0.07, 3.14 + up], [0.07, 3.2 + up], [0.04, 3.28 + up], [0.035, 4.2 + up], [0.07, 4.3 + up], [0.03, 4.36 + up]]); m.mesh.bar(f.at(u - 0.25, o, y + 3.5 + up * 1.4), f.at(u + 0.25, o, y + 3.5 + up * 1.4), 0.014, IRON_LAMPPOST, 5);
  const q = (a, h, b, k, look, s = 1) => { for (const [p, r] of [[[-1, 1], [1, 1]], [[1, 1], [1, -1]], [[1, -1], [-1, -1]], [[-1, -1], [-1, 1]]]) m.flat(f, [[u + p[0] * a, o + p[1] * a, h], [u + r[0] * a, o + r[1] * a, h], [u + r[0] * b, o + r[1] * b, k], [u + p[0] * b, o + p[1] * b, k]], [p[0] + r[0], p[1] + r[1], s], look); };
  q(0.11, T, 0.19, T + 0.5, gloss(0xc9c9bd), -0.2); q(0.24, T + 0.5, 0.06, T + 0.72, IRON_LAMPPOST); q(0.06, T + 0.72, 0.05, T + 0.8, IRON_LAMPPOST); m.box(f, u - 0.24, u + 0.24, o - 0.24, o + 0.24, T + 0.47, T + 0.5, IRON_LAMPPOST, { under: true, back: true }); if (near) for (const a of [-1, 1]) for (const b of [-1, 1]) m.mesh.bar(f.at(u + a * 0.11, o + b * 0.11, T), f.at(u + a * 0.19, o + b * 0.19, T + 0.5), 0.011, IRON_LAMPPOST, 4);
}

// A ring as thick as a lifebuoy, standing against a wall: its middle at u, y, o; `lean`: how far its head goes back for each metre up; look: its colour by where round it.
export function hoop(m, f, u, y, o, R, r, look, lean = 0) {
  const n = m.level > 2 ? 28 : 12, k = m.level > 2 ? 9 : 5, P = (i, j) => { const a = (i / n) * 6.2832, b = (j / k) * 6.2832, q = R + r * Math.cos(b), h = q * Math.sin(a); return f.at(u + q * Math.cos(a), o + r * 0.85 * Math.sin(b) - (h + R) * lean, y + h); };
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) m.mesh.poly([P(i, j), P(i, j + 1), P(i + 1, j + 1), P(i + 1, j)].reverse(), look((i + 0.5) / n, i * 7 + j));
}

// A flat round lamp on a wall, pale.
export const discLamp = (m, f, u, y, o = 0, { size: k = 1, look = of('render', 0x8c8880) } = {}) => { const [x, , z] = f.at(u, o + 0.05 * k, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[0.02, -0.13], [0.08, -0.11], [0.09, 0], [0.08, 0.11], [0.02, 0.13]].map(([r, h]) => [r * k, y + h * k]), ...look }); };

// A bollard light: a squat post with a hooded lamp in its face.
export function bollardLight(m, f, u, o, y) { post(m, f, u - 0.13, u + 0.13, o - 0.13, o + 0.13, y - 0.3, y + 0.75, 0x86817a); roundLamp(m, f, u, y + 0.58, o + 0.1); }

// A stone cross, its arms flaring: on a foot, its face in g, at u.
export function stoneCross(m, g, u, o, y, { foot, neck, arms, top, wide, thick = 0.13 }, look) {
  const h = thick / 2, near = m.level > 1, face = (pts) => { for (const s of [1, -1]) m.flat(g, pts.map(([a, b]) => [u + a, o + s * h, y + b]), [0, s, 0], look); for (let i = 0; i < pts.length; i++) { const [a, b] = pts[i], [c, d] = pts[(i + 1) % pts.length]; m.flat(g, [[u + a, o - h, y + b], [u + c, o - h, y + d], [u + c, o + h, y + d], [u + a, o + h, y + b]], [d - b, 0, a - c], look); } };
  const q = 0.045, e = 0.075; face([[-foot / 2, 0], [foot / 2, 0], [q, neck], [-q, neck]]); face([[-q * 1.25, neck], [q * 1.25, neck], [q, arms], [e, top], [-e, top], [-q, arms]]);
  for (const s of [-1, 1]) face([[s * q * 0.5, arms - q], [s * wide / 2, arms - e], [s * wide / 2, arms + e], [s * q * 0.5, arms + q]].slice(0, near ? 4 : 4));
}

const BUFF_POST = gloss(0x7b7468, 'grey'), DRUM_GLASS = gloss(0xe9e6d8);
// A plain street lamp of the 1960s (the Strand, P80): a slim straight post and on its tip a shallow lit drum under a flat round hood. high: to the hood.
export function promenadeLamp(m, f, u, o, y, { high = 4.9, post = BUFF_POST, hood = BUFF_POST } = {}) {
  const T = y + high, [x, , z] = f.at(u, o, 0), sides = m.level > 2 ? 14 : 7; if (m.level < 2) { m.mesh.bar([x, y - 0.1, z], [x, T - 0.25, z], 0.06, post, 4); m.box(f, u - 0.2, u + 0.2, o - 0.2, o + 0.2, T - 0.25, T, DRUM_GLASS, { under: true, back: true }); return; }
  const turn = (rings, look) => m.mesh.lathe({ x, z, sides, rings, ...look }); turn([[0.075, y - 0.2], [0.075, y + 1.1], [0.05, y + 1.2], [0.04, T - 0.3], [0.1, T - 0.27], [0.1, T - 0.24]], post); turn([[0.14, T - 0.25], [0.2, T - 0.07], [0.2, T - 0.05]], DRUM_GLASS); turn([[0.2, T - 0.06], [0.25, T - 0.05], [0.24, T - 0.01], [0.05, T + 0.05], [0.001, T + 0.055]], hood);
}

const LAMPPOST = gloss(0x6d7276, 'grey');
const LAMPHEAD = gloss(0x3b4044, 'black');
// A modern street lamp at u, o on ground at y: a grey steel post, thick for its first metre and a half, and a flat dark head tipped up over the road (P1190, P1606). high: to its head; band: a painted ring at this height, in `ring`.
export function steelStreetLamp(m, f, u, o, y, { high = 6.15, band, ring = gloss(0xc9b640), post = LAMPPOST, head = LAMPHEAD } = {}) {
  const near = m.level > 2, T = y + high, [x, , z] = f.at(u, o, 0); if (m.level < 2) { m.box(f, u - 0.05, u + 0.05, o - 0.05, o + 0.05, y - 0.2, T, post, { back: true }); m.box(f, u - 0.15, u + 0.15, o - 0.05, o + 0.6, T - 0.05, T + 0.06, head, { under: true, back: true }); return; }
  const turn = (rings, look) => m.mesh.lathe({ x, z, sides: near ? 16 : 8, rings, ...look }); turn([[0.085, y - 0.3], [0.085, y + 1.35], [0.055, y + 1.48], [0.05, T - 2], [0.042, T - 1.9], [0.036, T - 0.02], [0.001, T]], post); if (band) turn([[0.059, band], [0.059, band + 0.26]], ring);
  const half = [[-0.04, -0.1, 0], [0.1, -0.06, 0.02], [0.16, 0.1, 0.05], [0.14, 0.52, 0.13], [0, 0.6, 0.15]], all = [...half, ...half.slice(1, -1).reverse().map(([a, b, h]) => [-a, b, h])], at = (k, h) => all.map(([a, b, c]) => [u + a * k, o + b, T - 0.1 + c + h]), lo = at(1, 0), hi = at(0.8, 0.085);
  m.flat(f, lo, [0, 0, -1], head); m.flat(f, hi, [0, 0, 1], post); lo.forEach((p, i) => { const j = (i + 1) % lo.length; m.flat(f, [p, lo[j], hi[j], hi[i]], [(p[0] + lo[j][0]) / 2 - u, (p[1] + lo[j][1]) / 2 - o - 0.3, 0], post); });
}

// A lifebuoy in its red housing on a wall, or on a post's board, standing out from o: two shells with their corners rounded, and white arcs where the ring's shape stands in the lid. u, y: its middle
export function buoyBox(m, f, u, o, y, { w = 0.72, h = 0.8, deep = 0.2, look = gloss(0xc8201c) } = {}) {
  if (m.level < 1) return; if (m.level < 2) { m.box(f, u - w / 2, u + w / 2, o, o + deep, y - h / 2, y + h / 2, look, { under: true }); return; }
  const near = m.level > 2, c = 0.14, N = near ? 5 : 2, ring = (g, d) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].flatMap(([s, t], k) => Array.from({ length: N + 1 }, (_, i) => { const a = (k + i / N) * 1.5708; return [u + s * (w / 2 - c) + Math.cos(a) * (c - g), o + d, y + t * (h / 2 - c) + Math.sin(a) * (c - g)]; }));
  const lines = [[0.02, 0], [0, 0.02], [0, deep * 0.46], [0.02, deep * 0.49], [0.02, deep * 0.53], [0, deep * 0.56], [0, deep * 0.9], [0.035, deep]].map(([g, d]) => ring(g, d));
  for (let j = 1; j < lines.length; j++) lines[0].forEach((_, i) => { const k = (i + 1) % lines[0].length, mid = lines[j][i]; m.flat(f, [lines[j - 1][i], lines[j - 1][k], lines[j][k], lines[j][i]], [mid[0] - u, j === 7 ? 0.5 : 0, mid[2] - y], look); }); m.flat(f, lines.at(-1), [0, 1, 0], look);
  if (near) { const W = gloss(0xf0efec); for (const s of [1, -1]) for (let i = 0; i < 8; i++) { const a = (k) => s * (0.55 + (k / 8) * 2.04), P = (k, r) => [u + Math.cos(a(k)) * r * 0.9, o + deep + 0.003, y + Math.sin(a(k)) * r]; m.flat(f, [P(i, 0.17), P(i + 1, 0.17), P(i + 1, 0.3), P(i, 0.3)], [0, 1, 0], W); } block(m, f, u + w / 2 - 0.1, u + w / 2 - 0.05, o + deep - 0.01, o + deep + 0.015, y - 0.05, y + 0.03, PAINTS.black); }
}

// The brown stain iron leaves down a wall, widest at its head. Only close to.
export const rustRun = (m, f, u, y0, y1, w = 0.09, look = of('concrete', 0x6b4128)) => { if (m.level > 1) m.flat(f, [[u - w / 2, 0.024, y1], [u + w / 2, 0.024, y1], [u + w / 5, 0.024, y0], [u - w / 5, 0.024, y0]], [0, 1, 0], look); };

const IRON_WHEEL = gloss(0x3a332c, 'black', 190);
// An old iron wheel leaning on a wall, its foot at u, o: a rim on thin spokes about a hub. lean: how far its foot stands out from under its head.
export function ironWheel(m, f, u, o, y, r = 0.4, { spokes = 6, lean = 0.12, turn = 0, look = IRON_WHEEL } = {}) {
  if (m.level < 2) return; const near = m.level > 2, n = near ? 24 : 10, at = (a, k) => { const h = r + Math.sin(a) * k; return f.at(u + Math.cos(a) * k, o - (lean * h) / (2 * r), y + h); }, bar = (p, q, w, s) => m.mesh.bar(p, q, w, look, s);
  for (let i = 0; i < n; i++) bar(at((i / n) * 6.2832, r), at(((i + 1) / n) * 6.2832, r), 0.011, near ? 5 : 3);
  for (let i = 0; i < spokes; i++) { const a = turn + (i / spokes) * 6.2832; bar(at(a, 0.03), at(a, r), 0.007, 3); } if (near) bar(f.at(u, o - lean / 2 - 0.04, y + r), f.at(u, o - lean / 2 + 0.05, y + r), 0.035, 8);
}

const STEEL_FLUE = gloss(0x8f979e, 'grey', 70), SOOT = gloss(0x2c2e31, 'black');
// A flue of bright steel through a roof: a cone where it leaves the slates at height y, the pipe, a collar and a dark lid at `top`.
export function steelFlue(m, f, u, o, y, top, r = 0.085) {
  if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), sides = m.level > 2 ? 16 : 6, turned = (rings, look) => m.mesh.lathe({ x, z, sides, rings, ...look });
  turned([[r * 2.1, y - 0.22], [r * 2, y - 0.06], [r * 1.15, y + 0.14], [r, y + 0.16], [r, top - 0.1]], STEEL_FLUE); if (m.level > 1) turned([[r, top - 0.11], [r * 1.5, top - 0.1], [r * 1.5, top - 0.06], [r * 0.9, top - 0.05], [r * 0.9, top - 0.01], [r * 1.7, top], [0.01, top + 0.03]], SOOT);
}

const BRIGHT_STEEL = gloss(0xa4a8aa, 'grey', 90);
// A tall flue of bright steel standing free above an eave, in jointed lengths under a black two-tiered cowl, held by two thin rods from a collar down to the tips of bars that stand out under the eave (the clubhouse at New Grimsby, P1310). y, top: where it leaves the slates, and the cowl's head; rings: heights of its joints, the middle one the collar; stays: the bars' tips, [u, o, y], each bar running `back` metres in along u.
export function stayedFlue(m, f, u, o, y, top, { r = 0.13, rings = [], stays = [], back = 0.9, look = BRIGHT_STEEL } = {}) {
  const [x, , z] = f.at(u, o, 0), sides = m.level > 2 ? 18 : 6, turned = (l, how) => m.mesh.lathe({ x, z, sides, rings: l, ...how }); turned([[r, y - 0.1], [r, top - 0.2]], look); turned(m.level > 1 ? [[r, top - 0.22], [r * 1.66, top - 0.2], [r * 1.72, top - 0.16], [r * 1.1, top - 0.14], [r * 1.1, top - 0.1], [r * 1.72, top - 0.09], [r * 1.6, top - 0.03], [0.01, top]] : [[r * 1.6, top - 0.2], [r * 1.6, top - 0.02], [0.01, top]], SOOT); if (m.level < 2) return;
  for (const h of rings) turned([[r, h - 0.03], [r + 0.012, h - 0.02], [r + 0.012, h + 0.02], [r, h + 0.03]], look); if (!stays.length) return; const way = Math.sign(stays[0][0] - u) || 1, eye = f.at(u + way * (r + 0.07), o, rings[1] ?? top - 1.5); m.mesh.bar(f.at(u + way * r * 0.9, o, rings[1] ?? top - 1.5), eye, 0.016, SOOT, 5);
  for (const [a, b, h] of stays) { const tip = f.at(a, b, h); m.mesh.bar(eye, tip, 0.009, look, 4); m.mesh.bar(tip, f.at(a - way * back, b, h), 0.016, look, 5); }
}

const NESTWOOD = of('concrete', 0x8c8a82);
const NESTHOLE = of('concrete', 0x15130f);
// A long nest box for sparrows up on a wall at o, from u0 to u1: weathered boards, a lid that stands out, `n` round holes in a row under it (P1477).
export function nestBox(m, f, u0, u1, y0, y1, { o = 0, out = 0.17, n = 5, look = NESTWOOD } = {}) {
  if (m.level < 1) return; m.box(f, u0, u1, o, o + out, y0, y1 - 0.02, look, { under: true }); if (m.level < 2) return;
  m.box(f, u0 - 0.03, u1 + 0.03, o, o + out + 0.04, y1 - 0.02, y1 + 0.012, look, { under: true });
  for (let i = 0; i < n; i++) { const u = u0 + ((u1 - u0) * (i + 0.5)) / n, y = y1 - 0.07; m.flat(f, Array.from({ length: 10 }, (_, k) => [u + 0.022 * Math.cos(k * 0.6283), o + out + 0.003, y + 0.022 * Math.sin(k * 0.6283)]), [0, 1, 0], NESTHOLE); }
}

// A printed picture on a board, u0 to u1 and y0 to y1, standing o out from a wall: each of `layers`, [hex, height at the left, in the middle, at the right], is a field of colour from that line (shares of the height) down to the
// foot, the later over the earlier, so that sky, hills and sea come out of three or four of them. bits: [hex, u, y, w, h], small things on it, all shares. back: the board's own colour, for its edge.
export function picturePanel(m, f, { u0, u1, y0, y1, o = 0, layers, bits = [], back = 0xe8e8e4 }) {
  if (m.level < 1) return; const W = u1 - u0, H = y1 - y0, n = m.level > 2 ? 10 : 4, U = (s) => u0 + W * s, Y = (s) => y0 + H * Math.min(1, Math.max(0, s)), T = o + 0.022, all = layers.map((l) => lin(l[0])), mean = { ...gloss(0), color: [0, 1, 2].map((i) => (all.reduce((s, c) => s + c[i], 0) / all.length) * 0.85) };
  if (m.level < 2) { m.flat(f, [[u0, T, y0], [u1, T, y0], [u1, T, y1], [u0, T, y1]], [0, 1, 0], mean); return; }
  for (const [a, b, n2] of [[[u0, y0], [u1, y0], [0, 0, -1]], [[u1, y0], [u1, y1], [1, 0, 0]], [[u1, y1], [u0, y1], [0, 0, 1]], [[u0, y1], [u0, y0], [-1, 0, 0]]]) m.flat(f, [[a[0], o, a[1]], [b[0], o, b[1]], [b[0], T, b[1]], [a[0], T, a[1]]], n2, gloss(back));
  const line = ([, a, b, c], s) => Math.min(1, Math.max(0, a * (1 - s) * (1 - 2 * s) + b * 4 * s * (1 - s) + c * s * (2 * s - 1))), over = (k, s) => Math.max(0, ...layers.slice(k + 1).map((l) => line(l, s)));
  layers.forEach((l, k) => { const look = gloss(l[0]); for (let i = 0; i < n; i++) { const p = i / n, q = (i + 1) / n, a = line(l, p), b = line(l, q), c = Math.min(a, over(k, p)), e = Math.min(b, over(k, q)); if (a - c < 1e-3 && b - e < 1e-3) continue; m.flat(f, [[U(p), T, Y(c)], [U(q), T, Y(e)], [U(q), T, Y(b)], [U(p), T, Y(a)]], [0, 1, 0], look); } });
  if (m.level > 2) for (const [hex, u, y, w, h] of bits) m.flat(f, [[U(u), T + 0.01, Y(y)], [U(u + w), T + 0.01, Y(y)], [U(u + w), T + 0.01, Y(y + h)], [U(u), T + 0.01, Y(y + h)]], [0, 1, 0], gloss(hex));
}

// Words painted on old planks, one over another on a wall, no two the same length (P1573, P1574). planks: [colour, name of its lettering or null, colour of its words] from the top down.
export function wordBoards(m, f, { u0, u1, y0, y1, o = 0, planks, seed = 1 }) {
  const n = planks.length, h = (y1 - y0) / n; if (m.level < 2) { if (m.level > 0.5) m.flat(f, [[u0, o + 0.02, y0], [u1, o + 0.02, y0], [u1, o + 0.02, y1], [u0, o + 0.02, y1]], [0, 1, 0], of('boards', 0x8b9490)); return; }
  planks.forEach(([look, name, ink = 0x2c3336], i) => { const y = y1 - i * h, a = u0 + 0.045 * chance(seed + i * 2.3), b = u1 - 0.045 * chance(seed + i * 4.1), t = (chance(seed + i * 7.7) - 0.5) * 0.012; block(m, f, a, b, o + 0.005, o + 0.03 + 0.012 * chance(seed + i), y - h * 0.94, y - h * 0.04, of('boards', look), { c: 0.004, way: ([u, d, v]) => [u, d, v + ((u - a) / (b - a) - 0.5) * t] }); if (name) lettering(m, f, name, { mid: (a + b) / 2, o: o + 0.045, y: y - h * 0.76, high: h * 0.5, wide: (b - a) * 0.84, look: gloss(ink) }); });
}

const NET_CLOTH = of('render', 0x9fb0bb);
const NET_TWINE = of('render', 0x7f93a1);
// A fishing net hung along a wall for show: its top edge looped from hook to hook, its folds hanging to a ragged foot (P1573). `cloth`: how it looks where the mesh is too fine to tell.
export function hungNet(m, f, { u0, u1, o = 0.03, y0, y1, hooks = 3, sag = 0.18, cloth = NET_CLOTH, twine = NET_TWINE, seed = 1 }) {
  if (m.level < 2) { if (m.level > 0.5) m.flat(f, [[u0, o, y0], [u1, o, y0], [u1, o, y1 - sag], [u0, o, y1 - sag]], [0, 1, 0], cloth); return; }
  const near = m.level > 2, n = near ? 28 : 8, top = (t) => { const k = (t * (hooks - 1)) % 1; return y1 - sag * 4 * k * (1 - k); }, foot = (t) => y0 + 0.1 * Math.sin(t * 9 + seed), at = (t, k, d = 0) => [u0 + (u1 - u0) * t, o + 0.05 * k * (0.5 + 0.5 * Math.sin(t * 34 + k * 2 + seed)) + d, foot(t) + (top(t) - foot(t)) * (1 - k)], row = near ? 4 : 1;
  for (let i = 0; i < n; i++) for (let j = 0; j < row; j++) { const a = i / n, b = (i + 1) / n, k = j / row, l = (j + 1) / row, tone = 0.92 + 0.12 * Math.sin(a * 34 + k * 2 + seed + 1.2); m.flat(f, [at(a, l), at(b, l), at(b, k), at(a, k)], [0, 1, 0], { ...cloth, color: cloth.color.map((v) => v * tone) }); }
  if (near) for (let i = -6; i < 26; i++) for (const s of [1, -1]) { const p = []; for (let j = 0; j <= 6; j++) { const t = (i + s * j * 1.15 + (s < 0 ? 6 : 0)) / 25; if (t >= 0 && t <= 1) p.push(f.at(...at(t, j / 6, 0.006))); } for (let j = 1; j < p.length; j++) m.mesh.bar(p[j - 1], p[j], 0.0035, twine, 3); }
  for (let i = 0; i < (near ? n : 6); i++) { const k = near ? n : 6; m.mesh.bar(f.at(...at(i / k, 0, 0.01)), f.at(...at((i + 1) / k, 0, 0.01)), 0.012, twine, 4); }
}

// A water or hydrant marker: a stub of concrete post with an enamel plate at its head (P1573, P1564). plate: its colour.
export function markerPost(m, f, u, o, y, { plate = 0xe0b322, high = 0.72 } = {}) { if (m.level < 1) return; m.box(f, u - 0.06, u + 0.06, o - 0.05, o + 0.05, y - 0.2, y + high - 0.1, of('concrete', 0x8d8a83), { back: true }); m.box(f, u - 0.13, u + 0.13, o + 0.05, o + 0.075, y + high - 0.3, y + high + 0.02, gloss(plate), { back: true, under: true }); if (m.level > 2) m.box(f, u - 0.07, u + 0.07, o + 0.075, o + 0.078, y + high - 0.17, y + high - 0.13, gloss(0x24262a, 'black')); }

// A glazed notice case on a wall, black framed, with paper and cork behind its glass (P246, P1171). papers: [from, to, colour], shares of its width.
export function noticeCase(m, f, { u0, u1, y0, y1, deep = 0.09, look = gloss(0x1b1c1d, 'black'), papers = [[0.06, 0.5, 0xd9dcd6], [0.54, 0.94, 0x9fb0c0]], w = 0.055, back = 0x6d6a5e }) {
  if (m.level < 1) return; m.box(f, u0, u1, 0, deep * 0.6, y0, y1, look, { under: true }); if (m.level < 2) { m.flat(f, [[u0 + w, deep * 0.62, y0 + w], [u1 - w, deep * 0.62, y0 + w], [u1 - w, deep * 0.62, y1 - w], [u0 + w, deep * 0.62, y1 - w]], [0, 1, 0], of('render', 0xa9b2b4)); return; }
  for (const r of [[u0, u1, y0, y0 + w], [u0, u1, y1 - w, y1], [u0, u0 + w, y0 + w, y1 - w], [u1 - w, u1, y0 + w, y1 - w]]) m.box(f, r[0], r[1], 0, deep, r[2], r[3], look, { under: true });
  const W = u1 - u0 - 2 * w, o = deep * 0.62 + 0.003, q = (a, b, c, d, z, k) => m.flat(f, [[a, z, c], [b, z, c], [b, z, d], [a, z, d]], [0, 1, 0], k); q(u0 + w, u1 - w, y0 + w, y1 - w, o, of('render', back)); papers.forEach(([a, b, c, d, e], i) => q(u0 + w + W * a, u0 + w + W * b, d === undefined ? y0 + w + 0.02 + 0.03 * (i % 2) : y0 + w + (y1 - y0 - 2 * w) * d, e === undefined ? y1 - w - 0.02 : y0 + w + (y1 - y0 - 2 * w) * e, o + 0.003, gloss(c)));
}

// A small wooden barrel standing on a bar, two hoops' worth of ridges round it, as a pub hangs out over the street (the Atlantic, P230): its foot at [u, o, y].
export function signBarrel(m, f, u, o, y, { high = 0.36, r = 0.15, look = gloss(0xc98d3c), hoop = gloss(0xa56f2c) } = {}) {
  if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), at = (rings, k) => m.mesh.lathe({ x, z, sides: m.level > 2 ? 18 : 8, rings: rings.map(([a, b]) => [a * r, y + b * high]), ...k });
  at([[0.01, 0], [0.84, 0], [0.97, 0.25], [1, 0.5], [0.97, 0.75], [0.84, 1], [0.01, 1]], look); if (m.level > 1) for (const [b, a] of [[0.06, 0.9], [0.26, 1], [0.66, 1], [0.86, 0.95]]) at([[a - 0.06, b - 0.01], [a + 0.05, b], [a + 0.05, b + 0.09], [a - 0.06, b + 0.1]], hoop);
}

// A dark plastic water butt on the ground or a plinth at y (P1117): ribs round it, a lid, a tap towards +o.
export function waterButt(m, f, u, o, y, { high = 1.25, r = 0.33, look = gloss(0x1d2422, 'black') } = {}) {
  const [x, , z] = f.at(u, o, 0), near = m.level > 2, n = near ? 7 : 0, rings = [[r * 0.84, y]]; if (m.level < 1) return; for (let i = 0; i <= n; i++) { const t = (i + 0.5) / (n + 1), q = r * (0.86 + 0.17 * Math.sin(Math.min(1, t * 1.15) * 2.6)), h = y + high * 0.94 * t; rings.push([q - 0.012, h - 0.03], [q, h - 0.02], [q, h + 0.02], [q - 0.012, h + 0.03]); } rings.push([r * 0.86, y + high * 0.95], [r * 0.9, y + high * 0.95], [r * 0.9, y + high * 0.98], [r * 0.5, y + high], [0.001, y + high]);
  m.mesh.lathe({ x, z, sides: near ? 22 : 8, rings, ...look }); if (near) m.mesh.bar(f.at(u, o + r * 0.8, y + 0.14), f.at(u, o + r + 0.06, y + 0.14), 0.018, look, 6);
}

// A glazed case for notices or a menu on a wall at o: `leaves` doors side by side in painted frames, sheets of paper pinned behind the glass. look: its paint; sheets: colours of the paper.
export function leafedNoticeCase(m, f, u0, u1, y0, y1, { leaves = 1, o = 0, look = gloss(0x5b2a20, 'brown'), sheets = [0xe9e7de, 0xdfe3e2, 0xf0eadb], back = 0xa9a79f, deep = 0.09, seed = 1 } = {}) {
  if (m.level < 1) return; m.box(f, u0, u1, o, o + deep, y0, y1, look, { under: true }); if (m.level < 2) return; const w = (u1 - u0) / leaves, k = 0.05;
  for (let i = 0; i < leaves; i++) {
    const a = u0 + w * i + k, b = u0 + w * (i + 1) - k; m.flat(f, [[a, o + deep + 0.002, y0 + k], [b, o + deep + 0.002, y0 + k], [b, o + deep + 0.002, y1 - k], [a, o + deep + 0.002, y1 - k]], [0, 1, 0], gloss(back, 'grey'));
    for (const [p, q, r, s] of [[a - k, a, y0, y1], [b, b + k, y0, y1], [a, b, y0, y0 + k], [a, b, y1 - k, y1]]) block(m, f, p, q, o + deep, o + deep + 0.018, r, s, look, { c: 0.004 });
    const rows = Math.max(1, Math.round((y1 - y0 - 2 * k) / 0.32)), cols = Math.max(1, Math.round((b - a) / 0.24)); for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const n = seed + i * 7 + r * 3 + c, cw = (b - a) / cols, ch = (y1 - y0 - 2 * k) / rows, x = a + cw * (c + 0.5) + 0.02 * (chance(n) - 0.5), y = y0 + k + ch * (r + 0.5), hw = Math.min(0.1, cw * 0.42), hh = Math.min(0.14, ch * 0.42); m.flat(f, [[x - hw, o + deep + 0.004, y - hh], [x + hw, o + deep + 0.004, y - hh], [x + hw, o + deep + 0.004, y + hh], [x - hw, o + deep + 0.004, y + hh]], [0, 1, 0], of('concrete', sheets[Math.floor(chance(n + 2) * sheets.length)])); if (m.level > 2) writing(m, f, x - hw + 0.02, x + hw - 0.02, y - hh + 0.02, y + hh - 0.02, o + deep + 0.006, of('concrete', 0x5a5a58), 0.02, n); }
  }
}
// Lines of writing too small to read, from u0 to u1 and down from y1 to y0 on a face at o: each line broken into words; high: from one line to the next.
export function writing(m, f, u0, u1, y0, y1, o, ink, high = 0.05, seed = 1) {
  if (m.level < 3) return; const n = Math.max(1, Math.floor((y1 - y0) / high)); for (let i = 0; i < n; i++) { const y = y1 - high * (i + 0.72), h = high * 0.36, end = u1 - (u1 - u0) * 0.35 * chance(seed + i * 2.3); let u = u0 + (u1 - u0) * 0.2 * chance(seed + i * 5.1); for (let k = 0; u < end - high * 0.5; k++) { const w = high * (0.7 + 1.9 * chance(seed + i * 3.7 + k)), q = Math.min(end, u + w); m.flat(f, [[u, o, y], [q, o, y], [q, o, y + h], [u, o, y + h]], [0, 1, 0], ink); u = q + high * 0.42; } }
}
// A board of boat trips or dishes hung on a wall at o: `bands` from the top down, each [its share of the height, its colour, the colour of its writing (none if left out), how high a line of it is]; edge: its frame.
export function chalkedBoard(m, f, u0, u1, y0, y1, bands, { edge = gloss(0xeceae4), o = 0, rim = 0.035, seed = 1 } = {}) {
  if (m.level < 1) return; m.box(f, u0, u1, o, o + 0.03, y0, y1, edge, { under: true }); if (m.level < 2) return; let y = y1 - rim; const H = y1 - y0 - 2 * rim;
  bands.forEach(([share, hex, ink, high = 0.055], i) => { const z = y - H * share; m.flat(f, [[u0 + rim, o + 0.033, z], [u1 - rim, o + 0.033, z], [u1 - rim, o + 0.033, y], [u0 + rim, o + 0.033, y]], [0, 1, 0], of('concrete', hex)); if (ink !== undefined) writing(m, f, u0 + rim + 0.025, u1 - rim - 0.025, z + 0.015, y - 0.015, o + 0.036, of('render', ink), high, seed + i * 11); y = z; });
}

const ALU = gloss(0xb9bcbb, 'grey', 120), COINS = gloss(0xc23a6b), BOOTH = gloss(0x1b2540, 'black'), SHADED = of('render', 0x3a4344), CABLE_BLACK = gloss(0x1e1f21, 'black');
// A glass and steel telephone box of the 1990s: aluminium corner posts and hood, a sheet of glass to each side, a coloured strip across the top of each and along the handrail, the telephone on its back wall.
// Its middle at u, o, its door looking along f's out; w: how wide each way; strip: the strips' colour; figure: the white piper etched on the glass of these sides (0 front, 1 right, 2 back, 3 left, as it faces).
export function steelKiosk(m, f, u, o, y, { w = 0.9, high = 2.1, strip = COINS, figure = [3] } = {}) {
  const h = w / 2, T = y + high, near = m.level > 2, fine = m.level > 1, side = (i) => { const c = [0, 1, 0, -1][i], s = [1, 0, -1, 0][i], [x, , z] = f.at(u + c * h, o + s * h, 0); return new Frame(x, z, f.t[0] * s - f.n[0] * c, f.t[1] * s - f.n[1] * c); };
  m.box(f, u - h - 0.01, u + h + 0.01, o - h - 0.01, o + h + 0.01, T - 0.13, T, ALU, { under: true, back: true }); if (m.level < 1) { m.box(f, u - h, u + h, o - h, o + h, y, T - 0.13, gloss(0x4a565c, 'grey'), { back: true }); return; }
  for (const a of [-1, 1]) for (const b of [-1, 1]) m.box(f, u + a * h - 0.028, u + a * h + 0.028, o + b * h - 0.028, o + b * h + 0.028, y - 0.1, T - 0.1, ALU, { back: true });
  m.box(f, u - h, u + h, o - h, o + h, y - 0.1, y + 0.03, of('concrete', 0x77746c), { back: true });
  for (let i = 0; i < 4; i++) {
    const g = side(i), a = -h + 0.03, b = h - 0.03, q = (u0, u1, y0, y1, d, look) => m.flat(g, [[u0, d, y0], [u1, d, y0], [u1, d, y1], [u0, d, y1]], [0, 1, 0], look), back = i === 2;
    if (!fine) { q(a, b, y + 0.12, T - 0.13, -0.01, gloss(0x4a565c, 'grey')); q(a, b, T - 0.36, T - 0.2, 0, strip); continue; }
    if (back) { m.box(g, a, b, -0.05, -0.02, y + 0.12, T - 0.13, BOOTH, { back: true }); q(a, b, y + 0.12, T - 0.13, -0.015, BOOTH); } // the glass of the others is clear from outside, and shows the dark of the far sides' insides
    m.flat(g, [[a, -0.03, y + 0.12], [b, -0.03, y + 0.12], [b, -0.03, T - 0.13], [a, -0.03, T - 0.13]], [0, -1, 0], SHADED);
    q(a + 0.02, b - 0.02, T - 0.36, T - 0.2, 0.004, strip); m.box(g, a, b, -0.02, 0.008, y + 0.1, y + 0.14, ALU, { under: true }); q(a + 0.02, b - 0.02, y + 0.86, y + 1.0, 0.004, back ? ALU : strip);
    if (near) { for (let k = 0; k < 11; k++) if (k !== 5) m.box(g, a + 0.09 + k * 0.042, a + 0.115 + k * 0.042, 0.004, 0.006, T - 0.305, T - (k === 0 || k === 6 ? 0.245 : 0.26), gloss(0xf3e9ee)); }
    if (near && figure.includes(i)) { const W = gloss(0xc9d6da), P = (p, e, r) => m.mesh.bar(g.at(p[0], 0.003, y + p[1]), g.at(e[0], 0.003, y + e[1]), r, W, 4); P([-0.1, 1.5], [-0.02, 1.28], 0.03); P([-0.02, 1.28], [0.12, 1.2], 0.022); P([0.12, 1.2], [0.05, 1.05], 0.018); P([-0.02, 1.28], [-0.08, 1.02], 0.02); P([-0.08, 1.5], [-0.2, 1.42], 0.016); P([-0.08, 1.52], [0.24, 1.7], 0.012); P([-0.12, 1.55], [-0.11, 1.62], 0.034); }
  }
  if (fine) { m.box(f, u - 0.2, u + 0.2, o - h + 0.05, o - h + 0.2, y + 0.95, y + 1.55, gloss(0x8d9497, 'grey')); m.box(f, u - 0.14, u - 0.07, o - h + 0.2, o - h + 0.26, y + 1.1, y + 1.4, CABLE_BLACK, { under: true }); m.box(f, u - 0.02, u + 0.14, o - h + 0.2, o - h + 0.21, y + 1.3, y + 1.45, gloss(0xdfe2df)); }
}

const CASING = gloss(0xdedfdb), GRILLE = gloss(0x55595b, 'grey');
// The outdoor half of a heat pump, standing against a wall: a pale metal case with a round fan behind a grille. u: its middle, o: its back; lid: a wooden roof built over it on two posts.
export function heatPump(m, f, u, o, y, { w = 0.88, high = 0.72, deep = 0.34, lid = null } = {}) {
  if (m.level < 1) return; m.box(f, u - w / 2, u + w / 2, o, o + deep, y + 0.08, y + 0.08 + high, CASING, { under: true, back: true }); if (m.level > 1) { for (const s of [-1, 1]) m.box(f, u + s * w * 0.35 - 0.04, u + s * w * 0.35 + 0.04, o, o + deep, y - 0.05, y + 0.08, GRILLE);
    const c = u - w * 0.14, v = y + 0.08 + high / 2, n = m.level > 2 ? 20 : 8, ring = (r) => Array.from({ length: n }, (_, i) => [c + r * Math.cos((i * 6.2832) / n), o + deep + 0.006, v + r * Math.sin((i * 6.2832) / n)]); m.flat(f, ring(high * 0.4), [0, 1, 0], GRILLE); if (m.level > 2) { for (const r of [0.1, 0.18, 0.26]) ring(r).forEach((p, i, l) => m.mesh.bar(f.at(p[0], p[1] + 0.012, p[2]), f.at(l[(i + 1) % n][0], p[1] + 0.012, l[(i + 1) % n][2]), 0.004, CASING, 3)); for (let i = 0; i < 4; i++) { const t = (i * Math.PI) / 4, a = Math.cos(t) * high * 0.4, b = Math.sin(t) * high * 0.4; m.mesh.bar(f.at(c - a, o + deep + 0.018, v - b), f.at(c + a, o + deep + 0.018, v + b), 0.005, CASING, 3); } } }
  if (lid) { m.box(f, u - w / 2 - 0.16, u + w / 2 + 0.16, o - 0.02, o + deep + 0.2, y + high + 0.22, y + high + 0.27, lid, { under: true, back: true }); if (m.level > 1) for (const s of [-1, 1]) m.box(f, u + s * (w / 2 + 0.1) - 0.03, u + s * (w / 2 + 0.1) + 0.03, o + deep + 0.08, o + deep + 0.14, y - 0.1, y + high + 0.22, lid, { back: true }); }
}

// A cable that hangs along a round wall: through [turn, y] places, `off` the wall of radius r about c, sagging between them by what the places say.
export function roundCable(m, [cx, cz], r, places, { off = 0.03, thick = 0.014, look = CABLE_BLACK } = {}) {
  if (m.level < 2) return; const P = ([a, y]) => [cx + (r + off) * Math.cos(a), y, cz + (r + off) * Math.sin(a)]; for (let i = 1; i < places.length; i++) { const [a, b] = [places[i - 1], places[i]], n = Math.max(1, Math.ceil(Math.abs(b[0] - a[0]) / (m.level > 2 ? 0.12 : 0.3))), at = (t) => P([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); for (let k = 0; k < n; k++) m.mesh.bar(at(k / n), at((k + 1) / n), thick, look, m.level > 2 ? 5 : 3); }
}

// An iron arm on a parapet, for an aerial or a block: from its foot up and out to an eye at its tip, a thin stay from the tip down to the wall. foot, tip, stay: [x, y, z].
export function parapetArm(m, foot, tip, stay, look = CABLE_BLACK) {
  if (m.level < 2) return; m.mesh.bar(foot, tip, 0.022, look, 5); m.mesh.bar(tip, stay, 0.008, look, 3); m.mesh.bar([tip[0], tip[1] - 0.06, tip[2]], [tip[0], tip[1] + 0.1, tip[2]], 0.012, look, 4);
}

// A shop's blind rolled up under its board, only its scalloped edge showing, with an iron arm folded down at each end (P119). From u0 to u1, y: the top of its box; arm: how far the arms hang.
export function rolledBlind(m, f, u0, u1, y, { look = gloss(0x1d6a4c, 'green'), out = 0.19, drop = 0.2, scallop = 0.05, arm = 0.9 } = {}) {
  m.box(f, u0, u1, 0, out - 0.03, y - 0.09, y, { ...look, color: look.color.map((v) => v * 0.7) }, { under: true }); const n = m.level > 2 ? Math.round((u1 - u0) / 0.16) : m.level > 1 ? 1 : 0, o = out, y1 = y - drop;
  m.flat(f, [[u0, 0, y + 0.005], [u1, 0, y + 0.005], [u1, o, y - 0.05], [u0, o, y - 0.05]], [0, 0.3, 1], look); m.flat(f, [[u0, o, y1], [u1, o, y1], [u1, o, y - 0.05], [u0, o, y - 0.05]], [0, 1, 0], look);
  for (let i = 0; i < n; i++) { const a = u0 + ((u1 - u0) * i) / n, b = u0 + ((u1 - u0) * (i + 1)) / n, q = (b - a) * 0.22; m.flat(f, n > 1 ? [[a, o, y1], [a + q, o, y1 - scallop], [b - q, o, y1 - scallop], [b, o, y1]] : [[a, o, y1 - scallop * 0.7], [b, o, y1 - scallop * 0.7], [b, o, y1], [a, o, y1]], [0, 1, 0], look); }
  if (m.level > 1 && arm) for (const u of [u0 + 0.03, u1 - 0.03]) { m.mesh.bar(f.at(u, 0.05, y - 0.1), f.at(u, 0.05, y - 0.1 - arm), 0.016, look, 5); m.mesh.bar(f.at(u, o - 0.03, y - 0.12), f.at(u, 0.06, y - 0.1 - arm * 0.85), 0.012, look, 4); }
}

const FINGERS = gloss(0x1c1d20, 'black'), LETTERED = gloss(0xb9bab6, 'grey');
// A black finger post at [u, o], its foot at y. arms: [height over its foot, length, [along u, along o]] each; plates: dark plates on it, [foot, head, width, [along u, along o], colour of its mark].
export function fingerPost(m, f, u, o, y, { high = 2.7, arms = [], plates = [], look = FINGERS } = {}) {
  if (m.level < 1) return; const near = m.level > 2; m.mesh.bar(f.at(u, o, y - 0.3), f.at(u, o, y + high), 0.045, look, near ? 12 : 5); if (near) { m.mesh.bar(f.at(u, o, y), f.at(u, o, y + 0.5), 0.06, look, 12); m.mesh.bar(f.at(u, o, y + high), f.at(u, o, y + high + 0.05), 0.065, look, 12); }
  const turned = ([a, b]) => { const p = f.at(u, o, 0), q = f.at(u + a, o + b, 0); return new Frame(p[0], p[2], q[0] - p[0], q[2] - p[2]); };
  if (m.level < 2) return;
  for (const [h, l, way] of arms) { const g = turned(way), t = 0.014, c = y + h, ring = [[0.03, c - 0.055], [l - 0.06, c - 0.055], [l, c], [l - 0.06, c + 0.055], [0.03, c + 0.055]]; for (const s of [1, -1]) { m.flat(g, ring.map(([a, b]) => [a, s * t, b]), [0, s, 0], look); if (near) m.flat(g, [[0.1, s * (t + 0.002), c - 0.018], [l - 0.12, s * (t + 0.002), c - 0.018], [l - 0.12, s * (t + 0.002), c + 0.018], [0.1, s * (t + 0.002), c + 0.018]], [0, s, 0], LETTERED); } if (near) ring.forEach((a, i) => { const b = ring[(i + 1) % 5]; m.flat(g, [[a[0], -t, a[1]], [b[0], -t, b[1]], [b[0], t, b[1]], [a[0], t, a[1]]], [b[1] - a[1], 0, a[0] - b[0]], look); }); }
  for (const [a, b, w, way, mark] of plates) { const g = turned(way); m.box(g, 0.03, 0.03 + w, -0.012, 0.012, y + a, y + b, look, { under: true, back: true }); if (near && mark) for (const s of [1, -1]) m.flat(g, [[0.06, s * 0.014, y + a + 0.05], [w, s * 0.014, y + a + 0.05], [w, s * 0.014, y + b - 0.05], [0.06, s * 0.014, y + b - 0.05]], [0, s, 0], mark); }
}

const KIOSKSTEEL = gloss(0x8d9193, 'grey'), KIOSKLID = gloss(0x2a2d31, 'black'), KIOSKBAND = gloss(0xc9596b, 'red'), KIOSKBLUE = gloss(0x1f4f9e, 'blue'), KIOSKBACK = gloss(0xc9ccce, 'grey');
// A telephone box of glass and steel, as put up from 1985: a square `wide` across with its near left corner at u, o and its foot at y; a coloured band under the lid, the telephone on a grey back.
export function glassKiosk(m, f, u, o, y, { wide = 0.9, high = 2.15, band = KIOSKBAND } = {}) {
  const u1 = u + wide, o1 = o + wide, t = y + high, B = (a, b, p, q, c, d, l) => m.box(f, a, b, p, q, c, d, l, { back: true, under: true }); B(u, u1, o, o1, t - 0.12, t, KIOSKLID); if (m.level < 1) { B(u, u1, o, o1, y, t - 0.12, KIOSKSTEEL); return; }
  for (const [a, b] of [[u, o], [u1 - 0.06, o], [u, o1 - 0.06], [u1 - 0.06, o1 - 0.06]]) B(a, a + 0.06, b, b + 0.06, y, t - 0.12, KIOSKSTEEL);
  for (const [g, l] of [[new Frame(f.at(u, o1, 0)[0], f.at(u, o1, 0)[2], ...f.t), wide], [f.across(u, 0, -1), 0], [f.across(u1, 0, 1), 0]]) { const a = l ? 0.06 : g.n[0] * f.t[0] + g.n[1] * f.t[1] > 0 ? -o1 + 0.06 : o + 0.06, b = a + wide - 0.12; for (const [c, d, k] of [[t - 0.3, t - 0.12, band], [y + 0.16, y + 0.22, KIOSKSTEEL], [y + 0.98, y + 1.04, KIOSKSTEEL]]) m.box(g, a, b, -0.04, -0.01, c, d, k, { back: true, under: true }); }
  B(u + 0.06, u1 - 0.06, o + 0.01, o + 0.04, y + 0.2, t - 0.12, KIOSKBACK); if (m.level > 1) { B(u + 0.28, u1 - 0.28, o + 0.04, o + 0.2, y + 0.95, y + 1.5, KIOSKLID); B(u + 0.3, u1 - 0.3, o + 0.04, o + 0.07, y + 1.52, y + 1.75, KIOSKBLUE); B(u + 0.12, u + 0.25, o + 0.04, o + 0.06, y + 1.1, y + 1.45, KIOSKBLUE); }
}

const HYDRANT = gloss(0xe8c21f), HMARK = gloss(0x1c1d20, 'black');
// The yellow plate of a fire hydrant, a black H on it, on a short concrete post with its foot at y; it looks out of frame f.
export function hydrantPlate(m, f, u, o, y, { high = 0.72 } = {}) {
  if (m.level < 1.5) return; m.box(f, u - 0.06, u + 0.06, o - 0.1, o, y - 0.3, y + high * 0.75, of('concrete', 0x99958a), { back: true }); m.box(f, u - 0.1, u + 0.1, o, o + 0.012, y + high - 0.28, y + high, HYDRANT, { under: true, back: true });
  if (m.level > 2) for (const [a, b, c, d] of [[-0.055, -0.03, 0.04, 0.24], [0.03, 0.055, 0.04, 0.24], [-0.03, 0.03, 0.125, 0.15]]) m.flat(f, [[u + a, o + 0.014, y + high - 0.28 + c], [u + b, o + 0.014, y + high - 0.28 + c], [u + b, o + 0.014, y + high - 0.28 + d], [u + a, o + 0.014, y + high - 0.28 + d]], [0, 1, 0], HMARK);
}

// A small basket of green and yellow hung on three chains from a hook at `hook`, its rim at y (P541).
export function chainBasket(m, f, u, o, y, hook, { look = of('boards', 0x5d5140), kind = 'goldheath' } = {}) {
  if (m.level < 2) return; const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 7, rings: [[0.02, y - 0.17], [0.1, y - 0.15], [0.15, y - 0.08], [0.17, y], [0.02, y - 0.01]], ...look });
  for (let i = 0; i < 3; i++) { const a = i * 2.094; m.mesh.bar([x + 0.165 * Math.cos(a), y, z + 0.165 * Math.sin(a)], [x, hook, z], 0.004, look, 4); } plant(m.mesh, [[kind, x, z, y - 0.07, 0.3, u, 0]], m.level, true);
}

// A round plaque on a wall in a raised rim, its middle at u, y: its ground, and low relief on it, each of `bits` [[u, y], ...] a flat shape round its middle in shares of its radius, with a colour (the Strand's Catholic church, P182).
export function roundPlaque(m, f, u, y, r, { o = 0, rim = ENAMEL, field, bits = [] }) {
  if (m.level < 1) return; const N = m.level > 2 ? 20 : 8, ring = (k, p) => Array.from({ length: N }, (_, i) => { const t = (i / N) * Math.PI * 2; return [u + k * Math.cos(t), p, y + k * Math.sin(t)]; }), A = ring(r, o + 0.035), B = ring(r * 0.86, o + 0.035), C = ring(r, o);
  m.flat(f, ring(r * 0.87, o + 0.02), [0, 1, 0], field); for (let i = 0; i < N; i++) { const j = (i + 1) % N; m.flat(f, [A[i], A[j], B[j], B[i]], [0, 1, 0], rim); m.flat(f, [C[i], C[j], A[j], A[i]], [A[i][0] - u, 0, A[i][2] - y], rim); }
  if (m.level > 1) for (const [look, pts] of bits) m.flat(f, pts.map(([a, b]) => [u + a * r, o + 0.028, y + b * r]), [0, 1, 0], look);
}

const PALE_POLE = gloss(0xeceae0), CAST = gloss(0xb5babb, 'grey');
// A tall tapered flagpole with a round button on its head, from [u0, o0, y0] to y1, leaning [along u, along o] by its head (P975); `hoist`: the heights a flag is made fast at, for its line.
export function flagpole(m, f, u, o, y0, y1, { r = 0.085, lean = [0, 0], look = PALE_POLE, hoist = null } = {}) {
  const at = (y, e = 0) => { const t = (y - y0) / (y1 - y0); return f.at(u + lean[0] * t + e, o + lean[1] * t, y); }, n = m.level > 2 ? 16 : m.level > 1 ? 8 : 4, k = m.level < 2 ? 1.5 : 1, s = m.level > 1 ? 4 : 1;
  for (let i = 0; i < s; i++) m.mesh.bar(at(y0 + ((y1 - y0) * i) / s), at(y0 + ((y1 - y0) * (i + 1)) / s), r * k * (1 - (0.35 * (i + 0.5)) / s), look, n); if (m.level < 2) return; const [x, , z] = at(y1); m.mesh.lathe({ x, z, sides: n, rings: [[r * 0.6, y1 - 0.03], [r * 0.95, y1], [r * 1.25, y1 + 0.03], [r * 1.25, y1 + 0.06], [r * 0.9, y1 + 0.1], [0.005, y1 + 0.12]], ...look });
  if (hoist && m.level > 2) m.mesh.bar(at(y0 + 1.1, r), at(hoist, r), 0.006, gloss(0xcfc9b8), 3);
}
// A long whip aerial on a wall: a stouter foot in clamps, a thin rod above, from y0 to y1.
export function whipAerial(m, f, u, o, y0, y1, { clamps = [], r = 0.022, look = PALE_POLE } = {}) {
  if (m.level < 1) return; const k = m.level > 1 ? 1 : 2.4, mid = y0 + (y1 - y0) * 0.42; m.mesh.bar(f.at(u, o, y0), f.at(u, o, mid), r * k, look, m.level > 2 ? 7 : 4); m.mesh.bar(f.at(u, o, mid), f.at(u, o, y1), r * 0.55 * k, look, m.level > 2 ? 5 : 3); if (m.level > 2) for (const y of clamps) m.box(f, u - 0.05, u + 0.05, 0, o + 0.03, y - 0.025, y + 0.025, CAST, { under: true });
}
// A floodlight on a bracket, tipped down: a round shade with its glass.
export function floodlight(m, f, u, y, { o = 0, look = CAST } = {}) {
  if (m.level < 2) return; m.mesh.bar(f.at(u, o, y + 0.1), f.at(u, o + 0.16, y + 0.02), 0.014, look, 5); const [x, , z] = f.at(u, o + 0.17, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[0.02, y + 0.07], [0.07, y + 0.05], [0.12, y - 0.05], [0.125, y - 0.09]], ...look }); m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[0.12, y - 0.088], [0.001, y - 0.085]], ...gloss(0xe9edee) });
}

const BOLLARD_WHITE = gloss(0xe9eae6), BOLLARD_LAMP = gloss(0xf0c619, 'yellow');
// A white plastic bollard on a kerb with a yellow plate in its face, as at crossings (P394): at u, o on ground at y, its face towards +o.
export function kerbBollard(m, f, u, o, y, { high = 1.08, wide = 0.42, deep = 0.3, look = BOLLARD_WHITE, plate = BOLLARD_LAMP } = {}) {
  const ring = (w, d, h) => [[u - w / 2, o - d / 2, h], [u + w / 2, o - d / 2, h], [u + w / 2, o + d / 2, h], [u - w / 2, o + d / 2, h]], R = [ring(wide * 1.3, deep * 1.4, y - 0.1), ring(wide * 1.25, deep * 1.35, y + 0.08), ring(wide, deep, y + 0.14), ring(wide * 0.86, deep * 0.86, y + high * 0.9), ring(wide * 0.66, deep * 0.6, y + high)]; if (m.level < 1) return;
  for (let j = 1; j < 5; j++) for (let i = 0; i < 4; i++) { const k = (i + 1) % 4, a = R[j - 1], b = R[j]; m.flat(f, [a[i], a[k], b[k], b[i]], [(a[i][0] + a[k][0]) / 2 - u, (a[i][1] + a[k][1]) / 2 - o, 0.1], look); } m.flat(f, R[4], [0, 0, 1], look);
  const n = m.level > 2 ? 6 : 1, w = wide * 0.37, a = y + 0.2, b = y + high * 0.58, e = 0.07, t = (h) => o + (deep / 2) * (1 - 0.14 * ((h - y - 0.14) / (high * 0.9 - 0.14))) + 0.008, pts = []; for (const [cu, cy, q] of [[1, a, -0.5], [1, b, 0], [-1, b, 0.5], [-1, a, 1]]) for (let i = 0; i <= n; i++) { const z = (q + (0.5 * i) / n) * Math.PI, h = cy + (cy === a ? e : -e) + e * Math.sin(z); pts.push([u + cu * (w - e) + e * Math.cos(z), t(h), h]); } m.flat(f, pts, [0, 1, 0.1], plate);
}

// A name plaque with round ends and a raised rim, screwed flat to a wall (P514). u, y: its middle; words are left to whoever can read them.
export function roundedPlaque(m, f, u, o, y, w, h, look) {
  if (m.level < 2) return; const ring = (g, p) => { const r = h * 0.42 - g, cx = w / 2 - g - r, cy = h / 2 - g - r, n = m.level > 2 ? 6 : 2, out = []; for (const [sx, sy, from] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let i = 0; i <= n; i++) { const a = ((from + i / n) * Math.PI) / 2; out.push([u + sx * cx + r * Math.cos(a), o + p, y + sy * cy + r * Math.sin(a)]); } return out; };
  const A = ring(0, 0), B = ring(0, 0.03), C = ring(0.022, 0.03), D = ring(0.028, 0.022), dim = { ...look, color: look.color.map((v) => v * 0.9) }; m.flat(f, D, [0, 1, 0], dim); for (let i = 0; i < A.length; i++) { const j = (i + 1) % A.length, e = [B[j][2] - B[i][2], 0, B[i][0] - B[j][0]]; m.flat(f, [A[i], A[j], B[j], B[i]], e, look); m.flat(f, [B[i], B[j], C[j], C[i]], [0, 1, 0], look); m.flat(f, [C[i], C[j], D[j], D[i]], e.map((v) => -v), look); }
}

// The rounded cement cover of a flue or a vent on a wall (P1656): a pillow with soft corners standing off it on a collar. u, y: its middle; w, h: across and high; deep: how far it stands out.
export function flueCover(m, f, u, o, y, { w = 0.36, h = 0.34, deep = 0.16, look = of('concrete', 0x8e8d88) } = {}) {
  if (m.level < 1) return; const n = m.level > 2 ? 24 : 12, ring = (k, d) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.28318, c = Math.cos(a), s = Math.sin(a), q = (Math.abs(c) ** 4 + Math.abs(s) ** 4) ** -0.25; return [u + (c * q * k * w) / 2, o + d, y + (s * q * k * h) / 2]; }), R = [ring(0.8, 0), ring(0.8, 0.05), ring(1, 0.07), ring(1, deep * 0.75), ring(0.86, deep)];
  for (let j = 0; j + 1 < R.length; j++) for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * 6.28318, b = (i + 1) % n; m.flat(f, [R[j][i], R[j][b], R[j + 1][b], R[j + 1][i]], j === 1 ? [-Math.cos(a) * 0.3, -1, -Math.sin(a) * 0.3] : j === 3 ? [Math.cos(a) * 0.4, 1, Math.sin(a) * 0.4] : [Math.cos(a), 0.05, Math.sin(a)], look); } m.flat(f, R[4], [0, 1, 0], look);
}

// An arrow painted on a board at o, its tip at u, y and `long` from there to its tail (below 0: it points the other way), `high` across its barbs; `notch`: how far in its tail is cut, a share of its length, 0 for a plain triangle.
export function paintedArrow(m, f, u, o, y, long, high, { notch = 0, look = gloss(0x17181a, 'black') } = {}) {
  if (m.level < 2) return; const b = u + long, c = u + long * (1 - notch); m.flat(f, [[u, o, y], [b, o, y - high / 2], [c, o, y]], [0, 1, 0], look); m.flat(f, [[u, o, y], [c, o, y], [b, o, y + high / 2]], [0, 1, 0], look);
}

// A gas bottle standing by a wall (P1698): its middle at u, o, its foot at y, r its radius and `high` to its shoulder's top, a collar round its valve.
export function gasBottle(m, f, u, o, y, { r = 0.19, high = 0.62, look = gloss(0xa9b6bb) } = {}) {
  if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), s = m.level > 2 ? 18 : 8; m.mesh.lathe({ x, z, sides: s, rings: [[r * 0.92, y], [r, y + 0.04], [r, y + high * 0.76], [r * 0.82, y + high * 0.9], [r * 0.4, y + high * 0.98], [0.02, y + high]], ...look }); if (m.level > 1) m.mesh.lathe({ x, z, sides: s, rings: [[r * 0.55, y + high * 0.94], [r * 0.5, y + high + 0.13], [r * 0.44, y + high + 0.13]], ...look });
}

// A thin mast with a short arm near its head, as aerials have, leaning a little: from its foot [u, y] to its head [u, y] at o; arm: [u0, u1, y]. It is drawn at every level, for a landmark must not lose its top.
export function armMast(m, f, { foot, head, o = 0, arm, r = 0.028, look = gloss(0x6d7072, 'grey') }) {
  const w = { ...look, whole: true }, near = m.level > 1; m.mesh.bar(f.at(foot[0], o, foot[1]), f.at(head[0], o, head[1]), near ? r : r * 1.5, w, m.level > 2 ? 10 : 3); if (!near) return;
  if (arm) m.mesh.bar(f.at(arm[0], o, arm[2]), f.at(arm[1], o, arm[2]), r * 0.5, w, 6);
}

// A stone shield on a wall with a pointed foot, as Victorian fronts have for a date (the Town Hall, P465): its middle at u, from y0 (its point) to y1, `wide` across, `deep` proud of the wall at o. words: [name in lettering.py, foot, capitals' height, how wide] cut in it.
export function dateShield(m, f, u, y0, y1, wide, { o = 0, deep = 0.12, look = of('concrete', 0x9a8c77), ink = of('concrete', 0x5c5142), words = [] } = {}) {
  const w = wide / 2, h = y1 - y0, line = [[u - w, y1], [u - w, y0 + h * 0.3], [u - w * 0.72, y0 + h * 0.17], [u - w * 0.2, y0 + h * 0.11], [u, y0], [u + w * 0.2, y0 + h * 0.11], [u + w * 0.72, y0 + h * 0.17], [u + w, y0 + h * 0.3], [u + w, y1]], q = o + deep;
  m.flat(f, line.map(([a, y]) => [a, q, y]), [0, 1, 0], look); line.forEach(([a, y], i) => { const [b, z] = line[(i + 1) % line.length]; m.flat(f, [[a, o, y], [b, o, z], [b, q, z], [a, q, y]], [(a + b) / 2 - u, 0, (y + z) / 2 - (y0 + h * 0.5)], look); });
  for (const [name, foot, high, across] of words) lettering(m, f, name, { mid: u, o: q + 0.004, y: foot, high, wide: across, look: ink });
}

// A small square sign on a grey steel post (P465, P1598), looking along the street both ways of o: its post from y up `high`; size: [wide, high] of the plate at its head.
export function postSign(m, f, u, o, y, { high = 1.6, size = [0.24, 0.24], face = gloss(0xe0b020, 'cream'), look = gloss(0x7c8286, 'grey'), r = 0.032 } = {}) {
  if (m.level < 1) return; m.mesh.bar(f.at(u, o, y - 0.2), f.at(u, o, y + high), r, look, m.level > 2 ? 10 : 5); m.box(f, u - size[0] / 2, u + size[0] / 2, o + r, o + r + 0.012, y + high - size[1] - 0.04, y + high - 0.04, face, { under: true, back: true });
}

// A black bollard with a ring of white near its head, as car parks have (P1599), at [u, o, y].
export function plainBollard(m, f, u, o, y, { high = 0.95, r = 0.055, look = gloss(0x1f2123, 'black'), band = gloss(0xe6e7e4) } = {}) {
  if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), sides = m.level > 2 ? 12 : 5; m.mesh.lathe({ x, z, sides, rings: [[r, y - 0.2], [r, y + high - 0.03], [r * 0.8, y + high], [0.005, y + high + 0.005]], ...look }); if (m.level > 1) m.mesh.lathe({ x, z, sides, rings: [[r + 0.003, y + high * 0.8], [r + 0.003, y + high * 0.88]], ...band });
}

// A street litter bin: a fat black drum with a domed lid and an opening under it (by the Town Hall, P1598), at [u, o, y].
export function drumBin(m, f, u, o, y, { high = 1.15, r = 0.27, look = gloss(0x232b28, 'black'), lid = gloss(0x1d3b2e, 'black'), line = gloss(0xb99a3c, 'cream') } = {}) {
  if (m.level < 1) return; const [x, , z] = f.at(u, o, 0), sides = m.level > 2 ? 18 : 7, L = (rings, k) => m.mesh.lathe({ x, z, sides, rings, ...k }); L([[r * 0.94, y], [r, y + 0.06], [r, y + high * 0.72]], look); L([[r * 0.72, y + high * 0.72], [r * 0.72, y + high * 0.84]], of('render', 0x0f1110)); L([[r, y + high * 0.68], [r * 1.02, y + high * 0.72], [r * 0.7, y + high * 0.72]], look); L([[r * 1.02, y + high * 0.83], [r * 1.02, y + high * 0.88], [r * 0.8, y + high * 0.96], [r * 0.3, y + high], [0.01, y + high * 1.003]], lid); if (m.level > 2) { L([[r + 0.004, y + high * 0.3], [r + 0.004, y + high * 0.315]], line); for (const t of [0, 1.57, 3.14, 4.71]) m.mesh.bar([x + Math.cos(t) * r * 0.86, y + high * 0.7, z + Math.sin(t) * r * 0.86], [x + Math.cos(t) * r * 0.86, y + high * 0.85, z + Math.sin(t) * r * 0.86], 0.018, look, 5); }
}

const BLIND = of('boards', 0x2f5f4a);
// A shop's folding blind of cloth over hoops (The Foredeck, P219): it swells out from the wall at y1 in three bends to `out` and falls to y0 in a scalloped, white-edged valance; its ends close like a fan from a hinge low on the wall. look: the cloth, top: the same where the sky has bleached it; words: [name in lettering.py, capitals' height, how wide], faded on its front.
export function hoopedBlind(m, f, { u0, u1, y0, y1, o = 0.03, out = 0.45, fall = 0.14, look = BLIND, top = { ...look, color: look.color.map((v) => Math.min(255, v * 1.35)) }, edge = gloss(0xe6e8e2), words = null, ink = of('render', 0xaebfb4) }) {
  const h = y1 - y0 - fall, low = y0 + fall, L = [[0, y1], [out * 0.55, y1 - h * 0.16], [out * 0.9, y1 - h * 0.48], [out, low]].map(([p, y]) => [o + p, y]), near = m.level > 2, both = (pts, dir, k) => { m.flat(f, pts, dir, k); if (m.level > 1) m.flat(f, pts.map(([u, p, y]) => [u, p - 0.006 * (dir[1] || 0), y - 0.006 * (dir[2] || 0)]), dir.map((v) => -v), { ...look, color: look.color.map((v) => v * 0.7) }); };
  for (let i = 1; i < 4; i++) { const [a, y] = L[i - 1], [b, z] = L[i]; both([[u0, a, y], [u1, a, y], [u1, b, z], [u0, b, z]], [0, y - z, b - a], i < 3 ? top : look); for (const [s, u] of [[-1, u0], [1, u1]]) both([[u, o, low], [u, a, y], [u, b, z]], [s, 0, 0], look); }
  if (near) { for (const u of [u0, u1]) for (const [p, y] of L) m.mesh.bar(f.at(u, o, low), f.at(u, p, y), 0.008, edge, 4); for (const [p, y] of L.slice(1)) m.mesh.bar(f.at(u0, p, y), f.at(u1, p, y), 0.006, edge, 4); }
  m.box(f, u0, u1, o - 0.03, o + 0.05, y1, y1 + 0.06, edge, { under: true });
  const hem = (g, a, b, q) => { if (!near) { m.flat(g, [[a, q, y0 + 0.03], [b, q, y0 + 0.03], [b, q, low], [a, q, low]], [0, 1, 0], look); return; } const n = Math.max(1, Math.round((b - a) / 0.19)), w = (b - a) / n; for (let i = 0; i < n; i++) { const P = Array.from({ length: 7 }, (_, k) => { const t = (Math.PI * k) / 6; return [a + w * (i + 0.5) - (Math.cos(t) * w) / 2, q, y0 + 0.055 - Math.sin(t) * 0.055]; }); for (const d of [1, -1]) m.flat(g, [[a + w * i, q, low], ...P, [a + w * (i + 1), q, low]], [0, d, 0], look); for (let k = 1; k < 7; k++) m.mesh.bar(g.at(...P[k - 1]), g.at(...P[k]), 0.009, edge, 4); } };
  hem(f, u0, u1, o + out); for (const way of [-1, 1]) { const g = f.across(way > 0 ? u1 : u0, 0, way), s = way > 0 ? -1 : 1; hem(g, Math.min(s * o, s * (o + out)), Math.max(s * o, s * (o + out)), 0); }
  if (words && near) { const [b, z] = L[2], [c, w] = L[3], g = f.at(0, c, 0), t = (c - b) / (z - w); const G = { at: (u, p, y) => f.at(u, c + p - (y - w) * t, y), t: f.t, n: f.n, x: g[0], z: g[2] }; lettering(m, G, words[0], { mid: (u0 + u1) / 2, o: 0.014, y: w + (z - w) * 0.3, high: words[1], wide: words[2], look: ink }); }
}

const DUCT_GREY = gloss(0x868a92, 'grey');
// A half-round cover of grey plastic or steel over the pipes that run down a harbour wall, its head rounded off towards the wall (below the small store beside the Atlantic, Hugh Town, P735, P122): from u0 to u1 and y0 to y1 on a wall at o; proud: how far it stands out; foot: how high the block it stands on is, 0 for none.
export function halfRoundDuct(m, f, { u0, u1, y0, y1, o = 0, proud = (u1 - u0) * 0.42, foot = 0.24, look = DUCT_GREY, block = of('concrete', 0x8b867c) }) {
  const c = (u0 + u1) / 2, r = (u1 - u0) / 2, n = m.level > 2 ? 14 : m.level > 1 ? 8 : 4, head = Math.min(0.28, (y1 - y0) * 0.2), rows = [[y0, 1], [y1 - head, 1], [y1 - head * 0.35, 0.8], [y1, 0.3]];
  const P = (i, [y, k]) => { const a = (i / n) * Math.PI; return [c - Math.cos(a) * r * (0.7 + 0.3 * k), o + Math.sin(a) * proud * k, y]; };
  for (let j = 1; j < rows.length; j++) for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * Math.PI; m.flat(f, [P(i, rows[j - 1]), P(i + 1, rows[j - 1]), P(i + 1, rows[j]), P(i, rows[j])], [-Math.cos(a), Math.sin(a), j > 1 ? 0.6 : 0], look); }
  m.flat(f, [...Array.from({ length: n + 1 }, (_, i) => P(i, rows[3]))], [0, 0.3, 1], look); if (m.level > 1) for (const t of [0.3, 0.72]) { const y = y0 + (y1 - y0) * t; for (let i = 0; i < n; i++) { const a = P(i, [y, 1.01]), b = P(i + 1, [y, 1.01]); m.mesh.bar(f.at(...a), f.at(...b), 0.012, look, 4); } } // the joints between its lengths
  if (foot) m.box(f, u0 - 0.03, u1 + 0.03, o, o + proud + 0.06, y0 - foot, y0, block, { under: true });
}

// A flat board hung out across the street from an iron arm, lettered on both faces: o0..o1 from the wall, y0..y1. words: [name in lettering.py, foot over y0, capitals' height, how wide, its look, how far off the middle]; draw(g, mid): anything else on a face, g its frame, `mid` the board's middle; arm: the height of the bar it hangs from, null for none.
export function hungBoard(m, f, u, { o0, o1, y0, y1, thick = 0.035, face = of('boards', 0x3a2a22), edge = face, words = [], draw = null, arm = y1 + 0.12, iron = gloss(0x8b9092, 'grey'), ink = gloss(0xeeeee8) }) {
  if (m.level < 1) return; m.box(f, u - thick / 2, u + thick / 2, o0, o1, y0, y1, edge, { under: true, back: true }); if (m.level < 2) return;
  for (const way of [1, -1]) { const g = f.across(u, 0, way), s = way > 0 ? -1 : 1, a = Math.min(s * o0, s * o1), b = Math.max(s * o0, s * o1), q = thick / 2 + 0.003, mid = (a + b) / 2, e = 0.012; m.flat(g, [[a + e, q, y0 + e], [b - e, q, y0 + e], [b - e, q, y1 - e], [a + e, q, y1 - e]], [0, 1, 0], face); for (const [name, foot, high, wide, look = ink, off = 0] of words) lettering(m, g, name, { mid: mid + off, o: q + 0.003, y: y0 + foot, high, wide, look }); draw?.({ at: (x, o, y) => g.at(x, o + q + 0.003, y), t: g.t, n: g.n, x: g.x, z: g.z }, mid); }
  if (arm !== null) { m.mesh.bar(f.at(u, 0, arm), f.at(u, o1 + 0.03, arm), 0.018, iron, 6); for (const o of [o0 + 0.08, o1 - 0.08]) m.mesh.bar(f.at(u, o, arm), f.at(u, o, y1), 0.006, iron, 4); }
}

// An old iron hand pump against a wall at u, its foot on y: a fluted stem under a domed cap, the spout towards you, the long handle bent down at its side (the Park's gateway, P401).
export function handPump(m, f, u, o, y, { high = 0.98, iron = gloss(0x25282a, 'black') } = {}) {
  const [x, , z] = f.at(u, o, 0), near = m.level > 2, k = high / 0.98; if (m.level < 2) return;
  m.mesh.lathe({ x, z, sides: near ? 12 : 6, rings: [[0.14, 0], [0.14, 0.05], [0.07, 0.1], [0.065, 0.55], [0.09, 0.58], [0.09, 0.78], [0.1, 0.8], [0.06, 0.9], [0.015, 0.98]].map(([r, h]) => [r * k, y + h * k]), ...iron });
  const line = (pts, r) => { for (let i = 1; i < pts.length; i++) m.mesh.bar(f.at(u + pts[i - 1][0] * k, o + pts[i - 1][1] * k, y + pts[i - 1][2] * k), f.at(u + pts[i][0] * k, o + pts[i][1] * k, y + pts[i][2] * k), r, iron, near ? 7 : 4); };
  line([[0, 0.05, 0.68], [0, 0.2, 0.67], [0, 0.25, 0.58]], 0.03); line([[-0.04, 0, 0.88], [0.14, 0.02, 0.93], [0.25, 0.03, 0.82], [0.28, 0.04, 0.45]], 0.014);
}

// Small coloured bulbs on a dark wire, in shallow loops along a wall from u0 to u1 (the cafe on Porthcressa, P1151). Close to only.
export function festoon(m, f, u0, u1, o, y, { gap = 0.33, sag = 0.035, seed = 1, hues = [0xc8352c, 0x2f9a57, 0x2b62b8, 0xe0b52a, 0xd9742a] } = {}) {
  if (m.level < 3) return; const WIRE = gloss(0x24262a, 'black'), n = Math.round((u1 - u0) / gap), at = (i) => [u0 + ((u1 - u0) * i) / n, o, y - sag * Math.abs(Math.sin(i * 0.8 + seed))];
  for (let i = 0; i < n; i++) { const p = at(i), q = at(i + 1); m.mesh.bar(f.at(...p), f.at(...q), 0.004, WIRE, 3); m.mesh.bar(f.at(...p), f.at(p[0], p[1], p[2] - 0.03), 0.011, WIRE, 6); m.mesh.bar(f.at(p[0], p[1], p[2] - 0.03), f.at(p[0], p[1] + 0.005, p[2] - 0.085), 0.019, gloss(hues[i % hues.length]), 8); }
}

// A round bulkhead lamp with a hooded brow: a dark ring on the wall, its glass showing under the hood (the cafe on Porthcressa, P1151). r: half its width.
export function browLamp(m, f, u, o, y, { r = 0.15, look = gloss(0x2b2d2f, 'black'), glass = gloss(0xd9d3b4) } = {}) {
  if (m.level < 2) return; const n = m.level > 2 ? 20 : 8, P = (q, t, d) => [u + q * Math.cos(t), o + d, y + q * Math.sin(t)], face = (a, b, q, d, l) => { const ring = []; for (let i = 0; i <= n; i++) ring.push(P(q, a + ((b - a) * i) / n, d)); m.flat(f, ring, [0, 1, 0], l); };
  face(0, 6.2832 * (1 - 1 / n), r, 0.05, look); for (let i = 0; i < n; i++) m.mesh.bar(f.at(...P(r - 0.015, (i / n) * 6.2832, 0.045)), f.at(...P(r - 0.015, ((i + 1) / n) * 6.2832, 0.045)), 0.03, look, m.level > 2 ? 6 : 3); face(3.35, 6.07, r * 0.78, 0.075, glass); face(-0.2, 3.34, r * 0.8, 0.1, look);
}

// A ladder of aluminium or wood, leaning or lying on its side: a and b are the two ends of one rail, `across` the way to its other rail, each [u, o, y]; n: how many rungs (P1442).
export function leaningLadder(m, f, a, b, across, n = 12, look = gloss(0xa9adb0, 'grey')) {
  if (m.level < 2) return; const near = m.level > 2, to = (p, t) => p.map((v, i) => v + across[i] * t), mid = (t, k) => to(a.map((v, i) => v + (b[i] - v) * t), k), bar = (p, q, r) => m.mesh.bar(f.at(...p), f.at(...q), r, look, near ? 8 : 4); bar(a, b, 0.032); bar(to(a, 1), to(b, 1), 0.032); if (near) for (let i = 0; i < n; i++) bar(mid((i + 0.5) / n, 0), mid((i + 0.5) / n, 1), 0.017);
}

const POST_RED = gloss(0x8e1522, 'red'), POST_IRON = gloss(0x1a1b1d, 'black');
// A small letter box on a black post: a red iron case under a cap with a lip, its slot, door and white plate of times towards +o (P36). u, o: the post's middle; y: the ground; foot, head: the case's.
export function letterBoxOnPost(m, f, u, o, y, { foot, head, wide = 0.37, deep = 0.3 }) {
  if (m.level < 1) return; const a = u - wide / 2, b = u + wide / 2, p = o + deep / 2, B = (q, r, s, t, v, w, look, c = 0.006) => block(m, f, q, r, s, t, v, w, look, { c, back: true });
  m.mesh.bar(f.at(u, o - 0.02, y - 0.1), f.at(u, o - 0.02, foot), 0.038, POST_IRON, m.level > 2 ? 12 : 5); if (m.level < 2) { m.box(f, a, b, o - deep / 2, p, foot, head, POST_RED, { back: true, under: true }); return; }
  B(a, b, o - deep / 2, p, foot, head - 0.05, POST_RED, 0.014); B(a - 0.02, b + 0.02, o - deep / 2 - 0.01, p + 0.05, head - 0.05, head, POST_RED, 0.016); if (m.level < 3) return;
  B(a + 0.03, b - 0.03, p, p + 0.012, foot + 0.04, head - 0.19, POST_RED); m.box(f, a + 0.05, b - 0.05, p, p + 0.022, head - 0.135, head - 0.1, POST_IRON, { under: true }); B(a + 0.03, b - 0.03, p, p + 0.03, head - 0.098, head - 0.08, POST_RED);
  B(u + 0.02, b - 0.05, p + 0.012, p + 0.02, foot + 0.1, foot + 0.32, gloss(0xe9e9e4), 0.002); writing(m, f, u + 0.03, b - 0.06, foot + 0.11, foot + 0.31, p + 0.022, POST_IRON, 0.028); m.box(f, a + 0.06, a + 0.085, p + 0.012, p + 0.024, foot + 0.2, foot + 0.24, gloss(0xb9a86a), { under: true });
}

// An old street lamp on a wall (by the Bishop & Wolf's sign, P114): an arm out from a plate, and on its end a black cup, a pale glass that widens upward and a broad flat hood. u: where its arm leaves the wall, at height y; out: how long the arm is; high: from the arm to the hood.
export function hoodedWallLamp(m, f, u, y, { o = 0, out = 0.5, high = 0.5, hood = 0.26, look = gloss(0x24262a, 'black'), glass = gloss(0xe2dfd2, 'cream') } = {}) {
  if (m.level < 2) return; const [x, , z] = f.at(u, o + out, 0), sides = m.level > 2 ? 14 : 7, turn = (rings, l) => m.mesh.lathe({ x, z, sides, rings: rings.map(([r, h]) => [r, y + h * (high / 0.5)]), ...l }); m.box(f, u - 0.05, u + 0.05, o, o + 0.03, y - 0.1, y + 0.1, look, { under: true });
  m.mesh.bar(f.at(u, o, y), f.at(u, o + out, y), 0.018, look, 6); m.mesh.bar(f.at(u, o + 0.02, y + 0.08), f.at(u, o + out * 0.45, y), 0.01, look, 5);
  turn([[0.02, -0.03], [0.05, 0], [0.045, 0.06], [0.09, 0.09], [0.095, 0.16], [0.06, 0.17]], look); turn([[0.085, 0.16], [0.12, 0.3], [0.125, 0.42]], glass); turn([[0.13, 0.405], [hood, 0.42], [hood, 0.432], [0.12, 0.47], [0.03, 0.49], [0.025, 0.53], [0.001, 0.535]], look);
}

// A plain white box under a window for flowers, on two small brackets (the Bishop & Wolf, P114): u0 to u1, its rim at y, full of earth.
export function sillBox(m, f, u0, u1, y, { o = 0, out = 0.22, high = 0.2, look = gloss(0xe9eae6) } = {}) {
  m.box(f, u0, u1, o, o + out, y - high, y, look, { under: true }); if (m.level < 3) return; m.box(f, u0 + 0.02, u1 - 0.02, o + 0.02, o + out - 0.02, y, y + 0.002, of('concrete', 0x3c3229)); for (const u of [u0 + 0.12, u1 - 0.16]) m.box(f, u, u + 0.04, o, o + out * 0.7, y - high - 0.05, y - high, look, { under: true });
}

const AWNING_CASE = gloss(0xeceeec), AWNING_STRIPES = [of('render', 0x2c6b4c), of('render', 0xe3e1d2)];
// A shop's roller awning on a wall at o (the old Bryher Stores, P270, P1676): its roller in a white case along [from, to] at height y, an end plate each side; `out`: where its front bar is, one or more lengths of it
// [[u, o, y], [u, o, y]], for it may hang askew with one arm out and the other folded; striped cloth runs from the case down to each length, with a scalloped valance along it, `drop` deep (a length may have its own: [a, b, [from u, to u] on the roller, deep]), and arms from the wall. stripes: two looks; pitch: how wide a stripe is.
export function rollerAwning(m, f, { from, to, y, o = 0, out, drop = 0.24, stripes = AWNING_STRIPES, pitch = 0.17, look = AWNING_CASE, arms = [] }) {
  if (m.level < 1) { for (const [a, b] of out) m.flat(f, [[a[0], o + 0.1, y], [b[0], o + 0.1, y], b, a], [0, 0.5, 1], stripes[0]); return; } const near = m.level > 2;
  m.box(f, from, to, o, o + 0.14, y - 0.08, y + 0.08, look, { under: true, back: true }); if (near) for (const u of [from - 0.02, to - 0.02]) { m.box(f, u, u + 0.05, o, o + 0.2, y - 0.13, y + 0.13, look, { under: true, back: true }); for (const d of [-0.07, 0.07]) m.box(f, u + 0.01, u + 0.04, o + 0.2, o + 0.206, y + d - 0.012, y + d + 0.012, ENAMEL); }
  const both = (pts, n, l) => { m.flat(f, pts, n, l); m.flat(f, pts.map((p) => p.map((v, i) => v - n[i] * 0.004)), n.map((v) => -v), l); };
  for (const [a, b, top, deep = drop] of out) {
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]), n = near ? Math.max(2, Math.round(long / pitch)) : m.level > 1 ? Math.max(2, Math.round(long / pitch)) : 1, at = (t) => a.map((v, i) => v + (b[i] - v) * t), [p, q] = top ?? [Math.max(from, Math.min(a[0], to)), Math.min(to, Math.max(b[0], from))], roll = (t) => [p + (q - p) * t, o + 0.12, y + 0.05];
    for (let i = 0; i < n; i++) { const s = i / n, t = (i + 1) / n, l = stripes[i % 2]; both([roll(s), roll(t), at(t), at(s)], [0, 0.45, 0.9], l); const c = near ? 4 : 1, e = (v) => { const g = at(v), k = deep * (0.78 + 0.22 * Math.abs(Math.sin(((v * n) / 2) * Math.PI))); return [g[0], g[1] + 0.03 * Math.sin(v * long * 9), g[2] - k]; }; for (let j = 0; j < c; j++) { const v = s + ((t - s) * j) / c, w = s + ((t - s) * (j + 1)) / c; both([at(v), at(w), e(w), e(v)], [0, 1, 0], l); } }
    if (m.level > 1) { m.mesh.bar(f.at(...a), f.at(...b), 0.035, look, near ? 8 : 4); if (near) for (const g of [a, b]) m.box(f, g[0] - 0.03, g[0] + 0.03, g[1] - 0.06, g[1] + 0.06, g[2] - 0.1, g[2] + 0.06, look, { under: true, back: true }); }
  }
  if (near) for (const arm of arms) for (let i = 1; i < arm.length; i++) m.mesh.bar(f.at(...arm[i - 1]), f.at(...arm[i]), 0.02, look, 6);
}

// A hayrack basket on a wall: a long half round of iron hoops lined with coir, u0 to u1, its rim at y (P1163).
export function hayrackBasket(m, f, u0, u1, y, { deep = 0.2, high = 0.2, iron = of('concrete', 0x2e2b29), coir = [0x6b4a35, 0x5d402e, 0x775440] } = {}) {
  if (m.level < 2) return; const n = 5, P = (u, i, k = 1) => { const t = (i / n) * (Math.PI / 2); return [u, Math.cos(t) * deep * k, y - Math.sin(t) * high * k]; }, bays = Math.max(3, Math.round((u1 - u0) / 0.09));
  for (let j = 0; j < bays; j++) { const a = u0 + ((u1 - u0) * j) / bays, b = u0 + ((u1 - u0) * (j + 1)) / bays, look = of('concrete', coir[j % coir.length]); for (let i = 0; i < n; i++) { const t = ((i + 0.5) / n) * (Math.PI / 2); m.flat(f, [P(a, i, 0.9), P(b, i, 0.9), P(b, i + 1, 0.9), P(a, i + 1, 0.9)], [0, Math.cos(t), -Math.sin(t)], look); } if (m.level > 2) for (let i = 0; i < n; i++) m.mesh.bar(f.at(...P(a, i)), f.at(...P(a, i + 1)), 0.005, iron, 4); }
  for (const [u, s] of [[u0, -1], [u1, 1]]) m.flat(f, [[u, 0, y], ...[0, 1, 2, 3, 4, 5].map((i) => P(u, i, 0.9))], [s, 0, 0], of('concrete', coir[1]));
  m.flat(f, [[u0, 0, y - 0.03], [u1, 0, y - 0.03], [u1, deep * 0.9, y - 0.03], [u0, deep * 0.9, y - 0.03]], [0, 0, 1], of('concrete', 0x3b2f27)); for (const [p, q] of [[[u0, deep, y], [u1, deep, y]], [[u0, 0, y], [u0, deep, y]], [[u1, 0, y], [u1, deep, y]]]) m.mesh.bar(f.at(...p), f.at(...q), 0.009, iron, 4);
}

// A trough for plants standing against a wall: open at its top, earth in it, its sides leaning out a little as they rise (P1163). Its back stands at o.
export function plantTrough(m, f, { u0, u1, o = 0.02, deep = 0.26, y0, y1, look = of('concrete', 0x8c4f3a), lean = 0.03, rim = 0.02 }) {
  if (m.level < 2) return; const p = o + deep, t = y1 - 0.035, k = lean, V = { a: [u0 + k, o, y0], b: [u1 - k, o, y0], c: [u1 - k, p - k, y0], d: [u0 + k, p - k, y0], A: [u0, o, y1], B: [u1, o, y1], C: [u1, p, y1], D: [u0, p, y1] };
  m.flat(f, [V.d, V.c, V.C, V.D], [0, 1, -0.1], look); m.flat(f, [V.a, V.d, V.D, V.A], [-1, 0, 0], look); m.flat(f, [V.b, V.c, V.C, V.B], [1, 0, 0], look); m.flat(f, [[u0, o, t], [u1, o, t], [u1, p, t], [u0, p, t]], [0, 0, 1], of('concrete', 0x3a3029));
  for (const [a, b, c, d] of [[u0 - rim, u1 + rim, p - 0.015, p + rim], [u0 - rim, u0 + 0.02, o, p], [u1 - 0.02, u1 + rim, o, p]]) m.box(f, a, b, c, d, y1 - 0.05, y1 + 0.008, look, { under: true, back: true });
}

const ARMS = { field: gloss(0xe9e6dd), red: gloss(0x96463c), rose: gloss(0xb98a80), dark: gloss(0x4a4640), pale: gloss(0xcfc4b4) };
// The arms of Trinity House cast flat and painted, as they stand on its lights, stores and cottages (P698, P232): a white shield with a red cross and a ship under sail in each quarter, a helm with a lion on it above, a ribbon for the motto below.
// u, y: the shield's middle; w: its width; the whole stands about 1.2 w over it and 0.75 w under.
export function trinityArms(m, f, u, o, y, { w = 0.3, tones = ARMS } = {}) {
  if (m.level < 1) return; const P = (pts, d, look) => m.flat(f, pts.map(([a, h]) => [u + a * w, o + d, y + h * w]), [0, 1, 0], look), R = (a, b, p, q, d, look) => P([[a, p], [b, p], [b, q], [a, q]], d, look), { field, red, rose, dark, pale } = tones;
  P([[-0.5, -0.1], [-0.3, -0.45], [0, -0.62], [0.3, -0.45], [0.5, -0.1], [0.5, 0.5], [-0.5, 0.5]], 0.02, field); R(-0.09, 0.09, -0.57, 0.5, 0.024, red); R(-0.5, 0.5, -0.02, 0.15, 0.024, red); if (m.level < 2) { R(-0.3, 0.3, 0.56, 1.15, 0.02, red); return; }
  for (const [a, h] of [[-0.29, 0.2], [0.29, 0.2], [-0.27, -0.3], [0.27, -0.3]]) { P([[a - 0.13, h + 0.06], [a - 0.08, h], [a + 0.08, h], [a + 0.13, h + 0.06]], 0.026, dark); for (const [e, k] of [[-0.06, 0.15], [0.01, 0.2], [0.07, 0.14]]) R(a + e - 0.025, a + e + 0.025, h + 0.07, h + 0.07 + k * 0.85, 0.026, dark); }
  P([[-0.2, 0.54], [0.2, 0.54], [0.17, 0.78], [0, 0.86], [-0.17, 0.78]], 0.022, pale); for (const s of [-1, 1]) { const Q = (pts, look) => P(s > 0 ? pts : pts.map(([a, h]) => [-a, h]).reverse(), 0.018, look); Q([[0.17, 0.56], [0.52, 0.6], [0.6, 0.85], [0.42, 0.98], [0.2, 0.84]], rose); Q([[0.52, 0.5], [0.72, 0.3], [0.7, 0.62], [0.56, 0.7]], rose); Q([[0.5, -0.1], [0.66, -0.25], [0.68, 0.1], [0.5, 0.2]], rose); }
  P([[-0.14, 0.88], [0.15, 0.88], [0.16, 1.02], [0.06, 1.2], [-0.05, 1.22], [-0.15, 1.08]], 0.024, red); const B = [[-0.6, -0.55], [-0.35, -0.66], [0, -0.72], [0.35, -0.66], [0.6, -0.55]]; for (let i = 1; i < 5; i++) P([[B[i - 1][0], B[i - 1][1] - 0.13], [B[i][0], B[i][1] - 0.13], B[i], B[i - 1]], 0.022, pale);
}

// A bracket of thin iron for a hanging basket, its basket taken in (Trinity Cottages, P698): a flat bar down the wall, an arm `out` long with a hook at its end and a scroll under it. u, o: on the wall; y: the arm.
export function bareBracket(m, f, u, o, y, { out = 0.3, look = IRON_SLACKWIRE } = {}) {
  if (m.level < 2) return; const b = (p, q, r = 0.008) => m.mesh.bar(f.at(u, o + p[0], y + p[1]), f.at(u, o + q[0], y + q[1]), r, look, 4), ring = (c, h, r, a0, a1) => { const n = m.level > 2 ? 8 : 4, P = (i) => { const a = a0 + ((a1 - a0) * i) / n; return [c + r * Math.cos(a), h + r * Math.sin(a)]; }; for (let i = 1; i <= n; i++) b(P(i - 1), P(i), 0.006); };
  b([0.01, -0.28], [0.01, 0.04], 0.011); b([0.01, 0], [out, 0]); ring(out, 0.03, 0.03, -1.57, 2.2); ring(0.1, -0.1, 0.09, -2.4, 2.4); ring(out * 0.62, -0.06, 0.055, 0.6, 5.2); b([0.01, -0.26], [out * 0.7, -0.01], 0.006);
}

const GLOBE_WHITE = gloss(0xe9e9e4);
// A white glass globe on a short arm by a door (the Island Hall, P1660): its middle at u, y, r its radius, standing out from the wall at o.
export function globeLamp(m, f, u, o, y, { r = 0.14, look = GLOBE_WHITE, arm = gloss(0xc9cac6) } = {}) {
  if (m.level < 1) return; const out = o + r + 0.05, n = m.level > 2 ? 10 : 4, [x, , z] = f.at(u, out, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 18 : 7, rings: Array.from({ length: n + 1 }, (_, i) => { const a = -1.5708 + (3.1416 * i) / n; return [Math.max(0.004, r * Math.cos(a)), y + r * Math.sin(a)]; }), ...look }); if (m.level > 1) m.box(f, u - 0.05, u + 0.05, o, out - r * 0.8, y - 0.06, y + 0.06, arm, { under: true });
}

const EU_BLUE = of('render', 0x1b2860), EU_GOLD = of('render', 0xe6c93f);
// The flag of Europe as it is printed on a board: twelve gold stars in a ring on blue, from u0 to u1 and y0 to y1 on a face at o. Plain blue from further off.
export function europeanFlag(m, f, u0, u1, y0, y1, o, { blue = EU_BLUE, gold = EU_GOLD } = {}) {
  if (m.level < 2) return; m.flat(f, [[u0, o, y0], [u1, o, y0], [u1, o, y1], [u0, o, y1]], [0, 1, 0], blue); if (m.level < 3) return; const c = (u0 + u1) / 2, h = y1 - y0, mid = (y0 + y1) / 2;
  for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, x = c + Math.cos(a) * h / 3, y = mid + (Math.sin(a) * h) / 3, P = (k, r) => [x + r * h * Math.sin((k * Math.PI) / 5), o + 0.003, y + r * h * Math.cos((k * Math.PI) / 5)]; for (let k = 0; k < 5; k++) m.flat(f, [[x, o + 0.003, y], P(2 * k - 1, 0.018), P(2 * k, 0.045), P(2 * k + 1, 0.018)], [0, 1, 0], gold); }
}

// A round white lamp against a wall, a shallow drum with its glass bowed out a little (the Community Centre on Bryher, P1575). r: half its width.
export function drumLamp(m, f, u, o, y, { r = 0.16, deep = 0.09, look = gloss(0xe9e9e4), glass = gloss(0xf4f2e8) } = {}) {
  if (m.level < 2) return; const n = m.level > 2 ? 24 : 10, at = (q, i, d) => [u + q * Math.cos((i / n) * 6.2832), o + d, y + q * Math.sin((i / n) * 6.2832)];
  for (let i = 0; i < n; i++) { const t = ((i + 0.5) / n) * 6.2832, c = Math.cos(t), s = Math.sin(t); m.flat(f, [at(r, i, 0), at(r, i + 1, 0), at(r, i + 1, deep * 0.6), at(r, i, deep * 0.6)], [c, 0, s], look); m.flat(f, [at(r, i, deep * 0.6), at(r, i + 1, deep * 0.6), at(r * 0.88, i + 1, deep * 0.7), at(r * 0.88, i, deep * 0.7)], [c * 0.3, 1, s * 0.3], look); m.flat(f, [at(r * 0.88, i, deep * 0.7), at(r * 0.88, i + 1, deep * 0.7), [u, o + deep, y]], [c * 0.2, 1, s * 0.2], glass); }
}

const PLATE = gloss(0x14181d, 'black'), GILT = of('render', 0xbfb391);
// A cast name plate whose top rises in a shallow bow to a small shield with bars across it, in a thin raised rim (Higher Trenoweth, P335). u, y: the middle of its foot; wide, high: its own, the shield not counted; lines: [name, height of its foot over the plate's, how wide, how high its capitals].
export function crestedPlate(m, f, u, y, lines, { o = 0, wide = 0.8, high = 0.36, rise = 0.11, deep = 0.03, look = PLATE, letters = GILT } = {}) {
  if (m.level < 2) return; const n = m.level > 2 ? 14 : 6, rim = (g) => [[u - wide / 2 + g, y + g], [u + wide / 2 - g, y + g], ...Array.from({ length: n + 1 }, (_, i) => { const k = 1 - (2 * i) / n; return [u + k * (wide / 2 - g), y + high - rise * k * k - g]; })], A = rim(0), B = rim(0.018), put = (R, d) => R.map(([a, b]) => [a, o + d, b]), dim = { ...look, color: look.color.map((v) => v * 1.5) };
  m.flat(f, put(B, deep - 0.006), [0, 1, 0], look); const P = put(A, deep), Q = put(B, deep), W = put(A, 0); for (let i = 0; i < A.length; i++) { const j = (i + 1) % A.length; m.flat(f, [P[i], P[j], Q[j], Q[i]], [0, 1, 0], dim); m.flat(f, [W[i], W[j], P[j], P[i]], [A[j][1] - A[i][1], 0, A[i][0] - A[j][0]], look); }
  const h = high * 0.5, w = h * 0.84, c = y + high - h * 0.36, shield = [[-0.5, 0.5], [-0.5, 0], [-0.3, -0.34], [0, -0.5], [0.3, -0.34], [0.5, 0], [0.5, 0.5]], ring = (k, d) => shield.map(([a, b]) => [u + a * w * k, o + d, c + b * h * k]), S = ring(1, deep + 0.022), T = ring(1, 0); m.flat(f, S, [0, 1, 0], dim); m.flat(f, ring(0.84, deep + 0.023), [0, 1, 0], look); for (let i = 0; i < S.length; i++) { const j = (i + 1) % S.length; m.flat(f, [T[i], T[j], S[j], S[i]], [S[i][2] - S[j][2], 0, S[j][0] - S[i][0]], look); }
  if (m.level > 2) for (const k of [0.28, 0.1, -0.08]) m.box(f, u - w * 0.34, u + w * 0.34, o + deep + 0.02, o + deep + 0.027, c + h * k, c + h * (k + 0.07), letters, { under: true });
  for (const [name, at, across, tall] of lines) lettering(m, f, name, { mid: u, o: o + deep + 0.001, y: y + at, high: tall, wide: across, look: letters });
}

// An old air conditioner let through a wall high up (the hospital, P33): a white steel box on a black iron tray, brown grilles in its front and in its side towards more u. u0..u1, y0..y1: its front; out: how far it stands out.
export function airBox(m, f, { u0, u1, y0, y1, out = 0.52, look = gloss(0xe9ebe9), grille = of('render', 0x6a3a26), iron = gloss(0x1f1d1c, 'black') }) {
  if (m.level < 1) return; m.box(f, u0, u1, 0, out, y0, y1, look, { under: true }); m.box(f, u0 + 0.06, u1 + 0.05, 0, out + 0.03, y0 - 0.07, y0, iron, { under: true }); if (m.level < 2) return;
  const g = f.across(u1, 0, 1), h = y1 - y0, set = (e, a, b, o) => { m.box(e, a, b, o, o + 0.006, y0 + h * 0.14, y1 - h * 0.14, grille); if (m.level > 2) for (let k = 0; k < 9; k++) { const y = y0 + h * (0.17 + 0.08 * k); m.box(e, a, b, o + 0.006, o + 0.016, y, y + h * 0.03, { ...grille, color: grille.color.map((v) => v * 0.55) }, { under: true }); } };
  set(f, u0 + (u1 - u0) * 0.45, u1 - 0.04, out); set(g, -out + 0.12, -out * 0.35, 0);
}

// A round ship's lamp on a wall, its glass behind a cage of two hoops and a cross (Harry's Lookout, P1385, P1422): its middle at u, y, the wall at o, r half its width.
export function cagedLamp(m, f, u, y, { o = 0, r = 0.13, look = gloss(0x3a3f43, 'grey'), glass = gloss(0xcfd0c6) } = {}) {
  if (m.level < 2) return; const n = m.level > 2 ? 18 : 8, P = (q, t, d) => [u + q * Math.cos(t), o + d, y + q * Math.sin(t)], T = Array.from({ length: n + 1 }, (_, i) => (i * 2 * Math.PI) / n), disc = (q, d, l) => m.flat(f, T.slice(0, n).map((t) => P(q, t, d)), [0, 1, 0], l);
  const side = (q, d, e, k, l) => { for (let i = 0; i < n; i++) m.flat(f, [P(q, T[i], d), P(q, T[i + 1], d), P(k, T[i + 1], e), P(k, T[i], e)], [Math.cos(T[i]), 0.3, Math.sin(T[i])], l); };
  side(r, 0, 0.05, r, look); disc(r, 0.05, look); side(r * 0.74, 0.05, 0.095, r * 0.55, glass); disc(r * 0.55, 0.095, glass); if (m.level < 3) return;
  const bar = (p, q) => m.mesh.bar(f.at(...p), f.at(...q), 0.007, look, 5); for (const [q, d] of [[r * 0.82, 0.075], [r * 0.46, 0.112]]) for (let i = 0; i < n; i++) bar(P(q, T[i], d), P(q, T[i + 1], d));
  for (const t of [Math.PI / 4, (3 * Math.PI) / 4]) for (const s of [0, Math.PI]) { bar(P(r * 0.9, t + s, 0.05), P(r * 0.8, t + s, 0.085)); bar(P(r * 0.8, t + s, 0.085), P(r * 0.4, t + s, 0.115)); bar(P(r * 0.4, t + s, 0.115), P(0, t, 0.12)); }
}

// A sign of capitals one above another on an upright board (the museum's, P1568): the board from u0 to u1, y0 to y1, its face at o; strip: the paler band the letters stand on, [u0, u1, y0, y1]; names: each letter's name in `lettering`, from the top; high: of a letter.
export function letterColumn(m, f, { u0, u1, y0, y1, o = 0, thick = 0.05, board = gloss(0x3c1d1f), strip, pale = gloss(0xdddcd3), names, high, look = gloss(0x1b1b1d, 'black') }) {
  if (m.level < 1) return; m.box(f, u0, u1, o - thick, o, y0, y1, board, { under: true }); const [a, b, p, q] = strip ?? [u0, u1, y0, y1]; if (strip) m.box(f, a, b, o, o + 0.012, p, q, pale, { under: true });
  const step = (q - p) / names.length; names.forEach((n, i) => lettering(m, f, n, { mid: (a + b) / 2, o: o + 0.014, y: q - step * (i + 0.5) - high / 2, high, look }));
}

// Large cloth pennants on a cord under a beam, each its own print (the Island Hall's opening, St Agnes): hung in loops between the places `line`, [u, o, y]; gap: from one to the next; wide, long: of each; looks: their colours as hex.
export function pennants(m, f, line, { gap = 0.55, wide = 0.25, long = 0.36, dip = 0.12, looks = [0xe3ded2, 0xa9384a, 0xd8cf8a, 0xb5475a, 0xdde0e0, 0x7d3040, 0xcfc6d6], seed = 1 } = {}) {
  if (m.level < 2) return; const cloth = clothOn(m.mesh); for (let k = 1; k < line.length; k++) { const [a, b] = [line[k - 1], line[k]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / gap)), at = (t, d = 0) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - dip * 4 * t * (1 - t) - d], h = wide / 2 / L; if (m.level > 2) for (let i = 0; i < n * 2; i++) m.mesh.bar(f.at(...at(i / n / 2)), f.at(...at((i + 1) / n / 2)), 0.004, of('render', 0xdcd8ce), 3);
    const [p, , q] = f.at(...a), [r, , s] = f.at(...b), across = [-(s - q) / L, (r - p) / L]; // square to the cord, level
    for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, c = seed + k * 17 + i, look = of('render', looks[Math.floor(chance(c * 3.3) * looks.length)]), one = [[t - h, 0], [t + h, 0], [t + (chance(c) - 0.5) * h * 0.5, long * (0.9 + 0.2 * chance(c + 5))]].map(([g, d]) => cloth.hung(f.at(...at(g, d)), across, g * L, d, true)); for (const face of [one, [...one].reverse()]) m.mesh.poly(face, look); } }
  cloth.done();
}

// The little flags of a string across a street: letters are colours, rows from the top, as wide and as high as `w` and `h` say (even, if not); tail: a pennant, this much longer and drawn in to a point.
const SIGNAL = { W: 0xeeece6, B: 0x24408f, R: 0xc4283a, Y: 0xe8c53a, K: 0x1d1e22, O: 0xe07a34 }, EQUAL_ARMS = [0.39, 0.22, 0.39];
const STRUNG = {
  piran: [{ rows: ['KWK', 'WWW', 'KWK'], w: EQUAL_ARMS, h: EQUAL_ARMS }], // the black flag with a white cross of St Piran, Cornwall's
  signal: [{ rows: ['BWBW', 'WBWB', 'BWBW', 'WBWB'] }, { rows: ['B', 'W', 'R', 'W', 'B'] }, { rows: ['WR'] }, { rows: ['R'], tail: 1.6 }, { rows: ['YB'] }, { rows: ['RWB'] }, { rows: ['RW', 'WR'] }, { rows: ['WBW', 'BBB', 'WBW'], w: EQUAL_ARMS, h: EQUAL_ARMS }, { rows: ['WR'], tail: 1.5 }, { rows: ['B', 'W', 'B'] }, { rows: ['BBB', 'BWB', 'BBB'] },
    { rows: ['B', 'R'] }, { rows: ['YK', 'KY'] }, { rows: ['RYR', 'YYY', 'RYR'], w: EQUAL_ARMS, h: EQUAL_ARMS }, { rows: ['WWW', 'WBW', 'WWW'] }, { rows: ['RWR'], tail: 1.5 }, { rows: ['RWWWR', 'WRWRW', 'WWRWW', 'WRWRW', 'RWWWR'] }, { rows: ['BBB', 'BWB', 'BRB', 'BWB', 'BBB'], w: [0.2, 0.6, 0.2] }, { rows: ['WB'] }, { rows: ['YBYBYB'] }], // the flags ships signal with
  gala: [{ rows: ['R', 'W', 'B'] }, { rows: ['WRW', 'RRR', 'WRW'], w: EQUAL_ARMS, h: EQUAL_ARMS }, { rows: ['O'] }, { rows: ['BWRWB', 'WWRWW', 'RRRRR', 'WWRWW', 'BWRWB'], w: [0.3, 0.12, 0.16, 0.12, 0.3], h: [0.3, 0.12, 0.16, 0.12, 0.3] }, { rows: ['R'] }],
};
// A string of little flags from a to b, places in the world [x, y, z], over a street or along a front; the wind swings them. flags: `signal` (Silver Street, P1400), `piran` (P1134, P1124), `gala`, several for a mixture,
// or colours as hex for plain triangles (the Parade, P309); dip: how far its middle hangs, gap: from one flag to the next, wide, long: of each, wall: there is a wall close behind, on the side away from `n`.
export function streetBunting(m, a, b, { flags = ['signal'], dip = 0.3, gap = 0.31, wide = 0.19, long = 0.22, wall = null, seed = 1 } = {}) {
  if (m.level < 2) return; const L = Math.hypot(b[0] - a[0], b[2] - a[2]), t = [(b[0] - a[0]) / L, (b[2] - a[2]) / L], n = wall ?? [-t[1], t[0]], many = Math.max(1, Math.round(L / gap)), plain = typeof flags[0] === 'number', kinds = plain ? flags : flags.flatMap((k) => STRUNG[k]), cloth = clothOn(m.mesh);
  const at = (u, d = 0) => { const k = u / L; return [a[0] + t[0] * u, a[1] + (b[1] - a[1]) * k - dip * 4 * k * (1 - k) - d, a[2] + t[1] * u]; }, face = (q, look) => { const p = q.map(([u, d]) => cloth.hung(at(u, d), n, u, d, !wall)); m.mesh.poly(p, look); if (!wall) m.mesh.poly([...p].reverse(), look); }, turn = -t[1] * n[0] + t[0] * n[1] > 0; // which way round a face is seen from n
  for (let i = 0, k = m.level > 2 ? many : Math.ceil(many / 3); i < k; i++) m.mesh.bar(at((L * i) / k), at((L * (i + 1)) / k), m.level > 2 ? 0.003 : 0.006, of('render', 0xd8d6d0), 3);
  for (let i = 0; i < many; i++) {
    const c = seed * 31 + i, u = (L * (i + 0.5)) / many + 0.03 * (chance(c) - 0.5), kind = kinds[plain ? i % kinds.length : Math.floor(chance(c * 3.7) * kinds.length)], put = (q, look) => face(turn ? q : [...q].reverse(), look);
    if (plain) { put([[u - wide / 2, 0], [u, long], [u + wide / 2, 0]], of('render', kind)); continue; }
    const { rows, tail = 1 } = kind, cols = rows[0].length, w = kind.w ?? Array(cols).fill(1 / cols), h = kind.h ?? Array(rows.length).fill(1 / rows.length), X = (x, y) => u + (x - 0.5) * wide * (tail > 1 ? 1 - 0.75 * y : 1);
    for (let r = 0, y = 0; r < rows.length; y += h[r++]) for (let q = 0, x = 0; q < cols; x += w[q++]) { let to = q; while (to + 1 < cols && rows[r][to + 1] === rows[r][q]) to++; let x1 = x; for (let e = q; e <= to; e++) x1 += w[e]; const y1 = y + h[r], l = long * tail; put([[X(x, y), y * l], [X(x, y1), y1 * l], [X(x1, y1), y1 * l], [X(x1, y), y * l]], of('render', SIGNAL[rows[r][q]])); for (; q < to; q++) x += w[q]; }
  }
  cloth.done();
}

const BOTTLE_BLUE = of('boards', 0x2f6b83), BOTTLE_WHITE = of('render', 0xf0f1ee);
// A low sign on a stake, its board cut like a bottle lying on its side, neck to the right, painted one colour with white words (by the lane below Higher Town, St Martin's, P800). u, o, y: where the stake stands, which way it looks: turn; long: of the whole bottle; stake: how high its belly hangs; words: [name in lettering.py, how wide, how far along the belly its middle is, how high over the belly's foot, the capitals' height], lengths as shares of `long`; mark: [along, up], a small white three-leaved sprig.
export function bottleSign(m, f, u, o, y, { turn = 0, long = 0.66, stake = 0.32, look = BOTTLE_BLUE, ink = BOTTLE_WHITE, words = [], mark = null } = {}) {
  if (m.level < 2) return; const g = turnedAt(f, u, o, turn), L = long, x0 = -0.37 * L, F = y + stake, P = [[0.03, 0], [0.57, 0], [0.68, 0.11], [0.74, 0.13], [0.995, 0.13], [0.995, 0.245], [0.74, 0.245], [0.68, 0.26], [0.57, 0.3], [0.03, 0.3], [0.008, 0.28], [0, 0.25], [0, 0.05], [0.008, 0.02]].map(([a, b]) => [x0 + a * L, F + b * L]), T = 0.014, side = (q) => q.map(([a, b]) => [a, b]);
  for (const s of [1, -1]) for (const q of [[P[0], P[1], P[8], P[9], P[10], P[11], P[12], P[13]], [P[1], P[2], P[7], P[8]], [P[2], P[3], P[6], P[7]], [P[3], P[4], P[5], P[6]]]) m.flat(g, side(q).map(([a, b]) => [a, s * T, b]), [0, s, 0], look); P.forEach(([a, b], i) => { const [c, d] = P[(i + 1) % P.length]; m.flat(g, [[a, -T, b], [c, -T, d], [c, T, d], [a, T, b]], [d - b, 0, a - c], look); });
  m.box(g, -0.055, 0.055, -T - 0.035, -T, y - 0.25, F + 0.2 * L, look, { back: true, under: true }); for (const [name, wide, mid, up, high] of words) lettering(m, g, name, { mid: x0 + mid * L, o: T + 0.002, y: F + up * L, high: high * L, wide: wide * L, look: ink });
  if (mark) for (let i = 0; i < 3; i++) { const a = 1.5 + i * 2.09, c = Math.cos(a), s = Math.sin(a), q = (r, w) => [x0 + mark[0] * L + (c * r - s * w) * L, T + 0.002, F + mark[1] * L + (s * r + c * w) * L]; m.flat(g, [q(0, 0), q(0.022, -0.012), q(0.046, 0), q(0.022, 0.012)], [0, 1, 0], ink); }
}

const SIGN_GREY = gloss(0x8d9193, 'grey'), SIGN_RED = gloss(0xb3221c, 'red');
// A road warning sign on a grey post at u, o on ground at y, its face along +o of f (P1696 has the back of one): a triangle, point up, `plates` small oblong plates under it, clamped to the post by rails. high: to its point; side: the triangle's. What it warns of is left off: a red border and white, no more.
export function triangleSign(m, f, u, o, y, { high = 2.6, side = 0.68, plates = 1, post: POST = SIGN_GREY } = {}) {
  const h = side * 0.866, t = y + high, low = t - h, tri = (k, d) => { const c = low + h / 3; return [[-side / 2, low], [side / 2, low], [0, t]].map(([a, b]) => [u + a * k, o + d, c + (b - c) * k]); }; m.mesh.bar(f.at(u, o - 0.035, y - 0.3), f.at(u, o - 0.035, t - h * 0.3), 0.032, POST, m.level > 2 ? 10 : 4);
  m.flat(f, tri(1, 0), [0, -1, 0], SIGN_GREY); m.flat(f, tri(1, 0.004), [0, 1, 0], SIGN_RED); if (m.level > 0.9) m.flat(f, tri(0.66, 0.009), [0, 1, 0], ENAMEL_WHITE);
  for (let i = 0; i < plates; i++) { const b = low - 0.07 - i * 0.28; m.box(f, u - side * 0.5, u + side * 0.5, o - 0.002, o + 0.004, b - 0.22, b, ENAMEL_WHITE, { under: true }); m.flat(f, [[u - side * 0.5, o - 0.003, b - 0.22], [u + side * 0.5, o - 0.003, b - 0.22], [u + side * 0.5, o - 0.003, b], [u - side * 0.5, o - 0.003, b]], [0, -1, 0], SIGN_GREY); if (m.level > 1) for (const e of [0.06, 0.16]) m.box(f, u - side * 0.42, u + side * 0.42, o - 0.022, o - 0.003, b - e - 0.02, b - e + 0.01, gloss(0x6d7173, 'grey'), { under: true, back: true }); }
  if (m.level > 1) for (const e of [0.1, 0.3]) m.box(f, u - side * (0.42 - e * 0.55), u + side * (0.42 - e * 0.55), o - 0.022, o - 0.001, low + e - 0.015, low + e + 0.015, gloss(0x6d7173, 'grey'), { under: true, back: true });
}

// A small weather station on a roof (P202): a thin mast with a cross of arms for the four winds, each with a knob, and at its head cups that turn and a fin. y0: the foot of the mast; high: its height.
export function weatherMast(m, f, u, o, y0, { high = 1.0, look = of('render', 0x3a3632) } = {}) {
  m.mesh.bar(f.at(u, o, y0), f.at(u, o, y0 + high), 0.014, { ...look, whole: true }, 5); if (m.level < 2) return; const y = y0 + high * 0.48;
  for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { m.mesh.bar(f.at(u, o, y), f.at(u + a * 0.17, o + b * 0.17, y), 0.006, look, 4); m.box(f, u + a * 0.19 - 0.022, u + a * 0.19 + 0.022, o + b * 0.19 - 0.022, o + b * 0.19 + 0.022, y - 0.028, y + 0.028, look, { back: true, under: true }); }
  m.mesh.bar(f.at(u - 0.13, o, y0 + high * 0.78), f.at(u + 0.1, o, y0 + high * 0.78), 0.007, look, 4); m.flat(f, [[u + 0.02, o, y0 + high * 0.74], [u + 0.12, o, y0 + high * 0.77], [u + 0.1, o, y0 + high * 0.82]], [0, 1, 0], look); m.flat(f, [[u + 0.02, o, y0 + high * 0.74], [u + 0.12, o, y0 + high * 0.77], [u + 0.1, o, y0 + high * 0.82]], [0, -1, 0], look); const [x, , z] = f.at(u - 0.13, o, 0); m.mesh.lathe({ x, z, sides: 10, rings: [[0.01, y0 + high * 0.72], [0.05, y0 + high * 0.75], [0.055, y0 + high * 0.8], [0.01, y0 + high * 0.83]], ...look });
}

// A small black coach lantern on a wall, hung close to it from a scroll: six dull panes between thin bars under a hood (Teania, P982). y: the middle of its glass.
export function wallLantern(m, f, u, y, { o = 0, size = 1, look = gloss(0x1f2022, 'black'), glass = gloss(0x6d6a5c, 'grey') } = {}) {
  if (m.level < 2) return; const k = size, c = o + 0.13 * k, [x, , z] = f.at(u, c, 0), sides = 6, ring = (rings, l) => m.mesh.lathe({ x, z, sides, rings: rings.map(([r, h]) => [r * k, y + h * k]), ...l });
  ring([[0.04, -0.13], [0.055, -0.12], [0.075, 0.09]], glass); ring([[0.095, 0.085], [0.1, 0.1], [0.05, 0.16], [0.02, 0.18], [0.012, 0.22]], look); ring([[0.012, -0.19], [0.03, -0.16], [0.05, -0.13], [0.056, -0.115]], look);
  for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.2832, p = (r, h) => [x + Math.cos(a) * r * k, y + h * k, z + Math.sin(a) * r * k]; m.mesh.bar(p(0.056, -0.12), p(0.078, 0.09), 0.006 * k, look, 4); }
  m.box(f, u - 0.03 * k, u + 0.03 * k, o, o + 0.02, y - 0.1 * k, y + 0.16 * k, look, { under: true }); m.mesh.bar(f.at(u, o, y - 0.05 * k), f.at(u, c, y - 0.17 * k), 0.009 * k, look, 5); m.mesh.bar(f.at(u, o, y + 0.13 * k), f.at(u, c, y + 0.2 * k), 0.008 * k, look, 5);
}
