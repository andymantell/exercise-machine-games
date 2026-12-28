// The lifeboats in St Mary's Pool. 17-11 The Whiteheads lies on the RNLI's mooring all year and is launched from there. Fast Afloat Boat 3, the yellow prototype of her class,
// turns up now and then where a photograph shows her. From 1981 to 1997 the station's boat was the Arun class 52-18 Robert Edgar, and at times her sister 52-25 stood in for her.
// What is known, from where, and what is judged: docs/lifeboat.md. Models: tools/close/lifeboat.py, fab3.py and arun.py.
//
// createLifeboat(ctx) resolves to { group, update(camera, sea, time, year), settle(camera) }.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { mirror } from './close.js';

export const MOORING = { x: 408.1, z: -1045.1 }; // OpenStreetMap node "RNLI", an orange buoy, placed from the air
export const LONG = 17.3, LEAD = 2.5, CLEAR = 42; // m: the boat; from her stem to the middle of the buoy; what others keep from the buoy
const FROM = 1998, SEEN = 4000, REACH = 130, FINE = 1.3; // she came in December 1997; m the light one is drawn to, and the full one at detail 1; the least detail that gets it
// Boats that lie where a photograph shows them: x, z is the stem, turn the way she pointed (from +x towards +z), from and to her years, chance how often she is there, drawn once a
// visit, sunk how much deeper her stern sat than the model, instead the boat whose place she takes
const POOL = { long: 15.85, x: 484.6, z: -914.6, turn: (164 * Math.PI) / 180, clear: 28 };
export const VISITORS = [
  { name: 'fab3', title: 'Fast Afloat Boat 3', from: 1991, to: Infinity, long: 17, x: 421.6, z: -1005.6, turn: (177 * Math.PI) / 180, chance: 0.2, clear: 30, sunk: 0.2 },
  { name: 'arun', title: 'Robert Edgar', from: 1981, to: 1997, ...POOL, chance: 1 },
  { name: 'arun25', title: 'A.J.R. & L.G. Uridge', from: 1983, to: 1994, ...POOL, chance: 0.2, instead: 'arun' },
];
// Who lies in the harbour in a year, of those that turned up this visit. all: whatever the year (?lifeboats=all)
export function present(boats, year, all = false) {
  const here = boats.filter((b) => all || (year >= b.from && year <= (b.to ?? Infinity))), out = all ? here.filter((b) => b.instead).map((b) => b.name) : here.map((b) => b.instead);
  return here.filter((b) => !out.includes(b.name));
}
export const visiting = (b, query, luck = Math.random) => (query?.has(b.name) ? query.get(b.name) !== '0' : luck() < b.chance); // ?fab3=1 always, ?fab3=0 never
const PROBES = [[2, 0], [8.6, 0], [15.2, 0], [8.6, 2.6], [8.6, -2.6]]; // where the water is felt, along from her stern and out to starboard
const base = import.meta.env?.BASE_URL ?? './';

// Which way she points, as an angle from +x towards +z: up into the wind, sheering slowly from side to side.
export const heading = (windFrom, t) => (windFrom * Math.PI) / 180 - Math.PI / 2 + 0.09 * Math.sin(t * 0.067) + 0.04 * Math.sin(t * 0.171 + 1);
export const sternAt = (turn) => ({ x: MOORING.x - Math.cos(turn) * (LONG + LEAD), z: MOORING.z - Math.sin(turn) * (LONG + LEAD) });

// Where a boat bound for x, z should go to keep outside her swing.
export function aroundLifeboat(x, z, year) {
  const rings = [{ ...MOORING, clear: CLEAR, from: FROM }, ...VISITORS.map((b) => ({ ...b, x: b.x - (Math.cos(b.turn) * b.long) / 2, z: b.z - (Math.sin(b.turn) * b.long) / 2 }))];
  for (let i = 0; i < 8; i++) for (const c of rings) { // the rings overlap, so out of one can be into another
    const dx = x - c.x, dz = z - c.z, d = Math.hypot(dx, dz) || 1e-6; if (year >= c.from && year <= (c.to ?? Infinity) && d < c.clear) { x = c.x + (dx * c.clear) / d; z = c.z + (dz * c.clear) / d; }
  }
  return { x, z };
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
  const berths = [{ name: 'lifeboat', title: "St Mary's lifeboat", from: FROM }, { name: 'mooring', title: 'lifeboat mooring', from: FROM }, ...VISITORS.filter((b) => visiting(b, ctx.query))];
  const things = berths.map((berth) => {
    const k = { ...berth, at: { x: berth.x ?? MOORING.x, z: berth.z ?? MOORING.z }, lie: { y: null, pitch: 0, roll: 0 }, own: new THREE.Group(), lite: null, full: null, asked: {}, then: [], was: [0, 1, 2].map(() => new THREE.Matrix4()) };
    k.own.name = berth.title; group.add(k.own); return k;
  }), all = ctx.query?.get('lifeboats') === 'all';
  const want = (b, kind) => (b.asked[kind] ??= load(kind === 'full' ? b.name : `${b.name}-lite`, b).then((s) => { b[kind] = s; b.own.add(s); }, (e) => { console.warn(`${b.name}: the ${kind} model did not load`, e); }));
  await Promise.all(present(things, ctx.year ?? 2026, all).map((b) => want(b, 'lite'))); // the race menu can change the year, and brings in others then
  const u = new THREE.Vector3(), up = new THREE.Vector3(), v = new THREE.Vector3(), m = new THREE.Matrix4(); let last = 0;
  const pose = (own, turn, x, z, { y, pitch, roll }) => {
    const c = Math.cos(turn), s = Math.sin(turn); u.set(c, pitch, s).normalize(); v.set(-s, roll, c); up.crossVectors(v, u).normalize(); v.crossVectors(u, up);
    own.position.set(x, y, z); own.quaternion.setFromRotationMatrix(m.makeBasis(u, up, v));
  };
  const update = (camera, sea, t = 0, year = 2026) => {
    const finer = ctx.detail?.finer ?? 1, waits = [], height = sea?.height ? (x, z) => sea.height(x, z, t) : () => 0, wind = heading(sea?.conditions?.wind?.from ?? 240, t), dt = t - last; last = t;
    const here = present(things, year, all);
    for (const b of things) {
      const { own, lie, then, was, at: stem } = b, d = Math.hypot(camera.position.x - stem.x, camera.position.y, camera.position.z - stem.z), near = finer >= FINE && d < REACH * finer;
      own.visible = here.includes(b) && d < SEEN; if (!own.visible) { lie.y = null; continue; }
      if (!b.lite) waits.push(want(b, 'lite')); else b.lite.visible = !(near && b.full);
      if (near && !b.full) waits.push(want(b, 'full'));
      if (b.full) b.full.visible = near;
      if (b.name === 'mooring') {
        const h = (x, z) => height(stem.x + x, stem.z + z), c = Math.cos(wind), s = Math.sin(wind);
        pose(own, wind, stem.x, stem.z, { y: h(0, 0), pitch: (h(c, s) - h(-c, -s)) / 2, roll: (h(-s, c) - h(s, -c)) / 2 });
      } else {
        // a visitor lies as she was photographed, whatever the wind, and only sheers a little about her stem
        const turn = b.long ? b.turn + (heading(0, t) + Math.PI / 2) * 0.35 : wind, at = b.long ? { x: stem.x - Math.cos(turn) * b.long, z: stem.z - Math.sin(turn) * b.long } : sternAt(turn), now = floated(height, at, turn);
        // 40 tonnes do not follow every ripple: she settles towards the water under her over about half a second (estimated)
        const k = lie.y === null || dt < 0 || dt > 1 ? 1 : 1 - Math.exp(-dt / 0.5); for (const q of ['y', 'pitch', 'roll']) lie[q] += (now[q] - lie[q]) * k;
        pose(own, turn, at.x, at.z, { ...lie, pitch: lie.pitch + (b.sunk ?? 0) / LONG, y: lie.y - lie.pitch * PROBES[1][0] - (b.sunk ?? 0) }); // her origin is at the stern
      }
      own.updateMatrixWorld(true); m.copy(own.matrixWorld).invert(); then.forEach((w, i) => was[i].multiplyMatrices(w, m));
    }
    return waits;
  };
  return { group, update, settle: async (camera) => { await Promise.all(update(camera, null, 0, ctx.year)); for (const b of things) b.lie.y = null; } };
}
