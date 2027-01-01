// What stands round Abbey Farm, the Sail Loft and The Old Mill: hedges on their granite walls, the lawn's table under its parasol, the mill's round seat, gate and bicycle (P1240, P1241, P1269, P1270, P1292). Plants: tools/scenery/own/abbeyfarm.json.
// Judged: the hedge's far side by the mill's gate.
import { PAINTS, timber } from '../kit.js';
import { bicycle } from '../kit-bicycle.js';
import { Frame } from '../parts.js';
import { boulderWall } from '../drywall.js';
import { plant } from '../garden.js';
import { gloss, of } from './seagarden.js';
import { board, flags, hedge, low, set } from './redroofs.js';
import { level } from './abbeyfarm.js';
import own from './own.gen.js';

const F = new Frame(-1056.88, -4862.81, 0.9871, 0.1598), S = new Frame(-1035.514, -4881.308, 0.5122, -0.8589), M = new Frame(-1049.079, -4886.671, 0.5362, -0.8441);
const STONE = [0xb0a698, 0xa09586, 0xbdb3a5, 0x92887b, 0xa8987f].map((h) => of('concrete', h)), CORE = of('rubble', 0x8c8274), GREEN = gloss(0x2f5a3a, 'green'), WICKER = [0x8a7458, 0x7b664c, 0x97815f], CANVAS = of('render', 0xeeebe2), TEAL = of('render', 0x1f4d45), WOOD = [0xa89c8a, 0x9a8e7c, 0xb3a896], LEAF = [0x54702f, 0x445f27, 0x6a863c, 0x38501f], GOLDEN = [0x6f7f34, 0x5b6c2a, 0x84903f, 0x4a5a22];
// The plants of a garden: from afar only what is big enough to tell.
const BIG = new Set(['bush', 'roundbush', 'leafy', 'silverbush', 'laurel', 'mirrorbush', 'cabbage', 'mophead', 'hebe', 'olearia', 'euonymus']);
export const plants = (m, name) => { const rows = own.gardens[name] ?? [], big = rows.filter((r) => BIG.has(r[0]) && r[4] > 1.5); plant(m.mesh, m.level > 1 ? rows : m.level < 1 ? big.filter((r) => !['cabbage', 'mophead'].includes(r[0])) : big.filter((r, i) => (r[0] === 'cabbage' ? r[4] > 4 : i % 2 === 0)), m.level); };
// An old palm by the front, its two heads gone brown in the wind (P1240, P1241).
function brownPalm(m, f, u, o, y, high) { if (m.level < 1) return; const B = of('rubble', 0x96897a), fork = f.at(u, o, y + high * 0.62), base = f.at(u, o, y - 0.2); m.mesh.bar(base, fork, 0.1, B, 7); for (const [a, h] of [[-0.35, 0.95], [0.4, 0.86]]) { const t = f.at(u + a, o - 0.1, y + high * h); m.mesh.bar(fork, t, 0.075, B, 6); plant(m.mesh, [['saltcrown', t[0], t[2], t[1], 1.7, a * 3]], m.level, true); } }

// A square parasol of pale canvas, up: eight sides, a skirt round its edge, on a wooden pole.
export function sunshade(m, f, u, o, y, { top = 2.5, r = 1.6, turn = 0.2 } = {}) {
  const n = 8, rim = (i, k, h) => [u + r * k * Math.cos(turn + (i * 2 * Math.PI) / n), o + r * k * Math.sin(turn + (i * 2 * Math.PI) / n), y + h], tone = (v) => ({ ...CANVAS, color: CANVAS.color.map((c) => c * v) });
  for (let i = 0; i < n; i++) { const c = Math.cos(turn + ((i + 0.5) * 2 * Math.PI) / n), s = Math.sin(turn + ((i + 0.5) * 2 * Math.PI) / n); m.flat(f, [rim(i, 1, top - 0.52), rim(i + 1, 1, top - 0.52), [u, o, y + top]], [c, s, 2], tone(1)); m.flat(f, [rim(i, 0.99, top - 0.53), rim(i + 1, 0.99, top - 0.53), [u, o, y + top - 0.03]], [0, 0, -1], tone(0.8)); if (m.level < 2) continue; m.flat(f, [rim(i, 1, top - 0.52), rim(i + 1, 1, top - 0.52), rim(i + 1, 1.01, top - 0.68), rim(i, 1.01, top - 0.68)], [c, s, 0], tone(0.94)); }
  if (m.level > 1) { m.mesh.bar(f.at(u, o, y), f.at(u, o, y + top + 0.06), 0.025, timber(f, 0x8a6a48, 'y'), 6); m.mesh.lathe({ x: f.at(u, o, 0)[0], z: f.at(u, o, 0)[2], sides: 10, rings: [[0.24, y], [0.24, y + 0.07], [0.05, y + 0.1]], ...of('concrete', 0x6d6963) }); }
}
// A steamer chair of teak gone grey with a green cushion on it: head at u, o, its feet `turn` round from +o.
export function steamer(m, f, u, o, y, turn = 0, bare = false) { // bare: its slats, no cushion on them
  if (m.level < 2) return; const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), W = timber(g, WOOD[0], 'o', u), line = [[-0.1, 1.0], [0.68, 0.36], [1.12, 0.4], [1.9, 0.28]];
  for (let i = 1; i < 4; i++) { const [a, p] = line[i - 1], [b, q] = line[i], w = 0.27; if (bare) { for (let k = -3; k < 4; k++) { const x = k * 0.085; m.flat(g, [[x - 0.033, a, y + p], [x + 0.033, a, y + p], [x + 0.033, b, y + q], [x - 0.033, b, y + q]], [0, i === 1 ? 1 : 0, 1], W); m.flat(g, [[x - 0.033, a, y + p - 0.015], [x + 0.033, a, y + p - 0.015], [x + 0.033, b, y + q - 0.015], [x - 0.033, b, y + q - 0.015]], [0, 0, -1], W); } for (const k of [-1, 1]) m.mesh.bar(g.at(k * 0.31, a, y + p), g.at(k * 0.31, b, y + q), 0.025, W, 4); continue; } m.flat(g, [[-w, a, y + p + 0.07], [w, a, y + p + 0.07], [w, b, y + q + 0.07], [-w, b, y + q + 0.07]], [0, i === 1 ? 1 : 0, 1], TEAL); m.flat(g, [[-w, a, y + p], [w, a, y + p], [w, b, y + q], [-w, b, y + q]], [0, 0, -1], TEAL); for (const k of [-1, 1]) { m.flat(g, [[k * w, a, y + p], [k * w, b, y + q], [k * w, b, y + q + 0.07], [k * w, a, y + p + 0.07]], [k, 0, 0], TEAL); m.mesh.bar(g.at(k * 0.31, a, y + p), g.at(k * 0.31, b, y + q), 0.025, W, 4); } }
  for (const k of [-1, 1]) { m.mesh.bar(g.at(k * 0.31, 0.25, y), g.at(k * 0.31, 1.1, y + 0.62), 0.022, W, 4); m.mesh.bar(g.at(k * 0.31, 1.25, y), g.at(k * 0.31, 0.45, y + 0.6), 0.022, W, 4); m.mesh.bar(g.at(k * 0.31, 1.75, y), g.at(k * 0.31, 1.7, y + 0.3), 0.022, W, 4); m.box(g, k * 0.33 - 0.035, k * 0.33 + 0.035, 0.42, 1.12, y + 0.6, y + 0.63, W, { under: true, back: true }); }
}
// Field stones laid dry along a line of [u, o, foot, top], shown on the side `side`; behind them a low core.
export function drystone(m, f, line, side, seed, size = 0.4) {
  for (let i = 1; i < line.length; i++) { const [a, p, y0, y1] = line[i - 1], [b, q, , h] = line[i], A = f.at(a, p, 0), B = f.at(b, q, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]); m.box(g, 0, L, -0.2, 0.2, y0 - 0.5, Math.min(y1, h) - 0.08, CORE, { back: true }); }
  boulderWall(m, f, line, { looks: STONE, side, wide: 0.55, size, seed });
}

// A clothes airer that turns on its post, open.
function airer(m, f, u, o, y, top) { const near = m.level > 2, T = of('render', 0x8f9598), A = f.at(u, o, y); m.mesh.bar(A, [A[0], top, A[2]], 0.025, T, 6); for (let i = 0; i < 4; i++) { const a = 0.4 + (i * Math.PI) / 2, e = [A[0] + 1.25 * Math.cos(a), top + 0.35, A[2] + 1.25 * Math.sin(a)], a2 = a + Math.PI / 2; m.mesh.bar([A[0], top - 0.35, A[2]], e, 0.013, T, 4); for (const k of near ? [0.55, 0.75, 0.98] : [0.98]) m.mesh.bar([A[0] + (e[0] - A[0]) * k, top - 0.35 + 0.7 * k, A[2] + (e[2] - A[2]) * k], [A[0] + 1.25 * k * Math.cos(a2), top - 0.35 + 0.7 * k, A[2] + 1.25 * k * Math.sin(a2)], 0.004, T, 3); } }

export function aroundFarm(m) {
  const f = F; plants(m, 'farm'); brownPalm(m, f, 9.7, 1.5, 6.1, 3.7); brownPalm(m, f, 10.9, 1.1, 6.1, 3.2);
  hedge(m, f, [[-14, 8.8], [-6, 11.2], [2.6, 13.7], [9.3, 16.6]], 6.75, { high: 1.15, wide: 1.1, tint: LEAF, coat: 2.2, leaf: 0.9 }); hedge(m, f, [[9.3, 16.6], [12.9, 15.4], [15.9, 6.5]], 6.75, { high: 1.15, wide: 1.2, tint: LEAF, coat: 2.2, leaf: 0.9 }); hedge(m, f, [[14.6, 3.7], [16.9, 1.6]], 6.2, { high: 1.4, wide: 1.9, tint: GOLDEN, coat: 2.4 });
  drystone(m, f, [[-14, 9.4, 5.9, 6.75], [-6, 11.8, 5.9, 6.85], [2.6, 14.3, 5.8, 6.95], [9.6, 17.2, 5.7, 6.95], [13.4, 15.9, 5.7, 6.9], [16.5, 6.5, 5.7, 6.8]], 1, 3); drystone(m, f, [[17.3, 5.0, 5.7, 6.7], [18.3, 1.8, 5.7, 6.75], [18.8, -4.3, 5.7, 6.7], [19.1, -9.2, 5.7, 6.7], [20.9, -13.4, 5.7, 6.7]], 1, 7);
  // boards between the barn and the loft
  { const A = f.at(15.3, -18.5, 0), B = f.at(18.1, -21.75, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]); if (m.level < 2) m.box(g, 0, L, -0.03, 0.03, 6.1, 8.05, of('boards', 0x8f7c62), { back: true }); else for (let i = 0, n = Math.round(L / 0.12); i < n; i++) m.box(g, (L * i) / n + 0.004, (L * (i + 1)) / n - 0.004, -0.012, 0.012, 6.1, i > 0.55 * n ? 7.95 : 8.12, timber(g, [0x94806a, 0x86735e, 0xa18e76][i % 3], 'y', i), { back: true }); }
  // the hedge west of the lawn and the long dark shed behind it, under grey felt (P1240). Judged: where both end behind the house.
  hedge(m, f, [[-11.9, -0.1], [-9.7, -5.0], [-7.6, -10.2]], 6.35, { high: 1.5, wide: 1.3, tint: LEAF, coat: 2.4, leaf: 0.9 });
  { const A = f.at(-15.4, -1.7, 0), B = f.at(-10.9, -11.7, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]), D = 2.6, DARK = of('boards', 0x343d42), FELT = of('render', 0x7f8688); m.box(g, 0, L, -D, 0, 5.6, 8.3, DARK, { back: true }); if (m.level > 1) level(m, g, 0.005, 0, L, 5.7, 8.3, DARK);
    for (const [y, way] of [[0.06, 1], [0, -1]]) m.flat(g, [[-0.12, 0.15, 8.34 + y], [L + 0.12, 0.15, 8.34 + y], [L + 0.12, -D - 0.12, 8.66 + y], [-0.12, -D - 0.12, 8.66 + y]], [0, 0, way], FELT); m.box(g, -0.12, L + 0.12, 0.13, 0.16, 8.27, 8.4, of('boards', 0x23282b), { under: true }); for (const [u, w] of [[0, -1], [L, 1]]) m.flat(g, [[u, 0, 8.3], [u, -D, 8.3], [u, -D, 8.62]], [w, 0, 0], DARK); if (m.level > 1) for (const u of [5.4, 6.8, 8.2, 9.6]) m.box(g, u, u + 0.24, 0.02, 0.045, 8.05, 8.13, of('render', 0xb9bdbd), { under: true }); }
  if (m.level < 1) return; for (const [u, o] of [[16.45, 6.15], [17.2, 5.25]]) m.box(f, u - 0.08, u + 0.08, o - 0.08, o + 0.08, 5.7, 7.35, PAINTS.white, { back: true });
  flags(m, f, [[-0.1, 0.05], [2.35, 0.05], [2.35, 2.7], [2.6, 4.1], [1.2, 3.7], [-0.2, 2.4]], 6.13, 5);
  sunshade(m, f, 4.75, 7.9, 6.2, { top: 2.6, r: 1.65 }); if (m.level < 2) return;
  airer(m, f, -8.0, -0.9, 6.5, 8.1); board(m, f, 4.3, 7.75, 2.1, 1.05, 6.2); const N = Math.PI, y = 6.25; set(m, f, [...[-0.45, 0.5].flatMap((d) => [['seat', 4.3 + d, 6.85, y, 0.6, 0.1], ['seat', 4.3 + d, 8.7, y, 0.6, N - 0.1]]), ['seat', 2.85, 7.6, y, 0.6, -N / 2 + 0.2], ['seat', 5.75, 7.7, y, 0.6, N / 2]]);
}

export function aroundLoft(m) {
  const f = S; plants(m, 'loft'); hedge(m, f, [[-0.5, 2.0], [7.4, 1.4]], 6.35, { high: 0.8, wide: 0.85, tint: LEAF, coat: 1.8, leaf: 0.8 }); drystone(m, f, [[-0.8, 2.55, 5.95, 6.6], [7.6, 1.95, 5.95, 6.65]], 1, 11, 0.36);
  hedge(m, f, [[10.4, -7.6], [10.8, -2.6], [14.4, -1.5], [18, -0.6]], 6.25, { high: 2.0, wide: 1.5, tint: LEAF, coat: 2.4, leaf: 0.9 });
  { const [x, , z] = f.at(11.95, -0.1, 0), T = of('concrete', 0x9c9484); m.mesh.lathe({ x, z, sides: m.level > 2 ? 11 : 6, rings: [[0.46, 6.1], [0.5, 6.4], [0.44, 6.75], [0.3, 7.08], [0.12, 7.22], [0.01, 7.24]], ...T }); }
  if (m.level < 1) return; // the green picket gate across to the hedge, a bicycle against it
  { const A = f.at(6.42, -7.4, 0), B = f.at(9.75, -7.0, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = 3.35; if (m.level < 2) { m.box(g, 0, L, -0.03, 0.03, 6.25, 7.3, GREEN, { back: true }); return; } for (const y of [6.5, 7.1]) m.box(g, 0, L, -0.05, -0.02, y, y + 0.09, GREEN, { under: true, back: true }); for (let i = 0; i < 28; i++) { const u = 0.05 + (i * (L - 0.1)) / 27; m.box(g, u - 0.035, u + 0.035, -0.02, 0.005, 6.27, 7.32 + 0.07 * Math.cos(((i % 14) - 6.5) / 4.2), GREEN, { back: true }); } for (const u of [0, L / 2, L]) m.box(g, u - 0.05, u + 0.05, -0.12, -0.05, 6.1, 7.5, GREEN, { back: true });
    bicycle(m, g, 2.55, 0.22, 6.3, { way: 1, paint: PAINTS.black, low: true }); }
}

export function aroundMill(m) {
  const f = M; plants(m, 'mill'); hedge(m, f, [[13.4, -20], [18.6, -12.4], [20.6, -7.5], [24, -1.5]], 6.75, { high: 1.35, wide: 1.2, tint: LEAF, coat: 2.4 });
  const near = m.level > 2, y = 7.33, rim = [[6.4, -9.0], [6.35, -10.9], [5.0, -11.05], [3.9, -11.4], [2.9, -11.0], [2.25, -10.1], [1.75, -8.9]]; flags(m, f, [[1.8, -8.77], [6.35, -8.77], ...rim.slice(1, -1), [1.85, -8.95]], y, 9); low(m, f, rim.slice(0, 3), 6.5, 7.62, 21, 0.3); low(m, f, rim.slice(3), 6.5, 7.62, 23, 0.3);
  if (m.level > 1) for (let i = 4; i < rim.length; i++) { const A = f.at(...rim[i - 1], 0), B = f.at(...rim[i], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]); m.box(g, -0.03, L + 0.03, -0.2, 0.2, 7.6, 7.66, of('slate', 0x7c766c), { under: true, back: true }); }
  sunshade(m, f, 4.35, -10.05, y, { top: 2.45, r: 1.55, turn: 0.3 }); if (m.level < 1) return;
  // two half rings of woven cane that make one round seat
  { const [x, , z] = f.at(4.35, -10.05, 0), n = near ? 28 : 12, at = (a, r, h) => [x + r * Math.cos(a), h, z + r * Math.sin(a)]; for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI, b = ((i + 1) / n) * 2 * Math.PI; if (i % (n / 2) === 0) continue; for (const [r0, h0, r1, h1, k] of [[1.02, y, 1.1, y + 0.72, 1], [1.1, y + 0.72, 0.97, y + 0.72, 0], [0.97, y + 0.72, 0.95, y + 0.4, 2], [0.95, y + 0.4, 0.5, y + 0.38, 1], [0.5, y + 0.38, 0.52, y, 2]]) { const p = [at(a, r0, h0), at(b, r0, h0), at(b, r1, h1), at(a, r1, h1)]; m.mesh.poly(p, of('boards', WICKER[k])); m.mesh.poly([...p].reverse(), of('boards', WICKER[k])); } } if (m.level > 1) { m.mesh.lathe({ x, z, sides: near ? 20 : 10, rings: [[0.12, y], [0.12, y + 0.5], [0.42, y + 0.52], [0.42, y + 0.56], [0.01, y + 0.56]], ...of('boards', WICKER[0]) }); } }
  if (m.level < 2) return; steamer(m, f, 3.95, -16.6, 6.85, 0.05); steamer(m, f, 1.75, -17.1, 6.85, -0.05);
  airer(m, f, 17.9, -11.6, 6.6, 8.45);
}
