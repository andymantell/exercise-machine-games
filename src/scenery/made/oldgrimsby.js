// What the houses round the old quay at Old Grimsby, Tresco, are made with: a body under two slopes of any size with its walls, a wing of the same on either side of another house, and their stacks. Used by justhome.js, themoorings.js, oceanview.js and seabreeze.js.
// A frame's u runs along a house's front from its left end as seen from outside, o out from it. Metres over mean sea.
import { PAINTS } from '../kit.js';
import { gloss, of } from './seagarden.js';
// Moved to the kit on 2027-01-01; still to be had here for work begun before that. Take them from the kit.
export { gabledBlock as gabled, gabledCross as wing } from '../kit/walls.js';
export { laidStack as stack } from '../kit/chimneys.js';
export { wallDish as dish } from '../kit/fittings.js';
export { bigFlags as flags } from '../kit/ground.js';
export { slattedTable as teakTable, slattedChair as teakChair, teakSet, poleParasol as parasolAt } from '../kit/furniture.js';

export const SILL = of('slate', 0x50555b), LINE = of('render', 0x8d8578), SHADE = of('boards', 0x4b443c), LEAD = of('render', 0x8f9599), WHITE = PAINTS.white;
export const sash = (u0, u1, y0, y1, paint = WHITE, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint, frame: 0.075, deep: 0.15, sill: false, ledge: SILL, ajar: false, ...more });
export const pane = (u0, u1, y0, y1, paint = WHITE, more) => ({ u0, u1, y0, y1, style: { split: [] }, make: 'casement', paint, frame: 0.08, deep: 0.1, sill: false, ajar: false, ...more });
export const doors = (u0, u1, y0, y1, paint = WHITE, more) => ({ u0, u1, y0, y1, style: { split: [0.5], grid: [1, 3] }, make: 'casement', paint, frame: 0.1, deep: 0.13, sill: false, ajar: false, ...more });
export const leaf = (u0, u1, y0, y1, paint = WHITE, more) => ({ u0, u1, y0, y1, style: 'door', leaf: 'half', paint, frame: paint, sill: false, deep: 0.13, ...more });








export { gloss };

