// Godolphin House, Church Road, Hugh Town (OpenStreetMap 390404803): flats of the 1960s, three white rendered storeys under flat roofs, next to Rosevean and its twin (rosevean.js).
// P43 stands on the pavement before Rosevean and looks along its street front; P84 sees that front from the hill with the church, P1143 its north-west side from the church corner.
// All three were solved together with the laser survey, which gives the blocks behind.
// Judged: the way in (behind the hedge in every photograph), and the back walls, of which only the widths and heights are known. Left out: parked cars.
// u runs along the street front from the end by Rosevean, o out to the road; heights are above mean sea level.
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { aerial } from '../kit/fittings.js';
import { grow, hedgeOrBlock } from '../kit/planting.js';
import { edgedFelt } from '../kit/roofs.js';
import { casement, sillsAt, slabHeads } from '../kit/windows.js';
import { castWall } from '../kit/yardwalls.js';

const G = new Frame(675.91, -530.58, -0.805, -0.5933), BACK = G.back(0, 0), L = 15.28, END = 19.53, TOP = 18.13, REAR = 18.24, FOOT = 9.4;
const WALL = of('render', 0xebe8e1), HEAD = of('render', 0xf1efe9), SILL = of('concrete', 0x6f6c66), WHITE = gloss(0xf0f2f1), PANE = gloss(0x9fb0ba, 'varnish'), CAST = of('concrete', 0xa9a69f), CAP = of('concrete', 0xc4c1b8), POST = of('render', 0xe6e4dc), LOW = of('coursed', 0x787164), LOWCAP = of('concrete', 0x6b665c), CRACK = of('concrete', 0x8f8c86);
const SILLS = [10.72, 13.4, 16.05], HIGH = 1.2; // the three storeys' window sills, and how high their windows are

const row = (list, more = {}) => SILLS.flatMap((y) => list.map(([a, b, split = [], up = HIGH]) => casement(a, b, y, y + up, { split, net: 'full' }, { deep: 0.13, ...more })));
// One wall with its windows, each under a concrete head and over a thin dark sill.
function side(m, f, a, b, o, top, holes = [], heads = true) {
  m.wall(f, { u0: a, u1: b, o, y0: FOOT, top: [[a, top], [b, top]], look: WALL, holes });
  const w = holes.filter((h) => h.style !== 'door'); if (heads) slabHeads(m, f, o, w, { look: HEAD }); sillsAt(m, f, o, w, SILL, 0.05);
}

function flats(m) {
  const near = m.level > 2, fine = m.level > 1, R = (u) => G.across(u, 0, 1), LEFT = (u) => G.across(u, 0, -1);
  // the street front: two lights, one, and two; the single one at the top hangs open
  const front = row([[5.4, 7.7, [0.5]], [8.8, 9.9], [12.7, 15.0, [0.5]]]); side(m, G, 0, L, 0, TOP, front);
  if (near) { const w = front[7], a = w.u0 + 0.05, b = w.u1 - 0.05, top = [0.03, w.y1 - 0.04], low = [0.33, w.y0 + 0.14], at = (k) => [top[0] + (low[0] - top[0]) * k, top[1] + (low[1] - top[1]) * k], bar = (p, q) => m.mesh.bar(G.at(p[0], ...at(p[1])), G.at(q[0], ...at(q[1])), 0.032, WHITE, 4);
    bar([a, 0], [b, 0]); bar([a, 1], [b, 1]); bar([a, 0], [a, 1]); bar([b, 0], [b, 1]); for (const s of [1, -1]) m.flat(G, [[a, ...at(1)], [b, ...at(1)], [b, ...at(0)], [a, ...at(0)]], [0, s, s * 0.3], PANE); }
  if (near) for (const [p, q] of [[[0.75, 15.52], [1.3, 15.4]], [[1.3, 15.4], [1.75, 15.44]], [[1.75, 15.44], [2.3, 15.3]], [[2.3, 15.3], [3.1, 15.28]]]) m.mesh.bar(G.at(p[0], 0.004, p[1]), G.at(q[0], 0.004, q[1]), 0.012, CRACK, 4); // a long crack, filled
  // the end by Rosevean: one window to a storey, near the corner
  side(m, LEFT(0), -7.7, 0, 0, TOP, row([[-1.95, -0.36, [0.5]]]));
  // the narrower piece that stands back at the other end
  side(m, R(L), 0, 2, 0, TOP, row([[0.6, 1.15]])); side(m, G, L, END, -2, TOP, [...row([[15.55, 16.2]]).slice(1), { u0: 17.5, u1: 18.45, y0: 9.72, y1: 11.9, style: 'door', leaf: 'glazed', paint: WHITE, sill: false, step: false, deep: 0.12 }]);
  side(m, R(END), 2, 4.6, 0, TOP, [casement(2.9, 3.6, 14.9, 16.15, { split: [], net: 'full' }, { deep: 0.13 }), casement(2.9, 3.6, 12.25, 13.45, { split: [] }, { deep: 0.13 })]); side(m, BACK, -END, -L, 4.6, TOP); side(m, R(L), 4.6, 7.7, 0, TOP);
  side(m, BACK, -L, -4.1, 7.7, TOP, row([[-14.2, -12.2, [0.5]], [-10.6, -9.6], [-7.9, -5.9, [0.5]]]));
  // the block behind, joined by a narrower link, and the stair's head above both roofs
  side(m, LEFT(-3.63), -18.04, -7.7, 0, REAR, row([[-16.6, -14.4, [0.5]], [-12.2, -10.4, [0.5]]])); side(m, G, -3.63, 0, -7.7, REAR); side(m, R(4.1), 7.7, 10.1, 0, REAR, row([[8.4, 9.4]])); side(m, G, 4.1, 4.8, -10.1, REAR);
  side(m, R(4.8), 10.1, 18.04, 0, REAR, row([[11.3, 13.7, [0.45]]], { style: { split: [0.45] } })); side(m, BACK, -4.8, 3.63, 18.04, REAR, row([[-3.9, -1.8, [0.5]], [0.4, 2.6, [0.5]]]));
  edgedFelt(m, G, { u0: 0, u1: L, o0: -7.7, o1: 0, y: TOP, sides: [true, true, true, true] }); edgedFelt(m, G, { u0: L, u1: END, o0: -4.6, o1: -2, y: TOP, sides: [true, true, false, true] });
  edgedFelt(m, G, { u0: -3.63, u1: 4.1, o0: -10.1, o1: -7.7, y: REAR, sides: [true, false, true, true] }); edgedFelt(m, G, { u0: -3.63, u1: 4.8, o0: -18.04, o1: -10.1, y: REAR, sides: [false, true, true, true] });
  m.box(G, 0.9, 3.9, -11, -8.1, REAR - 0.05, 19.8, WALL, { back: true }); edgedFelt(m, G, { u0: 0.9, u1: 3.9, o0: -11, o1: -8.1, y: 19.9 });
  if (near) { aerial(m, G, 0.5, -3.9, TOP, 2.2); m.pipe(R(L), 7.45, 0, FOOT, TOP - 0.1, WHITE); }
  else if (fine) m.mesh.bar(G.at(0.5, -3.9, TOP), G.at(0.5, -3.9, TOP + 2.2), 0.02, CRACK, 3);
  garden(m);
}

// Before the house: a low grey rendered wall along the pavement with a white post at its end, shrubs behind it, and the open way in; then, round the corner to Church Street, a low dark wall under a clipped hedge (P1143, and the survey for its line).
function garden(m) {
  const fine = m.level > 1, line = [[0.2, 3.52, 9.75, 10.72], [14.1, 3.52, 9.7, 10.62]]; castWall(m, G, line, { wide: 0.24, round: 0.03, look: CAST, cap: CAP, ends: [false, false] }); m.box(G, 14.1, 14.4, 3.36, 3.68, 9.4, 10.78, POST, { back: true });
  const bend = [[28, 1.5], [31, 2.6], [34, 3.5], [37, 2.9], [41, 0.9], [45, -1.3], [49, -2.9], [53, -5.3], [56, -7.6]], foot = (u) => 9.3 - Math.max(0, u - 32) * 0.022;
  castWall(m, G, bend.map(([u, o]) => [u, o, foot(u), foot(u) + 0.75]), { wide: 0.3, round: 0.03, look: LOW, cap: LOWCAP, ends: [false, false] });
  hedgeOrBlock(m, bend.map(([u, o]) => { const [x, , z] = G.at(u - 0.25, o - 0.6, 0); return [x, z, foot(u)]; }), { high: 1.7, wide: 1.1, coat: 2.4, leaf: 1.2, tint: [0x34481f, 0x2b3d1b, 0x42582a, 0x4c612e], under: 0x1f2b14 });
  if (fine) grow(m, 'godolphin');
}

export const GODOLPHIN = { 390404803: built(flats) };
