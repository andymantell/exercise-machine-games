// The explorer: flying round the islands, with the weather, scenes and histories, and no rowing. The islands and the sea come from ../app/world.js,
// as they do for the rowing (../main.js). docs/debug-tools.md, "Just flying round".
import { TODAY, createWorld, takeShip } from '../app/world.js';
import { keepAddress, readSwitches } from '../app/address.js';
import { seaId, seaOf, weathers } from '../sea/choice.js';
import { conditionsFor, raceDay } from '../sea/when.js';
import { where } from '../debug/fly.js';
import { Around } from './index.js';

const q = readSwitches(location), has = (...k) => k.some((n) => q.has(n));
const $ = (s) => document.querySelector(s);
const status = (t) => { $('#load-status').textContent = t; };
const NONE = { race: { boats: [], course: null, state: 'ready', time: 0 }, following: [], launches: [] }; // nothing races here

async function start() {
  // As the start screen of the rowing has it: the weather and the tide as they are on Scilly, unless the address says otherwise. ?go is for tools, which want the same every time.
  const sky = { id: q.get('sea') ?? (q.has('go') ? 'light' : 'live') }, tide = q.get('tide') ?? (q.has('go') && has('shot', 'date', 'time') ? 'day' : 'now'), ship = takeShip(q) ?? 'today';
  const world = await createWorld(q, { status, conditions: async ({ live }) => {
    if (live && sky.id === 'live') { status('Asking the Met Office about the sea…'); await Promise.race([live, new Promise((r) => setTimeout(r, 6000))]); }
    return (sky.conditions = conditionsFor(seaOf(sky.id), { year: TODAY, date: q.get('date'), time: q.get('time'), tide }));
  } });
  const { ctx, camera, sea, scillonian, lyonesse, comings, fly } = world;

  // The Scillonian and Lyonesse Lady lie at St Mary's quay, or are away, and the yachts stay on their moorings, while there is too little water there. One thing after another, as a ship still loading would otherwise turn
  // up after she had been sent away.
  let berthed = true, which = ship, moving = world.ships({ sea: sky.conditions, which });
  const send = () => { const on = berthed; moving = moving.then(async () => {
    const { date, time } = sky.conditions, d = on ? { year: ctx.year, date, time, which } : { year: 0 };
    await Promise.all([scillonian.begin({ ...d, racing: false }), lyonesse.begin({ ...d, level: on ? sea.conditions.tide.level : 0 }), comings.begin({ year: on ? ctx.year : 0 })]);
  }).catch((e) => console.error('the ships:', e)); };
  await moving;

  const around = new Around({ fly, weathers,
    home: () => location.assign('./'),
    harbour: { year: ctx.raceYear, lifeboats: ctx.lifeboats, ship, change: (p, what) => { ctx.raceYear = p.year; ctx.lifeboats = p.lifeboats; if (what === 'ship') { which = p.ship; if (berthed) send(); } } },
    world: { sea, fly, aircraft: world.aircraft, heightAt: (x, z) => world.geography.heightAt(x, z),
      ships: (on) => { if (on !== berthed) { berthed = on; send(); } },
      find: (id) => raceDay(seaOf(id), { year: TODAY, water: false }),
    },
  });
  // The switches that bring this view back.
  const standing = () => new URLSearchParams({ sea: seaId(sea.conditions), ...around.stand(), fly: where(camera).join() });
  world.tools({ standing,
    about: () => ({ scene: `Flying around${around.scene ? `, ${around.scene.name.toLowerCase()}` : ''}, ${sea.conditions.name}, tide ${sea.conditions.tide.level.toFixed(1)} m`, gigs: [] }),
    go: (place) => { fly.begin(place); return false; },
    reload: () => {
      const back = new URLSearchParams(q); for (const k of ['scene', 'at', 'story']) back.delete(k); standing().forEach((v, k) => back.set(k, v)); back.set('go', '');
      return { words: 'The game has been updated since you opened it. Load the new one to take photos.', button: 'Load it and come back here', to: `${location.pathname}?${back}` };
    },
  });
  around.begin({ sky, place: q.has('fly') ? q.get('fly').split(',').map(Number) : null, scene: q.get('scene'), at: q.get('at'), height: q.has('height') ? +q.get('height') : null, time: q.get('time'), pace: +q.get('pace'), panel: q.get('panel') !== '0', story: q.get('story'), kept: q.has('kept') });
  $('#loading').hidden = true;
  if (!has('shot', 'bench')) keepAddress(q, () => { const { around: here, ...s } = Object.fromEntries(standing()); return { ...s, pace: Math.round(fly.speed), ...(sea.near?.on && { near: q.get('near') || 1 }) }; });
  world.run({ afloat: () => NONE, after: (dt) => { around.update(dt); fly.update(dt, world.ground); around.moved(); } }, { around });
}

start().catch((e) => {
  console.error(e);
  status(`Could not start: ${e.message}`);
  window.__error = e.message;
});
