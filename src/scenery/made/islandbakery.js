// The Island Bakery, Higher Town, St Martin's: the café under grey corrugated sheets with the red-tiled barn on its end, and the two old barns behind it.
// Read from P1708 (the front), P1709 (the whole back, over the field), P1710 (the hanging sign and the wall close to) and P1049 (the board on the grass), solved together with the laser survey; P54 for the slated barn's front.
// F is the bakery: u along the front from its south-east end, o out from the front wall. S is the small tiled barn's gable, T the slated barn's front. Heights are metres over mean sea.
// Judged: the north-west end of the bakery, the lintel's depth, the café's inside but for its rafters and ceiling, the posts of the board, the back and far end of the slated barn and how its doors are made, the tiled barn's far end.
import { PAINTS, block, chance, corrugated, glazing, gutter, pipe, ridge, rolltiles, tub } from '../kit.js';
import { Frame, Maker, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { plant } from '../garden.js';
import { boulderWall } from '../drywall.js';
import { blunt, fitted, hewn, oldwall } from '../hewn.js';
import { oldBoards } from '../recipes.js';
import { lettering } from './lettering.js';
import own from './own.gen.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, like = 'white') => ({ ...PAINTS[like], color: lin(hex) });
const F = new Frame(3007.387, -5561.26, -0.4699, -0.8827), S = new Frame(2992.834, -5578.135, 0.8518, -0.5239), T = new Frame(2987.121, -5589.623, 0.8465, -0.5324);
const WHITE = gloss(0xe9e8e2), BLACK = gloss(0x202124, 'black'), RUST = of('concrete', 0x3a2a24), IRON = gloss(0x2b2422, 'black'), LEAD = of('render', 0x8f9496), LIME = of('render', 0xdcd9d0), DARK = of('render', 0x17181a), MORTAR = of('concrete', 0xb3a996);
const wall = (tones, mortar, far, more = {}) => ({ tones: tones.map(lin), mortar: of('concrete', mortar), far: of('rubble', far), lay: fitted, size: [0.4, 0.19], big: 0.25, small: 0.3, joint: 0.022, quoins: ['left', 'right'], pale: 0.3, cell: 0.08, ...more });
// Grey granite in broad pale lime on the lane side; the same stone browner over the field; the gables, which the sun gets, tan.
const GREY = wall([0x918b80, 0x857f75, 0x9a9387, 0x7d776d, 0x958a7a, 0xa39b8d], 0xaca292, 0x80858a), BROWN = wall([0x8c7d68, 0x7c6e5b, 0x9a8b74, 0x6f6353, 0x857661, 0xa4967f], 0x85765f, 0x8a7b66, { size: [0.44, 0.21], joint: 0.018, pale: 0.25, cell: 0.1 }), TAN = wall([0xa3937a, 0x94856c, 0xb1a188, 0x877963, 0x9c8a6e, 0xb8aa92], 0xa79a82, 0xa0907a, { cell: 0.1 });
const LANE = { ...GREY, size: [0.37, 0.19], joint: 0.024, pale: 0.42, cell: 0.05, quoins: ['left', 'right'] };
// From further off than the stones can be told apart the wall is one sheet of rubble.
const stone = (m, f, { o = 0, ...w }, how, seed) => { const c = f.at(0, o, 0), g = new Frame(c[0], c[2], ...f.t); if (m.level > 2) oldwall(m, g, w, { ...how, seed }); else m.wall(g, { ...w, look: how.far }); };
const box = (m, f, ...q) => (m.level > 2 ? block(m, f, ...q, { c: 0.006, back: true }) : m.box(f, ...q, { under: true, back: true }));
const set = (m, f, rows) => plant(m.mesh, rows.map(([kind, u, o, y, size, turn = 0]) => { const [x, , z] = f.at(u, o, 0); return [kind, x, z, y, size, turn + Math.atan2(f.n[1], f.n[0]), 0]; }), m.level, true);
// An end wall across a house at u, looking along `way`, its top a line of [o, y].
function side(m, f, u, way, line, how, seed, foot, holes = []) {
  const g = f.across(u, 0, way), s = -way, top = line.map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]), w = { u0: top[0][0], u1: top.at(-1)[0], y0: foot, top, holes: holes.map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) })) };
  if (how.tones) stone(m, g, w, how, seed); else m.wall(g, { ...w, look: how });
}
// A long window of many lights in one broad white frame. lights: [from, to, whether it opens]; posts of whatever width is left stand between them. The glass is one sheet, as there is one room behind.
function lights(m, f, o, { u0, u1, y0, y1, low, head, list, seed }) {
  if (m.level < 1) { m.flat(f, [[u0, o, y0], [u1, o, y0], [u1, o, y1], [u0, o, y1]], [0, 1, 0], of('render', 0x8d9294)); return; }
  glazing(m, f, o, { u0, u1, y0, top: [[u0, y1], [u1, y1]], look: WHITE, w: 0.05, seed }); const B = (a, b, c, d, t = 0.022) => box(m, f, a, b, o - 0.03, o + t, c, d, WHITE);
  B(u0, u1, y0, low); B(u0, u1, head, y1); let at = u0; for (const [a, b, opens] of list) { B(at, a, low, head); at = b; if (opens && m.level > 2) for (const q of [[a - 0.045, a, low - 0.045, head + 0.045], [b, b + 0.045, low - 0.045, head + 0.045], [a, b, low - 0.045, low], [a, b, head, head + 0.045]]) box(m, f, q[0], q[1], o + 0.02, o + 0.042, q[2], q[3], WHITE); } B(at, u1, low, head);
}

const R = { mid: -2.59, top: 33.62, a: 1.06, b: 8.22, front: [0.2, 31.56], back: [-4.95, 31.54], rear: -4.75 }, Q = { mid: -2.54, top: 34.66, a: 8.2, b: 13.85, front: [0.22, 32.72], back: [-4.86, 32.7], rear: -4.66 };
const on = (r, o, drop = 0) => { const e = o > r.mid ? r.front : r.back; return r.top + ((e[1] - r.top) * (o - r.mid)) / (e[0] - r.mid) - drop; };
const gable = (r, drop) => [[r.rear, on(r, r.rear, drop)], [r.mid, r.top - drop], [0, on(r, 0, drop)]];

function cafe(m) {
  const f = F, W = F.back(0, 0), fine = m.level > 1, near = m.level > 2, foot = 28.9, { a, b, rear } = R, d0 = 2.8, d1 = 3.62, TH = 29.36;
  // the front: a pier of stone, the door, and the long window to the barn
  stone(m, f, { u0: a, u1: b, y0: foot, top: [[a, 31.46], [b, 31.46]], holes: [{ u0: d0, u1: 3.75, y0: TH, y1: 31.4, style: null, deep: 0.12, sill: false }, { u0: 3.75, u1: b, y0: 30.15, y1: 31.4, style: null, deep: 0.06, sill: false }] }, LANE, 3);
  lights(m, f, 0.0, { u0: 3.75, u1: 8.2, y0: 30.15, y1: 31.42, low: 30.27, head: 31.32, seed: 91, list: [[3.9, 4.27, 1], [4.42, 4.79], [4.86, 5.24], [5.39, 5.75, 1], [6.06, 6.4, 1], [6.52, 6.89], [6.97, 7.38], [7.52, 7.9, 1]] });
  side(m, f, a, -1, gable(R, 0.06), of('render', 0xb7a88e), 0, foot);
  stone(m, W, { u0: -b, u1: -a, o: -rear, y0: foot, top: [[-b, 31.42], [-a, 31.42]], holes: [{ u0: -b, u1: -1.3, y0: 29.92, y1: 31.4, style: null, deep: 0.06, sill: false }] }, BROWN, 5);
  lights(m, W, -rear, { u0: -b, u1: -1.3, y0: 29.92, y1: 31.42, low: 30.08, head: 31.27, seed: 92, list: [[7.68, 8.07, 1], [7.1, 7.58], [6.62, 7.05], [6.13, 6.5, 1], [5.4, 5.78, 1], [4.85, 5.3], [4.32, 4.77], [3.83, 4.2, 1], [3.15, 3.53, 1], [2.6, 3.04], [2.04, 2.42, 1], [1.5, 1.92]].map(([p, q, k]) => [-q, -p, k]) });
  for (const [o, y, t] of [[0.0, 31.4, 0.2], [rear, 31.38, 0.2]]) box(m, o ? W : f, o ? -b : a - 0.06, o ? -a + 0.06 : b, (o ? -o : o) - 0.02, (o ? -o : o) + 0.05, y, y + t, WHITE);
  // the roof: two sheets to a slope, the upper lapping over the lower
  const SHEET = of('sheet', 0x908d85), u0 = a - 0.04, u1 = b - 0.02, wave = { pitch: 0.08, deep: 0.022, vary: 0.1 };
  for (const [end, s] of [[R.front, 1], [R.back, -1]]) {
    const o = end[0] + s * 0.03, y = on(R, o), mo = (R.mid + o) / 2, my = on(R, mo), lo = mo - s * 0.08, slope = (R.top - end[1]) / Math.abs(end[0] - R.mid);
    if (near) { corrugated(m, f, { u0, u1, o0: lo, y0: on(R, lo), o1: o, y1: y }, SHEET, { ...wave, seed: 2 + s }); corrugated(m, f, { u0, u1, o0: R.mid, y0: R.top + 0.012, o1: mo, y1: my + 0.014 }, SHEET, { ...wave, seed: 5 + s }); } else corrugated(m, f, { u0, u1, o0: R.mid, y0: R.top, o1: o, y1: y }, SHEET, wave);
    if (near) for (const t of [0.1, 0.44, 0.56, 0.93]) for (let i = 1; i < 24; i++) { const u = u0 + 0.04 + Math.round(((u1 - u0) * (i - 0.5)) / 24 / 0.08) * 0.08, p = R.mid + (o - R.mid) * t, h = on(R, p) + 0.022 * Math.hypot(1, slope) + 0.004; m.mesh.bar(f.at(u, p, h - 0.01), f.at(u, p + s * 0.006, h + 0.012), 0.01, RUST, 5); }
    if (fine) m.flat(f, [[u0, R.mid, R.top + 0.06], [u1, R.mid, R.top + 0.06], [u1, R.mid + s * 0.2, R.top + 0.06 - 0.2 * slope + 0.01], [u0, R.mid + s * 0.2, R.top + 0.06 - 0.2 * slope + 0.01]], [0, s, 1], of('concrete', 0x7f7e7b));
    // white bargeboard over the old shed; lime run along the barn's gable
    if (fine) { const P = (u, p, h) => [u, p, on(R, p) + h]; m.flat(f, [P(u0 - 0.01, R.mid, 0.05), P(u0 - 0.01, o, 0.05), P(u0 - 0.01, o, -0.17), P(u0 - 0.01, R.mid, -0.17)], [-1, 0, 0], WHITE); m.flat(f, [P(u0 - 0.01, R.mid, -0.17), P(u0 - 0.01, o, -0.17), P(a, o, -0.17), P(a, R.mid, -0.17)], [0, 0, -1], WHITE); m.flat(f, [P(b - 0.012, R.mid, 0.2), P(b - 0.012, o - s * 0.1, 0.2), P(b - 0.14, o - s * 0.1, 0.075), P(b - 0.14, R.mid, 0.075)], [-1, 0, 1], s > 0 ? MORTAR : LEAD); }
    const G = s > 0 ? f : W, k = s > 0 ? [u0, u1] : [-u1, -u0]; if (near) gutter(m, G, k[0], k[1] + (s > 0 ? 0.25 : 0), Math.abs(o) - 0.03, y + 0.0, BLACK); else if (fine) box(m, G, k[0], k[1], Math.abs(o) - 0.03, Math.abs(o) + 0.08, y - 0.06, y + 0.02, BLACK);
  }
  if (!fine) { m.flat(f, [[d0, -0.1, TH], [3.76, -0.1, TH], [3.76, -0.1, 31.42], [d0, -0.1, 31.42]], [0, 1, 0], DARK); return; }
  // the doorway: white posts and head, the lower leaf standing open inside
  box(m, f, d1, 3.76, -0.12, 0.03, TH, 31.42, WHITE); box(m, f, d0, d1, -0.12, 0.02, 31.27, 31.42, WHITE); box(m, f, d0, d0 + 0.05, -0.12, 0.0, TH, 31.27, WHITE); box(m, f, d0 - 0.1, 3.8, -0.12, 0.25, 29.15, TH, of('concrete', 0x7d4a3e));
  room(m); const A = f.across(3.57, 0, 1); box(m, A, 0.12, 0.9, -0.02, 0.025, TH + 0.02, 30.3, WHITE);
  // on the pier: a turquoise plaque, a wicker cone, the white meter cupboard
  const disc = (r, o, look) => m.flat(f, Array.from({ length: near ? 28 : 12 }, (_, i) => [2.35 + Math.cos((i * 6.2832) / (near ? 28 : 12)) * r, o, 30.9 + Math.sin((i * 6.2832) / (near ? 28 : 12)) * r]), [0, 1, 0], look); const TURQ = gloss(0x2d8ea3);
  m.mesh.bar(f.at(2.35, 0.0, 30.9), f.at(2.35, 0.04, 30.9), 0.14, TURQ, near ? 28 : 10); disc(0.139, 0.041, TURQ); if (near) for (const u of [-0.115, 0.115]) m.mesh.bar(f.at(2.35 + u, 0.04, 30.9), f.at(2.35 + u, 0.046, 30.9), 0.008, LEAD, 8);
  box(m, f, 1.75, 2.15, 0, 0.16, 29.5, 30.28, gloss(0xd6cfbd)); if (near) { box(m, f, 1.78, 2.12, 0.158, 0.168, 29.54, 30.24, gloss(0xdcd5c4)); basket(m, 2.14, 0.13, 31.08); }
  pipe(m, f, 8.44, 0, 29.3, 31.36, BLACK);
}
// What the open door and the long windows show of the inside: a red-brown floor, white walls, and a white ceiling on brown rafters (P1049).
function room(m) {
  const f = F, inner = of('render', 0xe4e0d6), floor = of('concrete', 0x7b6a5a), BEAM = of('boards', 0x6d4a33), y0 = 29.38, a = 1.25, b = 8.1, p = -0.3, q = -4.68, low = 31.38, peak = 32.75, mid = -2.5;
  m.flat(f, [[a, 0, y0], [b, 0, y0], [b, q, y0], [a, q, y0]], [0, 0, 1], floor); for (const [u, w] of [[a, 1], [b, -1]]) m.flat(f, [[u, p, y0], [u, q, y0], [u, q, low], [u, mid, peak], [u, p, low]], [w, 0, 0], inner);
  m.flat(f, [[a, q, y0], [b, q, y0], [b, q, 29.92], [a, q, 29.92]], [0, 1, 0], inner); for (const [o, w] of [[p + 0.3, -1], [q, 1]]) m.flat(f, [[a, o, low], [b, o, low], [b, mid, peak], [a, mid, peak]], [0, w, -1], inner);
  m.flat(f, [[a, -0.13, y0], [2.8, -0.13, y0], [2.8, -0.13, low], [a, -0.13, low]], [0, -1, 0], inner); for (let u = a + 0.7; u < b; u += 1.15) { m.mesh.bar(f.at(u, 0, low - 0.02), f.at(u, mid, peak - 0.05), 0.05, BEAM, 4); m.mesh.bar(f.at(u, q, low - 0.02), f.at(u, mid, peak - 0.05), 0.05, BEAM, 4); m.mesh.bar(f.at(u, -1.1, 32.0), f.at(u, -3.9, 32.0), 0.045, BEAM, 4); }
  box(m, f, 4.4, 7.6, -2.6, -1.9, y0, 30.3, inner); box(m, f, 4.3, 7.7, -2.65, -1.85, 30.3, 30.35, BEAM);
}
// A cone of wicker with dry grass in it, hung on the wall by the door.
function basket(m, u, o, y) {
  const looks = [0x7d5535, 0x8d6440, 0x6b472c].map((h) => of('render', h)), n = 26, rows = 15, at = (i, k) => { const a = (i / n) * 6.2832, r = 0.11 * (k / rows) ** 0.8 + 0.006; return F.at(u + Math.cos(a) * r, o + Math.sin(a) * r, y - 0.28 + 0.3 * (k / rows)); };
  m.mesh.bar(F.at(u, o, y - 0.27), F.at(u, o, y), 0.045, looks[2], 8); for (let k = 1; k <= rows; k++) for (let i = 0; i < n; i++) m.mesh.bar(at(i, k), at(i + 1, k + 0.35), k === rows ? 0.009 : 0.006, looks[(i + k) % 3], 4);
  for (let i = 0; i < 34; i++) { const a = i * 2.4, r = 0.1 * chance(i), t = 0.1 + 0.16 * chance(i + 9); m.mesh.bar(F.at(u + Math.cos(a) * r, o + Math.sin(a) * r, y - 0.02), F.at(u + Math.cos(a) * r * 2.3 + 0.03, o + Math.sin(a) * r * 1.6, y + t), 0.003, looks[i % 2], 3); }
}

const ORANGE = [0x94563f, 0x824a37, 0xa05f45, 0x8a5240, 0x774536, 0xa86a4f].map(lin), PALE = { color: lin(0xcdb9a6), much: 0.2 };
function barn(m) {
  const f = F, W = F.back(0, 0), fine = m.level > 1, near = m.level > 2, foot = 28.9, { a, b, rear } = Q, big = { u0: -11.96, u1: -10.2, y0: 29.9, y1: 32.52 };
  stone(m, f, { u0: a, u1: b, y0: foot, top: [[a, 32.7], [b, 32.7]], holes: [{ u0: 8.7, u1: 9.5, y0: 29.45, y1: 30.97, style: near ? null : 'door', leaf: 'boards', paint: WHITE, deep: 0.16, sill: false }] }, LANE, 11);
  stone(m, W, { u0: -b, u1: -a, o: -rear, y0: foot, top: [[-b, 32.68], [-a, 32.68]], holes: [{ ...big, style: null, deep: 0.05, sill: false }] }, BROWN, 13);
  side(m, f, a, -1, gable(Q, 0.07), TAN, 17, 31.1); side(m, f, b, 1, gable(Q, 0.07), { ...LANE, cell: 0.1 }, 19, foot);
  // the roof: double roman tiles, red strips up the gables, round ridge tiles
  const far = of('pantile', 0xb0664a), tiles = { u0: a, u1: b + 0.05, mid: Q.mid, ridge: Q.top, wide: 0.335, courses: 11, tones: ORANGE, lichen: PALE, far }, CLAY = of('concrete', 0xa9573c);
  for (const [e, s] of [[Q.front, 1], [Q.back, -1]]) {
    rolltiles(m, f, { ...tiles, o: e[0], y: e[1], seed: 7 + s }); for (const [u, w] of [[a - 0.005, -1], [b + 0.055, 1]]) { const P = (v, p, h) => [v, p, on(Q, p) + h]; m.flat(f, [P(u, Q.mid, 0.05), P(u, e[0], 0.05), P(u, e[0], -0.1), P(u, Q.mid, -0.1)], [w, 0, 0], CLAY); if (fine) m.flat(f, [P(u, Q.mid, 0.052), P(u, e[0], 0.052), P(u - w * 0.09, e[0], 0.052), P(u - w * 0.09, Q.mid, 0.052)], [0, s, 1], CLAY); }
    const G = s > 0 ? f : W, k = s > 0 ? [a, b + 0.05] : [-b - 0.05, -a], e0 = Math.abs(s > 0 ? 0 : rear); if (!fine) continue; box(m, G, k[0], k[1], e0 - 0.02, e0 + 0.11, 32.56, 32.7, WHITE); if (near) gutter(m, G, ...k, e0 + 0.115, e[1] - 0.03, BLACK); else box(m, G, ...k, Math.abs(e[0]) - 0.06, Math.abs(e[0]) + 0.05, e[1] - 0.09, e[1], BLACK);
  }
  if (fine) ridge(m, f, a - 0.04, b + 0.06, Q.mid, Q.top + 0.055, 0.72, CLAY, { long: 0.44 });
  // the big window on the field: three lights over three, the word between them on a white board
  const B = -rear, L = (y0, y1, low, head, mid, seed) => lights(m, W, B, { u0: big.u0, u1: big.u1, y0, y1, low, head, seed, list: [[-11.77, -11.43, 1], [-11.3, -10.87], [-10.77, -10.42, 1]] });
  L(29.9, 31.3, 30.1, 31.21, 0, 93); L(31.6, 32.52, 31.74, 32.47, 0, 94); box(m, W, big.u0 - 0.02, big.u1 + 0.02, B - 0.04, B + 0.03, 31.27, 31.64, WHITE); if (!fine) return; box(m, W, big.u0 - 0.03, big.u1 + 0.03, B, B + 0.05, 31.25, 31.285, WHITE); lettering(m, W, 'bakery back', { mid: -11.08, o: B + 0.033, y: 31.345, high: 0.225, wide: 1.66, look: gloss(0x17171b, 'black') });
  const hopper = (G, u, o, y) => { box(m, G, u - 0.14, u + 0.14, o + 0.01, o + 0.19, y, y + 0.17, BLACK); box(m, G, u - 0.155, u + 0.155, o, o + 0.205, y + 0.13, y + 0.165, BLACK); };
  hopper(f, 8.48, 0.0, 31.35); pipe(m, f, 8.56, 0, 31.46, 32.64, BLACK, 0.17); hopper(W, -8.45, B, 31.25); pipe(m, W, -8.57, B, 31.9, 32.62, BLACK, B + 0.17); pipe(m, W, -8.45, B, 29.2, 31.28, BLACK); m.mesh.bar(W.at(-8.57, B + 0.055, 32.03), W.at(-8.46, B + 0.055, 31.4), 0.034, BLACK, 10);
  if (!near) return;
  // a string of small lamps round the lower lights, unlit by day
  { const path = [[big.u0 + 0.02, 30.0], [big.u0 + 0.02, 31.22], [big.u1 - 0.02, 31.22], [big.u1 - 0.02, 30.0]], n = [22, 30, 22]; for (let k = 0; k < 3; k++) for (let i = 0; i < n[k]; i++) { const t = (i + 0.5) / n[k], q = path[k].map((v, d) => v + (path[k + 1][d] - v) * t), r = path[k].map((v, d) => v + (path[k + 1][d] - v) * (t + 1 / n[k])), o = B + 0.032, dy = (v) => 0.012 * chance(v + k * 31); m.mesh.bar(W.at(q[0], o, q[1] - dy(i)), W.at(r[0], o, r[1] - dy(i + 1)), 0.003, BLACK, 3); m.mesh.bar(W.at(q[0], o, q[1] - dy(i)), W.at(q[0] + 0.008, o + 0.012, q[1] - dy(i) - 0.024), 0.008, BLACK, 5); } }
  // the door under its one great stone
  hewn(m, f, blunt(8.53, 10.12, 30.95, 31.28, 5), { color: lin(0x77736b) }, { seed: 41, out: 0.05, pale: 0.35, cell: 0.03 }); m.flat(f, [[8.55, 0.04, 30.955], [10.1, 0.04, 30.955], [10.1, -0.16, 30.955], [8.55, -0.16, 30.955]], [0, 0, -1], GREY.mortar);
  const D = -0.13; box(m, f, 8.7, 8.76, D - 0.03, D + 0.03, 29.45, 30.95, WHITE); box(m, f, 9.4, 9.5, D - 0.03, D + 0.03, 29.45, 30.95, WHITE); box(m, f, 8.76, 9.4, D - 0.03, D + 0.03, 30.89, 30.95, WHITE); oldBoards(m, f, { u0: 8.76, u1: 9.4, o: D - 0.03, y0: 29.47, y1: 30.89, wide: 0.11, gap: 0.004, wood: [0xe6e5df, 0xe1e0d9, 0xe9e8e3], loose: 0.15, nails: false, seed: 4 });
  box(m, f, 8.76, 9.4, D - 0.01, D + 0.012, 30.66, 30.76, WHITE); m.mesh.bar(f.at(8.84, D + 0.0, 30.15), f.at(8.84, D + 0.05, 30.15), 0.02, BLACK, 8); hanging(m); word(m);
}
// The gilded ear of wheat: leaves as [u, y, which way its tip points, in degrees], then its stalk; drawn on a board 1 wide.
const EAR = [[0.23, 0.765, 160], [0.345, 0.79, 97], [0.3, 0.68, 215], [0.48, 0.73, 92], [0.41, 0.62, 205], [0.605, 0.65, 98], [0.5, 0.535, 188], [0.69, 0.55, 82], [0.565, 0.445, 178], [0.755, 0.405, 72], [0.61, 0.345, 170]];
function ear(m, f, o, place, size, look, turn = 0) {
  const leaf = ([u, y, deg]) => { const a = ((deg + turn) * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), P = (k, v) => { const p = place(u, y), x = k * 0.115 * size, w = v * 0.05 * size; return [p[0] + c * x - s * w, o, p[1] + s * x + c * w]; }; m.flat(f, [P(-1, 0), P(-0.6, 0.72), P(0, 1), P(0.55, 0.66), P(1, 0), P(0.55, -0.66), P(0, -1), P(-0.6, -0.72)], [0, 1, 0], look); };
  EAR.forEach(leaf); const line = [[0.7, 0.17], [0.71, 0.3], [0.66, 0.42], [0.58, 0.54], [0.48, 0.63], [0.38, 0.69]].map(([u, y]) => place(u, y)); for (let i = 1; i < line.length; i++) { const [p, q] = [line[i - 1], line[i]], l = Math.hypot(q[0] - p[0], q[1] - p[1]), w = 0.008 * size, n = [(-(q[1] - p[1]) / l) * w, ((q[0] - p[0]) / l) * w]; m.flat(f, [[p[0] + n[0], o, p[1] + n[1]], [q[0] + n[0], o, q[1] + n[1]], [q[0] - n[0], o, q[1] - n[1]], [p[0] - n[0], o, p[1] - n[1]]], [0, 1, 0], look); }
}
// The sign that hangs square to the wall: cream with a gold line round it, in a rusty frame; its bracket.
function hanging(m) {
  const at = 9.41, a = 0.15, b = 0.76, y0 = 31.34, y1 = 32.05, CREAM = gloss(0xddcba6), GOLD = gloss(0x9a7238);
  for (const way of [-1, 1]) {
    const g = F.across(at, 0, way), s = -way, u0 = Math.min(s * a, s * b), u1 = Math.max(s * a, s * b), w = u1 - u0, h = y1 - y0; m.flat(g, [[u0, 0.012, y0], [u1, 0.012, y0], [u1, 0.012, y1], [u0, 0.012, y1]], [0, 1, 0], CREAM);
    for (const q of [[u0, u1, y0, y0 + 0.02], [u0, u1, y1 - 0.02, y1], [u0, u0 + 0.02, y0, y1], [u1 - 0.02, u1, y0, y1]]) box(m, g, q[0], q[1], -0.001, 0.024, q[2], q[3], RUST);
    const e = 0.055, t = 0.0035; for (const q of [[u0 + e, u1 - e, y0 + e, y0 + e + t], [u0 + e, u1 - e, y1 - e - t, y1 - e], [u0 + e, u0 + e + t, y0 + e, y1 - e], [u1 - e - t, u1 - e, y0 + e, y1 - e]]) m.flat(g, [[q[0], 0.0135, q[2]], [q[1], 0.0135, q[2]], [q[1], 0.0135, q[3]], [q[0], 0.0135, q[3]]], [0, 1, 0], GOLD);
    for (const u of [u0 + 0.04, u1 - 0.04]) for (const y of [y0 + 0.04, y1 - 0.04]) m.mesh.bar(g.at(u, 0.012, y), g.at(u, 0.017, y), 0.007, RUST, 8); ear(m, g, 0.014, (u, y) => [u0 + u * w, y0 + y * h], w, GOLD);
  }
  const bar = (p, q, r = 0.014) => m.mesh.bar(F.at(at, ...p), F.at(at, ...q), r, IRON, 6); bar([0, 32.2], [0.86, 32.2], 0.018); for (const o of [0.24, 0.68]) { bar([o, 32.2], [o, 32.04], 0.01); for (const y of [32.07, 32.12, 32.165]) bar([o - 0.014, y], [o + 0.014, y], 0.011); } box(m, F, at - 0.022, at + 0.022, 0, 0.022, 32.02, 32.48, IRON); box(m, F, at - 0.14, at + 0.14, 0, 0.018, 32.17, 32.215, IRON);
  bar([0.02, 32.46], [0.11, 32.43], 0.008); bar([0.11, 32.43], [0.09, 32.38], 0.008);
}
// BAKERY in bent iron rod, standing on the bracket: strokes of each letter in its own square.
const ROD = [
  [[0.1, 0.05], [0.3, 1]], [[0.12, 0.92], [0.5, 1], [0.66, 0.84], [0.55, 0.62], [0.24, 0.55]], [[0.24, 0.55], [0.6, 0.48], [0.7, 0.26], [0.5, 0.05], [0.1, 0.05], [0, 0.16]], 0,
  [[0, 0.14], [0.08, 0], [0.24, 0.14], [0.52, 1], [0.66, 0.12], [0.8, 0], [0.92, 0.1]], [[0.28, 0.4], [0.62, 0.4]], 0, [[0.16, 0], [0.3, 1], [0.18, 0.9]], [[0.84, 0.95], [0.72, 0.98], [0.24, 0.48], [0.66, 0.06], [0.84, 0.02], [0.94, 0.14]], 0,
  [[0.8, 0.86], [0.6, 1], [0.32, 0.9], [0.3, 0.64], [0.56, 0.54]], [[0.56, 0.54], [0.22, 0.44], [0.16, 0.14], [0.44, 0], [0.76, 0.12]], 0, [[0.14, 0], [0.3, 1]], [[0.1, 0.9], [0.5, 1], [0.7, 0.8], [0.56, 0.56], [0.24, 0.5]], [[0.3, 0.5], [0.62, 0.08], [0.78, 0], [0.9, 0.12]], 0,
  [[0.04, 0.88], [0.16, 1], [0.26, 0.86], [0.32, 0.5], [0.48, 0.38], [0.66, 0.5]], [[0.96, 1.12], [0.84, 1.06], [0.66, 0.5], [0.5, 0.06], [0.3, 0]],
];
function word(m) { let k = 0; for (const s of ROD) { if (!s) { k++; continue; } for (let i = 1; i < s.length; i++) { const P = ([x, y]) => F.at(9.41, 0.08 + k * 0.132 + x * 0.118, 32.215 + y * 0.165); m.mesh.bar(P(s[i - 1]), P(s[i]), 0.0062, IRON, 6); } } }

// The board on the grass by the path (P1049), cut and gilded like stone, on two posts. C is its face.
const C = (() => { const a = [1.13, 2.06], b = [1.66, 2.86], p = F.at(a[0], a[1], 0), q = F.at(b[0], b[1], 0); return new Frame(p[0], p[2], q[0] - p[0], q[2] - p[2]); })();
function board(m) {
  const f = C, W = 0.96, y0 = 29.68, H = 0.57, X = (x) => ((x - 205) / 655) * W, Y = (x, y) => y0 + H * (1 - (y - (322 - ((x - 230) * 45) / 608)) / (378 - ((x - 230) * -40) / 608)), STONE = gloss(0xcbc7bc), CUT = gloss(0xbd9f78), PLAIN = gloss(0x8d8678), POST = of('boards', 0x8d8272);
  box(m, f, 0, W, -0.03, 0, y0, y0 + H, STONE); for (const u of [0.09, W - 0.15]) box(m, f, u, u + 0.06, -0.09, -0.03, 28.95, y0 + H - 0.06, POST); if (m.level < 2) return;
  const say = (name, x0, x1, top, foot, look, wide = true) => { const c = (x0 + x1) / 2; lettering(m, f, name, { mid: X(c), o: 0.0015, y: Y(c, foot), high: Y(c, top) - Y(c, foot), wide: wide ? X(x1) - X(x0) : undefined, look }); };
  say('bakery island', 372, 680, 360, 420, CUT); say('bakery bakery', 370, 750, 437, 499, CUT); say('bakery open', 293, 763, 528, 548, PLAIN); say('bakery freshly', 435, 595, 601, 621, PLAIN); say('bakery breads', 300, 752, 631, 652, PLAIN);
  { const c = [X(329), Y(329, 430)], k = Math.cos(0.42), s = Math.sin(0.42), g = { t: f.t, n: f.n, at: (u, o, y) => f.at(c[0] + u * k - y * s, o, c[1] + u * s + y * k) }; lettering(m, g, 'bakery the', { mid: 0, o: 0.0015, y: 0, high: 0.052, wide: 0.118, look: CUT }); }
  for (const [x, y, t, w] of [[723, 378, 12, 1], [322, 485, 0, -1]]) { const g = w > 0 ? f : { t: f.t.map((v) => -v), n: f.n, at: (u, o, h) => f.at(-u, o, h) }, c = X(x) * w, h = Y(x, y), z = 0.125; ear(m, g, 0.0015, (u, v) => [c + (u - 0.5) * z, h + (v - 0.55) * z], z * 1.0, CUT, t * 0); }
  for (const [x, y] of [[247, 341], [517, 321], [818, 298], [843, 686], [212, 688]]) m.mesh.bar(f.at(X(x), 0, Y(x, y)), f.at(X(x), 0.005, Y(x, y)), 0.008, LEAD, 10);
}
// A picnic table of red-brown planks, its benches bolted to the crossed legs (P1708, P1049), longways to the front.
function table(m, u, o, y, long = 1.75, turn = 0) {
  const c = F.at(u, o, 0), k = Math.cos(turn), s = Math.sin(turn), g = new Frame(c[0], c[2], F.t[0] * k + F.n[0] * s, F.t[1] * k + F.n[1] * s), h = long / 2, near = m.level > 2, looks = [0x694439, 0x724b3f, 0x5f3d34].map((x) => of('boards', x)), B = (i, ...q) => (near ? block(m, g, ...q, looks[i % 3], { c: 0.006, back: true }) : m.box(g, ...q, looks[i % 3], { under: true, back: true }));
  if (near) for (let i = 0; i < 5; i++) B(i, -h, h, -0.36 + i * 0.146, -0.224 + i * 0.146, y + 0.715, y + 0.755); else B(0, -h, h, -0.36, 0.36, y + 0.71, y + 0.755); for (const e of [-0.72, 0.72]) for (const q of near ? [-0.075, 0.075] : [0]) B(q > 0 ? 1 : 2, -h, h, e + q - (near ? 0.07 : 0.145), e + q + (near ? 0.07 : 0.145), y + 0.41, y + 0.45);
  for (const e of [-h + 0.28, h - 0.28]) { B(1, e - 0.022, e + 0.022, -0.8, 0.8, y + 0.3, y + 0.41); B(2, e - 0.022, e + 0.022, -0.34, 0.34, y + 0.63, y + 0.715); for (const w of [-1, 1]) m.mesh.bar(g.at(e + 0.05, w * 0.27, y + 0.7), g.at(e + 0.05, w * 0.66, y - 0.02), 0.048, looks[0], 4); m.mesh.bar(g.at(e, 0, y + 0.35), g.at(e * 0.2, 0, y + 0.7), 0.034, looks[1], 4); }
}
function outside(m) {
  plant(m.mesh, own.gardens.islandbakery.filter((r) => m.level > 1 || r[4] > 1.6), m.level); board(m); if (m.level < 2) return;
  for (const [u, o, y, t] of [[7.1, 1.75, 29.4, 0], [9.7, 1.8, 29.5, 0.02], [12.3, 1.7, 29.7, -0.03], [15.9, 1.6, 30.0, 0.05]]) table(m, u, o, y, 1.75, t);
  // between the barns: old boards for a gate, then the dry wall along the field
  const W = F.back(0, 0), G = [0x6a5d4f, 0x5d5145, 0x766859]; oldBoards(m, W, { u0: -14.85, u1: -13.98, o: 4.72, y0: 29.55, y1: 30.5, wide: 0.15, gap: 0.012, wood: G, loose: 1.4, seed: 9 }); box(m, W, -15.0, -14.87, 4.66, 4.8, 29.3, 30.62, of('boards', G[1])); for (const y of [29.75, 30.25]) box(m, W, -14.86, -13.98, 4.68, 4.72, y, y + 0.08, of('boards', G[1]));
  const looks = [0x7f7463, 0x8d8371, 0x6e6455, 0x988d79, 0x776a55].map((h) => ({ layer: LAYER.ashlar, color: lin(h) })); boulderWall(m, W, [[-21.6, 4.85, 30.05, 31.05], [-18.2, 4.8, 29.85, 30.8], [-15.05, 4.72, 29.55, 30.5]], { looks, side: -1, wide: 0.6, size: 0.4, seed: 4 });
  // and the low garden wall before the small barn
  const X = F.across(20.1, 0, -1); boulderWall(m, X, [[-0.9, 0, 30.1, 31.1], [2.9, 0, 30.1, 31.15]], { looks, side: -1, wide: 0.5, size: 0.3, seed: 8 }); box(m, X, 2.85, 3.2, -0.2, 0.2, 29.8, 31.2, of('rubble', 0x8b8374));
  const pot = (u, o, y, s, hex = 0x2d2c2b) => tub(m, F, u, o, y, s, of('concrete', hex)); for (const [u, o, y, s] of [[2.62, 0.5, 29.32, 0.36], [2.15, 0.62, 29.32, 0.34], [1.25, 0.75, 29.3, 0.4]]) pot(u, o, y, s);
}

// Small pennants on a string under an eave, faded by the sun.
function bunting(m, f, u0, u1, o, y, seed) { if (m.level < 2) return; const looks = [0xd8cfc4, 0xc99a96, 0x8fa3b5, 0xd9d3b4, 0x9db09a, 0xe2ddd6, 0xa57f8d].map((h) => of('render', h)), n = Math.round((u1 - u0) / 0.24), sag = (t) => -0.05 * Math.sin(((t * 4) % 1) * 3.1416); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, u = u0 + (u1 - u0) * t, h = y + sag(t), w = (chance(i + seed) - 0.5) * 0.1, look = looks[Math.floor(chance(i * 3.3 + seed) * 7)]; for (const q of [1, -1]) m.flat(f, [[u - 0.075, o, h], [u + 0.075, o, h], [u + w, o + 0.03, h - 0.27]], [0, q, 0], look); if (m.level > 2) m.mesh.bar(f.at(u - (u1 - u0) / n / 2, o, y + sag(i / n)), f.at(u + (u1 - u0) / n / 2, o, y + sag((i + 1) / n - 1e-6)), 0.004, LIME, 3); } }

// The small barn behind: old red tiles under lichen, a gable with mortar run over its edge, one dark opening with bars.
function small(m) {
  const f = S.across(1.83, 0, 1), fine = m.level > 1, near = m.level > 2, L = 8.55, foot = 29.6, r = { mid: 0, top: 33.45, front: [1.95, 32.42], back: [-1.95, 32.22] }, o0 = 1.83, line = [[-o0, on(r, -o0, 0.05)], [0, r.top - 0.05], [o0, on(r, o0, 0.05)]], hole = { u0: 0.04, u1: 0.67, y0: 31.0, y1: 32.4 };
  side(m, f, 0, -1, line, TAN, 31, foot, [{ ...hole, style: null, deep: 0.3, sill: false }]); side(m, f, L, 1, line, TAN, 33, foot);
  stone(m, f, { u0: 0, u1: L, o: o0, y0: foot, top: [[0, line[2][1]], [L, line[2][1]]], holes: [{ u0: 5.05, u1: 5.75, y0: 31.45, y1: 31.95, style: null, deep: 0.25, sill: false }] }, { ...BROWN, tones: GREY.tones }, 35); m.flat(f, [[5.05, o0 - 0.24, 31.45], [5.75, o0 - 0.24, 31.45], [5.75, o0 - 0.24, 31.95], [5.05, o0 - 0.24, 31.95]], [0, 1, 0], DARK);
  const W = f.back(0, 0); stone(m, W, { u0: -L, u1: 0, o: o0, y0: foot, top: [[-L, line[0][1]], [0, line[0][1]]] }, { ...BROWN, size: [0.48, 0.24] }, 37);
  const OLD = [0x85503f, 0x764636, 0x8f5a46, 0x6d4435, 0x946350].map(lin), far = of('pantile', 0x96685a); for (const [e, s] of [[r.front, 1], [r.back, -1]]) { rolltiles(m, f, { u0: 0.2, u1: L, mid: 0, ridge: r.top, o: e[0], y: e[1], wide: 0.335, courses: 7, tones: OLD, lichen: { color: lin(0xbfae94), much: 0.42 }, far, seed: 21 + s }); const P = (u, o, h) => [u, o, on(r, o) + h]; m.flat(f, [P(-0.03, 0, 0.09), P(-0.03, e[0], 0.07), P(0.24, e[0], 0.05), P(0.24, 0, 0.06)], [0, s, 1.5], MORTAR); m.flat(f, [P(-0.03, 0, 0.09), P(-0.03, e[0], 0.07), P(-0.03, e[0], -0.06), P(-0.03, 0, -0.06)], [-1, 0, 0], MORTAR); if (fine) box(m, s > 0 ? f : W, s > 0 ? 0.1 : -L, s > 0 ? L : -0.1, o0, o0 + 0.08, line[s > 0 ? 2 : 0][1] - 0.15, line[s > 0 ? 2 : 0][1] - 0.02, of('boards', 0x2a2624)); }
  if (near) ridge(m, f, 0.0, L, 0, r.top + 0.06, 0.55, of('concrete', 0x8b7766), { long: 0.4 }); else if (fine) for (const s of [1, -1]) m.flat(f, [[0, 0, r.top + 0.07], [L, 0, r.top + 0.07], [L, s * 0.16, r.top + 0.03], [0, s * 0.16, r.top + 0.03]], [0, s, 1], of('concrete', 0x8b7766));
  const A = S; m.flat(A, [[1.87, -0.29, 31], [2.5, -0.29, 31], [2.5, -0.29, 32.4], [1.87, -0.29, 32.4]], [0, 1, 0], DARK); if (!fine) return; box(m, A, 1.8, 2.57, -0.28, 0.012, 32.4, 32.48, of('boards', 0x6a5d4f)); for (const u of [1.9, 2.1, 2.29, 2.47]) m.mesh.bar(A.at(u, -0.12, 31), A.at(u, -0.12, 32.4), 0.016, RUST, 6);
  // spars laid up against the gable
  for (const [a, b] of [[[0.75, 0.55, 30.95], [1.7, 0.3, 31.45]], [[0.7, 0.45, 31.1], [1.6, 0.28, 31.55]], [[0.5, 0.6, 30.3], [0.95, 0.1, 31.5]], [[1.3, 0.6, 30.3], [1.55, 0.1, 31.5]]]) m.mesh.bar(A.at(...a), A.at(...b), 0.075, of('boards', 0x3f332c), near ? 9 : 5); bunting(m, f, 0.2, L - 0.2, o0 + 0.14, line[2][1] - 0.12, 5);
}

// The long barn across the top of the yard: slates, red ridge tiles, a wide bay under a pale beam, doors of grey boards.
function long(m) {
  const f = T, W = T.back(0, 0), fine = m.level > 1, near = m.level > 2, L = 14.4, mid = -2.1, rear = -4.25, top = 34.86, foot = 30.0, e = 33.5, E = e - 0.06, at = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: null, deep: 0.28, sill: false }), bay = at(2.3, 5.35, 30.72, 32.7), d1 = at(5.5, 6.7, 30.72, 32.75), d2 = at(11.55, 12.45, 30.72, 32.75), w1 = at(0.6, 1.25, 31.6, 32.4), w2 = at(13.15, 13.85, 31.6, 32.45);
  stone(m, f, { u0: 0, u1: L, y0: foot, top: [[0, E], [L, E]], holes: [w1, bay, d1, d2, w2] }, { ...GREY, cell: 0.1 }, 51); stone(m, W, { u0: -L, u1: 0, o: -rear, y0: foot, top: [[-L, E], [0, E]] }, BROWN, 53); const line = [[rear, E], [mid, top - 0.05], [0, E]]; side(m, f, 0, -1, line, TAN, 55, foot); side(m, f, L, 1, line, TAN, 57, foot);
  m.roof(f, { u0: -0.05, u1: L + 0.05, mid, ridge: top, front: [0, e], back: [rear, e], cover: { layer: LAYER.slate, color: lin(0x6a6b6c) }, eaves: 0.12, tiles: of('concrete', 0xa8664b), spout: BLACK });
  for (const h of [w1, bay, w2, d1, d2]) m.flat(f, [[h.u0, -0.27, h.y0], [h.u1, -0.27, h.y0], [h.u1, -0.27, h.y1], [h.u0, -0.27, h.y1]], [0, 1, 0], h === d1 || h === d2 ? of('boards', 0x8d8a84) : DARK); if (!fine) return;
  box(m, f, 2.1, 5.45, -0.25, 0.03, 32.7, 32.95, gloss(0xd2cabb)); for (const h of [d1, d2]) { oldBoards(m, f, { u0: h.u0 + 0.03, u1: h.u1 - 0.03, o: -0.16, y0: h.y0 + 0.03, y1: h.y1, wide: 0.14, wood: [0x8d8a84, 0x817e79, 0x98958e], loose: 0.6, seed: h.u0 }); } for (const h of [w1, w2, d1, d2]) box(m, f, h.u0 - 0.2, h.u1 + 0.2, -0.2, 0.025, h.y1, h.y1 + 0.24, of('concrete', 0x8b8376)); if (near) { oldBoards(m, f, { u0: 2.33, u1: 5.32, o: -0.24, y0: 30.75, y1: 32.7, wide: 0.17, wood: [0x5f574d, 0x554d44, 0x6b6256], loose: 0.8, seed: 77 }); } bunting(m, f, 0.3, L - 2, 0.2, e - 0.16, 9);
}

const make = (...parts) => (mesh, level, b, M = Maker) => { const m = new M(mesh, level); for (const p of parts) p(m); };
export const ISLAND_BAKERY = { 1329040057: make(cafe, barn, outside), 233940681: make(small), 233940680: make(long) };
