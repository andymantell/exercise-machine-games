// Veronica Lodge on the Garrison, St Mary's (OpenStreetMap 233006940), the white house north of Hugh House: two floors of white render under a low hipped roof of old slates, two broad stacks with sloping caps and a row of pots, sashes, a flat-topped porch.
// Read from P1120 (its blank south end, the front above the hedge, roof and stacks), P442 (the whole front from across the bay, small) and P699 (roof and south end); cameras solved together with Hugh House and the laser survey.
// Measured small, to about 0.1 m: windows and stacks; the porch to about 0.3 m. Not in any photograph, so judged: the north end, the back, its low lean-to (outline from the map, height from the survey), what the porch and the sashes' panes are like.
// u runs along the front from its left (south) corner, o out to the east; heights are metres over mean sea level.
import { block } from '../kit.js';
import { lichen } from '../recipes.js';
import { Frame } from '../parts.js';
import { built, flipped, gloss, of, outward } from '../kit/basics.js';
import { slopedStack } from '../kit/chimneys.js';
import { downpipe } from '../kit/fittings.js';
import { hippedRoof } from '../kit/roofs.js';
import { wallGrowth } from '../kit/yardwalls.js';
import { boxSash } from '../kit/windows.js';

const F = new Frame(55.823, -536.196, -0.10048, -0.99494), L = 10.96, D = 8.3, B = F.back(0, 0), S = outward(F, 0, -1), N = outward(F, L, 1), FOOT = 29.3, FLOOR = 30.2, EAVE = 35.72;
const WALL = of('render', 0xf0f0ec), WHITE = gloss(0xf2f3f2), BLACK = gloss(0x232426, 'black'), FELT = of('concrete', 0x55554f), SILL = of('concrete', 0xc9c8c0), STEP = of('concrete', 0x8d8879);
const sash = (u, w, y0, y1, seed) => boxSash(u, u + w, y0, y1, 2, { frame: 0.065, deep: 0.1, seed }), FRONT = [[2.62, 0.78, 34.15, 35.34], [5.37, 0.78, 34.15, 35.34], [8.09, 0.78, 34.15, 35.34], [2.7, 0.95, 31.5, 32.95], [7.99, 0.95, 31.5, 32.95]].map((w, i) => sash(...w, 5 + i * 3));

function walls(m) {
  const some = m.level > 0.5, fine = m.level > 1, side = (f, a, b, o, holes) => { if (!fine) holes = holes.map((w) => ({ ...w, deep: 0.02 })); m.wall(f, { u0: a, u1: b, o, y0: FOOT, top: [[a, EAVE], [b, EAVE]], look: WALL, holes: some || o === 0 ? holes : [] }); if (fine) for (const w of holes) block(m, f, w.u0 - 0.1, w.u1 + 0.1, o - 0.08, o + 0.08, w.y0 - 0.09, w.y0, SILL, { c: 0.01 }); }, ends = (G) => [0, -D * G.s].sort((p, q) => p - q);
  side(F, 0, L, 0, FRONT); side(S.g, ...ends(S), 0, []); side(N.g, ...ends(N), 0, flipped(N.s, [sash(-2.6, 0.78, 34.15, 35.34, 31), sash(-6.3, 0.78, 34.15, 35.34, 33), sash(-2.6, 0.9, 31.5, 32.9, 35)]));
  side(B, -L, 0, D, flipped(-1, [sash(1.8, 0.78, 34.1, 35.3, 41), sash(5.2, 0.78, 34.1, 35.3, 43), sash(8.4, 0.78, 34.1, 35.3, 45), sash(8.2, 0.9, 31.5, 32.9, 47)])); // above the lean-to
  // the lean-to behind
  const a = 2.1, b = 5.4, o = D + 1.05, y = 32.75; m.wall(B, { u0: -b, u1: -a, o, y0: FOOT, top: [[-b, y], [-a, y]], look: WALL, holes: some ? [{ u0: -4.9, u1: -4.05, y0: FLOOR, y1: 32.2, style: 'door', leaf: 'half', paint: WHITE, deep: fine ? 0.08 : 0.02, sill: false, step: false }, sash(-3.3, 0.8, 31.2, 32.2, 49)] : [] });
  for (const [u, w] of [[a, -1], [b, 1]]) m.flat(F, [[u, -D, FOOT], [u, -o, FOOT], [u, -o, y], [u, -D, y + 0.35]], [w, 0, 0], WALL); m.flat(F, [[a - 0.08, -D, y + 0.37], [b + 0.08, -D, y + 0.37], [b + 0.08, -o - 0.1, y + 0.02], [a - 0.08, -o - 0.1, y + 0.02]], [0, -0.3, 1], of('slate', 0x6a675e));
  // the porch before the door: white, glazed over a low wall, under a dark flat lid
  const p = 5.25, q = 7.2, out = 1.45, top = 32.9; if (!some) { m.box(F, p, q, 0, out, FOOT, top, WALL); return; } const P = outward(F, p, -1), Q = outward(F, q, 1), light = (u0, u1) => ({ u0, u1, y0: 31.25, y1: top - 0.18, style: { split: [0.5] }, paint: WHITE, deep: fine ? 0.05 : 0.02, sill: false, ajar: false });
  m.wall(F, { u0: p, u1: q, o: out, y0: FOOT, top: [[p, top], [q, top]], look: WALL, holes: [{ u0: 5.75, u1: 6.7, y0: FLOOR, y1: 32.4, style: 'door', leaf: 'glazed', paint: WHITE, deep: fine ? 0.06 : 0.02, sill: false, step: false }] }); for (const G of [P, Q]) { const e = [0, out * G.s].sort((v, w) => v - w); m.wall(G.g, { u0: e[0], u1: e[1], y0: FOOT, top: [[e[0], top], [e[1], top]], look: WALL, holes: [light(e[0] + 0.25, e[1] - 0.25)] }); }
  m.box(F, p - 0.14, q + 0.14, 0, out + 0.16, top, top + 0.13, FELT, { under: true }); if (fine) { block(m, F, p - 0.14, q + 0.14, out + 0.1, out + 0.17, top - 0.02, top + 0.11, WHITE); block(m, F, 5.55, 6.9, out, out + 0.45, 29.6, FLOOR - 0.03, STEP, { c: 0.02 }); }
}

function roof(m) {
  const fine = m.level > 1, near = m.level > 2; hippedRoof(m, F, { u0: 0, u1: L, o0: 0, o1: -D, R: [[4.3, -D / 2], [7.1, -D / 2]], top: 37.88, eave: 35.8, over: 0.2, slate: [0x66645b, 0x6f6c62, 0x5d5b53, 0x77736a], growth: [0x8f8453, 0x9a8c55, 0x7e7656], grown: lichen({ ridge: 0.45, all: 0.16, seed: 4 }), wide: 0.28, gauge: 0.19, seed: 9, fascia: BLACK, hips: of('concrete', 0x77756c) });
  const stain = [0xb98a2e, 0xa97a2a, 0xc39a3c, 0x8f7a3a]; slopedStack(m, F, [1.92, 3.2, -4.57, -3.38], { foot: 35.9, top: 38.6, grown: stain, cap: of('concrete', 0x948c6a), seed: 3 }); slopedStack(m, F, [7.81, 9.1, -4.57, -3.38], { foot: 36.1, top: 38.6, grown: [0xb9b39c, 0xa9a187, 0xc4bfae], cap: of('concrete', 0xb0ac9f), clay: [0xbfa98c, 0xc9b79c, 0xb39a7c, 0xc4b092], seed: 7 });
  if (near) m.flat(F, [[2.2, -3.376, 36.9], [2.75, -3.376, 36.9], [2.7, -3.376, 38.45], [2.25, -3.376, 38.5]], [0, 1, 0], of('render', 0xd9c9bd));
  if (fine) { downpipe(m, B, -0.25, D, FLOOR - 0.2, 35.7, BLACK); downpipe(m, B, -L + 0.3, D, FLOOR - 0.2, 35.7, BLACK); m.mesh.bar(F.at(0.3, -D - 0.35, 29.6), F.at(0.3, -D - 0.35, 36.75), 0.03, of('concrete', 0x4a4843), 6); }
}
const GARRISON = [[70.9, -528.2, 27.5, 2.2], [71.4, -531.1, 27.6, 2.2], [71.9, -534.1, 27.6, 2.2], [72.4, -537, 27.6, 2.2], [72.9, -540, 27.7, 2.2], [73.3, -542.9, 27.7, 2.2], [73.8, -545.9, 27.7, 2.2], [74.3, -548.8, 27.1, 2.2], [74.8, -551.8, 27.1, 2.2], [75.3, -554.7, 27.1, 2.3], [75.7, -557.6, 27.2, 2.3], [76.2, -560.6, 27.2, 2.3], [76.7, -563.5, 27.2, 2.3], [77.1, -566.4, 27.2, 2.3], [77.6, -569.4, 27, 2.3], [78.1, -572.3, 27, 2.3], [78.6, -575.2, 26.9, 2.3], [79, -578.2, 26.8, 2.3], [79.5, -581.1, 26.7, 2.3], [80, -584, 26.6, 2.3], [80.4, -586.9, 26.6, 2.3], [80.9, -589.9, 26.5, 2.3], [81.4, -592.8, 26.4, 2.3], [81.8, -595.7, 26.3, 2.3], [82.3, -598.7, 26.2, 2.3], [82.8, -601.6, 26.2, 2.3], [83.3, -604.5, 26.1, 2.3], [83.7, -607.5, 26, 2.3]]; // the top of the Garrison wall from here to the gate, overgrown
export const VERONICA_LODGE = { 233006940: built(walls, roof, (m) => wallGrowth(m, GARRISON)) };
