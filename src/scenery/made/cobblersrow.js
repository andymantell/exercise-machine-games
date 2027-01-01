// Cobbler's Row, New Grimsby, Tresco: six small cottages in one long low range behind the New Inn, stepping up the lane in three stretches under blue-grey slates, each pair of white doors side by side between their windows.
// Read from P1358 (its front at dusk, from the air), P1212 (its ridge over the inn's yard), P1203 and P1285 (from the hill above, with its upper gable), P95 (its back) and P91 (its lower gable), solved together with the laser survey (photo-tools/house).
// u runs along the front from the lower end, o out over the lane. Metres over mean sea. The lane, its verge and the ground: tools/scenery/own/cobblersrow.json.
// Judged, not seen: the top stretch's floor and lower halves of its doors (P1203 shows their heads over the trees), which of the back's windows stand where hedges hide the wall, the rooms. The board fence across the lane is the New Inn's (newinngarden.js).
import { bicycle } from '../kit-bicycle.js';
import { PAINTS, lamp } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, landTable, of } from '../kit/basics.js';
import { leafMound, set } from '../kit/planting.js';
import { slateVent } from '../kit/roofs.js';
import { gabledBlock } from '../kit/walls.js';
import { lightPane, twinDoor } from '../kit/windows.js';

export const ROW = [-1107.438, -5278.052, 0.6322, -0.7748];
const O = -3.46, BACK = -7.35, OVER = 0.19;
const WHITE = gloss(0xf2f1ec), BLACK = gloss(0x26282b, 'black'), CAST = of('render', 0xc8bdac), STEP = of('concrete', 0xb5ada0), RAIL = of('boards', 0xb39a78);
const COVER = of('slate', 0x565e69), SLATE = { slate: [0x565f6b, 0x4d5661, 0x616a76, 0x596370, 0x68707a], growth: [0x8d7f5c, 0x7c7867, 0x9a8a63, 0x858375], wide: 0.25, gauge: 0.2, vary: 0.14 };
const GOLD = { growth: [0xa9793a, 0xb8863c, 0x94683a, 0xa08a5e] }; // the side to the west and the sea wind, gold with lichen down from its ridge
const CREST = of('concrete', 0x8a7150);
const light = (a, b, c, d) => lightPane(a, b, c, d, WHITE, { deep: 0.07, frame: 0.1, ledge: STEP }), door = (a, b, c, d) => twinDoor(a, b, c, d, WHITE, { deep: 0.07 });
// Each stretch: where it runs, its ridge and eave, the foot of its front, and what opens there and behind (o read from behind, in the front's own u).
const PARTS = [
  { u0: 0, u1: 12.89, top: 9.51, eave: 6.78, front: [light(0.9, 1.75, 5.5, 6.6), door(2.45, 3.3, 4.6, 6.62), door(5.35, 6.25, 4.6, 6.62), light(6.95, 7.85, 5.4, 6.6), light(9.4, 10.3, 5.4, 6.6), door(10.95, 11.85, 4.58, 6.62)], back: [light(2.0, 2.9, 5.5, 6.5), light(6.1, 6.9, 5.5, 6.5), light(10.0, 10.9, 5.5, 6.5)] },
  { u0: 12.89, u1: 25.25, top: 10.19, eave: 7.48, front: [door(13.95, 14.85, 5.25, 7.32), light(15.6, 16.45, 6.0, 7.3), light(18.05, 18.95, 6.05, 7.3), door(19.55, 20.4, 5.28, 7.32), door(21.5, 22.4, 5.3, 7.32), light(23.0, 23.9, 6.1, 7.3)], back: [{ ...light(14.1, 15.2, 6.0, 7.2), style: { split: [0.5], vent: [0.5, 0.5] } }, light(19.3, 20.0, 6.2, 7.2), light(23.1, 23.9, 6.2, 7.2)] },
  { u0: 25.25, u1: 33.61, top: 10.77, eave: 8.23, front: [light(26.0, 26.9, 6.85, 8.05), door(27.5, 28.4, 5.98, 8.07), door(30.45, 31.3, 6.0, 8.07), light(32.0, 32.85, 6.85, 8.05)], back: [light(27.6, 28.4, 6.9, 7.9), light(31.7, 32.3, 6.95, 7.8)] },
];
const VENTS = [[3.55, 3.2], [4.8, 3.2], [12.05, 3.2], [13.45, 3.2], [21.24, 3.5], [21.9, 3.5], [27.7, 3.0], [29.2, 3.0]];

function house(m) {
  const f = new Frame(...ROW), near = m.level > 2, fine = m.level > 1;
  PARTS.forEach((P, i) => {
    const last = i === 2, W = { look: CAST };
    gabledBlock(m, f, { u0: P.u0, u1: P.u1, ridge: [O, P.top], front: { o: 0, eave: [OVER, P.eave] }, back: { o: BACK, eave: [BACK - OVER, P.eave] }, foot: 3.5 + i * 0.4, cover: COVER, slates: { ...SLATE, grown: lichen({ ridge: 0.22, all: 0.05, long: P.u1 - P.u0, seed: 3 + i }), back: { ...GOLD, grown: lichen({ ridge: 0.95, all: 0.2, long: P.u1 - P.u0, seed: 7 + i }) } }, crest: CREST, over: [i ? 0.03 : 0.06, last ? 0.06 : 0], barge: { look: of('render', 0xa99c88), high: 0.09 }, fascia: WHITE, spout: WHITE, seed: 11 + i * 2, walls: {
      front: { ...W, holes: P.front }, back: { ...W, holes: P.back }, left: { ...W, foot: i ? P.eave - 1.1 : undefined }, ...(last && { right: W }) } });
    // the rain comes down where a stretch ends
    if (m.level >= 1 && i < 2) for (const o of [0, BACK]) m.pipe(o ? f.back(0, 0) : f, o ? -P.u1 + 0.14 : P.u1 - 0.14 + (i ? 0 : 0.28), o ? -BACK : 0, 4.2 + i * 0.5, P.eave - 0.12, BLACK);
  });
  if (!fine) return;
  for (const [u, up] of VENTS) { const P = PARTS.find((p) => u < p.u1), k = Math.hypot(OVER - O, P.top - P.eave); slateVent(m, f, u, OVER + ((O - OVER) * up) / k, P.eave + ((P.top - P.eave) * up) / k + 0.02, (P.top - P.eave) / (OVER - O)); }
  for (const [a, b, y] of [[1.9, 3.45, 4.58], [4.9, 6.4, 4.58], [10.8, 12.0, 4.55], [13.8, 15.0, 5.22], [19.4, 20.55, 5.25], [21.35, 22.55, 5.27], [27.35, 28.55, 5.95], [30.3, 31.45, 5.97]]) { m.box(f, a, b, 0, 0.62, 3.6, y, STEP, {}); if (y - GROUND(a, 1) > 0.28) m.box(f, a + 0.05, b - 0.05, 0.62, 0.95, 3.6, (y + GROUND(a, 1)) / 2 + 0.02, STEP); }
  if (near) for (const u of [2.1, 10.6, 13.6, 16.95, 19.2, 27.2, 31.65]) lamp(m, f, u, 0, PARTS.find((p) => u < p.u1).eave - 0.62);
}
const GROUND = landTable([0, 5, 10, 15, 20, 25, 30, 34], [0, 1], [[3.85, 4.0, 4.25, 4.5, 4.8, 5.1, 5.4, 5.6], [3.85, 4.0, 4.25, 4.5, 4.8, 5.1, 5.4, 5.6]]);

const leaves = (list) => list.map((h) => of('render', h)), DARK = leaves([0x3f5530, 0x4c6338, 0x344827, 0x5a7040]), IVY = leaves([0x37502c, 0x456134, 0x2d4223, 0x50703c]), SOFT = leaves([0x5b6a45, 0x6a7850, 0x4d5c3a, 0x7a8459]);
function garden(m) {
  const f = new Frame(...ROW), fine = m.level > 1, mound = (u, o, r, h, looks, seed, more) => { const [x, , z] = f.at(u, o, 0); leafMound(m, [x, z, GROUND(u, o) - 0.08], r, h, { looks, seed, many: 1100, ...more }); };
  for (const [u, o, r, h, L, s] of [[-0.45, 0.55, 0.95, 2.3, DARK, 1], [-1.3, 0.1, 1.0, 2.7, DARK, 2], [3.65, 0.5, 0.75, 2.65, IVY, 3], [4.5, 0.55, 0.8, 2.7, IVY, 4], [4.05, 0.75, 0.75, 2.1, IVY, 9], [-2.2, 0.9, 1.3, 2.6, DARK, 10], [12.15, 0.55, 0.62, 1.4, DARK, 5], [12.75, 0.5, 0.5, 1.2, DARK, 6], [16.2, 0.5, 0.5, 0.75, SOFT, 7], [17.2, 0.55, 0.6, 0.85, SOFT, 8]]) mound(u, o, r, h, L, s);
  if (!fine) return;
  const low = ['leafy', 'rosettes', 'silvermat', 'agapleaves', 'leafy', 'straps']; set(m, f, Array.from({ length: 16 }, (_, i) => { const u = i < 7 ? 6.6 + i * 0.42 : i < 12 ? 15.4 + (i - 7) * 0.55 : 22.9 + (i - 12) * 0.5; return [low[i % 6], u, 0.38 + 0.12 * (i % 3), GROUND(u, 0.4) - 0.02, 0.5 + 0.12 * (i % 4), i]; }));
  // the timber rail beside the fourth door, and a bicycle left against it
  for (const u of [13.3, 13.62]) m.box(f, u - 0.035, u + 0.035, 0.75, 0.82, 4.3, 5.5, RAIL, { back: true }); m.box(f, 13.2, 13.72, 0.74, 0.83, 5.42, 5.5, RAIL, { back: true, under: true });
  bicycle(m, f, 14.4, 1.15, GROUND(14.4, 1), { way: 1, paint: PAINTS.white, lean: 0.14 });
}

export const COBBLERS_ROW = { 232603879: built(house, garden) };
