// Rocky Hill Chalets, St Mary's (P1505): two boarded holiday chalets of one make, side by side under low felt roofs, with the narcissus field before them (w836326137 the north one, w836326136 the south).
// Solved with the laser survey: a roof 7.84 by about 6.8 m whose gable end hangs 0.83 m over the front; the white lights, the long small window and the two boards up each edge are read off the photograph.
// Judged: the sides and the back, hidden there. The south sides have the door and windows that the same make of chalet has in P1392 (Porthlow Farm's, another pair), and the path of concrete round them is that pair's too.
// u runs along the front from its left end as seen from the field, o out from it (0 is the roof's edge, the wall stands back of it); heights are above mean sea level.
import { clippedHedge } from '../garden.js';
import { field } from '../flowerfield.js';
import { block, gutter, pipe } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { gloss, of } from '../kit/basics.js';
import { tonedBoards as boarded } from '../kit/walls.js';

const W = 7.84, L0 = 0.36, R0 = 7.5, O = -0.83, DROP = 0.72, MID = W / 2, FALL = DROP / MID, T = 0.1; // the roof is T thick over its boards
const RED = 0x6e372b, WHITE = gloss(0xe6e9e6), PANEL = gloss(0xc9d0cc), EDGE = gloss(0xb6bab2), LOW = gloss(0xd0d4ce), FELT = of('concrete', 0x7f8482), SOFFIT = gloss(0xcfcab8), SLAB = of('concrete', 0x9a948a), BRASS = gloss(0x9c9d98, 'grey'), DARK = gloss(0x3c3f3e, 'grey'), TEAL = of('render', 0x2f9c88), POLE = gloss(0x9aa3a0, 'grey');
const light = (u0, u1, y0, y1, more = {}) => ({ u0, u1, y0, y1, make: 'casement', paint: WHITE, frame: 0.04, deep: 0.05, ajar: false, sill: false, style: { split: [], grid: [1, 1] }, ...more });

function chalet(m, { at, peak, floor, deep }) {
  const f = new Frame(...at), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, B = floor, FOOT = floor - 0.4, E = -deep + 0.15, top = (u) => peak - T - FALL * Math.abs(u - MID), y = (v) => B + v;
  const line = (a, b, g = (u) => u) => [[a, top(g(a))], ...(a < MID && b > MID ? [[MID, top(MID)]] : []), [b, top(g(b))]];
  // the front: red boards, and between them the white part with its three lights
  boarded(m, f, { u0: L0, u1: 1.37, o: O, y0: FOOT, top: line(L0, 1.37), hex: RED, seed: 2, wide: 0.13 });
  const slit = light(5.62, 6.82, y(1.68), y(1.95), { frame: 0.075, deep: 0.03, style: { split: [0.5], grid: [1, 1] } });
  boarded(m, f, { u0: 4.67, u1: R0, o: O, y0: FOOT, top: [[4.67, top(4.67)], [R0, top(R0)]], holes: [slit], hex: RED, seed: 5, wide: 0.13 });
  const lights = [light(1.53, 2.17, y(0.75), y(2.02)), light(2.38, 3.14, y(0.75), y(2.08)), light(3.38, 4.57, y(0.75), y(1.74)), light(3.42, 4.57, y(1.86), y(2.05), { frame: 0.03 })];
  m.wall(f, { u0: 1.37, u1: 4.67, o: O, y0: FOOT, top: line(1.37, 4.67), look: PANEL, holes: lights });
  if (fine) {
    const b = (...p) => block(m, f, ...p, WHITE, { c: 0.006 }); for (const [p, q] of [[1.36, 1.49], [2.2, 2.35], [3.18, 3.34], [4.59, 4.69]]) b(p, q, O, O + 0.035, B, top(Math.max(p, 1.4)) - 0.02); b(1.4, 4.65, O, O + 0.025, y(2.1), y(2.17)); b(1.4, 4.65, O, O + 0.04, y(0.66), y(0.72));
    for (const [p, q, h0, h1] of [[slit.u0 - 0.05, slit.u1 + 0.05, slit.y1, slit.y1 + 0.05], [slit.u0 - 0.05, slit.u1 + 0.05, slit.y0 - 0.05, slit.y0], [slit.u0 - 0.05, slit.u0, slit.y0, slit.y1], [slit.u1, slit.u1 + 0.05, slit.y0, slit.y1]]) b(p, q, O, O + 0.03, h0, h1);
    if (near) { for (const u of [2.355, 3.165]) m.box(f, u - 0.006, u + 0.006, O + 0.001, O + 0.004, y(0.05), y(2.1), DARK); block(m, f, 2.4, 2.43, O, O + 0.05, y(0.96), y(1.1), BRASS); b(R0 - 0.045, R0 + 0.022, O - 0.02, O + 0.022, B - 0.02, top(R0)); b(L0 - 0.022, L0 + 0.03, O - 0.02, O + 0.022, B - 0.02, top(L0)); } // the middle light is the door's
  }
  // the sides and the back
  const s = f.across(R0, 0, 1), n = f.across(L0, 0, -1), g = f.back(0, 0), eave = top(R0), door = { u0: 2.68, u1: 3.48, y0: y(0.04), y1: y(2.06), style: 'door', leaf: 'half', panes: [1, 1], paint: WHITE, frame: WHITE, metal: BRASS, lock: 'right', deep: 0.03, step: false, sill: false }, side = [light(1.86, 2.64, y(1.12), y(1.72)), light(1.86, 2.64, y(1.78), y(2.06), { frame: 0.03 }), door, light(4.35, 5.1, y(0.95), y(1.72)), light(4.35, 5.1, y(1.78), y(2.06), { frame: 0.03 })];
  boarded(m, s, { u0: -O, u1: -E, y0: FOOT, top: eave, holes: side, hex: RED, seed: 8, wide: 0.13 }); if (some) m.box(s, 1.82, 2.68, 0, 0.02, y(0.02), y(1.1), PANEL, { under: true });
  if (fine) for (const [a, b] of [[1.8, 3.54], [4.29, 5.16]]) { for (const u of [a, b - 0.05]) block(m, s, u, u + 0.05, 0, 0.03, y(a < 2 ? 0 : 0.9), y(2.1), WHITE, { c: 0.005 }); block(m, s, a, b, 0, 0.03, y(2.07), y(2.12), WHITE, { c: 0.005 }); if (a > 2) block(m, s, a, b, 0, 0.04, y(0.9), y(0.95), WHITE, { c: 0.005 }); }
  boarded(m, n, { u0: E, u1: O, y0: FOOT, top: top(L0), hex: RED, seed: 11, wide: 0.13 });
  boarded(m, g, { u0: -R0, u1: -L0, o: -E, y0: FOOT, top: [[-R0, eave], [-MID, top(MID)], [-L0, top(L0)]], holes: [light(-6.4, -5.5, y(1.1), y(1.95)), light(-2.3, -1.4, y(1.1), y(1.95))], hex: RED, seed: 14, wide: 0.13 });
  // the concrete it stands on, and the path before the front and along the side
  if (some) { m.box(f, L0 - 0.08, R0 + 0.95, O - 0.1, O + 1.05, B - 0.5, B - 0.06, SLAB, { back: true }); m.box(f, L0 - 0.06, R0 + 0.95, E - 0.1, O, B - 0.5, B - 0.05, SLAB, { back: true }); }
  // the roof: felt over boards, the pale soffit under its overhang, two boards up each edge, the lower set back
  for (const [e, q] of [[0, -1], [W, 1]]) {
    m.flat(f, [[MID, 0, peak], [e, 0, peak - DROP], [e, -deep, peak - DROP], [MID, -deep, peak]], [q * FALL, 0, 1], FELT);
    m.flat(f, [[MID, 0, peak - T], [e, 0, peak - DROP - T], [e, -deep, peak - DROP - T], [MID, -deep, peak - T]], [-q * FALL, 0, -1], SOFFIT);
    m.flat(f, [[e, 0.02, peak - DROP], [e, -deep, peak - DROP], [e, -deep, peak - DROP - 0.17], [e, 0.02, peak - DROP - 0.17]], [q, 0, 0], EDGE);
    for (const [h, o, way] of [[f, 0, 1], [g, deep, -1]]) for (const [t0, t1, out, look] of [[-0.02, 0.11, 0.045, EDGE], [0.1, 0.24, 0.015, LOW]]) {
      const U = (u) => way * u, e2 = e + q * 0.02, p = (u, v, k) => [U(u), o + k, peak - FALL * Math.abs(u - MID) - v]; m.flat(h, [p(MID, t0, out), p(e2, t0, out), p(e2, t1, out), p(MID, t1, out)], [0, 1, 0], look);
      if (fine) { m.flat(h, [p(MID, t0, out), p(e2, t0, out), p(e2, t0, -0.03), p(MID, t0, -0.03)], [0, 0, 1], look); m.flat(h, [p(MID, t1, out), p(e2, t1, out), p(e2, t1, -0.03), p(MID, t1, -0.03)], [0, 0, -1], look); m.flat(h, [p(e2, t0, out), p(e2, t0, -0.03), p(e2, t1, -0.03), p(e2, t1, out)], [way * q, 0, 0], look); }
    }
    if (fine) { const r = f.across(e, 0, q); if (q > 0) { gutter(m, r, 0.03, deep - 0.03, 0, peak - DROP - 0.06, WHITE); if (near) pipe(m, r, deep - 0.5, -(W - R0) + 0.02, B, peak - DROP - 0.1, WHITE, 0.05); } else { gutter(m, r, -deep + 0.03, -0.03, 0, peak - DROP - 0.06, WHITE); } }
  }
  if (fine) for (let o = -1.9; o > -deep + 0.4; o -= 1) for (const [e, q] of [[0, -1], [W, 1]]) m.flat(f, [[MID, o, peak + 0.006], [e, o, peak - DROP + 0.006], [e, o - 0.07, peak - DROP + 0.006], [MID, o - 0.07, peak + 0.006]], [q * FALL, 0, 1], { ...FELT, color: lin(0x6c7170) }); // its laps
}

// A rotary airer, its arms half let down (P1505 has one by each chalet, blue-green).
function airer(m, [x, y, z], turn) {
  if (m.level < 2) return; const near = m.level > 2, top = y + 1.5; m.mesh.bar([x, y, z], [x, top, z], 0.022, POLE, 6);
  for (let i = 0; i < 4; i++) { const a = turn + (i * Math.PI) / 2, b = a + Math.PI / 2, p = (t, k) => [x + Math.cos(k) * 0.95 * t, top - 0.25 + 0.28 * t, z + Math.sin(k) * 0.95 * t]; m.mesh.bar([x, top - 0.25, z], p(1, a), 0.012, POLE, 4); if (near) for (const t of [0.4, 0.55, 0.7, 0.85, 1]) m.mesh.bar(p(t, a), p(t, b), 0.005, TEAL, 3); else m.mesh.bar(p(1, a), p(1, b), 0.01, TEAL, 3); }
}

const GROUND = {at:[1138,-1096],step:4,rows:[[5.94,5.72,5.88,6.1,6.24,6.4,6.56,6.66,6.82],[5.54,5.68,5.86,6,6.12,6.3,6.48,6.58,6.74],[5.46,5.56,5.7,5.82,6.06,6.24,6.42,6.58,6.7],[5.32,5.44,5.6,5.82,5.96,6.18,6.54,6.48,6.76],[5.36,5.36,5.58,5.78,6.02,6.34,6.56,6.46,6.7],[5.5,5.3,5.56,5.9,6.26,6.32,6.56,6.48,6.68],[5.66,5.3,5.5,5.96,6.12,6.2,6.42,6.44,6.58],[5.68,5.4,5.48,5.86,6.18,6.18,6.3,6.48,6.56],[5.78,5.48,5.36,5.78,5.96,6.14,6.08,6.2,6.44],[5.28,5.72,5.38,5.66,5.72,5.84,5.9,6.12,6.42],[5.08,5.82,5.48,5.48,5.72,5.82,6.12,6.52,6.46],[5.12,5.8,5.6,5.56,5.74,5.92,6.22,6.32,6.32]]};
const NORTH = { at: [1171.44, -1084.5, 0.1359, 0.9907], peak: 9.95, floor: 6.95, deep: 6.81 }, SOUTH = { at: [1173.26, -1068.32, 0.0899, 0.996], peak: 9.79, floor: 6.8, deep: 6.7 };
// The field runs from before the chalets to the weedy strip along its hedge, where the photographer stood; how far it goes north and south is judged.
const FIELD = { ring: [[1168.0, -1090], [1169.6, -1077], [1171.2, -1052], [1148.5, -1051], [1146.9, -1071.5], [1144.9, -1089]], along: [0.94, -0.48], ground: GROUND, petal: [0xecc414, 0xf0cd26, 0xe2b60e], cup: 0xeeb40c, high: 0.42, seed: 4, from: [1143.6, -1072.1], beside: 9, bare: (x, z) => (x < 1150.5 && z > -1071.5 ? 0.12 : 1) };

export const ROCKY_HILL = {
  836326137: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); chalet(m, NORTH); airer(m, [1172.6, 6.95, -1087.6], 0.3); field(m, FIELD); },
  836326136: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); chalet(m, SOUTH); airer(m, [1177.0, 6.85, -1069.6], 0.7); if (level > 0) clippedHedge(mesh, [[1181.2, -1075.1, 7], [1181.5, -1072.1, 7]], { high: 2.1, wide: 1.9, tint: [0x5f7a3c, 0x6d8646, 0x526c35, 0x7a8f50], under: 0x3b4a25 }, level); },
};
