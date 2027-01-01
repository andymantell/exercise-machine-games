// Three white houses behind Porthcressa beach, Hugh Town. G: the cream gabled house with the long slate roof (OpenStreetMap 310005639); W: the flat-roofed white one built against it (992433938), both seen from the air in P92 and G's roof from behind in P80. S: the pale blue house with two sashes over its low wings (232919316), P1152.
// Roofs and heights are the laser survey's. S stands 0.3 m higher at its ridge and eaves than the survey's cells say at first sight, which are read half a metre to each side of the ridge.
// Seen: G's south gable with its two upper windows, the brown doors and dark doorway below; W's south wall with its four small windows; S's west wall, slates, red ridge and brick stack, and the white-edged gable of its low wing.
// Judged: every other side, and what stands on the ground before them. G's west wall is a dull grey green in P92, and whether that is paint, slates or only shade it does not show. The survey has a bump on each of G's slopes, perhaps dormers, which P92 does not show: left out.
// Heights are above mean sea level.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { brickStack, pipe } from '../kit.js';
import { built, gloss, of } from '../kit/basics.js';
import { flatRoom } from '../kit/porches.js';
import { flatBlock, gabledBlock } from '../kit/walls.js';
import { boxSash } from '../kit/windows.js';

const FOOT = 4.0, WHITE = gloss(0xeff0ee), BLACK = gloss(0x1f2022, 'black'), CREAM = of('render', 0xe9e0c9), LIME = of('render', 0xe6e6e1), SKY = of('render', 0xc3cedb), SHADED = of('render', 0x86918a), GREYCREST = of('concrete', 0x6b665d), REDCREST = of('concrete', 0x735039), LEDGE = of('slate', 0x4b4b4a);
const BRICKS = [0x8a5f36, 0x7c5230, 0x946b3e, 0x6f4d30, 0x8b6a45, 0x75583a].map((h) => of('concrete', h));
const DARK = { slate: [0x46474d, 0x4e4f55, 0x3f4046, 0x55565b], growth: [0x66614f, 0x5c594d, 0x706853, 0x55544c] }, BLUISH = { slate: [0x44464b, 0x4c4e53, 0x3d3f44, 0x54565a], growth: [0x5f6150, 0x58584e, 0x6a6a50, 0x52534d] };
const pane = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [0.5] }, make: 'casement', paint: WHITE, frame: 0.06, deep: 0.1, ajar: false, sill: false, ledge: LEDGE, ...more });
const sash = (u0, u1, y0, y1) => ({ ...boxSash(u0, u1, y0, y1, 2, { paint: WHITE, deep: 0.1 }), ledge: LEDGE });
const door = (u0, u1, y0, y1, hex, more) => ({ u0, u1, y0, y1, style: 'door', leaf: 'plank', paint: gloss(hex), frame: WHITE, step: false, deep: 0.1, ...more });
const slated = (kind, seed) => ({ cover: { ...of('slate', kind.slate[0]), whole: true }, slates: { slate: kind.slate, growth: kind.growth, grown: lichen({ ridge: 0.3, all: 0.06, seed }), wide: 0.3, gauge: 0.21 }, seed });

// ---- G: u from the west along its south gable, o out to the south; g runs back along its east side
const F = new Frame(482.1, -481.5, 0.9988, -0.0483), LONG = 11.9, g = F.across(7.0, 0.3, 1);
function gabled(m) {
  const over = (o) => o - 7.0, south = { look: CREAM, holes: [pane(-5.98, -4.65, 8.45, 9.6), pane(-2.7, -1.3, 8.5, 9.6, { style: { split: [0.5], net: 'full' } }), door(-6.35, -4.1, 4.55, 7.05, 0x5f3a2a, { leaves: 2 }), pane(-3.65, -3.05, 5.3, 7.0), door(-2.3, -1.25, 4.55, 7.1, 0x2c2826)] };
  gabledBlock(m, g, { u0: 0, u1: LONG, ridge: [over(4.0), 12.2], front: { o: over(6.85), eave: [over(7.05), 10.12] }, back: { o: over(0.3), eave: [over(0.1), 9.95] }, foot: FOOT, over: [0.12, 0.12], crest: GREYCREST, ...slated(DARK, 3),
    walls: { left: south, right: { look: CREAM, holes: [pane(-4.0, -2.9, 8.5, 9.6), pane(-4.0, -2.9, 5.6, 6.8)] }, back: { look: SHADED, holes: [] }, front: { look: CREAM, holes: [] } } });
  m.skylight(g.back(0, 0), { u0: -9.5, u1: -8.8, mid: -over(4.0), ridge: 12.2, o: -over(0.1), y: 9.95, from: 0.58, to: 0.76 });
  if (m.level > 2) pipe(m, F.across(0.3, 0.3, -1), 0.12, 0.02, 4.5, 9.9, BLACK);
}

// ---- W: a plain white box, pale felt behind a low upstand; its corners in order with each wall's left end first
const PLAN = [[488.95, -482.0], [494.95, -482.2], [494.3, -491.9], [488.45, -491.6]];
function flat(m) {
  flatBlock(m, PLAN, { y0: FOOT, top: 9.68, look: LIME, sunk: 0.06, thick: 0.2, roof: of('concrete', 0xaeb1ae), cope: WHITE, walls: [
    { holes: () => [pane(0.25, 0.85, 8.25, 9.1), pane(1.45, 2.45, 8.15, 9.1), pane(3.0, 3.5, 8.45, 9.1), pane(4.1, 5.0, 8.15, 9.1), pane(0.7, 1.8, 5.5, 6.8), door(2.6, 3.5, 4.4, 6.55, 0x5b6468), pane(4.1, 5.2, 5.5, 6.8)] },
    { holes: () => [pane(1.5, 2.5, 8.0, 9.1), pane(6.6, 7.6, 8.0, 9.1), pane(1.5, 2.5, 5.5, 6.7), pane(6.6, 7.6, 5.5, 6.7)] }, { holes: () => [pane(2.4, 3.4, 8.0, 9.1)] }, { none: true }] });
  // its west side stands against the gabled house and shows only above that roof's eave
  const f = new Frame(488.45, -491.6, 0.0518, 0.9987); m.wall(f, { u0: 0, u1: 9.6, y0: FOOT, top: [[0, 9.68], [9.6, 9.68]], look: LIME });
}

// ---- S: u runs south along its west wall, o out to the west
const S = new Frame(485.6, -461.3, 0, 1), DEEP = 8.05;
function blue(m) {
  const near = m.level > 2;
  gabledBlock(m, S, { u0: 0.42, u1: 7.0, ridge: [-4.0, 12.64], front: { o: 0, eave: [0.2, 10.36] }, back: { o: -DEEP, eave: [-DEEP - 0.2, 10.3] }, foot: FOOT, over: [0.18, 0.06], crest: REDCREST, ...slated(BLUISH, 11), fascia: WHITE, spout: WHITE, barge: { look: WHITE, high: 0.16 },
    walls: { front: { look: SKY, holes: [sash(1.6, 2.48, 8.63, 9.89), sash(4.44, 5.32, 8.6, 9.86)] }, back: { look: SKY, holes: [sash(1.3, 2.2, 8.6, 9.86), sash(4.6, 5.5, 8.6, 9.86), sash(1.2, 2.2, 5.6, 6.95), door(3.0, 3.9, 5.0, 7.05, 0x2f4b63), sash(4.6, 5.6, 5.6, 6.95)] }, left: { look: SKY, holes: [] }, right: { look: SKY, holes: [] } } });
  if (near) { pipe(m, S, 3.6, 0.02, 8.0, 10.25, WHITE); } if (near) m.mesh.bar(S.at(0.45, -4.0, 12.5), S.at(0.45, -4.0, 13.35), 0.018, BLACK, 5);
  // the brick stack on its south gable, one dark square pot
  brickStack(m, S, { u: 6.56, o: -4.0, y0: 11.95, y1: 13.15, w: 0.78, l: 0.84, bricks: BRICKS, mortar: of('concrete', 0x8b7a5c), pots: 0, foot: 0.4, footing: of('lead', 0xb9bcbc), seed: 5 }); m.box(S, 6.42, 6.8, -4.2, -3.82, 13.15, 13.55, of('concrete', 0x4c3a34), { back: true });
  // the low wing under slates with its white-edged gable to the west, and the flat-topped store the survey has north of it
  gabledBlock(m, f2, { u0: -7.4, u1: -0.02, ridge: [-1.05, 8.36], front: { o: 0.2, eave: [0.35, 7.44] }, back: { o: -2.6, eave: [-2.75, 7.25] }, foot: FOOT, over: [0.16, 0], ...slated(BLUISH, 17), fascia: WHITE, spout: WHITE, barge: { look: WHITE, high: 0.17 }, walls: { front: { look: SKY, holes: [pane(-2.6, -1.5, 5.7, 6.8), door(-4.7, -3.8, 4.9, 6.9, 0x53616a)] }, left: { look: SKY, holes: [pane(-2.0, -1.0, 5.7, 6.8)] } } });
  flatRoom(m, f2, -5.6, -0.02, 2.62, 5.3, FOOT, 7.05, SKY);
}
// f2: the wings' own frame, u running east to the house's west wall, o out to the south
const f2 = new Frame(485.6, -454.85, 1, 0);

export const BEHIND_PORTHCRESSA = { 310005639: built(gabled), 992433938: built(flat), 232919316: built(blue) };
