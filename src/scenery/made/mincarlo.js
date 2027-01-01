// Mincarlo, the granite guest house at the top of Town Beach, Hugh Town (OpenStreetMap 232574846), with its white-walled terrace; and Biggal, the cream house beside it with red ridges (232574847).
// P1405 off the water and P200 and P201 (2011) along the harbour see both from in front, P124, P128 and P131 from further round; seven cameras and all six houses of Carn Thomas solved together with
// the survey's roofs, within about 2 pixels. The backs are only in the air photographs P79 and P84, small: a pale flat-roofed part behind Mincarlo and a low gabled one behind Biggal, their windows judged.
// Not seen, so judged: both houses' far ends, the doors' colours inside the porch. Left out: the school's board fence behind, gone from the survey with the school; people, bins.
// u runs along each front from left to right as seen from the beach, o out towards it; heights are above mean sea level.
import { PAINTS, block, glazing, gutter, ridge, shiplap, slateEdge } from '../kit.js';
import { plant } from '../garden.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { granite } from '../recipes.js';
import OWN from './own.gen.js';

export const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) });
export const UPVC = gloss(0xf1f2f1), DARK = gloss(0x1b1c1f, 'black'), SILL = of('concrete', 0xb9b3a6), SLATE = of('slate', 0x5b5956), LEAD = of('concrete', 0x8b8c8b), VOID = of('render', 0x23221f);
export const light = (u0, u1, y0, y1, style, more) => ({ u0, u1, y0, y1, style, make: 'casement', paint: UPVC, frame: 0.065, deep: 0.08, ajar: false, sill: false, ...more });
export const sills = (m, f, o, list, look = SILL, h = 0.07) => { if (m.level > 0.5) for (const w of list) m.box(f, w.u0 - 0.06, w.u1 + 0.06, o - 0.06, o + 0.06, w.y0 - h, w.y0 + 0.004, look, { under: true }); };
// A roof slope as the photographs have its corners, and the white board under a sloping or level edge of it.
export const slope = (m, f, pts, look) => m.flat(f, pts, [0, 0, 1], { ...look, whole: true });
export const barge = (m, f, [u, o, y], [v, p, z], out, look = UPVC, deep = 0.2) => { m.flat(f, [[u, o, y - deep], [v, p, z - deep], [v, p, z + 0.02], [u, o, y + 0.02]], out, look); if (m.level > 1) { const k = 0.16; m.flat(f, [[u, o, y - deep], [v, p, z - deep], [v - out[0] * k, p - out[1] * k, z - deep], [u - out[0] * k, o - out[1] * k, y - deep]], [0, 0, -1], look); } };

const M = new Frame(628.701, -715.886, -1.45, 14.8), L = 14.52, FOOT = 7.9, FLOOR = 8.72, EAVE = 14.49, OUT = 0.22, MID = -4.7, TOP = 17.83, FALL = (TOP - EAVE) / (OUT - MID), REAR = -9.5, LOW = 15.0, BACK = (TOP - LOW) / (MID - REAR), HALF = 16.35;
const STONES = [0x7d7365, 0x73695c, 0x877c6d, 0x6a6157, 0x918575, 0x796b5a, 0x67605a].map(lin), GRANITE = of('coursed', 0x7f776d), MORTAR = of('concrete', 0x7f7565), CORNICE = of('concrete', 0xb4aa9a), HAT = of('concrete', 0x8a8378), TERRACE = of('render', 0xf2f1ec), FLAG = of('concrete', 0xaaa294), CREAM = of('render', 0xeae2ca), PALE = of('render', 0xeceae3);

function mincarlo(mesh, level, b, Maker) {
  const m = new Maker(mesh, level), f = M, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, c, p, q, y, z, look, more) => m.box(f, a, c, p, q, y, z, look, { under: true, ...more }), E = f.across(L, 0, 1), W = f.across(0, 0, -1), B = f.back(0, 0);
  const stone = (g, wall, seed) => (near ? granite(m, g, wall, 'coursed', { tones: STONES, mortar: MORTAR, look: GRANITE, high: [0.16, 0.3], long: [0.24, 0.62], rag: 0.03, seed }) : m.wall(g, { ...wall, look: GRANITE }));
  // the front, its two sashes, and the wall behind the bays left dark
  const sash = [light(5.9, 6.9, 12.2, 14.1, { split: [], grid: [2, 2] }, { make: 'sash', deep: 0.12 }), light(7.65, 8.7, 12.2, 14.1, { split: [], grid: [2, 2] }, { make: 'sash', deep: 0.12 })];
  stone(f, { u0: 0, u1: L, y0: FOOT, top: [[0, EAVE - 0.05], [L, EAVE - 0.05]], holes: sash }, 3); sills(m, f, 0, sash, SILL, 0.12); if (some) for (const w of sash) box(w.u0 - 0.1, w.u1 + 0.1, 0, 0.035, w.y1, w.y1 + 0.28, CORNICE);
  // the ends stand up to a small hip
  const h0 = OUT - (HALF - EAVE) / FALL, h1 = MID - (TOP - HALF) / BACK, end = (s) => [[0, EAVE - 0.05], [-h0 * s, HALF - 0.05], [-h1 * s, HALF - 0.05], [-REAR * s, LOW - 0.05]].sort((p, q) => p[0] - q[0]);
  const lane = [light(1.6, 2.5, 12.2, 13.7, { split: [], grid: [2, 2] }, { make: 'sash', deep: 0.12 })]; stone(E, { u0: 0, u1: -REAR, y0: FOOT, top: end(1), holes: lane }, 5); sills(m, E, 0, lane, SILL, 0.12); stone(W, { u0: REAR, u1: 0, y0: FOOT, top: end(-1) }, 7);
  m.wall(B, { u0: -L, u1: 0, o: -REAR, y0: FOOT, top: [[-L, LOW - 0.05], [0, LOW - 0.05]], look: PALE });

  // the two bays, one storey on the other with white boards between them: [out along the wall, out from it]
  for (const [a, open] of [[1.67, [[0.5, 0, 0], [0, 0, 0]]], [10.2, [[1, 0, 1], [1, 0, 1]]]]) {
    const plan = [[a, 0], [a + 0.78, 0.62], [a + 1.95, 0.62], [a + 2.73, 0]];
    for (let k = 1; k < 4; k++) {
      const A = f.at(...plan[k - 1], 0), Z = f.at(...plan[k], 0), g = new Frame(A[0], A[2], Z[0] - A[0], Z[2] - A[2]), l = Math.hypot(Z[0] - A[0], Z[2] - A[2]), e = k === 2 ? 0.06 : 0.1, hole = (y0, y1, on) => light(e, l - e, y0, y1, k === 2 ? { split: [], grid: [2, 2] } : { split: [], vent: [0.5] }, { deep: 0.05, frame: 0.07, ajar: on && k !== 2 ? 1 : false });
      m.wall(g, { u0: 0, u1: l, y0: FOOT, top: [[0, 14.16], [l, 14.16]], look: UPVC, holes: [hole(9.18, 11.27, open[1][k - 1]), hole(12.24, 14.06, open[0][k - 1])] });
      if (near) shiplap(m, g, { o: 0.004, y0: 11.36, y1: 12.1, span: () => [0.01, l - 0.01] }, UPVC, { high: 0.12, thick: 0.014 }); if (fine) for (const y of [12.12, 9.06]) m.box(g, -0.02, l + 0.02, 0, 0.07, y, y + 0.07, UPVC, { under: true });
      if (some) m.box(g, -0.05, l + 0.05, -0.05, 0.1, 14.12, 14.26, UPVC, { under: true });
    }
    m.flat(f, plan.map(([u, o]) => [u, o * 1.12, 14.262]), [0, 0, 1], LEAD);
  }

  // the glazed porch on its low wall, under a stone cornice
  const [p0, p1, deep, lo, rail, hi] = [5.5, 9.05, 1.55, 9.2, 10.88, 11.62], frame = (g, l, at) => glazing(m, g, 0, { u0: 0, u1: l, y0: lo, top: [[0, hi], [l, hi]], at, rails: [rail], look: UPVC, w: 0.08 });
  for (const [u0, u1] of [[p0, 6.75], [7.7, p1]]) { box(u0, u1, deep - 0.14, deep, FLOOR - 0.5, lo, TERRACE); const a = f.at(u0, deep - 0.05, 0), c = f.at(u1, deep - 0.05, 0), g = new Frame(a[0], a[2], c[0] - a[0], c[2] - a[2]); frame(g, u1 - u0, u0 < 6 ? [0.65] : [0.65]); }
  { const a = f.at(6.75, deep - 0.05, 0), c = f.at(7.7, deep - 0.05, 0), g = new Frame(a[0], a[2], c[0] - a[0], c[2] - a[2]); glazing(m, g, 0, { u0: 0, u1: 0.95, y0: rail, top: [[0, hi], [0.95, hi]], at: [0.475], look: UPVC, w: 0.08 }); if (some) for (const u of [6.75, 7.63]) box(u, u + 0.07, deep - 0.1, deep, FLOOR, rail, UPVC); }
  for (const [u, way] of [[p0, -1], [p1, 1]]) { const g = f.across(u, 0, way); box(way < 0 ? u : u - 0.14, way < 0 ? u + 0.14 : u, 0, deep - 0.14, FLOOR - 0.5, lo, TERRACE); glazing(m, g, -0.05, { ...(way > 0 ? { u0: -deep, u1: 0 } : { u0: 0, u1: deep }), y0: lo, top: way > 0 ? [[-deep, hi], [0, hi]] : [[0, hi], [deep, hi]], at: [way > 0 ? -deep / 2 : deep / 2], rails: [rail], look: UPVC, w: 0.08 }); }
  m.flat(f, [[p0, 0, FLOOR + 0.01], [p1, 0, FLOOR + 0.01], [p1, deep, FLOOR + 0.01], [p0, deep, FLOOR + 0.01]], [0, 0, 1], of('concrete', 0x8a6b55)); m.door(f, 0.03, { u0: 6.8, u1: 7.7, y0: FLOOR, y1: 10.85, kind: 'glazed', look: UPVC, step: false });
  if (some) { box(p0 - 0.17, p1 + 0.23, -0.02, deep + 0.17, 11.72, 11.9, CORNICE); box(p0 - 0.06, p1 + 0.1, -0.02, deep + 0.07, 11.62, 11.72, CORNICE); } m.flat(f, [[p0 - 0.17, 0, 11.902], [p1 + 0.23, 0, 11.902], [p1 + 0.23, deep + 0.17, 11.902], [p0 - 0.17, deep + 0.17, 11.902]], [0, 0, 1], LEAD);

  // the roof, hipped off small at either end; three gabled dormers of white boards
  const T = 0.04, R0 = 2.28, R1 = 12.33, a = -0.12, z = L + 0.12, edge = OUT + 0.06, yF = EAVE - 0.06 * FALL;
  slope(m, f, [[a, edge, yF + T], [z, edge, yF + T], [z, h0, HALF + T], [R1, MID, TOP + T], [R0, MID, TOP + T], [a, h0, HALF + T]], SLATE); slope(m, f, [[a, REAR - 0.15, LOW - 0.15 * BACK + T], [z, REAR - 0.15, LOW - 0.15 * BACK + T], [z, h1, HALF + T], [R1, MID, TOP + T], [R0, MID, TOP + T], [a, h1, HALF + T]], SLATE);
  for (const [u, r, s] of [[a, R0, -1], [z, R1, 1]]) { slope(m, f, [[u, h0, HALF + T], [u, h1, HALF + T], [r, MID, TOP + T]], SLATE); barge(m, f, [u, h0, HALF], [u, h1, HALF], [s, 0, 0], HAT, 0.12); barge(m, f, [u, edge, yF], [u, h0, HALF], [s, 0, 0], HAT, 0.12); barge(m, f, [u, REAR - 0.15, LOW - 0.1], [u, h1, HALF], [s, 0, 0], HAT, 0.12); if (fine) for (const o of [h0, h1]) m.mesh.bar(f.at(u, o, HALF + T), f.at(r, MID, TOP + T), 0.05, HAT, 6); }
  if (fine) ridge(m, f, R0, R1, MID, TOP + 0.1, FALL, HAT); if (some) box(a, z, 0, edge, EAVE - 0.16, EAVE - 0.05, UPVC); if (near) { slateEdge(m, f, a, z, edge, yF + T, FALL, SLATE); gutter(m, f, a, z, edge + 0.01, EAVE - 0.05, UPVC); } else if (some) box(a, z, edge, edge + 0.11, EAVE - 0.14, EAVE - 0.03, UPVC);
  for (const [u, w, style, make] of [[2.97, 0.43, { split: [], vent: [0.5] }, 'casement'], [7.24, 0.5, { split: [0.5], vent: [0.5, 0.5] }, 'casement'], [11.53, 0.43, { split: [], vent: [0.5] }, 'casement']]) m.dormer(f, -0.63, { u0: u - w, u1: u + w, y0: 15.24, y1: 16.84, peak: 0.5, into: 3.4, wide: w > 0.45 ? 0.29 : 0.22, style, make, paint: UPVC, look: UPVC, cheeks: of('slate', 0x6d6c69), cover: SLATE, foot: 0.25, lip: 0.05, over: 0.06, eave: 0.02, ajar: false, sill: false, frame: 0.07 });
  m.chimney(f, { u: L + 0.02, o: -5.2, y0: HALF - 1.2, y1: 17.75, l: 0.8, w: 0.55, look: of('render', 0x857d70), pots: 0, drip: false }); m.chimney(f, { u: 0.3, o: -6.6, y0: HALF - 1, y1: 17.0, l: 0.7, w: 0.5, look: of('render', 0x857d70), pots: 0, drip: false });

  // behind: a pale part of two storeys under a flat roof with sloping edges, and a low one
  const r0 = 2.9, r1 = 13.3, far = -17.9, flat = 15.9, side = 14.7; m.wall(f.across(r1, 0, 1), { u0: -REAR, u1: -far, y0: FOOT, top: [[-REAR, side], [-far, side]], look: PALE, holes: [light(10.6, 11.7, 12, 13.2, { split: [0.5] }), light(13.4, 14.5, 12, 13.2, { split: [0.5] })] }); m.wall(f.across(r0, 0, -1), { u0: far, u1: REAR, y0: FOOT, top: [[far, side], [REAR, side]], look: PALE, holes: [light(-15.5, -14.3, 12, 13.2, { split: [0.5] }), light(-12.6, -11.4, 12, 13.2, { split: [0.5] })] });
  m.wall(B, { u0: -r1, u1: -r0, o: -far, y0: FOOT, top: [[-r1, side], [-r0, side]], look: PALE, holes: [light(-11.8, -10.4, 12, 13.2, { split: [0.5] }), light(-8.4, -7.0, 12, 13.2, { split: [0.5] }), light(-5.4, -4.2, 12, 13.2, { split: [0.5] }), light(-9.6, -8.6, 8.8, 10.9, { split: [] })] });
  const LID = of('concrete', 0xb3b4b1), q0 = r0 + 2.1, q1 = r1 - 1.6; m.flat(f, [[q0, REAR + 0.8, flat], [q1, REAR + 0.8, flat], [q1, far + 0.5, flat], [q0, far + 0.5, flat]], [0, 0, 1], LID); slope(m, f, [[r0 - 0.1, REAR + 0.3, side], [r0 - 0.1, far - 0.1, side], [q0, far + 0.5, flat], [q0, REAR + 0.8, flat]], SLATE); slope(m, f, [[r1 + 0.1, REAR + 0.3, side], [r1 + 0.1, far - 0.1, side], [q1, far + 0.5, flat], [q1, REAR + 0.8, flat]], SLATE); slope(m, f, [[r0 - 0.1, far - 0.1, side], [r1 + 0.1, far - 0.1, side], [q1, far + 0.5, flat], [q0, far + 0.5, flat]], SLATE);
  box(r1, 16.2, -17.2, -13.1, FOOT, 11.5, PALE, { back: true }); m.flat(f, [[r1, -17.3, 11.52], [16.3, -17.3, 11.52], [16.3, -13, 11.52], [r1, -13, 11.52]], [0, 0, 1], LEAD);
  // the white outhouse at the right-hand end, its roof falling away from the house
  { const x0 = 15.45, x1 = 17.7, oo = -0.9, bk = -4.6; m.wall(f, { u0: L, u1: x1, o: oo, y0: 8, top: [[L, 10.75], [x0, 10.62], [x1, 10.3]], look: TERRACE, holes: [{ u0: 14.75, u1: 15.95, y0: 8.75, y1: 10.05, style: { split: [0.5] }, make: 'casement', paint: DARK, deep: 0.06, ajar: false, sill: false }] }); m.wall(f.across(x1, 0, 1), { u0: -oo, u1: -bk, y0: 8, top: [[-oo, 10.3], [-bk, 10.3]], look: TERRACE }); m.flat(f, [[L, oo + 0.12, 10.79], [x1 + 0.1, oo + 0.12, 10.34], [x1 + 0.1, bk, 10.34], [L, bk, 10.79]], [0, 0, 1], LEAD); barge(m, f, [L, oo + 0.12, 10.77], [x1 + 0.1, oo + 0.12, 10.32], [0, 1, 0], UPVC, 0.18); }

  if (fine) for (const [u, y] of [[4.95, 14.0], [9.55, 14.36]]) { m.pipe(f, u, 0, FLOOR, y, UPVC); for (const v of [11.62, y - 0.25]) box(u - 0.1, u + 0.1, 0.02, 0.2, v, v + 0.24, UPVC); } if (fine) m.pipe(f, L + 0.05, 0.02, FLOOR, 16, LEAD);
  terrace(m);
}

// The terrace before Mincarlo: flags behind a white wall that swells up into a rounded end by Biggal's corner, round-headed posts in it, pots and chairs along it. [x, z, the wall's top]
const LINE = [[620.3, -718.3, 8.95], [619.95, -717.9, 9.45], [619.7, -717.0, 9.4], [619.6, -716.3, 8.92], [619.2, -711, 8.86], [618.9, -705, 8.82], [618.5, -699.4, 8.72]];
function terrace(m) {
  const T = 0.32, some = m.level > 0.5;
  for (let i = 1; i < LINE.length; i++) { const [x, z, y] = LINE[i - 1], [x2, z2, y2] = LINE[i], l = Math.hypot(x2 - x, z2 - z), g = new Frame(x, z, x2 - x, z2 - z); m.flat(g, [[0, 0, 7.6], [l, 0, 7.6], [l, 0, y2], [0, 0, y]], [0, 1, 0], TERRACE); m.flat(g, [[0, -T, 8], [l, -T, 8], [l, -T, y2], [0, -T, y]], [0, -1, 0], TERRACE); m.flat(g, [[-0.02, -T, y], [l + 0.02, -T, y2], [l + 0.02, 0, y2], [-0.02, 0, y]], [0, 0, 1], TERRACE); if (i === 1 || i === LINE.length - 1) { const u = i === 1 ? 0 : l, v = i === 1 ? y : y2; m.flat(g, [[u, -T, 7.6], [u, 0, 7.6], [u, 0, v], [u, -T, v]], [i === 1 ? -1 : 1, 0, 0], TERRACE); } }
  const P = (u, o) => M.at(u, o, 8.66), inner = LINE.slice(3).map(([x, z]) => [x + 0.2, 8.66, z]); m.mesh.poly([P(-1.2, 0), inner[0], inner[1], inner[2], inner[3], P(16.6, 0)].reverse(), FLAG); // flags from the wall to the house
  if (some) for (const [u, o] of [[6.35, 8.6], [8.75, 8.6]]) { block(m, M, u - 0.15, u + 0.15, o - 0.15, o + 0.15, 8.6, 9.15, TERRACE, { c: 0.02 }); const [x, , z] = M.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[0.001, 9.4], [0.12, 9.36], [0.16, 9.26], [0.12, 9.15], [0.001, 9.14]], ...TERRACE }); }
  if (OWN.gardens.carnmincarlo) plant(m.mesh, OWN.gardens.carnmincarlo, m.level);
}

// Biggal. Its front is a wide gable with the point hipped off; a dormer as wide as a room stands out of either slope, its red ridge level.
const G = new Frame(620.726, -725.964, -1.088, 8.468), W8 = 8.3, C = 4.12, PEAK = 15.35, PITCH = (15.35 - 12.18) / 4.24, HIP = 2.35, HEAD = 13.68, RUN = -9.3, FRONT = 0.3, SLATES = of('slate', 0x6b6e73), HUNG = of('slate', 0x5d6167), RED = of('pantile', 0xb0543a);
function biggal(mesh, level, b, Maker) {
  const m = new Maker(mesh, level), f = G, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, c, p, q, y, z, look, more) => m.box(f, a, c, p, q, y, z, look, { under: true, ...more }), E = f.across(W8, 0, 1), W = f.across(0, 0, -1), B = f.back(0, 0), T = 0.04;
  const at = (u) => PEAK - PITCH * Math.abs(u - C), three = { split: [0.33, 0.67] }, up = [light(2.4, 3.8, 12.3, 13.4, three), light(4.5, 5.9, 12.3, 13.4, three)], low = [light(0.55, 1.7, 10.58, 11.0, { split: [0.5] })], door = { u0: 2.1, u1: 2.85, y0: 8.95, y1: 10.95, style: 'door', leaf: 'glazed', paint: UPVC, sill: false, deep: 0.08, step: false };
  m.wall(f, { u0: 0, u1: W8, y0: 8.55, top: [[0, at(0) - 0.1], [C - HIP, HEAD - 0.1], [C + HIP, HEAD - 0.1], [W8, at(W8) - 0.1]], look: CREAM, holes: [...up, ...low, door] }); sills(m, f, 0, [...up, ...low], CREAM); m.wall(f, { u0: 0, u1: W8, o: -0.18, y0: 7.2, top: [[0, 8.56], [W8, 8.56]], look: VOID }); m.flat(f, [[0, -0.2, 8.55], [W8, -0.2, 8.55], [W8, 0, 8.55], [0, 0, 8.55]], [0, 0, -1], VOID); if (some) { box(0, W8, 0, 0.03, 11.12, 11.18, CREAM); for (const u of [0.1, 3.4, 8.1]) box(u - 0.15, u + 0.15, -0.2, 0, 7.2, 8.6, CREAM); }
  // the bay under its hipped slates
  { const plan = [[3.95, 0], [4.35, 1.05], [6.9, 1.05], [7.3, 0]]; for (let k = 1; k < 4; k++) { const A = f.at(...plan[k - 1], 0), Z = f.at(...plan[k], 0), l = Math.hypot(Z[0] - A[0], Z[2] - A[2]), g = new Frame(A[0], A[2], Z[0] - A[0], Z[2] - A[2]), w = k === 2 ? light(0.05, l - 0.05, 9.62, 10.92, { split: [0.22, 0.78], vent: [0, 0.76, 0] }) : light(0.12, l - 0.05, 9.62, 10.92, { split: [], vent: [0.76] }); m.wall(g, { u0: 0, u1: l, y0: 8.55, top: [[0, 11.14], [l, 11.14]], look: CREAM, holes: [w] }); if (some) m.box(g, -0.03, l + 0.03, 0, 0.06, 9.55, 9.62, UPVC, { under: true }); }
    const e = [[3.6, 0], [3.95, 1.4], [7.3, 1.4], [7.65, 0]], r = [[4.75, 0], [6.5, 0]]; m.flat(f, [[...e[1], 11.15], [...e[2], 11.15], [6.3, 0, 12.2], [4.95, 0, 12.2]], [0, 0.6, 1], SLATES); m.flat(f, [[...e[0], 11.15], [...e[1], 11.15], [4.95, 0, 12.2]], [-0.8, 0.2, 1], SLATES); m.flat(f, [[...e[3], 11.15], [...e[2], 11.15], [6.3, 0, 12.2]], [0.8, 0.2, 1], SLATES); m.flat(f, e.map(([u, o]) => [u, o, 11.08]), [0, 0, -1], UPVC); for (let k = 1; k < 4; k++) { const [p, q] = [e[k - 1], e[k]]; m.flat(f, [[...p, 11.06], [...q, 11.06], [...q, 11.17], [...p, 11.17]], [p[1] - q[1], q[0] - p[0], 0], UPVC); } if (fine) for (const [p, q] of [[e[1], r[0]], [e[2], r[1]]]) m.mesh.bar(f.at(...p, 11.17), f.at(q[0] + (q[0] < 5 ? 0.2 : -0.2), 0, 12.21), 0.035, HUNG, 5); }
  // the main roof
  const F0 = [C, -2.03, PEAK + T], gE = FRONT;
  for (const s of [-1, 1]) { slope(m, f, [[C + s * 4.24, gE, 12.18 + T], [C + s * HIP, gE, HEAD - 0.09 + T], F0, [C, RUN, PEAK + T], [C + s * 4.24, RUN, 12.18 + T]], SLATES); barge(m, f, [C + s * 4.24, gE, 12.18], [C + s * HIP, gE, HEAD - 0.09], [0, 1, 0]); if (some) m.mesh.bar(f.at(C + s * HIP, gE, HEAD - 0.05), f.at(...F0), 0.085, RED, 6); }
  slope(m, f, [[C - HIP, gE, HEAD - 0.09 + T], [C + HIP, gE, HEAD - 0.09 + T], F0], SLATES); barge(m, f, [C - HIP, gE, HEAD - 0.09], [C + HIP, gE, HEAD - 0.09], [0, 1, 0]); if (some) for (const [p, q] of [[[C - 4.24, 12.0], [C - HIP, HEAD - 0.29]], [[C - HIP, HEAD - 0.29], [C + HIP, HEAD - 0.29]], [[C + HIP, HEAD - 0.29], [C + 4.24, 12.0]]]) m.flat(f, [[p[0], gE, p[1]], [q[0], gE, q[1]], [q[0], 0, q[1]], [p[0], 0, p[1]]], [0, 0, -1], UPVC); // under the eaves
  // the side dormers
  for (const s of [-1, 1]) {
    const X = C + s * 4.24, r = 14.3, e = 13.65, [o0, oM, o1] = [-1.35, -4.0, -6.65], inR = C + s * (PEAK - r) / PITCH, inE = C + s * (PEAK - e) / PITCH, g = f.across(X, 0, s), k = s > 0 ? -1 : 1; // `across` runs u inward on the right, outward on the left
    m.wall(g, { u0: Math.min(k * o0, k * o1), u1: Math.max(k * o0, k * o1), y0: 11.6, top: [[k * o0, e], [k * oM, r], [k * o1, e]].sort((p, q) => p[0] - q[0]), look: CREAM, holes: [light(k * oM - 0.7, k * oM + 0.7, 12.45, 13.45, { split: [0.5] })] });
    for (const [o, w] of [[o0, 1], [o1, -1]]) m.flat(f, [[inE, o, e], [X, o, e], [X, o, 12.15]], [0, w, 0], HUNG);
    for (const [o, w] of [[o0 + 0.2, 1], [o1 - 0.2, -1]]) { const y = e - 0.05 + T; slope(m, f, [[inE - s * 0.05, o, y], [X + s * 0.25, o, y], [X + s * 0.25, oM, r + T], [inR - s * 0.05, oM, r + T]], SLATES); barge(m, f, [inE, o, y - 0.02], [X + s * 0.25, o, y - 0.02], [0, w, 0], UPVC, 0.13); barge(m, f, [X + s * 0.25, o, y], [X + s * 0.25, oM, r + T], [s, 0, 0], UPVC, 0.15); }
    if (some) m.mesh.bar(f.at(inR, oM, r + 0.06), f.at(X + s * 0.27, oM, r + 0.06), 0.085, RED, 6);
  }
  // its sides and back
  m.wall(E, { u0: 0, u1: -RUN, y0: 7.2, top: [[0, 12.2], [-RUN, 12.2]], look: CREAM }); m.wall(W, { u0: RUN, u1: 0, y0: 7.2, top: [[RUN, 12.2], [0, 12.2]], look: CREAM }); m.wall(B, { u0: -W8, u1: 0, o: -RUN, y0: 7.2, top: [[-W8, 12.2], [-C, PEAK - 0.1], [0, 12.2]], look: CREAM, holes: [light(-5.0, -3.4, 12.7, 13.8, { split: [0.5] })] });
  for (const s of [-1, 1]) barge(m, f, [C + s * 4.24, RUN, 12.18], [C, RUN, PEAK], [0, -1, 0]);
  // the low parts: at the left, at the right with a glazed door, and gabled behind
  m.wall(f, { u0: -1.9, u1: 0, o: -0.9, y0: 8, top: [[-1.9, 10.85], [0, 10.95]], look: CREAM, holes: [light(-1.3, -0.6, 9.7, 10.5, { split: [] })] }); m.wall(f.across(-1.9, 0, -1), { u0: -8, u1: -0.9, y0: 8, top: [[-8, 10.85], [-0.9, 10.85]], look: CREAM }); m.flat(f, [[-2, -0.8, 10.92], [0, -0.8, 11.02], [0, -8.1, 11.02], [-2, -8.1, 10.92]], [0, 0, 1], LEAD);
  const annex = [{ u0: 8.6, u1: 9.32, y0: 8.7, y1: 10.8, style: 'door', leaf: 'glazed', paint: UPVC, sill: false, deep: 0.08, step: false }]; m.wall(f, { u0: W8, u1: 10.35, o: -1.3, y0: 7.4, top: [[W8, 11.3], [10.35, 11.05]], look: CREAM, holes: annex }); m.wall(f.across(10.35, 0, 1), { u0: 1.3, u1: 8.6, y0: 7.4, top: [[1.3, 11.05], [8.6, 11.05]], look: CREAM, holes: [light(3, 4.2, 9.7, 10.7, { split: [0.5] })] }); m.flat(f, [[W8, -1.15, 11.38], [10.5, -1.15, 11.12], [10.5, -8.7, 11.12], [W8, -8.7, 11.38]], [0, 0, 1], LEAD); barge(m, f, [W8, -1.15, 11.37], [10.5, -1.15, 11.11], [0, 1, 0], UPVC, 0.14); barge(m, f, [10.5, -1.15, 11.11], [10.5, -8.7, 11.11], [1, 0, 0], UPVC, 0.14); m.wall(B, { u0: -10.35, u1: -W8, o: 8.6, y0: 7.4, top: [[-10.35, 11.05], [-W8, 11.3]], look: CREAM });
  { const [q0, q1, c, y, e, far] = [2.6, 7.8, 5.1, 12.6, 11.5, -16.2]; for (const [u, s] of [[q0, -1], [q1, 1]]) { slope(m, f, [[c, RUN, y + T], [c, far - 0.15, y + T], [u + s * 0.2, far - 0.15, e - 0.05 + T], [u + s * 0.2, RUN, e - 0.05 + T]], SLATES); const g = f.across(u, 0, s); m.wall(g, { u0: s > 0 ? -RUN : far, u1: s > 0 ? -far : RUN, y0: 8, top: s > 0 ? [[-RUN, e], [-far, e]] : [[far, e], [RUN, e]], look: CREAM, holes: [light(s > 0 ? 12 : -13.2, s > 0 ? 13.2 : -12, 9.9, 10.9, { split: [0.5] })] }); barge(m, f, [u + s * 0.2, far - 0.15, e - 0.05], [c, far - 0.15, y], [0, -1, 0], UPVC, 0.15); } m.wall(B, { u0: -q1, u1: -q0, o: -far, y0: 8, top: [[-q1, e], [-c, y - 0.05], [-q0, e]], look: CREAM, holes: [{ u0: -5.4, u1: -4.5, y0: 9.3, y1: 11.3, style: 'door', leaf: 'half', paint: UPVC, sill: false, deep: 0.08 }] }); }
  if (some) m.mesh.bar(f.at(C, -2.0, PEAK + 0.06), f.at(C, RUN, PEAK + 0.06), 0.085, RED, 6);
  if (fine) { m.pipe(f, 3.75, 0, 8.3, 11.1, UPVC); m.pipe(f, 8.2, 0, 7.6, 12.0, UPVC); }
  if (near) for (const s of [-1, 1]) m.mesh.bar(f.at(C + s * 4.3, gE - 0.05, 12.12), f.at(C + s * 4.3, RUN, 12.12), 0.05, UPVC, 6);
  if (OWN.gardens.carnbiggal) plant(m.mesh, OWN.gardens.carnbiggal, m.level);
}

export const MINCARLO = { 232574846: mincarlo, 232574847: biggal };
