// The sheds of the Porthmellon estate that stand along the road, St Mary's: the white store with the steep red roof (OpenStreetMap 232838222), the long grey shed behind it with a small white-roofed one at its end (..221), the big grey shed with three clear sheets
// in each slope (..236, whose back half the map has as ..223, with the low store behind it), the low shed before that one (..224), and over the track the red-brown tiled store whose front stands open (..241).
// Read from P84 (from the air, older), P1632 (the open store from a window up the lane) and P1154 (the far sides of the others from the road above), each camera solved on the roofs as the laser survey has them, which fits them within 5 cm. P84's camera serves the whole estate: groups 238 to 241 are to be made with it.
// Each shed has its ridge along u, its middle at 0, 0, o out from the ridge. N is the gable that looks at the road's upper end, north-east.
// Judged, as no photograph shows them: every door of the grey sheds (none is drawn), the white store's north-west side and the lower half of its far gable, the open store's back and far gable below its boards, the low store behind the big shed but for its height and place, how long the open bay runs on behind the barn.
import { Frame, lin } from '../parts.js';
import { block } from '../kit.js';
import { granite, lichen } from '../recipes.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { laidUpBoat, rimBuoy } from '../kit/quayside.js';
import { tileSlope } from '../kit/roofs.js';
import { darkRoom, gabledBlock, GREY_RUBBLE, sheetShed } from '../kit/walls.js';
import { casement, plankDoors } from '../kit/windows.js';

const turned = (x, z, deg) => new Frame(x, z, Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180));
const WHITE = of('render', 0xe3e4e1), BARGE = gloss(0xe9e9e4), DARK = gloss(0x25282c, 'black'), BLACK = gloss(0x1f2022, 'black');
const both = (half, walls, y) => ({ front: { o: walls, eave: [half, y] }, back: { o: -walls, eave: [-half, y] } });
// big flat-rolled tiles, a slope at a time
const tiles = (kind) => (m, f, { u0, u1, top, foot, seed }) => tileSlope(m, f, { left: () => u0, right: () => u1, top, foot, kind, seed });
const RED = { far: 0x794436, tones: [0x7e4a3b, 0x744034, 0x875240, 0x6d3b2f, 0x7b493a], wide: 0.33, gauge: 0.36, high: 0.05, gold: { down: 0.06, tones: [0xa8683e, 0x9d6440] } };
const MAROON = { far: 0x54362f, tones: [0x583a32, 0x50342d, 0x5f4037, 0x4b302a, 0x5b3d35], wide: 0.33, gauge: 0.34, high: 0.05, gold: { down: 0.1, tones: [0xa4713a, 0x8f6038, 0xb07c40, 0x7d5138] }, growth: { tones: [0x6b4d41, 0x634439], grown: lichen({ ridge: 0.2, all: 0.02, long: 9, seed: 6 }) } };

// ---- the white store: a roof as steep as it is wide, two lights in its landward slope, white gables
const S = () => turned(837.76, -703.86, 140.5);
function whiteStore(m) {
  const f = S(), E = 5.9, TOP = 10.3;
  gabledBlock(m, f, { u0: -5.72, u1: 5.72, ridge: [0, TOP], ...both(3.44, 3.2, 6.88), foot: 3.6, cover: of('slate', RED.far), lay: tiles(RED), crest: of('pantile', 0x8f5038), over: [E - 5.72, E - 5.72], barge: { look: BARGE, high: 0.13 }, spout: BLACK, seed: 3, walls: {
    front: { look: WHITE }, back: { look: WHITE }, right: { look: WHITE },
    left: { look: WHITE, holes: [casement(-0.55, 0.4, 8.1, 9.05, { split: [0.5] }, { paint: DARK, frame: 0.07 }), ...(m.level > 1 ? [{ u0: -3.0, u1: -2.05, y0: 4.2, y1: 6.2, style: null, sill: false, deep: 0.1 }] : [])] } } });
  const { g, s } = outward(f, -5.72, -1), a = Math.min(s * -3, s * -2.05); plankDoors(m, g, { u0: a, u1: a + 0.95, y0: 4.2, y1: 6.2, deep: 0.08, wide: 0.14, tones: [0x5d3231, 0x552c2c, 0x653836], seed: 4 });
  if (m.level > 0.5) for (const u of [-2.45, 1.55]) m.skylight(f, { u0: u - 0.42, u1: u + 0.42, mid: 0, ridge: TOP + 0.02, o: -3.44, y: 6.9, from: 0.28, to: 0.53, sash: DARK });
}

// ---- the long shed: pale sheets gone blotchy, old boards along its landward side, darker behind; the small shed at its end
const LONG = { front: of('concrete', 0x737270), back: of('concrete', 0x8f8a82) }, OLD = [0x9d9b94, 0x8b8982, 0xb3b1a9, 0x7b7972, 0xa5a39b, 0xc4c2ba], WEATHERED = of('boards', 0x98968e), DIM = [0x6b6660, 0x5f5a55, 0x77716a, 0x56514c], DIMMED = of('boards', 0x66615b);
const L = () => turned(839.87, -690.29, 51.2);
function longShed(m) {
  const f = L(), old = (list = []) => ({ look: WEATHERED, holes: list, boards: { tones: OLD, look: WEATHERED, wide: 0.17, vary: 0.3, from: 2 } }), dim = { look: DIMMED, boards: { tones: DIM, look: DIMMED, wide: 0.17, from: 2 } };
  sheetShed(m, f, { u0: -7.12, u1: 7.12, ridge: [0.1, 8.34], ...both(4.72, 4.42, 6.95), foot: 3.1, sheet: LONG, lengths: [0.5], waves: { vary: 0.2, grown: { color: lin(0xb2a58c), from: 0.95, all: 0.08 } }, walls: { front: old(), back: dim, left: dim, right: dim }, over: 0.18, seed: 5 });
  // a long pale plank under the eave, and a short one
  if (m.level > 0.5) for (const [a, b, y] of [[-2.2, 3.5, 6.38], [3.2, 4.2, 6.02]]) m.box(f, a, b, 4.42, 4.5, y, y + 0.2, of('boards', 0xc9bda6), { under: true });
  sheetShed(m, turned(845.97, -683.12, -37.5), { u0: -2.95, u1: 2.95, ridge: [0.1, 6.24], ...both(2.65, 2.4, 5.52), foot: 3, sheet: of('concrete', 0xc9cbc9), lengths: [], walls: { front: dim, back: dim, left: dim, right: dim }, over: 0.2, seed: 9 });
}

// ---- the big shed: clear sheets three to a slope, its far gable of streaked sheets, buff and rust
const B = () => turned(858.28, -710.19, -40.6), LIGHTS = [-4.1, 0.35, 4.8], STREAKED = [[0.5, 0xa4978a], [0.9, 0x9a8571], [0.35, 0xbab1a4], [0.7, 0x8f7a68], [0.55, 0xa89a88], [0.4, 0x836d60], [0.8, 0xada292]];
function bigShed(m) {
  const GREY = { sheet: of('concrete', 0x80828a), streaks: 0.1 }, lights = [1, -1].flatMap((side) => LIGHTS.map((u) => ({ side, u0: u - 0.6, u1: u + 0.6, from: 1.75, to: 3.35 })));
  sheetShed(m, B(), { u0: -6.9, u1: 6.9, ridge: [0, 9.28], ...both(4.62, 4.36, 7.8), foot: 3.8, sheet: { front: of('concrete', 0x84807b), back: of('concrete', 0x74747b) }, lengths: [0.36, 0.74], lights, walls: { front: GREY, back: GREY, right: GREY, left: { sheet: of('concrete', 0xa39684), streaks: 0.16, bands: STREAKED } }, seed: 11 });
  const f = B(), { g, s } = outward(f, 6.9, 1); if (m.level > 0.5) m.box(g, s * -2.2 - 0.07, s * -2.2 + 0.07, 0.03, 0.15, 4, 8.35, of('concrete', 0xb1b1b0), { under: true }); // the pale post up its near gable
  yard(m);
}
// The low store behind it, which only the survey and the map have: flat, 2.6 m high.
function lowStore(m) {
  const f = turned(851.9, -706.5, 49.4), K = of('concrete', 0x8f8b84), w = { look: K }; gabledBlock(m, f, { u0: -2.9, u1: 2.9, ridge: [0, 6.87], ...both(1.35, 1.25, 6.8), foot: 3.9, cover: of('concrete', 0x6d6b67), over: [0.1, 0.1], barge: { look: of('boards', 0x6b6862), high: 0.16 }, fascia: of('boards', 0x6b6862), spout: null, seed: 2, walls: { front: w, back: w, left: w, right: w } });
}

// ---- the low shed in front: a flat pitch of grey sheets, a white cap on the near half of its ridge, faint lights, dark under its eaves
function lowShed(m) {
  const f = turned(869.31, -721.25, -39.4), TAR = { look: of('boards', 0x45423e), boards: { tones: [0x4a4642, 0x403d39, 0x534f4a], look: of('boards', 0x45423e), wide: 0.18, from: 2 } }, PALE = of('concrete', 0xa9a8a4);
  const lights = [[-1, -2.9], [-1, 0.9], [-1, 3.8], [1, -4.7], [1, -2.7], [1, 1.2]].map(([side, u]) => ({ side, u0: u - 0.5, u1: u + 0.5, from: 0.7, to: 2.7, look: PALE }));
  sheetShed(m, f, { u0: -5.8, u1: 5.75, ridge: [-0.2, 7.17], ...both(4.85, 4.45, 6.37), foot: 3.7, sheet: { front: of('concrete', 0x8b8781), back: of('concrete', 0x85827f) }, lights, caps: [[-0.5, 5.3, of('concrete', 0xdadcda)]], walls: { front: TAR, back: TAR, left: TAR, right: TAR }, over: 0.2, seed: 17 });
}

// ---- the open store: a roof of red-brown tiles gold along its ridge, white verges; a white beam and pier round the open bay, rubble under dark boards at the near gable
const R = () => turned(800.04, -682.93, -40.4), SLOPE = 0.581, PITCHED = 9.12, TARRED = { look: of('boards', 0x35332f), boards: { tones: [0x3a3733, 0x302e2b, 0x45413c], look: of('boards', 0x35332f), wide: 0.16, from: 2 } };
function openStore(m) {
  const f = R(), FLOOR = 3.7, y = (o) => PITCHED - SLOPE * Math.abs(o), fine = m.level > 1, bay = { u0: -3.9, u1: 4.22, y0: FLOOR, y1: 5.66 }, LIMED = of('render', 0xd6d3c8), pane = { u0: 3.0, u1: 4.05, y0: 4.95, y1: 5.62 };
  const SOUTH = { look: of('boards', 0x96806f), boards: { tones: [0x9b8574, 0x8d7766, 0xa8917f, 0x836e5f], look: of('boards', 0x96806f), wide: 0.15, from: 2 } };
  gabledBlock(m, f, { u0: -4.6, u1: 4.6, ridge: [0, PITCHED], ...both(4.95, 4.35, y(4.95)), foot: 3.2, cover: of('slate', MAROON.far), lay: tiles(MAROON), crest: of('pantile', 0x8d5f3c), over: [0.14, 0.14], barge: { look: BARGE, high: 0.15 }, fascia: of('boards', 0x2d2c2b), spout: BLACK, seed: 7, walls: {
    front: { look: LIMED, holes: [{ ...bay, style: null, sill: false, deep: 0.25 }] }, back: { look: LIMED }, left: SOUTH, right: TARRED } });
  darkRoom(m, f, { u0: -4.4, u1: 4.4, o0: -4.1, o1: 4.1, y0: FLOOR, y1: 6.1, floor: of('concrete', 0x4a4640) });
  if (fine) { const g = f.across(4.4, 0, -1), s = outward(f, 4.4, -1).s, [a, b] = [Math.min(s * pane.u0, s * pane.u1), Math.max(s * pane.u0, s * pane.u1)]; m.flat(g, [[a, 0.02, pane.y0], [b, 0.02, pane.y0], [b, 0.02, pane.y1], [a, 0.02, pane.y1]], [0, 1, 0], gloss(0xc2ccd2, 'grey')); for (let i = 0; i < 4; i++) { const u = a + ((b - a) * i) / 3; m.box(g, u - 0.035, u + 0.035, 0.02, 0.06, pane.y0, pane.y1, BLACK, { under: true }); }
    for (const u of [2.25, 3.7]) { m.box(f, u - 0.06, u + 0.06, 4.35, 4.43, 5.84, 5.98, BLACK, { under: true }); block(m, f, u - 0.13, u + 0.13, 4.4, 4.62, 5.74, 5.87, BLACK, { c: 0.02 }); } } // two lamps over the bay
  // the near gable: rubble as high as the eaves with a window by its corner, and a white panel with a pointed window in the dark boards above it
  const { g, s } = outward(f, 4.6, 1), at = (o0, o1) => [Math.min(s * o0, s * o1), Math.max(s * o0, s * o1)], [p, q] = at(-4.35, 4.35), [w0, w1] = at(pane.u0, pane.u1), [c, d] = at(-0.7, 2.7), HEAD = 5.95;
  const rubble = { u0: p, u1: q, o: 0.1, y0: 3.2, top: [[p, HEAD], [q, HEAD]], holes: m.level > 0.5 ? [casement(w0, w1, pane.y0, pane.y1, { split: [1 / 3, 2 / 3] }, { paint: BLACK, frame: 0.05 })] : [] }; if (m.level > 2) granite(m, g, rubble, 'coursed', { ...GREY_RUBBLE, tones: [0x8d8478, 0x80776b, 0x9a9083, 0x736b60, 0x877d6c].map(lin), swell: 0, seed: 21 }); else m.wall(g, { ...rubble, look: of('rubble', 0x857b6d) });
  m.flat(g, [[p, 0, HEAD], [q, 0, HEAD], [q, 0.1, HEAD], [p, 0.1, HEAD]], [0, 0, 1], of('concrete', 0x9a9287));
  const line = [[c, y(c) - 0.1], ...(c < 0 && d > 0 ? [[0, y(0) - 0.1]] : []), [d, y(d) - 0.1]], [h0, h1] = at(0.65, 1.5); m.wall(g, { u0: c, u1: d, o: 0.13, y0: 5.6, top: line, look: of('render', 0xdcdad4) }); m.flat(g, [[c, 0.1, 5.6], [d, 0.1, 5.6], [d, 0.13, 5.6], [c, 0.13, 5.6]], [0, 0, -1], LIMED);
  for (const [u, k] of [[c, -1], [d, 1]]) m.flat(g, [[u, 0, HEAD], [u, 0.13, HEAD], [u, 0.13, y(u) - 0.1], [u, 0, y(u) - 0.1]], [k, 0, 0], LIMED);
  if (m.level > 0.5) { const top = s > 0 ? [[h1, 0.15, 7.55], [h0, 0.15, 8.3]] : [[h1, 0.15, 8.3], [h0, 0.15, 7.55]]; m.flat(g, [[h0, 0.15, 6.9], [h1, 0.15, 6.9], ...top], [0, 1, 0], gloss(0x24272d, 'black', 60)); }
  if (fine) { // what lies by its corner: an orange buoy, timbers leaning on the hedge, a white boat on the strip before the gable
    rimBuoy(m, f, 7.9, 1.2, FLOOR + 0.05, { r: 0.33, w: 0.6, look: gloss(0xdf5a2a, 'red') }); for (let i = 0; i < 4; i++) m.mesh.bar(f.at(8.9 + i * 0.14, 1.9 - i * 0.1, FLOOR), f.at(8.3 + i * 0.1, 1.2, FLOOR + 2), 0.04, of('boards', [0x8a5a4a, 0x7b4f42, 0x96685a, 0x84564a][i]), 4); }
  laidUpBoat(m, f, 7.6, -1.6, FLOOR, { long: 5, beam: 1.8, deep: 0.7, turn: 1.45, wrap: 0.25, seed: 3 });
}

// Boats and covers in the corner between the white store, the big shed and the hedge (P84).
function yard(m) {
  const f = B(); for (const [x, z, y, how] of [[846.9, -708.3, 4.15, { long: 5.2, beam: 2, deep: 0.8, turn: -1.5, wrap: 0.5 }], [848.5, -711.9, 4.15, { long: 4.6, beam: 1.7, deep: 0.65, turn: -1.4, look: of('render', 0xb9c9d6), wrap: 0.2 }], [852.2, -715.2, 4.25, { long: 3.6, beam: 0.85, deep: 0.35, turn: -1.5, look: gloss(0xb5342c, 'red'), rail: gloss(0xb5342c, 'red'), chocks: false }], [851.3, -716.2, 4.25, { long: 3.4, beam: 0.8, deep: 0.33, turn: -1.35, look: gloss(0xdc7a30, 'red'), rail: gloss(0xdc7a30, 'red'), chocks: false }]]) {
    const dx = x - f.x, dz = z - f.z; laidUpBoat(m, f, dx * f.t[0] + dz * f.t[1], dx * f.n[0] + dz * f.n[1], y, { ...how, seed: Math.round(x) }); }
}

export const PORTHMELLON_ESTATE = { 232838222: built(whiteStore), 232838221: built(longShed), 232838236: built(bigShed), 232838223: built(lowStore), 232838224: built(lowShed), 232838241: built(openStore) };
