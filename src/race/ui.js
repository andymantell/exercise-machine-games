// The race's own screens: choosing a race, the strip shown while racing, and the result.
import { TIDES, conditionsFor } from './when.js';
import { BOATS, inService, liveryFor } from '../boats/catalogue.js';
import { SCILLONIANS } from '../boats/scillonians/index.js';
import { COURSES, courseById } from './courses.js';
import { LEVELS, levelById } from './field.js';
import { CONDITIONS, describe, seaFrom } from '../sea/index.js';
import { VISITORS } from '../scenery/lifeboat.js';

const STORE = 'scilly-gigs.race', SAVED = 3; // saves before 2 knew no live sea, and those before 3 had one lifeboat out unless asked for more
// The weather now: null while it is being asked for, false if it could not be had.
let live = null;
export const setLive = (c) => { live = c ?? false; };
export const seaOf = (id) => (id === 'live' ? live || CONDITIONS.light : seaFrom(id) ?? CONDITIONS.light);
const FIRST = 1963; // racing between the islands' gigs came back in the early 1960s (docs/races.md)
const THIS_YEAR = new Date().getFullYear();
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const ordinal = (n) => `${n}${n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`;

const notPlaceholder = (b) => !b.id.startsWith('placeholder');
const realGigs = () => { const g = BOATS.filter((b) => b.kind === 'gig'); const r = g.filter(notPlaceholder); return r.length ? r : g; };
// The gigs that raced on Scilly in a year.
export const fleetIn = (year) => realGigs().filter((b) => inService(b, year) && !b.training && !b.service.every((s) => /championship/i.test(s.role ?? '')));
// The clubs' training gigs: yours to choose, never among the crews against you.
export const trainingIn = (year) => realGigs().filter((b) => b.training && inService(b, year));
export const hullColour = (b, year) => liveryFor(b, year)?.colours?.hull ?? '#e9e4d6';
const bottomColour = (b, year) => liveryFor(b, year)?.colours?.bottom ?? hullColour(b, year);

// Builds the menu. choice() gives { course, year, gig, level, others, sea, trueWatts }.
// given: what the address asks for, by the names of address(), in place of what was picked last. It is saved only once something is picked.
export function raceMenu(el, given = null) {
  const fresh = { course: 'nut-rock', year: THIS_YEAR, gig: 'dolphin', level: 'fair', others: 7, sea: 'live', tide: 'now', lifeboats: 'all', ship: 'today', trueWatts: false };
  let c = { ...fresh }, picked = !given;
  if (given) { const { race: course = c.course, true: tw, others = 7, ...more } = given; Object.assign(c, more, { course, saved: SAVED, others: Math.max(1, Math.round(+others) || 7), year: +given.year || c.year, trueWatts: tw !== undefined }); }
  else try { const old = JSON.parse(localStorage.getItem(STORE) || '{}'); if (!(old.saved >= 2) && !CONDITIONS[old.sea]?.measured) delete old.sea; if (!(old.saved >= 3)) delete old.lifeboats; c = { ...c, ...old, saved: SAVED }; if (c.lifeboats !== 'all') c.lifeboats = 'today'; } catch { /* a bad save: start afresh */ }
  el.innerHTML = `<h2>Race</h2><div class="chips course"></div><p class="blurb"></p>
    <h2>Year of the gigs and launches</h2><div class="year"><b class="num"></b><input type="range" min="${FIRST}" max="${THIS_YEAR}" aria-label="Year"></div><p class="hint fleet"></p>
    <h2>Your gig</h2><div class="gigs"></div><p class="hint trainers">Training gigs</p><div class="gigs training"></div><p class="hint about"></p>
    <h2>The other crews</h2><div class="chips level"></div><p class="hint lvl"></p>
    <h2>Sea</h2><div class="chips sea"></div><p class="hint now"></p>
    <h2>Tide</h2><div class="chips tides"></div>
    <div class="when"><label>Day <input type="date" class="date" min="${FIRST}-01-01" max="${THIS_YEAR}-12-31"></label><label>Start <input type="time" class="time" step="600"></label></div><p class="hint tide"></p>
    <h2>Lifeboats in the harbour</h2><div class="chips lifeboats"></div><p class="hint boats"></p>
    <h2>Scillonian</h2><div class="chips ships"></div><p class="hint ship"></p>
    <div class="opts"><label>Crews against you <input type="number" class="others" min="1" max="11"></label>
    <label><input type="checkbox" class="true"> True watts, no handicap</label></div>`;
  const $ = (q) => el.querySelector(q);
  const date = $('.date'), time = $('.time'), range = $('.year input'), others = $('.others'), tw = $('.true');
  const chips = (list, on, attr) => list.map((x) => `<button type="button" data-${attr}="${x.id}" aria-pressed="${x.id === on}">${esc(x.name)}</button>`).join('');
  const draw = () => {
    const fleet = fleetIn(c.year), trainers = trainingIn(c.year), course = courseById(c.course);
    const gig = [...fleet, ...trainers].find((b) => b.id === c.gig) ?? fleet[0];
    $('.course').innerHTML = chips(COURSES, course.id, 'course');
    $('.blurb').textContent = `${course.blurb} ${course.nm} nautical miles.`;
    $('.year b').textContent = c.year; range.value = c.year;
    $('.fleet').textContent = `${fleet.length} gig${fleet.length === 1 ? '' : 's'} on Scilly in ${c.year}. The islands stay as they are today.`;
    const paints = (list) => list.map((b) => `<button type="button" data-gig="${b.id}" aria-pressed="${b === gig}" style="--paint:${hullColour(b, c.year)};--bottom:${bottomColour(b, c.year)}"><i></i>${esc(b.name)}</button>`).join('');
    $('.gigs').innerHTML = paints(fleet); $('.training').innerHTML = paints(trainers); $('.trainers').hidden = !trainers.length;
    $('.about').textContent = gig?.training ? gig.notes : gig ? [gig.built && `Built ${gig.built}`, gig.builder && `by ${gig.builder}`].filter(Boolean).join(' ') + (gig.island ? `. ${gig.island}.` : '') : '';
    $('.level').innerHTML = chips(LEVELS, levelById(c.level).id, 'level');
    $('.lvl').textContent = c.trueWatts ? 'Everyone rows on true watts: a club crew holds about 200 W each.' : levelById(c.level).blurb;
    $('.sea').innerHTML = chips([{ id: 'live', name: 'Live now' }, ...Object.entries(CONDITIONS).map(([id, s]) => ({ id, name: s.name }))], c.sea, 'sea');
    $('.now').textContent = c.sea !== 'live' ? '' : live ? describe(live) : live === null ? 'Asking the Met Office…' : 'The Met Office could not be reached, so it is a light breeze for now.';
    $('.tides').innerHTML = chips(TIDES, c.tide, 'tide');
    $('.lifeboats').innerHTML = chips([{ id: 'all', name: 'All of them' }, { id: 'today', name: 'Today’s' }], c.lifeboats, 'lifeboats');
    const there = VISITORS.filter((b) => b.chance === 1);
    $('.boats').textContent = c.lifeboats === 'all' ? `St Mary’s own boats together: ${[...new Set(there.map((b) => (b.title === 'Henry Dundas' ? 'four called Henry Dundas' : b.title)).reverse())].join(', ')} and The Whiteheads. ${there.at(-1).title} came in ${there.at(-1).from}.` : 'The Whiteheads, on her mooring.';
    const present = SCILLONIANS.find((b) => inService(b, THIS_YEAR)), picked = SCILLONIANS.find((b) => b.id === c.ship && b !== present) ?? present, ran = picked.service[0];
    $('.ships').innerHTML = chips(SCILLONIANS.map((b) => (b === present ? { id: 'today', name: 'Today’s' } : b)), picked === present ? 'today' : picked.id, 'ship');
    $('.ship').textContent = `${picked.name}${picked === present ? '' : ran.to ? `, on the run from ${ran.from} to ${ran.to}` : `, due on the run in ${ran.from}`}. She lies at St Mary’s Quay during a race, and comes in while you train.`;
    const day = resolve(c).sea;
    $('.when').hidden = c.tide !== 'day';
    date.value = day.date; time.value = day.time; date.disabled = time.disabled = !!day.measured;
    $('.tide').textContent = [day.waited && (day.live && c.tide !== 'day' ? `It is dark on Scilly now, so you row by the light of ${day.time}.` : day.waited.dark ? `${day.waited.asked} is dark that day, so you start at ${day.time}.` : `Too little water at ${day.waited.asked}, so you start at ${day.time}.`), day.tideText].filter(Boolean).join(' ');
    const most = Math.min(11, Math.max(1, (fleet.length > 1 ? fleet.length : 12) - (gig.training ? 0 : 1)));
    others.max = most; others.value = Math.min(c.others, most); tw.checked = c.trueWatts;
  };
  for (const t of ['click', 'input', 'change']) el.addEventListener(t, () => { picked = true; }, true);
  el.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const real = (id) => !!CONDITIONS[id]?.measured, was = real(c.sea);
    Object.assign(c, b.dataset);
    if (b.dataset.sea) {
      c.date = c.time = null; // each sea has its own day
      // A championship day brings its own tide, unless one is forced.
      if (real(c.sea) && c.tide === 'now') c.tide = 'day';
      else if (was && !real(c.sea) && c.tide === 'day') c.tide = 'now';
    }
    draw();
  });
  range.addEventListener('input', () => { c.year = +range.value; draw(); });
  date.addEventListener('change', () => { if (date.value && date.checkValidity()) c.date = date.value; draw(); });
  time.addEventListener('change', () => { c.time = time.value || null; draw(); });
  others.addEventListener('change', () => { c.others = Math.max(1, Math.min(+others.max, Math.round(+others.value) || 7)); draw(); });
  tw.addEventListener('change', () => { c.trueWatts = tw.checked; draw(); });
  draw();
  return {
    draw, sea: () => c.sea,
    // What is picked, as switches for the address: only what differs from a first visit.
    address() {
      const { course: race, trueWatts, ...o } = c, own = Object.fromEntries(['year', 'gig', 'level', 'others', 'sea', 'tide', 'date', 'time', 'lifeboats', 'ship'].filter((k) => o[k] && o[k] !== fresh[k]).map((k) => [k, o[k]]));
      return { ...(race !== fresh.course && { race }), ...own, ...(trueWatts && { true: 1 }) };
    },
    choice() {
      if (picked) try { localStorage.setItem(STORE, JSON.stringify(c)); } catch { /* private mode */ }
      return resolve(c);
    },
  };
}

// Turn a saved or typed choice into the things themselves. The year is for the gigs and launches: the day, with its tide and sun, is this year's unless the date brings its own.
export function resolve({ course, year, gig, level, others, sea, trueWatts, date, time, tide = 'now', lifeboats = 'all', ship = 'today' }) {
  const fleet = fleetIn(+year);
  return { course: courseById(course), year: +year, gig: [...fleet, ...trainingIn(+year)].find((b) => b.id === gig) ?? fleet[0], fleet, level: levelById(level), others: +others, sea: conditionsFor(seaOf(sea), { year: THIS_YEAR, date, time, tide }), tide, lifeboats, ship, trueWatts: !!trueWatts };
}

// The strip shown while racing: your place, what is left, the gap, and every gig along the course.
export function raceStrip(el) {
  el.innerHTML = '<div class="place"><b class="num"></b><span></span></div><div class="gap"></div><div class="track"><div class="line"></div></div>';
  const place = el.querySelector('b'), of = el.querySelector('span'), gap = el.querySelector('.gap'), line = el.querySelector('.line');
  let dots = null;
  return (race, year) => {
    const { player } = race, L = race.course.length;
    if (!dots) dots = race.boats.map((b) => { const i = document.createElement('i'); i.style.background = hullColour(b.boat, year); if (b.player) i.className = 'you'; line.append(i); return i; });
    race.boats.forEach((b, i) => { dots[i].style.left = `${Math.max(0, Math.min(100, (100 * b.s) / L))}%`; });
    const o = race.order(), at = o.indexOf(player);
    place.textContent = ordinal(at + 1); of.textContent = `of ${o.length}`;
    const left = `${Math.max(0, Math.ceil((L - player.s) / 10) * 10)} m to go`;
    // Gaps in boat lengths, as a cox would call them.
    const len = player.boat.dims.length, ahead = o[at - 1], behind = o[at + 1];
    const lengths = (m) => { const n = Math.round((m / len) * 2) / 2; return n < 0.5 ? 'level' : `${n} length${n === 1 ? '' : 's'}`; };
    const who = race.state !== 'racing' || race.time < 5 ? '' : ahead ? `${ahead.boat.name} ahead, ${lengths(ahead.s - player.s)}` : behind ? `${behind.boat.name} behind, ${lengths(player.s - behind.s)}` : '';
    gap.textContent = [left, who].filter(Boolean).join(' · ');
  };
}

const clock = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
export function resultHtml(race, year) {
  const r = race.results(), first = r[0].time;
  return `<table class="result"><tr><th></th><th>Gig</th><th>time</th><th></th></tr>${r.map((x) => `<tr class="${x.player ? 'you' : ''}"><td>${x.place}</td>
    <td><i style="background:${hullColour(race.boats.find((b) => b.boat.name === x.name).boat, year)}"></i>${esc(x.name)}</td><td>${x.time === null ? '–' : clock(x.time)}${x.estimated ? '*' : ''}</td><td>${x.time === null || x.place === 1 ? '' : `+${(x.time - first).toFixed(1)}`}</td></tr>`).join('')}</table>
    ${r.some((x) => x.estimated) ? '<p class="note">* Still rowing when you finished: her time at the speed she was going.</p>' : ''}`;
}
