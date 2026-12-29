// The sea and the weather for a row. Directions are compass bearings in degrees; wind and swell are named by where
// they come FROM, the tidal stream by where it sets TO, as on a forecast and a chart. Owned by the sea thread.
// hs: significant wave height in the open sea west of the islands, m (wind.hs: the wind's own waves there; left out, the
// wind grows them). tp: peak period, s. Speeds in m/s. tide.level: m above mean sea level. The islands decide what is
// left of all this at any one place (field.js).
//
// `measured` presets are real days: wind and the split of the sea from Open-Meteo's archive of forecast models
// (historical forecast and marine APIs, at 49.85 N 6.70 W), checked against the St Mary's Sound wave buoy (National
// Network of Regional Coastal Monitoring Programmes), whose reading is `buoy`. docs/sea.md has the working.
// tide: height above mean sea level and range in m, and the hour from high water at St Mary's, which sets the stream
// (stream.js). Every preset's comes from its date and time by the St Mary's gauge (../scilly/tide.js). Conditions of
// your own may leave hour out for slack water.
import { tideFor } from '../scilly/tide.js';

// 55 km: the middle of 79 dated photographs lined up with the land, by how the darkest things pale with distance (docs/sea.md); half of them lie between 35 and 117 km.
const fair = { cloud: 0.3, visibility: 55000, rain: 0 };

const presets = {
  // Chosen for play, not measured on a day.
  calm: { name: 'Flat calm', wind: { speed: 1.5, from: 225 }, swell: [{ hs: 0.35, tp: 9, from: 265 }], date: '2026-07-10', time: '11:30', ...fair, cloud: 0.15 },
  light: { name: 'Light breeze', wind: { speed: 5, from: 225 }, swell: [{ hs: 0.9, tp: 9, from: 265 }], date: '2026-05-02', time: '16:00', ...fair },
  fresh: { name: 'Fresh breeze', wind: { speed: 9.5, from: 240 }, swell: [{ hs: 1.6, tp: 10, from: 265 }], date: '2026-05-02', time: '17:00', ...fair, cloud: 0.55 },
  rough: { name: 'Rough', wind: { speed: 14, from: 250 }, swell: [{ hs: 2.8, tp: 11, from: 265 }], date: '2026-04-12', time: '15:30', ...fair, cloud: 0.75, visibility: 28000 },
  gale: { name: 'Winter gale', wind: { speed: 19, from: 260 }, swell: [{ hs: 5.5, tp: 14, from: 270, spread: 25 }], date: '2026-02-14', time: '13:30', ...fair, cloud: 0.7, visibility: 22000 },
  evening: { name: 'Evening race', wind: { speed: 3.5, from: 250 }, swell: [{ hs: 0.8, tp: 10, from: 275 }], date: '2026-06-19', time: '20:00', ...fair, cloud: 0.35 },
  fog: { name: 'Sea fog', wind: { speed: 3, from: 200 }, swell: [{ hs: 0.7, tp: 9, from: 250 }], date: '2026-04-29', time: '14:00', cloud: 1, visibility: 400, rain: 0 },

  // The World Pilot Gig Championships, as the weather was.
  champs2024sat: { name: 'Championships, Saturday evening 4 May 2024', measured: true, buoy: { hs: 1.95, tp: 10.5 }, wind: { speed: 9.1, from: 81, hs: 0.78 }, swell: [{ hs: 1.66, tp: 10.15, from: 191 }], date: '2024-05-04', time: '19:00', cloud: 1, visibility: 16500, rain: 0 },
  champs2024sun: { name: 'Championships, Sunday 5 May 2024', measured: true, buoy: { hs: 1.78, tp: 8.3 }, wind: { speed: 6.4, from: 126, hs: 0.9 }, swell: [{ hs: 1.82, tp: 8.4, from: 207 }], date: '2024-05-05', time: '15:00', cloud: 0.53, visibility: 20700, rain: 0 },
  champs2025sat: { name: 'Championships, Saturday 3 May 2025', measured: true, buoy: { hs: 0.89, tp: 6.7 }, wind: { speed: 9.3, from: 18, hs: 1.46 }, swell: [{ hs: 0.84, tp: 11.15, from: 289 }], date: '2025-05-03', time: '15:00', cloud: 0.56, visibility: 18500, rain: 0 },
  champs2026sun: { name: 'Championships, Sunday 3 May 2026', measured: true, buoy: { hs: 0.4, tp: 9.1 }, wind: { speed: 2.9, from: 262, hs: 0.05 }, swell: [{ hs: 1.12, tp: 10.15, from: 293 }], date: '2026-05-03', time: '15:00', cloud: 1, visibility: 27000, rain: 0 },
};

export const CONDITIONS = Object.fromEntries(Object.entries(presets).map(([id, c]) => [id, { ...c, tide: tideFor(c.date, c.time) }]));

// Conditions as one short word for a web address, and back: how a comment made in a live sea finds that sea again.
// as:wind speed,from,hs,cloud,visibility,rain:swell hs,tp,from,spread:...
export const seaWord = (c) => `as${c.live ? `@${c.date}T${c.time.replace(':', '.')}` : ''}:${[c.wind.speed, c.wind.from, c.wind.hs ?? '', c.cloud, c.visibility, c.rain].join()}${c.swell.map((s) => `:${[s.hs, s.tp, s.from, s.spread ?? 35].join()}`).join('')}`;
export function seaFrom(word) {
  const as = /^as(?:@(\d{4}-\d\d-\d\d)T(\d\d)\.(\d\d))?:/.exec(word); if (!as) return CONDITIONS[word] ?? null; // a live sea keeps its hour, for the sun
  const [w, ...t] = word.slice(as[0].length).split(':').map((p) => p.split(',').map((v) => (v === '' ? undefined : +v)));
  return { name: 'As it was', wind: { speed: w[0], from: w[1], hs: w[2] }, swell: t.map(([hs, tp, from, spread]) => ({ hs, tp, from, spread })), cloud: w[3], visibility: w[4], rain: w[5], ...(as[1] ? { live: true, date: as[1], time: `${as[2]}:${as[3]}` } : { date: CONDITIONS.light.date, time: CONDITIONS.light.time }) };
}
