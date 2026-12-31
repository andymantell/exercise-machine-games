// Smugglers Ride, Hugh Town (P1410 from the street; its right-hand corner in P1420 and P1125; P187, P1379 and P445 from the sea). Solved with 6 Harbour Lights next door, which stands 0.6 m further back.
// To the street two storeys of rough brown granite over a cellar, two ledges of dressed stone, and a mansard hung with big dark slates under a flat roof, its two dormers sharing one raised lid;
// a stone porch over the road with a pale blue door in its side. To the beach a lower wing: piers of stone, slates between the windows, a flat roof, and the mansard's back rising behind it.
// Not seen, so judged: how steep the steps are that climb to the porch door behind their wall, the wall by the alley on the left, the back beside the wing, how far the opening under the wing's east side runs in, and the wing's exact place (the photographs from the sea want it up to a metre further from Harbour Lights than the map and the laser survey allow; it stands between), the rooms.
// u runs along the front from left to right as seen from the street, o out from it to the street (so the sea is at -13.2); heights are above mean sea level.
import { plant } from '../garden.js';
import { PAINTS, ashlar, block, chance, cobble, gutter, pipe } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { lettering } from './lettering.js';

const F = new Frame(292.5117, -570.1356, 0.961948, 0.273234);
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) });
const PAINT = gloss(0xf4f4f2), BLUE = gloss(0x364a5e, 'grey'), PLATE = gloss(0x1d1f22, 'black'), IRON = gloss(0x24262a, 'black'), LAMP = gloss(0x555a5a, 'grey'), GREY = gloss(0x8d9296, 'grey');
const STONES = [0x6f675a, 0x7a7060, 0x655e54, 0x867b68, 0x6c6152, 0x5f5a52, 0x7c6950, 0x746d60, 0x7a7568].map(lin), RUBBLE = of('rubble', 0x7b7263), MORTAR = of('concrete', 0x5f594e), DRESSED = [0x787061, 0x837a69, 0x6f675a].map((c) => of('concrete', c));
const PIERS = [0x74675c, 0x7e7165, 0x695e56, 0x85786b, 0x715f57, 0x79736b].map(lin), PIER = of('rubble', 0x786c60), DARK = of('render', 0x17191b), HUNG = of('concrete', 0x453d3a), MOSSY = of('slate', 0x57513b), PANEL = of('slate', 0x3c4044), SLATE = of('slate', 0x4a4a4c), FLAT = of('concrete', 0x5d5e5c), STEP = of('concrete', 0x8f897d), SILL = of('slate', 0x3b3c3e);
const FOOT = 3.0, W = 10.6, D = 7.3, WALL = 11.44, TOP = 13.14, LEAN = 0.4, SEA = 13.2, E1 = 0.3, E2 = 7.0, WING = 10.62, P = 1.2, LAND = 5.15;
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: PAINT, frame: 0.085, deep: 0.1, ajar: false, sill: false, ...more });
const masonry = { tones: STONES, look: RUBBLE, mortar: MORTAR, high: [0.13, 0.34], long: [0.18, 0.78], joint: 0.009, rag: 0.055, vary: 0.36, swell: 0.025 };

// One side of the mansard: slates half a metre long in courses of a quarter, leaning in, mitred with the next side at both ends.
function hung(m, g, u0, u1, y0, o0, look, ends = [1, 1]) {
  const slope = LEAN / (TOP - WALL), at = (y) => o0 - (y - y0) * slope, a = (y) => u0 - at(y) * ends[0], b = (y) => u1 + at(y) * ends[1];
  if (m.level < 3) { m.flat(g, [[a(y0), at(y0), y0], [b(y0), at(y0), y0], [b(TOP), at(TOP), TOP], [a(TOP), at(TOP), TOP]], [0, 1, 0.2], look); return; }
  m.flat(g, [[a(y0), at(y0) - 0.01, y0], [b(y0), at(y0) - 0.01, y0], [b(TOP), at(TOP) - 0.01, TOP], [a(TOP), at(TOP) - 0.01, TOP]], [0, 1, 0.2], { ...look, color: look.color.map((v) => v * 0.4) }); // what shows between them
  const n = Math.round((TOP - y0) / 0.245), h = (TOP - y0) / n;
  for (let i = 0; i < n; i++) {
    const y = y0 + i * h, z = y + h, lip = 0.016, p = at(y) + lip, q = at(z) + 0.002, l = a(y), r = b(y); m.flat(g, [[l, at(y) - 0.01, y], [r, at(y) - 0.01, y], [r, p, y], [l, p, y]], [0, 0, -1], DARK);
    for (let u = l - (i % 2) * 0.25, k = 0; u < r - 0.01; u += 0.5, k++) {
      const c = Math.max(l, u + 0.003), d = Math.min(r, u + 0.497), t = 0.86 + 0.28 * chance(i * 13.1 + k * 3.7 + u0), tint = { ...look, color: look.color.map((v) => v * t) }; if (d - c < 0.02) continue;
      m.flat(g, [[c, p, y], [d, p, y], [Math.min(d, b(z)), q, z], [Math.max(c, a(z)), q, z]], [0, 1, 0.2], tint);
    }
  }
}

function street(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more }), bar = (a, b, r, look, n = 6) => m.mesh.bar(f.at(...a), f.at(...b), r, look, n);
  const upper = [[2.15, 3.01], [4.62, 5.48], [7.09, 8.03]].map(([a, b]) => sash(a, b, 8.36, 9.7)), low = sash(7.14, 8.07, 5.81, 7.22), side = sash(2.12, 2.92, 5.95, 7.3), hatch = { u0: 7.52, u1: 8.4, y0: 3.8, y1: 4.68, style: null, sill: false, deep: 0.35 };
  low.style = { ...low.style, net: 'full' };
  ashlar(m, f, { u0: 0, u1: W, y0: FOOT, top: [[0, WALL], [W, WALL]], holes: [...upper, low, side, hatch] }, { ...masonry, seed: 11 });
  m.flat(f, [[7.52, -0.35, 3.8], [8.4, -0.35, 3.8], [8.4, -0.35, 4.68], [7.52, -0.35, 4.68]], [0, 1, 0], of('boards', 0x3d3f40));
  const right = f.across(W, 0, 1), left = f.across(0, 0, -1);
  // its two ends, and the back on both sides of the wing
  ashlar(m, right, { u0: 0, u1: fine ? 0.75 : D, y0: FOOT, top: [[0, WALL], [fine ? 0.75 : D, WALL]] }, { ...masonry, seed: 12 }); if (fine) m.wall(right, { u0: 0.75, u1: D, y0: FOOT, top: [[0.75, WALL], [D, WALL]], look: RUBBLE });
  ashlar(m, left, { u0: -D, u1: 0, y0: FOOT, top: [[-D, WALL], [0, WALL]] }, { ...masonry, high: [0.2, 0.4], long: [0.3, 0.9], seed: 13 });
  const rear = f.back(0, 0); m.wall(rear, { u0: -W, u1: 0, o: D, y0: FOOT, top: [[-W, WALL], [0, WALL]], look: PIER });
  // two ledges of dressed stone round it: a deep one over the upper windows, a thin one under the slates; two holes left by the builders' scaffold
  const ledge = (g, a, b, y, z, out, seed) => { if (!fine) { m.box(g, a, b, 0, out, y, z, DRESSED[0], { under: true }); return; } for (let u = a, i = 0; u < b - 0.01; i++) { let v = u + 0.7 + 0.7 * chance(seed + i * 2.3); if (b - v < 0.5) v = b; block(m, g, u + 0.003, v - 0.003, -0.02, out, y, z, DRESSED[Math.floor(chance(seed * 3 + i) * 3)], { c: 0.012, back: false }); u = v; } };
  if (some) { ledge(f, -0.06, W + 0.06, 10.41, 10.72, 0.06, 3); ledge(right, -0.06, D, 10.41, 10.72, 0.06, 5); ledge(f, -0.1, W + 0.1, 11.32, WALL, 0.1, 7); ledge(right, -0.1, D, 11.32, WALL, 0.1, 9); ledge(left, -D, 0.1, 11.32, WALL, 0.1, 4); }
  if (fine) for (const u of [2.8, 6.95]) box(u, u + 0.22, 0.03, 0.064, 10.4, 10.58, DARK);
  if (some) for (const { u0, u1, y0 } of [...upper, low, side]) box(u0 - 0.09, u1 + 0.09, -0.08, 0.07, y0 - 0.06, y0, SILL);
  // the mansard and its flat roof, a white board and gutter all round
  hung(m, f, 0, W, WALL, 0.12, HUNG); hung(m, right, 0, D, WALL, 0.12, HUNG); hung(m, left, -D, 0, WALL, 0.12, HUNG);
  const T = TOP + 0.17, e = LEAN - 0.12 - 0.07; box(e, W - e, -D + e, -e, TOP - 0.03, T, PAINT, { back: true }); if (fine) { box(e - 0.06, W - e + 0.06, -e, -e + 0.07, TOP + 0.07, T + 0.015, PAINT); m.box(right, e, D - e, -e, -e + 0.07, TOP + 0.07, T + 0.015, PAINT, { under: true }); m.box(left, -D + e, -e, -e, -e + 0.07, TOP + 0.07, T + 0.015, PAINT, { under: true }); }
  m.flat(f, [[e + 0.1, -D + e + 0.1, T + 0.004], [W - e - 0.1, -D + e + 0.1, T + 0.004], [W - e - 0.1, -e - 0.1, T + 0.004], [e + 0.1, -e - 0.1, T + 0.004]], [0, 0, 1], FLAT);
  // two dormers flush with the foot of the slates, one lid over both
  const DORMERS = [[1.32, 4.32, { split: [0.34, 0.66] }], [5.3, 7.66, { split: [0.37, 0.7], vent: [0.7, 0, 0] }]], O = 0.13;
  for (const [a, b, style] of DORMERS) {
    m.wall(f, { u0: a, u1: b, o: O, y0: 11.5, top: [[a, TOP], [b, TOP]], look: HUNG, holes: [{ u0: a + 0.02, u1: b - 0.02, y0: 11.62, y1: 12.76, style, make: 'casement', paint: PAINT, frame: 0.1, deep: 0.03, ajar: a < 2, sill: false }] });
    for (const [s, u] of [[-1, a], [1, b]]) m.flat(f, [[u, O, 11.5], [u, -0.35, 11.5], [u, -0.35, TOP], [u, O, TOP]], [s, 0, 0], HUNG);
    if (some) box(a - 0.03, b + 0.03, O - 0.02, O + 0.08, 11.55, 11.62, PAINT); if (fine) { box(a - 0.05, b + 0.05, 0.05, O + 0.03, 11.45, 11.55, GREY); for (const y of [12.9, 13.05]) box(a, b, O, O + 0.014, y, y + 0.012, HUNG); for (const u of [a, b]) box(u - 0.015, u + 0.015, O - 0.02, O + 0.02, 12.76, TOP, PAINT); }
  }
  box(0.98, 7.72, -1.6, O + 0.12, TOP - 0.02, TOP + 0.2, PAINT, { back: true }); if (fine) box(0.95, 7.75, O + 0.12, O + 0.18, TOP + 0.1, TOP + 0.22, PAINT); m.flat(f, [[1.02, -1.55, TOP + 0.225], [7.68, -1.55, TOP + 0.225], [7.68, O + 0.08, TOP + 0.225], [1.02, O + 0.08, TOP + 0.225]], [0, 0, 1], FLAT);
  // the slate with its name, the street lamp on its arm, an old bracket for wires, the wires
  if (some) box(9.75, W - 0.02, 0.01, 0.075, 7.5, 7.72, PLATE); lettering(m, f, 'smugglers ride', { mid: 10.165, o: 0.078, y: 7.565, high: 0.09, wide: 0.72, look: PAINT });
  if (some) { block(m, f, -0.12, 0.12, -0.2, 0.2, -0.05, 0.06, LAMP, { c: 0.03, back: true, way: ([u, o, h]) => [9.82 + u * (o > 0 ? 1 : 0.72), 0.62 + o * 0.95 + h * 0.3, 9.42 + h - o * 0.42] }); bar([9.86, 0.03, 8.9], [9.86, 0.1, 9.12], 0.024, IRON); bar([9.86, 0.1, 9.12], [9.83, 0.42, 9.44], 0.024, IRON); box(9.82, 9.9, 0, 0.05, 8.78, 9.0, IRON); }
  if (near) {
    block(m, f, -0.09, 0.09, -0.13, 0.13, -0.01, 0.01, gloss(0x9a9c98, 'grey'), { c: 0.004, back: true, way: ([u, o, h]) => [9.82 + u, 0.62 + o + 0.02, 9.36 + h - o * 0.42] });
    for (const y of [9.35, 9.75]) { bar([10.2, 0.04, y], [10.56, 0.07, y + 0.02], 0.014, GREY); box(10.17, 10.22, 0.01, 0.05, y - 0.04, y + 0.04, GREY); } bar([10.55, 0.09, 9.2], [10.55, 0.09, 9.98], 0.022, GREY); for (const y of [9.3, 9.55, 9.85]) bar([10.55, 0.09, y], [10.55, 0.15, y], 0.026, PAINT, 8);
    const line = (pts, r = 0.006) => { for (let i = 1; i < pts.length; i++) bar(pts[i - 1], pts[i], r, IRON, 5); }; line([[9.88, 0.05, 8.86], [9.98, 0.05, 8.96], [10.3, 0.04, 9.0], [10.63, 0.03, 8.9]]); line([[9.9, 0.05, 8.84], [10.2, 0.04, 8.62], [10.63, 0.03, 8.55], [10.64, -0.3, 8.5]]); m.box(right, 0.3, 0.42, 0, 0.07, 8.45, 8.8, PAINT, { under: true }); line([[10.63, -0.36, 8.45], [10.63, -0.36, 5.2]], 0.012);
  }
}

// The porch over the road, the steps up to its door behind a wall that falls to a boulder from the beach, and the way down to the cellar.
function porch(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, A = 3.85, B = 6.22, END = 7.6, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more });
  const east = f.across(B, 0, 1), west = f.across(A, 0, -1), glass = { u0: 4.35, u1: 5.42, y0: 5.84, y1: 7.14, style: { split: [], grid: [5, 4] }, make: 'casement', paint: PAINT, frame: 0.07, deep: 0.08, ajar: false, sill: false };
  ashlar(m, f, { u0: A, u1: END, o: P, y0: FOOT, top: [[A, 7.16], [B, 7.16], [B + 0.001, 5.74], [END, 5.44]], holes: [glass] }, { ...masonry, seed: 21 });
  ashlar(m, west, { u0: -P, u1: 0, y0: FOOT, top: [[-P, 7.16], [0, 7.16]] }, { ...masonry, seed: 22 });
  ashlar(m, east, { u0: -P, u1: 0, y0: LAND, top: [[-P, 7.16], [0, 7.16]], holes: [{ u0: -0.93, u1: -0.08, y0: LAND, y1: 7.12, style: 'door', leaf: 'farm', panes: [2, 4], paint: BLUE, sill: false, deep: 0.08, step: false }] }, { ...masonry, seed: 23 });
  if (some) { box(4.26, 5.5, P - 0.08, P + 0.07, 5.77, 5.84, SILL); }
  if (near) box(5.56, 5.66, P + 0.015, P + 0.05, 6.32, 6.46, PAINT);
  // the parapet's inner side and top, the steps behind it
  const top = (u) => 5.74 - ((u - B) * 0.3) / (END - B), T = 0.26; m.flat(f, [[B, P - T, FOOT], [END, P - T, FOOT], [END, P - T, top(END)], [B, P - T, top(B)]], [0, -1, 0], RUBBLE);
  if (fine) for (let i = 0; i < 4; i++) { const a = B + i * 0.345, b = a + 0.34; block(m, f, a, b, P - T - 0.02, P + 0.04, -0.09, 0.02 + 0.03 * chance(i * 3.1), DRESSED[i % 3], { c: 0.03, back: true, way: ([u, o, h]) => [u, o, top(u) + h] }); } else m.flat(f, [[B, P, top(B)], [END, P, top(END)], [END, P - T, top(END)], [B, P - T, top(B)]], [0, 0, 1], RUBBLE);
  for (let i = 0, n = 6, w = (END - 0.4 - B) / n; i < n; i++) box(B, B + w * (n - i), 0, P - T, FOOT, 3.86 + ((LAND - 3.86) * (i + 1)) / n, STEP);
  const end = f.across(END, 0, 1); m.wall(end, { u0: -P, u1: -P + T, y0: FOOT, top: [[-P, top(END)], [-P + T, top(END)]], look: RUBBLE });
  if (fine) cobble(m, f, END - 0.13, P - 0.12, top(END) + 0.16, [0.36, 0.33, 0.4], 0.4, 5, of('concrete', 0x8b8676)); else if (some) box(END - 0.28, END, P - 0.26, P, top(END), top(END) + 0.33, DRESSED[1], { back: true });
  // one slope of slates against the house, a white board before it and a white cheek over the door
  const Z = [[3.42, 0.02, 7.84], [6.42, 0.02, 7.84], [6.42, P + 0.12, 7.32], [3.62, P + 0.12, 7.32]]; m.flat(f, Z, [0, 0.4, 1], SLATE); m.flat(f, [Z[3], Z[0], [3.62, 0.02, 7.2], [3.62, P + 0.12, 7.2]], [-1, 0, 0], PAINT); m.flat(f, [[3.62, 0, 7.16], [6.32, 0, 7.16], [6.32, P + 0.1, 7.16], [3.62, P + 0.1, 7.16]], [0, 0, -1], PAINT);
  if (near) for (let i = 1; i < 6; i++) { const t = i / 6, o = 0.02 + (P + 0.1) * t, y = 7.84 - 0.52 * t; box(3.42 + 0.2 * t, 6.42, o - 0.01, o + 0.012, y - 0.01, y + 0.012, SLATE); }
  box(3.66, 6.34, P + 0.06, P + 0.1, 7.14, 7.31, PAINT); m.flat(f, [[6.34, 0, 7.14], [6.34, P + 0.1, 7.14], [6.34, P + 0.1, 7.31], [6.34, 0, 7.82]], [1, 0, 0], PAINT);
  if (fine) { box(3.42, 6.42, 0, 0.06, 7.82, 7.9, GREY); m.flat(f, [[6.42, 0.02, 7.8], [6.42, P + 0.12, 7.28], [6.42, P + 0.12, 7.325], [6.42, 0.02, 7.845]], [1, 0, 0], SLATE); m.flat(f, [[3.62, P + 0.12, 7.285], [6.42, P + 0.12, 7.285], [6.42, P + 0.12, 7.325], [3.62, P + 0.12, 7.325]], [0, 1, 0], SLATE); }
  // the low bed on its left, held by a stone wall
  if (some) { ashlar(m, f, { u0: 2.75, u1: A, o: 0.85, y0: FOOT, top: [[2.75, 4.75], [A, 5.0]] }, { ...masonry, seed: 25 }); m.wall(f.across(2.75, 0, -1), { u0: -0.85, u1: 0, y0: FOOT, top: [[-0.85, 4.75], [0, 4.75]], look: RUBBLE }); m.flat(f, [[2.75, 0, 4.72], [A, 0, 4.97], [A, 0.85, 4.97], [2.75, 0.85, 4.72]], [0, 0, 1], of('concrete', 0x43372b)); }
  // the floor of the way to the cellar, the wall that holds the flower bed beside it, a tall rough post at its corner, a thin timber one
  box(END, 8.86, 0, 1.6, FOOT, 3.86, STEP); const bank = f.across(8.86, 0, -1); ashlar(m, bank, { u0: -1.62, u1: 0, y0: FOOT, top: [[-1.62, 4.85], [0, 5.1]] }, { ...masonry, high: [0.24, 0.42], seed: 26 });
  if (fine) { block(m, f, 8.84, 9.16, 1.36, 1.66, 4.35, 5.24, DRESSED[1], { c: 0.05, back: true }); box(8.76, 8.83, 1.42, 1.48, 3.8, 4.95, of('boards', 0x85796a), { back: true }); }
}

// The wing to the beach.
function beach(m) {
  const rear = F.back(0, 0), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, east = F.across(E2, 0, 1), west = F.across(E1, 0, -1), a0 = -E2, b0 = -E1, stones = { tones: PIERS, look: PIER, mortar: of('concrete', 0x50483f), high: [0.1, 0.24], long: [0.13, 0.46], joint: 0.008, rag: 0.045, vary: 0.34 };
  const vent = (u0, u1, y0, y1, style, more) => ({ u0, u1, y0, y1, style, make: 'casement', paint: PAINT, frame: 0.075, deep: 0.08, ajar: false, sill: false, ...more });
  const bays = [[-6.0, -4.78], [-3.42, -1.48]], tall = bays.map(([a, b]) => ({ u0: a, u1: b, y0: 6.28, y1: WING - 0.02, style: null, deep: 0.12, sill: false })), cellar = [vent(-5.9, -4.8, 3.97, 5.2, { split: [], vent: [0] }), vent(-3.38, -2.7, 4.35, 5.2, 'one')];
  ashlar(m, rear, { u0: a0, u1: b0, o: SEA, y0: FOOT - 0.4, top: [[a0, WING], [b0, WING]], holes: [...tall, ...cellar] }, { ...stones, seed: 31 });
  m.wall(west, { u0: -SEA, u1: -D, y0: FOOT - 0.4, top: [[-SEA, WING], [-D, WING]], look: PIER });
  // its side to Harbour Lights: slates, two windows, and an opening on to the yard
  const open = { u0: SEA - 4.3, u1: SEA - 0.4, y0: 3.3, y1: 5.7, style: null, deep: 1.4, sill: false }, side = [[8.7, 9.65], [6.2, 7.25]].map(([a, b]) => vent(SEA - 2.65, SEA - 1.45, a, b, 'one'));
  m.wall(east, { u0: D, u1: SEA, y0: FOOT - 0.4, top: [[D, WING], [SEA, WING]], look: PANEL, holes: [open, ...side] }); m.flat(east, [[open.u0, -1.4, 3.3], [open.u1, -1.4, 3.3], [open.u1, -1.4, 5.7], [open.u0, -1.4, 5.7]], [0, 1, 0], DARK);
  if (near) for (let h = 5.9; h < WING - 0.1; h += 0.2) { const cut = side.some((s) => s.y0 < h + 0.02 && s.y1 > h); for (const [a, b] of cut ? [[D, SEA - 2.65], [SEA - 1.45, SEA - 0.55]] : [[D, SEA - 0.55]]) m.box(east, a, b, 0, 0.012, h, h + 0.014, PANEL, { under: true }); }
  ashlar(m, east, { u0: SEA - 0.55, u1: SEA, o: 0.03, y0: 5.7, top: [[SEA - 0.55, WING - 0.1], [SEA, WING - 0.1]] }, { ...stones, seed: 33 }); m.wall(east, { u0: SEA - 0.4, u1: SEA, o: 0.02, y0: FOOT - 0.4, top: [[SEA - 0.4, 5.72], [SEA, 5.72]], look: PIER });
  const o = SEA - 0.12, rows = [[[6.3, 7.5, { split: [], vent: [0.76] }], [8.95, 10.12, { split: [] }]], [[6.42, 7.72, { split: [0.36], vent: [0.72, 0] }], [9.0, 10.2, { split: [0.36], vent: [0.72, 0] }]]];
  bays.forEach(([a, b], i) => {
    let y = 6.28; for (const [y0, y1, style] of rows[i]) {
      if (y0 - y > 0.03) { m.flat(rear, [[a, o, y], [b, o, y], [b, o, y0], [a, o, y0]], [0, 1, 0], i ? PANEL : HUNG); if (near) for (let h = y + 0.17; h < y0 - 0.12; h += 0.17) m.box(rear, a, b, o, o + 0.012, h, h + 0.014, i ? PANEL : HUNG, { under: true }); }
      m.window(rear, o, { u0: a, u1: b, y0, y1, style, make: 'casement', paint: PAINT, frame: 0.08, ajar: i === 1 && y0 > 8 }); if (some) m.box(rear, a, b, o, o + 0.08, y0 - 0.07, y0, PAINT, { under: true }); y = y1;
    }
    m.flat(rear, [[a, o, y], [b, o, y], [b, o, WING], [a, o, WING]], [0, 1, 0], PANEL); if (some) m.box(rear, a - 0.06, b + 0.06, SEA - 0.1, SEA + 0.09, 6.2, 6.28, DRESSED[2], { under: true });
  });
  if (some) { m.box(rear, a0, b0, SEA, SEA + 0.07, 5.46, 5.58, DRESSED[2], { under: true }); for (const w of cellar) m.box(rear, w.u0 - 0.05, w.u1 + 0.05, SEA - 0.05, SEA + 0.07, w.y0 - 0.07, w.y0, PAINT, { under: true }); }
  // its flat roof and white gutter; the pipes
  m.flat(F, [[E1, -SEA - 0.05, WING + 0.03], [E2, -SEA - 0.05, WING + 0.03], [E2, -D, WING + 0.03], [E1, -D, WING + 0.03]], [0, 0, 1], FLAT); if (some) { m.box(rear, a0 - 0.05, b0, SEA, SEA + 0.05, WING - 0.16, WING + 0.1, PAINT, { under: true, back: true }); m.box(east, D, SEA + 0.05, 0, 0.05, WING - 0.16, WING + 0.1, PAINT, { under: true, back: true }); }
  if (near) { gutter(m, rear, a0 - 0.05, b0, SEA + 0.05, WING + 0.05, PAINT); pipe(m, rear, a0 + 0.06, SEA, 3.4, WING - 0.02, PAINT, SEA + 0.05); } else if (fine) m.pipe(rear, a0 + 0.06, SEA, 3.4, WING - 0.1, PAINT);
  // behind it the mansard's back, green with moss, and its one flat-lidded dormer
  const k = LEAN / (TOP - WALL), g = F.back(0, -D), foot = 0.12 + (WALL - WING - 0.02) * k; hung(m, g, -W, 0, WING + 0.02, foot, MOSSY, [1, 1]);
  for (const [s, u] of [[-1, -W], [1, 0]]) m.flat(g, [[u, 0, WING], [u + s * foot, foot, WING + 0.02], [u + s * 0.12, 0.12, WALL], [u, 0, WALL]], [s, 0, 0], HUNG); m.box(g, -W + 0.21, -0.21, -0.25, -0.12, TOP - 0.03, TOP + 0.17, PAINT, { under: true }); if (some) for (const u of [-W, 0]) m.mesh.bar(g.at(u + (u ? -foot : foot), foot, WING + 0.05), g.at(u + (u ? 0.28 : -0.28), -0.28, TOP), 0.045, PAINT, near ? 8 : 4);
  const [a, b] = [-6.75, -4.2]; m.wall(g, { u0: a, u1: b, o: foot, y0: WING + 0.03, top: [[a, TOP], [b, TOP]], look: MOSSY, holes: [vent(a + 0.05, b - 0.05, 11.4, 12.75, { split: [0.3], vent: [0.72, 0] }, { deep: 0.04 })] }); for (const [s, u] of [[-1, a], [1, b]]) m.flat(g, [[u, foot, WING], [u, -0.3, WING], [u, -0.3, TOP], [u, foot, TOP]], [s, 0, 0], HUNG);
  m.box(g, a - 0.2, b + 0.2, -0.3, foot + 0.1, TOP - 0.02, TOP + 0.18, PAINT, { under: true }); if (some) m.box(g, a, b, foot, foot + 0.07, 11.33, 11.4, PAINT, { under: true });
  if (near) { const l = [[-7.3, -0.2, TOP], [-7.05, foot * 0.4, 12.7], [-7.05, foot + 0.05, 11.2], [-6.4, foot + 0.1, 10.8]]; for (let i = 1; i < l.length; i++) m.mesh.bar(g.at(...l[i - 1]), g.at(...l[i]), 0.03, PAINT, 8); }
}

// The daisies over the bank by the cellar door (P1410), leaves like swords behind them at the wall's foot; ferns and a yellow bush in the bed left of the porch.
const PLANTS = [['bush', 9.45, 1.3, 0.85, 4.75], ['bush', 10.05, 1.55, 0.95, 4.7], ['bush', 9.75, 1.75, 0.85, 4.35], ['bush', 10.35, 1.9, 0.85, 4.2], ['mesem', 9.6, 1.6, 0.5, 4.9], ['mesem', 10.2, 1.85, 0.5, 4.75], ['mesem', 9.95, 2.0, 0.45, 4.4], ['bush', 9.3, 0.8, 0.7, 4.95], ['bush', 10.1, 0.8, 0.75, 4.95], ['straps', 9.15, 0.35, 0.6, 5.05], ['straps', 9.6, 0.3, 0.65, 5.05], ['straps', 9.95, 0.35, 0.55, 5.05], ['straps', 10.5, 0.4, 0.6, 5.05], ['euonymus', 3.1, 0.5, 0.45, 4.75], ['bush', 3.45, 0.4, 0.4, 4.85]];
function garden(m) {
  if (m.level > 0) plant(m.mesh, PLANTS.filter((_, i) => m.level > 1 || i % 6 === 1).map(([kind, u, o, size, y], i) => { const [x, , z] = F.at(u, o, 0); return [kind, x, z, y, size, chance(i * 5.9) * 6.28, 0]; }), m.level, true);
}

export const SMUGGLERS_RIDE = { 992434331: (mesh, level, b, Maker) => [street, porch, beach, garden].forEach((q) => q(new Maker(mesh, level))) };
