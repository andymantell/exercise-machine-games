// Moonrock, Bryher: a tall old house of brown granite with a low wing of blue boards on a stone foot, by the bend of the lane (OpenStreetMap 232369164). Read from P564 (from its gate) and P268 (from the lane below, 2015);
// both cameras were solved together with the houses above and below it and the laser survey: corners fall within 3 pixels.
// T: along the tall house's front from its west corner; G: along the wing's front, which turns some ten degrees off it; o out towards the lane. Heights are metres over mean sea.
// Judged: everything behind and the west end, which no photograph shows (the flat-roofed part at the back is the survey's and the map's shape, without windows). The board on the pier reads on beyond "NEW P" in P564, and the rest can't be seen: flowers hang over it.
import { block, chance } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, flipped, gloss, hexes, of, outward } from '../kit/basics.js';
import { slackWire, steppedPole } from '../kit/fittings.js';
import { barrelGrill, milkChurn, plankBench } from '../kit/furniture.js';
import { lettering } from '../kit/lettering.js';
import { grow } from '../kit/planting.js';
import { bargeLine, crest, slatePitch } from '../kit/roofs.js';
import { backBlock, battenBoards, OLD_RUBBLE, wallFace, wallFlank, wallRear } from '../kit/walls.js';
import { cementTopped, crossGate } from '../kit/yardwalls.js';

export const T = new Frame(-2119.17, -5113.62, 0.9997, 0.0229), G = new Frame(-2112.97, -5113.66, 0.9858, -0.1682);
const LT = 6.43, LG = 5.1, FOOT = 22.3, MID = -2.33, RIDGE = 28.62, EAVE = 26.95, REAR = -4.2, BACK = 27.35; // the tall house; its roof falls short behind
const GMID = -2.4, GRIDGE = 27.03, GEAVE = 25.7, GREAR = -4.3, GBACK = 25.86, BOARDS = 24.37, YARD = 23.1;
// Brown granite in pale tan pointing
export const TAN = { ...OLD_RUBBLE, tones: hexes([0x8f8266, 0x9c8d6e, 0x7f745e, 0xa39676, 0x877760, 0x94876f, 0x8a7a58, 0x757064]), look: of('coursed', 0x968a70), mortar: of('concrete', 0xa5977a), high: [0.1, 0.28], long: [0.16, 0.56], joint: 0.01, split: 0.34 };
// The same stones laid nearly dry, for the yard's wall
const DRY = { ...TAN, tones: hexes([0x8a7d64, 0x978a70, 0x7a705e, 0xa08f6c, 0x6f6a60, 0x8f7c58]), mortar: of('concrete', 0x665b49), high: [0.08, 0.21], long: [0.18, 0.55], joint: 0.008, rough: 0.012, swell: 0.02 };
const QUOIN = [0x8b8069, 0x7e7460, 0x968a72].map((c) => of('concrete', c)), BLUE = of('render', 0x7c97ae), PAINT = gloss(0x87a2b7, 'blue', 120), BLACK = gloss(0x1b1d1f, 'black'), SLATE = of('slate', 0x5f6668), CEMENT = of('concrete', 0xa59d8c), GREYWHITE = gloss(0xb4bcc0, 'grey', 140);
const GREY = { slate: [0x666b69, 0x5c6160, 0x70746f, 0x626763], growth: [0x8d8a5c, 0x7f7d58, 0x989066, 0x857b4c] }, BROWN = { slate: [0x66655e, 0x71706a, 0x5c5b55, 0x787568], growth: [0x857044, 0x8f7c50, 0x7b6f4c, 0x9a7a3e] };
const LOBSTER = [772,603,721,710,702,681,751,558,689,675,650,626,636,593,612,621,612,608,618,528,567,592,558,519,510,521,558,519,517,546,558,519,510,521,517,483,468,447,498,430,475,463,498,430,468,447,468,425,517,483,498,430,558,519,622,518,601,506,608,489,622,518,620,479,667,484,636,385,629,448,591,398,591,398,591,385,636,385,609,316,601,344,601,327,625,364,609,316,644,316,636,385,659,326,674,360,636,385,687,371,702,411,705,444,719,466,716,499,716,499,733,504,733,523,733,523,750,544,751,558,751,558,768,574,772,603,842,611,826,593,842,589,807,617,842,611,817,646,786,617,778,720,742,720,721,710,772,603,742,720,612,621,636,593,650,626,558,519,567,592,535,571,475,463,498,430,490,473,620,479,622,518,608,489,629,448,636,385,657,463,601,344,609,316,625,364,657,463,702,411,705,444,650,626,733,523,751,558,842,611,807,617,826,593,778,720,786,617,789,710,733,523,650,626,636,593,517,546,558,519,535,571,490,473,498,430,510,473,632,582,622,518,667,484,687,371,636,385,674,360,659,326,625,364,644,316,636,385,702,411,657,463,702,681,751,558,772,603,786,617,807,617,817,646,751,558,702,681,689,675,498,430,517,483,510,473,659,326,636,385,625,364,667,478,705,444,716,499,789,710,786,617,817,646,567,592,618,528,617,587,657,463,705,444,667,478,742,720,772,603,786,617,617,587,618,528,625,577,667,484,667,478,716,499,733,523,636,593,716,499,625,577,618,528,632,582,632,582,667,484,716,499,716,499,636,593,632,582,622,518,632,582,618,528];
const light = (u0, u1, y0, y1, split, grid, more) => ({ u0, u1, y0, y1, style: { split, ...(grid && { grid }) }, make: 'casement', paint: PAINT, frame: 0.065, deep: 0.17, sill: false, ajar: false, ...more });
const slab = (m, f, ...q) => block(m, f, ...q, { c: 0.02, back: true });
// Single big stones down a corner, lying this way and that by turns
function quoins(m, f, u, way, o, y0, y1, seed) { if (m.level < 2) return; for (let y = y0, i = 0; y < y1 - 0.1; i++) { const h = Math.min(y1 - y, 0.24 + 0.2 * chance(seed + i * 3.1)), long = i % 2 ? 0.5 + 0.2 * chance(seed + i) : 0.26, a = u - way * long, t = 0.9 + 0.2 * chance(seed + i * 5), c = QUOIN[i % 3]; slab(m, f, Math.min(a, u + way * 0.015), Math.max(a, u + way * 0.015), i % 2 ? o - 0.24 : o - 0.6, o + 0.014, y + 0.008, y + h - 0.008, { ...c, color: c.color.map((v) => v * t) }); y += h; } }
// Long stones over openings: [u0, u1, y0, y1]
const lintels = (m, f, o, list) => { if (m.level > 1) list.forEach(([a, b, p, q], i) => slab(m, f, a, b, o - 0.12, o + 0.02, p, q, QUOIN[i % 3])); };

function tall(m) {
  const fine = m.level > 1, near = m.level > 2, some = m.level > 0.5;
  const up = light(2.42, 3.36, 25.66, 26.67, [0.5], [1, 2], { ajar: 1 }), slit = light(4.42, 5.05, 23.86, 24.87, [], [1, 1], { deep: 0.3, paint: BLACK }), door = { u0: 2.42, u1: 3.44, y0: 23.1, y1: 24.86, style: 'door', leaf: 'half', panes: [1, 1], paint: PAINT, frame: PAINT, deep: 0.2, sill: false, step: false, lock: 'right', metal: BLACK };
  wallFace(m, T, { u0: 0, u1: LT, y0: FOOT, top: [[0, EAVE], [LT, EAVE]], holes: some ? [up, door, slit] : [], stone: TAN, seed: 4 });
  lintels(m, T, 0, [[2.25, 3.62, 24.87, 25.1], [4.3, 5.2, 24.88, 25.08], [2.3, 3.5, 26.68, 26.88]]); if (fine) { m.box(T, 2.34, 3.44, -0.14, 0.05, 25.61, 25.66, SLATE, { under: true }); slab(m, T, 2.3, 3.6, -0.15, 0.25, 22.9, 23.1, CEMENT); }
  quoins(m, T, LT, 1, 0, 22.9, EAVE - 0.05, 7); quoins(m, T, 0, -1, 0, 22.7, EAVE - 0.05, 9);
  const top = [[REAR, BACK - 0.02], [MID, RIDGE - 0.02], [0, EAVE + 0.02]], slot = light(-2.85, -2.02, 27.15, 27.5, [], null, { deep: 0.14 });
  const E = wallFlank(m, T, LT, 1, { o0: REAR, o1: 0, y0: FOOT, top, holes: some ? [slot] : [], stone: TAN, seed: 11 }); lintels(m, E.g, 0, [[1.84, 3.1, 27.51, 27.63]]);
  wallFlank(m, T, 0, -1, { o0: REAR, o1: 0, y0: FOOT, top, stone: TAN, seed: 17 }); wallRear(m, T, { u0: 0, u1: LT, o: REAR, y0: 23.4, top: [[0, BACK], [LT, BACK]], stone: TAN, seed: 23 });
  slatePitch(m, T, { u0: -0.08, u1: LT + 0.08, top: [MID, RIDGE + 0.05], foot: [0.14, EAVE - 0.03], kind: GREY, grown: lichen({ ridge: 0.3, all: 0.1, seed: 3 }), seed: 3, fascia: PAINT, high: 0.17, spout: BLACK, gauge: 0.18, wide: 0.25 });
  slatePitch(m, T, { u0: -0.08, u1: LT + 0.08, top: [MID, RIDGE + 0.05], foot: [REAR - 0.12, BACK - 0.03], kind: GREY, seed: 5, fascia: PAINT, spout: BLACK, gauge: 0.18, wide: 0.25 });
  if (fine) { const n = near ? 15 : 4; for (let i = 0; i < n; i++) crest(m, T, [-0.08 + ((LT + 0.16) * i) / n, MID, RIDGE + 0.06], [-0.08 + ((LT + 0.16) * (i + 0.98)) / n, MID, RIDGE + 0.06], of('concrete', [0x7d7a68, 0x8a8467, 0x74705f][i % 3]), 0.085); }
  // slates hung under the verges, each a hand long
  for (const [u, way] of [[LT, 1], [0, -1]]) { const { g, s } = outward(T, u, way), line = [[REAR - 0.1, BACK - 0.05], [MID, RIDGE + 0.05], [0.13, EAVE - 0.02]].map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]); if (!fine) { bargeLine(m, g, line, 0.05, 0.2, SLATE); continue; }
    for (let i = 1; i < 3; i++) { const [a, p] = line[i - 1], [b, q] = line[i], n = near ? Math.round(Math.hypot(b - a, q - p) / 0.34) : 1; for (let k = 0; k < n; k++) { const t0 = k / n, t1 = (k + 1) / n - 0.0015, at = (t) => [a + (b - a) * t, p + (q - p) * t], v = 0.85 + 0.3 * chance(k * 3 + i + u), O = 0.04 + 0.003 * chance(k + i); bargeLine(m, g, [at(t0), at(t1)], O, 0.2, { ...SLATE, color: SLATE.color.map((c) => c * v) }); } } }
  m.pipe(T, 0.12, 0.02, 22.9, EAVE - 0.15, BLACK);
  backBlock(m, T, -2.2, 5.2, -7.35, REAR, 25.95, 25.95, TAN.look, { foot: 23.4, roof: of('concrete', 0x85868a) }); // behind, under the bank: the survey's flat roof
}

function wing(m) {
  const fine = m.level > 1, some = m.level > 0.5, P = 0.05, { g, s } = outward(G, LG, 1);
  // the stone foot, and the boards that hang over it
  wallFace(m, G, { u0: -0.1, u1: LG, y0: FOOT, top: [[-0.1, BOARDS + 0.02], [LG, BOARDS + 0.02]], stone: TAN, seed: 31 }); wallFlank(m, G, LG, 1, { o0: -0.6, o1: 0, y0: FOOT, top: BOARDS, stone: TAN, seed: 37 }); quoins(m, G, LG, 1, 0, 22.9, 24.3, 41);
  const one = light(0.72, 1.28, 24.47, 25.45, [], [1, 2], { deep: 0.06 }), three = light(2.82, 4.3, 24.47, 25.45, [0.33, 0.67], [1, 2], { deep: 0.06, ajar: 0 }), side = light(-2.47, -1.92, 24.6, 25.5, [], [1, 2], { deep: 0.06 });
  battenBoards(m, G, { u0: -0.1, u1: LG + P, o: P, y0: BOARDS, top: [[-0.1, GEAVE + 0.02], [LG + P, GEAVE + 0.02]], holes: some ? [one, three] : [], look: BLUE, seed: 3, from: 0.06 });
  const roof = (o) => GRIDGE - (o > GMID ? ((GRIDGE - GEAVE) * (o - GMID)) / -GMID : ((GRIDGE - GBACK) * (GMID - o)) / (GMID - GREAR)) - 0.02, line = (...os) => os.map((o) => [s * o, roof(o)]).sort((p, q) => p[0] - q[0]);
  battenBoards(m, g, { u0: -P, u1: 0.5, o: P, y0: BOARDS - 0.03, top: [[-P, roof(0)], [0.5, roof(-0.5)]], look: BLUE, seed: 5, from: 0.12 }); battenBoards(m, g, { u0: 0.5, u1: -GREAR, o: P, y0: 23.8, top: line(-0.5, GMID, GREAR), holes: some ? flipped(s, [side]) : [], look: BLUE, seed: 7, from: 0.5 });
  m.flat(G, [[-0.1, 0, BOARDS], [LG + P, 0, BOARDS], [LG + P, P, BOARDS], [-0.1, P, BOARDS]], [0, 0, -1], BLUE); m.flat(g, [[0.5, 0, 23.8], [-GREAR, 0, 23.8], [-GREAR, P, 23.8], [0.5, P, 23.8]], [0, 0, -1], BLUE); m.flat(g, [[0.5, 0, 23.8], [0.5, P, 23.8], [0.5, P, BOARDS], [0.5, 0, BOARDS]], [-1, 0, 0], BLUE);
  const B = G.back(0, 0); battenBoards(m, B, { u0: -LG - P, u1: -0.9, o: -GREAR, y0: 23.4, top: [[-LG - P, GBACK], [-0.9, GBACK]], look: BLUE, seed: 9 });
  m.box(g, 0.5, -GREAR, -0.3, 0.02, 22.6, 23.8, CEMENT); m.box(g, 0.45, 2.9, 0.02, 0.3, 22.7, 23.42, CEMENT); if (fine) m.box(g, 2.9, 4.6, 0.02, 0.7, 22.9, 23.62, CEMENT); // plinth and steps
  slatePitch(m, G, { u0: -0.2, u1: LG + 0.14, top: [GMID, GRIDGE + 0.05], foot: [0.16, GEAVE - 0.06], kind: BROWN, grown: lichen({ ridge: 0.28, all: 0.09, right: 0.2, seed: 8 }), seed: 8, fascia: BLUE, high: 0.12, spout: BLACK, gauge: 0.15, wide: 0.24 });
  slatePitch(m, G, { u0: 0.4, u1: LG + 0.14, top: [GMID, GRIDGE + 0.05], foot: [GREAR - 0.14, GBACK - 0.06], kind: BROWN, seed: 12, fascia: BLUE, high: 0.12, spout: BLACK, gauge: 0.15, wide: 0.24 });
  if (fine) crest(m, G, [0.4, GMID, GRIDGE + 0.06], [LG + 0.14, GMID, GRIDGE + 0.06], of('concrete', 0x77705c), 0.07);
  bargeLine(m, g, [[-0.16, GEAVE - 0.05], [-GMID, GRIDGE + 0.04], [-GREAR + 0.14, GBACK - 0.05]], 0.13, 0.05, of('boards', 0x5d5a50));
  if (!fine) return;
  // lead where its roof meets the tall house, laid up the stones
  const E = outward(T, LT, 1).g, lead = of('render', 0x8d98a2), at = ([u, o, y]) => { const [x, , z] = G.at(u, o, 0); return [(x - E.x) * E.t[0] + (z - E.z) * E.t[1], y]; }; for (const [p, q] of [[[0.1, 0.1, GEAVE], [0.5, GMID, GRIDGE + 0.06]], [[0.5, GMID, GRIDGE + 0.06], [0.9, GREAR, GBACK + 0.05]]]) { const [a, y] = at(p), [b, z] = at(q); m.flat(E, [[a, 0.03, y - 0.05], [b, 0.03, z - 0.05], [b, 0.03, z + 0.13], [a, 0.03, y + 0.13]], [0, 1, 0], lead); }
  for (const [a, b, y] of [[0.66, 1.34, 24.47], [2.74, 4.38, 24.47]]) m.box(G, a, b, 0, P + 0.07, y - 0.05, y, PAINT, { under: true }); m.box(g, 1.85, 2.55, 0, P + 0.07, 24.55, 24.6, PAINT, { under: true });
  for (const [f, a, b, y] of [[G, 0.85, 1.15, 25.4], [G, 2.95, 3.2, 25.4], [G, 3.95, 4.2, 25.4], [g, 2.05, 2.35, 25.45]]) m.box(f, a, b, P, P + 0.025, y - 0.015, y + 0.015, of('boards', 0x5b4636), { under: true }); // vents over the lights
  for (const u of [1.77, 2.3]) { m.box(g, u - 0.055, u + 0.055, P, P + 0.05, 25.98, 26.13, gloss(0xd8d3c2), { under: true }); m.box(g, u - 0.025, u + 0.025, P + 0.05, P + 0.056, 26.0, 26.11, of('render', 0x6b675c)); }
  for (let u = 0.5; u < LG; u += 0.95) m.box(G, u, u + 0.03, P, 0.2, GEAVE - 0.19, GEAVE - 0.13, BLACK, { under: true }); // the gutter's brackets
  const pole = (a, b, r = 0.052) => m.mesh.bar(G.at(...a), G.at(...b), r, BLACK, m.level > 2 ? 12 : 6); pole([4.73, 0.22, GEAVE - 0.12], [4.73, 0.2, 23.0]);
  signs(m);
}

// On the rain pipe: the house's name cut in a board, and under it, on two loops of wire, the fish shop's sign
function signs(m) {
  const o = 0.27, f = G; block(m, f, 4.34, 5.0, o, o + 0.045, 24.79, 24.93, of('boards', 0x9a8d7c), { c: 0.006, back: true }); lettering(m, f, 'moonrock', { mid: 4.67, o: o + 0.047, y: 24.825, high: 0.066, wide: 0.55, look: of('render', 0xcfc6b4) });
  const a = 4.4, b = 4.95, y0 = 24.3, y1 = 24.69, p = o + 0.032, W = b - a, H = y1 - y0, at = (x, y) => [a + (x / 1000) * W, p + 0.003, y0 + (y / 1000) * H]; block(m, f, a, b, o + 0.01, p, y0, y1, gloss(0xf1f2f0), { c: 0.003, back: true }); for (const u of [a + 0.07, b - 0.07]) m.mesh.bar(f.at(u, o + 0.02, y1), f.at(u + (u < 4.6 ? -0.02 : 0.02), o + 0.02, 24.8), 0.004, BLACK, 4);
  const GOLD = of('render', 0x7b7440), put = (name, x, y, high, look = GOLD) => lettering(m, f, name, { mid: a + x * W, o: p + 0.003, y: y0 + y * H, high: high * H, look });
  put('island fish i', 0.145, 0.47, 0.36); put('island fish sland', 0.44, 0.66, 0.155); put('island fish f', 0.235, 0.26, 0.38); put('island fish ish', 0.4, 0.45, 0.155); put('up the path', 0.44, 0.1, 0.085, of('render', 0x2c2e30));
  for (let i = 0; i < LOBSTER.length; i += 6) m.flat(f, [0, 2, 4].map((k) => at(LOBSTER[i + k], LOBSTER[i + k + 1])), [0, 1, 0], of('render', 0x1f4fae));
}

// The little yard before it, inside a low curved wall, and all that stands there; the gate, and the pier across the path
const WALL = [[-3.3, 1.25], [-2.75, 2.05], [-1.9, 2.8], [-0.9, 3.42], [0.4, 3.85], [2, 4.12], [3.7, 4.2], [5.3, 4.02], [5.34, 3], [5.17, 1.9], [4.98, 0.72]];
function yard(m) {
  const fine = m.level > 1, f = G; cementTopped(m, f, WALL, { foot: 22.0, top: WALL.map(([u], i) => (u < -2 ? 23.6 : i < 9 ? 23.69 : i < 10 ? 23.65 : 23.58)), wide: 0.44, seed: 3, how: DRY }); if (m.level < 1) return;
  steppedPole(m, f, 0.36, 2.1, YARD, [0.48, 2.55, 29.25], { r: 0.1, guard: [3.3, 1], steps: 3.1 }); slackWire(m, f.at(0.48, 2.5, 29.0), T.at(4.9, 0.05, 26.6), 0.35); slackWire(m, f.at(0.48, 2.5, 29.1), [-2109.7, 31.9, -5133.0], 0.3); slackWire(m, f.at(0.48, 2.5, 29.1), [-2117.0, 26.5, -5100.3], 0.35);
  barrelGrill(m, f, 0.35, 0.75, YARD, 0.1, 0x9a5a62); plankBench(m, f, 2.3, 3.95, 0.12, 0.46, YARD, 0x8a7d6c); milkChurn(m, f, 5.02, 1.45, 23.63, gloss(0x8ea8c8, 'blue', 110), 0.72);
  const gone = gloss(0x6f5f52, 'brown'), [x, , z] = f.at(-2.4, 1.75, 0); if (fine) {
    m.mesh.lathe({ x, z, sides: m.level > 2 ? 16 : 7, rings: [[0.001, YARD], [0.07, YARD + 0.03], [0.1, YARD + 0.1], [0.07, YARD + 0.17], [0.001, YARD + 0.2]], ...gloss(0xd4492c, 'red', 110) }); // an orange float
    const D = f.at(2.35, 1.45, 0), n = m.level > 2 ? 24 : 9; m.mesh.lathe({ x: D[0], z: D[2], sides: n, rings: [[0.001, YARD + 0.772], [0.33, YARD + 0.772], [0.34, YARD + 0.785], [0.33, YARD + 0.8], [0.001, YARD + 0.805]], ...gloss(0x2f86c4, 'blue', 120) }); // a blue lid on the table
    slab(m, f, -1.95, -1.35, 2.0, 2.35, YARD - 0.03, YARD + 0.07, of('concrete', 0x55585c)); for (const [u, o, r] of [[2.6, 3.72, 0.1], [3.05, 3.7, 0.13], [3.5, 3.72, 0.09]]) { const [a, , b] = f.at(u, o, 0); m.mesh.lathe({ x: a, z: b, sides: 9, rings: [[r, YARD - 0.03], [r * 1.05, YARD + r * 0.5], [r * 0.6, YARD + r], [0.001, YARD + r * 1.1]], ...of('concrete', 0xb5aa96) }); }
    const pot = f.at(-2.95, 1.72, 0); m.mesh.lathe({ x: pot[0], z: pot[2], sides: 12, rings: [[0.13, 23.6], [0.13, 23.64], [0.11, 23.65], [0.085, 23.83], [0.001, 23.83]], ...of('concrete', 0xa9603f) }); // a flowerpot upside down on the wall's end
    m.mesh.bar(f.at(0.9, 4.0, 23.76), f.at(2.1, 4.16, 23.74), 0.018, of('boards', 0x9a866c), 6); block(m, f, 2.1, 2.24, 4.02, 4.34, 23.71, 23.75, gone, { back: true }); // an old mattock laid on the wall
  }
  crossGate(m, f, 5.3, 0.16, 23.18, 1.28, { wide: 0.92, look: GREYWHITE });
  // the pier, its board, and the gate's old hanging post leaning on it
  const A = 6.05, Z = 6.52, p0 = -0.62, p1 = 0.06; wallFace(m, f, { u0: A, u1: Z, o: p1, y0: 22.6, top: [[A, 24.58], [Z, 24.6]], stone: TAN, seed: 51 }); wallFlank(m, f, A, -1, { o0: p0, o1: p1, y0: 22.6, top: 24.58, stone: TAN, seed: 53 }); wallFlank(m, f, Z, 1, { o0: p0, o1: p1, y0: 22.6, top: 24.58, stone: TAN, seed: 57 }); wallRear(m, f, { u0: A, u1: Z, o: p0, y0: 22.6, top: [[A, 24.58], [Z, 24.58]], stone: TAN, seed: 59 }); m.box(f, A - 0.02, Z + 0.02, p0 - 0.02, p1 + 0.02, 24.55, 24.66, QUOIN[0], { back: true });
  if (fine) { block(m, f, A - 0.03, 6.95, p1 - 0.12, p1 - 0.03, 24.66, 24.82, of('boards', 0x85786a), { c: 0.012, back: true }); lettering(m, f, 'new p', { mid: A + 0.28, o: p1 - 0.028, y: 24.695, high: 0.09, wide: 0.42, look: of('render', 0x25221f) }); m.box(f, A - 0.15, A - 0.04, p1 + 0.02, p1 + 0.12, 22.7, 24.3, gloss(0x8d979c, 'grey', 180), { back: true }); m.box(f, A - 0.17, A - 0.14, p1 + 0.04, p1 + 0.1, 23.85, 24.02, of('render', 0x5d3628), { back: true }); }
  grow(m, 'moonrock');
}

export const MOONROCK = { 232369164: built(tall, wing, yard) };
