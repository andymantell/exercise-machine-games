// The west end of Pennlyon's row, near Porthcressa, Hugh Town (OpenStreetMap 992434019): white, its blue-grey slates hipped at the end, a wide dormer under a slated lid in front and another behind,
// a flat-roofed sun room along the front and a flat-roofed room at the back.
// P1431 has its front and end from the Garrison, P1121 the same from lower, P22 the dormer and sun room from the sea wall; the back is in the air photographs P24 and P1403. Their cameras were solved with
// the white house by the beach (porthcressabeach.js); this house stands in Pennlyon's own frame, whose ridge and eaves it shares.
// Not seen, so judged: the openings below the hedge, the end wall's far part, the rooms.
// u runs along the row's front from west to east (this house is at its minus end), o out to the garden; heights are above mean sea level.
import { PAINTS, gutter } from '../kit.js';
import { clippedHedge, plant } from '../garden.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import OWN from './own.gen.js';

const F = new Frame(237.17, -454.86, 0.98826, -0.15277), of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) });
const WHITE = of('render', 0xf1f1ee), UPVC = gloss(0xf3f4f3), SHEET = of('render', 0x8d9ba8), SEAM = of('render', 0x76848f), DARK = gloss(0x25282c, 'black'), SLATE = of('slate', 0x4d5258), IRON = gloss(0xb9bdbf, 'grey'), CLAY = of('concrete', 0xa8572c);
const A = -16.64, Z = -8.5, MID = -4.5, TOP = 10.27, EDGE = -0.94, LOW = 8.05, BACK = -9.34, TURN = -13.04, WALL = -1.15, END = -16.42, REAR = -9.1, FOOT = 4.3, FALL = (TOP - LOW) / (EDGE - MID), DOWN = (TOP - LOW) / (MID - BACK), HEAD = LOW - 0.07;
const light = (u0, u1, y0, y1, split = [], more) => ({ u0, u1, y0, y1, style: { split, ...more?.style }, make: 'casement', paint: UPVC, frame: 0.065, deep: 0.08, ajar: false, sill: false, ...more, ...(more?.style && { style: { split, ...more.style } }) });
const white = (m, f, wall, look = WHITE) => { if (m.level > 0) { m.wall(f, { ...wall, look }); return; } m.wall(f, { ...wall, holes: [], look }); for (const h of wall.holes ?? []) if (h.style) m.window(f, (wall.o ?? 0) + 0.02, h); };

function slope(m, a, b, topL, topR, seed, y0 = LOW + 0.02, y1 = TOP) { // one slope of slates from its eave, left to right from outside, to what is above it
  const p = F.at(...a, 0), q = F.at(...b, 0), L = Math.hypot(a[0] - b[0], a[1] - b[1]), g = new Frame(p[0], p[2], q[0] - p[0], q[2] - p[2]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], put = ([u, o]) => [(u - a[0]) * t[0] + (o - a[1]) * t[1], -(u - a[0]) * t[1] + (o - a[1]) * t[0]], [l, back] = put(topL), [r] = put(topR), run = Math.hypot(back, y1 - y0);
  if (m.level < 3) { const p4 = [[l, back, y1], [r, back, y1], [L, 0, y0], [0, 0, y0]]; m.flat(g, r - l < 1e-3 ? p4.slice(1) : p4, [0, y1 - y0, -back], { ...SLATE, whole: true }); return [g, L]; }
  slated(m, g, { left: (v) => l * (1 - v / run), right: (v) => r + (L - r) * (v / run), top: [back, y1], foot: [0, y0], thick: 0.014, wide: 0.27, gauge: 0.21, slate: [0x4d5157, 0x50555b, 0x4a4e54, 0x54575b], growth: [0x6a6658, 0x736c58, 0x625f55, 0x7a7158], grown: lichen({ ridge: 0.15, all: 0.03, seed }), seed }); return [g, L];
}

function dormer(m, { a, b, face, sill, lid, way, lights }) { // under a slated lid that falls from the ridge. way: 1 in front, -1 behind
  const g = way > 0 ? F : F.back(0, 0), [p, q] = way > 0 ? [a, b] : [-b, -a], o = way * face, fine = m.level > 1, near = m.level > 2, ridge = way * MID, slope2 = way > 0 ? FALL : DOWN, under = (v) => TOP - slope2 * (v - ridge), foot = under(o), from = ridge + 0.1, up = TOP + 0.06, w = light(p + 0.1, q - 0.1, sill, lid - 0.07, lights, { deep: 0.04 });
  white(m, g, { u0: p, u1: q, o, y0: foot - 0.1, top: [[p, lid], [q, lid]], holes: [w] }, UPVC); if (fine) m.box(g, p - 0.02, q + 0.02, o, o + 0.06, sill - 0.09, sill - 0.03, UPVC, { under: true });
  for (const [u, s] of [[p, -1], [q, 1]]) { m.flat(g, [[u, o, foot - 0.1], [u, o, lid], [u, from, up - 0.05], [u, from, under(from) - 0.1]], [s, 0, 0], SLATE); if (m.level > 0) { const e = o + 0.16, y = lid + 0.02 - (0.16 * (up - lid)) / (o - from); m.flat(g, [[u + s * 0.1, e, y - 0.12], [u + s * 0.1, e, y + 0.06], [u + s * 0.1, from, up + 0.04], [u + s * 0.1, from, up - 0.14]], [s, 0, 0], UPVC); m.flat(g, [[u, e, y - 0.1], [u + s * 0.1, e, y - 0.1], [u + s * 0.1, from, up - 0.12], [u, from, up - 0.12]], [0, 0, -1], UPVC); } }
  const e = o + 0.17, y = lid + 0.05 - (0.17 * (up - lid)) / (o - from); slated(m, g, { left: () => p - 0.1, right: () => q + 0.1, top: [from, up + 0.02], foot: [e, y], thick: 0.014, wide: 0.27, gauge: 0.21, slate: [0x484c52, 0x4b4f55, 0x454950, 0x4f5257], growth: [0x6a6658, 0x736c58, 0x625f55, 0x7a7158], grown: lichen({ ridge: 0.1, all: 0.02 }), seed: 31 + way });
  m.box(g, p - 0.1, q + 0.1, e - 0.03, e, y - 0.11, y + 0.01, UPVC, { under: true }); if (near) gutter(m, g, p - 0.1, q + 0.1, e, y, DARK);
}

function house(mesh, level, _, Maker) {
  const m = new Maker(mesh, level), f = F, fine = m.level > 1, near = m.level > 2, B = f.back(0, 0), W = f.across(END, 0, -1), flat = (a, b, y) => [[a, y], [b, y]];
  // the main walls
  const pane = light(-14.95, -14.3, 6.45, 7.42, [], { style: { vent: [0.66] } }), small = light(-15.6, -15.0, 6.0, 6.95); white(m, f, { u0: END, u1: Z, o: WALL, y0: FOOT, top: flat(END, Z, HEAD), holes: [pane, small] });
  white(m, W, { u0: REAR, u1: WALL, y0: FOOT, top: flat(REAR, WALL, HEAD), holes: [light(-6.2, -5.1, 6.2, 7.3, [0.5])] }); white(m, B, { u0: -Z, u1: -END, o: -REAR, y0: FOOT, top: flat(-Z, -END, HEAD) });
  // the roof, hipped at the end
  const slopes = [slope(m, [A, EDGE], [Z, EDGE], [TURN, MID], [Z, MID], 3), slope(m, [Z, BACK], [A, BACK], [Z, MID], [TURN, MID], 7), slope(m, [A, BACK], [A, EDGE], [TURN, MID], [TURN, MID], 11)];
  for (const [g, L] of slopes) { m.flat(g, [[0, 0, LOW - 0.12], [L, 0, LOW - 0.12], [L, 0, LOW + 0.04], [0, 0, LOW + 0.04]], [0, 1, 0], UPVC); m.flat(g, [[0, 0, LOW - 0.11], [L, 0, LOW - 0.11], [L, -0.3, LOW - 0.11], [0, -0.3, LOW - 0.11]], [0, 0, -1], UPVC); if (near) gutter(m, g, 0, L, 0.01, LOW, DARK); }
  if (fine) { const bar = (a, b, ya, yb) => m.mesh.bar(f.at(...a, ya), f.at(...b, yb), 0.07, of('concrete', 0x5b5e61), near ? 9 : 5); bar([TURN, MID], [Z, MID], TOP + 0.03, TOP + 0.03); bar([TURN, MID], [A, EDGE], TOP + 0.02, LOW + 0.05); bar([TURN, MID], [A, BACK], TOP + 0.02, LOW + 0.05); }
  if (m.level > 0) for (const [u, s] of [[Z, 1]]) m.flat(f, [[u, EDGE, LOW - 0.1], [u, MID, TOP - 0.1], [u, BACK, LOW - 0.1]], [s, 0, 0], WHITE);
  dormer(m, { a: -13.28, b: -9.2, face: -1.82, sill: 8.86, lid: 9.86, way: 1, lights: [0.15, 0.37, 0.72] }); dormer(m, { a: -12.9, b: -9.5, face: -7.2, sill: 9.1, lid: 9.86, way: -1, lights: [1 / 3, 2 / 3] });
  // the stack it shares with the house next door, rendered, with two clay pots
  m.box(f, -8.85, -8.2, -5.05, -3.95, 9.5, 11.25, of('render', 0xa08d72), { back: true }); if (m.level > 0) { m.box(f, -8.9, -8.15, -5.1, -3.9, 11.13, 11.27, of('concrete', 0x94866f), { back: true, under: true }); for (const [o, h] of [[-4.2, 0.42], [-4.75, 0.34]]) { const [x, , z] = f.at(-8.52, o, 0); m.mesh.lathe({ x, z, sides: near ? 14 : 6, rings: [[0.13, 11.25], [0.115, 11.25 + h * 0.75], [0.14, 11.25 + h * 0.8], [0.14, 11.25 + h], [0.1, 11.25 + h], [0.001, 11.2 + h]], ...CLAY }); } }

  // the sun room: white frames under a flat roof of blue-grey sheet
  const [a, b, o, t] = [-14.12, -8.66, 2.85, 7.5], side = f.across(a, 0, -1), east = f.across(b, 0, 1), low = 6.2, rail = 5.95;
  white(m, side, { u0: WALL, u1: o, y0: FOOT, top: flat(WALL, o, t), holes: [{ u0: -0.5, u1: 0.05, y0: 5.15, y1: 7.15, style: 'door', leaf: 'half', paint: UPVC, frame: UPVC, step: false, sill: false, deep: 0.06 }, light(0.25, 2.2, 5.2, 7.25, [0.5], { deep: 0.05 })] });
  const fronts = [[-13.85, -13.3], [-13.05, -12.5], [-12.3, -11.45], [-11.15, -10.65], [-10.4, -9.85], [-9.55, -8.95]].map(([p, q], i) => light(p, q, i === 2 ? 5.15 : rail, 7.3, [], { deep: 0.05 })); white(m, f, { u0: a, u1: b, o, y0: FOOT, top: flat(a, b, t), holes: fronts }); if (fine) m.box(f, a, b, o, o + 0.05, rail - 0.07, rail - 0.01, UPVC, { under: true });
  white(m, east, { u0: -o, u1: -WALL, y0: FOOT, top: flat(-o, -WALL, t), holes: [light(-2.6, -1.3, low, 7.3, [0.5], { deep: 0.05 })] });
  const sheet = (p, q, n0, n1, y0, y1, along) => { m.flat(f, [[p, n0, y0], [q, n0, y0], [q, n1, y1], [p, n1, y1]], [0, 0, 1], SHEET); if (fine) for (let u = p + 0.45; u < q - 0.1; u += 0.62) m.mesh.bar(f.at(u, n0, y0 + 0.012), f.at(u, n1, y1 + 0.012), 0.022, SEAM, 4); for (const [e, g, r0, r1] of [[Math.max(n0, n1), f, p, q], [-Math.min(n0, n1), B, -q, -p]]) if (along !== g) m.box(g, r0, r1, e - 0.05, e, (g === f ? (n0 > n1 ? y0 : y1) : n0 > n1 ? y1 : y0) - 0.17, (g === f ? (n0 > n1 ? y0 : y1) : n0 > n1 ? y1 : y0) + 0.03, UPVC, { under: true }); for (const [u, s] of [[p, -1], [q, 1]]) m.flat(f, [[u, n0, y0 - 0.17], [u, n1, y1 - 0.17], [u, n1, y1 + 0.03], [u, n0, y0 + 0.03]], [s, 0, 0], UPVC); };
  sheet(a - 0.14, b + 0.12, o + 0.16, EDGE + 0.1, t + 0.06, t + 0.24, B);
  // the room behind, under the same sheet
  { const [p, q, e, h] = [-16.0, -10.14, -12.8, 7.42]; white(m, B, { u0: -q, u1: -p, o: -e, y0: FOOT, top: flat(-q, -p, h), holes: [light(-q + 0.6, -q + 1.9, 6.0, 7.05, [0.5]), light(-p - 1.5, -p - 0.5, 6.0, 7.05)] }); white(m, f.across(q, 0, 1), { u0: -REAR, u1: -e, y0: FOOT, top: flat(-REAR, -e, h), holes: [light(9.7, 10.6, 5.9, 6.95)] }); white(m, f.across(p, 0, -1), { u0: e, u1: REAR, y0: FOOT, top: flat(e, REAR, h) }); sheet(p - 0.12, q + 0.14, BACK + 0.25, e - 0.14, h + 0.26, h + 0.08, f); }

  // the garden: clipped hedges, the turning clothes line in the plot beyond
  const hedge = (line, high, wide, y = 5.0) => clippedHedge(m.mesh, line.map(([u, v]) => { const [x, , z] = f.at(u, v, 0); return [x, z, y]; }), { high, wide, tint: [0x4c692b, 0x3e5a25, 0x5f7c33, 0x33491f], coat: near ? 1.2 : 0.22 }, m.level);
  if (m.level > 0) hedge([[-17.75, -8.5], [-17.6, -2], [-17.4, 4.6]], 1.75, 1.2); if (m.level > 0) hedge([[-17.0, 5.0], [-13, 5.3], [-9.2, 5.1]], 1.15, 1.0);
  if (!fine) return; const bar = (p, q, r, look = IRON) => m.mesh.bar(f.at(...p), f.at(...q), r, look, 5), c = [-19.3, 3.3], y0 = 5.0, y1 = 6.95;
  bar([...c, y0], [...c, y1], 0.024); const tip = (i, s) => { const k = 0.5 + (i * Math.PI) / 2; return [c[0] + Math.cos(k) * s, c[1] + Math.sin(k) * s, y1 - 0.42 + s * 0.33]; }; for (let i = 0; i < 4; i++) { bar(tip(i, 0.03), tip(i, 1.55), 0.013); if (near) for (const s of [0.6, 0.9, 1.2, 1.5]) bar(tip(i, s), tip(i + 1, s), 0.003); }
  plant(m.mesh, OWN.gardens.pennlyonwest ?? [], m.level);
}
export const PENNLYON_WEST = { 992434019: house };
