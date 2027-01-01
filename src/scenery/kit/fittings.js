// What is fixed to a house: aerials, lamps, name slates, meters, pipes.
import { block, PAINTS } from '../kit.js';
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

// A lifebuoy in its red housing on a wall, or on a post's board, standing out from o: two shells with their corners rounded, and white arcs where the ring's shape stands in the lid. u, y: its middle
export function buoyBox(m, f, u, o, y, { w = 0.72, h = 0.8, deep = 0.2, look = gloss(0xc8201c) } = {}) {
  if (m.level < 1) return; if (m.level < 2) { m.box(f, u - w / 2, u + w / 2, o, o + deep, y - h / 2, y + h / 2, look, { under: true }); return; }
  const near = m.level > 2, c = 0.14, N = near ? 5 : 2, ring = (g, d) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].flatMap(([s, t], k) => Array.from({ length: N + 1 }, (_, i) => { const a = (k + i / N) * 1.5708; return [u + s * (w / 2 - c) + Math.cos(a) * (c - g), o + d, y + t * (h / 2 - c) + Math.sin(a) * (c - g)]; }));
  const lines = [[0.02, 0], [0, 0.02], [0, deep * 0.46], [0.02, deep * 0.49], [0.02, deep * 0.53], [0, deep * 0.56], [0, deep * 0.9], [0.035, deep]].map(([g, d]) => ring(g, d));
  for (let j = 1; j < lines.length; j++) lines[0].forEach((_, i) => { const k = (i + 1) % lines[0].length, mid = lines[j][i]; m.flat(f, [lines[j - 1][i], lines[j - 1][k], lines[j][k], lines[j][i]], [mid[0] - u, j === 7 ? 0.5 : 0, mid[2] - y], look); }); m.flat(f, lines.at(-1), [0, 1, 0], look);
  if (near) { const W = gloss(0xf0efec); for (const s of [1, -1]) for (let i = 0; i < 8; i++) { const a = (k) => s * (0.55 + (k / 8) * 2.04), P = (k, r) => [u + Math.cos(a(k)) * r * 0.9, o + deep + 0.003, y + Math.sin(a(k)) * r]; m.flat(f, [P(i, 0.17), P(i + 1, 0.17), P(i + 1, 0.3), P(i, 0.3)], [0, 1, 0], W); } block(m, f, u + w / 2 - 0.1, u + w / 2 - 0.05, o + deep - 0.01, o + deep + 0.015, y - 0.05, y + 0.03, PAINTS.black); }
}
