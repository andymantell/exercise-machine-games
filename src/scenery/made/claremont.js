// Claremont, Hugh Town (P1496 and P1404, one picture; OpenStreetMap 992433980, the end house of its row, beside the lane to Samphire): two storeys of rough granite, big stones in raised pale
// pointing, under a new third storey of pale shiplap that stands a little forward; black windows, door and gutter; a kerb of granite blocks along its foot.
// The camera was solved from the front's two ends and its level lines. The roof is the laser survey's: slates to the street and to the back, though from the street only the gutter shows.
// Not seen, so judged: the gable to the lane, everything behind (its shape is the survey's: a long wing of two storeys with a flat roof, a low yard beside it), the rooms.
// u runs along the front from left to right as seen from the street, o out from it; heights are above mean sea level, less LIFT.
import { PAINTS, ashlar, block, gutter, pipe, ridge, shiplap, slateEdge } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { lettering } from './lettering.js';

const F = new Frame(503.3, -452.9, 0.0357, 0.99936), W = 5.6, D = 8.5, FOOT = 4.6;
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) });
const BLACK = gloss(0x1c1e23, 'black'), STEEL = gloss(0xa9abaa, 'grey'), BOARD = gloss(0xc6cad0), TRIM = gloss(0xb9b5ab), STONES = [0x9b928b, 0xa79e96, 0x8d847e, 0xa8998f, 0x958a83, 0x9f9a95, 0x8f8078, 0xaaa39a].map(lin), GRANITE = of('rubble', 0x9b928a), POINTING = of('concrete', 0xaa9f91), PALE = of('concrete', 0xbab3a6);
const SLATE = of('slate', 0x50545a), RENDER = of('render', 0xd9d2c0), FLAT = of('concrete', 0x85888a), KERBS = [0xa39d8e, 0x99917f, 0xaaa496, 0x948d7f].map((c) => of('concrete', c)), PAVING = of('concrete', 0xa8a297), PATCH = of('concrete', 0xc0b9ac), BLIND = of('render', 0xb9bdc0), FROST = gloss(0x59616a, 'black'), WARM = of('render', 0xcac5b4);
const CLAD = 9.85, HEAD = 11.5, EAVE = 11.79, RIDGE = 14.35, MID = -4.2, EDGE = 0.12, UP = (RIDGE - EAVE) / (EDGE - MID), BACK = 12.08, DOWN = (RIDGE - BACK) / (MID + D);
const light = (u0, u1, y0, y1, vent, deep) => ({ u0, u1, y0, y1, style: { split: [], ...(vent && { vent: [vent] }) }, make: 'casement', paint: BLACK, frame: 0.085, deep, ajar: false, sill: false });
const TOP = [light(0.91, 1.705, 10.21, 11.32, 0, 0.09), light(3.905, 4.675, 10.24, 11.32, 0, 0.09)], LOW = [light(0.265, 1.135, 8.12, 9.475, 0.53, 0.12), light(2.645, 3.5, 8.11, 9.47, 0.53, 0.12), light(2.64, 3.495, 5.9, 7.245, 0.54, 0.12)];
const DOOR = { u0: 0.29, u1: 1.07, y0: 5.31, y1: 7.22, style: 'door', leaf: 'twin', lock: 'right', paint: BLACK, frame: BLACK, metal: STEEL, step: false, deep: 0.13, sill: false };

function front(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more }), bar = (a, b, r, look, n = 8) => m.mesh.bar(f.at(...a), f.at(...b), r, look, n);
  ashlar(m, f, { u0: 0, u1: W, y0: FOOT, top: [[0, CLAD], [W, CLAD]], holes: [...LOW, DOOR] }, { tones: STONES, look: GRANITE, mortar: POINTING, high: [0.24, 0.46], long: [0.26, 0.74], joint: 0.013, rag: 0.055, vary: 0.2, swell: 0.035, split: 0.42, seed: 23 });
  if (some) for (const [a, b, y, z, o] of [[0.16, 1.21, 7.97, 8.11, 0.07], [2.55, 3.6, 7.97, 8.1, 0.07], [2.6, 3.62, 5.73, 5.89, 0.11]]) box(a, b, -0.1, o, y, z, PALE);
  // the new storey
  m.wall(f, { u0: -0.06, u1: W + 0.1, o: 0.05, y0: CLAD, top: [[-0.06, HEAD], [W + 0.1, HEAD]], look: BOARD, holes: TOP }); m.flat(f, [[-0.06, 0, CLAD], [W + 0.1, 0, CLAD], [W + 0.1, 0.05, CLAD], [-0.06, 0.05, CLAD]], [0, 0, -1], TRIM);
  shiplap(m, f, { o: 0.05, y0: CLAD, y1: HEAD, span: () => [-0.06, W + 0.1], holes: TOP }, BOARD, { high: 0.148, thick: 0.016, seed: 7 });
  if (fine) { box(-0.085, -0.05, 0, 0.075, CLAD, HEAD, TRIM); box(W + 0.09, W + 0.125, 0, 0.075, CLAD, HEAD, TRIM); for (const { u0, u1, y0 } of TOP) box(u0 - 0.02, u1 + 0.02, 0, 0.085, y0 - 0.03, y0 + 0.005, BLACK); }
  // black board and gutter, a black pipe down round the corner
  if (some) box(-0.14, W + 0.2, 0, 0.085, HEAD - 0.01, EAVE - 0.05, BLACK); if (fine) gutter(m, f, -0.2, W + 0.24, 0.085, EAVE - 0.03, BLACK); else if (some) box(-0.2, W + 0.24, 0.085, 0.2, EAVE - 0.14, EAVE - 0.03, BLACK);
  // a sheet of roller blind behind each light
  if (near) for (const [a, b, y, z, o, look] of [[1.0, 1.62, 11.11, 11.24, -0.001, BLIND], [3.99, 4.59, 11.12, 11.24, -0.001, BLIND], [0.345, 1.055, 9.19, 9.4, -0.077, BLIND], [2.725, 3.42, 9.19, 9.39, -0.077, BLIND], [2.72, 3.415, 7.04, 7.17, -0.077, WARM]]) m.flat(f, [[a, o, y], [b, o, y], [b, o, z], [a, o, z]], [0, 1, 0], look);
  if (fine) for (const [a, b] of [[0.41, 0.645], [0.715, 0.95]]) m.flat(f, [[a, -0.115, 6.27], [b, -0.115, 6.27], [b, -0.115, 7.09], [a, -0.115, 7.09]], [0, 1, 0], FROST); // the door's glass is frosted
  if (near) { // the lamp over the door, the bell, the plate with its name in an oval, a hook under the boards
    box(0.61, 0.76, 0.02, 0.1, 7.235, 7.29, BLACK); box(0.23, 0.285, 0.02, 0.06, 6.62, 6.75, BLACK); box(0.33, 1.03, -0.13, -0.07, 5.31, 5.335, STEEL); bar([1.4, 0.04, 9.8], [1.4, 0.07, 9.76], 0.03, BLACK); bar([1.4, 0.08, 9.78], [1.4, 0.13, 9.68], 0.035, BLACK, 10);
    box(1.19, 1.59, 0.02, 0.065, 6.39, 6.71, STEEL); const ink = gloss(0x4b4d50, 'grey'), c = 1.39, y = 6.55, N = 28, at = (i) => { const t = (i / N) * Math.PI * 2; return [c + 0.15 * Math.cos(t), 0.0665, y + 0.125 * Math.sin(t)]; };
    for (let i = 0; i < N; i++) if (i % 14 !== 0) bar(at(i), at(i + 1), 0.0016, ink, 4); lettering(m, f, 'claremont', { mid: c, o: 0.0675, y: 6.545, high: 0.024, wide: 0.27, look: ink }); for (const [u, v] of [[1.205, 6.405], [1.575, 6.405], [1.205, 6.695], [1.575, 6.695]]) bar([u, 0.064, v], [u, 0.07, v], 0.006, ink, 6);
  }
}

// The kerb of long stones it stands behind, a loose step before the door, and the concrete to the road, with its newer square.
function foot(m) {
  if (m.level < 1) return; const f = F, ground = (u) => 5.03 + 0.036 * u, cuts = [-0.24, 1.5, 1.98, 2.56, 3.06, 3.58, 4.05, 4.62, 5.12, 5.62], fine = m.level > 1;
  const n = fine ? 7 : 2, at = (i) => -0.4 + (6.9 * i) / n; for (let i = 0; i < n; i++) { const a = at(i), b = at(i + 1); m.flat(f, [[a, 0, ground(a) + 0.01], [b, 0, ground(b) + 0.01], [b, 1.95, ground(b) - 0.04], [a, 1.95, ground(a) - 0.04]], [0, 0, 1], { ...PAVING, whole: true }); }
  if (fine) m.flat(f, [[4.1, 0.5, ground(4.1) + 0.006], [5.6, 0.5, ground(5.6) + 0.006], [5.5, 1.75, ground(5.5) - 0.025], [4.1, 1.83, ground(4.1) - 0.027]], [0, 0, 1], PATCH);
  if (!fine) { m.box(f, -0.24, W, -0.05, 0.44, 4.5, 5.23, KERBS[0]); return; }
  cuts.slice(1).forEach((b, i) => { const a = cuts[i], y = 5.215 + 0.006 * i; block(m, f, a + 0.006, b - 0.006, -0.05, 0.45 - 0.012 * (i % 3), 4.7, y + 0.008 * (i % 2), KERBS[(i * 3) % 4], { c: 0.03 }); });
  block(m, f, 0.2, 1.05, 0.42, 0.78, 4.8, 5.1, KERBS[2], { c: 0.025, back: true });
}

function rest(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, B = f.back(0, 0), R = f.across(W, 0, 1), L = f.across(0, 0, -1), pane = (a, b, y, z) => ({ ...light(a, b, y, z, 0.55, 0.1), sill: true }), under = (p) => (-p > MID ? EAVE + (EDGE + p) * UP : BACK + (D - p) * DOWN) - 0.06;
  // the slates; the gables, granite below and boards above
  m.flat(f, [[-0.12, EDGE, EAVE], [W + 0.16, EDGE, EAVE], [W + 0.16, MID, RIDGE], [-0.12, MID, RIDGE]], [0, UP, 1], { ...SLATE, whole: true }); m.flat(f, [[-0.12, -D - 0.12, BACK - 0.06], [W + 0.16, -D - 0.12, BACK - 0.06], [W + 0.16, MID, RIDGE], [-0.12, MID, RIDGE]], [0, -DOWN, 1], { ...SLATE, whole: true });
  if (fine) { ridge(m, f, -0.12, W + 0.16, MID, RIDGE + 0.05, UP, SLATE); slateEdge(m, f, -0.12, W + 0.16, EDGE, EAVE, UP, SLATE); }
  const cap = [[0, under(0)], [-MID, RIDGE - 0.06], [D, under(D)]];
  m.wall(R, { u0: 0, u1: D, y0: FOOT, top: [[0, CLAD], [D, CLAD]], look: GRANITE }); m.wall(R, { u0: -0.05, u1: D, o: 0.1, y0: CLAD, top: [[-0.05, under(0)], ...cap], look: BOARD }); m.flat(R, [[0, 0, CLAD], [D, 0, CLAD], [D, 0.1, CLAD], [0, 0.1, CLAD]], [0, 0, -1], TRIM);
  const cut = (y) => [y > cap[0][1] ? (y - cap[0][1]) / UP : -0.05, y > cap[2][1] ? D - (y - cap[2][1]) / DOWN : D]; shiplap(m, R, { o: 0.1, y0: CLAD, y1: RIDGE - 0.12, span: cut }, BOARD, { high: 0.148, thick: 0.016, seed: 9 });
  m.wall(L, { u0: -D, u1: 0.05, o: 0.06, y0: 8.5, top: [[-D, under(D)], [MID, RIDGE - 0.06], [0, under(0)], [0.05, under(0)]], look: BOARD });
  if (some) for (const [s, g] of [[1, 0.1], [-1, 0.06]]) { const h = s > 0 ? R : L, e = (p, y) => [s * p, g + 0.02, y]; for (const [p, q] of [[-EDGE, -MID], [-MID, D + 0.1]]) { const y = p < 0 ? EAVE : RIDGE, z = p < 0 ? RIDGE : BACK - 0.05; m.flat(h, [e(p, y - 0.17), e(q, z - 0.17), e(q, z), e(p, y)], [0, 1, 0], BLACK); } }
  if (fine) pipe(m, R, 0.09, 0, 5.4, EAVE - 0.05, BLACK, 0.2);
  // the back, and the wing with its flat roof
  m.wall(B, { u0: -W, u1: 0, o: D, y0: FOOT, top: [[-W, BACK - 0.05], [0, BACK - 0.05]], look: RENDER, holes: [pane(-5.2, -4.4, 8.2, 9.4), pane(-3.3, -2.4, 10.75, 11.7), pane(-1.6, -0.7, 10.75, 11.7)] });
  const A = 3.92, E = 15.55, Z = 20.35, T = 10.5, wing = f.across(A, 0, 1), end = f.across(5.7, 0, 1);
  m.wall(wing, { u0: D, u1: E, y0: FOOT, top: [[D, T], [E, T]], look: RENDER, holes: [pane(9.4, 10.3, 8.3, 9.5), pane(11.6, 12.5, 8.3, 9.5), pane(13.8, 14.7, 8.3, 9.5)] }); m.wall(end, { u0: E, u1: Z, y0: FOOT, top: [[E, T], [Z, T]], look: RENDER, holes: [pane(16.6, 17.5, 8.3, 9.5), pane(18.6, 19.5, 8.3, 9.5), pane(17.4, 18.3, 5.9, 7.2)] });
  m.wall(f, { u0: A, u1: 5.7, o: -E, y0: FOOT, top: [[A, T], [5.7, T]], look: RENDER }); m.wall(B, { u0: -5.7, u1: -0.1, o: Z, y0: FOOT, top: [[-5.7, T], [-0.1, T]], look: RENDER, holes: [pane(-4.7, -3.6, 8.3, 9.5), pane(-2.2, -1.1, 8.3, 9.5)] }); m.wall(f.across(0.1, 0, -1), { u0: -Z, u1: -D, y0: FOOT, top: [[-Z, T], [-D, T]], look: RENDER });
  m.flat(f, [[0.1, -D, T], [A, -D, T], [A, -Z, T], [0.1, -Z, T]], [0, 0, 1], FLAT); m.flat(f, [[A, -E, T], [5.7, -E, T], [5.7, -Z, T], [A, -Z, T]], [0, 0, 1], FLAT);
  m.box(f, A, 6.5, -10.4, -D, FOOT, 8.1, RENDER, { back: true }); m.box(f, A, 6.5, -13.4, -10.4, FOOT, 6.95, RENDER, { back: true });
}

// Heights off the photograph hang on where its wall meets the street, which the picture leaves 0.2 m in doubt: raised by that, its eaves and the street both meet the survey.
const LIFT = 0.2;
export const CLAREMONT = { 992433980: (mesh, level, b, Maker) => { const m = new Maker(mesh, level), from = mesh.position.length; front(m); foot(m); rest(m); for (let i = from + 1; i < mesh.position.length; i += 3) mesh.position[i] += LIFT; } };
