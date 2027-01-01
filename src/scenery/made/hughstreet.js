// The corner of Hugh Street and The Bank in Hugh Town: the street end of the Atlantic Hotel with its glazed bar, the Atlantic Inn beside it, the Kavorna
// cafe and the post office across the road, and the pavements, kerbs between them. Read off two photographs, one from each end of the street,
// flattened to elevations in metres (good to about 0.3 m); plans and roofs come from the laser survey. The backs are judged.
// The Atlantic's street side is as in June 2026, in sage green (P230; Andy chose the newer look, 2026-12-31), the blooms in its baskets as full as in P720 (2017). Judged: that the bar and the gable by the quay have the same green,
// and that the hotel's name still stands on that gable as it did in 2011. Left out: bunting, the coffee boards and the hanging board of 2017, which had gone by 2026. Heights are metres above mean sea level.
import { WALLS, Frame, LOOK, lin } from '../parts.js';
import { plant } from '../garden.js';
import { ashlar } from '../kit.js';
import { LAYER } from '../textures.js';
import gardens from './gardens.gen.js';
import { lastHouse } from './mumfords.js';
import { put } from './westfront.js';
import { between as side, gloss, of, paint, raised, turnedAt } from '../kit/basics.js';
import { basket, chalkedBoard, downpipe as drain, hangingSign as hung, hungBoard, noticeCase, signBarrel } from '../kit/fittings.js';
import { columnPorch, consoledDoorway } from '../kit/porches.js';
import { panedShopWindow, scroll } from '../kit/shopfronts.js';
import { kerbedPavement } from '../kit/ground.js';
import { laidWall, slateFacedDormer } from '../kit/walls.js';
import { lettering } from '../kit/lettering.js';
import { blackBand as banded } from '../kit/windows.js';
import { pitchedRoof as pitched } from '../kit/roofs.js';

const STONE = paint(0xaa9d8b, LAYER.squared), DARKSTONE = paint(0x6f665c, LAYER.squared), STACK = paint(0x97938a), SLATES = paint(0x7d7a70, LAYER.slate), HUNG = paint(0x6d6f70, LAYER.slate), OLD = paint(0x6a655c, LAYER.slate), BROWN = paint(0x66615a, LAYER.slate);
const SAGE = gloss(0x7f9079, 'green'), DARKSAGE = gloss(0x71826c, 'green'), PIPE = gloss(0xa3aa9d), GREYGREEN = gloss(0x66716c, 'grey'), PALESTAR = gloss(0xaab4ae), CREAM = paint(0xb7b2a6), NEWSLATES = paint(0x5f6872, LAYER.slate), NEWHUNG = paint(0x59636e, LAYER.slate), NEWSLATE = [[0x5b6570, 0.45], [0x66707a, 0.3], [0x515a65, 0.25]].map(([c, n]) => [lin(c), n]);
const BLACK = paint(0x17181a), IRON = paint(0x25272a), SILVER = paint(0xb9bbb8), BOARD = paint(0x1b1a1c), LEAD = paint(0x55585a), SHADE = paint(0x9fb0bb), PANEL = paint(0x2f6fa8, LAYER.boards), WOOD = paint(0x7d705e, LAYER.boards);
const HOTEL = [0xb0a18d, 0xa59681, 0xb8ab98, 0xa09282, 0xb39c84, 0xab9d8c].map(lin), INNS = [0xb39a84, 0xbca68f, 0xa6937f, 0xb5a38a, 0xb0907a, 0xab987f, 0xc0ae96].map(lin), MORTAR = paint(0x857b6d, LAYER.concrete), COURSE = paint(0x9c907e, LAYER.concrete);
const POINTING = paint(0x968d80, LAYER.concrete), ROUGHCAST = { look: paint(0x8d857a, LAYER.concrete), stain: {} };
const INNWALL = { layer: LAYER.squared, color: lin(0x958b7d) };
const KERB = [0xa79c8c, 0xb1a696, 0x9b9183, 0xaca08c].map((c) => paint(c, LAYER.concrete)), PAVING = paint(0xa79b8b, LAYER.concrete), TAR = paint(0x77746f, LAYER.concrete), YELLOW = paint(0xd9a93a);
const SASH = { split: [], grid: [2, 2] }, THREE = { split: [1 / 3, 2 / 3], vent: [0.7, 0.7, 0.7] };
const win = (u0, u1, y0, y1, style = SASH) => ({ u0, u1, y0, y1, style, make: style === THREE ? 'casement' : 'sash', frame: 0.075, ajar: false, sill: false, deep: 0.16, paint: SAGE });

const open = (list) => list.map((h) => ({ ...h, u0: h.u0 - 0.07, u1: h.u1 + 0.07, y0: h.y0 - 0.05, y1: h.y1 + 0.08 })); // as far as the outside of their wooden frames (P230)

const granite = (m, f, wall, more) => ashlar(m, f, wall, { tones: HOTEL, look: STONE, mortar: MORTAR, high: [0.27, 0.42], long: [0.4, 1.05], rag: 0.014, ...more });

const gutter = (m, f, u0, u1, o, y, look = BLACK) => m.box(f, u0, u1, o + 0.08, o + 0.22, y - 0.1, y + 0.02, look, { under: true, back: true });

const flowers = (m, f, u, o, y, size, kind = 'mesem') => { const [x, , z] = f.at(u, o, 0); plant(m.mesh, [[kind, x, z, y, size, 0]], m.level); };

const NORTH = [184.72, -630.36], SOUTH = [189.08, -619.28], EAST = [190.55, -633.0], BACK = [195.13, -621.67]; // the wing along the street
const CORNER = [188.35, -635.96], GABLE = [192.24, -639.65]; // the wing before it: its corner by the yard, and the other end of its gable
const BAR = [[188.4, -636.31], [184.65, -633.77], [184.1, -632.05], NORTH]; // the bar between the two, its windows in three flat faces
const BOW = [[188.4, -636.31], [186.35, -634.95], [185.35, -634.3], [184.62, -633.74], [184.29, -632.98], [184.06, -632.05], [184.28, -631.2], [184.7, -630.3]]; // and the wall under them, which goes round in a curve

// The Atlantic's own sign boards: white words over a pale star drawn wide, four thin rays standing through its middle (P230).
function starred(m, g, { u0, u1, y0, y1, thick = 0.06, star: [mid, wide, high], words }) {
  m.box(g, u0, u1, -0.16, thick, y0, y1, SAGE, { under: true, back: true }); m.box(g, u0 + 0.03, u1 - 0.03, thick, thick + 0.004, y0 + 0.03, y1 - 0.03, GREYGREEN); if (m.level < 2) return;
  const y = (y0 + y1) / 2, h = (y1 - y0) / 2 - 0.035, o = thick + 0.007, tip = (x, v, w) => m.flat(g, [[mid - w, o, y], [mid + x, o, y + v], [mid + w, o, y]].sort((a, b) => a[0] - b[0]), [0, 1, 0], PALESTAR);
  m.flat(g, [[mid - wide, o, y], [mid, o, y - high], [mid + wide, o, y], [mid, o, y + high]], [0, 1, 0], PALESTAR); for (const sx of [-1, 1]) for (const sy of [-1, 1]) tip(sx * h * 0.62, sy * h, 0.05);
  for (const [name, foot, tall, w, off = 0] of words) lettering(m, g, name, { mid: mid + off, o: o + 0.004, y: y0 + foot, high: tall, wide: w, look: LOOK.white });
}
// Small beds of summer flowers in wire baskets on brackets, their places worked out from P230 and P720 together.
const BLOOMS = [[0xf3f2f4, 0xe9e7ee, 0xf3f2f4, 0x6a3a9c], [0x6a3a9c, 0x7d4fae, 0xf1eff4, 0xc9346a], [0xf3f2f4, 0xe08a3a, 0xd24a5c, 0x6a3a9c]], LEAVES = [0x4d6c2b, 0x5f7f34, 0x3f5a28, 0x6c8a40];
const hangings = (m, f, list) => list.forEach(([u, y, kind = 0, r = 0.36, out = 0.42], i) => basket(m, f, u, 0, y, { r, out, leaf: LEAVES, bloom: BLOOMS[kind], full: 0.45, hang: 0.46, seed: i * 13 + 5 + kind }));
const sillBox = (m, f, u0, u1, y, kind) => { m.box(f, u0, u1, 0.05, 0.25, y - 0.02, y + 0.17, IRON, { under: true }); if (m.level > 1) for (let u = u0 + 0.12, i = 0; u < u1; u += 0.22, i++) flowers(m, f, u, 0.17, y + 0.1, 0.34, (i + kind) % 3 === 1 ? 'purplepetunias' : 'whitepetunias'); };

// A wall of the hotel, its openings in painted bands.
const faced = (m, f, wall, more, o = 0.016, w = 0.055) => { granite(m, f, wall, more); banded(m, f, wall.holes ?? [], o, w, SAGE); };

function hotel(m) {
  const fine = m.level > 1;
  // along the street
  const s = side(NORTH, SOUTH), eave = 9.05, top = 12.05, up = open([win(2.52, 3.31, 6.71, 7.81), win(5.08, 5.9, 6.71, 7.81), win(7.57, 8.46, 6.74, 7.83)]), low = open([win(2.51, 3.34, 4.46, 5.54), win(7.61, 8.47, 4.45, 5.44)]);
  faced(m, s.f, { u0: 0, u1: s.long, y0: 3, top: [[0, eave], [s.long, eave]], holes: [...up, ...low] }, { seed: 2, low: 3.85 });
  consoledDoorway(m, s.f, { u0: 4.58, u1: 6.48, y0: 3.3, hood: 5.68, deep: 0.38, post: 0.32, out: 0.2, look: SAGE, leaf: SAGE }); // the door in its green porch
  if (fine) { for (let u = 4.45, i = 0; u < 6.65; u += 0.24, i++) flowers(m, s.f, u, 0.2, 5.96, 0.36, i % 4 === 1 ? 'purplepetunias' : 'whitepetunias'); for (const u of [3.86, 6.52]) noticeCase(m, s.f, { u0: u, u1: u + 0.48, y0: 4.55, y1: 5.25, look: GREYGREEN, back: 0x66716c, papers: [0.8, 0.66, 0.5, 0.36, 0.2].map((y, i) => [0.14 + 0.05 * (i % 2), 0.86 - 0.06 * (i % 3), 0xdfe3df, y, y + 0.05]) }); }
  hangings(m, s.f, [[1.56, 6.95, 0], [4.2, 6.9, 1], [6.34, 7.0, 2], [9.06, 6.9, 0], [1.85, 6.1, 0, 0.28, 0.28], [3.5, 4.5, 1, 0.3, 0.3], [8.45, 4.45, 2, 0.3, 0.3]]);
  // the iron bracket near the join, a small barrel standing on it where the board used to hang (P720 still has the board), a flood light, a lamp, and the cable and pipe along the wall
  if (fine) { const U = 10.35, bar = (a, b, t, look = IRON) => m.mesh.bar(s.f.at(...a), s.f.at(...b), t, look, 5); bar([U, 0.03, 7.75], [U, 0.03, 8.85], 0.02); bar([U, 0.03, 8.36], [U, 0.95, 8.4], 0.018); bar([U, 0.03, 8.75], [U, 0.36, 8.4], 0.012); bar([U, 0.95, 8.4], [U, 0.98, 8.62], 0.012); const g = s.f.across(U, 0, -1); for (const [o, y, r] of [[0.8, 8.49, 0.06], [0.12, 8.28, 0.05], [0.1, 8.86, 0.05]]) scroll(m, g, 0, [o, y], r, 1, IRON, { both: true }); signBarrel(m, s.f, U, 0.52, 8.41);
    m.box(s.f, 10.9, 11.2, 0.1, 0.28, 7.62, 7.88, BLACK, { under: true, back: true }); m.box(s.f, 11.02, 11.08, 0, 0.1, 7.7, 7.8, IRON, { under: true }); m.box(s.f, 9.18, 9.5, 0.04, 0.2, 7.64, 7.86, LOOK.white, { under: true }); bar([0.3, 0.02, 6.56], [s.long - 0.3, 0.02, 6.56], 0.012, BLACK); bar([8.62, 0.04, 6.55], [8.62, 0.04, 3.75], 0.025, BLACK); bar([8.62, 0.04, 3.75], [8.62, 0.06, 3.5], 0.04, LOOK.white); }
  gutter(m, s.f, 0, s.long, 0, eave, CREAM); if (fine) { m.mesh.bar(s.f.at(s.long - 0.3, 0.14, eave - 0.1), s.f.at(s.long - 0.12, 0.1, eave - 0.35), 0.045, CREAM, 6); m.mesh.bar(s.f.at(s.long - 0.12, 0.1, eave - 0.35), s.f.at(s.long - 0.1, 0.1, 8.15), 0.045, CREAM, 6); }
  // the end above the bar: its head cut off level under a half hip, the stack standing on it, and the hotel's name
  const e = side(EAST, NORTH), n = e.long, clip = [10.25, 10.3], cut = ((clip[0] - eave) / (top - eave)) * (n / 2), sashes = [win(0.67, 1.35, 6.87, 7.7), win(4.74, 5.52, 6.81, 7.76)], attic = win(1.18, 1.98, 8.83, 9.65);
  granite(m, e.f, { u0: 0, u1: n, y0: 5.6, top: [[0, eave + 0.08], [cut, clip[0] + 0.08], [n - cut, clip[0] + 0.08], [n, eave + 0.08]], holes: [...sashes, attic] }, { seed: 3 }); banded(m, e.f, sashes, 0.016, 0.11, SAGE);
  for (const h of [attic]) for (const [a, b, c, d] of [[h.u0 - 0.06, h.u0, h.y0, h.y1], [h.u1, h.u1 + 0.06, h.y0, h.y1], [h.u0 - 0.06, h.u1 + 0.06, h.y1, h.y1 + 0.06], [h.u0 - 0.08, h.u1 + 0.08, h.y0 - 0.06, h.y0]]) m.box(e.f, a, b, 0, 0.03, c, d, SAGE, { under: true });
  m.box(e.f, cut - 0.1, n - cut + 0.1, 0, 0.12, clip[0] - 0.03, clip[0] + 0.09, LOOK.white, { under: true }); // the white gutter at the foot of the hip, and its pipe down to the wing before it
  if (fine) { m.mesh.bar(e.f.at(cut, 0.07, clip[0]), e.f.at(0.75, 0.07, 9.95), 0.045, LOOK.white, 6); m.mesh.bar(e.f.at(0.75, 0.07, 9.95), e.f.at(0.5, 0.07, 9.45), 0.045, LOOK.white, 6); }
  m.box(e.f, 2.85, 4.0, -0.75, 0.02, clip[0], 12.15, STACK, { back: true }); m.box(e.f, 2.78, 4.07, -0.82, 0.08, 12.15, 12.4, STACK, { back: true, under: true });
  if (fine) for (const [i, u] of [3.12, 3.45, 3.76].entries()) m.mesh.bar(e.f.at(u, -0.35, 12.4), e.f.at(u, -0.35, 12.68), 0.11, i === 1 ? STACK : paint(0x9a5b45), 9);
  for (const [text, u0, u1, y0, y1, wide] of [['atlantic', 1.1, 4.78, 7.96, 8.62, 3.3], ['hotel', 1.62, 4.16, 7.19, 7.86, 2.17]]) {
    const mid = (u0 + u1) / 2; m.box(e.f, u0, u1, 0, 0.09, y0, y1, SILVER, { under: true }); m.box(e.f, u0 + 0.05, u1 - 0.05, 0.09, 0.1, y0 + 0.05, y1 - 0.05, BOARD);
    // white letters with a pale blue-grey shade falling to the right and down, painted as blocks
    for (let d = 6; d >= 0; d--) lettering(m, e.f, text, { mid: mid + d * 0.009 - 0.02, o: 0.125 - d * 0.003, y: (y0 + y1) / 2 - 0.19 - d * 0.007, high: 0.42, wide, look: d ? SHADE : LOOK.white });
  }
  if (fine) { const p = (a, b) => m.mesh.bar(e.f.at(a[0], 0.07, a[1]), e.f.at(b[0], 0.07, b[1]), 0.055, BLACK, 6); p([5.87, 9.65], [5.87, 8.12]); p([5.87, 8.12], [5.72, 8.0]); p([5.72, 8.0], [5.76, 6.72]); p([5.76, 6.72], [5.6, 6.6]); p([5.6, 6.6], [0.4, 6.62]); m.box(e.f, 5.79, 5.95, 0, 0.16, 9.6, 9.8, BLACK, { under: true }); } // the black pipe down the end, and off along the foot of the wall
  // the end over the Inn's roof: old render, a great stack on its shoulder
  const b = side(SOUTH, BACK), B = b.long; laidWall(m, b.f, { u0: 0, u1: B, y0: 5, top: [[0, eave + 0.08], [(clip[1] - eave) / (top - eave) * (B / 2), clip[1] + 0.08], [B - (clip[1] - eave) / (top - eave) * (B / 2), clip[1] + 0.08], [B, eave + 0.08]] }, ROUGHCAST, 1, 5);
  m.box(b.f, 2.15, 3.1, -0.9, 0.05, 9.4, 11.3, DARKSTONE, { back: true }); m.box(b.f, 2.07, 3.18, -0.98, 0.13, 11.3, 11.4, DARKSTONE, { back: true, under: true }); m.box(b.f, 2.24, 3.01, -0.8, -0.05, 11.4, 11.7, DARKSTONE, { back: true });
  if (fine) { m.mesh.bar(b.f.at(2.62, -0.42, 11.65), b.f.at(2.62, -0.42, 12.0), 0.12, paint(0x9a5b45), 10); m.mesh.bar(b.f.at(2.62, -0.42, 12.0), b.f.at(2.62, -0.42, 12.16), 0.1, IRON, 8); }
  closed(m, [BACK, EAST], [[[0, eave], [side(BACK, EAST).long, eave]]]);
  pitched(m, [NORTH, SOUTH, BACK, EAST], { eave, ridge: top, clip, cover: NEWSLATES });
  const slope = (top - eave) / (n / 2); for (const [u0, u1, o, seed] of [[2.37, 3.55, -0.17, 3], [7.42, 8.66, -0.12, 9]]) slateFacedDormer(m, s.f, { u0, u1, o, y0: 9.12, y1: 10.56, slope, rise: 0.42, holes: [win(u0 + 0.16, u1 - 0.16, 9.42, 10.42)], slates: { slate: [0x67737c, 0x707c85, 0x5e6972, 0x79848b] }, tones: NEWSLATE, hung: NEWHUNG, board: paint(0x4b525a), seed });
  for (const [u0, u1, o] of [[2.37, 3.55, -0.17], [7.42, 8.66, -0.12]]) if (fine) for (const [a, b, c, d] of [[u0, u0 + 0.17, 9.12, 10.5], [u1 - 0.17, u1, 9.12, 10.5], [u0, u1, 9.2, 9.42]]) m.box(s.f, a, b, o, o + 0.03, c, d, SAGE, { under: true });

  // the wing before it: a gable with black barge boards, white gutters, small-paned windows in black
  const g = side(GABLE, CORNER), w = side(CORNER, [190.19, -632.83]), low2 = 9.2, peak = 11.2, G = g.long, pane = { split: [], grid: [4, 4] }, gw = [win(3.93, 4.58, 7.44, 8.48, pane), win(1.05, 1.7, 7.44, 8.48, pane)], ww = [win(1.25, 1.94, 7.36, 8.42, pane), win(2.76, 3.39, 7.42, 8.48, pane)];
  faced(m, g.f, { u0: 0, u1: G, y0: 2.6, top: [[0, low2], [G / 2, peak], [G, low2]], holes: gw }, { seed: 4, high: [0.2, 0.34] });
  granite(m, w.f, { u0: 0, u1: w.long, y0: 5.6, top: [[0, low2], [w.long, low2]], holes: ww }, { seed: 5, high: [0.2, 0.34] }); banded(m, w.f, ww, 0.016, 0.07, SAGE);
  for (const [p, q] of [[0, 1], [G, -1]]) m.flat(g.f, [[p - q * 0.2, 0.2, low2 - 0.14], [p - q * 0.2, 0.2, low2 + 0.12], [G / 2, 0.2, peak + 0.14], [G / 2, 0.2, peak - 0.16]], [0, 1, 0], BLACK);
  if (fine) m.box(g.f, G - 0.43, G + 0.12, 0, 0.12, low2 - 0.3, low2 - 0.02, LOOK.coping, { under: true });
  const along = (p, t) => [p[0] + 0.403 * t, p[1] + 0.915 * t]; pitched(m, [CORNER, [CORNER[0] + 0.507 * 6.6, CORNER[1] + 0.862 * 6.6], along(GABLE, 9.6), GABLE], { eave: low2, ridge: peak, cover: OLD });
  gutter(m, w.f, 0, w.long, 0, low2, LOOK.white); drain(m, w.f, 0.1, 0, 6.5, low2 - 0.2, LOOK.white);
  // behind the two a slate-hung storey stands up between their roofs
  const k = side([192.9, -632.4], [189.9, -631.02]), K = k.long; m.wall(k.f, { u0: 0, u1: K, y0: 9.2, top: [[0, 10.95], [K, 10.95]], look: HUNG }); m.flat(k.f, [[-0.1, 0.12, 10.93], [K, 0.12, 10.93], [K, -1.3, 11.36], [-0.1, -1.3, 11.36]], [0, 0.3, 1], SLATES); m.flat(k.f, [[-0.1, -2.9, 10.6], [K, -2.9, 10.6], [K, -1.3, 11.36], [-0.1, -1.3, 11.36]], [0, -0.3, 1], SLATES); const ke = k.f.across(0, 0, -1); m.wall(ke, { u0: 0, u1: 2.8, y0: 9, top: [[0, 10.95], [1.3, 11.34], [2.8, 10.65]], look: HUNG });
  const door = 4.05; m.box(g.f, door - 0.56, door + 0.56, 0, 0.04, 3.2, 5.9, BLACK); m.box(g.f, door - 0.62, door + 0.62, 0, 0.09, 5.9, 6.05, SILVER, { under: true });
  if (fine) {
    m.mesh.bar(g.f.at(0.4, 0.06, 6.42), g.f.at(G, 0.06, 6.45), 0.05, BLACK, 6); m.mesh.bar(g.f.at(5.05, 0.06, 3.35), g.f.at(5.05, 0.06, 6.4), 0.05, BLACK, 6);
    m.box(g.f, door - 0.02, door + 0.02, 0.04, 0.05, 3.25, 5.85, IRON); for (const [u, y] of [[-0.35, 4.75], [0.3, 5.3], [0.28, 4.25], [0.28, 3.95]]) m.box(g.f, door + u - 0.1, door + u + 0.1, 0.04, 0.055, y, y + 0.22, LOOK.white);
  }

  // the bar in the corner between them: a flat roof with a black fascia, broad windows, and a course of stone under their sills that goes round in a curve with the wall below it
  const roof = 6.47, light = (u0, u1, n3 = THREE) => win(u0, u1, 5.05, 5.98, n3), faces = BAR.slice(1).map((q, i) => side(BAR[i], q)), panes = [[light(0.77, 2.18), light(2.73, 4.16)], [light(0.13, 1.62)], [light(0.24, 1.1, SASH)]], cap = (v) => Math.min(...BAR.map((p) => p[v]));
  const ret = side([188.62, -636.1], BAR[0]); granite(m, ret.f, { u0: 0, u1: ret.long, y0: 2.9, top: [[0, 6.2], [ret.long, 6.2]] }, { seed: 60 }); m.box(ret.f, 0, ret.long + 0.1, -0.1, 0.1, 6.08, roof, BLACK, { under: true });
  faces.forEach((v, i) => {
    granite(m, v.f, { u0: 0, u1: v.long, y0: 4.85, top: [[0, 6.15], [v.long, 6.15]], holes: panes[i] }, { seed: 6 + i, high: [0.28, 0.36] }); banded(m, v.f, panes[i], 0.016, 0.09, SAGE);
    m.box(v.f, -0.08, v.long + 0.03, -0.2, 0.1, 6.08, roof - 0.1, BLACK, { under: true }); m.box(v.f, -0.12, v.long + 0.06, -0.2, 0.18, roof - 0.1, roof + 0.03, LEAD, { under: true });
  });
  BOW.slice(1).forEach((q, i) => { const v = side(BOW[i], q), L = v.long; granite(m, v.f, { u0: 0, u1: L, o: 0.02, y0: 2.9, top: [[0, 4.72], [L, 4.72]] }, { seed: 20 + i * 3, high: [0.27, 0.33], long: [0.55, 1.05], low: 3.75 }); m.box(v.f, -0.02, L + 0.02, -0.2, 0.09, 4.72, 4.89, COURSE, { under: true }); });
  for (const ring of [[CORNER, ...BAR.slice(0, 2), [189.8, -632.9]], [BAR[1], BAR[2], NORTH, [189.8, -632.9]]]) m.flat(new Frame(0, 0, 1, 0), ring.map(([x, z]) => [x, z, roof]), [0, 0, 1], LEAD);
  if (!fine) return;
  for (const u of [1.62, 2.86]) { // two table tops with blue slats, stood on edge against the wall
    const q = (du, k2, y) => [u + du, 0.46 - 0.34 * k2, y], f = faces[0].f; const bar = (a, b2, look, t) => m.mesh.bar(f.at(...a), f.at(...b2), t, look, 4), h = 1.02, y0 = 3.5;
    m.flat(f, [q(-0.5, 0, y0), q(0.5, 0, y0), q(0.5, 1, y0 + h), q(-0.5, 1, y0 + h)], [0, 1, 0.3], PANEL);
    for (const d of [-0.54, 0.54]) bar(q(d, 0, y0 - 0.02), q(d, 1, y0 + h + 0.02), WOOD, 0.055); for (const k2 of [0, 0.52, 1]) bar(q(-0.54, k2, y0 + h * k2), q(0.54, k2, y0 + h * k2), WOOD, 0.05);
    for (let d = -0.4; d < 0.45; d += 0.16) bar(q(d, 0, y0 + 0.02), q(d, 1, y0 + h), paint(0x1f4d7a), 0.008);
  }
}

// Plain walls round the sides nobody can walk to, so that a roof seen from the air has a house under it; tops: a line of [u, y] for each wall.
const closed = (m, line, tops) => tops.forEach((top, i) => m.wall(side(line[i], line[i + 1]).f, { u0: 0, u1: top[top.length - 1][0], y0: 3, top, look: INNWALL }));

function inn(m) {
  const fine = m.level > 1, { f, long } = side([189.05, -619.48], [194.33, -610.28]), eave = 8.05, ridge = 10.2, up = open([win(2.33, 3.13, 6.49, 7.47), win(5.21, 6.05, 6.49, 7.47), win(8.17, 9.03, 6.51, 7.47)]), low = open([win(2.39, 3.18, 4.29, 5.14), win(8.23, 9.07, 4.28, 5.09)]), door = { u0: 5.27, u1: 6.1, y0: 3.42, y1: 5.33, style: null, deep: 0.3 };
  granite(m, f, { u0: 0, u1: long, y0: 3, top: [[0, eave], [long, eave]], holes: [...up, ...low, door] }, { tones: INNS, mortar: POINTING, seed: 8, high: [0.24, 0.38], long: [0.28, 0.75], low: 3.85, rag: 0.028, split: 0.2 }); banded(m, f, [...up, ...low], 0.016, 0.055, SAGE); if (!fine) gutter(m, f, 0, long, 0.06, eave - 0.07, CREAM);
  m.roof(f, { u0: 0, u1: long, mid: -2.65, ridge, front: [0, eave], back: [-4.2, 8.95], cover: BROWN, tiles: null, spout: CREAM }); if (fine) m.box(f, 0, long, 0.2, 0.212, eave - 0.18, eave - 0.1, CREAM, { under: true });
  closed(m, [f.at(long, 0, 0), f.at(long, -4.2, 0), f.at(0, -4.2, 0)].map(([x, , z]) => [x, z]), [[[0, eave], [2.65, ridge], [4.2, 8.95]], [[0, 8.95], [long, 8.95]]]); // its end and its back, which no photo shows, hidden by the houses there
  drain(m, f, long - 0.18, 0, 3.3, eave - 0.2, PIPE);
  // the door stands open: its leaf folded back against the left side of a dark passage, posts on foot blocks either side
  { const { u0: a, u1: b, y1: t } = door, D = -1.1, DARK = paint(0x1d1a18); m.flat(f, [[a - 0.3, D, 3.3], [b, D, 3.3], [b, D, t], [a - 0.3, D, t]], [0, 1, 0], DARK); for (const [u, s] of [[a - 0.3, 1], [b, -1]]) m.flat(f, [[u, D, 3.3], [u, -0.28, 3.3], [u, -0.28, t], [u, D, t]], [s, 0, 0], DARK); m.flat(f, [[a - 0.3, D, t], [b, D, t], [b, 0, t], [a - 0.3, 0, t]], [0, 0, -1], DARK); m.flat(f, [[a - 0.3, D, 3.43], [b, D, 3.43], [b, 0, 3.43], [a - 0.3, 0, 3.43]], [0, 0, 1], COURSE); m.box(f, a - 0.02, b + 0.02, D - 0.02, 0.0, t, t + 0.1, SAGE, { under: true });
    const g = turnedAt(f, a + 0.03, -0.16, 1.7), leaf = 0.8; m.box(g, 0, leaf, -0.045, 0, 3.45, t - 0.02, SAGE, { back: true }); if (fine) for (const [p, q, y, z] of [[0.08, 0.37, 3.6, 4.15], [0.43, 0.72, 3.6, 4.15], [0.08, 0.37, 4.3, 5.2], [0.43, 0.72, 4.3, 5.2]]) m.box(g, p, q, 0, 0.012, y, z, DARKSAGE, { under: true }); }
  for (const s of [-1, 1]) { const a = s < 0 ? door.u0 : door.u1, b = a + s * 0.12; m.box(f, Math.min(a, b), Math.max(a, b), -0.28, 0.03, 3.3, door.y1 + 0.1, SAGE, { under: true }); m.box(f, Math.min(a, b) - 0.01, Math.max(a, b) + 0.01, 0, 0.06, 3.3, 4.02, SAGE, { under: true }); }
  m.box(f, door.u0 - 0.12, door.u1 + 0.12, 0, 0.03, door.y1, door.y1 + 0.1, SAGE, { under: true });
  m.box(f, 5.2, 6.17, -0.28, 0.06, 3.2, 3.44, COURSE, { under: true });
  // the small board over the door, and the long one across the join of the two houses, where the front bends
  starred(m, f, { u0: 5.07, u1: 6.24, y0: 5.52, y1: 5.96, star: [5.655, 0.53, 0.12], words: [['atlantic pub', 0.3, 0.075, 0.26], ['atlantic restaurant', 0.19, 0.075, 0.84], ['atlantic terrace', 0.07, 0.075, 0.7]] });
  { const h = side(NORTH, SOUTH).f.at(9.45, 0.17, 0), k = f.at(1.22, 0.17, 0), b = side([h[0], h[2]], [k[0], k[2]]), L = b.long; starred(m, b.f, { u0: 0, u1: L, y0: 5.79, y1: 6.5, star: [L * 0.42, L * 0.33, 0.21], words: [['atlantic the', 0.52, 0.12, 0.42], ['atlantic board', 0.13, 0.31, L * 0.79, L * 0.02]] }); }
  sillBox(m, f, 2.2, 3.3, 6.32, 1); sillBox(m, f, 8.05, 9.2, 6.32, 0);
  hangings(m, f, [[0.05, 6.85, 2], [1.42, 6.85, 0], [4.45, 6.2, 2, 0.32, 0.32], [7.02, 6.95, 1]]);
  if (fine) {
    m.box(f, long - 0.34, long + 0.0, 0.1, 0.12, 6.0, 6.2, paint(0xe0a51e), { under: true, back: true });
  }
}

// Kerbs of long granite blocks with the pavement behind them, and the yellow lines (the raised garden behind the west one is in thebank.js). Lines run with the pavement on their right hand.
function street(m) {
  const flat = new Frame(0, 0, 1, 0), run = (line, out, inn, y0, y1, look) => line.slice(1).forEach((q, i) => {
    const p = line[i], n = (k) => { const a = line[Math.max(0, k - 1)], b = line[Math.min(line.length - 1, k + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; }, [g, h] = [n(i), n(i + 1)], tone = typeof look === 'function' ? look(i) : look;
    const at = (v, d, o, y) => [v[0] + d[0] * o, v[1] + d[1] * o, v[2] + y];
    m.flat(flat, [at(p, g, out, y1), at(q, h, out, y1), at(q, h, inn, y1), at(p, g, inn, y1)], [0, 0, 1], tone);
    if (y0 < y1 - 0.02) m.flat(flat, [at(p, g, out, y0), at(q, h, out, y0), at(q, h, out, y1), at(p, g, out, y1)], [-g[0], -g[1], 0], tone);
  });
  const L = (name) => gardens[`hughstreet ${name}`];
  for (const [name, wide, look] of [['kerb east', 0.16, PAVING], ['kerb west', 1.25, TAR]]) {
    run(L(name), 0, 0.17, -0.3, 0.1, (i) => KERB[(i * 7) % 4]);
    if (name === 'kerb west') run(L(name), 0.17, wide, 0.09, 0.09, look);
  }
  const k = L('kerb east'), w = L('wall east'); // the same number of posts each, so the pavement fills what lies between
  for (let i = 1; i < k.length; i++) m.flat(flat, [k[i - 1], k[i], w[i], w[i - 1]].map((p, j) => [p[0], p[1], (j < 2 ? p[2] : k[j === 2 ? i : i - 1][2]) + 0.095]), [0, 0, 1], PAVING);
  if (m.level > 1) for (const name of ['yellow east', 'yellow west']) run(L(name), -0.035, 0.035, 0.06, 0.06, YELLOW);
}

// The cafe across the road, as it was about 2010 (P117 and P191, solved together and laid flat): white, its windows, boards and doors picked out in a dusty blue, small-paned shop windows between the doors, thin black letters drawn by hand.
const CAFESLATE = { layer: LAYER.slate, color: lin(0x5b5a54) }, CAFE = [[197.9, -595.03], [183.8, -598.93]], DUSTY = gloss(0x7291b0), CHALK = gloss(0xeef0f2), LIME = { ...WALLS.white, color: gloss(0xffffff).color }, SLATEBOARD = gloss(0x22302c, 'black'), PEN = gloss(0x2b2c2e, 'black');
function kavorna(m) {
  const { f, long } = side(...CAFE), fine = m.level > 1, sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', frame: 0.06, ajar: false, sill: false, deep: 0.12, paint: CHALK, ...more });
  const up = [[2.77, 3.53], [6.42, 7.16], [9.05, 9.8], [11.5, 12.28]].map(([a, b]) => sash(a, b, 6.12, 7.06)), low = sash(11.24, 12.2, 3.82, 4.84), hole = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: null, sill: false, deep: 0.34 }), doors = [hole(5.15, 6.12, 3.24, 5.17), hole(9.2, 10.22, 3.08, 5.08)], shops = [[1.25, 2.6], [6.72, 8.1]];
  m.wall(f, { u0: -0.1, u1: long, y0: 2.6, top: [[-0.1, 7.12], [long, 7.12]], look: LIME, holes: [...up, low, ...doors] }); for (const [u, s] of [[-0.1, -1], [long, 1]]) m.flat(f, [[u, 0, 2.6], [u, -0.4, 2.6], [u, -0.4, 7.12], [u, 0, 7.12]], [s, 0, 0], LIME);
  for (const [a, b] of [[0, 5.15], [6.12, 9.2], [10.22, long]]) m.box(f, a, b, 0, 0.018, 2.6, 3.47, BLACK);
  for (const w of [...up, low]) { const e = 0.13, t = (a, b, c, d, o = 0.03) => m.box(f, a, b, 0, o, c, d, DUSTY, { under: true }); t(w.u0 - e, w.u0, w.y0, w.y1); t(w.u1, w.u1 + e, w.y0, w.y1); if (w === low) t(w.u0 - e, w.u1 + e, w.y1, w.y1 + 0.1); t(w.u0 - e - 0.06, w.u1 + e + 0.06, w.y0 - 0.09, w.y0, 0.09); }
  for (const [a, b] of shops) { panedShopWindow(m, f, { u0: a, u1: b, y0: 3.68, y1: 4.95, grid: [6, 4], paint: CHALK, head: DUSTY, seed: a }); if (fine) lettering(m, f, 'kavorna pasties', { mid: (a + b) / 2, o: 0.19, y: 4.985, high: 0.05, wide: 1.2, look: gloss(0x8c8f93) }); }
  if (fine) for (const u of [2.85, 6.3, 12.45]) basket(m, f, u, 0, 4.72, { r: 0.17, out: 0.26, leaf: [0x35462c, 0x3f5232, 0x2c3b26, 0x55663f], bloom: [0xa8324a, 0x7c3a6a], seed: u });
  // the door under the name: deep in the wall, white, glazed above, its blue frame on the left and over it
  m.box(f, 5.15, 6.12, -0.34, 0.1, 2.6, 3.24, paint(0xa39c90, LAYER.concrete)); m.door(f, -0.32, { u0: 5.47, u1: 6.12, y0: 3.24, y1: 5.02, kind: 'half', look: CHALK, frame: CHALK }); m.box(f, 5.36, 5.47, -0.34, -0.2, 3.24, 5.1, DUSTY); m.box(f, 5.36, 6.12, -0.34, -0.2, 5.02, 5.17, DUSTY, { under: true });
  // the cafe's own, standing open on a dark room, its leaf folded back
  m.box(f, 9.2, 10.22, -0.34, 0.02, 2.6, 3.08, paint(0x6f6a62, LAYER.concrete)); m.flat(f, [[9.2, -0.335, 3.08], [10.22, -0.335, 3.08], [10.22, -0.335, 5.08], [9.2, -0.335, 5.08]], [0, 1, 0], paint(0x2c241d)); m.box(f, 9.2, 9.27, -0.12, 0.025, 3.08, 5.14, DUSTY); m.box(f, 10.16, 10.22, -0.12, 0.025, 3.08, 5.14, DUSTY); m.box(f, 9.2, 10.22, -0.12, 0.025, 5.04, 5.14, DUSTY, { under: true });
  m.flat(f, [[9.28, -0.08, 3.1], [9.42, -0.33, 3.1], [9.42, -0.33, 5.0], [9.28, -0.08, 5.0]], [1, 1, 0], CHALK); if (fine) m.flat(f, [[9.305, -0.1, 4.2], [9.41, -0.3, 4.2], [9.41, -0.3, 4.9], [9.305, -0.1, 4.9]].map(([u, o, y]) => [u + 0.006, o + 0.004, y]), [1, 1, 0], paint(0x54606a));
  // the boards
  for (const [text, a, b, y0, y1, high, wide, look, y] of [['kavorna takeaway', 1.27, 2.5, 5.42, 5.75, 0.13, 0.85, gloss(0xa9adb1), 5.53], ['kavorna', 4.47, 6.87, 5.28, 5.88, 0.36, 2.1, PEN, 5.41], ['kavorna bistro', 8.5, 10.95, 5.25, 5.88, 0.27, 2.25, PEN, 5.44]]) { m.box(f, a, b, 0, 0.05, y0, y1, DUSTY, { under: true }); m.box(f, a + 0.025, b - 0.025, 0.05, 0.058, y0 + 0.025, y1 - 0.025, CHALK); lettering(m, f, text, { mid: (a + b) / 2, o: 0.066, y, high, wide, look }); }
  const lines = [[0.1, 0x22302c, 0xeceae4], [0.17, 0x22302c, 0xe6e4dc, 0.1], [0.12, 0x22302c, 0xc9d24a, 0.06], [0.33, 0x22302c, 0xd8d6cf, 0.045], [0.16, 0x22302c, 0xc86a4a, 0.045], [0.12, 0x22302c]];
  chalkedBoard(m, f, 8.4, 9.1, 3.97, 5.12, lines, { edge: CHALK, rim: 0.05, seed: 3 }); chalkedBoard(m, f, 10.35, 11.05, 3.93, 5.1, lines, { edge: CHALK, rim: 0.05, seed: 7 }); chalkedBoard(m, f, 10.43, 10.93, 3.2, 3.88, [[0.2, 0x26241f, 0xc8a06a, 0.06], [0.8, 0x26241f, 0xbdb7a8, 0.04]], { edge: gloss(0xb5762f, 'red'), rim: 0.035, seed: 5 });
  m.box(f, 3.93, 4.77, 0, 0.05, 3.96, 5.15, CHALK, { under: true }); m.box(f, 3.98, 4.72, 0.05, 0.058, 4.01, 5.1, gloss(0x24507e, 'blue')); m.box(f, 3.98, 4.72, 0.058, 0.062, 4.01, 4.62, SLATEBOARD); if (fine) { lettering(m, f, 'kavorna hunter', { mid: 4.27, o: 0.066, y: 4.97, high: 0.07, wide: 0.5, look: CHALK }); for (let i = 0; i < 4; i++) m.box(f, 4 + i * 0.18, 4.15 + i * 0.18, 0.058, 0.064, 4.66, 4.78, gloss([0xb9c8d4, 0x6f93ad, 0xd0d6d8, 0x7f9fb5][i])); for (let i = 0; i < 9; i++) m.box(f, 4.06, 4.6 - 0.12 * ((i * 7) % 3), 0.062, 0.064, 4.56 - i * 0.058, 4.575 - i * 0.058, gloss(i % 3 ? 0xa9b3a5 : 0xc9d24a)); }
  if (fine) { m.box(f, 8.0, 8.09, 0, 0.03, 6.33, 6.77, DUSTY, { under: true }); m.mesh.bar(f.at(8.045, 0.02, 6.66), f.at(8.045, 0.32, 6.66), 0.014, IRON, 6); m.mesh.bar(f.at(8.045, 0.02, 6.45), f.at(8.045, 0.2, 6.66), 0.01, IRON, 5); } // a bracket with no sign on it
  drain(m, f, 0.06, 0, 3.1, 7.05, BLACK);
}
// The tar pavement that sweeps round from the post office past the cafe to the bank, behind a granite kerb almost flush with the road and a yellow line (P117; P191 sees the same kerb from further off).
const ROUND = [[[1.9, 0.05, 3.66], [3.4, 0, 3.6], [5.6, 0, 3.56], [8, 0, 3.54], [9.5, 0, 3.54], [11, 0, 3.54], [14.7, 0, 3.54], [15.1, 1.2, 3.54], [15.5, 2.5, 3.54], [16.3, 4.9, 3.52], [17.4, 8.6, 3.5]], [[3.45, 2.35, 3.58], [4.4, 2.9, 3.56], [5.5, 3.08, 3.54], [6.8, 3.05, 3.53], [8.1, 3.25, 3.52], [9.35, 3.7, 3.52], [10.5, 4.3, 3.51], [11.2, 4.85, 3.51], [12.1, 5.9, 3.5], [13.2, 7.3, 3.49], [14.8, 9.6, 3.48]]];
const round = (m) => { for (const [i, j, line] of [[0, 7, 0], [6, 11, 0.22]]) kerbedPavement(m, side(...CAFE).f, ...ROUND.map((r) => r.slice(i, j)), { look: of('concrete', 0x5f5d5a), drop: 0.05, line }); };

// Barge boards crossed near the top of the post office's two gables.
function office(m) {
  const { f } = side([206.2, -586.8], [198, -595]), GREY = paint(0x6d7276, LAYER.boards);
  for (const [mid, half, eave, top] of [[2.6, 3.7, 8.9, 12.45], [9.35, 2.45, 8.85, 10.85]]) for (const s of [1, -1]) {
    const y = (u) => top - ((top - eave) * Math.abs(u)) / half, a = s * (half + 0.15);
    m.flat(f, [[mid, 0.32, top + 0.1], [mid, 0.32, top - 0.25], [mid + a, 0.32, y(a) - 0.25], [mid + a, 0.32, y(a) + 0.1]], [0, 1, 0], GREY);
    m.flat(f, [[mid - s * half * 0.28, 0.3, y(half * 0.28)], [mid - s * half * 0.28, 0.3, y(half * 0.28) - 0.2], [mid + s * half * 0.8, 0.3, y(half * 0.8) - 0.75], [mid + s * half * 0.8, 0.3, y(half * 0.8) - 0.5]], [0, 1, 0], GREY);
  }
}

// The bank's street front about 2010 (P117, P191): a porch of two round columns and two flat ones on granite, under a green and white head with a lead top; a white flagpole slanting out over it, raised navy letters, a hanging sign with a black horse. u from Kavorna's end.
const BANKGREEN = gloss(0x1f7d3a), COLUMN = gloss(0xeeeeea), DEEPBLUE = gloss(0x1d2858, 'blue'), GRANITE = paint(0x8a8378, LAYER.concrete), HORSE = [ // rearing, in flat pieces
  [[-0.14, 0.0], [0.1, -0.03], [0.14, 0.09], [-0.12, 0.14]], [[0.02, -0.03], [0.1, -0.03], [0.17, 0.02], [0.14, 0.1], [0.04, 0.1]], [[-0.14, 0.0], [-0.03, 0.02], [-0.07, 0.15], [-0.16, 0.29], [-0.21, 0.27]], [[-0.21, 0.27], [-0.16, 0.29], [-0.18, 0.33], [-0.23, 0.31], [-0.28, 0.2], [-0.25, 0.19]],
  [[-0.14, 0.04], [-0.1, 0.0], [-0.22, -0.07], [-0.24, -0.04]], [[-0.24, -0.04], [-0.22, -0.07], [-0.25, -0.16], [-0.27, -0.15]], [[-0.13, 0.08], [-0.13, 0.02], [-0.25, 0.05], [-0.25, 0.08]], [[-0.25, 0.08], [-0.25, 0.04], [-0.29, -0.03], [-0.31, -0.02]],
  [[0.03, 0.0], [0.11, 0.0], [0.07, -0.13], [0.03, -0.12]], [[0.03, -0.12], [0.07, -0.13], [0.09, -0.27], [0.05, -0.27]], [[0.09, 0.02], [0.17, 0.02], [0.17, -0.11], [0.13, -0.11]], [[0.13, -0.11], [0.17, -0.11], [0.22, -0.25], [0.18, -0.25]], [[0.14, 0.1], [0.16, 0.04], [0.26, -0.02], [0.27, 0.06], [0.2, 0.12]]];
function lloyds(m, f) {
  const A = 1.19, B = 2.4, floor = 3.55; columnPorch(m, f, { posts: [A, B], out: 1.25, steps: [[2.6, 3.34, 0.55, 0.62], [3.34, floor, 0.3, 0.3]], floor, base: 3.9, head: 6.8, band: [[0.2, 0.19, BANKGREEN], [0.05, 0.24, BANKGREEN], [0.27, 0.19, COLUMN], [0.09, 0.23, BANKGREEN], [0.09, 0.29, BANKGREEN], [0.08, 0.35, BANKGREEN], [0.08, 0.42, LEAD]], look: COLUMN, stone: GRANITE, foot: BLACK });
  // the door in its reveal, painted a pale green, and the small plate beside the porch
  m.box(f, A + 0.2, B - 0.2, 0, 0.02, floor, 6.55, paint(0xdde0cf)); m.door(f, 0.03, { u0: A + 0.3, u1: B - 0.28, y0: floor, y1: 5.75, kind: 'half', look: gloss(0x8fb59a), frame: COLUMN }); m.window(f, 0.03, { u0: A + 0.3, u1: B - 0.28, y0: 5.8, y1: 6.45, style: { split: [] }, make: 'casement', frame: 0.05, paint: COLUMN });
  m.box(f, 3.05, 3.3, 0, 0.02, 4.8, 5.37, COLUMN, { under: true });
  lettering(m, f, 'lloyds tsb', { mid: 4.47, o: 0.05, y: 7.36, high: 0.36, wide: 1.36, look: DEEPBLUE });
  // the flagpole, held by two stays; its length and slant are good to about half a metre
  const foot = f.at(2.5, 0.06, 8.2), tip = f.at(2.42, 2.4, 10.62); m.mesh.bar(foot, tip, 0.038, { ...COLUMN, whole: true }, m.level > 2 ? 10 : 4); if (m.level > 1) { m.box(f, 2.4, 2.6, 0, 0.05, 8.08, 8.34, GRANITE, { under: true }); const on = f.at(2.42, 2.27, 10.48); for (const u of [1.9, 3.7]) m.mesh.bar(f.at(u, 0.02, 8.15), on, 0.005, IRON, 3); m.mesh.lathe({ x: tip[0], z: tip[2], sides: 9, rings: [[0.02, 10.6], [0.06, 10.64], [0.06, 10.68], [0.01, 10.71]], ...COLUMN }); }
  hungBoard(m, f, 6.1, { o0: 0.14, o1: 0.84, y0: 6.95, y1: 7.9, face: COLUMN, edge: DEEPBLUE, arm: 8.02, iron: IRON, words: [['lloyds tsb', 0.1, 0.13, 0.55, DEEPBLUE, 0]], draw: (g, mid) => { const q = (a, b, c, d, look, o) => m.flat(g, [[mid + a, o, c], [mid + b, o, c], [mid + b, o, d], [mid + a, o, d]], [0, 1, 0], look); q(-0.32, 0.32, 7.19, 7.87, gloss(0x6aa6d8), 0.004); q(-0.32, 0.32, 7.19, 7.34, gloss(0x6fa53f), 0.006); HORSE.forEach((p, i) => m.flat(g, p.map(([u, y]) => [mid + u, 0.009 + i * 0.0004, 7.5 + y]), [0, 1, 0], gloss(0x141517, 'black'))); } });
}

// The white house at the bend, a bank for many years (P117, P191): its stacks, one on the end by the raised garden and a slighter one on the ridge, and its black foot.
const LLOYDS = [[177.1, -608.85], [183.5, -608.35], [183.75, -598.8]];
function bank(m) {
  const { f, long } = side(LLOYDS[1], LLOYDS[0]), L = WALLS.white, e = side(LLOYDS[2], LLOYDS[1]), pot = paint(0xa04a34);
  for (const [u, o, w, top] of [[3.08, -0.42, 1.55, 15.35], [3.2, -8.9, 0.85, 15.0]]) { m.box(f, u - w / 2, u + w / 2, o - 0.4, o + 0.42, 10.5, top, L, { back: true }); m.box(f, u - w / 2 - 0.07, u + w / 2 + 0.07, o - 0.47, o + 0.49, top, top + 0.16, L, { back: true, under: true }); if (m.level > 1) m.mesh.bar(f.at(u, o, top + 0.1), f.at(u, o, top + 0.55), 0.13, pot, 9); }
  for (const [g, l] of [[f, long], [e.f, e.long]]) m.box(g, -0.02, l + 0.02, 0, 0.03, 3, 4.1, BLACK, { under: true });
  const [x, , z] = e.f.at(-0.55, 0, 0); raised(0.33, (n) => lloyds(n, new Frame(x, z, ...e.f.t)))(m);
  if (m.level > 1) m.box(e.f, e.long - 0.42, e.long - 0.14, 0, 0.015, 4.3, 4.5, paint(0xe0a51e), { under: true }); // a yellow plate
}

export const HUGH_STREET = {
  2326999222: {
    edit(b) { // two of its four ranges are made below
      const own = { ...b, outline: [[192.2, -628.2], [192.8, -628.5], [195.3, -622.2], [201.1, -624.6], [198.3, -631.5], [202.5, -633.9], [196.9, -643.3], [192.6, -640.8], [192.1, -639.5]], faces: '', dormers: [], blocks: [b.blocks[1], b.blocks[3]] };
      return { ...own, stacks: [], blocks: own.blocks.map((k) => ({ ...k, cover: OLD })), trim: { board: LOOK.black, gutter: LOOK.white, tiles: LOOK.lichen },
        fronts: put(own, [[201.3, -636.1, 7, 1.0, 1.1, 1], [199.5, -639, 7, 0.5, 0.8, 1], [198.6, -640.5, 7, 0.6, 1.0, 1], [195.9, -642.7, 6.1, 0.8, 2.0, 1], [194.6, -641.9, 7.1, 0.7, 1.2, 1], [194.6, -641.9, 9.2, 0.6, 0.8, 1]]) };
    },
    add(m) { hotel(m); inn(m); street(m); },
  },
  233006491: { edit: (b) => ({ ...b, open: 0, outline: b.outline.map(([x, z], i) => (i === 1 || i === 2 ? [x - 0.093, z + 0.337] : [x, z])), blocks: b.blocks.map((k, i) => (i ? k : { ...k, eave: k.eave + 0.37, ridge: k.ridge + 0.4, cover: CAFESLATE })), trim: { board: LOOK.black, gutter: LOOK.black, tiles: of('concrete', 0x6d6b66), pipes: false } }), add: (m) => { raised(0.375, kavorna)(m); round(m); } },
  992434183: { // its flat-roofed part is the last house of the granite terrace, made in mumfords.js
    edit: (b) => ({ ...b, outline: b.outline.filter((p, i) => i !== 8 && i !== 9), faces: '2101312021', blocks: b.blocks.slice(0, 2) }),
    add(m) { office(m); lastHouse(m.mesh, m.level); },
  },
  232709144: { // the map has it some 0.6 m too near the street; its roof as the survey has it. No window in the last three metres of its front before the bend (P316)
    edit(b) {
      const o = b.outline, own = { ...b, outline: [[177.1, -609.3], ...o.slice(1, 8), LLOYDS[2], LLOYDS[1], LLOYDS[0]], faces: '12121200302', stacks: [], trim: { board: LOOK.black, gutter: LOOK.black } };
      own.blocks = b.blocks.map((k, i) => (i ? k : { ...k, x: 180.35, z: -599.55, a: 1.571, l: 18, w: 6.75, eave: 6.6 }));
      return { ...own, fronts: put(own, [...[-598.97, -600.42, -602.07, -603.72].map((z) => [183.65, z, 8.4, 0.85, 2.15, 1]), ...[-598.97, -602.0, -603.6].map((z) => [183.65, z, 4.75, 0.8, 2.4, 1])]) };
    },
    add: bank,
  },
};
