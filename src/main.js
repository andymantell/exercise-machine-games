// The app: makes the renderer, asks each part of the world for its piece, and runs the frame.
// How the parts fit together, and which folder is whose: docs/conventions.md.
import * as THREE from 'three';
import { makeEnv } from './app/env.js';
import { Cameras, VIEWS } from './app/cameras.js';
import { bearingOf } from './app/grid.js';
import { problemBox } from './app/problem.js';
import { keepAddress } from './app/address.js';
import { CONDITIONS, createSea, createHull, liveConditions, seaWord, smoothEdges } from './sea/index.js';
import { createGeography } from './scilly/index.js';
import { createScenery } from './scenery/index.js';
import { loadBoat, setWorld } from './boats/load.js';
import { createScillonian } from './boats/scillonians/traffic.js';
import { SCILLONIANS } from './boats/scillonians/index.js';
import { createLyonesse } from './boats/lyonesse/launch.js';
import { createAmbulance } from './boats/ambulance/launch.js';
import { Course, TRAINING } from './race/courses.js';
import { PacedCrew, fieldWatts, matchUp, seeded } from './race/field.js';
import { dayWords, raceDay } from './race/when.js';
import { Race } from './race/race.js';
import { Crews, GigRig, kitFor } from './race/crew.js';
import { Marks } from './race/marks.js';
import { createSpectators } from './race/spectators.js';
import { hullColour, ordinal, raceMenu, raceStrip, resolve, resultHtml, seaOf, setLive } from './race/ui.js';
import { ConnectPanel, driveMachine } from './trainers/index.js';
import { Machine, bindControls } from './game/machine.js';
import { WaterSound } from './game/sound.js';
import { Workout } from './workout/engine.js';
import { SESSIONS, planOf } from './workout/sessions.js';
import { sessionMenu, sessionPanel, summaryHtml, fmtTime } from './workout/ui.js';
import { MachineLog } from './workout/machine-log.js';
import { Coach } from './workout/coach.js';
import { Fly, where } from './debug/fly.js';
import { Around } from './around/index.js';
import { Histories } from './history/index.js';
import { offerReload, outOfDate } from './app/newer.js';
import { Detail } from './app/detail.js';
import { Meter, createBench } from './debug/bench.js';
import { Comments } from './debug/comment.js';
import { Picker } from './debug/pick.js';
import { Review } from './debug/review.js';
import { loadRiders, saveRiders, cleanRider, learnedSteady } from './workout/riders.js';

// Switches come from ?a=b or #a=b (some hosts keep only the hash).
const q = new URLSearchParams(location.search);
for (const [k, v] of new URLSearchParams(location.hash.slice(1))) if (!q.has(k)) q.set(k, v);
const $ = (s) => document.querySelector(s);
const status = (t) => { $('#load-status').textContent = t; };
const tick = () => new Promise((r) => setTimeout(r, 0));
const STEP = 1 / 120; // s, the boats' physics step

async function start() {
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
  // raceYear, the menu's year, is for the gigs and the launches alone (Andy, 2026-12-29). The islands, the ships and all else go by `year`, which is today's; ?islands=1960 is for looking back.
  const TODAY = new Date().getFullYear(), ctx = { renderer, scene, camera, env, detail, year: +(q.get('islands') ?? TODAY), raceYear: +(q.get('year') ?? TODAY), lifeboats: q.get('lifeboats') ?? 'all', query: q };
  setWorld(ctx);

  status('Charting the islands…');
  const geography = await createGeography(ctx);
  scene.add(geography.group);
  status('Building the quays…');
  const scenery = await createScenery(ctx, geography);
  scene.add(scenery.group, scenery.kayakers.group);
  // The row to be ready for: the one asked for in the address, or the one last picked on the menu.
  // ?go is for tools: straight on to the water, with a test rider and a plain sea unless told otherwise.
  const has = (...k) => k.some((n) => q.has(n)), ship = [{ id: 'today' }, ...SCILLONIANS].some((b) => b.id === q.get('ship')); // the ship's other words are for traffic.js
  const given = Object.fromEntries(['race', 'year', 'gig', 'level', 'others', 'true', 'sea', 'tide', 'date', 'time', 'lifeboats', ...(ship ? ['ship'] : [])].filter((k) => q.has(k)).map((k) => [k, q.get(k)]));
  if (q.has('go')) { given.sea ??= 'light'; given.tide ??= has('shot', 'date', 'time') ? 'day' : 'now'; } // stills keep one tide
  if (ship) q.delete('ship'); // the menu has it now, and may change it
  const races = raceMenu($('#race-menu'), q.has('go') || Object.keys(given).length ? given : null);
  if (live && (q.has('go') || races.sea() === 'live')) { status('Asking the Met Office about the sea…'); await Promise.race([live, new Promise((r) => setTimeout(r, 6000))]); }
  live?.then(() => races.draw());
  const first = races.choice();
  status('Waiting on the tide…');
  const sea = await createSea({ ...ctx, bathymetry: geography.heightAt, depth: geography.depthTexture, conditions: first.sea });

  const scillonian = createScillonian(ctx, sea);
  scene.add(scillonian.group);
  const lyonesse = createLyonesse(ctx, sea);
  scene.add(lyonesse.group);
  const ambulance = createAmbulance(ctx, sea);
  scene.add(ambulance.all);

  const machine = new Machine();
  if (q.has('auto')) machine.auto = true;
  if (q.has('spm')) machine.autoRate = +q.get('spm');
  if (q.has('watts')) machine.autoWatts = +q.get('watts');
  const controls = bindControls(machine, document.body);
  controls.camera = +(q.get('cam') ?? 0);
  const cameras = new Cameras(camera);
  const sound = new WaterSound();
  // Everything afloat for this row: { race, boats, crews, marks, spectators }. launch() makes it.
  let fleet = null, year = ctx.raceYear, raced = false;

  // A real machine over Bluetooth: each stroke it reports drives the crew, with its power.
  const machineLog = new MachineLog();
  const panel = new ConnectPanel({ onTrainer: (t) => {
    driveMachine(t, machine);
    machineLog.use(t);
    t.on('sample', (s) => machineLog.sample(s));
  } });
  for (const id of ['#btn-connect', '#intro-connect']) $(id).addEventListener('click', () => panel.open());

  // The session, and the cox's calls: a line on screen, spoken where the browser can and the rower wants it.
  const riders = loadRiders();
  const menu = sessionMenu($('#session-menu'), riders, saveRiders, (ok) => { $('#start').disabled = !ok; }, q.has('session') ? { session: q.get('session'), warmup: !q.has('nowarm') } : null);
  for (const b of document.querySelectorAll('#mode button')) b.addEventListener('click', () => {
    $('#intro').classList.toggle('racing', b.dataset.mode === 'race');
    for (const o of document.querySelectorAll('#mode button')) o.setAttribute('aria-pressed', o === b);
  });
  if (q.get('mode') === 'train') $('#mode [data-mode=train]').click();

  let running = false, finished = false, rowed = 0;
  let workout = null, session = null, rider = null, coach = null, strip = null, voice = true, calloutTimer = 0, lastDrive = machine.driveStart;
  const say = (text, tone = 'info') => {
    const el = $('#callout');
    el.textContent = text; el.className = `on ${tone}`;
    clearTimeout(calloutTimer);
    calloutTimer = setTimeout(() => { el.className = ''; }, 3500);
    if (voice && globalThis.speechSynthesis) {
      speechSynthesis.cancel();
      speechSynthesis.speak(Object.assign(new SpeechSynthesisUtterance(text), { rate: 1.05 }));
    }
  };
  const sessionUi = sessionPanel($('#session'), () => workout?.skip());

  ctx.traffic = () => fleet && { race: fleet.race, following: fleet.spectators?.boats.map((b) => b.boat.id) ?? [], launches: [...(fleet.spectators?.boats.map((b) => b.hull) ?? []), ...(lyonesse.group.visible ? [lyonesse.hull] : []), ...(ambulance.all.visible ? [ambulance.hull] : [])], ship: scillonian.ship }; // for the lifeboat (scenery/lifeboat.js)
  // Put gigs on the water. pick: from raceMenu, or the same shape with a course of our own.
  const launch = async (pick, entries) => {
    year = ctx.raceYear = pick.year; ctx.lifeboats = pick.lifeboats;
    if (JSON.stringify(pick.sea) !== JSON.stringify(sea.conditions)) await sea.setConditions(pick.sea);
    const course = new Course(pick.course); ctx.course = pick.level ? course : null; // the kayakers keep out of a race's way
    await scillonian.begin({ year: ctx.year, date: pick.sea.date, time: pick.sea.time, racing: !!pick.level, which: pick.ship });
    await lyonesse.begin({ year: ctx.year, date: pick.sea.date, time: pick.sea.time, level: pick.sea.tide.level });
    await ambulance.begin({ year: ctx.year, level: pick.sea.tide.level, racing: !!pick.level, free: lyonesse.idle });
    await Promise.all(entries.map(async (e) => {
      e.model = await loadBoat(e.boat, year);
      e.hull = createHull({ ...e.boat.dims, mass: e.boat.mass ?? 950 }); // kg with her crew; estimated unless she has her own
    }));
    const race = new Race({ course, sea, entries });
    for (const b of race.boats) {
      b.rig = new GigRig(b.model);
      scene.add(b.model); sea.addWake(b.hull);
    }
    const crews = new Crews(race.boats.map((b) => ({ rig: b.rig, kit: kitFor(b.boat, year, hullColour(b.boat, year)) })));
    scene.add(crews.group);
    const marks = pick.level ? new Marks(course, entries.length) : null;
    if (marks) scene.add(marks.group);
    const spectators = pick.level && q.get('launches') !== '0'
      ? await createSpectators({ year, today: ctx.year, lifeboats: ctx.lifeboats, course, gigs: race.boats, createHull, seed: pick.seed, level: pick.sea.tide.level, heightAt: geography.heightAt }) : null;
    for (const b of spectators?.boats ?? []) { scene.add(b.model); sea.addWake(b.hull); }
    // The gig that lay behind the menu goes home.
    if (fleet) {
      for (const b of fleet.race.boats) { scene.remove(b.model); sea.removeWake(b.hull); }
      scene.remove(fleet.crews.group);
    }
    fleet = { race, crews, marks, spectators, player: race.player };
  };

  const beginRace = async (pick, who) => {
    rider = who.rider; voice = who.voice; raced = true;
    session = SESSIONS.find((x) => x.id === 'just-row');
    pick.seed = +(q.get('seed') ?? Math.floor(Math.random() * 1e6));
    const m = matchUp(rider, pick.level, pick.trueWatts);
    machine.handicap = m.handicap;
    const rest = pick.fleet.filter((b) => b !== pick.gig), rnd = seeded(pick.seed);
    const drawn = rest.length ? rest.map((b) => [rnd(), b]).sort((a, b) => a[0] - b[0]).map(([, b]) => b).slice(0, pick.others)
      : Array.from({ length: pick.others }, (_, i) => ({ ...pick.gig, id: `${pick.gig.id}-${i + 2}`, name: `${pick.gig.name} ${i + 2}` })); // only until the real gigs are in
    const watts = fieldWatts(drawn.length, m.field, pick.seed);
    const entries = drawn.map((boat, i) => ({ boat, machine: new PacedCrew(watts[i], pick.seed + i * 17 + 1) }));
    entries.splice(Math.floor(rnd() * (entries.length + 1)), 0, { boat: pick.gig, machine, player: true });
    await launch(pick, entries);
    workout = new Workout([{ kind: 'free', effort: null, label: pick.course.name }], { steadyWatts: rider.steadyWatts });
    document.body.classList.add('in-race');
    strip = raceStrip($('#race')); $('#race').hidden = false;
    fleet.pick = pick;
    fleet.race.start();
  };
  // straight: from the address, which says what sea and what day. The menu has them for a race only.
  const beginSession = async (c, straight = false) => {
    session = c.session; rider = c.rider; voice = c.voice !== false;
    workout = new Workout(planOf(session, { warmup: c.warmup }), { steadyWatts: rider.steadyWatts, intensity: rider.intensity });
    coach = new Coach(say, { young: c.young });
    const picked = races.choice(), r = straight ? picked : resolve({ ...picked, course: 'nut-rock', gig: picked.gig.id, sea: 'light' });
    await launch({ ...r, course: TRAINING, level: null }, [{ boat: r.gig, machine, player: true }]);
    fleet.race.state = 'racing'; // no start to wait for
  };
  const go = async (f) => {
    status('Rowing out…');
    $('#loading').hidden = false; $('#intro').hidden = true;
    await tick();
    await f();
    $('#loading').hidden = true; $('#btn-end').hidden = false;
    running = true;
  };
  const finish = () => {
    if (finished) return;
    finished = true;
    workout.finish();
    const extra = [], learnt = !raced && learnedSteady(rider, workout, session);
    if (learnt) {
      extra.push(`${rider.name}'s steady watts went up from ${learnt.from} to ${learnt.to}: you held more than your steady for ten minutes.`);
      const r = riders.list.find((x) => x.id === rider.id);
      if (r) { r.steadyWatts = learnt.to; saveRiders(riders); }
    }
    const { race, player, pick } = fleet, home = raced && player.finish !== null;
    if (raced) $('#finish-title').textContent = home ? `${ordinal(race.order().indexOf(player) + 1)} in ${player.boat.name}` : 'Race given up';
    const title = raced ? `${pick.course.name}, ${pick.course.from} to ${pick.course.to}, ${pick.sea.measured ? '' : `${pick.sea.name.toLowerCase()}, `}${pick.tide === 'day' || pick.sea.measured ? `${dayWords(pick.sea)}, ` : ''}the gigs of ${year}. Tide: ${pick.sea.tideText.replace(/^At St Mary's now: /, '')}` : `${session.name}, ${(rowed / 1000).toFixed(2)} km over the ground.`;
    $('#summary').innerHTML = (home ? resultHtml(race, year) : '') + summaryHtml(workout, title, machineLog.describe(), extra);
    $('#finish').hidden = false;
    $('#session').hidden = true; $('#race').hidden = true;
  };
  $('#start').addEventListener('click', () => {
    sound.start();
    const who = menu.choice();
    go(() => ($('#intro').classList.contains('racing') ? beginRace(races.choice(), who) : beginSession(who)));
  });
  $('#btn-end').addEventListener('click', () => { if (running) finish(); });
  $('#again').addEventListener('click', () => address.leave(atMenu()));
  if (q.has('go') && !q.has('around')) {
    const age = +(q.get('age') ?? 0);
    const who = { rider: cleanRider({ name: 'Test', age, steadyWatts: q.get('steady') ?? 150, intensity: q.get('int') ?? 100 }), voice: false, young: age > 0 && age < 14 };
    if (q.has('race')) await go(() => beginRace(races.choice(), who));
    else await go(() => beginSession({ ...who, session: SESSIONS.find((x) => x.id === q.get('session')) ?? SESSIONS[0], warmup: !q.has('nowarm') }, true));
  } else if (q.has('row') && !q.has('around')) { // a row that an address was copied from, by whoever rows here
    await go(() => (q.get('row') === 'race' ? beginRace(races.choice(), menu.choice()) : beginSession(menu.choice(), true)));
  } else {
    // Behind the menu: the gig last picked, lying off the start.
    const p = races.choice();
    await launch({ ...p, level: null }, [{ boat: p.gig, machine, player: true }]);
    $('#intro').hidden = q.has('around');
    $('#loading').hidden = true;
  }

  const clock = new THREE.Clock(), tip = new THREE.Vector3(), vel = new THREE.Vector3();
  const ground = (x, z) => Math.max(geography.heightAt(x, z), sea.height(x, z, time));
  const surface = (x, z) => sea.height(x, z, time);
  const fixedDt = +(q.get('dt') ?? 0); // tools step every frame by a set time
  let time = 0, owed = 0, since = 0, place = 0, placeSaid = 0;
  const splashes = (b, was) => {
    // The catch: six blades go in together. Only near the camera, where it can be seen.
    if (!b.rig.driving || was || b.hull.position.distanceToSquared(camera.position) > 150 * 150) return;
    for (let n = 1; n <= 6; n++) {
      const o = b.rig.oars[n];
      if (!o) continue;
      b.rig.along(n, o.tip - 0.3, tip).applyMatrix4(b.model.matrixWorld);
      vel.set(0, 0, -2.5).applyQuaternion(b.hull.quaternion).add(b.hull.velocity);
      sea.splash({ x: tip.x, z: tip.z, vx: vel.x, vz: vel.z, strength: Math.min(1, b.machine.effort / 300) });
    }
  };
  function frame() {
    if (comments.busy || shooting) { requestAnimationFrame(frame); return; } // all stands still for a comment, or a photograph
    meter.begin();
    const dt = fixedDt || Math.min(clock.getDelta(), 1 / 15);
    controls.update();
    const { race, crews, marks, spectators, player } = fleet, { hull } = player;
    const live = running && !finished;
    if (running) race.update(dt);
    for (const e of race.take()) {
      if (e.type === 'line' || e.type === 'set' || e.type === 'mark' || e.type === 'clash') say(e.text, 'info');
      if (e.type === 'go') say(e.text, 'good');
      if (e.type === 'home') { say('Easy all! Well rowed.', 'good'); since = 0.001; }
    }
    if (since > 0 && raced && (since += dt) > 5) { since = 0; finish(); }
    machine.update(dt);
    if (live && race.state === 'racing') {
      if (machine.driveStart !== lastDrive) { lastDrive = machine.driveStart; workout.stroke(); }
      const watts = machine.phase.rowing ? machine.power : 0;
      workout.update(dt, watts);
      if (coach) { coach.update(dt, workout, watts); sessionUi.update(workout, watts, machineLog.now()); }
      if (raced) {
        const now = race.order().indexOf(player) + 1;
        if (now !== place && race.time > 20 && race.time - placeSaid > 12) { if (place && now < place) say(now === 1 ? 'You’re in front!' : `Up to ${ordinal(now)}!`, 'good'); place = now; placeSaid = race.time; }
      }
      if (workout.done) finish();
    }
    for (owed += dt; owed >= STEP; owed -= STEP) {
      time += STEP;
      const { x, z } = hull.position;
      race.step(STEP, time, running ? controls.steer : 0);
      if (live && race.state === 'racing') rowed += Math.hypot(hull.position.x - x, hull.position.z - z);
      spectators?.step(STEP, sea, time, race.state === 'ready' || race.state === 'lining up' ? 0 : player.crew.speed);
    }
    env.uniforms.uTime.value = time;
    for (const b of race.boats) {
      b.model.position.copy(b.hull.position); b.model.quaternion.copy(b.hull.quaternion);
      const was = b.rig.driving, moving = race.state === 'racing' || race.state === 'done';
      b.model.updateMatrixWorld();
      const near = b.hull.position.distanceToSquared(camera.position) < 200 * 200; // further off the blades cannot be told apart
      b.rig.pose(moving ? b.machine.phase : { phase: 0, rowing: false }, b.crew.rudder, near ? surface : null, dt);
      b.model.updateMatrixWorld();
      splashes(b, was);
    }
    for (const b of spectators?.boats ?? []) { b.model.position.copy(b.hull.position); b.model.quaternion.copy(b.hull.quaternion); }
    const view = VIEWS[controls.camera % VIEWS.length];
    marks?.update(sea, time);
    around.update(dt);
    if (fly.on) fly.update(dt, ground); else cameras.update(dt, controls.camera, hull, player.model, ground);
    if (around.on) around.histories.update(); // after the camera has moved, or their signs would trail behind
    crews.update(fly.on || view.who === undefined ? null : { gig: race.boats.indexOf(player), who: view.who }, q.has('shot') ? null : camera); // after the camera has moved. Tools may move it again, so they get every crew
    meter.mark('boats and crews');
    review.update();
    env.follow(scenery.kayakers.shade(camera, around.on ? camera.position : hull.position));
    geography.update(camera, dt, sea, time);
    scenery.update(camera, dt, sea, time); meter.mark('islands');
    scillonian.update(dt, time, around.on ? null : hull);
    lyonesse.update(dt, time, [...race.boats.map((b) => b.hull), ...(spectators?.boats ?? []).map((b) => b.hull), ...(scillonian.ship.speed > 0.3 ? [scillonian.ship] : []), ...(ambulance.out ? [ambulance.hull] : [])]);
    ambulance.update(dt, time, [...race.boats.map((b) => b.hull), ...(spectators?.boats ?? []).map((b) => b.hull), ...(scillonian.ship.speed > 0.3 ? [scillonian.ship] : []), ...(lyonesse.group.visible && Math.abs(lyonesse.hull.speed) > 0.3 ? [lyonesse.hull] : [])], camera.position);
    sea.update(dt, time, camera); meter.mark('ship and sea');
    sound.set(0, Math.abs(player.crew.speed));

    $('#hud-time').textContent = fmtTime(raced ? player.finish ?? race.time : workout?.time ?? 0);
    $('#hud-knots').textContent = (Math.hypot(hull.velocity.x, hull.velocity.z) * 1.94384).toFixed(1);
    $('#hud-spm').textContent = machine.strokeRate || '–';
    $('#hud-watts').textContent = machine.phase.rowing ? Math.round(machine.power) : '–';
    $('#hud-course').textContent = `${String(Math.round(bearingOf(hull.heading)) % 360).padStart(3, '0')}°`;
    $('#btn-auto').classList.toggle('on', machine.auto);
    $('#btn-cam').textContent = view.name;
    if (strip && !finished) strip(race, year); // none until the crews are on the water

    meter.mark('panel');
    sea.render(scene, camera); meter.mark('drawing');
    meter.end(); bench?.end();
    if (!q.has('shot')) requestAnimationFrame(frame);
  }
  // Tools for looking closely: F flies, C comments, R goes back over the comments (docs/debug-tools.md).
  const fly = new Fly(camera, renderer.domElement, () => !comments.busy && !shooting);
  const timed = q.has('fps') || q.has('bench'), meter = new Meter(renderer, { keep: timed, note: (...a) => detail.note(...a) });
  const bench = timed ? createBench({ renderer, meter, detail, gpuName, camera, tour: q.has('bench'), sea: () => sea.conditions.name, build: __BUILD__, look: (place) => fly.begin(place) }) : null;
  // Just flying: the gig that lay behind the menu is put away with her crew, and nothing races, until the start screen is wanted again.
  let moored = null;
  const day = () => { const { ship, sea: { date, time } } = moored.pick; return { year: ctx.year, date, time, which: ship }; };
  let berthed = true, moving = Promise.resolve(); // the Scillonian and Lyonesse Lady at St Mary's quay
  const around = new Around({ fly,
    enter() {
      moored = { fleet, pick: races.choice() }; $('#intro').hidden = true;
      for (const b of fleet.race.boats) { scene.remove(b.model); sea.removeWake(b.hull); } scene.remove(fleet.crews.group);
      fleet = { player: fleet.player, marks: null, spectators: null, crews: { group: fleet.crews.group, update() {} }, race: { boats: [], course: fleet.race.course, state: 'ready', time: 0, take: () => [], step() {}, update() {} } };
      return { id: races.sea(), conditions: moored.pick.sea };
    },
    leave() {
      fleet = moored.fleet; for (const b of fleet.race.boats) { scene.add(b.model); sea.addWake(b.hull); } scene.add(fleet.crews.group);
      cameras.last = null; $('#intro').hidden = false;
    },
    histories: (slots) => new Histories({ ...slots, camera, heightAt: (x, z) => geography.heightAt(x, z), go: (place) => fly.begin(place) }),
    weathers: () => [{ id: 'live', name: 'Live now' }, ...Object.entries(CONDITIONS).map(([id, c]) => ({ id, name: c.name }))],
    world: { sea,
      // One after another, as a ship still loading would otherwise turn up after she had been sent away.
      ships: (on) => { if (on !== berthed) { berthed = on; moving = moving.then(() => { const d = on ? day() : { year: 0 }; return Promise.all([scillonian.begin({ ...d, racing: false }), lyonesse.begin({ ...d, level: on ? sea.conditions.tide.level : 0 })]); }).catch((e) => console.error('the ships:', e)); } },
      find: (id) => raceDay(seaOf(id), { year: TODAY, water: false }),
    },
  });
  $('#just-fly').addEventListener('click', () => around.begin());
  const picker = new Picker({ camera, scene, sea, geography, scenery, year: () => ctx.year, named: () => [
    ...fleet.race.boats.map((b) => [b.model, b.boat.name]), ...(fleet.spectators?.boats ?? []).map((b) => [b.model, b.boat.name]),
    [fleet.crews.group, 'a crew'], ...(fleet.marks ? [[fleet.marks.group, 'a race mark']] : []), [scillonian.group, scillonian.ship.boat?.name ?? 'the Scillonian'], [lyonesse.group, 'Lyonesse Lady'], [ambulance.group, 'Star of Life'], [scenery.kayakers.group, 'a kayaker'],
    ...geography.group.children.map((o) => [o, o.name === 'land' ? 'the ground' : 'marks']),
    ...scenery.group.children.map((o) => [o, { plants: 'a tree or hedge', rocks: 'a rock' }[o.name] ?? o.name]),
  ] });
  // The switches that bring the game back as it is now.
  const standing = () => {
    const p = fleet.pick ?? races.choice(), c = sea.conditions, seaId = Object.keys(CONDITIONS).find((k) => CONDITIONS[k].name === c.name) ?? seaWord(c);
    // A tide taken from the clock cannot be had again, so the nearest of the held ones stands in for it.
    const tide = p.tide === 'now' ? (c.tide.level < -1.2 ? 'low' : c.tide.level > 1.2 ? 'high' : 'mid') : p.tide;
    return new URLSearchParams({ ...(fleet.pick ? { race: p.course.id, level: p.level.id, others: p.others, seed: p.seed } : {}), ...((p.ship ?? 'today') === 'today' ? {} : { ship: p.ship }), gig: fleet.player.boat.id, year, sea: seaId, tide, ...(tide === 'day' ? { date: c.date, time: c.time } : {}), ...around.stand(), fly: where(camera).join() });
  };
  const comments = new Comments({ canvas: renderer.domElement, camera, draw: () => sea.render(scene, camera), picker, time: () => time, about: () => {
    const p = fleet.pick, c = sea.conditions;
    return { scene: `${p ? p.course.name : running ? 'Training' : around.on ? `Flying around${around.scene ? `, ${around.scene.name.toLowerCase()}` : ''}` : 'Menu'}, ${year}, ${c.name}, tide ${c.tide.level.toFixed(1)} m, ${fmtTime(fleet.race.time)} in, ${fly.on ? 'flying' : `${VIEWS[controls.camera % VIEWS.length].name} view`}`,
      stand: `${standing()}`, seconds: Math.round(time), tide: c.tide, gigs: fleet.race.boats.map((b) => ({ name: b.boat.name, at: b.hull.position.toArray().map((v) => +v.toFixed(1)), heading: +b.hull.heading.toFixed(2) })) };
  } });
  const land = () => { fly.end(); cameras.last = null; };
  // go() says whether it was what began the flying.
  const review = new Review({ comments, camera, stand: standing, go: (place) => { const was = fly.on; fly.begin(place); return !was; }, back: () => { if (fly.on) land(); } });
  // The photo button (src/photo): for machines with a mouse and WebGPU, so a phone never sees it, and nothing of it loads until it is pressed.
  let shooting = false;
  const photo = async () => {
    if (shooting || comments.busy) return;
    shooting = true;
    try { await (await import('./photo/index.js')).photograph({ ctx, sea, scenery, geography }, { scale: +(q.get('photoscale') ?? 1), samples: +(q.get('samples') ?? 1500) }); }
    catch (e) {
      console.error(e);
      if (!await outOfDate(import.meta.url)) say('The photo button could not load. Is the internet there?', 'info');
      else if (around.on) { const back = new URLSearchParams(location.search); for (const k of ['scene', 'at', 'story']) back.delete(k); standing().forEach((v, k) => back.set(k, v)); back.set('go', ''); offerReload('The game has been updated since you opened it. Load the new one to take photos.', 'Load it and come back here', `${location.pathname}?${back}`); }
      else offerReload(`The game has been updated since you opened it. Load the new one to take photos.${running && !finished ? ' That ends this row.' : ''}`, 'Load the new one');
    }
    finally { shooting = false; clock.getDelta(); }
  };
  $('#btn-photo').hidden = !(navigator.gpu && matchMedia('(pointer: fine)').matches);
  $('#btn-photo').addEventListener('click', (e) => { e.currentTarget.blur(); photo(); });
  controls.off = () => fly.on || comments.busy || shooting;
  window.addEventListener('keydown', (e) => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || comments.busy || e.target.matches?.('textarea, select, input:not([type=range], [type=checkbox])')) return;
    if (e.code === 'KeyF' && !around.on) { if (fly.on) land(); else fly.begin(); }
    if (e.code === 'KeyC') { e.stopImmediatePropagation(); comments.open(); }
    if (e.code === 'KeyR') review.toggle();
    if (e.code === 'KeyP' && !$('#btn-photo').hidden) photo();
    if (e.code === 'KeyL') { const on = sea.solve(); say(on === null ? 'This machine cannot solve the water' : on ? 'Live water round you' : 'Live water off', 'info'); }
  });
  // Everything that brings this view back, for the address. A race is brought back at its start, with the same crews.
  const atMenu = () => ({ ...races.address(), ...($('#intro').classList.contains('racing') ? {} : { mode: 'train', ...menu.address() }) });
  const asItIs = () => {
    const { fly: eye, ...s } = Object.fromEntries(standing()), pick = fleet.pick, c = sea.conditions, rowing = running && !around.on;
    const own = rowing ? { ...s, tide: races.address().tide ?? c.moment, row: pick ? 'race' : 'train', ...(pick ? { true: pick.trueWatts ? 1 : null } : menu.address()), lifeboats: ctx.lifeboats === 'all' ? null : ctx.lifeboats }
      : around.on ? { ...atMenu(), ...s, level: null, others: null } : atMenu();
    return { ...own, ...(fly.on && { fly: eye, pace: Math.round(fly.speed) }), cam: controls.camera % VIEWS.length || null, auto: machine.auto ? 1 : null, ...(sea.near?.on && { near: q.get('near') || 1 }) };
  };
  const spot = q.has('fly') ? q.get('fly').split(',').map(Number) : undefined;
  if (q.has('around')) around.begin({ place: spot, scene: q.get('scene'), at: q.get('at'), height: q.has('height') ? +q.get('height') : null, time: q.get('time'), pace: +q.get('pace'), panel: q.get('panel') !== '0', story: q.get('story') }); else if (spot) { fly.begin(spot); if (q.has('pace')) fly.pace(+q.get('pace')); }
  const address = has('shot', 'bench') ? { leave: () => location.reload() } : keepAddress(q, asItIs);
  window.__game = { fly, around, comments, review, ctx, geography, scenery, sea, scillonian, lyonesse, ambulance, machine, controls, frame, get fleet() { return fleet; }, get hull() { return fleet.player.hull; }, finish, get time() { return time; }, get workout() { return workout; } };
  frame();
  window.__ready = true;
}

start().catch((e) => {
  console.error(e);
  status(`Could not start: ${e.message}`);
  window.__error = e.message;
});
