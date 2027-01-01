// Valhalla, the museum of ships' figureheads in Tresco Abbey Garden: a long stone house under lichened pantiles, and a wing at its side, whose roofs run far out on piers of boulders over two open fronts where the figureheads stand.
// Read from P100 (the south front) and P89 (from above), solved together with the laser survey (photo-tools/house), and P35 (the open front close to). In frame V u runs along the south front from its west end, o out from it to the south; metres over mean sea.
// The wing's open front, its back walls and most of the figures are known from pictures on visitors' pages, which were looked at and not kept.
// Judged, not seen: the whole west side and the north end, with the two low parts the survey finds there; how far apart the piers stand; the carved boards' names, too dim to read and left out.
import { Frame } from '../parts.js';
import { pantiles } from '../recipes.js';
import { block, boulder, chance } from '../kit.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { posed, trailboard } from '../kit/carving.js';
import { dishAt, festoon } from '../kit/fittings.js';
import { chimneyPot, laidStack } from '../kit/chimneys.js';
import { bigFlags } from '../kit/ground.js';
import { bargeLine } from '../kit/roofs.js';
import { gabledBlock, laidFlank, laidWall, TAWNY_RUBBLE } from '../kit/walls.js';
import { hungSash } from '../kit/windows.js';
import { boulderPier } from '../kit/yardwalls.js';
import { blueLady, crimsonLady, fish, friar, greenSash, lion, officer, shieldLady, smallBlue, whiteLady } from './valhallafigures.js';
import { valhallaYard } from './valhallayard.js';

export const V = [-695.69, -4148.41, 1, -0.0081];
const WHITE = gloss(0xe9e9e4), GREEN = gloss(0x27453a, 'green'), BLACK = gloss(0x24262a, 'black'), SLATE = of('slate', 0x6c6f6c), LINTEL = of('concrete', 0xa38f78), FOOT = 3.9, FLOOR = 4.42, MID = 7.43, TOP = 11.46, FALL = 0.81;
const STONES = { ...TAWNY_RUBBLE, tones: hexes([0xb19b82, 0xa8937a, 0xb7a288, 0x9f8b74, 0xb09578, 0xab9a85, 0xbaa88f, 0xa98c6d, 0x9f8f7a, 0xb29f86]), mortar: of('concrete', 0xa08c70), far: of('rubble', 0xbdac97), size: [0.37, 0.215], cell: 0.16 }, WORN = { worn: STONES }, BEHIND = { worn: { ...STONES, cell: 0.24, size: [0.42, 0.26] } }; // BEHIND: the same, coarser, where no one walks
const CLAY = { clay: [0x84452f, 0x7a3f2c, 0x8f4e37, 0x743a29, 0x8a4a34], growth: [0xb39a88, 0xbfa897, 0xa68c7b, 0xc4b2a2], wide: 0.235, gauge: 0.31 }, COVER = of('pantile', 0xc2a395), RIDGE = of('concrete', 0x9b5f36);
// The lichen is fine and nearly everywhere, thinner in soft patches where the red comes through, and the ridge has gone orange.
const soft = (x, y, k) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, r = (p, q) => chance(p * 1.7 + q * 9.1 + k); return (r(i, j) * (1 - a) + r(i + 1, j) * a) * (1 - b) + (r(i, j + 1) * (1 - a) + r(i + 1, j + 1) * a) * b; };
const tiles = (much) => (m, f, w) => pantiles(m, f, { ...w, ...CLAY, ...(m.level < 3 && { clay: [0xbd9a8c, 0xb28a7a, 0xc8aa9d, 0xb99182, 0xcdb2a6] }), grown: (u, v) => Math.max(0, Math.min(0.95, much - 0.24 + 0.55 * soft(u * 0.8, v * 0.55, w.seed) + 0.6 * chance(u * 3.1 + v * 7.3 + w.seed))) });
const SASH = { style: { split: [0.5], grid: [1, 1], vent: [0.5, 0.5] }, deep: 0.16, ledge: SLATE }, sash = (u0, u1, y0, y1) => hungSash(u0, u1, y0, y1, WHITE, SASH);

const UPPER = [sash(5.6, 6.45, 7.78, 8.9), sash(7.05, 7.9, 7.78, 8.9), sash(8.75, 9.55, 7.78, 8.9)], LOWER = [[4.2, 5.0], [5.6, 6.45], [7.05, 7.9], [8.7, 9.58], [10.15, 11.03]].map(([a, b]) => sash(a, b, 5.06, 6.16));

// --- The stone house and its wing
function house(m) {
  const f = new Frame(...V), g = f.across(MID, 0, -1), fine = m.level > 1, turned = (h) => ({ ...h, u0: MID - h.u1, u1: MID - h.u0 }), flip = (list) => list.map(turned), plane = (u) => TOP - FALL * Math.abs(u - MID); // in g u runs south and o west
  const shell = { ridge: [0, TOP], foot: FOOT, cover: COVER, crest: RIDGE, slates: {}, spout: BLACK }, west = { o: 5.73, eave: [6.23, TOP - FALL * 6.23] };
  gabledBlock(m, g, { ...shell, u0: -3.3, u1: -1.35, front: west, back: { o: -4.3, eave: [-4.67, TOP - FALL * 4.67] }, over: [0, 0.39], barge: { look: WHITE, high: 0.3 }, lay: tiles(0.45), seed: 3, walls: { front: BEHIND, right: { ...WORN, holes: flip([...UPPER, ...LOWER]), block: LINTEL, blocks: [[MID - 9.75, MID - 5.4, 8.94, 9.13], [MID - 11.3, MID - 3.95, 6.2, 6.4]] } } });
  gabledBlock(m, g, { ...shell, u0: -20.0, u1: -3.3, front: west, back: { o: -3.2, eave: [-6.02, TOP - FALL * 6.02] }, over: [0.15, 0], barge: { look: GREEN, high: 0.2 }, lay: tiles(0.62), seed: 7, walls: { front: { ...BEHIND, holes: [-16.5, -11.2, -6].map((u) => sash(u, u + 0.9, 5.2, 6.1)) }, back: { ...WORN, holes: [] }, left: { ...WORN } } });
  // the stretch of wall between the gable and the wing, and the wing
  laidWall(m, f, { u0: MID + 3.2, u1: 12.9, o: -3.42, y0: FOOT, top: [[MID + 3.2, 7.3], [12.9, 7.1]] }, { ...WORN, holes: [sash(12.2, 12.85, 5.2, 6.2)] }, 1, 15); laidFlank(m, f, MID + 4.3, 1, { o0: -3.5, o1: -1.35, y0: FOOT, top: 7.85 }, { ...WORN, holes: [sash(-2.9, -2.1, 5.2, 6.15)] }, 17);
  gabledBlock(m, f, { u0: 12.9, u1: 22.75, ridge: [-5.1, 9.5], front: { o: -3.4, eave: [-2.29, 7.24] }, back: { o: -6.3, eave: [-8.72, 6.62] }, foot: FOOT, over: [2.9, 0.6], barge: { look: of('boards', 0x2f2a26), high: 0.24 }, cover: COVER, slates: {}, crest: RIDGE, lay: tiles(0.5), seed: 11, walls: { front: WORN, back: WORN, right: WORN } });
  laidFlank(m, f, 22.75, 1, { o0: -7.95, o1: -6.28, y0: FOOT, top: [[-7.95, 7.05], [-6.28, 8.4]] }, WORN, 23); laidFlank(m, f, 22.35, -1, { o0: -7.95, o1: -6.28, y0: FOOT, top: [[-7.95, 7.05], [-6.28, 8.4]] }, WORN, 24);
  m.box(f, 12.2, 22.75, -3.4, -2.35, 7.0, 7.08, of('boards', 0x3a342e), { under: true }); m.box(f, 12.4, 23.3, -2.42, -2.36, 7.02, 7.24, of('boards', 0x3a342e), { under: true, back: true });
  // the part that stands forward at the west end under the same slope, its corner a pile of boulders
  const P = { u0: 1.45, u1: 3.12, o: -0.5, y0: FOOT, top: [[1.45, plane(1.45) - 0.02], [3.12, plane(3.12) - 0.02]] }; laidWall(m, f, P, WORN, 1, 29); laidFlank(m, f, 3.12, 1, { o0: -1.36, o1: -0.5, y0: FOOT, top: plane(3.12) - 0.03 }, WORN, 31); laidFlank(m, f, 1.45, -1, { o0: -1.36, o1: -0.5, y0: FOOT, top: plane(1.45) - 0.03 }, WORN, 33);
  const line = [[6.44, plane(MID - 6.44) + 0.1], [4.03, plane(MID - 4.03) + 0.1]]; m.roof(g, { u0: -1.4, u1: -0.2, mid: 4.03, ridge: line[1][1] - 0.1, front: [5.98, plane(MID - 5.98) - 0.06], back: null, cover: COVER, eaves: 0.46, spout: BLACK, tiles: null }); if (m.level > 2) tiles(0.55)(m, g, { u0: -1.4, u1: -0.2, top: line[1], foot: line[0], seed: 35 }); bargeLine(m, f, line.map(([o, y]) => [MID - o, y + 0.02]), -0.18, 0.28, WHITE);
  m.pipe(f, 1.52, -0.5, 4.3, 6.25, WHITE); if (fine) boulderPier(m, f, 2.62, -0.42, { wide: 1.0, deep: 0.42, y0: 4.15, y1: 7.5, n: 8, seed: 3 });
}

// --- The stacks, and the dish on the second
function stacks(m) {
  const f = new Frame(...V), how = { ...STONES, size: [0.3, 0.2] }, lid = { look: of('concrete', 0x9c8d70), high: 0.14, hip: 0.1, over: 0.13 };
  for (const [u, o, w, d, top, seed] of [[7.45, -7.05, 1.1, 0.95, 12.25, 3], [7.45, -12.05, 0.74, 0.74, 12.3, 5]]) laidStack(m, f, { u0: u - w / 2, u1: u + w / 2, o0: o - d / 2, o1: o + d / 2, y0: 10.7, y1: top }, { worn: how }, lid, [], undefined, seed);
  const RED = of('concrete', 0xb0432b); chimneyPot(m, f, 7.45, -7.05, 12.38, 0.28, RED, 0.13); chimneyPot(m, f, 7.3, -12.05, 12.42, 0.45, RED, 0.12);
  if (m.level > 1) { dishAt(m, f.at(7.05, -11.45, 12.1), [-0.35, 0.3, 0.9], gloss(0x2d3036, 'black')); m.mesh.bar(f.at(7.15, -11.68, 11.95), f.at(7.05, -11.48, 12.08), 0.025, BLACK, 5); }
}

// --- The two open fronts
const PLANK = [0x8f8571, 0x857b68, 0x998f7b, 0x7d7462].map((h) => of('boards', h)), FLAG = [0x8c8273, 0x80776a, 0x978d7e, 0x867a6a].map((h) => of('concrete', h)), LINTELS = hexes([0x9a806b, 0x8c7764, 0xa58c77]);
// One of them in its own frame: u along it, o outward to the yard. back: its inner wall; eave: how far the roof comes out; lip, high: heights of the boards under it at the eave and at the wall.
function openFront(m, h, { u0, u1, back, piers, eave, lip, high, face, doors = [], seed }) {
  const near = m.level > 2, fine = m.level > 1; m.box(h, u0, u1, eave - 0.05, eave, lip - 0.1, lip + 0.09, { ...GREEN, whole: true }, { under: true, back: true });
  const n = near ? Math.round((eave - back) / 0.1) : 1; for (let i = 0; i < n; i++) { const a = back + ((eave - 0.05 - back) * i) / n, b = back + ((eave - 0.05 - back) * (i + (near ? 0.9 : 1))) / n, y = (o) => high + ((lip - high) * (o - back)) / (eave - back); m.flat(h, [[u0, a, y(a)], [u1, a, y(a)], [u1, b, y(b)], [u0, b, y(b)]], [0, 0, -1], { ...PLANK[i % 4], whole: true }); if (near) m.flat(h, [[u0, b, y(b) + 0.025], [u1, b, y(b) + 0.025], [u1, b + 0.03, y(b) + 0.02], [u0, b + 0.03, y(b) + 0.02]], [0, 0, -1], of('render', 0x2a251f)); }
  bigFlags(m, h, u0, u1, back, face + 0.1, FLOOR, FLAG, { size: 0.8, deep: 0.55, seed }); if (fine) for (let u = u0, i = 0; u < u1 - 0.1; i++) { const w = Math.min(u1 - u, 0.9 + 0.8 * chance(seed + i * 3)); block(m, h, u + 0.01, u + w - 0.01, face - 0.12, face + 0.24, FOOT, FLOOR + 0.015, FLAG[i % 4], { c: 0.03 }); u += w; }
  for (const [u, w, k] of piers) boulderPier(m, h, u, face - 0.25, { wide: w, deep: 0.78, y0: 4.15, y1: lip - 0.28, n: 5 + (k % 2), seed: seed + k, turn: 0.1 * (k % 3 - 1) });
  if (fine) for (let i = 1; i < piers.length; i++) { const a = piers[i - 1][0], b = piers[i][0]; boulder(m, h, (a + b) / 2, face - 0.3, lip - 0.06, [b - a + 0.5, 0.5, 0.46], 0.02 * (i % 2 ? 1 : -1), seed + i * 3, { tones: LINTELS, square: 0.85, rough: 0.03, cut: 2, sides: [26, 9] }); } else m.box(h, u0, u1, face - 0.5, face - 0.1, lip - 0.3, lip + 0.2, of('rubble', 0x8f7c6a), { under: true, back: true });
  if (near) { festoon(m, h, u0 + 0.3, u1 - 0.2, eave - 0.32, lip - 0.02, { gap: 0.95, sag: 0.05, hues: [0xd58a92, 0x3f6fc0, 0xc07080, 0xd8c070, 0x2e8a5c, 0xb8402c] }); shells(m, h, { u0, u1, o: back, y0: FLOOR + 0.2, y1: high - 0.2, doors, seed }); }
  for (const [a, b, paint, two] of doors) { m.door(h, back + 0.03, { u0: a, u1: b, y0: FLOOR, y1: FLOOR + 1.98, kind: two ? 'plank' : 'panel', look: paint, frame: paint, step: false, leaves: two ? 2 : 1 }); }
}
// The back walls are set all over with beach pebbles and here and there a great shell.
const PEBBLES = [0x8d8678, 0x7b7468, 0xa39c8c, 0x6c675f, 0xb3aa98, 0x8a7a68].map((h) => of('concrete', h)), SHELL = of('concrete', 0xd9cdbd);
function shells(m, h, { u0, u1, o, y0, y1, doors, seed }) {
  const clear = (u) => doors.every(([a, b]) => u < a - 0.15 || u > b + 0.15), many = Math.round((u1 - u0) * (y1 - y0) * 95); for (let i = 0; i < many; i++) { const c = (k) => chance(seed + i * 1.37 + k * 5.1), u = u0 + 0.05 + (u1 - u0 - 0.1) * c(1), y = y0 + (y1 - y0) * c(2), big = i % 260 === 0, r = big ? 0.1 : 0.022 + 0.022 * c(3); if (!clear(u)) continue; const k = big ? 7 : 5, t = c(4) * 6.28, P = (j, q, d) => { const a = t + (j / k) * 6.28318; return [u + q * Math.cos(a), o + d, y + q * 0.75 * Math.sin(a)]; }, look = big ? SHELL : PEBBLES[Math.floor(c(5) * 6)]; for (let j = 0; j < k; j++) m.flat(h, [P(j, r, 0.002), P(j + 1, r, 0.002), [u, o + r * 0.55, y]], [Math.cos(t + ((j + 0.5) / k) * 6.28318), 0.8, Math.sin(t + ((j + 0.5) / k) * 6.28318)], look); }
}

// Each figure stands on boulders before the piers, held back to the beam behind by an iron stay.
const PERCH = hexes([0x93897c, 0x857b70, 0x9f9385, 0x8f7f70]);
const HUE = new Map([[crimsonLady, gloss(0x6e1420)], [officer, gloss(0x1a1920)], [lion, gloss(0xa8772a)], [blueLady, gloss(0x1d5878)], [fish, gloss(0x2f78c4)]]);
function stand(m, h, draw, u, o, y, { turn = 0, size = 1, r = 0.95, stay = 1.2 } = {}) {
  const fine = m.level > 1, high = y - 4.15; if (high > 0.1) { if (!fine) m.box(h, u - r * 0.45, u + r * 0.45, o - 0.55, o + 0.3, 4.0, y, of('rubble', 0x95887a), { back: true }); else { const two = high > 0.55; boulder(m, h, u, o - 0.12, two ? y - 0.2 : 4.1 + high / 2, [r * 1.25, r * 1.1, two ? 0.44 : high + 0.12], u * 1.3, u * 3.7 + 1, { tones: PERCH, square: 0.6, cut: 3, rough: 0.05, sides: [20, 10] }); if (two) boulder(m, h, u + 0.06, o - 0.2, 4.1 + (high - 0.34) / 2, [r * 0.8, r * 0.75, high - 0.22], u, u * 5.1, { tones: PERCH, square: 0.6, cut: 3, sides: [18, 9] }); } }
  const g = posed(h, [u, o, y], { turn, size }); if (fine) draw(m, g); else if (m.level > 0.9) m.box(h, u - 0.25, u + 0.25, o - 0.2, o + 0.25, y, y + (draw === fish ? 0.45 : 1.6), { whole: true, ...(HUE.get(draw) ?? gloss(0xe6e5df)) }); if (m.level > 2 && stay) m.mesh.bar(g.at(0.04, 0.42, 1.12), h.at(u + 0.35, o - 1.0, 6.45), 0.014, BLACK, 5);
}
function fronts(m) {
  const f = new Frame(...V), E = f.across(0, 0, 1), W = f.back(0, 0); // E looks east: its u runs north, its o east; W looks north from the wing: its u runs west
  openFront(m, E, { u0: 8.9, u1: 20.12, back: 10.66, face: 12.55, eave: 13.45, lip: 6.45, high: 7.0, seed: 41, piers: [[10.9, 0.75, 1], [13.6, 0.8, 2], [16.9, 0.75, 3], [19.6, 1.0, 4]], doors: [[15.0, 15.95, gloss(0xc9bd8c, 'cream')]] });
  openFront(m, W, { u0: -22.35, u1: -12.95, back: 6.34, face: 7.75, eave: 8.72, lip: 6.45, high: 6.95, seed: 47, piers: [[-21.9, 0.9, 1], [-19.1, 0.8, 2], [-16.4, 0.8, 3]], doors: [] });
  // the boarded doors in the corner, looking down the longer front
  const c = [MID + 3.2, 13.3]; laidWall(m, W, { u0: -c[1], u1: -c[0], o: 8.6, y0: FOOT, top: [[-c[1], 6.5], [-c[0], 6.9]] }, { ...WORN, holes: [] }, -1, 51); m.door(W, 8.63, { u0: -12.75, u1: -11.2, y0: FLOOR, y1: 6.4, kind: 'plank', look: gloss(0x3a342f, 'brown'), frame: gloss(0x3a342f, 'brown'), step: false, leaves: 2 });
  for (const [draw, u, o, y, how] of [[fish, 19.6, 12.7, 5.42, { stay: 0, size: 1.45 }], [crimsonLady, 17.9, 12.85, 4.8, { turn: -0.15 }], [officer, 14.75, 12.95, 4.62, { stay: 0, turn: 0.1, size: 0.86 }], [lion, 13.35, 12.8, 4.72, {}], [blueLady, 12.1, 12.85, 4.72, {}], [friar, 10.55, 12.75, 4.66, { turn: 0.15, size: 0.95 }]]) stand(m, E, draw, u, o, y, how);
  for (const [draw, u, o, y, how] of [[greenSash, -14.5, 8.0, 4.66, { turn: -0.15 }], [shieldLady, -17.3, 7.95, 4.52, { size: 1.1 }], [whiteLady, -19.5, 7.95, 4.55, { size: 1.06 }], [smallBlue, -21.7, 8.15, 5.3, { stay: 0, r: 0.5, size: 0.95 }]]) stand(m, W, draw, u, o, y, how);
  // carved boards: two under the long eave, one by the corner, one across the wing's gable with a gilded and red head at its end
  trailboard(m, E, { u0: 15.9, u1: 12.9, o: 12.35, y0: 5.95, y1: 6.38, taper: 0.55, seed: 3 }); trailboard(m, E, { u0: 11.6, u1: 9.4, o: 12.2, y0: 6.0, y1: 6.36, taper: 0.6, seed: 5 }); trailboard(m, W, { u0: -18.8, u1: -16.2, o: 7.72, y0: 6.0, y1: 6.34, taper: 0.9, ground: gloss(0x1d4a4e, 'green'), seed: 7 });
  const G = f.across(22.75, 0, 1); trailboard(m, G, { u0: 6.6, u1: 3.95, o: 0.14, y0: 7.12, y1: 7.5, taper: 0.5, seed: 9 }); if (m.level > 1) { const head = posed(G, [6.72, 0.18, 7.32]); lionMask(m, head); }
}
const lionMask = (m, g) => { const RED = gloss(0x9c2a1c), GOLD = gloss(0xa8772a, 'cream'); for (const [p, r, l] of [[[0, 0, 0], 0.17, GOLD], [[0.03, 0.1, 0.02], 0.11, RED], [[0, 0.17, -0.04], 0.06, GOLD]]) ball(m, g, p, r, l); };
const ball = (m, g, [u, o, y], r, look) => { const n = m.level > 2 ? 12 : 6; for (let j = 0; j < n / 2; j++) for (let i = 0; i < n; i++) { const P = (a, b) => { const t = (a / n) * 6.28318, k = (b / (n / 2)) * 3.14159; return g.at(u + r * Math.sin(k) * Math.cos(t), o + r * Math.cos(k), y + r * Math.sin(k) * Math.sin(t)); }; m.mesh.poly([P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], look); } };

// --- The two low parts behind, that only the survey shows
function behind(m) {
  const f = new Frame(...V), g = f.across(MID + 0.1, 0, -1);
  gabledBlock(m, g, { u0: -24.5, u1: -20.0, ridge: [0, 7.85], front: { o: 1.95, eave: [2.15, 6.35] }, back: { o: -1.95, eave: [-2.15, 6.35] }, foot: FOOT, over: [0.15, 0], cover: COVER, slates: {}, lay: tiles(0.6), crest: RIDGE, seed: 61, walls: { front: BEHIND, back: BEHIND, left: { ...BEHIND, holes: [] } } });
  laidWall(m, f.back(0, 0), { u0: -1.9, u1: 0.3, o: 15.6, y0: FOOT, top: [[-1.9, 6.9], [0.3, 6.9]] }, BEHIND, -1, 63); laidWall(m, f, { u0: -0.3, u1: 1.9, o: -12.6, y0: FOOT, top: [[-0.3, 6.9], [1.9, 6.9]] }, BEHIND, 1, 65); laidFlank(m, f, -0.3, -1, { o0: -15.6, o1: -12.6, y0: FOOT, top: 6.9 }, BEHIND, 67); m.box(f, -0.42, 1.9, -15.72, -12.48, 6.9, 7.08, { ...of('lead', 0x6f7072), whole: true }, { under: true, back: true });
}

export const VALHALLA = { 232605131: built(house, stacks, fronts, behind, valhallaYard) };
