// The stone store on the lane above the Turk's Head, St Agnes, and the lower end of the pub's garden beneath it, read from P1095 (from the garden, looking up) and P90 (from the air), with the laser survey.
// D: the gable with the doors, u from the corner over the garden to the lane, o out towards the pub. Heights are metres over mean sea level.
// Judged: the two sides no photograph shows, how the picnic tables stand behind one another. The blue board is drawn as far as the photograph can be read: what its second line says is not known.
import { fitted } from '../hewn.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, landTable, of, turnedAt } from '../kit/basics.js';
import { boardPicnic } from '../kit/furniture.js';
import { bigFlags, torSlab } from '../kit/ground.js';
import { deadBracken, grow, hangingGrass, leafMound, mat } from '../kit/planting.js';
import { bargeLine, bargeBoard, vergeBed } from '../kit/roofs.js';
import { gabledBlock, jambStones, laidWall } from '../kit/walls.js';
import { plankDoors } from '../kit/windows.js';
import { looseStone, wornPost } from '../kit/yardwalls.js';
import { corrugated } from '../kit.js';

const box = edged(0.006), D = new Frame(-1598.3, 1540.65, -0.5845, 0.8114), W = 3.82, LONG = 10.82, MID = 2.03, R = 12.64, EAVE = 11.57, FOOT = 8.6;
const TAWNY = [0xa08b70, 0x8f7a62, 0xae9a80, 0x7f6e5b, 0x9a8e7c, 0x84705c, 0xb4a48c, 0x8c8477, 0x937c64].map(lin), BEDDING = of('concrete', 0x7c6f5c), FAR = of('coursed', 0x94826b), BLOCKS = { high: [0.24, 0.46], long: [0.35, 0.85], slips: 0.4, joint: 0.022, out: 0.02, cell: 0.1, pale: 0.3, fit: true, tones: TAWNY, mortar: BEDDING, far: FAR };
const GREYED = [0x9b9c9a, 0x8a8c8c, 0xaaaaa5, 0x7d7f7f], BOARD = of('boards', 0x949491), DARK = of('boards', 0x35312d), EDGE = of('boards', 0x3a3a3b), NAVY = gloss(0x141a4c, 'navy', 110), CHALK = gloss(0xe3e5ea);
const DOORS = { u0: 0.79, u1: 3.33, y0: 9.72, y1: 11.72 };

function store(m) {
  const g = D.across(0, 0, 1), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, stone = (holes = [], blocks = []) => ({ worn: BLOCKS, holes, blocks, block: of('ashlar', 0x9a8a72) }), k = (R - EAVE) / MID, kr = (R - EAVE) / (W - MID + 0.06);
  gabledBlock(m, g, { u0: 0, u1: LONG, ridge: [MID, R], front: { o: W, eave: [W + 0.1, R - kr * (W + 0.1 - MID)] }, back: { o: 0, eave: [-0.1, EAVE - 0.1 * k] }, foot: FOOT, walls: { front: stone(), back: stone(), right: { ...stone(), verge: of('concrete', 0xb9b3a8) } }, over: [0.1, 0.07], cover: of('slate', 0x7b7069), slates: { slate: [0x7f726b, 0x8b7d74, 0x716761, 0x94867c, 0x796f69], growth: [0x8f8a5c, 0x9c8f72, 0xa79a86, 0x767a48], grown: lichen({ ridge: 0.3, all: 0.3, seed: 6 }), wide: 0.24, gauge: 0.17, thick: 0.02 }, crest: of('concrete', 0x857a6c), spout: null, barge: { look: EDGE, high: 0.13 }, seed: 5 });
  // the gable: a pier of great blocks either side of the doors, and level boards gone silver over them
  const roof = (u) => R - 0.05 - (u < MID ? k * (MID - u) : kr * (u - MID)), HEAD = 11.5; for (const [a, b, s] of [[0, DOORS.u0, 3], [DOORS.u1, W, 7]]) laidWall(m, D, { u0: a, u1: b, y0: FOOT, top: [[a, HEAD], [b, HEAD]] }, { worn: { ...BLOCKS, high: [0.4, 0.62], long: [0.36, 0.5] } }, 1, s);
  m.wall(D, { u0: 0, u1: W, o: -0.03, y0: HEAD, top: [[0, roof(0)], [MID, roof(MID)], [W, roof(W)]], look: near ? DARK : BOARD });
  if (near) for (let y = HEAD + 0.005, i = 0; y < R - 0.12; y += 0.175, i++) { const t = Math.min(y + 0.168, R - 0.09), a = Math.max(0, MID - (R - 0.07 - t) / k), b = Math.min(W, MID + (R - 0.07 - t) / kr), a0 = Math.max(0, MID - (R - 0.07 - y) / k), b0 = Math.min(W, MID + (R - 0.07 - y) / kr); m.flat(D, [[a0, 0.006 - 0.012 * (i % 2), y], [b0, 0.006 - 0.012 * (i % 2), y], [b, -0.01, t], [a, -0.01, t]], [0, 1, 0], of('boards', GREYED[(i * 3) % 4])); }
  if (some && !near) bargeLine(m, D, [[-0.1, EAVE - 0.1 * k + 0.05], [MID, R + 0.06], [W + 0.1, R - kr * (W + 0.1 - MID) + 0.05]], 0.045, 0.18, of('boards', GREYED[1])); // from further off, the roof's edge, or its ridge hangs in the air over the gable
  if (!some) { m.flat(D, [[DOORS.u0, 0.01, 9.5], [DOORS.u1, 0.01, 9.5], [DOORS.u1, 0.01, DOORS.y1], [DOORS.u0, 0.01, DOORS.y1]], [0, 1, 0], BOARD); return; }
  // two doors, each cut across like a stable's: the upper leaf shuts on the lower's rail
  if (!fine) m.wall(D, { u0: DOORS.u0, u1: DOORS.u1, o: -0.02, y0: 9.3, top: [[DOORS.u0, DOORS.y1], [DOORS.u1, DOORS.y1]], look: BOARD });
  else {
    m.wall(D, { u0: DOORS.u0, u1: DOORS.u1, o: -0.12, y0: 9.3, top: [[DOORS.u0, DOORS.y1], [DOORS.u1, DOORS.y1]], look: DARK }); for (const [y0, y1, hinge, s] of [[DOORS.y0, 10.8, 10.66, 2], [10.9, DOORS.y1, 11.6, 9]]) plankDoors(m, D, { u0: DOORS.u0, u1: DOORS.u1, y0, y1, deep: 0.03, leaves: [2.06], wide: 0.16, tones: GREYED, hinges: [hinge], seed: s });
    box(m, D, 0.82, 2.04, -0.02, 0.035, 10.79, 10.9, of('boards', 0xa9a396)); box(m, D, 2.09, 3.3, -0.02, 0.035, 10.79, 10.9, of('boards', 0x9d978b)); box(m, D, 0.74, 3.38, -0.1, 0.02, DOORS.y1, DOORS.y1 + 0.06, DARK);
    if (near) { const STRAP = of('boards', 0xc5beb0); for (const [u, a, b] of [[1.16, 11.02, 10.62], [1.9, 11.0, 10.58], [2.0, 10.95, 10.7], [2.3, 11.05, 10.74], [2.24, 10.84, 10.58], [3.02, 11.05, 10.56]]) m.mesh.bar(D.at(u, 0.05, a), D.at(u + 0.05 * Math.sin(u * 9), 0.05, b), 0.014, STRAP, 5); }
    for (let i = 0; i < 3; i++) looseStone(m, turnedAt(D, 0.25 + 0.3 * i, 0.25, 0.3 * i), 9.5, { l: 0.42, w: 0.3, h: 0.2 }, of('concrete', 0x94897a), i + 3);
  }
  // the blue board, high in the gable, with the strokes of its first line as the photograph has them and bare dashes for the second
  m.box(D, 1.53, 2.56, 0.02, 0.06, 11.71, 12.38, NAVY, { under: true, back: true });
  if (fine) { const s = (a, p, b, q, r = 0.013) => m.mesh.bar(D.at(a, 0.066, p), D.at(b, 0.066, q), r, CHALK, 4); for (const [a, p, b, q] of [[1.95, 12.25, 1.87, 12.26], [1.87, 12.26, 1.84, 12.19], [1.84, 12.19, 1.93, 12.14], [1.93, 12.14, 1.92, 12.07], [1.92, 12.07, 1.83, 12.06], [2.01, 12.26, 2.0, 12.06], [2.1, 12.25, 2.1, 12.06], [2.0, 12.15, 2.1, 12.16], [2.15, 12.06, 2.2, 12.26], [2.2, 12.26, 2.25, 12.06], [2.17, 12.13, 2.23, 12.13], [2.3, 12.26, 2.29, 12.05], [2.38, 12.27, 2.38, 12.05], [2.29, 12.15, 2.38, 12.16]]) s(a, p, b, q); if (near) for (let i = 0, u = 1.83; u < 2.39; i++) { const l = 0.03 + 0.035 * ((i * 0.618) % 1); s(u, 11.95, u + l, 11.955, 0.009); u += l + 0.035; } }
  // a white-framed light in the slope over the garden, near the far end
  { const o = 1.25, e = 0.55, y = (v) => R - k * (MID - v); m.flat(g, [[8.3, o, y(o) + 0.06], [9.0, o, y(o) + 0.06], [9.0, e, y(e) + 0.06], [8.3, e, y(e) + 0.06]], [0, -k, 1], gloss(0xe9eae6)); if (fine) m.flat(g, [[8.37, o - 0.07, y(o - 0.07) + 0.068], [8.93, o - 0.07, y(o - 0.07) + 0.068], [8.93, e + 0.07, y(e + 0.07) + 0.068], [8.37, e + 0.07, y(e + 0.07) + 0.068]], [0, -k, 1], gloss(0x5b6a72, 'blue', 30)); }
  for (const [o, y] of [[-0.1, EAVE - 0.1 * k], [W + 0.1, R - kr * (W + 0.1 - MID)]]) vergeBed(m, g, LONG + 0.02, [[MID, R + 0.01], [o, y + 0.01]], { w: 0.16, look: { ...of('concrete', 0xc4beb2), whole: true }, side: 1 });
}

// The ground as the survey has it beside the store, for what is laid on it: [u across, o out].
const LAND = landTable([-4, -3, -2, -1, 0, 1, 2, 3, 4, 5], [-2, 0, 2, 4, 6, 8, 10, 12, 14], [[7.3, 7.9, 9.0, 9.6, 10.3, 11.0, 11.0, 10.9, 10.9, 11.0], [7.1, 7.3, 8.2, 9.1, 9.6, 9.9, 10.1, 10.2, 10.3, 10.5], [7.0, 7.3, 7.6, 8.2, 9.1, 9.5, 9.7, 9.9, 10.2, 10.4], [7.2, 7.5, 7.7, 7.9, 9.2, 9.5, 9.6, 9.8, 10, 10.1], [7.3, 7.6, 7.7, 7.8, 8.6, 9.3, 9.5, 9.6, 9.8, 9.9], [7, 7.4, 7.5, 7.6, 8, 8.8, 9.3, 9.5, 9.6, 9.6], [6.7, 7.1, 7.3, 7.4, 7.6, 8, 8.7, 9.2, 9.3, 9.4], [6.5, 6.7, 7, 7.2, 7.4, 7.7, 8.4, 8.9, 9.1, 9.2], [6.4, 6.6, 6.8, 7, 7.3, 7.6, 8.1, 8.6, 8.9, 9]]);
const BROW = [[0.95, 1.7, 9.35], [0.34, 2.5, 9.5], [0.24, 4.2, 9.58], [0.27, 7.0, 9.52], [0.5, 8.8, 9.5], [0.76, 10.5, 9.42], [1.08, 11.5, 9.2], [1.35, 12.25, 8.95], [1.6, 12.55, 8.6]];
const edge = (o) => { let i = 1; while (i < BROW.length - 1 && o > BROW[i][1]) i++; const [a, p] = BROW[i - 1], [b, q] = BROW[i]; return a + ((b - a) * Math.min(1, Math.max(0, (o - p) / (q - p)))); }; // where that line stands, so far out
// The dry wall that holds the grass before the store up over the garden, under a thatch of old grass; the gatepost at its near end and the low wall beyond.
const RUBBLE = { lay: fitted, size: [0.25, 0.17], big: 0.2, small: 0.5, joint: 0.034, out: 0.045, cell: 0.12, pale: 0.35, tones: [0x8c8578, 0x9d9586, 0x777065, 0xaaa191, 0x83735f, 0x928a7a, 0x6c675d].map(lin), mortar: of('render', 0x4a4033), far: of('dry', 0x857a66) };
function terrace(m) {
  const near = m.level > 2, fine = m.level > 1, run = (line, foot, seed) => { for (let i = 1; i < line.length; i++) { const [a, p, t] = line[i - 1], [b, q, e] = line[i], A = D.at(a, p, 0), B = D.at(b, q, 0), L = Math.hypot(B[0] - A[0], B[2] - A[2]), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]); laidWall(m, g, { u0: 0, u1: L, y0: foot, top: [[0, t], [L, e]] }, { worn: RUBBLE }, 1, seed + i * 5); } };
  run(BROW, 7.2, 20); hangingGrass(m, D, BROW.slice(1), { drop: [0.45, 1.75], bare: 0.18, many: 760, green: 0.14, seed: 4 });
  const top = (o) => { let i = 1; while (i < BROW.length - 1 && o > BROW[i][1]) i++; const [, p, y] = BROW[i - 1], [, q, z] = BROW[i]; return y + (z - y) * Math.min(1, Math.max(0, (o - p) / (q - p))); };
  // the turf behind its edge, from the store's door to the gatepost
  const g = D.across(0, 0, 1); mat(m, g, [-12.4, -1.9], (u) => edge(-u) + 0.05, (u) => edge(-u) + 2.3, (u, o) => { const t = (o - edge(-u)) / 2.3; return (top(-u) - 0.02) * (1 - t) + t * (LAND(o, -u) - 0.06); }, { rough: 0.22, thick: 150, tall: 0.75, long: 0.2, leaf: 0.5, leaves: [0x5d7430, 0x6d8438, 0x7d8a48, 0x4d6328], under: [0x53642c, 0x6a6f3c, 0x455524], blades: [0x7a8a42, 0xa0905a, 0x66803a, 0x8f9a50] });
  wornPost(m, D, 1.78, 12.72, 7.5, 8.62, { wide: 0.3, deep: 0.3, hex: 0x8f887c, seed: 3 }); if (fine) { const CAP = { o0: 0.24, o1: -0.24, lean: 0, round: 0.9, rough: 0.05, lichen: 0.6, tones: [0xa7a498, 0xb5b3a4] }, c = turnedAt(D, 1.78, 12.72, 0.3); torSlab(m, c, [[-0.3, 8.6], [0.24, 8.58], [0.3, 8.7], [0.12, 8.82], [-0.2, 8.82], [-0.34, 8.72]], { ...CAP, n: 4 }); torSlab(m, c, [[0.22, 8.52], [0.62, 8.55], [0.72, 8.68], [0.52, 8.8], [0.3, 8.78], [0.2, 8.64]], { ...CAP, n: 9 }); }
  run([[2.0, 12.75, 8.5], [3.4, 12.9, 8.62]], 7.3, 60); if (fine) for (let i = 0; i < 4; i++) looseStone(m, turnedAt(D, 2.3 + 0.36 * i, 12.6 + 0.035 * i, 0.3 * (i % 3) - 0.3), 8.42 + 0.03 * i, { l: 0.42, w: 0.36, h: 0.24 }, of('concrete', [0x98917f, 0x857e70, 0xa39c8b][i % 3]), i + 20); if (near) hangingGrass(m, D, [[2.7, 12.72, 8.62], [3.4, 12.86, 8.72]], { drop: [0.1, 0.5], bare: 0.45, many: 260, green: 0.6, seed: 12 });
}

// Below it: silver picnic tables on the grass and on old flags, a boulder stood on end, the stump of an older wall under turf, two old sheets against it, the brown thicket at the store's side.
const SHELF = landTable([-5.2, -4, -2.9, -2.2, 0, 2, 2.3], [-1, 4, 8, 12, 16, 19], [[6.9, 7.0, 7.2, 7.3, 7.3, 7.3, 7.3], [6.5, 7.1, 7.3, 7.36, 7.3, 7.3, 7.3], [6.3, 6.9, 7.2, 7.32, 7.3, 7.3, 7.3], [5.9, 6.5, 6.95, 7.27, 7.3, 7.32, 7.32], [6.1, 6.65, 7.1, 7.36, 7.42, 7.42, 7.42], [6.3, 7.0, 7.3, 7.42, 7.42, 7.42, 7.42]]), TURF = { rough: 0.14, thick: 130, tall: 0.4, long: 0.17, leaf: 0.45, leaves: [0x4c6c2a, 0x587632, 0x425f26, 0x6d7f3e], under: [0x46662a, 0x55702e, 0x3c5824], blades: [0x5f7c36, 0x85904c, 0x50702e, 0xa09a60] };
const THICKET = [0x8a6a4a, 0x7a5a40, 0x9a7a58, 0x6b5138, 0x90805a, 0x6f7a42].map((c) => of('render', c)), GREENER = [0x5d7038, 0x6f7f44, 0x7a6a44, 0x4c5f2e, 0x8a7a50].map((c) => of('render', c)), CREEPER = [0x2f4526, 0x3a532c, 0x466035, 0x26391f, 0x6a3a30].map((c) => of('render', c)), THORN = of('render', 0x3a2c22), OLDWALL = [[-4.75, 0.7, 7.1, 8.25], [-4.3, 2.3, 7.0, 8.35], [-3.6, 4.2, 7.2, 8.45], [-3.0, 6.0, 7.5, 8.35], [-2.8, 7.2, 7.5, 7.95]];
function garden(m) {
  const near = m.level > 2, fine = m.level > 1, at = (u, o, y) => { const [x, , z] = D.at(u, o, 0); return [x, z, y]; };
  for (const [u, o, y, r, h, s] of [[-1.5, -1.6, 8.6, 1.25, 2.0, 2], [-2.1, -3.6, 8.2, 1.4, 2.2, 5], [-1.9, -6.0, 8.6, 1.3, 2.0, 7], [-4.6, -6.2, 7.7, 1.5, 1.7, 4], [-5.9, -7.8, 7.3, 1.5, 1.6, 9]]) leafMound(m, at(u, o, y), r, h, { looks: THICKET, many: 900, size: 0.07, core: 0.78, loose: 2, inside: THORN, afar: THICKET, seed: s });
  for (const [u, o, y, r, h, s] of [[-0.55, 0.6, 7.9, 1.05, 2.0, 12], [-0.2, 2.0, 7.6, 0.8, 1.75, 14], [-1.5, 1.2, 7.4, 0.95, 1.0, 16]]) leafMound(m, at(u, o, y), r, h, { looks: GREENER, many: 1000, size: 0.07, core: 0.8, loose: 2, inside: THORN, afar: GREENER, seed: s });
  for (let i = 0; i < 7; i++) leafMound(m, at(7.5 + 0.35 * (i % 2), -6 + i * 2.1, LAND(5, -6 + i * 2.1) + 0.5), (1.0 + 0.12 * (i % 3)) * (m.level < 1 ? 1.25 : 1), 1.5 + 0.25 * ((i * 2) % 3), { looks: THICKET, many: 600, size: 0.075, core: 0.78, loose: 2, inside: THORN, afar: THICKET, seed: 70 + i });
  for (const [u, o, y, r, h, s] of [[4.2, -0.35, 9.9, 0.42, 1.9, 22], [4.35, 0.15, 9.9, 0.45, 1.25, 23]]) leafMound(m, at(u, o, y), r, h, { looks: CREEPER, many: 1500, size: 0.06, core: 0.75, loose: 2, inside: THORN, afar: CREEPER, seed: s });
  if (m.level < 1) return;
  for (let i = 1; i < OLDWALL.length; i++) { const [a, p, f0, t] = OLDWALL[i - 1], [b, q, f1, e] = OLDWALL[i], A = D.at(a, p, 0), B = D.at(b, q, 0), L = Math.hypot(B[0] - A[0], B[2] - A[2]), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), w = { u0: 0, u1: L, y0: Math.min(f0, f1) - 0.4 }; laidWall(m, g, { ...w, o: 0.3, top: [[0, t], [L, e]] }, { worn: RUBBLE }, 1, i * 7); laidWall(m, g.back(L, 0), { ...w, o: 0.3, top: [[0, e], [L, t]] }, { worn: { ...RUBBLE, cell: 0.4 } }, 1, i * 7 + 3); if (i === OLDWALL.length - 1) laidWall(m, g.across(L, 0, 1), { u0: -0.3, u1: 0.3, y0: 7.1, top: [[-0.3, e], [0.3, e]] }, { worn: RUBBLE }, 1, 51); m.flat(g, [[0, 0.3, t], [L, 0.3, e], [L, -0.3, e], [0, -0.3, t]], [0, 0, 1], of('render', 0x6f6a45)); }
  hangingGrass(m, D, OLDWALL.map(([u, o, , y]) => [u + 0.28, o - 0.12, y]).reverse(), { drop: [0.1, 0.5], bare: 0.35, many: 420, green: 0.5, seed: 31 });
  if (fine) { for (let i = 0; i < 22; i++) { const t = (i / 22) * 3.99, k = Math.floor(t), e = t - k, [a, p, , h] = OLDWALL[k], [b, q, , v] = OLDWALL[k + 1]; looseStone(m, turnedAt(D, a + (b - a) * e + 0.28 * Math.sin(i * 2.7), p + (q - p) * e, i * 1.3), h + (v - h) * e - 0.06, { l: 0.36 + 0.16 * ((i * 0.618) % 1), w: 0.3, h: 0.18 + 0.1 * ((i * 0.37) % 1) }, of('concrete', [0x9d9688, 0xaca596, 0x8a8375][i % 3]), i + 40); } }
  // the garden's grass, level under the tables and falling to the shore
  { const g = D.across(0, 0, 1), rim = (o) => edge(o) + 0.06; mat(m, g, [-15.6, 1.0], () => -5.2, (u) => (u < -12.6 ? 2.2 : rim(-u)), (u, o) => SHELF(o, -u), TURF); mat(m, g, [-20.0, -15.6], () => -4.8, () => -1.7, (u, o) => SHELF(o, -u), TURF); }
  corrugated(m, turnedAt(D, -5.5, -0.9, 0.5), { u0: -0.9, u1: 0.9, o0: -0.12, y0: 8.0, o1: 0.1, y1: 7.2 }, of('sheet', 0x3b4044), { pitch: 0.076, deep: 0.02, seed: 2 });
  bigFlags(m, D, -1.75, 2.1, 15.6, 20.4, 7.49, [0xa3937c, 0x94866f, 0xaf9f88, 0x877a66].map((c) => of('concrete', c)), { size: 0.75, deep: 0.35, seed: 6 });
  if (!fine) return;
  for (const [u, o, y, turn, s] of [[0.15, 17.25, 7.5, 0.0, 1], [-1.15, 12.75, 7.3, 0.06, 2], [-1.28, 9.72, 7.3, 0.14, 3], [-2.1, 5.65, 7.34, 0.5, 4], [2.15, 1.9, 9.72, -0.12, 5], [2.75, 3.75, 9.72, 0.3, 6]]) boardPicnic(m, D, u, o, y, { turn, seed: s, long: s === 1 ? 1.95 : 1.55 });
  torSlab(m, turnedAt(D, -1.62, 15.1, 0.1), [[-0.34, 7.0], [0.32, 7.0], [0.3, 7.8], [0.27, 8.3], [0.06, 8.43], [-0.17, 8.4], [-0.25, 8.0], [-0.33, 7.6]], { o0: 0.26, o1: -0.24, lean: 0.06, round: 0.5, rough: 0.03, lichen: 0.9, tones: [0x9f9b90, 0x8d887d, 0xaaa69b], n: 5 });
  const RUST = of('concrete', 0x3f2a22); for (const [u, o] of [[-2.3, 16.0], [-1.84, 15.75], [-1.6, 15.5]]) m.mesh.bar(D.at(u, o, 7.0), D.at(u + 0.02, o, 7.86), 0.042, RUST, near ? 10 : 5); for (const [u, o, l, s] of [[-1.45, 15.6, 0.5, 2], [-1.85, 16.05, 0.42, 5], [-2.7, 15.9, 0.36, 8]]) looseStone(m, turnedAt(D, u, o, l * 3), 7.3, { l, w: l * 0.8, h: 0.2 }, of('concrete', 0x948c7f), s);
  for (const [u, o, w, n] of [[-3.0, 12.5, 0.85, 3], [-3.5, 12.25, 0.65, 8]]) torSlab(m, turnedAt(D, u, o, 0.3), [[-0.5, 6.5], [0.5, 6.5], [0.48, 6.95], [0.15, 7.2], [-0.25, 7.12], [-0.5, 6.85]].map(([a, y]) => [a * w, y]), { o0: 0.3, o1: -0.3, lean: 0.3, round: 0.7, rough: 0.1, lichen: 0.3, tones: [0x7a7267, 0x8b8276], n });
  if (near) grow(m, 'turksstore');
}

export const TURKS_STORE = { 234967152: built(store, terrace, garden) };
