// The yard behind the Harbourside on St Mary's Quay: the long granite store with its roof hipped at both ends, the low slated link and the pair of gabled sheds joined to it, the shed of rusty iron across the yard, and the two fuel tanks between them.
// Roofs are fitted to the laser survey (2 cm); walls, doors and colours are read from P1118 (from the sea), P209 and P931 (from Town Beach's side), P109 (the iron shed's gable) and P83 and P92 (from the air), all with cameras solved on the surveyed roofs.
// Judged: the walls no photo shows near to, among them the iron shed's long sides, its doors, and the store's yard wall below the quay wall's top. Heights are metres above mean sea level.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { gloss, hexes, of } from '../kit/basics.js';
import { fuelTank } from '../kit/quayside.js';
import { hippedRoof, hippedSheets, slateLichen } from '../kit/roofs.js';
import { downpipe } from '../kit/fittings.js';
import { gabledBlock, laidWall, openBay, railDoor, sheetGable, valleyBlock } from '../kit/walls.js';

const YARD = 4.15;
// A: along the store's wall to the sea, from its east corner, o out to the sea. C: along the sheds in the same way. B: along the iron shed's far side, from its west end, o out to Town Beach.
const turned = (a, b, o, by) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], c = Math.cos(by), k = Math.sin(by); return new Frame(a[0] - t[1] * o, a[1] + t[0] * o, t[0] * c - t[1] * k, t[1] * c + t[0] * k); };
const A = turned([175.7, -903.7], [163.0, -898.4], 0, -0.034), C = turned([188.0, -907.0], [176.3, -902.2], 0, -0.032), B = turned([159.0, -870.3], [175.4, -866.7], 0, 0.004);

const GRANITE = { block: of('concrete', 0x9a9080), worn: { tones: hexes([0x7d7266, 0x746a5f, 0x857a6c, 0x6d645b, 0x8c8071, 0x7a6c5c, 0x807569]), mortar: of('concrete', 0x7f7567), far: of('coursed', 0x7c7266), high: [0.24, 0.46], long: [0.4, 1.3], slips: 0.3, joint: 0.014, out: 0.01, pale: 0.2, cell: 0.3, fit: true } };
const LINK = { block: of('concrete', 0xb0a490), worn: { ...GRANITE.worn, tones: hexes([0x93866f, 0x897c67, 0x9e907a, 0x807461, 0xa39580, 0x8d7f69]), far: of('coursed', 0x92856f), mortar: of('concrete', 0x95886f) } };
const BROWN = { slate: [0x655d54, 0x6c635a, 0x5d554d, 0x736a5f], growth: [0x7f7056, 0x796b55, 0x877860], wide: 0.34, gauge: 0.24, grown: lichen({ ridge: 0.35, all: 0.14, seed: 4 }) };
const PALE = { slate: [0x8c9193, 0x969b9c, 0x80868a, 0xa0a4a3], growth: [0xa9aa9c, 0xb3b3a4], wide: 0.3, gauge: 0.22, vary: 0.2, grown: lichen({ ridge: 0.2, all: 0.1, seed: 7 }) }, PALE_FAR = of('slate', 0x8d9293);
const CEMENT = of('concrete', 0xb5afa2), WOOD = of('boards', 0x5d5248), DOOR = gloss(0x3b4a55, 'blue'), TAN = of('boards', 0xa98a5e), RED = of('boards', 0x8a3426), PAINT = gloss(0xe2e1da), DARK = of('render', 0x26282a), LAMP = gloss(0xe6e6e0);
const light = (u0, u1, y0, y1, split = [], more) => ({ u0, u1, y0, y1, style: { split, vent: split.length ? [0.5, 0.5] : [0.5] }, make: 'casement', frame: 0.06, deep: 0.14, ...more });
// What lies over and under an opening in the granite: a long stone each.
const stones = (holes) => holes.map((h) => [h.u0 - 0.18, h.u1 + 0.18, h.y1 + 0.01, h.y1 + 0.24]);

function longStore(m) {
  const E = -0.05, W = 12.05, N = -0.15, S = -5.35, EAVE = 9.1, TOP = 10.8, flat = (a, b) => [[a, EAVE - 0.06], [b, EAVE - 0.06]];
  const sea = [light(1.8, 3.3, 7.6, 8.45, [0.5])], yard = [light(3.3, 4.0, 7.55, 8.65), { u0: 7.3, u1: 8.25, y0: YARD, y1: 6.25, style: null, deep: 0.2 }, light(7.35, 8.2, 7.35, 8.2)];
  laidWall(m, A, { u0: E, u1: W, o: N, y0: 3.9, top: flat(E, W) }, { ...GRANITE, holes: sea, blocks: stones(sea) }, 1, 3);
  laidWall(m, A.back(0, 0), { u0: -W, u1: -E, o: -S, y0: 3.9, top: flat(-W, -E) }, { ...GRANITE, holes: yard, blocks: stones(yard) }, -1, 5);
  laidWall(m, A.across(E, 0, -1), { u0: S, u1: N, y0: 3.9, top: flat(S, N) }, GRANITE, 1, 7); laidWall(m, A.across(W, 0, 1), { u0: -N, u1: -S, y0: 3.9, top: flat(-N, -S) }, GRANITE, 1, 9);
  hippedRoof(m, A, { u0: E, u1: W, o0: N, o1: S, R: [[2.66, -2.757], [9.48, -2.757]], top: TOP, eave: EAVE, over: 0.2, ...BROWN, hips: CEMENT, fascia: WOOD, bed: of('slate', 0x4a443d), seed: 11 });
  const R = A.back(0, 0); if (m.level > 0.5) m.box(R, -8.25, -7.3, 5.1, 5.16, YARD, 6.25, PAINT, { under: true });
  if (m.level < 2) return;
  slateLichen(m, A, { u0: 3.1, u1: 9.2, top: [-2.9, TOP - 0.1], foot: [S - 0.15, EAVE - 0.1], many: 14, tones: [0xa99f8a, 0xb5ab96, 0x9c8f72], seed: 5 });
  m.box(A, 2.0, 2.2, -4.0, -3.8, 9.95, 10.27, LAMP, { back: true }); // the small white thing on the east hip (P209, P931)
  m.box(R, -0.8, -0.62, 5.35, 5.5, 7.85, 8.02, LAMP, { under: true }); downpipe(m, R, -11.8, -S, YARD, EAVE - 0.1, WOOD); downpipe(m, A, 11.8, N, 5.6, EAVE - 0.1, WOOD);
}

// The lean-to on the store's west end: a slope that falls away from it, and a lower flat part towards the yard.
function westEnd(m) {
  const a = 12.05, b = 15.5, o = -0.2, mid = -3.5, back = -5.3, hi = 8.75, lo = 8.15, line = [[a, hi - 0.08], [b, lo - 0.08]], flip = (l) => l.map(([u, y]) => [-u, y]).reverse(), R = A.back(0, 0), LID = of('concrete', 0x7d7a72);
  laidWall(m, A, { u0: a, u1: b, o, y0: 4.5, top: line }, GRANITE, 1, 21); laidWall(m, R, { u0: -b, u1: -a, o: -mid, y0: 4.5, top: flip(line) }, GRANITE, 1, 23); laidWall(m, A.across(b, 0, 1), { u0: -o, u1: -mid, y0: 4.5, top: [[-o, lo - 0.08], [-mid, lo - 0.08]] }, GRANITE, 1, 25);
  m.flat(A, [[a, o + 0.12, hi], [b + 0.12, o + 0.12, lo - 0.02], [b + 0.12, mid - 0.12, lo - 0.02], [a, mid - 0.12, hi]], [1, 0, 5], LID); const rim = (u0, u1, o0, o1) => m.box(A, u0, u1, o0, o1, lo - 0.18, lo - 0.02, { ...WOOD, whole: true }, { under: true, back: true }); rim(b, b + 0.12, mid - 0.12, o + 0.12);
  for (const [g, s] of [[A, 1], [R, -1]]) { const q = s > 0 ? o + 0.12 : -mid + 0.12; m.flat(g, [[s * a, q, hi - 0.16], [s * (b + 0.12), q, lo - 0.18], [s * (b + 0.12), q, lo - 0.02], [s * a, q, hi]], [0, 1, 0], { ...WOOD, whole: true }); }
  m.box(A, a, 14.5, back, mid, 4.5, 7.0, GRANITE.worn.far, { back: true }); m.box(A, a, 14.6, back - 0.1, mid, 7.0, 7.12, { ...LID, whole: true }, { back: true, under: true });
  if (m.level > 1) for (const u of [12.6, 14.2]) { m.box(A, u - 0.09, u + 0.09, o, o + 0.16, 7.62, 7.8, LAMP, { under: true }); } // two round lights to the sea
}

// The link and the two gabled sheds, whose open bay faces the yard under the second ridge.
function sheds(m) {
  const roof = { foot: 3.9, spout: null, fascia: WOOD, cover: PALE_FAR, slates: PALE, crest: CEMENT, over: [0.1, 0.14] };
  gabledBlock(m, C, { ...roof, slates: { ...BROWN, slate: [0x66625c, 0x6f6a63, 0x5c5954] }, cover: of('slate', 0x66625c), u0: 7.5, u1: 13.0, over: [0, 0], ridge: [-2.0, 7.9], front: { o: 0.05, eave: [0.25, 7.0] }, back: { o: -5.2, eave: [-5.4, 6.85] }, seed: 31, walls: { front: GRANITE, back: GRANITE, right: GRANITE } });
  // G: u inland from the sea wall, o west along C's u
  const G = C.across(0, 0, 1), bay = { u0: 4.6, u1: 7.3, y0: YARD, y1: 7.25 }, red = { u0: 1.4, u1: 2.3, y0: YARD, y1: 6.15, style: null, deep: 0.16 }, tan = { u0: 2.3, u1: 3.4, y0: YARD, y1: 6.25, style: null, deep: 0.16 };
  valleyBlock(m, G, { ...roof, u0: -0.15, u1: 5.5, ridges: [[5.69, 8.62], [1.26, 8.62]], valley: [3.48, 7.2], front: { o: 7.72, eave: [7.85, 7.22] }, back: { o: -0.72, eave: [-0.92, 7.2] }, seed: 41, walls: {
    front: GRANITE, back: { ...LINK, holes: [tan], blocks: stones([tan]) }, left: GRANITE, right: { ...LINK, holes: [red, { ...bay, style: null }], blocks: stones([red]) },
  } });
  // G.across(5.5) looks inland to the yard: its u runs with G's o turned round
  const Y = G.across(5.5, 0, 1), y = (h) => ({ ...h, u0: -h.u1, u1: -h.u0 }); openBay(m, Y, { ...y(bay), deep: 3.6 });
  m.box(Y, -bay.u1 - 0.1, -bay.u0 + 0.1, -0.1, 0.07, bay.y1 - 0.02, bay.y1 + 0.26, { ...WOOD, whole: true }, { under: true }); // the beam over the bay
  m.box(Y, -red.u1, -red.u0, -0.16, -0.1, red.y0, red.y1, RED); m.box(G.back(0, 0), -tan.u1, -tan.u0, 0.56, 0.62, tan.y0, tan.y1, TAN, { back: true });
  if (m.level > 2) { for (let u = -red.u1 + 0.15; u < -red.u0; u += 0.15) m.box(Y, u, u + 0.008, -0.1, -0.096, red.y0, red.y1, DARK); for (let u = -tan.u1 + 0.16; u < -tan.u0; u += 0.16) m.box(G.back(0, 0), u, u + 0.008, 0.62, 0.624, tan.y0, tan.y1, DARK); }
  if (m.level > 1) m.box(Y, -4.52, -4.42, -3.5, 0.02, YARD, 7.3, WOOD);
}

const RUST = [0x7e6656, 0x8a6f5b, 0x735c4e, 0x957c68, 0x6b5548, 0x867163], IRON_RED = of('sheet', 0x8f4a31), BOARD = gloss(0xe9eae6);
function ironShed(m) {
  const a = 0.6, b = 16.9, N = -9.05, S = -0.95, TOP = 8.9, EAVE = 7.28, mid = -5.1, fine = m.level > 1;
  hippedSheets(m, B, { u0: a, u1: b, o0: S, o1: N, R: [[4.9, mid], [b, mid]], top: TOP, eave: EAVE, over: 0.16, tones: RUST, rows: 3, patches: { back: { '0,7': 0xb0a596, '0,8': 0xa79c8d, '1,8': 0x9c8f80, '0,6': 0xa39482 } }, sides: ['front', 'back', 'left'], hips: of('sheet', 0x8a7464), seed: 51 });
  const E = B.across(b, 0, 1), door = { u0: 2.6, u1: 7.4, y0: YARD, y1: 7.25 }, wall = (g, u0, u1, o, top, look, seed) => sheetGable(m, g, { o, y0: 3.9, top }, look, { seed });
  const head = (u) => TOP - 0.06 - ((TOP - EAVE) * Math.abs(u + mid)) / (-mid + S);
  wall(E, 0, 0, 0, [[-S, head(-S)], [-mid, TOP - 0.06], [-N, head(-N)]], IRON_RED, 3); // rust-red, as P109 has it
  const long = of('sheet', 0x7d6250); wall(B, 0, 0, S, [[a, EAVE - 0.05], [b, EAVE - 0.05]], long, 5); wall(B.back(0, 0), 0, 0, -N, [[-b, EAVE - 0.05], [-a, EAVE - 0.05]], long, 7); wall(B.across(a, 0, -1), 0, 0, 0, [[N, EAVE - 0.05], [S, EAVE - 0.05]], long, 9);
  railDoor(m, E, { ...door, o: 0.06, leaves: 2, way: 0, look: of('sheet', 0x3f5257), trim: of('sheet', 0x35454a), seed: 4 });
  m.box(E, 4.05, 5.6, 0.06, 0.12, 7.72, 8.5, { ...BOARD, whole: true }, { under: true });
  if (fine) { m.box(E, 4.0, 5.65, 0.05, 0.1, 7.67, 8.55, of('boards', 0x6a5a4c), { under: true }); for (const [u, v, y, h] of [[4.3, 5.35, 8.25, 0.09], [4.25, 5.4, 8.05, 0.05], [4.35, 5.3, 7.92, 0.05]]) m.box(E, u, v, 0.12, 0.124, y, y + h, of('render', 0x8f9697)); } // a notice whose words can't be read
  for (const [p, q] of [[-S + 0.14, -mid], [-mid, -N + 0.14]]) { const h = (u) => TOP + 0.05 - ((TOP - EAVE) * Math.abs(u + mid)) / (-mid + S); m.flat(E, [[p, 0.1, h(p)], [q, 0.1, h(q)], [q, 0.1, h(q) - 0.12], [p, 0.1, h(p) - 0.12]], [0, 1, 0], of('sheet', 0x4c3c34)); m.flat(E, [[p, 0.1, h(p)], [q, 0.1, h(q)], [q, -0.3, h(q)], [p, -0.3, h(p)]], [0, 0, 1], of('sheet', 0x8a7464)); }
}

// The two tanks lie side by side, turned as the map has them; their tops are the survey's.
const tank = (from, to, o, r) => (mesh, level, b, Maker) => { const m = new Maker(mesh, level), f = new Frame(from[0], from[1], to[0] - from[0], to[1] - from[1]), l = Math.hypot(to[0] - from[0], to[1] - from[1]); fuelTank(m, f, { u0: 0.05, u1: l - 0.05, o, y: YARD - 0.05, r, up: 7.35 - YARD + 0.05 - 2 * r, hatch: l * 0.42, ladder: o < 0 ? 0 : 1 }); };

export const QUAY_STORES = {
  232706987: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); longStore(m); westEnd(m); sheds(m); },
  232706988: (mesh, level, b, Maker) => ironShed(new Maker(mesh, level)),
  991175115: () => {}, // a small hut on the map by the sheds' east wall: the survey has bare yard there
  991175108: tank([166.1, -887.65], [164.4, -879.65], 0, 1.1),
  991175109: tank([169.05, -887.15], [167.35, -879.25], 0, 1.15),
};
