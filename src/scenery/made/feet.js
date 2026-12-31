// Where the laser survey runs the ground up over the foot of a building at the back of a beach: the land is drawn at `floor` inside each ring (scilly/carve.js).
import { SEA_WALLS } from './newgrimsby.js';

// New Grimsby's sea wall stands where the survey draws a slope from the road to the sand: a strip under it, so the sand runs up to its foot.
const under = (line) => { const edge = (s) => line.map(([x, z], i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [x - (s * (b[1] - a[1])) / L, z + (s * (b[0] - a[0])) / L]; }); return [...edge(-0.1), ...edge(0.5).reverse()]; };
export const FEET = [
  ...SEA_WALLS.map((line) => ({ floor: 1.2, ring: under(line) })),
  { floor: 1.3, ring: [[165.5, -720.3], [174.5, -707.4], [169.5, -699.6], [165, -706], [160.5, -717]] }, // the Mermaid's wing and low room
  { floor: 1.2, ring: [[169.9, -699.4], [172.7, -694.4], [176, -689.4], [181.9, -680.9], [180, -680], [173, -690], [168, -698]] }, // the terrace's walls and boathouse
  { floor: 1.2, ring: [[183.2, -677.6], [188, -671], [191.6, -662], [195.4, -650], [188, -649], [179, -668]] }, // the flats
  { floor: 5.75, ring: [[167.0, -637.4], [160.1, -636.9], [159.7, -642.6], [166.5, -643.1]] }, // Anchor Cottage's yard, glazed room and outhouse: the survey runs the ground up between the houses
  { floor: 1.1, ring: [[215.6, -614], [209.4, -623], [208.8, -629], [210.6, -636], [205, -636], [203, -628], [205, -619], [211, -611]] }, // the hotel's bar
];
