// White Water: row a small raft down a solved river.
import * as THREE from 'three';
import { makeCourse } from './river/course.js';
import { bakeWorld, bedAt } from './river/world.js';
import { RiverSim, DX } from './river/sim.js';
import { makeWaterNoise, makeSimWater, makeFarWater } from './render/water.js';
import { makeLand, makeTrees, makeSky } from './render/land.js';
import { makeRaftModel } from './render/raftModel.js';
import { Spray } from './render/spray.js';
import { Raft, RAFT } from './game/raft.js';
import { Machine, bindControls } from './game/machine.js';
import { RiverSound } from './game/sound.js';

const q = new URLSearchParams(location.search);
// #lite (the only switch that survives some hosts, which pass a #name but no query): a smaller window, fewer pixels.
if (location.hash === '#lite') { if (!q.has('n')) q.set('n', '192'); if (!q.has('dpr')) q.set('dpr', '1'); }
const $ = (s) => document.querySelector(s);
const status = (t) => { $('#load-status').textContent = t; };
const tick = () => new Promise((r) => setTimeout(r, 0));

async function start() {
  status('Laying out the river…');
  await tick();
  const course = makeCourse(+(q.get('seed') ?? 7));
  status('Shaping the bed…');
  await tick();
  const world = bakeWorld(course);

  status('Starting the water…');
  await tick();
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: q.has('shot') });
  const dpr = Math.min(window.devicePixelRatio || 1, +(q.get('dpr') ?? 1.75));
  renderer.setPixelRatio(dpr);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  $('#view').appendChild(renderer.domElement);

  const n = +(q.get('n') ?? 256);
  const sim = new RiverSim(renderer, world, { n });

  // Light and air
  const sunDir = new THREE.Vector3(-0.45, 0.62, 0.64).normalize();
  const env = {
    uniforms: {
      uTime: { value: 0 }, uSunDir: { value: sunDir }, uSunColor: { value: new THREE.Color(1.0, 0.93, 0.82) },
      uSkyTop: { value: new THREE.Color(0.24, 0.46, 0.78) }, uSkyHorizon: { value: new THREE.Color(0.7, 0.8, 0.88) },
      uFogColor: { value: new THREE.Color(0.62, 0.71, 0.77) }, uFogDensity: { value: 0.0042 },
      uWindow: { value: new THREE.Vector4() },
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
  scene.add(sun, sun.target);

  status('Growing the valley…');
  await tick();
  scene.add(makeLand(course, world));
  scene.add(makeTrees(course));
  const noise = makeWaterNoise();
  scene.add(makeFarWater(course, noise, env));
  scene.add(makeSimWater(sim, noise, env));
  const spray = new Spray(renderer, sim, { size: +(q.get('spray') ?? (location.hash === '#lite' ? 160 : 256)) });
  Object.assign(spray.material.uniforms, { uSunDir: env.uniforms.uSunDir, uSunColor: env.uniforms.uSunColor, uFogColor: env.uniforms.uFogColor, uFogDensity: env.uniforms.uFogDensity });
  scene.add(spray.points);

  const model = makeRaftModel();
  scene.add(model.group);

  const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 3000);
  // Point sprites are sized in pixels: pixels per metre at 1 m from the camera.
  const sprayScale = () => { spray.material.uniforms.uScale.value = (window.innerHeight * renderer.getPixelRatio()) / (2 * Math.tan((camera.fov * Math.PI) / 360)); };
  sprayScale();
  window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    sprayScale();
  });

  // The raft starts on the line in the put-in pool.
  const startS = +(q.get('s') ?? 18);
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
  const ahead = (r, d) => ({ x: r.x + Math.sin(r.heading) * d, z: r.z + Math.cos(r.heading) * d });
  {
    const a = ahead(raft, 10);
    sim.reset(a.x, a.z);
  }
  const warm = +(q.get('warm') ?? 4);
  status('Letting the river settle…');
  await tick();
  for (let t = 0; t < warm; t += 0.25) { sim.advance(0.25, 100); if (t % 1 < 0.25) await tick(); }

  // The river as drawn, for anywhere outside the solved block.
  const fallback = (x, z) => {
    const B = bedAt(world, x, z);
    const p = course.project(x, z, 3);
    if (!p) return { w: B, B, h: 0, u: 0, v: 0 };
    const w = Math.max(B, course.levelAt(p.s));
    const c = course.centreAt(p.s), sp = course.speedAt(p.s);
    return { w, B, h: w - B, u: c.tx * sp, v: c.tz * sp };
  };

  const machine = new Machine();
  if (q.has('auto')) machine.auto = true;
  if (q.has('spm')) machine.autoRate = +q.get('spm');
  if (q.has('watts')) machine.autoWatts = +q.get('watts');
  const controls = bindControls(machine, document.body);
  if (q.has('cam')) controls.camera = +q.get('cam');
  const sound = new RiverSound();
  const hud = { time: $('#hud-time'), dist: $('#hud-dist'), spm: $('#hud-spm'), speed: $('#hud-speed'), reach: $('#hud-reach'), auto: $('#btn-auto') };

  let raceTime = 0, finished = false, running = q.has('go');
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  let camHeading = raft.heading;
  let lastS = startS;
  const clock = new THREE.Clock();

  $('#start').addEventListener('click', () => {
    $('#intro').hidden = true;
    running = true;
    sound.start();
  });
  if (running) $('#intro').hidden = true;
  $('#loading').hidden = true;

  const updateCamera = (dt, snap) => {
    // Follow the raft's travel, smoothed, so a spinning raft does not spin the view.
    const sp = Math.hypot(raft.vx, raft.vz);
    const travel = sp > 0.6 ? Math.atan2(raft.vx, raft.vz) : raft.heading;
    let d = travel - camHeading; d = Math.atan2(Math.sin(d), Math.cos(d));
    camHeading += d * Math.min(1, dt * 1.6);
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

  function frame() {
    const dt = Math.min(clock.getDelta(), 1 / 30);
    controls.update();
    if (controls.reset) {
      controls.reset = false;
      raft = placeRaft(Math.max(5, lastS - 5));
    }
    if (running && !finished) { machine.update(dt); raceTime += dt; }

    // The solver's window sits a little ahead of the raft.
    const a = ahead(raft, 9);
    sim.follow(a.x, a.z, 5);
    const t0 = performance.now();
    if (running || q.has('flow')) { sim.advance(dt, 8); spray.step(dt); }
    const block = sim.readAround(raft.x, raft.z, 16);
    simMs += performance.now() - t0;

    // Raft
    const p = course.project(raft.x, raft.z, 4);
    if (p) lastS = p.s;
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

    // Sun's shadow box follows the raft.
    sun.position.set(raft.x + sunDir.x * 80, raft.y + sunDir.y * 80, raft.z + sunDir.z * 80);
    sun.target.position.set(raft.x, raft.y, raft.z);

    const inset = 1.5;
    env.uniforms.uWindow.value.set(sim.cornerX + inset, sim.cornerZ + inset, sim.cornerX + sim.n * DX - inset, sim.cornerZ + sim.n * DX - inset);
    env.uniforms.uTime.value += dt;
    updateCamera(dt, false);

    // Sound: how white the water is round the raft (from the block's speed and the raft's motion).
    const w = raft.water;
    const sp = w ? Math.hypot(w.u, w.v) : 0;
    white += (Math.min(1, Math.max(0, (sp - 2) / 3)) - white) * Math.min(1, dt * 2);
    sound.set(white, Math.hypot(raft.vx, raft.vz));

    // HUD
    hud.time.textContent = fmt(raceTime);
    hud.dist.textContent = `${Math.max(0, Math.round(course.length - lastS))} m`;
    hud.spm.textContent = machine.strokeRate || '–';
    hud.speed.textContent = Math.hypot(raft.vx, raft.vz).toFixed(1);
    const reach = course.reaches.find((r) => lastS >= r.s && lastS < r.s + r.len);
    hud.reach.textContent = reach?.name ?? '';
    hud.auto.classList.toggle('on', machine.auto);

    if (!finished && lastS > course.length - 25) {
      finished = true;
      $('#finish-time').textContent = fmt(raceTime);
      $('#finish').hidden = false;
    }

    renderer.render(scene, camera);
    frames++;
    if (!q.has('shot')) requestAnimationFrame(frame);
  }

  window.__game = { course, world, sim, get raft() { return raft; }, machine, controls, camera, renderer, frame, stats: () => ({ frames, simMs }) };
  if (q.has('shot')) { window.__ready = true; frame(); } else requestAnimationFrame(frame);
}

start().catch((e) => {
  console.error(e);
  status('Could not start: ' + e.message);
  window.__error = e.message;
});
