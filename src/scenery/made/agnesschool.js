// St Agnes school, behind the lighthouse: a low hipped building of tan and pink rubble with a long wing behind. Read from P257 (the front, 2012) and P88 (the other long side, from the air), solved together with the laser survey.
// Heights are metres over mean sea level. S: u along the front from its left corner, o out of it to the south-east; the wing runs back to o = -18.76, its ridge at right angles to the front's.
// Judged: the wing's far side and far end with their windows, the lean-to's own walls, what the roof lights look like.
// The small white hut and the decking before the front are newer than P257 and are from P88 alone, as Andy asked (2026-12-31): eight pixels to the metre, so their places are good to half a metre and their making is judged, as are the pale chest, the dark box, the white posts and the
// turquoise cover on the grass. The dark heaps beyond them are left out: nobody can tell what they are.
import { corrugated, glazing, gutter } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, hexes, mix, of } from '../kit/basics.js';
import { bentPipe, meterBox } from '../kit/fittings.js';
import { playHouse } from '../kit/play.js';
import { raisedDeck } from '../kit/porches.js';
import { grow, leafMound, oldTree, osteospermums, set, yellowAeonium } from '../kit/planting.js';
import { bargeBoard, crest, halfHip, slateSlope, sunPanels } from '../kit/roofs.js';
import { OLD_RUBBLE, wallFace, wallFlank, wallRear } from '../kit/walls.js';
import { BANK, CONES, DAISIES, IVIED, PLANTS, SHRUBS } from './agnesschool.gen.js';

const S = new Frame(-1925.998, 1816.492, 0.59849, -0.80113), G = S.across(0, 0, -1), H = S.across(0, 0, 1); // G looks out to the left, its u is S's o; H to the right, its u is -o
const L = 8.56, E = 25.88, R = 28.264, LIP = 0.214, OR = -3.208, RA = 2.955, RB = 5.657, W = -6.42, N = -18.76, WU = 2.74, FOOT = 22.6, CUT = 0.77, CY = 27.56, KU = (R - E) / (L + LIP - RB), KO = (R - E) / (LIP - OR);
const WHITE = gloss(0xeeeeec), BOX = edged(0.006), EAVE = E + 0.05;
// Tan and pink stones, squared a little, in courses that wander, the joints filled near flush
const STONE = { ...OLD_RUBBLE, tones: hexes([0xb5a28a, 0xa08c76, 0xc4b5a0, 0xab866c, 0xcabdab, 0x94857a, 0xb8967c, 0x877667, 0xbaab98, 0xad9a8c]), look: of('coursed', 0xad967b), mortar: of('concrete', 0x9a8a74), high: [0.1, 0.32], long: [0.16, 0.7], joint: 0.009, rag: 0.034, swell: 0.02, split: 0.5, vary: 0.2 };
const SLATE = { slate: [0x45474d, 0x4a4c52, 0x404248, 0x4f5156, 0x47494e], growth: [0x5f6058, 0x6a6a5e, 0x56574f], thick: 0.022, vary: 0.1 }, RUST = of('concrete', 0x8c8068);
const hole = (u0, u1, y0, y1, deep = 0.12) => ({ u0, u1, y0, y1, style: null, sill: false, deep });
const pane = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'one', make: 'casement', paint: WHITE, frame: 0.06, deep: 0.12, sill: false, ajar: false });

function walls(m) {
  const TOP = m.level < 1 ? E + 0.14 : EAVE, f = S, some = m.level > 0.5, fine = m.level > 1, door = hole(2.35, 3.5, 23.3, TOP - 0.02), win = hole(4.93, 6.15, 24.2, 25.82), far = m.level < 2 ? [{ ...pane(2.35, 3.5, 23.3, 25.85) }, pane(4.93, 6.15, 24.2, 25.82)] : [door, win], dark = { ...pane(-5.2, -2.5, 24.15, 25.8), grid: [3, 1] };
  wallFace(m, f, { u0: 0, u1: L, y0: FOOT, top: [[0, TOP], [L, TOP]], holes: far, stone: STONE, seed: 3 }); wallFlank(m, f, 0, -1, { o0: W, o1: 0, y0: FOOT, top: TOP, holes: some ? [dark] : [], stone: STONE, seed: 5 });
  wallRear(m, f, { u0: 0, u1: WU, o: W, y0: FOOT, top: [[0, TOP], [WU, TOP]], stone: STONE, seed: 7 }); wallFlank(m, f, WU, -1, { o0: N, o1: W, y0: FOOT, top: TOP, stone: STONE, seed: 9 });
  wallFlank(m, f, L, 1, { o0: N, o1: 0, y0: FOOT, top: TOP, holes: some ? [-16.2, -12.4, -8.6, -4.0].map((o) => pane(o, o + 1.22, 24.2, 25.8)) : [], stone: STONE, seed: 11 });
  const at = (y) => (R - y) / KU; wallRear(m, f, { u0: WU, u1: L, o: N, y0: FOOT, top: [[WU, TOP], [RB - at(CY), CY - (m.level < 1 ? -0.02 : 0.03)], [RB + at(CY), CY - (m.level < 1 ? -0.02 : 0.03)], [L, TOP]], stone: STONE, seed: 13 });
  // the door, half glass above and glass again below, a light over it; the window under its own top light
  if (fine) { glazing(m, f, -0.1, { u0: 2.35, u1: 3.5, y0: 23.43, top: [[2.35, TOP - 0.02], [3.5, TOP - 0.02]], rails: [25.42], look: WHITE, w: 0.055, seed: 90 }); for (const [a, b, c, d] of [[2.4, 2.47, 23.46, 25.4], [3.3, 3.46, 23.46, 25.4], [2.47, 3.3, 24.13, 24.33], [2.47, 3.3, 25.25, 25.4], [2.47, 3.3, 23.46, 23.55]]) BOX(m, f, a, b, -0.13, -0.07, c, d, WHITE);
    glazing(m, f, -0.1, { u0: 4.93, u1: 6.15, y0: 24.25, top: [[4.93, 25.82], [6.15, 25.82]], rails: [25.3], look: WHITE, w: 0.075, seed: 88 }); BOX(m, f, 4.85, 6.24, -0.1, 0.07, 24.14, 24.21, of('slate', 0x4c4a47)); m.mesh.bar(f.at(3.2, -0.03, 24.38), f.at(3.38, -0.03, 24.38), 0.011, of('concrete', 0x9a9c9c), 6); }
  lean(m);
}
// The long lean-to on the wing's left: clear and blue sheets over low rubble walls, a white board along its edges (P88; its near end shows in P257).
function lean(m) {
  const a = -15.9, b = -7.2, O = -0.75, hi = 25.72, lo = 25.12, y = (u) => hi - ((WU - u) * (hi - lo)) / (WU - O), some = m.level > 0.5;
  wallFlank(m, S, O, -1, { o0: a, o1: b, y0: FOOT, top: lo - 0.01, holes: some ? [-14.6, -11.9, -9.2].map((o) => pane(o, o + 1.3, 24.2, 24.95)) : [], stone: STONE, seed: 15 }); wallFace(m, S, { u0: O, u1: WU, o: b, y0: FOOT, top: [[O, lo - 0.01], [WU, hi - 0.01]], holes: some ? [pane(0.5, 1.3, 24.2, 25.1)] : [], stone: STONE, seed: 17 }); wallRear(m, S, { u0: O, u1: WU, o: a, y0: FOOT, top: [[O, lo - 0.01], [WU, hi - 0.01]], stone: STONE, seed: 19 });
  corrugated(m, G, { u0: a - 0.12, u1: b + 0.12, o0: -WU, y0: hi, o1: 0.2 - O, y1: y(O - 0.2) }, gloss(0x7d97b4, 'grey'), { pitch: 0.09, deep: 0.022, seed: 3, vary: 0.22 }); if (!some) return;
  for (const [o, s] of [[b + 0.12, 1], [a - 0.12, -1]]) bargeBoard(m, S, [WU, o, hi + 0.02], [O - 0.2, o, y(O - 0.2) + 0.02], [0, s], WHITE, 0.17); bargeBoard(m, S, [O - 0.2, a - 0.12, y(O - 0.2)], [O - 0.2, b + 0.12, y(O - 0.2)], [-1, 0], WHITE, 0.15);
}

function roof(m) {
  const f = S, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, B = f.back(0, 0), run = Math.hypot(OR - LIP, R - E), wide = Math.hypot(L + LIP - RB, R - E), t = (v, l) => v / l, mixed = (a, b, l) => (v) => a + (b - a) * t(v, l), grown = (seed) => lichen({ ridge: 0.14, all: 0.16, seed }), how = (seed) => ({ kind: SLATE, gold: grown(seed), seed, wide: 0.3, gauge: 0.215, eave: WHITE, trough: false, lip: 0.12 });
  const yo = (v) => R - ((R - E) * v) / run, yw = (v) => R - ((R - E) * v) / wide, end = (y) => N - 0.15 + Math.max(0, ((CUT + 0.15) * (y - CY)) / (R - CY)), knee = ((R - CY) / (R - E)) * wide, left = RB - (L + LIP - RB);
  slateSlope(m, f, { top: [OR, R], foot: [LIP, E], left: mixed(RA, -LIP, run), right: mixed(RB, L + LIP, run), ...how(21) }); // the front
  slateSlope(m, G, { top: [-RA, R], foot: [LIP, E], left: mixed(OR, 2 * OR - LIP, run), right: mixed(OR, LIP, run), ...how(23) }); // the hip at the left
  slateSlope(m, B, { top: [-OR, R], foot: [LIP - 2 * OR, E], left: (v) => -(RB - (R - yo(v)) / KU), right: mixed(-RA, LIP, run), ...how(25) }); // behind, down to the valley
  slateSlope(m, G, { top: [-RB, R], foot: [-left, E], left: (v) => end(yw(v)), right: (v) => OR - (R - yw(v)) / KO, knees: [knee], ...how(27) }); // the wing's two sides, the right one in one sheet with the front's hip
  slateSlope(m, H, { top: [RB, R], foot: [L + LIP, E], left: (v) => -OR - ((LIP - OR) * v) / wide, right: (v) => -end(yw(v)), knees: [knee], ...how(29) });
  const back = f.back(0, N), h = (R - CY) / KU; halfHip(m, back, [-RB - h, -RB + h], -RB, CY, CUT, R, { ...SLATE, grown: grown(31), seed: 31, wide: 0.3, gauge: 0.215 });
  if (some) { for (const s of [-1, 1]) bargeBoard(m, f, [RB + s * h, N - 0.15, CY], [RB + s * (L + LIP - RB), N - 0.15, E], [0, -1], WHITE, 0.16); }
  // dark ridge tiles on a bed of mortar going orange, the same down the hips
  if (fine) { const up = 0.05, tile = of('concrete', 0x45484e), P = [[[RA, OR, R + up], [RB, OR, R + up]], [[RA, OR, R + up], [-LIP, LIP, E + up]], [[RB, OR, R + up], [L + LIP, LIP, E + up]], [[RB, OR, R + up], [RB, N + CUT, R + up]], [[RA, OR, R + up], [-LIP, 2 * OR - LIP, E + up]], [[RB, N + CUT, R + up], [RB - h, N, CY + up]], [[RB, N + CUT, R + up], [RB + h, N, CY + up]]];
    P.forEach(([a, b], k) => { const l = Math.hypot(...a.map((v, i) => b[i] - v)), n = near ? Math.max(1, Math.round(l / 0.45)) : 1, q = (e) => a.map((v, i) => v + (b[i] - v) * e); crest(m, f, a, b, RUST, 0.085); for (let i = 0; i < n; i++) crest(m, f, q((i + 0.01) / n), q((i + 0.985) / n), { ...tile, color: mix(tile.color, [150, 110, 50], near && (i * 7 + k * 5) % 9 === 0 ? 0.12 : 0) }, 0.1); }); const v0 = [RB, OR, R], v1 = [left, W - 0.1, E + 0.02]; m.mesh.bar(f.at(...v0), f.at(...v1), 0.05, of('concrete', 0x6f757a), 4); }
  // white gutters, the one pipe beside the door
  if (near) { gutter(m, f, -LIP, L + LIP, LIP - 0.01, E - 0.02, WHITE); gutter(m, G, 2 * OR - LIP, LIP, LIP - 0.01, E - 0.02, WHITE); gutter(m, H, -LIP, -N + 0.15, L + LIP - 0.01, E - 0.02, WHITE); gutter(m, G, N - 0.15, W, -left - 0.01, E - 0.02, WHITE); } if (fine) { m.flat(f, [[-LIP, LIP, E - 0.12], [L + LIP, LIP, E - 0.12], [L + LIP, 0, E - 0.12], [-LIP, 0, E - 0.12]], [0, 0, -1], WHITE); m.flat(G, [[2 * OR - LIP, LIP, E - 0.12], [LIP, LIP, E - 0.12], [LIP, 0, E - 0.12], [2 * OR - LIP, 0, E - 0.12]], [0, 0, -1], WHITE); }
  bentPipe(m, f, [[4.1, LIP + 0.04, E - 0.06], [4.1, 0.07, E - 0.2], [4.1, 0.06, 23.2]], WHITE, 0.038);
  // the broad chimney on the wing's ridge, its cap sloped off all round in pale mortar
  { const [u, o] = [RB, -9.6], M = of('concrete', 0xaba18f), SH = of('render', 0xa79c89); m.box(f, u - 0.33, u + 0.33, o - 0.48, o + 0.48, 27.7, 28.9, SH, { back: true }); const T = (w, d, y) => [[u - w, o - d, y], [u + w, o - d, y], [u + w, o + d, y], [u - w, o + d, y]], ring = (a, b) => a.forEach((p, i) => { const k = (i + 1) % 4; m.flat(f, [p, a[k], b[k], b[i]], [[0, -1, 0.2], [1, 0, 0.2], [0, 1, 0.2], [-1, 0, 0.2]][i], M); }), A = T(0.43, 0.6, 28.88), C = T(0.43, 0.6, 29.0), D = T(0.2, 0.34, 29.24); ring(A, C); ring(C, D); m.flat(f, D, [0, 0, 1], M); m.flat(f, A, [0, 0, -1], M); if (fine) m.mesh.bar(f.at(u, o, 29.22), f.at(u, o, 29.34), 0.07, of('concrete', 0x6b6862), 9); }
  // P88: three sets of solar panels on the left slope, a pair of roof lights between each
  for (const [a, b] of [[-17.4, -14.9], [-13.5, -11.4], [-10.1, -7.3]]) sunPanels(m, G, a, b, [-RB, R], [-left, E], 1.35, 3.0); if (fine) for (const u of [-14.5, -11.0]) for (const [p, q] of [[0.16, 0.38], [0.55, 0.78]]) m.skylight(G, { u0: u, u1: u + 0.6, mid: -RB, ridge: R, o: -left, y: E, from: p, to: q });
}

// A paper snake behind the glass: a broad band of colour through [u, y] places, its edge in a second colour. o: just before the glass.
function snake(m, pts, w, looks, o) { const P = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))], line = []; for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < 5; k++) { const t = k / 5, [a, b, c, d] = [P(i - 1), P(i), P(i + 1), P(i + 2)]; line.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); } line.push(pts.at(-1));
  for (let i = 1; i < line.length; i++) { const side = (k, s) => { const a = line[Math.max(0, k - 1)], b = line[Math.min(line.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, e = w * 1.35 * s * (k < 2 || k > line.length - 3 ? 0.6 : 1); return [line[k][0] - ((b[1] - a[1]) / l) * e, o, line[k][1] + ((b[0] - a[0]) / l) * e]; }; m.flat(S, [side(i - 1, 1), side(i, 1), side(i, 0.45), side(i - 1, 0.45)], [0, 1, 0], looks[1]); m.flat(S, [side(i - 1, 0.45), side(i, 0.45), side(i, -1), side(i - 1, -1)], [0, 1, 0], looks[(i >> 2) % 2 ? 0 : 2] ?? looks[0]); } }
function things(m) {
  const f = S, near = m.level > 2, WOOD = of('boards', 0x9a9388), ROPE = gloss(0x3fae9c, 'grey'), c = (h) => of('render', h), RED = [c(0xb8243a), c(0xd8707c), c(0xc53a2e)], PINK = [c(0xa83a5c), c(0xcf8fa6), c(0xb5506e)], GOLD = [c(0xd78a3a), c(0xe3c27a), c(0xc9582e)];
  meterBox(m, f, 0.1, 0.38, 25.33, 25.66); if (m.level > 1) { BOX(m, f, 4.3, 4.72, 0.02, 0.32, 22.7, 23.95, of('concrete', 0xb5a084)); BOX(m, f, 4.7, 5.0, 0.02, 0.22, 22.7, 23.55, of('concrete', 0xa8937a)); }
  if (!near) return;
  snake(m, [[3.24, 25.08], [3.0, 24.9], [2.82, 24.95], [2.62, 25.1], [2.56, 24.85], [2.7, 24.6]], 0.055, PINK, -0.088); snake(m, [[2.7, 24.66], [2.84, 24.72], [2.88, 24.56], [3.02, 24.5]], 0.06, RED, -0.086); snake(m, [[2.5, 24.0], [2.62, 24.05], [2.74, 23.96], [2.9, 23.9], [3.06, 23.94], [3.22, 23.88]], 0.035, GOLD, -0.088); BOX(m, f, 3.04, 3.2, -0.13, -0.09, 23.56, 23.68, c(0xb5402f));
  snake(m, [[5.02, 25.14], [5.16, 25.05], [5.03, 24.9], [5.18, 24.98], [5.34, 25.06], [5.48, 24.96]], 0.05, GOLD, -0.088); snake(m, [[5.02, 24.72], [5.2, 24.76], [5.32, 24.95], [5.42, 24.72], [5.44, 24.52], [5.58, 24.44]], 0.06, RED, -0.086); snake(m, [[5.5, 25.02], [5.62, 24.95], [5.68, 24.75], [5.62, 24.6], [5.74, 24.45], [5.86, 24.56]], 0.055, RED, -0.084); snake(m, [[5.72, 24.9], [5.8, 25.06], [5.94, 25.1]], 0.05, PINK, -0.082); m.mesh.lathe({ x: f.at(5.85, -0.04, 0)[0], z: f.at(5.85, -0.04, 0)[2], sides: 12, rings: [[0.05, 24.3], [0.075, 24.43], [0.065, 24.43], [0.01, 24.41]], ...c(0xb98d7a) }); set(m, f, [['tuft', 5.85, -0.04, 24.4, 0.3]]);
  // what the children have tied together outside: a post with cross bars lashed on with green rope, a long stick with a red tassel, two birch poles round the corner, a wooden trough with blue handles over red crates
  BOX(m, f, 0.6, 0.76, 0.05, 0.12, 23.1, 25.45, WOOD); for (const [a, b, y, z] of [[0.32, 1.08, 24.28, 24.3], [0.36, 1.04, 24.12, 24.08]]) m.mesh.bar(f.at(a, 0.15, y), f.at(b, 0.15, z), 0.022, of('boards', 0x6f6252), 6); for (const [u, y] of [[0.32, 24.3], [0.38, 24.14], [0.7, 24.3], [0.7, 24.1], [0.7, 23.85], [0.68, 25.42], [1.02, 24.34], [1.0, 24.12]]) for (let i = 0; i < 5; i++) { const a = i * 1.9 + u * 7; m.mesh.bar(f.at(u + 0.07 * Math.cos(a), 0.17, y + 0.05 * Math.sin(a)), f.at(u - 0.06 * Math.cos(a + 1), 0.19, y - 0.06 * Math.sin(a + 1)), 0.012, ROPE, 4); } for (const u of [0.54, 0.84]) BOX(m, f, u - 0.05, u + 0.05, 0.02, 0.06, 23.1, 23.95, of('boards', 0x8b7a68));
  for (const [a, b] of [[[1.38, 0.25, 23.5], [1.44, 0.14, 24.3]], [[1.44, 0.14, 24.3], [1.62, 0.07, 25.1]]]) m.mesh.bar(f.at(...a), f.at(...b), 0.022, of('boards', 0x8c7466), 6); for (let i = 0; i < 12; i++) { const a = i * 2.4; m.mesh.bar(f.at(1.62, 0.1, 25.02), f.at(1.62 + 0.09 * Math.cos(a), 0.13, 25.0 + 0.1 * Math.sin(a)), 0.011, c(0xc9512e), 4); } for (let i = 0; i < 6; i++) m.mesh.bar(f.at(1.39, 0.24, 23.66 + i * 0.018), f.at(1.41, 0.26, 23.67 + i * 0.018), 0.026, ROPE, 6); m.mesh.bar(f.at(1.9, 0.06, 25.02), f.at(2.1, 0.06, 24.94), 0.035, c(0xd99a3c), 7);
  for (const [o, y] of [[0.5, 25.0], [0.3, 24.8]]) { m.mesh.bar(f.at(-0.95, o, 23.3), f.at(-0.93, o, y), 0.028, c(0xc2ad9a), 7); } for (const y of [23.7, 24.2, 24.6]) m.mesh.bar(f.at(-0.95, 0.52, y), f.at(-0.95, 0.26, y + 0.02), 0.012, c(0x8a7664), 4);
  { const a = 5.4, b = 6.85, o0 = 0.55, o1 = 1.15, P = [of('boards', 0xa68f76), of('boards', 0x94806b), of('boards', 0xb09a80)]; for (let i = 0; i < 3; i++) BOX(m, f, a, b, o0, o1, 23.14 + i * 0.13, 23.262 + i * 0.13, P[i]); for (const u of [a + 0.02, b - 0.12]) for (const o of [o0 + 0.02, o1 - 0.12]) BOX(m, f, u, u + 0.1, o, o + 0.1, 22.6, 23.14, P[1]); BOX(m, f, a + 0.1, b - 0.06, o0 + 0.05, o1 - 0.05, 23.53, 23.56, gloss(0x3c78b8)); for (const u of [6.05, 6.5]) for (let i = 0; i < 8; i++) { const q = (k) => f.at(u + 0.15 * Math.cos((k / 8) * 3.1416), 0.85, 23.55 + 0.1 * Math.sin((k / 8) * 3.1416)); m.mesh.bar(q(i), q(i + 1), 0.016, gloss(0x2f7fd0), 6); } for (const [u, v] of [[5.0, 5.35], [5.7, 6.2]]) BOX(m, f, u, v, 0.6, 0.95, 22.75, 23.02, gloss(0xc2382c)); }
}

const SCRUB = [0x6a5a48, 0x7a6450, 0x5d5a36, 0x6b6a3c, 0x54502f].map((h) => of('render', h));
const DARK = [0x2c3a1e, 0x36462a, 0x22301a, 0x455430].map((h) => of('render', h));
function bed(m) {
  for (const [i, [x, z, y, r, h]] of SHRUBS.entries()) leafMound(m, [x, z, y], r, h, { looks: [0x2f4a26, 0x3d5a2e, 0x27401f].map((c) => of('render', c)), seed: i + 3 }); for (const [i, [x, z, y, r, h]] of BANK.entries()) leafMound(m, [x, z, y], r, h, { looks: i < 4 ? SCRUB : i > 7 ? DARK : [...SCRUB.slice(2), ...[0x6f8a34, 0x86a040].map((c) => of('render', c))], seed: i + 11 });
  if (m.level > 1) for (const [i, [u, o, y, h]] of IVIED.entries()) oldTree(m, S, { stems: [[[u, o, y, 0.2], [u + 0.2, o, y + h * 0.5, 0.15], [u - 0.1, o + 0.2, y + h, 0.08]]], seed: i + 41, twigs: 2, reach: 0.9, from: 0.4, every: 0.5, leaves: 2, leaf: 0.05, bare: 0.7, bark: 0x5d5345, ivies: DARK, ivy: [{ thick: 0.75, many: 190, size: 0.1 }] }); // three trees up against the left corner, grown over with ivy
  if (m.level < 2) { for (const [u, o, y, s] of DAISIES.filter((_, i) => i % 7 === 0)) set(m, S, [['daisybush', u, o, y, s]]); return; } for (const [i, [u, o, y, s, pink]] of DAISIES.entries()) osteospermums(m, S, u, o, y, s, i * 7 + 2, pink, pink < 0.3 ? 5 : 2); set(m, S, PLANTS.map(([k, u, o, y, s], i) => [k, u, o, y, s, i * 1.9])); for (const [i, [u, o, y, s]] of CONES.entries()) yellowAeonium(m, S, u, o, y, s, i + 4);
}

// Before the front as P88 has it: weathered decking level with the door, out over the falling lawn; a small white hut with two dark openings at its right; a chest, a box, two white posts and a round turquoise cover about it.
function outside(m) {
  const y = 23.38; raisedDeck(m, S, [[0.75, 4.35, 0.08, 7.35]], y, { deep: 0.22, tones: [0x9b9a94, 0x8f8e89, 0xa5a39c, 0x868580], legs: m.level > 1 ? [0.87, 2.5, 4.23].flatMap((u) => [2.6, 5, 7.2].map((o) => [u, o, 22.8])) : [] });
  playHouse(m, S, 5.15, 2.35, 22.85, { l: 1.95, w: 1.5, eave: 1.2, top: 1.62, turn: -1.5708, look: of('boards', 0xe6e7e4), roof: of('boards', 0xb9c0c4) });
  const PALE = gloss(0xa9c4d6, 'blue'), NAVY = gloss(0x23304a, 'blue'), POST = gloss(0xe9e9e4); BOX(m, S, 0.85, 1.35, 3.5, 4.75, y, y + 0.42, PALE); BOX(m, S, 0.95, 1.6, 5.5, 6.2, y, y + 0.85, NAVY); if (m.level < 2) return;
  for (const [u, o] of [[0.85, 7.25], [4.2, 7.25]]) BOX(m, S, u - 0.05, u + 0.05, o - 0.05, o + 0.05, y, y + 1.05, POST);
  const [x, , z] = S.at(-1.7, 4.7, 0); m.mesh.lathe({ x, z, sides: 20, rings: [[1.3, 22.7], [1.33, 23.02], [1.26, 23.05], [0.01, 23.08]], ...gloss(0x3f9aa0, 'blue') });
}

export const AGNES_SCHOOL = { 234332491: built(walls, roof, things, outside, bed, (m) => grow(m, 'agnesschool')) };
