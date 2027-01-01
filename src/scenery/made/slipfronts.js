// The fronts of the four rendered houses above the Flying Boat slip at New Grimsby, Tresco (Flora and Sophie, cream; Gem and Sunbeam, orange), and the terraces before them. slipterrace.js has the houses themselves.
// Measured from P1247 (Gem and Sunbeam), P1310 (Sunbeam) and P1308 (Sophie), solved together with the laser survey. The four are one design, each about 6.7 m from the last: u runs from a house's own north edge, o out from the line its front was mapped on, 0.2 m before the wall.
// Judged: all of Flora but its windows and balcony (no photo looks at it from near by; P1563 shows it from far off, like the others), where each plant stands in its bed, the terraces' edges under the plants, the far side of the wall at Flora's north.
import { Frame, lin } from '../parts.js';
import { gloss, of, stretch, xz } from '../kit/basics.js';
import { laidFlank, laidWall, uprightBoards } from '../kit/walls.js';
import { boardedBalcony } from '../kit/porches.js';
import { beddedWall, boulderLine, timberSlabSteps, wallCore } from '../kit/yardwalls.js';
import { brickYard, greatBoulder } from '../kit/ground.js';
import { cantedParasol, coveredGrill, fireBowl, slattedChair, slattedRoundTable, slungChair, tiedParasol } from '../kit/furniture.js';
import { ovalLamp } from '../kit/fittings.js';
import { set } from '../kit/planting.js';
import { fitted } from '../hewn.js';

const BLUE = gloss(0xa3c1cd), NAVY = gloss(0x2a303c), BLACK = gloss(0x232427), SOIL = of('concrete', 0x4d4234), STEEL = gloss(0xb9bcbd, 'grey');
const OCHRE = { look: of('render', 0xbf8c5a), stain: { marks: [0x946539, 0xab7847, 0xcc9f6f], much: 0.6, cell: 0.07, dash: 0.012 } }, PEBBLED = { look: of('render', 0xc6b9a8), stain: { marks: [0xa39687, 0xb3a594, 0xd2c7b7], much: 0.5, cell: 0.065, dash: 0.011 } };
const TAN = [0xb0977c, 0x957a62, 0xc2ab93, 0x846a54, 0xac8a67, 0xbbaa97, 0x92806f], RUBBLE = of('rubble', 0xa68f75), MORTAR = of('concrete', 0x74644f);
const stones = (size) => ({ look: RUBBLE, hewn: { tones: TAN.map(lin), mortar: MORTAR, lay: fitted, size, joint: 0.034, pale: 0.14, out: 0.05, cell: 0.058 } }), WALLING = stones([0.38, 0.25]), PIER = stones([0.31, 0.135]), RISER = stones([0.38, 0.2]);
const BOULDERS = [0x8f7c69, 0x7f6e5d, 0x9c8a76, 0x746555].map((h) => of('concrete', h));
const SLEEPERS = [0x92795f, 0x856c54, 0x9b836a, 0x7b634c, 0x8c7159, 0x9f8a73].map((h) => of('concrete', h)), BETWEEN = of('concrete', 0x54453a), FLOOR = 5.545, LAWN = 5.14;
const pane = (u0, u1, y0, y1, split, grid, more) => ({ u0, u1, y0, y1, style: { split, grid }, make: 'casement', paint: BLUE, deep: 0.1, sill: false, ajar: false, ...more }), glazed = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'door', leaf: 'glazed', leaves: 2, paint: BLUE, frame: BLUE, sill: false, deep: 0.09, step: false, metal: STEEL });
const moved = (f, u) => new Frame(...xz(f, u, 0), ...f.t);

// One front. at: where its u begins; s0, s1: the house's two ends, eave, foot: heights, up: how much higher than Gem it stands.
export function slipFront(m, F, at, { s0, s1, foot, eave, cream, pipe, up = 0, lamp = [] }) {
  const f = moved(F, at), R = cream ? PEBBLED : OCHRE, fine = m.level > 1, y = (v) => v + up, TOP = m.level < 1 ? eave : y(10.285);
  // from afar the strip over the upper windows is too narrow to be drawn, so they reach the eave
  const w = [pane(4.45, 5.345, y(8.985), TOP, [0.5], [1, 2]), pane(4.46, 5.83, y(6.335), y(7.625), [1 / 3, 2 / 3], [1, 2])], front = new Frame(...xz(f, 0, -0.2), ...f.t);
  laidWall(m, front, { u0: s0 - at, u1: s1 - at, y0: foot, top: [[s0 - at, eave], [s1 - at, eave]] }, { ...R, holes: [glazed(1.05, 2.81, y(8.25), TOP), ...w] }, 1, at + 3);
  // the glazed bay under the balcony: a light, two doors and a light, a stone pier at its south corner and a narrow light in its side
  const b = new Frame(...xz(f, 0, 0.7), ...f.t), T = y(7.72), lights = m.level > 0.5 ? [pane(0.8, 1.2, 5.6, y(7.66), [], [1, 1]), glazed(1.2, 2.6, 5.6, y(7.66)), pane(2.6, 3.0, 5.6, y(7.66), [], [1, 1])] : [glazed(0.8, 3.0, 5.6, y(7.66))];
  laidWall(m, b, { u0: 0.6, u1: 3.82, y0: foot, top: [[0.6, y(7.78)], [3.82, y(7.78)]] }, { ...R, holes: lights }, 1, at + 5);
  laidFlank(m, f, 3.82, 1, { o0: -0.2, o1: 0.7, y0: foot, top: y(7.78) }, { look: R.look, holes: m.level > 0.5 ? [pane(-0.1, 0.36, 5.75, y(7.63), [], [1, 1])] : [] }, at + 7); laidFlank(m, f, 0.6, -1, { o0: -0.2, o1: 0.7, y0: foot, top: y(7.78) }, { look: R.look });
  laidWall(m, new Frame(...xz(f, 0, 1.33), ...f.t), { u0: 3.15, u1: 3.84, y0: foot, top: [[3.15, T], [3.84, T]] }, PIER, 1, at + 9); for (const [u, way] of [[3.15, -1], [3.84, 1]]) laidFlank(m, f, u, way, { o0: 0.68, o1: 1.33, y0: foot, top: T }, PIER, at + 11 + way);
  if (fine) { m.box(f, 3.15, 3.84, 0.68, 1.33, T - 0.05, T, MORTAR); m.box(f, 3.82, 4.35, -0.2, 0.45, foot, 5.66, of('slate', 0x6a6a66)); m.box(f, 0.6, 3.86, -0.2, 1.36, y(7.78), y(7.8), of('boards', 0x5b524a), { under: true }); }
  boardedBalcony(m, f, { u0: 0.12, u1: 3.8, o: -0.2, out: 1.6, deck: y(8.24), rail: y(9.353), beam: [y(7.76), y(8.1)], posts: [1.96], seed: at + 2 });
  if (!fine) return;
  for (const h of w) m.box(front, h.u0 - 0.05, h.u1 + 0.05, -0.05, 0.05, h.y0 - 0.065, h.y0, NAVY, { under: true });
  m.box(front, s0 - at, s1 - at, 0, 0.03, eave - 0.17, eave - 0.02, BLUE, { under: true }); m.pipe(front, pipe, 0, 5.5, eave - 0.1, BLACK); for (const [u, v] of lamp) ovalLamp(m, front, u, v);
  for (const [u, o, t] of [[0.72, 0.62, 0.35], [2.95, 0.66, -0.3]]) slungChair(m, f, u, o, y(8.245), t);
}

// The wall filled with earth that parts two gardens, its top falling as it runs out, ice plants lying over it.
function planter(m, f, u, end, seed, wide = 1.0) {
  const top = (o) => (o < 1.4 ? 7.7 - 0.25 * (o + 0.2) : o < 3.2 ? 7.3 - 0.167 * (o - 1.4) : 7.0 - 0.09 * (o - 3.2)), line = [-0.18, 1.4, 3.2, end].filter((o, i, l) => i === l.length - 1 || o < end - 0.3).map((o) => [u, o, top(o)]);
  beddedWall(m, f, line, { foot: 5.0, wide, face: WALLING, caps: TAN, bed: m.level > 2 ? SOIL : MORTAR, ends: [false, true], seed });
  const KINDS = ['goldmat', 'silvermat', 'pinkice', 'goldmat', 'silvermat', 'goldmat', 'silvermat'], rows = []; if (m.level > 1) for (let o = 0.1, i = 0; o < end - 0.1; o += m.level > 2 ? 0.62 : 1.2, i++) for (const s of [-1, 1]) { const kind = KINDS[(i * 2 + (s > 0 ? 3 : 0) + seed) % 7]; rows.push([kind, u + s * wide * (0.26 + 0.05 * ((i * 7) % 3)), o + 0.1 * s, top(o) + 0.01, (kind === 'pinkice' ? 0.46 : 0.68) + 0.06 * ((i * 5 + s) % 4) + (m.level > 2 ? 0 : 0.15), i + s]); } set(m, f, rows);
}
// A terrace paved with slabs cast like old timber, their length running out from the house; ring in [u, o].
const paved = (m, f, ring) => brickYard(m, f.across(0, 0, 1), ring.map(([u, o]) => [-o, u]), FLOOR - 0.012, [], { tones: SLEEPERS, joint: BETWEEN, size: [0.92, 0.25], grain: 4 });
// A bed between the terrace and the lawn, held up by low boulders along `line`, left to right; back: the rest of its edge.
function bed(m, f, line, back, seed) { m.flat(f, [...line, ...back].map(([u, o]) => [u, o, 5.52]), [0, 0, 1], SOIL); wallCore(m, f, line, LAWN - 0.3, 5.5); boulderLine(m, f, line, LAWN - 0.12, 5.6, { looks: BOULDERS, side: 1, size: 0.3, wide: 0.42, seed }); }
// A round table with chairs about it, as many as `turns` says, each that way round from it.
function table(m, f, u, o, r, turns) { slattedRoundTable(m, f, u, o, FLOOR, r); if (m.level > 1) for (const t of turns) slattedChair(m, f, u + Math.sin(t) * (r + 0.28), o + Math.cos(t) * (r + 0.28), FLOOR, Math.PI + t, 0x8d8273); }
const ROUND = [0.35, 1.3, 2.2, 3.1, 4.05, 5.3];
const plants = (m, f, rows) => { if (m.level > 0) set(m, f, rows.filter((r, i) => m.level > 2 || r[4] !== 5.25 || (m.level === 2 && i % 2)).map(([k, u, o, size, y = 5.5], i) => [m.level < 3 && k === 'featherbush' ? 'roundbush' : k, u, o, y, size, i * 1.9])); }; // (the feathery shrubs are heavy, so only close to are they drawn as such)

const low = (places, kind) => places.map(([u, o], i) => [kind, u, o - 0.12, 0.95 + 0.12 * (i % 3), 5.25]); // what hangs over a bed's stones
// What lies before each house, in the frame its terrace was mapped in (o from the front there).
export const SLIP_GARDENS = {
  flora(m, f) {
    planter(m, f, 0.13, 4.9, 2); paved(m, f, [[0.6, -0.2], [6.4, -0.2], [6.4, 6.1], [5.65, 6.1], [5.2, 5.2], [0.6, 5.2]]); timberSlabSteps(m, f, 5.6, 6.36, 6.1, [FLOOR, 5.35, LAWN], { foot: 4.9, face: RISER, tread: SLEEPERS, seed: 3 });
    bed(m, f, [[-0.7, 7.3], [1.6, 7.5], [3.8, 7.3], [5.3, 6.9]], [[5.35, 6.0], [4.9, 5.0], [-0.7, 4.9]], 5);
    plants(m, f, [['pelargonium', 0.4, 6.2, 1.5], ['pelargonium', 1.7, 6.1, 1.6], ['pelargonium', 3.0, 6.2, 1.4], ['pelargonium', 4.3, 6.0, 1.1], ...low([[0.0, 7.3], [1.2, 7.4], [2.4, 7.4], [3.6, 7.3], [4.8, 7.0]], 'limepelargonium')]);
  },
  sophie(m, f) {
    planter(m, f, 6.87, 4.9, 5); paved(m, f, [[7.35, -0.2], [13.3, -0.2], [13.3, 6.1], [12.4, 6.1], [11.9, 5.3], [7.35, 5.0]]); timberSlabSteps(m, f, 12.44, 13.34, 6.1, [FLOOR, 5.35, LAWN], { foot: 4.9, face: RISER, tread: SLEEPERS, seed: 7 });
    bed(m, f, [[6.5, 7.2], [8.4, 7.5], [10.6, 7.3], [12.35, 6.8]], [[12.4, 6.0], [11.8, 5.2], [7.3, 4.9], [6.4, 5.0]], 9); bed(m, f, [[13.42, 6.5], [13.8, 7.0], [14.6, 7.3]], [[14.6, 2.3], [13.3, 2.3]], 11);
    plants(m, f, [['limepelargonium', 7.5, 5.9, 1.5], ['limepelargonium', 8.8, 6.0, 1.5], ['limepelargonium', 10.2, 5.9, 1.2], ['limepelargonium', 11.2, 6.2, 0.9], ['silvermat', 12.0, 5.7, 0.7], ['goldmat', 12.1, 6.5, 0.6], ...low([[7.0, 7.2], [8.2, 7.5], [9.4, 7.5], [10.6, 7.3], [11.6, 7.0]], 'limepelargonium'), ['cordyline', 13.48, 4.0, 1.6], ['featherbush', 13.6, 3.2, 0.8], ['roundbush', 13.9, 4.6, 0.9], ['goldmat', 13.4, 5.5, 0.8], ['limepelargonium', 14.1, 6.4, 1.0], ['goldmat', 13.5, 6.4, 0.7]]);
    coveredGrill(m, f, 11.55, 0.5, FLOOR, { w: 0.95, d: 0.6 }); if (m.level < 1) return; table(m, f, 9.5, 4.0, 0.85, ROUND); cantedParasol(m, f, 9.5, 4.0, FLOOR, { r: 1.5, eave: 1.95, peak: 2.42 }); cantedParasol(m, f, 9.5, 4.0, FLOOR, { r: 0.3, eave: 2.35, peak: 2.5 });
  },
  gem(m, f) {
    planter(m, f, 0.02, 5.4, 9, 1.25); paved(m, f, [[0.6, -0.2], [6.25, -0.2], [6.25, 5.2], [6.5, 5.6], [6.5, 7.4], [5.55, 7.4], [5.0, 5.6], [0.6, 5.2]]); timberSlabSteps(m, f, 5.56, 6.52, 7.4, [FLOOR, 5.35, LAWN], { foot: 4.9, face: RISER, tread: SLEEPERS, seed: 13 });
    bed(m, f, [[-0.5, 9.9], [1.2, 9.8], [2.75, 9.5], [4.1, 8.87], [4.7, 8.65], [5.46, 8.05]], [[5.5, 7.0], [4.9, 5.5], [0.5, 5.2], [-0.3, 5.5]], 15);
    plants(m, f, [['brightpelargonium', 1.0, 6.7, 1.45], ['brightpelargonium', 2.3, 6.5, 1.6], ['brightpelargonium', 3.8, 6.5, 1.55], ['limepelargonium', 0.3, 8.2, 1.1], ['brightpelargonium', 1.8, 8.1, 1.3], ['brightpelargonium', 3.3, 7.9, 1.2], ['brightpelargonium', 4.6, 7.5, 0.9], ...low([[-0.1, 9.9], [1.0, 9.8], [2.1, 9.6], [3.2, 9.2], [4.3, 8.7]], 'brightpelargonium'), ['goldmat', 5.1, 7.9, 0.7]]);
    coveredGrill(m, f, 5.52, 2.55, FLOOR, { w: 0.9, d: 0.6 }); if (m.level < 1) return; table(m, f, 2.3, 3.5, 0.85, ROUND); cantedParasol(m, f, 2.3, 3.5, FLOOR, { r: 1.55, eave: 1.95, peak: 2.4 }); cantedParasol(m, f, 2.3, 3.5, FLOOR, { r: 0.3, eave: 2.35, peak: 2.5 });
  },
  sunbeam(m, f) {
    planter(m, f, 6.69, 5.0, 11); paved(m, f, [[7.15, -0.2], [13.2, -0.2], [13.35, 5.4], [10.6, 5.9], [10.6, 7.3], [8.9, 7.3], [8.7, 5.5], [7.15, 5.3]]); timberSlabSteps(m, f, 8.92, 10.6, 7.3, [FLOOR, 5.35, LAWN], { foot: 4.9, face: RISER, tread: SLEEPERS, seed: 17 });
    bed(m, f, [[6.6, 7.0], [7.1, 7.3], [7.8, 7.42], [8.8, 7.7]], [[8.85, 6.4], [8.6, 5.4], [7.1, 5.2]], 19); bed(m, f, [[10.7, 7.5], [11.6, 7.8], [13.3, 7.8]], [[13.3, 5.3], [10.7, 5.8]], 21);
    plants(m, f, [['cordyline', 7.3, 5.15, 1.6], ['featherbush', 7.2, 6.2, 1.1], ['roundbush', 8.1, 6.4, 1.2], ['euryops', 8.5, 6.5, 0.7], ['silvermat', 7.7, 5.6, 0.8], ...low([[7.0, 7.1], [7.9, 7.3], [8.6, 7.3]], 'capedaisies'), ...low([[7.4, 7.0], [8.3, 7.1]], 'roundbush'), ['featherbush', 11.2, 6.5, 1.5], ['roundbush', 11.0, 7.3, 1.1], ['daisybush', 12.4, 6.6, 1.8], ['roundbush', 13.0, 5.8, 1.2], ...low([[11.3, 7.6], [12.1, 7.8], [12.9, 7.8]], 'roundbush')]);
    // the boarded fence at the south, and beyond it the bank of stone with ice plants on top and great stones on end at its foot
    { const [g, L] = stretch(f, [13.3, 3.3], [13.05, -0.2]); uprightBoards(m, g, { u0: 0, u1: L, y0: 5.3, top: [[0, 7.35], [L, 7.35]], tones: [0xa9977f, 0x9f8e77, 0xb3a28a, 0x968570], wide: 0.14, seed: 4 }); m.box(g, 0, L, -0.05, -0.01, 5.3, 7.33, of('boards', 0xa09078), { back: true }); }
    beddedWall(m, f, [[13.72, 3.3, 7.35], [13.78, 5.4, 6.95], [13.8, 8.3, 6.4]], { foot: 4.9, wide: 0.9, face: WALLING, caps: TAN, bed: m.level > 2 ? SOIL : MORTAR, seed: 23 });
    for (const [u, o, h, w] of [[13.45, 8.5, 1.35, 0.6], [14.05, 8.6, 1.1, 0.55]]) greatBoulder(m, f, u, o, LAWN - 0.15, [w, 0.5, h], { square: 0.7, tones: TAN.slice(0, 4), seed: u });
    if (m.level > 1) set(m, f, [[13.6, 3.6, 7.3], [13.9, 4.2, 7.2], [13.6, 4.9, 7.05], [13.9, 5.6, 6.95], [13.6, 6.2, 6.85], [13.9, 6.9, 6.7], [13.6, 7.6, 6.55]].filter((_, i) => m.level > 2 || i % 2 === 0).map(([u, o, y], i) => [['goldmat', 'pinkice', 'silvermat'][i % 3], u, o, y, 0.72, i]));
    if (m.level < 1) return; table(m, f, 8.95, 3.0, 0.85, ROUND); tiedParasol(m, f, 8.95, 3.0, FLOOR, FLOOR + 2.3); fireBowl(m, f, 11.55, 3.2, FLOOR);
  },
};
