// The Old Town Inn, Old Town, St Mary's (OpenStreetMap 112445592): a low inn of brown granite under slates, in three long ranges side by side with two wings that hold a small court open to the road.
// Read from P48 (2019: the range before the court, its gabled doorway, the south wing) and P1545 (later: the north wing with its sign), both solved with the laser survey within about 1.5 pixels.
// Seen in no photograph, so judged: the backs, the south and north sides and every window in them, the middle and west ranges below their roofs (whose shapes are the survey's), where the garden wall ends at the right.
// M: u runs along the front over the court from the south wing to the north one, o out of it to the road. N: the same along the north wing's front. Heights are metres over mean sea level.
import { block, chance, gutter, pipe, ridge } from '../kit.js';
import { plant } from '../garden.js';
import { cafeTable, leaningBoard, slatChair } from '../kit-outdoor.js';
import { lin } from '../looks.js';
import { Frame } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { OLD, gloss, lineWall, of } from './garrisongate.js';
import { lettering } from './lettering.js';
import { rubble } from './oldtownstreet.js';
import OWN from './own.gen.js';

const M = new Frame(1465.304, -384.115, -0.41889, -0.90804), N = new Frame(1459.975, -395.758, 0.9934, 0.11469), FOOT = 7.7, COURT = 8.13;
const WHITE = gloss(0xeceae4), BLACK = gloss(0x1d1e20, 'black'), FASCIA = gloss(0xb9b1a2), SAGE = gloss(0xa9a98f), MAROON = gloss(0x43201c, 'varnish'), STEEL = gloss(0xc9ccce, 'grey', 90), TEAL = gloss(0x0f6b66, 'grey'), INK = gloss(0x211d1f, 'black'), CHALK = gloss(0xe6e4de), HOSE = gloss(0x1f5b3a, 'grey');
const SILL = of('concrete', 0x3f444a), SLAB = of('concrete', 0x9c9488), PAVED = of('concrete', 0xa2937f), SOIL = of('concrete', 0x4d4234), TIMBER = of('boards', 0x5c4c3c), PLINTH = of('concrete', 0x94887a), LEAD = of('concrete', 0x737880), RIDGE = of('concrete', 0x7b6c50);
const tones = (...l) => l.map(lin), SAND = { ...OLD, tones: tones(0x8d7a63, 0x9c886d, 0x80705c, 0xa8916f, 0x756857, 0x93816b, 0xa58560, 0x877a6a), mortar: of('concrete', 0x87785f), look: of('coursed', 0x917f66), size: [0.44, 0.2], big: 0.07, round: 0.08, joint: 0.014, swell: 0.016, high: [0.14, 0.27], long: [0.2, 0.62], rag: 0.035, split: 0.3, vary: 0.24, lichen: { color: lin(0xb0a98e), much: 0.05 } };
const CAPS = [0x94846c, 0x85775f, 0xa08f76].map((c) => of('concrete', c));
const SLATES = { slate: [0x5d5b64, 0x66646c, 0x54535c, 0x6c6a70], growth: [0x77716a, 0x807a70, 0x6d6862, 0x8a7a55], grown: lichen({ ridge: 0.14, all: 0.06 }), gauge: 0.19, wide: 0.26, thick: 0.014 }, FAR = of('slate', 0x66656b);

const slope = (m, f, { top, foot, left, right, ...more }) => { const run = Math.hypot(foot[0] - top[0], foot[1] - top[1]), y = (v) => top[1] + ((foot[1] - top[1]) * v) / run, say = (s) => (typeof s === 'function' ? (v) => s(y(v)) : () => s); slated(m, f, { top, foot, left: say(left), right: say(right), ...SLATES, ...more }); };
const between = (a, b) => { const p = M.at(a[0], a[1], 0), q = M.at(b[0], b[1], 0); return new Frame(p[0], p[2], q[0] - p[0], q[2] - p[2]); }; // a wall from one place of M to another, left to right from outside
const long = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), box = (m, f, a, b, p, q, y, z, look, c = 0.006) => (m.level > 2 ? block(m, f, a, b, p, q, y, z, look, { back: true, c }) : m.box(f, a, b, p, q, y, z, look, { back: true, under: true }));
// fascia, soffit and gutter under an eave at [o, y], from u a to b
function eave(m, f, a, b, o, y, spout = BLACK) {
  if (m.level < 1) return; m.box(f, a, b, o - 0.06, o - 0.03, y - 0.14, y - 0.01, FASCIA, { under: true, back: true }); m.flat(f, [[a, 0, y - 0.13], [b, 0, y - 0.13], [b, o - 0.04, y - 0.13], [a, o - 0.04, y - 0.13]], [0, 0, -1], FASCIA);
  if (m.level > 2) gutter(m, f, a, b, o - 0.02, y - 0.02, spout); else if (m.level > 1) m.box(f, a, b, o - 0.02, o + 0.09, y - 0.08, y + 0.01, spout, { under: true, back: true });
}
const casement = (u0, u1, y0, y1, grid = [1, 2], more = {}) => ({ u0, u1, y0, y1, style: { split: [0.5], grid }, make: 'casement', paint: WHITE, frame: 0.06, deep: 0.12, sill: false, ajar: false, ...more });

// The roofs: where each ridge and eave lies as [o, y] in M, or in N for the north wing. What one roof hides of another is left under it.
const FR = { top: [-3.4, 12.5], front: [0.17, 10.3], valley: [-6.2, 11.05] }, MID = { top: [-9.1, 13.38], back: [-12.1, 11.05], low: [-4.65, 9.95] }, WEST = { top: [-15.3, 13.4], foot: [-18.75, 10.8] }, NO = { top: [-2.72, 12.5], front: [0.17, 10.33], back: [-5.85, 10.15] };
const A0 = [0.1, 3.06], A1 = [-1.17, 5.84], A2 = [-7.15, 1.95], RW = -4.7, TOPW = 12.75; // the south wing: where its front bends, the two corners of its end, its ridge
const gableO = (u) => A1[1] + ((u - A1[0]) * (A2[1] - A1[1])) / (A2[0] - A1[0]);

function front(m) {
  const f = M, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, fall = (FR.top[1] - FR.front[1]) / (FR.front[0] - FR.top[0]), wallTop = FR.front[1] + fall * 0.17, P0 = 5.11, P1 = 7.57, PU = 6.34, D = 1.09;
  const door = { u0: 0.74, u1: 1.67, y0: COURT + 0.03, y1: 10.16, style: 'door', leaf: 'panel', paint: MAROON, frame: MAROON, deep: 0.1, sill: false, step: false }, W = casement(3.03, 3.88, 9.24, 10.18), W2 = casement(9.5, 10.35, 9.24, 10.18);
  rubble(m, f, { u0: -0.2, u1: 13, y0: FOOT, top: [[-0.2, wallTop - 0.05], [13, wallTop - 0.05]], holes: some ? [door, W, W2] : [] }, { ...SAND, seed: 3 });
  if (some) for (const w of [W, W2]) box(m, f, w.u0 - 0.05, w.u1 + 0.05, -0.08, 0.05, w.y0 - 0.07, w.y0, SILL);
  slope(m, f, { top: FR.top, foot: FR.front, left: RW, right: (y) => 16 + 0.987 * (y - 10.4), seed: 5 }); slope(m, f, { top: FR.top, foot: FR.valley, left: RW, right: (y) => 18.08 + 1.27 * (12.5 - y), seed: 7, gauge: 0.25, wide: 0.32 });
  eave(m, f, 0.1, P0 - 0.15, FR.front[0], FR.front[1]); eave(m, f, P1 + 0.15, 12.5, FR.front[0], FR.front[1]); if (fine) ridge(m, f, RW, 18, FR.top[0], FR.top[1] + 0.06, 0.6, RIDGE, { r: 0.1 });
  // the gabled doorway
  const TOP = 11.36, EAVE = 10.2, HALF = 1.36, k = (TOP - EAVE) / HALF, g = (u) => TOP - 0.06 - Math.abs(u - PU) * k, green = { u0: 5.74, u1: 7.03, y0: COURT + 0.05, y1: 10.26, style: 'door', leaf: 'panel', leaves: 2, paint: SAGE, frame: SAGE, deep: 0.17, sill: false, step: false };
  rubble(m, f, { u0: P0, u1: P1, o: D, y0: FOOT, top: [[P0, g(P0)], [PU, g(PU)], [P1, g(P1)]], holes: some ? [green] : [] }, { ...SAND, size: [0.36, 0.25], seed: 13 });
  for (const [u, s] of [[P0, -1], [P1, 1]]) { const w = f.across(u, 0, s), a = s < 0 ? 0 : -D; rubble(m, w, { u0: a, u1: a + D, y0: FOOT, top: [[a, EAVE + 0.1], [a + D, EAVE + 0.1]], holes: [] }, { ...SAND, size: [0.36, 0.25], seed: 15 + s }); }
  const E = f.across(PU, 0, 1), V = f.across(PU, 0, -1), meet = (y) => Math.max(-0.1, (y - wallTop) / fall), OUT = D + 0.17; slope(m, E, { top: [0, TOP], foot: [HALF, EAVE], left: -OUT, right: meet, seed: 17 }); slope(m, V, { top: [0, TOP], foot: [HALF, EAVE], left: (y) => -meet(y), right: OUT, seed: 19 });
  if (!some) return;
  for (const s of [1, -1]) { const at = (x, y) => [PU + s * x, OUT, y], e = [at(0, TOP + 0.03), at(HALF + 0.03, EAVE + 0.005), at(HALF + 0.03, EAVE - 0.13), at(HALF - 0.16, EAVE - 0.13), at(HALF - 0.2, EAVE + 0.02), at(0, TOP - 0.17)]; // the white boards up the gable, each ending in a square foot
    m.flat(f, [e[0], e[1], e[2], e[3], e[4]], [0, 1, 0], WHITE); m.flat(f, [e[0], e[4], e[5]], [0, 1, 0], WHITE); m.flat(f, [e[5], e[4], [e[4][0], D, e[4][2]], [e[5][0], D, e[5][2]]], [0, 0, -1], WHITE); m.flat(f, [e[3], e[2], [e[2][0], D, e[2][2]], [e[3][0], D, e[3][2]]], [0, 0, -1], WHITE); m.flat(f, [e[4], e[3], [e[3][0], D, e[3][2]], [e[4][0], D, e[4][2]]], [-s, 0, 0], WHITE); m.flat(f, [e[1], e[2], [e[2][0], 0.1, e[2][2]], [e[1][0], 0.1, e[1][2]]], [s, 0, 0], WHITE); }
  if (fine) ridge(m, E, -OUT, 1.5, 0, TOP + 0.06, 0.85, RIDGE, { r: 0.09 });
  box(m, f, 5.44, 7.27, D - 0.1, D + 0.035, 10.27, 10.52, TIMBER, 0.03); box(m, f, 5.7, 7.07, D - 0.17, D + 0.1, FOOT, COURT + 0.05, PLINTH); if (!fine) return;
  // on the doorway: the bill of fare, the blue plate with its white disc
  box(m, f, 5.9, 6.2, D - 0.13, D - 0.1, 9.2, 9.72, INK); scrawl(m, f, 5.92, 6.18, D - 0.095, 9.66, 9.26, 9); box(m, f, 5.42, 5.67, D + 0.0, D + 0.035, 9.44, 9.8, gloss(0x2a49a5, 'blue')); { const c = Array.from({ length: 8 }, (_, i) => [5.545 + 0.09 * Math.cos((i + 0.5) * 0.7854), D + 0.04, 9.64 + 0.09 * Math.sin((i + 0.5) * 0.7854)]); m.flat(f, c, [0, 1, 0], WHITE); for (const y of [9.5, 9.47]) m.flat(f, [[5.49, D + 0.04, y], [5.6, D + 0.04, y], [5.6, D + 0.04, y + 0.014], [5.49, D + 0.04, y + 0.014]], [0, 1, 0], WHITE); }
  // the hanging basket on its bracket, the folded parasol by the red door, the rain pipe in the corner
  m.mesh.bar(f.at(2.37, 0.03, 9.95), f.at(2.37, 0.03, 9.6), 0.014, BLACK, 5); m.mesh.bar(f.at(2.37, 0.03, 9.66), f.at(2.37, 0.28, 9.72), 0.01, BLACK, 5); { const [x, , z] = f.at(2.4, 0.2, 0); m.mesh.lathe({ x, z, sides: near ? 14 : 7, rings: [[0.001, 9.44], [0.1, 9.46], [0.17, 9.56], [0.18, 9.6], [0.001, 9.6]], ...of('concrete', 0x3c2c20) }); }
  m.mesh.bar(f.at(0.98, 0.75, COURT), f.at(0.45, 0.12, 9.9), 0.022, BLACK, 7); { const P = (t, r, i, n) => { const a = (i / n) * 6.2832, w = [0.98 - 0.53 * t, 0.75 - 0.63 * t, COURT + 1.77 * t]; return f.at(w[0] + Math.cos(a) * r, w[1] + Math.sin(a) * r * 0.6, w[2]); }, n = near ? 12 : 6, R = [[0.42, 0.17], [0.55, 0.16], [0.8, 0.1], [0.97, 0.035]]; for (let j = 1; j < R.length; j++) for (let i = 0; i < n; i++) m.mesh.poly([P(R[j - 1][0], R[j - 1][1] * (i % 2 ? 0.7 : 1), i, n), P(R[j - 1][0], R[j - 1][1] * (i % 2 ? 1 : 0.7), i + 1, n), P(R[j][0], R[j][1], i + 1, n), P(R[j][0], R[j][1], i, n)], INK); }
  pipe(m, f, 0.24, 0, COURT, 10.2, BLACK, 0.17);
}

// Lines of writing too small to read: strokes of chalk, word by word.
function scrawl(m, f, u0, u1, o, top, foot, rows, look = CHALK) { if (m.level < 3) return; const h = (top - foot) / rows; for (let i = 0; i < rows; i++) for (let u = u0 + 0.02 * chance(i), j = 0; u < u1 - 0.03 - 0.06 * chance(i * 3.7); j++) { const w = 0.015 + 0.045 * chance(i * 7.1 + j * 3.3), y = top - i * h; m.flat(f, [[u, o, y - h * 0.5], [Math.min(u1, u + w), o, y - h * 0.5], [Math.min(u1, u + w), o, y - h * 0.1], [u, o, y - h * 0.1]], [0, 1, 0], look); u += w + 0.012; } }

function southWing(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, S = M.across(A0[0], 0, 1), K = between(A1, A0), E = between(A2, A1), B = M.across(A2[0], 0, -1), KL = long(A1, A0), EL = long(A2, A1), eaveY = 10.3, TOP = 10.36;
  // the long front slope, and the three-cornered one where the wall bends back from the road
  const RO = gableO(RW); slope(m, S, { top: [RW - A0[0], TOPW], foot: [0.17, eaveY], left: (y) => -RO + ((RO - A0[1]) * (TOPW - y)) / (TOPW - eaveY), right: 8.2, seed: 23 });
  { const r = M.at(RW, RO, 0), d = [r[0] - K.x, r[2] - K.z], u = d[0] * K.t[0] + d[1] * K.t[1], o = d[0] * K.n[0] + d[1] * K.n[1], t = (y) => (TOPW - y) / (TOPW - eaveY); slope(m, K, { top: [o, TOPW], foot: [0.17, eaveY], left: (y) => u + (-0.06 - u) * t(y) - 0.0, right: (y) => u + (KL + 0.05 - u) * t(y), seed: 29 }); }
  slope(m, B, { top: [A2[0] - RW, TOPW], foot: [0.15, 10.9], left: -8.2, right: (y) => gableO(RW + ((TOPW - y) * (A2[0] - RW)) / (TOPW - 11)) + 0.06, seed: 31, gauge: 0.25, wide: 0.32 });
  rubble(m, S, { u0: -A0[1], u1: 0.2, y0: FOOT, top: [[-A0[1], TOP], [0.2, TOP]], holes: [] }, { ...SAND, seed: 33 }); rubble(m, K, { u0: 0, u1: KL, y0: FOOT, top: [[0, TOP], [KL, TOP]], holes: [] }, { ...SAND, seed: 35 });
  const at = (u) => (EL * (u - A2[0])) / (A1[0] - A2[0]); rubble(m, E, { u0: 0, u1: EL, y0: FOOT, top: [[0, 10.95], [at(RW), TOPW - 0.05], [EL, TOP]], holes: some ? [casement(1.2, 2.1, 9.2, 10.2), casement(4.3, 5.2, 9.2, 10.2)] : [] }, { ...SAND, seed: 37 });
  m.wall(B, { u0: -7, u1: A2[1], y0: FOOT, top: [[-7, 10.97], [A2[1], 10.97]], look: SAND.look, holes: some ? [casement(-5.6, -4.6, 9.2, 10.2), casement(-2.2, -1.2, 9.2, 10.2)] : [] });
  eave(m, S, -A0[1], -0.1, 0.17, eaveY); eave(m, K, -0.06, KL, 0.17, eaveY); if (some) for (const [u, v, a, b] of [[0, at(RW), 10.97, TOPW], [at(RW), EL, TOPW, 10.38]]) m.flat(E, [[u, 0.05, a + 0.02], [v, 0.05, b + 0.02], [v, 0.05, b - 0.15], [u, 0.05, a - 0.15]], [0, 1, 0], FASCIA);
  if (!fine) return; ridge(m, S, -RO, 8, RW - A0[0], TOPW + 0.06, 0.5, RIDGE, { r: 0.1 });
  { const [x, , z] = M.at(RW, -2.55, 0); m.mesh.lathe({ x, z, sides: near ? 16 : 8, rings: [[0.09, TOPW - 0.05], [0.09, TOPW + 0.16], [0.14, TOPW + 0.17], [0.14, TOPW + 0.26], [0.07, TOPW + 0.32], [0.001, TOPW + 0.33]], ...STEEL }); }
  m.lamp(K, 0.55, 0, 10.05, BLACK);
  // the hose in its coil near the corner
  const n = near ? 22 : 9; for (let k = 0; k < (near ? 3 : 1); k++) for (let i = 0; i < n; i++) { const p = (j) => { const a = (j / n) * 6.2832; return S.at(-1.75 + Math.cos(a) * (0.2 + 0.03 * k), 0.06 + 0.035 * k, 9.45 + Math.sin(a) * (0.27 + 0.02 * k)); }; m.mesh.bar(p(i), p(i + 1), near ? 0.016 : 0.05, HOSE, near ? 6 : 4); }
}

function northWing(m) {
  const f = N, some = m.level > 0.5, fine = m.level > 1, L = 12.45, W = -11.2, top = NO.front[1] + 0.08;
  const door = { u0: 4.09, u1: 5.6, y0: COURT + 0.03, y1: 10.2, style: 'door', leaf: 'glazed', leaves: 1, panes: [1, 1], paint: WHITE, frame: WHITE, deep: 0.09, sill: false, step: false }, win = casement(5.6, 6.8, 9.2, 10.2, [1, 2], { deep: 0.09 });
  rubble(m, f, { u0: -1, u1: L, y0: FOOT, top: [[-1, top], [L, top]], holes: some ? [door, win] : [] }, { ...SAND, tones: tones(0x9c8a73, 0xaa977c, 0x8d7d69, 0xb39a77, 0x83766a, 0xa39482), seed: 43 }); if (some) box(m, f, 5.6, 6.86, -0.08, 0.05, 9.13, 9.2, SILL);
  slope(m, f, { top: NO.top, foot: NO.front, left: W, right: L + 0.06, seed: 45 }); slope(m, f, { top: NO.top, foot: NO.back, left: W, right: L + 0.06, seed: 47, gauge: 0.25, wide: 0.32 }); eave(m, f, -0.3, L, NO.front[0], NO.front[1]);
  const e = f.across(L, 0, 1); rubble(m, e, { u0: 0, u1: 5.67, y0: FOOT, top: [[0, top - 0.03], [-NO.top[0], NO.top[1] - 0.06], [5.67, 10.28]], holes: [] }, { ...SAND, seed: 49 });
  m.wall(f.back(0, 0), { u0: -L, u1: 9.1, o: 5.67, y0: FOOT, top: [[-L, 10.24], [9.1, 10.24]], look: SAND.look, holes: some ? [casement(-10.4, -9.4, 9.1, 10.05), casement(-7, -6, 9.1, 10.05), casement(-3.4, -2.4, 9.1, 10.05), casement(1.4, 2.4, 9.1, 10.05)] : [] });
  if (some) for (const [a, b, p, q] of [[0, 2.72, NO.front[1] - 0.02, NO.top[1]], [2.72, 5.82, NO.top[1], NO.back[1]]]) m.flat(e, [[a - 0.1, 0.05, p + 0.03], [b, 0.05, q + 0.03], [b, 0.05, q - 0.13], [a - 0.1, 0.05, p - 0.13]], [0, 1, 0], FASCIA);
  if (!fine) return; ridge(m, f, W + 0.5, L + 0.05, NO.top[0], NO.top[1] + 0.06, 0.75, RIDGE, { r: 0.1 }); m.skylight(f, { u0: 3.95, u1: 4.85, mid: NO.top[0], ridge: NO.top[1], o: NO.front[0], y: NO.front[1], from: 0.3, to: 0.56, bar: true });
  // the sign: dark letters on green, a compass rose in the O
  const a = 7.48, b = 8.92, y0 = 8.66, y1 = 10.06, o = 0.055; box(m, f, a, b, 0, 0.05, y0, y1, TEAL); const put = (w, mid, y, high, wide) => { lettering(m, f, w, { mid: mid + 0.006, o: o + 0.003, y: y - 0.006, high, wide, look: gloss(0x8fa39c) }); lettering(m, f, w, { mid, o: o + 0.006, y, high, wide, look: gloss(0x2a1a1a, 'brown') }); };
  put('inn the', 7.9, 9.8, 0.13, 0.28); put('inn ld', 8.27, 9.56, 0.17, 0.27); put('inn town', 8.44, 9.21, 0.17, 0.56); put('inn inn', 8.26, 8.86, 0.27, 0.62);
  const n = m.level > 2 ? 32 : 12, c = [7.94, 9.55], ring = (r0, r1, sx, look, h) => { for (let i = 0; i < n; i++) { const p = (r, j) => { const t = (j / n) * 6.2832; return [c[0] + Math.cos(t) * r * sx, o + h, c[1] + Math.sin(t) * r]; }; m.flat(f, [p(r0, i), p(r1, i), p(r1, i + 1), p(r0, i + 1)], [0, 1, 0], look); } }; ring(0.001, 0.13, 0.85, gloss(0xe9ece6), 0.002); ring(0.125, 0.175, 0.85, gloss(0x2a1a1a, 'brown'), 0.007);
  for (const t of [0, 1.5708]) { const [x, y] = [Math.cos(t), Math.sin(t)], w = 0.005; m.flat(f, [[c[0] - x * 0.19 - y * w, o + 0.009, c[1] - y * 0.22 - x * w], [c[0] + x * 0.19 - y * w, o + 0.009, c[1] + y * 0.22 - x * w], [c[0] + x * 0.19 + y * w, o + 0.009, c[1] + y * 0.22 + x * w], [c[0] - x * 0.19 + y * w, o + 0.009, c[1] - y * 0.22 + x * w]], [0, 1, 0], gloss(0x2a1a1a, 'brown')); }
}

// The two ranges behind, whose roofs alone are known, and the low north-west end.
function behind(m) {
  const f = M, some = m.level > 0.5, fine = m.level > 1, plain = { gauge: 0.25, wide: 0.34 }, look = SAND.look, pane = (u, y = 9.2) => casement(u, u + 1, y, y + 1);
  const wide = (top, foot, left, right, seed) => { if (m.level > 2) slope(m, f, { top, foot, left, right, ...plain, seed }); else { const s = Math.sign(foot[0] - top[0]), k = (top[1] - foot[1]) / Math.abs(foot[0] - top[0]); m.flat(f, [[left, ...top], [right, ...top], [right, ...foot], [left, ...foot]], [0, s * k, 1], { ...FAR, whole: true }); } };
  wide(MID.top, FR.valley, -4.95, 22, 51); wide(MID.top, MID.low, 21.95, 25.5, 53); wide(MID.top, MID.back, -4.95, 20.1, 55); wide(MID.top, [-12.85, 10.5], 20.05, 25.5, 56); wide(WEST.top, MID.back, -3.05, 16.9, 57); wide(WEST.top, WEST.foot, -3.05, 16.9, 59);
  const S = (u) => f.across(u, 0, -1), T = (u) => f.across(u, 0, 1); // ends that look south (their u is o) and north (theirs is -o)
  m.wall(S(-4.9), { u0: -12.1, u1: -6.2, y0: FOOT, top: [[-12.1, 11.0], [-9.1, 13.33], [-6.2, 11.0]], look, holes: some ? [pane(-9.6, 9.3)] : [] }); m.wall(S(-3), { u0: -18.6, u1: -12.1, y0: FOOT, top: [[-18.6, 10.85], [-15.3, 13.35], [-12.1, 11.0]], look, holes: some ? [pane(-15.8, 9.3)] : [] });
  m.wall(T(25.45), { u0: 4.79, u1: 12.7, y0: FOOT, top: [[4.79, 10.0], [9.1, 13.33], [12.7, 10.55]], look, holes: some ? [pane(6.6), pane(10)] : [] }); m.wall(f, { u0: 22, u1: 25.45, o: -4.79, y0: FOOT, top: [[22, 10.0], [25.45, 10.0]], look });
  const W = f.back(0, 0); m.wall(W, { u0: -20.1, u1: 3, o: 18.55, y0: FOOT, top: [[-20.1, 10.45], [-16.8, 10.9], [3, 10.9]], look, holes: some ? [pane(-14.5), pane(-10), pane(-5.5), pane(-1)] : [] }); m.wall(W, { u0: -25.45, u1: -20, o: 12.7, y0: FOOT, top: [[-25.45, 10.55], [-20, 10.55]], look, holes: some ? [pane(-23.6)] : [] });
  // the lean-to at the north-west
  m.wall(T(16.85), { u0: 12.1, u1: 18.6, y0: 10.5, top: [[12.1, 11.0], [15.3, 13.35], [18.6, 10.85]], look }); m.flat(f, [[16.85, -12.3, 12.1], [16.85, -18.72, 12.1], [20.25, -18.72, 10.5], [20.25, -12.3, 10.5]], [0.47, 0, 1], { ...FAR, whole: true }); m.wall(T(20.1), { u0: 12.7, u1: 18.55, y0: FOOT, top: [[12.7, 10.5], [18.55, 10.5]], look, holes: some ? [pane(15)] : [] });
  m.flat(f, [[16.85, -18.58, 10.8], [20.1, -18.58, 10.4], [16.85, -18.58, 12.1]], [0, -1, 0], look); m.flat(f, [[16.85, -12.45, 10.8], [20.1, -12.45, 10.4], [16.85, -12.45, 12.1]], [0, 1, 0], look);
  if (fine) { ridge(m, f, -4.95, 25.5, MID.top[0], MID.top[1] + 0.06, 0.75, RIDGE, { r: 0.1 }); ridge(m, f, -3.05, 16.9, WEST.top[0], WEST.top[1] + 0.06, 0.7, RIDGE, { r: 0.1 }); }
}

const LEFT = [[1.62, 5.92], [0.45, 5.17], [-0.72, 5.2]], RIGHT = [[2.9, 6.42], [3.55, 6.98], [4.15, 7.52], [5.25, 8.72], [6.25, 10.0], [6.72, 10.72]];
function court(m) {
  const f = M, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, flat = (p, y, look) => m.flat(f, p.map(([u, o]) => [u, o, y]), [0, 0, 1], look), OL = { ...SAND, high: [0.16, 0.34], long: [0.24, 0.62], swell: 0.03, rag: 0.05, joint: 0.012 };
  flat([[0.1, 0], [12.8, 0], [7.0, 9.7], [3.0, 5.9], [1.6, 5.0], [0.1, 3]], COURT, PAVED); flat([[1.72, 6.17], [2.84, 6.7], [3.0, 5.6], [1.55, 4.9]], COURT + 0.015, SLAB); if (some) m.flat(f, [[1.5, 6.06, FOOT], [2.95, 6.74, FOOT], [2.95, 6.74, COURT + 0.015], [1.5, 6.06, COURT + 0.015]], [0.42, -0.9, 0].map((v) => -v), SLAB);
  lineWall(m, f, [...LEFT].reverse(), { foot: 7.6, top: [8.95, 8.88], wide: 0.42, seed: 61, how: OL, cap: CAPS }); lineWall(m, f, RIGHT, { foot: 7.6, top: [8.86, 8.86], wide: 0.45, seed: 67, how: { ...OL, high: [0.2, 0.42], long: [0.3, 0.8] }, cap: CAPS });
  // the earth of the beds behind the walls, and along the front
  const bed = (p, y) => { flat(p, y, SOIL); if (some) p.forEach((a, i) => { const b = p[(i + 1) % p.length], n = [b[1] - a[1], a[0] - b[0], 0]; for (const s of [1, -1]) m.flat(f, [[...a, COURT - 0.1], [...b, COURT - 0.1], [...b, y], [...a, y]], n.map((v) => v * s), CAPS[1]); }); };
  bed([[-0.72, 5.3], [0.45, 5.3], [1.62, 5.95], [1.85, 5.0], [0.9, 4.1], [0.1, 3.06]], 8.74); bed([[2.95, 6.4], [4.15, 7.5], [6.3, 10.0], [7.05, 9.3], [5.1, 6.9], [3.5, 5.55]], 8.68); if (some) flat([[1.9, 0.02], [5.05, 0.02], [5.05, 0.8], [1.9, 0.7]], COURT + 0.03, SOIL);
  if (!some) return;
  // the step of concrete under the left wall, the gatepost
  const g = between(LEFT[1], LEFT[0]); m.box(g, 0.15, 1.42, 0.2, 0.3, 7.6, 8.27, PLINTH); box(m, f, 1.62, 1.72, 5.62, 5.72, 7.9, 8.93, of('boards', 0x7f6d58), 0.008); if (!fine) return;
  // tables and chairs, and the round one by the red door
  cafeTable(m, f, 1.45, 2.75, COURT, { l: 1.5 }); cafeTable(m, f, 3.15, 2.0, COURT); cafeTable(m, f, 4.2, 2.1, COURT); for (const [u, o, t] of [[2.5, 3.55, 2.5], [1.45, 3.5, 3.1], [0.7, 2.2, 0.4], [1.75, 2.05, 0.1], [3.15, 2.7, 3.2], [3.3, 1.35, 0], [4.15, 2.8, 2.8], [4.35, 1.45, 0.1]]) slatChair(m, f, u, o, COURT, t);
  cafeTable(m, f, 1.2, 1.0, COURT, { l: 0.62, round: true });
  // the white board in the left bed, and the black one by the doorway
  const K = between(A1, A0), white = (b) => { const put = (w, y, high, wide, mid = 0.48) => lettering(m, b, w, { mid, o: 0.004, y, high, wide, look: INK }); put('inn oti', 9.66, 0.1, 0.26); put('inn oldtown', 9.53, 0.066, 0.6); put('inn pub food', 9.37, 0.045, 0.52); put('inn cask', 9.27, 0.055, 0.36); put('inn beer', 9.16, 0.05, 0.5); put('inn function', 9.07, 0.05, 0.56); put('inn superior', 8.95, 0.05, 0.56); }; leaningBoard(m, K, { u0: 0.12, u1: 0.84, o: 0.34, y0: 8.72, y1: 9.83, lean: 0.16, look: WHITE }, white);
  const black = (b) => { ['old town inn', 'food served daily', 'a great selection', 'of cider real ales', 'to enjoy in one of', 'our beer gardens', 'we also serve an', 'amazing sunday', 'roast'].forEach((w, i) => lettering(m, b, `inn ${w}`, { mid: 8.27, o: 0.004, y: 9.25 - i * 0.1, high: 0.05, wide: [0.4, 0.5, 0.5, 0.53, 0.52, 0.5, 0.5, 0.44, 0.24][i], look: CHALK })); }; leaningBoard(m, f, { u0: 7.95, u1: 8.6, o: 1, y0: COURT, y1: 9.4, lean: 0.12, look: INK }, black);
  box(m, f, 8.95, 9.6, 0.02, 0.06, 8.6, 8.64, STEEL);
}

// The two cabbage palms: [u, o, y, size] of each head. The big one by the gate hangs full of old flower stalks (P48, P1545), the small one stands at the court's far side.
const BARK = of('concrete', 0x8a7560), PALMS = [
  { at: [1.57, 5.1], foot: 8.7, fork: 9.98, r: 0.125, heads: [[1.62, 5.1, 11.35, 1.55], [0.95, 5.0, 11.15, 1.4], [2.3, 5.1, 11.3, 1.45], [2.65, 5.3, 10.75, 1.2], [1.3, 5.6, 11.0, 1.35], [1.95, 4.5, 11.2, 1.35], [0.75, 5.4, 10.75, 1.1], [1.7, 5.5, 10.45, 0.9]], plumes: [[0.5, 5.2, 11.0], [0.75, 5.5, 11.35], [1.25, 5.6, 11.35], [0.6, 5.0, 10.6], [2.95, 5.2, 10.7], [2.75, 5.4, 11.1], [2.9, 5.0, 10.35], [1.75, 5.7, 11.5], [0.85, 4.6, 10.8], [2.2, 4.4, 10.9], [2.35, 5.6, 10.9]] },
  { at: [8.9, 1.9], foot: 8.0, fork: 9.45, r: 0.1, heads: [[8.9, 1.9, 9.95, 1.35]], plumes: [] },
];
function growth(m) {
  const near = m.level > 2, fine = m.level > 1, rows = [], at = ([u, o, y]) => { const [x, , z] = M.at(u, o, 0); return [x, z, y]; }; if (m.level < 1) return;
  for (const { at: [u, o], foot, fork, r, heads, plumes } of PALMS) {
    const S = near ? 12 : 5; m.mesh.bar(M.at(u, o, foot - 0.3), M.at(u, o, foot + 0.3), r * 1.3, BARK, S); m.mesh.bar(M.at(u, o, foot + 0.2), M.at(u, o, fork), r, BARK, S);
    heads.forEach(([a, b, y, s], i) => { if (!fine && i > 2) return; if (fine && heads.length > 1) { const knee = [u + (a - u) * 0.65, o + (b - o) * 0.65, fork + (y - fork) * 0.5]; m.mesh.bar(M.at(u, o, fork - 0.1), M.at(...knee), r * 0.55, BARK, near ? 8 : 4); m.mesh.bar(M.at(...knee), M.at(a, b, y - 0.1), r * 0.42, BARK, near ? 7 : 4); } rows.push([heads.length > 1 ? 'darkcrown' : 'crown', ...at([a, b, y]), s * (fine ? 1 : 1.3), i * 1.7 + u, 0]); });
    if (fine) plumes.forEach((p, i) => { if (near || i % 2) rows.push(['tanplume', ...at(p), 0.62, i * 2.3, 0]); });
  }
  plant(m.mesh, rows, fine ? m.level : 1, true); const own = OWN.gardens.oldtowninn ?? []; plant(m.mesh, fine ? own : own.filter(([k], i) => k === 'bush' || i % 4 === 0), m.level);
}

export const OLD_TOWN_INN = { 112445592: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); front(m); southWing(m); northWing(m); behind(m); court(m); growth(m); } };
