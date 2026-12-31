// When a race is rowed: its day and hour, and so the height of the tide, the stream and the sun.
import { sunAt } from '../sea/sun.js';
import { localTime, tideAt, tideFor, turns } from '../scilly/tide.js';

// No race starts with the water lower than this, in metres from mean sea level (0.75 m above chart datum, about mean
// low water springs). Every course is laid to have half a metre of water under the gigs then (test/race.test.js).
// Lower tides than this come at one low water in eight, and the start waits for the flood.
export const LOWEST = -2.45;
export const DATUM = 3.2; // m from chart datum up to mean sea level: tide tables count from chart datum
const LIGHT = 3; // degrees the sun must stand above the horizon
const STEP = 10; // minutes

const two = (n) => String(n).padStart(2, '0');
const minutes = (time) => { const [h, m] = time.split(':').map(Number); return h * 60 + m; };
const clock = (m) => `${two(Math.floor(m / 60))}:${two(m % 60)}`;
const inScilly = (when) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(when);

// The preset's day carried to another year: the nearest one that falls on the same day of the week, so that the
// evening race stays on a Friday.
function sameDay(date, year) {
  const [y, m, d] = date.split('-').map(Number), want = new Date(Date.UTC(y, m - 1, d)).getUTCDay(), at = new Date(Date.UTC(year, m - 1, d));
  at.setUTCDate(at.getUTCDate() + ((want - at.getUTCDay() + 10) % 7) - 3);
  return at.toISOString().slice(0, 10);
}

// The conditions for a race. sea: one of the sea's presets; date 'MM-DD' (or with a year of its own, 'YYYY-MM-DD') and time 'HH:MM' as asked for, or none for
// the preset's own. A measured day is left as it was. `waited` is the hour asked for, if the race could not start then.
// water: false where the tide comes from elsewhere, and only the light matters.
export function raceDay(sea, { year, date = null, time = null, water = true } = {}) {
  if (sea.measured) return sea;
  let day = date ? (date.length > 5 ? date : `${year}-${date}`) : sameDay(sea.date, year);
  if (day.endsWith('02-29') && new Date(`${day}T00:00Z`).toISOString().slice(5, 10) !== '02-29') day = `${day.slice(0, 4)}-02-28`;
  const asked = time ?? sea.time;
  const light = (m) => sunAt(day, clock(m)).elevation >= LIGHT, deep = (m) => !water || tideAt(localTime(day, clock(m))) >= LOWEST;
  // The nearest time by daylight, then on until there is water enough, or back if night comes first.
  let m = minutes(asked);
  const noon = m < 12 * 60 ? STEP : -STEP;
  while (!light(m) && m >= 0 && m < 24 * 60) m += noon;
  const start = m;
  while (!deep(m) && m + STEP < 24 * 60 && light(m + STEP)) m += STEP;
  if (!deep(m)) { m = start; while (!deep(m) && m > STEP) m -= STEP; }
  const at = clock(m);
  return { ...sea, date: day, time: at, tide: tideFor(day, at), waited: at === asked ? null : { asked, dark: start !== minutes(asked) } };
}

const metres = (level) => `${(level + DATUM).toFixed(1)} m`; // as a tide table gives it

// The tide in words, by tide-table heights.
export function words(date, time, level) {
  const when = localTime(date, time), day = turns(new Date(+when - 7 * 3600e3), 21), name = (e) => (e.high ? 'high' : 'low');
  const turn = day.reduce((a, b) => (Math.abs(b.time - when) < Math.abs(a.time - when) ? b : a));
  if (Math.abs(turn.time - when) <= 20 * 60e3) return `${turn.high ? 'High' : 'Low'} water, ${metres(turn.level)}, at ${inScilly(turn.time)}.`;
  const next = day.find((e) => e.time > when);
  return `${metres(level)} and ${next.high ? 'rising' : 'falling'}, ${name(next)} water ${inScilly(next.time)} (${metres(next.level)}).`;
}

// Where the tide comes from: St Mary's as you play, one held at a spring tide's low, middle or high water, or the
// race's own day. Mean springs stand 5.7 m over chart datum at high water (docs/sea.md); the low is LOWEST, and the
// middle is half way up the flood. hour and range give the stream (../sea/stream.js).
export const TIDES = [
  { id: 'now', name: 'Now' }, { id: 'low', name: 'Low' }, { id: 'mid', name: 'Mid' }, { id: 'high', name: 'High' }, { id: 'day', name: 'On the day' },
];
const HELD = {
  low: { tide: { level: LOWEST, hour: 6.21, range: 5 }, text: `Low water at springs, ${metres(LOWEST)}.` },
  mid: { tide: { level: 0, hour: -3.1, range: 5 }, text: `Half tide at springs and rising, ${metres(0)}.` },
  high: { tide: { level: 2.5, hour: 0, range: 5 }, text: `High water at springs, ${metres(2.5)}.` },
};

// The conditions for a race: raceDay's, with the tide asked for and tideText to describe it. now: a Date. A tide of 'YYYY-MM-DDTHH:MM' is St Mary's at that moment,
// and `moment` says which that was, so that an address can have the same tide again.
export function conditionsFor(sea, { tide = 'now', now = new Date(), ...day }) {
  const then = /^(\d{4}-\d\d-\d\d)T(\d\d:\d\d)$/.exec(tide); if (then) now = localTime(then[1], then[2]);
  if (tide === 'day') { const c = raceDay(sea, day); return { ...c, tideText: words(c.date, c.time, c.tide.level) }; }
  const c = raceDay(sea, { year: day.year, water: !sea.live });
  if (HELD[tide]) return { ...c, tide: HELD[tide].tide, tideText: HELD[tide].text };
  const at = new Date(Math.round(+now / 600e3) * 600e3), date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(at), time = inScilly(at);
  const real = tideFor(date, time), shallow = real.level < LOWEST;
  return { ...c, moment: `${date}T${time}`, tide: { ...real, level: Math.max(real.level, LOWEST) }, tideText: `At St Mary's ${then ? `on ${then[1]}` : 'now'}: ${words(date, time, real.level).replace(/^[HL]/, (l) => l.toLowerCase())}${shallow ? ` Held at ${metres(LOWEST)} so there is water under the gigs.` : ''}` };
}

export const dayWords = ({ date, time }) => `${new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00Z`))}, ${time}`;
