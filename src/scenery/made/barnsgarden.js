// What stands round Gadwall, the range and Heron at New Grimsby (barns.js): terraces of flags, picket fences, Gadwall's fence of red boards and the wall that holds the lane up, tables, steamer chairs, Barn Flat's steps and wicker chairs (P1216, P1217, P1245, P1291, P1292, P1311, P1317, P1320, P1252). Plants and ground: tools/scenery/own/barns.json.
// Judged: how high the shrubs are that are seen only from the air. Left out: the green sheet over something by Heron's gate (P1252), the bins.
import { PAINTS } from '../kit.js';
import { Frame } from '../parts.js';
import { plant } from '../garden.js';
import { barbecue, steamer, teakTable as board, tiedParasol as parasol } from '../kit/furniture.js';
import { dryWall as drystone, pickets } from '../kit/yardwalls.js';
import { flags } from '../kit/ground.js';
import { growBig as plants, hedgeAlong as hedge, set } from '../kit/planting.js';
import { of } from '../kit/basics.js';

const G = new Frame(-1048.69, -4825.97, 0.8976, 0.4408), T = new Frame(-1033.24, -4826.2, 0.4557, -0.8901), H = new Frame(-1012.35, -4839.16, 0.4552, -0.8904), PI = Math.PI;
const RED = [0x51231a, 0x49201a, 0x58271c, 0x431c15], PALES = [0x8f887e, 0x827b72, 0x9a9389, 0x878077], BARK = of('rubble', 0x8f8474), CHEST = of('render', 0x8a979b), LID = of('render', 0xa9b4b6), WICKER = [0x6a5d52, 0x5f5349, 0x75675b], CONCRETE = of('concrete', 0xa19a8f), WALL = of('render', 0x8f8980), BROWN = of('boards', 0x7a4630), HEDGE = [0x54702f, 0x445f27, 0x6a863c, 0x38501f], DARK = of('render', 0x2b2c2e);
// A cabbage palm as these are: a thin stem that forks low, each limb a small round head of blades; dead: bare limbs as well (P1311, P1251).
function palm(m, f, u, o, y, high, heads, seed, dead = 0) {
  if (m.level < 1) { const [x, , z] = f.at(u, o, 0); m.mesh.bar(f.at(u, o, y - 0.3), f.at(u, o, y + high * 0.7), 0.13, BARK, 3); plant(m.mesh, [['roundbush', x, z, y + high * 0.5, high * 0.42, seed]], m.level, true); return; }
  const fine = m.level > 1, r = 0.055 + 0.012 * high, rnd = (i) => { const s = Math.sin(seed * 12.9 + i * 78.2) * 43758.5; return s - Math.floor(s); }, fork = high * 0.42, lean = 0.12 * (rnd(0) - 0.5) * high, F = f.at(u + lean * 0.4, o, y + fork), n = fine ? 7 : 4;
  m.mesh.bar(f.at(u, o, y - 0.3), F, r, BARK, n);
  for (let i = 0; i < heads + dead; i++) {
    const a = i * 2.39996 + seed, out = (0.1 + 0.135 * Math.sqrt(i)) * high * 0.55, top = y + high * (1 - 0.085 * i * (0.7 + 0.5 * rnd(i + 3))), at = (k) => f.at(u + lean * 0.4 + Math.cos(a) * out * k ** 0.7, o + Math.sin(a) * out * k ** 0.7, y + fork + (top - y - fork) * k), bare = i >= heads;
    if (fine) { m.mesh.bar(F, at(0.45), r * 0.62, BARK, 6); m.mesh.bar(at(0.45), at(1), r * 0.45, BARK, 5); } else m.mesh.bar(F, at(1), r * 0.5, BARK, 3); if (bare) continue;
    const [x, h, z] = at(1); plant(m.mesh, [['crown', x, z, h, 1.2 + 0.25 * rnd(i + 9), a * 3]], m.level, true);
  }
}
// A young one, all blades from the ground (P1291).
const spike = (m, f, u, o, y, size) => { if (m.level < 2) return; const [x, , z] = f.at(u, o, 0); plant(m.mesh, [['crown', x, z, y + 0.12 * size, size, u]], m.level, true); };
// A box for cushions.
const chest = (m, f, u0, u1, o0, o1, y) => { if (m.level < 2) return; m.box(f, u0, u1, o0, o1, y, y + 0.58, CHEST, { back: true }); m.box(f, u0 - 0.03, u1 + 0.03, o0 - 0.03, o1 + 0.03, y + 0.58, y + 0.64, LID, { back: true, under: true }); };
// Flags laid down a slope, a length at a time.
const path = (m, f, u0, u1, line, seed) => { for (let i = 1; i < line.length; i++) flags(m, f, [[u0, line[i - 1][0]], [u1, line[i - 1][0]], [u1, line[i][0]], [u0, line[i][0]]], line[i - 1][1], seed + i); };
// A table for so many a side, a chair at each end, with a parasol shut over it.
function table(m, f, u, o, y, { l = 1.9, w = 0.95, side = 2, ends = 2, shade = 2.4, turn = false } = {}) {
  if (m.level < 1) return; if (shade) parasol(m, f, u, o, y, y + shade); if (m.level < 2) return; if (turn) { const g = f.across(u, o, 1); return table(m, g, 0, 0, y, { l, w, side, ends, shade: 0 }); }
  board(m, f, u, o, l, w, y); const rows = []; for (let i = 0; i < side; i++) { const d = ((i + 0.5) / side - 0.5) * l * 0.95; rows.push(['seat', u + d, o - w / 2 - 0.35, y + 0.05, 0.58, 0.04 * i], ['seat', u + d, o + w / 2 + 0.38, y + 0.05, 0.58, PI]); } if (ends > 0) rows.push(['seat', u - l / 2 - 0.4, o, y + 0.05, 0.58, -PI / 2]); if (ends > 1) rows.push(['seat', u + l / 2 + 0.42, o + 0.05, y + 0.05, 0.58, PI / 2]); set(m, f, rows);
}

export function aroundGadwall(m) {
  const f = G, Y = 3.5; plants(m, 'gadwall'); for (const p of [[16.5, -4.9, 6.5, 6, 1], [17.1, -5.9, 5.0, 4, 2.3], [16.2, -3.9, 4.2, 3, 4.1], [16.5, -1.9, 5.7, 5, 5.2], [17.0, -1.1, 4.6, 3, 3.3]]) palm(m, f, p[0], p[1], 3.2, p[2], p[3], p[4]); if (m.level < 1) { // from afar: the lane's wall, the fences as boards, the lawn at the back and its great bush
    m.box(f, 0.12, 0.5, 0.05, 15.6, 3.2, 6.1, WALL, { back: true }); for (const [a, b, y, high, look] of [[[6.6, 6.3], [6.3, 15.3], 3.55, 1.1, RED], [[12.55, 6.2], [8.9, 12.25], 3.4, 0.9, PALES], [[8.9, 12.25], [6.35, 12.3], 3.5, 0.9, PALES], [[13.9, 3.9], [12.3, 5.1], 3.42, 0.9, PALES]]) { const A = f.at(...a, 0), B = f.at(...b, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]); m.box(g, 0, Math.hypot(B[0] - A[0], B[2] - A[2]), -0.02, 0.02, y - 0.2, y + high, of('boards', look[0]), { back: true }); }
    m.box(f, 0.5, 4.4, -15.5, -6.95, 4.4, 5.5, of('render', 0x64753a), { back: true }); grow(m, f, [['mirrorbush', 3.8, -9.1, 5.5, 2.3, 1], ['mirrorbush', 6.2, 2.9, 3.4, 2.6, 2]]); return;
  }
  // the wall that holds up the lane, rendered, with field stones along its top, and the end of an older one of round stones by the corner
  m.box(f, 0.12, 0.5, 0.05, 15.6, 3.2, 5.75, WALL, { back: true }); if (m.level > 1) drystone(m, f, [[0.32, 0.2, 5.6, 6.35], [0.32, 3, 5.6, 6.1], [0.32, 15.5, 5.55, 5.98]], -1, 51, 0.3);
  flags(m, f, [[1.2, 0], [4.2, 0], [4.2, 5.2], [1.2, 5.2]], Y, 53); flags(m, f, [[8.2, 0], [14.3, 0], [13.9, 2.8], [12.6, 5.0], [10.4, 5.9], [9.6, 4.6], [8.4, 3.2]], Y, 55); flags(m, f, [[10.6, 5.9], [10.9, 5.0], [14.0, 5.0], [13.5, 6.0]], Y - 0.06, 57); flags(m, f, [[1.6, 9.2], [5.4, 9.2], [5.4, 12.8], [1.6, 12.8]], 3.95, 59);
  pickets(m, f, [[6.6, 6.3], [6.45, 9.8]], 3.5, 1.12, RED, 0.1); pickets(m, f, [[6.45, 9.8], [6.2, 12.2], [6.3, 15.3]], 3.68, 1.05, RED, 0.1); pickets(m, f, [[12.55, 6.2], [10.7, 9.2]], 3.38, 0.95, PALES, 0.13); pickets(m, f, [[10.7, 9.2], [8.9, 12.25], [6.35, 12.3]], 3.5, 0.95, PALES, 0.13); pickets(m, f, [[13.9, 3.9], [12.3, 5.1]], 3.42, 0.95, PALES, 0.13);
  drystone(m, f, [[14.2, 0.1, 3.3, 4.2], [14.1, 1.6, 3.3, 4.1], [13.7, 3.3, 3.3, 3.95]], 1, 61, 0.36);
  table(m, f, 10.1, 2.2, Y, { turn: true, l: 1.7 }); table(m, f, 2.7, 2.0, Y, { l: 1.5, turn: true, ends: 0 }); table(m, f, 3.3, 10.9, 3.95, { l: 1.7, turn: true, shade: 0 }); steamer(m, f, 7.2, 7.6, 3.42, PI / 2 - 0.25); steamer(m, f, 7.5, 8.7, 3.42, PI / 2 - 0.2); chest(m, f, 10.5, 11.35, 0.1, 0.65, Y);
  // behind: two steps down from Barn Flat's door beside a white rail, to a slab where the kettle stands, and two more to the lane; the lawn that its roof comes down to, held up by a row of stones
  const B = -6.92, L = 6.2, S = 5.66, K = { back: true }; m.box(f, 1.15, 2.1, B - 0.4, B, 4.3, L, CONCRETE, K); m.box(f, 1.05, 2.1, B - 0.85, B - 0.4, 4.3, 5.92, CONCRETE, K); m.box(f, 1.25, 4.3, B - 1.5, B, 4.3, S, CONCRETE, K); m.box(f, 0.85, 1.25, B - 1.45, B - 0.55, 4.3, 5.48, CONCRETE, K); m.box(f, 0.35, 0.85, B - 1.45, B - 0.6, 4.3, 5.3, CONCRETE, K);
  const LAWN = [[0.45, -8.4], [0.05, -9.7], [0.5, -11.0], [0.95, -12.3], [1.1, -15.5], [4.45, -15.5], [4.45, -8.3], [1.25, -8.3]], top = (u) => 5.38 + 0.16 * Math.min(1, Math.max(0, (u - 0.1) / 2)), TURF = m.level > 1 ? of('render', 0x6b7c3c) : of('render', 0x64753a); m.flat(f, LAWN.map(([u, o]) => [u, o, top(u)]), [0, 0, 1], { ...TURF, whole: true }); if (m.level < 2) { for (let i = 0; i < 4; i++) m.flat(f, [[...LAWN[i], 4.6], [...LAWN[i + 1], 4.6], [...LAWN[i + 1], 5.38], [...LAWN[i], 5.38]], [-1, 0, 0], of('concrete', 0x8d857a)); grow(m, f, [['mirrorbush', 3.8, -9.1, 5.5, 2.1, 1]]); return; }
  drystone(m, f, LAWN.slice(0, 5).map(([u, o]) => [u + 0.12, o, 4.9, 5.33]), 1, 63, 0.2);
  { const n = m.level > 2 ? 5200 : 1500, r = (i) => { const q = Math.sin(i * 127.1) * 43758.5453; return q - Math.floor(q); }, BLADES = [0x6f8038, 0x7c8b42, 0x5f7331, 0x8f9150].map((h) => of('render', h)), w = m.level > 2 ? 0.014 : 0.03; for (let i = 0; i < n; i++) { const o = -8.35 - 7 * r(i), e = o > -9.7 ? 0.45 + (o + 8.4) * 0.31 : o > -12.3 ? 0.05 + (-9.7 - o) * 0.346 : 0.95 - (o + 12.3) * 0.047, u = e + 0.06 + (4.35 - e) * r(i + 0.37), t = r(i + 0.71) * 6.28, h = 0.035 + 0.045 * r(i + 0.13), [x, y, z] = f.at(u, o, top(u) - 0.01), c = Math.cos(t), d = Math.sin(t); m.mesh.blade([[x - c * w, y, z - d * w], [x + c * w, y, z + d * w], [x - d * h * 0.6, y + h, z + c * h * 0.6]], [0, 1, 0], BLADES[i % 11 === 0 ? 3 : i % 3]); } }
  { const u = 2.15, W = PAINTS.white, at = (k, h) => f.at(u, B - 0.06 - 1.0 * k, L + (S - L) * k + h); for (const h of [0.95, 0.12]) m.mesh.bar(at(0, h), at(1, h), 0.035, W, 4); for (const k of [0, 0.33, 0.67, 1]) m.mesh.bar(at(k, -0.05), at(k, 0.97), k % 1 ? 0.026 : 0.045, W, 4); }
  barbecue(m, f, 3.05, -7.85, S); wicker(m, f, 2.6, -10.5, 5.52, 0.71); wicker(m, f, 3.05, -9.35, 5.52, 2.17); { const y = 5.52, u = 2.2, o = -9.95, [x, , z] = f.at(u, o, 0), W = of('boards', 0xa39a8a); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 7, rings: [[0.01, y + 0.48], [0.33, y + 0.48], [0.33, y + 0.51], [0.01, y + 0.51]], ...W }); for (const k of [-1, 1]) m.mesh.bar(f.at(u - 0.25 * k, o, y), f.at(u + 0.25 * k, o, y + 0.48), 0.018, W, 4); }
  steamer(m, f, 2.95, -12.4, 5.5, -0.64); steamer(m, f, 3.55, -11.8, 5.52, -0.6); m.box(f, 1.62, 1.74, -12.95, -12.75, 5.0, 6.35, of('boards', 0x6f6353), K); m.box(f, 1.74, 2.9, -12.9, -12.82, 5.4, 6.2, of('boards', 0x7d7161), K);
  grow(m, f, [['mirrorbush', 3.9, -9.2, 5.5, 2.3, 1], ['euonymus', 3.85, -8.7, 5.5, 1.9, 4], ['euonymus', 3.5, -8.45, 5.5, 0.8, 2], ['greenflax', 4.1, -11.9, 5.5, 1.2, 2], ['greenflax', 3.95, -11.1, 5.5, 1.1, 5], ['agapleaves', 4.1, -10.5, 5.5, 0.9, 1], ['stonecrop', 3.8, -10.2, 5.5, 0.7, 3], ['russet', 2.6, -13.6, 5.4, 1.5, 1], ['heathery', 3.5, -13.4, 5.4, 1.5, 2], ['russet', 2.2, -14.7, 5.4, 1.5, 4], ['greenaeonium', 0.45, -7.55, 5.3, 0.9, 1], ['heathery', 0.25, -7.15, 5.2, 0.9, 2]]);
}
// Plants on ground that is the model's own: [kind, u, o, y, size, turn].
function grow(m, f, rows) { plant(m.mesh, rows.map(([k, u, o, y, size, turn]) => { const [x, , z] = f.at(u, o, 0); return [k, x, z, y, size, turn]; }), m.level, true); }
// A wicker armchair, dark brown, looking `a` round from +o.
function wicker(m, f, u, o, y, a) {
  const [x, , z] = f.at(u, o, 0), c = Math.cos(a), s = Math.sin(a), g = new Frame(x, z, f.t[0] * c + f.n[0] * s, f.t[1] * c + f.n[1] * s), B = (p, q, r, t, lo, hi, k = 0) => m.box(g, p, q, r, t, y + lo, y + hi, of('boards', WICKER[k]), { under: true, back: true });
  B(-0.33, 0.33, -0.33, 0.36, 0.08, 0.4); B(-0.36, 0.36, -0.42, -0.32, 0.08, 0.95, 2); for (const k of [-1, 1]) B(k * 0.36 - 0.055, k * 0.36 + 0.055, -0.36, 0.36, 0.05, 0.63, 1); if (m.level > 2) for (let i = 1; i < 11; i++) { const h = 0.05 + i * 0.052; B(-0.418, 0.418, -0.425, 0.364, h, h + 0.008, 1); }
}
export function aroundWigeon(m) {
  const f = T, Y = 3.46; plants(m, 'wigeon'); if (m.level < 1) return; flags(m, f, [[0, -0.17], [5.2, -0.17], [5.2, 3.9], [0, 3.9]], Y, 71); path(m, f, 4.2, 5.1, [[3.9, 3.4], [5.5, 3.26], [7.1, 3.16], [8.9, 3.1]], 73);
  pickets(m, f, [[-2.9, 4.6], [0.6, 6.7]], 3.12, 0.95, PALES, 0.13); pickets(m, f, [[0.6, 6.7], [3.25, 8.35]], 3.04, 0.95, PALES, 0.13); pickets(m, f, [[4.6, 9.2], [5.6, 9.8]], 3.02, 0.95, PALES, 0.13); pickets(m, f, [[5.75, 4.2], [5.8, 9.7]], 3.16, 0.95, PALES, 0.13); if (m.level < 2) return;
  table(m, f, 1.9, 1.5, Y, { l: 2.1 }); chest(m, f, -0.35, 0.35, 1.5, 2.6, Y); barbecue(m, f, 0.1, 0.5, Y); steamer(m, f, 0.75, 3.9, 3.36, 0.12, true); steamer(m, f, 1.75, 3.6, 3.36, 0.1, true);
  { const [x, , z] = f.at(3.3, 3.2, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 7, rings: [[0.17, Y], [0.27, Y + 0.34], [0.29, Y + 0.34], [0.29, Y + 0.4], [0.24, Y + 0.4], [0.01, Y + 0.34]], ...of('concrete', 0xa4573c) }); }
}
export function aroundTeal(m) {
  const f = T, Y = 3.46; plants(m, 'teal'); palm(m, f, 11.35, 3.9, 3.35, 5.2, 7, 2.2); if (m.level < 1) return; flags(m, f, [[6.5, -0.17], [12.1, -0.17], [12.1, 3.7], [6.5, 3.7]], Y, 81); flags(m, f, [[12.28, -2.87], [14.88, -2.87], [14.88, -0.1], [12.28, -0.1]], Y + 0.03, 83); { const n = m.level > 1 ? 26 : 5, L = Array.from({ length: n + 1 }, (_, i) => -0.1 + (16 * i) / n).map((o) => [o, 3.49 - 0.03 * Math.max(0, o - 1)]), k = (o) => -0.03 * Math.max(0, o); for (let i = 1; i < L.length; i++) { const [a, y] = L[i - 1], [b] = L[i]; flags(m, f, [[13.1 + k(a), a], [14.55 + k(a), a], [14.55 + k(b), b], [13.1 + k(b), b]], y, 85 + i); } }
  pickets(m, f, [[5.8, 9.9], [9.0, 11.9]], 3.0, 0.95, PALES, 0.13); pickets(m, f, [[9.0, 11.9], [12.15, 14.0]], 2.92, 0.95, PALES, 0.13); pickets(m, f, [[12.15, 14.0], [12.2, 9.0]], 3.06, 0.95, PALES, 0.13); pickets(m, f, [[12.2, 9.0], [12.15, 3.9]], 3.26, 0.95, PALES, 0.13); pickets(m, f, [[12.3, 0.6], [13.0, 0.6]], Y, 0.95, PALES, 0.13);
  if (m.level < 2) return; table(m, f, 9.0, 1.6, Y, { l: 1.9 }); chest(m, f, 6.75, 7.4, 1.0, 2.1, Y); barbecue(m, f, 7.0, 0.5, Y); steamer(m, f, 8.1, 4.5, 3.28, 0.06); steamer(m, f, 9.3, 4.5, 3.28, 0.0);
}
export function aroundSandpiper(m) {
  const f = T, Y = 3.46; plants(m, 'sandpiper'); palm(m, f, 15.0, 2.9, 3.35, 4.5, 4, 1.4); palm(m, f, 17.0, 5.2, 3.2, 4.9, 4, 3.6); palm(m, f, 18.6, 5.4, 3.2, 5.5, 6, 0.6); spike(m, f, 15.3, 8.3, 3.25, 1.2); spike(m, f, 15.6, 11.4, 3.15, 2.0); spike(m, f, 12.45, 8.6, 3.2, 1.3); spike(m, f, 15.4, 14.6, 3.05, 1.5); hedge(m, f, [[20.3, 10.9], [20.9, 13.6], [21.0, 17.2]], 3.05, { high: 1.55, wide: 1.5, tint: HEDGE, coat: 3.2, leaf: 0.75, under: 0x2b3a1a }); if (m.level < 1) return; flags(m, f, [[16.2, 0], [20.3, 0], [20.3, 3.7], [16.2, 3.7]], Y, 91); path(m, f, 16.9, 17.5, [[9.5, 3.24], [12.9, 3.1], [16.2, 3.0]], 93); flags(m, f, [[14.6, 12.6], [18.9, 12.6], [18.9, 13.2], [14.6, 13.2]], 3.13, 95);
  drystone(m, f, [[16.1, 4.0, 3.2, 4.1], [18.0, 4.15, 3.2, 4.05], [20.2, 4.0, 3.2, 4.0]], 1, 97, 0.36); pickets(m, f, [[14.75, 0.6], [16.2, 0.9]], Y, 0.95, PALES, 0.13); if (m.level < 2) return; table(m, f, 18.2, 1.9, Y, { l: 1.6 }); barbecue(m, f, 15.6, 0.7, Y);
}
export function aroundHeron(m) {
  const f = H, Y = 3.5; plants(m, 'heron'); palm(m, f, 8.2, -2.1, 3.2, 5.3, 5, 2.7, 6); palm(m, f, 8.4, -4.2, 3.2, 4.4, 3, 4.4, 2); hedge(m, f, [[7.5, 0.6], [8.3, 4.6]], 3.3, { high: 1.25, wide: 1.3, under: 0x35431c, tint: [0x6f7f34, 0x5b6c2a, 0x84903f, 0x4a5a22], coat: 3.5, leaf: 0.75 }); if (m.level < 1) return; flags(m, f, [[0.5, 0], [5.2, 0], [5.2, 4.4], [0.5, 4.4]], Y, 101);
  drystone(m, f, [[-0.9, 4.75, 2.8, 3.95], [4.0, 4.8, 2.8, 4.0]], 1, 103, 0.36); drystone(m, f, [[5.1, 4.8, 2.8, 4.0], [7.6, 4.85, 2.8, 3.95]], 1, 105, 0.36); for (const [i, y] of [3.35, 3.16, 2.98].entries()) m.box(f, 4.1, 5.0, 4.4 + i * 0.35, 4.75 + i * 0.35, 2.6, y, CONCRETE, { back: true });
  if (m.level < 2) return; table(m, f, 2.6, 2.3, Y, { l: 1.7, turn: true }); chest(m, f, 2.35, 3.4, 0.1, 0.75, Y);
  for (const [u, a, b] of [[3.72, [0, 0.95], [1.05, 0.95]], [4.05, [4.5, 0.9], [5.4, 0.55]]]) { m.mesh.bar(f.at(u, a[0] + 0.05, Y + a[1]), f.at(u, b[0], Y + b[1] - 0.1), 0.03, BROWN, 5); for (const [o, h] of [a, b]) m.mesh.bar(f.at(u, o + 0.05, Y - 0.3), f.at(u, o + 0.05, Y + h - 0.03), 0.035, BROWN, 5); } m.box(f, 4.0, 4.7, 0.6, 1.1, Y, Y + 0.025, DARK);
}
