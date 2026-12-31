// The Garrison Gate, St Mary's: the way through the Garrison's wall above Hugh Town, dated 1742, with a bell over it (OpenStreetMap 991175061). Read from P324 (the inner side), P325, P1159 and P233 (the outer
// side), P1363; solved with seven cameras together with the houses beside it, garrisonhouses.js and gatehousecottage.js.
// Two walls and a vault between them: outside a doorway of cut granite with a flat curved head, mouldings round it and a label over it; inside a broad low arch. The two faces are not quite parallel.
// Not seen, so judged: how thick the outer wall is behind its doorway, the top of the vault under its grass, the exact strokes of the King's cipher on its worn stone (the listing, Historic England 1291751, says
// what it reads: 1742 with a GR monogram, over a stone with the letters AT), and the wall's south end behind the evergreens.
// X is the outer face, u from south to north, o out to the town; W the inner one, u from north to south, o out to the Garrison. Heights are metres over mean sea level.
import { PAINTS, block, boulder, chance } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { plant } from '../garden.js';
import { GRANITE, granite } from '../recipes.js';
import own from './own.gen.js';

export const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, like = 'white') => ({ ...PAINTS[like], color: lin(hex) });
export const X = new Frame(76.64, -647.53, -0.2938, -0.9559), W = new Frame(71.89, -651.69, 0.2142, 0.9768), D = new Frame(59.89, -649.57, 0.9952, -0.0976), G = new Frame(70.7, -646.49, -0.9837, 0.1797);
const GREY = [0x9b9990, 0x8f8d85, 0xa5a39a, 0x8a877e, 0x979284, 0xabaaa1].map(lin), CUT = [0x918c80, 0x868175, 0x9a9588, 0x8a8578].map((c) => of('concrete', c)), VAULT = of('render', 0x77716a), CEMENT = of('render', 0x88857e), DARKJOINT = of('concrete', 0x5f5a50), GOLD = of('concrete', 0x978a72), BLUE = gloss(0x1f74b4, 'blue'), IRON = gloss(0x1d1e20, 'black'), BRONZE = gloss(0x343b36, 'black'), TURF = of('render', 0x5d6b35);
export const OLD = { tones: [0x78736a, 0x837c71, 0x706c64, 0x867b6d, 0x7c6f64, 0x8a8479, 0x696660, 0x7e7366].map(lin), look: of('coursed', 0x81776d), mortar: of('concrete', 0x7b7063), high: [0.19, 0.38], long: [0.22, 0.66], rag: 0.038, joint: 0.004, swell: 0.008, rough: 0.006, split: 0.24, vary: 0.26 }; // the old houses' rubble: browns, greys and pinks in broad tan pointing
const E0 = 1.41, E1 = 3.67, MID = 2.54, HEAD = 22.5, BACK = -0.95, FOOT = 19.2, ALL = [0.87, 4.21, 23.2], ARCH = { u0: 1.05, u1: 4.78, spring: 22.88, crown: 23.7 };
const xz = (f, u, o) => { const [x, , z] = f.at(u, o, 0); return [x, z]; }, inX = ([x, z]) => { const a = x - X.x, b = z - X.z; return [a * X.t[0] + b * X.t[1], a * X.n[0] + b * X.n[1]]; }, fromW = (u) => inX(xz(W, u, 0));
const road = (o) => (o > 0 ? 19.98 - 0.066 * Math.min(o, 4) - 0.085 * Math.max(0, Math.min(o, 9) - 4) : 19.98 - 0.14 * o); // the lane's middle, falling out through the gate

// A line of [u, y] round the outer doorway, `d` outside its opening: up one jamb, round under the flat curved head and down the other.
function round(d, n) {
  const w = (E1 - E0) / 2 + d, h = HEAD + d * 0.82, r = 0.44 + d * 0.55, arc = (s) => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI / 2; return [MID + s * (w - r + r * Math.cos(a)), h - r + r * Math.sin(a)]; });
  return [[MID - w, FOOT], ...arc(-1), [MID, h + 0.05], ...arc(1).reverse(), [MID + w, FOOT]];
}
const TOPS = [[-3.6, 24.3], [0, 24.95], [1.63, 25.05], [3.28, 25.05], [4.2, 25.2], [5, 24.65], [6.35, 24.15], [8.4, 23.45]];

function outside(m) {
  const f = X, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, n = near ? 9 : fine ? 5 : 2;
  granite(m, f, { u0: -3.6, u1: 8.4, y0: 16.5, top: TOPS, holes: [{ u0: ALL[0], u1: ALL[1], y0: 16.4, y1: ALL[2], style: null, sill: false, deep: 0.03 }] }, 'squared', { tones: GREY, look: of('squared', 0x9a958a), mortar: of('concrete', 0x6e6a60), high: [0.27, 0.46], long: [0.55, 1.35], rag: 0.03, joint: 0.004, vary: 0.16, swell: 0.007, split: 0.25, seed: 17 });
  m.wall(f.across(8.4, 0, 1), { u0: 0, u1: 4.2, y0: 16.5, top: [[0, 23.45], [4.2, 23.6]], look: of('squared', 0x9a958a) });
  // the mouldings, from the opening out: [how far outside it, how far before the wall]
  const steps = some ? (near ? [[0, -0.36], [0.05, -0.36], [0.1, -0.3], [0.15, -0.255], [0.185, -0.25], [0.2, -0.285], [0.24, -0.28], [0.27, -0.2], [0.31, -0.17], [0.35, -0.175], [0.37, -0.205], [0.41, -0.19], [0.44, -0.1], [0.48, -0.07], [0.52, -0.06]] : [[0, -0.36], [0.05, -0.36], [0.17, -0.25], [0.22, -0.28], [0.32, -0.17], [0.38, -0.2], [0.45, -0.08], [0.52, -0.06]]) : [[0, -0.36], [0.52, -0.05]];
  const lines = steps.map(([d]) => round(d, n)), stoneOf = (i, y) => CUT[i === 0 || i === lines[0].length - 2 ? Math.floor(chance(Math.floor(y / 0.62) * 3.7 + i) * 4) : i < lines[0].length / 2 ? 1 : 2];
  for (let k = 1; k < steps.length; k++) for (let i = 0; i < lines[0].length - 1; i++) {
    const p = steps[k - 1][1], q = steps[k][1], A = lines[k - 1], B = lines[k], jamb = i === 0 || i === lines[0].length - 2, cuts = jamb && fine ? [0, 0.2, 0.42, 0.62, 0.82, 1] : [0, 1], at = (L, t) => [L[i][0] + (L[i + 1][0] - L[i][0]) * t, L[i][1] + (L[i + 1][1] - L[i][1]) * t];
    for (let j = 1; j < cuts.length; j++) { const [a, y] = at(A, cuts[j - 1]), [b, z] = at(A, cuts[j]), [c, v] = at(B, cuts[j]), [d, w] = at(B, cuts[j - 1]), mu = (a + c) / 2 - MID, my = jamb ? 0 : 1; m.flat(f, [[a, p, y], [b, p, z], [c, q, v], [d, q, w]], [-(q - p) * Math.sign(mu) * 0.6, 1, -(q - p) * my], jamb ? stoneOf(i, (y + z) / 2 + 40) : stoneOf(i, y)); }
  }
  // from there out to the square of the label, its corners a little sunk; and back through the wall
  const O = lines.at(-1), I = lines[0], so = -0.06; for (let i = 1; i < O.length - 2; i++) m.flat(f, [[O[i][0], so, O[i][1]], [O[i + 1][0], so, O[i + 1][1]], [O[i + 1][0], so, ALL[2]], [O[i][0], so, ALL[2]]], [0, 1, 0], CUT[3]);
  for (const s of [-1, 1]) { const a = s < 0 ? ALL[0] : ALL[1], b = MID + s * ((E1 - E0) / 2 + 0.52); m.flat(f, [[a, 0, FOOT], [b, so, FOOT], [b, so, ALL[2]], [a, 0, ALL[2]]], [0, 1, 0], CUT[0]); }
  for (let i = 0; i < I.length - 1; i++) { const [a, y] = I[i], [b, z] = I[i + 1]; m.flat(f, [[a, BACK, y], [b, BACK, z], [b, -0.36, z], [a, -0.36, y]], [i === 0 ? 1 : i === I.length - 2 ? -1 : MID - (a + b) / 2, 0, i === 0 || i === I.length - 2 ? 0 : -1], CUT[1]); }
  if (some) {
    const B = (a, b, p, q, y, z, k, c = 0.012) => block(m, f, a, b, p, q, y, z, k, { c, back: true });
    // the label: a drip along the top that turns down at each end and stops on a small carved knob
    for (const [a, b] of [[0.78, 1.95], [1.95, 3.15], [3.15, 4.3]]) { B(a, b, -0.05, 0.09, 23.13, 23.2, CUT[2]); B(a, b, -0.05, 0.14, 23.2, 23.27, CUT[Math.round(a) % 4]); }
    for (const [a, b] of [[0.78, 0.89], [4.19, 4.3]]) { B(a, b, -0.05, 0.11, 22.42, 23.14, CUT[0]); B(a - 0.03, b + 0.03, -0.05, 0.16, 22.28, 22.43, CUT[3], 0.04); }
    for (const [a, b] of [[0.86, 1.46], [3.62, 4.22]]) { B(a, b, -0.34, 0.05, 19.1, 20.32, CUT[1]); B(a + (a < 2 ? 0 : 0.05), b - (a < 2 ? 0.05 : 0), -0.34, 0.025, 20.32, 20.4, CUT[2], 0.03); } // plinths
    if (near) for (const s of [-1, 1]) m.mesh.bar(f.at(MID + s * 1.5, so - 0.01, 23.04), f.at(MID + s * 1.5, so + 0.03, 23.04), 0.055, CUT[2], 10); // a boss in each corner
    stones(m, f, B, near);
  }
}

// The King's stone over the doorway, gold with lichen: a cornice, the cipher over the date in a frame, and the two letters below.
function stones(m, f, B, near) {
  B(2.13, 2.97, -0.1, 0.03, 23.3, 24.78, GOLD); B(2.06, 3.04, -0.1, 0.1, 24.76, 24.83, GOLD); B(2.02, 3.08, -0.1, 0.16, 24.83, 24.92, GOLD); for (const u of [2.13, 2.87]) B(u, u + 0.1, 0, 0.07, 23.96, 24.74, GOLD); B(2.23, 2.87, 0, 0.07, 24.66, 24.74, GOLD); B(2.1, 3.0, 0, 0.055, 23.86, 23.96, GOLD); B(2.1, 3.0, 0, 0.05, 23.74, 23.8, GOLD); B(2.13, 2.97, 0, 0.045, 23.3, 23.36, GOLD);
  if (m.level < 2) return; const cut = of('concrete', 0xb5a573), S = (pts, r) => { for (let i = 1; i < pts.length; i++) m.mesh.bar(f.at(pts[i - 1][0], 0.034, pts[i - 1][1]), f.at(pts[i][0], 0.034, pts[i][1]), r, cut, near ? 6 : 3); }, curve = (u, y, a, b, from, to, k = 8) => Array.from({ length: k + 1 }, (_, i) => { const t = from + ((to - from) * i) / k; return [u + a * Math.cos(t), y + b * Math.sin(t)]; });
  S([...curve(2.43, 24.42, 0.12, 0.165, 0.7, 5.6, 10), [2.54, 24.4], [2.45, 24.4]], 0.017); S([[2.52, 24.24], [2.58, 24.59]], 0.018); S([[2.56, 24.58], ...curve(2.66, 24.5, 0.11, 0.085, 1.6, -1.5, 7), [2.57, 24.41]], 0.016); S([[2.65, 24.41], [2.72, 24.3], [2.81, 24.24]], 0.017); // G and R, their strokes crossing
  S([[2.36, 24.13], [2.39, 24.16], [2.39, 24.02]], 0.009); S([[2.5, 24.13], [2.57, 24.13], [2.53, 24.02]], 0.009); S([[2.66, 24.02], [2.66, 24.16], [2.6, 24.06], [2.68, 24.06]], 0.009); S([[2.73, 24.13], [2.76, 24.16], [2.79, 24.13], [2.73, 24.02], [2.8, 24.02]], 0.009); // 1742
  S([[2.27, 23.41], [2.37, 23.68], [2.47, 23.41]], 0.016); S([[2.31, 23.5], [2.43, 23.5]], 0.012); S([[2.59, 23.67], [2.85, 23.67]], 0.016); S([[2.72, 23.67], [2.72, 23.41]], 0.016); // A T
}

// The bellcote: two piers of cut stone, a round arch from one to the other, and the bell hung from its headstock.
function bell(m) {
  const f = X, fine = m.level > 1, near = m.level > 2, B = (a, b, p, q, y, z, k, c = 0.014) => block(m, f, a, b, p, q, y, z, k, { c, back: true }), p = -0.58, q = 0.02;
  B(1.58, 3.33, p - 0.03, q + 0.03, 24.9, 25.0, CUT[1]);
  for (const [a, b, s] of [[1.63, 2.17, 0], [2.82, 3.28, 5]]) { const ys = fine ? [24.98, 25.42, 25.8, 26.22, 26.55, 26.78] : [24.98, 26.78]; for (let i = 1; i < ys.length; i++) B(a, b, p, q, ys[i - 1] + 0.004, ys[i] - 0.004, { ...CUT[0], color: GREY[Math.floor(chance(i * 2.3 + s) * 6)] }); B(a - 0.08, b + 0.08, p - 0.07, q + 0.07, 26.78, 26.96, CUT[2], 0.03); }
  const c = 2.485, n = near ? 14 : fine ? 7 : 4, at = (i, a, b) => { const t = Math.PI * (1 - i / n); return [c + a * Math.cos(t), 26.96 + b * Math.sin(t)]; }; for (let i = 0; i < n; i++) {
    const [a, y] = at(i, 0.325, 0.23), [b, z] = at(i + 1, 0.325, 0.23), [d, v] = at(i + 1, 0.62, 0.5), [e, w] = at(i, 0.62, 0.5), k = fine ? { ...CUT[0], color: GREY[Math.floor((i / n) * 7) % 6] } : CUT[0];
    m.flat(f, [[a, q, y], [b, q, z], [d, q, v], [e, q, w]], [0, 1, 0], k); m.flat(f, [[a, p, y], [b, p, z], [d, p, v], [e, p, w]], [0, -1, 0], k); m.flat(f, [[e, p, w], [d, p, v], [d, q, v], [e, q, w]], [(d + e) / 2 - c, 0, 0.4], k); m.flat(f, [[a, p, y], [b, p, z], [b, q, z], [a, q, y]], [c - (a + b) / 2, 0, -0.3], k);
  }
  if (m.level < 1) return; const o = -0.28, [x, , z] = f.at(2.495, o, 0);
  m.mesh.lathe({ x, z, sides: near ? 22 : fine ? 12 : 6, rings: [[0.18, 25.9], [0.225, 25.88], [0.225, 25.915], [0.195, 25.98], [0.168, 26.11], [0.16, 26.23], [0.15, 26.31], [0.115, 26.37], [0.05, 26.395], [0.001, 26.4]], ...BRONZE }); if (!fine) return;
  m.mesh.lathe({ x, z, sides: 14, rings: [[0.001, 26.16], [0.12, 26.16], [0.17, 25.9]].reverse(), ...BRONZE }); m.mesh.bar([x, 26.18, z], [x, 25.85, z], 0.016, IRON, 6); m.mesh.lathe({ x, z, sides: 8, rings: [[0.001, 25.78], [0.03, 25.805], [0.03, 25.84], [0.001, 25.87]], ...IRON });
  block(m, f, 2.27, 2.72, o - 0.07, o + 0.07, 26.45, 26.61, of('boards', 0x3c352e), { back: true, c: 0.01 }); block(m, f, 2.36, 2.63, o - 0.06, o + 0.06, 26.61, 26.68, of('boards', 0x3c352e), { back: true, c: 0.01 }); for (const u of [2.4, 2.58]) block(m, f, u - 0.02, u + 0.02, o - 0.085, o + 0.085, 26.38, 26.69, IRON, { back: true });
  m.mesh.bar(f.at(2.15, o, 26.51), f.at(2.84, o, 26.51), 0.022, IRON, 8); for (const u of [2.19, 2.8]) block(m, f, u - 0.02, u + 0.02, o - 0.05, o + 0.05, 26.2, 26.56, IRON, { back: true });
}

// The broad arch inside, the vault from it to the outer wall, and the two doors that stand open under it.
function inside(m) {
  const f = W, fine = m.level > 1, near = m.level > 2, n = near ? 18 : fine ? 12 : 6, { u0, u1, spring, crown } = ARCH, c = (u0 + u1) / 2, h = crown - spring, w = (u1 - u0) / 2, r = (w * w + h * h) / 2 / h, arc = (i, g = 0) => { const a = Math.asin(w / r) * (1 - (2 * i) / n); return [c - (r + g) * Math.sin(a), crown - r + (r + g) * Math.cos(a)]; };
  const A = Array.from({ length: n + 1 }, (_, i) => arc(i)), T = 25.1, L = -0.05, R = 5.35;
  // the wall: rough stone to the springing, big stones round the arch, old cement over it
  for (const [a, b, s] of [[L, u0, 3], [u1, R, 4]]) { granite(m, f, { u0: a, u1: b, y0: 19.9, top: [[a, spring + 0.45], [b, spring + 0.45]] }, 'coursed', { ...OLD, seed: s }); m.wall(f, { u0: a, u1: b, y0: spring + 0.45, top: [[a, T], [b, T]], look: CEMENT }); }
  if (fine) for (const [a, b, y, z] of [[L, R, 24.16, T], [L, u0 - 0.12, spring + 0.5, 24.16], [u1 + 0.12, R, spring + 0.5, 24.16]]) granite(m, f, { u0: a, u1: b, o: 0.003, y0: y, top: [[a, z], [b, z]] }, 'squared', { tones: [0x827f77, 0x8b877f, 0x7b7870, 0x8f8c84].map(lin), mortar: CEMENT, high: [0.27, 0.36], long: [0.5, 1.2], rag: 0.03, joint: 0.004, vary: 0.12, swell: 0.006, rough: 0.006, split: 0.1, seed: 23, skip: [{ u0: 3.06, u1: 3.22, y0: 24.15, y1: 24.52 }] }); // worn courses show through it
  for (let i = 0; i < n; i++) m.flat(f, [[A[i][0], 0, A[i][1]], [A[i + 1][0], 0, A[i + 1][1]], [A[i + 1][0], 0, T], [A[i][0], 0, T]], [0, 1, 0], { ...CEMENT, whole: true });
  if (fine) { const k = 9; for (let i = 0; i < k; i++) { const e = 0.006, q = (t, g) => arc(t * n, g), a = i / k + e / 4, b = (i + 1) / k - e / 4, deep = 0.36 + 0.06 * chance(i * 3.1), mid = (a + b) / 2, look = { ...CUT[0], color: [0x7d776d, 0x847d72, 0x79736a, 0x878076].map(lin)[i % 4] }; for (const [p, z] of [[a, mid], [mid, b]]) { const P = [q(p, 0), q(z, 0), q(z, deep), q(p, deep)]; m.flat(f, P.map(([u, y]) => [u, 0.022, y]), [0, 1, 0], look); m.flat(f, [[...P[0].slice(0, 1), 0.022, P[0][1]], [P[1][0], 0.022, P[1][1]], [P[1][0], -0.3, P[1][1]], [P[0][0], -0.3, P[0][1]]], [0, 0, -1], look); m.flat(f, [[P[3][0], 0.022, P[3][1]], [P[2][0], 0.022, P[2][1]], [P[2][0], 0, P[2][1]], [P[3][0], 0, P[3][1]]], [0, 0, 1], look); } }
    m.box(f, 3.06, 3.22, -0.02, 0.012, 24.15, 24.52, of('concrete', 0x5b554d)); m.flat(f, [[3.09, 0.016, 24.19], [3.19, 0.016, 24.19], [3.19, 0.016, 24.48], [3.09, 0.016, 24.48]], [0, 1, 0], of('render', 0x2b2824)); block(m, f, L, R, -0.4, 0.025, T - 0.03, T + 0.06, of('concrete', 0x8b867c), { c: 0.03 }); }
  // the vault, its walls, and the back of the outer wall with the doorway in it
  const V = (i) => { const [u, y] = A[i], [a, o] = fromW(u); return [[a, o, y], [a, BACK, y]]; }; for (let i = 0; i < n; i++) { const [p, q] = V(i), [a, b] = V(i + 1); m.flat(X, [p, q, b, a], [0, 0, -1], { ...VAULT, whole: true }); }
  for (const [i, s] of [[0, -1], [n, 1]]) { const [p, q] = V(i); const g = new Frame(...xz(X, ...(s < 0 ? p : q).slice(0, 2)), ...(() => { const [a, b] = s < 0 ? [p, q] : [q, p], A1 = xz(X, a[0], a[1]), B1 = xz(X, b[0], b[1]); return [B1[0] - A1[0], B1[1] - A1[1]]; })()), l = Math.hypot(p[0] - q[0], p[1] - q[1]); granite(m, g, { u0: 0, u1: l, y0: 19.2, top: [[0, spring + 0.02], [l, spring + 0.02]] }, 'coursed', { ...OLD, mortar: of('concrete', 0x857660), seed: 8 + i }); }
  const I = round(0, near ? 9 : 5), y = (u) => { for (let i = 0; i < n; i++) { const a = V(i)[1], b = V(i + 1)[1]; if ((u - a[0]) * (u - b[0]) <= 0) return a[2] + ((b[2] - a[2]) * (u - a[0])) / (b[0] - a[0] || 1); } return spring; }, Z = (a, b, p, q) => m.flat(X, [[a, BACK, p], [b, BACK, q], [b, BACK, y(b)], [a, BACK, y(a)]], [0, -1, 0], { ...VAULT, whole: true });
  const us = [...I.slice(1, -1).map((p) => p[0]), ...A.map((_, i) => V(i)[1][0]).filter((u) => u > I[1][0] && u < I.at(-2)[0])].sort((a, b) => a - b), head = (u) => { for (let i = 2; i < I.length - 1; i++) if (u <= I[i][0] + 1e-6) { const [a, p] = I[i - 1], [b, q] = I[i]; return p + ((q - p) * (u - a)) / (b - a || 1); } return I.at(-2)[1]; };
  for (let i = 1; i < us.length; i++) if (us[i] - us[i - 1] > 1e-4) Z(us[i - 1], us[i], head(us[i - 1]), head(us[i])); const lo = V(n)[1][0], hi = V(0)[1][0]; for (const [a, b] of [[lo + 0.001, E0], [E1, hi - 0.001]]) { const on = [a, ...A.map((_, i) => V(i)[1][0]).filter((u) => u > a && u < b).sort((p, q) => p - q), b]; for (let i = 1; i < on.length; i++) m.flat(X, [[on[i - 1], BACK, 19.2], [on[i], BACK, 19.2], [on[i], BACK, y(on[i])], [on[i - 1], BACK, y(on[i - 1])]], [0, -1, 0], { ...VAULT, whole: true }); }
  if (m.level < 1) return; // the doors: blue boards, long straps, studs
  for (const s of [-1, 1]) {
    const [x, z] = xz(X, s < 0 ? E0 - 0.05 : E1 + 0.05, BACK - 0.05), a = 0.34, d = [-X.n[0] * Math.cos(a) + s * X.t[0] * Math.sin(a), -X.n[1] * Math.cos(a) + s * X.t[1] * Math.sin(a)], g = new Frame(x, z, ...d), l = 1.14, y0 = 19.8, y1 = 22.62, k = near ? 7 : 1;
    for (let i = 0; i < k; i++) block(m, g, (l * i) / k + (near ? 0.002 : 0), (l * (i + 1)) / k - (near ? 0.002 : 0), -0.03, 0.03, y0 + 0.02 * chance(i + s), y1, BLUE, { back: true, c: 0.005 }); if (!fine) continue;
    for (const w of [1, -1]) { for (const h of [20.55, 21.4, 22.3]) block(m, g, 0.02, l - 0.04, w > 0 ? 0.028 : -0.042, w > 0 ? 0.042 : -0.028, h, h + 0.09, BLUE, { back: true }); if (near) for (const h of [20.595, 21.445, 21.8, 21.92, 22.345]) for (let u = 0.1; u < l; u += 0.17) m.mesh.bar(g.at(u, w * 0.03, h), g.at(u, w * 0.052, h), 0.014, BLUE, 6); }
    m.mesh.bar(g.at(0.85, 0.04, 21.25), g.at(0.85, 0.07, 21.25), 0.05, IRON, 8);
  }
}

// What lies over the vault: earth and turf, sloping down to the north behind the Guard House's end; short walls that join the gate to the houses.
function over(m) {
  const f = X, front = [-3.6, -0.2, 1.6, 3.3, 4.2, 5, 6.35, 8.4], y = (u) => { for (let i = 1; i < TOPS.length; i++) if (u <= TOPS[i][0] + 1e-6) { const [a, p] = TOPS[i - 1], [b, q] = TOPS[i]; return p + ((q - p) * (u - a)) / (b - a); } return 23.45; }, back = [fromW(5.9), fromW(5), fromW(3.7), fromW(2), fromW(0.9), inX(xz(D, 10.8, -0.6)), inX(xz(D, 10.8, -2.6)), inX(xz(D, 10.8, -5.6))], rise = [24.9, 25.1, 25.12, 25.12, 25.12, 25.1, 24.7, 23.9];
  for (let i = 1; i < front.length; i++) { const a = front[i - 1], b = front[i], [p, r] = back[i - 1], [q, s] = back[i]; m.flat(f, [[a, -0.01, y(a)], [b, -0.01, y(b)], [(b + q) / 2, s / 2, (y(b) + rise[i]) / 2 + 0.14], [(a + p) / 2, r / 2, (y(a) + rise[i - 1]) / 2 + 0.14]], [0, 0, 1], TURF); m.flat(f, [[(a + p) / 2, r / 2, (y(a) + rise[i - 1]) / 2 + 0.14], [(b + q) / 2, s / 2, (y(b) + rise[i]) / 2 + 0.14], [q, s, rise[i]], [p, r, rise[i - 1]]], [0, 0, 1], TURF); }
  granite(m, D, { u0: 10.8, u1: 12.1, y0: 19.9, top: [[10.8, 25.05], [12.1, 25.05]] }, 'coursed', { ...OLD, seed: 21 }); granite(m, G, { u0: -2.2, u1: 0, y0: 19.9, top: [[-2.2, 25.0], [-0.55, 24.45], [0, 24.3]] }, 'coursed', { ...OLD, seed: 22 });
}

// The way up from the town: granite setts, large and worn, between two garden walls with a low plinth along the foot of each.
const WEATHERED = { ...GRANITE.coursed, tones: [0x85827a, 0x78756c, 0x918e84, 0x7f7a6e, 0x8a867a].map(lin), look: of('coursed', 0x807c72), mortar: of('concrete', 0x6a665c), high: [0.15, 0.32], long: [0.22, 0.7], rag: 0.04 };
const SOUTH = [[0.86, 0.1], [0.52, 3.7], [-0.6, 6.8], [-1.4, 8.9]], NORTH = [[3.72, 0.1], [3.62, 1.9], [4.04, 4.35], [3.85, 7], [3.7, 9.2]], along = (line, o) => { for (let i = 1; i < line.length; i++) if (o <= line[i][1]) { const [a, p] = line[i - 1], [b, q] = line[i]; return a + ((b - a) * (o - p)) / (q - p); } return line.at(-1)[0]; };
export function lineWall(m, f, line, { foot, top, wide = 0.45, seed = 1, how = OLD, cap = CUT, sides = [1, -1] }) { // a mortared wall along [u, o] points, a row of rough stones laid along its top. foot, top: heights at its ends
  const P = line.map(([u, o]) => xz(f, u, o)), L = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), all = L.reduce((a, b) => a + b, 0), high = (d) => top[0] + ((top[1] - top[0]) * d) / all; let gone = 0;
  P.slice(1).forEach((p, i) => {
    const q = P[i], l = L[i], g = new Frame(q[0], q[1], p[0] - q[0], p[1] - q[1]), h = wide / 2, a = high(gone) - 0.12, b = high(gone + l) - 0.12, r = g.back(l, 0);
    for (const s of sides) { const k = s > 0 ? g : r, [c, d] = s > 0 ? [a, b] : [b, a]; granite(m, k, { u0: -0.02, u1: l + 0.02, o: h, y0: foot, top: [[-0.02, c], [l + 0.02, d]] }, 'coursed', { ...how, seed: seed + i * 2 + s }); }
    m.flat(g, [[0, -h, a], [l, -h, b], [l, h, b], [0, h, a]], [0, 0, 1], cap[1]); for (const [u, s] of [[0, -1], [l, 1]]) m.flat(g, [[u, -h, foot], [u, h, foot], [u, h, s < 0 ? a : b], [u, -h, s < 0 ? a : b]], [s, 0, 0], how.look);
    if (m.level > 1) for (let u = 0, j = 0; u < l - 0.05; j++) { const w = Math.min(l - u, 0.35 + 0.45 * chance(seed + j * 3.3 + i)), y = a + ((b - a) * u) / l; block(m, g, u + 0.006, u + w - 0.006, -h - 0.03, h + 0.03 + 0.02 * chance(j), y - 0.02, y + 0.1 + 0.05 * chance(j * 2.1 + seed), cap[j % cap.length], { back: true, c: 0.03 }); u += w; }
    gone += l;
  });
}
// The old tree by the south wall, bare in P1159: one short trunk, then many limbs, parting again and again.
function bare(m) {
  if (m.level < 1) return; const bark = [0x6b6458, 0x766e61, 0x5f594e].map((c) => of('concrete', c)); let n = 0; const limb = (p, d, l, r, deep) => {
    const k = n++, q = p.map((v, i) => v + d[i] * l); m.mesh.bar(p, q, r, bark[k % 3], r > 0.03 ? 7 : 4); if (!deep) return;
    for (let i = 0, c = deep > 3 ? 2 : 2 + (chance(k * 3.3) > 0.55); i < c; i++) { const a = 6.283 * (i / c + chance(k * 1.7 + i)), s = 0.38 + 0.3 * chance(k * 2.9 + i), v = [d[0] + Math.cos(a) * s, d[1] + 0.12 - 0.1 * i, d[2] + Math.sin(a) * s], h = Math.hypot(...v); limb(q, v.map((t) => t / h), l * (0.68 + 0.2 * chance(k * 5.1 + i)), r * 0.68, deep - 1); }
  };
  const [x, , z] = X.at(-2.5, 6.3, 0); m.mesh.bar([x, 18.8, z], [x + 0.08, 20.75, z + 0.05], 0.15, bark[0], 9); for (let i = 0; i < 5; i++) { const a = i * 1.257 + 0.4, v = [Math.cos(a) * 0.42, 1, Math.sin(a) * 0.42], h = Math.hypot(...v); limb([x + 0.08, 20.6 + 0.05 * i, z + 0.05], v.map((t) => t / h), 0.95 + 0.4 * chance(i * 3), 0.068 - i * 0.005, m.level > 1 ? 6 : 1); }
}
function approach(m) {
  const f = X, fine = m.level > 1, near = m.level > 2, sh = (line, d) => line.map(([u, o]) => [u + d, o]);
  lineWall(m, f, [[0.31, 0.1], [-0.03, 3.7], [-1.36, 7.2]], { foot: 18.4, top: [21.15, 20.85], wide: 0.5, seed: 31, how: WEATHERED }); lineWall(m, f, sh(NORTH, 0.55), { foot: 16.3, top: [21.05, 20.95], wide: 0.5, seed: 41, how: WEATHERED });
  if (m.level > 0.5) for (const [line, d, k] of [[SOUTH, -0.14, 1], [NORTH, 0.14, 2]]) { const part = [0.15, 1.4, 2.7, 3.9].map((o) => [along(line, o) + d, o]); for (let i = 1; i < part.length; i++) lineWall(m, f, [part[i - 1], part[i]], { foot: 18.4, top: [road(part[i - 1][1]) + 0.52, road(part[i][1]) + 0.5], wide: 0.34, seed: 60 + i * 3 + k, how: WEATHERED }); }
  // the low dry wall that goes on south from its end: rough stones laid without mortar, moss between (P1159)
  lineWall(m, f, [[-1.55, 7.25], [-4.6, 7.3]], { foot: 18.6, top: [20.2, 20.1], wide: 0.42, seed: 77, how: { ...WEATHERED, mortar: of('concrete', 0x4d493d), high: [0.16, 0.32], long: [0.22, 0.55], rag: 0.03, joint: 0.003, swell: 0.03, rough: 0.01, split: 0.2, vary: 0.3 } });
  // the setts
  const S = [0x8a867d, 0x827e75, 0x918c82, 0x857c70, 0x96918a, 0x7d796f].map((c) => of('concrete', c)), bed = of('concrete', 0x6e6960), rows = fine ? 26 : 5, O0 = 0.1, O1 = 9.1;
  for (let j = 0, o = O0; o < O1 - 0.03; j++) {
    const d = fine ? 0.17 + 0.17 * chance(j * 5.3) : (O1 - O0) / rows, e = Math.min(O1, o + d), a = Math.min(along(SOUTH, o), along(SOUTH, e)) - 0.3, b = Math.max(along(NORTH, o), along(NORTH, e)) + 0.3, y = road(o), z = road(e), h = near ? -0.02 : 0.03; m.flat(f, [[a, o, y + h], [b, o, y + h], [b, e, z + h], [a, e, z + h]], [0, 0, 1], fine ? bed : S[j % 4]);
    if (fine) for (let u = a - 0.4 * chance(j), i = 0; u < b; i++) { const w = 0.2 + 0.36 * chance(i * 7.1 + j * 3.3), p = Math.max(a, u) + 0.008, q = Math.min(b, u + w) - 0.008, k = S[Math.floor(chance(i * 3.9 + j * 11.7) * 6)], n = 0.012 * chance(i * 2 + j * 5), lean = 0.014 * (chance(i + j * 9) - 0.5), skew = 0.05 * (chance(i * 4.4 + j) - 0.5); u += w; if (q - p < 0.06) continue;
      if (!near) { m.flat(f, [[p, o + 0.014, y + 0.045], [q, o + 0.014, y + 0.045], [q, e - 0.014, z + 0.045], [p, e - 0.014, z + 0.045]], [0, 0, 1], k); continue; }
      block(m, f, p, q, o + 0.008, e - 0.008, 0, 0.055, k, { c: 0.02, way: ([v, r, t]) => [v + skew * (r - o), r + skew * 0.6 * (v - p), road(r) + n + t + lean * (v - (p + q) / 2) * 2] }); }
    o = e;
  }
  if (!fine) return; // the iron grating in the lane just inside (P325, P324)
  { const [u, o] = [9.75, 0.75]; for (const [a, b, p, q] of [...[0, 1, 2, 3, 4].flatMap((k) => [[k * 0.23, k * 0.23 + 0.23, 0, 0.04], [k * 0.23, k * 0.23 + 0.23, 0.36, 0.4]]), [0, 0.04, 0, 0.4], [1.11, 1.15, 0, 0.4]]) m.box(D, u + a, u + b, o + p, o + q, 20.4, 20.785 - 0.14 * a, IRON); for (let i = 1; i < 14; i++) m.box(D, u + i * 0.082 - 0.018, u + i * 0.082 + 0.018, o, o + 0.4, 20.4, 20.78 - 0.14 * i * 0.082, of('concrete', 0x5c4a3c)); m.flat(D, [[u, o, 20.77], [u + 1.15, o, 20.61], [u + 1.15, o + 0.4, 20.61], [u, o + 0.4, 20.77]], [0, 0, 1], of('render', 0x151413)); }
}

// Plants of a place: all of them close to, and from further off only those a metre or more across.
export const grow = (m, name) => { const rows = own.gardens[name] ?? []; if (m.level > 0) plant(m.mesh, m.level > 1 ? rows : rows.filter((r) => r[4] >= (m.level < 1 ? 1.05 : 0.9)), m.level); };

export const GARRISON_GATE = { 991175061: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); outside(m); inside(m); over(m); bell(m); approach(m); bare(m); grow(m, 'garrisongate'); } };
