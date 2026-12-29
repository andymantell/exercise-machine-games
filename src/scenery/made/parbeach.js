// Par Beach, St Martin's: round the boat sheds (which are modelled: ../close.js): two long sheds under corrugated roofs, and what lies about on the
// working ground between. Plans and ridges come from the laser survey, doors and stuff from one photograph off the hill and one off the sand (places in
// tools/scenery/gardens.json). The sides no photograph shows are judged. Heights are above mean sea level.
import { WALLS, lin } from '../parts.js';
import { plant } from '../garden.js';
import { LAYER } from '../textures.js';
import gardens from './gardens.gen.js';
import { boulders } from './newgrimsby.js';
import { side } from './westfront.js';

const SHEET = { layer: LAYER.sheet, color: lin(0x8c857a) }, DARK = { layer: LAYER.sheet, color: lin(0x6c665f) }, PALE = { layer: LAYER.render, color: lin(0xb9bfb4) }, GRIT = { layer: LAYER.render, color: lin(0xa9a598) };

// A shed under one ridge from a to b. looks: the wall at a, the wall at b, the long sides.
function shed(m, a, b, half, { y0, eave, ridge, looks: [first, last, sides], cover = SHEET, verge = 0.18 }) {
  const { f, long } = side(a, b), line = [[0, eave], [long, eave]], gable = [[-half, eave], [0, ridge], [half, eave]], ends = [f.across(0, 0, -1), f.across(long, 0, 1)];
  m.wall(f, { u0: 0, u1: long, o: half, y0, top: line, look: sides }); m.wall(f.back(0, -half), { u0: -long, u1: 0, y0, top: [[-long, eave], [0, eave]], look: sides });
  [first, last].forEach((look, i) => m.wall(ends[i], { u0: -half, u1: half, y0, top: gable, look }));
  m.roof(f, { u0: -verge, u1: long + verge, ridge, front: [half, eave], back: [-half, eave], cover, gutter: false, tiles: null });
  return { f, long, ends };
}

function longShed(m) { // behind the hedge by the lane, three pale sheets let into its roof
  const { f, long } = shed(m, [2981.95, -5212.9], [2995.05, -5223], 3.6, { y0: 6.6, eave: 9.3, ridge: 11.2, looks: [GRIT, GRIT, GRIT], cover: DARK });
  for (const k of [0.2, 0.5, 0.8]) { const at = (u, o) => [u, o, 11.2 + (o * 1.9) / 3.6 + 0.115]; m.flat(f, [at(k * long - 0.6, -0.5), at(k * long + 0.6, -0.5), at(k * long + 0.6, -2), at(k * long - 0.6, -2)], [0, -0.5, 1], PALE); }
}

// Boulders set along the head of the beach before the sheds: [x, z, radius, top].
const STONES = [[3035.0, -5243.5, 0.5, 5.35], [3036.0, -5244.5, 0.75, 5.5], [3037.4, -5245.2, 0.55, 5.4], [3038.6, -5246.1, 0.8, 5.55], [3039.9, -5246.5, 0.5, 5.2], [3040.7, -5247.9, 0.8, 5.65], [3042.9, -5250.1, 0.85, 5.75]];

const by = (build) => (mesh, level, b, Maker) => build(new Maker(mesh, level));
export const PAR_BEACH = {
  233783225: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); boulders(m, STONES, { under: 1.2, pale: true }); plant(mesh, gardens.parbeach, level); },
  1329040165: () => {}, 1329040166: () => {}, // the three boat sheds and the hut are modelled: ../close.js
  233562824: () => {}, // the barn and shed by the road above the campsite
  951977799: () => {}, // the campsite's stone shelter
  233562813: () => {}, // the long barn the Zetor stands in front of
  233771833: () => {}, // and its red hut
  233562829: (mesh, level) => plant(mesh, gardens.campsite, level), // and so is the toilet block at the campsite: here only the cabbage palm at its entrance
  1329040164: by(longShed),
  233783175: by((m) => shed(m, [2970.15, -5205.1], [2977.1, -5210.45], 2.6, { y0: 8, eave: 10.4, ridge: 11.8, looks: [WALLS.granite, WALLS.granite, WALLS.granite], cover: DARK })),
};
