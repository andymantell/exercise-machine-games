// The cottage by the road in Normandy, St Mary's (OpenStreetMap 1313000255, its low left-hand wing, and 1313000256, the house with its carport), and the barn behind it (717751233), made as in May 2018 from P558.
// The camera was solved with the laser survey to 2 pixels. u runs along the front from its left end, o out from it over the road, metres over mean sea level; the barn has a frame of its own.
// Judged: every back. No photograph shows one, so the flat-roofed part behind, the range with the dark ridge and the long low range have their sizes from the survey and walls without windows. Of the barn P558 shows the end and one window; the rest is its size only.
// Left out: the car in the carport, and the words on the plaque by the door, which cannot be read.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { PAINTS } from '../kit.js';
import { bicycle } from '../kit-bicycle.js';
import { built, gloss, hexes, of, outward, turnedAt, xz } from '../kit/basics.js';
import { slatedBow } from '../kit/windows.js';
import { gabledBlock, laidWall, OLD_RUBBLE } from '../kit/walls.js';
import { batteredStack, louvredPot, plainPot } from '../kit/chimneys.js';
import { eaveBoards, slatePitch, sunk, tileSlope } from '../kit/roofs.js';
import { bentPipe, boomAerial, dishAt, steelFlue, wire } from '../kit/fittings.js';
import { clayTrough, flowerpot, hewnTrough } from '../kit/furniture.js';
import { forkedPalm, grow, leafMound, osteospermums } from '../kit/planting.js';

const AT = [2641.13, -1312.64, 0.7759, 0.6308], BARN = [2629.74, -1330.43, 0.6984, -0.7157], L = 10.12, FOOT = 27.9, PLINTH = 29.21, MID = -2.55, RIDGE = 34.5, BACK = -6.33;
const CREAM = of('render', 0xeee4cb), CLAY = of('render', 0x8d5a48), WHITE = gloss(0xf1f2ef), SILL = of('render', 0xe0d8c3), FELT = of('concrete', 0x55585a), DARK = of('slate', 0x4a4c4d), CEMENT = of('concrete', 0xb9b2a0), RUST = of('concrete', 0x6b3c28), CABLE = gloss(0x55524a, 'black');
const SLATES = { slate: [0x6c6e6d, 0x626463, 0x777873, 0x5a5c5b], growth: [0xa9ab8c, 0xb8b99c, 0x94967c, 0xc2c2aa], wide: 0.3, gauge: 0.21, vary: 0.2 };
// pale lichen in patches that run down the slope
const streaks = (u, v) => { const n = Math.sin(u * 2.3 + 1.7 * Math.sin(v * 0.9)) * Math.sin(u * 0.83 + v * 0.5 + 2) + 0.5 * Math.sin(u * 5.1 + v * 0.8); return Math.max(0.06, Math.min(0.85, 0.2 + 0.4 * n)); };
const front = () => new Frame(...AT), barn = () => new Frame(...BARN), ground = (u) => 29.1 - (u > 0 ? 0.052 : 0.042) * u, cream = (more) => ({ look: CREAM, stain: {}, ...more });
const glass = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 3] }, make: 'casement', paint: WHITE, frame: 0.075, deep: 0.12, sill: false, ajar: false, ...more });
const STAIR = glass(5.5, 5.95, 31.62, 32.55, { deep: 0.24, style: { split: [], grid: [2, 2] } }), GABLE = { u0: -5.95, u1: -5.3, y0: 31.4, y1: 32.2, style: 'cross', make: 'sash', paint: gloss(0xb9b8b0), frame: 0.05, deep: 0.13, sill: false, ajar: false };
// its ridge runs downhill to the left
const settle = (u, o, y) => Math.max(0, Math.min(1.2, (y - 32.95) / (RIDGE - 32.95))) * (-0.16 + (0.33 * u) / L);

function house(m) {
  const f = front(), fine = m.level > 1;
  sunk(m, f, settle, () => gabledBlock(m, f, { u0: 0, u1: L, ridge: [MID, RIDGE], front: { o: 0, eave: [0.14, 32.97] }, back: { o: BACK, eave: [BACK - 0.1, 32.67] }, foot: FOOT, cover: of('slate', 0x5d5f58), slates: { ...SLATES, grown: streaks }, crest: of('concrete', 0x6f6e60), over: [0.04, 0.05], barge: { look: DARK, high: 0.07 }, fascia: WHITE, spout: WHITE, seed: 5,
    walls: { front: cream({ holes: [STAIR] }), back: { look: CREAM }, left: cream(), right: cream({ holes: [{ ...GABLE, u0: GABLE.u0, u1: GABLE.u1 }] }) } }));
  // the red-brown foot of its walls, standing a finger's breadth out
  const { g, s } = outward(f, L, 1), foot = (k, a, b) => m.wall(k, { u0: Math.min(a, b), u1: Math.max(a, b), o: 0.014, y0: FOOT, top: [[Math.min(a, b), PLINTH], [Math.max(a, b), PLINTH]], look: CLAY }); foot(f, 0, L + 0.014); foot(g, 0.014 * s, -2.42 * s); if (fine) { m.flat(f, [[0, 0, PLINTH], [L, 0, PLINTH], [L, 0.014, PLINTH], [0, 0.014, PLINTH]], [0, 0, 1], CLAY); m.flat(g, [[0, 0, PLINTH], [-2.42 * s, 0, PLINTH], [-2.42 * s, 0.014, PLINTH], [0, 0.014, PLINTH]], [0, 0, 1], CLAY); }
  const light = { paint: WHITE }; slatedBow(m, f, { a: 0.66, b: 2.78, floors: [[29.45, 30.66], [31.5, 32.7]], light, sill: SILL, seed: 3 }); slatedBow(m, f, { a: 6.34, b: 8.4, floors: [[29.42, 30.66], [31.48, 32.72]], light, sill: SILL, seed: 8 });
  if (m.level > 0.5) m.box(f, 5.22, 6.02, -0.05, 0.1, 31.5, 31.6, SILL, { under: true });
}
const PORCH = { u: 4.02, half: 0.9, out: 0.55 };
function porch(m) { // a gable of render with thick stone slates, the door deep in it
  const f = front(), { u, half, out } = PORCH, a = u - half, b = u + half, fine = m.level > 1, top = 31.5, eave = 30.78, y = (d) => top - ((top - eave) * d) / (half + 0.06), door = { u0: 3.58, u1: 4.32, y0: 29.06, y1: 30.74, style: null, deep: 0.24, sill: false };
  laidWall(m, f, { u0: a, u1: b, o: out, y0: FOOT, top: [[a - 0.06, y(half) - 0.02], [u, top + 0.05], [b + 0.06, y(half) - 0.02]].map(([v, h]) => [Math.max(a, Math.min(b, v)), h]) }, cream({ stain: { much: 0.2 }, holes: [door] })); m.wall(f, { u0: a, u1: b, o: out + 0.012, y0: FOOT, top: [[a, PLINTH], [b, PLINTH]], look: CLAY, holes: [{ ...door, y1: PLINTH + 0.001, deep: 0.02 }] });
  for (const [e, way] of [[a, -1], [b, 1]]) { const { g, s } = outward(f, e, way), p = Math.min(0, s * out), q = Math.max(0, s * out); m.wall(g, { u0: p, u1: q, y0: FOOT, top: [[p, y(half)], [q, y(half)]], look: CREAM }); m.wall(g, { u0: p, u1: q, o: 0.012, y0: FOOT, top: [[p, PLINTH], [q, PLINTH]], look: CLAY }); }
  // the door: a tall light of two by two panes over a plain white panel, its letter plate and lever
  const o = out - 0.24; if (!fine) m.flat(f, [[door.u0, o + 0.01, door.y0], [door.u1, o + 0.01, door.y0], [door.u1, o + 0.01, door.y1], [door.u0, o + 0.01, door.y1]], [0, 1, 0], WHITE);
  else { m.box(f, door.u0, door.u1, o - 0.04, o, door.y0, door.y1, WHITE); for (const e of [door.u0, door.u1 - 0.06]) m.box(f, e, e + 0.06, o, o + 0.04, door.y0, door.y1, WHITE); m.box(f, door.u0, door.u1, o, o + 0.04, door.y1 - 0.06, door.y1, WHITE, { under: true }); m.window(f, o + 0.004, { u0: door.u0 + 0.12, u1: door.u1 - 0.1, y0: 29.78, y1: 30.62, style: { split: [], grid: [2, 2] }, make: 'casement', paint: WHITE, frame: 0.05, ajar: false });
    m.box(f, 3.84, 4.1, o, o + 0.014, 29.66, 29.72, gloss(0xa9aba8, 'grey'), { under: true }); wire(m, f, [[door.u0 + 0.1, o + 0.05, 29.86], [door.u0 + 0.22, o + 0.05, 29.86]], gloss(0xb5b6b2, 'grey'), 0.012); m.box(f, door.u0 + 0.08, door.u0 + 0.12, o, o + 0.02, 29.72, 29.94, gloss(0xb5b6b2, 'grey'), { under: true }); m.box(f, 3.4, 3.47, out, out + 0.07, 30.2, 30.3, gloss(0xd9d6cc), { under: true });
    m.box(f, 4.42, 4.78, out, out + 0.025, 30.12, 30.38, of('ashlar', 0xb39c94), { under: true }); m.box(f, 3.4, 4.5, out, out + 0.42, 28.55, 29.02, of('concrete', 0x9a9284), { under: true }); }
  const back = f.across(u, 0, 1), { s } = outward(f, u, 1), stone = { slate: [0x6b6559, 0x5f594e, 0x777062, 0x666055], growth: [0x94907c, 0xa5a08a, 0x827d6a, 0x8b8a70], wide: 0.34, gauge: 0.15, thick: 0.035, vary: 0.26 };
  for (const k of [1, -1]) { const E = [u + k * (half + 0.1), eave - 0.03], q = back, p0 = Math.min(0, s * (out - 0.004)), p1 = Math.max(0, s * (out - 0.004)), way = Math.sign(q.at(0, 1, 0)[0] * f.t[0] + q.at(0, 1, 0)[2] * f.t[1] - q.at(0, 0, 0)[0] * f.t[0] - q.at(0, 0, 0)[2] * f.t[1]); slatePitch(m, q, { u0: p0, u1: p1, top: [0, top + 0.07], foot: [way * (E[0] - u), E[1]], kind: stone, grown: lichen({ ridge: 0.3, all: 0.2, seed: 21 + k }), seed: 30 + k, trough: false, high: 0.05, fascia: DARK }); if (fine) for (let i = 0; i < 2; i++) m.box(f, u + (k > 0 ? 0 : -0.13), u + (k > 0 ? 0.13 : 0), i * 0.31, i * 0.31 + 0.3, top + 0.05, top + 0.1, of('concrete', 0x77745f), { under: true }); }
}
function pipes(m) { // the rain from both eaves goes round the corner, down the gable and into the carport's gutter; cables slung over the walls
  const f = front(), q = L + 0.05; bentPipe(m, f, [[q, 0.16, 32.84], [q, -0.18, 32.8], [q, -0.2, 32.7], [q, -0.2, 31.62]], WHITE, 0.042); bentPipe(m, f, [[q + 0.02, -0.14, 31.63], [q + 0.02, -2.42, 30.95]], WHITE, 0.05);
  bentPipe(m, f, [[q, -0.82, 30.35], [q, -2.45, 30.37]], WHITE, 0.045); bentPipe(m, f, [[q, -0.92, 30.33], [q, -0.92, 28.58]], gloss(0xe6dfc9), 0.042); if (m.level > 2) for (const y of [29.1, 30.2]) m.box(f, L, L + 0.1, -0.985, -0.855, y, y + 0.05, gloss(0xe6dfc9), { under: true });
  bentPipe(m, f, [[-9.55, 0.06, 31.55], [-9.55, 0.06, 29.5]], WHITE, 0.04);
  const c = 0.012; wire(m, f, [[8.38, c, 32.55], [8.55, c, 32.68], [9.1, c, 32.7], [9.5, c, 32.45], [9.85, c, 32.1], [L + c, c, 31.72], [L + c, -0.4, 31.3], [L + c, -0.9, 30.95], [L + c, -1.6, 30.85], [L + c, -2.3, 30.75]], CABLE, 0.006); wire(m, f, [[L + 0.06, -3.36, 34.12], [L + 0.07, -3.58, 34.12], [L + 0.08, -3.82, 33.98], [L + 0.08, -3.96, 33.76], [L + 0.07, -3.98, 33.54], [L + 0.05, -3.88, 33.46], [L + 0.04, -3.68, 33.56], [L + 0.03, -3.48, 33.78], [L + 0.03, -3.36, 34.02]], gloss(0x26272a, 'black'), 0.016);
}
function stacks(m) {
  const f = front(), old = of('render', 0xd6ccb5), red = of('concrete', 0x935039), brown = of('concrete', 0x7b4a38);
  for (const [a, b, p, q, y, s, look, high] of [[9.62, L + 0.1, -2.98, -1.76, 34.94, 1, red, 0.4], [-0.1, 0.5, -3.0, -1.86, 34.7, -1, brown, 0.44]]) { // the upper half of each stands out over the gable with a drip under it; its top slopes in to two short pots bedded in cement
    batteredStack(m, f, [a + (s < 0 ? 0.11 : 0), b - (s > 0 ? 0.11 : 0), p, q], y - 1.44, [a, b, p, q], y - 0.12, { look: CREAM, rise: 0.16, inn: 0.13, growth: 0x77736a }); m.box(f, s > 0 ? b - 0.02 : a - 0.04, s > 0 ? b + 0.04 : a + 0.02, p - 0.03, q - 0.01, y - 0.49, y - 0.13, old, { under: true, back: true });
    for (const o of [q - 0.33, q - 0.88]) { plainPot(m, f, (a + b) / 2 - 0.02, o, y + 0.06, { high, look }); if (m.level > 2) m.mesh.lathe({ x: xz(f, (a + b) / 2 - 0.02, o)[0], z: xz(f, (a + b) / 2 - 0.02, o)[1], sides: 12, rings: [[0.24, y], [0.17, y + 0.09], [0.12, y + 0.14]], ...old }); } }
  // the chimney behind, drawing in as it rises, rust down it from the mast of the old aerials; the dish
  batteredStack(m, f, [8.4, 9.95, -9.0, -7.62], 30.9, [8.62, 9.4, -8.52, -7.98], 33.92, { look: of('render', 0xd9cfb8), growth: 0x8b8470 }); louvredPot(m, f, 9.08, -8.25, 34.1, { high: 0.72, look: of('render', 0xcbb995), cap: of('render', 0xa89a80) });
  if (m.level < 2) return; const e = 9.5; bentPipe(m, f, [[e, -7.9, 32.9], [e, -7.9, 35.75]], RUST, 0.02); wire(m, f, [[8.7, -7.94, 33.7], [e + 0.02, -7.9, 33.72], [9.5, -8.5, 33.7]], RUST, 0.01); boomAerial(m, f, [8.45, -7.9, 34.72], [10.1, -7.7, 34.78], 11, 0.5, gloss(0x777a7a, 'grey')); wire(m, f, [[9.3, -8.0, 34.95], [9.75, -7.85, 35.25]], gloss(0x3a3b3c, 'black'), 0.02);
  if (m.level > 2) for (const [u, a, b, w] of [[9.4, 31.6, 33.7, 0.03], [9.33, 32.2, 33.5, 0.02], [9.46, 31.5, 32.9, 0.022]]) for (let y = a; y < b; y += 0.12) { const t = (x) => (x - 30.9) / 3.02, o = (x) => -7.62 - 0.36 * t(x) + 0.006, d = (x) => 0.03 * Math.sin(x * 9 + u * 7); m.flat(f, [[u + d(y) - w, o(y), y], [u + d(y) + w, o(y), y], [u + d(y + 0.12) + w, o(y + 0.12), y + 0.12], [u + d(y + 0.12) - w, o(y + 0.12), y + 0.12]], [0, 1, 0], of('render', 0xcfa56c)); }
  dishAt(m, f.at(9.9, -8.0, 32.44), [0.6, 0.3, 0.75], gloss(0x2c3034, 'grey')); wire(m, f, [[9.55, -8.1, 32.4], [9.95, -8.06, 32.42]], gloss(0x2f3133, 'black'), 0.02); bentPipe(m, f, [[9.42, -7.5, 32.05], [9.42, -7.5, 30.9]], gloss(0xd9d3c0), 0.055);
}
// A flat or nearly flat roof of felt on plain walls: R [u0, u1, o0, o1], the felt's height at its left front, right front, right back and left back corners.
function low(m, [u0, u1, o0, o1], [a, b, c, d], { walls = ['front', 'right', 'back', 'left'], foot = FOOT, look = CREAM, edge = WHITE, holes = [], top = FELT, lip = 0.12 } = {}) {
  const f = front(), P = { front: [u0, o0, u1, o0, a, b, [0, 1]], right: [u1, o0, u1, o1, b, c, [1, 0]], back: [u1, o1, u0, o1, c, d, [0, -1]], left: [u0, o1, u0, o0, d, a, [-1, 0]] };
  m.flat(f, [[u0, o0, a], [u1, o0, b], [u1, o1, c], [u0, o1, d]], [0, 0, 1], { ...top, whole: true });
  for (const [n, [p, q, r, s, h, k, out]] of Object.entries(P)) { const A = f.at(p, q, 0), B = f.at(r, s, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), l = Math.hypot(r - p, s - q); if (walls.includes(n)) laidWall(m, g, { u0: 0, u1: l, y0: foot, top: [[0, h], [l, k]] }, { look, ...(n === 'front' && { stain: {} }), holes: n === 'front' ? holes.map((w) => ({ ...w, u0: w.u0 - u0, u1: w.u1 - u0 })) : [] }); const e = 0.05; m.flat(f, [[p + out[0] * e, q + out[1] * e, h - 0.2], [r + out[0] * e, s + out[1] * e, k - 0.2], [r + out[0] * e, s + out[1] * e, k + 0.02], [p + out[0] * e, q + out[1] * e, h + 0.02]], [...out, 0], { ...edge, whole: true }); m.flat(f, [[p, q, h], [r, s, k], [r + out[0] * e, s + out[1] * e, k + 0.02], [p + out[0] * e, q + out[1] * e, h + 0.02]], [0, 0, 1], { ...top, whole: true }); }
}
const PALE_WALL = of('render', 0x99968b), WOOD = of('boards', 0x4e463e);
function carport(m) { // open to the road; within, the gable's foot is rough and whitewashed
  const f = front(), fine = m.level > 1, a = L, b = 17.2, oa = -2.31, ob = -2.31, back = -8.0, y0 = 31.0, y1 = 31.16, line = (u) => oa + ((ob - oa) * (u - a)) / (b - a); const A = f.at(a, oa, 0), B = f.at(b, ob, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), l = Math.hypot(b - a, ob - oa);
  m.flat(f, [[a, oa, y0], [b, ob, y0], [b, back, y1], [a, back, y1]], [0, 0, 1], { ...FELT, whole: true }); m.flat(f, [[a, oa, y0 - 0.2], [b, ob, y0 - 0.2], [b, back, y1 - 0.2], [a, back, y1 - 0.2]], [0, 0, -1], { ...WOOD, whole: true });
  eaveBoards(m, g, 0, l, 0.1, y0 - 0.03, { deep: 0.2, look: gloss(0xe7e3d6), spout: WHITE }); if (fine) for (let u = 0, i = 0; u < l; u += 0.34, i++) m.box(g, u + 0.005, Math.min(l, u + 0.335), -0.32, 0.12, y0 - 0.02, y0 + 0.035 + 0.008 * (i % 3), of('slate', [0x3b3d3f, 0x454749, 0x333537][i % 3]), { under: true });
  m.wall(f.back(0, 0), { u0: -b, u1: -a, o: -back, y0: FOOT, top: [[-b, y1], [-a, y1]], look: PALE_WALL }); m.wall(f, { u0: a, u1: b, o: back + 0.15, y0: FOOT, top: [[a, y1 - 0.15], [b, y1 - 0.15]], look: PALE_WALL });
  for (const [u, way] of [[b, 1], [b - 0.2, -1]]) { const { g: q, s } = outward(f, u, way), p = [s * ob, s * back].sort((x, y) => x - y); m.wall(q, { u0: p[0], u1: p[1], y0: FOOT, top: [[p[0], y0 - 0.02], [p[1], y0 - 0.02]], look: PALE_WALL }); } m.box(f, b - 0.2, b, ob - 0.05, ob, FOOT, y0 - 0.1, PALE_WALL);
  m.box(f, a + 0.0, a + 0.03, back, -2.5, FOOT, 30.9, of('render', 0x918e83)); // the whitewash
  // its concrete floor, and the apron before the gable that runs down to the road
  const con = of('concrete', 0x9b9284), pad = (ring) => { m.flat(f, ring, [0, 0, 1], con); for (let i = 1; i < ring.length; i++) { const [p, q, r] = ring[i - 1], [s, t, v] = ring[i]; m.flat(f, [[p, q, r - 0.3], [s, t, v - 0.3], [s, t, v], [p, q, r]], [t - q || 0.01, p - s || 0.01, 0].map((e) => -e), con); } }; if (m.level > 0.5) { pad([[b - 0.2, -7.85, 28.72], [a, -7.85, 28.72], [a, -2.0, 28.66], [12.3, -1.9, 28.6], [b - 0.2, -1.9, 28.55]]); pad([[a, -2.0, 28.7], [a, -0.05, 28.64], [10.9, 0.35, 28.6], [11.9, 0.1, 28.56], [12.1, -1.2, 28.58], [11.0, -1.75, 28.64]]); }
  const red = of('concrete', 0x59302b), blue = of('concrete', 0x2b2f3a), pale = of('concrete', 0xb5a9a0), post = [a + 0.03, a + 0.2, -2.62, -2.44]; m.box(f, ...post, FOOT, y0 - 0.2, red); m.box(f, b - 0.4, b - 0.24, ob - 0.3, ob - 0.14, FOOT, y0 - 0.2, red, { back: true });
  if (!fine) return; // the paint coming off: blue at its head under the red, bare pale wood between
  const q = outward(f, post[1], 1), face = (x, y, w, h, look, k) => m.flat(f, [[post[0] + x, post[3] + 0.003 + k * 0.001, y], [post[0] + x + w, post[3] + 0.003 + k * 0.001, y + 0.02], [post[0] + x + w * 0.8, post[3] + 0.003 + k * 0.001, y + h], [post[0] + x + w * 0.1, post[3] + 0.003 + k * 0.001, y + h * 0.9]], [0, 1, 0], look); m.flat(f, [[post[0] + 0.03, post[3] + 0.003, 30.55], [post[1], post[3] + 0.003, 29.75], [post[1], post[3] + 0.003, 30.86], [post[0], post[3] + 0.003, 30.86]], [0, 1, 0], blue); m.box(q.g, ...[q.s * post[2], q.s * post[3]].sort((x, y) => x - y), 0, 0.004, 29.9, 30.86, blue);
  for (let i = 0; i < 26; i++) { const r = (k) => { const v = Math.sin(i * 12.9 + k * 78.2) * 43758.5; return v - Math.floor(v); }; face(0.1 * r(1), 28.6 + 2.0 * r(2), 0.02 + 0.045 * r(3), 0.05 + 0.2 * r(4), r(5) < 0.25 ? blue : pale, i % 7); }
  for (const [u, o, w, d, h] of [[10.5, -2.52, 0.3, 0.32, 0.25], [10.48, -3.0, 0.3, 0.56, 0.24]]) m.box(turnedAt(f, u, o, 0.08), -w / 2, w / 2, -d / 2, d / 2, 28.4, 28.52 + h, of('concrete', 0x8e8b80), { back: true });
  bicycle(m, turnedAt(f, 10.62, -4.0, -1.5708), 0, 0, 28.55, { way: -1, low: true, paint: PAINTS.white, turn: 0.15 });
}
function behind(m) {
  low(m, [2.7, 9.05, -3.0, -7.55], [34.16, 34.14, 33.75, 33.85], { walls: ['right', 'back', 'left'], edge: of('concrete', 0x8c8a82) }); low(m, [1.0, 5.2, -7.5, -8.75], [32.35, 32.4, 31.6, 31.6], { walls: ['right', 'back', 'left'] });
  // the range across the back with a dark ridge, whose crown shows over the carport, and the long low one beyond it
  const f = front(), dark = { slate: [0x3c3e41, 0x45474a, 0x35373a, 0x4b4c4d], growth: [0x6a6a60, 0x77766a, 0x5d5e58, 0x6f6e62], wide: 0.3, gauge: 0.22, vary: 0.14 };
  gabledBlock(m, f, { u0: 5.4, u1: 14.2, ridge: [-10.1, 32.28], front: { o: -8.1, eave: [-8.0, 31.35] }, back: { o: -12.0, eave: [-12.12, 31.25] }, foot: FOOT, cover: of('slate', 0x45474a), slates: { ...dark, grown: lichen({ ridge: 0.2, all: 0.06, seed: 14 }) }, crest: of('slate', 0x2f3134), over: [0.06, 0.06], fascia: WHITE, spout: WHITE, seed: 71, walls: { front: { look: CREAM }, back: { look: CREAM }, left: { look: CREAM }, right: { look: CREAM } } });
  low(m, [15.2, 21.0, -7.9, -21.4], [30.95, 32.15, 32.1, 30.7], { top: of('concrete', 0x6c6e6b) });
}
const W1 = { u0: -3.45, u1: -1.93, y0: 30.28, y1: 31.17 }, W0 = { u0: -7.05, u1: -5.68, y0: 30.45, y1: 31.17 };
function wing(m) { // one storey, its roof a single slope that rises to the back
  const two = { style: { split: [0.42] }, make: 'casement', paint: WHITE, frame: 0.055, deep: 0.1, sill: false, ajar: false }; low(m, [-9.6, 0, 0, -7.6], [31.68, 31.68, 32.45, 32.4], { walls: ['front', 'back', 'left'], holes: [{ ...W0, ...two }, { ...W1, ...two }], lip: 0.3 });
  const f = front(), fine = m.level > 1; eaveBoards(m, f, -9.68, 0, 0.1, 31.72, { deep: 0.33, look: WHITE, spout: WHITE }); if (m.level > 0.5) for (const w of [W0, W1]) m.box(f, w.u0 - 0.07, w.u1 + 0.07, -0.03, 0.08, w.y0 - 0.07, w.y0, WHITE, { under: true });
  if (fine) bentPipe(m, f, [[-3.52, 0.1, 31.3], [-3.52, 0.1, 31.24]], WHITE, 0.03);
}
const TILES = { far: 0x6b5f4d, tones: [0x6e6351, 0x675c4b, 0x766a56, 0x75664a, 0x7f6b45, 0x655b4c], wide: 0.34, gauge: 0.36 };
function barnEnd(m) { // dwellings in an old barn: the cream gable to the road, brown tiles gold with lichen at the near end, a low stone part before it
  const f = barn(), N = 18.3, mid = -2.6, half = 2.6, y = 36.33, eave = 34.77, panel = gloss(0xe9ebea), W = glass(0.85, 1.95, 33.62, 34.58, { style: { split: [0.5] }, deep: 0.05 }), stone = { stone: { ...OLD_RUBBLE, tones: hexes([0x79746a, 0x6d685f, 0x857f73, 0x8f897b, 0x655f55]) }, look: OLD_RUBBLE.look };
  for (const k of [1, -1]) { tileSlope(m, f, { left: () => -0.12, right: () => N, top: [mid, y], foot: [mid + k * (half + 0.16), eave - 0.08], kind: TILES, seed: 41 + k }); eaveBoards(m, f, -0.1, N, mid + k * (half + 0.14), eave - 0.06, { deep: 0.15, way: k }); } if (m.level > 0.5) m.mesh.bar(f.at(-0.12, mid, y + 0.02), f.at(N, mid, y + 0.02), 0.1, of('concrete', 0x94703c), m.level > 2 ? 8 : 4);
  m.wall(f, { u0: 0, u1: N, y0: 29, top: [[0, eave], [N, eave]], look: CREAM, holes: [W] }); m.wall(f.back(0, 0), { u0: -N, u1: 0, o: 2 * half, y0: 29, top: [[-N, eave], [0, eave]], look: CREAM }); if (m.level > 1) { for (const [a, b, c, d] of [[0, 0.85, 33.0, eave - 0.15], [1.95, 3.2, 33.0, eave - 0.15], [0.85, 1.95, 33.0, 33.62], [0.85, 1.95, 34.58, eave - 0.15]]) m.box(f, a, b, 0, 0.02, c, d, panel); bentPipe(m, f, [[0.06, 0.08, eave - 0.1], [0.06, 0.08, 29.5]], WHITE, 0.04); }
  for (const [u, way] of [[0, -1], [N, 1]]) { const { g, s } = outward(f, u, way), a = s * 0, b = s * -2 * half, M = s * mid; m.wall(g, { u0: Math.min(a, b), u1: Math.max(a, b), y0: 29, top: [[Math.min(a, b), eave], [M, y - 0.06], [Math.max(a, b), eave]], look: CREAM }); for (const e of [s * 0.16, b - s * 0.16]) m.flat(g, [[M, 0.13, y + 0.02], [e, 0.13, eave - 0.06], [e, 0.13, eave - 0.27], [M, 0.13, y - 0.19]], [0, 1, 0], WHITE); }
  steelFlue(m, f, 0.35, mid + 0.25, y, y + 0.82, 0.075);
  // the low part towards the road: big squared blocks, a dark roof
  const a = -4.1, b = 0, p = -0.4, q = -5.55, t = (o) => 32.05 + ((p - o) / (p - q)) * 0.2; laidWall(m, f, { u0: a, u1: b, o: p, y0: 29, top: [[a, 32.1], [b, 32.1]] }, stone, 1, 3); const { g, s } = outward(f, a, -1); laidWall(m, g, { u0: Math.min(s * p, s * q), u1: Math.max(s * p, s * q), y0: 29, top: [[Math.min(s * p, s * q), 32.1], [(s * (p + q)) / 2, 33.15], [Math.max(s * p, s * q), 32.1]] }, stone, s, 4); laidWall(m, f.back(0, 0), { u0: -b, u1: -a, o: -q, y0: 29, top: [[-b, 32.1], [-a, 32.1]] }, stone, -1, 5);
  for (const k of [1, -1]) slatePitch(m, f, { u0: a - 0.05, u1: b, top: [(p + q) / 2, 33.3], foot: [k > 0 ? p + 0.12 : q - 0.12, t(p)], kind: { slate: [0x4b4942, 0x545149, 0x42413c, 0x5c584e], growth: [0x7c7862, 0x8a856c, 0x6b6858, 0x77735f], wide: 0.3, gauge: 0.22 }, seed: 51 + k, trough: false, fascia: DARK });
  // beyond the long roof, one storey
  gabledBlock(m, f, { u0: N, u1: 29.3, ridge: [-2.2, 32.95], front: { o: 1, eave: [1.15, 32.05] }, back: { o: -5.5, eave: [-5.65, 32.0] }, foot: 29.4, cover: of('slate', 0x5b554a), over: [0, 0.05], fascia: WHITE, spout: WHITE, seed: 81, walls: { front: { look: CREAM }, back: { look: CREAM }, right: { look: CREAM } } });
}
// What grows and stands along its foot
const GLOSSY = [0x2f4a22, 0x3b5a2a, 0x263d1c, 0x4a6b33].map((h) => of('render', h)), CROP = [0x7f8a4a, 0x8f9450, 0x6b763c, 0x9a8a52].map((h) => of('render', h)), PINK = [0xc23a7c, 0xd0508c, 0xb02e6c, 0x9a4a5a].map((h) => of('render', h));
function garden(m) {
  const f = front(), fine = m.level > 1, at = (u, o, y) => [...xz(f, u, o), y]; grow(m, 'normandycottage');
  leafMound(m, at(-4.55, 0.42, ground(-4.5) - 0.1), 1.0, 1.55, { looks: GLOSSY, many: 2600, size: 0.06, core: 0.94, seed: 4 }); leafMound(m, at(-2.35, 0.5, ground(-2.3) - 0.08), 0.78, 1.0, { looks: [0x4f6a30, 0x5f7a3a, 0x6d7c3e, 0x7a5a3a].map((h) => of('render', h)), flower: PINK, flowers: 0.07, petal: 0.085, many: 2400, size: 0.06, core: 0.92, seed: 7 });
  forkedPalm(m, f, { at: [9.35, -13.2], foot: 28.9, fork: [9.3, -13.2, 32.1], r: 0.11, heads: [[8.6, -13.1, 32.85, 1.0], [9.3, -13.4, 33.15, 1.1], [9.95, -12.9, 32.95, 1.05], [9.1, -12.7, 32.7, 0.95]] });
  hewnTrough(m, f, 5.42, 0.36, 28.72, { l: 1.42, w: 0.56, h: 0.72, hex: 0x77736a, spots: 0xa9a89d, seed: 3 }); leafMound(m, at(5.55, 0.36, 29.38), 0.66, 0.5, { looks: CROP, many: 5200, size: 0.05, core: 0.93, seed: 5 }); leafMound(m, at(5.0, 0.34, 29.38), 0.36, 0.26, { looks: CROP, many: 5200, size: 0.05, core: 0.93, seed: 6 });
  if (!fine) return; const slab = (a, b, o, y, n) => m.box(f, a, b, 0, o, y - 0.3, y, of('concrete', [0x9d978a, 0x928c80, 0xa59f91][n % 3]), { under: true }); for (const [i, [a, b, o]] of [[-1.9, -1.0, 0.72], [-0.98, 0.2, 0.86], [0.22, 1.5, 0.95], [1.52, 2.6, 1.02], [2.62, 3.1, 1.02]].entries()) slab(a, b, o, ground((a + b) / 2) + 0.07, i);
  clayTrough(m, f, 0.62, 0.5, ground(0.6) + 0.02, { l: 0.85, w: 0.4, h: 0.4, turn: 0.15, hex: 0x664436 }); leafMound(m, at(0.62, 0.5, ground(0.6) + 0.36), 0.36, 0.3, { looks: CROP, many: 2200, size: 0.04, core: 0.85, seed: 9 });
  for (const [u, o, k, r, n] of [[-1.55, 0.42, 0.62, 0.16, 1], [-0.65, 0.35, 0.85, 0.24, 2], [1.75, 0.58, 0.55, 0.13, 3], [2.25, 0.62, 0.5, 0.11, 4]]) { const y = ground(u) + 0.02; flowerpot(m, f, u, o, y, k); leafMound(m, at(u, o, y + 0.42 * k), r, r * 0.95, { looks: n % 2 ? [0x5d7a38, 0x6f8a42, 0x4b672e].map((h) => of('render', h)) : CROP, many: 2400, size: 0.04, core: 0.8, seed: n + 20 }); }
  hewnTrough(m, f, 9.72, 0.38, 28.5, { l: 0.66, w: 0.36, h: 0.36, wall: 0.06, hex: 0x6e6356, spots: 0x8a8272, seed: 8 }); leafMound(m, at(9.72, 0.38, 28.82), 0.3, 0.24, { looks: [0x7c8448, 0x6a743c, 0x8b8a4a].map((h) => of('render', h)), flower: [0xe0a020, 0xd88a1c].map((h) => of('render', h)), flowers: 0.05, petal: 0.045, many: 2600, size: 0.032, core: 0.88, seed: 11 });
  for (const [i, [u, o, s]] of [[3.9, 0.95, 0.85], [4.55, 0.98, 0.95], [5.25, 0.95, 1.0], [5.95, 0.9, 1.0], [6.65, 0.85, 1.0], [7.3, 0.8, 0.95], [7.95, 0.72, 0.9], [8.5, 0.62, 0.7]].entries()) osteospermums(m, f, u, o, ground(u) - 0.1, s, 7 + i * 17, 0.06, 1.7, true);
}
export const NORMANDY_COTTAGE = { 1313000256: built(house, porch, pipes, stacks, carport, behind, garden), 1313000255: built(wing), 717751233: built(barnEnd) };
