// St Agnes Church: one tall room of granite under a slate roof, a tower at its west end, early 19th century.
// Read from P1091 (south and west), P353 and P1668 (the tower from the west); solved together, photographs and laser survey, with the shared tools (photo-tools/house): within about 1 pixel.
// In a frame of its own: u along the south wall from the west corner, o out from it to the south, heights over mean sea.
// Judged: the north side (three windows as on the south, the list entry's "three-bay"), the round windows of the tower's north and east faces, the east window's size and lights (the list
// entry gives its round head), the porch's east wall, and all that stands inside. Its landmarks.js row has the shape seen from far off.
import { PAINTS, HALL, archHoles, block, chance, gutter, pipe, ridge, timber } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { plant } from '../garden.js';
import { GRANITE, granite, lichen, slated } from '../recipes.js';
import own from './own.gen.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, like = 'white') => ({ ...PAINTS[like], color: lin(hex) });
const L = 13.38, W = 10.618, MID = -W / 2, EAVE = 12.647, TOP = 16.403, FALL = (TOP - EAVE) / -MID, LOW = 7.3, roof = (o) => TOP - FALL * Math.abs(o - MID), OVER = 0.23, VERGE = 0.1;
const T = { w: -2.632, s: -3.969, n: -7.212, ledge: 14.942, W: -2.515, E: 0.682, S: -4.09, N: -6.991, eave: 18.318, tip: 20.784, over: 0.368 };
const GOLD = of('concrete', 0x9a7c3c), LEAD = of('render', 0x8d8f8c), SLATE = of('concrete', 0x55544f), DARK = of('render', 0x14130f), OAK = 0x7e6a4b, IRON = PAINTS.black, DRESSED = of('concrete', 0x968c7c);
// The stones: warm on the side the sun has, darker and rust-stained to the west, where the weather comes from.
const SUNNY = { high: [0.17, 0.34], long: [0.22, 0.72], rag: 0.04, joint: 0.009, split: 0.45, vary: 0.3, swell: 0.022, look: of('coursed', 0x9b9382), mortar: of('concrete', 0x998e79), tones: [0x827c6d, 0x75726a, 0x8d8472, 0x887b65, 0x7a756b, 0x918a7b, 0x7e7567, 0x878176, 0x7b7972, 0x857862].map(lin) };
const WEST = { ...SUNNY, look: of('coursed', 0x6d695b), mortar: of('concrete', 0x5f5a4b), tones: [0x635f52, 0x6d6858, 0x57554c, 0x746c59, 0x666257, 0x6f6145, 0x5d5c57, 0x6b6350, 0x504f49, 0x625f55, 0x58574f, 0x706a5e].map(lin) };

const OLD = { wide: 0.29, gauge: 0.205, slate: [0x57575a, 0x606063, 0x4f4f52, 0x696764, 0x5b5a59], growth: [0x80703f, 0x8b7842, 0x75683f, 0x968147] };
const glassy = (u0, y0, w, h, seed = HALL) => ({ layer: LAYER.render, color: lin(0xffffff), open: 7, seed, face: [w, h], uv: null, of: [u0, y0] });
function pane(m, g, u0, u1, y0, y1, o, tint) { // one light's glass; tint: leaded glass that is dark blue from outside
  const pts = [[u0, o, y0], [u1, o, y0], [u1, o, y1], [u0, o, y1]]; if (tint) { m.flat(g, pts, [0, 1, 0], gloss(0x141a2b, 'black')); return; }
  m.flat(g, pts, [0, 1, 0], { ...glassy(u0, y0, u1 - u0, y1 - y0), uv: (p) => [(p[0] - g.x) * g.t[0] + (p[2] - g.z) * g.t[1] - u0, p[1] - y0] });
}
// The head of a pointed light in an oak frame: solid oak over two arcs that meet at `h`, springing `rise` below.
function pointed(m, g, a, b, h, top, rise, front, back, look) {
  const n = m.level > 2 ? 7 : 3, w = b - a, c = (a + b) / 2, half = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [a + (w / 2) * t, h - rise * (1 - Math.sin((t * Math.PI) / 2) ** 0.8)]; }), line = [...half, ...half.slice(0, -1).reverse().map(([u, y]) => [2 * c - u, y])];
  for (let i = 1; i < line.length; i++) { const [p, y] = line[i - 1], [q, z] = line[i]; m.flat(g, [[p, front, y], [q, front, z], [q, front, top], [p, front, top]], [0, 1, 0], look); m.flat(g, [[p, back, y], [q, back, z], [q, front, z], [p, front, y]], [c - (p + q) / 2, 0, -1], look);
    if (m.level > 2) m.flat(g, [[p, front + 0.018, y], [q, front + 0.018, z], [q + (q > c ? 0.01 : -0.01), front + 0.018, z + 0.045], [p + (p > c ? 0.01 : -0.01), front + 0.018, y + 0.045]], [0, 1, 0], { ...look, color: look.color.map((v) => Math.min(255, v * 1.35)) }); }
}
// Three pointed lights in oak, the middle one the tallest, upright mouldings over the outer two, on a sill of slate (P1091).
function lancets(m, g, { u0, u1, y0, y1, blue }) {
  const f = -0.13, b = -0.22, oak = timber(g, OAK, 'y', u0), flat = timber(g, 0x74624a, 'u', u0), w = u1 - u0, p = 0.075, a = u0 + w * 0.3, c = u0 + w * 0.68, side = y1 - 0.33, B = (...r) => m.box(g, ...r, oak);
  B(u0, u0 + p, b, f, y0, y1); B(u1 - p, u1, b, f, y0, y1); B(a - p / 2, a + p / 2, b, f + 0.03, y0, y1); B(c - p / 2, c + p / 2, b, f + 0.03, y0, y1); m.box(g, u0, u1, b, f + 0.03, y0, y0 + 0.07, flat); m.box(g, u0, u1, b, f + 0.01, y1 - 0.05, y1, flat, { under: true });
  for (const [s, e, h, rise] of [[u0 + p, a - p / 2, side, 0.36], [a + p / 2, c - p / 2, y1 - 0.05, 0.52], [c + p / 2, u1 - p, side, 0.36]]) {
    pane(m, g, s, e, y0 + 0.05, h, b + 0.02, blue); pointed(m, g, s, e, h, y1 - 0.05, rise, f - 0.02, b + 0.02, oak);
    if (m.level > 2 && h === side) for (let i = 1; i < 4; i++) { const u = s + ((e - s) * i) / 4; block(m, g, u - 0.012, u + 0.012, f - 0.02, f + 0.012, side + 0.05, y1 - 0.05, oak); }
    if (m.level > 2 && blue) { // its lead lines, long curling ones: only their run is judged
      const lead = gloss(0x7e8898); for (let k = 0; k < 7; k++) { let q = null; for (let i = 0; i <= 14; i++) { const y = y0 + 0.1 + ((h - rise - y0 - 0.1) * i) / 14, u = s + (e - s) * (0.5 + 0.46 * Math.sin(k * 1.7 + i * (0.35 + 0.13 * k) + s)); if (q) m.flat(g, [[q[0] - 0.006, b + 0.024, q[1]], [q[0] + 0.006, b + 0.024, q[1]], [u + 0.006, b + 0.024, y], [u - 0.006, b + 0.024, y]], [0, 1, 0], lead); q = [u, y]; } }
      for (const t of [0.3, 0.62]) m.box(g, s, e, b + 0.02, b + 0.035, y0 + (h - y0) * t, y0 + (h - y0) * t + 0.014, lead);
    }
  }
  m.box(g, u0 - 0.08, u1 + 0.07, -0.22, 0.09, y0 - 0.13, y0, SLATE, { under: true });
}
// A round window in brick, `r` its hole, with sloping boards in a pale ring (P1091, P353).
const RINGS = [[0.22, 1], [0.42, 0.939], [0.55, 0.755], [0.64, 0.511]];
const roundHoles = (c, y, r = 0.64) => { const k = r / 0.64, bare = { style: null, sill: false, deep: 0.02 }, out = []; let from = 0; for (const [t, w] of RINGS) { for (const s of from ? [1, -1] : [1]) out.push({ u0: c - w * r, u1: c + w * r, y0: y + (s > 0 ? (from ? from : -t) : -t) * k, y1: y + (s > 0 ? t : -from) * k, ...bare }); from = t; } return out; };
function belfry(m, g, c, y, seed, r = 0.64) {
  const near = m.level > 2, n = m.level > 1 ? (near ? 52 : 14) : 10, at = (i, R, o) => { const t = (i / n) * 2 * Math.PI; return [c + R * Math.cos(t), o, y + R * Math.sin(t)]; }, ring = (R) => Array.from({ length: n }, (_, i) => at(i, R, 0.02)), BRICK = [0x6a4d42, 0x5d443a, 0x71584b, 0x62483c, 0x553f36, 0x786757];
  if (m.level < 2) { m.flat(g, ring(r + 0.11), [0, 1, 0], of('render', BRICK[0])); m.flat(g, ring(r - 0.02).map(([a, , b]) => [a, 0.04, b]), [0, 1, 0], of('render', 0x4a4a46)); return; }
  for (let i = 0; i < n; i++) {
    const a = i + 0.06, b = i + 0.94, k = of('render', BRICK[Math.floor(chance(i * 3.1 + seed) * 6)]), o = 0.016 + 0.01 * chance(i + seed), t = [Math.cos(((i + 0.5) / n) * 2 * Math.PI), Math.sin(((i + 0.5) / n) * 2 * Math.PI)], K = of('render', BRICK[Math.floor(chance(i * 7.7 + seed) * 6)]);
    m.flat(g, [at(i, r, 0.008), at(i + 1, r, 0.008), at(i + 1, r + 0.12, 0.008), at(i, r + 0.12, 0.008)], [0, 1, 0], of('concrete', 0x7a6c5a));
    m.flat(g, [at(a, r, o), at(b, r, o), at(b, r + 0.112, o), at(a, r + 0.112, o)], [0, 1, 0], k); for (const [p, q, l] of [[o, -0.1, k], [-0.112, -0.21, K], [-0.222, -0.34, k]]) m.flat(g, [at(a, r, p), at(b, r, p), at(b, r, q), at(a, r, q)], [-t[0], 0, -t[1]], l); m.flat(g, [at(i, r + 0.004, 0), at(i + 1, r + 0.004, 0), at(i + 1, r + 0.004, -0.5), at(i, r + 0.004, -0.5)], [-t[0], 0, -t[1]], of('concrete', 0x7a6c5a));
    const PALE = gloss(0x7d7c73); m.flat(g, [at(i, r - 0.12, -0.3), at(i + 1, r - 0.12, -0.3), at(i + 1, r, -0.3), at(i, r, -0.3)], [0, 1, 0], PALE); m.flat(g, [at(i, r - 0.12, -0.3), at(i + 1, r - 0.12, -0.3), at(i + 1, r - 0.12, -0.42), at(i, r - 0.12, -0.42)], [-t[0], 0, -t[1]], PALE);
  }
  m.flat(g, ring(r).map(([a, , b]) => [a, -0.46, b]), [0, 1, 0], DARK); const R = r - 0.12, look = timber(g, 0x86837a, 'u', seed);
  for (let i = 0; i < 5; i++) { const h = y - R + (2 * R * (i + 0.2)) / 5, d = Math.sqrt(Math.max(0, R * R - (h + 0.05 - y) ** 2)); if (d < 0.1) continue; m.flat(g, [[c - d, -0.31, h], [c + d, -0.31, h], [c + d, -0.43, h + 0.13], [c - d, -0.43, h + 0.13]], [0, 1, 1], look); m.flat(g, [[c - d, -0.31, h - 0.022], [c + d, -0.31, h - 0.022], [c + d, -0.31, h], [c - d, -0.31, h]], [0, 1, 0], look); }
}
// A ring of cut stones over a round-headed opening, and the round of its reveal.
function voussoirs(m, g, { c, r, spring, deep, n = 11, wide = 0.27, seed, tones }) {
  const fine = m.level > 2 ? 3 : 1, at = (t, R, o) => [c + R * Math.cos(t), o, spring + R * Math.sin(t)];
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * i) / n, b = (Math.PI * (i + 1)) / n, tone = tones[Math.floor(chance(i * 2.3 + seed) * tones.length)], look = { layer: LAYER.concrete, color: tone.map((v) => v * (0.9 + 0.2 * chance(i + seed))) }, e = 0.006, R = r + wide * (0.85 + 0.25 * chance(i * 5 + seed));
    for (let k = 0; k < fine; k++) { const p = a + e + ((b - a - 2 * e) * k) / fine, q = a + e + ((b - a - 2 * e) * (k + 1)) / fine, o = 0.032; m.flat(g, [at(p, r, o), at(q, r, o), at(q, R, o), at(p, R, o)], [0, 1, 0], look); m.flat(g, [at(p, R, o), at(q, R, o), at(q, R, 0), at(p, R, 0)], [Math.cos((p + q) / 2), 0, Math.sin((p + q) / 2)], look); m.flat(g, [at(p, r, o), at(q, r, o), at(q, r, -deep), at(p, r, -deep)], [-Math.cos((p + q) / 2), 0, -Math.sin((p + q) / 2)], look); }
    m.flat(g, [at(a, r + 0.004, 0.012), at(b, r + 0.004, 0.012), at(b, r + wide, 0.014), at(a, r + wide, 0.014)], [0, 1, 0], WEST.mortar); m.flat(g, [at(a, r + 0.004, 0), at(b, r + 0.004, 0), at(b, r + 0.004, -deep), at(a, r + 0.004, -deep)], [-Math.cos((a + b) / 2), 0, -Math.sin((a + b) / 2)], WEST.mortar);
  }
}
// Rounds of white lichen on the stones: [u, y, across].
function blobs(m, g, list) { if (m.level < 3) return; list.forEach(([u, y, d], i) => m.flat(g, Array.from({ length: 9 }, (_, k) => { const t = (k / 9) * 6.2832, r = (d / 2) * (0.75 + 0.45 * chance(i * 9 + k)); return [u + r * Math.cos(t), 0.047, y + r * Math.sin(t)]; }), [0, 1, 0], of('concrete', 0xa3a298))); }

export function stAgnesChurch(mesh, level, _, Maker) {
  const m = new Maker(mesh, level), f = new Frame(-2262.636, 1712.282, 0.8989, -0.4381), fine = level > 1, near = level > 2, N = f.back(0, -W), G = f.across(0, 0, -1), E = f.across(L, 0, 1), y = EAVE - 0.03;
  const wins = [[1.65, 3.4], [5.23, 7.0], [10.9, 12.65]].map(([a, b], i) => ({ u0: a, u1: b, y0: 10.35, y1: 12.5, blue: i === 1 })), hole = (w) => (fine ? { ...w, style: null, sill: false, deep: 0.24 } : { ...w, style: 3, sill: false, paint: gloss(OAK) }), turned = wins.map((w) => ({ ...w, u0: -w.u1, u1: -w.u0, blue: false }));
  // the room: long walls and gables
  granite(m, f, { u0: 0, u1: L, y0: LOW, top: [[0, y], [L, y]], holes: wins.map(hole) }, 'coursed', { ...SUNNY, seed: 3 }); granite(m, N, { u0: -L, u1: 0, y0: LOW, top: [[-L, y], [0, y]], holes: turned.map(hole) }, 'coursed', { ...WEST, seed: 5 });
  if (fine) { for (const w of wins) lancets(m, f, w); for (const w of turned) lancets(m, N, w); }
  granite(m, G, { u0: T.s, u1: 0, y0: LOW, top: [[T.s, roof(T.s) - 0.03], [0, y]] }, 'coursed', { ...WEST, seed: 7 }); granite(m, G, { u0: -W, u1: T.n, y0: LOW, top: [[-W, y], [T.n, roof(T.n) - 0.03]] }, 'coursed', { ...WEST, seed: 8 });
  { const c = -MID, r = 0.95, spring = 12.0, foot = 10.2, w = { u0: c - r, u1: c + r, spring, foot }; granite(m, E, { u0: 0, u1: W, y0: LOW, top: [[0, y], [c, TOP - 0.03], [W, y]], holes: fine ? archHoles(w) : [{ u0: c - r, u1: c + r, y0: foot, y1: spring + r * 0.75, style: 3, sill: false, paint: gloss(OAK) }] }, 'coursed', { ...SUNNY, seed: 9 }); // the east window
    if (fine) {
      voussoirs(m, E, { c, r, spring, deep: 0.26, n: 13, seed: 4, tones: SUNNY.tones }); for (const [u, s] of [[c - r, 1], [c + r, -1]]) m.flat(E, [[u, 0.02, foot], [u, -0.26, foot], [u, -0.26, spring], [u, 0.02, spring]], [s, 0, 0], SUNNY.look);
      const oak = timber(E, OAK, 'y', 2), n = near ? 20 : 10, arc = (R, o) => Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI * (i / n); return [c + R * Math.cos(t), o, spring + R * Math.sin(t)]; }), A = arc(r, -0.17), B = arc(r - 0.08, -0.17), g = glassy(c - r, foot, 2 * r, 2.75);
      m.flat(E, [[c - r, -0.24, foot], [c + r, -0.24, foot], ...arc(r, -0.24)], [0, 1, 0], { ...g, uv: (p) => [(p[0] - E.x) * E.t[0] + (p[2] - E.z) * E.t[1] - c + r, p[1] - foot] }); for (let i = 0; i < n; i++) m.flat(E, [A[i], A[i + 1], B[i + 1], B[i]], [0, 1, 0], oak);
      m.box(E, c - r, c - r + 0.08, -0.24, -0.17, foot, spring, oak); m.box(E, c + r - 0.08, c + r, -0.24, -0.17, foot, spring, oak); for (const d of [-0.32, 0.32]) m.box(E, c + d - 0.04, c + d + 0.04, -0.24, -0.15, foot, spring + Math.sqrt(r * r - d * d) - 0.04, oak); m.box(E, c - r, c + r, -0.24, -0.15, foot, foot + 0.07, oak); m.box(E, c - r - 0.08, c + r + 0.08, -0.26, 0.09, foot - 0.13, foot, SLATE, { under: true });
    } }
  // its roof: old slates, gold near the ridge and by the tower
  const run = Math.hypot(MID, TOP - EAVE) * (1 + OVER / -MID), far = (o, s) => [o + s * OVER, EAVE - FALL * OVER], grown = lichen({ ridge: 0.6, all: 0.05, left: 0.42, long: L, seed: 2 }), line = [() => -VERGE, () => L + VERGE], T0 = near ? 0.012 : 0;
  slated(m, f, { left: line[0], right: line[1], top: [MID, TOP - T0], foot: far(0, 1), grown: (u, v) => grown(u, v) * (v > 0.5 && u > 3.5 ? 0.45 : 1), ...OLD, seed: 3 }); slated(m, f, { left: line[0], right: line[1], top: [MID, TOP - T0], foot: far(-W, -1), grown, ...OLD, seed: 8 });
  for (const [s, o] of [[1, 0], [-1, -W]]) { const [q, h] = far(o, s); m.flat(f, [[-VERGE, q, h - 0.02], [L + VERGE, q, h - 0.02], [L + VERGE, o, EAVE - 0.06], [-VERGE, o, EAVE - 0.06]], [0, 0, -1], DARK); if (fine) for (const u of [-VERGE, L + VERGE]) { m.flat(f, [[u, MID, TOP + 0.02], [u, q, h + 0.02], [u, q, h - 0.05], [u, MID, TOP - 0.06]], [u, 0, 0], SLATE); m.flat(f, [[u, MID, TOP - 0.05], [u, q, h - 0.05], [u > 0 ? L : 0, q, h - 0.05], [u > 0 ? L : 0, MID, TOP - 0.05]], [0, 0, -1], DARK); }
    if (near) gutter(m, f, -VERGE + 0.05, L + VERGE - 0.03, q - s * 0.02, h - 0.01, IRON, s); else if (fine) m.box(f, -VERGE, L + VERGE, Math.min(q, q + s * 0.09), Math.max(q, q + s * 0.09), h - 0.08, h, IRON, { under: true, back: true }); }
  if (near) ridge(m, f, T.E, L + VERGE, MID, TOP + 0.1, FALL, GOLD, { r: 0.11, long: 0.45 }); else if (fine) m.box(f, T.E, L + VERGE, MID - 0.12, MID + 0.12, TOP, TOP + 0.1, GOLD);
  if (fine) m.pipe(f, L - 0.13, 0, LOW + 1.2, EAVE - 0.2, IRON);
  // a grey board that has come away under the eave, over the first window
  if (near) { const g = new Frame(...[f.at(1.45, 0.06, 0)].map(([x, , z]) => [x, z])[0], f.t[0], f.t[1]), a = [0, 0, 12.34], b = [1.5, 0, 12.47]; m.flat(g, [a, b, [1.5, 0.07, 12.53], [0, 0.13, 12.42]], [0, 1, -0.4], timber(f, 0x8d8b80, 'u', 3)); m.flat(g, [[0, 0.13, 12.42], [1.5, 0.07, 12.53], [1.5, 0.05, 12.545], [0, 0.11, 12.44]], [0, 0, 1], timber(f, 0x8d8b80, 'u', 3)); }

  corner(m, f, 0, 0, 1, -1, 7.9, EAVE - 0.1, SUNNY.tones, 1); corner(m, f, L, 0, -1, -1, 7.9, EAVE - 0.1, SUNNY.tones, 2); corner(m, f, 0, -W, 1, 1, 7.4, EAVE - 0.1, WEST.tones, 3); corner(m, f, L, -W, -1, 1, 7.4, EAVE - 0.1, SUNNY.tones, 4);
  corner(m, f, T.w, T.s, 1, -1, 7.9, T.ledge, SUNNY.tones, 5); corner(m, f, T.w, T.n, 1, 1, 7.9, T.ledge, WEST.tones, 6); corner(m, f, T.W, T.S, 1, -1, T.ledge + 0.1, T.eave - 0.05, SUNNY.tones, 7); corner(m, f, T.W, T.N, 1, 1, T.ledge + 0.1, T.eave - 0.05, WEST.tones, 8); corner(m, f, T.E, T.S, -1, -1, 15.2, T.eave - 0.05, SUNNY.tones, 9); corner(m, f, T.E, T.N, -1, 1, 15.2, T.eave - 0.05, WEST.tones, 10);
  tower(m, f, fine, near); porch(m, f, fine, near);
  blobs(m, G, [[-2.5, 13.55, 0.24], [-3.25, 12.75, 0.26], [-3.1, 11.55, 0.2], [-1.3, 10.6, 0.13], [-2.2, 11.9, 0.1], [-0.6, 11.2, 0.12]]); blobs(m, f, [[4.3, 11.6, 0.12], [0.5, 10.1, 0.14], [8.3, 12.1, 0.1]]);
  graves(m, f); if (level > 1) stile(m); if (level >= 1) plant(mesh, own.gardens.stagneschurch, level);
}

// Large stones at a corner, long and short by turns; su, so: which way the walls run from it.
// On the bank south-west of the churchyard, P353 and P1668: what is left of a stile, and a box on a post. Where they stand is good to about a metre.
function stile(m) {
  const bar = (p, q, r, hex) => m.mesh.bar(p, q, r, of('boards', hex), 4), u = [0.802, 0.597], P = (a, y, b = 0) => [-2286.4 + u[0] * a - u[1] * b, y, 1739.4 + u[1] * a + u[0] * b], g = 11.1;
  bar(P(-0.62, g - 0.1), P(-0.68, g + 1.25), 0.05, 0x8a887c); bar(P(-0.2, g + 0.6), P(0.02, g + 1.95), 0.035, 0x8f8d80); bar(P(0.26, g + 0.5), P(0.12, g + 1.7), 0.045, 0x7f7d70); bar(P(0.08, g - 0.1), P(0.03, g + 2.0), 0.05, 0x87857a);
  bar(P(-0.66, g + 1.02), P(-0.08, g + 1.32), 0.045, 0x99968a); bar(P(-0.05, g + 1.3), P(0.24, g + 1.34), 0.03, 0x5e3a2a);
  bar([-2289.1, 10.2, 1734.55], [-2289.1, 10.95, 1734.55], 0.05, 0x5c5a50); const F = new Frame(-2289.28, 1734.6, u[0], u[1]); m.box(F, 0, 0.34, -0.26, 0, 10.9, 11.4, of('boards', 0x8d8b84), { under: true, back: true });
}
function corner(m, f, u, o, su, so, y0, y1, tones, seed) {
  if (m.level < 3) return; for (let y = y0, i = 0; y < y1 - 0.12; i++) { const h = Math.min(y1 - y, 0.19 + 0.17 * chance(i * 3.3 + seed)), a = (i % 2 ? 0.28 : 0.56) + 0.12 * chance(i + seed), b = (i % 2 ? 0.52 : 0.26) + 0.12 * chance(i * 7 + seed), e = 0.03 + 0.012 * chance(i * 5 + seed), t = tones[Math.floor(chance(i * 9.1 + seed) * tones.length)], look = { layer: LAYER.concrete, color: t.map((v) => v * (0.7 + 0.24 * chance(i * 2 + seed))) };
    const u1 = u - su * e, o1 = o - so * e; block(m, f, Math.min(u1, u + su * a), Math.max(u1, u + su * a), Math.min(o1, o + so * b), Math.max(o1, o + so * b), y + 0.006, y + h - 0.006, look, { c: 0.02, back: true }); y += h; }
}

function tower(m, f, fine, near) {
  const G = f.across(T.w, 0, -1), S = f, N = f.back(0, 0), c = -5.525, r = 0.975, spring = 10.86, foot = 8.6, deep = 0.565, w = { u0: c - r, u1: c + r, spring, foot }, bare = { ...WEST, long: [0.25, 0.8] };
  // up to the ledge
  granite(m, G, { u0: T.n, u1: T.s, y0: LOW, top: [[T.n, T.ledge], [T.s, T.ledge]], holes: fine ? archHoles(w) : [{ u0: c - r, u1: c + r, y0: foot, y1: spring + r * 0.8, style: 'door', leaf: 'boards', paint: gloss(0x71808c), sill: false }] }, 'coursed', { ...bare, seed: 11 });
  granite(m, S, { u0: T.w, u1: 0, o: T.s, y0: LOW, top: [[T.w, T.ledge], [0, T.ledge]] }, 'coursed', { ...SUNNY, seed: 12 }); granite(m, N, { u0: 0, u1: -T.w, o: -T.n, y0: LOW, top: [[0, T.ledge], [-T.w, T.ledge]] }, 'coursed', { ...WEST, seed: 13 });
  // the ledge falls outward, a course of long stones
  const LEDGE = of('concrete', 0x7d786a), up = T.ledge + 0.13, slope = (g, p, q, d) => m.flat(g, [p, q, d[0], d[1]], [0, 0.6, 1], LEDGE); slope(f, [T.w, T.s, T.ledge], [0, T.s, T.ledge], [[0, T.S, up], [T.W, T.S, up]]); m.flat(f, [[T.w, T.s, T.ledge], [T.w, T.n, T.ledge], [T.W, T.N, up], [T.W, T.S, up]], [-1, 0, 1], LEDGE); m.flat(f, [[T.w, T.n, T.ledge], [0, T.n, T.ledge], [0, T.N, up], [T.W, T.N, up]], [0, -1, 1], LEDGE);
  // the bell stage, its east part standing in the roof
  const high = [[-9, T.eave - 0.05], [9, T.eave - 0.05]], cw = (T.S + T.N) / 2 + 0.09, cs = (T.W + T.E) / 2 + 0.045, y = 17.3, top = (a, b) => high.map(([, h], i) => [i ? b : a, h]), hs = (u) => (fine ? roundHoles(u, y) : []);
  const g = f.across(T.W, 0, -1), e = f.across(T.E, 0, 1), s = new Frame(...f.at(0, T.S, 0).filter((_, i) => i !== 1), ...f.t), n = f.back(0, T.N), lowE = 14.6;
  granite(m, g, { u0: T.N, u1: T.S, y0: T.ledge, top: top(T.N, T.S), holes: hs(cw) }, 'coursed', { ...bare, seed: 21 }); granite(m, s, { u0: T.W, u1: T.E, y0: lowE, top: top(T.W, T.E), holes: hs(cs) }, 'coursed', { ...SUNNY, seed: 22 }); granite(m, n, { u0: -T.E, u1: -T.W, y0: lowE, top: top(-T.E, -T.W), holes: hs(-cs) }, 'coursed', { ...WEST, seed: 23 }); granite(m, e, { u0: -T.S, u1: -T.N, y0: lowE, top: top(-T.S, -T.N), holes: hs(-cw) }, 'coursed', { ...SUNNY, seed: 24 });
  belfry(m, g, cw, y, 1); belfry(m, s, cs, y, 2); belfry(m, n, -cs, y, 3); belfry(m, e, -cw, y, 4);
  blobs(m, s, [[-2.3, 17.05, 0.22], [-0.2, 16.1, 0.12], [-1.9, 15.5, 0.13], [0.1, 15.3, 0.11]]); blobs(m, g, [[-6.4, 16.2, 0.12]]); { const q = new Frame(...f.at(0, T.s, 0).filter((_, i) => i !== 1), ...f.t); blobs(m, q, [[-2.2, 13.3, 0.14], [-1.4, 14.1, 0.1], [-0.6, 13.7, 0.12], [-2.4, 11.6, 0.12]]); }
  // the pyramid: green-gold slates that end short of the tip under lead, a ball on it
  const mid = [(T.W + T.E) / 2, (T.S + T.N) / 2], hu = (T.E - T.W) / 2 + T.over, ho = (T.S - T.N) / 2 + T.over, H = T.tip - T.eave, C = f.at(...mid, 0), base = new Frame(C[0], C[2], ...f.t), moss = { slate: [0x7a776b, 0x86806c, 0x706e66], growth: [0x85731c, 0x937d1e, 0x7b6b22, 0x9d8a30, 0x6e6226] };
  for (const [q, a, b, k] of [[base, hu, ho, 1], [base.back(0, 0), hu, ho, 0.75], [base.across(0, 0, -1), ho, hu, 0.95], [base.across(0, 0, 1), ho, hu, 0.75]]) { const l = Math.hypot(b, H); slated(m, q, { left: (v) => (-a * v) / l, right: (v) => (a * v) / l, top: [0, T.tip], foot: [b, T.eave], ...moss, wide: 0.24, gauge: 0.135, grown: (u, v) => k * Math.min(1, Math.max(0, (v - 0.55) / 0.7)) * (0.72 + 0.28 * Math.sin(u * 2.1 + v * 3)), seed: a * 9 + k });
    m.flat(q, [[-a, b, T.eave - 0.01], [a, b, T.eave - 0.01], [a - T.over, b - T.over, T.eave - 0.06], [T.over - a, b - T.over, T.eave - 0.06]], [0, 0, -1], of('concrete', 0x4d493e)); m.flat(q, [[-a, b, T.eave - 0.05], [a, b, T.eave - 0.05], [a, b, T.eave + 0.03], [-a, b, T.eave + 0.03]], [0, 1, 0], SLATE); }
  if (fine) for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) m.mesh.bar(base.at(a * hu, b * ho, T.eave + 0.04), base.at(0, 0, T.tip + 0.03), 0.026, of('render', 0x7b7d76), near ? 7 : 4);
  m.mesh.lathe({ x: C[0], z: C[2], sides: near ? 14 : fine ? 8 : 5, rings: [[0.24, T.tip - 0.2], [0.1, T.tip + 0.02], [0.06, T.tip + 0.05], [0.1, T.tip + 0.09], [0.135, T.tip + 0.16], [0.1, T.tip + 0.23], [0.01, 21.05]], ...LEAD });
  if (!fine) return;
  // the west door, deep in its arch: blue-grey boards on long iron straps, a transom, boards in the round
  voussoirs(m, G, { c, r, spring, deep, seed: 6, tones: WEST.tones }); granite(m, S, { u0: T.w, u1: T.w + deep, o: c - r, y0: foot - 0.4, top: [[T.w, spring], [T.w + deep, spring]] }, 'coursed', { ...WEST, seed: 31, long: [0.4, 0.7] }); granite(m, N, { u0: -T.w - deep, u1: -T.w, o: -c - r, y0: foot - 0.4, top: [[-T.w - deep, spring], [-T.w, spring]] }, 'coursed', { ...WEST, seed: 32, long: [0.4, 0.7] });
  const blue = gloss(0x74838f), step = foot + 0.05, o = -deep, bar = 11.2, k = 9; m.flat(G, [[c - r, o - 0.01, foot], [c + r, o - 0.01, foot], ...Array.from({ length: 17 }, (_, i) => { const t = (i / 16) * Math.PI; return [c + r * Math.cos(t), o - 0.01, spring + r * Math.sin(t)]; })], [0, 1, 0], blue);
  for (let i = 0; i < k; i++) { const a = c - r + 0.07 + ((2 * r - 0.14) * i) / k, b = c - r + 0.07 + ((2 * r - 0.14) * (i + 1)) / k, h = spring + Math.sqrt(Math.max(0.02, r * r - Math.max(Math.abs(a - c), Math.abs(b - c)) ** 2)) - 0.03; m.box(G, a + 0.004, b - 0.004, o, o + 0.03 + 0.004 * chance(i), step, bar - 0.04, blue); if (h > bar + 0.1) m.box(G, a + 0.004, b - 0.004, o, o + 0.025, bar + 0.05, h, blue); }
  for (const u of [c - r, c + r - 0.07]) m.box(G, u, u + 0.07, o, o + 0.06, step, spring + 0.1, blue); m.box(G, c - r + 0.03, c + r - 0.03, o, o + 0.06, bar - 0.04, bar + 0.05, blue, { under: true });
  for (const h of [9.2, 10.93]) { m.box(G, c - r + 0.04, c - r + 1.1, o + 0.03, o + 0.045, h - 0.025, h + 0.025, IRON, { under: true }); if (near) m.mesh.bar(G.at(c - r + 0.055, o + 0.06, h - 0.07), G.at(c - r + 0.055, o + 0.06, h + 0.07), 0.018, IRON, 7); } m.box(G, c + r - 0.2, c + r - 0.16, o + 0.03, o + 0.07, 9.95, 10.12, IRON);
  for (let i = 0; i < 3; i++) m.box(G, c - r + 0.01 + i * 0.65, c - r + 0.64 + i * 0.65, o, 0.03 + 0.05 * chance(i + 3), foot - 0.25, step - 0.02 * chance(i), of('concrete', [0x7f7a6e, 0x8a8476, 0x767268][i])); // the worn threshold
}

// The lean-to porch on the south wall (P1091).
function porch(m, f, fine, near) {
  const a = 7.5, b = 10.65, d = 1.65, high = 11.65, low = 10.85, k = (high - low) / d, line = (o) => high - k * o, Q = f.across(a, 0, -1), R = f.across(b, 0, 1), fr = new Frame(...f.at(0, d, 0).filter((_, i) => i !== 1), ...f.t), white = gloss(0xe9ebec), door = [8.55, 9.62, 8.6, 10.78];
  granite(m, Q, { u0: 0, u1: d, y0: LOW, top: [[0, line(0) - 0.03], [d, line(d) - 0.03]], holes: [{ u0: 0.93, u1: 1.28, y0: 10.1, y1: 10.74, style: 'one', make: 'casement', ajar: false, paint: gloss(0x55584f), sill: false, deep: 0.1 }] }, 'coursed', { ...WEST, seed: 41 }); granite(m, R, { u0: -d, u1: 0, y0: LOW, top: [[-d, line(d) - 0.03], [0, line(0) - 0.03]] }, 'coursed', { ...SUNNY, seed: 42 });
  granite(m, fr, { u0: a, u1: b, y0: LOW, top: [[a, low - 0.03], [b, low - 0.03]], holes: [fine ? { u0: door[0], u1: door[1], y0: door[2], y1: door[3], style: null, sill: false, deep: 0.08 } : { u0: door[0], u1: door[1], y0: door[2], y1: door[3], style: 'door', leaf: 'panel', paint: white, sill: false }] }, 'coursed', { ...SUNNY, seed: 43 });
  if (fine) { m.flat(fr, [[door[0], -0.08, door[2]], [door[1], -0.08, door[2]], [door[1], -0.08, door[3]], [door[0], -0.08, door[3]]], [0, 1, 0], DARK); m.box(fr, door[0] + 0.02, 9.2, -0.08, -0.02, door[2], door[3] - 0.02, white); m.box(fr, 9.225, 9.3, -0.08, 0.0, door[2], door[3], white); m.box(fr, 9.31, door[1], -0.08, -0.03, door[2], door[3] - 0.02, white); m.box(fr, 9.1, 9.13, -0.02, 0.04, 9.75, 9.98, IRON); m.box(fr, 9.09, 9.24, 0.03, 0.045, 9.86, 9.88, IRON); }
  const e = d + 0.17; slated(m, f, { left: () => a - 0.1, right: () => b + 0.12, top: [0.02, line(0.02)], foot: [e, line(e)], grown: () => 0.03, slate: [0x4e4d4b, 0x575653, 0x474747, 0x5f5c56], wide: 0.32, gauge: 0.22, seed: 51 }); m.flat(f, [[a - 0.1, 0, line(0) - 0.04], [b + 0.12, 0, line(0) - 0.04], [b + 0.12, e, line(e) - 0.03], [a - 0.1, e, line(e) - 0.03]], [0, 0, -1], DARK);
  if (!fine) return;
  for (const [u, s] of [[a - 0.1, -1], [b + 0.12, 1]]) m.flat(f, [[u, 0, line(0) + 0.03], [u, e, line(e) + 0.03], [u, e, line(e) - 0.05], [u, 0, line(0) - 0.05]], [s, 0, 0], SLATE);
  { const p = 0.36; m.flat(f, [[a - 0.12, 0.03, line(0) + 0.05], [10.55, 0.03, line(0) + 0.05], [10.55, p, line(p) + 0.05], [a - 0.12, p, line(p) + 0.05]], [0, k, 1], LEAD); m.box(f, a - 0.02, 10.55, 0.02, 0.05, line(0), line(0) + 0.14, LEAD); } // lead where it meets the wall
  if (near) gutter(m, f, a - 0.06, b + 0.1, e - 0.02, line(e) - 0.0, IRON); m.pipe(fr, b - 0.02, 0, 8.6, line(e) - 0.08, IRON);
  m.box(Q, 0.3, 0.75, 0, 0.24, 9.36, 9.98, gloss(0x7d7b70), { under: true }); m.box(Q, 0.28, 0.77, 0, 0.26, 9.98, 10.01, gloss(0x8a887c)); m.mesh.bar(Q.at(0.42, 0.08, 8.7), Q.at(0.42, 0.08, 9.36), 0.03, of('render', 0x3a3833), near ? 6 : 4); // the meter's box and its cable
  blobs(m, Q, [[1.45, 10.35, 0.16], [0.9, 9.2, 0.13], [1.5, 9.5, 0.1], [1.05, 8.95, 0.09]]);
}

// The gravestones north-west of the tower, each where P1091 has it: u, o, ground, how high, how thick, and how far its top leans along u. They face west; how broad each is and its head are judged.
const STONES = [[-5.53, -15.21, 7.77, 1.27, 0.12, 0.02], [-5.4, -14.08, 7.9, 1.09, 0.12, 0.21], [-5.6, -10.59, 8.29, 0.83, 0.11, 0], [-5.43, -10.37, 8.31, 0.85, 0.12, 0.29], [-3.97, -18, 7.48, 0.64, 0.12, 0.08], [-4.02, -19.26, 7.44, 0.82, 0.12, 0.37], [-3.62, -21.9, 7.28, 1.1, 0.14, -0.13], [-3.71, -19.54, 7.43, 1.2, 0.13, 0.38], [-5.3, -13.29, 8, 0.58, 0.1, 0.2],
  [-7, -17.07, 7.71, 0.92, 0.14, 0.26], [-7.11, -16.01, 7.77, 0.85, 0.1, 0.6], [-7.02, -15.15, 7.83, 0.8, 0.11, 0.48], [-1.47, -18.48, 7.46, 1.15, 0.2, 0.09], [-1.25, -17.64, 7.5, 1.06, 0.18, -0.08], [-1.37, -15.67, 7.59, 1.05, 0.12, -0.28], [-2.64, -10.8, 8.13, 0.6, 0.17, 0.06], [0.58, -19.37, 7.43, 0.9, 0.15, -0.03], [1.23, -18.42, 7.44, 0.64, 0.17, -0.03], [1.54, -17.8, 7.47, 0.75, 0.15, -0.2]];
const BLOCKS = [[-0.37, -14.84, 7.58, 0.5, 0.5], [-0.21, -13.57, 7.61, 0.48, 0.55]]; // two low rough blocks by the tower
function graves(m, f) {
  if (m.level < 1) return; const near = m.level > 2, tones = [0x8d8c80, 0x7b7a70, 0x9b998a, 0x6d6c64, 0xa5a394];
  STONES.forEach(([u, o, y, h, t, lean], i) => {
    const w = 0.5 + 0.24 * chance(i * 3.3), look = of('concrete', tones[i % 5]), n = near ? 8 : m.level > 1 ? 4 : 1, round = chance(i * 7.1) < 0.6, foot = y - 0.25, rise = round ? w * 0.28 : 0.05, side = [[-w / 2, foot], ...(n > 1 ? Array.from({ length: n + 1 }, (_, k) => { const q = (k / n) * 2 - 1; return [(q * w) / 2, y + h - rise * (round ? q * q : Math.abs(q))]; }) : [[-w / 2, y + h - rise], [w / 2, y + h - rise]]), [w / 2, foot]], skew = 0.05 * (chance(i * 5.7) - 0.5);
    const P = (a, b, s) => [u + (s * t) / 2 + (lean * (b - y)) / h, o + a, b + skew * a]; for (const s of [-1, 1]) m.flat(f, side.map(([a, b]) => P(a, b, s)), [s, 0, 0], look); for (let k = 1; k < side.length; k++) { const [a, b] = side[k - 1], [c, d] = side[k]; m.flat(f, [P(a, b, -1), P(c, d, -1), P(c, d, 1), P(a, b, 1)], [0, b - d, c - a], { ...look, color: look.color.map((v) => Math.min(255, v * 1.12)) }); }
  });
  BLOCKS.forEach(([u, o, y, h, w], i) => m.box(f, u - w / 2, u + w / 2, o - 0.45, o + 0.35, y - 0.2, y + h, of('concrete', tones[i + 1]), { back: true }));
}
export const ST_AGNES_CHURCH = { 234155614: stAgnesChurch };
