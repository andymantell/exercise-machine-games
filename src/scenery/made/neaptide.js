// The Tides and Neap Tide, two holiday flats in one house below Jackson's Hill (P1522 from its drive and P1154 from the hill behind, both cameras solved together with the house, within about 2 pixels; OpenStreetMap 232961112):
// smooth white walls under a long low roof of brown-black concrete tiles that falls further behind than before, dark grey windows, upstairs doors on to a rail of glass, a garage of upright grey boards at its left
// newer than the survey, a glazed lean-to on the end by the road, black panels on the roof behind, and round it a drive of grey setts, two low walls of rough stone and a bank full of flowers.
// Not in the photographs, so judged: the back wall's openings, the far end under the garage roof, how deep the garage is, and the drive's far edge.
// u runs along the front from its left corner as seen from the drive, o out to the drive; heights are above mean sea level.
import { clippedHedge, plant } from '../garden.js';
import { PAINTS, block, chance, faced, glazing, gutter, pipe, shiplap } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { lettering } from './lettering.js';

const F = new Frame(806.1, -636.3, -0.7818, 0.6235), L = 10.49, W = -0.18, B = -11.82, STEP = 3.1, BACK2 = -10.75, SOFFIT = 10.4, MID = -4.1, RIDGE = 12.16, FALL = 0.43, OUT = 0.22;
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
const WHITE = of('render', 0xf1f2f0), TILE = of('pantile', 0x51463f), RIDGES = of('concrete', 0x4b423c), GREY = gloss(0x34373b, 'grey', 110), TRIM = gloss(0xe8e6da), UPVC = gloss(0xf3f4f2), BOARD = of('render', 0x7b8286), SLATS = gloss(0x7f878b, 'grey', 150), GAP = of('render', 0x3a3e41), PLUM = gloss(0x33262b, 'black', 130), STEEL = gloss(0xb4b9bc, 'grey', 80), EDGE = gloss(0x86a79d, 'grey', 60), BLACK = gloss(0x1d1f22, 'black', 90);
const STONES = [0x7a7168, 0x857b70, 0x6b635b, 0x91867a, 0x74675a].map((h) => of('concrete', h)), RUBBLE = of('rubble', 0x8a8076), JOINT = of('concrete', 0x57544f), SETTS = [0x6f6e6b, 0x62615f, 0x7b7975, 0x585755, 0x736f69].map((h) => of('concrete', h)), SOIL = of('render', 0x4a4232), CHAIR = gloss(0x4e4c4a, 'grey', 150), PLASTIC = gloss(0xcfc4a4, 'white', 90), STACK = of('render', 0xe9e8e2), POT = of('concrete', 0xb07a48), CEMENT = of('concrete', 0x9a9791);
const pane = (u0, u1, y0, y1, split = [], more) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)) }, make: 'casement', paint: GREY, frame: 0.075, deep: 0.1, ajar: false, sill: false, seed: 12, ...more });

const top = (o) => (o > MID ? RIDGE - (o - MID) * FALL : RIDGE - (MID - o) * FALL);

function house(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more }), list = (l) => (some ? l : []), R = f.across(L, 0, 1), Q = f.across(0, 0, -1), rear = f.back(0, 0);
  // R: its u is -o; Q: its u is o; rear: its u is -u
  m.wall(f, { u0: 0, u1: L, o: W, y0: 3.8, top: [[0, SOFFIT], [L, SOFFIT]], look: WHITE, holes: [pane(1.16, 4.05, 8.15, 10.33, [1.68, 2.6, 3.5]), pane(7.0, 9.41, 9.28, 10.33, [7.57, 8.89]), pane(1.14, 3.07, 5.45, 7.64, [2.06], { frame: 0.12 }), pane(4.41, 6.25, 6.37, 7.6, [5.68]), pane(7.63, 9.45, 6.54, 7.6, [8.9])] });
  if (some) for (const [a, b, y] of [[1.1, 4.11, 8.15], [6.94, 9.47, 9.28], [1.08, 3.13, 5.45], [4.35, 6.31, 6.37], [7.57, 9.51, 6.54]]) block(m, f, a, b, W - 0.1, W + 0.05, y - 0.055, y, GREY, { c: 0.006 });
  if (fine) { // the slats of the blind in one light; two silver handles
    for (let i = 0, n = near ? 24 : 1; i < n; i++) { const y = 6.47 + ((7.52 - 6.47) * i) / n, h = (7.52 - 6.47) / n; m.flat(f, [[4.51, W - 0.056, y], [5.62, W - 0.056, y], [5.62, W - (near ? 0.07 : 0.056), y + h * 0.86], [4.51, W - (near ? 0.07 : 0.056), y + h * 0.86]], [0, 1, 0.3], gloss(0xc9ced2, 'white', 150)); }
    for (const u of [2.0, 2.13]) { m.mesh.bar(f.at(u, W + 0.01, 6.42), f.at(u, W + 0.01, 6.6), 0.012, STEEL, 6); }
  }
  // the rails before the two pairs of doors: clear glass, of which only its edges can be drawn, between steel posts
  if (some) for (const [a, b, y, z, posts] of [[0.99, 4.2, 8.19, 9.24, [1.02, 2.6, 4.17]], [0.96, 3.21, 5.53, 6.57, [0.99, 3.18]]]) {
    const o = W + 0.2, bar = (p, q, r, l, n = 6) => m.mesh.bar(f.at(...p), f.at(...q), r, l, near ? n : 4); bar([a, o, z], [b, o, z], 0.021, STEEL, 8);
    for (const u of posts) { const low = u === 2.6 ? y - 0.3 : y - 0.05; bar([u, o, low], [u, o, z], 0.02, STEEL, 8); for (const v of [y + 0.05, z - 0.12]) bar([u, W, v], [u, o, v], 0.013, STEEL); }
    if (fine) for (let i = 1; i < posts.length; i++) { const p = posts[i - 1] + 0.06, q = posts[i] - 0.06; for (const v of [y + 0.03, z - 0.06]) bar([p, o, v], [q, o, v], 0.006, EDGE, 4); for (const u of [p, q]) bar([u, o, y + 0.03], [u, o, z - 0.06], 0.006, EDGE, 4); }
  }
  if (fine) { // the two names, and a small lamp at the corner
    for (const [a, b, y, z] of [[0.36, 0.78, 7.39, 7.65], [9.74, 10.36, 7.53, 7.7]]) block(m, f, a, b, W, W + 0.022, y, z, BLACK, { c: 0.004 });
    lettering(m, f, 'the', { mid: 0.57, o: W + 0.026, y: 7.545, high: 0.062, wide: 0.15, look: UPVC }); lettering(m, f, 'tides', { mid: 0.57, o: W + 0.026, y: 7.435, high: 0.062, wide: 0.3, look: UPVC }); lettering(m, f, 'neap tide', { mid: 10.05, o: W + 0.026, y: 7.583, high: 0.062, wide: 0.5, look: UPVC });
    block(m, f, 0.02, 0.12, W, W + 0.12, 7.6, 7.72, UPVC, { c: 0.02 }); m.mesh.bar(f.at(0.07, W + 0.12, 7.65), f.at(0.07, W + 0.2, 7.62), 0.035, BLACK, 7);
  }
  // the end by the road: a door, a window beside it, one over it and one by the lean-to
  const gable = (a, b) => [[a, top(-a) - 0.06], ...(a < -MID && b > -MID ? [[-MID, RIDGE - 0.06]] : []), [b, top(-b) - 0.06]];
  m.wall(R, { u0: -W, u1: -B, y0: 4.8, top: gable(-W, -B), look: WHITE, holes: list([{ u0: 2.07, u1: 2.91, y0: 5.6, y1: 7.7, style: 'door', leaf: 'glazed', paint: GREY, frame: GREY, sill: false, deep: 0.1, step: false }, pane(3.51, 4.55, 6.5, 7.7, [4.05]), pane(3.0, 4.4, 9.0, 10.12, [3.7]), pane(5.45, 6.33, 7.7, 8.85)]) });
  m.wall(Q, { u0: BACK2, u1: W, y0: 3.8, top: [[BACK2, top(BACK2) - 0.06], [MID, RIDGE - 0.06], [W, top(W) - 0.06]], look: WHITE });
  m.wall(rear, { u0: -STEP, u1: 0, o: -BACK2, y0: 4.0, top: [[-STEP, top(BACK2) - 0.12], [0, top(BACK2) - 0.12]], look: WHITE, holes: list([pane(-2.2, -1.1, 7.2, 8.3, [-1.65])]) }); m.wall(f.across(STEP, 0, -1), { u0: B, u1: BACK2, y0: 5, top: [[B, top(B) - 0.06], [BACK2, top(BACK2) - 0.06]], look: WHITE });
  m.wall(rear, { u0: -L, u1: -STEP, o: -B, y0: 5.5, top: [[-L, top(B) - 0.12], [-STEP, top(B) - 0.12]], look: WHITE, holes: list([pane(-9.3, -8.2, 7.4, 8.4, [-8.75]), { u0: -7.3, u1: -6.4, y0: 6.55, y1: 8.45, style: 'door', leaf: 'half', paint: GREY, frame: GREY, sill: false, deep: 0.1, step: false }, pane(-5.4, -4.2, 7.4, 8.4, [-4.8])]) });
  // the roof: its slope behind ends higher over the left-hand part
  const slab = (a, b, back) => m.roof(f, { u0: a, u1: b, mid: MID, ridge: RIDGE, front: [W, top(W)], back: [back, top(back)], cover: TILE, eaves: OUT, spout: TRIM, tiles: RIDGES }); slab(-0.1, STEP + 0.05, BACK2); slab(STEP + 0.05, L + 0.09, B);
  box(-0.06, L + 0.05, W - 0.02, W + 0.2, SOFFIT, SOFFIT + 0.16, TRIM, { back: true }); // the deep board under the front gutter
  if (some) for (const [g, s, far] of [[R, 1, -B], [Q, -1, -BACK2]]) for (const [a, b] of [[-W - 0.2, -MID], [-MID, far + 0.15]]) { const p = L * 0 + 0.055; m.flat(g, [[s * a, p, top(-a) - 0.13], [s * b, p, top(-b) - 0.13], [s * b, p, top(-b) + 0.03], [s * a, p, top(-a) + 0.03]], [0, 1, 0], TRIM); m.flat(g, [[s * a, 0, top(-a) - 0.13], [s * b, 0, top(-b) - 0.13], [s * b, p, top(-b) - 0.13], [s * a, p, top(-a) - 0.13]], [0, 0, -1], TRIM); }
  if (near) for (const [a, b, p, q] of [[-0.1, L + 0.09, MID + 0.3, W + OUT - 0.02], [-0.1, STEP + 0.05, MID - 0.3, BACK2 - OUT + 0.02], [STEP + 0.05, L + 0.09, MID - 0.3, B - OUT + 0.02]]) { // each course of tiles lies on the one below it and shows its edge
    const s = Math.sign(q - p), n = Math.round(Math.abs(q - p) / 0.31); for (let i = 0; i < n; i++) { const o0 = p + ((q - p) * i) / n, o1 = p + ((q - p) * (i + 1)) / n, y0 = top(o0) + 0.052, y1 = top(o1) + 0.082; m.flat(f, [[a, o0, y0], [b, o0, y0], [b, o1, y1], [a, o1, y1]], [0, s * FALL, 1], { ...TILE, whole: true }); m.flat(f, [[a, o1, y1 - 0.034], [b, o1, y1 - 0.034], [b, o1, y1], [a, o1, y1]], [0, s, 0], GAP); }
  }
  // the panels behind, two rows of five; the stack and the vent
  if (some) for (const [p, q] of [[-6.45, -8.03], [-8.09, -9.7]]) {
    const P = (u, o, h) => [u, o, top(o) + h], a = 1.9, b = 8.65; m.flat(f, [P(a, p, 0.19), P(b, p, 0.19), P(b, q, 0.19), P(a, q, 0.19)], [0, -FALL, 1], gloss(0x14171d, 'black', 45)); m.flat(f, [P(a, q, 0.19), P(b, q, 0.19), P(b, q, 0.09), P(a, q, 0.09)], [0, -1, 0], BLACK); for (const [u, s] of [[a, -1], [b, 1]]) m.flat(f, [P(u, p, 0.19), P(u, q, 0.19), P(u, q, 0.09), P(u, p, 0.09)], [s, 0, 0], BLACK);
    if (fine) for (let i = 0; i <= 5; i++) { const u = a + ((b - a) * i) / 5; m.flat(f, [P(u - 0.014, p, 0.194), P(u + 0.014, p, 0.194), P(u + 0.014, q, 0.194), P(u - 0.014, q, 0.194)], [0, -FALL, 1], gloss(0x3a3e45, 'grey', 90)); }
  }
  box(2.1, 2.72, -5.75, -5.2, 11.2, 12.72, STACK, { back: true }); box(2.05, 2.77, -5.8, -5.15, 12.72, 12.8, CEMENT, { back: true }); { const [x, , z] = f.at(2.41, -5.47, 0); m.mesh.lathe({ x, z, sides: near ? 14 : 6, rings: [[0.13, 12.79], [0.105, 12.95], [0.12, 13.13], [0.135, 13.17], [0.1, 13.17], [0.09, 13.0]], ...POT }); }
  if (fine) { m.mesh.bar(f.at(10.1, -5.5, 11.5), f.at(10.1, -5.5, 12.15), 0.05, UPVC, 9); pipe(m, f, 9.62, W, 5.2, 10.5, UPVC, W + 0.16); gutter(m, rear, -L - 0.05, -STEP, -B + OUT, top(B - OUT) + 0.02, TRIM); }
  // the glazed lean-to on that end: white frames over a low white wall, a roof of ribbed plastic gone cream
  const far = 12.55, a = 7.2, b = 9.7, wallTop = 9.05, eave = 8.63, S = f.across(far, 0, 1), side = f.across(L, 0, -1), sill = 7.35; m.box(R, a, b, 0, far - L, 5.4, sill, WHITE);
  if (!some) m.box(R, a, b, 0, far - L, sill, eave, gloss(0x6d777c), { back: true }); // from afar one pale block of glass
  if (some) {
    glazing(m, S, 0, { u0: a, u1: b, y0: sill, top: [[a, eave - 0.05], [b, eave - 0.05]], at: [a + 0.83, a + 1.67], rails: [8.2], look: UPVC }); const slope = [[0, wallTop - 0.05], [far - L, eave - 0.05]]; glazing(m, new Frame(...f.at(L, -a, 0).filter((_, i) => i !== 1), ...f.t), 0, { u0: 0, u1: far - L, y0: sill, top: slope, at: [1.0], rails: [8.2], look: UPVC });
    const w = f.at(far, -b, 0); glazing(m, new Frame(w[0], w[2], -f.t[0], -f.t[1]), 0, { u0: 0, u1: far - L, y0: sill, top: slope.map(([u, y]) => [far - L - u, y]).reverse(), at: [1.05], rails: [8.2], look: UPVC });
  }
  const lid = [[L, -a + 0.1, wallTop], [L, -b - 0.1, wallTop], [far + 0.15, -b - 0.1, eave - 0.03], [far + 0.15, -a + 0.1, eave - 0.03]]; m.flat(f, lid, [0.2, 0, 1], PLASTIC); m.flat(f, lid.map(([u, o, y]) => [u, o, y - 0.02]), [-0.2, 0, -1], PLASTIC);
  if (fine) { for (let i = 0; i <= 6; i++) { const o = -a + 0.08 - ((b - a + 0.16) * i) / 6; m.mesh.bar(f.at(L, o, wallTop + 0.015), f.at(far + 0.15, o, eave - 0.015), 0.022, UPVC, 5); } m.box(S, a - 0.1, b + 0.1, 0.12, 0.2, eave - 0.1, eave - 0.02, UPVC, { under: true, back: true }); }
  // by the back corner the name again with a lamp over it, and a screen of pierced white blocks
  if (fine) { block(m, R, 11.1, 11.45, 0, 0.02, 8.33, 8.6, BLACK, { c: 0.004 }); lettering(m, R, 'the', { mid: 11.275, o: 0.024, y: 8.49, high: 0.055, wide: 0.13, look: UPVC }); lettering(m, R, 'tides', { mid: 11.275, o: 0.024, y: 8.385, high: 0.055, wide: 0.26, look: UPVC }); m.mesh.bar(R.at(11.275, 0, 8.7), R.at(11.275, 0.12, 8.72), 0.03, BLACK, 7); }
  const n = 6, q = 0.295; for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { const u = -B + 0.05 + j * q, y = 6.5 + i * q, o0 = -0.12, o1 = -0.03; if (!fine) { if (i === 0 && j === 0) m.box(R, u, u + 3 * q, o0, o1, y, y + n * q, WHITE, { back: true }); continue; } const t = 0.035, bar = (p, r, s, v) => m.box(R, u + p, u + r, o0, o1, y + s, y + v, WHITE, { back: true, under: true }); bar(0, q, 0, t); bar(0, q, q - t, q); bar(0, t, t, q - t); bar(q - t, q, t, q - t); if (near) { const c = q / 2; for (const [p, r] of [[c, t], [q - t, c], [c, q - t], [t, c]].map((v, k, w) => [v, w[(k + 1) % 4]])) m.mesh.bar(R.at(u + p[0], (o0 + o1) / 2, y + p[1]), R.at(u + r[0], (o0 + o1) / 2, y + r[1]), 0.022, WHITE, 4); } }
}

// The garage at the left: upright grey boards, one slope of the same tiles falling away from the house, a wide white board up its edge, a dark door in five leaves.
function garage(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, G = -0.5, E = -4.0, K = -6.7, y = (u) => 8.42 + u * 0.43, D = [-2.84, -0.42, 3.95, 6.17], rear = f.back(0, 0), left = f.across(E, 0, -1);
  m.wall(f, { u0: E, u1: 0, o: G, y0: 3.2, top: [[E, y(E)], [0, y(0)]], look: BOARD, holes: [{ u0: D[0], u1: D[1], y0: D[2], y1: D[3], style: null, deep: 0.16, sill: false }] }); m.wall(left, { u0: K, u1: G, y0: 2.8, top: [[K, y(E)], [G, y(E)]], look: BOARD }); m.wall(rear, { u0: 0, u1: -E, o: -K, y0: 2.8, top: [[0, y(0)], [-E, y(E)]], look: BOARD });
  m.flat(f, [[D[0], G - 0.16, D[2]], [D[1], G - 0.16, D[2]], [D[1], G - 0.16, D[3]], [D[0], G - 0.16, D[3]]], [0, 1, 0], PLUM);
  if (fine) { const h = (D[3] - D[2]) / 5; for (let i = 0; i < 5; i++) block(m, f, D[0] + 0.01, D[1] - 0.01, G - 0.165, G - 0.135, D[2] + i * h + 0.006, D[2] + (i + 1) * h - 0.006, PLUM, { c: 0.008 }); for (const [p, q, r, s] of [[D[0] - 0.09, D[0], D[2], D[3] + 0.09], [D[1], D[1] + 0.09, D[2], D[3] + 0.09], [D[0], D[1], D[3], D[3] + 0.09]]) block(m, f, p, q, G - 0.05, G + 0.02, r, s, PLUM, { c: 0.005 }); }
  if (near) { // the boards, each a little proud of the gap beside it
    const put = (g, a, b, o, foot, head, cut) => { const n = Math.round((b - a) / 0.145), w = (b - a) / n; for (let i = 0; i < n; i++) { const p = a + i * w + 0.006, q = a + (i + 1) * w - 0.006, c = (p + q) / 2, t = 0.94 + 0.1 * chance(i * 3.7 + a), look = { ...SLATS, color: SLATS.color.map((v) => v * t) }, lo = cut && c > D[0] - 0.09 && c < D[1] + 0.09 ? D[3] + 0.09 : foot; block(m, g, p, q, o, o + 0.018, lo, head(c), look, { c: 0.004 }); } };
    put(f, E, 0, G, 3.5, (u) => y(u) - 0.02, true); put(left, K, G, 0, 3.0, () => y(E) - 0.02);
  }
  const lift = 0.1, a = E - 0.28, p = G + 0.32, q = K - 0.15, T = [[0, p, y(0) + lift], [0, q, y(0) + lift], [a, q, y(a) + lift], [a, p, y(a) + lift]]; m.flat(f, T, [-0.43, 0, 1], { ...TILE, whole: true }); m.flat(f, T.map(([u, o, v]) => [u, o, v - 0.09]), [0.43, 0, -1], TRIM);
  for (const [o, s] of [[p, 1], [q, -1]]) m.flat(f, [[a, o, y(a) - 0.27], [0, o, y(0) - 0.27], [0, o, y(0) + 0.07], [a, o, y(a) + 0.07]], [0, s, 0], TRIM); if (some) { m.flat(f, [[a, p - 0.03, y(a) - 0.27], [0, p - 0.03, y(0) - 0.27], [0, p, y(0) - 0.27], [a, p, y(a) - 0.27]], [0, 0, -1], TRIM); m.flat(f, [[a, p - 0.03, y(a) - 0.27], [0, p - 0.03, y(0) - 0.27], [0, p - 0.03, y(0) + 0.01], [a, p - 0.03, y(a) + 0.01]], [0, -1, 0], TRIM); }
  if (fine) gutter(m, left, q, p, 0.28, y(a) + 0.05, TRIM); if (near) for (let u = -0.31; u > a; u -= 0.31) m.flat(f, [[u, q, y(u) + lift - 0.002], [u, p, y(u) + lift - 0.002], [u, p, y(u) + lift + 0.026], [u, q, y(u) + lift + 0.026]], [-1, 0, 0.1], GAP);
}

// The drive, the walls that hold the bed under the windows, the steps, and what grows there.
function ground(m) {
  const f = F, fine = m.level > 1, near = m.level > 2, mix = (a, b, t) => a + (b - a) * t;
  const level = (u, o) => { const s = (u + 4.2) / 7.2, t = (o + 0.5) / 7.5; return mix(mix(3.98, 4.02, s), mix(3.27, 4.06, s), Math.max(0, t)); }, edge = (o) => (o < 3 ? 4.4 : o < 4 ? 3.6 - (o - 3) * 0.4 : 3.2 - (o - 4) * 0.95); // the bank's foot, on the right
  const end = 7.4, line = [-0.5, 2.9, 3.0, 4.0, end], P = (u, o, h = 0) => [u, o, level(u, o) + h];
  for (let i = 1; i < line.length; i++) { const p = line[i - 1], q = line[i]; m.flat(f, [P(-4.2, p), P(edge(p), p), P(edge(q), q), P(-4.2, q)], [0, 0, 1], near ? JOINT : SETTS[0]); m.flat(f, [P(-4.2, p, -1), P(-4.2, q, -1), P(-4.2, q), P(-4.2, p)], [-1, 0, 0], RUBBLE); } m.flat(f, [P(-4.2, end, -0.6), P(edge(end), end, -0.6), P(edge(end), end), P(-4.2, end)], [0, 1, 0], JOINT);
  if (near) for (let o = -0.48, r = 0; o < end - 0.2; o += 0.205, r++) for (let u = -4.18 - 0.2 * chance(r * 3.3), k = 0; u < edge(o + 0.1) - 0.05; k++) { const w = 0.15 + 0.13 * chance(r * 17 + k * 3.1), a = Math.max(-4.19, u), b = u + w - 0.012, h = 0.012 + 0.008 * chance(k * 7.7 + r); u += w; if (b - a < 0.04) continue; const t = 0.8 + 0.3 * chance(k * 2.9 + r * 5.1), s = SETTS[Math.floor(chance(k + r * 11.3) * 5)]; m.flat(f, [P(a, o, h), P(b, o, h), P(b, o + 0.193, h), P(a, o + 0.193, h)], [0, 0, 1], { ...s, color: s.color.map((v) => v * t) }); }
  // two walls of rough stone, one behind the other, with earth on both
  const wall = (pts, foot, head, thick, seed) => { for (let i = 1; i < pts.length; i++) { const A = f.at(...pts[i - 1], 0), C = f.at(...pts[i], 0), g = new Frame(A[0], A[2], C[0] - A[0], C[2] - A[2]), l = Math.hypot(C[0] - A[0], C[2] - A[2]); m.box(g, 0, l, -thick, -0.03, foot - 0.3, head - 0.03, RUBBLE, { back: true }); if (!fine) continue;
    for (let y = foot - 0.05, r = 0; y < head - 0.06; r++) { const h = Math.min(0.13 + 0.12 * chance(r * 5.3 + seed + i), head - y + 0.02); for (let u = -0.1 * chance(r + seed), k = 0; u < l; k++) { const w = 0.14 + 0.22 * chance(k * 3.7 + r * 9.1 + seed + i * 2.2); faced(m, g, Math.max(0, u) + 0.008, Math.min(l, u + w) - 0.008, -0.06, y + 0.008, y + h - 0.008, 0.1, k * 7 + r * 31 + seed, STONES[Math.floor(chance(k * 1.9 + r * 4.3 + seed) * 5)]); u += w; } y += h; } } };
  wall([[1.25, 1.5], [3.2, 1.55], [6.5, 1.45]], 4.2, 5.25, 0.35, 3); wall([[0.35, 2.75], [2.1, 2.88], [3.9, 2.85], [4.5, 2.3]], 3.95, 4.42, 0.3, 40); wall([[1.25, W], [1.25, 1.5]].reverse(), 3.95, 5.2, 0.3, 77);
  m.flat(f, [[1.25, W, 5.12], [6.5, W, 5.12], [6.5, 1.4, 5.12], [1.25, 1.45, 5.12]], [0, 0, 1], SOIL); m.flat(f, [[0.4, 1.4, 4.34], [4.4, 1.4, 4.5], [4.4, 2.4, 4.4], [3.9, 2.8, 4.36], [0.4, 2.7, 4.34]], [0, 0, 1], SOIL);
  // the steps up between the garage and the bed, and their white rail
  for (let i = 0; i < 5; i++) m.box(f, -0.35 + i * 0.3, 1.24, W, W + 0.95, 3.8, 4.17 + i * 0.19, CEMENT); if (fine) { const bar = (p, q) => m.mesh.bar(f.at(...p), f.at(...q), 0.024, UPVC, near ? 8 : 5), o = W + 1.0; bar([-0.42, o, 3.98], [-0.42, o, 4.3]); bar([-0.42, o, 4.3], [0.1, o, 4.98]); bar([0.1, o, 4.98], [1.1, o, 5.85]); bar([1.1, o, 5.85], [1.1, o, 4.9]); }
  // a small paved place under the right-hand window, with a table and chairs
  m.flat(f, [[6.5, W, 5.06], [10.6, W, 5.2], [10.6, 2.4, 5.2], [6.5, 2.2, 5.06]], [0, 0, 1], CEMENT);
  const at = (kind, u, o, y, size, turn = u * 3 + o) => { const [x, , z] = f.at(u, o, 0); return [kind, x, z, y, size, turn, 0]; }, r = (i, k) => chance(i * 3.7 + k * 11.3), rows = [at('roundbush', 1.25, 2.0, 4.35, 1.4), at('roundbush', 0.75, 2.2, 4.3, 0.95), at('roundbush', 5.2, 1.95, 5.0, 1.5), at('roundbush', 5.85, 2.2, 4.8, 1.1), at('camellia', 9.4, 4.4, 4.85, 2.2)]; const PALM = [[0, 0, 11.75, 2.3], [0.75, 0.25, 11.2, 2.1], [-0.7, 0.4, 11.25, 2.1], [0.15, -0.75, 11.15, 2.1], [-0.2, 0.8, 10.95, 1.9]], TRUNK = of('rubble', 0x8a7a68);
  for (let i = 0; i < 9; i++) rows.push(at(i % 3 ? 'laurel' : 'tuft', 2.1 + i * 0.32, 1.95 + 0.4 * r(i, 1), 4.36, 0.42 + 0.2 * r(i, 2))); for (let i = 0; i < 6; i++) rows.push(at('laurel', 1.7 + i * 0.75, 0.9 + 0.3 * r(i, 3), 5.05, 0.45));
  // the bank: a low green mat from the drive's edge to the road, straps of every size standing out of it, the ice plant along its near edge
  const road = (o) => 12.9 - o * 0.822, lie = (u) => 4.08 + Math.max(0, u - 3) * 0.115; for (const [o, a, c] of [[3.3, 5.1, 9.6], [4.7, 3.7, 8.7], [6.1, 2.3, 7.6], [7.5, 0.9, 6.5]]) clippedHedge(m.mesh, [a, (a + c) / 2, c].map((u) => { const [x, , z] = f.at(u, o, 0); return [x, z, lie(u)]; }), { high: 0.34, wide: 1.7, tint: [0x5b7a34, 0x47662b, 0x73903f, 0x3c5626], under: 0x2f3d1c, leaf: 1.2, coat: near ? 2.2 : 0.5 }, m.level);
  for (let i = 0; i < 120; i++) {
    const o = 2.6 + 5.6 * r(i, 4), e = edge(o) + 0.5, u = e + (road(o) - e) * r(i, 5) ** 1.15, d = Math.hypot(u - 2.8, o - 9.5), y = lie(u) + 0.12, k = i % 8; if (d < 1.6 || (d < 2.4 && k > 4)) continue;
    const [kind, size] = d < 2.4 ? ['straps', 0.5] : i % 15 === 0 ? ['whiteagapanthus', 0.5] : k < 7 ? ['straps', 0.7 + 0.4 * r(i, 6)] : ['laurel', 0.6 + 0.2 * r(i, 6)]; rows.push(at(kind, u, o, y, size));
  }
  for (const [u, o] of [[1.5, 7.9], [2.4, 7.4], [3.4, 7.7], [4.3, 7.9], [3.3, 6.7]]) rows.push(at('purpleice', u, o, lie(u) + 0.24, 0.42));
  for (let i = 0; i < 7; i++) { const o = 4.4 + 3.9 * (i / 7), u = edge(o) + 0.4 + 0.4 * r(i, 7); rows.push(at('purpleice', u, o, 4.32 + 0.1 * r(i, 8), 0.5 + 0.12 * r(i, 9))); } rows.push(at('gladioli', 4.7, 5.3, 4.4, 0.75), at('gladioli', 6.2, 4.4, 4.55, 0.7));
  // the hedge and low growth between the end wall and the road
  clippedHedge(m.mesh, [[13.0, -3.4, 5.95], [13.4, -7.5, 6.3], [13.3, -12.2, 6.6]].map(([u, o, y]) => { const [x, , z] = f.at(u, o, 0); return [x, z, y]; }), { high: 1.25, wide: 1.3, tint: [0x4f7330, 0x3d5c26, 0x628739, 0x35511f], leaf: 1.5, coat: near ? 1.3 : 0.25 }, m.level);
  for (const [k, u, o, y, z] of [['roundbush', 13.1, -2.3, 6.1, 1.5], ['leafy', 13.3, -0.6, 6.3, 0.9], ['bush', 13.0, 1.0, 6.0, 1.3]]) rows.push(at(k, u, o, y, z));
  if (fine) { const bar = (p, q, w, l) => m.mesh.bar(f.at(...p), f.at(...q), w, l, near ? 6 : 4), T = [7.55, 8.95, 0.75, 1.5]; block(m, f, ...T, 5.8, 5.835, CHAIR, { c: 0.005 }); for (const u of [T[0] + 0.06, T[1] - 0.06]) for (const o of [T[2] + 0.06, T[3] - 0.06]) bar([u, o, 5.1], [u, o, 5.8], 0.02, CHAIR);
    for (const [c, o, s] of [[7.25, 1.1, 1], [8.0, 2.0, 0], [8.6, 0.42, 2], [9.25, 1.15, 3]]) { const g = [new Frame(...f.at(c, o, 0).filter((_, i) => i !== 1), ...f.n), new Frame(...f.at(c, o, 0).filter((_, i) => i !== 1), -f.t[0], -f.t[1]), new Frame(...f.at(c, o, 0).filter((_, i) => i !== 1), ...f.t), new Frame(...f.at(c, o, 0).filter((_, i) => i !== 1), -f.n[0], -f.n[1])][s]; // a chair faces along its own o
      block(m, g, -0.25, 0.25, -0.24, 0.24, 5.48, 5.53, CHAIR, { c: 0.01 }); block(m, g, -0.25, 0.25, -0.28, -0.24, 5.5, 5.98, CHAIR, { c: 0.01 }); for (const [u, w] of [[-0.23, -0.24], [0.23, -0.24], [-0.23, 0.22], [0.23, 0.22]]) m.mesh.bar(g.at(u, w, 5.1), g.at(u, w, 5.5), 0.016, CHAIR, 5); for (const u of [-0.25, 0.25]) { m.mesh.bar(g.at(u, -0.26, 5.72), g.at(u, 0.22, 5.72), 0.018, CHAIR, 5); m.mesh.bar(g.at(u, 0.22, 5.72), g.at(u, 0.22, 5.5), 0.014, CHAIR, 5); } } }
  m.mesh.bar(f.at(12.7, -6.2, 5.7), f.at(12.75, -6.2, 9.7), 0.14, TRUNK, near ? 9 : 5); for (const [u, o, y, z] of PALM) { m.mesh.bar(f.at(12.75, -6.2, 9.55), f.at(12.75 + u, -6.2 + o, y - 0.1), 0.085, TRUNK, near ? 7 : 4); rows.push(at('crown', 12.75 + u, -6.2 + o, y, z)); } // the cabbage palm by the road, five heads on one trunk
  if (m.level < 1) { const GREEN = of('render', 0x3f5a2a); m.box(f, 8.2, 10.6, 3.2, 5.6, 4.5, 6.5, GREEN, { back: true }); m.box(f, 12.7, 13.7, -12.2, -3.4, 5.6, 7.75, GREEN, { back: true }); } // the camellia's mass and the hedge's, from afar
  plant(m.mesh, fine ? rows : rows.filter((_, i) => i < 5 || i % 5 === 0 || i > rows.length - 6), near ? 3 : m.level < 1 ? m.level : 1, true);
}

export const NEAP_TIDE = { 232961112: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m); garage(m); ground(m); } };
