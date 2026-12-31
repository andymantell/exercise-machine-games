// The Forge at South'ard, Bryher (P1082, and two photographs kept for reference only, from the lane at its south-east and its north-east corner; OpenStreetMap 232451869). One storey of the 18th century:
// grey granite in sandy pointing, a door between two windows under great lintels, a tall stack on the east gable and a squat one near the west, under old pantiles white with lichen.
// Three cameras and the house were solved together with the laser survey; the stones of the south wall and the east gable are the ones those photographs show, each where it is and of its own colour, 66 of them by their traced outlines (theforge.gen.js). Lane, trees and the yard's grass: tools/scenery/own/theforge.json.
// P1707 also shows a red machine and a grey sheet standing in the yard behind the gate: left out, for it can't be told what they are.
// Not seen, so judged: the west gable, all of the north wall but its top, its one window (which the listing gives: right of the middle), the lower half of the window by the west end, the rooms.
// u runs along the south wall from west to east, o out from it to the south; heights are above mean sea level.
import { plant } from '../garden.js';
import { PAINTS, block, chance, gutter, pipe } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import own from './own.gen.js';
import { crag } from './flyingboat.js';
import { SEEN, STONES, TRACED } from './theforge.gen.js';

const F = new Frame(-2197.2725, -4757.9293, 0.99995, -0.01), L = 11.155, W = 5.614, MID = -2.607, RIDGE = 14.93, SOUTH = 12.95, NORTH = 12.73, FOOT = 9.6;
const FALL = (RIDGE - SOUTH) / -MID, BACK = (RIDGE - NORTH) / (W + MID), under = (o) => (o > MID ? RIDGE - (o - MID) * FALL : RIDGE - (MID - o) * BACK);
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'black') => ({ ...PAINTS[as], color: lin(hex) });
const TONES = [0x555450, 0x5e5d59, 0x676662, 0x6e6d69, 0x747470, 0x7c7c78, 0x868683, 0x929290].map((c) => of('concrete', c)), WARM = [0x565346, 0x5e5a4c, 0x666354, 0x6b6758, 0x726e5f, 0x797567, 0x817d70, 0x8d887c].map((c) => of('concrete', c)), GRANITE = of('rubble', 0x86827a), POINTING = of('concrete', 0x726b5d), FILLET = [of('concrete', 0x6a6057), of('concrete', 0x76726a)];
const BLACK = gloss(0x1b1e24), IRON = gloss(0x16181b), SLATE = of('slate', 0x59616c), TILES = of('pantile', 0x8a7d77), OAK = of('boards', 0x4c4843), POST = of('concrete', 0x5f5a52), GREENISH = of('concrete', 0x666a50), ZINC = of('sheet', 0x8d9294);
const LICHEN = [0x8f8d8d, 0x9d9d9d, 0x807e7e, 0x939292].map(lin), CLAY = [0x483c3a, 0x50423e, 0x3e3837, 0x554641, 0x62483b].map(lin), LIP = of('concrete', 0x3f302b), BED = of('concrete', 0x6d6759);

const ground = (u, o) => (o < -W ? 11.68 - 0.06 * u + 0.25 * (-o - W) : 11.2 - 0.1 * u - 0.13 * Math.max(0, o)); // the survey's, south of the house; north of it the bank
const DOOR = { u0: 4.53, u1: 5.68, y0: 10.3, y1: 12.08 }, EAST = { u0: 7.06, u1: 8.15, y0: 10.96, y1: 11.95 }, WEST = { u0: 1.92, u1: 3.16, y0: 11.08, y1: 11.87 };

// One stone: its box on the wall with its corners worn off, a rough face bellying out of the pointing, pale with lichen here and there. shown: read off a photograph, so given more shape.
const PALE = lin(0xc2c5c0), SHADE = lin(0x55544e), OCHRE = lin(0x8d7440);
// The skin: single stones of the scanned granite wall ('squared', 1024 dots to 3.4 m), as [left, foot, right, top], then how many whole scans to go along and up, to where the shader's second copy (material.js, two) lies lowest. Each stone here wears the face of the one nearest its own shape, so that no scanned joint crosses it.
const FACES = [[138, 10, 275, 78, 4, 1], [78, 95, 212, 165, 10, 11], [245, 95, 332, 168, 0, 3], [450, 95, 612, 168, 6, 11], [622, 95, 718, 165, 13, 11], [785, 8, 905, 85, 11, 2], [5, 183, 155, 245, 3, 11], [705, 185, 885, 243, 6, 11], [282, 258, 445, 310, 6, 11], [455, 258, 625, 310, 6, 6], [740, 258, 880, 310, 13, 11], [575, 375, 685, 432, 0, 10], [135, 448, 260, 502, 11, 10], [285, 448, 430, 502, 0, 10], [35, 620, 160, 705, 4, 5], [170, 625, 315, 705, 11, 5], [555, 620, 655, 705, 0, 10], [170, 718, 275, 785, 4, 5], [585, 718, 715, 788, 0, 5], [728, 720, 855, 788, 6, 1], [415, 802, 530, 850, 7, 0], [835, 865, 975, 920, 10, 7], [615, 940, 720, 1015, 7, 0], [250, 935, 340, 1015, 11, 0], [450, 865, 545, 920, 0, 0], [200, 865, 297, 920, 11, 0]].map(([a, b, c, d, along, up]) => [...[a + 5, b + 5, c - 5, d - 5].map((v) => (v * 3.4) / 1024), along * 3.4, up * 3.4]);
function skin(w, h, i) { // where on the scan a stone 2w by 2h m sits: [u, v, scale along, scale up]
  let best = 1e9, pick; FACES.forEach(([a, b, c, d, along, up], k) => { const x = Math.min(1, (c - a) / (2 * w)), y = Math.min(1, (d - b) / (2 * h)), cost = Math.max(x / y, y / x) * 1.5 + 1 / Math.min(x, y) + 0.9 * chance(i * 1.7 + k * 3.3); if (cost < best) { best = cost; pick = [(a + c) / 2 + along, (b + d) / 2 + up, x, y]; } }); return pick;
}
// The same for a whole block, seen from every side: centred at [u, o, y], w by d by h m
const clad = (look, [u, o, y], w, d, h, i) => { const [U, V, su, sv] = skin((w + d) / 2, h / 2 + (w + d) / 8, i), [x, , z] = F.at(u, o, 0); return { ...look, layer: LAYER.squared, uv: (v) => [U + (v[0] - x + v[2] - z) * su, V + (v[1] - y + (v[0] - x - v[2] + z) * 0.25) * sv] }; };
// Its outline, when no photograph gives one: a block with its corners knocked off, no two alike
const worn = (w, h, i, n) => Array.from({ length: n }, (_, k) => { const a = ((k + 0.3 * chance(i + k)) / n) * 6.2832 + 0.2, c = Math.cos(a), s = Math.sin(a), p = 2 / (4.2 + 4 * chance(i * 1.3 + (k >> 2))), t = 0.93 + 0.1 * chance(i * 2.9 + k * 1.7); return [Math.sign(c) * Math.abs(c) ** p * w * t, Math.sign(s) * Math.abs(s) ** p * h * t + (c * w * 0.09 * (chance(i * 4.1) - 0.5))]; });
function stone(m, f, s, i, shown, tones, cap, trace) { // s: [from, to, foot, head, tone or colour]; trace: [colour, along, up, along, up...], both in centimetres
  const near = m.level > 2; let w, h, cu, cy, line;
  if (trace) { const p = []; for (let k = 1; k < trace.length; k += 2) p.push([trace[k] / 100, 10 + trace[k + 1] / 100]); const lo = (j) => Math.min(...p.map((v) => v[j])), hi = (j) => Math.max(...p.map((v) => v[j])); w = (hi(0) - lo(0)) / 2; h = (hi(1) - lo(1)) / 2; cu = (hi(0) + lo(0)) / 2; cy = (hi(1) + lo(1)) / 2; const k = 1 + 0.008 / Math.min(w, h); line = p.map(([u, y]) => [(u - cu) * k, (y - cy) * k]); if (line.reduce((t, [x, y], j) => t + x * line[(j + 1) % line.length][1] - y * line[(j + 1) % line.length][0], 0) < 0) line.reverse(); } else { const [a, b, p, q] = s; w = (b - a) / 200 + 0.003; h = (q - p) / 200 + 0.003; cu = (a + b) / 200; cy = 10 + (p + q) / 200; line = worn(w, h, i, near ? (shown ? 14 : 10) : 7); }
  const n = line.length, r = Math.min(w, h), tone = trace ? trace[0] : s[4], look = tone < 8 ? tones[tone] : of('concrete', tone), [U, V, su, sv] = near ? skin(w, h, i) : [];
  if (cap) for (const v of line) v[1] = Math.max(-h, Math.min(v[1], cap(cu + v[0]) - cy)); // under the slope of a gable
  if (!near) { m.flat(f, line.map(([x, y]) => [cu + x, 0.02, cy + y]), [0, 1, 0], look); return; }
  const out = 0.008 + 0.02 * chance(i * 1.9), rings = shown ? [[1, -0.001, 0.7], [0, out * 0.8, 0.32], [0.72, out * 0.95, 0.12], [0.36, out, 0.06]] : [[1, -0.001, 0.7], [0, out, 0.3]], M = m.mesh, at = M.vertices, bevel = Math.min(0.014, r * 0.25), N = [f.n[0], 0, f.n[1]];
  const put = (x, y, o, tilt, k, dark) => { // a corner, lit as part of one rounded face and coloured by itself
    const l = Math.hypot(x / w, y / h) || 1, tx = (x / w / l) * tilt + 0.3 * (chance(i * 7 + k) - 0.5), ty = (y / h / l) * tilt + 0.3 * (chance(i * 11 + k) - 0.5), v = [f.t[0] * tx + N[0], ty, f.t[1] * tx + N[2]], g = Math.hypot(...v), s = chance(i * 5.3 + k * 2.9), c = s > 0.72 ? PALE : s < 0.3 ? SHADE : s > 0.7 ? OCHRE : look.color, t = c === look.color ? 0 : 0.6 * chance(i + k * 7.7);
    M.position.push(...f.at(cu + x, o, cy + y)); M.normal.push(v[0] / g, v[1] / g, v[2] / g); M.color.push(...look.color.map((z, j) => (z + (c[j] - z) * t) * dark)); M.uv.push(U + x * su, V + y * sv); M.face.push(0, 0); M.kind.push(LAYER.squared, 0, 0, 0);
  };
  rings.forEach(([k, o, tilt], j) => line.forEach(([x, y], c) => { const g = k === 1 ? 1 : k === 0 ? 1 - bevel / Math.max(Math.hypot(x, y), 0.02) : k + 0.16 * (chance(i * 2.3 + c) - 0.5); put(x * g, y * g, o + (j ? 0.007 * (chance(i * 13 + c + j) - 0.5) : 0), tilt, j * 20 + c, j ? 1 : 0.6); }));
  put(0.2 * w * Math.sin(i), 0.2 * h * Math.cos(i * 1.3), out * 1.1, 0, 99, 1); const last = rings.length - 1, tip = at + rings.length * n, tri = (x, y, z) => M.index.push(x, y, z), back = f.t[0] * f.n[1] - f.t[1] * f.n[0] > 0;
  for (let j = 0; j < last; j++) for (let k = 0; k < n; k++) { const e = (k + 1) % n, A = at + j * n + k, B = at + j * n + e, C = A + n, D = B + n; if (back) { tri(A, B, D); tri(A, D, C); } else { tri(A, D, B); tri(A, C, D); } }
  for (let k = 0; k < n; k++) { const A = at + last * n + k, B = at + last * n + ((k + 1) % n); if (back) tri(A, B, tip); else tri(A, tip, B); }
}

function walls(m) {
  const f = F, fine = m.level > 1, some = m.level > 0.5, back = f.back(L, -W), right = f.across(L, 0, 1), left = f.across(0, 0, -1), look = fine ? POINTING : GRANITE;
  const light = { style: { split: [0.5], grid: [2, 1] }, make: 'casement', paint: BLACK, frame: 0.085, deep: 0.13, ajar: false, sill: false, seed: 12 }, gable = [[0, SOUTH - 0.04], [-MID, RIDGE - 0.04], [W, NORTH - 0.04]];
  m.wall(f, { u0: 0, u1: L, y0: FOOT, top: [[0, SOUTH], [L, SOUTH]], look, holes: [{ ...WEST, ...light }, { ...EAST, ...light }, { ...DOOR, style: null, deep: 0.2, sill: false }] });
  m.wall(back, { u0: 0, u1: L, y0: FOOT, top: [[0, NORTH], [L, NORTH]], look, holes: [{ u0: 6.0, u1: 6.9, y0: 11.65, y1: 12.45, ...light }] });
  m.wall(right, { u0: 0, u1: W, y0: FOOT, top: gable, look }); m.wall(left, { u0: -W, u1: 0, y0: FOOT, top: gable.map(([n, y]) => [-n, y]).reverse(), look });
  if (fine) {
    const lay = (g, list, shown, tones, flip, cap) => list.forEach((s, i) => { if (fine && (m.level > 2 || i < shown || (s[1] - s[0]) * (s[3] - s[2]) > 700)) stone(m, g, flip ? [-s[1], -s[0], ...s.slice(2)] : s, i, i < shown, tones, cap); });
    lay(f, STONES.south, SEEN.south, TONES); TRACED.forEach((t, i) => stone(m, f, null, i + 700, true, TONES, null, t)); lay(right, STONES.east, SEEN.east, WARM, false, (n) => under(-n) - 0.05); lay(back, STONES.north, 0, TONES); lay(left, STONES.west, 0, WARM, true, (n) => under(n) - 0.05);
  } else if (some) for (const [a, b, y] of [[4.28, 5.88, 12.08], [6.82, 8.32, 11.95], [1.78, 3.32, 11.87]]) m.flat(f, [[a, 0.02, y], [b, 0.02, y], [b, 0.02, y + 0.3], [a, 0.02, y + 0.3]], [0, 1, 0], TONES[4]);
  // the door: black, three tall narrow lights over boards
  const D = -0.2; m.flat(f, [[DOOR.u0, D, DOOR.y0], [DOOR.u1, D, DOOR.y0], [DOOR.u1, D, DOOR.y1], [DOOR.u0, D, DOOR.y1]], [0, 1, 0], BLACK);
  if (some) {
    const a = DOOR.u0 + 0.07, b = DOOR.u1 - 0.07, box = (p, q, y, z, t) => m.box(f, p, q, D - 0.02, D + t, y, z, BLACK, { under: true }), part = (b - a) / 3; box(DOOR.u0, a, DOOR.y0, DOOR.y1, 0.075); box(b, DOOR.u1, DOOR.y0, DOOR.y1, 0.075); box(a, b, DOOR.y1 - 0.09, DOOR.y1, 0.075); m.box(f, DOOR.u0 - 0.02, DOOR.u1 + 0.02, D, 0.12, FOOT, DOOR.y0 + 0.02, TONES[3], {});
    for (let i = 0; i < 3; i++) {
      const p = a + part * i + 0.055, q = a + part * (i + 1) - 0.055; m.flat(f, [[p, D + 0.01, 10.95], [q, D + 0.01, 10.95], [q, D + 0.01, 11.89], [p, D + 0.01, 11.89]], [0, 1, 0], { ...of('render', 0xffffff), open: 7, seed: 12, face: [q - p, 0.94], uv: (v) => [(v[0] - f.x) * f.t[0] + (v[2] - f.z) * f.t[1] - p, v[1] - 10.95] });
      if (fine) { m.box(f, p, q, D, D + 0.012, 10.48, 10.8, BLACK); }
    }
    if (fine) { for (let i = 0; i <= 3; i++) box(a + part * i - (i ? 0.055 : 0), a + part * i + (i < 3 ? 0.055 : 0), DOOR.y0 + 0.02, 11.99, 0.035); for (const [y, z] of [[10.32, 10.48], [10.8, 10.95], [11.89, 11.99]]) box(a, b, y, z, 0.034); m.box(f, b - 0.06, b - 0.03, D + 0.03, D + 0.075, 10.85, 10.97, IRON, { under: true }); }
    // slabs of slate for sills
    for (const w of [WEST, EAST]) m.box(f, w.u0 - 0.05, w.u1 + 0.05, -0.14, 0.07, w.y0 - 0.055, w.y0 + 0.005, SLATE, { under: true });
    m.box(back, 5.95, 6.95, -0.14, 0.06, 11.59, 11.65, SLATE, { under: true });
  }
  // what hangs high on the lane's gable: dark red slips a foot long over something yellow (P1707; too small there to say what it is)
  if (fine) { for (let i = 0; i < 4; i++) m.mesh.bar(right.at(1.625 + 0.036 * i, 0.05, 13.78 + 0.02 * (i % 2)), right.at(1.64 + 0.028 * i, 0.04, 14.02 - 0.015 * i), 0.013, gloss(i % 2 ? 0x7c2a1c : 0x94402c), 6); m.mesh.bar(right.at(1.63, 0.05, 13.755), right.at(1.76, 0.05, 13.765), 0.032, gloss(0xc9a21c), 8); }
  if (fine) m.mesh.bar(f.at(6.69, 0, 12.63), f.at(6.78, 0.13, 12.68), 0.013, gloss(0x4a3026), 6); // an old iron peg over the wall's middle
}

// The roof: pantiles, a flat pan and one round roll to each, laid by hand and seen so; lichen has made most of them white, and here and there one is still orange.
function roof(m) {
  const f = F, near = m.level > 2, fine = m.level > 1, OVER = 0.13, A = 0.13, B = L - 0.17, lift = 0.05;
  for (const [way, fall, end] of [[1, FALL, OVER], [-1, BACK, -W - OVER]]) {
    const y = (o) => RIDGE + lift - Math.abs(o - MID) * fall, slab = near ? -0.03 : 0.02, up = [0, way * fall, 1]; m.flat(f, [[A, MID, y(MID) + slab], [B, MID, y(MID) + slab], [B, end, y(end) + slab], [A, end, y(end) + slab]], up, near ? LIP : { ...TILES, whole: true });
    if (!near) continue;
    const run = Math.abs(end - MID), rows = Math.round((run * Math.hypot(1, fall)) / 0.275), cols = 69, wide = (B - A) / cols, step = run / rows;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const s = i * 7.13 + j * 31.7 + (way > 0 ? 0 : 500), luck = chance(s), white = luck < 0.66, pick = (list, q) => list[Math.floor(chance(s + q) * list.length)], base = white ? pick(LICHEN, 1) : chance(s + 2) < 0.965 ? pick(CLAY.slice(0, 4), 3) : CLAY[4], t = 0.35 * chance(s + 5), other = white ? CLAY[Math.floor(chance(s + 6) * 4)] : LICHEN[0];
      const patch = (list) => (p) => { const q = chance(Math.round(p[0] * 60) * 0.71 + Math.round(p[2] * 60) * 1.37 + Math.round(p[1] * 60) * 2.3), v = q < 0.3 ? 0.75 : q < 0.5 ? 0.35 : 0; return list.map((c, n) => c + (other[n] - c) * v); }, tint = (k) => ({ layer: LAYER.concrete, color: patch(base.map((c, n) => (c + (other[n] - c) * t * k) * (0.86 + 0.22 * chance(s + 7 + k)))) }), pan = { layer: LAYER.concrete, color: patch(base.map((c) => c * (0.8 + 0.26 * chance(s + 8)))) }, roll = chance(s + 9) < 0.35 ? { layer: LAYER.concrete, color: pick(CLAY, 10) } : tint(0.4);
      const o0 = MID + way * step * j, o1 = MID + way * (step * (j + 1) + 0.03 + 0.012 * chance(s + 11)), u0 = A + wide * i, sag = -0.05 * Math.sin((Math.PI * u0) / L), h0 = y(o0) + sag, h1 = y(o1) + 0.024 + 0.006 * chance(s + 12) + sag, P = [[0, 0.004], [0.52, 0], [0.56, 0.024], [0.66, 0.047], [0.8, 0.052], [0.93, 0.04], [1, 0.006]]; // the old ridge sags by the width of a thumb
      for (let k = 1; k < P.length; k++) { const [a, p] = P[k - 1], [b, q] = P[k], x = u0 + a * wide, z = u0 + b * wide, bits = k === 1 ? 4 : 1; for (let e = 0; e < bits; e++) { const A = e / bits, B = (e + 1) / bits, O = (t) => o0 + (o1 - o0) * t, H = (t, v) => h0 + (h1 - h0) * t + v, mid = (x + z) / 2; if (bits > 1) for (const [l, n, v, w] of [[x, mid, p, (p + q) / 2], [mid, z, (p + q) / 2, q]]) m.flat(f, [[l, O(A), H(A, v)], [n, O(A), H(A, w)], [n, O(B), H(B, w)], [l, O(B), H(B, v)]], [(p - q) * 8, way * fall, 1], pan); else m.flat(f, [[x, O(A), H(A, p)], [z, O(A), H(A, q)], [z, O(B), H(B, q)], [x, O(B), H(B, p)]], [(p - q) * 8, way * fall, 1], k < 3 ? pan : roll); } m.flat(f, [[x, o1, h1 + p - 0.016], [z, o1, h1 + q - 0.016], [z, o1, h1 + q], [x, o1, h1 + p]], [0, way, 0], LIP); }
    }
  }
  // along the top a bed of old mortar and short ridge tiles, one for each row below
  if (near) { m.box(f, 1.5, L - 0.44, MID - 0.13, MID + 0.11, RIDGE - 0.04, RIDGE + 0.05, BED); for (let i = 0; i < 59 && 1.52 + 0.1555 * i < L - 0.5; i++) { const u = 1.52 + 0.1555 * i, c = MID, q = chance(i * 3.1), look = { layer: LAYER.concrete, color: q < 0.75 ? LICHEN[i % 4] : CLAY[i % 4] }, sag = -0.05 * Math.sin((Math.PI * u) / L), r = 0.105 + 0.014 * q; for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI, b = ((k + 1) / 6) * Math.PI, at = (t, p) => [p, c + Math.cos(t) * 0.15, RIDGE + 0.02 + sag + Math.sin(t) * r]; m.flat(f, [at(a, u), at(a, u + 0.135), at(b, u + 0.135), at(b, u)], [0, Math.cos((a + b) / 2), Math.sin((a + b) / 2)], look); for (const [p, s] of [[u, -1], [u + 0.135, 1]]) m.flat(f, [at(a, p), at(b, p), [p, c, RIDGE + 0.04]], [s, 0, 0], look); } } }
  else if (fine) m.mesh.bar(f.at(1.5, MID, RIDGE + 0.05), f.at(L - 0.44, MID, RIDGE + 0.05), 0.09, BED, 5);
  // the gables' own tops, smoothed over with mortar from the last tile to the edge; on the south slope of the lane's gable it is drawn a hand's breadth down the face as well (P1707)
  if (m.level > 0.5) for (const [g, s] of [[f.across(L, 0, 1), 1], [f.across(0, 0, -1), -1]]) for (const [a, b, wide, look] of [[0.1, MID, 0.14, FILLET[0]], [MID, -W - 0.02, 0.045, FILLET[1]]]) {
    const n = fine ? 16 : 1, E = (o, h, out) => [-s * o, out, under(o) + h], down = (i) => (i === 0 && wide > 0.1 ? 0.05 : wide * (0.72 + 0.5 * chance(i * 2.3 + s)) * (1 - 0.35 * (i / n))), P = (i) => { const o = a + ((b - a) * i) / n, d = down(i), j = fine ? 0.012 * chance(i * 5.1 + s) : 0; return [E(o, lift + 0.035, -0.2), E(o, lift + 0.03 + j, -0.09), E(o, 0.03 + j, 0.02), E(o, -0.03, 0.04), E(o, -d, 0.03), E(o, -d - 0.02, 0)]; }, N = [[0, 0.1, 1], [0, 0.35, 1], [0, 1, 0.7], [0, 1, 0.1], [0, 1, -0.4]];
    for (let i = 0; i < n; i++) { const p = P(i), q = P(i + 1), dim = 0.86 + 0.2 * chance(i * 3.7 + s); for (let k = 0; k < 5; k++) m.flat(g, [p[k], q[k], q[k + 1], p[k + 1]], N[k], { ...look, color: look.color.map((c) => c * dim) }); }
  }
  // black gutters; the pipe on the south wall near the corner, and at the north-east one with a box at its head
  if (near) { gutter(m, f, -0.04, L + 0.02, 0.04, SOUTH - 0.035, IRON); gutter(m, f, -0.04, L - 0.3, -W - 0.04, NORTH - 0.035, IRON, -1); pipe(m, f, 10.87, 0, 10.0, SOUTH - 0.05, IRON, 0.1); for (const y of [11.43, 12.76]) { m.mesh.bar(f.at(10.87, 0.055, y), f.at(10.87, 0.055, y + 0.1), 0.05, IRON, 10); block(m, f, 10.8, 10.99, 0, 0.05, y + 0.02, y + 0.075, IRON, { c: 0.006 }); } }
  else if (fine) { m.box(f, -0.04, L + 0.02, 0.03, 0.15, SOUTH - 0.1, SOUTH - 0.03, IRON, { under: true }); m.pipe(f, 10.87, 0, 10.0, SOUTH - 0.05, IRON); }
  if (fine) { const N = f.back(L, -W); block(m, N, 0, 0.2, 0, 0.16, 10.7, 12.6, IRON, { c: 0.012 }); m.mesh.bar(N.at(0.1, 0.09, 12.55), N.at(0.1, 0.09, 12.9), 0.05, IRON, 10); m.mesh.bar(N.at(0.1, 0.09, 12.82), N.at(0.1, 0.09, 12.9), 0.06, IRON, 10); }
}

// A stack of great rough blocks bedded in mortar nearly flush with them, a rounder one for a cap and no pot. rows: [height, where it is split along u, along o; 0: one stone].
function stack(m, u0, u1, o0, o1, y0, rows, seed, moss = 1) {
  const f = F, y1 = y0 + rows.reduce((t, r) => t + r[0], 0); if (m.level < 2) { m.box(f, u0, u1, o0, o1, y0, y1, GRANITE, { back: true }); return; }
  m.box(f, u0 + 0.014, u1 - 0.014, o0 + 0.014, o1 - 0.014, y0, y1 - 0.09, { ...POINTING, color: POINTING.color.map((c) => c * 0.75) }, { back: true });
  let y = y0; rows.forEach(([h, su, so], i) => {
    const last = i === rows.length - 1, big = last ? 0.022 : 0, U = su ? [u0, u0 + (u1 - u0) * su, u1] : [u0, u1], O = so ? [o0, o0 + (o1 - o0) * so, o1] : [o0, o1], g = 0.004;
    for (let a = 1; a < U.length; a++) for (let b = 1; b < O.length; b++) {
      const k = seed + i * 5 + a * 2 + b, t = TONES[2 + Math.floor(chance(k) * 4)], green = moss * (0.15 + 0.75 * chance(k * 3.1)), look = { ...t, color: t.color.map((v, n) => v + (GREENISH.color[n] - v) * green) }, lean = 0.012 * (chance(k * 1.7) - 0.5), top = y + h - (last ? 0.035 * chance(k * 2.3) : g);
      block(m, f, U[a - 1] + (a > 1 ? g : -big), U[a] - (a < U.length - 1 ? g : -big), O[b - 1] + (b > 1 ? g : -big), O[b] - (b < O.length - 1 ? g : -big), y + g, top, clad(look, [(U[a] + U[a - 1]) / 2, (O[b] + O[b - 1]) / 2, y + h / 2], U[a] - U[a - 1], O[b] - O[b - 1], h, k), { c: last ? 0.085 : 0.038, back: true, way: ([u, o, z]) => { const e = 0.034 * (chance(Math.round(u * 40) * 1.1 + Math.round(o * 40) * 2.3 + Math.round(z * 40) * 3.7 + seed) - 0.5); return [u + e + lean, o - e * 0.8, z + e * 0.6]; } });
    } y += h;
  });
}

// What stands round it: the five-barred gate from its hinge to the post by the wall, bracken shoulder high against the walls, brambles by the gate, a round tank of corrugated iron at the west end.
function round(m) {
  if (m.level < 1) { m.box(F, -1.8, -0.8, 0.1, 1.1, 11, 12.5, ZINC, { back: true }); return; } const f = F, fine = m.level > 1, near = m.level > 2;
  const P = [9.72, 0.36], Q = [9.95, 4.0], [x0, , z0] = f.at(...Q, 0), [x1, , z1] = f.at(...P, 0), g = new Frame(x0, z0, x1 - x0, z1 - z0), long = Math.hypot(x1 - x0, z1 - z0) - 0.09, y0 = 10.05, turned = (u, o, r, a, b, look, n = near ? 12 : 6) => m.mesh.bar(f.at(u, o, a), f.at(u, o, b), r, look, n);
  turned(...P, 0.075, 9.7, 11.47, POST); turned(Q[0] - 0.02, Q[1] + 0.16, 0.1, 9.2, 11.9, POST);
  if (fine) {
    const bar = (a, b, y, z, o = 0, t = 0.03) => m.box(g, a, b, o - t / 2, o + t / 2, y, z, OAK, { under: true, back: true }), slant = (a, b, w) => { const n = [-(b[1] - a[1]), b[0] - a[0]], l = Math.hypot(...n), k = [(n[0] / l) * w, (n[1] / l) * w], q = [[a[0] - k[0], a[1] - k[1]], [b[0] - k[0], b[1] - k[1]], [b[0] + k[0], b[1] + k[1]], [a[0] + k[0], a[1] + k[1]]]; for (const s of [1, -1]) m.flat(g, q.map(([u, y]) => [u, s * 0.034, y]), [0, s, 0], OAK); for (const [i, j, o] of [[0, 1, -1], [2, 3, 1]]) m.flat(g, [[q[i][0], -0.034, q[i][1]], [q[j][0], -0.034, q[j][1]], [q[j][0], 0.034, q[j][1]], [q[i][0], 0.034, q[i][1]]], [o * k[0], 0, o * k[1]], OAK); };
    const RISE = 0.042, y = (u, h) => h + RISE * (long - u); // it hangs a little high at the hinge
    for (const [i, h] of [10.16, 10.4, 10.7, 11.02, 11.4].entries()) { // five rails, each a plank with its own sag and shade
      const t = 0.022, w = 0.105, look = { ...OAK, color: OAK.color.map((c) => c * (0.85 + 0.35 * chance(i * 3.3))) }, a = 0.05, b = long - 0.02;
      for (let k = 0; k < 6; k++) { const p = a + ((b - a) * k) / 6, q = a + ((b - a) * (k + 1)) / 6, e = (u) => y(u, h) - 0.012 * Math.sin((Math.PI * u) / long), A = e(p), B = e(q); for (const z of [1, -1]) m.flat(g, [[p, z * t, A - w], [q, z * t, B - w], [q, z * t, B], [p, z * t, A]], [0, z, 0], look); m.flat(g, [[p, -t, A], [q, -t, B], [q, t, B], [p, t, A]], [0, 0, 1], look); m.flat(g, [[p, -t, A - w], [q, -t, B - w], [q, t, B - w], [p, t, A - w]], [0, 0, -1], look); }
    }
    bar(0, 0.095, 10.1, 11.9, 0, 0.08); bar(long - 0.08, long, 10.02, 11.47, 0, 0.065); slant([0.05, 11.85], [long - 0.45, 10.4], 0.05); // tall heel, short head, and the one long brace from the heel's top
    for (const h of [10.45, 11.5]) m.mesh.bar(g.at(-0.14, 0, h), g.at(0.5, 0.035, h), 0.014, IRON, 5);
    // a plain rusty-bolted board across the rails by the hinge (P1707)
    block(m, g, long - 2.98, long - 2.62, 0.026, 0.045, 10.7, 11.17, { ...of('boards', 0x7b5e49) }, { c: 0.004 }); for (const [u, h] of [[2.91, 11.1], [2.7, 11.1], [2.8, 10.78]]) m.mesh.bar(g.at(long - u, 0.04, h), g.at(long - u, 0.056, h), 0.014, of('concrete', 0x5a2f1c), 6);
    // the withy loop that holds it shut (P1082)
    const loop = []; for (let i = 0; i <= 10; i++) { const a = (i / 10) * 6.2832; loop.push([P[0] + 0.02 + Math.cos(a) * 0.1, P[1] + 0.09 + Math.sin(a) * 0.19, 11.36 + 0.02 * Math.cos(a)]); } for (let i = 1; i < loop.length; i++) m.mesh.bar(f.at(...loop[i - 1]), f.at(...loop[i]), 0.014, POST, 5);
  } else m.box(g, 0, long, -0.02, 0.02, y0 + 0.5, y0 + 1.2, OAK, { back: true });
  { const u = -1.3, o = 0.6, r = 0.55, y = ground(-1.3, 0.6) - 0.1, n = near ? 24 : 8; const rings = near ? 22 : 1; for (let j = 0; j < rings; j++) { const a = y + (1.05 * j) / rings, b = y + (1.05 * (j + 1)) / rings; m.mesh.bar(f.at(u, o, a), f.at(u, o, b), r + (near && j % 2 ? 0.012 : 0), ZINC, n); } } // the tank: corrugated round about
  const low = (u, o) => (u > L - 0.2 ? 10.12 - 0.11 * (u - L) - 0.15 * o : ground(u, o)), rows = [], put = (kind, u, o, size, i, up = 0) => { const [x, , z] = f.at(u, o, 0); rows.push([kind, x, z, low(u, o) - 0.06 + up, size, chance(i) * 6]); };
  // A bank of bracken from its foot (front) to where it leans on the wall (back: along, out, height of its top): fronds all over the outside of a dark heart, so none are drawn where none can be seen
  let i = 0; const HEART = [of('render', 0x141d0d), of('render', 0x1d2912)]; const bank = (front, back, much, size) => { for (let k = 1; k < front.length; k++) {
    const [A, B, C, D] = [front[k - 1], front[k], back[k - 1], back[k]], mix = (p, q, t) => p.map((v, j) => v + (q[j] - v) * t), at = (t, v) => { const p = mix(A, B, t), q = mix(C, D, t), g = low(...p), r = [p[0] + (q[0] - p[0]) * v, p[1] + (q[1] - p[1]) * v]; return [...r, g + (q[2] - g) * Math.sin(Math.min(1, 0.12 + v * 1.25) * 1.5708)]; };
    for (const [v, w] of [[0.1, 0.32], [0.32, 0.6], [0.6, 1]]) { const p = (t, v) => { const q = at(t, v); return [q[0], q[1], Math.max(q[2] - 0.3 - 0.1 * v, low(q[0], q[1]) - 0.1)]; }, N = [B[1] - A[1], A[0] - B[0]], s = Math.sign(N[0] * (A[0] - C[0]) + N[1] * (A[1] - C[1])) || 1; m.flat(f, [p(0, v), p(1, v), p(1, w), p(0, w)], [N[0] * s * (1 - v), N[1] * s * (1 - v), 0.4 + v], HEART[v > 0.3 ? 1 : 0]); }
    const area = Math.hypot(B[0] - A[0], B[1] - A[1]) * (Math.hypot((A[0] + B[0] - C[0] - D[0]) / 2, (A[1] + B[1] - C[1] - D[1]) / 2) + 0.5 * ((C[2] + D[2]) / 2 - low(...A))), n = Math.round(area * much * (near ? 1 : 0.3));
    for (let e = 0; e < n; e++, i++) { const v = chance(i * 2.17 + 5) ** 1.6; if (i % 5 < (v > 0.5 ? 2 : 0) + (A[1] < -W && B[0] < 9 ? 2 : 0)) continue; const [u, o, y] = at(chance(i * 1.31 + 2), v), tall = size * (0.6 + 0.62 * chance(i * 3.7)) * (0.75 + 0.35 * v), up = Math.max(0, y - low(u, o) - tall * 0.6); put('fern', u, o, tall * (near ? 1 : 1.3), i, up); }
    if (m.level > 1) for (let t = 0, step = (near ? (A[1] < -W && B[0] < 9 ? 0.8 : 0.45) : 2) / Math.hypot(B[0] - A[0], B[1] - A[1]); t < 1; t += step, i++) { const [u, o] = at(t, 0.05 + 0.12 * chance(i * 1.9)); put('bramble', u, o, 0.38 + 0.25 * chance(i * 2.7), i, 0.06 + 0.12 * chance(i)); } // brambles round its foot
  } };
  bank([[11.75, 0.3], [12.4, -0.5], [12.55, -2.6], [12.5, -4.7], [12.45, -6.3], [12.05, -7.4], [11.5, -7.9], [10.6, -8.5], [8.5, -8.9], [5, -9], [1.2, -8.8]], [[11.22, 0, 11.05], [11.25, -0.6, 11.5], [11.25, -2.4, 11.7], [11.25, -4.2, 11.85], [11.2, -5.6, 11.75], [10.9, -5.8, 11.75], [10.4, -5.85, 11.8], [9.6, -5.85, 11.9], [7.5, -5.85, 12.1], [4.5, -5.85, 12.35], [1.2, -5.85, 12.5]], 7, 0.76); // under the lane's gable, round its corner and up the bank to the north
  bank([[-0.7, 3], [2, 2.95], [4.4, 2.6], [6.4, 2.1], [8.2, 1.5], [9.2, 0.95]], [[-0.4, 0.2, 12.15], [2, 0.2, 11.8], [4.4, 0.25, 11.25], [6.4, 0.2, 11.25], [8, 0.2, 10.95], [9.1, 0.2, 10.7]], 9, 0.8); // along the south wall
  // brambles: before the window's right side, and a mound of them at the lane's corner, over the foot of the pipe and the gate's post
  for (let k = 0; k < (near ? 15 : 3); k++) put('bramble', 6.7 + 2.9 * chance(k * 1.7 + 1), 0.35 + 0.95 * chance(k * 2.9 + 3), 0.4 + 0.2 * chance(k), i++, 0.36);
  for (let k = 0; k < (near ? 17 : 5); k++) { const t = chance(k * 2.3 + 4), r = 0.75 * Math.sqrt(chance(k * 1.9 + 7)); put('bramble', 11.05 + Math.cos(t * 6.283) * r, 0.5 + Math.sin(t * 6.283) * r * 0.9, 0.5 + 0.2 * chance(k * 5.1), i++, 0.42 * (1 - r)); }
  plant(m.mesh, rows, near ? 3 : 1, true);
  plant(m.mesh, own.gardens.forge, near ? 3 : 1, true); // the shrub's skirts by the gate's hinge
  if (fine) crag(m, f.at(11.97, -8.1, 0), 0.34, 11.2, 5, TONES.slice(3, 7).map((t) => t.color)); // the boulder at the lanes' corner
}

export const THE_FORGE = { 232451869: (mesh, level, b, Maker) => {
  const m = new Maker(mesh, level); walls(m); roof(m); stack(m, L - 0.5, L - 0.005, MID - 0.27, MID + 0.36, RIDGE - 0.33, [[0.42, 0.55, 0.52], [0.36, 0.45, 0], [0.27, 0, 0]], 3); stack(m, 0.6, 1.45, MID - 0.3, MID + 0.27, RIDGE - 0.35, [[0.42, 0.6, 0], [0.42, 0, 0]], 9, 0.3); round(m);
} };
