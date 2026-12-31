// Old farm buildings at Middle Town, St Martin's.
//
// The disused barn by the campsite path (P1077). Camera and barn were solved together from the photograph, with the laser survey's walls and ridge as a guide: the eaves, door, ridge and the
// broken end of the roof are within about 0.1 m of the picture. North of the roof the walls stand open, with plants inside. Judged: the far (east) side, the inside, how deep the ground lies under
// the bracken, the wall across inside. u runs from the north end to the south, o out to the west, towards the camera; heights are above mean sea level.
import { plant } from '../garden.js';
import { PAINTS, ashlar, block, chance, corrugated, gutter, pipe, ridge, rolltiles, timber } from '../kit.js';
import { LAYER } from '../textures.js';
import { COVERS, Frame, lin } from '../parts.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) });
const DARK = of('concrete', 0x1c1a18), BLACK = PAINTS.black;

// Rank grass and weeds along the foot of a wall: [from, to, how many, how high].
const weeds = (m, f, rows, o, y) => { const out = []; rows.forEach(([a, b, n, high], j) => { for (let i = 0; i < n; i++) { const c = (k) => chance(i * 3.7 + j * 17.1 + k * 5.3), [x, , z] = f.at(a + (b - a) * c(1), o + 0.12 + 0.55 * c(2) ** 1.5, 0); if (m.level > 2 || i % 4 === 0) out.push([c(3) < 0.86 ? 'tuft' : 'leafy', x, z, y - 0.08, high * (0.7 + 0.6 * c(4)) * (c(3) < 0.86 ? 1 : 0.8), c(5) * 6.28, 0]); } }); plant(m.mesh, out, m.level > 2 ? 3 : 1, true); };

// Patches of lichen, each a flat ragged ring a hair off the wall: n of them between u0 and u1, y0 and y1, out of the `holes`.
function lichens(m, f, { u0, u1, o, y0, y1, n, size = [0.015, 0.11], tones, seed = 1, holes = [] }) {
  if (m.level < 3) return;
  for (let i = 0; i < n; i++) {
    const c = (k) => chance(i * 5.17 + k * 1.31 + seed), r = size[0] + (size[1] - size[0]) * c(1) ** 3, u = u0 + r + (u1 - u0 - 2 * r) * c(2), y = y0 + r + (y1 - y0 - 2 * r) * c(3) ** 0.8, sides = 7; if (holes.some((h) => u > h.u0 - r && u < h.u1 + r && y > h.y0 - r && y < h.y1 + r)) continue;
    m.flat(f, Array.from({ length: sides }, (_, k) => { const a = (k / sides) * 6.2832, q = r * (0.75 + 0.35 * c(k + 5)); return [u + Math.cos(a) * q, o + 0.03 + i * 2e-6, y + Math.sin(a) * q]; }), [0, 1, 0], tones[Math.floor(c(4) * tones.length)]);
  }
}

const RED = [0x744b3c, 0x684336, 0x7d5240, 0x704839, 0x604135].map(lin), WHITISH = { color: lin(0xc4b8b2), much: 0.42 };
const OLD = { wall: of('rubble', 0x7f7f7c), face: [0x64645f, 0x6c6b65, 0x5b5c59, 0x74726b, 0x67655c].map(lin), render: of('concrete', 0x605f5a), stone: [0x9b9384, 0x8a8272, 0xaaa294, 0x7b7466, 0xb0a896].map(lin), mortar: of('concrete', 0x6a6458), cement: of('concrete', 0x75726c), spots: [0x7c7c76, 0x86857e, 0x747470, 0x8f8e87, 0x75705f, 0x54544f, 0x4f4f4a].map((c) => of('concrete', c)), ridge: of('concrete', 0x77767a) };
// A wall of rough stone under what is left of its old render: grey stones that hardly part from the mortar.
const weathered = (m, f, wall, seed) => { if (m.level < 3) m.wall(f, { ...wall, look: OLD.wall }); else ashlar(m, f, wall, { tones: OLD.face, look: OLD.wall, mortar: OLD.render, high: [0.14, 0.3], long: [0.2, 0.6], rag: 0.06, split: 0.35, joint: 0.014, swell: 0.018, vary: 0.2, seed }); };
const rubble = (m, f, wall, more) => { if (m.level < 3) m.wall(f, { ...wall, look: more.look }); else ashlar(m, f, wall, more); };
function disused(m) {
  const f = new Frame(2048.9, -6007.4, 1.2, 11.0), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, L = 11.0, W = -0.14, E = -4.7, MID = -2.46, TOP = 8.39, EAVE = 6.98, FOOT = 3.9, FLOOR = 4.5, T = 0.45, N = 0.0, OPEN = 5.0, k = (TOP - EAVE) / (W - MID), slope = (o) => TOP - k * Math.abs(o - MID);
  // the side to the campsite, its door, a stone out under the eaves
  const door = { u0: 7.6, u1: 8.42, y0: FLOOR, y1: 6.84, style: null, sill: false, deep: T }, gap = { u0: 8.93, u1: 9.13, y0: 6.72, y1: 6.86, style: null, sill: false, deep: 0.25 }, head = [[N, 6.93], [1.3, 6.95], [3.0, 6.9], [3.9, 6.97], [4.6, 6.86], [5.2, 6.97], [7.4, 6.93], [L, 6.99]];
  weathered(m, f, { u0: N, u1: L, o: W, y0: FOOT, top: head, holes: fine ? [door, gap] : [door] }, 11);
  lichens(m, f, { u0: N, u1: L, o: W, y0: 4.9, y1: 6.86, n: 700, tones: OLD.spots, holes: [door, gap] });
  // the far side and the two ends, the south one rendered up its slopes
  const g = f.back(0, 0), e = (u) => -u; m.wall(g, { u0: e(L), u1: e(N), o: -E, y0: FOOT, top: [[e(L), slope(E) - 0.05], [e(OPEN), slope(E) - 0.05], [e(OPEN - 0.3), 6.7], [e(N), 6.85]], look: OLD.wall });
  const s = f.across(L, 0, 1); { const a = -W, b = -E, c = -MID; weathered(m, s, { u0: a, u1: b, y0: FOOT, top: [[a, EAVE], [c, TOP + 0.02], [b, slope(E)]] }, 12); lichens(m, s, { u0: a, u1: b, o: 0, y0: 5, y1: 6.9, n: 250, tones: OLD.spots, seed: 9 });
    for (const [p, q] of [[W + 0.06, MID], [E - 0.06, MID]]) { const y = (o) => slope(o) + 0.015; m.flat(f, [[L - 0.15, p, y(p)], [L + 0.02, p, y(p)], [L + 0.02, q, y(q)], [L - 0.15, q, y(q)]], [0, Math.sign(p - q), 1], OLD.cement); m.flat(f, [[L + 0.02, p, y(p)], [L + 0.02, q, y(q)], [L + 0.02, q, y(q) - 0.14], [L + 0.02, p, y(p) - 0.14]], [1, 0, 0], OLD.cement); m.flat(f, [[L - 0.15, p, y(p)], [L + 0.02, p, y(p)], [L + 0.02, p, y(p) - 0.12], [L - 0.15, p, y(p) - 0.12]], [0, Math.sign(p - q), 0], OLD.cement); } }
  const stones = { tones: OLD.stone, look: of('rubble', 0xa79f90), mortar: OLD.mortar, high: [0.1, 0.22], long: [0.16, 0.46], rag: 0.035, split: 0.3, joint: 0.012, swell: 0.02, vary: 0.3 };
  const SHADE = { tones: stones.tones.map((t) => t.map((v) => v * 0.12)), mortar: of('concrete', 0x1d1b18), look: of('rubble', 0x4a463e) };
  const n = f.across(N, 0, -1); m.wall(n, { u0: E, u1: W, y0: FOOT, top: [[E, 6.8], [MID, 8.42], [W, 6.93]], look: OLD.wall }); // its u runs out with o
  const inner = f.across(N + T, 0, 1); rubble(m, inner, { u0: -W, u1: -E, y0: FLOOR - 0.2, top: [[-W, 6.93], [-MID - 0.5, 8.28], [-MID + 0.1, 8.42], [-MID + 0.4, 8.2], [-E, 6.8]] }, { ...stones, seed: 5 });
  // the tops of the open walls, their inner faces, the floor: from afar too, for half of it has no roof to hide them
  {
    for (const [p, q, y] of [[W, MID, 6.93], [E, MID, 6.8]]) m.flat(f, [[N, p, y], [N + T, p, y], [N + T, q, 8.42], [N, q, 8.42]], [0, Math.sign(p - q), 1], OLD.cement);
    m.flat(f, [[N + T, W, 6.93], [OPEN + 2.2, W, 6.93], [OPEN + 2.2, W - T, 6.93], [N + T, W - T, 6.93]], [0, 0, 1], OLD.cement); m.flat(f, [[N + T, E, 6.78], [OPEN + 0.4, E, 6.78], [OPEN + 0.4, E + T, 6.78], [N + T, E + T, 6.78]], [0, 0, 1], OLD.cement);
    const w0 = f.back(0, W - T), e0 = f; rubble(m, w0, { u0: e(L - T), u1: e(N + T), y0: FLOOR - 0.2, top: [[e(L - T), 6.93], [e(N + T), 6.93]], holes: [{ ...door, u0: e(door.u1), u1: e(door.u0) }] }, { ...stones, seed: 7 }); for (const [a, b, dim] of [[N + T, OPEN, 1], [OPEN, L - T, 0.3]]) rubble(m, e0, { u0: a, u1: b, o: E + T, y0: FLOOR - 0.2, top: [[a, 6.78], [b, 6.78]] }, dim < 1 ? { ...stones, ...SHADE, seed: 8 } : { ...stones, seed: 8 }); // dark under the roof
    m.flat(f, [[N, W, FLOOR], [L, W, FLOOR], [L, E, FLOOR], [N, E, FLOOR]], [0, 0, 1], of('concrete', 0x4a4335)); const back = f.across(L - T, 0, -1); m.wall(back, { u0: E, u1: W, y0: FLOOR, top: [[E, slope(E) - 0.1], [MID, TOP - 0.1], [W, EAVE - 0.1]], look: SHADE.look });
  }
  for (const [u, way, look] of [[OPEN + 0.35, 1, { ...stones, ...SHADE }], [OPEN, -1, stones]]) { const c = f.across(u, 0, way), y = 6.9; rubble(m, c, way > 0 ? { u0: -W + T, u1: -E - T, y0: FLOOR, top: [[-W + T, y], [-E - T, y]] } : { u0: E + T, u1: W - T, y0: FLOOR, top: [[E + T, y], [W - T, y]] }, { ...look, seed: 14 }); } // a wall across, where the roof begins: judged, for the doorway is dark in the photograph
  m.flat(f, [[OPEN, E + T, 6.9], [OPEN + 0.35, E + T, 6.9], [OPEN + 0.35, W - T, 6.9], [OPEN, W - T, 6.9]], [0, 0, 1], OLD.cement);
  // the tiles that are left: from the ridge the edge runs back down to the eave, where the lowest row begins only over the door
  const starts = [7.12, 5.55, 5.2, 5.25, 5.3, 5.35, 5.4], A = 3.2, B = L - 0.12, far = { ...COVERS.pantile, color: lin(0x9a6d5e) }, slopes = (o, y, more) => rolltiles(m, f, { u0: A, u1: B, mid: MID, ridge: TOP, o, y, wide: 0.335, courses: 7, tones: RED, lichen: WHITISH, far, ...more });
  slopes(W + 0.16, slope(W + 0.16), { from: (j) => starts[j], skip: (j, i) => j === 5 && i === 16, seed: 3 }); slopes(E - 0.14, slope(E - 0.14), { from: (j) => 5.3 + 0.1 * (j % 3), seed: 21 });
  if (some) for (const o of [W + 0.1, E - 0.1]) m.flat(f, [[5.4, MID, TOP - 0.05], [B, MID, TOP - 0.05], [B, o, slope(o) - 0.05], [o > MID ? 7.1 : 5.4, o, slope(o) - 0.05]], [0, 0, -1], DARK);
  if (fine) {
    ridge(m, f, 7.9, L - 0.05, MID, TOP + 0.1, k, OLD.ridge, { long: 0.98, r: 0.12 });
    // the slipped tiles along the broken edge, the wall plate and rafters that show there, the bleached beam
    const wood = timber(f, 0xb4aa98), grey = timber(f, 0x8c8272, 'o'); const beam = (a, b, w, look) => { m.mesh.bar(f.at(...a), f.at(...b), w, look, 4); };
    beam([4.12, -0.55, 7.12], [5.15, -1.95, 8.0], 0.085, wood); beam([5.15, -1.95, 8.0], [5.45, MID, 8.28], 0.085, timber(f, 0x3d352c, 'o')); beam([5.6, W - 0.12, 6.98], [7.3, W - 0.12, 6.98], 0.05, wood); for (let u = 5.5; u < 7.3; u += 0.42) beam([u, W - 0.05, slope(W) - 0.06], [u, MID, TOP - 0.1], 0.035, grey);
    for (const [u, o, y, r, tip] of [[3.45, -0.24, 6.99, 0.35, 0.1], [3.95, -0.3, 7.03, 0.15, 0.2], [4.3, -0.28, 7.0, -0.2, 0.22], [4.75, -0.34, 7.05, 0.1, 0.3], [5.25, -0.2, 7.0, 0.5, 0.16], [6.1, -0.02, 6.98, 0.45, 0.12], [2.2, -3.9, 7.1, 0.2, 0.3]]) { const c = f.at(u, o, 0), h = new Frame(c[0], c[2], f.t[0] * Math.cos(r) - f.n[0] * Math.sin(r), f.t[1] * Math.cos(r) - f.n[1] * Math.sin(r)); rolltiles(m, h, { u0: -0.17, u1: 0.17, mid: -0.2, ridge: y + tip, o: 0.2, y, wide: 0.33, courses: 1, tones: RED, lichen: WHITISH, far, seed: u * 9 }); }
    // the door's frame, and what is left of the lintel
    const jamb = timber(f, 0x3f3c36, 'y'); block(m, f, door.u0 - 0.02, door.u0 + 0.09, W - 0.16, W + 0.015, FLOOR, door.y1, jamb); block(m, f, door.u1 - 0.03, door.u1 + 0.03, W - 0.14, W + 0.012, FLOOR, door.y1, timber(f, 0x8a8478, 'y')); block(m, f, door.u0 - 0.14, door.u1 + 0.1, W - 0.2, W + 0.03, door.y1, door.y1 + 0.1, timber(f, 0x5d5a52));
  }
  // what grows in the open half, the dead creeper on the wall, dry grass on the gable
  if (fine) {
    const at = (kind, u, o, y, size, t = u * 3 + o) => { const [x, , z] = f.at(u, o, 0); return [kind, x, z, y, size, t % 6.28, 0]; }; plant(m.mesh, [at('bush', 2.5, -2.7, 5.2, 2.3), at('bush', 3.6, -3.4, 4.8, 2.0), at('leafy', 1.5, -3.3, FLOOR, 1.7), at('leafy', 3.3, -1.5, FLOOR, 1.6), at('leafy', 1.4, -1.3, FLOOR, 1.5), at('tuft', 0.25, -2.5, 8.36, 0.42), at('tuft', 0.22, -1.7, 7.9, 0.35), at('tuft', 0.24, -3.2, 7.85, 0.36), at('tuft', 1.4, -0.36, 6.86, 0.3), at('tuft', 2.6, -0.4, 6.86, 0.34)], near ? 3 : 1, true);
    if (near) for (let i = 0; i < 34; i++) { const c = (q) => chance(i * 2.9 + q * 7.3), u = 3.9 + 1.5 * c(1), y0 = 4.7 + 0.5 * c(2), y1 = y0 + 0.5 + 1.3 * c(3), u1 = u + (c(4) - 0.5) * 1.1; m.mesh.bar(f.at(u, W + 0.04, y0), f.at(u1, W + 0.05 + 0.1 * c(5), y1), 0.006 + 0.006 * c(6), of('concrete', [0x4e4132, 0x5a4a38, 0x43382c][i % 3]), 4); for (let q = 0; q < 5; q++) { const t = 0.35 + 0.65 * c(q + 9), p = f.at(u + (u1 - u) * t, W + 0.07, y0 + (y1 - y0) * t), a = c(q + 20) * 6.28, r = 0.035 + 0.03 * c(q + 30); m.mesh.poly([p, [p[0] + Math.cos(a) * r, p[1] + r * 0.6, p[2] + Math.sin(a) * r], [p[0], p[1] + r * 1.7, p[2] + 0.01]], of('concrete', [0x5e4b36, 0x6b573f][q % 2])); } }
  }
}

// The red-tiled stone barn above the lane (P752 its south gable, P291 the roof and its cowls, P755 and P852 the long slope behind and the flue). Walls and roof are the laser survey's, to about 0.2 m: the roof
// stands a hand higher over the north half, and runs down behind almost to the ground over the south half. Judged: the west side, which bushes hide in every photograph (no openings are drawn there), the north
// end, the window's right half, the low walls behind. u runs north from the south gable, o out to the east, away from the lane.
const TAN = { tones: [0x948872, 0xa3967e, 0x857a68, 0x9b9486, 0x8a857c, 0xaca08a, 0xcdc6b8].map(lin), look: of('rubble', 0xb5a88f), mortar: of('concrete', 0x7a6e58), high: [0.11, 0.26], long: [0.2, 0.62], rag: 0.055, split: 0.35, joint: 0.013, swell: 0.03, vary: 0.3 };
const BROWN = [0x764e3c, 0x6b4635, 0x805542, 0x714a38, 0x866049].map(lin), FRAME = { ...PAINTS.grey, color: lin(0x34363b) }, BLUE = of('sheet', 0x7fa6bd), PALE = of('render', 0xb9b5a9);
function redBarn(m) {
  const f = new Frame(2094.4, -6168.1, 0.7, -13.2), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, L = 13.0, W = 0.42, MID = 2.92, K = 0.665, STEP = 7.55, FOOT = 11.7, TOP = 17.62, UP = 17.9, far = { ...COVERS.pantile, color: lin(0x8b6350) };
  const y = (o, top = TOP) => top - K * Math.abs(o - MID), E = 8.45, E2 = 5.45;
  // the south gable, long rough stones and a dark window high up; its u runs east to west, so o is minus u
  const s = f.across(0, 0, -1), win = { u0: 2.55, u1: 3.55, y0: 15.42, y1: 16.32, style: 'pair', make: 'casement', paint: FRAME, frame: 0.07, deep: 0.12, sill: false };
  rubble(m, s, { u0: W, u1: E, y0: FOOT, top: [[W, y(W)], [MID, TOP], [E, y(E)]], holes: [win] }, { ...TAN, seed: 31 }); if (fine) { block(m, s, win.u0 - 0.04, win.u1 + 0.04, -0.1, 0.05, win.y0 - 0.06, win.y0, FRAME); block(m, s, win.u0 - 0.2, win.u1 + 0.2, -0.1, 0.015, win.y1, win.y1 + 0.16, of('concrete', 0x9b8f7b)); }
  // the west side, the north gable, the low walls behind
  const g = f.back(0, 0), e = (u) => -u; rubble(m, g, { u0: e(L), u1: 0, o: -W, y0: FOOT, top: [[e(L), y(W, UP)], [e(STEP), y(W, UP)], [e(STEP), y(W)], [0, y(W)]] }, { ...TAN, swell: 0, seed: 32 });
  const n = f.across(L, 0, 1); rubble(m, n, { u0: -E2, u1: -W, y0: FOOT + 0.4, top: [[-E2, y(E2, UP)], [-MID, UP], [-W, y(W, UP)]] }, { ...TAN, swell: 0, seed: 33 });
  rubble(m, f, { u0: 0, u1: 8.95, o: E, y0: 13.2, top: [[0, y(E) - 0.02], [8.95, y(E) - 0.02]] }, { ...TAN, swell: 0, seed: 34 }); rubble(m, f, { u0: 8.95, u1: L, o: E2, y0: 13.2, top: [[8.95, y(E2, UP)], [L, y(E2, UP)]] }, { ...TAN, swell: 0, seed: 35 });
  const k = f.across(8.95, 0, 1); m.wall(k, { u0: -E, u1: -E2, y0: 13.2, top: [[-E, y(E)], [-E2, y(E2) + 0.1]], look: TAN.look }); const st = f.across(STEP, 0, -1); m.flat(st, [[W - 0.15, 0.01, y(W - 0.15) - 0.05], [MID, 0.01, TOP - 0.05], [MID, 0.01, UP], [W - 0.15, 0.01, y(W - 0.15, UP)]], [0, 1, 0], OLD.cement); m.flat(st, [[E2, 0.01, y(E2) - 0.05], [MID, 0.01, TOP - 0.05], [MID, 0.01, UP], [E2, 0.01, y(E2, UP)]], [0, 1, 0], OLD.cement);
  // the roof: four slopes of double Roman tiles, a verge of tile on edge, a pale mortared one at the step
  const slope = (u0, u1, o, top, seed) => { rolltiles(m, f, { u0, u1, mid: MID, ridge: top, o, y: y(o, top), wide: 0.335, tones: BROWN, far, seed }); if (some) m.flat(f, [[u0, MID, top - 0.05], [u1, MID, top - 0.05], [u1, o, y(o, top) - 0.05], [u0, o, y(o, top) - 0.05]], [0, 0, -1], DARK); };
  slope(-0.06, STEP, W - 0.2, TOP, 41); slope(-0.06, STEP, E2, TOP, 42); lower(); slope(STEP, L + 0.06, W - 0.2, UP, 44); slope(STEP, L + 0.06, E2 + 0.18, UP, 45);
  function lower() { const o1 = E + 0.15; rolltiles(m, f, { u0: -0.06, u1: 8.98, mid: E2, ridge: y(E2), o: o1, y: y(o1), wide: 0.335, tones: BROWN, far, seed: 43 }); }
  if (some) { for (const [u, top, o2, way] of [[-0.06, TOP, E + 0.15, -1], [L + 0.06, UP, E2 + 0.18, 1]]) for (const o of [W - 0.2, o2]) m.flat(f, [[u, MID, top + 0.04], [u, o, y(o, top) + 0.04], [u, o, y(o, top) - 0.13], [u, MID, top - 0.13]], [way, 0, 0], of('concrete', 0x714a3b)); }
  if (fine) {
    for (const [a, b, top] of [[-0.06, STEP, TOP], [STEP + 0.12, L + 0.06, UP]]) ridge(m, f, a, b, MID, top + 0.11, K, of('concrete', 0x6b4839), { long: 0.42, r: 0.12 });
    for (const o of [W - 0.2, E2 + 0.18]) m.flat(f, [[STEP - 0.03, MID, UP + 0.05], [STEP + 0.13, MID, UP + 0.05], [STEP + 0.13, o, y(o, UP) + 0.05], [STEP - 0.03, o, y(o, UP) + 0.05]], [0, Math.sign(o - MID), 1], of('concrete', 0xb3a893)); // the pale mortar at the step (P291)
    const h = f.back(0, 0), black = PAINTS.black; for (const [a, b, top] of [[e(L), e(STEP), UP], [e(STEP), 0, TOP]]) gutter(m, h, a, b, -(W - 0.22), y(W - 0.2, top) - 0.01, black); pipe(m, h, e(0.12), -W, 12.3, y(W) - 0.12, black, -(W - 0.26));
    // two vent cowls by the ridge, the flue with its collar where the roof steps up
    const lathe = (u, o, rings, look) => { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, rings, sides: near ? 14 : 7, ...look }); }, metal = { ...PAINTS.grey, color: lin(0x55565a) };
    for (const u of [4.1, 5.3]) lathe(u, MID + 0.3, [[0.075, TOP - 0.25], [0.075, TOP + 0.02], [0.115, TOP + 0.03], [0.115, TOP + 0.13], [0.06, TOP + 0.17]], metal);
    const base = y(4.35); lathe(7.2, 4.35, [[0.2, base - 0.1], [0.19, base + 0.07], [0.125, base + 0.2], [0.125, base + 0.3], [0.095, base + 0.31], [0.095, base + 1.28], [0.12, base + 1.29], [0.12, base + 1.4], [0.17, base + 1.42], [0.17, base + 1.46], [0.02, base + 1.56]], metal);
  }
  // the lean-to of blue corrugated sheet at the back of the north half
  const lean = { u0: 8.98, u1: 12.7, o0: E2 + 0.02, y0: 15.35, o1: 8.6, y1: 14.75 }; corrugated(m, f, lean, BLUE, { seed: 5 }); m.wall(f, { u0: 9.05, u1: 12.6, o: 8.4, y0: 13.4, top: [[9.05, 14.74], [12.6, 14.74]], look: PALE }); const ln = f.across(12.6, 0, 1); m.wall(ln, { u0: -8.4, u1: -E2, y0: 13.4, top: [[-8.4, 14.74], [-E2, 15.3]], look: PALE });
}

// The metal-roofed sheds across the track from the glasshouse (P714, P755; both cameras solved together with the front, which came out within 0.1 m of the laser survey's roof). From the north: a low stub of
// wall under a scrap of sheet, a pair of boarded doors, a narrow door set back between stone, then a taller part with a blue-grey door between posts. Judged: everything south of the blue door's first
// leaf (a second leaf, a bay of stone with a boarded door), the back, which is dug into the bank. u runs south along the front, o out to the track.
const GREY = { tones: [0x877d6d, 0x918672, 0x81776a, 0x988e7c, 0x7c7467, 0x8f7f66].map(lin), look: of('rubble', 0xa79c88), mortar: of('concrete', 0x8c8474), high: [0.18, 0.4], long: [0.22, 0.6], rag: 0.075, split: 0.3, joint: 0.01, swell: 0.012, vary: 0.13 };
function sheds(m) {
  const f = new Frame(2107.0, -6156.2, 3.2, 12.7), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, O = -0.2, B = -5.9, FOOT = 12.5, G = 12.95, A = 5.95, C = 13.95, D = 17.2, L = 21.4, PLATE = 15.02, TIN = of('sheet', 0x9aa0a1), OLDTIN = of('sheet', 0x8b8d8a), wood = (k, w = 'y') => timber(f, [0x8c8782, 0x989289, 0x827d79, 0xa09a93][k % 4], w, k * 0.37), beam = timber(f, 0x5b5248), steel = { ...PAINTS.grey, color: lin(0x8f9698) }, iron = { ...PAINTS.black, color: lin(0x55534f) };
  // the low part: stone with two openings
  const pair = { u0: 6.2, u1: 9.8, y0: G, y1: PLATE - 0.02, style: null, sill: false, deep: 0.12 }, slot = { u0: 10.36, u1: 11.14, y0: G, y1: PLATE - 0.02, style: null, sill: false, deep: 0.16 };
  rubble(m, f, { u0: A, u1: C, o: O, y0: FOOT, top: [[A, PLATE], [C, PLATE]], holes: [pair, slot] }, { ...GREY, seed: 51 });
  // boards of uneven width with dark joints, on a dark back
  const boards = (u0, u1, o, y0, y1, seed, cols = wood) => { m.flat(f, [[u0, o - 0.03, y0], [u1, o - 0.03, y0], [u1, o - 0.03, y1], [u0, o - 0.03, y1]], [0, 1, 0], fine ? { ...DARK, whole: true } : { ...of('boards', 0x857f75), whole: true }); if (!fine) return; for (let u = u0 + 0.01, i = 0; u < u1 - 0.03; i++) { const w = Math.min(0.17 + 0.17 * chance(i * 3.3 + seed), u1 - u), z = u1 - u - w < 0.08 ? u1 : u + w; block(m, f, u, z - 0.012, o - 0.03, o + 0.012 * chance(i + seed), y0 + 0.05 * chance(i * 7 + seed), y1, cols(i + seed), { c: 0.004 }); u = z; } };
  boards(pair.u0, 8.0, O - 0.06, G, pair.y1, 1); boards(8.0, pair.u1, O - 0.06, G, pair.y1, 6); boards(slot.u0 + 0.08, slot.u1, O - 0.13, G, slot.y1, 11);
  if (some) block(m, f, slot.u0 - 0.02, slot.u0 + 0.09, O - 0.16, O + 0.01, G, slot.y1, timber(f, 0x6b645b, 'y'));
  if (fine) {
    for (const [a, b] of [[6.22, 6.62], [7.55, 7.97], [8.03, 8.45], [9.38, 9.78]]) block(m, f, a, b, O - 0.05, O - 0.035, 14.7, 14.755, steel); // the hinges' straps near the top
    if (near) for (const [u, y] of [[6.75, 13.72], [8.75, 13.62]]) m.mesh.bar(f.at(u, O - 0.045, y), f.at(u + 0.05, O - 0.03, y - 0.04), 0.012, iron, 6); if (near) m.mesh.bar(f.at(12.45, O - 0.02, 14.35), f.at(12.45, O + 0.07, 14.37), 0.012, iron, 6);
    block(m, f, A - 0.02, C, O - 0.12, O + 0.05, PLATE, PLATE + 0.17, beam); // the plate under the roof
    gutter(m, f, A - 0.25, C - 0.02, O + 0.14, PLATE + 0.13, steel); pipe(m, f, 13.72, O, 12.95, PLATE + 0.08, steel, O + 0.2);
  } else if (some) m.flat(f, [[A, O + 0.02, PLATE], [C, O + 0.02, PLATE], [C, O + 0.02, PLATE + 0.17], [A, O + 0.02, PLATE + 0.17]], [0, 1, 0], beam);
  corrugated(m, f, { u0: A - 0.2, u1: C, o0: B, y0: 15.6, o1: O + 0.17, y1: 15.24 }, TIN, { seed: 2 });
  // the taller part: posts, wide boards over a blue-grey door
  const post = (u, y1 = 15.55) => block(m, f, u - 0.11, u + 0.11, O - 0.2, O + 0.04, FOOT + 0.3, y1, timber(f, 0x6b6154, 'y', u)), BLUEGREY = of('render', 0x8799a3), HEAD = 15.32; if (some) for (const u of [C + 0.12, 15.72, D - 0.1]) post(u);
  m.wall(f, { u0: C, u1: D, o: O - 0.1, y0: FOOT, top: [[C, 15.6], [D, 15.6]], look: BLUEGREY }); if (some) { for (const [a, b] of [[C + 0.25, 15.6], [15.84, D - 0.22]]) { const c = (a + b) / 2; for (const [p, q] of [[a, c - 0.004], [c + 0.004, b]]) block(m, f, p, q, O - 0.1, O - 0.06, G - 0.02, HEAD, BLUEGREY); } for (let i = 0; i < 2; i++) block(m, f, C - 0.12, D + 0.05, O + 0.02, O + 0.06 + i * 0.012, HEAD + 0.03 + i * 0.2, HEAD + 0.225 + i * 0.2, timber(f, 0x6f6a61, 'u', i * 0.4)); }
  corrugated(m, f, { u0: C - 0.15, u1: D + 0.1, o0: B, y0: 15.62, o1: O + 0.25, y1: 15.79 }, OLDTIN, { seed: 7 }); const c0 = f.across(C, 0, -1); m.flat(c0, [[B, 0, 15.2], [O, 0, 15.2], [O, 0, 15.76], [B, 0, 15.6]], [0, 1, 0], of('boards', 0x6f6a61));
  // the last bay
  const last = { u0: 18.6, u1: 19.6, y0: G, y1: 14.9, style: null, sill: false, deep: 0.15 }; rubble(m, f, { u0: D, u1: L, o: O - 0.15, y0: FOOT, top: [[D, 15.2], [L, 15.2]], holes: [last] }, { ...GREY, seed: 55 }); boards(last.u0, last.u1, O - 0.25, G, last.y1, 17); if (fine) block(m, f, D, L, O - 0.25, O - 0.1, 15.2, 15.34, beam); corrugated(m, f, { u0: D, u1: L + 0.15, o0: B, y0: 15.6, o1: O + 0.05, y1: 15.38 }, TIN, { seed: 9 });
  // ends and back, the bank against them
  for (const [u, way, p] of [[A, -1, 15.2], [L, 1, 15.3]]) { const h = f.across(u, 0, way), t = way > 0 ? [[-O, p], [-B, 15.55]] : [[B, 15.55], [O, p]]; m.wall(h, { u0: t[0][0], u1: t[1][0], y0: FOOT, top: t, look: GREY.look }); } const b = f.back(0, 0); m.wall(b, { u0: -L, u1: -A, o: -B, y0: 13.6, top: [[-L, 15.58], [-A, 15.58]], look: GREY.look });
  // the stub of wall at the north end, with its scrap of roof
  rubble(m, f, { u0: 4.45, u1: A, o: O - 0.02, y0: FOOT, top: [[4.45, 14.12], [A, 14.2]] }, { ...GREY, seed: 57 }); const h = f.across(4.45, 0, -1); m.wall(h, { u0: -1.5, u1: O, y0: FOOT, top: [[-1.5, 14.35], [O, 14.12]], look: GREY.look }); corrugated(m, f, { u0: 4.25, u1: A, o0: -1.6, y0: 14.48, o1: O + 0.12, y1: 14.26 }, OLDTIN, { seed: 12 });
  // the cut-off pole on the bank behind, a scrap of blue rope on it; weeds along the foot
  if (some) { m.mesh.bar(f.at(2.35, -2.75, 14.2), f.at(2.2, -2.72, 18.15), 0.115, timber(f, 0x8a8a66, 'y'), near ? 10 : 5); m.mesh.bar(f.at(2.2, -2.72, 18.14), f.at(2.2, -2.72, 18.16), 0.114, of('concrete', 0x9a9078), near ? 10 : 5); if (near) for (let i = 0; i < 3; i++) m.mesh.bar(f.at(2.1, -2.6, 17.25 - i * 0.05), f.at(2.4, -2.58, 17.2 - i * 0.07), 0.012, of('render', 0x3b6fa8), 5); }
  if (fine) weeds(m, f, [[4.3, 7.4, 26, 0.55], [7.4, 10.2, 22, 0.5], [10.2, 13.6, 34, 0.75], [17.4, 21.2, 26, 0.5]], O, 12.95);
}

export const MIDDLE_TOWN = {
  233562820: (mesh, level, b, Maker) => disused(new Maker(mesh, level)),
  233562815: (mesh, level, b, Maker) => redBarn(new Maker(mesh, level)),
  233767346: (mesh, level, b, Maker) => sheds(new Maker(mesh, level)),
  233562821: { edit: (b) => ({ ...b, wall: 'timber' }) }, // the long shed on the bank behind them: grey boards (P714), not render
};
