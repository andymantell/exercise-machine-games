// The islands, the sea, the ships and the tools, for any page that shows them: the rowing (../main.js) and the explorer (../explore/main.js).
// It makes the renderer, asks each part of the world for its piece, and runs the frame. What a page adds it gives to run() and tools(). It knows of no race.
// How the parts fit together, and which folder is whose: docs/conventions.md.
import * as THREE from 'three';
import { makeEnv } from './env.js';
import { problemBox } from './problem.js';
import { offerReload, outOfDate } from './newer.js';
import { Detail } from './detail.js';
import { createSea, liveConditions, smoothEdges } from '../sea/index.js';
import { setLive } from '../sea/choice.js';
import { createGeography } from '../scilly/index.js';
import { createScenery } from '../scenery/index.js';
import { createSound } from '../sound/index.js';
import { setWorld } from '../boats/load.js';
import { createScillonian } from '../boats/scillonians/traffic.js';
import { SCILLONIANS } from '../boats/scillonians/index.js';
import { createLyonesse } from '../boats/lyonesse/launch.js';
import { createAmbulance } from '../boats/ambulance/launch.js';
import { createAircraft } from '../air/index.js';
import { createComings } from '../boats/comings/index.js';
import { Fly } from '../debug/fly.js';
import { Meter, createBench } from '../debug/bench.js';
import { Comments } from '../debug/comment.js';
import { Picker } from '../debug/pick.js';
import { Review } from '../debug/review.js';

export const TODAY = new Date().getFullYear();
const STEP = 1 / 120; // s, the boats' physics step
const $ = (s) => document.querySelector(s);

// Words across the screen for a moment. tone: info, good, low or high.
let calloutTimer = 0;
export function callout(text, tone = 'info') {
  const el = $('#callout'); el.textContent = text; el.className = `on ${tone}`;
  clearTimeout(calloutTimer); calloutTimer = setTimeout(() => { el.className = ''; }, 3500);
}

// The Scillonian that the address asks for, or null. It is taken out of q, as a menu has it from then on and may change it; the ship's other words are for traffic.js.
export function takeShip(q) {
  const id = q.get('ship'); if (![{ id: 'today' }, ...SCILLONIANS].some((b) => b.id === id)) return null;
  q.delete('ship'); return id;
}

// q: the switches. status(text): how the loading is going. say(text, tone): words across the screen.
// conditions({ live }): what weather, day and tide to begin with, asked for once the islands stand. live is a promise of the weather on Scilly now, or null where nobody wants it.
export async function createWorld(q, { status, say = callout, conditions }) {
  // The weather on Scilly now, asked for at once so that it is here by the time the islands are.
  const live = q.has('go') && q.get('sea') !== 'live' ? null : liveConditions().catch((e) => { console.warn('no live weather:', e.message); return null; }).then((c) => { setLive(c); return c; });
  const renderer = new THREE.WebGLRenderer({ antialias: !smoothEdges(q), powerPreference: 'high-performance', preserveDrawingBuffer: q.has('shot') });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, +(q.get('dpr') ?? 1.75)));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  $('#view').appendChild(renderer.domElement);
  const { gpuName } = problemBox(renderer);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.3, 40000);
  window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  });
  const env = makeEnv(scene);
  const detail = new Detail(+q.get('detail') || (q.has('shot') ? 1 : 0)); // how finely this machine can draw the islands
  // raceYear, the year a menu picks, is for the gigs and the launches alone (Andy, 2026-12-29). The islands, the ships and all else go by `year`, which is today's; ?islands=1960 is for looking back.
  const ctx = { renderer, scene, camera, env, detail, year: +(q.get('islands') ?? TODAY), raceYear: +(q.get('year') ?? TODAY), lifeboats: q.get('lifeboats') ?? 'all', query: q,
    season: q.get('season') ?? (q.has('shot') && !q.has('date') ? 'drawn' : null), // ?season=drawn: the plants as modelled, in June and July; ?season=2026-05-10: as on that day, whatever day the sea has. Stills that name no day have them as drawn

    still: q.has('shot') ? globalThis.__still ?? null : null }; // the picture a tool is going to take, if it says so before the page runs: { at: [x, y, z], fov, height (its pixels), wait: nothing is drawn while this is true }
  setWorld(ctx);
  const sound = ctx.sound = createSound(ctx); // before the rest is made, so that any of it may keep hold of it

  status('Charting the islands…');
  const geography = await createGeography(ctx);
  scene.add(geography.group);
  status('Building the quays…');
  const scenery = await createScenery(ctx, geography);
  scene.add(scenery.group, scenery.kayakers.group, scenery.birds.group, scenery.animals.group);
  const first = await conditions({ live });
  status('Waiting on the tide…');
  const sea = await createSea({ ...ctx, bathymetry: geography.heightAt, depth: geography.depthTexture, conditions: first });

  const scillonian = createScillonian(ctx, sea);
  scene.add(scillonian.group);
  const lyonesse = createLyonesse(ctx, sea);
  scene.add(lyonesse.group);
  const ambulance = createAmbulance(ctx, sea);
  scene.add(ambulance.all);
  const aircraft = createAircraft(ctx, sea); // they go by the sea's day, hour and wind, of themselves
  scene.add(aircraft.group);
  const comings = createComings(ctx, sea, { harbour: scenery.moored, heightAt: geography.heightAt }); // yachts and a fishing boat
  scene.add(comings.group);
  // They are put where they are at an hour. sea: conditions. which: a Scillonian's id or 'today'. racing: they keep out of a race's way.
  const ships = async ({ sea: { date, time, tide: { level } }, which, racing = false }) => {
    await scillonian.begin({ year: ctx.year, date, time, racing, which });
    await lyonesse.begin({ year: ctx.year, date, time, level });
    await ambulance.begin({ year: ctx.year, level, racing, free: lyonesse.idle });
    await comings.begin({ year: ctx.year, racing });
  };

  sound.begin({ sea, geography, scenery, hulls: () => [['lyonesse', 'launch', lyonesse.hull, lyonesse.group], ['ambulance', 'launch', ambulance.hull, ambulance.group], ['ship', 'ship', scillonian.ship, scillonian.group]].filter((h) => h[3].visible).concat(page.afloat().launches.map((h, i) => [`launch ${i}`, 'launch', h])) });

  let page = null, comments = null, review = null, shooting = false, time = 0, owed = 0;
  const still = () => !!comments?.busy || shooting; // all stands still for a comment, or a photograph
  const ground = (x, z) => Math.max(geography.heightAt(x, z), sea.height(x, z, time)), surface = (x, z) => sea.height(x, z, time);
  // For the lifeboat (../scenery/lifeboat.js).
  ctx.traffic = () => { const a = page?.afloat(); return a && { race: a.race, following: a.following, launches: [...a.launches, ...(lyonesse.group.visible ? [lyonesse.hull] : []), ...(ambulance.all.visible ? [ambulance.hull] : []), ...comings.hulls], ship: scillonian.ship }; };

  // Tools for looking closely: F flies (the rowing's own key, as the explorer always does), C comments, R goes back over the comments (docs/debug-tools.md).
  const fly = new Fly(camera, renderer.domElement, () => !still());
  const timed = q.has('fps') || q.has('bench'), meter = new Meter(renderer, { keep: timed, note: (...a) => detail.note(...a) });
  const bench = timed ? createBench({ renderer, meter, detail, gpuName, camera, tour: q.has('bench'), sea: () => sea.conditions.name, build: __BUILD__, look: (place) => fly.begin(place) }) : null;

  const clock = new THREE.Clock(), fixedDt = +(q.get('dt') ?? 0); // tools step every frame by a set time
  function frame() {
    if (still()) { requestAnimationFrame(frame); return; }
    meter.begin();
    const dt = fixedDt || Math.min(clock.getDelta(), 1 / 15);
    page.before?.(dt);
    for (owed += dt; owed >= STEP; owed -= STEP) { time += STEP; page.tick?.(STEP, time); }
    env.uniforms.uTime.value = time;
    env.wind.update(dt, sea.conditions?.wind);
    page.after(dt); meter.mark('boats and crews');
    review.update();
    const { race, launches } = page.afloat(), hulls = [...race.boats.map((b) => b.hull), ...launches], underWay = scillonian.ship.speed > 0.3 ? [scillonian.ship] : [];
    aircraft.update(dt, time);
    const plane = page.hull ? null : aircraft.shade(camera.position), shaded = scenery.animals.shade(camera, scenery.kayakers.shade(camera, page.hull?.position ?? camera.position)); if (plane) env.follow(plane.at, plane.half); else env.follow(shaded);
    geography.update(camera, dt, sea, time);
    scenery.update(camera, dt, sea, time); meter.mark('islands');
    scillonian.update(dt, time, page.hull ?? null);
    lyonesse.update(dt, time, [...hulls, ...underWay, ...comings.hulls, ...(ambulance.out ? [ambulance.hull] : [])]);
    ambulance.update(dt, time, [...hulls, ...underWay, ...comings.hulls, ...(lyonesse.group.visible && Math.abs(lyonesse.hull.speed) > 0.3 ? [lyonesse.hull] : [])], camera.position);
    comings.update(dt, time, camera, [...hulls, ...underWay, ...(lyonesse.group.visible ? [lyonesse.hull] : []), ...(ambulance.out ? [ambulance.hull] : [])]);
    sea.update(dt, time, camera); meter.mark('ship and sea');
    sound.update(dt, camera, time); meter.mark('sound');
    page.panel?.(); meter.mark('panel');
    if (!ctx.still?.wait) sea.render(scene, camera); meter.mark('drawing');
    meter.end(); bench?.end();
    if (!q.has('shot')) requestAnimationFrame(frame);
  }

  // The comments, the photo button and the keys. named(): [thing, name] for what the page has put in the scene. about() and standing(): what to put down with a comment, and the
  // switches that bring this view back. go(place) puts the eye somewhere and says whether back() is wanted afterwards. key(event): the page's own keys.
  // reload(): what to offer when a newer build is out, { words, button, to }.
  function tools({ named = () => [], about, standing, go, back = () => {}, key = () => {}, reload }) {
    const picker = new Picker({ camera, scene, sea, geography, scenery, year: () => ctx.year, named: () => [
      ...named(), [scillonian.group, scillonian.ship.boat?.name ?? 'the Scillonian'], [lyonesse.group, 'Lyonesse Lady'], [ambulance.group, 'Star of Life'], ...comings.group.children.map((o) => [o, o.name || 'a buoy on a string of pots']), ...aircraft.named(), [scenery.kayakers.group, 'a kayaker'], [scenery.birds.group, 'a bird'],
      ...geography.group.children.map((o) => [o, o.name === 'land' ? 'the ground' : 'marks']),
      ...scenery.group.children.map((o) => [o, { plants: 'a tree or hedge', rocks: 'a rock' }[o.name] ?? o.name]),
    ] });
    comments = new Comments({ canvas: renderer.domElement, camera, draw: () => sea.render(scene, camera), picker, time: () => time,
      about: () => ({ stand: `${standing()}`, seconds: Math.round(time), tide: sea.conditions.tide, ...about() }) });
    review = new Review({ comments, camera, stand: standing, go, back });
    // The photo button (../photo): for machines with a mouse and WebGPU, so a phone never sees it, and nothing of it loads until it is pressed.
    const button = $('#btn-photo');
    const photo = async () => {
      if (still()) return;
      shooting = true;
      try { await (await import('../photo/index.js')).photograph({ ctx, sea, scenery, geography }, { scale: +(q.get('photoscale') ?? 1), samples: +(q.get('samples') ?? 1500) }); }
      catch (e) {
        console.error(e);
        if (!await outOfDate(import.meta.url)) say('The photo button could not load. Is the internet there?', 'info');
        else { const { words, button: press, to = null } = reload(); offerReload(words, press, to); }
      }
      finally { shooting = false; clock.getDelta(); }
    };
    button.hidden = !(navigator.gpu && matchMedia('(pointer: fine)').matches);
    button.addEventListener('click', (e) => { e.currentTarget.blur(); photo(); });
    window.addEventListener('keydown', (e) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || comments.busy || e.target.matches?.('textarea, select, input:not([type=range], [type=checkbox])')) return;
      key(e);
      if (e.code === 'KeyC') { e.stopImmediatePropagation(); comments.open(); }
      if (e.code === 'KeyR') review.toggle();
      if (e.code === 'KeyP' && !button.hidden) photo();
      if (e.code === 'KeyL') { const on = sea.solve(); say(on === null ? 'This machine cannot solve the water' : on ? 'Live water round you' : 'Live water off', 'info'); }
    });
  }

  // Begins the frames. page: afloat(), { race: { boats, course, state, time }, following, launches }; after(dt), which moves the eye, once the clock has gone on; and if it likes
  // before(dt), tick(step, time) for each step of the boats' physics, panel() for what is written on the screen, and hull, the boat that the eye goes with.
  // own: what else window.__game has, for the tools that drive the page.
  function run(its, own = {}) {
    page = its;
    window.__game = Object.defineProperties({ fly, comments, review, ctx, geography, scenery, sea, scillonian, lyonesse, ambulance, comings, aircraft, frame, get time() { return time; } }, Object.getOwnPropertyDescriptors(own));
    frame();
    window.__ready = true;
  }

  return { ctx, renderer, scene, camera, geography, scenery, sea, scillonian, lyonesse, ambulance, comings, aircraft, ships, fly, still, ground, surface, tools, run, get time() { return time; } };
}
