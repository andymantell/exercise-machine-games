// St Mary's Methodist Church, Church Street, Hugh Town, 1899: one tall room of brown granite under slate, its gable to the west, with a low hall built on behind it. OpenStreetMap w72499133, which has no row in buildings.json: landmarks.js draws it.
// Read from P1569 (the west front), P1373 (south side and east gable), P304 (the south side in a row) and P1145; five cameras solved together with the laser survey, within 1.5 pixels.
// In a frame of its own: u along the south wall from the west corner, o out from it to the south, heights over mean sea.
// Judged: the hall's north and east walls and their windows, the lower half of the north windows, the east windows' feet, the colours of the cards in the cases. The slab's upper line is worn away in P1569 and is left so.
import { block, chance, coping, gutter, pipe, ridge } from '../kit.js';
import { head, pointedHoles, pointedStones, pointedWindow, roundHoles, roundVent } from '../kit-gothic.js';
import { Frame, lin } from '../parts.js';
import { plant } from '../garden.js';
import { granite, lichen, slated } from '../recipes.js';
import own from './own.gen.js';
import { gloss, of, tint } from '../kit/basics.js';
import { lettering } from '../kit/lettering.js';
import { lampPost } from '../kit/fittings.js';
import { pyramidPier as pier, roughWall as low } from '../kit/yardwalls.js';
import { roughQuoins as corner } from '../kit/walls.js';
import { roundBars as bars } from '../kit/metal.js';

const L = 16.52, W = 11.26, MID = -W / 2, FOOT = 4.8, FALL = 0.849, TOP = 16.5, EAVE = TOP + FALL * MID, OVER = 0.3, END = 0.34, SHELF = 12.2; // EAVE: the slates' line over the long walls; SHELF: the top of the stone each coping starts from
const roof = (o) => TOP - FALL * Math.abs(o - MID);
const WARM = { high: [0.19, 0.31], long: [0.24, 0.64], rag: 0.02, joint: 0.006, split: 0.24, vary: 0.2, swell: 0.014, look: of('coursed', 0x726857), mortar: of('concrete', 0x6c6450), tones: [0x6d6351, 0x746955, 0x655d4d, 0x796e5a, 0x635a4c, 0x706756, 0x7d725b, 0x696154, 0x74664d].map(lin) };
const DULL = { ...WARM, rough: 0, look: of('coursed', 0x655b4e), mortar: of('concrete', 0x63594c), tones: [0x60574b, 0x675d4e, 0x585046, 0x6e6353, 0x544f45, 0x645a4d].map(lin) };
const BIG = [0x7b6f5b, 0x716755, 0x837761, 0x6a6152, 0x887b62, 0x746854].map((c) => of('concrete', c)), CAP = of('concrete', 0x7c7866), WHITE = gloss(0xf0f0ea), IRON = gloss(0x1a1b1d, 'black'), MAROON = gloss(0x2e1213, 'red'), DARK = of('render', 0x12110f), PALE = of('concrete', 0xc9c0ab), SLAB = of('concrete', 0xa09786), TERRA = of('concrete', 0x9a5c42), BLUE = gloss(0x1c3fb0, 'blue');
const SLATES = { slate: [0x54524e, 0x5d5a55, 0x4c4a47, 0x64605a], growth: [0x77704f, 0x7f7656, 0x6b6547, 0x877c58], wide: 0.3, gauge: 0.2 };

const tall = (c, y0 = 6.95) => ({ c, w: 0.45, y0, spring: 10.45, rise: 1.0 });
const FRONT = { big: { c: -5.65, w: 0.75, y0: 9.7, spring: 11.05, rise: 1.3 }, door: { c: -5.7, w: 0.75, y0: 5.9, spring: 7.72, rise: 1.2 }, sides: [tall(-8.45), tall(-2.87)], vent: { c: -5.65, y: 14.75, r: 0.52 } };
const SOUTH = [2.9, 6.55, 10.0, 13.75].map((c) => tall(c)), NORTH = [-2.95, -6.7, -10.1].map((c) => tall(c)), EAST = { sides: [tall(2.9), tall(8.15)], vent: { c: 5.5, y: 14.7, r: 0.5 } };

// One wall with its pointed windows: stones, glass and bars. From far off the windows lie flat on it.
function side(m, g, wall, windows, how, more = {}) {
  const fine = m.level > 1, vent = more.vent; granite(m, g, { ...wall, holes: fine ? [...windows.flatMap((w) => pointedHoles(w)), ...(more.holes ?? []), ...(vent ? roundHoles(vent.c, vent.y, vent.r) : [])] : [] }, 'coursed', how);
  for (const [i, w] of windows.entries()) {
    const big = w.w > 0.6; pointedStones(m, g, w, { tones: BIG, mortar: how.mortar, seed: i * 3 + how.seed, n: big ? 6 : 4, wide: big ? 0.42 : 0.36 });
    pointedWindow(m, g, w, big ? { lights: 3, rows: 1, transom: false, leaded: 0.1, paint: WHITE, seed: 90, glass: m.level > 2 ? gloss(0x59667a, 'black') : null } : { lights: 2, rows: 4, paint: WHITE });
    if (m.level > 0.5) m.box(g, w.c - w.w - 0.12, w.c + w.w + 0.12, -0.14, 0.1, w.y0 - 0.2, w.y0, BIG[i % 3], { under: true });
  }
  if (vent) roundVent(m, g, { ...vent, wide: 0.33, paint: WHITE, tones: BIG, mortar: how.mortar, seed: how.seed });
}


// What ends each coping over the long walls: a flat stone, the upright one it lies on, and a hollow curve back into the wall. g looks out of the gable; s: which way along it is outward.
function kneeler(m, g, u, s) {
  const near = m.level > 2, at = (a, b) => [Math.min(u + s * a, u + s * b), Math.max(u + s * a, u + s * b)], look = of('concrete', 0x8f8268); block(m, g, ...at(-0.5, 0.33), -END, 0.03, 11.32, SHELF - 0.13, look, { c: 0.015, back: true }); block(m, g, ...at(-0.42, 0.43), -END - 0.05, 0.1, SHELF - 0.13, SHELF, CAP, { c: 0.02, back: true });
  const n = near ? 6 : 2, P = Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * (Math.PI / 2); return [0.3 * (1 - Math.sin(t)), 11.32 - 0.5 * (1 - Math.cos(t))]; }); // hollow
  for (let i = 1; i <= n; i++) { const [a, y] = P[i - 1], [b, z] = P[i]; m.flat(g, [[u + s * a, -END, y], [u + s * a, 0.02, y], [u + s * b, 0.02, z], [u + s * b, -END, z]], [s, 0, -0.5], look); for (const [o, d] of [[0.02, 1], [-END, -1]]) m.flat(g, [[u, o, y], [u + s * a, o, y], [u + s * b, o, z], [u, o, z]], [0, d, 0], look); }
}

function room(m, f) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, N = f.back(0, -W), G = f.across(0, 0, -1), E = f.across(L, 0, 1), flat = [[0, EAVE - 0.05], [L, EAVE - 0.05]], gable = (a, b) => [[a, EAVE - 0.05], [(a + b) / 2, TOP + 0.02], [b, EAVE - 0.05]];
  const D = FRONT.door, hole = pointedHoles(D).map((h) => ({ ...h, deep: 0.05 }));
  side(m, f, { u0: 0, u1: L, y0: FOOT, top: flat }, SOUTH, { ...WARM, seed: 3 }); side(m, N, { u0: -L, u1: 0, y0: FOOT, top: flat.map(([u, y]) => [u - L, y]) }, NORTH, { ...DULL, seed: 5 });
  side(m, G, { u0: -W, u1: 0, y0: FOOT, top: gable(-W, 0) }, [FRONT.big, ...FRONT.sides], { ...WARM, seed: 7 }, { vent: FRONT.vent, holes: hole }); side(m, E, { u0: 0, u1: W, y0: FOOT, top: gable(0, W) }, EAST.sides, { ...DULL, seed: 9 }, { vent: EAST.vent });
  corner(m, f, 0, 0, 1, -1, 5.9, 11.3, 1); corner(m, f, 0, -W, 1, 1, 5.9, 11.3, 2); corner(m, f, L, 0, -1, -1, 6.1, 11.3, 3); corner(m, f, L, -W, -1, 1, 6.1, 11.3, 4);
  for (const g of [G, E]) { const a = g === G ? [-W, 0] : [0, W], mid = (a[0] + a[1]) / 2; coping(m, g, 0, { mid, top: TOP, ends: [[a[0] + 0.3, roof(-0.3)], [a[1] - 0.3, roof(-0.3)]], up: 0.16, wide: END + 0.05, thick: 0.16, over: 0.09, look: CAP }); if (!some) continue; kneeler(m, g, a[0], -1); kneeler(m, g, a[1], 1);
    const [x, , z] = g.at(mid, -0.13, 0); if (fine) { block(m, g, mid - 0.2, mid + 0.2, -END, 0.1, TOP + 0.02, TOP + 0.2, CAP, { c: 0.05, back: true }); m.mesh.lathe({ x, z, sides: near ? 10 : 6, rings: [[0.09, TOP + 0.18], [0.14, TOP + 0.26], [0.13, TOP + 0.36], [0.06, TOP + 0.43], [0.001, TOP + 0.44]], ...CAP }); } }
  // slates between the copings, red ridge tiles, black gutters on a course of stone
  for (const [s, o] of [[1, 0], [-1, -W]]) {
    const q = o + s * OVER, y = EAVE - FALL * OVER; slated(m, f, { left: () => END, right: () => L - END, top: [MID, TOP], foot: [q, y], ...SLATES, grown: lichen({ ridge: 0.35, all: 0.05, left: 0.25, right: 0.3, long: L - 0.7, seed: 4 + s }), seed: 3 + s });
    m.flat(f, [[END, q, y - 0.02], [L - END, q, y - 0.02], [L - END, o, y - 0.02], [END, o, y - 0.02]], [0, 0, -1], DARK); if (some) m.box(s > 0 ? f : N, s > 0 ? 0.3 : -L + 0.3, s > 0 ? L - 0.3 : -0.3, 0, 0.16, y - 0.2, y - 0.03, BIG[2], { under: true });
    if (near) gutter(m, f, END, L - END, q - s * 0.02, y - 0.0, IRON, s); else if (fine) m.box(f, END, L - END, Math.min(q, q + s * 0.1), Math.max(q, q + s * 0.1), y - 0.08, y + 0.01, IRON, { under: true, back: true });
  }
  if (near) ridge(m, f, END, L - END, MID, TOP + 0.1, FALL, TERRA, { r: 0.12, long: 0.45 }); else if (fine) m.box(f, END, L - END, MID - 0.12, MID + 0.12, TOP - 0.05, TOP + 0.09, TERRA);
  if (fine) { m.box(f, 7.5, 8.15, MID - 0.3, MID + 0.3, TOP - 0.3, TOP + 0.24, of('render', 0x9b9a92), { back: true }); m.box(f, 7.44, 8.21, MID - 0.36, MID + 0.36, TOP + 0.24, TOP + 0.29, of('render', 0x3f4245), { under: true, back: true }); } // a small square vent on the ridge (P1373)
  for (const [g, u] of [[f, 4.6], [f, 12.4], [N, -5.0], [N, -12.4]]) if (near) pipe(m, g, u, 0.03, 5.95, EAVE - FALL * OVER - 0.1, IRON, 0.3); else if (fine) m.pipe(g, u, 0, 5.95, EAVE - 0.35, IRON);
  doorway(m, G, fine, near); signs(m, f, G, some, near);
}

// The west door: one maroon leaf shut, the other folded back against the wall, dark glass over them behind two curved bars (P1569).
function doorway(m, g, fine, near) {
  const D = FRONT.door, { c, w, y0, spring } = D, arch = head(D, near ? 9 : 4); if (!fine) { m.flat(g, [[c - w, 0.02, y0], ...arch.map(([u, y]) => [u, 0.02, y]), [c + w, 0.02, y0]], [0, 1, 0], MAROON); return; }
  pointedStones(m, g, D, { tones: BIG, mortar: WARM.mortar, seed: 21, n: 5, wide: 0.46, deep: 0.32 }); const b = -0.32, T = spring, IN = -1.5;
  m.flat(g, arch.map(([u, y]) => [u, b, y]), [0, 1, 0], of('render', 0x0d0b0b)); m.box(g, c - w, c + w, b - 0.06, b + 0.05, T - 0.05, T + 0.05, MAROON, { under: true });
  for (const s of [-1, 1]) { const P = []; for (let i = 0; i <= 8; i++) { const t = i / 8; P.push([c + s * (0.06 + 0.3 * t * t), T + 0.05 + 0.86 * t]); } for (let i = 1; i < P.length; i++) m.flat(g, [[P[i - 1][0] - 0.018, b + 0.03, P[i - 1][1]], [P[i - 1][0] + 0.018, b + 0.03, P[i - 1][1]], [P[i][0] + 0.018, b + 0.03, P[i][1]], [P[i][0] - 0.018, b + 0.03, P[i][1]]], [0, 1, 0], MAROON); }
  // what is dark inside
  const box = [[[c, b, y0], [c, IN, y0], [c, IN, T], [c, b, T], 1], [[c + w, b, y0], [c + w, IN, y0], [c + w, IN, T], [c + w, b, T], -1]]; for (const [p, q, r, s, n] of box) m.flat(g, [p, q, r, s], [n, 0, 0], of('render', 0x2c2621)); m.flat(g, [[c, IN, y0], [c + w, IN, y0], [c + w, IN, T], [c, IN, T]], [0, 1, 0], DARK); m.flat(g, [[c, b, y0 + 0.01], [c + w, b, y0 + 0.01], [c + w, IN, y0 + 0.01], [c, IN, y0 + 0.01]], [0, 0, 1], of('render', 0x3a1f1c)); m.flat(g, [[c, b, T], [c + w, b, T], [c + w, IN, T], [c, IN, T]], [0, 0, -1], DARK);
  const leaf = (u0, u1, o) => { m.box(g, u0, u1, o, o + 0.045, y0 + 0.02, T - 0.05, MAROON, { under: true, back: true }); const n = 5; if (near) for (let i = 0; i < n; i++) { const a = u0 + 0.05 + ((u1 - u0 - 0.1) * i) / n, d = u0 + 0.05 + ((u1 - u0 - 0.1) * (i + 1)) / n; block(m, g, a + 0.004, d - 0.004, o + 0.045, o + 0.056, y0 + 0.1, T - 0.12, tint(MAROON, i, 0.3), { c: 0.004 }); } };
  leaf(c - w, c, b); leaf(c + w + 0.02, c + 2 * w - 0.06, 0.075); if (near) { m.mesh.bar(g.at(c - 0.08, b + 0.1, 6.95), g.at(c - 0.08, b + 0.04, 6.95), 0.025, gloss(0x9a7c3e), 8); for (const y of [6.4, 7.3]) m.box(g, c + w - 0.02, c + w + 0.2, 0.12, 0.13, y - 0.02, y + 0.02, IRON, { under: true }); }
  for (let i = 0; i < 2; i++) m.box(g, c - w - 0.05 + i * (w + 0.05), c + i * (w + 0.05), b, 0.1, y0 - 0.3, y0, [PALE, tint(PALE, 3)][i], { under: false });
  // a lamp over the tip, the date in two stones
  const [x, , z] = g.at(c + 0.02, 0.2, 0); m.mesh.bar(g.at(c + 0.02, 0, 9.5), g.at(c + 0.02, 0.2, 9.46), 0.014, IRON, 5); m.mesh.lathe({ x, z, sides: near ? 12 : 6, rings: [[0.02, 9.47], [0.1, 9.42], [0.11, 9.38], [0.085, 9.36], [0.06, 9.24], [0.001, 9.2]], ...gloss(0x3c4038, 'grey') });
  for (const [u, n] of [[-6.42, '18'], [-4.95, '99']]) { block(m, g, u - 0.24, u + 0.24, 0, 0.075, 8.88, 9.2, BIG[2], { c: 0.012 }); if (near) lettering(m, g, n, { mid: u, o: 0.078, y: 8.97, high: 0.15, look: of('concrete', 0x4f4638) }); }
}

// The slab under the vent, the blue noticeboard between its two cases, the foundation stone, the case round the corner (P304).
function signs(m, f, g, some, near) {
  if (!some) return; block(m, g, -6.65, -4.65, 0, 0.07, 13.1, 13.7, SLAB, { c: 0.01 }); if (near) { lettering(m, g, 'methodist stone', { mid: -5.6, o: 0.073, y: 13.17, high: 0.14, wide: 1.3, look: of('concrete', 0x615a4e) }); }
  block(m, g, -3.35, -2.42, 0, 0.07, 5.8, 6.4, SLAB, { c: 0.01 }); if (near) for (const [y, w] of [[6.33, 0.7], [6.2, 0.74], [6.08, 0.6]]) for (let u = -2.885 - w / 2, i = 0; u < -2.885 + w / 2; i++) { const l = 0.025 + 0.03 * chance(i + y * 9); m.flat(g, [[u, 0.073, y - 0.1], [u + l, 0.073, y - 0.1], [u + l, 0.073, y - 0.055], [u, 0.073, y - 0.055]], [0, 1, 0], of('concrete', 0x7f776a)); u += l + 0.018 + (chance(i * 3 + y) > 0.8 ? 0.05 : 0); } // its cut lines, too small to read
  const a = -2.17, b = -0.43, c = (a + b) / 2, h = 0.38, y0 = 6.72, y1 = 7.58, tip = 7.78, card = (p, q, y, z, hex) => m.flat(g, [[p, 0.118, y], [q, 0.118, y], [q, 0.118, z], [p, 0.118, z]], [0, 1, 0], gloss(hex));
  const gabled = (o, e, look) => m.flat(g, [[c - h - e, o, y0 - e], [c + h + e, o, y0 - e], [c + h + e, o, y1 + e], [c, o, tip + e * 1.2], [c - h - e, o, y1 + e]], [0, 1, 0], look); m.box(g, a, b, 0, 0.11, y0 - 0.03, y1, WHITE, { under: true }); m.box(g, c - h - 0.03, c + h + 0.03, 0, 0.115, y0 - 0.03, y1, WHITE, { under: true }); gabled(0.117, 0.03, WHITE); gabled(0.121, 0, BLUE); for (const s of [-1, 1]) m.flat(g, [[c, 0, tip + 0.04], [c, 0.117, tip + 0.04], [c + s * (h + 0.03), 0.117, y1 + 0.03], [c + s * (h + 0.03), 0, y1 + 0.03]], [s, 0, 1], WHITE);
  for (const [p, q] of [[a + 0.06, c - h - 0.06], [c + h + 0.06, b - 0.06]]) { card(p, q, y0 + 0.05, y1 - 0.06, 0x6d6c66); if (!near) continue; const w = q - p; card(p + w * 0.12, p + w * 0.86, y0 + 0.36, y1 - 0.12, p < c ? 0xdedcd2 : 0xb9cf9c); card(p + w * 0.24, p + w * 0.8, y0 + 0.1, y0 + 0.32, 0xe7e5dc); for (let i = 0; i < 7; i++) { const y = y1 - 0.18 - i * 0.045; m.flat(g, [[p + w * 0.2, 0.12, y], [p + w * (0.55 + 0.22 * chance(i + p)), 0.12, y], [p + w * (0.55 + 0.22 * chance(i + p)), 0.12, y + 0.014], [p + w * 0.2, 0.12, y + 0.014]], [0, 1, 0], gloss(0x8b8a82)); } }
  if (near) { [['methodist 1', 7.52, 0.5], ['methodist 2', 7.38, 0.56], ['methodist 3', 7.24, 0.4]].forEach(([n, y, w]) => lettering(m, g, n, { mid: c, o: 0.124, y, high: 0.085, wide: w, look: WHITE })); for (let i = 0; i < 8; i++) { const y = 7.13 - i * 0.045 - (i > 4 ? 0.06 : 0), w = 0.2 + 0.1 * chance(i * 3.3); for (let u = c - w, k = 0; u < c + w; k++) { const l = 0.02 + 0.035 * chance(k * 1.7 + i); m.flat(g, [[u, 0.124, y], [Math.min(c + w, u + l), 0.124, y], [Math.min(c + w, u + l), 0.124, y + 0.02], [u, 0.124, y + 0.02]], [0, 1, 0], gloss(0xb9c4e8)); u += l + 0.012; } } } // its small print, too small to read
  m.box(f, 14.85, 16.4, 0, 0.1, 6.9, 7.95, WHITE, { under: true }); for (let i = 0; i < 3; i++) { const u = 14.92 + i * 0.49; m.flat(f, [[u, 0.103, 6.98], [u + 0.42, 0.103, 6.98], [u + 0.42, 0.103, 7.87], [u, 0.103, 7.87]], [0, 1, 0], gloss([0x8fc0cf, 0xd8c463, 0x9a8fb4][i])); if (near) for (let k = 0; k < 6; k++) m.flat(f, [[u + 0.05, 0.106, 7.05 + k * 0.13], [u + 0.2 + 0.17 * chance(k + i * 5), 0.106, 7.05 + k * 0.13], [u + 0.2 + 0.17 * chance(k + i * 5), 0.106, 7.1 + k * 0.13], [u + 0.05, 0.106, 7.1 + k * 0.13]], [0, 1, 0], gloss(k % 3 ? 0xe9ebe2 : 0x4b5a72)); } // the three posters of P1373
  // a mended crack up from the left-hand window (P1569)
  if (near) { let u = -8.5, y = 11.85; for (let i = 0; i < 16; i++) { const v = u + (i % 2 ? 0.015 : 0.07) * (chance(i * 3) > 0.35 ? 1 : -1), z = y + (i % 2 ? 0.14 : 0.03); m.flat(g, [[u - 0.012, 0.06, y], [u + 0.012, 0.06, y], [v + 0.012, 0.06, z], [v - 0.012, 0.06, z]], [0, 1, 0], of('concrete', 0xb8ad98)); u = v; y = z; } }
}

const LANE = { high: [0.1, 0.2], long: [0.13, 0.36], rag: 0.05, joint: 0.012, split: 0.5, vary: 0.4, swell: 0.045, look: of('rubble', 0x59574e), mortar: of('concrete', 0x34312b), tones: [0x65645c, 0x727066, 0x53534e, 0x7c786d, 0x5d5a4f, 0x6e6a5c].map(lin) };

// The yard before the west front, and the low walls round the south side as far as the next house's path. Its front wall and piers stand where P1569 and P1145 cross and the survey has them (2027-01-01): 3.7 m before the front, and the wall turns in to the corner pier 8.75 m along, not at the corner of the church.
function yard(m, f) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, X = -3.72, back = { cap: some };
  low(m, f, [[X, -8.75, 5.4, 5.8], [X, -7.1, 5.42, 5.8]], { ...back, seed: 2 }); low(m, f, [[X, -4.16, 5.45, 5.88], [X, 0.2, 5.5, 5.92], [X + 0.1, 3.3, 5.5, 5.98]], { ...back, seed: 4 }); low(m, f, [[X + 0.1, 3.3, 5.5, 5.98], [3.5, 3.15, 5.72, 6.14], [11.5, 3.05, 5.85, 6.3], [19.3, 3.05, 5.98, 6.5]], { ...back, seed: 6 }); low(m, f, [[19.3, 3.05, 5.98, 6.5], [19.72, 0.4, 6.08, 6.5], [19.4, -4.5, 6.1, 6.5]], { ...back, seed: 8 });
  low(m, f, [[-0.5, -11.75, 5.45, 6.1], [-2.3, -10.95, 5.42, 5.95], [-3.05, -10.1, 5.4, 5.86], [X, -8.75, 5.4, 5.8]], { ...back, how: LANE, seed: 10 });
  pier(m, f, -3.58, -6.87, 0.64, 5.4, 6.0, 6.39, 1); pier(m, f, -3.58, -4.39, 0.64, 5.4, 6.0, 6.39, 2); pier(m, f, -0.3, -11.6, 0.6, 5.4, 6.72, 7.03, 3);
  // cream steps between the piers and a paved way on to the door
  for (const [i, u, y] of [[0, -4.0, 5.56], [1, -3.6, 5.68], [2, -3.25, 5.8], [3, -2.9, 5.92]]) m.box(f, u, i < 3 ? -2.9 : 0.02, i < 1 ? -6.74 : -6.55, i < 1 ? -4.6 : -4.71, y - 0.45, y, tint(PALE, i + 2, 0.1)); m.flat(f, [[-3.0, -7.2, 5.88], [-0.0, -7.2, 5.88], [-0.0, 0.6, 5.88], [-3.0, 0.6, 5.88]], [0, 0, 1], of('concrete', 0xb3a995));
  m.flat(f, [[-2.6, -10.1, 5.8], [0, -11.2, 5.8], [0, -7.2, 5.8], [-3.1, -7.2, 5.8], [-3.1, -8.9, 5.8]], [0, 0, 1], of('concrete', 0x8d8370)); m.flat(f, [[-3.3, 0.6, 5.87], [0, 0.6, 5.87], [19.3, 0.6, 6.1], [19.3, 1.7, 6.1], [-3.3, 1.7, 5.87]], [0, 0, 1], of('concrete', 0xbdb4a2));
  for (const [a, b] of [[-8.7, -7.2], [-4.07, 3.2]]) m.box(f, -3.35, -2.8, a, b, 5.4, 5.84, of('concrete', 0x4a4032)); m.flat(f, [[-3.35, -8.7, 5.84], [-2.9, -9.95, 5.84], [-2.1, -10.75, 5.84], [-1.7, -10.3, 5.84], [-2.4, -9.6, 5.84], [-2.8, -8.7, 5.84]], [0, 0, 1], of('concrete', 0x4a4032)); // beds of earth behind the wall
  bars(m, f, [[-1.3, -4.6, 5.88, 6.88], [-1.3, -0.15, 5.88, 6.6]], { gap: 0.42, rail: 0.016 }); bars(m, f, [[-1.6, -6.86, 5.85, 6.65], [-1.6, -6.68, 5.85, 6.85], [-1.6, -6.26, 5.85, 6.86]], { gap: 0.13, rail: 0.018 }); // the rail beside the slope, and a short curled one left of the door
  bars(m, f, [[17.4, 2.8, 6.4, 7.38], [19.38, 2.8, 6.45, 7.42], [19.62, 0.3, 6.4, 7.4], [19.32, -4.2, 6.4, 7.4]], { gap: 0.16, spears: true, low: 0.35, r: 0.01 });
  if (some) lampPost(m, f, -3.5, 4.0, 5.55);
  if (some) plant(m.mesh, own.gardens.methodistchurch, m.level);
}


// The hall behind: a slate roof from the chapel's back wall northward, and before it a flat-roofed room whose dark board meets at a corner over the lane (P1569).
function hall(m, f) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, H = 8.5, P = [[5.75, -W], [5.5, -14.9], [4.95, -16.4], [7.2, -21.4], [10.6, -23.9], [12.3, -24.2]], FASCIA = gloss(0x1f2022, 'black'), GREYWALL = of('render', 0x6c6860), R = { u: 15.3, y: 11.1, a: 12.3, b: 18.6, n: -26.3 }, fall = 0.8, E = f.across(R.b, 0, 1), N = f.back(0, R.n), low0 = (u) => R.y - fall * Math.abs(u - R.u);
  const seg = P.slice(1).map((q, i) => { const A = f.at(...P[i], 0), B = f.at(...q, 0); return [new Frame(B[0], B[2], A[0] - B[0], A[2] - B[2]), Math.hypot(A[0] - B[0], A[2] - B[2])]; }), win = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [] }, make: 'casement', paint: WHITE, frame: 0.06, deep: 0.12, ajar: false, sill: false, ...more });
  const openings = { 0: [win(3.2, 3.5, 7.3, 7.95)], 1: [{ u0: 0.45, u1: 1.15, y0: 5.85, y1: 7.95, style: 'door', leaf: 'half', panes: [2, 3], paint: gloss(0xdedccf), frame: gloss(0xdedccf), deep: 0.1, sill: false, step: false }], 2: [win(1.35, 2.0, 7.3, 8.02), win(2.9, 3.7, 7.05, 8.1, { style: { split: [0.5] } })] };
  seg.forEach(([g, l], i) => { const holes = openings[i] ?? [], wall = { u0: 0, u1: l, y0: FOOT, top: [[0, H - 0.2], [l, H - 0.2]] }; if (i === 2 || i === 3) granite(m, g, { ...wall, holes: some ? holes : [] }, 'coursed', { ...LANE, swell: 0.02, high: [0.14, 0.26], long: [0.2, 0.5], look: of('coursed', 0x5b5850), tones: [0x66635c, 0x726e64, 0x5a5852, 0x79746a].map(lin), seed: 50 + i }); else m.wall(g, { ...wall, look: GREYWALL, holes: some ? holes : [] }); if (!some) for (const w of holes) m.window(g, 0.02, w);
    for (const w of i === 2 && fine ? holes : []) m.box(g, w.u0 - 0.1, w.u1 + 0.1, -0.1, 0.09, w.y0 - 0.12, w.y0, of('concrete', 0x6b665c), { under: true });
    m.box(g, -0.06, l + 0.06, -0.3, 0.2, H - 0.3, H + 0.02, FASCIA, { under: true }); if (near) gutter(m, g, 0, l, 0.2, H - 0.06, IRON); });
  m.wall(f.across(12.3, 0, -1), { u0: -26.3, u1: -W, y0: FOOT, top: [[-26.3, 8.66], [-W, 8.66]], look: GREYWALL });
  m.flat(f, [[12.3, -W], ...P].map(([u, o]) => [u, o, H + 0.02]), [0, 0, 1], of('concrete', 0x6b6c69));
  // the gabled part
  for (const s of [-1, 1]) { const g = new Frame(...[f.at(R.u, 0, 0)].flatMap(([x, , z]) => [x, z]), -f.n[0] * s, -f.n[1] * s), far = s < 0 ? R.u - R.a : R.b - R.u + 0.2, A = s > 0 ? [W, -R.n + 0.12] : [R.n - 0.12, -W]; slated(m, g, { left: () => A[0], right: () => A[1], top: [0, R.y], foot: [far, R.y - fall * far], slate: [0x85888a, 0x7b7e80, 0x909394, 0x74777a], growth: [0x8b8670, 0x958f76], grown: lichen({ ridge: 0.15, all: 0.1, long: 15, seed: 3 }), wide: 0.3, gauge: 0.2, seed: 60 + s }); }
  { const g = f.across(R.u, 0, 1); if (near) ridge(m, g, W, -R.n + 0.1, 0, R.y + 0.1, fall, TERRA, { r: 0.11 }); else if (fine) m.box(g, W, -R.n + 0.1, -0.1, 0.1, R.y - 0.03, R.y + 0.08, TERRA, { back: true }); }
  const y1 = low0(R.b) - 0.04, top = [[-R.b, y1], [-R.u, R.y - 0.05], [-R.a, low0(R.a) - 0.04]], pane = (a, b) => win(a, b, 7.0, 8.15, { style: { split: [0.5] }, sill: true }); m.wall(N, { u0: -R.b, u1: -R.a, y0: FOOT, top, look: GREYWALL, holes: some ? [pane(-16.3, -14.5)] : [] }); m.wall(E, { u0: W, u1: -R.n, y0: FOOT, top: [[W, y1], [-R.n, y1]], look: GREYWALL, holes: some ? [pane(13, 14.4), pane(17, 18.4), pane(21, 22.4)] : [] });
  // its south end, past the church's corner: dark slates hung down to the gutter's height, and a small window in the roof above (P1373)
  { const S = new Frame(...[f.at(0, -W - 0.02, 0)].flatMap(([x, , z]) => [x, z]), ...f.t); m.wall(S, { u0: L - 0.1, u1: R.b, y0: FOOT, top: [[L - 0.1, low0(L - 0.1) - 0.04], [R.b, y1]], look: of('slate', 0x3a3c42) }); m.flat(f, [[L, -W + 0.1, low0(L) + 0.02], [R.b + 0.2, -W + 0.1, low0(R.b + 0.2) + 0.02], [R.b + 0.2, -W + 0.1, low0(R.b + 0.2) - 0.14], [L, -W + 0.1, low0(L) - 0.14]], [0, 1, 0], of('slate', 0x2f3136)); }
  for (const s of [-1, 1]) { const q = s < 0 ? R.a : R.b + 0.2; m.flat(N, [[-R.u, 0.12, R.y + 0.03], [-q, 0.12, low0(q) + 0.03], [-q, 0.12, low0(q) - 0.14], [-R.u, 0.12, R.y - 0.14]], [0, 1, 0], WHITE); } if (fine) m.skylight(E, { u0: W + 0.5, u1: W + 1.1, mid: R.u - R.b, ridge: R.y + 0.02, o: 0.2, y: low0(R.b + 0.2) + 0.02, from: 0.4, to: 0.72 }); if (fine) m.box(E, W, -R.n, 0.2, 0.3, y1 - 0.16, y1 - 0.06, IRON, { under: true });
  m.flat(f, [[R.b + 0.2, -W, y1 - 0.14], [R.b + 0.2, R.n, y1 - 0.14], [R.b, R.n, y1 - 0.14], [R.b, -W, y1 - 0.14]], [0, 0, -1], DARK);
  low(m, f, [[6.88, -21.5, 5.5, 6.75], [5.75, -19.0, 5.5, 7.2], [4.62, -16.5, 5.5, 7.55]], { thick: 0.4, how: LANE, cap: false, seed: 12, back: false }); // the old wall that stands before it along the lane, ending in squared stones by the door
  if (near) for (let y = 5.5, i = 0; y < 7.4; i++) { const h = 0.16 + 0.08 * chance(i * 3), g = seg[1][0]; const [A] = [f.at(4.62, -16.5, 0)], k = new Frame(A[0], A[2], f.t[0] * 0.38 + f.n[0] * 0.92, f.t[1] * 0.38 + f.n[1] * 0.92); block(m, k, -0.3 - 0.25 * (i % 2), 0.03, -0.42, 0.05, y + 0.006, y + h - 0.006, tint(BIG[i % 6], i, 0.3), { c: 0.02, back: true }); y += h; }
}

export function methodistChurch(mesh, level, _, Maker) { const m = new Maker(mesh, level), f = new Frame(541.304, -552.091, 0.9635, -0.2677); room(m, f); hall(m, f); yard(m, f); }
export const METHODIST_CHURCH = { 72499133: methodistChurch };
