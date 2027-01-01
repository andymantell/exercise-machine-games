// The two white houses with curved roofs on Gugh (OpenStreetMap 234338247, the upper one, and 234338249), put up in the 1920s, and the long shed of black netting below them (883614114), with the gateway on the sandy track that leads to them (P1666, P1667; P88 and P265 from further off).
// Two cameras solved together with a third picture that is not kept here, to about a pixel, and tied to the laser survey's ridges. The upper house stands 0.6 m lower than the map's floor had it.
// Judged, not seen: both far gables (plain, a window or two), the upper house's side away from the gate, what stands behind it, and every room.
// Each frame: u along the front from its left corner, o out from it; heights are above mean sea level.
import { lin, Frame } from '../parts.js';
import { sward } from '../thicket.js';
import { built, edged, flipped, gloss, landTable, of, outward } from '../kit/basics.js';
import { brickStack } from '../kit.js';
import { aerial, steelFlue } from '../kit/fittings.js';
import { deadBracken, forkedPalm, leafMound } from '../kit/planting.js';
import { laidUpBoat } from '../kit/quayside.js';
import { edgedFelt, feltedSlope, sweptLine, sweptRoof } from '../kit/roofs.js';
import { granitePier, laidFlank, laidWall } from '../kit/walls.js';
import { nicheHoles, nichedSashes } from '../kit/windows.js';
import { heapedWall, netScreen, nettedShed, pointedSign, zigzagGate } from '../kit/yardwalls.js';

const WHITE = of('render', 0xf3f2ee), PAINT = gloss(0xf4f4f1), SLATE = of('slate', 0x6f7274), CREAM = of('render', 0xd9d0b6), BUFF = of('concrete', 0xc3b48f), BLACK = gloss(0x232427, 'black'), edge = edged(0.006);

// ---- the upper house: a white block under a dark swept roof, standing up out of a wide low ground floor
const L = () => new Frame(-1171.592, 1601.107, 13.756, 7.383), L0 = 2.33, L1 = 12.7, LF = -4.29, LB = -11.45, FOOT = 9.3;
const CURVE = [[L0 - 0.1, 14.28], [3.5, 15.02], [4.5, 15.5], [5.5, 16.26], [6.5, 17.04], [7.55, 17.5], [8.6, 17.03], [9.5, 16.4], [10.5, 15.62], [11.5, 15.13], [L1 + 0.1, 14.36]];
const niche = (u0, u1, y0, y1, arches, meet) => ({ u0, u1, y0, y1, arches, meet, deep: 0.2 }), flush = (h) => ({ ...h, deep: 0.06 }), GABLE = [niche(6.84, 7.44, 15.68, 16.84, [[6.88, 7.38]], 0.45), niche(7.64, 8.28, 15.68, 16.84, [[7.68, 8.2]], 0.45), niche(6.88, 8.22, 13.12, 14.38, [[6.93, 7.45], [7.63, 8.15]], 0.47), niche(4.12, 4.98, 13.32, 14.88, [[4.18, 4.9]], 0.47), niche(9.97, 10.8, 13.32, 14.88, [[10.03, 10.72]], 0.47)];
const SIDE = [niche(-6.75, -6.15, 13.3, 14.22, [[-6.7, -6.2]], 0.45), niche(-8.9, -8.3, 13.3, 14.22, [[-8.85, -8.35]], 0.45)].map(flush), FAR = [niche(6.9, 7.45, 15.68, 16.84, [[6.95, 7.4]], 0.45), niche(7.65, 8.2, 15.68, 16.84, [[7.7, 8.15]], 0.45)];
function upper(m) {
  const f = L(), fine = m.level > 1, back = f.back(0, 0); sweptRoof(m, f, { line: CURVE, o0: LB, o1: LF, over: [0.08, 0.08], thick: 0.12, seed: 3 });
  const n = m.level < 1 ? 1 : 3, top = sweptLine(CURVE, 0.06, n).map(([u, y], i, l) => [i ? (i === l.length - 1 ? L1 : u) : L0, y]); m.wall(f, { u0: L0, u1: L1, o: LF, y0: 12.6, top, look: WHITE, holes: nicheHoles(m, GABLE) }); nichedSashes(m, f, GABLE, { o: LF, side: WHITE, look: PAINT, seed: 4 });
  const far = flipped(-1, FAR).map((h) => ({ ...h, arches: h.arches.map(([a, b]) => [-b, -a]) })); m.wall(back, { u0: -L1, u1: -L0, o: -LB, y0: FOOT, top: top.map(([u, y]) => [-u, y]).reverse(), look: WHITE, holes: nicheHoles(m, far) }); nichedSashes(m, back, far, { o: -LB, side: WHITE, look: PAINT, seed: 9 });
  for (const [u, way] of [[L0, -1], [L1, 1]]) { const { g, s } = outward(f, u, way), on = flipped(s, SIDE).map((h) => ({ ...h, arches: h.arches.map(([a, b]) => [Math.min(s * a, s * b), Math.max(s * a, s * b)]) })); m.wall(g, { u0: Math.min(s * LB, s * LF), u1: Math.max(s * LB, s * LF), y0: 12, top: [[Math.min(s * LB, s * LF), 14.25], [Math.max(s * LB, s * LF), 14.25]], look: WHITE, holes: nicheHoles(m, on) }); nichedSashes(m, g, on, { side: WHITE, look: PAINT, seed: 14 + way }); }
  if (fine) { edge(m, f, 7.75, 8.25, -8.4, -7.9, 17.3, 17.62, BLACK); aerial(m, f, 7.5, -10.9, 17.5, 1.3); }
  lower(m, f);
}
// the low ground floor: cream walls set back under a white board, small round-headed windows, and a grey felted roof falling away from the block on three sides, with two strips of milky sheet in it
const LOW = [1.3, 3.1, 4.9, 9.35, 11.15, 13.05].map((u, i) => niche(u - 0.36, u + 0.36, i === 5 ? 10.72 : 10.86, 11.74, [[u - 0.31, u + 0.31]], 0));
function lower(m, f) {
  const fine = m.level > 1, GREY = of('concrete', 0x77767a), E = 12.16, hi = 12.98, e0 = -0.2, e1 = 15.45, o1 = -0.28, O = -11.7, how = { look: GREY, edge: PAINT, deep: 0.33, under: of('render', 0xa8a294), laps: 1.1 };
  feltedSlope(m, f, [[L0, LF, hi], [L1, LF, hi - 0.06], [e1, o1, E], [e0, o1, E]], { ...how, out: [0, 1], sides: [false, false], seed: 3 }); feltedSlope(m, f, [[L0, O, hi], [L0, LF, hi], [e0, o1, E], [e0, O, E]], { ...how, out: [-1, 0], sides: [true, false], seed: 7 }); feltedSlope(m, f, [[L1, LF, hi - 0.06], [L1, O, hi - 0.06], [e1, O, E], [e1, o1, E]], { ...how, out: [1, 0], sides: [false, true], seed: 11 });
  for (const [a, b] of [[e0, 1.1], [14.3, e1]]) if (fine) m.box(f, a, b, o1 - 0.04, o1 + 0.03, E - 0.36, E + 0.07, PAINT, { under: true }); // the board is deeper at its two ends
  const y = (o) => hi + ((E - hi) * (o - LF)) / (o1 - LF) + 0.075; if (fine) for (const [u, w] of [[3.8, 1.05], [10, 0.95]]) { const k = 0.55; m.flat(f, [[u, -3.5, y(-3.5)], [u + w, -3.5, y(-3.5)], [u + w + k, -1.9, y(-1.9)], [u + k, -1.9, y(-1.9)]], [0, 1, 3], gloss(0xe3e8ea)); }
  const WALL = [0.15, 15.1], F = -0.65, door = { u0: 6.8, u1: 8.0, y0: 9.72, y1: 11.72, style: null, sill: false, deep: 0.5 }, holes = [...nicheHoles(m, LOW), ...(m.level < 1 ? [] : [door])];
  m.wall(f, { u0: WALL[0], u1: WALL[1], o: F, y0: FOOT, top: [[WALL[0], 12.0], [WALL[1], 12.0]], look: CREAM, holes }); nichedSashes(m, f, LOW, { o: F, side: CREAM, look: PAINT, seed: 21 }); if (m.level >= 1) m.window(f, F - 0.45, { u0: 6.8, u1: 8.0, y0: 9.72, y1: 11.72, style: 'door', leaf: 'glazed', paint: PAINT, step: false, lock: 1 });
  for (const [u, way] of [[WALL[0], -1], [WALL[1], 1]]) laidFlank(m, f, u, way, { o0: O + 0.1, o1: F, y0: FOOT, top: 12.0 }, { look: CREAM, holes: m.level < 1 ? [] : [{ u0: -7.6, u1: -6.7, y0: 10.7, y1: 11.7, style: 2, paint: PAINT }, { u0: -3.4, u1: -2.5, y0: 10.7, y1: 11.7, style: 2, paint: PAINT }] }, 5 + way);
  const B = f.back(0, 0); for (const [a, b, h] of [[WALL[0], L0, 0], [L1, WALL[1], 1]]) m.wall(B, { u0: -b, u1: -a, o: -O - 0.1, y0: FOOT, top: h ? [[-b, E - 0.05], [-a, hi - 0.1]] : [[-b, hi - 0.05], [-a, E - 0.05]], look: CREAM });
  // the small white room with a band of glass that stands up behind its far corner (P1667)
  const r = { u0: 12.72, u1: 14.75, o0: -11.55, o1: -9.3 }; for (const [g, a, b, o] of [[f, r.u0, r.u1, r.o1], [B, -r.u1, -r.u0, -r.o0], [f.across(r.u1, 0, 1), -r.o1, -r.o0, 0], [f.across(r.u0, 0, -1), r.o0, r.o1, 0]]) laidWall(m, g, { u0: a, u1: b, o, y0: 12, top: [[a, 14.42], [b, 14.42]] }, { look: of('boards', 0xe9e9e4), holes: m.level < 1 ? [] : [{ u0: a + 0.15, u1: b - 0.15, y0: 13.75, y1: 14.3, style: 3, paint: PAINT, deep: 0.05 }] }, 1, 2); edgedFelt(m, f, { ...r, y: 14.5, over: 0.1, high: 0.14, edge: PAINT }); if (m.level < 1) m.box(f, r.u0, r.u1, r.o0, r.o1, 14.2, 14.5, PAINT);
}

// ---- the lower house: one wide gable whose blue-grey roof comes down nearly to the grass
const R = () => new Frame(-1148.908, 1634.793, 12.288, 6.806), RF = -0.55, RB = -8.53, LOWEST = 7.5, BOW = [[-0.12, 10.08], [1, 10.58], [2, 11.06], [3, 11.62], [4, 12.3], [5, 12.93], [6, 13.3], [6.75, 13.43], [7.6, 13.37], [8.5, 13.04], [9.5, 12.38], [10.5, 11.5], [11.5, 10.95], [12.5, 10.6], [13.54, 10.08]];
const sash = (u0, u1, y0, y1, style = { split: [], vent: [0.52], curtains: true }, more) => ({ u0, u1, y0, y1, deep: 0.12, style, paint: PAINT, make: 'sash', ...more });
const FRONT = [sash(4.8, 5.35, 11.05, 11.95), sash(5.9, 6.17, 11.05, 11.95, { split: [], grid: [1, 1] }), sash(7.05, 7.6, 11.1, 12.05, { split: [0.5], grid: [1, 1] }, { ajar: false }), sash(8.2, 8.75, 11.2, 12), sash(0.62, 1.1, 8.9, 9.8), { u0: 2, u1: 2.55, y0: 8.08, y1: 10.05, style: 'door', leaf: 'plank', paint: gloss(0xa98678, 'brown'), deep: 0.12, step: false }, sash(3.2, 3.9, 8.9, 9.9, { split: [0.5], grid: [1, 2] }), sash(5.4, 5.95, 8.75, 9.75), sash(8.85, 9.6, 9, 9.9), sash(10.65, 11.72, 8.8, 9.95, { split: [], grid: [1, 1] }), sash(11.84, 12.28, 8.8, 9.95)];
function lowerHouse(m) {
  const f = R(), fine = m.level > 1, back = f.back(0, 0), U0 = 0.05, U1 = 13.38;
  sweptRoof(m, f, { line: BOW, o0: RB, o1: RF, over: [0.08, 0.08], slates: [0x8693a1, 0x828f9d, 0x8a97a4, 0x7f8b97], vary: 0.07, cover: of('slate', 0x8592a0), thick: 0.1, verge: of('concrete', 0x3c4046), board: PAINT, wide: 0.34, gauge: 0.24, stain: [0xa9b2b9, 0.25], seed: 8 });
  const top = sweptLine(BOW, 0.05, m.level < 1 ? 1 : 3).map(([u, y], i, l) => [i ? (i === l.length - 1 ? U1 : u) : U0, y]); laidWall(m, f, { u0: U0, u1: U1, o: RF, y0: LOWEST, top }, { look: WHITE, holes: m.level < 1 ? [] : FRONT }, 1, 3); if (m.level < 1) for (const h of FRONT) m.window(f, RF + 0.04, h);
  const far = [sash(5, 5.6, 11.1, 12), sash(8, 8.6, 11.1, 12)]; laidWall(m, back, { u0: -U1, u1: -U0, o: -RB, y0: LOWEST, top: top.map(([u, y]) => [-u, y]).reverse() }, { look: WHITE, holes: m.level < 1 ? [] : far }, -1, 5);
  if (fine) { edge(m, f, 0.2, 13.3, RF, RF + 0.035, 9.99, 10.03, WHITE); edge(m, f, 10.5, 12.45, RF - 0.05, RF + 0.07, 8.68, 8.78, of('concrete', 0xb9b6ad)); for (const [u, a, b] of [[7.65, 8, 10], [12.2, 8, 8.7]]) m.mesh.bar(f.at(u, RF + 0.05, a), f.at(u, RF + 0.05, b), 0.035, PAINT, 6); }
  // the chimney breast that runs up the gable, white before and bare cement at its sides, a black cowl on it; the brick stack through the roof with a steel flue
  m.box(f, 6.35, 7, RF - 0.3, RF + 0.35, LOWEST, 13.55, WHITE, { back: true }); if (fine) { for (const [u, s] of [[6.346, -1], [7.004, 1]]) m.flat(f, [[u, RF, LOWEST], [u, RF + 0.345, LOWEST], [u, RF + 0.345, 13.54], [u, RF, 13.54]], [s, 0, 0], s < 0 ? BUFF : WHITE); edge(m, f, 6.3, 7.05, RF - 0.34, RF + 0.39, 13.52, 13.6, BUFF); const [x, , z] = f.at(6.67, RF + 0.03, 0); m.mesh.lathe({ x, z, sides: 12, rings: [[0.13, 13.55], [0.12, 13.84], [0.2, 13.86], [0.19, 13.9], [0.13, 13.91], [0.13, 14.0], [0.2, 14.01], [0.05, 14.09]], ...BLACK }); aerial(m, f, 6.95, RF - 0.1, 13.5, 1.15); }
  const BRICKS = [0x9a4f3b, 0x8a4434, 0xa75a44, 0x7c3d30].map((h) => of('concrete', h)); brickStack(m, f, { u: 2.96, o: -6.15, y0: 11.3, y1: 13.1, w: 0.42, l: 0.42, bricks: BRICKS, mortar: of('concrete', 0xa89a88), pots: 0, foot: 0.45, footing: of('render', 0xd8dbdb), seed: 4 }); steelFlue(m, f, 2.96, -6.15, 13.15, 14.5, 0.06);
  laidFlank(m, f, U1, 1, { o0: RB, o1: RF, y0: LOWEST, top: 10.1 }, { look: WHITE, holes: m.level < 1 ? [] : [sash(-7.2, -6.2, 8.9, 9.85, 2), sash(-3.6, -2.6, 8.9, 9.85, 2)] }, 9);
  side(m, f); behind(m, f);
}
// the long side under the eave, seen from the gate: glass, grey panels and dark openings in a wall set back in the shade
function side(m, f) {
  const u = 0.42, dark = of('render', 0x1d1e1e), B = 0.05, pane = { split: [0.33, 0.67], curtains: false };
  laidFlank(m, f, u, -1, { o0: RB, o1: RF, y0: LOWEST, top: 10.15 }, { look: WHITE, holes: m.level < 1 ? [] : [sash(-3.6, -2.85, 8.75, 9.85, 2), sash(-5.7, -4.35, 8.5, 9.9, pane), { u0: -7.2, u1: -6.25, y0: 8.45, y1: 9.9, style: null, sill: false, deep: 0.6 }] }, 6);
  if (m.level < 1) return; const { g, s } = outward(f, u, -1), at = (a, b) => [Math.min(s * a, s * b), Math.max(s * a, s * b)]; { const [a, b] = at(-7.2, -6.25); m.flat(g, [[a, -0.6, 8.45], [b, -0.6, 8.45], [b, -0.6, 9.9], [a, -0.6, 9.9]], [0, 1, 0], dark); }
  for (const [p, q, hex] of [[-4.3, -3.65, 0x9aa1a8], [-2.8, -2.1, 0x8f979e], [-8.4, -7.3, 0xa3a9ae]]) { const [a, b] = at(p, q); m.box(g, a + B, b - B, 0, 0.03, 8.4, 9.95, of('boards', hex), { under: true }); }
  if (m.level > 1) for (const [o, d] of [[-7.5, 0.55], [-8.3, 0.5]]) m.mesh.bar(f.at(-0.05 - d, o + 0.25, 8.3), f.at(-0.1, o, 10.02), 0.045, PAINT, 6); // two white props that lean against the eave
}
// behind the far gable: a small white room with a curved parapet, and a low flat-roofed one at the other corner (the survey)
function behind(m, f) {
  const a = { u0: -0.3, u1: 2.15, o0: -10.4, o1: RB + 0.02 }, crown = [[0, 11.3], [0.3, 10.98], [0.62, 10.8], [1, 10.74]], line = (p, q) => crown.map(([t, y]) => [p + (q - p) * t, y]), faces = [[f.across(a.u0, 0, -1), a.o0, a.o1, 0, line(a.o0, a.o1)], [f.across(a.u1, 0, 1), -a.o1, -a.o0, 0, line(-a.o0, -a.o1).reverse()], [f.back(0, 0), -a.u1, -a.u0, -a.o0, [[-a.u1, 11.3], [-a.u0, 11.3]]]];
  for (const [i, [g, p, q, o, top]] of faces.entries()) laidWall(m, g, { u0: p, u1: q, o, y0: LOWEST, top }, { look: WHITE, holes: m.level < 1 || i < 1 ? [] : [sash((p + q) / 2 - 0.35, (p + q) / 2 + 0.35, 9, 10)] }, 1, 3); for (let i = 1; i < crown.length; i++) { const [[t, y], [v, z]] = [crown[i - 1], crown[i]], o = (k) => a.o0 + (a.o1 - a.o0) * k; m.flat(f, [[a.u0, o(t), y], [a.u1, o(t), y], [a.u1, o(v), z], [a.u0, o(v), z]], [0, 0.3, 1], { ...WHITE, whole: true }); }
  const r = { u0: 9.5, u1: 13.4, o0: -12, o1: RB + 0.02 }, H = 10.28; for (const [g, p, q, o] of [[f.across(r.u1, 0, 1), -r.o1, -r.o0, 0], [f.across(r.u0, 0, -1), r.o0, r.o1, 0], [f.back(0, 0), -r.u1, -r.u0, -r.o0]]) laidWall(m, g, { u0: p, u1: q, o, y0: LOWEST, top: [[p, H - 0.05], [q, H - 0.05]] }, { look: WHITE, holes: m.level < 1 ? [] : [sash((p + q) / 2 - 0.5, (p + q) / 2 + 0.5, 8.9, 9.85, 2)] }, 1, 7); edgedFelt(m, f, { ...r, y: H, over: 0.06, high: 0.14, look: of('concrete', 0x8d8f8e), edge: PAINT }); if (m.level < 1) m.box(f, r.u0, r.u1, r.o0, r.o1, H - 0.3, H, WHITE);
}

// ---- the black netted shed, and by the track the gate, the board and the square heap of stones
const N = () => new Frame(-1160.6, 1648.4, 4.2, 2.7); // u across its lower end, which looks down the track; o out from that end
const SHED = landTable([0, 5], [-12, -6, 0], [[8.35, 8.7], [7.2, 7.5], [6.2, 6.3]]);
function shed(m) { const g = N(), a = g.at(0, 0, 0), f = new Frame(a[0], a[2], g.t[0], g.t[1]), q = f.across(0, 0, -1), c = q.at(0, 0, 0), h = new Frame(c[0], c[2], ...q.t); nettedShed(m, h, { u0: -11.9, u1: 0, o0: -5, o1: 0, top: 8.68, foot: (u, o) => SHED(-o, u), end: [[0.02, 0.42, 'pane'], [0.46, 0.98, 'boards']], seed: 4 }); }
const W = new Frame(0, 0, 1, 0), at = (g) => landTable(g[0], g[1], g[2]), render = (l) => l.map((h) => of('render', h));
// the land west of the houses and south of them, from the survey, every four metres
const GATE_LAND = at([[-1228, -1224, -1220, -1216, -1212, -1208, -1204, -1200, -1196, -1192, -1188, -1184, -1180], [1620, 1624, 1628, 1632, 1636, 1640, 1644, 1648, 1652], [[6.6, 6.72, 6.99, 7.2, 6.85, 7.25, 7.74, 8.12, 8.45, 8.64, 8.72, 8.74, 8.73], [6.21, 6.55, 6.78, 6.3, 6.42, 6.73, 7.01, 7.21, 7.46, 7.73, 7.98, 8.25, 8.34], [5.94, 6.25, 5.85, 5.93, 6.09, 6.22, 6.39, 6.54, 6.7, 6.87, 7.09, 7.17, 7.42], [5.63, 5.64, 5.71, 5.79, 5.81, 5.76, 5.97, 6.03, 6.19, 6.34, 6.41, 6.53, 6.7], [5.42, 5.46, 5.5, 5.51, 5.63, 5.66, 5.75, 5.88, 6.02, 6.15, 6.11, 6.12, 6.2], [5.53, 5.55, 5.58, 5.94, 5.84, 5.71, 5.49, 5.58, 5.77, 5.83, 5.83, 5.89, 5.94], [5.82, 5.71, 5.41, 5.59, 5.97, 5.86, 5.55, 5.48, 5.52, 5.63, 5.65, 5.72, 5.81], [5.85, 5.76, 5.39, 5.18, 5.47, 5.71, 5.54, 5.47, 5.41, 5.41, 5.45, 5.5, 5.57], [5.97, 5.95, 5.86, 5.61, 5.29, 5.41, 5.4, 5.53, 5.41, 5.44, 5.38, 5.34, 5.4]]]);
const MEADOW_LAND = at([[-1164, -1156, -1148, -1144, -1140, -1136, -1132, -1128, -1124, -1120, -1116], [1652, 1656, 1660, 1664, 1672, 1680, 1684, 1688], [[5.75, 6.33, 6.86, 6.78, 6.81, 7.45, 7.87, 7.96, 7.93, 7.96, 8.1], [5.51, 6.15, 6.54, 6.26, 6.22, 6.83, 7.34, 7.84, 7.96, 7.99, 8.01], [5.43, 5.94, 6.22, 5.97, 5.87, 5.97, 6.49, 7.83, 8.09, 7.65, 7.08], [5.28, 5.84, 5.95, 5.79, 5.72, 5.66, 5.73, 6.3, 7.28, 6.69, 6.36], [5.41, 5.71, 5.46, 5.49, 5.39, 5.35, 5.37, 5.44, 6.36, 6.68, 6.72], [6.25, 5.64, 5.2, 5.2, 5.21, 5.22, 6.1, 5.95, 5.02, 5.06, 5.1], [6.96, 5.97, 5.22, 5.14, 5.31, 5.89, 5.79, 5.14, 4.83, 4.77, 4.89], [6.27, 6.35, 5.49, 5.35, 6.22, 5.69, 5.15, 4.81, 4.78, 4.73, 4.8]]]);
// The gateway on the track, a row of landmarks.js: the gate, the board and the square heap of stones, with last year's bracken on the banks at both sides.
export const GUGH_GATE = [-1205, 1635];
export function gughGate(mesh, level, b, Make) {
  const m = new Make(mesh, level), fine = level > 1, near = level > 2; zigzagGate(m, W, [-1204.5, 1637.3], [-1202.2, 1639.3], [5.6, 5.54], { high: 1.36, post: [0.13, 1.68], tones: [0xb3aea2, 0xa59f93, 0xbfbaae, 0x989286] });
  pointedSign(m, W, -1206, 1633.2, [5.85, 7.74, 8.55], { turn: 1.907, back: 0.12, tip: 1.58, high: 0.36, fall: 0.06, word: 'gugh private', cap: 0.2, wide: 1.05, post: 0.06 });
  granitePier(m, new Frame(-1172, 1635.9, 2.2, 1.7), 0, 2.75, -1.3, 0, 6.4, 8.0, 5); if (level < 1) return;
  const DRY = render([0x7a5a47, 0x8a6a55, 0x664a3b, 0x97775f, 0x5a4438, 0x73603f, 0x5d6a35]), low = { high: [0.5, 0.95], lie: 0.45, looks: DRY };
  deadBracken(m, W, [[-1222, 1631.6], [-1214, 1633.4], [-1207.6, 1633.4], [-1205.4, 1632.2], [-1203.6, 1629.6], [-1206, 1626.6], [-1211, 1624], [-1219, 1627]], GATE_LAND, { ...low, many: near ? 2.6 : 3, seed: 3 }); deadBracken(m, W, [[-1207.4, 1643.2], [-1202.6, 1640.6], [-1198.6, 1639.2], [-1190, 1640.2], [-1188, 1645], [-1197, 1648], [-1206, 1648]], GATE_LAND, { ...low, many: near ? 2.6 : 3, seed: 11 });
  if (fine) sward(m, W, { ring: [[-1222.3, 1634.4], [-1219.6, 1635.4], [-1217.4, 1634.6], [-1217.6, 1632.6], [-1220.4, 1631.6], [-1222.6, 1632.4]], floor: GATE_LAND, many: near ? 190 : 50, high: [0.55, 1.15], wide: near ? 0.006 : 0.014, thin: 0.3, fine: true, looks: render([0xc9bd98, 0xb5a77f, 0xd8cda9, 0x9da26a, 0x7f8f4c]), seed: 5 });
  const BRAMBLE = render([0x5c5a34, 0x6f5a3e, 0x47542a, 0x7b6547, 0x53632f]); for (const [x, z, r, h, n] of [[-1199.5, 1641.6, 1.3, 1.15, 3], [-1196.3, 1642, 1.5, 1.3, 7], [-1192.6, 1642.4, 1.6, 1.35, 12], [-1203.4, 1644.8, 1.3, 1.1, 17], [-1199.4, 1645.4, 1.7, 1.4, 22], [-1188.8, 1643.6, 1.6, 1.3, 27]]) leafMound(m, [x, z, GATE_LAND(x, z) - 0.15], r, h, { looks: BRAMBLE, many: 620, size: 0.07, loose: 1.6, crown: 0.7, afar: render([0x5f5738, 0x6b5a40, 0x53592f]), seed: n });
}
// The meadow below the houses, another such row: a bank of magenta flowers, the ruined stone walls behind it, a tall green net, and dead bracken towards the shore (P1667).
const RUIN_STONES = { tones: [0x8f8779, 0x7d7568, 0x9f9687, 0x6d665a].map(lin), shape: { square: 0.6, rough: 0.06, cut: 4, sides: [11, 7] }, size: 0.28, wide: 0.5 };
export const GUGH_MEADOW = [-1130, 1660];
export function gughMeadow(mesh, level, b, Make) {
  const m = new Make(mesh, level), fine = level > 1, near = level > 2; netScreen(m, W, [-1107.4, 1621.5], [-1092.5, 1619.5], [10.6, 11.1], { high: [4.1, 4.6] });
  const STONES = RUIN_STONES, line = [[-1129.4, 1660.6, 7.1, 7.85], [-1127, 1661.9, 7.0, 7.95], [-1124.6, 1663.2, 6.9, 7.7], [-1123.6, 1663.7, 6.85, 8.7], [-1122.8, 1664.1, 6.8, 8.8]], tall = [[-1126.9, 1661.6, 7.2, 9.35], [-1125.9, 1661.0, 7.3, 9.5]];
  if (fine) for (const s of [1, -1]) { heapedWall(m, W, line, { ...STONES, side: s, seed: 4 + s }); heapedWall(m, W, tall, { ...STONES, side: s, seed: 9 + s }); } else for (const l of [line, tall]) for (let i = 1; i < l.length; i++) { const [p, q] = [l[i - 1], l[i]], f = new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]); m.box(f, 0, Math.hypot(q[0] - p[0], q[1] - p[1]), -0.3, 0.3, p[2] - 0.3, Math.min(p[3], q[3]), of('rubble', 0x857c6e), { back: true }); }
  if (level < 1) return; const GREEN = render([0x5f7a2f, 0x74903a, 0x4b6527, 0x88a047]);
  leafMound(m, [-1130.2, 1657.4, 7.4], 1.15, 1.5, { looks: GREEN, flowers: 0.5, flower: render([0xe6c81e, 0xf0d838, 0xd6b414]), petal: 0.06, many: 1000, size: 0.06, loose: 1.3, crown: 0.7, dapple: true, afar: render([0xb7a52a, 0x8f9a34, 0xc9b02a]), seed: 4 });
  const PINK = render([0xb653b0, 0xc466bd, 0xa244a0, 0xcf7cc9]), LEAF = render([0x5d6f3a, 0x6c7d45, 0x4d5f30]); for (let i = 0; i < 15; i++) { const t = i / 14, x = -1137.4 + 9.2 * t + 0.35 * Math.sin(i * 2.7), z = 1658.5 + 2.9 * t + 0.6 * Math.sin(i * 1.9); leafMound(m, [x, z, MEADOW_LAND(x, z) - 0.1], 0.72 + 0.16 * Math.sin(i * 3.1), 0.5 + 0.12 * Math.sin(i * 4.3), { looks: LEAF, flowers: 0.68, flower: PINK, petal: 0.042, many: 1150, size: 0.05, loose: 1.1, crown: 1, dapple: true, afar: render([0xa85aa4, 0xb56ab0, 0x8f5a88]), seed: i + 3 }); }
  deadBracken(m, W, [[-1151.5, 1681], [-1131, 1681], [-1136, 1687.6], [-1139.8, 1689], [-1144, 1689], [-1148, 1687.4]], MEADOW_LAND, { high: [0.55, 1.0], lie: 0.5, many: near ? 3.2 : 3, looks: render([0x7d6350, 0x8c705b, 0x6a5142, 0x9b806a, 0x5d483b, 0x6f6244]), seed: 7 });
  const TANGLE = render([0x8a7362, 0x6e594a, 0x9f8a78, 0x5a483c, 0xb0a08f, 0x66713f]), sprigs = (ring, many, seed) => sward(m, W, { ring, floor: MEADOW_LAND, many, high: [0.3, 0.75], wide: near ? 0.008 : 0.03, thin: 0.3, fine: true, looks: TANGLE, seed }); // the broken stalks under the fronds
  if (fine) { sprigs([[-1151.5, 1681], [-1131, 1681], [-1136, 1687.6], [-1139.8, 1689], [-1144, 1689], [-1148, 1687.4]], near ? 150 : 30, 23); sprigs([[-1158, 1670], [-1146, 1667], [-1131, 1669], [-1125, 1674], [-1131, 1681], [-1151.5, 1681]], near ? 45 : 14, 29); }
  deadBracken(m, W, [[-1158, 1670], [-1146, 1667], [-1131, 1669], [-1125, 1674], [-1131, 1681], [-1151.5, 1681]], MEADOW_LAND, { high: [0.45, 0.85], lie: 0.5, many: near ? 1.5 : 1.3, looks: render([0x7d6350, 0x8c705b, 0x6a5142, 0x9b806a, 0x5d483b, 0x6f6244, 0x5f6b38]), seed: 19 });
}
// what grows close to the lower house: young cypresses before its gable, shrubs along the bank, two cabbage palms behind, and a white boat turned over on the grass
function planted(m) {
  const f = R(), DARK = render([0x33472a, 0x3f5632, 0x2a3c23, 0x4c6339]), SHRUB = render([0x4f6b30, 0x63803b, 0x3e5727, 0x768f48]); if (m.level < 0.5) return; const put = (u, o, r, h, y, looks, seed, more) => { const [x, , z] = f.at(u, o, 0); leafMound(m, [x, z, y], r, h, { looks, many: 850, size: 0.065, loose: 1.3, crown: 0.6, seed, ...more }); };
  for (const [u, o, r, h, n] of [[4.3, 1.7, 0.75, 3.5, 3], [3.0, 1.9, 0.55, 2.1, 8], [1.9, 2.2, 0.6, 2.2, 13], [0.7, 2.4, 0.7, 1.9, 19], [8.3, 1.5, 0.5, 1.15, 24]]) put(u, o, r, h, 7.9, DARK, n, { core: 0.9, inside: of('render', 0x24341d), afar: render([0x2c3d25, 0x344a2b, 0x263620]) });
  for (const [u, o, r, h, y, n] of [[-1.9, 0.4, 1.0, 1.35, 8.0, 31], [-2.6, -1.9, 1.15, 1.3, 8.2, 36], [-3.1, -4.3, 1.1, 1.05, 8.4, 41], [-3.9, -6.4, 1.1, 0.95, 8.7, 47], [-4.4, 1.6, 1.2, 1.25, 7.8, 52], [-1.4, 3.1, 1.1, 1.25, 7.9, 58], [1.2, 4.6, 1.2, 0.95, 8.2, 63], [-6.0, -1.5, 1.2, 1.1, 8.1, 69], [-6.4, -4.4, 1.3, 0.95, 8.4, 74]]) put(u, o, r, h, y, SHRUB, n);
  laidUpBoat(m, f, -5.4, -10.6, 9.4, { long: 2.9, beam: 1.3, deep: 0.5, turn: 1.1, over: true, chocks: false, look: of('render', 0xe9e9e5), seed: 3 }); const P = new Frame(-1146, 1619.4, 1, 0); for (const p of [{ at: [0, 0], foot: 9.1, fork: 13.4, r: 0.12, heads: [[0.1, 0, 14.4, 2.1]] }, { at: [1.9, 2.3], foot: 9.1, fork: 11.0, r: 0.1, heads: [[2.0, 2.3, 11.7, 1.8]] }]) forkedPalm(m, P, { ...p, afar: 0x5a6a38 });
}

// The map's third shed by the gap in the meadow's wall is a roofless ruin: the survey (2023) finds broken walls up to about 1.5 m round a hollow, and P1667 only stones and shrubs there. Low walls of the same stones as the meadow's, with growth over their corners; which side lies open is judged.
function ruin(m) {
  const line = [[-1119.5, 1663.5, 6.9, 8.1], [-1118.1, 1664.6, 6.4, 8.2], [-1116.8, 1665.6, 6.35, 8.35], [-1115.2, 1663.0, 6.5, 8.0], [-1113.7, 1660.6, 7.1, 8.3], [-1112.7, 1659.0, 7.3, 8.2]], back = [[-1115.5, 1657.4, 7.6, 8.5], [-1117.3, 1660.1, 7.3, 8.3], [-1118.0, 1661.3, 7.2, 7.8]];
  for (const [i, l] of [line, back].entries()) if (m.level > 1) for (const s of [1, -1]) heapedWall(m, W, l, { ...RUIN_STONES, size: 0.42, side: s, seed: 21 + i * 4 + s }); else for (let k = 1; k < l.length; k++) { const [p, q] = [l[k - 1], l[k]], f = new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]); m.box(f, 0, Math.hypot(q[0] - p[0], q[1] - p[1]), -0.28, 0.28, Math.min(p[2], q[2]) - 0.3, Math.min(p[3], q[3]), { ...of('rubble', 0x857c6e), whole: true }, { back: true }); }
  const SCRUB = render([0x4f6b30, 0x63803b, 0x3e5727, 0x768f48]); for (const [x, z, y, r, h, n] of [[-1116.2, 1666.3, 6.4, 1.0, 1.9, 4], [-1113.3, 1658.9, 7.3, 0.9, 1.3, 9], [-1114.1, 1662.9, 6.9, 0.8, 1.4, 14], [-1119.9, 1662.4, 7.2, 0.8, 1.2, 18]]) leafMound(m, [x, z, y], r, h, { looks: SCRUB, many: 600, size: 0.065, loose: 1.3, crown: 0.6, seed: n });
}

// The upper of the two stone sheds among the trees: the survey finds a flat roof 1.9 m over the ground where the map's shape gave a ridge 4 m up; a pale wall of rough stone in P1666 may be its own. Its door is judged.
function store(m) {
  const f = new Frame(-1128.4, 1615.7, 7.4, 3.8), [L, B, y] = [8.32, 4.38, 12.1], STONE = m.level > 2 ? of('rubble', 0x9c9282) : of('rubble', 0x958b7b);
  for (const [g, u0, u1, o, holes] of [[f, 0, L, 0], [f.back(0, 0), -L, 0, B], [f.across(0, 0, -1), -B, 0, 0, [{ u0: -2.7, u1: -1.8, y0: 10.35, y1: 11.95, style: 'door', leaf: 'plank', sill: false, deep: 0.15 }]], [f.across(L, 0, 1), 0, B, 0]]) m.wall(g, { u0, u1, o, y0: 9.6, top: [[u0, y], [u1, y]], look: STONE, holes });
  m.box(f, -0.1, L + 0.1, -B - 0.1, 0.1, y, y + 0.12, { ...of('concrete', 0x8b8d88), whole: true }, { under: true, back: true });
}

export const GUGH_HOUSES = { 883614113: built(ruin), 883614116: built(store), 234338247: built(upper), 234338249: built(lowerHouse, planted), 883614114: built(shed) };
