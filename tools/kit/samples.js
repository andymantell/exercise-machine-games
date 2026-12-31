// A patch of each recipe in src/scenery/recipes.js, for docs/kit/recipes.md and to try a colour on before a whole wall gets it: /tools/kit/sheet.html?sample=NAME&eye=1,1.4,3.4&to=1,0.9,0&fov=38
// Try a new one here first: copy a line, change it, look at it beside a crop of the photograph at the same metres to the picture.
import { GRANITE, OLD_WOOD, POINTING, granite, lichen, oldBoards, pantiles } from '../../src/scenery/recipes.js';
import { Frame } from '../../src/scenery/parts.js';

const F = new Frame(0, 0, 1, 0), wall = { u0: 0, u1: 2.4, y0: 0, top: [[0, 1.8], [2.4, 1.8]] }, stone = (kind, more) => (m) => granite(m, F, wall, kind, more);
const roof = (grown) => (m) => pantiles(m, F, { u0: 0, u1: 2.4, top: [0, 1.8], foot: [1.1, 0.75], grown, seed: 4 });
export const SAMPLES = {
  coursed: stone('coursed'), squared: stone('squared'), packed: stone('packed'),
  'pointing-tan': stone('coursed', { joint: 0.009 }), 'pointing-pale': stone('coursed', { mortar: POINTING.pale, joint: 0.009 }), 'pointing-dark': stone('coursed', { mortar: POINTING.dark, joint: 0.01 }),
  'tiles-new': roof(() => 0), tiles: roof(lichen({ long: 2.4 })), 'tiles-gold': roof(lichen({ ridge: 0.95, all: 0.45, long: 2.4, seed: 3 })),
  silver: (m) => oldBoards(m, F, { ...wall, y1: 1.8 }), brown: (m) => oldBoards(m, F, { ...wall, y1: 1.8, way: 'u', wide: 0.18, wood: OLD_WOOD.brown }), tarred: (m) => oldBoards(m, F, { ...wall, y1: 1.8, wood: OLD_WOOD.tarred, wide: 0.17, seed: 5 }),
};
export const COLOURS = { GRANITE, OLD_WOOD, POINTING };
