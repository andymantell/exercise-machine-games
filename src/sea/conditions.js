// The sea and the weather for a row. Directions are compass bearings in degrees; wind and swell are named by where
// they come FROM, the tidal stream by where it sets TO, as on a forecast and a chart. Owned by the sea thread.
// hs: significant wave height, m. tp: peak period, s. tide.level: m above mean sea level. Speeds in m/s.
const day = { date: '2026-05-02', time: '14:00', cloud: 0.3, visibility: 30000, rain: 0 };
const still = { level: 0, current: { speed: 0, to: 0 } };

export const CONDITIONS = {
  // Chosen for play, not measured on a day.
  calm: { name: 'Flat calm', wind: { speed: 2, from: 225 }, swell: [{ hs: 0.15, tp: 9, from: 260 }], tide: still, ...day },
  light: { name: 'Light breeze', wind: { speed: 5, from: 225 }, swell: [{ hs: 0.5, tp: 9, from: 260 }], tide: still, ...day },
  fresh: { name: 'Fresh breeze', wind: { speed: 9.5, from: 240 }, swell: [{ hs: 1.1, tp: 10, from: 260 }], tide: still, ...day },
  rough: { name: 'Rough', wind: { speed: 14, from: 250 }, swell: [{ hs: 2.2, tp: 11, from: 265 }], tide: still, ...day },
};
