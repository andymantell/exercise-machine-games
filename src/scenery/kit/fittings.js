// What is fixed to a house: aerials, lamps, name slates, meters, pipes.
import { block, chance } from '../kit.js';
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

// Small white lamps on a dark wire, hung in shallow loops from one point [u, o, y] of a frame to another.
export function fairyLights(m, f, line, seed = 1) { if (m.level < 3) return; const WIRE = gloss(0x202124, 'black'), LAMP = gloss(0xecebe4); const [a, b] = line, l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.round(l / 0.17), at = (i) => { const t = i / n, s = 0.05 * Math.abs(Math.sin(t * l * 1.9 + seed)); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - s]; }; for (let i = 0; i < n; i++) { const p = at(i), q = at(i + 1); m.mesh.bar(f.at(...p), f.at(...q), 0.003, WIRE, 3); m.mesh.bar(f.at(...p), f.at(p[0] + 0.01 * (chance(i + seed) - 0.5), p[1] + 0.008, p[2] - 0.032), 0.006, LAMP, 5); } }

// A thin round pipe through places [u, o, y], for a rain pipe that turns aside or runs out over a roof.
export const bentPipe = (m, f, places, look = LOOK.white, r = 0.034) => { if (m.level > 1) for (let i = 1; i < places.length; i++) m.mesh.bar(f.at(...places[i - 1]), f.at(...places[i]), r, look, m.level > 2 ? 10 : 5); };

const TARRED = of('concrete', 0x5d5346);
const STEPS = of('concrete', 0x3a3836);
// A telegraph pole at [x, z], from y0 to y1, with two short irons at its head; turn: which way those point.
export function telegraphPole(m, [x, z], y0, y1, { turn = 0.2, look = TARRED } = {}) {
  if (m.level < 1) return; m.mesh.bar([x, y0, z], [x, y1, z], 0.13, look, m.level > 2 ? 12 : 5); const c = 0.28 * Math.cos(turn), s = 0.28 * Math.sin(turn);
  if (m.level > 1) for (const d of [0.5, 0.9]) m.mesh.bar([x - c, y1 - d, z - s], [x + c, y1 - d, z + s], 0.025, STEPS, 5);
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
