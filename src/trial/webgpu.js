// Peninnis Head drawn by three.js's WebGPU renderer, to time it and see how it looks before the game moves to it
// (docs/plans/webgpu.md). ?way=webgl draws the same with WebGL 2 by the same renderer. ?bench stands at each view in turn.
import * as THREE from 'three/webgpu';
import { builtinAOContext, cameraPosition, color, fog, float, mix, mrt, mx_noise_float, normalView, output, pass, positionWorld, positionWorldDirection, rangeFogFactor, screenUV, time, transformNormalToView, vec3, velocity } from 'three/tsl';
import { ao } from 'three/addons/tsl/display/GTAONode.js';
import { traa } from 'three/addons/tsl/display/TRAANode.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildClose, ready, unpackClose } from '../scilly/close-build.js';
import { boulder, rand } from './rock.js';
import { stoneMaterial } from './stone.js';

const q = new URLSearchParams(location.search), base = import.meta.env.BASE_URL, $ = (id) => document.getElementById(id);
const gl = q.get('way') === 'webgl', plain = q.has('plain'), SQUARES = [42, 43, 44, 45].flatMap((i) => [40, 41, 42, 43].map((j) => [i, j]));
const VIEWS = [
  ['From a gig, 100 m off', [1190, 3, 800], [1100, 10, 690]],
  ['Close under the rocks', [1128, 5, 742], [1100, 9, 700]],
  ['Out at sea, 600 m', [1500, 3, 1300], [1080, 12, 660]],
  ['From the air', [1350, 180, 1050], [1050, 10, 620]],
];
const LEVELS = [[60, 6], [30, 15], [12, 45], [5, 150], [2, Infinity]]; // boulders: cuts to an edge, and how far off each is used, for a stone 1 m across on a screen 1080 tall
const say = (t) => { $('line').textContent = t; };
const link = (text, params, on) => { const a = document.createElement('a'); a.textContent = text; a.href = `?${new URLSearchParams(params)}`; a.setAttribute('aria-current', on); return a; };
const now = { ...(gl ? { way: 'webgl' } : {}), ...(plain ? { plain: 1 } : {}) };
const without = (k) => { const o = { ...now }; delete o[k]; return o; };
$('ways').append(link('WebGPU', without('way'), !gl), link('WebGL 2', { ...now, way: 'webgl' }, gl), link('Contact shade and smooth edges', plain ? without('plain') : { ...now, plain: 1 }, !plain), link('Time it', { ...now, bench: 1 }, q.has('bench')));

async function start() {
  if (!gl && !navigator.gpu) { say('This browser has no WebGPU. Try the WebGL 2 button, or Chrome.'); return; }
  const renderer = new THREE.WebGPURenderer({ antialias: plain, forceWebGL: gl, trackTimestamp: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(+(q.get('dpr') ?? Math.min(devicePixelRatio, 2))); renderer.setSize(innerWidth, innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  document.body.prepend(renderer.domElement);
  await renderer.init();
  if (!gl && !renderer.backend.isWebGPUBackend) { say('WebGPU would not start on this machine.'); return; }
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.3, 6000), sunward = new THREE.Vector3(0.5, 0.55, 0.62).normalize();
  const haze = color(0xa9c4d6), sky = (h) => mix(haze, color(0x3d74b8), h.max(0).pow(0.55));
  scene.fogNode = fog(haze, rangeFogFactor(600, 9000));
  scene.backgroundNode = sky(positionWorldDirection.y);
  const sun = new THREE.DirectionalLight(0xffeed8, 4.2), phone = matchMedia('(pointer: coarse)').matches;
  sun.position.set(1090, 0, 660).addScaledVector(sunward, 600); sun.target.position.set(1090, 0, 660); sun.castShadow = true;
  sun.shadow.mapSize.setScalar(phone ? 2048 : 4096); Object.assign(sun.shadow.camera, { left: -260, right: 260, top: 260, bottom: -260, near: 100, far: 1100 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.12;
  sun.shadow.autoUpdate = false; sun.shadow.needsUpdate = true;
  scene.add(sun, sun.target, new THREE.HemisphereLight(0xbcd6f2, 0x5b5648, 1.5));

  say('Fetching the headland…');
  const [list, image, stones] = await Promise.all([fetch(`${base}scilly/close.json`).then((r) => r.json()), fetch(`${base}scenery/ground.webp`).then((r) => r.blob()).then(createImageBitmap), fetch(`${base}scenery/rocks.bin`).then((r) => r.arrayBuffer()).then((b) => new Int16Array(b))]);
  await ready;
  const colour = new THREE.Texture(image); Object.assign(colour, { colorSpace: THREE.SRGBColorSpace, flipY: false, needsUpdate: true });
  const ground = stoneMaterial(colour, true), rock = stoneMaterial(colour, false);
  const has = new Set(list.patches.map(String));
  await Promise.all(SQUARES.filter((s) => has.has(String(s))).map(async ([i, j]) => {
    const h = await unpackClose(new Uint8Array(await (await fetch(`${base}scilly/close/${i}_${j}.bin`)).arrayBuffer()), list.step), a = buildClose(h, 0.08), n = a.position.length / 4;
    const pos = new Float32Array(n * 3); for (let k = 0; k < n; k++) for (let c = 0; c < 3; c++) pos[k * 3 + c] = a.position[k * 4 + c] * a.unit;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(a.normal, 4, true)); g.setIndex(new THREE.BufferAttribute(a.index, 1));
    const mesh = new THREE.Mesh(g, ground); mesh.position.set(i * 256 - 10240, 0, j * 256 - 10240); mesh.castShadow = mesh.receiveShadow = true; scene.add(mesh);
  }));

  say('Cutting the boulders…'); await new Promise((r) => { setTimeout(r, 20); });
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler(), placed = [];
  for (let i = 0; i < stones.length; i += 5) { // as src/scenery/rocks.js places them
    const x = stones[i] / 2, z = stones[i + 1] / 2;
    if (x < 512 || x > 1536 || z < 0 || z > 1024) continue;
    const proud = stones[i + 3] / 10, r = stones[i + 4] / 10, h = Math.min(4.5, Math.max(proud * 1.25, r * 0.55));
    P.set(x, stones[i + 2] / 10 + 0.1 - h, z); Q.setFromEuler(E.set((rand(i) - 0.5) * 0.3, rand(i + 1) * 6.28, (rand(i + 2) - 0.5) * 0.3)); S.set(r * (0.9 + 0.35 * rand(i + 3)), h, r * (0.75 + 0.3 * rand(i + 4)));
    placed.push({ at: P.clone(), size: Math.max(r, h) * 2, kind: i % 3, m: M.compose(P, Q, S).clone() });
  }
  const sets = [0, 1, 2].map((kind) => LEVELS.map(([cuts]) => {
    const mesh = new THREE.InstancedMesh(boulder(3 + kind * 7, cuts), rock, placed.length); mesh.count = 0; mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(mesh); return mesh;
  }));
  const was = new THREE.Vector3(Infinity);
  const choose = () => { // which boulder is drawn how finely
    if (camera.position.distanceToSquared(was) < 4) return;
    was.copy(camera.position); for (const s of sets) for (const m of s) m.count = 0;
    const scale = 1080 / renderer.domElement.height;
    for (const b of placed) { const d = (b.at.distanceTo(was) / b.size) * scale, l = LEVELS.findIndex(([, reach]) => d < reach), m = sets[b.kind][l]; m.setMatrixAt(m.count++, b.m); }
    for (const s of sets) for (const m of s) { m.visible = m.count > 0; m.instanceMatrix.needsUpdate = true; }
    sun.shadow.needsUpdate = true;
  };

  const water = new THREE.MeshStandardNodeMaterial({ roughness: 0.18, metalness: 0 }), w = positionWorld.xz; // a stand-in, not the game's sea
  const swell = vec3(mx_noise_float(vec3(w.mul(0.35), time.mul(0.5))).add(mx_noise_float(vec3(w.mul(1.3), time)).mul(0.5)).mul(0.13), float(1), mx_noise_float(vec3(w.mul(0.35).add(40), time.mul(0.5))).mul(0.13)).normalize();
  water.colorNode = vec3(0.008, 0.045, 0.06); water.normalNode = transformNormalToView(swell);
  const back = positionWorld.sub(cameraPosition).normalize(), mirror = back.reflect(swell); // the sky in it; the land is not
  water.emissiveNode = sky(mirror.y.abs()).mul(float(1).sub(back.negate().dot(swell).max(0)).pow(5).mul(0.98).add(0.02));
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(12000, 12000).rotateX(-Math.PI / 2), water); sea.position.set(1000, -0.4, 700); scene.add(sea);

  let pipeline = null;
  if (!plain) {
    const before = pass(scene, camera); before.setMRT(mrt({ output: normalView, velocity }));
    const depth = before.getTextureNode('depth'), shade = ao(depth, before.getTextureNode(), camera); shade.radius.value = 1.2; shade.resolutionScale = 0.5;
    const full = pass(scene, camera); full.contextNode = builtinAOContext(shade.getTextureNode().sample(screenUV).r);
    pipeline = new THREE.RenderPipeline(renderer); pipeline.outputNode = traa(full, depth, before.getTextureNode('velocity'), camera);
  }
  const controls = new OrbitControls(camera, renderer.domElement);
  const stand = ([, eye, to]) => { camera.position.fromArray(eye); controls.target.fromArray(to); controls.update(); };
  stand(VIEWS[+(q.get('view') ?? 0)]);
  addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });

  const middle = (a) => (a.length ? a.slice().sort((x, y) => x - y)[a.length >> 1] : null), ms = (v) => (v === null ? 'not given' : `${v.toFixed(1)} ms`);
  const info = renderer.backend.device?.adapterInfo ?? {}, name = [info.vendor, info.architecture, info.description].filter(Boolean).join(' ') || 'card not named';
  const heading = `Trial, ${gl ? 'WebGL 2' : 'WebGPU'}, ${plain ? 'no effects' : 'contact shade and smooth edges'}\n${name}, ${renderer.domElement.width} x ${renderer.domElement.height}\n${navigator.userAgent}`;
  let seen = { gap: [], cpu: [], gpu: [] }, last = null, at = q.has('bench') ? 0 : -1, since = null, shown = 0, asking = false; const rows = [];
  const tell = () => `${seen.gap.length ? Math.round(1000 / middle(seen.gap)) : '–'} fps · script ${ms(middle(seen.cpu))} · graphics ${ms(middle(seen.gpu))} · ${renderer.info.render.drawCalls} draws · ${(renderer.info.render.triangles / 1e6).toFixed(2)} M triangles`;
  document.addEventListener('visibilitychange', () => { since = null; last = null; });
  const draw = () => { choose(); if (pipeline) pipeline.render(); else renderer.render(scene, camera); };
  window.__trial = { THREE, scene, stand, draw, camera, renderer, VIEWS };
  if (!q.has('still')) renderer.setAnimationLoop((t) => {
    if (last !== null) seen.gap.push(t - last); last = t;
    const a = performance.now(); controls.update(); draw(); seen.cpu.push(performance.now() - a);
    if (!asking) { asking = true; renderer.resolveTimestampsAsync('render').then((v) => { if (v > 0) seen.gpu.push(v); }).catch(() => {}).finally(() => { asking = false; }); }
    if (at >= 0) {
      if (since === null) { stand(VIEWS[at]); since = t; seen = { gap: [], cpu: [], gpu: [] }; say(`Timing ${at + 1} of ${VIEWS.length}: ${VIEWS[at][0]}`); }
      const spent = t - since;
      if (spent < 3000) seen = { gap: [], cpu: [], gpu: [] };
      if (spent > 8000) { rows.push(`${VIEWS[at][0]}: ${tell()}`); since = null; if (++at === VIEWS.length) { at = -1; done(); } }
    } else if (t - shown > 1000 && !window.__result) { say(tell()); shown = t; seen = { gap: [], cpu: [], gpu: [] }; }
  });
  function done() {
    const text = [heading, ...rows].join('\n'), pre = Object.assign(document.createElement('pre'), { textContent: text }), b = Object.assign(document.createElement('button'), { textContent: 'Copy for Claude' });
    b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; } catch { getSelection().selectAllChildren(pre); b.textContent = 'Selected: copy it by hand'; } });
    say(''); $('line').append(pre, b); window.__result = text;
  }
}
start().catch((e) => { console.error(e); say(`It failed: ${e.message}`); });
