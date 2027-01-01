// The curved shop where the Parade meets Silver Street, Hugh Town, opposite Tideline (OpenStreetMap 339433113), as it was in June 2018 (P45): granite piers, grey slates hung over two bowed shop windows, a flat roof. The Tamarisk Gallery has the
// left window, painted light blue, and t'shirts the right one. P113 (2011, all brown then) gave the slates, the slabs under the windows and the straight wall on the Parade; P219 the wall on Silver Street. The curve is a run of flat pieces: its
// circle, piers and both cameras were solved together (1.6 and 3.4 pixels); it agrees with the laser survey, and the map's outline lies 1 m too far north.
// Judged: the upper window on Silver Street, of which one end shows, the narrow slated strip by The Galley, the walls behind, the goods in the windows. Left out: people, cars, flags across the street, the day's blackboards.
// All is set 0.15 m higher than measured, as the survey's ground is (bishopandwolf.js). Heights are above mean sea level.
import { block } from '../kit.js';
import { Frame } from '../parts.js';
import { between, built, gloss, hexes, of, raised } from '../kit/basics.js';
import { lichenedStack } from '../kit/chimneys.js';
import { bentPipe } from '../kit/fittings.js';
import { roundPot, scrollTable, wallPot, whiteChair } from '../kit/furniture.js';
import { kerbedPavement } from '../kit/ground.js';
import { lettering } from '../kit/lettering.js';
import { set, tubPalm } from '../kit/planting.js';
import { overhungLid } from '../kit/roofs.js';
import { paintedGable } from '../kit/shopfronts.js';
import { hungSlates, uprightBoards, wallFace } from '../kit/walls.js';
import { shopGoods } from '../kit/windows.js';

const V = [[286.13, -531.09], [284.89, -530.96], [283.71, -530.56], [282.65, -529.91], [281.76, -529.05], [281.24, -528.32], [280.59, -526.70], [280.46, -525.79], [280.54, -524.61], [280.88, -523.48], [281.46, -522.44], [282.25, -521.56]], SILVER = [284.84, -518.65], PARADE = [290.98, -530.36], BACK = [290.75, -525.6];
const FOOT = 2.9, UP = 0.15, EAVE = 8.93, LEDGE = 4.08, HEAD = 6.0, TOP = 6.34;
const BLUE = gloss(0x5b9db4, 'blue'), DARK = gloss(0x2a1d1c, 'brown'), FRAME = gloss(0x35272b, 'brown'), BOARD = gloss(0x7d5a51, 'brown', 170), PIPE = gloss(0x583c34, 'brown', 150), WHITE = gloss(0xe9e7e0), PALE = of('render', 0xd9d6cc), IRON = gloss(0x25262a, 'black'), SHELF = of('slate', 0x6c6f70), LIME = of('render', 0xcfcabd), POT = gloss(0x4f7d68, 'sage'), DOLPHIN = gloss(0x3f8fc4, 'blue');
const STONE = { tones: hexes([0x8c8173, 0x82786c, 0x978b7c, 0x7a7065, 0x958069, 0x878076, 0x9f9385, 0x887660]), look: of('coursed', 0x95836e), mortar: of('concrete', 0x857a6a), high: [0.2, 0.42], long: [0.28, 0.66], rag: 0.03, joint: 0.009, vary: 0.18, swell: 0.014, rough: 0.014, split: 0.3 };
const SLATES = { size: [0.16, 0.135], uneven: 0.3, hung: of('slate', 0x7f8484), tones: [[0x868b8b, 0.38], [0x787d7e, 0.24], [0x989c99, 0.22], [0x89867c, 0.11], [0x686d6f, 0.05]].map(([c, s]) => [of('slate', c).color, s]) }, SLABS = { tones: [0x777a7c, 0x6a6d70, 0x84878a, 0x5f6265], look: of('slate', 0x73767a), wide: 0.25, joint: of('concrete', 0x4a4b4c) };
const piece = (i) => between(V[i], V[i + 1]);

// A stretch of shop window: slabs, a ledge of slate, glass with a light over it between posts of `paint`, its name board, and slates hung above round an upper window. up: [from u, to u, where it is divided] or null; low, y: other heights for the ledge and the board.
function bay(m, g, L, { paint, fascia = paint, up = null, seed, ends = [0.05, 0.05], sill = LEDGE, head = HEAD, top = TOP, foot = 7.11}) {
  const fine = m.level > 1, near = m.level > 2, holes = up ? [{ u0: up[0], u1: up[1], y0: foot, y1: 8.57, style: { split: up.slice(2).map((u) => (u - up[0]) / (up[1] - up[0])), vent: Array(up.length - 1).fill(0.725), head: [1, 1], curtains: false }, make: 'casement', paint: FRAME, frame: up.length > 2 || L > 1.5 ? 0.09 : 0.075, deep: 0.05, ajar: false, sill: false }] : [];
  uprightBoards(m, g, { u0: 0, u1: L, o: -0.02, y0: FOOT, top: [[0, sill - 0.06], [L, sill - 0.06]], ...SLABS, seed }); m.box(g, -0.02, L + 0.02, -0.1, 0.09, sill - 0.07, sill + 0.01, paint === DARK ? of('concrete', 0xb9b9b4) : SHELF, { under: true });
  m.window(g, -0.06, { u0: 0, u1: L, y0: sill, y1: head, style: { split: [], vent: [0.825], head: [1, 1], curtains: false }, make: 'casement', paint, frame: 0.055, ajar: false }); for (const [a, b] of [[0, ends[0]], [L - ends[1], L]]) m.box(g, a, b, -0.1, 0.025, sill, head + 0.02, paint, { back: true });
  m.box(g, -0.005, L + 0.005, -0.06, 0.04, head - 0.01, top, fascia, { under: true }); hungSlates(m, g, { u0: 0, u1: L, y0: top, y1: EAVE, holes, seed, ...SLATES }); if (fine && up) m.box(g, up[0] - 0.04, up[1] + 0.04, 0, 0.075, foot - 0.05, foot, of('render', 0x8f9496), { under: true });
  if (near && up) { const c = of('render', 0xd5d8dc); m.flat(g, [[up[0] + 0.1, -0.005, foot + 0.1], [up[1] - 0.1, -0.005, foot + 0.1], [up[1] - 0.1, -0.005, 8.14], [up[0] + 0.1, -0.005, 8.14]], [0, 1, 0], c); m.flat(g, [[up[0] + 0.1, 0.018, 8.24], [up[1] - 0.1, 0.018, 8.24], [up[1] - 0.1, 0.018, 8.47], [up[0] + 0.1, 0.018, 8.47]], [0, 1, 0], c); } // blinds are down behind them
  if (paint !== BLUE) { shopGoods(m, g, -0.05, { sill: [0.12, L - 0.12, sill + 0.06, 0.28], seed: seed * 3 }); return; } if (!near) return;
  // the gallery shows pictures of sea and sand in white frames, leaning on the sill
  const n = L > 1.6 ? 2 : 1, shade = [[0xa9c3cd, 0x6fa9b8, 0xcdbf97], [0xc4cdd2, 0x86b3ae, 0xd9cda9], [0x9fb4c4, 0x5f93ab, 0xb7ab86]]; for (let i = 0; i < n; i++) { const k = seed * 7 + i * 3, w = 0.44 + 0.07 * (k % 3), h = 0.42 + 0.06 * ((k * 2) % 3), c = (L * (i + 0.5)) / n + 0.06 * ((k % 3) - 1), y = sill + 0.07, [a, b, d] = shade[k % 3], q = (u, y0, y1, o, hex) => m.flat(g, [[c - u, o, y0], [c + u, o, y0], [c + u, o, y1], [c - u, o, y1]], [0, 1, 0], of('render', hex)); q(w / 2, y, y + h, -0.044, 0xe6e6e1); q(w / 2 - 0.06, y + 0.06, y + h - 0.06, -0.041, a); q(w / 2 - 0.06, y + 0.06, y + h * 0.58, -0.038, b); q(w / 2 - 0.06, y + 0.06, y + h * 0.33, -0.035, d); }
}
const pier = (m, g, u0, u1, seed, o = 0.03) => { wallFace(m, g, { u0, u1, o, y0: FOOT, top: [[u0, EAVE], [u1, EAVE]], stone: m.level > 2 ? STONE : { ...STONE, swell: 0, split: 0, rough: 0, high: [0.3, 0.46], long: [0.4, 0.8] }, seed }); for (const [u, s] of [[u0, -1], [u1, 1]]) m.flat(g, [[u, -0.12, FOOT], [u, o, FOOT], [u, o, EAVE], [u, -0.12, EAVE]], [s, 0, 0], STONE.look); };
const pipe = (m, g, u, o = 0.1) => bentPipe(m, g, [[u, 0.26, 8.95], [u, o, 8.68], [u, o, 3.45]], PIPE, 0.045);

function shop(m) {
  const fine = m.level > 1, near = m.level > 2, L = (i) => piece(i).long, G = (i) => piece(i).f;
  // the gallery's bowed window, the doorway between two piers, and the t'shirts' window
  for (let i = 0; i < 4; i++) bay(m, G(i), L(i), { paint: BLUE, seed: 3 + i, up: i === 1 ? [0.05, L(i)] : i === 2 ? [0, L(i) - 0.05] : null, ends: [0.045, 0.045] });
  for (let i = 7; i < 11; i++) bay(m, G(i), L(i), { paint: DARK, seed: 5 + i, up: i === 8 ? [0.05, L(i)] : i === 9 ? [0, L(i) - 0.05] : null, ends: [0.08, 0.08] });
  pier(m, G(4), 0, L(4), 21); pier(m, G(6), 0, L(6), 23); middle(m, G(5), L(5));
  // the straight wall on the Parade: pier, a narrow slated strip, pier, one more window, pier with the rain pipe
  const P = between(PARADE, V[0]), p = P.f, N = P.long; pier(m, p, 0, 0.95, 31); hungSlates(m, p, { u0: 0.95, u1: 1.45, y0: FOOT, y1: EAVE, holes: [], seed: 33, ...SLATES }); pier(m, p, 1.45, N - 2.95, 35); pier(m, p, N - 1.02, N, 37); pipe(m, p, N - 0.28);
  { const a = p.at(N - 2.95, 0, 0), g = new Frame(a[0], a[2], ...p.t); bay(m, g, 1.93, { paint: BLUE, seed: 39, up: [0.03, 1.9, 0.965] }); }
  // and on Silver Street, its window higher up the hill
  const S = between(V[11], SILVER), s = S.f; pier(m, s, 0, 1.0, 41); pipe(m, s, 0.25); pier(m, s, 3.4, S.long, 43); { const a = s.at(1.0, 0, 0), g = new Frame(a[0], a[2], ...s.t); bay(m, g, 2.4, { paint: DARK, seed: 45, sill: 4.82, head: 5.5, top: 5.8, foot: 6.9, up: [0.45, 1.95, 1.65] }); }
  for (const [a, b] of [[SILVER, BACK], [BACK, PARADE]]) { const w = between(a, b); m.wall(w.f, { u0: 0, u1: w.long, y0: FOOT, top: [[0, EAVE + 0.05], [w.long, EAVE + 0.05]], look: LIME }); }
  overhungLid(m, [...V, SILVER, BACK, PARADE], { out: [...Array(12).fill(0.4), 0.02, 0.02, 0.4], y0: 8.92, y1: 9.15, rim: 0.09, look: BOARD, under: of('boards', 0x6a4b44) });
  // a stack of the same stone close behind the edge, a cowl on it
  { const g = G(4), c = [283.6, -528.0], d = [c[0] - g.x, c[1] - g.z], u = d[0] * g.t[0] + d[1] * g.t[1], o = d[0] * g.n[0] + d[1] * g.n[1]; lichenedStack(m, g, u - 0.33, u + 0.33, o - 0.35, o + 0.35, { foot: 9.05, top: 10.72, how: { ...STONE, tones: hexes([0x6f675a, 0x7d7464, 0x8a7648, 0x655e53]) }, seed: 51 }); if (fine) { block(m, g, u - 0.35, u + 0.35, o - 0.37, o + 0.37, 10.7, 10.8, of('concrete', 0x6a655b), { back: true, c: 0.02 }); m.box(g, u - 0.4, u + 0.4, o - 0.42, o + 0.42, 9.1, 9.27, of('render', 0x9b9c98), { back: true }); const [x, , z] = g.at(u, o, 0); m.mesh.lathe({ x, z, sides: near ? 12 : 6, rings: [[0.11, 10.78], [0.11, 10.88], [0.15, 10.9], [0.13, 10.96], [0.001, 11.0]], ...of('concrete', 0x77746c) }); } }
  if (fine) painted(m, G);
}

// The doorway: a white leaf folded back, a wall of white boards, the dark shop behind, a red tiled step; over it a white gable with three blue dolphins, and a broad window over that.
function middle(m, g, L) {
  const fine = m.level > 1, near = m.level > 2, d = -0.95, W = 5.66; hungSlates(m, g, { u0: 0, u1: L, y0: W, y1: EAVE, holes: [{ u0: 0.03, u1: L - 0.03, y0: 7.11, y1: 8.57, style: { split: [0.5], vent: [0.725, 0.725], head: [1, 1], curtains: false }, make: 'casement', paint: FRAME, frame: 0.085, deep: 0.05, ajar: false, sill: false }], seed: 61, ...SLATES });
  if (near) for (const [a, b] of [[0.12, L / 2 - 0.07], [L / 2 + 0.07, L - 0.12]]) m.flat(g, [[a, -0.005, 7.2], [b, -0.005, 7.2], [b, -0.005, 8.15], [a, -0.005, 8.15]], [0, 1, 0], of('render', 0xd5d8dc)); if (fine) m.box(g, 0.02, L - 0.02, 0, 0.075, 7.05, 7.11, of('render', 0x8f9496), { under: true });
  m.box(g, 0, L, d, 0.02, FOOT, 3.58, of('concrete', 0x7b2a24), { under: true }); m.flat(g, [[0, 0, 3.585], [L, 0, 3.585], [L, d, 3.585], [0, d, 3.585]], [0, 0, 1], of('concrete', 0x8c6a5a)); m.flat(g, [[0, d, W + 0.05], [L, d, W + 0.05], [L, 0.01, W + 0.05], [0, 0.01, W + 0.05]], [0, 0, -1], of('boards', 0x54463a));
  for (const [u, s] of [[0, 1], [L, -1]]) m.flat(g, [[u, d, 3.5], [u, 0.01, 3.5], [u, 0.01, W + 0.06], [u, d, W + 0.06]], [s, 0, 0], s > 0 ? PALE : of('boards', 0x5b4a3c)); m.flat(g, [[0, d, 3.5], [L, d, 3.5], [L, d, W + 0.06], [0, d, W + 0.06]], [0, 1, 0], of('render', 0x17161a));
  uprightBoards(m, g, { u0: 0.12, u1: 0.78, o: d + 0.12, y0: 3.55, top: [[0.12, W], [0.78, W]], tones: [0xd9d6cf, 0xcfccc4, 0xe0ddd6], look: PALE, joint: of('render', 0xa9a69d), wide: 0.11, seed: 9 }); m.box(g, 0.78, 0.9, d, d + 0.16, 3.55, W, of('boards', 0x6b4f38)); m.box(g, 0.9, L, d, d + 0.1, 5.4, W, of('boards', 0x6b4f38), { under: true });
  m.box(g, 0.05, 0.1, -0.75, 0.0, 3.6, 5.6, WHITE, { back: true }); m.box(g, 0, 0.05, -0.12, 0.03, 3.55, W, WHITE); m.box(g, L - 0.05, L, -0.12, 0.03, 3.55, W, WHITE); if (near) { shopGoods(m, g, d + 0.06, { sill: [0.95, L - 0.1, 3.95, 0.5], hang: [1.0, L - 0.1, 5.35, 4.7], seed: 4 }); m.box(g, 0.13, 0.145, -0.6, -0.15, 4.0, 5.3, of('render', 0xb9c4c8)); }
  paintedGable(m, g, { u0: -0.04, u1: L + 0.06, y0: W, peak: 6.64, out: 0.34, waves: 5, draw: (f, o) => { // a dolphin leaping: nose, back, fin, tail
    const leap = ([u, y], turn, k, way) => { const c = Math.cos(turn), s = Math.sin(turn), at = ([a, b]) => [u + way * k * (a * c - b * s), o, y + k * (a * s + b * c)], spine = [[-1, -0.3], [-0.6, 0.02], [-0.1, 0.16], [0.4, 0.1], [0.72, -0.06]], belly = [[-1, -0.3], [-0.6, -0.1], [-0.1, -0.08], [0.4, -0.1], [0.72, -0.14]]; for (let i = 1; i < 5; i++) m.flat(f, [belly[i - 1], belly[i], spine[i], spine[i - 1]].map(at), [0, 1, 0], DOLPHIN); for (const t of [[[0.72, -0.14], [1.0, -0.2], [0.72, -0.06]], [[-0.1, 0.15], [-0.24, 0.42], [0.16, 0.14]], [[-0.95, -0.25], [-1.3, -0.2], [-1.05, -0.36]], [[-0.95, -0.3], [-1.12, -0.66], [-0.86, -0.3]], [[0.2, -0.08], [0.02, -0.34], [0.36, -0.1]]]) m.flat(f, t.map(at), [0, 1, 0], DOLPHIN); };
    leap([L / 2 + 0.02, 6.3], 1.45, 0.19, 1); leap([L / 2 - 0.22, 6.03], 0.95, 0.2, 1); leap([L / 2 + 0.24, 6.03], 0.85, 0.2, -1); } });
}

// Names and small things: the gallery's wooden board, palms and a boat in white on the brown one, agaves in green pots on both piers, an alarm box, and the table, chair and palm that stand at the door.
function painted(m, G) {
  const near = m.level > 2, a = G(4), b = G(6), Y = 3.5; wallPot(m, a, 0.4, 0.03, 6.45, { r: 0.17, high: 0.3, look: POT }); wallPot(m, b, 0.52, 0.03, 6.45, { r: 0.17, high: 0.3, look: POT }); set(m, a, [['greyagave', 0.4, 0.17, 6.43, 0.78, 0.3]]); set(m, b, [['greyagave', 0.52, 0.17, 6.43, 0.78, 1.4]]);
  m.box(a, 0.1, 0.7, 0.03, 0.065, 4.53, 5.28, of('boards', 0xb07a4a), { under: true }); m.box(a, 0.11, 0.69, 0.065, 0.069, 4.7, 4.86, of('boards', 0x4d3226)); lettering(m, a, 'tamarisk tamarisk', { mid: 0.4, o: 0.072, y: 4.91, high: 0.09, wide: 0.46, look: of('render', 0x2c1f18) }); lettering(m, a, 'tamarisk gallery', { mid: 0.4, o: 0.074, y: 4.735, high: 0.085, wide: 0.4, look: of('render', 0xb98d5d) });
  if (near) { for (let i = 0; i < 6; i++) { const u = 0.36 + i * 0.045, y = 5.09 + 0.02 * i; m.mesh.bar(a.at(u, 0.07, y), a.at(u + 0.035, 0.07, y + 0.07), 0.004, of('render', 0x5b3a22), 3); } for (const [u, w] of [[0.4, 0.24], [0.4, 0.36]]) m.box(a, u - w / 2, u + w / 2, 0.065, 0.068, w > 0.3 ? 4.58 : 4.63, w > 0.3 ? 4.6 : 4.65, of('render', 0x4a3020)); }
  block(m, a, 0.06, 0.28, 0.03, 0.11, 8.38, 8.74, gloss(0xb47b74, 'red'), { c: 0.02 }); m.mesh.bar(a.at(0.1, 0.05, 8.38), a.at(0.02, 0.05, 8.1), 0.008, IRON, 4); m.box(a, 0.3, 0.44, 0.03, 0.12, 5.55, 5.72, gloss(0x6f9c98, 'sage'), { under: true }); m.box(a, 0.33, 0.41, 0.04, 0.1, 5.45, 5.55, gloss(0xcfd6d2));
  // the brown board: gulls, an island with two palms, a boat, the name
  const g = G(7), h = G(8), o = 0.045, W = WHITE, flat = (f, pts) => m.flat(f, pts.map(([u, y]) => [u, o, y]), [0, 1, 0], W);
  if (near) { const I = 0.6; flat(g, [[I - 0.2, 6.04], [I + 0.33, 6.04], [I + 0.2, 6.08], [I + 0.02, 6.11], [I - 0.1, 6.09]]); for (const [u, top] of [[I - 0.07, 6.38], [I + 0.06, 6.5]]) { flat(g, [[u - 0.02, 6.08], [u + 0.015, 6.08], [u + 0.012, top], [u - 0.006, top]]); for (let i = 0; i < 7; i++) { const t = -0.5 + i * 0.7, c = Math.cos(t), s = Math.sin(t); flat(g, [[u, top - 0.01], [u + 0.05 * c - 0.014 * s, top + 0.04 * s + 0.014 * c], [u + 0.095 * c, top + 0.06 * s - 0.02], [u + 0.05 * c + 0.01 * s, top + 0.03 * s - 0.012 * c]]); } }
    flat(g, [[I + 0.18, 6.1], [I + 0.32, 6.1], [I + 0.28, 6.07], [I + 0.2, 6.07]]); flat(g, [[I + 0.235, 6.11], [I + 0.3, 6.11], [I + 0.235, 6.25]]); flat(g, [[I + 0.225, 6.12], [I + 0.225, 6.22], [I + 0.185, 6.12]]); for (const [f, u, y] of [[g, 0.12, 6.2], [g, 0.24, 6.17], [g, 0.33, 6.21], [h, 1.0, 6.2], [h, 1.1, 6.21], [G(9), 0.1, 6.21], [G(9), 0.22, 6.2]]) for (const s of [-1, 1]) flat(f, [[u, y - 0.012], [u + s * 0.03, y + 0.014], [u + s * 0.05, y], [u + s * 0.028, y + 0.002]]); }
  lettering(m, h, 't shirts t', { mid: 0.2, o, y: 6.17, high: 0.11, wide: 0.11, look: W }); lettering(m, h, 't shirts shirts', { mid: 0.56, o, y: 6.1, high: 0.14, wide: 0.52, look: W }); lettering(m, g, 'island tshirt', { mid: 0.6, o: -0.04, y: 4.27, high: 0.055, wide: 0.55, look: PALE }); lettering(m, g, 'island tshirt company', { mid: 0.6, o: -0.04, y: 4.2, high: 0.035, wide: 0.32, look: PALE });
  if (near) { const q = (f, u0, u1, y0, y1, c, d = -0.055) => m.box(f, u0, u1, d, d + 0.004, y0, y1, of('render', c)); q(G(9), 0.15, 0.95, 4.55, 5.15, 0x8c2f6a); q(G(8), 0.5, 0.56, 4.15, 5.58, 0xb59a77); for (const y of [4.72, 5.28]) q(G(8), 0.1, 1.05, y, y + 0.05, 0xb59a77); q(G(7), 0.85, 1.05, 4.7, 5.3, 0x2d8fc0); }
  // at the door
  const d = G(5), L = 1.74; whiteChair(m, d, 1.18, 0.3, Y, 0.1); scrollTable(m, d, 1.95, 0.42, Y, { r: 0.3, high: 0.7, top: gloss(0xdfe2ea), look: WHITE }); for (const [u, k] of [[1.84, 'purplepetunias'], [2.02, 'redpetunias']]) set(m, d, [[k, u, 0.42, Y + 0.84, 0.2, u]]); for (const u of [1.84, 2.02]) m.mesh.lathe({ x: d.at(u, 0.42, 0)[0], z: d.at(u, 0.42, 0)[2], sides: near ? 12 : 6, rings: [[0.06, Y + 0.7], [0.085, Y + 0.83], [0.07, Y + 0.84], [0.01, Y + 0.82]], ...of('concrete', 0xa35f41) });
  roundPot(m, b, 0.72, 0.38, Y, { r: 0.24, high: 0.42, tones: [0x4f7d68], look: 'render' }); roundPot(m, a, 0.5, 0.33, Y, { r: 0.19, high: 0.34, tones: [0x6b4a40], look: 'render' }); set(m, a, [['leafy', 0.5, 0.33, Y + 0.34, 0.5, 2]]); tubPalm(m, b, 0.72, 0.38, Y + 0.4);
}

// The pavement from The Foredeck's round the curve to The Galley's, a granite kerb and the yellow line beside it.
const INNER = [[284.84, -518.65, 3.47], [283.5, -520.15, 3.48], [282.25, -521.56, 3.49], [281.46, -522.44, 3.5], [280.88, -523.48, 3.5], [280.54, -524.61, 3.5], [280.46, -525.79, 3.5], [280.59, -526.7, 3.5], [281.24, -528.32, 3.5], [281.76, -529.05, 3.5], [282.65, -529.91, 3.5], [283.71, -530.56, 3.5], [284.89, -530.96, 3.51], [286.13, -531.09, 3.52], [288.5, -530.73, 3.54], [290.98, -530.9, 3.55], [293.0, -531.02, 3.55]], KERB = [[283.29, -517.64, 3.42], [281.9, -519.3, 3.42], [280.4, -520.95, 3.42], [279.5, -522.2, 3.42], [279.05, -523.6, 3.42], [278.95, -525.0, 3.42], [279.05, -526.3, 3.42], [279.5, -527.75, 3.42], [280.1, -528.95, 3.42], [280.75, -530.0, 3.42], [281.6, -530.95, 3.42], [282.7, -531.8, 3.43], [284.2, -532.5, 3.44], [286.4, -532.68, 3.46], [288.8, -532.45, 3.49], [291.0, -532.35, 3.51], [293.35, -532.28, 3.52]];
const street = (m) => kerbedPavement(m, new Frame(0, 0, 1, 0), INNER, KERB, { look: of('concrete', 0x8b867c), stone: of('concrete', 0x938d82), wide: 0.18, drop: 0.08, line: 0.16 });

export const CURVED_SHOP = { 339433113: built(raised(UP, shop, street)) };
