// The middle of the Porthmellon estate, St Mary's: the big gabled store with a flat-roofed wing (OpenStreetMap 232838218), the low dark double shed joined to it (..217, its link ..216), the long grey one with square roof lights (..230), the slate-dark one with a cross gable behind it (..227) and the pale store by the road (..226).
// Two more that no shift had: the grey shed at the yard's east corner with a white gable (992580408), and the long teal container by the green shed (992580405, which the map has as two huts with ..404).
// Read from two photographs from the air that look at them from opposite sides, P84 (undated, from the north-east) and P431 (May 2013, from the south-west), with the laser survey; ridges, eaves and clear sheets come out in the same place in both. P332 (1999) shows the road store's white gable and the annex before it.
// As in 2013: the annex is gone from the survey of 2023, and the survey's low additions at both ends of the long shed are not in the photographs, so the one is made and the others are not; nor is the store the survey has since 2013 between the double shed and the white one (992580413, drawn as nothing). The east corner's shed is in P431 and the survey, not in P84, which is older.
// Judged, as no photograph shows them: every door but the one in the flat wing and the annex's two openings; the lower walls behind the bushes; the makes of sheets and boards.
// Left out: the cars, vans and lorries of the day, a white box van and a lorry with a blue curtain among them.
// Each shed has its ridge along u, o out from it; heights are metres over mean sea level. What stands in the yards is at the marks in tools/scenery/own/porthmellonestatemiddle.json.
import { corrugated } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { boardCrate, bulkBag, pallets, smallContainer, trailerBoat } from '../kit/quayside.js';
import { laidWall, openBay, pentBlock, railDoor, sheetShed } from '../kit/walls.js';
import { lightPane, plankDoors } from '../kit/windows.js';
import OWN from './own.gen.js';

const turned = (x, z, deg) => new Frame(x, z, Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)), LAND = new Frame(0, 0, 1, 0), sheet = (hex) => of('sheet', hex), cement = (hex) => of('concrete', hex);
const boards = (...tones) => ({ look: of('boards', tones[0]), boards: { tones, look: of('boards', tones[0]), wide: 0.17, vary: 0.25, from: 2 } }), plate = (hex, ...marks) => ({ look: of('render', hex), ...(marks.length ? { stain: { marks, much: 0.3, cell: 0.14 } } : {}) });
const atEnd = (f, u, way, o0, o1) => { const { g, s } = outward(f, u, way), [a, b] = [s * o0, s * o1].sort((p, q) => p - q); return { g, u0: a, u1: b }; }; // a door on a shed's end wall, o0..o1 in the shed's own o
const STEEL = gloss(0x555b61, 'grey', 140), pane = (a, b, y0, y1) => lightPane(a, b, y0, y1, STEEL), bare = (h) => ({ ...h, style: null, sill: false, deep: 0.1 }), strips = (side, us, half, from, to, look) => us.map((u) => ({ side, u0: u - half, u1: u + half, from, to, look }));
const lay = (look, seed) => (q, g, { u0, u1, rows: [a, b] }) => corrugated(q, g, { u0, u1, o0: a[0], y0: a[1], o1: b[0], y1: b[1] }, look, { pitch: 0.146, deep: 0.04, vary: 0.14, hollow: 0.2, seed });

const marks = (name) => OWN.gardens[`porthmellon middle ${name}`].map(([, x, z, y]) => [x, z, y]), heading = (a, b) => Math.atan2(-(b[1] - a[1]), b[0] - a[0]);

// ---- the big store: u from its grey gable over the yard to the cream one, o out to the north-west, where its flat-roofed wing is
const G = () => turned(885.57, -698.65, 142.43), ASH = plate(0x85828a, 0x76747c, 0x918e95, 0x6d6b73), CREAM = plate(0xd9d6cb, 0xc8c4b8, 0xcfcbbf), OFFWHITE = sheet(0xdfe0e0);
function store(m) {
  const f = G(), foot = 2.6;
  sheetShed(m, f, { u0: -5.9, u1: 6.2, ridge: [2.3, 10.85], front: { o: 6.35, eave: [6.6, 8.35] }, back: { o: -6.05, eave: [-6.35, 7.15] }, foot, sheet: { front: cement(0x86838a), back: cement(0x8c8784) }, lengths: [0.5], over: 0.15, seed: 3,
    lights: [...strips(1, [-3.8, -1.7, 1.05, 3.4, 5.6], 0.42, 0.5, 2.6, sheet(0xb9b9bd)), ...strips(-1, [-4.9, -1.4, 2.0, 5.3], 0.45, 0.15, 2.9, OFFWHITE), ...strips(-1, [-4.2, 0.6, 2.9], 0.45, 4.8, 8.4, OFFWHITE)], caps: [[-6.05, 6.35, cement(0x8d7f6c)]],
    walls: { front: ASH, back: ASH, left: { ...ASH, holes: [pane(-5.9, -4.9, 4.9, 6.0), pane(-4.2, -3.1, 4.9, 6.0), pane(-1.3, 0, 5.2, 6.0), pane(2.9, 5.7, 5.2, 6.3)] }, right: CREAM } });
  const roof = cement(0xb9b7b0); pentBlock(m, f, { u0: -5.8, u1: 4.1, high: [6.35, 8.25], low: [11.4, 8.12], foot, walls: { front: ASH, left: { ...ASH, holes: [pane(8.0, 9.6, 5.0, 6.1)] }, right: { ...CREAM, holes: [bare({ u0: 7.0, u1: 7.85, y0: 3.75, y1: 5.9 })] } }, over: [0.1, 0.1, 0, 0.12], lay: lay(roof, 8), cover: roof, verge: of('boards', 0x8a867c), seed: 6 });
  if (m.level > 0.5) { const d = atEnd(f, 4.1, 1, 7.0, 7.85); plankDoors(m, d.g, { ...d, y0: 3.75, y1: 5.9, o: -0.06, wide: 0.14, tones: [0x4b4a4e, 0x434247, 0x525156], seed: 3 }); }
  const d = atEnd(f, 6.2, 1, 0.3, 4.3); railDoor(m, d.g, { u0: d.u0, u1: d.u1, y0: 3.75, y1: 7.0, look: sheet(0xc2beb2), trim: sheet(0xaca89c), way: 0, seed: 5 });
}

// ---- the low dark one: two roofs side by side with a valley between; the outer one runs on north-west to the big store's wall. u runs south-east, o to the south-west
const D = () => turned(893.5, -688, 50.2), DARK = cement(0x68646c), DARKER = cement(0x646069), GREYED = plate(0x8b8a95, 0x7c7b86, 0x9796a0, 0x72717a), SOUTHERLY = plate(0x8f8b90, 0x807c81, 0x9b979b);
function double(m) {
  const f = D(), foot = 2.7, shed = { foot, lengths: [0.52], waves: { vary: 0.12 }, over: 0.15, sheet: { front: DARK, back: DARKER } };
  sheetShed(m, f, { ...shed, u0: -3.1, u1: 9.2, ridge: [-3.3, 8.95], front: { o: 0.3, eave: [0.6, 6.0] }, back: { o: -6.05, eave: [-6.3, 7.0] }, lights: [{ side: -1, u0: 5.2, u1: 5.8, from: 0.5, to: 1.2, look: sheet(0xc9d3d3) }, { side: 1, u0: 5.75, u1: 6.65, from: 3.0, to: 3.8, look: sheet(0x9b97a0) }], seed: 7,
    walls: { left: GREYED, right: { ...GREYED, holes: m.level > 0.5 ? [bare({ u0: -4.9, u1: -1.9, y0: 3.15, y1: 5.9 })] : [] } } });
  // its side to the lane, one stretch paler than the rest
  const K = f.back(0, 0), top = 6.98; for (const [i, [a, b, w]] of [[-9.2, -3, GREYED], [-3, 0, plate(0xa6a5b0, 0x9796a2, 0xb0afb9)], [0, 3.1, GREYED]].entries()) laidWall(m, K, { u0: a, u1: b, o: 6.05, y0: foot, top: [[a, top], [b, top]] }, { ...w, holes: i === 0 ? [pane(-8.2, -6.9, 4.7, 5.7), pane(-5.6, -4.3, 4.7, 5.7)] : [] }, -1, 11 + i);
  sheetShed(m, f, { ...shed, u0: -7.0, u1: 9.2, ridge: [3.3, 7.3], front: { o: 5.65, eave: [5.9, 6.2] }, back: { o: 0.8, eave: [0.55, 6.05] }, seed: 19, walls: { back: GREYED, left: SOUTHERLY, right: SOUTHERLY, front: { ...SOUTHERLY, holes: [pane(1.2, 2.5, 4.4, 5.4), pane(6.2, 7.5, 4.4, 5.4)] } } });
  const d = atEnd(f, 9.2, 1, -4.9, -1.9); openBay(m, d.g, { u0: d.u0, u1: d.u1, y0: 3.15, y1: 5.9, o: -0.1 });
  const e = atEnd(f, 9.2, 1, 2.2, 4.6); railDoor(m, e.g, { u0: e.u0, u1: e.u1, y0: 3.15, y1: 5.7, look: sheet(0x77757c), trim: sheet(0x66646b), way: 0, seed: 6 });
}

// ---- the long one: u runs north-west from the lane, o to the north-east; its south-west slope pale above and darker below, a double row of square clear sheets in it, a single row in the other
const L = () => turned(896.55, -711.78, -130.07), CLEAR = sheet(0xe9ebec), LU = [-10.45, -6.3, -1.1, 2.95], STONY = plate(0x8d8a86, 0x7d7a76, 0x999691), DIMMED = plate(0x716e73, 0x65626a, 0x7b787d);
function long(m) {
  const f = L(), sides = [-3.9, -0.6], DOOR = { y0: 2.95, y1: 5.6 };
  sheetShed(m, f, { u0: -12.8, u1: 6.3, ridge: [3.3, 8.25], front: { o: 7.3, eave: [7.6, 7.0] }, back: { o: -7.3, eave: [-7.6, 5.35] }, foot: 2.4, sheet: { front: cement(0x858585), back: [cement(0xa3a29f), cement(0x7e7b84)] }, lengths: [0.43], over: 0.17, seed: 31,
    lights: [...strips(1, LU, 0.6, 1.6, 3.2, CLEAR), ...strips(-1, LU, 0.6, 1.9, 3.2, CLEAR).map((l, i) => (i === 2 ? { ...l, look: sheet(0x6f6d72) } : l)), ...strips(-1, LU, 0.6, 6.1, 7.5, CLEAR)],
    walls: { front: DIMMED, back: { ...STONY, holes: [pane(2.0, 3.6, 3.9, 4.7), ...(m.level > 0.5 ? [bare({ u0: sides[0], u1: sides[1], y0: DOOR.y0, y1: 5.0 })] : [])] }, left: STONY, right: STONY } });
  const K = f.back(0, 0); railDoor(m, K, { u0: 0.6, u1: 3.9, y0: 2.9, y1: 5.05, o: 7.3, look: sheet(0x777a7c), trim: sheet(0x63666a), way: 1, seed: 8 });
  for (const [u, way, a, b] of [[-12.8, -1, 0.9, 5.3], [6.3, 1, -4.6, -0.8]]) { const d = atEnd(f, u, way, a, b); railDoor(m, d.g, { u0: d.u0, u1: d.u1, ...DOOR, look: sheet(0x6d7174), trim: sheet(0x5b5f62), way: 0, seed: 9 + way }); }
}

// ---- the slate-dark one behind it: a cream side to the south-west, boards gone dark to the north-east, and a cross gable out to the yard. u north-west, o north-east; X is the gable's own frame, u out along the other's o
const B = () => turned(912.83, -720.66, 233.36), X = () => { const [x, , z] = B().at(3.4, 0, 0); return turned(x, z, 323.36); }, INK = cement(0x565862), INK2 = cement(0x5f6069), CAP = cement(0x8296ad), TARRED = boards(0x4b473e, 0x48443b, 0x4f4b41, 0x454138), LIMEWASH = plate(0xe2dfcf, 0xd2cebd, 0xd9d5c5), FAINT = sheet(0x7d8088);
function slate(m) {
  const f = B(), foot = 2.7, W = { lengths: [0.5], waves: { vary: 0.12 }, over: 0.15, foot, ridgeLook: CAP };
  sheetShed(m, f, { ...W, u0: -7.4, u1: 7.0, ridge: [-1.6, 8.45], front: { o: 2.2, eave: [2.4, 7.4] }, back: { o: -6.0, eave: [-6.2, 7.4] }, sheet: { front: INK, back: INK2 }, lights: strips(1, [-5.9, -3.9, -1.7], 0.45, 1.5, 2.8, FAINT), seed: 41, walls: { front: TARRED, back: { ...LIMEWASH, holes: [pane(-4.6, -3.2, 5.2, 6.1), pane(3.0, 4.4, 5.2, 6.1)] }, left: TARRED, right: TARRED } });
  const g = X(), BRIGHT = sheet(0xdfe0e4), PINK = sheet(0xc7aa9c); // here o is minus the other's u, from its ridge at 3.4
  sheetShed(m, g, { ...W, u0: -1.3, u1: 6.6, ridge: [0, 8.45], front: { o: 3.45, eave: [3.7, 7.5] }, back: { o: -3.5, eave: [-3.85, 7.5] }, over: 0.14, sheet: { front: INK2, back: INK }, lights: [...strips(-1, [0.05, 1.2, 2.4, 4.5], 0.28, 1.6, 2.9, BRIGHT), ...strips(1, [3.1, 4.5], 0.3, 1.5, 2.8, PINK)], seed: 47, walls: { front: TARRED, back: TARRED, right: TARRED } });
  m.box(f, -4.7, -1.6, 2.2, 2.27, 6.65, 6.95, of('render', 0xa4a8a6), { under: true }); // a pale board under the eave
  const d = atEnd(g, 6.6, 1, -1.7, 1.7); railDoor(m, d.g, { u0: d.u0, u1: d.u1, y0: 3.2, y1: 6.2, look: of('sheet', 0x57534a), trim: of('sheet', 0x464239), way: 0, seed: 12 });
  if (m.level > 0.5) plankDoors(m, f, { u0: -3.5, u1: -2.5, y0: 3.15, y1: 5.2, o: 2.22, wide: 0.14, tones: [0x3a3731, 0x34312b, 0x413d36], seed: 5 });
}

// ---- the store by the road: pale blue-grey to the yard, white to the road with a low annex before it; u runs south-west, o to the north-west
const R = () => turned(898.19, -737.16, 139.93), DUNG = cement(0x6d6a6d), DUNG2 = cement(0x716d6e), PALEBLUE = plate(0xa9b9c6, 0x9babb8, 0xb3c1cc), WHITE = plate(0xe4e3dc, 0xd3d1c8, 0xdcdad1);
function road(m) {
  const f = R(), foot = 2.8;
  sheetShed(m, f, { u0: -5.9, u1: 6.2, ridge: [0.1, 8.45], front: { o: 4.05, eave: [4.3, 6.55] }, back: { o: -3.95, eave: [-4.2, 6.7] }, foot, sheet: { front: DUNG, back: DUNG2 }, lengths: [0.5], ridgeLook: cement(0x7d6350), over: 0.14, seed: 53, walls: { front: WHITE, back: WHITE, left: { ...PALEBLUE, holes: [pane(-0.4, 0.4, 4.3, 5.3)] }, right: WHITE } });
  const OLIVE = cement(0x8d8b78), g = f.across(0, 0, 1), s = Math.sign(g.at(1, 0, 0)[0] * f.n[0] + g.at(1, 0, 0)[2] * f.n[1] - (g.at(0, 0, 0)[0] * f.n[0] + g.at(0, 0, 0)[2] * f.n[1])), H = (a, b) => { const [p, q] = [s * a, s * b].sort((x, y) => x - y); return bare({ u0: p, u1: q, y0: 3.3, y1: 5.05 }); }, [p, q] = [s * -4.3, s * 3.9].sort((x, y) => x - y), openings = [H(1.0, 2.4), H(-2.6, -1.3)];
  pentBlock(m, g, { u0: p, u1: q, high: [6.2, 6.1], low: [9.4, 5.45], foot, walls: { front: { ...WHITE, holes: m.level > 0.5 ? openings : [] }, left: WHITE, right: WHITE }, over: [0.1, 0.1, 0, 0.14], lay: lay(OLIVE, 4), cover: OLIVE, verge: of('boards', 0x6b675c), seed: 3 });
  for (const h of openings) openBay(m, g, { ...h, o: 9.3 });
}

// ---- the shed at the east corner: a white gable to the yard, four clear strips in the slope towards the white shed; u runs north-east from that gable, o to the south-east
const E = () => turned(957.04, -705.78, 321.34), EAST = [-5.5, -1.0, 3.6, 7.9];
function east(m) {
  const f = E(), SLAB = cement(0x8d9290), SIDE = plate(0xa9a9a6, 0x9b9b98, 0xb3b3b0);
  sheetShed(m, f, { u0: -7.4, u1: 10.72, ridge: [0, 9.71], front: { o: 4.7, eave: [4.95, 8.72] }, back: { o: -4.4, eave: [-4.65, 8.81] }, foot: 2.9, sheet: { front: cement(0x848988), back: SLAB }, lengths: [0.55], lights: [...strips(-1, EAST, 0.45, 0.35, 2.9, sheet(0xd5d9d9)), ...strips(1, EAST, 0.45, 0.35, 2.9, sheet(0x9a9fa1))], over: 0.15, seed: 61, walls: { front: SIDE, back: SIDE, left: WHITE, right: SIDE } });
  if (m.level < 2) for (const [o, y, way] of [[4.95, 8.72, 1], [-4.65, 8.81, -1]]) m.flat(f, [[-7.55, o, y - 0.14], [10.87, o, y - 0.14], [10.87, o, y + 0.04], [-7.55, o, y + 0.04]], [0, way, 0], { ...SLAB, whole: true }); // so flat a roof shows its thin edge from afar, or one sees in under it
  const d = atEnd(f, -7.4, -1, -2.1, 2.1); railDoor(m, d.g, { u0: d.u0, u1: d.u1, y0: 3.35, y1: 7.0, look: sheet(0xd3d4d0), trim: sheet(0xb9bab6), way: 0, seed: 14 });
}

// ---- the container: steel, painted teal, its doors towards the lane
function container(m) {
  const [a, b] = marks('container'); smallContainer(m, LAND, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.min(a[2], b[2]), { long: Math.hypot(b[0] - a[0], b[1] - a[1]), wide: 2.3, high: 2.4, turn: heading(b, a), look: gloss(0x4c7679, 'grey', 160), roof: cement(0x6f9697) });
}

// ---- what stands about, from both photographs: [x, z, height of the ground] at the marks
const LINEN = of('render', 0xe6e8ea);
const lump = (m, [x, z, y], [l, w, h], turn, look) => m.box(new Frame(x, z, Math.cos(turn), -Math.sin(turn)), -l / 2, l / 2, -w / 2, w / 2, y - 0.1, y + h, look, { back: true }); // from afar, all of it as plain boxes
// The builders' yard beyond the long shed: white bulk bags standing in twos and threes, pallets, crates.
function builders(m) {
  marks('bags').forEach(([x, z, y], i) => { for (let k = 0; k < 2 + (i % 2); k++) { const a = i * 1.3 + k * 2.2, p = [x + 0.72 * Math.cos(a), z + 0.72 * Math.sin(a), y]; if (m.level < 1) lump(m, p, [0.95, 0.95, 0.95], i, LINEN); else bulkBag(m, LAND, ...p, { turn: i * 0.4 + k * 0.15, seed: 3 + i * 4 + k }); } });
  marks('pallets').forEach((p, i) => { if (m.level < 1) lump(m, p, [1.2, 1.0, 1.1], i * 0.5, of('boards', 0x8b8276)); else pallets(m, LAND, ...p, { high: [8, 5, 10, 6, 7, 9][i % 6], turn: i * 0.5, paints: [0x8b8276, 0x7d7468, 0xa39a8e], seed: 4 + i }); });
  marks('crates').forEach((p, i) => { if (m.level < 1) lump(m, p, [1.6, 1.1, 0.7], i * 0.8, of('boards', 0xa08a66)); else boardCrate(m, LAND, ...p, { turn: i * 0.8, h: 0.7, seed: 6 + i }); });
}
// Beside the double shed: timber and sheets along the lane side, pale things and a pinkish stack on the other.
function timber(m) {
  marks('timber').forEach((p, i) => lump(m, p, [[3.0, 0.9, 0.55], [2.4, 1.1, 0.8], [2.8, 0.8, 0.45], [1.5, 1.2, 1.0], [1.6, 1.1, 0.9], [3.6, 0.5, 0.35]][i], [-0.88, -0.8, -0.95, -0.7, -0.9, -0.92][i], of('boards', [0xa39a8c, 0x8f867a, 0xbab3a8, 0xb8948a, 0xdad8d4, 0xcfccc6][i])));
}
// Boats laid up, with their sheets: on the lawn behind the slate-dark shed, beside it, and the crowd by the grey shed near the road.
const BOATS = [ // beam, hull, sheet
  [1.7, [0x2f3338, 0x2f3338, 0xe6e6e0, 0xe6e6e0], null], [1.9, [0xe2e4e6, 0xe2e4e6, 0xb8674a, 0xb8674a], 0xb5644a], [2.0, [0x8aa8c0, 0x8aa8c0, 0xe9ecee, 0xe9ecee], 0xdbe6ee], [1.9, [0xe6e6e0, 0x9a5050, 0x9a5050, 0xe6e6e0], 0xa86d6c], [1.9, [0xe6e6e0, 0xe6e6e0, 0x5b8c8b, 0x5b8c8b], 0x6c9a98],
  [1.8, [0xe6e6e0, 0xe6e6e0, 0x5b8c8b, 0xe6e6e0], 0x93b0ac], [1.9, [0xeceef0, 0xeceef0, 0xeceef0, 0xeceef0], 0xeceef0], [1.8, [0x2c3340, 0x2c3340, 0x2c3340, 0xd9dbdc], 0x3a4250], [2.6, [0xeceef0, 0xeceef0, 0x2b3550, 0xeceef0], 0xe9ebed],
];
function boats(m) {
  const P = marks('boats'); BOATS.forEach(([beam, hull, cover], i) => {
    const [a, b] = [P[2 * i], P[2 * i + 1]], big = beam > 2.4;
    if (m.level < 1) { const q = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = heading(a, b); lump(m, q, [l * 0.7, beam * 0.7, 0.5], t, of('render', 0x3b3c3c)); lump(m, [q[0], q[1], q[2] + 0.55], [l * 0.9, beam * 0.9, big ? 1.4 : 0.9], t, of('render', cover ?? hull[3])); return; }
    trailerBoat(m, a, b, { beam, high: big ? 1.25 : 0.85, keel: big ? 0.6 : 0.45, hull, cover: cover === null ? null : { look: of('render', cover), drop: 0.3 }, seed: 5 + i });
  });
}

export const PORTHMELLON_ESTATE_MIDDLE = { 232838218: built(store), 232838217: built(double, timber), 232838216: built(() => {}), 232838230: built(long, builders), 232838227: built(slate), 232838226: built(road, boats), 992580408: built(east), 992580405: built(container), 992580404: built(() => {}), 992580413: built(() => {}) };
