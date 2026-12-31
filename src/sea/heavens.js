// Where the moon, the planets and the stars are over Scilly, and how bright. No three.js, so it runs in Node.
// The moon by the Astronomical Almanac's low-precision formulae (about 0.3 of a degree); the planets by the Jet Propulsion Laboratory's approximate elements for
// 1800 to 2050 (https://ssd.jpl.nasa.gov/planets/approx_pos.html, a few hundredths of a degree); the stars turned by the earth's own slow turning over since 2000.
// Approximations, stated: the air's bending of light near the horizon is left out (half a degree at most), as it is for the sun.
import { SCILLY, days } from './sun.js';

const R = Math.PI / 180, sin = (a) => Math.sin(a * R), cos = (a) => Math.cos(a * R), tilt = (n) => 23.439 - 4e-7 * n;
const unit = (lon, lat) => [cos(lat) * cos(lon), cos(lat) * sin(lon), sin(lat)];
const level = ([x, y, z], e) => [x, y * cos(e) - z * sin(e), y * sin(e) + z * cos(e)]; // from the ecliptic's axes to the equator's
const times = (m, [x, y, z]) => [0, 3, 6].map((i) => m[i] * x + m[i + 1] * y + m[i + 2] * z);
const product = (a, b) => [0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]));

// Rows of a turn from the equator's axes (towards the spring point, 90 degrees east of it, the pole) to the game's (east, up, south).
function toHere(n, { lat, lon }) {
  const t = 280.46061837 + 360.98564736629 * n + lon, c = cos(t), s = sin(t);
  return [-s, c, 0, cos(lat) * c, cos(lat) * s, sin(lat), sin(lat) * c, sin(lat) * s, -cos(lat)];
}
// The same from the axes of the year 2000, as star catalogues have them.
function since2000(n) {
  const e = tilt(n), a = (n / 365.25) * 50.29 / 3600, back = [1, 0, 0, 0, cos(e), sin(e), 0, -sin(e), cos(e)], turn = [cos(a), -sin(a), 0, sin(a), cos(a), 0, 0, 0, 1], on = [1, 0, 0, 0, cos(e), -sin(e), 0, sin(e), cos(e)];
  return product(on, product(turn, back));
}

function moon(n) {
  const T = n / 36525, s = (a, b) => sin(a + b * T), c = (a, b) => cos(a + b * T);
  const lon = 218.32 + 481267.881 * T + 6.29 * s(135.0, 477198.87) - 1.27 * s(259.3, -413335.36) + 0.66 * s(235.7, 890534.22) + 0.21 * s(269.9, 954397.74) - 0.19 * s(357.5, 35999.05) - 0.11 * s(186.5, 966404.03);
  const lat = 5.13 * s(93.3, 483202.02) + 0.28 * s(228.2, 960400.89) - 0.28 * s(318.3, 6003.15) - 0.17 * s(217.6, -407332.21);
  const parallax = 0.9508 + 0.0518 * c(135.0, 477198.87) + 0.0095 * c(259.3, -413335.36) + 0.0078 * c(235.7, 890534.22) + 0.0028 * c(269.9, 954397.74);
  return { lon, lat, parallax };
}

// a, e, I, L, longitude of perihelion, of the node; and what each changes in a century.
const EARTH = [1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0, 0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0];
const PLANETS = { // and how bright each would be 1 from both us and the sun, and what the angle between them takes from it (Meeus). Saturn's rings are taken half open.
  venus: { of: [0.72333566, 0.00677672, 3.39467605, 181.9790995, 131.60246718, 76.67984255, 0.0000039, -0.00004107, -0.0007889, 58517.81538729, 0.00268329, -0.27769418], mag: -4.4, by: 0.013, bv: 0.8 },
  mars: { of: [1.52371034, 0.0933941, 1.84969142, -4.55343205, -23.94362959, 49.55953891, 0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343], mag: -1.52, by: 0.016, bv: 1.4 },
  jupiter: { of: [5.202887, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909, -0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106], mag: -9.4, by: 0.005, bv: 0.8 },
  saturn: { of: [9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448, -0.0012506, -0.00050991, 0.00193609, 1222.49362201, -0.41897216, -0.28867794], mag: -9.4, by: 0, bv: 1.0 },
};
function orbit(q, T) {
  const [a, e, I, L, w, O] = [0, 1, 2, 3, 4, 5].map((k) => q[k] + q[k + 6] * T), M = L - w, p = w - O; let E = M + (e / R) * sin(M);
  for (let i = 0; i < 6; i++) E -= (E - (e / R) * sin(E) - M) / (1 - e * cos(E));
  const x = a * (cos(E) - e), y = a * Math.sqrt(1 - e * e) * sin(E);
  return [(cos(p) * cos(O) - sin(p) * sin(O) * cos(I)) * x + (-sin(p) * cos(O) - cos(p) * sin(O) * cos(I)) * y, (cos(p) * sin(O) + sin(p) * cos(O) * cos(I)) * x + (-sin(p) * sin(O) + cos(p) * cos(O) * cos(I)) * y, sin(p) * sin(I) * x + cos(p) * sin(I) * y];
}

const where = (d) => ({ dir: d, elevation: Math.asin(Math.max(-1, Math.min(1, d[1]))) / R, azimuth: ((Math.atan2(d[0], -d[2]) / R) % 360 + 360) % 360 });

// date and time as for sunAt. dir: a unit vector in the game's axes.
//   moon: { dir, elevation, azimuth, radius (degrees), lit (the share of its face that is), light (of the full moon's), sun (which way the sun is from it), north (its own north pole) }
//   stars: rows of the turn from a catalogue's axes to the game's. planets: [{ name, dir (in the catalogue's axes), mag, bv }]
export function heavens(date, time, at = SCILLY) {
  const n = days(date, time), T = n / 36525, e = tilt(n), here = toHere(n, at), m = moon(n), L = 280.46 + 0.9856474 * n, g = 357.528 + 0.9856003 * n, sun = L + 1.915 * sin(g) + 0.02 * sin(2 * g);
  const d = times(here, level(unit(m.lon, m.lat), e)); d[1] -= sin(m.parallax); const l = Math.hypot(...d); // seen from here, not from the middle of the earth
  const apart = Math.acos(cos(m.lat) * cos(m.lon - sun)) / R, a = 180 - apart; // a: the phase angle, 0 when full
  const earth = orbit(EARTH, T);
  return {
    moon: { ...where(d.map((v) => v / l)), radius: 0.2725 * m.parallax / l, lit: (1 + cos(a)) / 2, light: 10 ** (-0.4 * (0.026 * a + 4e-9 * a ** 4)), sun: times(here, level(unit(sun, 0), e)), north: times(here, level([0, 0, 1], e)) },
    stars: product(here, since2000(n)),
    planets: Object.entries(PLANETS).map(([name, q]) => {
      const p = orbit(q.of, T), v = p.map((x, i) => x - earth[i]), r = Math.hypot(...p), far = Math.hypot(...v), se = Math.hypot(...earth), angle = Math.acos((r * r + far * far - se * se) / (2 * r * far)) / R;
      return { name, dir: level(v.map((x) => x / far), 23.43928), mag: q.mag + 5 * Math.log10(r * far) + q.by * angle, bv: q.bv };
    }),
  };
}
export const turned = times;
export { where };
