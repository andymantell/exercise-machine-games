// The corner of Hugh Street and The Bank in Hugh Town, 2011: the street end of the Atlantic Hotel with its glazed bar, the Atlantic Inn beside it, the Kavorna
// cafe and the post office across the road, and the pavements, kerbs between them. Read off two photographs, one from each end of the street,
// flattened to elevations in metres (good to about 0.3 m); plans and roofs come from the laser survey. The backs are judged. Heights are metres above mean sea level.
import { WALLS, Frame, LOOK, lin } from '../parts.js';
import { plant } from '../garden.js';
import { ashlar } from '../kit.js';
import { LAYER } from '../textures.js';
import gardens from './gardens.gen.js';
import { lastHouse } from './mumfords.js';
import { put } from './westfront.js';
import { between as side, gloss, paint } from '../kit/basics.js';
import { chainBasket, chalkedBoard, downpipe as drain, hangingSign as hung, hungBoard, noticeCase, picturePanel, windowTrough as trough } from '../kit/fittings.js';
import { consoledDoorway } from '../kit/porches.js';
import { scroll } from '../kit/shopfronts.js';
import { laidWall, slateFacedDormer } from '../kit/walls.js';
import { lettering } from '../kit/lettering.js';
import { blackBand as banded } from '../kit/windows.js';
import { pitchedRoof as pitched } from '../kit/roofs.js';

const STONE = paint(0xaa9d8b, LAYER.squared), DARKSTONE = paint(0x6f665c, LAYER.squared), STACK = paint(0x97938a), SLATES = paint(0x7d7a70, LAYER.slate), HUNG = paint(0x6d6f70, LAYER.slate), OLD = paint(0x6a655c, LAYER.slate), BROWN = paint(0x66615a, LAYER.slate);
const BLACK = paint(0x17181a), IRON = paint(0x25272a), SILVER = paint(0xb9bbb8), BOARD = paint(0x1b1a1c), LEAD = paint(0x55585a), SHADE = paint(0x9fb0bb), BLUE = paint(0x7d9db4), PANEL = paint(0x2f6fa8, LAYER.boards), WOOD = paint(0x7d705e, LAYER.boards), CARD = paint(0xb08d66);
const HOTEL = [0xb0a18d, 0xa59681, 0xb8ab98, 0xa09282, 0xb39c84, 0xab9d8c].map(lin), INNS = [0xb39a84, 0xbca68f, 0xa6937f, 0xb5a38a, 0xb0907a, 0xab987f, 0xc0ae96].map(lin), MORTAR = paint(0x857b6d, LAYER.concrete), COURSE = paint(0x9c907e, LAYER.concrete);
const POINTING = paint(0x968d80, LAYER.concrete), GILT = gloss(0xc9b070), ROUGHCAST = { look: paint(0x8d857a, LAYER.concrete), stain: {} };
const INNWALL = { layer: LAYER.squared, color: lin(0x958b7d) };
const SLATED = [[0x6d6a60, 0.4], [0x7a766a, 0.35], [0x625f57, 0.25]].map(([c, n]) => [lin(c), n]);
const KERB = [0xa79c8c, 0xb1a696, 0x9b9183, 0xaca08c].map((c) => paint(c, LAYER.concrete)), PAVING = paint(0xa79b8b, LAYER.concrete), TAR = paint(0x77746f, LAYER.concrete), YELLOW = paint(0xd9a93a);
const SASH = { split: [], grid: [2, 2] }, THREE = { split: [1 / 3, 2 / 3], vent: [0.7, 0.7, 0.7] };
const win = (u0, u1, y0, y1, style = SASH) => ({ u0, u1, y0, y1, style, make: style === THREE ? 'casement' : 'sash', frame: 0.075, ajar: false, sill: false, deep: 0.16 });


const granite = (m, f, wall, more) => ashlar(m, f, wall, { tones: HOTEL, look: STONE, mortar: MORTAR, high: [0.27, 0.42], long: [0.4, 1.05], rag: 0.014, ...more });

const gutter = (m, f, u0, u1, o, y, look = BLACK) => m.box(f, u0, u1, o + 0.08, o + 0.22, y - 0.1, y + 0.02, look, { under: true, back: true });

const flowers = (m, f, u, o, y, size, kind = 'mesem') => { const [x, , z] = f.at(u, o, 0); plant(m.mesh, [[kind, x, z, y, size, 0]], m.level); };

const NORTH = [184.72, -630.36], SOUTH = [189.08, -619.28], EAST = [190.55, -633.0], BACK = [195.13, -621.67]; // the wing along the street
const CORNER = [188.35, -635.96], GABLE = [192.24, -639.65]; // the wing before it: its corner by the yard, and the other end of its gable
const BAR = [[188.4, -636.31], [184.65, -633.77], [184.1, -632.05], NORTH]; // the bar between the two, its windows in three flat faces
const BOW = [[188.4, -636.31], [186.35, -634.95], [185.35, -634.3], [184.62, -633.74], [184.29, -632.98], [184.06, -632.05], [184.28, -631.2], [184.7, -630.3]]; // and the wall under them, which goes round in a curve

// The Atlantic's sign is a picture of a ship at sea; the Inn's has its name over a ship with two compasses, on sea green.
const ship = (g, u, y, s, hull, sail, z = 0.002) => {
  const at = (pts, look, d = 0) => look.m.flat(g, pts.map(([a, h]) => [u + a * s, z + d, y + h * s]), [0, 1, 0], look.look);
  at([[-0.5, 0.1], [-0.36, -0.12], [0.34, -0.12], [0.48, 0.16], [0.3, 0.06], [-0.3, 0.02]], hull);
  for (const [a, tall, wide] of [[-0.26, 0.86, 0.11], [0.02, 1.06, 0.13], [0.27, 0.8, 0.1]]) for (let i = 0; i < 4; i++) { const p = 0.14 + ((tall - 0.14) * i) / 4, q = p + (tall - 0.14) / 4 - 0.03, w = wide * (1 - i * 0.17); at([[a - w, p], [a + w, p + 0.02], [a + w * 0.85, q + 0.02], [a - w * 0.85, q]], sail, 0.001); }
};
const disc = (m, g, u, y, r, look, z) => m.flat(g, Array.from({ length: m.level > 2 ? 18 : 8 }, (_, i, n = m.level > 2 ? 18 : 8) => [u + r * Math.cos((i / n) * 6.2832), z, y + r * Math.sin((i / n) * 6.2832)]), [0, 1, 0], look);
function innSign(m, g, mid, y0) {
  const k = (hex) => ({ m, look: gloss(hex) }), GOLD = gloss(0xe7b64c), DARK = gloss(0x1d2a24, 'black');
  disc(m, g, mid - 0.02, y0 + 0.4, 0.1, gloss(0xd9742a), 0.001); ship(g, mid + 0.1, y0 + 0.22, 0.34, k(0x2a2622), k(0xd8d2a0)); disc(m, g, mid - 0.14, y0 + 0.27, 0.1, gloss(0xe58f38), 0.003); disc(m, g, mid - 0.14, y0 + 0.27, 0.078, gloss(0xf0b45c), 0.004);
  if (m.level > 2) for (let i = 0; i < 4; i++) { const a = i * 0.7854, c = Math.cos(a), s = Math.sin(a); m.flat(g, [[-0.07, -0.006], [0.07, -0.006], [0.07, 0.006], [-0.07, 0.006]].map(([p, q]) => [mid - 0.14 + p * c - q * s, 0.005, y0 + 0.27 + p * s + q * c]), [0, 1, 0], DARK); }
  lettering(m, g, 'inn sign atlantic', { mid: mid + 0.005, o: 0.005, y: y0 + 0.625, high: 0.075, wide: 0.42, look: GOLD }); if (m.level > 2) lettering(m, g, 'inn sign inn', { mid: mid - 0.13, o: 0.005, y: y0 + 0.53, high: 0.07, look: GOLD });
}
function hotelSign(m, g, mid, y0) { const k = (hex) => ({ m, look: gloss(hex) }); picturePanel(m, g, { u0: mid - 0.31, u1: mid + 0.31, y0: y0 + 0.06, y1: y0 + 0.87, o: -0.02, layers: [[0x8aa0b8, 1, 1, 1], [0xb9b6b0, 0.62, 0.7, 0.6], [0x6f8aa6, 0.34, 0.33, 0.36], [0x3f5c7c, 0.16, 0.2, 0.15]] }); ship(g, mid, y0 + 0.3, 0.42, k(0x3a2c26), k(0xcfc4b0), 0.006);
  for (const [word, y, wide] of [['hotel sign atlantic', 0.72, 0.42], ['hotel sign hotel', 0.6, 0.26]]) lettering(m, g, word, { mid, o: 0.006, y: y0 + y, high: 0.09, wide, look: gloss(0x9a4a48) }); }

// A wall of the hotel, its openings in black bands.
const faced = (m, f, wall, more, o = 0.016) => { granite(m, f, wall, more); banded(m, f, wall.holes ?? [], o); };

function hotel(m) {
  const fine = m.level > 1;
  // along the street
  const s = side(NORTH, SOUTH), eave = 9.05, top = 12.05, up = [win(2.52, 3.31, 6.71, 7.81), win(5.08, 5.9, 6.71, 7.81), win(7.57, 8.46, 6.74, 7.83)], low = [win(2.51, 3.34, 4.46, 5.54), win(7.61, 8.47, 4.45, 5.44)];
  faced(m, s.f, { u0: 0, u1: s.long, y0: 3, top: [[0, eave], [s.long, eave]], holes: [...up, ...low] }, { seed: 2, low: 3.85 });
  consoledDoorway(m, s.f, { u0: 4.58, u1: 6.48, y0: 3.3, hood: 5.68, deep: 0.38, post: 0.32, out: 0.2 }); // the door in its black porch
  if (fine) { for (let u = 4.6; u < 6.5; u += 0.26) flowers(m, s.f, u, 0.2, 5.96, 0.36, u % 0.52 < 0.26 ? 'petunias' : 'purplepetunias'); noticeCase(m, s.f, { u0: 3.86, u1: 4.34, y0: 4.55, y1: 5.2 }); noticeCase(m, s.f, { u0: 6.56, u1: 7.04, y0: 4.55, y1: 5.2 }); }
  hungBoard(m, s.f, 4.2, { o0: 0.12, o1: 0.87, y0: 6.19, y1: 7.12, thick: 0.05, face: BLACK, edge: BLACK, draw: (g, mid) => hotelSign(m, g, mid, 6.19), arm: 7.2, iron: IRON });
  gutter(m, s.f, 0, s.long, 0, eave); drain(m, s.f, s.long - 0.14, 0, 3.4, eave - 0.2, BLACK);
  // the end above the bar: its head cut off level under a half hip, the stack standing on it, and the hotel's name
  const e = side(EAST, NORTH), n = e.long, clip = [10.25, 10.3], cut = ((clip[0] - eave) / (top - eave)) * (n / 2), sashes = [win(0.67, 1.35, 6.87, 7.7), win(4.74, 5.52, 6.81, 7.76)], attic = win(1.18, 1.98, 8.83, 9.65);
  granite(m, e.f, { u0: 0, u1: n, y0: 5.6, top: [[0, eave + 0.08], [cut, clip[0] + 0.08], [n - cut, clip[0] + 0.08], [n, eave + 0.08]], holes: [...sashes, attic] }, { seed: 3 }); banded(m, e.f, sashes, 0.016);
  for (const h of [attic]) for (const [a, b, c, d] of [[h.u0 - 0.06, h.u0, h.y0, h.y1], [h.u1, h.u1 + 0.06, h.y0, h.y1], [h.u0 - 0.06, h.u1 + 0.06, h.y1, h.y1 + 0.06], [h.u0 - 0.08, h.u1 + 0.08, h.y0 - 0.06, h.y0]]) m.box(e.f, a, b, 0, 0.03, c, d, LOOK.white, { under: true });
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
  pitched(m, [NORTH, SOUTH, BACK, EAST], { eave, ridge: top, clip, cover: SLATES });
  const slope = (top - eave) / (n / 2); for (const [u0, u1, o, seed] of [[2.37, 3.55, -0.17, 3], [7.42, 8.66, -0.12, 9]]) slateFacedDormer(m, s.f, { u0, u1, o, y0: 9.12, y1: 10.56, slope, rise: 0.42, holes: [win(u0 + 0.16, u1 - 0.16, 9.42, 10.42)], slates: { slate: [0x7d7a70, 0x868275, 0x74726a, 0x8c8674] }, tones: SLATED, hung: HUNG, board: BLACK, seed });

  // the wing before it: a gable with black barge boards, white gutters, small-paned windows in black
  const g = side(GABLE, CORNER), w = side(CORNER, [190.19, -632.83]), low2 = 9.2, peak = 11.2, G = g.long, pane = { split: [], grid: [4, 4] }, gw = [win(3.93, 4.58, 7.44, 8.48, pane), win(1.05, 1.7, 7.44, 8.48, pane)], ww = [win(1.25, 1.94, 7.36, 8.42, pane), win(2.76, 3.39, 7.42, 8.48, pane)];
  faced(m, g.f, { u0: 0, u1: G, y0: 2.6, top: [[0, low2], [G / 2, peak], [G, low2]], holes: gw }, { seed: 4, high: [0.2, 0.34] });
  granite(m, w.f, { u0: 0, u1: w.long, y0: 5.6, top: [[0, low2], [w.long, low2]], holes: ww }, { seed: 5, high: [0.2, 0.34] }); banded(m, w.f, ww, 0.016, 0.07);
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
    granite(m, v.f, { u0: 0, u1: v.long, y0: 4.85, top: [[0, 6.15], [v.long, 6.15]], holes: panes[i] }, { seed: 6 + i, high: [0.28, 0.36] }); banded(m, v.f, panes[i], 0.016, 0.09);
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
  const fine = m.level > 1, { f, long } = side([189.05, -619.48], [194.33, -610.28]), eave = 8.05, ridge = 10.2, up = [win(2.33, 3.13, 6.49, 7.47), win(5.21, 6.05, 6.49, 7.47), win(8.17, 9.03, 6.51, 7.47)], low = [win(2.39, 3.18, 4.29, 5.14), win(8.23, 9.07, 4.28, 5.09)], door = { u0: 5.27, u1: 6.1, y0: 3.42, y1: 5.33, style: null, deep: 0.3 };
  granite(m, f, { u0: 0, u1: long, y0: 3, top: [[0, eave], [long, eave]], holes: [...up, ...low, door] }, { tones: INNS, mortar: POINTING, seed: 8, high: [0.24, 0.38], long: [0.28, 0.75], low: 3.85, rag: 0.028, split: 0.2 }); banded(m, f, [...up, ...low], 0.016, 0.1);
  m.roof(f, { u0: 0, u1: long, mid: -2.65, ridge, front: [0, eave], back: [-4.2, 8.95], cover: BROWN, tiles: null });
  closed(m, [f.at(long, 0, 0), f.at(long, -4.2, 0), f.at(0, -4.2, 0)].map(([x, , z]) => [x, z]), [[[0, eave], [2.65, ridge], [4.2, 8.95]], [[0, 8.95], [long, 8.95]]]); // its end and its back, which no photo shows, hidden by the houses there
  for (const u of [0.16, long - 0.12]) drain(m, f, u, 0, 3.3, eave - 0.25, BLACK);
  m.box(f, door.u0, door.u1, -0.3, -0.24, 3.3, door.y1, BLACK, { back: true }); for (const s of [-1, 1]) { const a = s < 0 ? door.u0 : door.u1; m.box(f, Math.min(a, a + s * 0.11), Math.max(a, a + s * 0.11), -0.05, 0.03, 3.3, door.y1 + 0.08, BLACK, { under: true }); m.box(f, Math.min(a, a + s * 0.12), Math.max(a, a + s * 0.12), 0, 0.06, 3.3, 4.05, BLACK, { under: true }); }
  if (fine) for (const [a, b, c, d] of [[5.35, 5.64, 3.6, 4.2], [5.73, 6.02, 3.6, 4.2], [5.35, 5.64, 4.35, 5.2], [5.73, 6.02, 4.35, 5.2]]) m.box(f, a, b, -0.24, -0.225, c, d, IRON, { under: true }); // its panels
  m.box(f, 5.2, 6.17, -0.28, 0.06, 3.2, 3.44, COURSE, { under: true });
  // the long board, a thin gold line round it, and the sign over it
  m.box(f, 3.35, 8.02, 0, 0.1, 5.5, 6.25, BOARD, { under: true }); lettering(m, f, 'atlantic inn', { mid: 5.62, o: 0.108, y: 5.69, high: 0.41, wide: 4.0, look: GILT });
  if (fine) for (const [a, b, c, d] of [[3.43, 7.94, 5.57, 5.582], [3.43, 7.94, 6.168, 6.18], [3.43, 3.442, 5.57, 6.18], [7.928, 7.94, 5.57, 6.18]]) m.box(f, a, b, 0.1, 0.104, c, d, GILT, { under: true });
  hungBoard(m, f, 4.19, { o0: 0.11, o1: 0.7, y0: 6.58, y1: 7.38, thick: 0.06, face: gloss(0x2f8f86), edge: BLACK, draw: (g, mid) => innSign(m, g, mid, 6.58), arm: 7.42, iron: IRON });
  if (fine) { m.mesh.bar(f.at(4.19, 0.03, 6.3), f.at(4.19, 0.03, 7.75), 0.02, IRON, 5); const g = f.across(4.19, 0, -1); for (const [o, y, r] of [[0.11, 7.55, 0.07], [0.1, 7.68, 0.05], [0.6, 7.49, 0.05], [0.1, 6.5, 0.05]]) scroll(m, g, 0, [o, y], r, 1, IRON, { both: true }); }
  trough(m, f, 2.2, 3.3, 6.2, 'petunias'); trough(m, f, 8.05, 9.15, 6.2, 'purplepetunias');
  for (const u of [0.96, 10.0]) if (fine) { m.mesh.bar(f.at(u, 0.02, 5.85), f.at(u, 0.02, 6.48), 0.018, IRON, 4); m.mesh.bar(f.at(u, 0.02, 6.46), f.at(u, 0.56, 6.46), 0.018, IRON, 4); m.mesh.bar(f.at(u, 0.02, 5.95), f.at(u, 0.42, 6.45), 0.016, IRON, 4); chainBasket(m, f, u, 0.52, 5.72, 6.45, { kind: 'petunias', look: paint(0x4a4034) }); flowers(m, f, u, 0.52, 5.6, 0.42, 'purplepetunias'); }
  if (fine) {
    noticeCase(m, f, { u0: 6.3, u1: 6.95, y0: 4.45, y1: 5.28, papers: [[0.04, 0.96, 0x34363a]] }); m.box(f, 3.58, 4.1, 0, 0.04, 4.7, 5.1, LOOK.white, { under: true });
    chalkedBoard(m, f, 4.27, 4.91, 4.13, 5.12, [[0.3, 0x1d1f21, 0xe9e4d2, 0.13], [0.7, 0x1d1f21, 0xd9d6cc, 0.085]], { edge: gloss(0xa8571f), seed: 4 });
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

// The cafe across the road: white, its windows and boards picked out in a pale blue, small-paned bow windows either side of the doors.
function kavorna(m) {
  const { f, long } = side([198, -595], [183.9, -598.9]), dark = paint(0x26282b);
  m.box(f, 0, long, 0, 0.03, 2.9, 3.4, dark);
  const up = [[3.05, 3.95], [6.75, 7.6], [9.45, 10.35]], bows = [[1.4, 2.85], [7.0, 8.5]];
  for (const [a, b] of up) { m.window(f, 0.03, { u0: a, u1: b, y0: 6.1, y1: 7.1, style: 'tall' }); for (const [u0, u1, y0, y1] of [[a - 0.12, a, 6, 7.1], [b, b + 0.12, 6, 7.1], [a - 0.15, b + 0.15, 5.98, 6.1]]) m.box(f, u0, u1, 0, 0.09, y0, y1, BLUE, { under: true }); }
  for (const [a, b] of bows) { m.box(f, a - 0.05, b + 0.05, 0, 0.32, 3.55, 3.75, LOOK.white, { under: true }); m.box(f, a, b, 0, 0.27, 3.75, 5.0, LOOK.white); m.window(f, 0.28, { u0: a + 0.04, u1: b - 0.04, y0: 3.75, y1: 5.0, style: { split: [], vent: [0.5], grid: [6, 4] } }); m.box(f, a - 0.12, b + 0.12, 0, 0.42, 5.0, 5.16, BLUE, { under: true }); }
  for (const [a, b, y0, y1, look] of [[5.45, 6.4, 3.3, 5.05, paint(0x8d9aa0)], [9.7, 10.55, 3.2, 4.85, dark]]) m.box(f, a, b, 0, 0.03, y0, y1, look);
  for (const [a, b, y0, y1, look] of [[4.15, 5.0, 3.95, 5.1, paint(0x2f4d68)], [8.8, 9.35, 3.95, 4.8, dark], [10.75, 11.3, 3.8, 4.8, dark]]) { m.box(f, a, b, 0, 0.03, y0, y1, LOOK.white); m.box(f, a + 0.06, b - 0.06, 0.03, 0.04, y0 + 0.06, y1 - 0.06, look); }
  for (const [text, a, b, y0, y1] of [['', 1.5, 2.8, 5.45, 5.85], ['kavorna', 4.95, 7.2, 5.15, 5.75], ['', 8.9, 11.35, 5.2, 5.65]]) { m.box(f, a, b, 0, 0.05, y0, y1, paint(0xe3e2dc), { under: true }); if (text) lettering(m, f, text, { mid: (a + b) / 2, o: 0.06, y: 5.3, high: 0.3, wide: 1.95, look: paint(0x75808c) }); }
  hung(m, f, 11.5, 0.1, 0.95, 6.35, 7.35, [[0.35, paint(0x9cc48a)], [0.65, paint(0x2f6fb4)]]); drain(m, f, 0.25, 0, 3.4, 7.1, BLACK);
}

// Barge boards crossed near the top of the post office's two gables.
function office(m) {
  const { f } = side([206.2, -586.8], [198, -595]), GREY = paint(0x6d7276, LAYER.boards);
  for (const [mid, half, eave, top] of [[2.6, 3.7, 8.9, 12.45], [9.35, 2.45, 8.85, 10.85]]) for (const s of [1, -1]) {
    const y = (u) => top - ((top - eave) * Math.abs(u)) / half, a = s * (half + 0.15);
    m.flat(f, [[mid, 0.32, top + 0.1], [mid, 0.32, top - 0.25], [mid + a, 0.32, y(a) - 0.25], [mid + a, 0.32, y(a) + 0.1]], [0, 1, 0], GREY);
    m.flat(f, [[mid - s * half * 0.28, 0.3, y(half * 0.28)], [mid - s * half * 0.28, 0.3, y(half * 0.28) - 0.2], [mid + s * half * 0.8, 0.3, y(half * 0.8) - 0.75], [mid + s * half * 0.8, 0.3, y(half * 0.8) - 0.5]], [0, 1, 0], GREY);
  }
}

// The white house at the bend, a bank for many years (P117, P191): its stacks, one on the end by the raised garden and a slighter one on the ridge, and its black foot.
const LLOYDS = [[177.1, -608.85], [183.5, -608.35], [183.75, -598.8]];
function bank(m) {
  const { f, long } = side(LLOYDS[1], LLOYDS[0]), L = WALLS.white, e = side(LLOYDS[2], LLOYDS[1]), pot = paint(0xa04a34);
  for (const [u, o, w, top] of [[3.08, -0.42, 1.55, 15.35], [3.2, -8.9, 0.85, 15.0]]) { m.box(f, u - w / 2, u + w / 2, o - 0.4, o + 0.42, 10.5, top, L, { back: true }); m.box(f, u - w / 2 - 0.07, u + w / 2 + 0.07, o - 0.47, o + 0.49, top, top + 0.16, L, { back: true, under: true }); if (m.level > 1) m.mesh.bar(f.at(u, o, top + 0.1), f.at(u, o, top + 0.55), 0.13, pot, 9); }
  for (const [g, l] of [[f, long], [e.f, e.long]]) m.box(g, -0.02, l + 0.02, 0, 0.03, 3, 4.1, BLACK, { under: true });
  if (m.level > 1) { const at = e.long - 0.95; m.box(e.f, at - 0.05, at + 0.05, 0, 0.03, 6.95, 7.4, IRON); m.mesh.bar(e.f.at(at, 0, 7.12), e.f.at(at, 0.62, 7.2), 0.02, IRON, 4); m.box(e.f, e.long - 0.42, e.long - 0.14, 0, 0.015, 4.3, 4.5, paint(0xe0a51e), { under: true }); } // an iron arm with nothing on it now, and a yellow plate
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
  233006491: { edit: (b) => ({ ...b, open: 0 }), add: kavorna },
  992434183: { // its flat-roofed part is the last house of the granite terrace, made in mumfords.js
    edit: (b) => ({ ...b, outline: b.outline.filter((p, i) => i !== 8 && i !== 9), faces: '2101312021', blocks: b.blocks.slice(0, 2) }),
    add(m) { office(m); lastHouse(m.mesh, m.level); },
  },
  232709144: { // the map has it some 0.6 m too near the street; its roof as the survey has it. No window in the last three metres of its front before the bend (P316)
    edit(b) {
      const o = b.outline, own = { ...b, outline: [[177.1, -609.3], ...o.slice(1, 8), LLOYDS[2], LLOYDS[1], LLOYDS[0]], faces: '12121200302', stacks: [], trim: { board: LOOK.black, gutter: LOOK.black } };
      own.blocks = b.blocks.map((k, i) => (i ? k : { ...k, x: 180.35, z: -599.55, a: 1.571, l: 18, w: 6.75, eave: 6.6 }));
      return { ...own, fronts: put(own, [...[-599.8, -601.35, -602.95, -604.55].map((z) => [183.65, z, 8.05, 0.95, 2.0, 1]), ...[-602.95, -604.55].map((z) => [183.65, z, 5.05, 0.95, 1.9, 1])]) };
    },
    add: bank,
  },
};
