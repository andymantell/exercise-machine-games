// The Parade, Hugh Town, north side by the Park: a white house (OpenStreetMap 992434334) and a brown granite one (233006941) under one old slate roof, half-hipped at both ends.
// P322 and P365 from the street and the Park, solved together with six more photographs of the houses round the Park; the backs from the air, P24 and P1403.
// Both are seen only aslant from the street, so what stands deep in their openings is judged: the sashes' panes, the two doors, how far the canopies reach. Judged too: the backs' ground floor.
// u runs along the front from left to right as seen from the street, o out from it; heights are above mean sea level. What the other houses of the group share is here as well.
import { block, gutter, ridge } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { granite, lichen } from '../recipes.js';
import { backBlock } from '../kit/walls.js';
import { boxSash as sash, sills } from '../kit/windows.js';
import { chimneyPot as pot, shaft } from '../kit/chimneys.js';
import { gloss, of } from '../kit/basics.js';
import { halfHip, hippedSlope as side } from '../kit/roofs.js';
// Moved to the kit on 2027-01-01; still to be had here for work begun before that. Take them from the kit.
export { of, gloss } from '../kit/basics.js';
export { boxSash as sash, sills } from '../kit/windows.js';
export { hippedSlope as side, halfHip } from '../kit/roofs.js';
export { kerbRailings as rails } from '../kit/metal.js';
export { aerial } from '../kit/fittings.js';
export { chimneyPot as pot, shaft } from '../kit/chimneys.js';

export const WHITE = gloss(0xf4f5f3), PLASTIC = gloss(0xe6e7e4), BLACK = gloss(0x1b1c1e, 'black'), IRON = gloss(0x232628, 'black'), SILL = of('concrete', 0x77736b), CEMENT = of('concrete', 0x8b867b), FELT = of('concrete', 0x8d9294), PAVE = of('concrete', 0x6e6c68), RED = gloss(0x7c1a1e, 'red'), ALOFT = of('slate', 0x5a5854);
export const FOOT = 3.3;


// A plain block built on behind, under a flat roof or a lean of slates: o0 is its far wall, o1 the wall it stands against; y0, y1 its height at each.
export const behind = (m, f, u0, u1, o0, o1, y0, y1, look, more) => backBlock(m, f, u0, u1, o0, o1, y0, y1, look, { foot: FOOT, ...more }); // the ground is one round the Park

const F = new Frame(368.19, -547.17, 0.9872, -0.1592), JOIN = 10.55, END = 18.4, WALL = 9.14, RIDGE = 12.15, MID = -3.75, REAR = -8, BACKTOP = RIDGE + (REAR - MID) * 0.76, HIP = 10.84, INN = 0.4, front = (o) => 9.24 - 0.776 * o, down = (o) => RIDGE + (o - MID) * 0.76;
const CREAMWASH = of('render', 0xece9df), REVEAL = of('render', 0xf2f1ec), BACK = of('render', 0xd9cfb8), SOOT = of('concrete', 0x716b60), OCHRE = of('concrete', 0x857650), REDPOT = of('concrete', 0x7f3528), PLUM = gloss(0x5a1c22, 'red');
const BROWN = [0x675c4f, 0x726555, 0x5e5549, 0x7a6c5a, 0x6a6257, 0x584f45, 0x746859].map(lin), RUBBLE = [0x9a8b78, 0xa3957f, 0x8c7e6c, 0xab9d88, 0x958570, 0x857868, 0x9f8d76].map(lin);
const SLATES = { slate: [0x605e5a, 0x676561, 0x5a5856, 0x6d6a64], growth: [0x7d7050, 0x847655, 0x726850, 0x8b7a50] }, hips = { left: [HIP, INN], right: [HIP, INN] };
const HOUSES = {
  992434334: { a: 0, b: JOIN, up: [[2.35, 3.25], [4.75, 5.65], [7.3, 8.2]], sill: 7.18, head: 8.52, low: [[2.5, 3.4], [7.75, 8.65]], y: [4.52, 6.25], door: [5.05, 6.45], post: 0.34, high: 6.5, wall: CREAMWASH, paint: gloss(0x40505c, 'blue') },
  233006941: { a: JOIN, b: END, up: [[11.55, 12.4], [13.95, 14.8], [16.15, 17.0]], sill: 6.83, head: 8.54, low: [[11.7, 12.5], [16.3, 17.1]], y: [4.75, 6.05], door: [14.05, 15.15], post: 0.3, high: 6.42, wall: of('squared', 0x75695a), paint: gloss(0x2f3a42, 'blue') },
};

// The end wall under a half hip.
function end(m, g, s, look, more) {
  const line = [[REAR, BACKTOP - 0.02], [MID - (RIDGE - HIP) / 0.76, HIP - 0.02], [(9.24 - HIP) / 0.776, HIP - 0.02], [0, 9.22]].map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]), wall = { u0: line[0][0], u1: line[3][0], y0: FOOT, top: line }; if (more) granite(m, g, wall, 'coursed', more); else m.wall(g, { ...wall, look });
}

function house(m, id) {
  const h = HOUSES[id], { a, b } = h, white = id === 992434334, near = m.level > 2, fine = m.level > 1, some = m.level > 0.5, B = F.back(0, 0), ground = 3.68 + 0.022 * ((a + b) / 2), deep = 0.24;
  const up = h.up.map(([p, q]) => sash(p, q, h.sill, h.head, 2, { deep })), low = h.low.map(([p, q]) => sash(p, q, ...h.y, 2, { deep })), [d0, d1] = h.door, door = { u0: d0, u1: d1, y0: ground + 0.12, y1: h.high - 0.22, style: 'door', leaf: 'panel', paint: h.paint, frame: WHITE, deep: 0.3, step: false, sill: false }, holes = [...up, ...low, door], wall = { u0: a, u1: b, y0: FOOT, top: [[a, WALL], [b, WALL]], holes };
  if (white) m.wall(F, { ...wall, look: h.wall }); else granite(m, F, wall, 'coursed', { tones: BROWN, look: h.wall, mortar: of('concrete', 0x6a6052), high: [0.18, 0.36], long: [0.24, 0.8], joint: 0.008, seed: 23, fill: true });
  sills(m, F, [...up, ...low], white ? of('concrete', 0xb9b5aa) : SILL, 0.1);
  if (fine) for (const w of [...low, ...(white ? up : [])]) for (const [u, s] of [[w.u0 + 0.002, 1], [w.u1 - 0.002, -1]]) m.flat(F, [[u, 0.001, w.y0], [u, -deep + 0.02, w.y0], [u, -deep + 0.02, w.y1], [u, 0.001, w.y1]], [s, 0, 0], REVEAL); // the sides of the openings are white
  // the door's case: two flat posts and a flat slab over them
  const c0 = d0 - h.post, c1 = d1 + h.post, T = h.high; if (some) { for (const [p, q] of [[c0, d0], [d1, c1]]) { block(m, F, p, q, 0, 0.16, ground + (white ? 0 : 0.32), T - 0.2, WHITE, { c: 0.01 }); if (!white) block(m, F, p - 0.01, q + 0.01, 0, 0.17, ground - 0.2, ground + 0.32, RED, { c: 0.006 }); block(m, F, p - 0.03, q + 0.03, 0, 0.2, T - 0.28, T - 0.2, WHITE, { c: 0.006 }); } block(m, F, c0 - 0.04, c1 + 0.04, 0, 0.2, T - 0.2, T, WHITE, { c: 0.01 }); block(m, F, c0 - 0.1, c1 + 0.1, 0, 0.5, T, T + 0.09, white ? REVEAL : WHITE, { c: 0.01, back: true }); block(m, F, c0 - 0.05, c1 + 0.05, 0, 0.45, ground - 0.3, ground + 0.12, CEMENT, { c: 0.015 }); }
  // the roof: its two slopes, the leaning end, a gutter
  const grown = lichen({ ridge: 0.7, all: 0.05, left: white ? 0.5 : 0.1, right: white ? 0.3 : 0.1, long: b - a, seed: white ? 5 : 9 }), H = white ? { left: hips.left } : { right: hips.right };
  side(m, F, a - (white ? 0.06 : 0), b, [MID, RIDGE], [0.16, front(0.16)], { hips: H, ...SLATES, grown, seed: a + 3 }); side(m, F, a - (white ? 0.06 : 0), b, [MID, RIDGE], [REAR - 0.16, down(REAR - 0.16)], { hips: H, ...SLATES, grown, seed: a + 7 });
  const lip = [(9.24 - HIP) / 0.776, MID - (RIDGE - HIP) / 0.76], hip = (g, s) => halfHip(m, g, s > 0 ? [lip[1], lip[0]] : [-lip[0], -lip[1]], s * MID, HIP, INN, RIDGE, { ...SLATES, grown, seed: 31 });
  if (white) { const g = F.across(a, 0, -1); hip(g, 1); end(m, g, 1, of('rubble', 0x8d7e69), { tones: RUBBLE, high: [0.16, 0.38], long: [0.2, 0.75], rag: 0.05, rough: 0.02, split: 0.7, vary: 0.13, seed: 12, look: of('coursed', 0x8d7e69) }); }
  else { const g = F.across(b, 0, 1); hip(g, -1); end(m, g, -1, of('render', 0x8d8577)); }
  if (fine) { ridge(m, F, a + (white ? INN : 0), b - (white ? 0 : INN), MID, RIDGE + 0.1, 0.77, OCHRE); const u = white ? a + INN : b - INN, e = white ? a - 0.04 : b; for (const o of lip) m.mesh.bar(F.at(u, MID, RIDGE + 0.05), F.at(e, o, HIP + 0.05), 0.045, OCHRE, near ? 7 : 4); }
  if (fine && white) { const line = (p, q) => m.mesh.bar(F.at(-0.05, ...p), F.at(-0.05, ...q), 0.05, of('concrete', 0xb3aca0), 6); line([lip[0], HIP], [0.12, front(0.12)]); line([lip[1], HIP], [REAR, BACKTOP]); } // the bed of mortar under the slates' edge
  const spout = white ? gloss(0x7f8482, 'grey') : BLACK; if (near) { gutter(m, F, a, b, 0.1, front(0.1) - 0.03, spout); gutter(m, B, -b, -a, -REAR + 0.1, BACKTOP - 0.07, BLACK); } else if (some) { m.box(F, a, b, 0.1, 0.21, 9.06, 9.15, spout, { under: true }); m.box(F, a, b, REAR - 0.21, REAR - 0.1, BACKTOP - 0.15, BACKTOP - 0.06, BLACK, { under: true, back: true }); }
  if (fine) if (white) { m.box(F, b - 0.13, b, 0, 0.05, ground, WALL - 0.06, WHITE); m.box(F, b + 0.02, b + 0.15, 0, 0.12, ground, WALL - 0.02, PLUM); } else m.box(F, a, a + 0.42, 0, 0.03, ground + 0.1, WALL - 0.06, PLUM);
  // the back, cream; the brown house's windows stand over a long flat roof
  const rear = white ? [[2.2, 3.0], [4.85, 5.4], [7.2, 8.05]] : [[11.6, 12.5], [13.75, 14.35], [14.45, 15.05], [16.1, 17.0]], rows = rear.map(([p, q]) => sash(-q, -p, 6.85, 8.1, 2, { deep: 0.08 })); if (white) rows.push(sash(-3.05, -2.1, 4.5, 5.8), sash(-8.1, -7.2, 4.5, 5.8)); m.wall(B, { u0: -b, u1: -a, o: -REAR, y0: FOOT, top: [[-b, BACKTOP - 0.02], [-a, BACKTOP - 0.02]], look: BACK, holes: rows });
  if (white) { behind(m, F, 1.0, 6.3, -12.9, -10.8, 5.6, 5.6, BACK); if (fine) for (const u of [-3.9, -6.4]) m.pipe(B, u, -REAR + 0.05, 4, BACKTOP - 0.1, BLACK); } else behind(m, F, JOIN + 0.2, END, -13, REAR, 6.3, 6.35, BACK, { holes: [sash(12, 13.2, 4.5, 5.7), sash(15.2, 16.4, 4.5, 5.7)] });
  if (!white) { if (near) block(m, F, JOIN - 0.16, JOIN + 0.06, REAR - 0.1, MID - 0.6, -0.1, 0.17, CEMENT, { back: true, way: ([u, o, y]) => [u, o, down(o) + y] }); return; }
  // the stack on the wall between the two houses, four red pots on it; a pale fillet of cement runs down the slates before it
  const c = JOIN - 0.5; shaft(m, F, c - 0.36, c + 0.36, -4.95, -3.55, 11.2, 13.2, SOOT, OCHRE); for (let i = 0; i < 4; i++) pot(m, F, c, -4.76 + i * 0.34, 13.2, 0.5, REDPOT, 0.115);
  if (some) m.flat(F, [[c + 0.3, -3.3, front(-3.3) + 0.08], [c + 0.44, -3.3, front(-3.3) + 0.08], [c + 0.44, -1.7, front(-1.7) + 0.08], [c + 0.3, -1.7, front(-1.7) + 0.08]], [0, 0.776, 1], of('concrete', 0xd2cec2));
}
// The strip of pavement along both, narrow, a kerb at its edge.
function pavement(m, a, b) { const n = m.level > 1 ? Math.round((b - a) / 1.0) : 2, y = (u) => 3.72 + 0.022 * u; for (let i = 0; i < n; i++) { const p = a + ((b - a) * i) / n, q = a + ((b - a) * (i + 1)) / n, k = of('concrete', [0x949086, 0x88847b, 0x9e9a8f][i % 3]); m.flat(F, [[p, 0, y(p) + 0.03], [q, 0, y(q) + 0.03], [q, 1.0, y(q)], [p, 1.0, y(p)]], [0, 0, 1], PAVE); if (m.level < 1) continue; m.flat(F, [[p + 0.005, 1.0, y(p)], [q - 0.005, 1.0, y(q)], [q - 0.005, 1.14, y(q)], [p + 0.005, 1.14, y(p)]], [0, 0, 1], k); m.flat(F, [[p, 1.14, y(p)], [q, 1.14, y(q)], [q, 1.14, y(q) - 0.4], [p, 1.14, y(p) - 0.4]], [0, 1, 0], k); } }

const made = (id) => (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m, id); pavement(m, HOUSES[id].a, HOUSES[id].b); };
export const PARADE = { 992434334: made(992434334), 233006941: made(233006941) };
