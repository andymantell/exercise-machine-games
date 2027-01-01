// A patch of each recipe in src/scenery/recipes.js, for docs/kit/recipes.md and to try a colour on before a whole wall gets it: /tools/kit/sheet.html?sample=NAME&eye=1,1.4,3.4&to=1,0.9,0&fov=38
// Try a new one here first: copy a line, change it, look at it beside a crop of the photograph at the same metres to the picture.
import { GRANITE, OLD_WOOD, POINTING, granite, lichen, oldBoards, pantiles, slated } from '../../src/scenery/recipes.js';
import { oldwall } from '../../src/scenery/hewn.js';
import { armour } from '../../src/scenery/armour.js';
import { LAYER } from '../../src/scenery/textures.js';
import { Frame, lin } from '../../src/scenery/parts.js';

const F = new Frame(0, 0, 1, 0), wall = { u0: 0, u1: 2.4, y0: 0, top: [[0, 1.8], [2.4, 1.8]] }, stone = (kind, more) => (m) => granite(m, F, wall, kind, more);
const roof = (grown) => (m) => pantiles(m, F, { u0: 0, u1: 2.4, top: [0, 1.8], foot: [1.1, 0.75], grown, seed: 4 });
const slates = (grown, more) => (m) => slated(m, F, { left: () => 0, right: () => 2.4, top: [0, 1.8], foot: [1.1, 0.75], grown, seed: 4, ...more });
export const SAMPLES = {
  coursed: stone('coursed'), squared: stone('squared'), packed: stone('packed'),
  worn: (m) => oldwall(m, F, wall, { tones: [0x6b6963, 0x74726c, 0x7d7b74, 0x86847d, 0x908e86, 0x625f58].map(lin), mortar: { layer: LAYER.render, color: lin(0x8a7f6a) }, seed: 3 }),
  'pointing-tan': stone('coursed', { joint: 0.009 }), 'pointing-pale': stone('coursed', { mortar: POINTING.pale, joint: 0.009 }), 'pointing-dark': stone('coursed', { mortar: POINTING.dark, joint: 0.01 }),
  'tiles-new': roof(() => 0), tiles: roof(lichen({ long: 2.4 })), 'tiles-gold': roof(lichen({ ridge: 0.95, all: 0.45, long: 2.4, seed: 3 })),
  slates: slates(() => 0.02), 'slates-gold': slates(lichen({ ridge: 0.7, all: 0.2, left: 0.6, long: 2.4, seed: 3 })), armour: (m) => armour(m.mesh, m.level, { crest: [[-0.6, 1.5, -1], [3, 1.5, -1]], foot: [[-0.6, 0.2, 0.6], [3, 0.2, 0.6]], size: 0.7, looks: [0xb4b3ae, 0xa7a6a2, 0xc0bfb8].map((h) => ({ layer: LAYER.concrete, color: lin(h) })) }),
  silver: (m) => oldBoards(m, F, { ...wall, y1: 1.8 }), brown: (m) => oldBoards(m, F, { ...wall, y1: 1.8, way: 'u', wide: 0.18, wood: OLD_WOOD.brown }), tarred: (m) => oldBoards(m, F, { ...wall, y1: 1.8, wood: OLD_WOOD.tarred, wide: 0.17, seed: 5 }),
};
export const COLOURS = { GRANITE, OLD_WOOD, POINTING };
