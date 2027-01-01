// Steval, a low white house on the Garrison's sea front, St Mary's (w233016940), seen over its roof from the garden above it in P1534, which was solved with the laser survey within about 1 pixel.
// A flat grey roof with a stained parapet along the sea and the north-east end, a boarded edge on the land side, small-paned white windows set deep, a black flue and two black pipes; a gravel drive, a tarred ramp down to the yard behind the house,
// clipped hedges, cabbage palms and a planted bank.
// Judged, as no photograph shows them: the sea front and its windows, the north-east end, the wing's own walls behind the hedge, the rooms.
// u runs along the land side from its south-west corner, o out from it to the garden; heights are above mean sea level.
import { clippedHedge, plant } from '../garden.js';
import { block, chance, cobble } from '../kit.js';
import { Frame } from '../parts.js';
import { gloss, of } from '../kit/basics.js';
import { gravel } from '../kit/ground.js';
import { hopperPipe, stoveFlue } from '../kit/metal.js';
import { palmTree } from '../kit/planting.js';
import { rainStreaks } from '../kit/roofs.js';
import { pickets } from '../kit/yardwalls.js';
import OWN from './own.gen.js';

const S = new Frame(-442.64, -365.05, 0.7285, -0.6851), W = 12.8, BACK = -4.85, WING = 9.1, OUT = 3.95, ROOF = 27.75, CAP = 28.27, FOOT = 24.3, FASCIA = 27.28;
const WHITE = of('render', 0xe9e9ec), SHADE = of('render', 0xdfe3e3), MEMBRANE = of('render', 0xb2bbcd), KERB = of('concrete', 0xe3e0d6), COPE = of('concrete', 0xaaa9a6), STAIN = of('render', 0x8d8280), LEAD = of('concrete', 0xc9ccd0), BOARD = gloss(0xeceae6), PAINT = gloss(0xf4f5f3), BLACK = gloss(0x1e2023, 'black'), TAR = of('concrete', 0x66625f), BARK = of('rubble', 0x8a7459), PATCH = of('render', 0xdde2ea), SILL = of('render', 0xf0f0f1), STONE = [0x8b8379, 0x9a9082, 0x7d766d, 0xa59b8b].map((h) => of('concrete', h));
const light = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, make: 'casement', paint: PAINT, deep: 0.2, frame: 0.06, ajar: false, sill: false, style: { split: [], grid: [3, 3] } });

const wall = (m, f, { top, ...w }) => m.wall(f, { ...w, top: typeof top === 'number' ? [[w.u0, top], [w.u1, top]] : top });

function house(m) {
  const f = S, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, sw = f.across(0, 0, -1), ne = f.across(W, 0, 1), sea = f.back(0, 0), side = f.across(WING, 0, -1), list = (l) => (some ? l : []);
  const land = [light(1.87, 2.65, 25.7, 27.1), light(3.93, 4.71, 25.7, 27.1), light(5.95, 6.73, 26.05, 27.0)], view = [-1.6, -4.4, -7.2, -10.2].map((u) => light(u - 0.75, u + 0.75, 25.75, 27.1));
  const sills = (h, o, holes) => { if (fine) for (const w of holes) { m.flat(h, [[w.u0 - 0.1, o - 0.05, w.y0 + 0.02], [w.u1 + 0.1, o - 0.05, w.y0 + 0.02], [w.u1 + 0.13, o + 0.12, w.y0 - 0.07], [w.u0 - 0.13, o + 0.12, w.y0 - 0.07]], [0, 0.4, 1], SILL); block(m, h, w.u0 - 0.13, w.u1 + 0.13, o - 0.02, o + 0.12, w.y0 - 0.19, w.y0 - 0.07, SILL, { c: 0.015 }); } };
  wall(m, f, { u0: 0, u1: WING, y0: FOOT, top: ROOF - 0.05, look: WHITE, holes: list(land) }); sills(f, 0, land);
  wall(m, sw, { u0: BACK, u1: 0, y0: FOOT, top: ROOF - 0.05, look: SHADE }); wall(m, sea, { u0: -W, u1: 0, o: -BACK, y0: FOOT, top: CAP - 0.05, look: WHITE, holes: list(view) }); sills(sea, -BACK, view);
  wall(m, ne, { u0: -OUT, u1: -BACK, y0: FOOT, top: ROOF - 0.05, look: WHITE }); wall(m, side, { u0: 0, u1: OUT, y0: FOOT, top: ROOF - 0.05, look: WHITE }); const end = [light(10.5, 11.4, 26.05, 27.05)]; wall(m, f, { u0: WING, u1: W, o: OUT, y0: FOOT, top: ROOF - 0.05, look: WHITE, holes: list(end) }); sills(f, OUT, end);
  // the roof: one grey sheet over the house and its wing, with the laps of its strips
  m.flat(f, [[0, 0, ROOF], [W, 0, ROOF], [W, BACK, ROOF], [0, BACK, ROOF]], [0, 0, 1], MEMBRANE); m.flat(f, [[WING, OUT, ROOF], [W, OUT, ROOF], [W, 0, ROOF], [WING, 0, ROOF]], [0, 0, 1], MEMBRANE);
  if (near) for (const o of [-1.2, -2.4, -3.6]) m.box(f, 0.1, W - 0.25, o - 0.03, o + 0.03, ROOF, ROOF + 0.004, of('render', 0xd3d9e5));
  // its land edge: a cream kerb over two boards, the lower standing further out
  const edge = (h, a, b, o, lap = 0.13) => { if (!fine) { m.box(h, a, b, o - 0.1, o + 0.1, FASCIA, ROOF + 0.04, BOARD, { under: some, back: true }); return; } block(m, h, a, b, o - 0.12, o + 0.06, ROOF - 0.01, ROOF + 0.045, KERB, { c: 0.01, back: true }); block(m, h, a, b, o, o + 0.05, 27.52, ROOF, BOARD, { c: 0.008 }); block(m, h, a + lap, b, o, o + 0.1, FASCIA, 27.535, BOARD, { c: 0.008 }); };
  edge(f, -0.02, WING, 0); edge(side, 0.05, OUT + 0.05, 0, 0); edge(f, WING - 0.05, W, OUT, 0); if (some) m.box(sw, BACK, 0.02, -0.08, 0.03, ROOF - 0.09, ROOF + 0.035, KERB, { back: true, under: true });
  // the parapet: a pale grey cap, its inner face run with brown and white
  m.box(f, 0, W, BACK, BACK + 0.23, ROOF - 0.05, CAP - 0.04, STAIN, { back: true }); m.box(f, W - 0.22, W, BACK, 3.15, ROOF - 0.05, CAP - 0.04, STAIN, { back: true }); wall(m, ne, { u0: -3.15, u1: -BACK, o: 0.005, y0: ROOF - 0.05, top: CAP - 0.04, look: WHITE });
  if (some) { m.box(f, -0.03, W + 0.03, BACK - 0.03, BACK + 0.26, CAP - 0.04, CAP, COPE, { back: true, under: true }); m.box(f, W - 0.25, W + 0.03, BACK + 0.26, 3.18, CAP - 0.04, CAP, COPE, { back: true, under: true }); }
  if (fine) { m.box(f, 0.05, W - 0.22, BACK + 0.2, BACK + 0.25, ROOF, ROOF + 0.1, LEAD); m.box(f, W - 0.24, W - 0.2, BACK + 0.25, 3.1, ROOF, ROOF + 0.1, LEAD, { back: true });
    rainStreaks(m, f, { u0: 0.1, u1: W - 0.25, o: BACK + 0.235, y0: ROOF + 0.1, y1: CAP - 0.04, seed: 3 }); rainStreaks(m, f.across(W - 0.22, 0, -1), { u0: BACK + 0.3, u1: 3.1, o: 0.005, y0: ROOF + 0.1, y1: CAP - 0.04, seed: 60 }); }
  // the flue, a square patch round its foot; the soil pipe with a bend in it; hopper and rain pipe; a lamp at the corner
  if (some) {
    stoveFlue(m, f, 9.4, -0.5, ROOF, 29.27); m.box(f, 8.95, 9.85, -0.95, -0.1, ROOF, ROOF + 0.012, PATCH);
    const P = (p, q) => m.mesh.bar(f.at(...p), f.at(...q), 0.055, BLACK, near ? 12 : 6); P([3.9, 0.2, 27.25], [3.9, 0.2, 27.95]); P([3.72, 0.09, 26.95], [3.9, 0.2, 27.27]); P([3.72, 0.09, 24.9], [3.72, 0.09, 26.97]);
    if (near) for (const [u, o, y] of [[3.9, 0.2, 27.3], [3.72, 0.09, 26.9], [3.72, 0.09, 25.7]]) m.mesh.bar(f.at(u, o, y - 0.04), f.at(u, o, y + 0.04), 0.068, BLACK, 12);
    hopperPipe(m, sw, { u: -0.57, y0: 26.1, y1: 27.52 }); if (fine) block(m, f, 0.0, 0.1, 0.02, 0.1, 27.27, 27.39, COPE, { c: 0.01 });
    if (near) m.box(f, 2.1, 2.32, 0, 0.006, 27.17, 27.23, COPE);
  }
}

const RAMP = [[[0, 0, 26.06], [0.4, 1.25, 26.1]], [[0.75, 0, 25.9], [0.75, 2.35, 26.06]], [[1.5, 0, 25.66], [1.5, 2.9, 25.86]], [[2.5, 0, 25.32], [2.5, 2.8, 25.5]], [[3.6, 0, 25.06], [3.6, 2.75, 25.12]], [[9.1, 0, 25.0], [9.1, 2.9, 25.03]]];
const RETAIN = [[-0.45, 4.1, 26.2], [0.4, 3.45, 26.3], [1.35, 3.1, 26.34], [3, 2.8, 26.4], [6, 2.85, 26.5], [9.1, 2.95, 26.6]];
function grounds(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2; if (!some) return;
  for (let i = 1; i < RAMP.length; i++) { const [a, b] = RAMP[i - 1], [c, d] = RAMP[i]; for (const t of [[a, c, d], [a, d, b]]) m.flat(S, t, [0, 0, 1], TAR); }
  gravel(m, S, [[-5.4, 1.1], [-4, 1.0], [-2.7, 0.8], [-1.4, 0.1], [-0.3, -0.5], [0.02, 0], [0.4, 1.25], [0.75, 2.35]], [[-5.4, 3.5], [-4.2, 3.5], [-3.3, 4.0], [-1.8, 3.7], [-0.7, 4.25], [-0.45, 4.15], [0.35, 3.6], [0.8, 3.3]], (u) => 26.08 + 0.02 * Math.min(0, u), { look: of('concrete', 0x716c64) });
  // the low wall of stone and cement that holds the bank up
  for (let i = 1; i < RETAIN.length; i++) {
    const [a, p, y] = RETAIN[i - 1], [b, q, t] = RETAIN[i], A = S.at(a, p, 0), B = S.at(b, q, 0), l = Math.hypot(B[0] - A[0], B[2] - A[2]), h = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]); // out of it is the bank
    const g = h.back(l, 0); wall(m, g, { u0: 0, u1: l, o: 0.12, y0: 24.9, top: [[0, t - 0.02], [l, y - 0.02]], look: of('coursed', 0x8c8377) }); m.flat(h, [[0, -0.12, y - 0.02], [l, -0.12, t - 0.02], [l, 0.2, t], [0, 0.2, y]], [0, 0, 1], of('concrete', 0x8f877b));
    if (near) for (let u = 0.12, k = 0; u < l; k++) { const w = 0.2 + 0.16 * chance(k + i * 9); cobble(m, h, u + w / 2, 0.02, y + (t - y) * (u / l) - 0.03, [w, 0.26, 0.15], 0.1, k + i * 7, STONE[(k + i) % 4]); u += w + 0.02; }
  }
  if (fine) for (let i = 0, k = near ? 26 : 12; i < k; i++) { const t = i / (k - 1), u = -4.0 + 3.8 * t, o = 0.95 - 1.5 * t ** 1.1; cobble(m, S, u, o, 26.05, [0.14 + 0.1 * chance(i), 0.14, 0.13], i, i + 40, STONE[i % 4]); } // the stones along the hedge's foot
  pickets(m, S, [[-1.7, -6.2], [0, -6.2]], 26.8, 1.56, [0x84796c, 0x776c60, 0x8f8478, 0x6e645a], 0.14);
}

function hedges(m) {
  if (m.level < 1) m.box(S, -1.7, 0, -6.22, -6.2, 26.8, 28.3, of('boards', 0x84796c), { back: true }); // the pale fence, one sheet from afar
  const at = (l) => l.map(([u, o, y]) => { const [x, , z] = S.at(u, o, 0); return [x, z, y]; }), green = { tint: [0x4a6230, 0x3e5427, 0x5b743b, 0x324620], under: 0x2c3c1e, leaf: 0.7, coat: 1.6 };
  clippedHedge(m.mesh, at([[-0.95, -2.9, 26.15], [-2.2, -1.85, 26.1], [-3.9, -0.8, 26.05], [-6.6, 0.0, 25.95], [-9.5, 0.5, 25.9]]), { high: 2.25, wide: 1.6, ...green }, m.level);
  clippedHedge(m.mesh, at([[2.7, 4.75, 26.6], [5.5, 5.0, 26.75], [10.7, 5.65, 27.0], [15.5, 7.0, 27.2]]), { high: 1.75, wide: 1.5, ...green }, m.level);
}

// Cabbage palms: each trunk [foot], [knee], then a head [u, o, height, size] to each branch.
const PALMS = [
  { low: [-1.5, -1.75, 25.9], r: 0.075, fork: [-1.68, -1.78, 27.9], heads: [[-1.96, -1.98, 29.5, 1.05], [-1.55, -1.67, 29.9, 1.0]] }, { low: [-1.6, -1.65, 25.9], r: 0.065, fork: [-1.55, -1.6, 27.3], heads: [[-1.2, -1.3, 28.45, 1.15]] },
  { low: [2.37, 3.5, 26.2], r: 0.06, fork: [2.25, 3.48, 27.1], heads: [[2.1, 3.46, 28.05, 0.95], [1.9, 3.38, 27.4, 0.9]] }, { low: [2.6, 3.65, 26.2], r: 0.06, fork: [2.58, 3.68, 27.0], heads: [[2.45, 3.73, 28.3, 0.95], [2.68, 3.86, 27.5, 1.0]] },
  { low: [14.9, 5.3, 26.8], r: 0.1, fork: [14.85, 5.35, 28.7], heads: [[14.75, 5.35, 30.4, 1.5], [14.3, 5.07, 29.7, 1.3], [15.15, 5.6, 29.75, 1.3]] },
];
// The round thing of the map beside the house (w991175146), 7 m across there; P1534 has the clipped hedge standing where its near side would be, so it is smaller here. The photograph has nothing above the hedge there, and the survey finds it a metre high at most, so it is a low round wall, open at the top: perhaps a gun's place of the old Steval battery. Its wall is judged.
const C = [-4.9, -3.95], RING = 2.6, RIM = 27.45, PIT = of('concrete', 0x8f8a80);
function roundWall(m) {
  const n = m.level > 2 ? 28 : m.level > 1 ? 18 : 10, p = (i, r, y) => { const a = (i / n) * 6.2832; return [C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r, y]; };
  for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * 6.2832, d = [Math.cos(a), Math.sin(a), 0]; m.flat(S, [p(i, RING, 24), p(i + 1, RING, 24), p(i + 1, RING, RIM), p(i, RING, RIM)], d, PIT); m.flat(S, [p(i, RING - 0.45, 25.5), p(i + 1, RING - 0.45, 25.5), p(i + 1, RING - 0.45, RIM), p(i, RING - 0.45, RIM)], [-d[0], -d[1], 0], PIT); m.flat(S, [p(i, RING, RIM), p(i + 1, RING, RIM), p(i + 1, RING - 0.45, RIM), p(i, RING - 0.45, RIM)], [0, 0, 1], PIT); }
}

export const STEVAL = {
  233016940: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m); hedges(m); grounds(m); for (const p of PALMS) palmTree(m, S, { ...p, bark: BARK, far: 0x7c8750 }); if (level > 0) plant(m.mesh, OWN.gardens.steval.filter((r) => level > 1 || r[4] >= 0.7), level); },
  991175146: (mesh, level, b, Maker) => roundWall(new Maker(mesh, level)),
};
