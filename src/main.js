// The rowing: races and training in the gigs. The islands and the sea come from ./app/world.js, which knows nothing of any race.
// How the parts fit together, and which folder is whose: docs/conventions.md.
import * as THREE from 'three';
import { TODAY, callout, createWorld, takeShip } from './app/world.js';
import { bearingOf } from './app/grid.js';
import { addressOf, keepAddress, readSwitches } from './app/address.js';
import { credits } from './app/credits.js';
import { createHull } from './sea/index.js';
import { seaId } from './sea/choice.js';
import { dayWords } from './sea/when.js';
import { loadBoat } from './boats/load.js';
import { Cameras, VIEWS } from './race/cameras.js';
import { Course, TRAINING } from './race/courses.js';
import { PacedCrew, fieldWatts, matchUp, seeded } from './race/field.js';
import { Race } from './race/race.js';
import { Crews, GigRig, kitFor } from './race/crew.js';
import { Marks } from './race/marks.js';
import { createSpectators } from './race/spectators.js';
import { hullColour, ordinal, raceMenu, raceStrip, resolve, resultHtml } from './race/ui.js';
import { ConnectPanel, driveMachine } from './trainers/index.js';
import { Machine, bindControls } from './game/machine.js';
import { WaterSound } from './game/sound.js';
import { Workout } from './workout/engine.js';
import { SESSIONS, planOf } from './workout/sessions.js';
import { sessionMenu, sessionPanel, summaryHtml, fmtTime } from './workout/ui.js';
import { MachineLog } from './workout/machine-log.js';
import { Coach } from './workout/coach.js';
import { where } from './debug/fly.js';
import { loadRiders, saveRiders, cleanRider, learnedSteady } from './workout/riders.js';

const q = readSwitches(location), has = (...k) => k.some((n) => q.has(n));
const $ = (s) => document.querySelector(s);
const status = (t) => { $('#load-status').textContent = t; };
const tick = () => new Promise((r) => setTimeout(r, 0));

async function start() {
  if (window.__gone) return; // on the way to explore.html (index.html)
  credits($('#intro .credits'));
  // The row to be ready for: the one asked for in the address, or the one last picked on the menu.
  // ?go is for tools: straight on to the water, with a test rider and a plain sea unless told otherwise.
  let races, voice = true;
  const say = (text, tone = 'info') => {
    callout(text, tone);
    if (voice && globalThis.speechSynthesis) {
      speechSynthesis.cancel();
      speechSynthesis.speak(Object.assign(new SpeechSynthesisUtterance(text), { rate: 1.05 }));
    }
  };
  const world = await createWorld(q, { status, say, conditions: async ({ live }) => {
    const ship = takeShip(q), given = Object.fromEntries(['race', 'year', 'gig', 'level', 'others', 'true', 'sea', 'tide', 'date', 'time', 'lifeboats'].filter((k) => q.has(k)).map((k) => [k, q.get(k)]));
    if (ship) given.ship = ship;
    if (q.has('go')) { given.sea ??= 'light'; given.tide ??= has('shot', 'date', 'time') ? 'day' : 'now'; } // stills keep one tide
    races = raceMenu($('#race-menu'), q.has('go') || Object.keys(given).length ? given : null);
    if (live && (q.has('go') || races.sea() === 'live')) { status('Asking the Met Office about the sea…'); await Promise.race([live, new Promise((r) => setTimeout(r, 6000))]); }
    live?.then(() => races.draw());
    return races.choice().sea;
  } });
  const { ctx, scene, camera, geography, sea, fly } = world;

  const machine = new Machine();
  if (q.has('auto')) machine.auto = true;
  if (q.has('spm')) machine.autoRate = +q.get('spm');
  if (q.has('watts')) machine.autoWatts = +q.get('watts');
  const controls = bindControls(machine, document.body);
  controls.camera = +(q.get('cam') ?? 0);
  const cameras = new Cameras(camera);
  const sound = new WaterSound(ctx.sound);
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
  let workout = null, session = null, rider = null, coach = null, strip = null, lastDrive = machine.driveStart;
  const sessionUi = sessionPanel($('#session'), () => workout?.skip());

  // Put gigs on the water. pick: from raceMenu, or the same shape with a course of our own.
  const launch = async (pick, entries) => {
    year = ctx.raceYear = pick.year; ctx.lifeboats = pick.lifeboats;
    if (JSON.stringify(pick.sea) !== JSON.stringify(sea.conditions)) await sea.setConditions(pick.sea);
    const course = new Course(pick.course); ctx.course = pick.level ? course : null; // the kayakers keep out of a race's way
    await world.ships({ sea: pick.sea, which: pick.ship, racing: !!pick.level });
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
    const who = menu.choice();
    go(() => ($('#intro').classList.contains('racing') ? beginRace(races.choice(), who) : beginSession(who)));
  });
  $('#btn-end').addEventListener('click', () => { if (running) finish(); });
  $('#again').addEventListener('click', () => address.leave(atMenu()));
  if (q.has('go')) {
    const age = +(q.get('age') ?? 0);
    const who = { rider: cleanRider({ name: 'Test', age, steadyWatts: q.get('steady') ?? 150, intensity: q.get('int') ?? 100 }), voice: false, young: age > 0 && age < 14 };
    if (q.has('race')) await go(() => beginRace(races.choice(), who));
    else await go(() => beginSession({ ...who, session: SESSIONS.find((x) => x.id === q.get('session')) ?? SESSIONS[0], warmup: !q.has('nowarm') }, true));
  } else if (q.has('row')) { // a row that an address was copied from, by whoever rows here
    await go(() => (q.get('row') === 'race' ? beginRace(races.choice(), menu.choice()) : beginSession(menu.choice(), true)));
  } else {
    // Behind the menu: the gig last picked, lying off the start.
    const p = races.choice();
    await launch({ ...p, level: null }, [{ boat: p.gig, machine, player: true }]);
    $('#intro').hidden = false;
    $('#loading').hidden = true;
  }

  const tip = new THREE.Vector3(), vel = new THREE.Vector3();
  let since = 0, place = 0, placeSaid = 0;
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
  const before = (dt) => {
    controls.update();
    const { race, player } = fleet, live = running && !finished;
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
  };
  const step = (dt, time) => {
    const { race, spectators, player: { hull, crew } } = fleet, { x, z } = hull.position;
    race.step(dt, time, running ? controls.steer : 0);
    if (running && !finished && race.state === 'racing') rowed += Math.hypot(hull.position.x - x, hull.position.z - z);
    spectators?.step(dt, sea, time, race.state === 'ready' || race.state === 'lining up' ? 0 : crew.speed);
  };
  // All that the gigs and their crews show, and the eye with them.
  const after = (dt) => {
    const { race, crews, marks, spectators, player } = fleet;
    for (const b of race.boats) {
      b.model.position.copy(b.hull.position); b.model.quaternion.copy(b.hull.quaternion);
      const was = b.rig.driving, moving = race.state === 'racing' || race.state === 'done';
      b.model.updateMatrixWorld();
      const near = b.hull.position.distanceToSquared(camera.position) < 200 * 200; // further off the blades cannot be told apart
      b.rig.pose(moving ? b.machine.phase : { phase: 0, rowing: false }, b.crew.rudder, near ? world.surface : null, dt);
      b.model.updateMatrixWorld();
      splashes(b, was);
    }
    for (const b of spectators?.boats ?? []) { b.model.position.copy(b.hull.position); b.model.quaternion.copy(b.hull.quaternion); }
    const view = VIEWS[controls.camera % VIEWS.length];
    marks?.update(sea, world.time);
    if (fly.on) fly.update(dt, world.ground); else cameras.update(dt, controls.camera, player.hull, player.model, world.ground);
    crews.update(fly.on || view.who === undefined ? null : { gig: race.boats.indexOf(player), who: view.who }, q.has('shot') ? null : camera); // after the camera has moved. Tools may move it again, so they get every crew
  };
  const written = () => {
    const { race, player } = fleet, { hull } = player, view = VIEWS[controls.camera % VIEWS.length];
    sound.set(0, Math.abs(player.crew.speed), camera.position.distanceTo(hull.position));

    $('#hud-time').textContent = fmtTime(raced ? player.finish ?? race.time : workout?.time ?? 0);
    $('#hud-knots').textContent = (Math.hypot(hull.velocity.x, hull.velocity.z) * 1.94384).toFixed(1);
    $('#hud-spm').textContent = machine.strokeRate || '–';
    $('#hud-watts').textContent = machine.phase.rowing ? Math.round(machine.power) : '–';
    $('#hud-course').textContent = `${String(Math.round(bearingOf(hull.heading)) % 360).padStart(3, '0')}°`;
    $('#btn-auto').classList.toggle('on', machine.auto);
    $('#btn-cam').textContent = view.name;
    if (strip && !finished) strip(race, year); // none until the crews are on the water
  };
  const named = () => [
    ...fleet.race.boats.map((b) => [b.model, b.boat.name]), ...(fleet.spectators?.boats ?? []).map((b) => [b.model, b.boat.name]),
    [fleet.crews.group, 'a crew'], ...(fleet.marks ? [[fleet.marks.group, 'a race mark']] : []),
  ];
  // The switches that bring the game back as it is now.
  const standing = () => {
    const p = fleet.pick ?? races.choice(), c = sea.conditions;
    // A tide taken from the clock cannot be had again, so the nearest of the held ones stands in for it.
    const tide = p.tide === 'now' ? (c.tide.level < -1.2 ? 'low' : c.tide.level > 1.2 ? 'high' : 'mid') : p.tide;
    return new URLSearchParams({ ...(fleet.pick ? { race: p.course.id, level: p.level.id, others: p.others, seed: p.seed } : {}), ...((p.ship ?? 'today') === 'today' ? {} : { ship: p.ship }), gig: fleet.player.boat.id, year, sea: seaId(c), tide, ...(tide === 'day' ? { date: c.date, time: c.time } : {}), fly: where(camera).join() });
  };
  const about = () => {
    const p = fleet.pick, c = sea.conditions;
    return { scene: `${p ? p.course.name : running ? 'Training' : 'Menu'}, ${year}, ${c.name}, tide ${c.tide.level.toFixed(1)} m, ${fmtTime(fleet.race.time)} in, ${fly.on ? 'flying' : `${VIEWS[controls.camera % VIEWS.length].name} view`}`,
      gigs: fleet.race.boats.map((b) => ({ name: b.boat.name, at: b.hull.position.toArray().map((v) => +v.toFixed(1)), heading: +b.hull.heading.toFixed(2) })) };
  };
  const land = () => { fly.end(); cameras.last = null; };
  world.tools({ named, about, standing,
    go: (place) => { const was = fly.on; fly.begin(place); return !was; }, back: () => { if (fly.on) land(); },
    key: (e) => { if (e.code === 'KeyF') { if (fly.on) land(); else fly.begin(); } },
    reload: () => ({ words: `The game has been updated since you opened it. Load the new one to take photos.${running && !finished ? ' That ends this row.' : ''}`, button: 'Load the new one' }),
  });
  controls.off = () => fly.on || world.still();
  // Everything that brings this view back, for the address. A race is brought back at its start, with the same crews.
  const atMenu = () => ({ ...races.address(), ...($('#intro').classList.contains('racing') ? {} : { mode: 'train', ...menu.address() }) });
  const asItIs = () => {
    const { fly: eye, ...s } = Object.fromEntries(standing()), pick = fleet.pick, c = sea.conditions;
    const own = running ? { ...s, tide: races.address().tide ?? c.moment, row: pick ? 'race' : 'train', ...(pick ? { true: pick.trueWatts ? 1 : null } : menu.address()), lifeboats: ctx.lifeboats === 'all' ? null : ctx.lifeboats }
      : atMenu();
    return { ...own, ...(fly.on && { fly: eye, pace: Math.round(fly.speed) }), cam: controls.camera % VIEWS.length || null, auto: machine.auto ? 1 : null, ...(sea.near?.on && { near: q.get('near') || 1 }) };
  };
  if (q.has('fly')) { fly.begin(q.get('fly').split(',').map(Number)); if (q.has('pace')) fly.pace(+q.get('pace')); }
  const address = has('shot', 'bench') ? { leave: () => location.reload() } : keepAddress(q, asItIs);
  // Flying round has a page of its own, explore.html. It opens in the weather and with the boats picked here, which are here again on coming back.
  $('#just-fly').addEventListener('click', () => {
    races.choice(); const { sea: weather, tide, date, time, year: gigs, lifeboats, ship } = races.address();
    location.assign(`explore.html?${addressOf(q, { sea: weather, tide, date, time, year: gigs, lifeboats, ship })}`);
  });
  $('#skip-to-fly').hidden = true;
  world.run({ before, tick: step, after, panel: written, get hull() { return fleet.player.hull; },
    afloat: () => ({ race: fleet.race, following: fleet.spectators?.boats.map((b) => b.boat.id) ?? [], launches: fleet.spectators?.boats.map((b) => b.hull) ?? [] }),
  }, { machine, controls, get fleet() { return fleet; }, get hull() { return fleet.player.hull; }, finish, get workout() { return workout; } });
}

start().catch((e) => {
  console.error(e);
  status(`Could not start: ${e.message}`);
  window.__error = e.message;
});
