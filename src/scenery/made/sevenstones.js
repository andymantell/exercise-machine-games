// The Seven Stones, the pub at Lower Town, St Martin's, with the low shed on its west end, its yard and terrace, and the signs at the foot of its field.
// Read from P583 (the front, 2017), P788 (the yard, some years before), P1003 (from the field gate) and P787, solved together with the laser survey.
// P: u along the pub's front from its west corner, o out (south) from it. Heights are metres over mean sea.
// Judged: the back, the east end and the plain block behind the trees there, which no photograph shows; the far side of the porch; where along the lane the field gate stands.
import { PAINTS, block, chance, door, gutter, pipe, ridge, tub } from '../kit.js';
import { Frame, Maker, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { plant } from '../garden.js';
import { boulderWall } from '../drywall.js';
import { blunt, hewn } from '../hewn.js';
import { granite, lichen, slated } from '../recipes.js';
import { airy } from '../thicket.js';
import { lettering } from './lettering.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, like = 'white') => ({ ...PAINTS[like], color: lin(hex) });
const P = new Frame(1670.72, -6223.32, 0.9741, -0.2261), B = P.back(0, 0);
const SAGE = gloss(0x8e9a75, 'grey'), BLACK = gloss(0x202124, 'black'), IRON = gloss(0x26262a, 'black'), BLUE = gloss(0x2b4d88, 'blue'), MAROON = gloss(0x6a2b30, 'red'), WHITE = gloss(0xecebe4), DARK = of('render', 0x17181a), OAK = of('boards', 0x3a2a20), GREY = [0x8a8073, 0x7b7266, 0x988e80].map((h) => of('boards', h)), CEMENT = of('render', 0xb0a78f), LINTEL = of('concrete', 0x625c50), SILL = of('concrete', 0x75746f), TILE = of('concrete', 0x66666a);
// The pub: rough stones of every size in wandering courses, brown and grey. The shed: larger squared ones, paler.
const RUBBLE = { tones: [0x766d5c, 0x8b806b, 0x625a4b, 0xa39680, 0x82715a, 0x6c6757, 0x958870, 0x574f41, 0x8d7355].map(lin), look: of('coursed', 0x7f7562), mortar: of('concrete', 0x645c4d), high: [0.13, 0.31], long: [0.16, 0.56], rag: 0.044, joint: 0.005, swell: 0.024, rough: 0.014, split: 0.5, vary: 0.3 };
const BLOCKS = { ...RUBBLE, tones: [0xa3947a, 0x97886f, 0xb0a188, 0x8b7e68, 0xa88f70, 0x9b917f, 0xb7aa92].map(lin), look: of('coursed', 0x9c8e76), mortar: of('concrete', 0x8b806b), high: [0.24, 0.42], long: [0.3, 0.95], rag: 0.032, split: 0.24, swell: 0.011, rough: 0.012 };
const box = (m, f, ...q) => (m.level > 2 ? block(m, f, ...q, { c: 0.006, back: true }) : m.box(f, ...q, { under: true, back: true }));
const moved = (f, o) => { const c = f.at(0, o, 0); return new Frame(c[0], c[2], ...f.t); };
const stone = (m, f, { o = 0, ...w }, how, seed) => { const g = o ? moved(f, o) : f; if (m.level > 1) granite(m, g, w, 'coursed', { ...how, seed }); else m.wall(g, { ...w, look: how.look }); };
// An end wall at u looking along `way`, its top a line of [o, y].
function side(m, u, way, line, how, seed, foot, holes = []) {
  const g = P.across(u, 0, way), s = -way, top = line.map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]), w = { u0: top[0][0], u1: top.at(-1)[0], y0: foot, top, holes: holes.map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) })) };
  if (how.tones) stone(m, g, w, how, seed); else m.wall(g, { ...w, look: how });
}
const face = (m, f, u0, u1, y0, y1, o, look, out = 1) => m.flat(f, [[u0, o, y0], [u1, o, y0], [u1, o, y1], [u0, o, y1]], [0, out, 0], look);
const ball = (m, f, u, o, y, r, look, sides = 12) => { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides, rings: [-0.98, -0.75, -0.35, 0, 0.35, 0.75, 0.98].map((k) => [r * Math.sqrt(1 - k * k), y + k * r]), ...look }); };
const disc = (m, f, c, o, y, r, look, n = 20) => m.flat(f, Array.from({ length: n }, (_, i) => [c + Math.cos((i / n) * 6.2832) * r, o, y + Math.sin((i / n) * 6.2832) * r]), [0, 1, 0], look);

const L = 16.33, M = { mid: -3.74, top: 21.57, front: [0.25, 19.75], back: [-7.29, 19.89], rear: -7.1 }, H = { mid: -4.21, top: 20.89, front: [-1.08, 19.37], back: [-7.3, 19.39], rear: -7.1, face: -1.37, west: -8.3 };
const on = (r, o, drop = 0) => { const e = o > r.mid ? r.front : r.back; return r.top + ((e[1] - r.top) * (o - r.mid)) / (e[0] - r.mid) - drop; };
const SLATE = [0x66625c, 0x5d5a56, 0x716b62, 0x57554f, 0x6b6660], GROWTH = [0x8b8262, 0x7d7656, 0x9a9276, 0x85805f];
// A roof of old slates with its boxed verges and eaves in sage green, black gutters, grey ridge tiles.
function roof(m, r, u0, u1, ends, seed) {
  const fine = m.level > 1, near = m.level > 2;
  for (const [e, s] of [[r.front, 1], [r.back, -1]]) {
    const o = e[0] - s * 0.03, y = on(r, o), f = s > 0 ? P : B, k = s > 0 ? [u0, u1] : [-u1, -u0], at = s * o;
    slated(m, P, { left: () => u0, right: () => u1, top: [r.mid, r.top], foot: [o, y], wide: 0.3, gauge: 0.2, slate: near ? SLATE : [0x5a5650], growth: near ? GROWTH : [0x746d55], grown: lichen({ ridge: 0.35, all: 0.16, left: 0.3, long: u1 - u0, seed }), seed: seed + s });
    if (m.level < 1) { m.flat(f, [[k[0], at, y], [k[1], at, y], [k[1], at - 0.2, y - 0.25], [k[0], at - 0.2, y - 0.25]], [0, 1, -0.5], SAGE); continue; }
    // the eaves: a deep board, its soffit, the gutter on it
    const w = s > 0 ? r.face ?? 0 : -r.rear; box(m, f, k[0], k[1], at - 0.1, at - 0.075, y - 0.26, y + (fine ? 0 : 0.045), SAGE); m.flat(f, [[k[0], w - 0.05, y - 0.25], [k[1], w - 0.05, y - 0.25], [k[1], at - 0.08, y - 0.25], [k[0], at - 0.08, y - 0.25]], [0, 0, -1], SAGE);
    if (near) gutter(m, f, k[0], k[1], at - 0.07, y - 0.015, BLACK); else if (fine) box(m, f, k[0], k[1], at - 0.07, at + 0.05, y - 0.08, y, BLACK);
    for (const [u, way, wall] of ends) { const A = (q, h, v = u) => [v, q, on(r, q) + h]; m.flat(P, [A(r.mid, 0.03), A(o, 0.03), A(o, -0.19), A(r.mid, -0.19)], [way, 0, 0], SAGE); m.flat(P, [A(r.mid, -0.19), A(o, -0.19), A(o, -0.19, wall), A(r.mid, -0.19, wall)], [0, 0, -1], SAGE); }
  }
  if (near) ridge(m, P, u0, u1, r.mid, r.top + 0.05, 0.47, TILE, { long: 0.45 }); else if (m.level > 0.5) for (const s of [1, -1]) m.flat(P, [[u0, r.mid, r.top + 0.075], [u1, r.mid, r.top + 0.075], [u1, r.mid + s * 0.17, r.top + 0.01], [u0, r.mid + s * 0.17, r.top + 0.01]], [0, s, 1], TILE);
}

const pane = (u0, u1, split, across) => ({ u0, u1, y0: 18.11, y1: 19.29, style: { split, vent: split.length ? [0.69, 0.69] : [0.69], grid: [across, 2], head: [across, 1] }, make: 'casement', paint: WHITE, look: WHITE, deep: 0.13, sill: false, ajar: false });
const gable = (r, drop, from, to) => [[from, on(r, from, drop)], ...(from < r.mid && to > r.mid ? [[r.mid, r.top - drop]] : []), [to, on(r, to, drop)]];
function pub(m) {
  const near = m.level > 2, fine = m.level > 1, foot = 16.3, holes = [pane(1.12, 2.77, [0.5], 3), pane(8.4, 9.1, [], 3), pane(11.45, 12.15, [], 3)];
  const way = { u0: 4.88, u1: 5.78, y0: 16.95, y1: 19.1, style: null, deep: 0.3, sill: false }, TOP = 19.72;
  stone(m, P, { u0: 0, u1: L, y0: foot, top: [[0, TOP], [L, TOP]], holes: [holes[0], way, holes[1], holes[2]] }, RUBBLE, 3);
  stone(m, B, { u0: -L, u1: 0, o: -M.rear, y0: foot, top: [[-L, 19.86], [0, 19.86]] }, RUBBLE, 5);
  // the west end: stone by the front corner, cement over the shed's roof
  const slip = { u0: -0.92, u1: -0.4, y0: 18.3, y1: 19.33, style: { split: [], vent: [0.66], grid: [2, 2], head: [2, 1] }, make: 'casement', paint: WHITE, look: WHITE, deep: 0.13, sill: false, ajar: false };
  side(m, 0, -1, [[-2.3, 20.0], [-1.1, 19.72], [0, 19.68]], RUBBLE, 7, foot, [slip]); m.flat(P, [[0, -2.3, 20.0], [0, -1.1, 19.72], [0, 0, 19.68], [0, 0, on(M, 0, 0.06)], [0, -2.3, on(M, -2.3, 0.06)]], [-1, 0, 0], CEMENT); side(m, 0, -1, gable(M, 0.06, M.rear, -2.3), CEMENT, 0, foot); side(m, L, 1, gable(M, 0.06, M.rear, 0), RUBBLE, 9, foot);
  roof(m, M, -0.1, L + 0.1, [[-0.1, -1, 0], [L + 0.1, 1, L]], 11); if (!fine) { face(m, P, 4.88, 5.78, 16.95, 19.1, -0.2, OAK); return; }
  // cement heads over the windows, slabs of slate under them, a cement foot
  for (const h of holes) { box(m, P, h.u0 - 0.14, h.u1 + 0.14, -0.1, 0.018, h.y1, 19.5, LINTEL); box(m, P, h.u0 - 0.06, h.u1 + 0.06, -0.12, 0.085, h.y0 - 0.1, h.y0, SILL); }
  const W = P.across(0, 0, -1); box(m, W, slip.u0 - 0.1, slip.u1 + 0.1, -0.1, 0.018, 19.33, 19.56, LINTEL); box(m, W, slip.u0 - 0.05, slip.u1 + 0.05, -0.12, 0.07, 18.2, 18.3, SILL);
  box(m, P, -0.035, 0.14, -0.1, 0.03, foot, 17.75, of('render', 0x8a8272)); box(m, W, -1.35, 0.02, -0.06, 0.03, foot, 17.1, of('render', 0x8a8272));
  pipe(m, P, 0.1, 0, 16.75, 19.6, BLACK, 0.2); if (near) { fairy(m, P, [[0.1, 0.17, 19.42], [3.7, 0.17, 19.4]], 5); fairy(m, P, [[7.0, 0.17, 19.42], [L - 0.2, 0.17, 19.42]], 9); }
  // the door inside the porch: dark oak panels; a board of notices beside it
  door(m, P, -0.2, { ...way, kind: 'panel', look: gloss(0x2c2019, 'brown'), frame: gloss(0x33261d, 'brown'), step: true }); box(m, P, 4.46, 4.84, 0.0, 0.03, 17.35, 19.0, gloss(0xdcdad2));
  if (near) [[4.5, 4.66, 18.55, 18.9, 0x8e3b33], [4.68, 4.81, 18.5, 18.85, 0xf3f2ee], [4.5, 4.62, 18.1, 18.45, 0xf4f3f0], [4.65, 4.8, 18.05, 18.42, 0xd9c98e], [4.52, 4.75, 17.65, 18.0, 0xf1f0ea]].forEach(([a, b, c, d, h]) => face(m, P, a, b, c, d, 0.033, of('render', h)));
}
// Small white lamps on a dark wire, hung in shallow loops.
function fairy(m, f, line, seed) { const [a, b] = line, l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.round(l / 0.17), at = (i) => { const t = i / n, s = 0.05 * Math.abs(Math.sin(t * l * 1.9 + seed)); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - s]; }; for (let i = 0; i < n; i++) { const p = at(i), q = at(i + 1); m.mesh.bar(f.at(...p), f.at(...q), 0.003, BLACK, 3); m.mesh.bar(f.at(...p), f.at(p[0] + 0.01 * (chance(i + seed) - 0.5), p[1] + 0.008, p[2] - 0.032), 0.006, WHITE, 5); } }

// A board lying in the porch's gable from one point to the other, `h` deep below its line.
function raker(m, [ua, ya], [ub, yb], h, o0, o1, look) { const q = (o, w) => m.flat(P, [[ua, o, ya], [ub, o, yb], [ub, o, yb - h], [ua, o, ya - h]], [0, w, 0], look); q(o1, 1); q(o0, -1); m.flat(P, [[ua, o0, ya - h], [ub, o0, yb - h], [ub, o1, yb - h], [ua, o1, ya - h]], [0, 0, -1], look); const e = Math.sign(ub - ua); m.flat(P, [[ub, o0, yb], [ub, o1, yb], [ub, o1, yb - h], [ub, o0, yb - h]], [e, 0, 0], look); }
function porch(m) {
  const near = m.level > 2, fine = m.level > 1, mid = 5.36, top = 19.84, lo = 19.33, reach = 0.95, foot = 16.5, a = 3.95, b = 6.68;
  for (const [u, w] of [[a, -1], [b, 1]]) side(m, u, w, [[0, 19.38], [0.8, 19.38]], RUBBLE, 21 + w, foot); stone(m, P, { u0: a, u1: 4.2, o: 0.8, y0: foot, top: [[a, 19.3], [4.2, 19.3]] }, { ...RUBBLE, long: [0.14, 0.3] }, 23); stone(m, P, { u0: 6.4, u1: b, o: 0.8, y0: foot, top: [[6.4, 19.3], [b, 19.3]] }, { ...RUBBLE, long: [0.14, 0.3] }, 24);
  if (m.level > 0.5) for (const [u, w] of [[4.2, 1], [6.4, -1]]) m.flat(P, [[u, 0, foot], [u, 0.8, foot], [u, 0.8, 19.3], [u, 0, 19.3]], [w, 0, 0], of('render', 0x8c8474));
  // its roof: slates on boards, running back under the pub's eave
  for (const s of [-1, 1]) { const e = s < 0 ? 3.56 : 7.1, q = (o0, o1, h, look, w) => m.flat(P, [[mid, o0, top + h], [mid, o1, top + h], [e, o1, lo + h], [e, o0, lo + h]], [s * w * 0.25, 0, w], look); q(0, reach, 0.045, of('slate', 0x5f5b54), 1); q(0, reach, 0, of('boards', 0x4a4138), -1); if (fine) { m.flat(P, [[e, 0, lo], [e, reach, lo], [e, reach, lo + 0.045], [e, 0, lo + 0.045]], [s, 0, 0], DARK); raker(m, [mid, top], [e, lo], 0.15, 0.88, 0.935, GREY[0]); m.flat(P, [[mid, reach, top + 0.045], [e, reach, lo + 0.045], [e, reach, lo], [mid, reach, top]], [0, 1, 0], DARK); } }
  if (!fine) { m.flat(P, [[3.7, 0.86, 19.3], [7, 0.86, 19.3], [mid, 0.86, top]], [0, 1, 0], GREY[1]); return; }
  // the gable over its tie beam, and two old posts with the notches of some earlier frame in them
  m.flat(P, [[4.1, 0.78, 19.4], [6.6, 0.78, 19.4], [mid, 0.78, 19.75]], [0, 1, 0], of('boards', 0x4b4239)); box(m, P, 3.82, 6.86, 0.76, 0.93, 19.22, 19.4, GREY[0]);
  for (const [u0, u1, k] of [[4.2, 4.42, 1], [6.15, 6.35, 2]]) { const o0 = 0.7, o1 = 0.9; box(m, P, u0, u1, o0, o1, 16.7, 19.22, GREY[k]); if (near) for (const y of [17.55, 18.25, 18.8]) face(m, P, u0 + 0.06, u1 - 0.06, y, y + 0.16, o1 + 0.002, of('boards', 0x3c342c)); }
  box(m, P, 4.2, 6.4, -0.1, 1.0, 16.5, 16.88, of('concrete', 0x8f8a7e)); if (near) fairy(m, P, [[3.7, 0.95, 19.33], [5.3, 0.95, 19.78]], 3), fairy(m, P, [[5.4, 0.95, 19.78], [7.0, 0.95, 19.33]], 4);
}

function shed(m) {
  const near = m.level > 2, fine = m.level > 1, F = moved(P, H.face), foot = 15.7, FLOOR = 16.7, hole = (u0, u1, y1) => ({ u0, u1, y0: FLOOR, y1, style: null, deep: 0.16, sill: false }), d1 = hole(-6.25, -5.37, 18.72), d2 = hole(-4.7, -3.76, 18.67), T = 19.28;
  stone(m, F, { u0: H.west, u1: 0, y0: foot, top: [[H.west, T], [0, T]], holes: [d1, d2] }, BLOCKS, 31); stone(m, B, { u0: 0, u1: -H.west, o: -H.rear, y0: foot, top: [[0, T], [-H.west, T]] }, BLOCKS, 33);
  side(m, H.west, -1, gable(H, 0.06, H.rear, H.face), BLOCKS, 35, 15.4, [{ u0: -5.9, u1: -5.3, y0: 17.9, y1: 18.5, style: null, deep: 0.25, sill: false }]); m.flat(P, [[H.west + 0.2, -5.9, 17.9], [H.west + 0.2, -5.3, 17.9], [H.west + 0.2, -5.3, 18.5], [H.west + 0.2, -5.9, 18.5]], [-1, 0, 0], DARK);
  roof(m, H, H.west - 0.1, 0, [[H.west - 0.1, -1, H.west]], 41); if (m.level < 1) { for (const d of [d1, d2]) face(m, F, d.u0, d.u1, d.y0, d.y1, 0.005, BLUE); return; }
  if (!fine) { face(m, F, d1.u0, d1.u1, d1.y0, d1.y1, -0.1, BLUE); face(m, F, d2.u0, d2.u1, d2.y0, d2.y1, -0.15, DARK); return; }
  // blue frames with a red strip and a white edge; one door shut, the other open on its white inner face
  const round = ({ u0, u1, y0, y1 }) => { for (const [a, b, c, d, t, look] of [[u0, u0 + 0.06, y0, y1, 0.02, BLUE], [u1 - 0.06, u1, y0, y1, 0.02, BLUE], [u0, u1, y1 - 0.06, y1, 0.02, BLUE], [u1 - 0.095, u1 - 0.06, y0, y1 - 0.06, 0.0, MAROON], [u1 - 0.12, u1 - 0.095, y0, y1 - 0.06, -0.01, WHITE]]) box(m, F, a, b, -0.16, t, c, d, look); };
  round(d1); round(d2); door(m, F, -0.1, { u0: d1.u0 + 0.06, u1: d1.u1 - 0.12, y0: d1.y0, y1: d1.y1 - 0.06, kind: 'panel', look: BLUE, frame: BLUE, step: false });
  m.flat(F, [[d2.u0, -1.1, FLOOR], [d2.u1, -1.1, FLOOR], [d2.u1, -1.1, 18.67], [d2.u0, -1.1, 18.67]], [0, 1, 0], DARK); for (const [u, w] of [[d2.u0 + 0.05, 1], [d2.u1 - 0.1, -1]]) m.flat(F, [[u, -0.16, FLOOR], [u, -1.1, FLOOR], [u, -1.1, 18.67], [u, -0.16, 18.67]], [w, 0, 0], of('render', 0x4b4843)); m.flat(F, [[d2.u0, 0, FLOOR], [d2.u1, 0, FLOOR], [d2.u1, -1.1, FLOOR], [d2.u0, -1.1, FLOOR]], [0, 0, 1], of('concrete', 0x77716a));
  const A = P.across(-3.93, H.face, 1); box(m, A, 0.14, 0.92, 0, 0.04, FLOOR + 0.02, 18.6, WHITE); for (const d of [d1, d2]) box(m, F, d.u0 - 0.1, d.u1 + 0.1, -0.15, 0.3, 16.1, FLOOR, of('concrete', 0x8f897b));
  // one great stone over each door, and the big ones up the corner
  hewn(m, F, blunt(-6.62, -5.02, 18.72, 19.05, 5), { color: lin(0xa99b82) }, { seed: 61, out: 0.03, pale: 0.08, cell: near ? 0.04 : 0.12 }); hewn(m, F, blunt(-4.95, -3.4, 18.67, 19.02, 6), { color: lin(0x9d907a) }, { seed: 62, out: 0.03, pale: 0.08, cell: near ? 0.04 : 0.12 });
  // green net floats on a line by the door
  const NET = gloss(0x3f9a7c, 'green', 120); if (near) { m.mesh.bar(F.at(-6.33, 0.03, 18.55), F.at(-6.32, 0.1, 17.3), 0.008, of('boards', 0x8b8570), 4); for (const [y, r] of [[17.95, 0.088], [17.47, 0.085], [17.35, 0.08]]) ball(m, F, -6.32 + 0.05 * chance(y * 9), 0.11, y, r, NET); }
}
// The block on the east end: seen in no photograph, so only its map outline and its height.
function east(m) {
  const how = RUBBLE.look, f = P.across(21.55, 0, 1), y = 19.2, top = 20.7, foot = 16.6, a = 18.0, b = 25.1, o0 = -11.7, o1 = -0.82;
  m.wall(moved(P, o1), { u0: a, u1: b, y0: foot, top: [[a, y + 0.05], [(a + b) / 2, top + 0.05], [b, y + 0.05]], look: how }); m.wall(moved(B, -o0), { u0: -b, u1: -a, y0: foot, top: [[-b, y + 0.05], [-(a + b) / 2, top + 0.05], [-a, y + 0.05]], look: how }); side(m, a, -1, [[o0, y], [o1, y]], how, 0, foot); side(m, b, 1, [[o0, y], [o1, y]], how, 0, foot);
  m.roof(f, { u0: -o1 - 0.1, u1: -o0 + 0.1, mid: 0, ridge: top, front: [3.55, y], back: [-3.55, y], cover: { layer: LAYER.slate, color: lin(0x66625c) }, eaves: 0.12, tiles: TILE, spout: BLACK });
  m.wall(moved(P, -2.2), { u0: L, u1: a, y0: foot, top: [[L, 19], [a, 19]], look: how }); m.wall(moved(B, 7), { u0: -a, u1: -L, y0: foot, top: [[-a, 19], [-L, 19]], look: how }); m.flat(P, [[L, -2.1, 18.98], [a, -2.1, 18.98], [a, -7.1, 19.1], [L, -7.1, 19.1]], [0, 0, 1], of('render', 0x6d6c69));
}

// The painted light vessel, as on both signs: everything in a square 1 wide, 1 high.
function vessel(m, f, o, u, y, s) {
  const Q = (pts, hex, k) => m.flat(f, pts.map(([a, b]) => [u + a * s, o + k * 0.0006, y + b * s]), [0, 1, 0], of('render', hex)), R = (a, b, c, d, hex, k) => Q([[a, c], [b, c], [b, d], [a, d]], hex, k);
  const sky = [[0, 0.12, 0x1f5676], [0.12, 0.22, 0x23677f], [0.22, 0.3, 0x2c7f86], [0.3, 0.36, 0x58a58c], [0.36, 0.43, 0x9fc6ae], [0.43, 0.5, 0x86bfc0], [0.5, 0.62, 0x6fa9c6], [0.62, 0.8, 0x5b97bd], [0.8, 1, 0x6ba6c4]]; for (const [a, b, c] of sky) for (let i = 0; i < 8; i++) { const k = 0.9 + 0.2 * chance(i * 3.1 + a * 40), q = lin(c).map((v) => Math.min(255, v * k)); m.flat(f, [[i, a], [i + 1, a], [i + 1, b], [i, b]].map(([p, h]) => [u + (p / 8) * s, o, y + h * s]), [0, 1, 0], { layer: LAYER.render, color: q }); }
  Q([[0, 0.24], [0.3, 0.29], [0.6, 0.26], [1, 0.33], [1, 0.3], [0.5, 0.2], [0, 0.19]], 0x1b4a5c, 1);
  Q([[0.5, 0.585], [0.95, 0.52], [0.95, 0.47], [0.5, 0.56]], 0xd8e9ea, 1); Q([[0.17, 0.3], [0.78, 0.3], [0.84, 0.44], [0.72, 0.385], [0.16, 0.375]], 0x8e2b2c, 2); R(0.3, 0.6, 0.375, 0.415, 0xe9e6dc, 3); for (let i = 0; i < 5; i++) R(0.33 + i * 0.055, 0.35 + i * 0.055, 0.385, 0.402, 0x2c3034, 4);
  R(0.42, 0.475, 0.41, 0.545, 0xa42a2c, 3); R(0.41, 0.485, 0.545, 0.555, 0x5a1d20, 4); R(0.428, 0.467, 0.555, 0.585, 0xf0eddc, 3); Q([[0.415, 0.585], [0.48, 0.585], [0.4475, 0.64]], 0x8f2628, 3); R(0.495, 0.54, 0.41, 0.48, 0x9a2b2d, 3); R(0.27, 0.274, 0.38, 0.69, 0x6d5a50, 3); R(0.607, 0.612, 0.38, 0.62, 0x6d5a50, 3); disc(m, f, u + 0.61 * s, o + 0.002, y + 0.655 * s, 0.032 * s, of('render', 0xa63236));
  const CREAM = of('render', 0xf0e6cf); lettering(m, f, 'the seven', { mid: u + 0.52 * s, o: o + 0.003, y: y + 0.815 * s, high: 0.11 * s, wide: 0.78 * s, look: CREAM }); lettering(m, f, 'stones inn', { mid: u + 0.5 * s, o: o + 0.003, y: y + 0.055 * s, high: 0.115 * s, wide: 0.84 * s, look: CREAM });
}
function hanging(m) {
  const at = 0.19, a = 0.2, w = 0.5, y0 = 18.64, WOOD = of('boards', 0xa98258); if (m.level < 2) return; box(m, P.across(at, 0, -1), a, a + w, -0.03, 0.03, y0, y0 + w, WOOD);
  for (const way of [1, -1]) { const g = P.across(at, 0, way), u0 = way > 0 ? -a - w : a, e = 0.035; vessel(m, g, 0.031, u0 + e, y0 + e, w - 2 * e); for (const q of [[u0, u0 + w, y0, y0 + e], [u0, u0 + w, y0 + w - e, y0 + w], [u0, u0 + e, y0, y0 + w], [u0 + w - e, u0 + w, y0, y0 + w]]) box(m, g, q[0], q[1], 0.03, 0.06, q[2], q[3], WOOD); }
  const bar = (p, q, r = 0.011) => m.mesh.bar(P.at(at, ...p), P.at(at, ...q), r, IRON, 6), t = y0 + w + 0.12; bar([0, t], [a + w + 0.04, t], 0.014); bar([0.02, t + 0.22], [0.02, t - 0.24], 0.016); bar([0.02, t + 0.2], [a + w - 0.08, t + 0.02]); for (const o of [a + 0.1, a + w - 0.1]) bar([o, t], [o, y0 + w], 0.006);
  if (m.level < 3) return; for (let k = 0; k < 5; k++) for (let i = 0; i < 16; i++) { const A = (j) => { const q = (j / 16) * 6.283 + k, c = 0.13 + k * 0.12; return [at + 0.05 * Math.sin(q * 2 + k), c + 0.085 * Math.cos(q), t + 0.07 + 0.075 * Math.sin(q)]; }, p = A(i); m.mesh.bar(P.at(...p), P.at(...A(i + 1)), 0.006, BLACK, 4); if (i % 3 === 0) m.mesh.bar(P.at(...p), P.at(p[0] + 0.012, p[1] + 0.01, p[2] - 0.03), 0.006, WHITE, 5); }
}

// --- the yard and the terrace
const NODES = [[-24, 15.3], [-14, 15.74], [-8.3, 16.07], [-6, 16.24], [-4, 16.38], [-2, 16.5], [0, 16.6], [2, 16.68], [6, 16.82], [12, 16.97], [26, 17.3]];
const land = (u, o = 2) => { let i = 1; while (i < NODES.length - 1 && u > NODES[i][0]) i++; const [a, b] = [NODES[i - 1], NODES[i]]; return a[1] + ((b[1] - a[1]) * (u - a[0])) / (b[0] - a[0]) - (o > 4 ? (o - 4) * 0.12 : 0); };
const near = (m) => m.level > 2;
const set = (m, rows) => plant(m.mesh, rows.map(([kind, u, o, size, turn = 0, y = land(u, o)]) => { const [x, , z] = P.at(u, o, 0); return [kind, x, z, y, size, turn + Math.atan2(P.n[1], P.n[0]), 0]; }), m.level, true);
function beds(m) {
  const rows = [], fill = (ring, step, kind, size, seed) => { const us = ring.map((p) => p[0]), os = ring.map((p) => p[1]), inside = (u, o) => ring.reduce((c, [a, b], i) => { const [d, e] = ring[(i + 1) % ring.length]; return (b > o) !== (e > o) && u < ((d - a) * (o - b)) / (e - b) + a ? !c : c; }, false); let n = seed; for (let u = Math.min(...us); u <= Math.max(...us); u += step) for (let o = Math.min(...os); o <= Math.max(...os); o += step) { n++; const a = u + (chance(n) - 0.5) * step * 0.8, b = o + (chance(n * 1.7) - 0.5) * step * 0.8; if (inside(a, b) && (m.level > 2 || n % 2)) rows.push([kind, a, b, size * (0.85 + 0.3 * chance(n * 2.3)), chance(n * 3.1) * 6]); } };
  if (m.level > 1) { fill([[0.35, 0.15], [3.6, 0.15], [3.6, 0.85], [0.35, 0.8]], 0.33, 'lushstraps', 0.72, 1); fill([[1.05, 1.7], [2.6, 1.6], [4.6, 1.75], [4.6, 2.35], [2.2, 2.4], [2.05, 3.7], [1.25, 3.5]], 0.37, 'lushstraps', 0.95, 200); fill([[-8.3, -1.25], [-6.5, -1.2], [-6.55, -0.1], [-8.3, 0.1]], 0.34, 'lushstraps', 0.95, 500); fill([[6.9, 0.2], [8.0, 0.2], [8.0, 0.75], [6.9, 0.75]], 0.33, 'lushstraps', 0.72, 700); fill([[5.4, 2.9], [8.6, 2.8], [8.8, 3.7], [5.5, 3.8]], 0.4, 'lushstraps', 0.85, 800); fill([[8.9, 2.9], [12, 2.9], [12, 3.6], [9, 3.7]], 0.42, 'lushstraps', 0.8, 900); fill([[13, 0.3], [16.2, 0.3], [16.2, 1.0], [13, 1.0]], 0.45, 'lushstraps', 0.75, 950); rows.push(['mossy', 2.15, 0.5, 0.62], ['lushstraps', -3.3, -1.1, 0.5], ['lushstraps', -0.35, -1.0, 0.5]); }
  if (m.level > 0.5) for (const [u, o, s] of [[10.0, 2.55, 3.3], [10.5, 2.9, 3.0], [10.9, 2.5, 3.5], [11.5, 2.9, 2.9], [11.9, 2.5, 3.2]]) rows.push(['echiumbloom', u, o, s]);
  set(m, rows.map((r) => (r[0] === 'mossy' ? ['bronzebush', ...r.slice(1)] : r)));
  const floor = (u, o) => land(u, o), LEAF = [0x6d9142, 0x7fa34e, 0x5c7f38, 0x91b25e].map((h) => of('render', h)); if (m.level > 1) {
    const full = new Maker(m.mesh, 3); // airy's simple form leaves a tree's upper boughs out, and its leaves hanging in the air
    airy(full, P, { at: [1.5, 2.0], floor, stems: [[2.7, 0.22, 0.74], [0.3, 0.55, 0.9], [5.6, 0.35, 0.85]], forks: 4, thick: 0.034, bark: of('render', 0x8a6d50), looks: LEAF, size: 0.085, spray: near(m) ? 46 : 22, leafy: 2, seed: 8 });
    const TWIG = [0x6f5a4c, 0x7d6757, 0x5f4d42].map((h) => of('boards', h)); for (const [u, o, i] of [[-2.7, -1.15, 1], [-1.9, -1.1, 2], [-1.1, -1.15, 3]]) airy(full, P, { at: [u, o], floor, stems: [[1.2, 0.25, 0.95], [3.5, 0.3, 0.9], [0.1, 0.35, 0.9], [2.4, 0.15, 1.0]], forks: 4, thick: 0.022, bark: of('render', 0x65523f), looks: TWIG, size: 0.016, spray: 3, leafy: 1, seed: 20 + i }); }
  if (m.level > 0.5) field(m);
}
const PLANK = [0x8b7560, 0x7e6a56, 0x98826b].map((h) => of('render', h));
function roundTop(m, u, o, y, r, h) { const [x, , z] = P.at(u, o, 0), n = m.level > 2 ? 30 : 10; m.mesh.lathe({ x, z, sides: n, rings: [[0.001, y + h - 0.05], [r, y + h - 0.05], [r, y + h], [0.001, y + h + 0.001]], ...PLANK[0] }); if (m.level > 2) for (let i = -4; i < 5; i++) { const q = i * r * 0.22, w = Math.sqrt(r * r - q * q) * 0.985; face2(m, u + q - 0.004, u + q + 0.004, o - w, o + w, y + h + 0.0025, of('boards', 0x3f342b)); } m.mesh.bar(P.at(u, o, y - 0.05), P.at(u, o, y + h - 0.04), 0.11, PLANK[1], 9); }
const face2 = (m, u0, u1, o0, o1, y, look) => m.flat(P, [[u0, o0, y], [u1, o0, y], [u1, o1, y], [u0, o1, y]], [0, 0, 1], look);
function brolly(m, u, o, y, lean, seed) { // a big sunshade, purple and white by turns
  const n = 8, near = m.level > 2, k = near ? 4 : 1, r = 1.12, V = [gloss(0x5b2f86, 'navy'), gloss(0xf0eef2)], tip = [u + lean * 0.3, o, y + 2.32], R = (i, t) => { const a = (i / (n * k)) * 6.2832 + seed, c = 1 - 0.045 * Math.sin((i / k) * 3.1416) ** 2 * t; return P.at(tip[0] + Math.cos(a) * r * t * c, tip[1] + Math.sin(a) * r * t * c, tip[2] - 0.5 * t ** 1.35 + Math.cos(a) * r * t * -lean * 0.35); };
  m.mesh.bar(P.at(u, o, y), P.at(...tip), 0.02, WHITE, 6); for (let i = 0; i < n * k; i++) { const look = V[Math.floor(i / k) % 2], dark = { ...look, color: look.color.map((v) => v * 0.6) }, e = P.at(tip[0], tip[1], tip[2] + 0.02); m.mesh.poly([R(i + 1, 1), R(i, 1), R(i, 0.5), R(i + 1, 0.5)], look); m.mesh.poly([R(i + 1, 0.5), R(i, 0.5), e], look); m.mesh.poly([R(i, 1), R(i + 1, 1), P.at(tip[0], tip[1], tip[2] - 0.03)], dark); if (near) { const a = R(i, 1), b = R(i + 1, 1), d = (p) => [p[0], p[1] - 0.1, p[2]]; m.mesh.poly([a, b, d(b), d(a)], look); m.mesh.poly([b, a, d(a), d(b)], dark); } }
  if (near) for (let i = 0; i < n; i++) m.mesh.bar(P.at(tip[0], tip[1], tip[2] - 0.34), R(i * k, 0.55), 0.005, WHITE, 3);
}
function things(m) {
  if (m.level < 2) return; const near = m.level > 2;
  // a round of tree trunk for a table, with four blue ashtrays on it
  { const u = 0.2, o = 2.4, [x, , z] = P.at(u, o, 0), n = near ? 40 : 12, y0 = 16.45, y1 = 17.0, R = (i) => 0.6 * (1 + 0.06 * Math.sin(i * 0.47 + 1) + 0.025 * Math.sin(i * 1.9)), Q = (i, h, s = 1) => { const j = i % n, a = (j / n) * 6.2832; return [x + Math.cos(a) * R(j) * s, h, z + Math.sin(a) * R(j) * s]; }, BARK = [0x8a765f, 0x9a8670, 0x77644f].map((h) => of('boards', h)), CUT = [0xa39a8b, 0x978d7e].map((h) => of('render', h));
    for (let i = 0; i < n; i++) { m.mesh.poly([Q(i + 1, y0, 1.05), Q(i, y0, 1.05), Q(i, y1), Q(i + 1, y1)], BARK[Math.floor(chance(i) * 3)]); for (const [p, q, k] of [[1, 0.7, 0], [0.7, 0.66, 1], [0.66, 0.36, 0], [0.36, 0.33, 1]]) m.mesh.poly([Q(i, y1, q), Q(i, y1, p), Q(i + 1, y1, p), Q(i + 1, y1, q)].reverse(), CUT[k]); m.mesh.poly([Q(i + 1, y1, 0.33), Q(i, y1, 0.33), [x, y1, z]], CUT[0]); }
    const TRAY = gloss(0x24459a, 'blue', 60); for (const [a, b] of [[-0.27, 0.12], [0.0, -0.23], [0.02, 0.18], [0.29, -0.08]]) { const [p, , q] = P.at(u + a, o + b, 0); m.mesh.lathe({ x: p, z: q, sides: near ? 24 : 8, rings: [[0.115, y1], [0.12, y1 + 0.012], [0.112, y1 + 0.036], [0.095, y1 + 0.036], [0.085, y1 + 0.014], [0.001, y1 + 0.012]], ...TRAY }); } }
  roundTop(m, 2.85, 3.05, land(2.85), 0.6, 0.76); roundTop(m, 10.0, 1.6, land(10), 0.55, 0.74); set(m, [['seat', 8.65, 0.55, 1.45, 0, land(8.6)]]); tub(m, P, 7.35, 1.0, land(7.3), 0.36);
  redchair(m, 10.95, 1.75, land(11)); for (const [u, l] of [[7.0, 0.16], [7.12, 0.3]]) { m.mesh.bar(P.at(u + l, 0.95, land(7) + 0.02), P.at(u - 0.05, 0.72, land(7) + 1.35), 0.013, PLANK[2], 5); m.mesh.bar(P.at(u + l - 0.02, 1.0, land(7) + 0.05), P.at(u + l + 0.05, 0.88, land(7) + 0.05), 0.06, of('boards', 0x6c4a30), 5); }
  castSeat(m); for (const [u, o, l, s] of [[-4.35, 6.3, 0.25, 0.2], [-2.0, 6.4, -0.2, 0.6], [1.5, 6.1, 0.1, 0.1]]) brolly(m, u, o, land(u, o), l, s);
  // a low wall of stones along the terrace's west edge, and the boulders along the bottom of the yard
  const looks = [0x8d8271, 0x9c917e, 0x7c7263, 0xa89d8a, 0x857a68].map((h) => ({ layer: LAYER.ashlar, color: lin(h) })), low = P.across(-2.3, 0, -1); boulderWall(m, low, [[2.75, 0, 16.4, 17.2], [5.9, 0, 16.1, 17.05]], { looks, side: 1, wide: 0.55, size: 0.34, seed: 3 }); boulderWall(m, low, [[5.9, -0.4, 16.1, 17.05], [2.75, -0.4, 16.4, 17.2]], { looks, side: 1, wide: 0.45, size: 0.34, seed: 13 });
  boulderWall(m, P, [[-21.6, 9.3, 14.3, 15.9], [-16, 9.5, 14.75, 16.1], [-11, 9.7, 15.1, 16.3], [-7.6, 9.8, 15.4, 16.45]], { looks, side: 1, wide: 0.75, size: 0.55, seed: 8 }); set(m, [['agapleaves', -2.55, 3.1, 0.6, 0, 17.1], ['agapleaves', -2.6, 3.5, 0.55, 2, 17.1], ['silvermat', -2.55, 4.6, 0.5, 0, 17.05]]);
}
function redchair(m, u, o, y) { const RED = gloss(0xb3262a, 'red'), b = (a, c, r = 0.012) => m.mesh.bar(P.at(u + a[0], o + a[1], y + a[2]), P.at(u + c[0], o + c[1], y + c[2]), r, RED, 6); for (const s of [-0.22, 0.22]) { b([0.24, s, 0], [0.18, s, 0.45]); b([-0.24, s, 0], [-0.17, s, 0.45]); b([0.18, s, 0.45], [0.27, s, 0.88]); } box(m, P, u - 0.2, u + 0.2, o - 0.22, o + 0.22, y + 0.43, y + 0.46, RED); for (let i = 0; i < 5; i++) b([0.2, -0.16 + i * 0.08, 0.46], [0.27, -0.16 + i * 0.08, 0.86], 0.009); b([0.27, -0.23, 0.87], [0.27, 0.23, 0.87], 0.016); }
// The white garden seat: three boards to its back, its ends of cast iron, looking west down the yard.
function castSeat(m) {
  const p = P.at(-3.95, 3.17, 0), g = new Frame(p[0], p[2], P.n[0] * 0.946 - P.t[0] * 0.323, P.n[1] * 0.946 - P.t[1] * 0.323), y = 16.38, W = gloss(0xefeee8), near = m.level > 2, len = 1.5, slat = (o0, o1, y0, y1) => box(m, g, 0, len, o0, o1, y + y0, y + y1, W); for (let i = 0; i < 5; i++) slat(0.02 + i * 0.095, 0.095 + i * 0.095, 0.42, 0.445); for (const [h, o] of [[0.5, -0.02], [0.62, -0.06], [0.74, -0.1]]) slat(o - 0.02, o + 0.005, h, h + 0.09);
  const iron = (u, line, r) => { for (let i = 1; i < line.length; i++) m.mesh.bar(g.at(u, line[i - 1][0], y + line[i - 1][1]), g.at(u, line[i][0], y + line[i][1]), r, W, near ? 6 : 4); }, curl = (c, h, r, a, b) => Array.from({ length: 11 }, (_, i) => { const t = a + ((b - a) * i) / 10, q = r * (1 - i * 0.045); return [c + Math.cos(t) * q, h + Math.sin(t) * q]; });
  for (const u of [0.07, len - 0.07]) { iron(u, [[-0.16, 0], [-0.07, 0.1], [-0.02, 0.25], [0.0, 0.42], [-0.04, 0.6], [-0.12, 0.88]], 0.02); iron(u, [[0.58, 0], [0.5, 0.08], [0.45, 0.25], [0.47, 0.42]], 0.02); iron(u, [[0.0, 0.41], [0.5, 0.41]], 0.018); iron(u, [[-0.05, 0.64], [0.15, 0.66], [0.38, 0.65], ...curl(0.44, 0.57, 0.08, 1.57, -3.6)], 0.018); if (near) { iron(u, [[0.47, 0.42], [0.5, 0.5]], 0.016); iron(u, curl(0.22, 0.25, 0.12, 2.4, -3.6), 0.012); iron(u, curl(0.22, 0.54, 0.075, 0.6, 6.6), 0.01); } }
}

// A tree aeonium by the gate: pale crooked arms, each ending in a green rosette (P1003).
function aeonium(m) {
  const near = m.level > 2, BARK = of('render', 0xb39a86), LEAVES = [0x7c9430, 0x90a63c, 0x68802a].map((h) => of('render', h)), base = [-24.55, 54.1, 7.0];
  const arm = (p, q, r) => { const k = p.map((v, i) => (v + q[i]) / 2 + (i < 2 ? 0.05 : 0.02) * (chance(q[0] * 31 + i) - 0.5)); m.mesh.bar(P.at(...p), P.at(...k), r, BARK, near ? 7 : 4); m.mesh.bar(P.at(...k), P.at(...q), r * 0.85, BARK, near ? 7 : 4); };
  const o3 = (c, s) => s * 0.9; // turned a little to the lane
   const rose = ([u, o, y], R, seed) => { for (const [n, r, up] of near ? [[12, 1, 0.3], [10, 0.8, 0.55], [8, 0.55, 0.75], [5, 0.3, 0.85]] : [[7, 1, 0.5]]) for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832 + seed + r * 5, c = Math.cos(a), s = Math.sin(a), w = (R * r * 2.1) / n + 0.008, Q = (k, v, h) => P.at(u + c * R * r * k - s * v, o + s * R * r * k + c * v, y + h * R - o3(c, s) * k * r * R * 0.45); m.mesh.blade([Q(0.1, 0, 0), Q(0.6, w, up * 0.6), Q(0.92, w * 0.7, up), Q(1, 0, up * 1.05), Q(0.92, -w * 0.7, up), Q(0.6, -w, up * 0.6)], [0, 1, 0], LEAVES[(i + seed) % 3]); } };
  for (const [k, tips] of [[[-24.75, 54.05, 7.45], [[-25.0, 54.0, 8.0], [-24.85, 54.15, 7.78], [-25.1, 54.2, 7.72]]], [[-24.5, 54.0, 7.5], [[-24.62, 53.95, 8.05], [-24.4, 54.05, 8.02], [-24.58, 54.2, 7.8]]], [[-24.2, 54.1, 7.4], [[-24.18, 54.0, 7.98], [-24.0, 54.1, 7.85]]], [[-23.7, 54.25, 7.3], [[-23.52, 54.25, 7.78], [-23.66, 54.4, 7.62]]]]) { k[0] += 0.13; k[2] += 0.18; arm(base, k, 0.03); tips.forEach((v, i) => { const t = [v[0] + 0.13, v[1], v[2] + 0.3]; arm(k, t, 0.019); rose(t, 0.085, Math.round(t[0] * 7 + i) & 7); }); }
}

// --- the foot of the field (P1003): the gate by the lane, and the boards set about it
function field(m) {
  const low = (u, o) => 7.05 + Math.max(0, (53.5 - o)) * 0.28 + (u + 22) * 0.03, rows = []; if (m.level > 1) { for (const [u, o, s, h] of [[-13.9, 41.2, 4.0, 8.95], [-13.3, 41.0, 3.7, 9.05], [-12.2, 40.5, 4.1, 9.2], [-4.5, 31.3, 4.3, 11.1], [-4.1, 31.5, 4.0, 11.1], [-3.5, 32.4, 2.4, 11.0], [-2.1, 32.5, 4.1, 11.0], [-1.5, 32.7, 3.0, 11.05], [-1.2, 33.2, 4.5, 10.95], [-0.2, 33.3, 2.9, 10.95]]) rows.push(['echiumseed', u, o, s, 0, h]); for (const [u, o, s] of [[-24.4, 53.3, 0.95], [-23.9, 52.9, 0.8], [-24.9, 53.6, 0.85], [-23.2, 52.9, 0.9], [-22.6, 52.9, 0.75]]) rows.push(['greenaeonium', u, o - 0.4, s * 0.8, 0, low(u, o)]); set(m, rows); aeonium(m); }
  const a = P.at(-22.2, 54, 0), b = P.at(-18.8, 53.8, 0), g = new Frame(a[0], a[2], b[0] - a[0], b[2] - a[2]), y = 7.13, T = GREY, near = m.level > 2, W = 3.1; box(m, g, -0.1, 0.1, -0.1, 0.1, 6.7, 8.34, T[2]); box(m, g, W + 0.1, W + 0.28, -0.1, 0.1, 6.8, 8.45, T[1]); if (m.level < 2) { face(m, g, 0.1, W, 7.9, 8.1, 0.02, T[0]); return; }
  for (const u of [0, W + 0.19]) { const h = u ? 8.45 : 8.34, e = 0.1, c = [u, 0, h + 0.07]; for (const [p, q, n] of [[[-e, e], [e, e], [0, 1, 1]], [[e, e], [e, -e], [1, 0, 1]], [[e, -e], [-e, -e], [0, -1, 1]], [[-e, -e], [-e, e], [-1, 0, 1]]]) m.flat(g, [[u + p[0], p[1], h], [u + q[0], q[1], h], c], n, T[2]); }
  const rail = (u0, u1, y0, y1, k, o0 = -0.03, o1 = 0.03) => box(m, g, u0, u1, o0, o1, y0, y1, T[k]); rail(0.13, 0.22, y + 0.12, y + 1.16, 1, -0.04, 0.04); rail(W - 0.08, W, y + 0.12, y + 1.2, 1, -0.04, 0.04); rail(0.13, W, y + 1.02, y + 1.14, 0, -0.04, 0.04); [0.18, 0.36, 0.54, 0.74].forEach((h, i) => rail(0.2, W - 0.05, y + h, y + h + 0.09, (i % 2) + 1)); for (const [p, q] of [[0.2, 0.95], [W / 2, 0.95], [W / 2, W - 0.6]]) m.mesh.bar(g.at(p, -0.05, y + (p < 1 ? 1.0 : 1.02)), g.at(q, -0.05, y + 0.2), 0.042, T[0], 4);
  // the pub's own sign, stood against the post; the green board on the gate; the chalk board
  { const s = 1.16, c = P.at(-23.44, 53.95, 0), d = P.at(-22.34, 54.15, 0), k = new Frame(c[0], c[2], d[0] - c[0], d[2] - c[2]), y0 = 7.24; box(m, k, 0, s, -0.03, 0.0, y0, y0 + s, of('boards', 0x2a2422)); if (near) vessel(m, k, 0.002, 0.045, y0 + 0.045, s - 0.09); else face(m, k, 0.05, s - 0.05, y0 + 0.05, y0 + s - 0.05, 0.004, of('render', 0x6fa9c6)); for (const q of [[0, s, y0, y0 + 0.045], [0, s, y0 + s - 0.045, y0 + s], [0, 0.045, y0, y0 + s], [s - 0.045, s, y0, y0 + s]]) box(m, k, q[0], q[1], 0, 0.02, q[2], q[3], of('boards', 0x2a2422)); for (const u of [0.12, s - 0.18]) box(m, k, u, u + 0.06, -0.09, -0.03, 6.8, y0 + s - 0.1, T[1]); }
  const GREEN = gloss(0x1f7a58, 'green'), YELLOW = of('render', 0xe8b92e), k0 = 0.74, k1 = 1.52, h0 = 7.4, h1 = 7.86; box(m, g, k0, k1, 0.045, 0.06, h0, h1, GREEN); if (near) { for (const q of [[k0, k1, h0, h0 + 0.012], [k0, k1, h1 - 0.012, h1]]) box(m, g, q[0], q[1], 0.058, 0.063, q[2], q[3], WHITE); lettering(m, g, 'sevenstones', { mid: (k0 + k1) / 2 + 0.008, o: 0.0615, y: h1 - 0.235, high: 0.125, wide: 0.7, look: of('render', 0x15402f) }); lettering(m, g, 'sevenstones', { mid: (k0 + k1) / 2, o: 0.0625, y: h1 - 0.23, high: 0.125, wide: 0.7, look: YELLOW }); }
  { const SKY = gloss(0x7cc4d8, 'blue'), c = 2.02, w = 0.72, y0 = 6.98, y1 = 7.9; box(m, g, c, c + w, 0.1, 0.12, y0, y1, of('render', 0x33343b)); for (const q of [[c, c + w, y0, y0 + 0.045], [c, c + w, y1 - 0.045, y1], [c, c + 0.045, y0, y1], [c + w - 0.045, c + w, y0, y1]]) box(m, g, q[0], q[1], 0.1, 0.135, q[2], q[3], SKY); if (near) { lettering(m, g, 'the seven stones', { mid: c + w / 2, o: 0.1225, y: y1 - 0.17, high: 0.062, wide: 0.58, look: of('render', 0xe9e7e4) }); for (const [h, l] of [[0.21, 0.5], [0.235, 0.42]]) for (let i = 0; i < 16; i++) { const u = (j) => c + w / 2 - l / 2 + (l * j) / 16, q = (j) => y1 - h + 0.008 * Math.sin(j * 1.3); m.flat(g, [[u(i), 0.1225, q(i)], [u(i + 1), 0.1225, q(i + 1)], [u(i + 1), 0.1225, q(i + 1) + 0.008], [u(i), 0.1225, q(i) + 0.008]], [0, 1, 0], of('render', 0xd58bb4)); } } }
}

export const SEVEN_STONES = { 233561748: (mesh, level) => { const m = new Maker(mesh, level); pub(m); porch(m); shed(m); east(m); hanging(m); if (level > 0.5) beds(m); things(m); } };
