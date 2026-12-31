// 6 Harbour Lights, Hugh Town (P1378, P1420 and P1125 from the street; P187, P1379 and P445 from the sea), and the brown stone store beside it. One house, solved with six cameras:
// to the street three storeys of squared rubble under thick white paint, its upper windows in bare granite, under a hipped roof; to the beach a flat-fronted block of stone piers with slate between
// its windows and a black slated gable. The store: a clipped gable of brown rubble on the street; weathered boards and two timber balconies on the beach, as rebuilt since P1379.
// Not seen, so judged: the wall and roof edge where the two houses meet, the store's far side, the depth of the porch in the gap, the rooms.
// u runs along the front from left to right as seen from the street, o out from it to the street (so the sea is at -12.65); heights are above mean sea level.
import { plant } from '../garden.js';
import { PAINTS, ashlar, block, chance, gutter, pipe, ridge } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { lettering } from './lettering.js';

const F = new Frame(303.4, -567.7, 0.973688, 0.227884);
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) });
const LIME = of('limewash', 0xf4f3ee), WHITES = [0xf6f5f1, 0xf1f0ea, 0xf8f7f3, 0xeeede6].map(lin), SMOOTH = of('render', 0xf5f4f0), PAINT = gloss(0xf6f6f4), TAR = of('render', 0x1c1e22), GRANITE = [0x59544b, 0x625c52, 0x514c45, 0x676055].map((c) => of('concrete', c));
const SLATES = of('slate', 0x413e3c), HUNG = of('slate', 0x26282b), PANEL = of('slate', 0x55585c), GREENISH = of('slate', 0x4f5148), HIPS = of('concrete', 0x45413d), CLAY = of('concrete', 0x9c4f38), PLATE = gloss(0x23282e, 'black'), CABLE = gloss(0x2a2a2a, 'black'), GREY = gloss(0x8d9296, 'grey'), DARK = of('render', 0x17191b), STEP = of('concrete', 0x9a9a96);
const BROWN = [0x665c50, 0x736756, 0x59514a, 0x7f735f, 0x625b54, 0x6e5f51].map(lin), RUBBLE = of('rubble', 0x837767), MORTAR = of('concrete', 0x50483f), PIERS = [0x74675c, 0x7e7165, 0x695e56, 0x85786b, 0x715f57, 0x79736b].map(lin), PIER = of('rubble', 0x786c60);
const BLUE = gloss(0x8496a6, 'grey'), BARGE = of('boards', 0x8b8b88), BOARDS = of('boards', 0x7c7b7a), DECK = of('boards', 0x5f4840), SCREEN = of('boards', 0x6d5e57), RED = gloss(0x5c151b, 'red');
const FOOT = 3.0, SEA = -12.65, L = -0.05, R = 9.665, MID = 4.8, TOP = 13.6, EAVE = 10.42;
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: PAINT, frame: 0.1, deep: 0.04, ajar: false, sill: false, ...more });
const light = (u0, u1, y0, y1, style = 'one', more) => ({ u0, u1, y0, y1, style, make: 'casement', paint: PAINT, frame: 0.075, deep: 0.05, ajar: false, sill: false, ...more });
const mossy = ([x, , z]) => { const u = (x - F.x) * F.t[0] + (z - F.z) * F.t[1], o = (x - F.x) * F.n[0] + (z - F.z) * F.n[1], q = chance(Math.round(u * 1.7) * 3.1 + Math.round(o * 2.3) * 7.7), r = chance(Math.round(u * 4) * 1.7 + Math.round(o * 5) * 9.1), a = SLATES.color, b = lin(q > 0.6 ? 0x57533f : 0x504d4a); return a.map((v, i) => Math.round(v + (b[i] - v) * 0.6 * q * r)); };

// A stone of the wall read off the photograph, corner by corner: its face `out` before the wall, its edges where they show.
function stone(m, f, pts, o, look) {
  m.flat(f, pts.map(([u, y]) => [u, o, y]), [0, 1, 0], look);
  if (m.level > 1) pts.forEach(([u, y], i) => { const [v, z] = pts[(i + 1) % pts.length]; m.flat(f, [[u, o - 0.03, y], [u, o, y], [v, o, z], [v, o - 0.03, z]], [y - z, 0, v - u], look); });
}
// The bare granite round the six upper windows (P1378), each stone as it is: a lintel over the middle row, long and short blocks up the sides, a sill.
const STONES = [
  [[0.14, 9.91], [0.82, 10.01], [0.82, 9.73], [0.15, 9.7]], [[0.72, 10.23], [0.87, 10.24], [0.87, 10.01], [0.71, 10]], [[0.64, 9.67], [0.87, 9.68], [0.87, 9.32], [0.63, 9.3]], [[0.4, 9.23], [0.87, 9.32], [0.87, 8.95], [0.42, 8.93]], [[1.76, 10.26], [1.96, 10.29], [2.03, 10.1], [1.76, 10.06]], [[1.76, 10.02], [2.19, 10.06], [2.19, 9.78], [1.76, 9.74]], [[1.76, 9.73], [1.88, 9.74], [1.97, 9.47], [1.96, 9.36], [1.76, 9.35]], [[1.76, 9.32], [2.27, 9.29], [2.3, 8.93], [1.76, 8.94]],
  [[0.59, 8.53], [2.06, 8.53], [2.06, 8.23], [0.6, 8.23]], [[0.71, 8.22], [0.89, 8.22], [0.89, 7.92], [0.71, 7.92]], [[0.36, 7.91], [0.89, 7.91], [0.89, 7.57], [0.35, 7.57]], [[0.67, 7.56], [0.89, 7.57], [0.89, 7.15], [0.65, 7.14]], [[0.23, 7.03], [0.62, 7.14], [0.89, 7.15], [0.89, 6.74], [0.22, 6.74]], [[1.78, 8.21], [1.96, 8.21], [1.96, 7.88], [1.78, 7.89]], [[1.78, 7.87], [2.41, 7.88], [2.43, 7.53], [1.78, 7.54]], [[1.78, 7.52], [1.96, 7.53], [1.98, 7.11], [1.78, 7.11]], [[1.78, 7.11], [2.35, 7.1], [2.39, 6.74], [1.78, 6.74]],
  [[3.86, 10.25], [4.02, 10.26], [4.02, 10.03], [3.92, 10.02]], [[3.56, 10], [4.02, 10.04], [4.02, 9.77], [3.56, 9.75]], [[3.81, 9.75], [4.02, 9.77], [4.02, 9.3], [3.81, 9.28]], [[3.58, 9.26], [4.02, 9.3], [4.02, 8.94], [3.58, 8.93]], [[4.87, 10.27], [5.07, 10.29], [5.07, 10.01], [4.87, 9.99]], [[4.87, 9.99], [5.47, 10.02], [5.45, 9.76], [4.87, 9.73]], [[4.87, 9.73], [5.06, 9.74], [5.1, 9.26], [4.87, 9.24]], [[4.87, 9.24], [5.26, 9.25], [5.28, 9.16], [5.39, 9.15], [5.39, 8.95], [4.87, 8.95]],
  [[3.88, 8.51], [5.08, 8.52], [5.09, 8.23], [3.87, 8.23]], [[3.45, 8.14], [3.7, 8.21], [4.04, 8.21], [4.04, 7.94], [3.45, 7.92]], [[3.84, 7.92], [4.04, 7.93], [4.04, 7.44], [3.82, 7.43]], [[3.27, 7.41], [4.04, 7.43], [4.04, 7.02], [3.26, 7.03]], [[3.83, 7.01], [4.04, 7.01], [4.04, 6.76], [3.84, 6.76]], [[4.92, 8.21], [5.49, 8.23], [5.49, 7.81], [4.92, 7.8]], [[4.92, 7.78], [5.11, 7.79], [5.13, 7.34], [4.92, 7.33]], [[4.92, 7.33], [5.43, 7.31], [5.44, 7.05], [5.39, 7.01], [4.92, 7.01]], [[4.92, 6.99], [5.13, 7], [5.14, 6.77], [4.92, 6.77]],
  [[6.24, 10.27], [6.42, 10.28], [6.42, 10.07], [6.23, 10.04]], [[5.82, 10.02], [6.42, 10.06], [6.42, 9.77], [5.81, 9.77]], [[6.28, 9.75], [6.42, 9.76], [6.42, 9.29], [6.27, 9.29]], [[5.93, 9.24], [6.42, 9.25], [6.42, 8.95], [5.92, 8.92]], [[7.27, 10.28], [7.53, 10.28], [7.55, 9.95], [7.27, 9.94]], [[7.27, 9.95], [7.89, 9.98], [7.99, 9.92], [8.01, 9.71], [7.27, 9.67]], [[7.27, 9.65], [7.52, 9.67], [7.51, 9.27], [7.27, 9.25]], [[7.27, 9.25], [7.78, 9.27], [7.77, 8.97], [7.27, 8.96]],
  [[6.08, 8.53], [7.55, 8.53], [7.57, 8.23], [6.08, 8.23]], [[6.16, 8.22], [6.4, 8.22], [6.4, 7.88], [6.17, 7.87]], [[5.81, 7.85], [6.4, 7.87], [6.4, 7.5], [5.83, 7.5]], [[6.19, 7.49], [6.4, 7.5], [6.4, 7.12], [6.2, 7.12]], [[5.78, 7.09], [6.4, 7.11], [6.4, 6.77], [5.77, 6.76]], [[7.31, 8.22], [7.52, 8.22], [7.5, 7.85], [7.31, 7.86]], [[7.31, 7.86], [7.91, 7.83], [7.92, 7.53], [7.31, 7.51]], [[7.31, 7.51], [7.54, 7.51], [7.52, 7.14], [7.31, 7.13]], [[7.31, 7.13], [7.83, 7.12], [7.88, 6.75], [7.31, 6.75]],
];
const SILLS = [[0.77, 1.88, 8.94, 9.04], [3.92, 5.0, 8.94, 9.04], [6.34, 7.46, 8.94, 9.05], [0.79, 1.91, 6.74, 6.85], [3.98, 4.95, 6.75, 6.85], [6.35, 7.42, 6.76, 6.85]];
const UPPER = [[0.87, 1.76, 9.05, 10.26], [4.02, 4.87, 9.05, 10.25], [6.42, 7.27, 9.06, 10.28], [0.89, 1.78, 6.86, 8.22], [4.04, 4.92, 6.86, 8.22], [6.4, 7.31, 6.86, 8.22]];

function street(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more }), bar = (a, b, r, look, n = 6) => m.mesh.bar(f.at(...a), f.at(...b), r, look, n);
  const down = [[4.07, 4.94, 4.41, 5.89], [6.46, 7.34, 4.36, 5.85]], door = { u0: 0.88, u1: 1.81, y0: 3.98, y1: 5.87 };
  // rough squared stones in courses under many coats of white
  ashlar(m, f, { u0: L - 0.4, u1: R, o: -0.045, y0: FOOT, top: [[L - 0.4, EAVE], [R, EAVE]], holes: [...UPPER.map((w) => sash(...w, { deep: 0.005 })), ...down.map((w) => sash(...w, { deep: 0.125, frame: 0.085 })), { ...door, style: null, sill: false, deep: 0.255 }] }, { tones: WHITES, look: LIME, mortar: of('render', 0xe4e2da), high: [0.15, 0.31], long: [0.2, 0.8], seed: 7, joint: 0.006, rag: 0.034, vary: 0.05, skin: LAYER.render, swell: 0.02 });
  if (some) { STONES.forEach((s, i) => stone(m, f, s, 0.03, GRANITE[Math.floor(chance(i * 3.3) * 4)])); for (const [a, b, y, z] of SILLS) box(a, b, -0.03, 0.085, y, z, GRANITE[2]); }
  // tar along the foot, stone sills to the lower windows, and flat white bands round them and the door
  for (const [a, b] of [[L - 0.4, 0.72], [1.97, R + 0.01]]) m.box(f, a, b, 0, 0.032, FOOT, 4.345, TAR);
  if (some) {
    for (const [a, b, p, q, y0, y1, z] of [[0.88, 1.81, 0.72, 1.97, FOOT, 5.87, 6.03], [4.07, 4.94, 3.9, 5.12, 4.35, 5.89, 6.08], [6.46, 7.34, 6.31, 7.53, 4.35, 5.85, 6.03]]) { const B = (c, d, e, g) => box(c, d, -0.03, 0.036, e, g, SMOOTH); B(p, a, y0, y1); B(b, q, y0, y1); B(p, q, y1, z); if (fine) for (const [u, s] of [[a + 0.003, 1], [b - 0.003, -1]]) m.flat(f, [[u, 0.03, y0], [u, y0 < 4 ? -0.3 : -0.17, y0], [u, y0 < 4 ? -0.3 : -0.17, y1], [u, 0.03, y1]], [s, 0, 0], SMOOTH); }
    box(4.06, 4.98, -0.17, 0.09, 4.29, 4.41, GRANITE[3]); box(6.36, 7.46, -0.17, 0.1, 4.25, 4.365, GRANITE[1]);
  }
  // the door: a big dark pane over one sunk panel, set well in, its step painted grey
  { const o = -0.3, P = (a, b, y, z, t = 0.03) => box(a, b, o - 0.02, o + t, y, z, PAINT); m.flat(f, [[0.88, o, 3.98], [1.81, o, 3.98], [1.81, o, 5.87], [0.88, o, 5.87]], [0, 1, 0], PAINT); m.flat(f, [[1.02, o + 0.012, 4.96], [1.62, o + 0.012, 4.96], [1.62, o + 0.012, 5.72], [1.02, o + 0.012, 5.72]], [0, 1, 0], { ...of('render', 0xffffff), open: 7, seed: 40, face: [0.6, 0.76], uv: (p) => [(p[0] - f.x) * f.t[0] + (p[2] - f.z) * f.t[1] - 1.02, p[1] - 4.96] });
    box(0.88, 1.81, -0.3, 0.02, FOOT, 4.0, STEP);
    if (fine) { P(0.88, 0.93, 4.0, 5.87, 0.07); P(1.76, 1.81, 4.0, 5.87, 0.07); P(0.93, 1.76, 5.8, 5.87, 0.07); P(0.935, 1.02, 4.04, 5.79); P(1.63, 1.755, 4.04, 5.79); P(1.02, 1.63, 5.72, 5.79); P(1.02, 1.63, 4.76, 4.96); P(1.02, 1.63, 4.04, 4.26); P(1.05, 1.6, 4.3, 4.72, 0.008); }
    if (near) { bar([0.965, o + 0.03, 4.86], [0.965, o + 0.075, 4.86], 0.012, GREY, 8); bar([0.965, o + 0.072, 4.86], [1.08, o + 0.072, 4.855], 0.009, GREY, 8); bar([0.965, o + 0.03, 4.86], [0.965, o + 0.036, 4.86], 0.026, GREY, 12); bar([0.96, o + 0.03, 5.06], [0.96, o + 0.038, 5.06], 0.02, GREY, 12); } }
  // venetian blinds behind the glass of the lower windows, bamboo ones drawn half way in the middle upper one
  if (near) for (const [a, b, y, z, o, hex] of [[4.17, 4.84, 4.52, 5.13, -0.182, 0x7f8484], [4.17, 4.84, 5.2, 5.8, -0.147, 0x7f8484], [6.56, 7.24, 5.18, 5.76, -0.147, 0xa2a9a9], [6.56, 7.24, 4.48, 5.1, -0.182, 0xa2a9a9], [4.15, 4.81, 7.68, 8.12, -0.017, 0xa8875c]]) for (let h = y; h < z; h += 0.029) for (const [p, q] of [[a, (a + b) / 2 - 0.013], [(a + b) / 2 + 0.013, b]]) m.flat(f, [[p, o, h], [q, o, h], [q, o, h + 0.017], [p, o, h + 0.017]], [0, 1, 0], of('render', hex));
  // the slate with its name; the old wire down from the eaves to its box
  if (some) box(0.96, 1.73, 0.01, 0.05, 6.29, 6.47, PLATE); lettering(m, f, 'harbour lights', { mid: 1.345, o: 0.053, y: 6.35, high: 0.075, wide: 0.665, look: PAINT });
  if (near) { const wire = [[3.76, 10.3], [3.76, 7.87], [3.78, 6.54], [3.79, 6.2], [3.8, 6.14], [3.88, 6.12], [4.09, 6.09]]; for (let i = 1; i < wire.length; i++) bar([wire[i - 1][0], 0.045, wire[i - 1][1]], [wire[i][0], 0.045, wire[i][1]], 0.006, CABLE, 5); box(3.65, 3.74, 0.02, 0.07, 6.13, 6.22, GREY); }
}

// From the yard and the beach: white render in the gap, stone piers to the sea.
function beach(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, rear = f.back(0, 0), left = f.across(L, 0, -1), right = f.across(R, 0, 1), D = -SEA, WALLTOP = 10.6, k = (TOP - EAVE) / (MID - L), W = (TOP - WALLTOP) / k;
  m.wall(left, { u0: SEA + 0.35, u1: 0, y0: FOOT, top: [[SEA + 0.35, EAVE], [0, EAVE]], look: SMOOTH, holes: [light(-9.03, -8.2, 9.27, 10.25, { split: [], vent: [0.76] }, { deep: 0.1 }), light(-9.03, -8.2, 6.88, 7.88, { split: [], vent: [0.8] }, { deep: 0.1 })] });
  if (fine) for (const y of [9.27, 6.88]) m.box(left, -9.1, -8.13, -0.05, 0.06, y - 0.08, y, SMOOTH, { under: true });
  m.wall(right, { u0: 0, u1: D, y0: FOOT, top: [[0, EAVE], [D, EAVE]], look: PIER });
  // the piers, their stones small and brown; between them two bays set a little back, windows with slate hung under each
  const bays = [[-8.0, -6.2], [-4.33, -1.85]], tall = bays.map(([a, b]) => ({ u0: a, u1: b, y0: 3.4, y1: WALLTOP, style: null, deep: 0.13, sill: false })), stones = { tones: PIERS, look: PIER, mortar: MORTAR, high: [0.1, 0.24], long: [0.13, 0.46], joint: 0.008, rag: 0.045, vary: 0.34 };
  ashlar(m, rear, { u0: -R, u1: -L, o: D, y0: FOOT, top: [[-R, EAVE], [-MID - W, WALLTOP], [-MID + W, WALLTOP], [-L, EAVE]], holes: tall }, { ...stones, seed: 21 });
  ashlar(m, left, { u0: SEA, u1: SEA + 0.35, o: 0.03, y0: FOOT, top: [[SEA, WALLTOP - 0.15], [SEA + 0.35, WALLTOP - 0.15]] }, { ...stones, seed: 5 }); if (some) m.flat(left, [[SEA + 0.35, 0, FOOT], [SEA + 0.35, 0.03, FOOT], [SEA + 0.35, 0.03, EAVE], [SEA + 0.35, 0, EAVE]], [1, 0, 0], PIER);
  const o = D - 0.13, rows = [[[4.22, 5.58, { split: [0.36], vent: [0.72, 0] }], [6.74, 7.96, { split: [0.36], vent: [0.72, 0] }], [9.0, 10.33, { split: [0.36], vent: [0.72, 0] }]], [[4.14, 5.6, { split: [0.26, 0.76], vent: [0.74, 0, 0.74] }], [6.74, 7.96, { split: [0.25, 0.76] }], [9.08, 10.33, 2]]];
  bays.forEach(([a, b], i) => {
    let y = 3.4; const hung = i ? PANEL : GREENISH;
    for (const [y0, y1, style] of rows[i]) {
      m.flat(rear, [[a, o, y], [b, o, y], [b, o, y0], [a, o, y0]], [0, 1, 0], hung); if (near) for (let h = y + 0.17; h < y0 - 0.12; h += 0.17) m.box(rear, a, b, o, o + 0.012, h, h + 0.014, hung, { under: true });
      m.window(rear, o, { u0: a, u1: b, y0, y1, style, make: 'casement', paint: PAINT, frame: 0.085, ajar: i === 0 && y0 < 5 }); if (some) m.box(rear, a, b, o, o + 0.09, y0 - 0.07, y0, PAINT, { under: true }); y = y1;
    }
    m.box(rear, a, b, o, o + 0.06, 10.33, WALLTOP, PAINT, { under: true });
  });
  // the gable over them, hung with black slates, its one window, white boards up its edges
  const G = D + 0.07; m.wall(rear, { u0: -MID - W, u1: -MID + W, o: G, y0: WALLTOP - 0.01, top: [[-MID - W, WALLTOP], [-MID, TOP], [-MID + W, WALLTOP]], look: HUNG, holes: [light(-5.55, -4.25, 11.66, 12.82, { split: [], vent: [0.76] })] });
  if (fine) { m.flat(rear, [[-R, D, WALLTOP - 0.05], [-L, D, WALLTOP - 0.05], [-L, G, WALLTOP - 0.05], [-R, G, WALLTOP - 0.05]], [0, 0, -1], HUNG); m.box(rear, -5.62, -4.18, G - 0.02, G + 0.05, 11.6, 11.67, PAINT, { under: true }); }
  if (near) for (let h = WALLTOP + 0.08; h < TOP - 0.15; h += 0.15) { const w = (TOP - h) / k; for (const [a, b] of h > 11.55 && h < 12.83 ? [[-MID - w, -5.6], [-4.2, -MID + w]] : [[-MID - w, -MID + w]]) if (b - a > 0.05) m.box(rear, a, b, G, G + 0.013, h, h + 0.014, HUNG, { under: true }); }
  if (some) for (const s of [-1, 1]) block(m, rear, 0, MID - L + 0.12, G, G + 0.1, -0.1, 0.1, PAINT, { back: true, way: ([a, p, h]) => [-MID + s * a, p, TOP - a * k + h] });

  // the roof: ridge from the beach gable to a hip over the street; clay tiles down only the top of the right hip, cement down the left
  const r = f.across(MID, 0, 1), half = MID - L, cover = fine ? { ...SLATES, stain: mossy } : SLATES; m.roof(r, { u0: -0.1, u1: D + 0.12, ridge: TOP, front: [half, EAVE], back: [-half, EAVE], cover, eaves: 0.12, gutter: false, tiles: null, hip: { left: 4.78 } });
  if (some) {
    const e = EAVE - 0.12 * k + (near ? 0.05 : 0.09), tip = [MID, -4.68, TOP + 0.08], hip = (s, a, b, look) => { const at = (t) => [MID + s * (half + 0.12) * t, -4.68 + 4.78 * t, tip[2] + (e - tip[2]) * t], n = near ? Math.max(1, Math.round((b - a) * 16)) : 1; for (let i = 0; i < n; i++) m.mesh.bar(f.at(...at(a + ((b - a) * i) / n)), f.at(...at(a + ((b - a) * (i + 0.97)) / n)), near ? 0.075 : 0.08, look, near ? 8 : 4); };
    hip(-1, 0, 0.99, HIPS); hip(1, 0, 0.52, HIPS); if (near) hip(1, 0.52, 0.99, SLATES);
    if (near) ridge(m, r, 4.68, D + 0.12, 0, TOP + 0.13, k, HIPS); else if (fine) m.mesh.bar(r.at(4.68, 0, TOP + 0.08), r.at(D + 0.12, 0, TOP + 0.08), 0.09, HIPS, 5);
    const G2 = (g, a, b, o) => (near ? gutter(m, g, a, b, o, EAVE - 0.02, PAINT) : m.box(g, a, b, o, o + 0.11, EAVE - 0.09, EAVE - 0.02, PAINT, { under: true, back: true })); G2(f, L - 0.35, R + 0.14, 0.06); if (fine) m.box(f, L - 0.35, R, 0, 0.05, EAVE - 0.14, EAVE + 0.01, PAINT, { under: true }); G2(left, SEA, -0.2, 0.09);
    if (fine) m.box(left, SEA + 0.35, -0.2, 0, 0.08, EAVE - 0.14, EAVE, PAINT, { under: true });
    if (near) { pipe(m, left, -12.45, 0.03, 6.5, EAVE - 0.06, PAINT, 0.12); for (const [a, b] of [[[0.03, 6.62], [0.17, 6.35]], [[0.17, 6.35], [0.17, 3.45]]]) m.mesh.bar(left.at(-12.45, a[0] + 0.055, a[1]), left.at(-12.45, b[0] + 0.055, b[1]), 0.034, PAINT, 10); } else if (fine) m.pipe(left, -12.45, 0.03, 3.4, EAVE - 0.1, PAINT);
    // a roof window on each slope
    const slope = { mid: 0, ridge: TOP, y: EAVE }, down = (u) => Math.abs(u - MID) / half; m.skylight(r, { ...slope, u0: 7.45, u1: 8.7, o: -half, from: down(3.8), to: down(2.95) }); m.skylight(r, { ...slope, u0: 9.95, u1: 11.15, o: half, from: down(5.85), to: down(6.8) });
    // the chimney by the street: granite, orange with lichen, one flat stone on top and no pots
    const c = [8.78, 9.28, -2.79, -1.77]; if (!fine) m.box(f, ...c, 10.6, 12.35, GRANITE[1], { back: true });
    else { let y = 10.7; for (let i = 0; y < 12.1; i++) { const h = 0.2 + 0.09 * chance(i * 2.7), z = Math.min(12.13, y + h), q = -2.79 + 1.02 * (0.35 + 0.35 * chance(i * 5.1)), look = (j) => { const g = GRANITE[Math.floor(chance(i * 3 + j) * 4)], t = chance(i * 7 + j) * 0.4, l = lin(0x857550); return { ...g, color: g.color.map((v, n) => v + (l[n] - v) * t) }; }; block(m, f, c[0], c[1], c[2], q - 0.006, y + 0.006, z, look(1), { c: 0.02, back: true }); block(m, f, c[0] + 0.005, c[1] - 0.005, q + 0.006, c[3], y + 0.006, z, look(2), { c: 0.02, back: true }); y = z; } m.box(f, c[0] + 0.02, c[1] - 0.02, c[2] + 0.02, c[3] - 0.02, 10.6, 12.15, MORTAR, { back: true }); block(m, f, c[0] - 0.05, c[1] + 0.05, c[2] - 0.05, c[3] + 0.05, 12.14, 12.36, { ...GRANITE[3], color: lin(0x6f6753) }, { c: 0.04, back: true }); }
  }
  // the porch in the gap, under one slope of slates: a stone end, a red door, a white glazed one, red boards between white posts; and a low wall beyond the way in
  const A = [-1.0, -12.0], B = [-1.72, -9.95], P = f.at(...A, 0), Q = f.at(...B, 0), side = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), long = Math.hypot(P[0] - Q[0], P[2] - Q[2]);
  m.wall(rear, { u0: 0, u1: 1.0, o: 12.0, y0: FOOT, top: [[0, 5.55], [1.0, 5.55]], look: PIER }); m.flat(f, [[0, -12, 5.55], [-1.0, -12, 5.55], [0, -12, 6.5]], [0, -1, 0], of('render', 0xb9aca0));
  m.wall(side, { u0: 0, u1: long, y0: FOOT, top: [[0, 3.62], [long, 3.62]], look: PIER }); m.wall(side, { u0: 0, u1: long, y0: 3.62, top: [[0, 5.55], [long, 5.75]], look: PAINT, holes: [{ u0: 0.05, u1: 0.93, y0: 3.62, y1: 5.52, style: 'door', leaf: 'boards', straps: false, paint: RED, sill: false, deep: 0.06 }, { u0: 1.03, u1: 1.62, y0: 3.62, y1: 5.5, style: 'door', leaf: 'half', paint: PAINT, sill: false, deep: 0.06, panes: [1, 1] }] });
  if (some) { m.box(side, 1.7, 2.12, 0, 0.02, 3.62, 5.5, RED); for (const u of [1.64, 1.88, 2.1]) m.box(side, u, u + 0.07, 0, 0.04, 3.4, 5.6, PAINT); }
  const Z = [[0, -12.12, 6.58], [0, -9.9, 6.62], [-1.85, -9.9, 5.8], [-1.12, -12.12, 5.6]]; m.flat(f, Z, [-0.6, 0, 1], SLATES); if (some) { m.flat(f, Z.map(([u, p, y]) => [u, p, y - 0.08]), [0.5, 0, -1], DARK); for (const [i, j, d] of [[3, 0, [0, -1, 0]], [2, 3, [-1, 0, 0]], [1, 2, [0, 1, 0]]]) m.flat(f, [Z[i], Z[j], [Z[j][0], Z[j][1], Z[j][2] - 0.1], [Z[i][0], Z[i][1], Z[i][2] - 0.1]], d, DARK); m.box(rear, 2.35, 3.05, 12.0, 12.3, FOOT, 4.4, PIER, { back: true }); }
  if (fine) { const [x, y, z] = f.at(-2.75, -11.9, 11.25); m.mesh.bar([x, 9.6, z], [x, 11.3, z], 0.03, GREY, 6); const d = rear.n, a = Math.atan2(d[1], d[0]) + 0.5, t = [Math.cos(a) * 0.9, 0.43, Math.sin(a) * 0.9], q = [-Math.sin(a), 0, Math.cos(a)], w = [t[1] * q[2] - t[2] * q[1], t[2] * q[0] - t[0] * q[2], t[0] * q[1] - t[1] * q[0]], n = near ? 16 : 8, pt = (rr, i) => { const c = Math.cos((i / n) * 6.2832) * rr, s = Math.sin((i / n) * 6.2832) * rr, g = 0.1 + rr * rr * 0.5; return [x + q[0] * c + w[0] * s + t[0] * g, y + q[1] * c + w[1] * s + t[1] * g, z + q[2] * c + w[2] * s + t[2] * g]; }; const MESH = gloss(0x4c4e50, 'grey'); for (let i = 0; i < n; i++) for (const [p0, p1] of near ? [[0.02, 0.25], [0.25, 0.45]] : [[0.02, 0.45]]) { const v = [pt(p0, i), pt(p0, i + 1), pt(p1, i + 1), pt(p1, i)]; m.mesh.poly(v, MESH); m.mesh.poly(v.slice().reverse(), MESH); } }
}

// The bed by the door, walled with rough granite, which turns the corner along the next house's foot (P1420, P1125).
const BED = [[0.37, 0.05], [0.37, 1.5], [-0.75, 2.8], [-3.0, 2.95]];
const PLANTS = [['bush', -0.02, 0.35, 0.9, 5.15], ['bush', -0.05, 0.2, 0.65, 5.75], ['bush', -0.12, 0.6, 0.8, 5.45], ['bush', -0.05, 1.0, 0.7, 5.0], ['hebe', -0.1, 1.75, 0.9, 4.85], ['straps', 0.02, 0.85, 0.75, 5.3], ['straps', -0.15, 1.4, 0.8, 5.35], ['gazania', 0.3, 0.5, 0.3, 5.05], ['mesem', 0.08, 1.95, 0.4, 4.8], ['hebe', -0.45, 2.45, 0.95, 4.6], ['bush', -0.95, 2.85, 1.0, 4.45], ['bush', -1.35, 2.85, 0.9, 4.55], ['hebe', -1.75, 2.95, 1.05, 4.4], ['bush', -2.3, 2.95, 1.05, 4.4], ['bush', -2.75, 2.95, 0.9, 4.45], ['euonymus', -0.75, 3.1, 0.5, 4.2], ['hebe', -1.4, 3.15, 0.85, 3.95], ['bush', -2.2, 3.2, 0.9, 3.9]];
function bed(m) {
  if (m.level < 1) return; const f = F, T = 0.24;
  for (let i = 1; i < BED.length; i++) { const [a, p] = BED[i - 1], [b, q] = BED[i], A = f.at(b, q, 0), B = f.at(a, p, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), long = Math.hypot(A[0] - B[0], A[2] - B[2]), y = i === 1 ? 5.17 : i === 2 ? 5.0 : 4.75, z = i === 1 ? 5.17 : i === 2 ? 5.17 : 5.0, top = [[0, y - 0.06], [long, z - 0.06]];
    ashlar(m, g, { u0: 0, u1: long, y0: 3.5, top }, { tones: BROWN, look: RUBBLE, mortar: MORTAR, high: [0.24, 0.42], long: [0.4, 0.9], seed: 30 + i, rag: 0.05, joint: 0.014, vary: 0.35 }); block(m, g, -0.02, long + 0.02, -T, 0.035, -0.08, 0, { ...GRANITE[3], color: lin(0x776b59) }, { c: 0.025, back: true, way: ([u, o, h]) => [u, o, y + ((z - y) * u) / long + h] }); }
  m.flat(f, [[0.2, 0, 4.98], [0.2, 1.5, 4.98], [-0.8, 2.6, 4.85], [-0.8, 0, 4.98]], [0, 0, 1], of('concrete', 0x43372b)); m.flat(f, [[-0.8, 2.2, 4.85], [-0.8, 2.65, 4.85], [-3.0, 2.8, 4.65], [-3.0, 2.2, 4.65]], [0, 0, 1], of('concrete', 0x43372b));
}

// The store. Its front stands a little askew: `S` runs along it.
const s0 = F.at(9.7, -0.019, 0), s1 = F.at(15.64, -0.492, 0), S = new Frame(s0[0], s0[2], s1[0] - s0[0], s1[2] - s0[2]), X = (u) => (u - 9.7) * 1.0032;
function store(m) {
  const f = F, g = S, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(g, X(a), X(b), p, q, y, z, look, { under: true, ...more }), face = (u) => -0.043 - 0.0796 * (u - 10);
  const pane = (a, b, y, z, look) => ({ u0: X(a), u1: X(b), y0: y, y1: z, style: { split: [0.5], grid: [2, 3] }, make: 'casement', paint: look, frame: 0.06, deep: 0.16, ajar: false, sill: false });
  const doors = [[9.74, 10.54, 5.67], [13.98, 14.8, 5.7]], wall = { u0: X(9.7), u1: X(15.64), y0: FOOT, top: [[X(9.7), 9.05], [X(10.76), 10.72], [X(14.23), 10.7], [X(15.64), 8.95]] };
  ashlar(m, g, { ...wall, holes: [pane(12.06, 13.03, 9.12, 10.37, PAINT), pane(12.07, 13.05, 6.56, 7.9, BLUE), pane(12.2, 13.2, 4.58, 5.62, BLUE), ...doors.map(([a, b, y]) => ({ u0: X(a), u1: X(b), y0: 3.95, y1: y, style: null, sill: false, deep: 0.45 }))] }, { tones: BROWN, look: RUBBLE, mortar: MORTAR, high: [0.11, 0.3], long: [0.14, 0.62], seed: 44, joint: 0.01, rag: 0.05, vary: 0.48 });
  // granite over the openings, the one over the low window with a raised stone let into the wall above; slate and stone sills
  if (some) {
    const st = (a, b, y, z, i, o = 0.035) => box(a, b, -0.03, o, y, z, GRANITE[i]);
    st(12.0, 13.55, 7.93, 8.27, 3); st(11.83, 13.8, 5.66, 6.07, 1); st(9.7, 10.8, 5.69, 5.96, 3); st(13.87, 15.1, 5.74, 6.0, 0); st(12.0, 13.55, 6.46, 6.54, 2, 0.1); st(12.0, 13.3, 9.03, 9.11, 1, 0.07); st(12.1, 13.4, 4.48, 4.57, 1, 0.05);
    if (fine) { box(12.38, 13.36, 0.03, 0.06, 5.77, 6.0, GRANITE[3]); [[11.62, 12.02, 7.5, 7.88], [11.75, 12.03, 7.05, 7.46], [11.6, 12.03, 6.6, 7.0], [13.1, 13.5, 7.45, 7.88], [13.1, 13.4, 7.0, 7.42], [13.1, 13.55, 6.58, 6.97], [13.07, 13.4, 9.85, 10.35], [13.07, 13.55, 9.45, 9.82], [11.7, 12.02, 9.7, 10.1], [10.6, 11.0, 5.0, 5.5], [10.6, 11.15, 4.4, 4.95], [10.6, 10.95, 3.9, 4.35], [14.86, 15.3, 5.1, 5.6], [14.86, 15.15, 4.5, 5.05], [14.86, 15.35, 3.95, 4.45]].forEach(([a, b, y, z], i) => stone(m, g, [[X(a), y], [X(b), y + 0.02], [X(b) - 0.02, z], [X(a), z - 0.01]], 0.032, GRANITE[i % 4])); }
  }
  // both doors stand deep in the wall: boards painted grey-blue, white on the sides of the left one
  doors.forEach(([a, b, y], i) => { m.window(g, -0.45, { u0: X(a), u1: X(b), y0: 3.95, y1: y, style: 'door', leaf: 'boards', straps: false, paint: BLUE, frame: BLUE }); if (some) for (const [u, s] of [[X(a) + 0.004, 1], [X(b) - 0.004, -1]]) m.flat(g, [[u, 0, 3.95], [u, -0.45, 3.95], [u, -0.45, y], [u, 0, y]], [s, 0, 0], i ? PIER : SMOOTH); box(a, b, -0.45, 0.03, FOOT, 3.96, STEP); });
  // grey boards up the clipped gable, sawn to a curve at both shoulders
  if (some) {
    const outer = [[9.62, 8.98], [10.05, 9.68], [10.4, 10.24], [10.76, 10.8], [11.6, 10.79], [12.4, 10.78], [13.3, 10.77], [14.23, 10.76], [14.6, 10.28], [15.02, 9.73], [15.56, 9.02]], inner = [[9.8, 8.98], [10.13, 9.55], [10.44, 9.98], [10.86, 10.4], [11.45, 10.6], [12.4, 10.6], [13.25, 10.55], [13.95, 10.3], [14.42, 9.86], [14.86, 9.42], [15.38, 8.9]], O = 0.16;
    for (let i = 1; i < outer.length; i++) { const [a, b, c, d] = [outer[i - 1], outer[i], inner[i], inner[i - 1]].map(([u, y]) => [X(u), O, y]); m.flat(g, [a, b, c, d], [0, 1, 0], BARGE); if (fine) { const n = [d[2] - c[2], 0, c[0] - d[0]]; m.flat(g, [d, c, [c[0], 0, c[2]], [d[0], 0, d[2]]], n.map((v) => -v), BARGE); } }
  }
  // the roof: steep blue slates, half round clay tiles down every hip and along the clipped edges
  const U = 12.43, H = 12.92, q = (u, o, y) => [u, o, y], e = 0.2, W0 = face(9.6) + e, W1 = face(14.2) + e, Z0 = -12.85, Z1 = -13.12, A = q(9.45, W0, 8.95), B = q(10.76, W0 - 0.1, 10.86), C = q(14.23, W1, 10.82), D = q(15.78, W1 - 0.1, 8.9), I = q(U, -2.0, H), J = q(12.45, -10.95, H - 0.1), K = q(11.0, Z0, 10.86), M = q(13.9, Z1 + 0.15, 10.82), N = q(9.4, Z0, 8.9), P = q(15.6, Z1, 8.85), TILE = { ...SLATES, color: lin(0x5b6067) };
  m.flat(f, [B, C, I], [0, 1, 1], TILE); m.flat(f, [K, M, J], [0, -1, 1], TILE); m.flat(f, [I, J, K, N, A, B], [-1, 0, 1], TILE); m.flat(f, [I, J, M, P, D, C], [1, 0, 1], TILE);
  if (some) for (const line of [[A, B, C, D], [N, K, M, P]]) for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]]; m.flat(f, [a, b, [b[0], b[1], b[2] - 0.07], [a[0], a[1], a[2] - 0.07]], [0, line[0] === A ? 1 : -1, 0], DARK); }
  for (const [a, b, s] of [[A, N, -1], [D, P, 1]]) { m.flat(f, [a, b, [b[0], b[1], b[2] - 0.07], [a[0], a[1], a[2] - 0.07]], [s, 0, 0], DARK); m.flat(f, [[a[0], a[1], a[2] - 0.07], [b[0], b[1], b[2] - 0.07], [b[0] - s * 0.4, b[1], b[2] - 0.1], [a[0] - s * 0.4, a[1], a[2] - 0.1]], [0, 0, -1], DARK); }
  if (some) { const run = (a, b, r = 0.085) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = near ? Math.round(d / 0.34) : 1, p = (t) => f.at(...a.map((v, i) => v + (b[i] - v) * t + (i === 2 ? 0.03 : 0))); for (let i = 0; i < n; i++) { const t = 0.8 + 0.4 * chance(i * 3.7 + a[0]); m.mesh.bar(p(i / n), p((i + 0.97) / n), r + (i % 2 ? 0.006 : 0), { ...CLAY, color: CLAY.color.map((v) => Math.min(255, v * t)) }, near ? 8 : 4); } }; for (const [a, b] of [[I, J], [I, B], [I, C], [J, K], [J, M], [K, M]]) run(a, b); }
  // the far side, against the next house: not in any photograph
  const h0 = f.at(15.64, -0.49, 0), h1 = f.at(15.35, -12.95, 0), far = new Frame(h0[0], h0[2], h1[0] - h0[0], h1[2] - h0[2]); m.wall(far, { u0: 0, u1: 12.46, y0: FOOT, top: [[0, 8.95], [12.46, 8.9]], look: RUBBLE });
  const n0 = f.at(9.52, -12.65, 0), n1 = f.at(9.7, 0, 0), near0 = new Frame(n0[0], n0[2], n1[0] - n0[0], n1[2] - n0[2]); m.wall(near0, { u0: 0, u1: 12.65, y0: FOOT, top: [[0, 8.95], [12.65, 9.0]], look: RUBBLE });
}

// The store's end on the beach (P187, P445): stone below, grey boards over it, two balconies before glazed doors.
function boat(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, a0 = f.at(15.35, -12.95, 0), a1 = f.at(9.52, -12.65, 0), g = new Frame(a0[0], a0[2], a1[0] - a0[0], a1[2] - a0[2]), V = (u) => (15.35 - u) * 1.0013, box = (a, b, p, q, y, z, look, more) => m.box(g, V(b), V(a), p, q, y, z, look, { under: true, ...more });
  const gl = (a, b, y, z, split, grid, more) => ({ u0: V(b), u1: V(a), y0: y, y1: z, style: { split, grid }, make: 'casement', paint: PAINT, frame: 0.07, deep: 0.08, ajar: false, sill: false, ...more }), STONY = 5.52, end = V(9.52);
  ashlar(m, g, { u0: 0, u1: end, y0: FOOT, top: [[0, STONY], [end, STONY]], holes: [gl(10.45, 13.95, 4.38, 5.42, [1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6], [1, 1])] }, { tones: PIERS, look: PIER, mortar: MORTAR, high: [0.13, 0.26], long: [0.2, 0.6], seed: 61, joint: 0.012, rag: 0.035, vary: 0.4 });
  const holes = [gl(12.2, 14.0, 5.95, 7.88, [1 / 3, 2 / 3], [2, 3]), gl(11.15, 12.0, 6.65, 7.88, [0.5], [2, 3]), gl(12.3, 13.65, 8.27, 10.33, [0.5], [2, 3])], top = [[0, 8.9], [V(13.9), 10.75], [V(11.0), 10.78], [end, 8.9]], roof = (u) => { for (let i = 1; i < 4; i++) if (u <= top[i][0]) return top[i - 1][1] + ((top[i][1] - top[i - 1][1]) * (u - top[i - 1][0])) / (top[i][0] - top[i - 1][0]); return 8.9; };
  m.wall(g, { u0: 0, u1: end, y0: STONY, top, look: BOARDS, holes });
  if (near) for (let y = STONY + 0.15; y < 10.7; y += 0.15) { let a = 0, b = end; if (y > 8.9) { a = (V(13.9) * (y - 8.9)) / 1.85; b = end - ((end - V(11.0)) * (y - 8.9)) / 1.88; } let parts = [[a, b]]; for (const h of holes) if (h.y0 < y + 0.02 && h.y1 > y - 0.02) parts = parts.flatMap(([p, q]) => (h.u1 <= p || h.u0 >= q ? [[p, q]] : [[p, h.u0], [h.u1, q]])); for (const [p, q] of parts) if (q - p > 0.05) m.box(g, p, q, 0, 0.018, y - 0.012, y + 0.004, BOARDS, { under: true }); }
  if (fine) for (const [a, b, o] of [[[V(9.4), 8.8], [V(11.0), 10.8], 0.2], [[V(11.0), 10.8], [V(13.9), 10.76], 0.2], [[V(13.9), 10.76], [V(15.6), 8.78], 0.2]]) { const d = [b[1] - a[1], a[0] - b[0]], l = Math.hypot(...d), w = [(d[0] / l) * 0.16, (d[1] / l) * 0.16], s = w[1] > 0 ? -1 : 1; m.flat(g, [[a[0], o, a[1]], [b[0], o, b[1]], [b[0] + s * w[0], o, b[1] + s * w[1]], [a[0] + s * w[0], o, a[1] + s * w[1]]], [0, 1, 0], of('boards', 0x6a4638)); }
  // balconies: joists with white ends, a boarded screen on the side to the flats, open rails on the other
  const balcony = (a, b, split, y, deep, look, high = 1.12) => {
    box(a, b, 0, deep, y - 0.12, y, DECK); if (!some) { m.box(g, V(b), V(a), deep - 0.05, deep, y, y + high, look, { back: true }); return; }
    if (fine) { for (let u = a + 0.12; u < b; u += 0.42) box(u, u + 0.06, 0, deep + 0.03, y - 0.24, y - 0.12, PAINT); }
    const rail = (p, q, o, h) => box(p, q, o - 0.03, o + 0.03, h - 0.03, h + 0.03, DECK, { back: true }); rail(a, b, deep - 0.03, y + high);
    if (fine) { const n = Math.round((split - a) / 0.12), w = (split - a) / n; for (let i = 0; i < n; i++) box(a + w * i + 0.004, a + w * (i + 1) - 0.004, deep - 0.05, deep - 0.03 + 0.004 * chance(i), y + 0.04, y + high - 0.03, look, { back: true }); } else m.box(g, V(split), V(a), deep - 0.05, deep - 0.03, y + 0.04, y + high, look, { back: true });
    if (fine) { rail(split, b, deep - 0.03, y + 0.1); for (let u = split + 0.1; u < b; u += 0.11) box(u, u + 0.025, deep - 0.045, deep - 0.02, y + 0.1, y + high, DECK, { back: true }); }
    for (const u of [a, split, b - 0.07]) box(u, u + 0.07, deep - 0.07, deep, y, y + high + 0.03, DECK, { back: true });
    for (const u of [a, b - 0.05]) { box(u, u + 0.05, 0, deep, y + high - 0.03, y + high + 0.03, DECK); box(u, u + 0.05, 0, deep, y + 0.08, y + 0.13, DECK); if (fine) for (let o = 0.12; o < deep - 0.08; o += 0.11) box(u + 0.012, u + 0.037, o, o + 0.025, y + 0.1, y + high, DECK, { back: true }); }
  };
  balcony(9.75, 15.2, 14.1, 5.92, 0.95, SCREEN, 1.08); balcony(10.8, 14.6, 13.3, 8.22, 0.85, of('boards', 0x94887a), 1.15);
  if (some) for (const u of [11.0, 14.3]) box(u, u + 0.09, 0.74, 0.83, 5.92, 8.1, DECK, { back: true });
  // the gutter along the low eave and its white pipe, at the corner by the flats
  if (near) pipe(m, g, end - 0.08, 0, 3.5, 8.5, PAINT); else if (fine) m.pipe(g, end - 0.08, 0, 3.5, 8.6, PAINT); if (fine) box(9.32, 9.5, -0.4, 0.12, 8.62, 8.76, PAINT, { back: true });
}

function garden(m) {
  if (m.level > 0) plant(m.mesh, PLANTS.filter((_, i) => m.level > 1 || i % 6 === 1).map(([kind, u, o, size, y], i) => { const [x, , z] = F.at(u, o, 0); return [m.level < 3 && kind === 'hebe' ? 'bush' : kind, x, z, y, size, chance(i * 7.3) * 6.28, 0]; }), m.level, true);
}

const by = (...build) => (mesh, level, b, Maker) => build.forEach((q) => q(new Maker(mesh, level)));
export const HARBOUR_LIGHTS = { 992434332: by(street, beach, bed, garden), 992434333: by(store, boat) };
