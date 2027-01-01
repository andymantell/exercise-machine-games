// What is fixed to a house: aerials, lamps, name slates, meters, pipes.
import { block, chance, timber } from '../kit.js';
import { Frame, LOOK } from '../parts.js';
import { gloss, of } from './basics.js';
import { lettering } from './lettering.js';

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

const BOX = of('render', 0xe2e3e1);
const RUBBER = of('render', 0x1d1e20);
// A white plastic meter box on a wall; stripe: a grey band across its door in place of a lock.
export function meterBox(m, f, u0, u1, y0, y1, stripe) { if (m.level < 1) return; block(m, f, u0, u1, 0, 0.24, y0, y1, BOX, { c: 0.012 }); if (m.level < 2) return; block(m, f, u0 - 0.012, u1 + 0.012, 0.19, 0.262, y0 + 0.01, y1 + 0.012, BOX, { c: 0.006 }); if (stripe) m.box(f, u0 + 0.16, u1 + 0.005, 0.25, 0.268, y0 + 0.36, y0 + 0.4, of('render', 0x6d7278)); else m.box(f, u0 + 0.08, u0 + 0.11, 0.25, 0.27, y1 - 0.22, y1 - 0.18, RUBBER); }

// Small white lamps on a dark wire, hung in shallow loops from one point [u, o, y] of a frame to another.
export function fairyLights(m, f, line, seed = 1) { if (m.level < 3) return; const WIRE = gloss(0x202124, 'black'), LAMP = gloss(0xecebe4); const [a, b] = line, l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.round(l / 0.17), at = (i) => { const t = i / n, s = 0.05 * Math.abs(Math.sin(t * l * 1.9 + seed)); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - s]; }; for (let i = 0; i < n; i++) { const p = at(i), q = at(i + 1); m.mesh.bar(f.at(...p), f.at(...q), 0.003, WIRE, 3); m.mesh.bar(f.at(...p), f.at(p[0] + 0.01 * (chance(i + seed) - 0.5), p[1] + 0.008, p[2] - 0.032), 0.006, LAMP, 5); } }

// A wooden telegraph pole, leaning a little, with step irons up it by turns and a black guard over the cable at its foot (P564). top: [u, o, y] of its head; guard: how high the cable's cover goes, and on which side along u.
export function telegraphPole(m, f, u, o, y, top, { r = 0.13, steps = 2.4, guard } = {}) {
  const W = timber(f, 0x8a8068, 'y', 3), n = m.level > 2 ? 12 : m.level > 1 ? 7 : 4, h = top[2] - y, at = (k, a = 0, b = 0) => f.at(u + (top[0] - u) * k + a, o + (top[1] - o) * k + b, y + h * k), rad = (k) => r * (1 - 0.3 * k); m.mesh.bar(at(-0.02), at(0.34), r * 0.97, W, n); m.mesh.bar(at(0.34), at(0.67), r * 0.86, W, n); m.mesh.bar(at(0.67), at(1), r * 0.75, W, n);
  if (m.level < 2) return; const I = gloss(0x4b4a46, 'black'); for (let q = steps, i = 0; q < h - 1; q += 0.42, i++) { const s = i % 2 ? 1 : -1, k = q / h, a = rad(k) * s * 0.8; m.mesh.bar(at(k, a), at(k, a + s * 0.14), 0.011, I, 5); m.mesh.bar(at(k, a + s * 0.14), at(k + 0.05 / h, a + s * 0.15), 0.011, I, 5); }
  m.mesh.bar(at(1), at(1 + 0.05 / h), r * 0.8, I, n); if (guard) { const [q, s] = guard, k = q / h, a = (v) => s * (rad(v) + 0.03); m.mesh.bar(at(0.06, a(0.06)), at(k, a(k)), 0.055, gloss(0x17191b, 'black'), n); m.mesh.bar(at(0, a(0)), at(0.06, a(0.06)), 0.045, gloss(0x9b9d9c, 'grey'), n); }
}

// A wire that hangs between two places [x, y, z], `sag` below the straight line at its middle.
export function wire(m, a, b, sag = 0.3, r = 0.008) { if (m.level < 2) return; const n = m.level > 2 ? 12 : 5, L = gloss(0x1d1e20, 'black'), P = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - 4 * sag * t * (1 - t), a[2] + (b[2] - a[2]) * t]; for (let i = 0; i < n; i++) m.mesh.bar(P(i / n), P((i + 1) / n), r, L, 4); }

// An enamelled oval sign with a rim, both faces, hung across a wall's line from a bracket or under a beam: its middle at u, y. words: [name in lettering.py, foot over the middle, capitals' height].
export function ovalSign(m, f, u, o, y, [wide, high], { face, rim = ENAMEL_WHITE, words = [] }) {
  if (m.level < 1) return; const n = m.level > 2 ? 36 : 14, T = 0.014, ring = (k, p) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.2832; return [u + (Math.cos(a) * wide * k) / 2, p, y + (Math.sin(a) * high * k) / 2]; });
  for (const s of [1, -1]) { m.flat(f, ring(1, o + s * T), [0, s, 0], rim); m.flat(f, ring(0.94, o + s * (T + 0.002)), [0, s, 0], face); } const p = ring(1, o + T), q = ring(1, o - T); for (let i = 0; i < n; i++) { const j = (i + 1) % n; m.flat(f, [p[i], p[j], q[j], q[i]], [Math.cos((i / n) * 6.2832), 0, Math.sin((i / n) * 6.2832)], rim); }
  for (const s of [1, -1]) { const g = s > 0 ? f : f.back(0, 0); for (const [name, foot, tall, across] of words) lettering(m, g, name, { mid: s * u, o: s * o + T + 0.0045, y: y + foot, high: tall, wide: across }); }
}

// A glazed notice board of oak on a wall, its doors side by side, papers pinned on a pale back (P702). papers: [u, y, wide, high, colour] over its lower left corner.
export function noticeBoard(m, f, u0, u1, y0, y1, { o = 0, doors = 2, papers = [], wood = 0x9a7040 } = {}) {
  if (m.level < 1) return; const W = timber(f, wood, 'u', u0), B = (a, b, p, q, c, d) => m.box(f, a, b, p, q, c, d, W, { under: true, back: true }), P = o + 0.055; m.box(f, u0, u1, o, P - 0.03, y0, y1, of('render', 0xd9cfae), { under: true }); if (m.level < 2) return;
  B(u0, u1, o, P, y0, y0 + 0.045); B(u0, u1, o, P, y1 - 0.045, y1); for (let i = 0; i <= doors; i++) { const u = u0 + ((u1 - u0 - 0.045) * i) / doors; B(u, u + 0.045, o, P, y0 + 0.045, y1 - 0.045); } m.box(f, u0 - 0.03, u1 + 0.03, o, P + 0.05, y1, y1 + 0.02, of('render', 0xc9ccc6), { under: true });
  for (const [u, y, w, h, c] of papers) m.flat(f, [[u0 + u, P - 0.026, y0 + y], [u0 + u + w, P - 0.026, y0 + y], [u0 + u + w, P - 0.026, y0 + y + h], [u0 + u, P - 0.026, y0 + y + h]], [0, 1, 0], of('render', c));
}
