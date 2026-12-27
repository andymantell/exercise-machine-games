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
// (stream.js). Worked out for each date and time from tidal constants fitted to a year of Open-Meteo's sea level off
// Scilly (a model, not the tide gauge), so good to perhaps a quarter of an hour. Leave hour out for slack water.
const fair = { cloud: 0.3, visibility: 30000, rain: 0 };

export const CONDITIONS = {
  // Chosen for play, not measured on a day.
  calm: { name: 'Flat calm', wind: { speed: 1.5, from: 225 }, swell: [{ hs: 0.35, tp: 9, from: 265 }], tide: { level: 0.86, hour: -1.9, range: 2.9 }, date: '2026-07-10', time: '11:30', ...fair, cloud: 0.15 },
  light: { name: 'Light breeze', wind: { speed: 5, from: 225 }, swell: [{ hs: 0.9, tp: 9, from: 265 }], tide: { level: 0.85, hour: -2.1, range: 4.3 }, date: '2026-05-02', time: '16:00', ...fair },
  fresh: { name: 'Fresh breeze', wind: { speed: 9.5, from: 240 }, swell: [{ hs: 1.6, tp: 10, from: 265 }], tide: { level: 1.81, hour: -1.1, range: 4.3 }, date: '2026-05-02', time: '17:00', ...fair, cloud: 0.55 },
  rough: { name: 'Rough', wind: { speed: 14, from: 250 }, swell: [{ hs: 2.8, tp: 11, from: 265 }], tide: { level: 0.63, hour: 1.6, range: 1.9 }, date: '2026-04-12', time: '15:30', ...fair, cloud: 0.75, visibility: 14000 },
  evening: { name: 'Evening race', wind: { speed: 3.5, from: 250 }, swell: [{ hs: 0.8, tp: 10, from: 275 }], tide: { level: 1.93, hour: -1, range: 4.3 }, date: '2026-06-19', time: '20:00', ...fair, cloud: 0.35 },
  fog: { name: 'Sea fog', wind: { speed: 3, from: 200 }, swell: [{ hs: 0.7, tp: 9, from: 250 }], tide: { level: 0.42, hour: -2.4, range: 4.1 }, date: '2026-04-29', time: '14:00', cloud: 1, visibility: 400, rain: 0 },

  // The World Pilot Gig Championships, as the weather was.
  champs2024sat: { name: 'Championships, Saturday evening 4 May 2024', measured: true, buoy: { hs: 1.95, tp: 10.5 }, wind: { speed: 9.1, from: 81, hs: 0.78 }, swell: [{ hs: 1.66, tp: 10.15, from: 191 }], tide: { level: -0.94, hour: 4.3, range: 3.4 }, date: '2024-05-04', time: '19:00', cloud: 1, visibility: 16500, rain: 0 },
  champs2024sun: { name: 'Championships, Sunday 5 May 2024', measured: true, buoy: { hs: 1.78, tp: 8.3 }, wind: { speed: 6.4, from: 126, hs: 0.9 }, swell: [{ hs: 1.82, tp: 8.4, from: 207 }], tide: { level: 1.95, hour: -0.6, range: 4.2 }, date: '2024-05-05', time: '15:00', cloud: 0.53, visibility: 20700, rain: 0 },
  champs2025sat: { name: 'Championships, Saturday 3 May 2025', measured: true, buoy: { hs: 0.89, tp: 6.7 }, wind: { speed: 9.3, from: 18, hs: 1.46 }, swell: [{ hs: 0.84, tp: 11.15, from: 289 }], tide: { level: -1.24, hour: 5.4, range: 2.8 }, date: '2025-05-03', time: '15:00', cloud: 0.56, visibility: 18500, rain: 0 },
  champs2026sun: { name: 'Championships, Sunday 3 May 2026', measured: true, buoy: { hs: 0.4, tp: 9.1 }, wind: { speed: 2.9, from: 262, hs: 0.05 }, swell: [{ hs: 1.12, tp: 10.15, from: 293 }], tide: { level: -0.85, hour: -3.6, range: 4.2 }, date: '2026-05-03', time: '15:00', cloud: 1, visibility: 27000, rain: 0 },
};
