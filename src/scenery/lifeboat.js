// The St Mary's lifeboat, 17-11 The Whiteheads, afloat on the RNLI's mooring in St Mary's Pool, where she lies all year and is launched from.
// What is known, from where, and what is judged: docs/lifeboat.md. Models: tools/close/lifeboat.py.
//
// createLifeboat(ctx) resolves to { group, update(camera, sea, time, year), settle(camera) }.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { mirror } from './close.js';

export const MOORING = { x: 408.1, z: -1045.1 }; // OpenStreetMap node "RNLI", an orange buoy, placed from the air
export const LONG = 17.3, LEAD = 2.5, CLEAR = 42; // m: the boat; from her stem to the middle of the buoy; what others keep from the buoy
const FROM = 1998, SEEN = 4000, REACH = 130, FINE = 1.3; // she came in December 1997; m the light one is drawn to, and the full one at detail 1; the least detail that gets it
const PROBES = [[2, 0], [8.6, 0], [15.2, 0], [8.6, 2.6], [8.6, -2.6]]; // where the water is felt, along from her stern and out to starboard
const base = import.meta.env?.BASE_URL ?? './';

// Which way she points, as an angle from +x towards +z: up into the wind, sheering slowly from side to side.
export const heading = (windFrom, t) => (windFrom * Math.PI) / 180 - Math.PI / 2 + 0.09 * Math.sin(t * 0.067) + 0.04 * Math.sin(t * 0.171 + 1);
export const sternAt = (turn) => ({ x: MOORING.x - Math.cos(turn) * (LONG + LEAD), z: MOORING.z - Math.sin(turn) * (LONG + LEAD) });

// Where a boat bound for x, z should go to keep outside her swing.
export function aroundLifeboat(x, z, year) {
  const dx = x - MOORING.x, dz = z - MOORING.z, d = Math.hypot(dx, dz) || 1e-6, k = year < FROM || d > CLEAR ? 1 : CLEAR / d;
  return { x: MOORING.x + dx * k, z: MOORING.z + dz * k };
}

// The plane that fits the water under her: its height at her middle, its rise per metre forward and to starboard.
export function floated(height, at, turn) {
  const c = Math.cos(turn), s = Math.sin(turn), [a, m, f, r, l] = PROBES.map(([u, v]) => height(at.x + c * u - s * v, at.z + s * u + c * v));
  return { y: (a + m + f + r + l) / 5, pitch: (f - a) / (PROBES[2][0] - PROBES[0][0]), roll: (r - l) / (PROBES[3][1] * 2) };
}

// The shadow maps of what stands still (app/shade.js) are drawn now and then, and she has moved since. Each point of her is therefore looked up where it was when each map
// was drawn, or she would throw stripes of shadow on herself. was[i] takes a place in the world now to where it was then.
function steady(m, was) {
  const old = m.onBeforeCompile, line = 'shadowWorldPosition = worldPosition +';
  m.onBeforeCompile = (s, r) => {
    old.call(m, s, r); s.uniforms.uWas = { value: was };
    const part = THREE.ShaderChunk.shadowmap_vertex; if (!part.includes(line)) throw new Error('three.js has changed how it looks up shadows: see src/scenery/lifeboat.js');
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uWas[ 3 ];').replace('#include <shadowmap_vertex>', part.replace(line, 'shadowWorldPosition = ( UNROLLED_LOOP_INDEX < 3 ? uWas[ i ] * worldPosition : worldPosition ) +'));
  };
  m.customProgramCacheKey = () => 'lifeboat';
}

export async function createLifeboat(ctx) {
  const group = new THREE.Group(), loader = new GLTFLoader(); group.name = 'lifeboat'; loader.setMeshoptDecoder(MeshoptDecoder);
  const lights = ctx.env.shade?.lights ?? []; // the first map, the boats' own, is drawn every frame
  const load = async (name, { own, then, was }) => {
    const { scene } = await loader.loadAsync(`${base}models/close/${name}.glb`);
    scene.traverse((o) => { if (!o.isMesh) return; o.castShadow = o.receiveShadow = true; mirror(o.material, ctx.env); steady(o.material, was); o.onBeforeShadow = (r, q, c, eye) => { const i = lights.findIndex((l) => l.shadow.camera === eye); if (i < 0) return; (then[i + 1] ??= new THREE.Matrix4()).copy(own.matrixWorld); was[i + 1].identity(); }; for (const t of [o.material.map, o.material.normalMap, o.material.roughnessMap]) if (t) t.anisotropy = 8; });
    return scene;
  };
  const things = await Promise.all(['lifeboat', 'mooring'].map(async (name) => {
    const k = { name, own: new THREE.Group(), lite: null, full: null, asked: null, then: [], was: [0, 1, 2].map(() => new THREE.Matrix4()) }; k.own.name = name === 'mooring' ? 'lifeboat mooring' : "St Mary's lifeboat";
    k.own.add(k.lite = await load(`${name}-lite`, k)); group.add(k.own); return k;
  }));
  const [boat, buoy] = things, u = new THREE.Vector3(), up = new THREE.Vector3(), v = new THREE.Vector3(), m = new THREE.Matrix4(), lie = { y: null, pitch: 0, roll: 0 }; let last = 0;
  const pose = (own, turn, x, z, { y, pitch, roll }) => {
    const c = Math.cos(turn), s = Math.sin(turn); u.set(c, pitch, s).normalize(); v.set(-s, roll, c); up.crossVectors(v, u).normalize(); v.crossVectors(u, up);
    own.position.set(x, y, z); own.quaternion.setFromRotationMatrix(m.makeBasis(u, up, v));
  };
  const update = (camera, sea, t = 0, year = 2026) => {
    const d = Math.hypot(camera.position.x - MOORING.x, camera.position.y, camera.position.z - MOORING.z), finer = ctx.detail?.finer ?? 1, near = finer >= FINE && d < REACH * finer, waits = [];
    group.visible = year >= FROM && d < SEEN; if (!group.visible) return waits;
    for (const k of things) {
      if (near && !k.full) waits.push(k.asked ??= load(k.name, k).then((s) => { k.full = s; s.visible = false; k.own.add(s); }, (e) => { console.warn(`${k.name}: the full model did not load`, e); }));
      if (k.full) k.full.visible = near;
      k.lite.visible = !(near && k.full);
    }
    const turn = heading(sea?.conditions?.wind?.from ?? 240, t), at = sternAt(turn), height = sea?.height ? (x, z) => sea.height(x, z, t) : () => 0, now = floated(height, at, turn);
    // 40 tonnes do not follow every ripple: she settles towards the water under her over about half a second (estimated)
    const dt = t - last, k = lie.y === null || dt < 0 || dt > 1 ? 1 : 1 - Math.exp(-dt / 0.5); last = t; for (const q of ['y', 'pitch', 'roll']) lie[q] += (now[q] - lie[q]) * k;
    pose(boat.own, turn, at.x, at.z, { ...lie, y: lie.y - lie.pitch * PROBES[1][0] }); // her origin is at the stern
    const h = (x, z) => height(MOORING.x + x, MOORING.z + z), c = Math.cos(turn), s = Math.sin(turn);
    pose(buoy.own, turn, MOORING.x, MOORING.z, { y: h(0, 0), pitch: (h(c, s) - h(-c, -s)) / 2, roll: (h(-s, c) - h(s, -c)) / 2 });
    for (const { own, then, was } of things) { own.updateMatrixWorld(true); m.copy(own.matrixWorld).invert(); then.forEach((w, i) => was[i].multiplyMatrices(w, m)); }
    return waits;
  };
  return { group, update, settle: async (camera) => { await Promise.all(update(camera, null, 0, ctx.year)); lie.y = null; } };
}
