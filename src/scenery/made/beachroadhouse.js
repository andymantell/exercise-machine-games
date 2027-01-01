// The long low house on the beach road at Porthmellon, St Mary's, behind Porthmellon Flat's garage (OpenStreetMap 233007293): its east gable in P1632, its front to the beach from the harbour in P457, both cameras solved together with the laser survey within 1 pixel.
// Cream walls under blue-black slates in two lengths: the western higher and nearer the beach, the eastern set back 2.8 m, its far corner cut off on the slant, so that its gable bends and its roof's edge runs slantwise with it. White boards up both gables, with a dark gap at each point.
// Not in the photographs, so judged: the back wall, the west end and its low annex (the survey has its height), and what the shrubs hide of the front's doors.
// u runs along the front from the east, o out to the beach; heights are above mean sea level.
import { plant } from '../garden.js';
import { gutter, pipe } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { bargeLine } from '../kit/roofs.js';
import { gabledBlock } from '../kit/walls.js';
import own from './own.gen.js';

const F = new Frame(772.806, -669.763, -0.98437, -0.1761), CREAM = of('render', 0xe2dbcb), UPVC = gloss(0xf4f5f3), HUNG = of('slate', 0x565b5a), FAR = of('slate', 0x373d48), DARK = of('render', 0x2c302f), LEDGE = of('concrete', 0x8b7764), FELT = of('concrete', 0x6d6f70), FOOT = 3.3;
const SLATES = { slate: [0x393e49, 0x353a45, 0x3d424d, 0x383d47], growth: [0x5b5f58, 0x66685c], grown: lichen({ ridge: 0.1, all: 0.04 }), wide: 0.3, gauge: 0.22, vary: 0.1 };
const pane = (u0, u1, y0, y1, split = [], vent = [], more) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)), vent }, make: 'casement', paint: UPVC, frame: 0.065, deep: 0.1, ajar: false, sill: false, ...more }), glassDoor = (u0, u1) => ({ u0, u1, y0: 5.08, y1: 7.08, style: 'door', leaf: 'glazed', paint: UPVC, frame: UPVC, sill: false, deep: 0.1, step: false });
// boards up a gable, their ends short of its point
const boards = (m, g, s, [om, ym], ends, out) => { for (const [o, y] of ends) { const t = 0.3 / Math.abs(o - om), a = om + (o - om) * t, b = ym + (y - ym) * t; bargeLine(m, g, [[s * a, b + 0.03], [s * o, y + 0.03]], out, 0.2, UPVC); } };

function west(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, list = (l) => (some ? l : []), R = [-4, 9.58], A = 0.12, B = 11.5;
  gabledBlock(m, f, { u0: A, u1: B, ridge: R, front: { o: 0, eave: [0.32, 7.31] }, back: { o: -8, eave: [-8.32, 7.31] }, foot: FOOT, over: [0.18, 0.18], cover: FAR, slates: SLATES, crest: of('slate', 0x3a3f48), spout: UPVC, barge: { look: DARK, high: 0.08 }, fascia: UPVC, seed: 3,
    walls: { front: { look: CREAM, holes: [pane(1.82, 2.88, 5.9, 7.06, [2.36], [0.78, 0.78]), pane(3.94, 4.24, 5.6, 7.06), pane(5.38, 7.66, 5.9, 7.06, [5.93, 6.51, 7.08], [0.72, 0.72, 0.72, 0.72]), glassDoor(9.16, 9.96), glassDoor(10.04, 10.68)] },
      back: { look: CREAM, holes: list([pane(2.0, 3.2, 6.0, 7.0, [2.6]), pane(5.0, 6.2, 6.0, 7.0, [5.6]), { u0: 7.6, u1: 8.45, y0: 5.1, y1: 7.05, style: 'door', leaf: 'half', paint: UPVC, frame: UPVC, sill: false, deep: 0.1, step: false }, pane(9.3, 10.5, 6.0, 7.0, [9.9])]) }, left: { look: HUNG }, right: { look: CREAM } } });
  if (some) for (const [g, s, out] of [[f.across(A, 0, -1), 1, 0.21], [f.across(B, 0, 1), -1, 0.21]]) boards(m, g, s, R, [[0.32, 7.31], [-8.32, 7.31]], out);
  m.wall(f, { u0: B, u1: 14.7, o: -0.6, y0: FOOT, top: [[B, 7.2], [14.7, 7.2]], look: CREAM, holes: list([pane(11.62, 12.5, 5.9, 6.95, [12.06], [0.72, 0.72]), pane(13.3, 14.1, 6.0, 7.0)]) }); m.wall(f.across(14.7, 0, 1), { u0: 0.6, u1: 6.1, y0: FOOT, top: [[0.6, 7.2], [6.1, 7.2]], look: CREAM }); m.wall(f.back(0, 0), { u0: -14.7, u1: -B, o: 6.1, y0: FOOT, top: [[-14.7, 7.2], [-B, 7.2]], look: CREAM }); m.box(f, B, 14.8, -6.2, -0.5, 7.15, 7.42, UPVC, { back: true, under: true }); m.flat(f, [[B, -6.15, 7.43], [14.75, -6.15, 7.43], [14.75, -0.55, 7.43], [B, -0.55, 7.43]], [0, 0, 1], FELT);
  if (fine) { pipe(m, f, 4.55, 0, 4.8, 7.2, UPVC, 0.3); m.mesh.bar(f.at(3.35, -3.55, 9.1), f.at(3.35, -3.55, 9.75), 0.055, UPVC, 8); m.mesh.bar(f.at(3.35, -3.55, 9.68), f.at(3.35, -3.55, 9.78), 0.085, UPVC, 8); m.box(f, 3.2, 3.5, -3.72, -3.38, 9.2, 9.42, UPVC, { back: true }); }
}

// The eastern length. Its gable looks east for 2 m, then turns along the slant to the back wall.
const R = [-5.1, 8.87], K = 0.581, N = -2.5, S = -8.12, top = (o) => R[1] - Math.abs(o - R[0]) * K, P = [[-3.7, -2.8], [-3.7, -4.75], [-1.25, -7.86]], V = 0.17, SLOPE = (P[2][0] - P[1][0]) / (P[1][1] - P[2][1]); // SLOPE: how far west the slant goes for each metre back
const edge = (o) => (o > -4.68 ? P[0][0] - V : P[1][0] - V * 1.28 + Math.max(0, P[1][1] - o) * SLOPE);
function east(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, W = 0.1, low = (o) => top(o) - 0.08;
  m.wall(f, { u0: P[0][0], u1: W, o: -2.8, y0: FOOT, top: [[P[0][0], low(-2.8)], [W, low(-2.8)]], look: CREAM });
  m.wall(f.across(P[0][0], 0, -1), { u0: -4.75, u1: -2.8, y0: FOOT, top: [[-4.75, low(-4.75)], [-2.8, low(-2.8)]], look: CREAM });
  const a = f.at(...P[2], 0), b = f.at(...P[1], 0), l = Math.hypot(b[0] - a[0], b[2] - a[2]), g = new Frame(a[0], a[2], b[0] - a[0], b[2] - a[2]), at = (o) => ((o - P[2][1]) / (P[1][1] - P[2][1])) * l;
  m.wall(g, { u0: 0, u1: l, y0: FOOT, top: [[0, low(P[2][1])], [at(R[0]), low(R[0])], [l, low(P[1][1])]], look: CREAM }); m.wall(f.back(0, 0), { u0: -W, u1: -P[2][0], o: -P[2][1], y0: FOOT, top: [[-W, low(P[2][1])], [-P[2][0], low(P[2][1])]], look: CREAM });
  // the two slopes, each down from the ridge; the back one's east side follows the slant
  const run = (o) => Math.hypot(o - R[0], top(o) - R[1]), rear = f.back(0, 0), U = edge(R[0]);
  slated(m, f, { ...SLATES, left: () => P[0][0] - V, right: () => W, top: [R[0], R[1]], foot: [N, top(N)], seed: 21 }); slated(m, rear, { ...SLATES, left: () => -W, right: (v) => -(U + ((edge(S) - U) * v) / run(S)), top: [-R[0], R[1]], foot: [-S, top(S)], seed: 23 });
  m.flat(f, [[P[0][0] - V, R[0], R[1] - 0.05], [W, R[0], R[1] - 0.05], [W, N, top(N) - 0.05], [P[0][0] - V, N, top(N) - 0.05]], [0, 0, -1], DARK); m.flat(f, [[U, R[0], R[1] - 0.05], [W, R[0], R[1] - 0.05], [W, S, top(S) - 0.05], [edge(S), S, top(S) - 0.05]], [0, 0, -1], DARK);
  m.mesh.bar(f.at(U, R[0], R[1] + 0.02), f.at(W, R[0], R[1] + 0.02), 0.08, of('slate', 0x3a3f48), fine ? 7 : 4); if (!some) return;
  boards(m, f.across(P[0][0], 0, -1), 1, [R[0] + 0.12, R[1] - 0.07], [[N, top(N)]], V + 0.02); { const d = at(R[0]) - at(R[0] - 0.3); bargeLine(m, g, [[at(S), top(S) + 0.03], [at(R[0]) - d, top(R[0] - 0.3) + 0.03]], V + 0.02, 0.2, UPVC); }
  for (const [o, s] of [[-2.8, 1], [S + 0.14, -1]]) m.box(f, s > 0 ? P[0][0] - 0.1 : edge(S) + 0.1, W, s > 0 ? o : S + 0.02, s > 0 ? N - 0.04 : o + 0.16, top(s > 0 ? N : S) - 0.2, top(s > 0 ? N : S) - 0.03, UPVC, { back: true, under: true });
  if (fine) { gutter(m, f, P[0][0] - V, W, N - 0.02, top(N) + 0.0, UPVC); } // the brown ledge along the foot of the slanting wall
  m.box(g, -0.1, l + 0.02, 0, 0.16, FOOT, 5.94, LEDGE, { under: true }); m.box(g, -0.1, l + 0.04, 0, 0.2, 5.94, 6.04, of('concrete', 0xa58c78), { under: true });
  { const Q = (u, o, h) => [u, o, top(o) + h], [u0, u1, o0, o1] = [-1.05, 0.0, -5.95, -6.7], glass = gloss(0x8fb0c6, 'blue', 40); m.flat(f, [Q(u0, o0, 0.07), Q(u1, o0, 0.07), Q(u1, o1, 0.07), Q(u0, o1, 0.07)], [0, -K, 1], glass); if (fine) for (const [a0, a1, b0, b1] of [[u0 - 0.06, u0, o0 + 0.05, o1 - 0.05], [u1, u1 + 0.06, o0 + 0.05, o1 - 0.05], [u0 - 0.06, u1 + 0.06, o0 + 0.05, o0], [u0 - 0.06, u1 + 0.06, o1, o1 - 0.05]]) m.flat(f, [Q(a0, b0, 0.085), Q(a1, b0, 0.085), Q(a1, b1, 0.085), Q(a0, b1, 0.085)], [0, -K, 1], gloss(0x4d5155, 'grey')); } // a roof light, sky in its glass
}

const ROWS = own.gardens.beachroadhouse, BIG = ROWS.filter((r) => r[4] > 1.1);
const garden = (m) => plant(m.mesh, m.level > 1 ? ROWS : BIG, m.level > 2 ? 3 : m.level < 1 ? m.level : 1, true);

export const BEACH_ROAD_HOUSE = { 233007293: built(west, east, garden) };
