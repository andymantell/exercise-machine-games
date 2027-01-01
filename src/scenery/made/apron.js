// What is painted on the apron at St Mary's Airport: the circles that aircraft stand and turn on, the yellow lines to them, the green ways for passengers, and the white dashes before the terminal.
// The dashes, the comb, the inner ends of the green ways and the bend of the yellow line were measured off a picture taken from the helicopter (Wikimedia Commons, "St. Mary's airport from the helicopter"),
// its camera solved on the terminal's roofs; they come out straight and square to it. The stands and the yellow lines' ways are OpenStreetMap's (src/air/places.js), which the picture bears out to a metre.
// Judged: how big the circles are (Geograph 3241659 and 3425296 show them about as wide as the 24 m between stands allows), how wide the green is and how far it goes.
// Left out: stands 5 and 6, whose circles no picture shows, and the old joints between the slabs.
import { Frame } from '../parts.js';
import { gloss } from '../kit/basics.js';
import { roadLine } from '../kit/ground.js';
import { STANDS, TAXI, fieldAt } from '../../air/places.js';

const F = new Frame(1785.5, -437.9, -0.1481, 0.989), WHITE = { ...gloss(0xd6d6cf, 'white', 200), whole: true }, YELLOW = { ...gloss(0xc79a2c, 'white', 200), whole: true }, GREEN = { ...gloss(0x2f7a4f, 'white', 200), whole: true };
const RING = 9, CIRCLES = ['1', '2', '3', '4'];

export function apronPaint(mesh, level, b, Maker) {
  const m = new Maker(mesh, level), up = level > 2 ? 0.035 : level > 1 ? 0.06 : level > 0.5 ? 0.14 : 0.28, near = level > 1;
  const along = (line, step) => line.flatMap(([x, z], i) => { if (!i) return [[x, z]]; const [p, q] = line[i - 1], n = Math.max(1, Math.round(Math.hypot(x - p, z - q) / step)); return Array.from({ length: n }, (_, k) => [p + ((x - p) * (k + 1)) / n, q + ((z - q) * (k + 1)) / n]); });
  const line = (points, wide, look, more = 0) => roadLine(m, along(points, near ? 2 : 5).map(([x, z]) => [x, z, fieldAt(x, z)]), { wide, look, up: up + more, afar: true }), at = (u, o) => { const [x, , z] = F.at(u, o, 0); return [x, z]; };
  for (const s of CIRCLES) { const [x, z] = STANDS[s].at, n = near ? 48 : 20; line(Array.from({ length: n + 1 }, (_, i) => [x + RING * Math.cos((i / n) * Math.PI * 2), z + RING * Math.sin((i / n) * Math.PI * 2)]), 0.2, WHITE); }
  const soft = (l) => l.flatMap((p, i) => (!i || i === l.length - 1 ? [p] : [0.25, 0.75].map((t) => (t < 0.5 ? [p[0] + (l[i - 1][0] - p[0]) * 0.25, p[1] + (l[i - 1][1] - p[1]) * 0.25] : [p[0] + (l[i + 1][0] - p[0]) * 0.25, p[1] + (l[i + 1][1] - p[1]) * 0.25]))));
  if (level > 0.5) { line(soft(soft(TAXI.A)), 0.15, YELLOW, 0.004); for (const s of CIRCLES) line(soft(soft([TAXI.A.at(-1), ...STANDS[s].way, STANDS[s].at])), 0.15, YELLOW, 0.004); }
  for (const way of [[at(58.6, -21.3), at(58.3, -75)], [at(15.6, -21.4), at(21, -37.3), at(23, -43)]]) { line(way, 1.7, WHITE, 0.008); line(way, 1.5, GREEN, 0.014); }
  if (level > 0.5) { for (let u = 33.5; u < 64; u += 3.53) line([at(u, -31.8), at(u + 1.85, -31.8)], 0.16, WHITE); line([at(19.9, -31.8), at(31.7, -31.8)], 0.14, WHITE); }
  if (near) for (let u = 20.2; u < 31.6; u += 0.95) line([at(u, -31.8), at(u, -31.2)], 0.12, WHITE);
}
export const APRON_PAINT = [['The paint on the airport’s apron', [1828, -385], apronPaint]];
