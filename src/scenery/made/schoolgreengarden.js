// What stands round School House, Green, Greenside with its cafe, Beach Cottage and Shoreline at Old Grimsby, Tresco (P1296, P1354, P1249, P1250, P1335, P1294, P40, P1323, P1221, P276, P1305): the school's dry wall and the
// planted bank behind it, its blue gate, brick paths, terrace and bicycles; Green's hedged lawn with its parasol, steamer chairs and palms; the cafe's blue pickets; Beach Cottage's terrace between low walls.
// Plants that stand on the land itself, the lane and the ground: tools/scenery/own/schoolgreen.json.
// The high wall and the brick path beside it lie as Seaspray's cameras have them (P1354): the wall leans in towards the green.
// Judged: how far out the school's front wall stands (its photographs and the laser survey differ by up to 3 m: it is set between them), the lane behind Beach Cottage, the back of each bank.
// Left out: people, the cafe's tables behind its fence, the trellis and white wing of Seaspray next door.
import { chance } from '../kit.js';
import { bicycle } from '../kit-bicycle.js';
import { Frame } from '../parts.js';
import { gloss, hexes, of } from '../kit/basics.js';
import { nameplate } from '../kit/fittings.js';
import { coveredGrill, kettleGrill, ovalTable, openAirer, slattedChest, steamer, sunshade, teakChair, teakTable, tiedParasol } from '../kit/furniture.js';
import { brickPaving, drainCover, flags, herringboneRing } from '../kit/ground.js';
import { cabbagePalm, growTall, hedgeAlong, mat, set } from '../kit/planting.js';
import { boulderLine, dryWall, lineWall, paintedFence, panelFence, picketGate } from '../kit/yardwalls.js';

const S = new Frame(-698.77, -5532.77, 0.7289, 0.6847), G = new Frame(-687.70, -5534.71, 0.6999, -0.7142), D = new Frame(-702.22, -5544.51, 0.6551, -0.7555), B = new Frame(-682.90, -5552.44, 0.7933, -0.6088);
const BLUE = gloss(0x8fb6cf), FENCE = gloss(0x5d8196), WHITE = gloss(0xefeeea), DARK = [0x4a4238, 0x433b32, 0x524a3f, 0x3c352d], GREY_BOARDS = [0x857a6b, 0x796e60, 0x8f8474, 0x6e6457], STEP = of('concrete', 0xa39b8d), IRON = of('render', 0x3b3632), BARK = of('rubble', 0x7a6a56);
const COPE = [0xa89c8a, 0x9a8e7c, 0xb3a896, 0x8f8473].map((c) => of('concrete', c)), RUBBLE = { tones: hexes([0x9c8e7b, 0x8f8270, 0x8a7e6e, 0xaa9e8c, 0x978271, 0x80776a, 0xb5ac9d]), look: of('coursed', 0x93866f), mortar: of('concrete', 0x857868), high: [0.16, 0.4], long: [0.2, 0.7], split: 0.4, rag: 0.045, joint: 0.006, swell: 0.02, rough: 0.014, vary: 0.22 };
const SAND = [0xb29a7c, 0xa88f72, 0xbba588, 0xa3896b].map((c) => of('concrete', c)), BUFF = [0xa89478, 0x9c886d, 0xb39f83, 0x927f66].map((c) => of('concrete', c));
const HEDGE = [0x54702f, 0x445f27, 0x6a863c, 0x38501f], DRY = { leaves: [0x8a7140, 0x7c6538, 0x977c49, 0x6d6a34], under: [0x80663a, 0x8b7040, 0x6e5b33], blades: [0x9a8350, 0x8c7546] };
const THIN = 0.095; // how thick the younger palms' stems are
const between = (line, u) => { for (let i = 1; i < line.length; i++) if (u <= line[i][0]) { const [a, p] = line[i - 1], [b, q] = line[i]; return p + ((q - p) * (u - a)) / (b - a); } return line.at(-1)[1]; };
// Chairs set round a table, each looking at it.
const seats = (m, f, u, o, y, places) => { for (const [a, b] of places) teakChair(m, f, a, b, y, Math.atan2(u - a, o - b), 0x847a6c); };

// --- School House
const Y = 3.05, LEFT = [[-0.35, 7.4], [2.4, 7.95], [4.95, 8.4]], RIGHT = [[6.25, 8.65], [9, 9.15], [12.5, 9.8], [15.3, 10.1]];
const bank = (line, deep, high) => (u, o) => { const e = between(line, u), t = Math.min(1, Math.max(0, (o - (e - deep)) / (deep - 0.5))); return Y + high * t * t * (3 - 2 * t); };
const leftBank = bank(LEFT, 2.4, 0.95), rightBank = bank(RIGHT, 2.7, 0.95);
const BORDER_LEFT = [ // from the house's corner to the gate, over the wall's head and behind it (P1296)
  ['aeonium', 0.2, 6.9, 0.55], ['greenaeonium', 0.75, 7.2, 0.7], ['heathery', -0.1, 7.5, 0.7], ['greenaeonium', 1.2, 7.35, 0.7], ['straps', 1.5, 6.8, 0.9], ['olearia', 1.6, 5.8, 1.9], ['straps', 2.0, 7.3, 0.8], ['heathery', 2.25, 8.1, 1.0], ['daisybush', 2.5, 7.2, 0.6], ['straps', 2.9, 7.2, 0.85],
  ['silverbush', 3.2, 8.15, 1.1], ['purpleechium', 2.9, 6.5, 1.9], ['purpleechium', 3.3, 6.8, 1.5], ['purpleechium', 3.6, 6.3, 1.3], ['pinkpelargonium', 3.35, 7.5, 0.8], ['pinkpelargonium', 3.9, 7.7, 0.75], ['leafy', 4.0, 7.95, 0.7], ['magentadaisies', 4.3, 8.0, 0.6], ['silverbush', 4.3, 8.3, 0.8], ['heathery', 4.8, 8.35, 0.95], ['purpleechium', 4.6, 7.1, 1.1], ['leafy', 4.9, 7.6, 0.6], ['evergreen', 0.9, 4.4, 1.5], ['evergreen', 2.6, 4.4, 1.8], ['roundbush', 0.5, 2.6, 1.3]];
const BORDER_RIGHT = [ // from the gate to the brick path: P1354 from above, P1296 from the green
  ['gazania', 6.35, 8.4, 0.7], ['silverbush', 6.95, 9.05, 1.0], ['leafy', 7.7, 8.7, 0.8], ['magentadaisies', 7.2, 8.2, 0.75], ['magentadaisies', 7.9, 8.3, 0.7], ['heathery', 8.4, 8.9, 1.0], ['daisies', 7.0, 8.95, 0.45], ['mesem', 8.5, 9.25, 0.6], ['redice', 9.3, 9.25, 0.5], ['daisies', 9.0, 9.3, 0.5], ['golddaisies', 9.9, 9.35, 0.9], ['gazania', 10.4, 9.5, 0.75], ['mesem', 10.9, 9.65, 0.6], ['silvermat', 9.8, 8.7, 0.7],
  ['leafy', 11.3, 9.1, 0.8], ['greenaeonium', 11.2, 9.55, 0.6], ['daisies', 11.9, 9.65, 0.7], ['daisies', 12.3, 9.95, 0.7], ['mesem', 12.1, 9.5, 0.5], ['freshaeonium', 12.9, 9.1, 0.9], ['greenaeonium', 13.5, 9.5, 0.9], ['freshaeonium', 13.8, 8.9, 0.7], ['bronzebush', 14.1, 9.7, 0.8], ['mesem', 14.2, 9.9, 0.6], ['golddaisies', 14.5, 9.6, 0.9], ['gazania', 15.0, 9.8, 0.8], ['gazania', 14.8, 10.0, 0.6], ['straps', 12.9, 10.1, 0.5],
  ['olearia', 7.5, 6.9, 2.3], ['roundbush', 9.1, 7.5, 1.9], ['roundbush', 8.0, 5.5, 1.4], ['bronzebush', 9.6, 8.0, 1.1], ['roundbush', 10.8, 7.9, 1.1], ['leafy', 12.0, 7.6, 1.1], ['roundbush', 13.1, 7.6, 1.2], ['mirrorbush', 14.6, 7.9, 1.3], ['roundbush', 14.9, 7.4, 1.3], ['mirrorbush', 15.2, 5.9, 1.3], ['roundbush', 15.5, 4.3, 1.2], ['leafy', 15.7, 2.9, 0.9], ['daisies', 14.9, 6.1, 0.6], ['daisies', 11.6, 7.1, 0.45]];
const raised = (m, rows, land) => rows.filter((r, i) => m.level > 2 || r[3] > 0.8 || i % 2).map(([kind, u, o, size], i) => [kind, u, o, land(u, o) - 0.06, size, i * 1.7]);

export function schoolYard(m) {
  const f = S, near = m.level > 2, fine = m.level > 1;
  // the wall on the green, of field stones laid dry, and behind it the bank
  for (const [line, seed] of [[LEFT, 5], [RIGHT, 11]]) dryWall(m, f, line.map(([u, o], i) => [u, o, 2.65, 4.0 + 0.1 * Math.sin(i * 2.1 + seed)]), 1, seed, 0.44);
  lineWall(m, f, [[-0.3, 0.2], [-0.35, 7.3]], { foot: 2.7, top: [4.0, 3.95], wide: 0.42, seed: 3, how: RUBBLE, cap: COPE });
  // and the high one along the brick path, its head set with great stones
  lineWall(m, f, [[16.85, 0.1], [15.45, 9.9]], { foot: 2.6, top: [4.62, 4.42], wide: 0.5, seed: 9, how: RUBBLE, cap: COPE });
  if (fine) boulderLine(m, f, [[16.83, 0.2, 4.95], [16.15, 5, 4.86], [15.46, 9.85, 4.78]], 4.5, 4.9, { looks: COPE, wide: 0.5, size: 0.5, seed: 4, round: true });
  picketGate(m, f, 5.06, 6.14, 8.5, 3.0, { high: 1.28, rise: 0.1, paint: BLUE, gap: 0.03, boards: 7 }); if (!fine) { set(m, f, m.level > 0.5 ? [['olearia', 1.6, 5.8, 3.5, 1.9], ['olearia', 7.4, 6.9, 3.3, 1.9]] : []); return; }
  for (const u of [5.0, 6.2]) m.box(f, u - 0.05, u + 0.05, 8.36, 8.46, 2.8, 4.25, BLUE, { back: true });
  mat(m, f, [-0.1, 4.95], (u) => between(LEFT, u) - 2.4, (u) => between(LEFT, u) - 0.1, leftBank, { rough: 0.5, thick: 34 }); mat(m, f, [6.3, 15.2], (u) => between(RIGHT, u) - 2.7, (u) => between(RIGHT, u) - 0.1, rightBank, { rough: 0.5, thick: 34 });
  set(m, f, raised(m, BORDER_LEFT, leftBank)); set(m, f, raised(m, BORDER_RIGHT, rightBank));
  nameplate(m, f, 9.5, 10.16, 4.83, 4.95, [['school house', 4.865, 0.56]], 0.05, 0.03);
  // brown grass by the door, the terrace of buff slabs, and its table for eight
  mat(m, f, [0.2, 8.8], () => 0.1, (u) => (u < 5 ? 4.9 : u < 6.2 ? 8.2 : 5.6), () => Y - 0.12, { ...DRY, rough: 0.14, thick: 60, tall: 0.02, long: 0.16, leaf: 0.5 });
  flags(m, f, [[8.8, 0.2], [14.9, 0.2], [14.9, 6.4], [9.6, 6.4], [8.8, 5]], Y + 0.04, 7, BUFF);
  ovalTable(m, f, 11.7, 3.5, 2.1, 1.15, Y + 0.04, 0.5); seats(m, f, 11.7, 3.5, Y + 0.05, [[10.15, 2.5], [9.95, 3.6], [10.35, 4.7], [11.6, 4.9], [13.0, 4.5], [13.4, 3.3], [12.7, 2.2], [11.3, 2.0]]);
  for (const [u, way, paint, lean] of [[5.85, 1, gloss(0x3a3f45), 0.14], [7.5, -1, gloss(0x55606a), 0.16], [8.5, 1, gloss(0x30343a), 0.2]]) bicycle(m, f, u, 0.42, Y, { way, paint, lean });
  cabbagePalm(m, f, 14.3, 8.1, 3.7, 5.2, [[14.35, 8.15, 5.95, 1.5]]); cabbagePalm(m, f, 12.9, 6.3, 3.1, 4.0, [[12.0, 5.9, 5.6, 1.7], [14.1, 5.6, 5.85, 1.6]]);
  // brick in a herringboneRing: up beside the wall, and along the front to the gate and the lane
  const high = Y + 0.02; for (const ring of [[[18.95, -12.02], [17.98, -0.91], [16.9, -1.11], [17.72, -12.24]], [[17.98, -0.91], [17.29, 7.91], [16.16, 7.7], [16.9, -1.11]], [[17.29, 7.91], [17.03, 11.52], [15.8, 11.3], [16.16, 7.7]]]) herringboneRing(m, f, ring, high, { seed: 2 }); herringboneRing(m, f, [[6.3, 10.4], [15.9, 11.15], [16.2, 12.35], [6.3, 11.6]], high - 0.02, { seed: 3 }); herringboneRing(m, f, [[-1.6, 9.5], [6.3, 10.4], [6.3, 11.6], [-1.6, 10.6]], high - 0.02, { seed: 5 }); herringboneRing(m, f, [[4.95, 8.55], [6.25, 8.7], [6.5, 10.42], [4.7, 10.22]], high, { seed: 7 });
  panelFence(m, f, [[-1.0, -0.35], [-0.3, 0.1]], 2.95, { high: 1.2, tones: DARK });
  // the store's ivy, grown over its end and up its sheets
  set(m, f, [['creeper', 11.0, -11.3, 5.07, 0.7, 1], ['creeper', 11.5, -11.0, 5.22, 0.7, 2], ['creeper', 12.2, -11.2, 5.17, 0.65, 11], ['creeper', 11.1, -10.4, 5.37, 0.65, 7], ['creeper', 11.7, -10.1, 5.47, 0.55, 12], ['creeper', 11.0, -9.6, 5.57, 0.55, 13], ['mirrorbush', 10.5, -11.9, 3.0, 2.4, 3], ['leafy', 11.9, -12.2, 3.0, 2.2, 4], ['leafy', 10.2, -10.4, 3.0, 2.2, 14], ['creeper', 14.6, -8.5, 5.62, 0.7, 5], ['creeper', 15.0, -9.1, 5.57, 0.7, 6], ['creeper', 15.1, -9.8, 5.32, 0.7, 8], ['creeper', 15.2, -10.5, 5.12, 0.7, 10], ['creeper', 15.3, -11.1, 4.72, 0.75, 15], ['mirrorbush', 15.5, -10.6, 3.2, 2.0, 16], ['leafy', 15.3, -11.7, 3.0, 2.0, 9]]);
  // the verge under the wall, and the green's daisies
  if (near) { for (let i = 0; i < 34; i++) { const u = 0.2 + 16 * chance(i * 3.7); if (Math.abs(u - 5.6) > 0.9) set(m, f, [[i % 3 ? 'tuft' : 'leafy', u, (u < 5.6 ? between(LEFT, u) : between(RIGHT, u)) + 0.5 + 0.3 * chance(i * 1.9), 2.98, 0.3 + 0.15 * chance(i * 5.1), i]]); } for (let i = 0; i < 44; i++) set(m, f, [['turfdaisies', -4 + 19 * chance(i * 2.3), 13.4 + 7 * chance(i * 4.9), 2.97, 0.9, i]]); }
}

// --- Green
export function greenGarden(m) {
  const f = G, fine = m.level > 1, y = 3.1;
  hedgeAlong(m, f, [[7.85, -0.3], [7.75, 4.6], [7.45, 8.6], [7.15, 14.6]], y - 0.1, { high: 1.38, wide: 1.55, tint: HEDGE, coat: 1.4, leaf: 1.1 });
  hedgeAlong(m, f, [[6.9, 15.2], [2, 15.8], [-3.2, 15.9]], y - 0.1, { high: 1.35, wide: 1.6, tint: HEDGE, coat: 1.2, leaf: 1.2 });
  panelFence(m, f, [[-3.9, -3.7], [-0.05, -2.6]], y, { high: 1.55, tones: GREY_BOARDS });
  cabbagePalm(m, f, 6.0, 7.7, y, 4.7, [[5.8, 7.5, 6.3, 1.3], [6.6, 7.6, 6.35, 1.3], [5.5, 8.2, 5.8, 1.1], [6.3, 8.3, 5.7, 1.1]], THIN); cabbagePalm(m, f, 6.2, 4.9, y, 4.6, [[6.2, 4.8, 5.75, 1.5]], THIN);
  growTall(m, 'green', true); if (m.level < 1) return;
  sunshade(m, S, 16.6, -13.1, y, { top: 2.95, r: 1.45 });
  if (!fine) return;
  flags(m, f, [[0.2, 0.06], [8.2, 0.06], [8.2, 1.25], [0.2, 1.5]], y + 0.03, 3);
  const [x, , z] = S.at(16.2, -12.9, 0), [u, o] = [(x + 687.7) * 0.6999 - (z + 5534.71) * 0.7142, (x + 687.7) * 0.7142 + (z + 5534.71) * 0.6999];
  ovalTable(m, f, u, o, 2.0, 1.1, y, 0.9); seats(m, f, u, o, y, [[u - 1.3, o - 0.5], [u - 0.9, o + 0.9], [u + 0.2, o + 1.35], [u + 1.25, o + 0.5], [u + 0.9, o - 0.9], [u - 0.3, o - 1.35]]);
  steamer(m, f, 3.9, 3.5, y, -0.5); steamer(m, f, 5.0, 4.3, y, -0.5); kettleGrill(m, f, 1.5, 0.75, y + 0.03); openAirer(m, S, 15.7, -10.4, y, 4.9, 1.15);
}

// --- Greenside and the cafe
export function greensideGarden(m) {
  const f = D, fine = m.level > 1, y = 3.03;
  hedgeAlong(m, f, [[0.35, 1.45], [5.5, 1.4]], y - 0.05, { high: 1.15, wide: 1.0, tint: HEDGE, coat: 1.5, leaf: 0.9 }); hedgeAlong(m, f, [[7.55, 1.25], [13.2, 1.15]], y - 0.05, { high: 1.25, wide: 1.1, tint: HEDGE, coat: 1.5, leaf: 0.9 });
  paintedFence(m, f, [[-8.6, 1.1], [-7.9, 3.8], [-0.9, 3.3]], y - 0.03, { high: 0.92, paint: FENCE, gap: 0.15, wide: 0.105 }); paintedFence(m, f, [[-2.4, 2.3], [-0.9, 2.2]], y, { high: 0.85, paint: FENCE, gap: 0.15 });
  paintedFence(m, f, [[11.75, -0.5], [13.6, -0.6]], y, { high: 1.15, paint: FENCE, gap: 0.13, wide: 0.11 });
  cabbagePalm(m, f, -5.0, 1.9, y, 5.2, [[-5.0, 1.9, 6.0, 1.9], [-4.4, 2.1, 5.75, 1.6], [-5.7, 1.7, 5.7, 1.6]], 0.11);
  growTall(m, 'greenside', true); if (m.level < 1) return;
  if (!fine) return;
  for (const [u, o] of [[-7.9, 3.8], [-0.9, 3.3]]) m.box(f, u - 0.05, u + 0.05, o - 0.05, o + 0.05, y - 0.2, 5.22, FENCE, { back: true });
  panelFence(m, f, [[-0.75, 2.75], [-0.1, 2.75]], y, { high: 0.95, tones: DARK }); panelFence(m, f, [[0.05, 1.5], [0.05, 2.7]], y, { high: 0.8, tones: DARK });
  brickPaving(m, f, 5.75, 6.85, 0.05, 2.0, y + 0.03); boulderLine(m, f, [[2.7, 2.4, 3.2], [3.6, 2.38, 3.22]], 2.85, 3.2, { size: 0.3, seed: 6, wide: 0.3 });
  for (const [u, o, l, w] of [[0.5, 6.3, 0.95, 0.75], [4.6, 7.5, 0.5, 0.35], [7.0, 8.1, 0.55, 0.36], [12.9, 10.9, 0.62, 0.46], [14.2, 13.2, 0.62, 0.46]]) drainCover(m, f, u, o, y + 0.02, l, w);
}

// --- Beach Cottage
export function beachTerrace(m) {
  const f = B, fine = m.level > 1, y = 3.07;
  picketGate(m, f, 0.14, 1.84, 0.34, 3.0, { high: 1.12, rise: 0.12, paint: WHITE, gap: 0.05 });
  lineWall(m, f, [[7.95, 0.35], [7.95, 3.3]], { foot: 2.7, top: [5.1, 4.95], wide: 0.45, seed: 5, how: RUBBLE, cap: COPE }); lineWall(m, f, [[7.95, 3.3], [8.1, 6.2]], { foot: 2.7, top: [4.7, 4.1], wide: 0.45, seed: 8, how: RUBBLE, cap: COPE });
  cabbagePalm(m, f, 0.0, 2.9, 2.9, 5.6, [[0.45, 2.95, 7.25, 1.5]], THIN); cabbagePalm(m, f, 7.0, 7.3, 3.2, 5.9, [[6.6, 7.1, 7.45, 1.5], [7.6, 7.6, 7.25, 1.5]], THIN); cabbagePalm(m, f, 9.4, 8.2, 3.4, 5.4, [[9.5, 8.3, 6.6, 1.4]], THIN);
  growTall(m, 'beachcottage', true); if (m.level < 1) return;
  if (!fine) return;
  m.box(f, 1.95, 4.15, 0.02, 1.95, 2.7, 3.13, STEP, { back: true }); m.box(f, 0.1, 1.95, 0.02, 1.9, 2.7, 3.04, STEP, { back: true }); m.box(f, 2.3, 3.0, 1.15, 1.65, 3.13, 3.145, IRON, { back: true });
  m.box(f, -0.05, 0.04, 2.0, 2.09, 2.7, 4.15, WHITE, { back: true });
  flags(m, f, [[1.95, 1.95], [4.2, 1.95], [7.65, 1.95], [7.65, 6.6], [1.6, 6.6]], y, 5, SAND); flags(m, f, [[6.15, 0.05], [7.7, 0.05], [7.7, 1.95], [6.15, 1.95]], y, 9, SAND);
  teakTable(m, f, 4.15, 4.8, 1.5, 0.95, y); m.mesh.bar(f.at(4.0, 4.85, y), f.at(4.0, 4.85, y + 2.35), 0.022, BARK, 7);
  { const [x, , z] = f.at(4.0, 4.85, 0), T = gloss(0x1f4a3c), near = m.level > 2; m.mesh.lathe({ x, z, sides: near ? 12 : 6, rings: [[0.15, y + 1.08], [0.17, y + 1.15], [0.13, y + 1.7], [0.07, y + 2.15], [0.02, y + 2.33]], ...T }); if (near) for (let i = 0; i < 8; i++) { const a = i * 0.785, p = (r, h) => [x + r * Math.cos(a), y + h, z + r * Math.sin(a)]; m.mesh.bar(p(0.16, 1.02), p(0.05, 2.2), 0.022, T, 4); } }
  seats(m, f, 4.15, 4.8, y, [[2.75, 4.6], [3.6, 5.95], [4.8, 5.95], [5.6, 4.9], [4.5, 3.75]]); slattedChest(m, f, 1.55, 2.8, 6.75, 7.5, y, 0.45); coveredGrill(m, f, 7.05, 0.75, y);
  // low dry walls round the terrace, with earth and plants behind them
  dryWall(m, f, [[0.7, 2.6, 2.7, 3.5], [0.75, 4.6, 2.7, 3.6], [0.9, 6.9, 2.7, 3.55]], -1, 13, 0.34); dryWall(m, f, [[0.9, 7.9, 2.7, 3.6], [3.4, 7.7, 2.7, 3.55], [7.7, 7.2, 2.7, 3.8]], -1, 17, 0.34);
  set(m, f, [['gazania', 6.9, 2.6, y, 0.7, 1], ['golddaisies', 7.3, 3.4, y, 0.75, 2], ['gazania', 7.0, 4.1, y, 0.75, 3], ['golddaisies', 7.3, 5.0, y, 0.8, 4], ['gazania', 7.0, 5.8, y, 0.7, 5], ['marigold', 4.3, 2.2, y, 0.65, 6], ['golddaisies', 5.0, 2.15, y, 0.6, 7], ['gazania', 5.7, 2.2, y, 0.55, 8], ['roundbush', 7.9, 4.8, 4.3, 0.8, 9], ['leafy', 7.95, 1.9, 4.95, 0.45, 10], ['silvermat', 7.95, 2.8, 4.9, 0.5, 11], ['leafy', 8.0, 5.7, 4.1, 0.6, 12]]);
}

// --- Shoreline
export function shorelineGarden(m) {
  const f = B, fine = m.level > 1, y = 3.0;
  cabbagePalm(m, f, 22.4, 1.2, 3.3, 5.9, [[22.0, 1.0, 9.9, 1.5], [21.3, 0.3, 9.1, 1.4], [22.9, 1.6, 9.5, 1.5], [22.7, 0.2, 8.8, 1.4], [21.4, 1.9, 8.3, 1.4], [23.4, 0.9, 8.5, 1.3], [22.3, 1.9, 7.7, 1.3], [21.1, 1.1, 7.5, 1.3]], 0.12); cabbagePalm(m, f, 24.3, 2.2, 3.4, 5.6, [[24.1, 2.2, 8.0, 1.4], [24.9, 2.7, 7.4, 1.4], [23.6, 2.6, 7.1, 1.3], [24.5, 1.5, 6.9, 1.3], [24.2, 3.0, 6.3, 1.2]], 0.12); cabbagePalm(m, f, 21.6, -1.6, 3.2, 5.2, [[21.4, -1.7, 7.2, 1.5], [22.2, -1.3, 6.6, 1.4]], 0.12);
  panelFence(m, f, [[20.35, 2.8], [23.7, 5.6]], 3.3, { high: 1.9, tones: DARK }); if (m.level < 1) { for (const [a, b, h, high, wide] of [[[10.3, 9.6], [17, 10], 4.8, 1.5, 3.4], [[17, 9.6], [24, 9.2], 4.1, 1.6, 4], [[23.8, 7], [28, 7], 4.4, 1.3, 3.4]]) hedgeAlong(m, f, [a, b], h, { high, wide, tint: HEDGE }); growTall(m, 'shoreline'); return; } growTall(m, 'shoreline', true); // from afar the gorse is three long mounds
  if (!fine) return;
  flags(m, f, [[8.3, 0.05], [15.7, 0.05], [15.7, 5.2], [8.5, 5.2]], y, 15, SAND); tiedParasol(m, f, 15.1, 3.2, y, 4.95); teakTable(m, f, 13.6, 3.2, 1.7, 0.95, y); seats(m, f, 13.6, 3.2, y, [[13.1, 4.1], [14.1, 4.1], [13.1, 2.3], [14.1, 2.3]]);
  dryWall(m, f, [[8.4, 5.6, 2.6, 3.7], [12, 5.9, 2.6, 3.6], [15.8, 5.7, 2.6, 3.6]], -1, 23, 0.36);
}
