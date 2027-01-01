// What is fixed to a house: aerials, lamps, name slates, meters, pipes.
import { PAINTS, block, chance } from '../kit.js';
import { Frame, LOOK, lin } from '../parts.js';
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
// A ball of small leaves and flowers in a wire basket, hung by chains from a bracket on the wall at o. y: the basket's rim.
export function basket(m, f, u, o, y, { r = 0.27, out = 0.34, leaf = [0x59693f, 0x46552f, 0x6c7a4c, 0x8b9168], bloom = [0xe6dfd8, 0xc9a5b4], seed = u * 7 } = {}) {
  if (m.level < 1) return; const c = o + out, [x, , z] = f.at(u, c, 0), near = m.level > 2, B = of('render', leaf[1]), b = y + 0.72;
  m.mesh.lathe({ x, z, sides: near ? 10 : 6, rings: [[0.02, y - r * 0.85], [r * 0.6, y - r * 0.6], [r * 0.86, y - 0.02], [r * 0.6, y + r * 0.45], [0.02, y + r * 0.6]], ...B, color: B.color.map((v) => v * 0.6) }); if (m.level < 2) return;
  m.mesh.bar(f.at(u, o, b), f.at(u, c + 0.05, b + 0.06), 0.016, PAINTS.black, 4); m.mesh.bar(f.at(u, o, b - 0.28), f.at(u, c - 0.06, b + 0.03), 0.012, PAINTS.black, 4); for (let i = 0; i < 3; i++) m.mesh.bar([x + Math.cos(i * 2.1) * r * 0.8, y, z + Math.sin(i * 2.1) * r * 0.8], f.at(u, c, b + 0.04), 0.005, PAINTS.black, 3);
  for (let i = 0, n = near ? 420 : 110; i < n; i++) {
    const a = chance(seed + i * 1.3) * 6.283, h = chance(seed + i * 2.7) * 1.75 - 0.95, k = Math.sqrt(Math.max(0, 1 - h * h * 0.8)), R = r * (0.92 + 0.22 * chance(seed + i * 4.1)), p = [x + Math.cos(a) * k * R, y + h * R * 0.95, z + Math.sin(a) * k * R], w = (near ? 0.022 : 0.045) * (0.8 + 0.6 * chance(seed + i)), e = chance(seed + i * 6.1) * 6.283, N = [Math.cos(a) * k, h + 0.35, Math.sin(a) * k], L = Math.hypot(...N), s = [-Math.sin(a), 0, Math.cos(a)];
    const q = (g, d) => [p[0] + s[0] * Math.cos(g) * d, p[1] + Math.sin(g) * d, p[2] + s[2] * Math.cos(g) * d], pick = chance(seed + i * 8.3), look = pick > 0.84 ? of('render', bloom[i % bloom.length]) : of('render', leaf[i % leaf.length]); m.mesh.blade([q(e, w), q(e + 2.1, w), q(e + 4.2, w * 1.3)], N.map((v) => v / L), look, h < -0.3 ? [0.6, 0.6, 0.8] : [0.8, 0.8, 1.1]);
  }
}
