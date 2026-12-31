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
  { floor: 8.18, ring: [[639.9, -684.3], [645.6, -685.6], [646.3, -682.5], [643.9, -681.7], [644.3, -680.0], [640.1, -679.0], [639.1, -683.3], [640.1, -683.5]] }, // before Sea Spray's door: the survey runs over the tops of its wall and bushes
  { floor: 13.1, ring: [[1998.2, -1549.8], [1997.1, -1547.6], [1994.1, -1546.6], [1992.9, -1549.7], [1987.9, -1548], [1987, -1550.4], [1990.6, -1551.6], [1990.1, -1553.3], [1996.3, -1555.4]] }, // Honeysuckle Cottage's flagged court and the sunken way to its door
  { floor: 2.75, ring: [[-1074.6, -4971.8], [-1077.4, -4964.1], [-1085.3, -4941.4], [-1088.2, -4936.1], [-1090.3, -4930.5], [-1092.7, -4925.0], [-1095.0, -4919.4], [-1097.3, -4912.8], [-1099.1, -4913.4], [-1096.8, -4920.0], [-1094.5, -4925.6], [-1092.1, -4931.1], [-1090.0, -4936.7], [-1087.1, -4942.1], [-1079.2, -4964.7], [-1076.4, -4972.4]] }, // the sand before the wall of trunks by the Flying Boat slip
  { floor: 17.88, ring: [[-905.2, -5346.8], [-900.0, -5352.4], [-893.5, -5346.5], [-892.3, -5346.8], [-890.7, -5346.6], [-888.1, -5344.7], [-887.4, -5343.4], [-887.6, -5342.2], [-887.3, -5341.7], [-889.2, -5339.7], [-889.9, -5339.8], [-891.6, -5339.6], [-894.6, -5340.5], [-896.6, -5340.8], [-897.7, -5340.1], [-899.0, -5340.4], [-902.1, -5343.7]] }, // Dolphin House, Tresco: its new wing and the terrace before it, cut into the hill the survey still shows
  { floor: 18.3, ring: [[-889.1, -5339.8], [-887.3, -5341.7], [-884.0, -5338.6], [-885.7, -5336.7]] }, // the path beyond its steps, where P1202 was taken
  { floor: 18.1, ring: [[-914.5, -5342.3], [-909.6, -5347.6], [-906.7, -5344.9], [-905.0, -5346.7], [-902.1, -5343.7], [-907.9, -5337.4], [-909.1, -5338.1], [-911.0, -5339.3]] }, // its patio
  { floor: 17.82, ring: [[-914.2, -5347.6], [-912.1, -5349.9], [-915.5, -5353.0], [-912.5, -5356.3], [-915.0, -5358.3], [-915.9, -5361.2], [-919.8, -5364.0], [-922.2, -5361.4], [-924.2, -5360.2], [-926.8, -5357.7], [-927.4, -5356.2], [-927.1, -5354.9], [-925.0, -5352.4], [-924.6, -5350.8], [-922.5, -5348.9], [-919.3, -5352.3]] }, // its drive and the walled yard
  { floor: 26.6, ring: [[735.3, -390.8], [734.3, -389.1], [733.9, -388.0], [741.5, -382.6], [743.3, -381.7], [743.1, -382.1], [741.6, -383.2], [741.8, -384.1], [742.9, -385.7]] }, // Chy Carn's terrace, a hand above the ground at its door and a hand into it at the lawn
];
