// Every boat in the game. Each fleet keeps its own list in its own folder; add boats there, not here.
import { GIGS } from './gigs/index.js';
import { FERRIES } from './ferries/index.js';
import { SCILLONIANS, FREIGHT } from './scillonians/index.js';
import { LAUNCHES } from './lyonesse/index.js';
import { AMBULANCES } from './ambulance/index.js';
import { inService } from './schema.js';

export const BOATS = [...GIGS, ...FERRIES, ...SCILLONIANS, ...FREIGHT, ...LAUNCHES, ...AMBULANCES];
export const boat = (id) => BOATS.find((b) => b.id === id) ?? null;
export const boatsIn = (year, kinds = null) => BOATS.filter((b) => inService(b, year) && (!kinds || kinds.includes(b.kind)));
export * from './schema.js';
