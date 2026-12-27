// The app: makes the renderer, asks each part of the world for its piece, and runs the frame.
// How the parts fit together, and which folder is whose: docs/conventions.md.
import * as THREE from 'three';
import { makeEnv } from './app/env.js';
import { Cameras, VIEWS } from './app/cameras.js';
import { bearingOf, fromGridRef, headingOf } from './app/grid.js';
import { problemBox } from './app/problem.js';
import { createSea, createHull, CONDITIONS } from './sea/index.js';
import { createGeography } from './scilly/index.js';
import { createScenery } from './scenery/index.js';
import { boat as boatById, BOATS } from './boats/catalogue.js';
import { loadBoat } from './boats/load.js';
import { createScillonian } from './boats/scillonians/traffic.js';
import { GigCrew, poseOars } from './race/rowing.js';
import { ConnectPanel, driveMachine } from './trainers/index.js';
import { Machine, bindControls } from './game/machine.js';
import { WaterSound } from './game/sound.js';
import { Workout } from './workout/engine.js';
import { SESSIONS, planOf } from './workout/sessions.js';
import { sessionMenu, sessionPanel, summaryHtml, fmtTime } from './workout/ui.js';
import { MachineLog } from './workout/machine-log.js';
import { Coach } from './workout/coach.js';
import { loadRiders, saveRiders, cleanRider, learnedSteady } from './workout/riders.js';

// Switches come from ?a=b or #a=b (some hosts keep only the hash).
const q = new URLSearchParams(location.search);
for (const [k, v] of new URLSearchParams(location.hash.slice(1))) if (!q.has(k)) q.set(k, v);
const $ = (s) => document.querySelector(s);
const status = (t) => { $('#load-status').textContent = t; };
const STEP = 1 / 120; // s, the boats' physics step

async function start() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: q.has('shot') });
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
  const year = +(q.get('year') ?? new Date().getFullYear());
  const ctx = { renderer, scene, camera, env, year, query: q };

  status('Charting the islands…');
  const geography = await createGeography(ctx);
  scene.add(geography.group);
  status('Building the quays…');
  const scenery = await createScenery(ctx, geography);
  scene.add(scenery.group);
  status('Waiting on the tide…');
  const sea = await createSea({ ...ctx, bathymetry: geography.heightAt, conditions: CONDITIONS[q.get('sea')] ?? CONDITIONS.light });

  const scillonian = await createScillonian(ctx, sea);
  if (scillonian) scene.add(scillonian.group);

  status('Launching the gig…');
  const gig = boatById(q.get('gig')) ?? BOATS.find((b) => b.kind === 'gig');
  const model = await loadBoat(gig, year);
  scene.add(model);
  const hull = createHull({ ...gig.dims, mass: gig.mass ?? 950 }); // kg with her crew; estimated until she has her own
  // St Mary's Pool by default, until the race courses are in; ?at=SV90201085&brg=300 starts anywhere.
  const p0 = fromGridRef(q.get('at') ?? 'SV90001100');
  hull.place(p0.x, p0.z, headingOf(+(q.get('brg') ?? 300)));

  const machine = new Machine();
  if (q.has('auto')) machine.auto = true;
  if (q.has('spm')) machine.autoRate = +q.get('spm');
  if (q.has('watts')) machine.autoWatts = +q.get('watts');
  const controls = bindControls(machine, document.body);
  controls.camera = +(q.get('cam') ?? 0);
  const crew = new GigCrew(hull, gig, machine);
  const cameras = new Cameras(camera);
  const sound = new WaterSound();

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
  const menu = sessionMenu($('#session-menu'), riders, saveRiders, (ok) => { $('#start').disabled = !ok; });
  let running = false, finished = false, rowed = 0;
  let workout = null, session = null, rider = null, coach = null, voice = true, calloutTimer = 0, lastDrive = machine.driveStart;
  const say = (text, tone) => {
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
  const begin = (c) => {
    session = c.session; rider = c.rider; voice = c.voice !== false;
    workout = new Workout(planOf(session, { warmup: c.warmup }), { steadyWatts: rider.steadyWatts, intensity: rider.intensity });
    coach = new Coach(say, { young: c.young });
    running = true;
    $('#intro').hidden = true;
    $('#btn-end').hidden = false;
  };
  const finish = () => {
    finished = true;
    workout.finish();
    const extra = [], learnt = learnedSteady(rider, workout, session);
    if (learnt) {
      extra.push(`${rider.name}'s steady watts went up from ${learnt.from} to ${learnt.to}: you held more than your steady for ten minutes.`);
      const r = riders.list.find((x) => x.id === rider.id);
      if (r) { r.steadyWatts = learnt.to; saveRiders(riders); }
    }
    $('#summary').innerHTML = summaryHtml(workout, `${session.name}, ${(rowed / 1000).toFixed(2)} km over the ground.`, machineLog.describe(), extra);
    $('#finish').hidden = false;
    $('#session').hidden = true;
  };
  $('#start').addEventListener('click', () => { sound.start(); begin(menu.choice()); });
  $('#btn-end').addEventListener('click', () => { if (running && !finished) finish(); });
  $('#again').addEventListener('click', () => location.reload());
  if (q.has('go')) {
    const age = +(q.get('age') ?? 0);
    begin({ session: SESSIONS.find((x) => x.id === q.get('session')) ?? SESSIONS[0], warmup: !q.has('nowarm'), voice: false,
      rider: cleanRider({ name: 'Test', age, steadyWatts: q.get('steady') ?? 150, intensity: q.get('int') ?? 100 }), young: age > 0 && age < 14 });
  } else $('#intro').hidden = false;
  $('#loading').hidden = true;

  let fps = null;
  if (q.has('fps')) document.body.append((fps = Object.assign(document.createElement('div'), { id: 'fps', n: 0, t: performance.now() })));

  const clock = new THREE.Clock(), wet = {};
  const ground = (x, z) => Math.max(geography.heightAt(x, z), sea.sample(x, z, time, wet).y);
  const fixedDt = +(q.get('dt') ?? 0); // tools step every frame by a set time
  let time = 0, owed = 0;
  function frame() {
    const dt = fixedDt || Math.min(clock.getDelta(), 1 / 15);
    controls.update();
    const live = running && !finished;
    if (live) {
      machine.update(dt);
      if (machine.driveStart !== lastDrive) { lastDrive = machine.driveStart; workout.stroke(); }
      const watts = machine.phase.rowing ? machine.power : 0;
      workout.update(dt, watts); coach.update(dt, workout, watts); sessionUi.update(workout, watts, machineLog.now());
      if (workout.done) finish();
    }
    for (owed += dt; owed >= STEP; owed -= STEP) {
      time += STEP;
      const { x, z } = hull.position;
      if (live) crew.step(STEP, sea, time, { override: controls.steer });
      hull.step(STEP, sea, time);
      if (live) rowed += Math.hypot(hull.position.x - x, hull.position.z - z);
    }
    env.uniforms.uTime.value = time;
    model.position.copy(hull.position);
    model.quaternion.copy(hull.quaternion);
    const ph = machine.phase;
    poseOars(model, ph.phase, ph.rowing, crew.rudder);
    cameras.update(dt, controls.camera, hull, model, ground);
    env.follow(hull.position);
    geography.update(camera, dt);
    scenery.update(camera, dt);
    scillonian?.update(dt, time);
    sea.update(dt, time, camera);
    sound.set(0, Math.abs(crew.speed));

    $('#hud-time').textContent = fmtTime(workout?.time ?? 0);
    $('#hud-knots').textContent = (Math.hypot(hull.velocity.x, hull.velocity.z) * 1.94384).toFixed(1);
    $('#hud-spm').textContent = machine.strokeRate || '–';
    $('#hud-watts').textContent = ph.rowing ? Math.round(machine.power) : '–';
    $('#hud-course').textContent = `${String(Math.round(bearingOf(hull.heading)) % 360).padStart(3, '0')}°`;
    $('#btn-auto').classList.toggle('on', machine.auto);
    $('#btn-cam').textContent = VIEWS[controls.camera % VIEWS.length].name;

    sea.render(scene, camera);
    if (fps && ++fps.n && performance.now() - fps.t > 1000) {
      const i = renderer.info.render;
      fps.textContent = `${Math.round((fps.n * 1000) / (performance.now() - fps.t))} fps · ${i.triangles.toLocaleString()} tris · ${i.calls} calls · ${gpuName}`;
      fps.n = 0; fps.t = performance.now();
    }
    if (!q.has('shot')) requestAnimationFrame(frame);
  }
  window.__game = { ctx, geography, scenery, sea, scillonian, hull, crew, machine, controls, model, gig, frame, finish, get time() { return time; }, get workout() { return workout; } };
  frame();
  window.__ready = true;
}

start().catch((e) => {
  console.error(e);
  status(`Could not start: ${e.message}`);
  window.__error = e.message;
});
