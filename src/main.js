// White Water: row a small raft down a solved river.
import * as THREE from 'three';
import { makeCourse, REACHES } from './river/course.js';
import { bedAt, regionAround, REGION } from './river/world.js';
import { Baker } from './river/baker.js';
import { START, piece, intensityOf } from './river/plan.js';
import { RiverSim, DX, PARENT_SCALE, sampleBlock } from './river/sim.js';
import { makeWaterNoise, makeSimWater } from './render/water.js';
import { makeSky } from './render/land.js';
import { Valley } from './render/valley.js';
import { makeRaftModel } from './render/raftModel.js';
import { Spray } from './render/spray.js';
import { ConnectPanel, driveMachine } from './trainers/index.js';
import { Raft, RAFT } from './game/raft.js';
import { Machine, bindControls } from './game/machine.js';
import { RiverSound } from './game/sound.js';
import { Workout } from './workout/engine.js';
import { SESSIONS, planOf } from './workout/sessions.js';
import { sessionMenu, sessionPanel, summaryHtml, fmtTime } from './workout/ui.js';
import { MachineLog } from './workout/machine-log.js';
import { Coach } from './workout/coach.js';
import { loadRiders, saveRiders, cleanRider, learnedSteady } from './workout/riders.js';

const q = new URLSearchParams(location.search);
// #lite (the only switch that survives some hosts, which pass a #name but no query): a smaller window, fewer pixels.
// The hash carries switches too (artifact links keep only the hash): #lite, #fps, or key=value pairs such as
// #fps&n=320&nc=192, joined by &.
const hash = new URLSearchParams(location.hash.slice(1));
for (const [k, v] of hash) if (!q.has(k)) q.set(k, v);
const lite = hash.has('lite');
if (lite) { if (!q.get('n')) q.set('n', '192'); if (!q.get('dpr')) q.set('dpr', '1'); }
const $ = (s) => document.querySelector(s);
const status = (t) => { $('#load-status').textContent = t; };
const tick = () => new Promise((r) => setTimeout(r, 0));

async function start() {
  status('Laying out the river…');
  await tick();
  // The river grows as the raft goes (river/plan.js): it starts as the put-in pool and a riffle, and the session
  // chosen on the intro card decides what comes next. The same calls go to the worker's copy (river/baker.js),
  // which bakes the solvers' region of bed and makes the valley's meshes off the frame.
  const seed = +(q.get('seed') ?? 7);
  const course = makeCourse(seed, START);
  const baker = new Baker(seed, START);
  let pieces = 0;
  const grow = (reaches) => { course.extend(reaches); baker.extend(reaches); };
  const startS0 = Math.min(+(q.get('s') ?? 18), course.length - 80); // the river past the put-in is grown later
  status('Shaping the bed…');
  let region = regionAround(course.x[startS0], course.z[startS0]);
  let world = await baker.region(region.minx, region.minz, region.size);

  status('Starting the water…');
  await tick();
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: q.has('shot') });
  const dpr = Math.min(window.devicePixelRatio || 1, +(q.get('dpr') ?? 1.75));
  renderer.setPixelRatio(dpr);
  // If this device's GPU rejects a shader, say so on screen (with the GPU's name and the compiler's words), so a
  // screenshot is enough to find it.
  const gpuName = (() => {
    const gl = renderer.getContext(), ext = gl.getExtension('WEBGL_debug_renderer_info');
    return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
  })();
  const problem = (title, detail) => {
    let box = document.getElementById('problem');
    if (!box) {
      box = document.createElement('pre');
      box.id = 'problem';
      box.style.cssText = 'position:fixed;left:8px;right:8px;top:90px;max-height:45vh;overflow:auto;z-index:2000;background:rgba(20,10,10,.88);color:#fdd;font:11px/1.35 monospace;padding:10px;border-radius:8px;white-space:pre-wrap;';
      box.addEventListener('click', () => box.remove());
      document.body.appendChild(box);
    }
    box.textContent += `${title} (GPU: ${gpuName})\n${detail}\n\n`;
  };
  renderer.debug.onShaderError = (gl, program, vs, fs) => {
    const log = [gl.getProgramInfoLog(program), gl.getShaderInfoLog(vs), gl.getShaderInfoLog(fs)].filter(Boolean).join('\n');
    problem('A shader failed on this device', log.slice(0, 1500));
  };
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  $('#view').appendChild(renderer.domElement);

  const n = +(q.get('n') ?? 256);
  // Two nested windows: a coarse one (1 m cells) far ahead, whose settled water feeds the fine one (0.25 m)
  // round the raft, so water arrives at the raft already settled instead of sloshing in from the drawn river.
  const nc = +(q.get('nc') ?? (lite ? 96 : 128));
  const coarse = new RiverSim(renderer, world, { n: nc, scale: PARENT_SCALE });
  const sim = new RiverSim(renderer, world, { n, parent: q.has('nocoarse') ? null : coarse });

  // Light and air
  const sunDir = new THREE.Vector3(-0.45, 0.62, 0.64).normalize();
  const env = {
    uniforms: {
      uTime: { value: 0 }, uSunDir: { value: sunDir }, uSunColor: { value: new THREE.Color(1.0, 0.93, 0.82) },
      uSkyTop: { value: new THREE.Color(0.24, 0.46, 0.78) }, uSkyHorizon: { value: new THREE.Color(0.7, 0.8, 0.88) },
      uFogColor: { value: new THREE.Color(0.62, 0.71, 0.77) }, uFogDensity: { value: 0.0042 },
      uWindow: { value: new THREE.Vector4() },
      uWindowC: { value: new THREE.Vector4() }, // the coarse window's rect, inset
    },
  };
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(env.uniforms.uFogColor.value, 0.0042);
  scene.add(makeSky(env));
  scene.add(new THREE.HemisphereLight(0xbcd4ee, 0x3a3a2a, 0.9));
  const sun = new THREE.DirectionalLight(0xfff0dd, 2.4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 200 });
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.04; // steep banks: no acne
  scene.add(sun, sun.target);

  status('Growing the valley…');
  await tick();
  const noise = makeWaterNoise();
  // Land, the drawn river and trees, a stretch at a time round the raft. Pines grown by EZ-Tree near the raft;
  // cones for the far ones. ?pines=0 keeps only cones.
  const valley = new Valley(baker, course, env, noise, { pines: q.get('pines') !== '0' });
  scene.add(valley.group);
  await valley.fill(startS0);
  scene.add(makeSimWater(sim, noise, env));
  // The coarse window's water, drawn round the fine one out to about 100 m ahead, then the drawn river.
  scene.add(makeSimWater(coarse, noise, env, { rect: 'uWindowC', hole: 'uWindow', calm: 1 }));
  const spray = new Spray(renderer, sim, { size: +(q.get('spray') ?? (lite ? 192 : 256)) });
  Object.assign(spray.material.uniforms, { uSunDir: env.uniforms.uSunDir, uSunColor: env.uniforms.uSunColor, uFogColor: env.uniforms.uFogColor, uFogDensity: env.uniforms.uFogDensity });
  scene.add(spray.points);

  const model = makeRaftModel();
  scene.add(model.group);

  const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 3000);
  const sprayScale = () => { spray.material.uniforms.uAspect.value = camera.aspect; };
  sprayScale();
  window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    sprayScale();
  });

  // The raft starts on the line in the put-in pool.
  const startS = startS0;
  const placeRaft = (s) => {
    const p = course.worldAt(s, course.lineAt(s));
    const c = course.centreAt(s);
    const r = new Raft(p.x, p.z, Math.atan2(c.tx, c.tz));
    r.y = course.levelAt(s);
    const sp = course.speedAt(s) * 0.8;
    r.vx = c.tx * sp; r.vz = c.tz * sp;
    return r;
  };
  let raft = placeRaft(startS);
  // The solved window runs well ahead of the raft (it is 64 m across at n=256): the raft sits 16 m in from
  // its back edge, so the edge ahead is about 48 m away, and it fades into the drawn river (water.js).
  const AHEAD = (sim.n * DX) / 2 - 16;
  const ahead = (r, d) => ({ x: r.x + Math.sin(r.heading) * d, z: r.z + Math.cos(r.heading) * d });
  // The coarse window: the raft 24 m in from its back edge, so it reaches about 100 m ahead.
  const AHEAD_C = (coarse.n * coarse.dx) / 2 - 24;
  const warm = +(q.get('warm') ?? 4);
  // Fill both windows round the raft and let the water settle.
  const settle = async () => {
    // A raft put far from the baked region (a tool's teleport): bake one round it first.
    const m = 100;
    if (raft.x - m < world.minx || raft.z - m < world.minz || raft.x + m > world.minx + REGION || raft.z + m > world.minz + REGION) {
      if (regionJob) await regionJob;
      const r = ahead(raft, AHEAD_C + 60);
      await rebake(r.x, r.z);
    }
    coarse.reset(ahead(raft, AHEAD_C).x, ahead(raft, AHEAD_C).z);
    sim.reset(ahead(raft, AHEAD).x, ahead(raft, AHEAD).z);
    await tick();
    for (let t = 0; t < 20; t += 0.5) { coarse.advance(0.5, 100, { air: false }); if (t % 2 < 0.5) await tick(); }
    sim.reset(ahead(raft, AHEAD).x, ahead(raft, AHEAD).z); // refill from the settled coarse water
    for (let t = 0; t < warm; t += 0.25) { coarse.advance(0.25, 100, { air: false }); sim.advance(0.25, 100); if (t % 1 < 0.25) await tick(); }
  };
  status('Letting the river settle…');
  await settle();
  // The put-in pool is over 2 m deep: if the solver has no water at the raft, it is not running on this device.
  {
    const w = sampleBlock(sim.readAround(raft.x, raft.z, 4), raft.x, raft.z);
    const cw = coarse.readAll(), mid = 4 * ((coarse.n >> 1) * coarse.n + (coarse.n >> 1));
    if (!(w.h > 0.3)) problem('The river solver has no water here', `depth at the raft ${w.h}, surface ${w.w}, bed ${w.B}; coarse window centre (w, hu, hv, B) ${Array.from(cw.slice(mid, mid + 4)).map((v) => +v.toFixed(2)).join(', ')}`);
  }

  // The river as drawn, for anywhere outside the solved block.
  const fallback = (x, z) => {
    const B = bedAt(world, x, z);
    const p = course.project(x, z, 3);
    if (!p) return { w: B, B, h: 0, u: 0, v: 0 };
    const w = Math.max(B, course.levelAt(p.s));
    const c = course.centreAt(p.s), sp = course.speedAt(p.s);
    return { w, B, h: w - B, u: c.tx * sp, v: c.tz * sp };
  };

  if (q.has('nobite')) RAFT.steerFloor = 1; // steering as before: full bite whatever the raft's speed
  const machine = new Machine();
  if (q.has('auto')) machine.auto = true;
  if (q.has('spm')) machine.autoRate = +q.get('spm');
  if (q.has('watts')) machine.autoWatts = +q.get('watts');
  const controls = bindControls(machine, document.body);
  if (q.has('cam')) controls.camera = +q.get('cam');
  const sound = new RiverSound();
  // A real rower or cross trainer over Bluetooth: each stroke it reports drives the machine, with its power.
  // The machine log notes the fan or resistance setting and where the watts came from, for the panel and summary.
  const machineLog = new MachineLog();
  const panel = new ConnectPanel({ onTrainer: (t) => {
    driveMachine(t, machine);
    machineLog.use(t);
    t.on('sample', (s) => machineLog.sample(s));
  } });
  for (const id of ['#btn-connect', '#intro-connect']) $(id)?.addEventListener('click', () => panel.open());
  const hud = { time: $('#hud-time'), dist: $('#hud-dist'), spm: $('#hud-spm'), speed: $('#hud-speed'), reach: $('#hud-reach'), auto: $('#btn-auto') };

  let dryFor = 0, dryReported = false;
  let raceTime = 0, finished = false, running = q.has('go');
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  let camHeading = raft.heading;
  let lastS = startS;
  const clock = new THREE.Clock();

  // The session: chosen on the intro card (?session=id picks one for scripted runs).
  const riders = loadRiders();
  const menu = sessionMenu($('#session-menu'), riders, saveRiders, (ok) => { $('#start').disabled = !ok; });
  let workout = null, session = null, rider = null, coach = null, sessionName = '', lastDrive = machine.driveStart;
  // The guide's calls: a line on screen, and spoken where the browser can (and the rower wants it).
  const calloutEl = $('#callout');
  let voice = true, calloutTimer = 0;
  const say = (text, tone) => {
    calloutEl.textContent = text;
    calloutEl.className = `on ${tone}`;
    clearTimeout(calloutTimer);
    calloutTimer = setTimeout(() => { calloutEl.className = ''; }, 3500);
    if (voice && globalThis.speechSynthesis) {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 1.05;
      speechSynthesis.speak(u);
    }
  };
  const panelEl = $('#session');
  const sessionUi = sessionPanel(panelEl, () => workout?.skip());
  // The solvers read a square region of baked bed round the raft (river/world.js REGION). As the raft goes, the
  // worker bakes the next one ahead and the windows move onto it, keeping their water.
  let regionJob = null;
  const useWorld = (nw) => {
    const di = nw.minx - world.minx, dk = nw.minz - world.minz;
    for (const w of [coarse, sim]) { w.origin.x -= Math.round(di / w.dx); w.origin.y -= Math.round(dk / w.dx); w.world = nw; }
    coarse.bedTex.image.data = nw.bed; coarse.bedTex.needsUpdate = true;
    coarse.guessTex.image.data = nw.guess; coarse.guessTex.needsUpdate = true;
    world = nw;
  };
  const rebake = (x, z) => {
    region = regionAround(x, z);
    regionJob = baker.region(region.minx, region.minz, region.size).then((nw) => { useWorld(nw); regionJob = null; }, (e) => { regionJob = null; problem('Could not bake the river ahead', String(e)); });
    return regionJob;
  };
  // Grow the river ahead: LOOK metres past the raft, a piece at a time, each piece as hard as the block the
  // session will be in when the raft gets there (at the speed it has been going, and the rider's steady watts).
  const LOOK = 650;
  let vAvg = 3;
  const growAhead = (once) => {
    while (!course.closed && course.length - lastS < LOOK) {
      const eta = (course.length - lastS) / Math.max(1, vAvg);
      const block = workout && !workout.done ? workout.blockAfter(eta, rider?.steadyWatts ?? 150) : null;
      grow(piece(intensityOf(block), pieces++, seed));
      if (once) break;
    }
  };
  const begin = async (c) => {
    session = c.session; rider = c.rider; voice = c.voice !== false;
    workout = new Workout(planOf(c.session, { warmup: c.warmup }), { steadyWatts: rider.steadyWatts, intensity: rider.intensity });
    coach = new Coach(say, { young: c.young });
    // A rider's steady pace moves the raft as anyone's does (machine.js reference).
    machine.reference = 1.2 * rider.steadyWatts;
    sessionName = `${c.session.group === c.session.name ? '' : `${c.session.group}: `}${c.session.name}`;
    // Just row is the fixed run to the take-out; every other session grows its river as it goes.
    if (c.session.id === 'just-row') { grow(REACHES.slice(1)); course.close(); baker.close(); }
    else growAhead(false);
    // The region was baked before the river grew past the put-in: bake it again with what is there now.
    await rebake(region.minx + region.size / 2, region.minz + region.size / 2);
  };
  if (running) {
    const age = +(q.get('age') ?? 0);
    await begin({ session: SESSIONS.find((x) => x.id === q.get('session')) ?? SESSIONS[0], warmup: !q.has('nowarm'), voice: false,
      rider: cleanRider({ name: 'Test', age, steadyWatts: q.get('steady') ?? 150, intensity: q.get('int') ?? 100 }), young: age > 0 && age < 14 });
  }
  $('#start').addEventListener('click', async () => {
    $('#start').disabled = true;
    sound.start();
    status('Growing the river…');
    $('#loading').hidden = false;
    await begin(menu.choice());
    await valley.fill(lastS);
    $('#loading').hidden = true;
    $('#intro').hidden = true;
    running = true;
  });
  $('#again').addEventListener('click', () => location.reload());
  const finish = (title) => {
    finished = true;
    workout.finish();
    const extra = [];
    const learnt = learnedSteady(rider, workout, session);
    if (learnt) {
      extra.push(`${rider.name}'s steady watts went up from ${learnt.from} to ${learnt.to}: you held more than your steady for ten minutes.`);
      const r = riders.list.find((x) => x.id === rider.id);
      if (r) { r.steadyWatts = learnt.to; saveRiders(riders); }
    }
    $('#finish-title').textContent = title;
    $('#summary').innerHTML = summaryHtml(workout, title === 'Take-out' ? 'You made it down the river.' : `${sessionName}, ${(lastS / 1000).toFixed(1)} km of river.`, machineLog.describe(), extra);
    $('#finish').hidden = false;
    panelEl.hidden = true;
  };
  if (running) $('#intro').hidden = true;
  $('#loading').hidden = true;

  const updateCamera = (dt, snap) => {
    // Stay behind the raft: follow the way its bow points, smoothed. (Following its travel swung the view
    // round and round in an eddy, where the raft drifts backwards and sideways.)
    const travel = raft.heading;
    let d = travel - camHeading; d = Math.atan2(Math.sin(d), Math.cos(d));
    camHeading += d * Math.min(1, dt * 2.5);
    if (snap) camHeading = travel;
    const fx = Math.sin(camHeading), fz = Math.cos(camHeading);
    let want, look;
    if (controls.camera === 0) {
      want = new THREE.Vector3(raft.x - fx * 8.5, raft.y + 3.6, raft.z - fz * 8.5);
      look = new THREE.Vector3(raft.x + fx * 8, raft.y - 0.2, raft.z + fz * 8);
    } else if (controls.camera === 1) {
      want = new THREE.Vector3(raft.x - fx * 18 + fz * 8, raft.y + 14, raft.z - fz * 18 - fx * 8);
      look = new THREE.Vector3(raft.x + fx * 10, raft.y, raft.z + fz * 10);
    } else {
      // From the rower's seat, looking downstream over the bow.
      want = new THREE.Vector3(raft.x - fx * 0.4, raft.y + 1.55, raft.z - fz * 0.4);
      look = new THREE.Vector3(raft.x + fx * 10, raft.y - 0.3, raft.z + fz * 10);
    }
    // Keep the camera above the ground and the water.
    const ground = Math.max(bedAt(world, want.x, want.z), fallback(want.x, want.z).w);
    want.y = Math.max(want.y, ground + 1.2);
    const k = snap ? 1 : Math.min(1, dt * (controls.camera === 2 ? 20 : 4));
    camPos.lerp(want, k); camLook.lerp(look, k);
    camera.position.copy(camPos);
    camera.lookAt(camLook);
  };
  updateCamera(0, true);

  const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
  let white = 0;
  let frames = 0, simMs = 0;
  let fpsN = 0, fpsSim = 0, fpsT0 = performance.now(), fpsBox = null;
  if (q.has('fps')) {
    fpsBox = document.createElement('div');
    fpsBox.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:1500;background:rgba(0,0,0,.6);color:#fff;font:12px/1.3 monospace;padding:4px 8px;border-radius:6px;pointer-events:none;max-width:70vw;';
    document.body.appendChild(fpsBox);
  }

  // ?dt=0.0333 steps every frame by a fixed time (headless tools, where a frame's real time means nothing).
  const fixedDt = +(q.get('dt') ?? 0);
  function frame() {
    const dt = fixedDt || Math.min(clock.getDelta(), 1 / 30);
    controls.update();
    if (controls.reset) {
      controls.reset = false;
      raft = placeRaft(Math.max(5, lastS - 5));
    }
    if (running && !finished) {
      machine.update(dt); raceTime += dt;
      if (machine.driveStart !== lastDrive) { lastDrive = machine.driveStart; workout?.stroke(); }
      const watts = machine.phase.rowing ? machine.power : 0;
      if (workout) { workout.update(dt, watts); coach.update(dt, workout, watts); sessionUi.update(workout, watts, machineLog.now()); }
      if (workout?.done && !finished) finish('Session done');
    }

    // The solver's window sits a little ahead of the raft.
    const ac = ahead(raft, AHEAD_C);
    coarse.follow(ac.x, ac.z, 8);
    const a = ahead(raft, AHEAD);
    sim.follow(a.x, a.z, 5);
    const t0 = performance.now();
    if (running || q.has('flow')) { coarse.advance(dt, 4, { air: false }); spray.step(dt, sim.advance(dt, 8)); }
    const block = sim.readAround(raft.x, raft.z, 16);
    // Report once if the raft has sat on a dry bed for 3 s in a river that should be wet.
    if (running && raft.water && raft.water.h < 0.05) { dryFor += dt; if (dryFor > 3 && !dryReported) { dryReported = true; const c = coarse.readAll(), m = 4 * ((coarse.n >> 1) * coarse.n + (coarse.n >> 1)); problem('The river ran dry under the raft', `at ${lastS.toFixed(0)} m; coarse window centre (w, hu, hv, B) ${Array.from(c.slice(m, m + 4)).map((v) => +v.toFixed(2)).join(', ')}`); } }
    else dryFor = 0;
    simMs += performance.now() - t0;
    fpsSim += performance.now() - t0;

    // Raft
    const p = course.project(raft.x, raft.z, 4);
    if (p) {
      if (running && dt > 0) vAvg += (Math.max(0, (p.s - lastS) / dt) - vAvg) * Math.min(1, dt / 30);
      lastS = p.s;
    }
    if (running) growAhead(true);
    // Bake the next region before the coarse window reaches the edge of this one.
    if (!regionJob) {
      const cx = coarse.cornerX + (coarse.n * coarse.dx) / 2, cz = coarse.cornerZ + (coarse.n * coarse.dx) / 2;
      const m = (coarse.n * coarse.dx) / 2 + 60;
      if (cx - m < world.minx || cz - m < world.minz || cx + m > world.minx + REGION || cz + m > world.minz + REGION) {
        const r = ahead(raft, AHEAD_C + 60);
        rebake(r.x, r.z);
      }
    }
    const look = course.worldAt(Math.min(course.length, lastS + 14), course.lineAt(Math.min(course.length, lastS + 14)));
    raft.thrust = machine.thrust(RAFT.thrustPeak);
    if (running) {
      const sub = 4;
      for (let i = 0; i < sub; i++)
        raft.step(dt / sub, block, fallback, { steer: controls.steer, guide: controls.guide, target: look });
    }
    if (raft.lastHit > 0.8) sound.splash(raft.lastHit);
    model.group.position.set(raft.x, raft.y - 0.12, raft.z);
    model.group.rotation.set(0, 0, 0);
    model.group.rotateY(raft.heading);
    model.group.rotateX(-raft.pitch);
    model.group.rotateZ(raft.roll);
    const ph = machine.phase;
    model.pose(ph.phase, ph.rowing, controls.steer || (raft.guiding ? 0 : 0));

    // Sun's shadow box follows the raft, moved only in whole shadow-map texels (in the light's own frame),
    // so the shadows on the banks do not shimmer as it moves.
    {
      const texel = 60 / 2048;
      const lx = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), sunDir).normalize();
      const ly = new THREE.Vector3().crossVectors(sunDir, lx).normalize();
      const p = new THREE.Vector3(raft.x, raft.y, raft.z);
      const a = Math.round(p.dot(lx) / texel) * texel, b = Math.round(p.dot(ly) / texel) * texel, c = p.dot(sunDir);
      const t = lx.multiplyScalar(a).add(ly.multiplyScalar(b)).add(sunDir.clone().multiplyScalar(c));
      sun.position.copy(t).addScaledVector(sunDir, 80);
      sun.target.position.copy(t);
    }

    const inset = 1.5;
    env.uniforms.uWindow.value.set(sim.cornerX + inset, sim.cornerZ + inset, sim.cornerX + sim.n * DX - inset, sim.cornerZ + sim.n * DX - inset);
    const insetC = 3;
    env.uniforms.uWindowC.value.set(coarse.cornerX + insetC, coarse.cornerZ + insetC, coarse.cornerX + coarse.n * coarse.dx - insetC, coarse.cornerZ + coarse.n * coarse.dx - insetC);
    env.uniforms.uTime.value += dt;
    updateCamera(dt, false);
    valley.update(lastS);
    valley.trees(camera.position.x, camera.position.z);

    // Sound: how white the water is round the raft (from the block's speed and the raft's motion).
    const w = raft.water;
    const sp = w ? Math.hypot(w.u, w.v) : 0;
    white += (Math.min(1, Math.max(0, (sp - 2) / 3)) - white) * Math.min(1, dt * 2);
    sound.set(white, Math.hypot(raft.vx, raft.vz));

    // HUD
    hud.time.textContent = fmtTime(workout?.time ?? raceTime);
    hud.dist.textContent = Math.round(workout?.metres ?? 0).toLocaleString();
    hud.spm.textContent = machine.strokeRate || '–';
    hud.speed.textContent = machine.phase.rowing ? Math.round(machine.power) : '–';
    const reach = course.reachAt(lastS);
    hud.reach.textContent = reach?.name ?? '';
    hud.auto.classList.toggle('on', machine.auto);

    if (!finished && running && course.closed && lastS > course.length - 25) finish('Take-out');

    renderer.render(scene, camera);
    frames++;
    // #fps: frames a second, and how long the solver's share of the frame took on the CPU (its GPU time is not
    // measurable from here; a low frame rate with a small CPU share means the GPU is the limit).
    if (fpsBox) {
      fpsN++;
      const now = performance.now();
      if (now - fpsT0 > 1000) {
        fpsBox.textContent = `${Math.round((fpsN * 1000) / (now - fpsT0))} fps · solver CPU ${(fpsSim / fpsN).toFixed(1)} ms · ${sim.n}² + ${coarse.n}² cells · ${renderer.info.render.triangles.toLocaleString()} tris · ${gpuName}`;
        fpsN = 0; fpsSim = 0; fpsT0 = now;
      }
    }
    if (!q.has('shot')) requestAnimationFrame(frame);
  }

  window.__game = { course, get world() { return world; }, valley, sim, coarse, get raft() { return raft; }, machine, controls, camera, renderer, scene, spray, get workout() { return workout; }, machineLog, finish, place: (s) => { raft = placeRaft(s); lastS = s; }, settle, get region() { return regionJob ? 'baking' : world.minx + ',' + world.minz; }, frame, stats: () => ({ frames, simMs }) };
  if (q.has('shot')) { window.__ready = true; frame(); } else requestAnimationFrame(frame);
}

start().catch((e) => {
  console.error(e);
  status('Could not start: ' + e.message);
  window.__error = e.message;
});
