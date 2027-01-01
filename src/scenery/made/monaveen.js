// Monaveen, Porthcressa (OpenStreetMap 992433972): the white cottage at the upper end of the old row of three, its greenhouse, and the wall along its lane with two gates and a sea-worn boulder on each pier.
// P1360 (older, from the lane) shows the front, the gates and the wall, P1186 (about 2024, from down the lane) the whole row. Both cameras were solved with the row's roofs in the laser survey, within 1.3 pixels.
// Where the two differ the newer is followed: dark slates with a dark ridge (they were brown, with an orange one), a slated lean-to porch under the right window where a great bush stood, a cabbage palm.
// Not seen, so judged: the windows of the back (its height is the survey's, put right 2027-01-01) and the far end (the map's outline), what the greenhouse holds, the rooms, and whether the white gate is this house's or its neighbour's.
// u runs along the front of the whole row, so this house begins at 17.94; o out from it; heights are above mean sea level.
import { PAINTS, block, chance, glazing, gutter, ridge, slateEdge } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { granite, slated } from '../recipes.js';
import { plant } from '../garden.js';
import own from './own.gen.js';
import { gloss, of } from '../kit/basics.js';

const F = new Frame(498.018, -426.08, 0.87137, 0.49062);
const L = 17.94, R = 23.8, MID = -2.8, BACK = -5.5, RIDGE = 11.57, EAVE = 9.67, EDGE = 0.13, REAR = 9.62, UP = (RIDGE - EAVE) / (EDGE - MID), DOWN = (RIDGE - REAR) / (MID - BACK), FOOT = 5.9, FLOOR = 6.5;
const WALL = of('render', 0xf0efeb), WHITE = gloss(0xf2f3f2), GREEN = gloss(0x12362f, 'green'), GATE = gloss(0x0a3f36, 'green'), SLATE = of('slate', 0x4c4d50), TILE = of('concrete', 0x4f4c4a), SILL = of('slate', 0x55585a), GLAZED = { ...PAINTS.grey, color: lin(0x93a19a) }, FELT = of('concrete', 0x77797a), POT = of('render', 0x9c4a31), TAN = of('render', 0xb07b45), CEMENT = of('concrete', 0xb4aa98), DARK = gloss(0x2c2a28, 'black'), LICHEN = of('concrete', 0xb9a887);
const STONES = { tones: [0x8f8678, 0x80776b, 0x9c9385, 0x756d62, 0x938670, 0x877b68].map(lin), look: of('rubble', 0x8a8174), mortar: of('concrete', 0x8f877a), high: [0.16, 0.34], long: [0.2, 0.55], rag: 0.045, joint: 0.01, swell: 0.02, rough: 0.014, split: 0.35, vary: 0.24, fill: true };
const sash = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: { split: [], vent: [0.53], grid: [2, 1] }, make: 'sash', paint: WHITE, frame: 0.08, deep: 0.1, sill: false, ajar: false });
const UPPER = [sash(18.24, 19.12, 8.14, 9.42), sash(20.84, 21.68, 8.24, 9.54)], DOOR = { u0: 18.15, u1: 19.05, y0: FLOOR, y1: 7.44, style: 'door', leaf: 'half', paint: GREEN, frame: WHITE, step: false, deep: 0.16, sill: false };
const PORCH = { u0: 20.12, u1: 22.5, deep: 0.85, top: 8.2, eave: 7.52 };

function cottage(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, B = f.back(0, 0), box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more }), inner = { u0: 21.0, u1: 21.9, y0: FLOOR, y1: 7.9, style: 'door', leaf: 'glazed', paint: WHITE, step: false, deep: 0.1, sill: false };
  m.wall(f, { u0: L, u1: R, y0: FOOT, top: [[L, EAVE], [R, EAVE]], look: WALL, holes: [...UPPER, DOOR, inner] });
  // the ends: the left one stands up through the roof as a white coping over the neighbour's slates
  const gable = [[0, EAVE - 0.03], [-MID, RIDGE - 0.05], [-BACK, REAR - 0.05]], turned = gable.map(([a, y]) => [-a, y]).reverse();
  m.wall(f.across(R, 0, 1), { u0: 0, u1: -BACK, y0: FOOT, top: gable, look: WALL }); m.wall(f.across(L, 0, -1), { u0: BACK, u1: 0, y0: FOOT, top: turned.map(([a, y]) => [a, y + 0.2]), look: WALL });
  for (const [p, y, q, z] of [[0.1, EAVE + 0.04, MID, RIDGE], [MID, RIDGE, BACK, REAR]]) { const h = 0.19, a = L - 0.02, b = L + 0.3; m.flat(f, [[a, p, y + h], [b, p, y + h], [b, q, z + h], [a, q, z + h]], [0, p > q && q === MID ? UP : -DOWN, 1], WALL); m.flat(f, [[b, p, y - 0.05], [b, q, z - 0.05], [b, q, z + h], [b, p, y + h]], [1, 0, 0], WALL); if (p > 0) m.flat(f, [[a, p, y - 0.3], [b, p, y - 0.3], [b, p, y + h], [a, p, y + h]], [0, 1, 0], WALL); }
  slated(m, f, { left: () => L + 0.25, right: () => R + 0.17, top: [MID, RIDGE], foot: [EDGE, EAVE], wide: 0.28, gauge: 0.2, slate: [0x4d4e52, 0x56575b, 0x46474b, 0x5c5c5f], growth: [0x6b685c, 0x736f5f], grown: () => 0.05, seed: 7 });
  m.flat(f, [[L + 0.25, BACK - 0.1, REAR - 0.07], [R + 0.17, BACK - 0.1, REAR - 0.07], [R + 0.17, MID, RIDGE + 0.03], [L + 0.25, MID, RIDGE + 0.03]], [0, -DOWN, 1], { ...SLATE, whole: true });
  if (fine) { ridge(m, f, L + 0.3, R + 0.17, MID, RIDGE + 0.06, UP, TILE); box(L + 0.3, R + 0.06, 0, 0.05, EAVE - 0.16, EAVE - 0.03, of('concrete', 0xc4c4c0)); for (const [p, y, q, z] of [[EDGE, EAVE, MID, RIDGE], [BACK, REAR, MID, RIDGE]]) m.flat(f, [[R + 0.17, p, y - 0.13], [R + 0.17, q, z - 0.13], [R + 0.17, q, z + 0.02], [R + 0.17, p, y + 0.02]], [1, 0, 0], WALL); }
  if (near) { gutter(m, f, L + 0.28, R + 0.17, EDGE - 0.01, EAVE - 0.02, of('render', 0xb9bcbc)); slateEdge(m, f, L + 0.3, R + 0.17, EDGE, EAVE, UP, SLATE); } else if (some) box(L + 0.28, R + 0.17, 0.06, 0.22, EAVE - 0.12, EAVE - 0.01, of('render', 0xb9bcbc));
  // two white stacks, their heads gone yellow with lichen: two squat red pots at the left, three unlike ones at the right
  const pot = (u, o, rings, look) => { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: near ? 14 : 6, rings, ...look }); }, roll = (y, h, r = 0.125) => [[r, y], [r * 0.9, y + 0.04], [r * 0.9, y + h - 0.09], [r * 1.12, y + h - 0.07], [r * 1.12, y + h], [r * 0.8, y + h]];
  for (const [a, b, y, z] of [[L - 0.3, L + 0.38, FOOT, 11.8], [R - 0.44, R + 0.2, 10.9, 12.25]]) { box(a, b, MID - 0.55, MID + 0.5, y, z - 0.1, WALL, { back: true }); if (!some) continue; box(a - 0.04, b + 0.04, MID - 0.59, MID + 0.54, z - 0.32, z - 0.2, WALL, { back: true }); box(a + 0.02, b - 0.02, MID - 0.53, MID + 0.48, z - 0.1, z, LICHEN, { back: true }); }
  if (fine) { pot(L + 0.04, MID + 0.22, roll(11.78, 0.36), POT); pot(L + 0.04, MID - 0.22, roll(11.78, 0.36), POT); pot(R - 0.12, MID + 0.27, roll(12.23, 0.42), POT); pot(R - 0.12, MID - 0.04, roll(12.23, 0.22, 0.1), TAN); pot(R - 0.12, MID - 0.33, [[0.15, 12.23], [0.12, 12.5], [0.11, 12.62], [0.09, 12.62]], TAN); }
  // behind: a white storey more under a flat roof that runs on from just under the ridge (the survey; P466 and P1690 show it too). The range beyond it is the twin-gabled house's (buzzatwingables.js)
  for (const [a, b, p, q, T] of [[L + 0.3, R - 0.1, MID - 0.2, -9.5, 11.42]]) { m.wall(B, { u0: -b, u1: -a, o: -q, y0: FOOT, top: [[-b, T], [-a, T]], look: WALL, holes: some ? [sash(-b + 1, -b + 1.9, 6.9, 7.9)] : [] }); m.wall(f.across(b, 0, 1), { u0: -p, u1: -q, y0: FOOT, top: [[-p, T], [-q, T]], look: WALL }); m.wall(f.across(a, 0, -1), { u0: q, u1: p, y0: FOOT, top: [[q, T], [p, T]], look: WALL }); m.flat(f, [[a, p, T + 0.02], [b, p, T + 0.02], [b, q - 0.06, T], [a, q - 0.06, T]], [0, 0, 1], { ...FELT, whole: true }); }
  m.wall(B, { u0: -R, u1: -L, o: -BACK, y0: FOOT, top: [[-R, REAR - 0.03], [-L, REAR - 0.03]], look: WALL });
  if (!some) { const { u0, u1, deep, top, eave } = PORCH; m.box(f, u0, u1, 0, deep, FOOT, eave, WALL); m.flat(f, [[u0, 0, top], [u0, deep, eave], [u1, deep, eave], [u1, 0, top]], [0, top - eave, deep], SLATE); return; }
  for (const h of UPPER) box(h.u0 - 0.1, h.u1 + 0.1, -0.1, 0.07, h.y0 - 0.05, h.y0, SILL); box(DOOR.u0 - 0.1, DOOR.u1 + 0.1, -0.16, 0.4, FLOOR - 0.3, FLOOR, CEMENT);
  if (fine) { block(m, f, 19.17, 19.37, 0, 0.02, 6.91, 6.99, of('concrete', 0x8b8d8c), { c: 0.003 }); block(m, f, 17.98, 18.08, 0, 0.1, 6.76, 6.88, DARK, { c: 0.01 }); block(m, f, 23.27, 23.6, 0, 0.03, 8.44, 8.63, DARK, { c: 0.004 }); }
  // the lean-to porch: slates, a white end with the door in it, glass in front
  { const { u0, u1, deep, top, eave } = PORCH, fall = (top - eave) / deep, head = eave - 0.06, dl = { u0: 0.1, u1: 0.74, y0: FLOOR, y1: 7.28, style: 'door', leaf: 'glazed', paint: WHITE, step: false, deep: 0.06, sill: false };
    m.wall(f.across(u0, 0, -1), { u0: 0, u1: deep, y0: FOOT, top: [[0, top - 0.05], [deep, head]], look: WALL, holes: [dl] }); m.wall(f.across(u1, 0, 1), { u0: -deep, u1: 0, y0: FOOT, top: [[-deep, head], [0, top - 0.05]], look: WALL });
    m.wall(f, { u0, u1, o: deep, y0: FOOT, top: [[u0, head], [u1, head]], look: WALL, holes: [{ u0: u0 + 0.2, u1: u1 - 0.2, y0: 6.95, y1: 7.38, style: { split: [0.33, 0.66] }, make: 'casement', paint: WHITE, frame: 0.06, deep: 0.05, ajar: false, sill: false }] });
    slated(m, f, { left: () => u0 - 0.06, right: () => u1 + 0.1, top: [0.01, top], foot: [deep + 0.12, eave - 0.12 * fall], wide: 0.28, gauge: 0.2, slate: [0x55585c, 0x5f6266, 0x4e5155], growth: [0x6b685c], grown: () => 0.03, seed: 9 }); m.flat(f, [[u0 - 0.06, 0.01, top - 0.03], [u1 + 0.1, 0.01, top - 0.03], [u1 + 0.1, deep + 0.12, eave - 0.12 * fall - 0.03], [u0 - 0.06, deep + 0.12, eave - 0.12 * fall - 0.03]], [0, 0, -1], WHITE); if (fine) box(u0 - 0.06, u1 + 0.1, 0, 0.05, top - 0.02, top + 0.05, of('render', 0x8c9196)); }
}

// The greenhouse: a gable of glass to the garden, its ridge nearer the house, running back along the end wall.
function greenhouse(m) {
  const f = F, whole = m.level >= 1, PANE = of('render', 0x59635f), fine = m.level > 1, a = 22.72, c = 23.72, b = 26.35, o = 1.5, back = -7.6, E = 7.52, T = 8.5, H = 7.2, base = 6.95, S = of('render', 0xe4e2dc);
  if (!whole) m.wall(f, { u0: a, u1: b, o, y0: 6.1, top: [[a, E], [c, T], [b, H]], look: PANE }); else glazing(m, f, o, { u0: a, u1: b, y0: base, top: [[a, E], [c, T], [b, H]], at: [23.2, 23.85, 24.55, 25.25, 25.85].slice(0, fine ? 5 : 0), rails: [7.24], look: WHITE, w: 0.08, seed: 90 });
  if (whole) m.box(f, a, b, o - 0.12, o, 6.1, base, S, { under: true });
  // sides: the left one short, in front of the house; the right one all along
  const side = (g, p, q, y) => { if (!whole) { m.wall(g, { u0: Math.min(p, q), u1: Math.max(p, q), y0: 6.1, top: [[Math.min(p, q), y], [Math.max(p, q), y]], look: PANE }); return; } m.wall(g, { u0: Math.min(p, q), u1: Math.max(p, q), y0: 6.1, top: [[Math.min(p, q), base], [Math.max(p, q), base]], look: S }); glazing(m, g, 0, { u0: Math.min(p, q), u1: Math.max(p, q), y0: base, top: [[Math.min(p, q), y], [Math.max(p, q), y]], at: fine ? Array.from({ length: Math.floor(Math.abs(q - p) / 0.9) }, (_, i) => Math.min(p, q) + (i + 1) * 0.9).filter((u) => u < Math.max(p, q) - 0.2) : [], look: WHITE, seed: 90 }); };
  side(f.across(a, 0, -1), 0, o, E); side(f.across(b, 0, 1), -o, -back, H);
  m.wall(f.back(0, 0), { u0: -b, u1: -R, o: -back, y0: 6.1, top: [[-b, H], [-R, T]], look: S });
  // panes of the roof, gone dull, with white bars between
  const slope = (u0, y0, u1, y1, from) => { const n = Math.round((o - from) / 0.62), t = (i) => from + ((o + 0.06 - from) * i) / n, s = Math.sign(u1 - u0); m.flat(f, [[u0, from, y0], [u0, o + 0.06, y0], [u1, o + 0.06, y1], [u1, from, y1]], [s * (y0 - y1), 0, Math.abs(u1 - u0)], { ...GLAZED, whole: true }); if (fine) for (let i = 0; i <= n; i++) m.mesh.bar(f.at(u0, t(i), y0 + 0.012), f.at(u1, t(i), y1 + 0.012), 0.016, WHITE, 4); };
  slope(c, T + 0.03, a - 0.06, E - 0.03, 0); slope(c, T + 0.03, b + 0.06, H, 0); slope(R, T, b + 0.06, H, back); if (fine) m.mesh.bar(f.at(c, 0, T + 0.05), f.at(c, o + 0.07, T + 0.05), 0.035, WHITE, 6);
}

// The wall along the lane, each stretch in a frame of its own: squared stones in cement by the gates, rougher beyond; on the inside plain.
const LINE = [[12.2, 7.1], [16.72, 7.35], null, [17.66, 7.35], [18.47, 7.35], null, [19.15, 7.3], [20.4, 7.0], [22.2, 6.1], [24.3, 4.6], [26.6, 2.6]];
const foot = (u) => 5.9 + Math.max(0, u - 18) * 0.045, crest = (u) => (u < 16.8 ? 6.72 : u < 18.5 ? 6.93 : 6.98 + (u - 19) * 0.02);
function wall(m) {
  const fine = m.level > 1;
  for (let i = 1; i < LINE.length; i++) {
    const a = LINE[i - 1], b = LINE[i]; if (!a || !b) continue; const A = F.at(a[0], a[1], 0), Z = F.at(b[0], b[1], 0), g = new Frame(A[0], A[2], Z[0] - A[0], Z[2] - A[2]), l = Math.hypot(Z[0] - A[0], Z[2] - A[2]), y0 = foot(a[0]) - 0.5, t0 = crest(a[0] + 0.01), t1 = crest(b[0] - 0.01), deep = 0.42;
    if (m.level < 1) { m.box(g, 0, l, -deep, 0, y0, Math.max(t0, t1), STONES.look, { back: true }); continue; }
    granite(m, g, { u0: 0, u1: l, y0, top: [[0, t0], [l, t1]] }, 'coursed', { ...STONES, seed: 11 + i }); m.wall(g.back(0, 0), { u0: -l, u1: 0, o: deep, y0, top: [[-l, t1], [0, t0]], look: STONES.look }); m.flat(g, [[0, 0.01, t0], [l, 0.01, t1], [l, -deep, t1], [0, -deep, t0]], [0, 0, 1], CEMENT);
    for (const [u, s, t] of [[0, -1, t0], [l, 1, t1]]) m.flat(g, [[u, 0, y0], [u, -deep, y0], [u, -deep, t], [u, 0, t]], [s, 0, 0], STONES.look);
    if (fine && i !== 4) for (let u = 0.05, k = 0; u < l - 0.15; k++) { const w = Math.min(l - u, 0.24 + 0.26 * chance(k * 3.1 + i)), y = t0 + ((t1 - t0) * u) / l; block(m, g, u, u + w - 0.015, -deep + 0.03, 0.025 * chance(k + 2), y - 0.05, y + 0.05 + 0.08 * chance(k * 5.7 + i), { ...CEMENT, color: STONES.tones[k % 6] }, { c: 0.035, back: true }); u += w; }
  }
  if (m.level < 1) return;
  // boulders off the beach, stood on end on the two piers
  if (fine) for (const [u, o, y, r, h] of [[18.22, 7.14, 6.92, 0.125, 0.34], [19.31, 7.09, 6.96, 0.12, 0.32]]) { const [x, , z] = F.at(u, o, 0), n = m.level > 2 ? 9 : 4; m.mesh.lathe({ x, z, sides: m.level > 2 ? 16 : 7, rings: Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [Math.max(0.001, r * Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2)) * (1.06 - 0.16 * t)) + (i ? 0 : 0.07), y + h * t]; }), ...of('concrete', 0xaaa294) }); }
  // the gates: white pales with pointed heads and a brace; green ones under an open top
  if (!fine) { m.box(F, 16.97, 17.6, 7.15, 7.19, 6.0, 6.66, WHITE, { back: true }); m.box(F, 18.5, 19.12, 7.13, 7.17, 6.08, 7.0, GATE, { back: true }); return; }
  const B = (a, b, p, q, y, z, look) => block(m, F, a, b, p, q, y, z, look, { c: 0.004, back: true }), bar = (a, b, r, look) => m.mesh.bar(F.at(...a), F.at(...b), r, look, 4);
  block(m, F, 16.8, 16.94, 7.1, 7.28, 5.6, 6.66, of('concrete', 0xa09488), { c: 0.012, back: true });
  for (let i = 0; i < 8; i++) { const u = 16.97 + i * 0.083, y = 5.97 + 0.02 * (i % 2), t = 6.62 + 0.03 * Math.abs(i - 3.5) / 3.5; B(u, u + 0.052, 7.17, 7.187, y, t, WHITE); for (const o of [7.187, 7.17]) m.flat(F, [[u, o, t], [u + 0.052, o, t], [u + 0.026, o, t + 0.05]], [0, o > 7.18 ? 1 : -1, 0], WHITE); } for (const y of [6.07, 6.52]) B(16.96, 17.6, 7.145, 7.17, y, y + 0.06, WHITE); bar([17.0, 7.155, 6.1], [17.56, 7.155, 6.5], 0.018, WHITE); B(17.15, 17.43, 7.187, 7.196, 6.535, 6.575, of('render', 0xd5d8da));
  for (const y of [6.1, 6.52, 6.94]) B(18.49, 19.12, 7.13, 7.165, y, y + 0.05, GATE); for (const u of [18.49, 19.07]) B(u, u + 0.05, 7.125, 7.17, 6.06, 7.02, GATE); for (let i = 1; i < 10; i++) { const u = 18.49 + i * 0.061; B(u, u + 0.02, 7.14, 7.16, 6.12, i % 3 ? 6.54 : 6.96, GATE); } bar([18.53, 7.135, 6.16], [19.08, 7.135, 6.5], 0.014, GATE);
  B(18.5, 19.1, 7.0, 7.5, 5.85, 6.03, CEMENT); B(17.05, 17.5, 7.25, 7.95, 5.7, 5.95, CEMENT);
}

// The young cabbage palm before the porch: a thin bare stem that bends a little, one mop of leaves (P1186).
function palm(m) {
  if (m.level < 1) return; const bark = { layer: LAYER.rubble, color: lin(0x8a7d6c) }, S = [[18.12, 4.2, 5.8], [18.16, 4.22, 7.0], [18.1, 4.18, 7.9], [18.18, 4.2, 8.58]].map((p) => F.at(...p)); for (let i = 1; i < 4; i++) m.mesh.bar(S[i - 1], S[i], 0.065 - i * 0.007, bark, m.level > 1 ? 7 : 4);
  const [x, y, z] = S[3]; plant(m.mesh, [['saltcrown', x, z, y, 1.05, 0.6]], m.level);
}

export const MONAVEEN = { 992433972: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); cottage(m); greenhouse(m); wall(m); palm(m); plant(m.mesh, own.gardens.monaveen, level); } };
