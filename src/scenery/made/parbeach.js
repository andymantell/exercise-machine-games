// Par Beach, St Martin's: the three boat sheds at the top of the sand, the hut behind them, two long sheds under corrugated roofs, and what lies about on the
// working ground between. Plans and ridges come from the laser survey, doors and stuff from one photograph off the hill and one off the sand (places in
// tools/scenery/gardens.json). The sides no photograph shows are judged. Heights are above mean sea level.
import { WALLS, LOOK, lin } from '../parts.js';
import { plant } from '../garden.js';
import { LAYER } from '../textures.js';
import gardens from './gardens.gen.js';
import { boulders } from './newgrimsby.js';
import { side } from './westfront.js';

const SHEET = { layer: LAYER.sheet, color: lin(0x8c857a) }, DARK = { layer: LAYER.sheet, color: lin(0x6c665f) }, BROWN = { layer: LAYER.sheet, color: lin(0x5a4a3e) }, GREY = { layer: LAYER.boards, color: lin(0x8f897d) }, RED = { layer: LAYER.boards, color: lin(0x7a2a22) };
const TAN = { layer: LAYER.boards, color: lin(0xa88a5a) }, BLACK = { layer: LAYER.boards, color: lin(0x39281f) }, PALE = { layer: LAYER.render, color: lin(0xb9bfb4) }, DOOR = { layer: LAYER.render, color: lin(0x231e1b) }, GRIT = { layer: LAYER.render, color: lin(0xa9a598) };

// A shed under one ridge from a to b. looks: the wall at a, the wall at b, the long sides.
function shed(m, a, b, half, { y0, eave, ridge, looks: [first, last, sides], cover = SHEET, verge = 0.18 }) {
  const { f, long } = side(a, b), line = [[0, eave], [long, eave]], gable = [[-half, eave], [0, ridge], [half, eave]], ends = [f.across(0, 0, -1), f.across(long, 0, 1)];
  m.wall(f, { u0: 0, u1: long, o: half, y0, top: line, look: sides }); m.wall(f.back(0, -half), { u0: -long, u1: 0, y0, top: [[-long, eave], [0, eave]], look: sides });
  [first, last].forEach((look, i) => m.wall(ends[i], { u0: -half, u1: half, y0, top: gable, look }));
  m.roof(f, { u0: -verge, u1: long + verge, ridge, front: [half, eave], back: [-half, eave], cover, gutter: false, tiles: null });
  return { f, long, ends };
}
const door = (m, f, u0, u1, y0, y1, look) => m.box(f, u0, u1, -0.02, 0.05, y0, y1, look); // planked, standing a little proud

function south(m) { // the lowest of the three: rubble walls, its seaward gable of red boards
  const { ends: [w, e] } = shed(m, [3018.45, -5257.7], [3026.65, -5252.8], 2.2, { y0: 6.2, eave: 8.75, ridge: 10.05, looks: [WALLS.granite, RED, WALLS.granite] });
  door(m, w, -0.2, 0.75, 7.3, 9.05, DOOR); door(m, w, -0.35, 0.1, 9.3, 9.6, DOOR); door(m, e, -1.05, 0.35, 6.8, 8.7, DOOR);
}
function pair(m) { // two more beside it, of grey boards, sharing a valley
  for (const [a, b, seaward] of [[[3023.5, -5262.9], [3031.0, -5255.7], 1], [[3026.9, -5265.6], [3034.0, -5258.8], 0]]) {
    const { ends: [w, e] } = shed(m, a, b, 2.1, { y0: 6.2, eave: 8.6, ridge: 9.75, looks: [GREY, GREY, WALLS.granite] });
    for (const u of [-0.95, 0.03]) door(m, w, u, u + 0.92, 7.3, 9.0, seaward && u > 0 ? TAN : { ...GREY, color: lin(0x7c766b) });
    if (seaward) door(m, e, -0.5, 0.6, 6.7, 8.8, DOOR); else m.window(e, 0.02, { u0: -0.3, u1: 0.45, y0: 7.9, y1: 8.6, style: 'one' });
  }
}
function hut(m) { // dark boards between white corners, a ribbed brown roof with lichen along the verge
  const { f, long, ends: [w] } = shed(m, [3010.6, -5271.5], [3015.6, -5274.1], 2.1, { y0: 5.5, eave: 7.75, ridge: 9.8, looks: [BLACK, BLACK, LOOK.white], cover: BROWN, verge: 0.25 });
  for (const [u0, u1] of [[-2.12, -1.6], [1.6, 2.12]]) m.box(w, u0, u1, -0.02, 0.06, 5.5, 7.72, LOOK.white);
  m.window(w, 0.03, { u0: -0.35, u1: 0.85, y0: 6.75, y1: 7.6, style: 2 });
  if (m.level > 1) { m.box(w, -1.45, -1.1, 0, 0.03, 7.7, 7.9, LOOK.white); for (const s of [1, -1]) m.flat(f, [[-0.27, 0, 9.93], [-0.12, 0, 9.93], [-0.12, s * 2.3, 7.7], [-0.27, s * 2.3, 7.7]], [0, s * 0.7, 1], LOOK.lichen); for (let u = 0.7; u < long; u += 0.95) m.box(f, u, u + 0.12, -2.14, -2.08, 5.6, 7.7, GRIT, { back: true }); }
}
function longShed(m) { // behind the hedge by the lane, three pale sheets let into its roof
  const { f, long } = shed(m, [2981.95, -5212.9], [2995.05, -5223], 3.6, { y0: 6.6, eave: 9.3, ridge: 11.2, looks: [GRIT, GRIT, GRIT], cover: DARK });
  for (const k of [0.2, 0.5, 0.8]) { const at = (u, o) => [u, o, 11.2 + (o * 1.9) / 3.6 + 0.115]; m.flat(f, [at(k * long - 0.6, -0.5), at(k * long + 0.6, -0.5), at(k * long + 0.6, -2), at(k * long - 0.6, -2)], [0, -0.5, 1], PALE); }
}

// Boulders set along the head of the beach before the sheds: [x, z, radius, top].
const STONES = [[3035.0, -5243.5, 0.5, 5.35], [3036.0, -5244.5, 0.75, 5.5], [3037.4, -5245.2, 0.55, 5.4], [3038.6, -5246.1, 0.8, 5.55], [3039.9, -5246.5, 0.5, 5.2], [3040.7, -5247.9, 0.8, 5.65], [3042.9, -5250.1, 0.85, 5.75]];

const by = (build) => (mesh, level, b, Maker) => build(new Maker(mesh, level));
export const PAR_BEACH = {
  233783225: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); south(m); boulders(m, STONES, { under: 1.2, pale: true }); plant(mesh, gardens.parbeach, level); },
  1329040165: by(pair), 1329040166: by(hut), 1329040164: by(longShed),
  233783175: by((m) => shed(m, [2970.15, -5205.1], [2977.1, -5210.45], 2.6, { y0: 8, eave: 10.4, ridge: 11.8, looks: [WALLS.granite, WALLS.granite, WALLS.granite], cover: DARK })),
};
