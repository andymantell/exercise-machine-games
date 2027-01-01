// Smugglers at the edge of the pine wood above Old Grimsby, Tresco: an old house of dark granite spotted with white lichen, one long roof of new slates coming low behind, white sashes and a stone porch; before it a garden walled with great boulders, hung with mesembryanthemum.
// Read from P1306 (its front, over the garden wall), solved with the laser survey (photo-tools/house). Ground, path and trees: tools/scenery/own/smugglers.json.
// u runs along the front from its north end, o out from it towards the lane, metres over mean sea.
// Judged, not seen: the back and both ends, whose roof is the survey's; which side the porch is entered by (its front and its left side have no door, so the right); the lower right window, all but its edge behind the shrubs; the wall where P1306 leaves it, from the survey.
import { block, chance } from '../kit.js';
import { plant } from '../garden.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import own from './own.gen.js';
import { built, gloss, hexes, landTable, of } from '../kit/basics.js';
import { laidStack, turnedPot } from '../kit/chimneys.js';
import { nameplate } from '../kit/fittings.js';
import { greatBoulder } from '../kit/ground.js';
import { forkedPalm, grow, leafMound, tallEchium, trailingBloom, twigBush } from '../kit/planting.js';
import { slateVent } from '../kit/roofs.js';
import { gabledBlock, gabledCross, lichenPatches } from '../kit/walls.js';
import { boxSash } from '../kit/windows.js';

const HOUSE = [-294.785, -5314.641, 0.27396, 0.96174], A = 0.34, B = 9.77, O = -3.39, TOP = 20.8, FOOT = 14.3, BACK = -7.95;
const WHITE = gloss(0xe9ebea), BROWN = gloss(0x3f332e), LEDGE = gloss(0xdfe1de), LEAD = of('render', 0x8b9298), CAP = of('concrete', 0x77715f), CLAY = of('concrete', 0xa85a3c), COWL = gloss(0x2e2f31, 'black');
const TONES = hexes([0x6f675e, 0x645d56, 0x7a7167, 0x5b5550, 0x756a5c, 0x6a655f, 0x80776b]), STONE = { worn: { tones: TONES, far: of('coursed', 0x6b645b), mortar: of('concrete', 0x5d564d), high: [0.26, 0.42], long: [0.9, 2.1], slips: 0.35, joint: 0.016, out: 0.014, grow: 0.008, pale: 0.16, moss: 0.03, cell: 0.1, fit: true }, block: of('concrete', 0x6f675d) };
const COVER = of('slate', 0x5d616b), SLATE = { slate: [0x5f636e, 0x666a76, 0x585c66, 0x6b6f7a], growth: [0x7d7f84], wide: 0.25, gauge: 0.2, vary: 0.06 }, CREST = of('concrete', 0x7d5b50), SPOTS = [0xa9b0b0, 0x9aa3a5, 0xb8bbb6].map((c) => of('concrete', c));
const sash = (a, b, c, d) => boxSash(a, b, c, d, 2, { paint: WHITE, frame: 0.085, deep: 0.05, ledge: LEDGE });
const UP = [sash(3.05, 3.88, 17.57, 18.72), sash(5.02, 5.8, 17.57, 18.72), sash(6.92, 7.72, 17.57, 18.72)], DOWN = [sash(3.05, 3.88, 15.28, 16.57), sash(6.92, 7.74, 15.28, 16.57)];
const where = () => new Frame(...HOUSE), LAND = landTable([-6, 0, 4, 8, 12, 16, 20], [-10, 0, 4, 8, 12, 16, 20], [[14.7, 14.9, 15.0, 15.0, 15.6, 16, 16.1], [14.6, 14.6, 14.9, 14.95, 15.5, 15.8, 16], [14.5, 14.7, 14.9, 15.2, 15.7, 15.9, 16], [14.6, 14.9, 15.0, 15.5, 15.8, 15.8, 16], [14.7, 15.0, 15.3, 15.5, 15.6, 16, 16.2], [14.8, 15.05, 15.35, 15.5, 15.9, 16.2, 16.3], [15, 15.1, 15.35, 15.7, 16, 16.2, 16.3]]);

function house(m) {
  const f = where(), fine = m.level > 1, holes = [...UP, ...DOWN], slope = (TOP - 18.8) / (0.22 - O), roof = (o) => TOP - slope * (o - O);
  gabledBlock(m, f, { u0: A, u1: B, ridge: [O, TOP], front: { o: 0, eave: [0.22, 18.8] }, back: { o: BACK, eave: [BACK - 0.15, 16.66] }, foot: FOOT, cover: COVER, slates: { ...SLATE, grown: lichen({ ridge: 0.03, all: 0.01, long: B, seed: 4 }) }, crest: CREST, over: [0.13, 0.13], barge: { look: of('slate', 0x4b4e56), high: 0.08 }, fascia: BROWN, spout: BROWN, seed: 7, walls: {
    front: { ...STONE, holes, blocks: DOWN.map((h) => [h.u0 - 0.24, h.u1 + 0.24, h.y1 + 0.02, h.y1 + 0.3]) }, back: STONE, left: STONE, right: STONE } });
  for (const [a, b, top, seed] of [[0.24, 0.84, 21.72, 21], [9.16, 9.86, 21.45, 27]]) {
    laidStack(m, f, { u0: a, u1: b, o0: O - 0.38, o1: O + 0.42, y0: 20.1, y1: top }, { ...STONE, worn: { ...STONE.worn, high: [0.24, 0.36], long: [0.6, 1.2], moss: 0.2 } }, { look: CAP, high: 0.16, hip: 0.07, over: 0.09 }, [], CLAY, seed);
    if (fine) m.box(f, a - 0.03, b + 0.03, O - 0.41, O + 0.45, 20.3, 20.8, LEAD, { back: true });
  }
  turnedPot(m, f, 0.54, O, [[0.15, 21.85], [0.13, 22.05], [0.15, 22.07], [0.15, 22.12], [0.12, 22.13]], CLAY); if (fine) turnedPot(m, f, 0.54, O, [[0.13, 22.12], [0.15, 22.16], [0.15, 22.24], [0.06, 22.3], [0.01, 22.31]], COWL);
  // the porch, its front lit by one small window; it is entered from the right
  gabledCross(m, f, { way: 1, mid: 5.46, half: 0.95, from: 0, to: 1.36, top: 17.39, eave: [1.09, 16.58], foot: FOOT, cover: COVER, slates: { ...SLATE, slate: [0x464950, 0x4d5058, 0x3f4248], grown: () => 0.02 }, crest: of('slate', 0x4a4d54), barge: { look: WHITE, high: 0.17 }, over: 0.1, spout: BROWN, seed: 33, walls: { low: STONE, high: { ...STONE, holes: [{ u0: 0.26, u1: 1.06, y0: 14.95, y1: 16.5, style: { split: [], grid: [1, 1] }, make: 'door', paint: WHITE, frame: 0.07, deep: 0.08, sill: false, ajar: false }] }, end: { ...STONE, holes: [{ ...boxSash(5.2, 5.66, 15.86, 16.5, 1, { paint: WHITE, frame: 0.065, deep: 0.05, ledge: LEDGE }), make: 'casement', style: { split: [], grid: [1, 1] } }] } } });
  if (!fine) return;
  slateVent(m, f, 5.29, -2.35, roof(-2.35) + 0.05); m.mesh.bar(f.at(6.3, -1.3, roof(-1.3) - 0.05), f.at(6.3, -1.3, roof(-1.3) + 0.34), 0.055, LEAD, 10); m.box(f, 6.12, 6.48, -1.5, -1.0, roof(-1.5) - 0.04, roof(-1.5) + 0.02, LEAD, { back: true });
  nameplate(m, f, 2.3, 2.8, 16.1, 16.26, [['smugglers', 16.15, 0.4]], 0.06, 0.03); m.box(f, 3.97, 4.06, 0.02, 0.13, 18.58, 18.74, WHITE, { under: true }); m.pipe(f, 6.55, 0.04, 14.9, 16.6, BROWN);
  block(m, f, 4.18, 4.33, 0.3, 0.52, 14.9, 15.95, of('boards', 0xa79f90), { back: true, c: 0.01 });
  if (m.level > 2) { lichenPatches(m, f, { u0: A + 0.1, u1: B - 0.1, o: 0.034, y0: 15.2, y1: 18.6, n: 150, size: [0.03, 0.2], tones: SPOTS, seed: 3, holes: holes.map((h) => ({ ...h, u0: h.u0 - 0.1, u1: h.u1 + 0.1, y0: h.y0 - 0.1 })), rag: 0.6 }); lichenPatches(m, f, { u0: 4.55, u1: 6.35, o: 1.395, y0: 15.1, y1: 16.5, n: 22, size: [0.03, 0.12], tones: SPOTS, seed: 5, holes: [{ u0: 5.1, u1: 5.76, y0: 15.75, y1: 16.6 }], rag: 0.6 }); }
}

const ROCK = [0x7d7a74, 0x66635e, 0x918d86, 0x746f68], LINE = [[5.95, 14.1], [7.0, 12.95], [8.4, 11.75], [10.0, 9.6], [12.0, 7.6], [14.0, 5.8], [16.0, 3.9], [18.0, 2.1], [19.3, 0.9]], WESTWARD = [[2.95, 15.12], [2.0, 14.9], [1.0, 15.0], [-0.2, 15.1], [-1.2, 15.2]];
// Its garden wall, of boulders as they came: the gateway's own stones one by one from P1306, the rest run on along the survey's line.
function boulders(m) {
  const f = where(), rock = (u, o, y, size, seed, more) => (m.level < 1 && Math.max(...size) < 0.55 ? null : greatBoulder(m, f, u, o, y, size, { tones: ROCK, seed, fine: 0.018, lichen: 0.36, moss: 0.3, rough: 0.09, ...more }));
  rock(3.58, 14.95, 16.1, [0.5, 0.46, 0.46], 3, { tilt: -0.25, cut: 7 }); rock(3.91, 14.98, 16.06, [0.38, 0.42, 0.32], 5, { square: 0.7 }); rock(4.02, 14.58, 16.17, [0.44, 0.4, 0.3], 7); rock(4.28, 15.0, 16.14, [0.42, 0.4, 0.34], 9, { square: 0.6, tilt: -0.3 }); rock(4.5, 14.66, 16.16, [0.72, 0.5, 0.42], 11, { square: 0.6 }); rock(4.63, 15.02, 15.72, [0.3, 0.66, 1.12], 13, { square: 0.7, turn: 0.15 }); rock(3.42, 15.06, 16.0, [0.18, 0.16, 0.16], 15, { square: 0.2 }); rock(3.3, 15.1, 15.86, [0.42, 0.4, 0.3], 17);
  for (const [i, u] of [2.9, 3.4, 3.9, 4.35].entries()) rock(u, 14.86, 15.6, [0.62, 0.62, 0.62], 21 + i, { square: 0.65, fine: 0.05 });
  rock(3.97, 15.12, 15.72, [0.34, 0.64, 0.5], 41, { square: 0.5 }); rock(4.3, 15.12, 15.5, [0.3, 0.62, 0.42], 43, { square: 0.5 }); rock(3.05, 15.2, 15.7, [0.4, 0.6, 0.36], 45);
  // the gate's other post, leaning, with little stones to bed the long flat one that lies across it
  rock(5.13, 14.9, 15.74, [0.54, 0.5, 1.16], 31, { square: 0.6, cut: 7, tilt: 0.06 }); rock(5.12, 14.84, 16.34, [0.4, 0.34, 0.12], 33, { square: 0.7 }); rock(4.98, 14.84, 16.22, [0.17, 0.2, 0.13], 35); rock(5.24, 14.84, 16.3, [0.3, 0.3, 0.16], 36); rock(5.2, 14.87, 16.48, [0.58, 0.5, 0.2], 37, { square: 0.65, cut: 4, tilt: 0.05 }); rock(5.55, 14.55, 15.7, [0.6, 0.5, 0.95], 39, { square: 0.6 });
  const run = (line, tall, seed) => { let n = 0; for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), way = Math.atan2(b[1] - a[1], b[0] - a[0]); for (let d = 0.2; d < L; n++) {
    const c = (k) => chance(n * 5.3 + k * 9.1 + seed), long = (0.6 + 0.5 * c(1)) * (m.level < 1 ? 3.2 : 1), t = Math.min(1, (d + long / 2 - 0.2) / L), u = a[0] + (b[0] - a[0]) * t, o = a[1] + (b[1] - a[1]) * t, g = LAND(u, o), high = tall(u) - g; d += long * 0.86;
    if (m.level < 1) { rock(u, o, g + high * 0.4, [long * 1.12, 0.85, high * 1.2], n, { turn: way }); continue; }
    rock(u, o, g + high * 0.22, [long * 1.12, 0.85, high * 0.78], n * 3 + seed, { turn: way, square: 0.6, fine: 0.07 }); const k = 0.45 + 0.35 * c(2); rock(u + 0.15 * (c(3) - 0.5), o + 0.15 * (c(4) - 0.5), g + high * 0.78, [long * (0.75 + 0.4 * c(5)), 0.55 + 0.25 * c(6), high * k], n * 3 + seed + 1, { turn: way + 0.5 * (c(7) - 0.5), tilt: 0.3 * (c(8) - 0.5), fine: 0.07 });
  } } };
  run([[5.7, 14.35], ...LINE], (u) => 16.35 + 0.085 * (u - 5.5), 51); run(WESTWARD, () => 15.95, 131);
}

const PINE = { ...of('render', 0x3a4f2c), whole: true }, look = (list) => list.map((c) => of('render', c)), whole = (list) => list.map((c) => ({ ...of('render', c), whole: true })), GLOSSY = [0x2f4420, 0x3d5627, 0x263a1b, 0x56702f, 0x7c8f3c, 0x364c22], ZONAL = [0x4f9a35, 0x5fae40, 0x438a2f, 0x74bd50, 0x3a7a2a], HEATH = [0x6d6a3a, 0x7d6c42, 0x58602f, 0x8f7448, 0x4c5529], RED = [0x7a2f22, 0x93402a, 0x5f2a20, 0xa5563a, 0x4c3a22], GOLDEN = [0x5f7430, 0x7b8f3a, 0xa5a04a, 0x4a5f28];
function planting(m) {
  const f = where(), fine = m.level > 1, near = m.level > 2, spot = (u, o, up = 0) => { const [x, , z] = f.at(u, o, 0); return [x, z, LAND(u, o) + up]; }, mound = (u, o, r, h, list, more) => (m.level < 1 && r < 0.8 ? null : leafMound(m, spot(u, o, more?.up ?? -0.1), r, h, { looks: look(list), afar: whole(list.slice(0, 3)), seed: Math.round(Math.abs(u * 3 + o)), ...more }));
  mound(1.15, 11.5, 1.75, 2.75, GLOSSY, { many: 1600, size: 0.085, core: 0.92 }); mound(-0.9, 12.6, 1.4, 2.1, GLOSSY, { many: 1200, size: 0.08, core: 0.92 }); // the big glossy shrub that hides the house's north end
  for (const [u, o, up, r, h, s] of [[2.5, 15.3, 0.45, 0.5, 0.72, 1], [2.95, 15.55, 0.3, 0.34, 0.5, 2], [1.9, 15.4, 0.35, 0.5, 0.8, 3]]) mound(u, o, r, h, ZONAL, { up, many: 3600, size: 0.05, loose: 1.8, inside: of('render', 0x2c4a1e), seed: s });
  mound(6.75, 6.05, 1.15, 2.2, HEATH, { many: 2400, size: 0.055, loose: 1.6, inside: of('render', 0x4a4528) }); mound(8.1, 6.3, 0.85, 1.9, HEATH, { many: 2400, size: 0.055, loose: 1.6, inside: of('render', 0x4a4528) }); mound(11.4, 7.15, 1.1, 1.65, RED, { many: 1500, size: 0.055 }); mound(13.4, 5.3, 1.2, 1.7, GOLDEN, { many: 1100, size: 0.07 }); mound(11.9, 2.6, 1.2, 2.6, HEATH, { many: 1100, size: 0.08, loose: 1.8 }); mound(0.6, 2.6, 0.9, 1.7, GLOSSY, { many: 800, size: 0.09 }); mound(4.35, 1.9, 0.35, 0.55, GLOSSY, { many: 1600, size: 0.05 }); mound(5.5, 2.0, 0.3, 0.6, HEATH, { many: 1700, size: 0.05 });
  // mesembryanthemum over the wall on both sides of the gate
  const over = (from, to, top, foot, seed, more) => trailingBloom(m, f, { from, to, top: (u) => top + 0.05 * Math.sin(u * 11 + seed), foot: () => foot, o: () => 15.17, out: (u) => 15.3 + 0.3 * Math.max(0, 3.7 - u), bloom: 0.42, seed, ...more });
  over(1.9, 3.52, 15.96, 15.26, 3, { o: () => 15.24, out: () => 15.62, bloom: 0.34 }); trailingBloom(m, f, { from: 3.34, to: 4.57, top: (u) => 16.12 + 0.09 * Math.sin(u * 9 + 1) + 0.1 * (u - 3.9), foot: () => 15.28, o: () => 15.16, out: (u) => 15.32 + 0.2 * Math.max(0, 3.8 - u), bloom: 0.4, deep: 0.2, seed: 5 });
  const [a, b] = [LINE[0], LINE[3]], at = f.at(5.35, 14.95, 0), to = f.at(10.3, 9.95, 0), g = new Frame(at[0], at[2], to[0] - at[0], to[2] - at[2]), line = (v) => 16.42 + 0.06 * v; for (const [p, q, low, seed, bloom] of [[0.25, 0.95, 15.75, 7, 0.75], [1.25, 2.4, 15.7, 11, 0.85], [2.5, 3.3, 15.9, 13, 0.7], [4.3, 5.3, 16.1, 17, 0.5]]) trailingBloom(m, g, { from: p, to: q, top: (v) => line(v) + 0.05, foot: () => low, o: () => -0.02, out: () => 0.18, bloom, seed, flowers: look([0xb964bb, 0xa950ad, 0xcc86cd, 0x9c469f]) });
  const palm = (at2, low, fork, size, kind, r = 0.075) => forkedPalm(m, f, { at: at2, foot: low, fork, r, kind, heads: [[...at2, fork + 0.12, size]] });
  palm([5.75, 13.0], 15.2, 16.84, 1.0, 'crown', 0.045); palm([6.75, 11.7], 15.3, 16.45, 1.05, 'palecrown', 0.06); palm([0.95, 8.95], 14.9, 18.0, 1.5, 'crown', 0.1); palm([-0.9, 9.6], 14.9, 17.7, 1.4, 'crown', 0.1);
  if (fine) tallEchium(m, f, 3.3, 6.5, 14.95, { bare: 15.6, top: 16.95, long: 0.3, leaves: near ? 150 : 50, seed: 5 });
  const pines = own.gardens.smugglerspines; if (m.level < 1) for (const [, x, z, y, h] of pines) m.mesh.lathe({ x, z, sides: 5, rings: [[0.5, y], [0.5, y + h * 0.36], [h * 0.6, y + h * 0.38], [h * 0.57, y + h * 0.92], [0.01, y + h * 1.02]], ...PINE }); else plant(m.mesh, near ? pines : pines.slice(0, fine ? 5 : 8), m.level, true); if (fine && !near) plant(m.mesh, pines.slice(5), 1, true);
  grow(m, 'smugglers'); if (!fine) return;
  for (const [u, o, high, wide, s] of [[12.6, -2.6, 5.2, 4.2, 3], [15.6, -2.9, 5.6, 4.6, 5], [18.6, -1.2, 5.0, 4.4, 7], [10.9, -6.2, 5.4, 4, 9]]) twigBush(m, f, u, o, LAND(u, o) - 0.1, { high, wide, many: near ? 130 : 30, tones: [0x6f5a48, 0x7d6753, 0x5c4a3c, 0x8a7560], seed: s });
}
export const SMUGGLERS = { 232643420: built(house, boulders, planting) };
