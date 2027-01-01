// Higher Town, St Martin's, below the lane: the white slated house beside Connemara Farm, the grey cottage at the end of its yard with a long low shed across its foot, and the gateway with two egg-shaped stones at the top of the path down to them.
// Read from P1062 (the gateway, the slates and the chimney, from the lane above), P1442 (the grey cottage's wall on the yard) and P54 (from the air: both fronts, the shed's sun panels), solved with the laser survey.
// G is the white house's front, E the grey cottage's: u from the left as each is seen from the sea side, o out of it. S, the shed: u runs out of the cottage's front, o towards the south. Heights are metres over mean sea.
// Judged: the walls that P1062's and P54's hedges hide, every wall to the north and west but for what P1062 shows of it, the insides of the gateway's wall.
import { ridge, rolltiles } from '../kit.js';
import { fitted } from '../hewn.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, mirrored, of, outward } from '../kit/basics.js';
import { blockStack, chimneyPot } from '../kit/chimneys.js';
import { leaningLadder, whipAerial } from '../kit/fittings.js';
import { hoopGate } from '../kit/metal.js';
import { grow } from '../kit/planting.js';
import { glazedLean } from '../kit/porches.js';
import { bargeLine, oldSheets, slatePitch, solarPanels } from '../kit/roofs.js';
import { bareStones, endWall, rubbleFace } from '../kit/walls.js';
import { casement, sills } from '../kit/windows.js';
import { eggPost } from '../kit/yardwalls.js';

const G = new Frame(3092.5, -5542.1, 0.4673, -0.8841), E = new Frame(3111.41, -5537.08, -0.2935, -0.956), S = E.across(0, 0, -1), GATE = new Frame(3071.66, -5563.53, 0.905, 0.427), box = edged(0.006);
const LIME = of('render', 0xe9e7df), WHITE = gloss(0xe9eae6), BLACK = gloss(0x26282b, 'black'), GREY = gloss(0x8b9193, 'grey'), DARK = of('concrete', 0x3b3a3a), SLAB = of('concrete', 0x77736b), CEMENT = of('concrete', 0x8b887f);
const RENDER = of('render', 0x85837a), SLATES = { slate: [0x4f4c50, 0x565357, 0x48464a, 0x5d5a5d], growth: [0x8a8a80], vary: 0.1 }, MOSSY = [0x726c62, 0x68635a, 0x7c766b, 0x625d55];
const WORN = { tones: [0x77756b, 0x6a685f, 0x838076, 0x5d5c55, 0x8e8b80, 0x716f66].map(lin), mortar: RENDER, far: RENDER, lay: fitted, high: [0.16, 0.34], long: [0.9, 1.9], size: 0.27, small: 0.3, joint: 0.045, pale: 0.35, cell: 0.1 };
const wall = (m, look) => (g, w) => m.wall(g, { ...w, look });
const lights = (u0, u1, y0, y1, n = 3, more) => casement(u0, u1, y0, y1, n, { paint: WHITE, deep: 0.07, frame: 0.055, ...more });

// ---- The white house: slates in long even courses, a ridge white with lichen, a stepped white chimney
const W = { L: 9.85, back: -5.0, mid: -2.45, top: 26.5, front: 24.75, rear: 24.45, foot: 20.9 }, over = (o) => W.top - (o > W.mid ? (W.top - W.front) / (0.14 - W.mid) : (W.top - W.rear) / (W.mid - W.back + 0.14)) * Math.abs(o - W.mid);
function slatehouse(m) {
  const f = G, near = m.level > 2, fine = m.level > 1, line = [[W.back, over(W.back) - 0.06], [W.mid, W.top - 0.06], [0, over(0) - 0.06]], small = (c) => ({ u0: c - 0.36, u1: c + 0.36, y0: 23.85, y1: 24.5, style: 'pair', paint: gloss(0x3a332e, 'brown'), deep: 0.1, frame: 0.05 }), holes = [small(2.7), small(5.8), small(7.35), { ...small(5.6), y0: 21.9, y1: 22.9, u0: 5.1, u1: 6.1 }, { ...small(8), y0: 21.9, y1: 22.9, u0: 7.6, u1: 8.6 }, { u0: 1.3, u1: 2.15, y0: 21.3, y1: 23.25, style: 'door', paint: gloss(0x3a332e, 'brown'), sill: false, deep: 0.12 }];
  m.wall(f, { u0: 0, u1: W.L, y0: W.foot, top: [[0, over(0) - 0.06], [W.L, over(0) - 0.06]], look: LIME, holes }); m.wall(f.back(0, 0), { u0: -W.L, u1: 0, o: -W.back, y0: W.foot, top: [[-W.L, over(W.back) - 0.06], [0, over(W.back) - 0.06]], look: LIME }); endWall(m, f, 0, -1, line, wall(m, LIME), W.foot); endWall(m, f, W.L, 1, line, wall(m, LIME), W.foot);
  slatePitch(m, f, { u0: -0.06, u1: W.L + 0.06, top: [W.mid, W.top], foot: [0.14, W.front], kind: SLATES, grown: lichen({ ridge: 0.15, all: 0.03, seed: 3 }), seed: 81, wide: 0.42, gauge: 0.2, spout: BLACK, fascia: WHITE, high: 0.12 }); slatePitch(m, f, { u0: -0.06, u1: W.L + 0.06, top: [W.mid, W.top], foot: [W.back - 0.14, W.rear], kind: SLATES, grown: lichen({ ridge: 0.15, all: 0.03, seed: 5 }), seed: 83, wide: 0.42, gauge: 0.2, spout: BLACK, fascia: BLACK, high: 0.14 });
  if (fine) { ridge(m, f, 0.5, W.L - 0.75, W.mid, W.top + 0.05, 0.75, of('concrete', 0xc9c7bd), { r: 0.1, long: 0.42 }); sills(m, f, holes.slice(0, 5), SLAB, 0.07); }
  // the chimneys: three steps of white at the north end, each narrower, and a red pot; a plain white one on the other gable
  const top = 27.3; blockStack(m, f, 9.42, W.mid, 0.84, 0.8, 25.7, 26.95, LIME); blockStack(m, f, 9.42, W.mid, 0.76, 0.7, 26.94, 27.15, LIME); blockStack(m, f, 9.42, W.mid, 0.6, 0.56, 27.14, top, LIME); if (m.level >= 1) chimneyPot(m, f, 9.42, W.mid, top, 0.48, of('concrete', 0x8c4f3d), 0.125);
  blockStack(m, f, 0.3, W.mid, 0.62, 0.72, 25.7, 27.35, LIME); if (m.level >= 1) chimneyPot(m, f, 0.3, W.mid, 27.35, 0.3, of('concrete', 0xb9a984), 0.13);
  // three little white vents in a row on the slates (P1062)
  if (fine) for (const u of [5.98, 5.22, 4.52]) { const o = -3.3, y = over(o) + 0.02; box(m, f, u - 0.14, u + 0.14, o - 0.16, o + 0.12, y - 0.1, y + 0.13, WHITE); box(m, f, u - 0.06, u + 0.15, o - 0.19, o - 0.155, y - 0.06, y + 0.07, DARK); }
  // behind, a wide low lean-to under silver sheets; at the south end a small slated one, hipped to the front; a glazed porch at the door
  const shed = [[-5.0, 24.28], [-8.15, 23.75]]; oldSheets(m, f, { u0: -0.05, u1: W.L - 0.3, rows: shed, tones: [0xa9aaa6, 0xb5b5b0, 0x9c9d9a], seed: 5 }, near ? { pitch: 0.1, deep: 0.02, vary: 0.05 } : { pitch: 0.3 }); m.wall(f.back(0, 0), { u0: -W.L + 0.4, u1: 0, o: 8.0, y0: W.foot, top: [[-W.L + 0.4, 23.7], [0, 23.7]], look: LIME }); for (const [u, way] of [[0, -1], [W.L - 0.4, 1]]) endWall(m, f, u, way, [[-8, 23.7], [-5, 24.2]], wall(m, LIME), W.foot);
  const a = -3.1, e = 23.55, t = 24.95, at = [[a, 0.1, e], [a, W.back, e]], cover = of('slate', 0x4c4c52), P = [[0, -1.5, t], [0, W.back, t]]; m.flat(f, [at[0], P[0], P[1], at[1]], [-0.5, 0, 1], cover); m.flat(f, [at[0], [0, 0.1, e], P[0]], [0, 0.6, 1], cover); m.wall(f, { u0: a + 0.12, u1: 0, y0: W.foot, top: [[a + 0.12, e - 0.03], [0, e - 0.03]], look: LIME, holes: [{ ...small(-1.5), y0: 21.9, y1: 22.9, u0: -2.1, u1: -0.9 }] });
  endWall(m, f, a + 0.12, -1, [[W.back, e - 0.03], [0, e - 0.03]], wall(m, LIME), W.foot); m.wall(f.back(0, 0), { u0: 0, u1: -a - 0.12, o: -W.back, y0: W.foot, top: [[0, t - 0.03], [-a - 0.12, e - 0.03]], look: LIME }); m.box(f, a - 0.02, 0, 0, 0.14, e - 0.12, e, WHITE, { under: true }); m.box(f, a - 0.04, a + 0.12, W.back, 0.14, e - 0.12, e, WHITE, { under: true, back: true });
  glazedLean(m, f, { u0: 0.75, u1: 2.8, out: 1.35, y0: 21.3, dwarf: 0.75, top: 23.72, low: 23.15, wall: LIME, look: gloss(0x3f3832, 'brown'), bays: 3, foot: W.foot });
}

// ---- The grey cottage: old cement flaking off the rubble, white lights three in a row, tiles of two ages
const C = { L: 14.23, back: -5.1, mid: -2.55, top: 23.3, eave: 21.68, foot: 17.0 }, roof = (o) => C.top - ((C.top - C.eave) * Math.abs(o - C.mid)) / (0.16 - C.mid);
const TILE = { wide: 0.25, rolls: 1, high: 0.045, courses: 9 }, FADED = { ...TILE, tones: [0x8d8378, 0x978c80, 0x81776d, 0x9c9287].map(lin), lichen: { color: lin(0xb0a899), much: 0.3, size: 0.5 }, far: of('concrete', 0x8b8177) }, RED = { ...TILE, tones: [0x94695a, 0x9d7365, 0x8a6052, 0xa37d6f].map(lin), far: of('concrete', 0x97705f) };
function cottage(m) {
  const f = E, near = m.level > 2, fine = m.level > 1, line = [[C.back, roof(C.back) - 0.06], [C.mid, C.top - 0.06], [0, roof(0) - 0.06]];
  const high = [lights(10.13, 11.12, 20.75, 21.58), { ...lights(12.1, 13.1, 20.75, 21.58), style: { split: [1 / 3, 2 / 3], vent: [0.5, 0.5, 0.5] } }, lights(7.15, 8.05, 20.72, 21.55, 2), lights(3.6, 4.5, 20.72, 21.55, 2)], tall = { split: [0.5], vent: [0.7, 0.7] }, low = [lights(12.02, 13.05, 18.9, 20.05), lights(10.2, 11.1, 18.9, 19.78), { ...lights(7.0, 8.08, 18.75, 19.95), style: tall }, { ...lights(3.5, 4.55, 18.75, 19.95), style: tall }], door = { u0: 5.3, u1: 6.2, y0: 17.6, y1: 19.6, style: 'door', leaf: 'boards', paint: gloss(0x6f7f7c, 'green'), sill: false, deep: 0.12 }, holes = [...high, ...low, door];
  // low down the cement is worn so thin that every stone shows through it; above, and beyond the crack, it still covers them
  const K = 11.19, Y = 20.08, part = (u0, u1, y0, y1, top) => ({ u0, u1, y0, top: [[u0, y1], [u1, y1]], holes: holes.map((h) => ({ ...h, u0: Math.max(h.u0, u0), u1: Math.min(h.u1, u1), y0: Math.max(h.y0, y0), y1: Math.min(h.y1, y1) })).filter((h) => h.u1 - h.u0 > 0.2 && h.y1 - h.y0 > 0.2), ...top }), head = roof(0) - 0.06;
  if (near) { rubbleFace(m, f, part(0, K, C.foot, Y), WORN, 7); m.wall(f, { ...part(0, K, Y, head), look: RENDER }); m.wall(f, { ...part(K, C.L, C.foot, head), look: RENDER }); } else m.wall(f, { u0: 0, u1: C.L, y0: C.foot, top: [[0, head], [C.L, head]], look: RENDER, holes });
  bareStones(m, f, { u0: 4, u1: 11.0, y0: 20.1, y1: 20.7, much: 0.3, size: 0.24, tones: [0x77756c, 0x7f7d73].map(lin), holes, seed: 5 }); bareStones(m, f, { u0: 11.3, u1: 14.1, y0: 20.1, y1: 21.3, much: 0.35, size: 0.16, tones: [0x8f8b80, 0x9b978b].map(lin), holes, seed: 9 });
  m.wall(f.back(0, 0), { u0: -C.L, u1: 0, o: -C.back, y0: 18.6, top: [[-C.L, roof(C.back) - 0.06], [0, roof(C.back) - 0.06]], look: RENDER, holes: mirrored([{ ...lights(11.4, 12.4, 20.65, 21.4, 2) }]) }); endWall(m, f, C.L, 1, line, wall(m, CEMENT), C.foot); endWall(m, f, 0, -1, line, wall(m, RENDER), C.foot);
  // old faded tiles over most of it, newer red ones over the north end
  const J = 10.9; for (const [o, y] of [[0.16, C.eave], [C.back - 0.16, roof(C.back - 0.16)]]) for (const [a, b, how] of [[-0.06, J, FADED], [J, C.L + 0.1, RED]]) { if (fine) rolltiles(m, f, { u0: a, u1: b, mid: C.mid, ridge: C.top, o, y, ...how, seed: 91 + o + a }); else m.flat(f, [[a, C.mid, C.top], [b, C.mid, C.top], [b, o, y], [a, o, y]], [0, Math.sign(o - C.mid), 1], { ...how.far, whole: true }); }
  for (const [o, s] of [[0, 1], [C.back, -1]]) m.box(f, 0, C.L, Math.min(o, o + s * 0.13), Math.max(o, o + s * 0.13), roof(o + s * 0.13) - 0.16, roof(o + s * 0.13) - 0.02, of('boards', 0x6c6961), { under: true, back: true });
  const g = outward(f, C.L, 1); bargeLine(m, g.g, [[C.back - 0.16, roof(C.back - 0.16)], [C.mid, C.top + 0.02], [0.16, C.eave]].map(([o, y]) => [g.s * o, y]).sort((p, q) => p[0] - q[0]), 0.1, 0.12, of('concrete', 0xb3ada2)); if (fine) ridge(m, f, -0.06, C.L + 0.1, C.mid, C.top + 0.07, 0.6, of('concrete', 0x5c5750), { r: 0.13, long: 0.45 });
  if (!fine) return; for (const h of holes.slice(0, 8)) m.box(f, h.u0 - 0.06, h.u1 + 0.06, -0.06, 0.07, h.y0 - 0.06, h.y0, SLAB, { under: true }); if (near) m.flat(f, [[11.2, 0.012, 19.3], [11.225, 0.012, 19.3], [11.21, 0.012, 21.6], [11.19, 0.012, 21.6]], [0, 1, 0], DARK); // a crack from the eave to the window below
  whipAerial(m, E, C.L - 0.5, -2.2, 22.6, 24.9); leaningLadder(m, f, [5.95, 0.06, 17.8], [9.55, 0.06, 17.8], [0, 0.03, 0.32], 13, GREY);
}
// The long shed across the cottage's foot: brown sheets, one nearly new, three rows of sun panels to the south.
function longshed(m) {
  const near = m.level > 2, f = S, a = -9.2, b = 2.78, R = [0.8, 21.05], F = [5.55, 19.45], N = [-0.1, 20.75], line = [[-0.05, 20.68], [R[0], R[1] - 0.06], [5.45, 19.42]], foot = 16.7;
  oldSheets(m, f, { u0: a - 0.12, u1: b + 0.12, rows: [R, [3.2, (R[1] + F[1]) / 2 + 0.01], F], tones: MOSSY, seed: 3, slips: { '1,4': [0, 0, 0xa9a198] } }, near ? { pitch: 0.146, deep: 0.05 } : { pitch: 0.4 }); m.flat(f, [[a - 0.12, ...R], [b + 0.12, ...R], [b + 0.12, ...N], [a - 0.12, ...N]], [0, -0.3, 1], of('sheet', MOSSY[0]));
  m.wall(f, { u0: a, u1: b, o: 5.45, y0: foot, top: [[a, 19.42], [b, 19.42]], look: RENDER, holes: [lights(-1.2, 0.0, 17.9, 18.8, 2), lights(-4.6, -3.4, 17.9, 18.8, 2), { u0: 1.0, u1: 2.0, y0: 17.1, y1: 19.0, style: 'door', leaf: 'boards', paint: gloss(0x6f7f7c, 'green'), sill: false, deep: 0.1 }] }); for (const [u, way] of [[a, -1], [b, 1]]) endWall(m, f, u, way, line, wall(m, RENDER), foot); m.wall(f.back(0, 0), { u0: -b, u1: -a, o: 0.05, y0: foot, top: [[-b, 20.68], [-a, 20.68]], look: RENDER });
  solarPanels(m, f, { u0: -4.3, u1: 2.4, top: [1.25, 20.96], foot: [5.2, 19.63], across: 8, down: 3 }); if (m.level > 1) m.box(f, a - 0.12, b + 0.12, R[0] - 0.14, R[0] + 0.14, R[1], R[1] + 0.09, of('sheet', 0xa29b90));
  // the corner behind, under a flat sheet
  m.box(E, 0.1, 3.0, -8.2, -5.1, 20.45, 20.6, of('sheet', 0x7b766d), { under: true, back: true }); m.wall(E.back(0, 0), { u0: -3.0, u1: -0.1, o: 8.2, y0: 18.6, top: [[-3.0, 20.45], [-0.1, 20.45]], look: RENDER }); endWall(m, E, 3.0, 1, [[-8.2, 20.45], [-5.1, 20.45]], wall(m, RENDER), 18.6);
}

// ---- The gateway on the lane (P1062): two rough granite posts, each with an egg of stone set on it in cement, and a rusty gate of hooped bars between them
function gateway(m) {
  eggPost(m, GATE, 0, 0, { foot: 25.4, top: 26.82, wide: 0.44, egg: [0.34, 0.45], seed: 3 }); eggPost(m, GATE, 1.39, 0, { foot: 25.4, top: 26.86, wide: 0.44, egg: [0.3, 0.45], seed: 8 });
  hoopGate(m, GATE, [0.24, -0.12], [1.18, -0.04], 25.9, 0.82, of('concrete', 0x49332a));
}
const garden = (m) => grow(m, 'connemaracottage');

export const CONNEMARA_COTTAGE = { 233563892: built(slatehouse, gateway, garden), 233563886: built(cottage, longshed) };
