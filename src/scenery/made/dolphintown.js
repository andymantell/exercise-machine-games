// The three slate-roofed houses behind Ivy and Dolphin Cottages at Dolphin Town, Tresco: two long low cottages side by side to the west of the lane, and the small one before them.
// Read from P1205 and P1204 (all three from the air) and P1336 (the small one, down the lane), with their roofs from the laser survey. Trees hide the rest of them in every photograph.
// Judged: every window but the three on the far cottage's west side and the small one's, which a photograph shows; the doors; the stone under the render. Kept plain for that reason.
import { Frame } from '../parts.js';
import { ridge } from '../kit.js';
import { lichen } from '../recipes.js';
import { BLACK, LEAD, WHITE } from './ivyrose.js';
import { gloss, of } from '../kit/basics.js';
import { paintedGap as gap, paintedSash as light } from '../kit/windows.js';
import { plainPot as pot } from '../kit/chimneys.js';
import { slatePitch as slope } from '../kit/roofs.js';
import { wallFace as face, wallFlank as flank, wallRear as rear } from '../kit/walls.js';

const GREY = { slate: [0x5c6166, 0x666b6f, 0x53585d, 0x6e7275], growth: [0x8b8c80, 0x98835a, 0x7c7f78, 0xa1844a] }, CREST = of('concrete', 0x85827a), TAN = of('render', 0xa79a86), ASH = of('render', 0x9d9c96), BROWN = of('render', 0x8d7d6c), STONE = of('concrete', 0x847b6e), RED = of('render', 0x8c523f);
const W = new Frame(-846.8, -5428.75, -0.1299, 0.9915), E = new Frame(-848.81, -5444.78, -0.1443, 0.9895), S = new Frame(-827.9, -5444.2, -0.9798, -0.2002);

// A long low cottage: a..b its walls along u, its front wall at o = front, as deep as `deep`, under two equal slopes. stacks: [u0, u1, top] on the ridge.
function cottage(m, f, { a, b, front, deep, top, eave, foot, look, ends = look, holes = [], behind = [], stacks = [], seed }) {
  const fine = m.level > 1, mid = front - deep / 2, fall = (top - eave) / (deep / 2 + 0.3), low = (o) => top - fall * Math.abs(o - mid) - 0.05, back = front - deep, line = [[back, low(back)], [mid, low(mid)], [front, low(front)]];
  face(m, f, { u0: a, u1: b, o: front, y0: foot, top: [[a, low(front)], [b, low(front)]], holes, look }); for (const h of holes) light(m, f, h, front, WHITE); { const g = rear(m, f, { u0: a, u1: b, o: back, y0: foot, top: [[a, low(back)], [b, low(back)]], holes: behind, look }); for (const h of behind) light(m, g, { ...h, u0: -h.u1, u1: -h.u0 }, -back, WHITE); }
  flank(m, f, a, -1, { o0: back, o1: front, y0: foot, top: line, look: ends }); flank(m, f, b, 1, { o0: back, o1: front, y0: foot, top: line, look: ends }); for (const k of [1, -1]) slope(m, f, { u0: a - 0.1, u1: b + 0.1, top: [mid, top], foot: [mid + k * (deep / 2 + 0.3), eave], kind: GREY, grown: lichen({ ridge: 0.6, all: 0.1, seed }), seed: seed + k });
  if (m.level > 2) ridge(m, f, a, b, mid, top + 0.1, 0.7, CREST, { r: 0.1, long: 0.45 }); else if (fine) m.box(f, a, b, mid - 0.1, mid + 0.1, top, top + 0.09, CREST);
  for (const [p, q, h] of stacks) { m.box(f, p, q, mid - 0.36, mid + 0.36, top - 0.5, h, STONE, { back: true }); if (fine) { m.box(f, p - 0.05, q + 0.05, mid - 0.41, mid + 0.41, h - 0.14, h, CREST, { back: true, under: true }); m.box(f, p - 0.02, q + 0.02, mid - 0.38, mid + 0.38, top - 0.5, top + 0.06, LEAD, { back: true }); } pot(m, f, (p + q) / 2, mid, h, { high: 0.3, look: RED }); }
  if (m.level > 0.5) { m.pipe(f, a + 0.15, front, foot + 0.5, eave, BLACK); m.pipe(f, b - 0.15, front, foot + 0.5, eave, BLACK); } return { mid, fall, low };
}
const door = (u0, u1, y0, y1, paint) => ({ u0, u1, y0, y1, style: 'door', leaf: 'half', paint, frame: WHITE, sill: false, deep: 0.12, step: true, plain: true });
function near462(m) {
  const { mid } = cottage(m, W, { a: 0.4, b: 14.58, front: -0.65, deep: 6.5, top: 11.1, eave: 8.55, foot: 5.5, look: TAN, ends: BROWN, holes: [gap(2.6, 3.7, 6.95, 8.1), gap(10.9, 12.0, 6.95, 8.1)], stacks: [[0.45, 1.1, 11.76], [13.85, 14.5, 11.76]], seed: 81 });
  if (m.level < 1) m.box(W, 14.58, 17.3, -4.7, -2.1, 5.6, 7.65, BROWN, { back: true }); else { m.skylight(W, { u0: 2.3, u1: 2.95, mid, ridge: 11.1, o: mid + 3.55, y: 8.55, from: 0.12, to: 0.4 }); m.box(W, 14.58, 17.2, -4.6, -2.2, 5.6, 7.55, BROWN, { back: true }); m.box(W, 14.5, 17.35, -4.75, -2.05, 7.55, 7.65, of('render', 0xb5b2aa), { back: true, under: true }); } // the store against its end, under a pale flat roof
}
function far460(m) {
  cottage(m, E, { a: 1.16, b: 14.53, front: -1.01, deep: 6.16, top: 10.62, eave: 8.4, foot: 5.3, look: ASH, ends: BROWN, holes: [gap(1.75, 2.35, 6.9, 7.95), gap(3.55, 4.6, 6.4, 7.95, { bars: [2, 3] }), gap(5.75, 7.0, 6.55, 7.95, { bars: [3, 2] })], stacks: [[1.2, 1.8, 11.25], [13.85, 14.48, 11.35]], seed: 91 });
  if (m.level < 1) m.box(E, -1.6, 1.05, -4.3, -1.2, 5.3, 7.6, of('boards', 0x6c5f51), { back: true }); else { m.box(E, -1.5, 1.0, -4.2, -1.3, 5.3, 7.5, of('boards', 0x6c5f51), { back: true }); m.box(E, -1.65, 1.05, -4.35, -1.15, 7.5, 7.6, of('render', 0xb9bab5), { back: true, under: true }); }
}
function small461(m) { // its frame runs west along the north wall, so the side on the lane's end of the village is its back
  cottage(m, S, { a: 2.3, b: 10.5, front: -1.1, deep: 5.4, top: 8.85, eave: 7.32, foot: 4.3, look: TAN, holes: [door(5.4, 6.25, 4.85, 6.8, gloss(0x4b5d63, 'blue')), gap(7.5, 8.5, 5.7, 6.75)], behind: [gap(3.0, 4.0, 6.15, 7.1, { bars: [2, 1] })], seed: 101 });
}
const each = (fn) => (mesh, level, b, Maker) => fn(new Maker(mesh, level));
export const DOLPHIN_TOWN = { 232610462: each(near462), 232610460: each(far460), 232610461: each(small461) };
