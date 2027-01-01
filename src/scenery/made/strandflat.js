// The flat-roofed house between the Strand's backs and the sea road, Hugh Town (OpenStreetMap 232960429): a long upper floor of glass and dark boards under one thin white roof, a deck before it.
// P1490, from a tower: its roof, its south-east side and its north-east end. Not seen, so judged: the other two walls, and the lower floor behind the building in front.
// u runs along the south-east side, o out from it; heights are above mean sea level.
import { Frame } from '../parts.js';
import { between, built, gloss, of, xz } from '../kit/basics.js';
import { flatRing } from '../kit/ground.js';
import { casement } from '../kit/windows.js';

// The house is no rectangle: its roof's corners [u, o], left to right along the front and back along the rear (the map's outline narrows the same way).
const B = new Frame(593.68, -623.2, 0.7397, -0.6729), ROOF = [[-0.05, 0], [7.8, 0], [8.25, -3.55], [0.65, -5.25]], [A, W] = [0.1, 7.66], WALLS = [[A, -0.14], [W, -0.14], [8.07, -3.4], [0.75, -5.05]], FOOT = 5, FLOOR = 9.8, HEAD = 11.95, LAND = 9.5, TOP = 12.24;
const WHITE = gloss(0xecedec), FELT = of('concrete', 0xd9dce0), FASCIA = gloss(0x8597a8), GREYBLUE = gloss(0x77899a), DARK = of('boards', 0x3a322e), CREAM = of('render', 0xd6cdaa), SEA = of('render', 0xa9ae9a), DECK = of('boards', 0x5a4c42);

function flat(m) {
  const band = casement(1.05, 2.75, 10.95, 11.88, { split: [0.34, 0.67] }), small = casement(5.1, 5.72, 11.1, 11.9, { split: [] }), glass = casement(5.78, 6.72, FLOOR + 0.2, 11.9, { split: [0.5] }, { paint: GREYBLUE, frame: 0.08 }), low = casement(1.2, 2.6, 7.7, 8.9, { split: [0.5] }), low2 = casement(4.6, 6, 7.7, 8.9, { split: [0.5] });
  const F = new Frame(...xz(B, 0, -0.14), ...B.t), side = (i) => between(xz(B, ...WALLS[i]), xz(B, ...WALLS[(i + 1) % 4])), plain = (i, holes = []) => { const { f, long } = side(i); m.wall(f, { u0: 0, u1: long, y0: FOOT, top: [[0, HEAD], [long, HEAD]], look: SEA, holes }); };
  m.wall(F, { u0: A, u1: W, y0: FLOOR, top: [[A, HEAD], [W, HEAD]], look: DARK, holes: [band, small, glass] }); m.wall(F, { u0: A, u1: W, y0: FOOT, top: [[A, FLOOR], [W, FLOOR]], look: SEA, holes: [low, low2] });
  m.box(F, A - 0.02, A + 0.13, -0.05, 0.1, FLOOR, HEAD, WHITE); m.box(F, A + 0.13, 2.8, -0.02, 0.05, FLOOR, 10.88, GREYBLUE); m.box(F, 6.74, 6.86, -0.02, 0.12, FLOOR, HEAD, WHITE); m.box(F, W - 0.42, W + 0.02, -0.05, 0.13, FOOT, HEAD, CREAM);
  plain(1); plain(2, [casement(1.2, 3, 10.5, 11.7, { split: [0.5] }), casement(4.4, 6.4, 10.5, 11.7, { split: [0.34, 0.67] }), casement(2.4, 3.6, 7.4, 8.6, { split: [0.5] })]); plain(3);
  // the roof: one white sheet with a grey-blue edge, hanging a little over every side
  flatRing(m, B, ROOF, TOP, FELT); ROOF.forEach((p, i) => { const q = ROOF[(i + 1) % 4], out = [p[1] - q[1], q[0] - p[0], 0]; m.flat(B, [[...p, HEAD - 0.03], [...q, HEAD - 0.03], [...q, TOP - 0.05], [...p, TOP - 0.05]], out, FASCIA); m.flat(B, [[...p, TOP - 0.05], [...q, TOP - 0.05], [...q, TOP], [...p, TOP]], out, FELT); });
  m.flat(B, ROOF.map((p) => [...p, HEAD - 0.03]), [0, 0, -1], WHITE);
  // the deck
  m.box(F, 0.6, W - 0.5, 0, 1.5, LAND - 0.25, LAND, DECK, { under: true }); if (m.level > 0.5) { for (const u of [0.7, 4, W - 0.62]) { m.box(F, u - 0.06, u + 0.06, 1.36, 1.48, FOOT, LAND - 0.25, DECK); m.box(F, u - 0.045, u + 0.045, 1.39, 1.47, LAND, LAND + 0.95, WHITE); } for (const y of [0.3, 0.6, 0.9]) m.box(F, 0.6, W - 0.5, 1.4, 1.45, LAND + y, LAND + y + 0.07, WHITE, { under: true, back: true }); }
}

export const STRAND_FLAT = { 232960429: built(flat) };
