// Numbers 7, 8 and 9 Buzza Street, Hugh Town (OpenStreetMap 992433983, ..984 and ..985, from the tall house down): three cottages under one roof of old slates, white, cream and a greyer cream, black at the foot.
// P1409 shows number 8 whole, the right half of number 7 and most of number 9. Its camera was solved with their fronts and the laser survey, within 3 pixels; it stood against the wall across the street.
// Not seen, so judged: number 7's left half (made as number 8's, its door at the same hand), everything behind (heights and depths are the survey's and the map's, the windows made up), the gable at the far end, the rooms.
// Left out: the yellow curtain and the plants inside number 9's windows.
// u runs along the front from number 7 to number 9, o out from it; heights are above mean sea level.
import { PAINTS, block, brickStack, gutter, ridge, slateEdge } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { lichen, slated } from '../recipes.js';

const F = new Frame(493.6, -460.85, -0.032, -0.9995), of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) });
const WHITE = gloss(0xf0f1ef), BLUE = gloss(0x2c3c5c, 'blue'), DARK = gloss(0x2b2721, 'black'), BLACK = gloss(0x1d1e1e, 'black'), BRASS = gloss(0x8a7a50, 'cream'), STEEL = of('render', 0xa9abac);
const TAR = of('render', 0x1c1c1a), SILL = of('slate', 0x45464a), SLATE = of('slate', 0x56544c), FELT = of('concrete', 0x7b7d7c), STEP = of('concrete', 0x8d8672), TILE = of('concrete', 0x84584a), TARMAC = of('concrete', 0x776b56), KERB = of('concrete', 0x7c7563), LEAD = of('concrete', 0xaaa79d);
const END = 15.72, EAVE = 9.47, EDGE = 0.14, MID = -2.5, RIDGE = 11.13, BACK = -5, REAR = 9.58, UP = (RIDGE - EAVE) / (EDGE - MID), DOWN = (RIDGE - REAR) / (MID - BACK), HEAD = 9.38, FOOT = 4.3;
const along = (S, u) => { for (let i = 1; i < S.length; i++) if (u <= S[i][0] || i === S.length - 1) { const [a, p] = S[i - 1], [b, q] = S[i]; return p + ((q - p) * (u - a)) / (b - a); } }, street = (u) => along([[-0.6, 4.84], [5, 4.74], [10, 4.67], [16, 4.57]], u);
const sash = (u0, u1, y0, y1, net, more) => ({ u0, u1, y0, y1, style: { split: [], vent: [0.5], grid: [1, 1], ...(net && { net: 'full' }) }, make: 'sash', paint: WHITE, frame: 0.1, deep: 0.17, sill: false, ajar: false, ...more });
const way = (u0, u1, y0, paint, more) => ({ u0, u1, y0, y1: 6.71, style: 'door', leaf: 'twin', paint, frame: paint, step: false, deep: 0.33, sill: false, metal: STEEL, lock: 'right', plate: false, ...more });
const HOUSES = {
  992433983: { u0: 0, u1: 5.34, wall: of('render', 0xe6eaec), sill: of('render', 0xe2e4e2), holes: [sash(3.99, 4.78, 7.85, 8.92, true), sash(1.5, 2.3, 7.8, 8.92, true), sash(1.5, 2.3, 5.55, 6.71, true), way(3.99, 4.78, 4.82, BLUE)] },
  992433984: { u0: 5.34, u1: 10.19, wall: of('render', 0xe9e3d0), sill: SILL, tar: 4.95, holes: [sash(6.95, 7.74, 7.76, 8.93, true), sash(9.22, 9.96, 7.76, 8.93, true), sash(6.95, 7.74, 5.51, 6.69, true), way(9.22, 10.06, 4.8, DARK, { metal: BRASS })] },
  992433985: { u0: 10.19, u1: END, wall: of('render', 0xdfdcce), sill: SILL, tar: 4.93, end: true, holes: [sash(10.32, 11.16, 7.76, 8.93), sash(12.55, 13.35, 7.72, 8.93), sash(12.55, 13.35, 5.5, 6.68), way(10.32, 11.16, 4.79, WHITE, { leaf: 'half', panes: [1, 1], plain: true })] },
};

// What stands behind: blocks under flat felt, and number 7's roof that runs on down. [u0, u1, far o, near o, top, windows: [u0, u1, y0, y1]]
const BEHIND = {
  992433983: [[0.3, 5.34, -11.4, -8.1, 7.5, [[2.2, 3.3, 5.7, 6.8]]]],
  992433984: [[6.0, 10.19, -9.4, BACK, 9.62, [[6.6, 7.6, 7.9, 9.0]]], [8.55, 10.19, -15, -9.4, 9.68, [[8.9, 9.7, 8.0, 9.1]]], [5.9, 10.19, -20.5, -15, 7.85, [[6.8, 7.8, 5.8, 6.9]]]],
  992433985: [[10.19, 12.1, -9.2, BACK, 9.62, []], [12.1, 15.5, -7.6, BACK, 9.42, [[13.2, 14.3, 7.7, 8.8]]], [10.19, 11.35, -15, -9.2, 9.68, [[10.4, 11.1, 8.0, 9.1]]], [11.35, 12.95, -17, -9.2, 7.6, []], [10.19, 12.5, -20.5, -15, 7.8, [[10.8, 11.8, 5.7, 6.8]]]],
};
function behind(m, [a, b, far, near, top, windows], look) {
  const B = F.back(0, 0), some = m.level > 0.5;
  m.wall(B, { u0: -b, u1: -a, o: -far, y0: FOOT, top: [[-b, top], [-a, top]], look, holes: some ? windows.map(([p, q, y, z]) => sash(-q, -p, y, z, false, { deep: 0.1, sill: true })) : [] });
  m.wall(F.across(b, 0, 1), { u0: -near, u1: -far, y0: FOOT, top: [[-near, top], [-far, top]], look }); m.wall(F.across(a, 0, -1), { u0: far, u1: near, y0: FOOT, top: [[far, top], [near, top]], look });
  m.flat(F, [[a - 0.06, near, top + 0.03], [b + 0.06, near, top + 0.03], [b + 0.06, far - 0.08, top], [a - 0.06, far - 0.08, top]], [0, 0, 1], { ...FELT, whole: true }); if (m.level > 1) m.box(B, -b - 0.06, -a + 0.06, -far, -far + 0.08, top - 0.16, top - 0.01, WHITE, { under: true });
}

function house(m, id, h) {
  const { u0, u1 } = h, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(F, a, b, p, q, y, z, look, { under: true, ...more }), door = h.holes.at(-1);
  m.wall(F, { u0, u1, y0: FOOT, top: [[u0, HEAD], [u1, HEAD]], look: h.wall, holes: h.holes });
  // black at the foot, round into the doorway too
  if (h.tar && some) { const strip = (a, b) => m.flat(F, [[a, 0.012, FOOT], [b, 0.012, FOOT], [b, 0.012, h.tar], [a, 0.012, h.tar]], [0, 1, 0], TAR); strip(u0, door.u0); strip(door.u1, u1); for (const [u, s] of [[door.u0 + 0.008, 1], [door.u1 - 0.008, -1]]) m.flat(F, [[u, 0.012, FOOT], [u, -door.deep, FOOT], [u, -door.deep, h.tar], [u, 0.012, h.tar]], [s, 0, 0], TAR); }
  if (some) { // thin sills, longer at the right; the doorstep
    for (const q of h.holes) if (q !== door) { if (near) block(m, F, q.u0 - 0.07, q.u1 + 0.11, -0.17, 0.075, q.y0 - 0.045, q.y0, h.sill, { c: 0.008 }); else box(q.u0 - 0.07, q.u1 + 0.11, -0.17, 0.075, q.y0 - 0.045, q.y0, h.sill); }
    box(door.u0, door.u1, -door.deep, 0.02, FOOT, door.y0, h.end ? TILE : STEP);
  }
  // the roof: small old slates, gone brown, with orange lichen along the ridge and in blots
  const from = u0, to = h.end ? END + 0.12 : u1;
  slated(m, F, { left: () => from, right: () => to, top: [MID, RIDGE], foot: [EDGE, EAVE], wide: 0.24, gauge: 0.17, slate: [0x4f4e46, 0x56544b, 0x484841, 0x5b594f], growth: [0x7d6236, 0x6b5d3c, 0x8a6a34, 0x645f47], grown: (() => { const g = lichen({ ridge: 0.5, all: 0.16, long: END, seed: 4 }); return (u, v) => g(u + from, v); })(), seed: 11 + u0 });
  const low = id === '992433983' ? [-8.1, RIDGE - DOWN * (MID + 8.1)] : [BACK - 0.05, REAR];
  m.flat(F, [[from, low[0], low[1]], [to, low[0], low[1]], [to, MID, RIDGE + 0.03], [from, MID, RIDGE + 0.03]], [0, -DOWN, 1], { ...SLATE, whole: true });
  if (fine) { ridge(m, F, from, to, MID, RIDGE + 0.065, UP, of('concrete', 0x66604f), { r: 0.11 }); box(from, u1, 0, 0.04, HEAD - 0.02, EAVE - 0.03, of('render', 0xd8d4c6)); }
  if (near) { slateEdge(m, F, from, to, EDGE, EAVE, UP, SLATE, { wide: 0.24 }); gutter(m, F, from, to, EDGE - 0.03, EAVE - 0.03, BLACK); } else if (some) box(from, to, -0.02, 0.22, EAVE - 0.12, EAVE + 0.035, BLACK);
  const B = F.back(0, 0), wallAt = id === '992433983' ? low[0] + 0.1 : BACK; m.wall(B, { u0: -u1, u1: -u0, o: -wallAt, y0: FOOT, top: [[-u1, low[1] - 0.04], [-u0, low[1] - 0.04]], look: h.wall });
  for (const part of BEHIND[id]) behind(m, part, h.wall);
}

const OBSCURE = (hex) => of('render', hex), lights = (m, [u0, u1], hex, tops = true) => { if (m.level > 2) for (const [a, b] of [[u0 + 0.1, (u0 + u1) / 2 - 0.03], [(u0 + u1) / 2 + 0.03, u1 - 0.1]]) for (const [y, z] of tops ? [[5.74, 6.29], [6.36, 6.6]] : [[5.7, 6.6]]) m.flat(F, [[a, -0.322, y], [b, -0.322, y], [b, -0.322, z], [a, -0.322, z]], [0, 1, 0], OBSCURE(hex)); }; // rippled glass: nothing of the hall shows
const lit = (m, u0, u1, y0, y1, o, look, t = 0.02) => block(m, F, u0, u1, o, o + t, y0, y1, look, { c: 0.003 });
const EXTRA = {
  992433983(m) { // its bare flank behind, where its roof runs lower than its neighbour's; the door's top lights, its 7 and its letter plate
    const L = F.across(5.34, 0, 1); m.wall(L, { u0: -BACK, u1: 8.1, y0: FOOT, top: [[-BACK, REAR - 0.05], [8.1, RIDGE - DOWN * (MID + 8.1) - 0.05]], look: HOUSES[992433983].wall });
    if (m.level <= 1) return; lights(m, [3.99, 4.78], 0x23272b); const c = 4.385, o = -0.3; lit(m, 4.08, 4.69, 6.25, 6.36, o, BLUE, 0.018); lit(m, c - 0.13, c + 0.13, 5.52, 5.61, o, STEEL);
    lit(m, c - 0.03, c + 0.035, 6.345, 6.36, o + 0.016, WHITE, 0.008); m.mesh.bar(F.at(c + 0.03, o + 0.02, 6.35), F.at(c - 0.005, o + 0.02, 6.265), 0.006, WHITE, 4);
    if (m.level > 2) m.mesh.bar(F.at(4.83, 0.003, 6.88), F.at(4.83, 0.03, 6.88), 0.008, WHITE, 5);
  },
  992433984(m) { // a little sloping hood over the window, a hook in the wall, a white vent in the slates; the door's brass
    if (m.level <= 0.5) return; const a = 6.84, b = 7.86, hood = HOUSES[992433984].wall; m.flat(F, [[a + 0.05, 0.004, 6.87], [b - 0.05, 0.004, 6.87], [b, 0.11, 6.73], [a, 0.11, 6.73]], [0, 1, 1], { ...hood, color: lin(0xf0ebdc) }); m.flat(F, [[a, 0, 6.72], [b, 0, 6.72], [b, 0.11, 6.72], [a, 0.11, 6.72]], [0, 0, -1], hood);
    for (const [u, v, s] of [[a, a + 0.05, -1], [b, b - 0.05, 1]]) m.flat(F, [[u, 0, 6.72], [u, 0.11, 6.72], [v, 0.004, 6.87]], [s, 0, 0], hood); if (m.level <= 1) return;
    m.mesh.bar(F.at(9.05, -0.68, 9.9), F.at(9.05, -0.68, 10.36), 0.05, WHITE, 10); m.box(F, 8.93, 9.17, -0.82, -0.52, 9.93, 10.03, LEAD); m.mesh.bar(F.at(8.68, 0, 7.1), F.at(8.72, 0.09, 7.08), 0.012, WHITE, 5); m.mesh.bar(F.at(8.72, 0.09, 7.08), F.at(8.72, 0.1, 7.12), 0.012, WHITE, 5);
    for (const P of [[[7.07, 7.9], [7.37, 7.9], [7.39, 8.0], [7.21, 8.02], [7.2, 8.05], [7.13, 8.05], [7.12, 8.0], [7.06, 7.98]], [[7.05, 5.64], [7.36, 5.64], [7.34, 5.72], [7.27, 5.74], [7.24, 5.79], [7.14, 5.79], [7.13, 5.74], [7.06, 5.71]]]) m.flat(F, P.map(([u, y]) => [u + 0.04, -0.176, y]), [0, 1, 0], of('render', 0x25272b)); // what stands on the two sills, before the lace
    lights(m, [9.22, 10.06], 0x5d665f); const c = 9.64, o = -0.3; lit(m, 9.31, 9.97, 6.29, 6.4, o, DARK, 0.018); lit(m, c - 0.13, c + 0.13, 5.52, 5.6, o, BRASS); lit(m, 9.3, 9.98, 4.81, 4.86, o, BRASS, 0.03); lit(m, c - 0.03, c + 0.03, 6.31, 6.38, o + 0.018, BRASS, 0.008); lit(m, c - 0.025, c + 0.025, 6.05, 6.22, o, BRASS, 0.03);
  },
  992433985(m) { // the gable, the brick stack and its one great pot, an aerial beside it
    const G = F.across(END, 0, 1), top = [[0, HEAD + 0.05], [-MID, RIDGE - 0.05], [-BACK, REAR - 0.05]]; m.wall(G, { u0: 0, u1: -BACK, y0: FOOT, top, look: HOUSES[992433985].wall });
    if (m.level <= 0.5) { m.box(F, 14.95, 15.6, -3.2, -2.1, 10.4, 11.66, of('render', 0x6f4b3a), { back: true }); return; }
    const red = [0x8a4a36, 0x7a4233, 0x96563f, 0x5d4a3d, 0x6b5243, 0x4d4238].map((c) => of('concrete', c)); brickStack(m, F, { u: 15.27, o: -2.65, y0: 10.35, y1: 11.66, w: 0.62, l: 1.05, bricks: red, mortar: of('concrete', 0x9a9385), pots: 1, pot: 'tall', clay: of('concrete', 0x4a3a2c), seed: 5 });
    if (m.level <= 1) return; for (const s of [1, -1]) { const q = (o, h) => [o, RIDGE + 0.03 - Math.abs(o - MID) * (s > 0 ? UP : DOWN) + h], e = s > 0 ? -2.02 : -3.28, [p, y] = q(MID, 0), [r, z] = q(e, 0); for (const u of [14.9, 15.64]) m.flat(F, [[u, p, y - 0.03], [u, r, z - 0.03], [u, r, z + 0.13], [u, p, y + 0.16]], [u < 15 ? -1 : 1, 0, 0], LEAD); if (s > 0) m.flat(F, [[14.9, e + 0.02, z - 0.05], [15.64, e + 0.02, z - 0.05], [15.64, e, z + 0.14], [14.9, e, z + 0.14]], [0, 1, 0], LEAD); }
    const bar = (p, q, r, l = STEEL) => m.mesh.bar(F.at(...p), F.at(...q), r, l, 5), t = 12.3; bar([15.72, -1.95, 10.7], [15.72, -1.95, t + 0.1], 0.02); bar([15.72, -2.15, 11.0], [15.72, -1.95, 11.0], 0.012); bar([15.72, -2.1, 11.64], [15.72, -1.95, 11.64], 0.012); bar([15.6, -2.05, 11.68], [15.9, -1.1, 11.52], 0.01);
    for (let i = 0; i < 7; i++) { const k = i / 6, u = 15.6 + 0.3 * k, o = -2.05 + 0.95 * k, y = 11.68 - 0.16 * k, w = 0.13 - 0.008 * i; bar([u, o, y - w], [u, o, y + w], 0.006); } bar([15.7, -1.97, 11.7], [15.72, -2.02, 11.3], 0.008, WHITE); bar([15.72, -2.02, 11.3], [15.71, -1.96, 10.75], 0.008, WHITE);
  },
};

// The pavement: old brown tarmac with a low kerb, a raised strip of concrete before the two doors, and the grey patches where pipes were laid.
function pavement(m, a, b) {
  if (m.level <= 0.5) return; const n = Math.max(1, Math.round((b - a) / 1.2)), top = (u) => street(u) - 0.02, quad = (u, v, p, q, h, look) => m.flat(F, [[u, p, top(u) + h], [v, p, top(v) + h], [v, q, top(v) + h - 0.02 * (q - p)], [u, q, top(u) + h - 0.02 * (q - p)]], [0, 0, 1], look);
  for (let i = 0; i < n; i++) { const u = a + ((b - a) * i) / n, v = a + ((b - a) * (i + 1)) / n; quad(u, v, -0.02, 1.98, 0, TARMAC); quad(u, v, 1.98, 2.1, -0.03, KERB); m.flat(F, [[u, 2.1, top(u) - 0.033], [v, 2.1, top(v) - 0.033], [v, 2.1, top(v) - 0.5], [u, 2.1, top(u) - 0.5]], [0, 1, 0], KERB); }
}
const slab = (m, u0, u1, o, h) => { const y = street((u0 + u1) / 2) - 0.02; if (m.level > 1) block(m, F, u0, u1, -0.01, o, y - 0.1, y + h, STEP, { c: 0.02, way: ([u, p, t]) => [u, p, t + street(u) - street((u0 + u1) / 2)] }); };
const STREET = {
  992433983(m) { pavement(m, -0.5, 5.34); slab(m, 3.55, 5.0, 0.24, 0.045); },
  992433984(m) { pavement(m, 5.34, 10.19); if (m.level > 1) { slab(m, 8.75, 10.19, 0.26, 0.05); const y = (u) => street(u) - 0.012; for (const P of [[[8.35, 0.55], [8.68, 0.5], [8.66, 1.1], [8.5, 1.75], [8.22, 1.85], [8.3, 1.2]], [[8.5, 0.02], [8.75, 0.02], [8.7, 0.5], [8.42, 0.55]]]) m.flat(F, P.map(([u, o]) => [u, o, y(u) - 0.02 * o + 0.006]), [0, 0, 1], of('concrete', 0x8a8b84)); } },
  992433985(m) { pavement(m, 10.19, 15.9); slab(m, 10.19, 13.3, 0.26, 0.05); },
};
export const BUZZA_STREET = Object.fromEntries(Object.entries(HOUSES).map(([id, h]) => [id, (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m, id, h); EXTRA[id](m); STREET[id](m); }]));
