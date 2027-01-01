// The old quay at Hugh Town, and the boatmen's ticket hut on it. The quay's own outline is in public/scenery/quays.json, traced again off the survey for its slanted end (P1161); here are the stones of its wall to the north, all set on
// end, the parapet that runs along it and round the end, the steps down beside the main quay, the hut (P202), the benches under the parapet (P202) and the old channel buoy made into a seat (P590).
// The hut stands where the survey has it, 2.05 by 2.2 m; its size is from P202, whose camera is only roughly known. Judged: its back, and how far along the benches go.
import { Frame } from '../parts.js';
import { chance, boulder } from '../kit.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { castSteps } from '../kit/concrete.js';
import { weatherMast } from '../kit/fittings.js';
import { seaCobbles } from '../kit/ground.js';
import { buoySeat, slabBench } from '../kit/furniture.js';
import { lettering } from '../kit/lettering.js';
import { hippedRoof } from '../kit/roofs.js';
import { lichen } from '../recipes.js';
import { OLD_RUBBLE, laidWall } from '../kit/walls.js';
import { oldQuayPaving } from './quaypaving.js';
import { uprightStones } from '../kit/yardwalls.js';

// The wall's outer edge from the corner by the steps to the slanted end and round it, as in quays.json: [x, z].
const EDGE = [[196, -741.7], [211, -740.6], [221, -739.9], [227, -739], [231, -737.8], [234.2, -735.9], [236.6, -734.1], [239.1, -732.5]], DECK = 3.58, TOP = 5.0, THICK = 0.52;
const GRANITE = of('squared', 0xa39985), RUBBLE = { ...OLD_RUBBLE, tones: hexes([0x85735c, 0x94805f, 0x776a58, 0x9c8a6c, 0x836c55, 0x8f7558, 0x7c7468]), look: of('coursed', 0x93866f) };
const SOUTH = new Frame(0, 0, 1, 0);

// Each length of the wall in a frame of its own, looking out to the north; the inner line is drawn in and mitred, so that no gap opens where it bends.
function parapet(m) {
  const n = EDGE.length, way = EDGE.slice(1).map(([x, z], i) => { const [a, b] = EDGE[i], l = Math.hypot(x - a, z - b); return [(x - a) / l, (z - b) / l, l]; }), inner = EDGE.map(([x, z], i) => { const p = way[Math.max(0, i - 1)], q = way[Math.min(n - 2, i)], a = [-p[1], p[0]], b = [-q[1], q[0]], k = 1 + a[0] * b[0] + a[1] * b[1]; return [x + ((a[0] + b[0]) / k) * THICK, z + ((a[1] + b[1]) / k) * THICK]; });
  for (let i = 1; i < n; i++) {
    const A = EDGE[i - 1], B = EDGE[i], L = way[i - 1][2], f = new Frame(B[0], B[1], A[0] - B[0], A[1] - B[1]), g = new Frame(...inner[i - 1], inner[i][0] - inner[i - 1][0], inner[i][1] - inner[i - 1][1]), l = Math.hypot(inner[i][0] - inner[i - 1][0], inner[i][1] - inner[i - 1][1]), at = ([x, z], y) => [x, z, y];
    const pale = { ...GRANITE, whole: true, uv: (p) => [p[1], (p[0] - A[0]) * way[i - 1][0] + (p[2] - A[1]) * way[i - 1][1]] };
    m.flat(f, [[0, 0, DECK - 0.1], [L, 0, DECK - 0.1], [L, 0, TOP], [0, 0, TOP]], [0, 1, 0], pale); m.flat(SOUTH, [at(A, TOP), at(B, TOP), at(inner[i], TOP), at(inner[i - 1], TOP)], [0, 0, 1], of('coursed', 0x8f836b));
    if (m.level > 2) laidWall(m, g, { u0: 0, u1: l, y0: DECK - 0.1, top: [[0, TOP], [l, TOP]] }, { stone: RUBBLE }, 1, 20 + i); else m.flat(g, [[0, 0, DECK - 0.1], [l, 0, DECK - 0.1], [l, 0, TOP], [0, 0, TOP]], [0, 1, 0], RUBBLE.look);
    uprightStones(m, f, 0, L, -2.1, TOP, { lean: 0.03, seed: 5 + i });
    if (m.level > 1) for (let u = 0.1, k = 0; u < L - 0.1; k++) { const q = (j) => chance(i * 11.3 + k * 3.7 + j * 5.9), w = 0.3 + 0.34 * q(1), h = 0.13 + 0.12 * q(2); boulder(m, f, u + w / 2, -THICK / 2 + 0.06 * (q(3) - 0.5), TOP + h * 0.22, [w * 1.06, THICK * (0.85 + 0.25 * q(4)), h], 0.25 * (q(5) - 0.5), i * 40 + k, { tones: hexes([0x8b7d5e, 0x8f7c48, 0x80765f, 0x978254, 0x7b7362]), square: 0.55, sides: [9, 5], rough: 0.07 }); u += w; }
  }
  const [a, b] = [EDGE[0], inner[0]], [c, d] = [EDGE[n - 1], inner[n - 1]]; for (const [p, q] of [[a, b], [d, c]]) m.flat(new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]), [[0, 0, DECK - 0.1], [THICK, 0, DECK - 0.1], [THICK, 0, TOP], [0, 0, TOP]], [0, 1, 0], { ...RUBBLE.look, whole: true });
  // benches against it, east of the hut
  const W = new Frame(...inner[0], inner[1][0] - inner[0][0], inner[1][1] - inner[0][1]); for (const [u0, seed] of [[7.4, 1], [10.6, 2], [13.2, 3]]) slabBench(m, W, u0, u0 + 2.1, 0.02, DECK, { seed });
}

// The steps in the corner between the two quays, down to the beach.
function steps(m) {
  const f = new Frame(193.95, -743.2, 1, 0), look = of('concrete', 0x77705f), n = 14, far = -9.2 + 2.6; // u to the east, o to the south: they go down northwards, to less o
  castSteps(m, f, { left: [[0, 0], [0, far]], right: [[1.3, 0], [1.3, far]], y0: -0.55, y1: DECK, n, look });
  for (let i = 0; i < n; i++) { const o = (far * i) / n, p = (far * (i + 1)) / n, y = DECK - ((DECK + 0.55) * (i + 1)) / n; m.flat(f, [[1.3, o, -1.6], [1.3, p, -1.6], [1.3, p, y], [1.3, o, y]], [1, 0, 0], { ...of('squared', 0x6b6353), whole: true }); }
  if (m.level > 1) for (const u of [0.1, 1.4]) m.box(f, u - 0.07, u + 0.07, 0.05, 0.19, DECK - 0.1, DECK + 1.1, of('boards', 0x4a4137), { back: true });
}

// The shingle along the foot of the wall, thinner away from it; the sand under it falls from 0.9 by the steps to -2.2 at the slanted end (the survey).
const SHINGLE = hexes([0x8a7a62, 0x77684f, 0x9a8a6e, 0x6b6150, 0xa3835e, 0x7d7460]);
const SAND = [[196, 0.9, 0.25], [200, 0.45, 0.17], [204, 0.15, 0.15], [208, -0.15, 0.14], [212, -0.5, 0.1], [216, -0.7, 0.08], [220, -0.9, 0.04], [224, -1.15, 0.05], [228, -1.4, 0.06], [232, -1.55, 0.1], [236, -2.0, 0.07], [240, -2.4, 0.03]]; // x, height 2 m out from the wall, fall a metre beyond
function shingle(m) { const sand = (x, d) => { let i = 1; while (i < SAND.length - 1 && SAND[i][0] < x) i++; const [a, b] = [SAND[i - 1], SAND[i]], t = (x - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * t - (a[2] + (b[2] - a[2]) * t) * (d - 2); };
  const wall = (x) => { let i = 1; while (i < EDGE.length - 1 && EDGE[i][0] < x) i++; const [a, b] = [EDGE[i - 1], EDGE[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); }; seaCobbles(m, SOUTH, [...EDGE.slice(0, 7).map(([x, z]) => [x + 0.5, z - 0.9]), [237.5, -738.5], [228, -743.2], [214, -745.2], [200, -745.8], [196.5, -744]], (x, z) => sand(x, wall(x) - z), { many: 9, size: [0.12, 0.42], tones: SHINGLE, thin: (x, z) => Math.max(0.1, 1 - (wall(x) - z - 1) * 0.24), seed: 4 }); }

const RED = gloss(0xb01f27, 'red', 150), BOARD = gloss(0xe9e9e6), INK = gloss(0x1e2124, 'black'), SILL = of('concrete', 0x9a917f);
function hut(m) {
  const f = new Frame(199.12, -740.38, 0, 1), W = 2.05, D = 2.2, eave = 5.5, near = m.level > 2, wall = (g, u0, u1, holes = [], seed = 1) => laidWall(m, g, { u0, u1, y0: DECK - 0.3, top: [[u0, eave], [u1, eave]] }, near ? { stone: RUBBLE, holes } : { look: RUBBLE.look, holes }, 1, seed); // u from north to south, o out to the west, where its window looks
  wall(f, 0, W, [], 3); wall(f.across(W, 0, 1), 0, D, [], 4); wall(f.back(0, -D), -W, 0, [], 5); wall(f.across(0, 0, -1), -D, 0, [], 6);
  // the window with its board in, a notice beside it
  m.box(f, 0.66, 1.34, 0, 0.05, 4.53, 5.25, INK, { under: true }); m.box(f, 0.7, 1.3, 0.05, 0.06, 4.57, 5.22, BOARD); m.box(f, 0.6, 1.4, 0, 0.1, 4.45, 4.53, SILL, { under: true }); m.box(f, 1.47, 1.78, 0, 0.04, 4.8, 5.21, gloss(0xc9c3b4)); m.box(f, 1.49, 1.76, 0.04, 0.045, 4.82, 5.19, BOARD);
  if (near) { ['1', '2', '3', '4', '5'].forEach((k, i) => lettering(m, f, `boatmens board ${k}`, { mid: 1.0, o: 0.072, y: 5.14 - i * 0.088, high: 0.055, wide: [0.52, 0.5, 0.54, 0.5, 0.46][i], look: INK })); ['6', '7'].forEach((k, i) => lettering(m, f, `boatmens board ${k}`, { mid: 1.0, o: 0.072, y: 4.67 - i * 0.075, high: 0.048, wide: 0.5, look: RED })); m.box(f, 0.72, 1.28, 0.06, 0.063, 4.74, 4.747, INK); for (let i = 0; i < 9; i++) m.box(f, 1.52, 1.73 - 0.05 * chance(i * 3.1), 0.045, 0.047, 5.12 - i * 0.03, 5.127 - i * 0.03, i ? of('render', 0x6b6b68) : RED); }
  // its white board under the eaves, lettered to the west and blank round the other sides
  const e = 0.13; for (const [u0, u1, o0, o1] of [[-e, W + e, 0.1, e], [-e, -0.1, -D - e, e], [W + 0.1, W + e, -D - e, e], [-e, W + e, -D - e, -D - 0.1]]) m.box(f, u0, u1, o0, o1, eave - 0.22, eave - 0.01, BOARD, { under: true, back: true });
  m.box(f, -e, W + e, -D - e, e, eave - 0.06, eave - 0.05, of('boards', 0x57503f), { under: true }); lettering(m, f, 'boatmens association', { mid: W / 2, o: e + 0.008, y: eave - 0.17, high: 0.112, wide: 2.08, look: RED });
  if (near) { const w = 2.08 / 28.7, c = W / 2 - 1.04 + 11.62 * w, y = eave - 0.114, r = 0.055, p = (a, k) => f.at(c + Math.cos(a) * r * k, e + 0.008, y + Math.sin(a) * r * k); for (let i = 0; i < 16; i++) m.mesh.bar(p(i * 0.3927, 0.8), p((i + 1) * 0.3927, 0.8), 0.006, INK, 4); for (let i = 0; i < 4; i++) m.mesh.bar(p(i * 0.7854, 1.1), p(i * 0.7854 + 3.1416, 1.1), 0.004, INK, 4); } // the wheel for an O
  hippedRoof(m, f, { u0: 0, u1: W, o0: 0, o1: -D, R: [[W / 2 - 0.03, -D / 2], [W / 2 + 0.03, -D / 2]], top: 6.27, eave: eave + 0.09, over: 0.16, slate: [0x6f6a60, 0x625e56, 0x7b7568, 0x5a5751], growth: [0xb07a24, 0x9c7430, 0xb8862f], grown: lichen({ ridge: 0.55, all: 0.16, seed: 4 }), bed: of('concrete', 0x3c3933), hips: of('concrete', 0x6b6252), gauge: 0.15, wide: 0.2, seed: 8 });
  const [x, , z] = f.at(W / 2, -D / 2, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[0.2, 6.16], [0.13, 6.25], [0.03, 6.29], [0.01, 6.3]], ...of('concrete', 0x5f5f5c) }); weatherMast(m, f, W / 2, -D / 2, 6.27, { high: 1.0 });
  // the timber post before it
  const P = of('boards', 0x7b7059); m.box(f, 2.36, 2.56, 6.2, 6.4, DECK - 0.1, DECK + 1.06, P, { back: true }); if (m.level > 1) for (const y of [0.86, 0.94]) m.box(f, 2.35, 2.57, 6.19, 6.41, DECK + y, DECK + y + 0.02, of('boards', 0x4f4738), { back: true });
}

export const OLD_QUAY = { 991175105: built(parapet, oldQuayPaving, steps, shingle, hut, (m) => buoySeat(m, SOUTH, 233.2, -730.3, DECK, { turn: 2.6, name: 'bacon' })) };
