// Buildings made by hand from photographs, by OpenStreetMap id: (mesh, level) => adds it. They stand in for what buildings.json gives by rule, except far off.
import { karma } from './karma.js';
import { TOWN_BEACH } from './townbeach.js';

export const MADE = { 233546431: karma, ...TOWN_BEACH };
