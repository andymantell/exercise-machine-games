// The long low building among trees north-east of the lighthouse, St Agnes, with solar panels on its roof (OpenStreetMap 883614017), read from P88, from the air to the south-west, and the laser survey.
// G: its middle, u along the ridge to the east, o out to the south. Heights are metres over mean sea level. Its south side stands open and dark under the eave, with one pale pier.
// The wing that runs south from its west end is in the survey and on the map, but P88 shows only green there: it is drawn as in the photograph, its roof grown over.
// The north slope is the same green in P88, between the ridge and the pale yard. Judged: that the green grows on the roofs and is not trees over them, all the walls, the closed north side, the shapes standing in the dark.
import { Frame } from '../parts.js';
import { corrugated } from '../kit.js';
import { built, edged, gloss, of, outward } from '../kit/basics.js';
import { solarPanels } from '../kit/roofs.js';
import { grow, leafMound } from '../kit/planting.js';
import { bargeBoard } from '../kit/roofs.js';

const G = new Frame(-1872, 1793, 0.96126, 0.27564), A = -9.5, Z = 9.5, RIDGE = [-1, 20.68], SOUTH = [5.95, 18.88], NORTH = [-4.9, 19.75], FOOT = 15.4, KS = (RIDGE[1] - SOUTH[1]) / (SOUTH[0] - RIDGE[0]), KN = (RIDGE[1] - NORTH[1]) / (RIDGE[0] - NORTH[0]), box = edged(0.01);
const SHEET = of('sheet', 0x86898c), BLOCK = of('render', 0x96918a), PIER = of('render', 0xc9c5b8), SHADE = of('concrete', 0x2c2c2a), TRIM = gloss(0xaeb0ae, 'grey'), slope = (o) => (o > RIDGE[0] ? RIDGE[1] - KS * (o - RIDGE[0]) : RIDGE[1] - KN * (RIDGE[0] - o));

function shed(m) {
  const f = G, some = m.level > 0.5, fine = m.level > 1, P = f.back(0, 0), low = (o) => slope(o) - 0.1, s0 = SOUTH[0] - 0.45, n0 = NORTH[0] + 0.25;
  m.wall(P, { u0: -Z, u1: -A, o: -n0, y0: FOOT, top: [[-Z, low(n0)], [-A, low(n0)]], look: BLOCK, holes: some ? [[-6.4, -5.2], [-2.2, -1.0], [3.0, 4.2]].map(([a, b]) => ({ u0: a, u1: b, y0: 17.4, y1: 18.5, style: { split: [0.5] }, make: 'casement', paint: TRIM, frame: 0.07, deep: 0.1, ajar: false, sill: false })) : [] });
  for (const [u, w] of [[A, -1], [Z, 1]]) { const q = outward(f, u, w), t = [n0, RIDGE[0], s0].map((o) => [q.s * o, low(o)]).sort((a, b) => a[0] - b[0]); m.wall(q.g, { u0: t[0][0], u1: t[2][0], y0: FOOT, top: t, look: BLOCK }); }
  // the open south side: a wall to the left, two dark bays with a pier between them
  m.wall(f, { u0: A, u1: -3.6, o: s0, y0: FOOT, top: [[A, low(s0)], [-3.6, low(s0)]], look: BLOCK }); m.box(f, 3.5, 4.55, s0 - 0.5, s0, FOOT, low(s0), PIER, { back: true }); m.box(f, Z - 0.35, Z, s0 - 0.5, s0, FOOT, low(s0), PIER, { back: true });
  const deep = 1.6; m.wall(f, { u0: -3.6, u1: Z, o: deep, y0: FOOT, top: [[-3.6, low(deep)], [Z, low(deep)]], look: SHADE }); for (const [u, w] of [[-3.6, 1], [Z - 0.02, -1]]) m.flat(f, [[u, deep, FOOT], [u, s0, FOOT], [u, s0, low(s0)], [u, deep, low(deep)]], [w, 0, 0], BLOCK); m.flat(f, [[-3.6, deep, 16.12], [Z, deep, 16.12], [Z, s0 + 0.1, 16.1], [-3.6, s0 + 0.1, 16.1]], [0, 0, 1], of('concrete', 0x77736a));
  if (some) m.box(f, -3.6, Z, s0 - 0.22, s0 - 0.02, low(s0) - 0.28, low(s0), TRIM, { under: true, back: true }); if (fine) { m.box(f, -2.2, 0.1, 2.0, 3.6, 16.1, 17.3, of('boards', 0x5d5346), { back: true }); m.box(f, 0.7, 2.1, 1.9, 2.9, 16.1, 17.7, of('concrete', 0x5b6064), { back: true }); }
  const over = { u0: A - 0.15, u1: Z + 0.15, o0: RIDGE[0], y0: RIDGE[1] }; corrugated(m, f, { ...over, o1: SOUTH[0], y1: SOUTH[1] }, SHEET, { pitch: 0.15, deep: 0.04, seed: 3, vary: 0.08 }); overgrown(m, f, A - 0.1, Z + 0.1);
  if (some) { m.box(f, A - 0.15, Z + 0.15, RIDGE[0] - 0.16, RIDGE[0] + 0.16, RIDGE[1] - 0.02, RIDGE[1] + 0.07, TRIM, { back: true }); for (const [u, w] of [[A - 0.16, -1], [Z + 0.16, 1]]) for (const [o, y] of [SOUTH, NORTH]) bargeBoard(m, f, [u, RIDGE[0], RIDGE[1] + 0.05], [u, o, y + 0.05], [w, 0], TRIM, 0.2); }
  for (const [[o, y], w] of [[SOUTH, 1], [NORTH, -1]]) m.flat(f, [[A - 0.15, o, y - 0.16], [Z + 0.15, o, y - 0.16], [Z + 0.15, o, y + 0.04], [A - 0.15, o, y + 0.04]], [0, w, 0], TRIM);
  { const [a, b, p, q] = [1.15, 8.75, -0.55, 3.42]; m.flat(f, [[a, p, slope(p) + 0.1], [b, p, slope(p) + 0.1], [b, q, slope(q) + 0.1], [a, q, slope(q) + 0.1]], [0, KS, 1], of('render', 0x1d3a66)); }
  solarPanels(m, f, { u0: 1.15, u1: 8.75, top: [-0.55, slope(-0.55)], foot: [3.42, slope(3.42)], across: 7, down: 2, lift: 0.14, cells: of('render', 0x2a4a74) });
}

// The north slope, low green growing on it
function overgrown(m, f, a, b) {
  const [r, top] = RIDGE, [o, y] = NORTH; for (const [d, n] of [[0, 1], [-0.07, -1]]) m.flat(f, [[a, r, top + d], [b, r, top + d], [b, o, y + d], [a, o, y + d]], [0, -n * (top - y), n * (r - o)], GREEN);
  for (let i = 0; i < 11; i++) { const u = a + 0.9 + i * 1.75, v = r - 1.3 - 1.5 * ((i * 5) % 7) / 6, [x, , z] = f.at(u, v, 0); leafMound(m, [x, z, slope(v) - 0.2], 1.1 + 0.3 * ((i * 3) % 4) / 3, 0.42 + 0.2 * (i % 3) / 2, { looks: IVY, many: 420, size: 0.09, loose: 1.6, crown: 1, inside: of('render', 0x2f3b20), seed: 50 + i, afar: AFAR }); }
}
const GREEN = of('render', 0x3c4a2a), AFAR = [of('render', 0x46552f), of('render', 0x3d4b28)];

// The wing, under green: its walls, and a roof of the survey's shape with a coat of leaves
const V = { c: -7.2, half: 2.7, o0: 2.4, o1: 15.6, top: 21.9, eave: 20.6 };
function wing(m) {
  const f = G, { c, half, o0, o1, top, eave } = V, fine = m.level > 1, WALL = of('render', 0x8f8c80), w = half - 0.2; for (const d of [1, -1]) { const q = outward(f, c + d * w, d), [a, b] = [q.s * o0, q.s * o1].sort((p, r) => p - r); m.wall(q.g, { u0: a, u1: b, y0: 16, top: [[a, eave], [b, eave]], look: WALL }); m.flat(f, [[c, o0, top], [c, o1 + 0.1, top], [c + d * half, o1 + 0.1, eave - 0.05], [c + d * half, o0, eave - 0.05]], [d * (top - eave), 0, half], GREEN); m.flat(f, [[c, o0, top - 0.06], [c, o1 + 0.1, top - 0.06], [c + d * half, o1 + 0.1, eave - 0.11], [c + d * half, o0, eave - 0.11]], [-d * (top - eave), 0, -half], GREEN); }
  m.wall(f, { u0: c - w, u1: c + w, o: o1, y0: 16, top: [[c - w, eave], [c, top - 0.05], [c + w, eave]], look: WALL });
  for (let i = 0; i < 6; i++) for (const d of [-1, 0, 1]) { const o = o0 + 1.3 + i * 2.2 + (d ? 0 : 0.9), u = c + d * 1.45, [x, , z] = f.at(u, o, 0); leafMound(m, [x, z, eave - 0.35 + (d ? 0 : 0.75)], 1.75, 0.75 + 0.25 * ((i * 7 + d + 1) % 3) / 2, { looks: IVY, many: 420, size: 0.11, loose: 1.6, crown: 1, inside: of('render', 0x2f3b20), seed: 20 + i * 2 + (d > 0 ? 1 : 0), afar: AFAR }); }
}
const IVY = [0x3f5229, 0x4a5f30, 0x35461f, 0x58693a].map((c) => of('render', c));

export const AGNES_SOLAR_BARN = { 883614017: built(shed, wing, (m) => grow(m, 'agnessolarbarn')) };
