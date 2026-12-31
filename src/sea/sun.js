// Where the sun is over Scilly, by the Astronomical Almanac's low-precision formula (good to about 0.01 degree).
export const SCILLY = { lat: 49.92, lon: -6.31 };

// Days since noon, 1 January 2000 (universal time). date 'YYYY-MM-DD', time 'HH:MM' as a clock in Scilly shows it (British Summer Time between the last
// Sundays of March and October).
export function days(date, time) {
  const [y, m, d] = date.split('-').map(Number), [hh, mm] = time.split(':').map(Number);
  const lastSunday = (mon) => { const e = new Date(Date.UTC(y, mon + 1, 0)); return Date.UTC(y, mon, e.getUTCDate() - e.getUTCDay(), 1); };
  let ms = Date.UTC(y, m - 1, d, hh, mm);
  if (ms - 3600e3 >= lastSunday(2) && ms - 3600e3 < lastSunday(9)) ms -= 3600e3;
  return ms / 86400e3 + 2440587.5 - 2451545;
}

// Elevation and azimuth (bearing) of the sun, in degrees.
export function sunAt(date, time, { lat, lon } = SCILLY) {
  const n = days(date, time), R = Math.PI / 180;
  const L = 280.46 + 0.9856474 * n, g = (357.528 + 0.9856003 * n) * R;
  const lam = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * R, eps = (23.439 - 4e-7 * n) * R;
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam)), dec = Math.asin(Math.sin(eps) * Math.sin(lam));
  const gmst = 280.46061837 + 360.98564736629 * n, H = (gmst + lon) * R - ra, p = lat * R;
  const el = Math.asin(Math.sin(p) * Math.sin(dec) + Math.cos(p) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(-Math.cos(dec) * Math.sin(H), Math.sin(dec) * Math.cos(p) - Math.cos(dec) * Math.cos(H) * Math.sin(p));
  return { elevation: el / R, azimuth: ((az / R) % 360 + 360) % 360 };
}
