// Par Beach, St Martin's: round the boat sheds (which are modelled: ../close.js): two long sheds under corrugated roofs, and what lies about on the
// working ground between. Plans and ridges come from the laser survey, doors and stuff from one photograph off the hill and one off the sand (places in
// tools/scenery/gardens.json). The sides no photograph shows are judged. Heights are above mean sea level.
import { WALLS, lin } from '../parts.js';
import { plant } from '../garden.js';
import { LAYER } from '../textures.js';
import gardens from './gardens.gen.js';
import { built as by } from '../kit/basics.js';
import { boulders } from '../kit/yardwalls.js';
import { ridgedShed as shed } from '../kit/porches.js';

const DARK = { layer: LAYER.sheet, color: lin(0x6c665f) }, PALE = { layer: LAYER.render, color: lin(0xb9bfb4) }, GRIT = { layer: LAYER.render, color: lin(0xa9a598) };


function longShed(m) { // behind the hedge by the lane, three pale sheets let into its roof
  const { f, long } = shed(m, [2981.95, -5212.9], [2995.05, -5223], 3.6, { y0: 6.6, eave: 9.3, ridge: 11.2, looks: [GRIT, GRIT, GRIT], cover: DARK });
  for (const k of [0.2, 0.5, 0.8]) { const at = (u, o) => [u, o, 11.2 + (o * 1.9) / 3.6 + 0.115]; m.flat(f, [at(k * long - 0.6, -0.5), at(k * long + 0.6, -0.5), at(k * long + 0.6, -2), at(k * long - 0.6, -2)], [0, -0.5, 1], PALE); }
}

// Boulders set along the head of the beach before the sheds, half sunk in the sand and touching, with low blocks between them: [x, z, radius, top].
const STONES = [[3035.0, -5243.5, 0.62, 5.25], [3036.1, -5244.4, 0.85, 5.45], [3037.4, -5245.1, 0.75, 5.3], [3038.5, -5246.0, 0.95, 5.5], [3039.8, -5246.7, 0.7, 5.05], [3040.8, -5247.9, 1.0, 5.6], [3041.9, -5249.0, 0.6, 5.05], [3042.9, -5250.1, 1.1, 5.7],
  [3034.3, -5242.9, 0.45, 4.75], [3037.0, -5243.9, 0.42, 4.7], [3039.4, -5245.6, 0.45, 4.8], [3041.6, -5247.5, 0.5, 4.95], [3044.2, -5250.6, 0.5, 5.0], [3043.4, -5251.4, 0.42, 5.3]];

// The tennis court by the lane, off the aerial photograph (P54): green posts and netting round it (P294), its lines faint on pale ground. The land under it falls
// 0.5 m or so from corner to corner in the survey, and it is drawn following that. Corners: x, z, the ground there.
const COURT = [[2965, -5308.3, 4.63], [2976.6, -5316.2, 4.58], [2992.8, -5292.4, 4.58], [2977.3, -5285.4, 4.63]], FLOOR = { layer: LAYER.render, color: lin(0xaaa584), whole: true }, GREEN = { layer: LAYER.render, color: lin(0x2c5140) }, NETTING = { layer: LAYER.render, color: lin(0x3b6350) }, CHALK = { layer: LAYER.render, color: lin(0xdfe2d6) };
function court(m) {
  const at = (u, v, up = 0) => { const [a, b, c, d] = COURT, q = (i) => a[i] * (1 - u) * (1 - v) + b[i] * u * (1 - v) + c[i] * u * v + d[i] * (1 - u) * v; return [q(0), q(2) + up, q(1)]; }, fine = m.level > 1;
  COURT.forEach((_, k) => {
    const from = [[0, 0], [1, 0], [1, 1], [0, 1]][k], to = [[1, 0], [1, 1], [0, 1], [0, 0]][k], n = k % 2 ? 9 : 5, on = (t, up) => at(from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t, up);
    for (let i = 0; i < n; i++) m.mesh.bar(on(i / n, -0.2), on(i / n, 2.75), 0.035, GREEN, 5);
    for (const up of [0.08, 1.4, 2.72]) m.mesh.bar(on(0, up), on(1, up), 0.018, GREEN, 4);
    if (fine) { for (let up = 0.3; up < 2.7; up += 0.3) m.mesh.bar(on(0, up), on(1, up), 0.006, NETTING, 3); const many = n * 8; for (let i = 1; i < many; i++) m.mesh.bar(on(i / many, 0.05), on(i / many, 2.72), 0.005, NETTING, 3); }
  });
  // its pale floor, laid over the map's ground
  const N = [4, 6]; for (let i = 0; i < N[0]; i++) for (let j = 0; j < N[1]; j++) { const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => at(a / N[0], b / N[1], 0.07)); m.mesh.poly(q.reverse(), FLOOR); }
  if (!fine) return;
  // a braced gate on the side to the hut, and struts to the posts at two corners (P800)
  const side = (t, up, out = 0) => at(-out, 1 - t, up), G0 = 0.3, G1 = 0.338; for (const t of [G0, G1]) m.mesh.bar(side(t, -0.1), side(t, 2.75), 0.04, GREEN, 6); for (const up of [0.1, 1.15, 1.95]) m.mesh.bar(side(G0, up), side(G1, up), 0.026, GREEN, 5); m.mesh.bar(side(G0, 1.15), side(G1, 0.1), 0.02, GREEN, 5); m.mesh.bar(side(G0, 1.95), side(G1, 1.15), 0.02, GREEN, 5); m.mesh.bar(side(G1, 2.6), side(G1 - 0.075, 0), 0.024, GREEN, 5); m.mesh.bar(side(0.94, 2.3), side(0.985, 0), 0.024, GREEN, 5);
  const line = (a, b) => { for (let i = 0; i < 10; i++) { const p = [a[0] + ((b[0] - a[0]) * i) / 10, a[1] + ((b[1] - a[1]) * i) / 10], q = [a[0] + ((b[0] - a[0]) * (i + 1)) / 10, a[1] + ((b[1] - a[1]) * (i + 1)) / 10]; m.mesh.bar(at(...p, 0.07), at(...q, 0.07), 0.03, CHALK, 4); } };
  for (const u of [0.15, 0.24, 0.76, 0.85]) line([u, 0.08], [u, 0.92]); for (const v of [0.08, 0.92]) line([0.15, v], [0.85, v]); for (const v of [0.27, 0.73]) line([0.24, v], [0.76, v]); line([0.5, 0.27], [0.5, 0.73]);
  for (const u of [0.1, 0.9]) m.mesh.bar(at(u, 0.5, -0.2), at(u, 0.5, 1.07), 0.04, GREEN, 6); for (let k = 0; k < 7; k++) m.mesh.bar(at(0.1, 0.5, 0.12 + k * 0.155), at(0.9, 0.5, 0.12 + k * 0.155), k === 6 ? 0.03 : 0.006, k === 6 ? CHALK : NETTING, 4);
}

export const PAR_BEACH = {
  233783225: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); boulders(m, STONES, { under: 1.2, pale: true }); plant(mesh, gardens.parbeach, level); court(m); },
  1329040165: () => {}, 1329040166: () => {}, // the three boat sheds and the hut are modelled: ../close.js
  233562824: () => {}, // the barn and shed by the road above the campsite
  951977799: () => {}, // the campsite's stone shelter
  233562813: () => {}, // the long barn the Zetor stands in front of
  233771833: () => {}, // and its red hut
  233562828: () => {}, // the glasshouse there, with the store and house on its end
  1329040009: (mesh, level) => plant(mesh, gardens.middletown, level), // the slate house below it: here only its garden and the bank across the lane
  233562823: (mesh, level) => plant(mesh, gardens.longbarn, level), // the long slate barn beside the lane: here only the flowers along its wall
  1329040167: () => {}, // the newer pavilion on the cricket field: the white one of 2012 stands there instead (P807)
  1329040168: () => {}, // nor the building mapped north of it, about 2024: nothing stands there in the laser survey or in P807, P808, P809 and P54 (2011 to 2016), and its walls, roof and height were guesses. Take this line out to have it back
  1329040008: () => {}, // the old store across the lane
  233561990: () => {}, // the Old Stable by the campsite lane
  1329040002: () => {}, // a hut before its porch on today's map: P951 looks straight at the place, and nothing stands there
  233562829: (mesh, level) => { const palm = gardens.campsite.find((r) => r[0] === 'palmthicket'), [, x, z, y, h] = palm; if (level > 0 && level < 1) mesh.lathe({ x, z, sides: 7, rings: [[1.7, y - 0.1], [2.2, y + 0.3 * h], [2.2, y + 0.7 * h], [1.3, y + h], [0.05, y + 1.15 * h]], layer: LAYER.render, color: lin(0x4c5a30) }); plant(mesh, level > 0 && level < 1 ? gardens.campsite.filter((r) => r !== palm) : gardens.campsite, level); }, // and so is the toilet block at the campsite: here only the cabbage palm at its entrance
  1329040164: by(longShed),
  233783175: by((m) => shed(m, [2970.15, -5205.1], [2977.1, -5210.45], 2.6, { y0: 8, eave: 10.4, ridge: 11.8, looks: [WALLS.granite, WALLS.granite, WALLS.granite], cover: DARK })),
};
