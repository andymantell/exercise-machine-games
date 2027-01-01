// The small grey store let into the head of the old harbour wall beside the Atlantic, Hugh Town, with the wall below it from the tall house to the hotel's bar: P122 from the quay and P735 from the beach, solved together with the tall house and the laser survey, about 1 px at the store.
// Judged: the store's back. The ground behind it is an open yard: the map's second outline there (992433992) is bare in the survey, so nothing stands on it.
// Left out as passing things: the ladder leaning on the wall and the washing. Heights are metres above mean sea level.
import { Frame } from '../parts.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { downpipe, halfRoundDuct } from '../kit/fittings.js';
import { grow, growTall } from '../kit/planting.js';
import { laidWall } from '../kit/walls.js';
import { freeWall } from '../kit/yardwalls.js';

// F: along the store's front, seen from the beach, o out over it. V: along the harbour wall, its face at FACE.
const F = new Frame(224.89, -607.57, -2.31, -1.75), V = new Frame(225, -608, -10.1, -6.6), LONG = 2.9, DEEP = 3.9, FACE = -0.2;
// Old rubble gone one grey, its pointing nearly flush.
export const OLD = { worn: { tones: hexes([0x8a857c, 0x817c74, 0x949087, 0x787269, 0x9a958b, 0x877d70, 0x8e8a82]), mortar: of('concrete', 0x8c8880), far: of('coursed', 0x8a847a), high: [0.2, 0.42], long: [0.3, 1.0], slips: 0.4, joint: 0.018, out: 0.008, moss: 0.1, pale: 0.12, cell: 0.24, fit: true } };
const GREY = of('render', 0x8b8c88), CREAM = of('render', 0xd9d3c2), WHITE = gloss(0xe8e8e4), EDGE = of('boards', 0x4a4843), FELT = of('concrete', 0x77756f), YARD_SIDE = of('render', 0xa39a8a), PIPE = gloss(0x55534e, 'black');

function store(m) {
  const A = 5.27, B = 5.42, BACK = 5.5, foot = 3.3, head = (u) => A + ((B - A) * u) / LONG, rear = -DEEP, END = -4.37, back = (u) => rear + ((END - rear) * u) / LONG;
  const win = { u0: 0.57, u1: 2.18, y0: 4.01, y1: 5.06, style: { split: [0.27, 0.73], vent: [0, 0, 0] }, frame: 0.07, deep: 0.05, sill: false };
  m.wall(F, { u0: 0, u1: LONG, y0: foot, top: [[0, head(0)], [LONG, head(LONG)]], look: GREY, holes: m.level > 0.5 ? [win] : [] });
  const L = F.across(0, 0, -1), R = F.across(LONG, 0, 1), q = F.at(LONG, END, 0), p = F.at(0, rear, 0), K = new Frame(q[0], q[2], p[0] - q[0], p[2] - q[2]), wide = Math.hypot(LONG, END - rear); // L's u runs with F's o
  m.wall(L, { u0: rear, u1: 0, y0: foot, top: [[rear, BACK], [0, head(0)]], look: CREAM }); m.wall(K, { u0: 0, u1: wide, y0: foot, top: [[0, 5.5], [wide, BACK]], look: CREAM });
  // its wall to the yard stands up past the roof, with no eave
  m.wall(R, { u0: 0, u1: -END, y0: foot, top: [[0, 5.74], [-END, 5.54]], look: YARD_SIDE }); m.flat(F, [[LONG - 0.2, 0, 5.74], [LONG, 0, 5.74], [LONG, END, 5.54], [LONG - 0.2, END, 5.54]], [0, 0, 1], { ...YARD_SIDE, whole: true }); m.flat(F, [[LONG - 0.2, 0, 5.3], [LONG - 0.2, END, 5.3], [LONG - 0.2, END, 5.54], [LONG - 0.2, 0, 5.74]], [-1, 0, 0], { ...YARD_SIDE, whole: true });
  for (const [o, n, y] of [[0, 1, 5.74], [END, -1, 5.54]]) m.flat(F, [[LONG - 0.2, o, 5.2], [LONG, o, 5.2], [LONG, o, y], [LONG - 0.2, o, y]], [0, n, 0], { ...YARD_SIDE, whole: true });
  const e = 0.1, N = LONG - 0.2, P = (u, o, y) => [u, o, y], a = head(0) + 0.16, b = head(N) + 0.16, c = BACK + 0.16; // the roof, its front board white, the board down its side dark
  m.flat(F, [P(-e, e, a), P(N, e, b), P(N, back(N), c), P(-e, rear - e, c)], [0, 0, 1], { ...FELT, whole: true });
  const rim = (p, q, n, look, deep) => { const w = { ...look, whole: true }, [i, j] = [n[0] * (e + 0.01), n[1] * (e + 0.01)]; m.flat(F, [p, q, [q[0], q[1], q[2] - deep], [p[0], p[1], p[2] - deep]], n, w); m.flat(F, [[p[0], p[1], p[2] - deep], [q[0], q[1], q[2] - deep], [q[0] - i, q[1] - j, q[2] - deep], [p[0] - i, p[1] - j, p[2] - deep]], [0, 0, -1], w); };
  rim(P(-e, e, a), P(N, e, b), [0, 1, 0], WHITE, 0.18); rim(P(-e, rear - e, c), P(-e, e, a), [-1, 0, 0], EDGE, 0.17); rim(P(N, back(N) - e, c), P(-e, rear - e, c), [0, -1, 0], EDGE, 0.17);
  if (m.level > 1) downpipe(m, L, -0.45, 0, 4.0, head(0), PIPE);
}

function harbourWall(m) {
  const at = (u, o) => { const p = V.at(u, o, 0); return [p[0], p[2]]; }, WIDE = 0.86, mid = FACE - 0.03 - WIDE / 2, foot = 0.4;
  // stretches of it, [from, to, top there and there]; it is cut down for the window, and drops to a low wall by the yard's open end
  for (const [i, [a, b, p, q]] of [[-6.3, 0.4, 4.66, 4.72], [0.4, 2.1, 3.96, 3.96], [2.1, 5.35, 4.82, 4.45], [5.35, 12.07, 3.95, 3.9]].entries()) {
    freeWall(m, at(a, mid), at(b, mid), i ? 2.4 : foot, p, WIDE, OLD.worn.far, q);
    laidWall(m, V, { u0: a, u1: b, o: FACE, y0: foot, top: [[a, p - 0.02], [b, q - 0.02]] }, OLD, 1, 60 + i);
  }
  const wet = (y) => [[-6.3, FACE + 0.035, foot], [12.07, FACE + 0.035, foot], [12.07, FACE + 0.035, y - 0.15], [-6.3, FACE + 0.035, y]]; m.flat(V, wet(2.15), [0, 1, 0], of('coursed', 0x5c574e)); // the foot that the tide wets
  for (const [a, b] of [[-3.77, -2.89], [-2.48, -1.62]]) halfRoundDuct(m, V, { u0: a, u1: b, y0: 2.43, y1: 4.5, o: FACE });
  if (m.level > 2) { const p = (u) => V.at(u, FACE + 0.07, 2.08 - 0.45 * (1 - ((u + 4.2) / 2.5) ** 2)); for (let u = -6.7; u < -1.75; u += 0.5) m.mesh.bar(p(u), p(u + 0.5), 0.03, of('render', 0xb5b1a6), 6); } // a hose or rope looped along its foot
}

export const HARBOUR_WALL_STORE = {
  992433993: built(store, harbourWall, (m) => (m.level > 1 ? grow : growTall)(m, 'harbourwall')), // and the brambles in the yard
  992433992: () => {},
};
