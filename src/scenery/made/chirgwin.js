// R. Chirgwin & Son, Hugh Street (OpenStreetMap 992434321): the granite front with its old painted shop, a white bay of two storeys beside it, and the near end of the house to its left (992434318). Solved from P311, P1123 and P213 together (1 to 2 px); the shop as in 2011 to 2013 (P311, P213),
// when its iron cresting still stood; by 2024 (P1123) that was gone. u runs along the street from the corner with the next house, o out to the road. Heights are above mean sea level.
// Judged: the windows of the house on the left further off than P213 shows, and the depth of the stack behind the parapet.
import { PAINTS, ashlar } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { gloss, of, paint } from '../kit/basics.js';
import { bentPipe } from '../kit/fittings.js';
import { lettering } from '../kit/lettering.js';
import { castCresting, leaningFascia, pavementLight, reededPilaster, scroll, shopCanopy, shopConsole, shownJersey, turnedShopBay } from '../kit/shopfronts.js';

const FAR = paint(0x9a8c76, LAYER.squared), MORTAR = of('concrete', 0x766b5d), TONES = [0x8f806c, 0x978975, 0x857866, 0x9b8b74, 0x8f7b68, 0x7f7464, 0xa09078, 0x8a7f72].map(lin), DIM = [0x7d7263, 0x877b6a, 0x736a5d, 0x8c806e].map(lin), COPE = of('concrete', 0x9a9180);
const WHITE = gloss(0xe9eae6), BLACK = gloss(0x1b1b1e, 'black'), GREEN = gloss(0x2f8a62, 'green'), LEAD = paint(0x9aa1a2), STEP = of('concrete', 0x8d8272), BRICK = paint(0x8a4f38), ROOM = of('render', 0x17181a), TEAL = gloss(0x1f9a7c, 'green', 130);
const FACE = { joint: 0.006, rag: 0.016, vary: 0.34, split: 0.3, skin: LAYER.concrete }, SASH = { split: [], grid: [3, 4] };
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: SASH, make: 'sash', ajar: false, deep: 0.1, sill: false, ...more }), pave = (u) => 5.5 - 0.021 * (u - 1);

// A length of the street's wall: stones, the band and the parapet over it with its coping.
function front(m, f, u0, u1, holes, seed) {
  const stones = (a, b, h, more, o = 0) => ashlar(m, f, { u0, u1, o, y0: a, top: [[u0, b], [u1, b]], holes: h }, { look: FAR, mortar: MORTAR, ...FACE, ...more }); stones(4.9, 10.9, holes, { tones: TONES, high: [0.2, 0.34], long: [0.25, 0.7], seed }); stones(10.9, 11.8, [], { tones: DIM, high: [0.24, 0.32], long: [0.35, 0.8], seed: seed + 3 }, 0.05);
  m.box(f, u0, u1, -0.38, 0.1, 11.8, 11.93, COPE, { under: true, back: true }); m.flat(f, [[u0, -0.35, 11.0], [u1, -0.35, 11.0], [u1, -0.35, 11.8], [u0, -0.35, 11.8]], [0, -1, 0], FAR);
  if (m.level > 1) { m.flat(f, [[u0, 0, 10.9], [u1, 0, 10.9], [u1, 0.06, 10.9], [u0, 0.06, 10.9]], [0, 0, -1], MORTAR); for (const h of holes) if (h.style === SASH) { m.box(f, h.u0 - 0.1, h.u1 + 0.1, -0.05, 0.05, h.y0 - 0.06, h.y0, BLACK, { under: true }); m.box(f, h.u0 - 0.16, h.u1 + 0.16, -0.05, 0.006, h.y1, h.y1 + 0.27, STEP); } }
}

// The near end of the next house: P213 shows its last windows, the rest are laid out like them.
export function nextDoor(m, [x0, z0], [x1, z1]) {
  const f = new Frame(x0, z0, x1 - x0, z1 - z0), L = Math.hypot(x1 - x0, z1 - z0), pair = [L - 2.55, L - 6.0, L - 9.5].flatMap((u) => [sash(u, u + 0.9, 8.86, 10.13), sash(u, u + 0.9, 6.42, 7.68)]); front(m, f, 0, L, pair, 23); bentPipe(m, f, [[0, 0.05, 8.22], [L - 0.2, 0.05, 8.2]], BLACK, 0.01);
}

function goodsLeft(m, g, o, L) { // jerseys and a fleece on stands, a green glass shelf, shoes and boots on the sill
  m.flat(g, [[0.02, o - 0.002, 5.92], [0.24, o - 0.002, 5.92], [0.24, o - 0.002, 7.3], [0.02, o - 0.002, 7.3]], [0, 1, 0], TEAL); m.box(g, 0.28, 1.34, o - 0.004, o + 0.004, 6.23, 6.25, TEAL); for (const u of [0.42, 0.85, 1.3]) m.box(g, u, u + 0.07, o - 0.006, o - 0.004, 6.3, 7.3, of('boards', 0xa88d62));
  shownJersey(m, g, 0.5, o, 6.26, 6.72, 0xa98ba6); shownJersey(m, g, 1.02, o, 6.42, 7.02, 0xb3b4b2); shownJersey(m, g, 1.34, o + 0.003, 6.4, 6.76, 0x5d9ab8, { wide: 0.26 }); shownJersey(m, g, 0.12, o, 6.16, 6.52, 0x8fa6c6, { wide: 0.24, stand: false });
  [[0.5, 0x9a3f4c], [0.62, 0xc98fa0], [0.74, 0x7d3a58], [0.84, 0xd98ca8], [1.0, 0xc9bfae], [1.16, 0x7b8f9c], [1.32, 0xd5a6b2]].forEach(([u, hex], i) => m.box(g, u - 0.045, u + 0.045, o - 0.003, o + 0.004, 5.93, 6.0 + (i % 3) * 0.05, of('render', hex)));
}
function goodsRight(m, g, o, L) { // green boarding with a case of cards, a jug of tulips, a box of copperware, hearts hung at the side
  for (let u = 0.02; u < 1.0; u += 0.09) m.box(g, u, u + 0.085, o - 0.003, o, 5.94, 6.6, TEAL); m.box(g, 0, 1.02, o - 0.003, o + 0.004, 6.59, 6.63, TEAL); m.flat(g, [[1.34, o, 5.94], [L - 0.02, o, 5.94], [L - 0.02, o, 7.3], [1.34, o, 7.3]], [0, 1, 0], TEAL); m.box(g, 0.52, 0.92, o, o + 0.004, 6.1, 6.55, of('render', 0x11524a)); for (const [u, y] of [[0.56, 6.34], [0.74, 6.34], [0.56, 6.14], [0.74, 6.14]]) m.box(g, u, u + 0.15, o + 0.004, o + 0.006, y, y + 0.16, of('render', 0x3c3a44));
  m.box(g, 0.1, 0.22, o, o + 0.005, 6.62, 6.8, gloss(0xd9b32c, 'cream')); [[0.05, 6.86, 0x4d78b4], [0.13, 6.93, 0xb76a9c], [0.2, 6.9, 0x4d78b4], [0.27, 6.85, 0xc78bb0]].forEach(([u, y, hex]) => m.box(g, u - 0.03, u + 0.03, o, o + 0.005, y - 0.045, y + 0.04, of('render', hex)));
  m.box(g, 1.1, 1.44, o, o + 0.005, 5.94, 6.42, of('boards', 0xb29a5c)); m.box(g, 1.14, 1.4, o + 0.005, o + 0.007, 5.98, 6.36, of('render', 0x5d4a2c)); m.box(g, 1.2, 1.34, o + 0.007, o + 0.011, 5.98, 6.14, gloss(0x8a4a30, 'brown')); [0.12, 0.3, 0.44, 0.62, 0.8, 0.98].forEach((u, i) => m.box(g, u - 0.05, u + 0.05, o, o + 0.006, 5.94, 6.0 + 0.04 * (i % 3), of('render', [0xb9b6ac, 0x8d9aa0, 0xa8653c, 0x6e8c98, 0xc2b8a2, 0x9a3a2c][i])));
}
const blind = (goods) => (m) => (g, o, L) => { m.flat(g, [[0.02, o, 7.33], [L - 0.02, o, 7.33], [L - 0.02, o, 7.69], [0.02, o, 7.69]], [0, 1, 0], of('render', 0xb9c1c1)); lettering(m, g, 'island style', { mid: L / 2 + 0.05, o: o + 0.004, y: 7.5, high: 0.06, look: BLACK }); for (let i = 0; i < 12; i++) { const a = L / 2 - 0.42 + i * 0.07, y = (k) => 7.45 + 0.018 * Math.sin(k * 0.9); m.flat(g, [[a, o + 0.004, y(i)], [a + 0.07, o + 0.004, y(i + 1)], [a + 0.07, o + 0.004, y(i + 1) + 0.012], [a, o + 0.004, y(i) + 0.012]], [0, 1, 0], BLACK); } for (const s of [0.24, 0.37]) { const b = L / 2 - s, q = (pts) => m.flat(g, pts.map(([u, y]) => [b + u, o + 0.004, y]), [0, 1, 0], BLACK); q([[-0.065, 7.55], [-0.02, 7.527], [0.025, 7.535], [0.035, 7.56], [-0.01, 7.57]]); q([[0.012, 7.55], [0.035, 7.55], [0.05, 7.6], [0.03, 7.605]]); q([[0.04, 7.592], [0.075, 7.583], [0.045, 7.605]]); for (const u of [-0.012, 0.008]) q([[u, 7.48], [u + 0.006, 7.48], [u + 0.006, 7.535], [u, 7.535]]); } goods(m, g, o, L); };

function shop(m, f) {
  const bay = { deep: 0.47, splay: 0.24, tile: 5.78, sill: 5.91, head: 7.7, bar: 0.1 }, fine = m.level > 1;
  turnedShopBay(m, f, { ...bay, u0: 5.02, u1: 7.01, foot: pave(6) - 0.06, goods: blind(goodsLeft)(m) }); turnedShopBay(m, f, { ...bay, u0: 7.79, u1: 9.78, foot: pave(8.8) - 0.06, goods: blind(goodsRight)(m) });
  // the wall behind the bays is open to the shop; here it is a dark sheet, and the soffit over them
  m.box(f, 4.8, 10.02, 0, 0.05, 7.8, 7.9, BLACK); m.flat(f, [[4.86, 0, 7.81], [9.98, 0, 7.81], [9.98, 0.52, 7.81], [4.86, 0.52, 7.81]], [0, 0, -1], BLACK); if (fine) { m.box(f, 5.0, 9.8, 0.4, 0.5, 7.8, 7.86, gloss(0x3a2420, 'brown')); m.box(f, 4.84, 10.0, 0.46, 0.54, 7.84, 7.87, BLACK, { under: true }); }
  m.box(f, 4.84, 10.0, 0, 0.035, pave(7) - 0.1, 7.8, WHITE); for (const u of [5.2, 9.56]) if (m.level > 2) { m.mesh.bar(f.at(u, 0.56, 7.86), f.at(u, 0.56, 5.86), 0.011, BLACK, 6); for (const y of [5.87, 7.2, 7.8]) m.box(f, u - 0.022, u + 0.022, 0.53, 0.58, y - 0.018, y + 0.018, BLACK, { under: true, back: true }); } // and the iron rods its awning ran on
  // the door between them: black, all glass, a white frame, a scrolled board over it
  const a = 7.01, b = 7.79, y0 = 5.62; m.box(f, a + 0.07, b - 0.07, 0, 0.042, y0, 7.42, BLACK); m.flat(f, [[a + 0.07, 0.038, 7.5], [b - 0.07, 0.038, 7.5], [b - 0.07, 0.038, 7.75], [a + 0.07, 0.038, 7.75]], [0, 1, 0], ROOM);
  if (fine) { m.window(f, 0.045, { u0: a + 0.15, u1: b - 0.15, y0: 5.94, y1: 7.34, style: { split: [], curtains: false }, make: 'casement', paint: BLACK, ajar: false, frame: 0.02 }); m.box(f, b - 0.24, b - 0.14, 0.085, 0.094, 6.66, 6.88, of('render', 0xd7d8d4)); m.box(f, a + 0.16, a + 0.29, 0.085, 0.09, 5.98, 6.17, of('render', 0xd3cfc8)); }
  const c = (a + b) / 2, W = 0.33; if (fine) { const top = [[-W, 7.5], [-W * 0.8, 7.525], [-W * 0.5, 7.56], [-0.13, 7.64], [0, 7.67], [0.13, 7.64], [W * 0.5, 7.56], [W * 0.8, 7.525], [W, 7.5]]; for (let i = 1; i < top.length; i++) m.flat(f, [[c + top[i - 1][0], 0.05, 7.44], [c + top[i][0], 0.05, 7.44], [c + top[i][0], 0.05, top[i][1]], [c + top[i - 1][0], 0.05, top[i - 1][1]]], [0, 1, 0], WHITE); for (const s of [-1, 1]) { scroll(m, f, 0.055, [c + s * 0.055, 7.585], 0.05, s, GREEN, { w: 0.012 }); scroll(m, f, 0.055, [c + s * 0.17, 7.51], 0.03, -s, GREEN, { w: 0.014, turns: 0.9 }); } m.box(f, a, b, 0, 0.06, 7.4, 7.44, WHITE, { under: true }); }
  const s0 = pave(7.4); m.box(f, 6.86, 7.94, 0, 0.36, s0 - 0.3, y0, STEP); m.box(f, 6.78, 7.98, 0, 0.72, s0 - 0.3, s0 + 0.13, STEP);
  // pilasters, consoles, the name board and the canopy
  for (const [p, q, x] of [[4.82, 5.0, 4.83], [9.8, 10.0, 9.81]]) { reededPilaster(m, f, p, q, pave(p) - 0.05, 7.5); shopConsole(m, f, x, x + 0.15, 7.46, 7.82, { out: 0.42 }); }
  const board = leaningFascia(m, f, { top: [4.71, 10.09, 0.58, 8.24], foot: [4.78, 10.04, 0.52, 7.86] }), write = (name, mid, y, high, wide) => lettering(m, f, name, { mid, o: board.o + board.lean * (y - board.y) + 0.006, y, high, wide, look: GREEN, lean: board.lean });
  write('chirgwin', 7.42, 7.925, 0.245, 3.0); write('chirgwin provision', 5.3, 8.085, 0.105, 0.73); write('chirgwin merchants', 5.3, 7.945, 0.105, 0.78); write('chirgwin agents', 9.44, 8.095, 0.1, 0.54); write('chirgwin for', 9.44, 8.045, 0.032, 0.14); write('chirgwin gilbey', 9.45, 7.935, 0.1, 0.81);
  shopCanopy(m, f, { u0: 4.62, u1: 10.16, y: [8.25, 8.29, 8.44, 8.54, 8.61], wall: 8.76 }); castCresting(m, f, 4.54, 10.22, 0.74, 8.61, { high: 0.23, pitch: 0.315 });
  pavementLight(m, f, { u0: 7.96, u1: 9.0, o0: 0.62, o1: 1.22, y: (u) => pave(u) + 0.005, n: [5, 7] });
}

// The white bay of two storeys, its plain foot, and the two narrow doors either side of it.
function bayAndDoors(m, f) {
  const two = { look: WHITE, lead: LEAD, post: 0.13, u0: 1.33, u1: 3.56, deep: 0.61, splay: 0.34, style: { split: [], grid: [2, 2], net: false }, ends: { split: [], grid: [1, 2] }, teeth: false };
  m.sashBay(f, 0, { ...two, y0: 5.84, y1: 8.15, rail: 0.06, head: 0.28, foot: { y: pave(2) - 0.3, look: WHITE }, top: false }); m.sashBay(f, 0, { ...two, y0: 8.42, y1: 10.55, rail: 0.1, head: 0.33, foot: { y: 8.15, look: BLACK, in: 0.02 } });
  if (m.level > 1) { m.box(f, 1.2, 3.69, 0, 0.1, 10.58, 10.72, LEAD, { under: true }); bentPipe(m, f, [[0.02, 0.1, 10.95], [0.02, 0.1, 5.5]], gloss(0xc4c3bd), 0.045); m.box(f, -0.1, 0.14, 0, 0.2, 11.0, 11.17, BLACK, { under: true }); m.box(f, 0.0, 0.16, 0, 0.14, 8.25, 8.65, BLACK, { under: true }); }
  const d = (u0, u1, y0, y1) => { m.box(f, u0, u1, -0.05, -0.02, y1, y1 + 0.27, BLACK); m.box(f, u0, u1, -0.05, 0.02, y1 - 0.02, y1 + 0.03, WHITE, { under: true }); m.box(f, u0 - 0.1, u1 + 0.1, -0.1, 0.1, pave(u0) - 0.3, y0, STEP); };
  d(0.55, 1.28, 5.58, 7.56); d(4.04, 4.78, 5.52, 7.52);
  if (m.level > 1) { for (const y of [5.72, 6.5]) m.window(f, -0.05, { u0: 4.1, u1: 4.64, y0: y === 5.72 ? 5.72 : 6.5, y1: y === 5.72 ? 6.34 : 7.42, style: { split: [], curtains: false }, make: 'casement', paint: WHITE, ajar: false, frame: 0.03 }); m.box(f, 4.47, 4.62, -0.02, 0.03, 6.06, 6.22, of('render', 0xd8d4c6)); [6.72, 6.9, 7.1, 7.26].forEach((y, i) => { m.box(f, 4.15, 4.6, -0.012, 0.0, y, y + 0.008, WHITE); for (let k = 0; k < 7; k++) m.box(f, 4.17 + k * 0.06, 4.205 + k * 0.06, -0.012, 0.0, y + 0.008, y + 0.05 + 0.03 * ((k * 7 + i) % 3), gloss([0x7fb4c4, 0x8a4a5c, 0x9fc0c8, 0x6d6f8c][(k + i) % 4])); }); }
}

export function chirgwin(m, [x0, z0], [x1, z1]) {
  const f = new Frame(x0, z0, x1 - x0, z1 - z0), L = Math.hypot(x1 - x0, z1 - z0), door = (u0, u1, y0, y1, leaf) => ({ u0, u1, y0, y1, style: 'door', sill: false, deep: 0.08, ...leaf });
  front(m, f, 0, L, [sash(5.61, 6.46, 8.85, 10.18), sash(8.4, 9.24, 8.85, 10.18), door(0.55, 1.28, 5.58, 7.56, { door: 'half', panes: [3, 3], paint: WHITE }), { u0: 0.55, u1: 1.28, y0: 7.56, y1: 7.83, style: null, deep: 0.03, sill: false }, { u0: 4.04, u1: 4.78, y0: 5.52, y1: 7.83, style: null, deep: 0.05, sill: false }], 11);
  m.flat(f, [[4.04, -0.05, 5.52], [4.78, -0.05, 5.52], [4.78, -0.05, 7.52], [4.04, -0.05, 7.52]], [0, 1, 0], WHITE); m.flat(f, [[0.55, -0.049, 7.56], [1.28, -0.049, 7.56], [1.28, -0.049, 7.83], [0.55, -0.049, 7.83]], [0, 1, 0], BLACK);
  bayAndDoors(m, f); shop(m, f);
  m.box(f, 8.55, 9.35, -2.3, -1.3, 11.0, 12.55, paint(0x8f8672, LAYER.squared), { back: true }); m.box(f, 8.5, 9.4, -2.35, -1.25, 12.55, 12.65, of('concrete', 0x6f7050), { under: true, back: true }); // the stump of a stack behind the parapet, mossy on top
  if (m.level > 1) { for (const u of [2.9, 7.65]) for (let i = 0; i < 4; i++) m.box(f, u, u + 0.26, 0.04, 0.066, 10.88 + i * 0.042, 10.91 + i * 0.042, BRICK, { under: true });
    m.box(f, 9.72, 9.98, 0, 0.2, 10.98, 11.14, BLACK, { under: true }); bentPipe(m, f, [[9.85, 0.09, 11.0], [9.85, 0.09, 9.3]], BLACK, 0.04); m.box(f, 9.66, 9.94, 0.02, 0.26, 9.2, 9.36, gloss(0xc9cccb), { under: true }); bentPipe(m, f, [[9.8, 0.14, 9.22], [9.8, 0.14, 9.04], [10.12, 0.14, 8.86], [10.2, 0.2, 8.7]], gloss(0xc9cccb), 0.045); bentPipe(m, f, [[10.17, 0.7, 8.44], [10.17, 0.14, 8.34], [10.17, 0.11, pave(10)]], BLACK, 0.045); }
}
