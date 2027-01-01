// Rockpool, Old Grimsby, Tresco: one low house of cedar boards gone silver under a great hipped roof of dark slates, with a hipped wing running back at its north end. The same make as Coral and Pearl up the hill.
// Read from P1286 (the north and west sides), P1230 (from above), P1349 and P1318 (its roof and glimpses of its sea side), solved together with the laser survey (photo-tools/house).
// u runs along the sea front from its south end, o out from it, metres over mean sea.
// Judged: the whole of the sea front and the south side, hidden by the garden in every photograph: glazed doors between oak posts, as on the sides that are seen. The west wall south of the wing has two windows by the same guess.
import { Frame } from '../parts.js';
import { shiplap } from '../kit.js';
import { built, flipped, gloss, of } from '../kit/basics.js';
import { jambs, levelBoards, sideWall } from '../kit/walls.js';
import { laidStack } from '../kit/chimneys.js';
import { oakLight } from '../kit/windows.js';
import { forkedPalm, grow } from '../kit/planting.js';
import { boulderLine, wallCore } from '../kit/yardwalls.js';

const AT = [-721.879, -5781.778, 0.08766, -0.99615], LONG = 15.818, BACK = -10.089, RIDGE = { o: -4.987, y: 11.777 }, FALL = 0.4638, FOOT = 6.6, FLOOR = 7.08, HEAD = 9.1;
const SLATE = of('slate', 0x464c54), HIPS = of('slate', 0x4e4a46), SILVER = of('boards', 0xb3a999), CEDAR = of('boards', 0x8a6f58), BLACK = gloss(0x22252a, 'black'), OAK = gloss(0x77604a, 'brown'), WALL = RIDGE.y - FALL * -RIDGE.o - 0.05;
const glass = (a, b, split, y0 = FLOOR) => oakLight(a, b, y0, HEAD, split, { paint: OAK, frame: 0.1 });
const posts = (m, g, holes, o) => jambs(m, g, holes.flatMap((h) => [h.u0 - 0.04, h.u1 + 0.04]), o, FLOOR - 0.1, HEAD + 0.05, 0.08, 0x8d775f);
function side(m, f, u, way, o0, o1, look, holes, seed, top = WALL) { const s = sideWall(m, f, u, way, { o0, o1, y0: FOOT, y1: top, look, holes }); if (m.level > 2) shiplap(m, s.g, { y0: FOOT, y1: top, span: () => [s.a, s.b], holes: s.holes }, look, { high: 0.15, thick: 0.018, seed, vary: 0.15 }); jambs(m, s.g, [s.a + 0.05, s.b - 0.05], 0, FOOT, top, 0.1, 0x8a7a66, 0.035); posts(m, s.g, s.holes, 0); return s; }
function house(m) {
  const f = new Frame(...AT), W = f.back(0, 0), fine = m.level > 1, way = { cover: SLATE, eaves: 0.422, spout: BLACK, tiles: HIPS };
  m.roof(f, { u0: -0.422, u1: 16.24, mid: RIDGE.o, ridge: RIDGE.y - 0.05, front: [0, WALL], back: [BACK, WALL], hip: { left: 5.408, right: 5.572 }, ...way });
  const c = 12.2, half = 2.667, top = 10.871, [x, , z] = f.at(c, 0, 0), w = new Frame(x, z, -f.n[0], -f.n[1]); m.roof(w, { u0: 6.9, u1: 13.394, mid: 0, ridge: top - 0.05, front: [half, WALL], back: [-half, WALL], hip: { right: 2.967 }, ...way });
  const front = [glass(1.2, 3.7, [0.34, 0.67]), glass(5.4, 8.2, [0.34, 0.67]), glass(10.3, 12.9, [0.34, 0.67]), glass(14.0, 14.9, [], 7.9)]; levelBoards(m, f, { u0: 0, u1: LONG, y0: FOOT, y1: WALL, holes: front, look: SILVER, seed: 3 }); posts(m, f, front, 0);
  side(m, f, LONG, 1, BACK, 0, SILVER, [glass(-4.75, -4.1, [], 7.85), glass(-9.3, -8.0, [0.5], 7.9)], 5); side(m, f, 0, -1, BACK, 0, SILVER, [glass(-6.2, -4.0, [0.5], 7.9)], 7);
  const end = 14.867, hind = flipped(-1, [glass(1.5, 3.2, [0.5], 7.9), glass(5.6, 7.6, [0.34, 0.67])]); levelBoards(m, W, { u0: -9.531, u1: 0, o: -BACK, y0: FOOT, y1: WALL, holes: hind, look: CEDAR, seed: 9 }); posts(m, W, hind, -BACK); levelBoards(m, W, { u0: -LONG, u1: -end, o: -BACK, y0: FOOT, y1: WALL, look: SILVER, seed: 10 });
  side(m, f, end, 1, -12.972, BACK, SILVER, [glass(-12.75, -10.5, [0.27, 0.64])], 11); side(m, f, 9.531, -1, -12.972, BACK, CEDAR, [], 13);
  levelBoards(m, W, { u0: -end, u1: -9.531, o: 12.972, y0: FOOT, y1: WALL, look: CEDAR, seed: 15 }); jambs(m, W, [-end + 0.05, -9.58], 12.972, FOOT, WALL, 0.1, 0x8a6f55, 0.035);
  if (fine) { m.box(W, -10.75, -10.2, 12.97, 13.02, 7.0, 7.75, of('boards', 0x6d5745)); m.pipe(W, -9.65, 12.972, FOOT + 0.4, WALL, BLACK); m.pipe(f, 0.3, 0, FOOT + 0.4, WALL, BLACK); m.pipe(f, 15.5, 0, FOOT + 0.4, WALL, BLACK);
    for (const u of [9.72, 6.45, 4.42]) m.skylight(f, { u0: u - 0.32, u1: u + 0.32, mid: RIDGE.o, ridge: RIDGE.y, o: BACK - 0.422, y: WALL - 0.196 + 0.05, from: u > 9 ? 0.34 : u > 6 ? 0.34 : 0.55, to: u > 9 ? 0.48 : u > 6 ? 0.5 : 0.69 }); }
  laidStack(m, f, { u0: 5.57, u1: 6.23, o0: -5.3, o1: -4.66, y0: 11.3, y1: 12.45 }, { look: of('render', 0xe3e0d8) }, { look: of('render', 0xd6d2c8), high: 0.07, over: 0.06 }, [[5.9, -4.98, 'short']], of('render', 0xa4512f), 5);
}
function garden(m) { // a low line of stones between the lawn and the border on its north side, and the border's own plants
  const f = new Frame(...AT), edge = [[18.6, 2.5, 7.25], [18.9, -2.5, 7.25], [18.2, -7.5, 7.2], [17.2, -11.5, 7.2]]; wallCore(m, f, edge, 6.6, 7.2); if (m.level > 1) boulderLine(m, f, edge, 6.7, 7.2, { size: 0.3, seed: 5 }); grow(m, 'rockpool');
  // cabbage palms: between the lane and the beach, and two on the lawn behind
  for (const [u, o, y, h] of [[-2.7, 15.9, 5.2, 8.7], [-5.3, 20, 4.8, 7.9], [-7.6, 22.5, 4.7, 7.7], [-10.4, 20.3, 4.8, 7.9], [-12.8, 16.6, 5.0, 8.2], [-9.2, 14.2, 5.2, 8.5], [1.5, 15, 5.0, 7.6], [12.5, -18.2, 6.95, 9.9], [9.9, -18.4, 7.0, 9.8]]) forkedPalm(m, f, { at: [u, o], foot: y - 0.2, fork: [u + 0.12, o, y + (h - y) * 0.42], r: 0.13, heads: [[u - 0.65, o + 0.1, h - 0.7, 1.25], [u + 0.7, o + 0.3, h - 0.45, 1.25], [u + 0.1, o - 0.45, h, 1.2], [u + 0.15, o + 0.5, h - 0.2, 1.15]], plumes: [[u + 0.2, o + 0.3, h - 0.9], [u - 0.3, o, h - 0.6]] });
}
export const ROCKPOOL = { 232633493: built(house, garden) };
