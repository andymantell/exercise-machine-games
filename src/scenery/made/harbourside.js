// The Harbourside on St Mary's Quay, with what stands on the quay before it, off two photographs of 2011 lined up with the game's camera (P199 from Town
// Beach, P221 from the water; they agree to a pixel or two) and the laser survey for its roofs. Before 2015 it stands as it did then. From 2015 it has the deck on blue
// iron columns built along its front by June 2017 (P717 from under it, P1694 of 2018, P1137 from the water, whose cameras were solved on the windows and the little store); the year it was built isn't known.
// Judged: how the deck ends to the south, and what stands on it. The sides to the west yard are judged. Heights are above mean sea level.
import { LOOK, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { between as side, gloss, of, paint } from '../kit/basics.js';
import { downpipe as drain } from '../kit/fittings.js';
import { settPath } from '../kit/ground.js';
import { lettering } from '../kit/lettering.js';
import { picnicTable as picnic, quayBench as bench } from '../kit/furniture.js';
import { quayRail as rail, uprightBars } from '../kit/metal.js';
import { smallContainer } from '../kit/quayside.js';
import { columnVerandah, screenedRail } from '../kit/porches.js';
import { panedDoor } from '../kit/windows.js';
import { quayPaving } from './quaypaving.js';

const CREAM = { layer: LAYER.render, color: lin(0xe8dac6) }, WHITE = paint(0xe9e6de), HUNG = { layer: LAYER.slate, color: lin(0xb0a797) }, OLD = { layer: LAYER.slate, color: lin(0x77726b) }, NEW = { layer: LAYER.slate, color: lin(0x6d7074) }, PALE = { layer: LAYER.slate, color: lin(0x84918f) };
const NAVY = paint(0x44557f), BLUE = paint(0x42609a), DARK = paint(0x201f20), IRON = paint(0x1b1c1f), GREY = paint(0x6e7175), STONE = { layer: LAYER.squared, color: lin(0xa89880) }, FELT = { layer: LAYER.concrete, color: lin(0x8f8d86) }, BOX = { layer: LAYER.sheet, color: lin(0x3f638f) }, YELLOW = paint(0xd9b23c), RED = paint(0xc8301f), TIMBER = { layer: LAYER.boards, color: lin(0x5b5147) }, SEAT = { layer: LAYER.boards, color: lin(0x5a4540) }, TREAD = { layer: LAYER.concrete, color: lin(0x968a78) };
const SASH = { split: [], vent: [0.5], grid: [3, 4] }, SLIM = { split: [], vent: [0.5], grid: [2, 4] }, SMALL = { split: [], vent: [0.5], grid: [3, 4] };

// The survey's own directions: s metres along the front from its north end, t in from the quay. The frame runs from the south corner, o out to the harbour.
const at = (s, t) => [220.8 - (16.2 * s) / 50.66 - 0.947 * t, -904.8 + (48 * s) / 50.66 - 0.32 * t];

function roofs(m, f, decked) {
  const e = 0.3, fall = 0.575, low = 12.05 - fall * (4 + e), T = 0.09;
  const hips = (u0, u1, o0, o1, a, b, mid, y0, y1, look) => { // four slopes from the eaves up to a ridge from a to b
    const A = [a, mid, y1], B = [b, mid, y1];
    m.flat(f, [[u0, o1, y0], [u1, o1, y0], B, A], [0, 1, 1], look); m.flat(f, [[u0, o0, y0], [u1, o0, y0], B, A], [0, -1, 1], look);
    m.flat(f, [[u0, o0, y0], [u0, o1, y0], A], [-1, 0, 1], look); m.flat(f, [[u1, o0, y0], [u1, o1, y0], B], [1, 0, 1], look);
    if (m.level > 1) for (const [p, q] of [[A, B], [A, [u0, o1, y0]], [A, [u0, o0, y0]], [B, [u1, o1, y0]], [B, [u1, o0, y0]]]) m.mesh.bar(f.at(p[0], p[1], p[2] + 0.02), f.at(q[0], q[1], q[2] + 0.02), 0.09, LOOK.lead, 5);
  };
  hips(-e, 46 + e, -8 - e, e, 4.2, 41.7, -4, low + T, 12.05 + T, OLD);
  for (const [u0, u1, o0, o1] of [[-e, 46 + e, e - 0.02, e + 0.09], [-e - 0.09, -e + 0.02, -8, e + 0.09], [46 + e - 0.02, 46 + e + 0.09, -8, e + 0.09], [-e, 3.3, -8 - e - 0.09, -8 - e + 0.02], [28.1, 46 + e, -8 - e - 0.09, -8 - e + 0.02]]) m.box(f, u0, u1, o0, o1, low - 0.06, low + 0.08, decked ? SEA_BLUE : LOOK.white, { under: true, back: true });
  for (const [a, b, c, d] of [[-e, 46 + e, 0, e], [-e, 0, -8, 0], [46, 46 + e, -8, 0], [-e, 46 + e, -8 - e, -8]]) m.flat(f, [[a, c, low], [b, c, low], [b, d, low], [a, d, low]], [0, 0, -1], LOOK.white); // the soffit

  // Behind it two wings under steeper slates, joined by a third ridge along their middle.
  const k = 0.87, top = 13.5, y = (d) => top - k * d + 0.05, half = 4.4, W = -13.3, link = -10.2, S = 7.7, N = 23.7;
  for (const [c, way] of [[S, -1], [N, 1]]) {
    const E = [c, -6.4, y(0)], K = [c, W + 1, y(0)], a = c + way * half, b = c - way * half, g = way * 1.5;
    m.flat(f, [E, K, [c + g, W - 0.15, y(1.5)], [a + way * 0.2, W - 0.15, y(4.6)], [a + way * 0.2, -6.4 + 4.6, y(4.6)]], [way, 0, 1], NEW); // its outer slope
    m.flat(f, [E, [c, link, y(0)], [c - way * 3.6, -6.6, y(3.6)], [c - way * 3.6, -2.8, y(3.6)]], [-way, 0, 1], NEW); // the inner, either side of the valleys
    m.flat(f, [K, [c, link, y(0)], [c - way * 3.25, link - 3.25, y(3.25)], [c - g, W - 0.15, y(1.5)]], [-way, 0, 1], NEW);
    m.flat(f, [E, [a, -2, y(4.4)], [b, -2, y(4.4)]], [0, 1, 1], NEW); m.flat(f, [K, [c - 1.5, W - 0.15, y(1.5)], [c + 1.5, W - 0.15, y(1.5)]], [0, -1, 1], NEW);
    if (m.level > 1) for (const [p, q] of [[E, K], [E, [a, -2, y(4.4)]], [E, [b, -2, y(4.4)]]]) m.mesh.bar(f.at(...p), f.at(...q), 0.09, LOOK.lead, 5);
  }
  m.flat(f, [[S, link, y(0)], [N, link, y(0)], [N - 3.6, -6.6, y(3.6)], [S + 3.6, -6.6, y(3.6)]], [0, 1, 1], NEW); m.flat(f, [[S, link, y(0)], [N, link, y(0)], [N - 3.25, link - 3.25, y(3.25)], [S + 3.25, link - 3.25, y(3.25)]], [0, -1, 1], NEW);
  if (m.level > 1) m.mesh.bar(f.at(S, link, y(0)), f.at(N, link, y(0)), 0.09, LOOK.lead, 5);
  for (const v of [-10.6, -9.3]) { // two roof windows side by side to the south
    const p = (d, q, up) => [S - d, v + q, y(d) + up], frame = [p(1.55, -0.45, 0.07), p(1.55, 0.45, 0.07), p(2.75, 0.45, 0.07), p(2.75, -0.45, 0.07)];
    m.flat(f, frame, [-1, 0, 1], DARK); m.flat(f, [p(1.68, -0.34, 0.1), p(1.68, 0.34, 0.1), p(2.6, 0.34, 0.1), p(2.6, -0.34, 0.1)], [-1, 0, 1], paint(0xa9bbbd));
  }
  // walls under them: south, north and the west ends
  const s = f.across(S - half, 0, -1), n = f.across(N + half, 0, 1), w = f.back(0, W);
  m.wall(s, { u0: W, u1: -8, y0: 3.4, top: [[W, 9.62], [-8, 9.62]], look: CREAM, holes: [{ u0: -12.05, u1: -10.85, y0: 7.55, y1: 8.85, style: { split: [], vent: [0.52], grid: [4, 4] } }] });
  if (m.level > 1) { m.box(s, W, -8, 0, 0.05, 9.12, 9.62, STONE); m.box(s, W, -8, 0, 0.06, 9.06, 9.13, DARK); m.box(s, W - 0.1, -8, 0, 0.14, 9.58, 9.7, LOOK.white, { under: true }); m.box(s, W, -8, 0, 0.03, 6.45, 6.55, LOOK.white); drain(m, s, W + 0.1, 0, 3.6, 9.2); }
  m.wall(n, { u0: 8, u1: -W, y0: 3.4, top: [[8, 9.62], [-W, 9.62]], look: CREAM });
  const line = [[N + half, 9.62], [N + 1.5, 12.2], [N - 1.5, 12.2], [N - 3.1, 10.8], [S + 3.1, 10.8], [S + 1.5, 12.2], [S - 1.5, 12.2], [S - half, 9.62]].map(([u, h]) => [-u, h]);
  m.wall(w, { u0: -N - half, u1: -S + half, y0: 3.4, top: line, look: CREAM });
  // the long building's own back wall, plain: it shows at the south corner and beside the yard's lower blocks, and no photograph has it close
  m.wall(f.back(0, -8), { u0: -46, u1: 0, y0: 3.3, top: [[-46, 9.62], [0, 9.62]], look: CREAM });
  for (const [a, b, c, d, h] of [[36.2, 46.2, -12.3, -8, 7.8], [N + half, 35.7, -12.6, -8, 10.25], [10.7, 26.7, -20.3, W, 8]]) m.box(f, a, b, c, d, 3.6, h, d === W ? CREAM : WHITE, { back: true });
}

const SEA_BLUE = gloss(0x8fb7c0), COLUMN_BLUE = gloss(0x6a88bb, 'blue'), RAIL_BLUE = gloss(0x7f9fce, 'blue'), SLATED = { layer: LAYER.slate, color: lin(0x6a686a) }, SETT = [0x95805f, 0xa08a6a, 0x89765a, 0x9c7a5c, 0xa69372, 0x857358].map((c) => of('concrete', c)), PALE_INK = gloss(0xd7dbe2), BOARD = gloss(0x25344f, 'blue');
const DECK = 6.9, OUT = 3.25, FLOOR = (u) => 3.745 + 0.0083 * u, COLUMNS = Array.from({ length: 18 }, (_, i) => 0.89 + 2.97 * i);

const upper = [[1.6, 3.2], [4.65, 6.45], [7.85, 9.6], [11.05, 12.85], [14.25, 16.0], [17.45, 19.2], [20.65, 22.45], [24.45, 25.6, SLIM], [27.7, 29.45], [31.65, 32.75, SLIM], [34.95, 36.05, SLIM], [38.15, 39.25, SLIM]].map(([u0, u1, style = SASH]) => ({ u0, u1, y0: 7.5, y1: 9.1, style, frame: 0.09 }));
upper.push({ u0: 42.6, u1: 45, y0: 7.45, y1: 9.0, style: { split: [0.5], vent: [0.5, 0.5], grid: [3, 4] } });
const lower = [[7.4, 8.15, 4.9, 5.85], [11.55, 12.15, 4.95, 5.85], [15.2, 15.95, 4.9, 5.85], [22.1, 22.8, 5, 5.85], [32.3, 33.1, 4.9, 5.75], [34.8, 35.8, 4.9, 5.75]].map(([u0, u1, y0, y1]) => ({ u0, u1, y0, y1, style: SMALL }));

// The front since the deck was built: the slates gone from all but its north end, a terrace with a screen of glass over the south half, a rail of its own round the north end.
function deckedFront(m, f) {
  const split = 40.4, fine = m.level > 1, part = (a, b, look) => m.wall(f, { u0: a, u1: b, o: 0.05, y0: 6.78, top: [[a, 9.62], [b, 9.62]], look, holes: upper.filter((h) => h.u0 > a && h.u1 < b) });
  part(0, split, CREAM); part(split, 46, SLATED);
  const door = { u0: 17.8, u1: 19.55, y0: FLOOR(18), y1: 5.95 }; m.wall(f, { u0: 0, u1: 46, y0: 3.3, top: [[0, 6.78], [46, 6.78]], look: CREAM, holes: [...lower, { ...door, style: null }] });
  columnVerandah(m, f, { u0: 0.1, u1: 51.6, out: OUT, line: 3.0, posts: COLUMNS, floor: (u) => FLOOR(u) - 0.05, deck: DECK, deep: 0.46, brackets: COLUMNS.filter((u) => u < 46), column: { look: COLUMN_BLUE }, seed: 3 });
  screenedRail(m, f, OUT - 0.1, Array.from({ length: 16 }, (_, i) => 1.15 + 1.462 * i), DECK, { high: 1.62, rail: 1.0, paint: RAIL_BLUE, tall: [[5.54, 2.6], [9.92, 2.6], [14.31, 2.55], [17.23, 2.55], [20.16, 2.55]] });
  uprightBars(m, f, [[1.15, OUT - 0.1], [1.15, 0.1]], DECK, { high: 1.0, look: RAIL_BLUE });
  const round = [[split, 0.1], [split, OUT - 0.1], [51.5, OUT - 0.1], [51.5, 0]]; uprightBars(m, f, round, DECK, { high: 0.95, look: RAIL_BLUE }); // orange timber along its top in 2018
  if (fine) for (const [p, q] of [[round[0], round[1]], [round[1], round[2]], [round[2], round[3]]]) m.box(f, Math.min(p[0], q[0]) - 0.04, Math.max(p[0], q[0]) + 0.04, Math.min(p[1], q[1]) - 0.04, Math.max(p[1], q[1]) + 0.04, DECK + 0.95, DECK + 0.985, of('boards', 0xa9683f), { under: true, back: true });
  const on = (u0, u1, y0, y1, look, proud = 0.03) => m.box(f, u0, u1, 0, proud, y0, y1, look, { under: proud > 0.05 });
  for (const [u0, u1, y1, look] of [[1.9, 2.5, 5.85, NAVY], [4.42, 5.25, 5.85, DARK], [8.85, 9.6, 5.85, DARK], [23.6, 26.1, 6.2, DARK], [27.8, 29.3, 6.12, DARK], [30.9, 31.5, 5.75, NAVY], [37.6, 40, 6.3, NAVY]]) on(u0, u1, FLOOR(u0), y1, look);
  on(26.1, 27.8, 3.6, 6.2, STONE, 0.04); on(29.3, 29.65, 3.6, 6.12, STONE, 0.04);
  if (!fine) return m.box(f, door.u0, door.u1, -0.1, -0.05, door.y0, door.y1, RAIL_BLUE);
  const mid = (door.u0 + door.u1) / 2; for (const [u0, u1, lock] of [[door.u0, mid, 'right'], [mid, door.u1, 'left']]) panedDoor(m, f, -0.12, { u0, u1, y0: door.y0, y1: door.y1, panes: [2, 4], split: 0.25, look: gloss(0xa9bfdc, 'blue'), lock });
  for (const h of lower) on(h.u0 - 0.08, h.u1 + 0.08, h.y0 - 0.07, h.y0, GREY, 0.07); // slate sills
  const shut = [[1.9, 2.5], [4.42, 5.25], [8.85, 9.6], [17.8, 19.55], [23.6, 29.65], [30.9, 31.5], [37.6, 40]]; let from = 0; for (const [a, b] of [...shut, [46, 46]]) { if (a > from) on(from, a, 3.5, FLOOR((from + a) / 2) + 0.25, DARK, 0.02); from = b; } // a black foot to the wall
  on(21.95, 22.95, 5.93, 6.4, BOARD, 0.07); lettering(m, f, 'waiting room and', { mid: 22.45, o: 0.078, y: 6.08, high: 0.062, wide: 0.66, look: PALE_INK }); lettering(m, f, 'luggage store', { mid: 22.45, o: 0.078, y: 5.97, high: 0.062, wide: 0.52, look: PALE_INK }); m.box(f, 22.42, 22.48, 0.07, 0.078, 6.19, 6.35, PALE_INK);
  on(20.5, 20.95, 5.45, 6.02, BOARD, 0.07); on(20.55, 20.9, 5.5, 5.97, WHITE, 0.075); on(16.9, 17.2, 5.0, 5.5, WHITE, 0.05); // notices in cases
  for (const u of [20.2, 16.4, 13.3, 9.9]) bench(m, f, u, 0.35, FLOOR(u)); m.box(f, 23.44, 23.56, 0.45, 0.57, FLOOR(23.5) - 0.05, FLOOR(23.5) + 1.03, of('boards', 0x5b2f22), { back: true });
  for (let u = 2.4; u < 46; u += 5.94) { const [x, , z] = f.at(u, 1.6, 0); m.mesh.lathe({ x, z, sides: 12, rings: [[0.01, 6.43], [0.14, 6.435], [0.15, 6.48]], ...WHITE }); } // round lights in the ceiling
  drain(m, f, 0.12, 0.05, 7, 9.4, RAIL_BLUE); drain(m, f, 46.1, 0.05, 7.05, 9.4, RAIL_BLUE);
  settPath(m, f.across(0, 0, 1), [[-3.15, 0, 0.1, FLOOR(0.1) + 0.02], [-3.15, 0, 51.4, FLOOR(51.4) + 0.02]], { size: [0.29, 0.2], seed: 5, looks: SETT });
}

function front(m, f) {
  m.wall(f, { u0: 0, u1: 46, o: 0.05, y0: 6.78, top: [[0, 9.62], [46, 9.62]], look: HUNG, holes: upper });
  m.wall(f, { u0: 0, u1: 46, y0: 3.3, top: [[0, 6.78], [46, 6.78]], look: CREAM, holes: lower });
  m.box(f, 0, 46, 0, 0.09, 6.66, 6.78, LOOK.white, { under: true });
  const on = (u0, u1, y0, y1, look, proud = 0.03) => m.box(f, u0, u1, 0, proud, y0, y1, look, { under: proud > 0.05 });
  for (const [u0, u1, y1, look] of [[1.9, 2.5, 5.85, NAVY], [4.42, 5.25, 5.85, DARK], [8.85, 9.6, 5.85, DARK], [17.8, 19.55, 5.8, DARK], [23.6, 26.1, 6.3, DARK], [27.8, 29.3, 6.12, DARK], [30.9, 31.5, 5.75, NAVY], [37.6, 40, 6.5, NAVY]]) on(u0, u1, 3.7, y1, look);
  on(23.5, 26.2, 6.3, 6.6, DARK, 0.07); on(27.6, 29.6, 6.12, 6.42, DARK, 0.07); on(26.1, 27.8, 3.6, 6.3, STONE, 0.04); on(29.3, 29.65, 3.6, 6.12, STONE, 0.04); // the entrance, a granite pier beside it
  on(24.55, 28.8, 6.72, 7.38, BLUE, 0.1); lettering(m, f, 'the harbourside', { mid: 26.68, o: 0.112, y: 6.88, high: 0.35, wide: 3.95 });
  m.box(f, 23.15, 24.35, 0.05, 0.28, 7.7, 9.35, GREY, { under: true }); // a tall grey box under the eaves
  if (m.level < 2) return;
  on(2.5, 2.72, 3.7, 5.9, LOOK.white, 0.04); on(4.95, 5.25, 3.7, 5.82, CREAM, 0.035); on(9.6, 9.78, 3.7, 5.9, LOOK.white, 0.04); on(30.9, 31.5, 5.85, 6.35, DARK); on(30.62, 30.9, 3.7, 6.4, LOOK.white, 0.04);
  for (const [u0, u1, a] of [[16.7, 17.75, 0.14], [19.65, 20.65, 0.14]]) { on(u0, u1, 3.75, 5.85, NAVY, a); for (const y of [4.1, 5.45]) on(u0 + 0.05, u1 - 0.05, y, y + 0.12, BLUE, a + 0.02); } // two plank doors folded back
  for (const [u0, u1, y0, y1, look, p] of [[3.05, 3.98, 5.25, 5.86, NAVY], [3.35, 3.6, 4.8, 5.05, WHITE], [10.55, 10.9, 5.1, 5.6, BLUE], [13.5, 14.1, 4.75, 5.62, WHITE], [21, 21.85, 4.8, 5.62, TIMBER, 0.08], [21.1, 21.75, 4.9, 5.52, WHITE, 0.09], [30.1, 30.35, 5.4, 5.75, paint(0x3f8f7a)], [33.45, 34.5, 5.0, 5.78, BLUE], [36.1, 36.95, 4.75, 5.62, TIMBER, 0.08], [36.2, 36.85, 4.87, 5.5, WHITE, 0.09], [41.1, 42.6, 6.12, 6.55, GREY]]) on(u0, u1, y0, y1, look, p ?? 0.04);
  for (const [u, h] of [[18.62, 0.5], [31.9, 0.55], [45.05, 0.42]]) { const y = u === 31.9 ? 5.2 : 5.95; m.flat(f, [[u - 0.42 * (h > 0.5 ? 0.5 : 1), 0.05, y], [u + 0.42 * (h > 0.5 ? 0.5 : 1), 0.05, y], [u + 0.36 * (h > 0.5 ? 0.5 : 1), 0.05, y + h * 0.65], [u, 0.05, y + h], [u - 0.36 * (h > 0.5 ? 0.5 : 1), 0.05, y + h * 0.65]], [0, 1, 0], DARK); } // boards shaped like a gable
  for (const u of [1.6, 9.9, 17.2, 23.5, 30.15, 37.2]) on(u - 0.17, u + 0.17, 6.12, 6.42, GREY, 0.22); // lamps in boxes
  for (const u of [0.35, 22.75]) m.mesh.bar(f.at(u, 0.05, 9.25), f.at(u, 0.4, 9.2), 0.11, WHITE, 8); // cameras in white domes
  on(11.0, 11.75, 5.98, 6.06, DARK, 0.2); drain(m, f, 0.12, 0.05, 3.7, 9.4, GREY); m.mesh.bar(f.at(26.6, 0.1, 9.5), f.at(26.6, 0.1, 8.55), 0.035, IRON, 6);
  for (const u of [22.9, 18.6].map((s) => 51.2 - s)) bench(m, f, u, 0.8, 3.7);
}


const OFFICE = gloss(0x1d2a5e, 'blue'), OFFICE_WINDOW = { u0: 1.67, u1: 3.01, y0: 5.05, y1: 6.09, style: { split: [0.5], vent: [0.5, 0.5], grid: [3, 2] } }, NOTICE = gloss(0xb9c6cf);
// The low store's end: before 2015 the harbour office's door, window and two notice boards (P109); since then a wide dark shutter (P1118, from far off, so to about half a metre).
function officeEnd(m, g, decked) {
  const on = (u0, u1, y0, y1, look, proud = 0.03) => m.box(g, u0, u1, 0, proud, y0, y1, look, { under: true });
  if (decked) { on(2.5, 6, 4.02, 6.5, gloss(0x3a4450, 'grey'), 0.04); on(2.4, 6.1, 6.5, 6.66, LOOK.white, 0.1); return; }
  on(0.48, 1.24, 4.02, 6.07, DARK); on(1.6, 3.12, 4.86, 4.94, NAVY, 0.14); on(0, 8, 6.9, 7.02, DARK, 0.05);
  for (const [a, b] of [[0.24, 1.58], [1.63, 2.6]]) { on(a, b, 6.22, 6.86, NOTICE, 0.05); for (const [y, k] of [[6.7, 0.7], [6.57, 0.85], [6.44, 0.4], [6.31, 0.75]]) m.box(g, (a + b) / 2 - ((b - a) * k) / 2, (a + b) / 2 + ((b - a) * k) / 2, 0.05, 0.054, y, y + 0.06, BLUE); }
}

function ends(m, f, decked) { const fine = m.level > 1;
  const s = f.across(0, 0, -1), n = f.across(46, 0, 1); // the south end's u is this frame's o; the north end's runs in from the corner
  m.wall(s, { u0: -8, u1: 0, y0: 3.3, top: [[-8, 9.62], [0, 9.62]], look: CREAM });
  m.box(s, -1.85, -0.6, 0, 0.03, 7.58, 9.05, LOOK.white); m.box(s, -7.45, -2.9, 0, 0.08, 7.75, 8.42, BLUE, { under: true }); lettering(m, s, 'the harbourside', { mid: -5.18, o: 0.09, y: 7.91, high: 0.36, wide: 4.25 });
  // the outside stair within its white wall, a way through under its landing
  const S = (u, y) => [u, 1.4, y], face = (pts) => m.flat(s, pts, [0, 1, 0], WHITE);
  face([S(-6.2, 3.3), S(-1.35, 3.3), S(-1.35, 7.6), S(-1.75, 7.6), S(-6.2, 4.05)]); face([S(-1.35, 6.0), S(-0.25, 6.0), S(-0.25, 7.6), S(-1.35, 7.6)]); face([S(-0.25, 3.3), S(0, 3.3), S(0, 7.6), S(-0.25, 7.6)]);
  m.flat(s, [[-1.35, 1.0, 3.3], [-0.25, 1.0, 3.3], [-0.25, 1.0, 6], [-1.35, 1.0, 6]], [0, 1, 0], DARK); m.box(s, -1.35, -0.6, 1.0, 1.38, 3.4, 4.85, WHITE);
  m.flat(s, [[0, 0, 3.3], [0, 1.4, 3.3], [0, 1.4, 7.6], [0, 0, 7.6]], [1, 0, 0], WHITE);
  for (const [a, b] of [[[-1.75, 7.6], [0, 7.6]], [[-6.2, 4.05], [-1.75, 7.6]]]) { m.flat(s, [[a[0], 1.4, a[1]], [b[0], 1.4, b[1]], [b[0], 1.15, b[1]], [a[0], 1.15, a[1]]], [0, 0, 1], LOOK.white); m.flat(s, [[a[0], 1.15, a[1]], [b[0], 1.15, b[1]], [b[0], 0, b[1] - 0.9], [a[0], 0, a[1] - 0.9]], [0, 0, 1], TREAD); }
  m.box(s, -0.32, 0, 1.4, 2.7, 3.3, 6.05, WHITE); m.box(s, -0.36, 0.04, 1.36, 2.74, 6.05, 6.36, STONE, { under: true });
  if (m.level > 1) {
    m.box(s, -1.42, -0.3, 1.4, 1.45, 6.02, 6.5, NAVY, { under: true }); m.box(s, -1.8, -1.46, 1.4, 1.42, 5.05, 5.6, YELLOW); m.box(s, -6.3, -5.65, 0, 0.25, 8.5, 8.82, GREY, { under: true }); m.box(s, -7.35, -6.6, 0, 0.03, 5.2, 5.72, WHITE);
    for (const [i, c] of [0xc83a2c, 0xe0b030, 0x2f6fa8].entries()) m.box(s, -7.28, -6.67, 0.03, 0.04, 5.56 - i * 0.15, 5.68 - i * 0.15, paint(c));
    m.box(s, -8.6, -8.05, 0.15, 0.75, 3.9, 5.05, BOX);
  }
  const pair = { u0: 0.57, u1: 1.55, y0: 7.05, y1: 9.14, style: null, deep: 0.12 }; m.wall(n, { u0: 0, u1: 8, y0: 6.9, top: [[0, 9.62], [8, 9.62]], look: WHITE, holes: [pair] }); // two glazed doors onto the terrace (P109; still there in P1118)
  if (m.level < 2) m.box(n, pair.u0, pair.u1, -0.12, -0.08, pair.y0, pair.y1, DARK); else for (const [u0, u1, lock] of [[pair.u0, 1.06, 'right'], [1.06, pair.u1, 'left']]) panedDoor(m, n, -0.1, { u0, u1, y0: pair.y0, y1: pair.y1, panes: [1, 4], split: 0.2, look: LOOK.white, lock });
  // the harbour office's name, up before 2015 (P109) and gone by 2024 (P1118)
  if (!decked) { m.box(n, 1.76, 7.03, 0, 0.06, 8.46, 9.18, OFFICE, { under: true }); lettering(m, n, 'harbour office', { mid: 4.0, o: 0.068, y: 8.64, high: 0.36, wide: 3.84 }); }
  // the flat-topped store at the north end, a terrace with a rail on it
  m.wall(f, { u0: 46, u1: 50.9, y0: 3.4, top: [[46, 7], [50.9, 7]], look: WHITE, holes: [{ u0: 47.2, u1: 48.65, y0: 5.32, y1: 6.38, style: { split: [0.5], vent: [0.5, 0.5] } }] });
  m.wall(f.across(50.9, 0, 1), { u0: 0, u1: 8, y0: 3.4, top: [[0, 7], [8, 7]], look: WHITE, holes: decked ? [] : [OFFICE_WINDOW] }); if (fine) officeEnd(m, f.across(50.9, 0, 1), decked); m.flat(f, [[46, 0, 7], [50.9, 0, 7], [50.9, -8, 7], [46, -8, 7]], [0, 0, 1], FELT); m.box(f, 46, 50.95, -0.02, 0.05, 6.9, 7.03, DARK, { under: true });
  rail(m, f, decked ? [[50.75, 0], [50.75, -7.9]] : [[46.1, -0.15], [50.75, -0.15], [50.75, -7.9]], 7, 0.94); picnic(m, f, 49.2, -2.5, 7);
}


// The steel containers further out on the quay, [x, z, turn, height of its foot, paint]: from 2015 the blue ones past the store (P1137, P1694) and those at the head of the quay, some two high (P234, whose camera is only roughly known, so its places are to a few metres);
// before that the one pale with rust that P109 shows. The open quay between them is kept clear, as P109 has it: they come and go with the ship.
const NAVY_BOX = gloss(0x24426e, 'blue', 170), BRIGHT_BOX = gloss(0x2a6a9c, 'blue', 170), WORN_BOX = of('sheet', 0x4a6176), GREY_BOX = gloss(0xc3c8ca, 'white', 170), RUST = of('concrete', 0x6e4a36);
const SINCE_2015 = [[226.4, -911.6, 0, 4.08, NAVY_BOX], [229.6, -912.6, -0.04, 4.08, BRIGHT_BOX], [228.4, -917.6, -0.02, 4.1, NAVY_BOX], [254, -946.4, -0.3, 4.14, WORN_BOX], [254.1, -946.3, -0.3, 6.74, WORN_BOX], [264, -957, -0.34, 4.14, NAVY_BOX], [264, -957, -0.35, 6.74, BRIGHT_BOX], [259.4, -950, -0.33, 4.14, NAVY_BOX], [259.4, -950.1, -0.33, 6.74, GREY_BOX]], BEFORE = [[229.4, -911, 0.1, 4.08, of('concrete', 0xb9a78c)]];
function containers(m, f, decked) { for (const [x, z, turn, y, look] of decked ? SINCE_2015 : BEFORE) { const dx = x - f.x, dz = z - f.z; smallContainer(m, f, dx * f.t[0] + dz * f.t[1], dx * f.n[0] + dz * f.n[1], y, { long: 2.99, wide: 2.44, high: 2.58, turn, look, roof: RUST }); } }

function quay(m, f, decked) {
  const U = (s) => 51.2 - s, O = (t) => 2 - t, edge = O(-6), fine = m.level > 1;
  // the little hipped store by the water, blue doors to the harbour
  const a = 27.2, b = 30.4, c = 5.5, d = 7.5, e = 0.3, Y = 5.75, R = 6.95, mid = (c + d) / 2;
  m.box(f, a, b, c, d, 3.4, Y, WHITE, { back: true }); m.box(f, a - e, b + e, c - e, d + e, Y - 0.04, Y + 0.06, GREY, { under: true, back: true }); m.box(f, a + 0.45, b - 0.45, d, d + 0.03, 3.85, 5.6, NAVY);
  for (const [p, out] of [[[[a - e, d + e], [b + e, d + e], [b - 1.1, mid], [a + 1.1, mid]], [0, 1, 1]], [[[a - e, c - e], [b + e, c - e], [b - 1.1, mid], [a + 1.1, mid]], [0, -1, 1]], [[[a - e, c - e], [a - e, d + e], [a + 1.1, mid]], [-1, 0, 1]], [[[b + e, c - e], [b + e, d + e], [b - 1.1, mid]], [1, 0, 1]]]) m.flat(f, p.map(([u, o]) => [u, o, o === mid ? R : Y + 0.06]), out, PALE);
  if (fine) { m.box(f, (a + b) / 2 - 0.012, (a + b) / 2 + 0.012, d + 0.03, d + 0.04, 3.85, 5.6, DARK); const w = f.across(a, mid, -1); m.box(w, 0.15, 0.6, 0, 0.03, 5.15, 5.45, YELLOW); drain(m, w, -0.85, 0, 3.6, 5.6, DARK); m.box(w, -0.9, 0.55, 0, 0.6, 4.72, 4.8, SEAT, { under: true }); m.box(w, -0.4, 0.4, 0.05, 0.55, 3.7, 4.55, RED, { under: true }); }

  // rails along the edge, with gaps for the ladders, the store and the steps
  for (const [s0, s1] of [[58.2, 48.8], [43, 30.6], [20.4, 9.7]]) rail(m, f, [[U(s0), edge], [U(s1), edge]], 3.95);
  rail(m, f, [[U(9.4), O(-5.2)], [U(0.6), O(-5.2)], [U(0.6), O(-8.2)]], 4.0);
  if (!decked) { // steel containers beside the store in 2011
    m.box(f, U(8.1), U(5.8), 0.05, 2, 4, 6.62, BOX); m.box(f, U(0.7), U(-5.35), O(0.85), O(-1.6), 4.2, 7.0, BOX, { back: true });
  }
  containers(m, f, decked); quayPaving(m, decked);
  if (!fine) return;
  // two flights down the wall: one at the step in the quay by the store, one further along towards the town
  const flight = (s0, y0, s1, y1, t0, t1) => { const n = Math.round((y0 - y1) / (fine ? 0.24 : 0.8)); for (let i = 0; i < n; i++) { const p = U(s0 + ((s1 - s0) * i) / n), q = U(s0 + ((s1 - s0) * (i + 1)) / n), h = y0 - ((y0 - y1) * (i + 1)) / n; m.box(f, Math.min(p, q), Math.max(p, q), O(t0), O(t1), h - 0.45, h, TREAD, { under: true }); } };
  flight(8.7, 3.95, 2.6, -2.2, -5.3, -6.5); flight(67.6, 3.7, 62.9, 0.3, -6.3, -7.6); m.box(f, U(62.9), U(61.7), O(-6.3), O(-7.6), -0.2, 0.3, TREAD, { under: true }); flight(61.7, 0.3, 57.9, -2.4, -6.3, -7.6);
  for (const [p, q] of [[[67.6, 3.7], [62.9, 0.35]], [[61.7, 0.35], [57.9, -2.35]]]) m.mesh.bar(f.at(U(p[0]), O(-7.66), p[1] - 0.15), f.at(U(q[0]), O(-7.66), q[1] - 0.15), 0.13, TIMBER, 4);
  for (const s of [45.6, 43.9, 28.5, 27.3, 9.1]) m.box(f, U(s) - 0.17, U(s) + 0.17, O(-6), O(-6.95), -4, 4.0, TIMBER); // fender piles; ladders between
  if (fine) for (const s of [44.75, 27.9]) { for (const w of [-0.22, 0.22]) m.mesh.bar(f.at(U(s) + w, O(-6.85), -2.5), f.at(U(s) + w, O(-6.85), 4.9), 0.03, GREY, 5); for (let y = -2.2; y < 4; y += 0.3) m.mesh.bar(f.at(U(s) - 0.22, O(-6.85), y), f.at(U(s) + 0.22, O(-6.85), y), 0.018, GREY, 4); }
  m.mesh.bar(f.at(U(4.9), O(2.1), 9.4), f.at(U(4.9), O(2.1), 14.1), 0.025, GREY, 5); m.mesh.bar(f.at(U(1.3), O(5.5), 7), f.at(U(1.3), O(5.5), 12.3), 0.09, TIMBER, 6); m.mesh.bar(f.at(U(1.3), O(5.5), 12.25), f.at(U(1.6), O(4.7), 12.4), 0.07, IRON, 5);
  for (const s of [29.3, 18.4]) { const [x, , z] = f.at(U(s), O(-5.45), 0); m.mesh.lathe({ x, z, sides: 12, rings: [[0.3, 3.7], [0.24, 3.85], [0.19, 4.25], [0.34, 4.34], [0.34, 4.44], [0.02, 4.5]], ...WHITE }); }
  for (const [s, t] of [[26.1, -4.5], [18.5, -4.9]]) { m.box(f, U(s) - 0.5, U(s) + 0.5, O(t) - 0.32, O(t) + 0.32, 3.8, 4.4, YELLOW, { back: true }); m.box(f, U(s) - 0.42, U(s) + 0.42, O(t) - 0.24, O(t) + 0.24, 4.4, 4.6, YELLOW, { back: true }); } // grit bins
  for (const [s, t] of [[9.7, -6.1], [73.1, -6.6]]) { m.mesh.lathe({ x: f.at(U(s), O(t) + 0.18, 0)[0], z: f.at(U(s), O(t) + 0.18, 0)[2], sides: 12, rings: [[0.1, 4.33], [0.3, 4.4], [0.38, 4.75], [0.3, 5.1], [0.1, 5.17]], ...RED }); } // lifebuoys in round red cases
  for (const s of [60.4, 53]) m.box(f, U(s) - 0.35, U(s) + 0.35, edge - 0.22, edge - 0.04, 4.35, 4.95, GREY, { under: true, back: true });
  for (const [s, y] of [[5.4, 3.35], [65.2, 2.95]]) m.box(f, U(s) - 0.5, U(s) + 0.5, O(-6), O(-6.75), y - 0.2, y + 0.25, paint(0x4f9cc4), { under: true });
  if (!decked) { picnic(m, f, 24.3, 2.6, 3.9); picnic(m, f, 14.3, 2.2, 3.8); }
}

export const HARBOURSIDE = {
  112445606: (mesh, level, b, Maker, year = 9999) => { const m = new Maker(mesh, level), { f } = side(at(51.2, 2), at(5.2, 2)), decked = year >= 2015; roofs(m, f, decked); (decked ? deckedFront : front)(m, f); ends(m, f, decked); quay(m, f, decked); },
};
