// Bay Tree Cottage, Old Town (P1506, from its gate; the camera solved with the house, within about 2 pixels; OpenStreetMap 233166470): a low granite cottage of two storeys against the taller
// white house at its left, small panes in white frames, a stone porch under a lean-to of old slates with a rough timber over its window, a court of brown blocks, and a lane wall under cotoneaster in berry.
// Not in the photograph, so judged: the porch's door (its mat lies at the porch's left side), the right-hand end, all behind (the survey's shape: a flat-roofed block of two storeys at the left, the
// slates running lower at the right over a flat-roofed room), the court under the bushes at the left, the lane wall past the tree.
// u runs along the front from its left corner as seen from the garden, o out to the gate; heights are above mean sea level.
import gardens from './gardens.gen.js';
import { plant } from '../garden.js';
import { PAINTS, ashlar, block, carriageLamp, chance, faced, ridge, slateEdge } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';

const F = new Frame(1425.6, -274.4, 0.70711, -0.70711), L = 9.57, G = 4.7, FOOT = 4.3, MID = -2.49, TOP = 10.31, EAVE = 8.65, FALL = (TOP - EAVE) / -MID, FLAT = 9.88, LOW = 7.3;
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
const STONES = [0x847d75, 0x958e84, 0x746e68, 0x9b8f80, 0x7f746b, 0x8c867e, 0x6b665f, 0x988674, 0x8a7a70].map(lin), POINTING = of('concrete', 0x82786a), GRANITE = of('rubble', 0x93887a), PALER = [0xa49a89, 0xb0a593, 0x978e80, 0xa89a84, 0x9c9488].map(lin);
const SLATE = of('slate', 0x757576), OLD = of('slate', 0x8b8272), UPVC = gloss(0xf3f5f6), LEAD = of('concrete', 0x66707c), SILL = of('concrete', 0x5d6268), RENDER = of('render', 0xd8d2c4), FELT = of('concrete', 0x7b7d7e), STACK = of('concrete', 0xb3a898), CEMENT = of('concrete', 0x77797a), POT = of('concrete', 0xd0bf9d), LOG = of('boards', 0x4a3018), DARK = gloss(0x3f2a22, 'brown', 200), DISH = gloss(0x66788c, 'grey');
const BLOCKS = [0x8f857c, 0x9a8f85, 0x857a70, 0x968a80, 0x8a8078].map((c) => of('concrete', c)), BED = of('concrete', 0x4b4034), JOINT = of('concrete', 0x5d554d);
const win = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], vent: [0.665], grid: [3, 2], head: [3, 1] }, make: 'casement', paint: UPVC, frame: 0.07, deep: 0.09, ajar: false, sill: false, ...more });
const FRONT = [win(2.3, 3.13, 7.27, 8.44), win(2.3, 3.14, 5.13, 6.34), win(6.85, 7.65, 7.27, 8.4), win(6.86, 7.66, 5.13, 6.49)];
const RUB = { look: GRANITE, mortar: POINTING, high: [0.15, 0.29], long: [0.17, 0.52], joint: 0.006, rag: 0.035, vary: 0.2, swell: 0.009, split: 0.15 };

function house(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more }), rear = f.back(0, 0), list = (l) => (some ? l : []);
  ashlar(m, f, { u0: 0, u1: L, y0: FOOT, top: [[0, EAVE - 0.02], [L, EAVE - 0.02]], holes: FRONT }, { ...RUB, tones: STONES, seed: 41 });
  if (some) for (const w of FRONT) if (w.u0 !== 6.86) box(w.u0 - 0.06, w.u1 + 0.09, -0.08, 0.05, w.y0 - 0.055, w.y0, SILL);
  if (fine) { // the long stone over the lower window; two dark round ones under the eaves; the broken end of the front, a stone's width past the corner
    for (const [a, b, y, z, k] of [[2.2, 3.3, 6.35, 6.72, 3], [0.22, 0.6, 8.14, 8.36, 5], [0.68, 0.98, 8.13, 8.29, 7]]) faced(m, f, a, b, 0.012, y, z, 0.035, k, of('concrete', k === 3 ? 0x9a8f7e : 0x4f4a45));
    for (let i = 0, y = FOOT; y < 8.05; i++) { const h = 0.24 + 0.14 * chance(i * 3.1), w = 0.1 + 0.12 * chance(i * 7.7); block(m, f, -w, 0.02, -0.24, 0.012 * chance(i), y, Math.min(8.13, y + h) - 0.012, { layer: LAYER.concrete, color: STONES[(i * 5) % 9] }, { c: 0.03 }); y += h; }
  }
  // the white house next door: its gable of bare grey cement above these slates, and the broad stack on it
  { const top = (o) => (o > -2.95 ? 10.42 + (-0.25 - o) * 0.86 : 12.74 + (o + 2.95) * 0.98); m.flat(f, [[0.006, -0.25, 8.6], [0.006, -5.6, 8.6], [0.006, -5.6, top(-5.6)], [0.006, -2.95, top(-2.95)], [0.006, -0.25, top(-0.25)]], [1, 0, 0], { ...CEMENT, whole: true }); if (some) m.box(f, -0.62, 0.02, -3.08, -1.4, 11.2, 13.45, CEMENT, { back: true }); if (some) m.box(f, -0.68, 0.08, -3.14, -1.34, 13.45, 13.57, CEMENT, { back: true, under: true }); }
  // the gable, and the slates running down behind over the low room
  const R = f.across(L, 0, 1), Rx = (o) => { const p = f.at(L, o, 0); return (p[0] - R.x) * R.t[0] + (p[2] - R.z) * R.t[1]; }, slope = (o) => TOP - Math.abs(o - MID) * FALL, B1 = -5.2, gable = [[Rx(0), slope(0)], [Rx(MID), TOP], [Rx(B1), slope(B1)]].sort((a, b) => a[0] - b[0]);
  m.wall(R, { u0: gable[0][0], u1: gable[2][0], y0: FOOT, top: gable, look: GRANITE });
  if (near) ashlar(m, R, { u0: Math.min(Rx(0), Rx(-1.2)), u1: Math.max(Rx(0), Rx(-1.2)), o: 0.004, y0: FOOT, top: [[Math.min(Rx(0), Rx(-1.2)), 8.6], [Math.max(Rx(0), Rx(-1.2)), 8.6]] }, { ...RUB, swell: 0, tones: STONES, seed: 47 });
  m.wall(rear, { u0: -L, u1: -5.6, o: -B1, y0: LOW - 0.1, top: [[-L, slope(B1)], [-5.6, slope(B1)]], look: GRANITE });
  // the two-storey block behind the ridge, and the low room
  const K = -9.1; for (const [u, s] of [[0, -1], [5.6, 1]]) m.flat(f, [[u, -3.1, FOOT], [u, K, FOOT], [u, K, FLAT], [u, -3.1, FLAT]], [s, 0, 0], { ...RENDER, whole: true }); m.wall(rear, { u0: -5.6, u1: 0, o: -K, y0: FOOT, top: [[-5.6, FLAT], [0, FLAT]], look: RENDER, holes: list([win(-4.9, -3.9, 7.6, 8.8), win(-2.0, -1.0, 7.6, 8.8), win(-4.9, -3.7, 5.4, 6.6), { u0: -2.2, u1: -1.3, y0: G, y1: 6.75, style: 'door', leaf: 'half', paint: UPVC, deep: 0.08, sill: false }]) });
  m.flat(f, [[-0.0, -3.0, FLAT + 0.02], [5.68, -3.0, FLAT + 0.02], [5.68, K - 0.08, FLAT + 0.02], [0, K - 0.08, FLAT + 0.02]], [0, 0, 1], FELT); if (some) { box(0, 5.68, K - 0.08, K, FLAT - 0.16, FLAT + 0.05, UPVC, { back: true }); box(5.6, 5.68, K, -3.2, FLAT - 0.16, FLAT + 0.05, UPVC); }
  const Z = -9.4; m.wall(R, { u0: Math.min(Rx(B1), Rx(Z)), u1: Math.max(Rx(B1), Rx(Z)), y0: FOOT, top: [[Math.min(Rx(B1), Rx(Z)), LOW], [Math.max(Rx(B1), Rx(Z)), LOW]], look: RENDER }); m.wall(rear, { u0: -L, u1: -5.6, o: -Z, y0: FOOT, top: [[-L, LOW], [-5.6, LOW]], look: RENDER, holes: list([win(-8.4, -7.0, 5.6, 6.7)]) });
  m.flat(f, [[5.6, B1 + 0.02, LOW], [L, B1 + 0.02, LOW], [L, Z, LOW], [5.6, Z, LOW]], [0, 0, 1], FELT); if (some) { box(5.6, L + 0.06, Z - 0.06, Z, LOW - 0.16, LOW + 0.05, UPVC, { back: true }); box(L, L + 0.06, Z, B1, LOW - 0.16, LOW + 0.05, UPVC); }
  // slates, their last course to the gable's edge, lead along the ridge and up the white house's wall; gutter and pipe
  m.roof(f, { u0: 0, u1: L + 0.07, mid: MID, ridge: TOP, front: [0, EAVE], back: null, cover: SLATE, eaves: 0.15, spout: UPVC, tiles: LEAD });
  m.flat(f, [[0, MID, TOP + 0.05], [5.6, MID, TOP + 0.05], [5.6, -3.2, slope(-3.2) + 0.05], [0, -3.2, slope(-3.2) + 0.05]], [0, -FALL, 1], SLATE); m.flat(f, [[5.6, MID, TOP + 0.05], [L + 0.07, MID, TOP + 0.05], [L + 0.07, B1 - 0.15, slope(B1 - 0.15) + 0.05], [5.6, B1 - 0.15, slope(B1 - 0.15) + 0.05]], [0, -FALL, 1], { ...SLATE, whole: true });
  if (some) { for (const s of [1, -1]) m.flat(f, [[0, MID, TOP + 0.11], [8.95, MID, TOP + 0.11], [8.95, MID + s * 0.17, TOP + 0.11 - 0.17 * FALL], [0, MID + s * 0.17, TOP + 0.11 - 0.17 * FALL]], [0, s, 1], LEAD); m.flat(f, [[0.012, 0.1, slope(0.1) + 0.05], [0.012, MID, TOP + 0.05], [0.012, MID, TOP + 0.24], [0.012, 0.1, slope(0.1) + 0.22]], [1, 0, 0], LEAD); m.flat(f, [[0.01, 0.12, slope(0.12) + 0.066], [0.01, MID, TOP + 0.066], [0.17, MID, TOP + 0.066], [0.17, 0.12, slope(0.12) + 0.066]], [0, FALL, 1], LEAD); }
  if (fine) { m.mesh.bar(f.at(0, MID, TOP + 0.12), f.at(8.95, MID, TOP + 0.12), 0.035, LEAD, 8); box(-0.02, L, 0, 0.065, EAVE - 0.24, EAVE - 0.09, UPVC); m.pipe(f, 0.2, 0.0, G, EAVE - 0.12, UPVC, 0.15); }
  // the stack on the gable, its flat cap, a tall pale pot, the dish behind it
  const [a, b, p, q] = [9.0, 9.6, -3.1, -2.2]; if (fine) { m.box(f, a + 0.01, b - 0.01, p, q - 0.01, 9.6, 10.92, STACK, { back: true }); ashlar(m, f, { u0: a, u1: b, o: q, y0: 9.9, top: [[a, 10.9], [b, 10.9]] }, { ...RUB, look: STACK, tones: PALER, high: [0.22, 0.34], long: [0.24, 0.5], swell: 0.01, seed: 5 }); const g = f.across(a, 0, -1), at = (o) => { const w = f.at(a, o, 0); return (w[0] - g.x) * g.t[0] + (w[2] - g.z) * g.t[1]; }, [i, j] = [at(p), at(q)].sort((x, y) => x - y); ashlar(m, g, { u0: i, u1: j, y0: 9.95, top: [[i, 10.9], [j, 10.9]] }, { ...RUB, look: STACK, tones: PALER, high: [0.22, 0.34], long: [0.24, 0.5], swell: 0.01, seed: 8 }); } else m.box(f, a, b, p, q, 9.6, 10.92, STACK, { back: true });
  if (some) { block(m, f, a - 0.05, b + 0.05, p - 0.05, q + 0.05, 10.88, 10.95, STACK, { c: 0.03, back: true }); block(m, f, a - 0.12, b + 0.12, p - 0.12, q + 0.12, 10.95, 11.03, STACK, { c: 0.015, back: true }); const [x, , z] = f.at(9.24, -2.5, 0); m.mesh.lathe({ x, z, sides: near ? 16 : 7, rings: [[0.17, 11.02], [0.15, 11.1], [0.135, 11.14], [0.12, 11.6], [0.135, 11.63], [0.135, 11.7], [0.095, 11.71], [0.09, 11.5], [0.001, 11.5]], ...POT }); }
  if (fine) { const c = [9.93, -3.0, 10.68], n = near ? 20 : 10, Q = (r, k, d) => { const t = (k / n) * 6.2832, w = Math.cos(t) * r; return f.at(c[0] + w * 0.8, c[1] - d + w * 0.6, c[2] + Math.sin(t) * r); }; for (let k = 0; k < n; k++) for (const [r, d, s, e] of [[0.001, 0.06, 0.2, 0.035], [0.2, 0.035, 0.34, -0.03]]) { const w = [Q(r, k, d), Q(r, k + 1, d), Q(s, k + 1, e), Q(s, k, e)]; m.mesh.poly(w, DISH); m.mesh.poly(w.slice().reverse(), DISH); } m.mesh.bar(f.at(9.55, -2.7, 10.55), f.at(9.9, -2.9, 10.62), 0.02, DISH, 6); }
  if (fine) carriageLamp(m, f, 3.63, 0.01, 6.6, 0.13);
}

// The porch: rough stone under old slates, open to the left, where its mat lies.
function porch(m) {
  if (m.level < 0.6) { m.box(F, 4.41, 6.67, 0, 1.45, FOOT, 6.8, GRANITE); m.flat(F, [[4.3, 0, 7.3], [6.8, 0, 7.3], [6.75, 1.6, 6.77], [4.38, 1.6, 6.77]], [0, 0.3, 1], OLD); return; }
  const f = F, fine = m.level > 1, near = m.level > 2, [a, b, D] = [4.41, 6.67, 1.45], Y0 = 7.27, Y1 = 6.76, E = 1.57, fall = (Y0 - Y1) / E, box = (u, v, p, q, y, z, look, more) => m.box(f, u, v, p, q, y, z, look, { under: true, ...more }), W = win(5.08, 5.9, 5.42, 6.6, { deep: 0.1 }), rub = { ...RUB, tones: [...PALER, ...STONES.slice(0, 5)], high: [0.15, 0.36], long: [0.2, 0.6], rag: 0.06, swell: 0.02 };
  ashlar(m, f, { u0: a, u1: b, o: D, y0: FOOT, top: [[a, 6.6], [b, 6.6]], holes: [W] }, { ...rub, seed: 61 });
  for (const [u, s] of [[a, -1], [b, 1]]) { const g = f.across(u, 0, s), at = (o) => { const w = f.at(u, o, 0); return (w[0] - g.x) * g.t[0] + (w[2] - g.z) * g.t[1]; }, k = [[at(0), Y0 - 0.03], [at(D), Y0 - 0.03 - D * fall]].sort((x, y) => x[0] - y[0]), door = [at(0.12), at(0.95)].sort((x, y) => x - y); ashlar(m, g, { u0: k[0][0], u1: k[1][0], y0: FOOT, top: k, holes: s < 0 ? [{ u0: door[0], u1: door[1], y0: 4.75, y1: 6.7, style: 'door', leaf: 'half', paint: UPVC, deep: 0.14, sill: false, step: false }] : [] }, { ...rub, seed: 67 + s }); }
  // slates, a strip of lead at their head, white boards down the sides and along the front with the timber let in between
  m.flat(f, [[4.3, 0, Y0 + 0.03], [6.78, 0, Y0 + 0.03], [6.74, E + 0.06, Y1 - 0.02 + 0.03], [4.36, E + 0.06, Y1 - 0.02 + 0.03]], [0, fall, 1], { ...OLD, whole: true }); m.flat(f, [[4.36, E + 0.06, Y1 - 0.01], [6.74, E + 0.06, Y1 - 0.01], [6.78, 0, Y0], [4.3, 0, Y0]], [0, 0, -1], DARK); if (fine) slateEdge(m, f, 4.36, 6.74, E + 0.06, Y1 + 0.01, fall, OLD);
  box(4.26, 6.8, 0, 0.025, Y0 + 0.0, Y0 + 0.11, LEAD); m.flat(f, [[4.26, 0.02, Y0 + 0.045], [6.8, 0.02, Y0 + 0.045], [6.8, 0.17, Y0 + 0.045 - 0.15 * fall], [4.26, 0.17, Y0 + 0.045 - 0.15 * fall]], [0, fall, 1], LEAD);
  for (const u of [4.33, 6.7]) block(m, f, u, u + 0.03, 0.02, E, 0, 0.17, UPVC, { back: true, way: ([x, o, h]) => [x, o, Y0 - 0.17 - o * fall + h] });
  box(4.36, 5.07, D, E, 6.575, Y1 - 0.01, UPVC); box(6.06, 6.71, D, E, 6.575, Y1 - 0.01, UPVC); if (fine) { const n = near ? 12 : 6, N = near ? 9 : 4, P = (i, k) => { const t = (k / n) * 6.2832, u = 5.03 + (1.08 * i) / N, r = 0.082 + 0.014 * chance(i * 3.3 + (k % n) * 1.7) - (i === 0 || i === N ? 0.02 : 0); return [u, D + 0.075 + Math.cos(t) * r * 0.95, 6.655 + Math.sin(t) * r]; }; for (let i = 0; i < N; i++) for (let k = 0; k < n; k++) { const t = ((k + 0.5) / n) * 6.2832; m.flat(f, [P(i, k), P(i + 1, k), P(i + 1, k + 1), P(i, k + 1)], [0, Math.cos(t), Math.sin(t)], LOG); } for (const i of [0, N]) m.flat(f, Array.from({ length: n }, (_, k) => P(i, k)), [i ? 1 : -1, 0, 0], of('boards', 0x7a5a38)); } else box(5.06, 6.07, D, E + 0.02, 6.57, 6.75, LOG);
  box(4.98, 6.01, D - 0.1, D + 0.09, 5.35, 5.42, SILL); if (fine) block(m, f, 4.95, 6.04, D - 0.05, D + 0.07, 5.3, 5.35, of('concrete', 0xb3a998), { c: 0.01 });
}

// The court of brown blocks and the path to the gate, the beds, the lane wall with its white-washed boulders at the gate, the gate standing open.
function garden(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, flat = (pts, y, look) => m.flat(f, pts.map(([u, o, h = 0]) => [u, o, y + h]), [0, 0, 1], look), Y = G + 0.02;
  const paved = [[0.05, 4.4, 0, 1.28], [3.4, 4.43, 1.28, 5.75], [4.43, 6.75, 1.46, 1.8]]; for (const [a, b, p, q] of paved) flat([[a, p], [b, p], [b, q], [a, q]], Y - (near ? 0.008 : 0), near ? JOINT : BLOCKS[1]);
  if (near) for (const [a, b, p, q] of paved) for (let o = p, r = 0; o < q - 0.03; o += 0.105, r++) for (let u = a - (r % 2) * 0.105, i = 0; u < b - 0.02; u += 0.21, i++) { const c = Math.max(a, u) + 0.004, d = Math.min(b, u + 0.21) - 0.004, k = r * 17.3 + i * 3.1 + a, t = 0.86 + 0.26 * chance(k), look = BLOCKS[Math.floor(chance(k * 1.7) * 5)]; if (d - c > 0.03) flat([[c, o + 0.004], [d, o + 0.004], [d, Math.min(q, o + 0.101)], [c, Math.min(q, o + 0.101)]], Y + 0.003 * chance(k * 2.9), { ...look, color: look.color.map((v) => v * t) }); }
  if (near) m.box(f, 3.98, 4.4, 0.18, 0.86, Y, Y + 0.02, DARK); // the mat
  const soil = (pts) => flat(pts, Y + 0.05, BED); if (some) { soil([[0.05, 1.28], [3.4, 1.28], [3.4, 5.4], [0.05, 5.4]]); soil([[4.43, 1.8], [6.75, 1.8], [6.75, 5.1], [4.43, 5.5]]); soil([[6.75, 0.1], [11.2, 0.1], [11.2, 3.0], [6.75, 5.0]]); }
  if (fine) { m.box(f, 3.32, 3.4, 1.28, 5.4, G - 0.05, Y + 0.09, BLOCKS[0]); m.box(f, 4.43, 4.5, 1.8, 5.5, G - 0.05, Y + 0.09, BLOCKS[0]); m.box(f, 0.05, 3.32, 1.28, 1.35, G - 0.05, Y + 0.09, BLOCKS[0]); m.box(f, 4.5, 6.75, 1.8, 1.87, G - 0.05, Y + 0.09, BLOCKS[0]); }
  // the lane wall: from the gate up along the lane, then round behind the tree
  const line = [[4.62, 5.86], [6.2, 5.2], [8.6, 4.2], [11.3, 2.95], [11.65, 1.2], [11.6, -3.2]], tone = (k) => { const c = lin([0xb9ad97, 0xa89c88, 0xc9beaa, 0x9c907c, 0xb3a58d][Math.floor(chance(k * 5.3) * 5)]); return { layer: LAYER.concrete, color: c.map((v) => v * (0.85 + 0.3 * chance(k * 2.3))) }; };
  for (let i = 1; i < line.length; i++) {
    const p = f.at(...line[i - 1], 0), q = f.at(...line[i], 0), g = new Frame(p[0], p[2], q[0] - p[0], q[2] - p[2]), l = Math.hypot(q[0] - p[0], q[2] - p[2]), h0 = [5.45, 5.68, 5.9, 6.1, 6.2][i - 1], h1 = [5.68, 5.9, 6.1, 6.2, 6.3][i - 1], w = 0.22;
    if (!fine) { m.box(g, 0, l, -w, w, FOOT, (h0 + h1) / 2, of('rubble', 0xa89c88), { back: true }); continue; }
    m.box(g, 0, l, -w + 0.06, w - 0.06, FOOT, Math.min(h0, h1) - 0.1, of('concrete', 0x5a5145), { back: true });
    for (const s of [1, -1]) { const face = s > 0 ? g : g.back(l, 0); for (let r = 0, y = G - 0.15; r < 5; r++) { const h = [0.36, 0.28, 0.26, 0.22, 0.3][r]; for (let u = -0.12 * (r % 2), k = 0; u < l - 0.05; k++) { const d = 0.26 + 0.38 * chance(k * 3.7 + r * 11 + i * 5 + s), c = Math.min(l, u + d), t = (s > 0 ? u : l - u) / l, head = h0 + (h1 - h0) * Math.max(0, Math.min(1, t)); if (y + h * 0.4 < head) faced(m, face, u, c, w - 0.09, y, Math.min(head, y + h) + 0.02, 0.09, k * 1.9 + r + i * 7, tone(k + r * 9 + i * 31 + s)); u += d - 0.01; } y += h - 0.01; } }
    for (let u = 0, k = 0; u < l - 0.08; k++) { const d = Math.min(l - u, 0.3 + 0.3 * chance(k * 7.1 + i)), h = h0 + ((h1 - h0) * u) / l; block(m, g, u + 0.01, u + d - 0.005, -w + 0.02 * chance(k), w - 0.03 * chance(k + 4), h - 0.16, h + 0.04 * chance(k * 3.3), tone(k * 3 + i), { c: 0.05, back: true }); u += d; }
  }
  // the galvanised gate across the path, waist high: a round rail that ends in a scroll at the wall, thin bars under it
  if (fine) {
    const ZINC = gloss(0xa9b3bd, 'grey', 110), bar = (a, b, r = 0.012) => m.mesh.bar(f.at(...a), f.at(...b), r, ZINC, near ? 8 : 5), [p, q, o] = [3.42, 4.78, 5.66]; for (const y of [4.86, 5.44]) bar([p, o, y], [q, o, y]); for (const u of [p, q]) bar([u, o, 4.8], [u, o, u === q ? 5.72 : 5.56], 0.018); for (let i = 1; i < 11; i++) { const u = p + ((q - p) * i) / 11; bar([u, o, 4.86], [u, o, 5.44], 0.007); }
    const n = near ? 14 : 6, rail = (i) => [p + (4.44 - p) * (i / n), o, 5.56 + 0.05 * Math.sin((i / n) * Math.PI)], curl = (i) => { const t = (i / n) * 5.2 - 1.9, r = 0.105 * (1 - 0.6 * (i / n)); return [4.5 + Math.cos(t) * r, o, 5.665 + Math.sin(t) * r]; }; for (let i = 0; i < n; i++) { bar(rail(i), rail(i + 1), 0.016); bar(curl(i), curl(i + 1), 0.014); } bar([4.6, o, 5.66], [q, o, 5.7], 0.016);
  }
  if (m.level < 1) { plant(m.mesh, (gardens.baytree ?? []).filter(([k]) => k === 'bush'), m.level); return; }
  const at = (kind, u, o, size, h = Y + 0.05, a = u + o) => { const [x, , z] = f.at(u, o, 0); return [kind, x, z, h, size, a, 0]; }, rows = [];
  // lavender on both sides of the path; the bushes and straps of gardens.json, and berries over the eleven that hang on the wall
  for (const [u, o, k] of [[3.05, 1.75, 0.62], [2.75, 2.2, 0.6], [3.08, 2.45, 0.66], [2.95, 3.1, 0.66], [3.1, 3.7, 0.6], [4.8, 2.3, 0.6], [5.25, 2.25, 0.55], [4.78, 2.85, 0.65], [5.2, 3.1, 0.6], [4.8, 3.45, 0.6]]) rows.push(at('lavender', u, o, k));
  const own = gardens.baytree ?? []; for (const [kind, x, z, y, size, turn, up] of own.slice(0, 11)) rows.push(['berries', x, z, y, size * 1.36, turn, up]);
  plant(m.mesh, near ? rows : rows.filter(([k], i) => (fine ? k === 'berries' || i % 2 : k === 'berries')), near ? m.level : 1, true); plant(m.mesh, m.level > 1 ? own : own.filter(([k, , , , size]) => k === 'bush' && size > 1), m.level);
}

export const BAY_TREE = { 233166470: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m); porch(m); garden(m); } };
