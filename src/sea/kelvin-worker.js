import { kelvinMaps } from './kelvin.js';
const m = kelvinMaps();
postMessage(m, [m.buffer]);
