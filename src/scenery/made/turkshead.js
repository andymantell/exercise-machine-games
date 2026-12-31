// The Turk's Head, the pub at the head of the slip on St Agnes (OpenStreetMap 234967160): once the coastguards' boat shed, a white gable to the sea with a long low wing of bare stone beside it.
// The front is off P1647 (2010), P261 (1995) and P262 (2003), solved together with the house within about 2 pixels in 1,000. The garden side, the back and the plan are off the measured drawings of the house as it stood in 2023 in the
// council's planning register (P/24/005, "existing" sheets) and the photographs in its design statement, looked at only: a glass room over a flat-roofed kitchen. It is made as it stood then: the glass room may since have made way for a new one.
// Judged: the back gable's face, the wing's yard and its doors, rooms, how the slates have aged. u runs along the gable from its left corner as seen from the slip, o out to the slip; heights are above mean sea level.
import { PAINTS, ashlar, block, chance, gutter, pipe, slateEdge } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { lettering } from './lettering.js';
import { furniture, yard } from './turksyard.js';

export const F = new Frame(-1632.69, 1520.16, -0.7526, -0.6585);
const L = 0.21, R = 6.49, MID = 3.35, FACE = 0.01, BACK = -16.2, RIDGE = 15.02, EAVE = 12.88, FOOT = 7.8, FALL = (RIDGE - EAVE) / (R - MID);
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
const WALL = of('render', 0xf1f0eb), WHITE = gloss(0xf3f3ef), BLACK = gloss(0x1b1c1e, 'black', 90), SLATE = of('slate', 0x54565a), SLATES2 = of('slate', 0x5b5650), LICHEN = of('concrete', 0x716747), SILL = of('concrete', 0x41454a), BRICK = of('concrete', 0x4a332c), CLAYPOT = gloss(0x7d4a36, 'brown', 210), GRANITE = of('rubble', 0x7d6a58), IRON = gloss(0x23272b, 'black', 150), ROUGH = of('concrete', 0xc9c6ba), ASPHALT = of('concrete', 0x45433f), MILKY = gloss(0xdde4e3, 'white', 70);
const PAINTED = [0xf3f2ed, 0xf0efe9, 0xf2f1eb, 0xeeede7].map(lin), JOINT = of('render', 0xeae8e1), STONES = [0x6a584a, 0x75655a, 0x5b4d43, 0x80705f, 0x675b53, 0x74544a, 0x564a43, 0x83766a, 0x6e6053, 0xcdc9c0, 0x625750, 0x5f5349, 0xb9b2a6, 0x7a6c5e].map(lin), POINT = of('concrete', 0x6b6259);
const BROWN = [0x5d4c42, 0x6a574a, 0x54463d, 0x73604f, 0x66503f].map(lin);
const thick = { tones: PAINTED, look: WALL, mortar: JOINT, high: [0.22, 0.44], long: [0.3, 0.85], joint: 0.006, rag: 0.075, vary: 0.03, swell: 0.008, split: 0.4, skin: LAYER.render };
const bare = { look: GRANITE, mortar: POINT, high: [0.17, 0.38], long: [0.22, 0.66], joint: 0.006, rag: 0.042, vary: 0.28, swell: 0.03, split: 0.5 };
const lathe = (m, f, u, o, rings, look, sides = m.level > 2 ? 16 : 7) => { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides, rings, ...look }); };
const sash = (u0, u1, y0, y1, grid, more) => ({ u0, u1, y0, y1, style: { split: [], grid }, make: 'sash', paint: WHITE, frame: 0.07, deep: 0.12, ajar: false, sill: false, seed: 12, ...more });
const lights = (u0, u1, y0, y1, split, grid, more) => ({ u0, u1, y0, y1, style: { split, grid }, make: 'casement', paint: WHITE, frame: 0.06, deep: 0.1, ajar: false, sill: false, seed: 30, ...more });
const roofY = (u) => RIDGE - Math.abs(u - MID) * FALL;

function gable(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, top = [[L, EAVE], [MID, RIDGE], [R, EAVE]];
  const bay = { u0: 0.84, u1: 3.96, y0: 7.95, y1: 10.19, style: null, deep: 0.4, sill: false }, up = { u0: 2.61, u1: 4.02, y0: 11.29, y1: 12.6, style: null, deep: 0.17, sill: false };
  m.wall(f, { u0: L, u1: R, o: FACE, y0: FOOT, top, look: WALL, holes: some ? [bay, up] : [] });
  if (!some) { for (const h of [[0.9, 3.84, 8.5, 10.12], [2.67, 3.97, 11.35, 12.5]]) m.window(f, FACE + 0.01, { u0: h[0], u1: h[1], y0: h[2], y1: h[3], style: 'pair', look: WHITE }); }
  else { // the wide window over a plain wall set back between the jambs, where the boats once went in; the bedroom's over it with its top lights hung open (P1647)
    m.wall(f, { u0: 0.84, u1: 3.96, o: FACE - 0.39, y0: FOOT, top: [[0.84, 10.19], [3.96, 10.19]], look: WALL, holes: [lights(0.9, 3.84, 9.57, 10.12, [0.25, 0.5, 0.75], [2, 2]), lights(0.9, 3.84, 8.5, 9.55, [0.25, 0.5, 0.75], [2, 3])] });
    m.wall(f, { u0: 2.61, u1: 4.02, o: FACE - 0.165, y0: 11.29, top: [[2.61, 12.6], [4.02, 12.6]], look: WALL, holes: [lights(2.67, 3.97, 11.36, 11.93, [0.5], [3, 2], { deep: 0.03 }), { u0: 2.67, u1: 3.97, y0: 11.96, y1: 12.5, style: fine ? null : 'pair', deep: 0.03, sill: false, paint: WHITE }] });
    m.box(f, 2.5, 4.13, FACE - 0.05, FACE + 0.05, 11.22, 11.29, WALL, { under: true }); m.box(f, 0.86, 3.94, FACE - 0.4, FACE - 0.33, 8.42, 8.5, WHITE, { under: true });
  }
  if (fine) {
    const o = FACE - 0.18; m.flat(f, [[2.67, o - 0.05, 11.96], [3.97, o - 0.05, 11.96], [3.97, o - 0.05, 12.5], [2.67, o - 0.05, 12.5]], [0, 1, 0], gloss(0x15171a, 'black', 220));
    const c = Math.cos(0.62), s = Math.sin(0.62), way = ([u, p, y]) => [u, o + 0.02 + p * c + (12.48 - y) * s, 12.48 - (12.48 - y) * c + p * s], B = (a, b, y, z, q = 0.03) => block(m, f, a, b, 0, q, y, z, WHITE, { way, back: true, c: 0.004 });
    for (const [a, b] of [[2.7, 3.3], [3.34, 3.94]]) { B(a, a + 0.05, 11.97, 12.48); B(b - 0.05, b, 11.97, 12.48); B(a, b, 11.97, 12.02); B(a, b, 12.43, 12.48); B((a + b) / 2 - 0.09, (a + b) / 2 - 0.075, 12.0, 12.45, 0.025); B((a + b) / 2 + 0.075, (a + b) / 2 + 0.09, 12.0, 12.45, 0.025); B(a, b, 12.22, 12.235, 0.025); for (const [e, n] of [[0.016, 1], [0.012, -1]]) m.flat(f, [[a, e, 11.97], [b, e, 11.97], [b, e, 12.48], [a, e, 12.48]].map(way), [0, n * c, n * s], gloss(0xb9c6cc, 'white', 25)); }
    // painted stone where it shows through: both corners, and the pier at the right of the window; the rest is plastered smooth
    const strip = (u0, u1, y0, y1, seed, holes = []) => ashlar(m, f, { u0, u1, o: FACE + 0.004, y0, top: [[u0, y1], [u1, y1]], holes }, { ...thick, swell: near ? 0.006 : 0, seed });
    strip(4.02, R, FOOT, 10.4, 3); strip(5.8, R, 10.4, EAVE - 0.02, 5); strip(L, 0.82, FOOT, EAVE - 0.02, 7);
  }
  // white verge boards under the slates, their feet boxed in
  if (some) for (const s of [-1, 1]) { const e = MID + s * (R - MID + 0.13), y = roofY(e); m.flat(f, [[MID, 0.105, RIDGE + 0.05], [e, 0.105, y + 0.05], [e, 0.105, y - 0.14], [MID, 0.105, RIDGE - 0.17]], [0, 1, 0], WHITE); m.flat(f, [[MID, 0.105, RIDGE - 0.17], [e, 0.105, y - 0.14], [e, FACE, y - 0.14], [MID, FACE, RIDGE - 0.17]], [0, 0, -1], WHITE); m.flat(f, [[e, 0.105, y + 0.05], [e, FACE - 0.3, y + 0.05], [e, FACE - 0.3, y - 0.14], [e, 0.105, y - 0.14]], [s, 0, 0], WHITE); }
}

function sides(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, g = f.across(L, 0, -1), h = f.across(R, 0, 1), GR = -13.75, rest = { ...thick, swell: near ? 0.008 : 0 };
  const garden = some ? [sash(-4.1, -3.55, 11.03, 12.46, [2, 4])] : [], inside = [sash(-10.8, -9.86, 11.12, 12.36, [3, 4])];
  const G = { u0: GR, u1: FACE, y0: FOOT, top: [[GR, EAVE], [FACE, EAVE]], look: WALL, holes: garden.concat(fine ? inside : []) };
  if (fine) ashlar(m, g, G, { ...rest, seed: 11 }); else m.wall(g, G);
  m.wall(g, { u0: BACK, u1: GR, y0: FOOT, top: [[BACK, EAVE], [GR, EAVE]], look: WALL, holes: some ? [lights(-16.0, -14.2, 11.64, 12.72, [0.5], [3, 3], { deep: 0.07 })] : [] });
  if (some) { m.box(g, -4.2, -3.45, -0.02, 0.07, 10.95, 11.03, WALL, { under: true }); m.box(g, -16.1, -14.1, -0.02, 0.06, 11.57, 11.64, WHITE, { under: true }); }
  m.wall(h, { u0: -FACE, u1: -BACK, y0: FOOT, top: [[-FACE, EAVE], [-BACK, EAVE]], look: WALL, holes: some ? [lights(10.1, 11.22, 11.5, 12.5, [0.5], [1, 1]), lights(13.3, 14.4, 11.5, 12.5, [0.5], [1, 1]), { u0: 15.1, u1: 15.9, y0: 10.75, y1: 12.65, style: 'door', leaf: 'half', paint: WHITE, deep: 0.08, sill: false }] : [] });
  if (fine) { const S = (u0, u1, y0, seed) => ashlar(m, h, { u0, u1, o: 0.004, y0, top: [[u0, EAVE - 0.02], [u1, EAVE - 0.02]] }, { ...rest, seed }); S(-FACE, 0.86, FOOT, 21); S(0.86, 2.4, 10.02, 23); S(2.4, 9.2, 10.6, 25); }
  m.wall(f.back(0, 0), { u0: -R, u1: -L, o: -BACK, y0: 9.5, top: [[-R, EAVE], [-MID, RIDGE], [-L, EAVE]], look: WALL });
  const r = f.across(MID, 0, 1), W = R - MID; // the roof's own frame: along it is inland, out is to the wing
  m.roof(r, { u0: -0.11, u1: -BACK + 0.12, ridge: RIDGE, front: [W, EAVE], back: [-W, EAVE], cover: SLATE, eaves: 0.14, spout: BLACK, tiles: LICHEN });
  if (fine) for (const w of [1, -1]) { // slates of other shades in places, and yellow lichen that thins out below the ridge (d. 2023)
    const rows = Math.floor(W / 0.24), T = near ? 0.057 : 0.097; for (let k = 0; k < rows; k++) for (let u = -0.08 + (k % 2) * 0.2, i = 0; u < 15.9; u += 0.4, i++) { const t = chance(i * 7.3 + k * 13.7 + w), moss = k < 3 && t < [0.7, 0.42, 0.2][k]; if (!moss && t > 0.13) continue; const a = w * (k * 0.24 + 0.03), b = w * ((k + 1) * 0.24 + 0.03), y = (o) => RIDGE - Math.abs(o) * FALL + T; m.flat(r, [[u, a, y(a)], [u + 0.38, a, y(a)], [u + 0.38, b, y(b)], [u, b, y(b)]], [0, w * FALL, 1], moss ? of('slate', [0x7d6c3e, 0x6d6646, 0x86703a][i % 3]) : [SLATES2, of('slate', 0x63656a), of('slate', 0x4b4d52)][i % 3]); }
  }
  if (some) { m.box(g, BACK, FACE, 0, 0.09, EAVE - 0.22, EAVE - 0.12, WHITE, { under: true }); m.box(h, -FACE, 8.6, 0, 0.08, EAVE - 0.2, EAVE - 0.12, WHITE, { under: true }); }
  if (fine) { pipe(m, g, -0.72, 0, 8.2, EAVE - 0.06, BLACK, 0.2); pipe(m, g, BACK + 0.25, 0, 10.4, EAVE - 0.06, BLACK, 0.2); block(m, h, 0.12, 0.36, 0, 0.02, 8.42, 8.58, gloss(0x4b5257, 'grey', 120), { c: 0.003 }); }
}

// The white stack at the wing's eaves, tall and square, with a brick neck; the old granite one far along the ridge. An aerial is strapped to the first.
function stacks(m) {
  const f = F, fine = m.level > 1;
  m.box(f, 5.84, 6.37, -4.68, -4.18, 12.6, 15.18, WALL, { back: true }); m.box(f, 2.99, 3.55, -11.75, -11.2, 14.4, 15.72, of('squared', 0x8d7f5c), { back: true }); if (m.level < 1) return;
  for (const [a, b, p, q, y, z, look] of [[5.81, 6.4, -4.71, -4.15, 15.18, 15.225, BRICK], [5.92, 6.29, -4.6, -4.26, 15.225, 15.38, BRICK], [5.88, 6.33, -4.64, -4.22, 15.38, 15.425, BRICK], [2.96, 3.58, -11.78, -11.17, 15.72, 15.78, LICHEN], [5.78, 6.43, -4.74, -4.12, 12.95, 13.1, ROUGH]]) m.box(f, a, b, p, q, y, z, look, { under: true, back: true });
  if (!fine) return; lathe(m, f, 6.1, -4.43, [[0.13, 15.42], [0.12, 15.6], [0.14, 15.62], [0.14, 15.67], [0.1, 15.67]], CLAYPOT); lathe(m, f, 3.27, -11.47, [[0.15, 15.77], [0.13, 15.95], [0.15, 15.97], [0.15, 16.03], [0.11, 16.03]], CLAYPOT);
  const B = (p, q, r) => m.mesh.bar(f.at(...p), f.at(...q), r, gloss(0x8f959a, 'grey', 90), 5); B([5.8, -4.12, 13.6], [5.8, -4.12, 14.75], 0.018); B([5.8, -4.12, 14.6], [5.05, -3.8, 14.6], 0.01); for (let i = 0; i < 9; i++) { const t = i / 8, u = 5.78 - 0.72 * t, o = -4.11 + 0.3 * t, w = i ? 0.13 : 0.24; B([u - 0.4 * w, o - 0.92 * w, 14.6], [u + 0.4 * w, o + 0.92 * w, 14.6], 0.004); }
}

// The low wing: brown stone, big blocks with white ones among them, its eaves boarded white, and an arm that runs back from its far end round a yard.
function wing(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, O = -0.83, E = 13.3, H = 10.38, out = -0.57, far = 13.56, RY = 12.66, ro = -4.62, ru = 9.52, k = (RY - H) / (out - ro), T = 0.05, ar = 11.2, ah = H + (far - ar) * k, jo = ro - (RY - ah) / k, end = -12.55, inner = 2 * ar - far, back = 2 * ro - out;
  const wins = [sash(9.15, 9.77, 8.79, 10.18, [2, 4]), sash(9.8, 10.42, 8.79, 10.18, [2, 4], { seed: 13 }), sash(11.55, 12.43, 8.79, 10.18, [3, 4], { seed: 14 })], wall = { u0: 7.6, u1: E, o: O, y0: FOOT, top: [[7.6, H], [E, H]], look: GRANITE, holes: wins };
  if (fine) ashlar(m, f, wall, { ...bare, swell: near ? 0.03 : 0, tones: STONES, seed: 41 }); else m.wall(f, wall);
  // the way in, under the wing's roof beside the pub's own wall
  m.wall(f, { u0: R, u1: 7.6, o: O, y0: 10.05, top: [[R, H], [7.6, H]], look: WALL }); m.flat(f, [[R, O, 10.05], [7.6, O, 10.05], [7.6, -1.5, 10.05], [R, -1.5, 10.05]], [0, 0, -1], WALL); m.wall(f, { u0: R, u1: 7.6, o: -1.5, y0: FOOT, top: [[R, 10.05], [7.6, 10.05]], look: WALL, holes: some ? [{ u0: 6.55, u1: 7.45, y0: 8.08, y1: 10.0, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, deep: 0.05, sill: false, step: false }] : [] });
  if (some) m.box(f.across(R, 0, 1), 0.88, 1.44, -0.3, 0.012, 8.08, 10.0, gloss(0x14110e, 'black', 235)); // the doorway itself, in the pub's old wall, dark inside
  const side = f.across(7.6, 0, -1); m.wall(side, { u0: -1.5, u1: O, y0: FOOT, top: [[-1.5, 10.05], [O, 10.05]], look: GRANITE });
  if (near) { const at = (u, o, y) => f.at(u, o, y); m.mesh.bar(at(9.9, -5.3, 12.2), at(9.9, -5.3, 12.75), 0.02, IRON, 6); m.mesh.bar(at(9.9, -5.3, 12.62), at(9.72, -5.0, 12.72), 0.014, IRON, 5); const n = 18, P = (i, r, d) => { const t = (i / n) * 6.2832; return at(9.8 + Math.cos(t) * r * 0.8 - d * 0.5, -5.14 + Math.cos(t) * r * 0.5 + d * 0.8, 12.72 + Math.sin(t) * r + d * 0.25); }; for (let i = 0; i < n; i++) for (const [q, e, w] of [[0.24, 0.12, 0.05], [0.12, 0, 0.018]]) { const s2 = [P(i, q, w), P(i + 1, q, w), P(i + 1, e, e ? 0.018 : 0), P(i, e, e ? 0.018 : 0)]; m.mesh.poly(s2, gloss(0x2c2f33, 'black', 130)); m.mesh.poly(s2.slice().reverse(), gloss(0x2c2f33, 'black', 130)); } } // a small dark dish behind the wing's ridge (P1647)
  m.wall(f.across(E, 0, 1), { u0: -O, u1: -end - 0.15, y0: FOOT, top: [[-O, H], [-end - 0.15, H]], look: WALL }); if (fine) ashlar(m, f.across(E, 0, 1), { u0: -O, u1: 6.4, o: 0.004, y0: FOOT, top: [[-O, H], [6.4, H]] }, { ...thick, swell: near ? 0.008 : 0, seed: 47 });
  m.wall(f.back(0, 0), { u0: -E, u1: -(inner + 0.26), o: -end - 0.15, y0: FOOT, top: [[-E, H], [-ar, ah - 0.05], [-(inner + 0.26), H]], look: WALL });
  m.wall(f.across(inner + 0.26, 0, -1), { u0: end + 0.15, u1: -8, y0: FOOT, top: [[end + 0.15, H], [-8, H]], look: WALL, holes: some ? [{ u0: -10.5, u1: -9.7, y0: 8.12, y1: 10.05, style: 'door', leaf: 'boards', paint: WHITE, deep: 0.08, sill: false }] : [] });
  m.wall(f.back(0, 0), { u0: -(inner + 0.26), u1: -R, o: 9.3, y0: FOOT, top: [[-(inner + 0.26), 10.35], [-R, 10.35]], look: WALL, holes: some ? [{ u0: -8.0, u1: -7.2, y0: 8.12, y1: 10.05, style: 'door', leaf: 'boards', paint: WHITE, deep: 0.08, sill: false }] : [] }); m.flat(f, [[R, -9.35, 10.36], [inner + 0.3, -9.35, 10.36], [inner + 0.3, back + 0.6, 10.36], [R, back + 0.6, 10.36]], [0, 0, 1], ASPHALT);
  const J = [ar, jo, ah], up = (v) => [v[0], v[1], v[2] + T], cover = { ...SLATE, whole: true, color: lin(0x5a5550) }, slope = (pts, n) => { m.flat(f, pts.map(up), n, cover); if (some) m.flat(f, pts, [0, 0, -1], WALL); };
  const A = [R, out, H], B = [far, out, H], C = [ru, ro, RY], D = [R, ro, RY], G = [far, end, H], K = [ar, end, ah], P = [inner, end, H], Q = [inner, back, H], S = [R, back, H];
  slope([A, B, C, D], [0, k, 1]); slope([B, G, K, J, C], [k, 0, 1]); slope([D, C, J, Q, S], [0, -k, 1]); slope([J, K, P, Q], [-k, 0, 1]); m.flat(f, [G, K, P, up(P), up(K), up(G)], [0, -1, 0], BLACK);
  if (some) for (const [p, q] of [[C, B], [D, C], [C, J], [J, K]]) if (near) { const n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) / 0.42); for (let i = 0; i < n; i++) { const w = (t) => { const v = p.map((a, j) => a + (q[j] - a) * t); return f.at(v[0], v[1], v[2] + 0.045); }; m.mesh.bar(w(i / n), w((i + 0.985) / n), 0.075 + 0.004 * chance(i), i % 4 === 1 ? LICHEN : of('slate', 0x6a655c), 7); } } else m.mesh.bar(f.at(p[0], p[1], p[2] + 0.05), f.at(q[0], q[1], q[2] + 0.05), 0.07, of('slate', 0x6a655c), 4);
  if (fine) { const n = 11; for (let r = 1; r < n; r++) for (let u = R + 0.1 + (r % 2) * 0.17, i = 0; u < far - 0.4; u += 0.34, i++) { const o = out + (ro - out) * (r / n), o2 = out + (ro - out) * ((r + 1) / n), y = H + (out - o) * k, y2 = H + (out - o2) * k, t = chance(i * 5.3 + r * 11.9), lim = far - (far - ru) * ((r + 1) / n) - 0.36; if (u > lim || t > 0.2) continue; m.flat(f, [[u, o, y + T + 0.007], [u + 0.32, o, y + T + 0.007], [u + 0.32, o2, y2 + T + 0.007], [u, o2, y2 + T + 0.007]], [0, k, 1], of('slate', t < 0.035 ? 0x80703f : t < 0.11 ? 0x6a645b : 0x4d4b4a)); } } // (P1647)
  if (some) { m.box(f, R, far - 0.03, O - 0.02, out - 0.03, H - 0.12, H + 0.03, WHITE, { under: true }); m.box(f, E - 0.02, far - 0.03, end, out - 0.03, H - 0.12, H + 0.03, WHITE, { under: true }); }
  if (near) { slateEdge(m, f, R, far, out, H + T, k, cover); gutter(m, f, R + 0.02, far, out - 0.01, H + 0.02, WHITE); gutter(m, f.across(far, 0, 1), -out, -end, -0.01, H + 0.02, WHITE); }
  if (fine) { // the grey pipe with its swan neck round the corner; slate sills
    pipe(m, f.across(E, 0, 1), -O + 0.13, 0, 8.1, H - 0.02, gloss(0xc3c5c2, 'grey', 120), 0.27); for (const [a, b] of [[9.03, 10.54], [11.43, 12.55]]) block(m, f, a, b, O - 0.05, O + 0.08, 8.67, 8.79, SILL, { c: 0.01 });
  }
}

// The glass room over the kitchen, and the flat roof they sit out on.
function kitchen(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, X = -2.33, K = -5.09, N = -5.87, S = -13.75, KN = -7.17, deck = 10.45, HEAD = 12.34, glass = f.across(X, 0, -1), ks = f.across(K, 0, -1), rest = { ...thick, swell: near ? 0.012 : 0 };
  const small = [[-13.45, -12.56], [-11.55, -10.65], [-9.64, -8.76]], KW = { u0: -13.66, u1: KN, y0: FOOT, top: [[-13.66, 10.25], [KN, 10.25]], look: WALL, holes: some ? small.map(([a, b]) => ({ u0: a, u1: b, y0: 9.45, y1: 9.96, style: 'one', paint: gloss(0xb9bcbb, 'grey'), deep: 0.12, sill: false, ajar: false })) : [] };
  if (fine) ashlar(m, ks, KW, { ...rest, seed: 61 }); else m.wall(ks, KW);
  m.wall(f, { u0: K, u1: -2.3, o: KN, y0: FOOT, top: [[K, 10.25], [-2.3, 10.25]], look: WALL, holes: some ? [{ u0: -4.14, u1: -3.36, y0: 8.35, y1: 10.05, style: 'door', leaf: 'panel', paint: gloss(0x3a3d3c, 'black', 140), frame: WHITE, deep: 0.08, sill: false }, { u0: -3.34, u1: -2.5, y0: 8.95, y1: 10.05, style: 'one', paint: WHITE, deep: 0.08, sill: false, ajar: false }] : [] });
  m.wall(f.back(0, 0), { u0: -L, u1: -K, o: 13.66, y0: FOOT, top: [[-L, 10.25], [-K, 10.25]], look: WALL });
  m.box(f, K - 0.1, L, -13.76, KN + 0.1, 10.25, deck, ROUGH, { back: true }); m.flat(f, [[K - 0.06, -13.72, deck + 0.006], [X, -13.72, deck + 0.006], [X, KN + 0.06, deck + 0.006], [K - 0.06, KN + 0.06, deck + 0.006]], [0, 0, 1], ASPHALT);
  if (near) for (let i = 0; i < 5; i++) for (let j = 0; j < 11; j++) { const u = K - 0.02 + i * 0.55, o = -13.68 + j * 0.6; block(m, f, u, Math.min(X - 0.02, u + 0.535), o, Math.min(KN + 0.02, o + 0.585), deck, deck + 0.022 + 0.004 * chance(i * 3 + j), of('concrete', [0x4a4844, 0x3f3e3a, 0x514e49][Math.floor(chance(i * 7 + j * 3) * 3)]), { c: 0.006 }); }
  if (near) gutter(m, ks, -13.76, KN + 0.1, 0.1, 10.28, WHITE); if (fine) for (const [a, b] of small) block(m, ks, a - 0.06, b + 0.06, -0.05, 0.1, 9.36, 9.45, BLACK, { c: 0.008 });
  // under its near end bare stone round a water tank, and the stone steps up from the terrace with a weathered pole for a rail
  const T0 = -2.3, T1 = -1.03, tank = { u0: T0, u1: T1, o: N, y0: FOOT, top: [[T0, 10.22], [T1, 10.22]], look: GRANITE }, tankSide = { u0: KN, u1: N, y0: FOOT, top: [[KN, 10.22], [N, 10.22]], look: GRANITE }, ts = f.across(T0, 0, -1);
  if (fine) { ashlar(m, f, tank, { ...bare, tones: BROWN, seed: 71 }); ashlar(m, ts, tankSide, { ...bare, tones: BROWN, seed: 73 }); } else { m.wall(f, tank); m.wall(ts, tankSide); } m.wall(f, { u0: T1, u1: L, o: N, y0: FOOT, top: [[T1, 10.42], [L, 10.42]], look: WALL });
  const steps = some ? 10 : 3; for (let i = 0; i < steps; i++) { const o = -3.0 - (i * 2.87) / steps, y = 8.22 + ((i + 1) * 2.2) / steps; m.box(f, T1, L, N, o, i ? 8.22 + (i * 2.2) / steps - 0.01 : FOOT, y, { ...of('concrete', [0x6a5e52, 0x74685a, 0x5f554b][i % 3]) }); }
  if (fine) { const B = (p, q, r, look) => m.mesh.bar(f.at(...p), f.at(...q), r, look, near ? 8 : 5), POLE = of('boards', 0x9a9683); B([-1.0, -2.75, 9.0], [-1.0, -5.75, 11.4], 0.045, POLE); for (const t of [0.12, 0.6]) B([-1.0, -2.75 - 3 * t, 8.3 + 1.6 * t], [-1.0, -2.75 - 3 * t, 9.0 + 2.4 * t], 0.018, IRON); }
  // the room itself: panels under the glass, lights hung at their heads, a pair of doors to the flat roof, one at the top of the steps, a milky roof between white bars
  const D0 = -10.57, D1 = -9.12, sill = 11.06, y0 = 10.2;
  if (!some) { m.wall(glass, { u0: S, u1: N, y0, top: [[S, HEAD + 0.12], [N, HEAD + 0.12]], look: WALL }); m.window(glass, 0.01, { u0: S + 0.1, u1: N - 0.1, y0: sill, y1: HEAD, style: 'pair', look: WHITE }); }
  else {
    for (const [a, b] of [[S, D0], [D1, N]]) { m.wall(glass, { u0: a, u1: b, y0, top: [[a, sill], [b, sill]], look: WHITE }); const n = 4; wallOfLights(m, glass, a, b, sill, HEAD, n); if (near) for (let i = 0; i < 2; i++) { const p = a + 0.12 + (i * (b - a)) / 2, q = a + ((i + 1) * (b - a)) / 2 - 0.12; for (const [u, v, y, z] of [[p, q, 10.92, 10.95], [p, q, 10.52, 10.55], [p, p + 0.03, 10.55, 10.92], [q - 0.03, q, 10.55, 10.92]]) block(m, glass, u, v, 0, 0.012, y, z, WHITE, { c: 0.004 }); } }
    m.wall(glass, { u0: D0, u1: D1, y0, top: [[D0, 10.47], [D1, 10.47]], look: WHITE }); m.door(glass, -0.03, { u0: D0, u1: D1, y0: 10.47, y1: HEAD, kind: 'glazed', look: WHITE, frame: WHITE, step: false, leaves: 2 }); m.box(glass, S - 0.03, N + 0.03, -0.06, 0.08, 10.36, 10.43, WHITE, { under: true });
    m.box(glass, S - 0.03, N + 0.03, -0.08, 0.05, HEAD, HEAD + 0.13, WHITE, { under: true }); if (near) gutter(m, glass, S - 0.05, N + 0.05, 0.05, HEAD + 0.12, WHITE);
  }
  const e0 = X - 0.06, y1 = HEAD + 0.14, y2 = EAVE - 0.08, tilt = (y2 - y1) / (L - e0);
  for (const [o, s] of [[N, 1], [S, -1]]) { // its two ends
    const g = s > 0 ? f : f.back(0, 0), U = (a, b) => (s > 0 ? [a, b] : [-b, -a]), at = Math.abs(o), O = s > 0 ? o : at, [a, b] = U(X, L), top = s > 0 ? [[a, y1 - 0.03], [b, y2 - 0.03]] : [[a, y2 - 0.03], [b, y1 - 0.03]];
    if (!some) { m.wall(g, { u0: a, u1: b, o: O, y0, top, look: WALL }); continue; }
    const [p, q] = s > 0 ? U(X, -0.62) : [a, b]; m.wall(g, { u0: p, u1: q, o: O, y0, top: [[p, sill], [q, sill]], look: WHITE }); wallOfLights(m, g, p, q, sill, HEAD, s > 0 ? 2 : 4, O);
    m.wall(g, { u0: a, u1: b, o: O - 0.01, y0: HEAD, top, look: MILKY }); m.box(g, a, b, O - 0.06, O + 0.03, HEAD - 0.03, HEAD + 0.05, WHITE, { under: true }); if (fine) for (const u of [a + 0.62, a + 1.27, a + 1.9]) m.box(g, u - 0.03, u + 0.03, O - 0.03, O + 0.02, HEAD, HEAD + 0.3, WHITE);
    if (s > 0) { m.wall(g, { u0: -0.62, u1: L, o: O, y0, top: [[-0.62, 10.47], [L, 10.47]], look: WHITE }); m.door(g, O - 0.03, { u0: -0.6, u1: 0.12, y0: 10.47, y1: HEAD, kind: 'glazed', look: WHITE, frame: WHITE, step: false, lock: 'right' }); m.box(g, 0.12, L, O - 0.05, O + 0.02, 10.47, HEAD, WHITE); m.box(g, X - 0.02, -0.62, O - 0.05, O + 0.06, 10.36, 10.42, WHITE, { under: true }); }
  }
  m.flat(f, [[e0, S - 0.06, y1], [L, S - 0.06, y2], [L, N + 0.06, y2], [e0, N + 0.06, y1]], [-tilt, 0, 1], MILKY);
  if (some) for (const [o, w] of [[N + 0.04, 0.05], [S - 0.04, 0.05], ...(fine ? Array.from({ length: 9 }, (_, i) => [S + ((i + 1) * (N - S)) / 10, 0.028]) : [])]) block(m, f, e0, L, o - w, o + w, 0, 0.04, WHITE, { back: true, way: ([u, p, y]) => [u, p, y1 + (u - e0) * tilt + y - 0.01] });
  if (fine) pipe(m, glass, N - 0.08, 0, 10.45, HEAD, WHITE);
}
function wallOfLights(m, g, a, b, y0, y1, n, o = 0) { // tall panes with a small one over each
  const w = (b - a) / n, mid = y1 - 0.34; if (m.level < 2) { m.window(g, o + 0.005, { u0: a, u1: b, y0, y1, style: n, look: WHITE }); return; }
  for (let i = 0; i < n; i++) for (const [p, q, seed] of [[y0, mid, 60], [mid, y1, 61]]) m.window(g, o - 0.03, { u0: a + i * w, u1: a + (i + 1) * w, y0: p, y1: q, style: 'one', look: WHITE, frame: 0.055, make: 'casement', ajar: false, seed });
}

// The sign on its iron bracket: a turbaned head on a green oval, the same on both sides (as it was in 2010 and 2023; in 2003 it was brown).
function sign(m) {
  const f = F, u = 1.2, near = m.level > 2, a0 = 0.16, a1 = 1.21, y0 = 10.63, y1 = 11.98, c = (a0 + a1) / 2, cy = (y0 + y1) / 2, WOOD = gloss(0x4a2a22, 'brown', 110), FIELD = gloss(0xe6dcae, 'cream', 120), GREEN = gloss(0x0f5236, 'green', 100), RED = gloss(0x9c2226, 'red', 120), CREAM = gloss(0xefe6cc, 'cream', 120), SKIN = gloss(0x2f2420, 'black', 140), BEARD = gloss(0x141414, 'black', 140), PALE = gloss(0xf6f3ea);
  if (m.level < 1) return; m.box(f, u - 0.02, u + 0.02, a0, a1, y0, y1, WOOD, { under: true, back: true });
  for (const [g, s] of [[f.across(u, 0, 1), -1], [f.across(u, 0, -1), 1]]) {
    const M = s * c, W = (a1 - a0) / 2, H = (y1 - y0) / 2, poly = (pts, d, look) => m.flat(g, pts.map(([x, y]) => [M + x, 0.021 + d * 0.0012, cy + y]), [0, 1, 0], look), oval = (x, y, p, q, turn = 0, n = near ? 28 : 12) => Array.from({ length: n }, (_, i) => { const t = (i / n) * 6.2832, X = Math.cos(t) * p, Y = Math.sin(t) * q; return [x + X * Math.cos(turn) - Y * Math.sin(turn), y + X * Math.sin(turn) + Y * Math.cos(turn)]; });
    poly([[-W + 0.055, -H + 0.055], [W - 0.055, -H + 0.055], [W - 0.055, H - 0.055], [-W + 0.055, H - 0.055]], 0, FIELD); poly(oval(0, 0, W - 0.07, H - 0.065), 1, GREEN); if (m.level < 2) continue;
    if (near) for (const [p, q, y, z] of [[-W, -W + 0.055, -H, H], [W - 0.055, W, -H, H], [-W, W, -H, -H + 0.055], [-W, W, H - 0.055, H]]) block(m, g, M + p, M + q, 0.018, 0.034, cy + y, cy + z, WOOD, { c: 0.005 });
    poly([[-0.17, 0.22], [-0.2, 0.13], [-0.175, 0.03], [-0.12, -0.02], [0.03, 0.0], [0.08, 0.12], [0.0, 0.24]], 2, SKIN); poly([[-0.195, 0.145], [-0.245, 0.085], [-0.19, 0.075]], 2, SKIN); poly([[-0.185, 0.07], [-0.215, 0.05], [-0.18, 0.035]], 2, gloss(0x6b2f2a, 'red', 140)); poly([[-0.185, 0.03], [-0.16, -0.055], [-0.07, -0.085], [0.08, -0.06], [0.16, 0.02], [0.14, 0.11], [0.05, 0.1], [-0.05, 0.03], [-0.13, 0.045]], 3, BEARD); poly(oval(-0.15, 0.135, 0.018, 0.008, 0.3, 10), 4, PALE); poly(oval(0.03, 0.1, 0.022, 0.035, 0.2, 12), 4, SKIN); // face in profile, its nose to the left, and the beard under it
   
    const ax = [0.82, -0.57], pe = [0.57, 0.82], O = [0.02, 0.24]; for (let i = 0; i < 5; i++) { const t0 = -0.23 + i * 0.092, t1 = t0 + 0.092, h = (t) => 0.135 * Math.sqrt(Math.max(0.05, 1 - (t / 0.27) ** 2)), P = (t, v) => [O[0] + ax[0] * t + pe[0] * v, O[1] + ax[1] * t + pe[1] * v], bow = 0.025; for (const w of [-1, 1]) poly([P(t0, w * h(t0)), P(t0 + bow, 0), P(t1 + bow, 0), P(t1, w * h(t1))], 4, i % 2 ? RED : CREAM); }
    poly(oval(-0.13, 0.42, 0.15, 0.052, 0.55), 5, CREAM); poly(oval(-0.05, 0.47, 0.1, 0.045, 0.2), 6, PALE); poly(oval(-0.19, 0.36, 0.06, 0.05, 0.9), 6, CREAM);
    lettering(m, g, 'turks the', { mid: M - 0.24, o: 0.03, y: cy - 0.1, high: 0.105, look: PALE }); lettering(m, g, 'turks', { mid: M + 0.02, o: 0.03, y: cy - 0.26, high: 0.165, look: PALE }); lettering(m, g, 'turks head', { mid: M + 0.04, o: 0.03, y: cy - 0.45, high: 0.165, look: PALE });
    const curl = Array.from({ length: 7 }, (_, i) => [0.27 + i * 0.022, -0.15 + 0.13 * (i / 6) ** 2 - 0.02 * Math.sin(i)]); for (let i = 1; i < 7; i++) m.mesh.bar(g.at(M + curl[i - 1][0], 0.03, cy + curl[i - 1][1]), g.at(M + curl[i][0], 0.03, cy + curl[i][1]), 0.006, PALE, 4);
  }
  const B = (o, y, p, q, r = 0.012) => m.mesh.bar(f.at(u, o, y), f.at(u, p, q), r, IRON, near ? 7 : 4); B(0.03, 11.93, 0.03, 12.78, 0.017); B(0.0, 12.71, 1.22, 12.08, 0.013); B(0.0, 12.03, 1.22, 12.07, 0.013); B(0.2, 11.99, 1.16, 12.02, 0.009); for (const o of [0.26, 0.68, 1.1]) B(o, 11.96, o, 12.06, 0.01);
  if (near) for (const [o, y, r, way] of [[0.17, 12.46, 0.11, 1], [0.16, 12.2, 0.12, -1], [0.37, 12.38, 0.095, -1], [0.38, 12.16, 0.085, 1], [0.55, 12.28, 0.085, 1], [0.57, 12.12, 0.05, -1], [0.71, 12.21, 0.075, -1], [0.85, 12.15, 0.06, 1], [0.98, 12.12, 0.042, -1]]) { const n = 22, p = (i) => { const t = i / n, a = way * (2.2 + t * 12), q = r * (1 - 0.88 * t); return [o + Math.cos(a) * q, y + Math.sin(a) * q]; }; for (let i = 0; i < n; i++) B(...p(i), ...p(i + 1), 0.0045); }
  if (near) for (const x of [3.42, 5.39]) { m.mesh.bar(f.at(x, 0.01, 10.88), f.at(x, 0.01, 10.6), 0.007, IRON, 5); m.mesh.bar(f.at(x, 0.01, 10.86), f.at(x, 0.32, 10.88), 0.007, IRON, 5); m.mesh.bar(f.at(x, 0.01, 10.62), f.at(x, 0.26, 10.87), 0.006, IRON, 5); } // brackets for flower baskets
}

export const TURKS_HEAD = { 234967160: (mesh, level, b, Maker) => {
  const m = new Maker(mesh, level); gable(m); sides(m); stacks(m); wing(m); kitchen(m); sign(m); furniture(m, F); yard(m, F);
} };
