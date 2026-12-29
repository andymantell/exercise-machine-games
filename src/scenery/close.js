// The things modelled in Blender (tools/close): each with real thickness, scanned surfaces and its own pictures. A light version made from the same model
// stands there on every machine; one that has power to spare changes to the full one when the eye comes near.
//
// createClose(ctx, heightAt) resolves to { group, stands, update(camera), settle(camera) }. stands: the ground each covers, for the grass to keep off.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { SKY_GLSL } from '../sea/sky.js';

// name, where its origin stands (the stern of a boat, a gable of the hut), where it points from +x towards +z. y: its ground, when that is levelled or known from the 1 m survey,
// with rise and lean, how much it climbs forward and to its right (m a metre); else it is laid on the land as known when the game starts, 8 m cells, which only suits level places. since: the first year it could be there. pale: the share of light the ground round it sends back, where that is sand or concrete.
// Read off the photograph from Cruthers Hill, the place of each found by meeting its pixels with the ground: good to about half a metre across the view and a metre along it.
const KAYAKS = [ // colour, the middle of it, which way it points, and how steeply it is stood on end
  [0xf0bd1c, 2993.2, -5270.4, 1.33],
  [0x2f69ad, 2992.5, -5270.3, 1.2],
  [0x9ed65a, 2990.9, -5270.7, 1.16],
  [0x2f9fc8, 2990.4, -5269.2, 1.1],
  [0x8cc6ea, 2989.4, -5268.6, 1.16],
  [0xf4f4f0, 3002.3, -5274.7, 1.0],
  [0xecdfc0, 3000.3, -5273.5, 1.17],
  [0x2f9fc8, 3001.4, -5241.2, 0.25, 1.2],
  [0xd84a78, 3030.9, -5238.4, 0.3],
  [0xd84a78, 3031.3, -5239.2, 0.35],
  [0x8cc6ea, 3031.4, -5241.2, 0.4],
  [0x2f9fc8, 3032.0, -5242.0, 0.35],
  [0xee5a28, 3045.6, -5252.4, 1.0],
  [0xee5a28, 3046.2, -5252.8, 1.03],
  [0xee5a28, 3046.8, -5253.2, 1.06],
  [0xee5a28, 3047.5, -5253.7, 1.09],
  [0xee5a28, 3048.1, -5254.1, 1.12],
  [0xee5a28, 3048.7, -5254.5, 1.15],
  [0x2f69ad, 357.6, -580.6, -1.0], // two on the beach below the Karma hotel
  [0xf0bd1c, 356.8, -580.4, -1.0],
];
export const PLACES = [
  { name: 'hut', x: 3010.6, z: -5271.5, turn: Math.atan2(-2.6, 5), y: 5.5, long: 5.64 },
  { name: 'stoneshed', x: 3018.45, z: -5257.7, turn: 0.5386, y: 7.15, long: 9.55 },
  { name: 'boardsheds', x: 3023.5, z: -5262.9, turn: 0.765, y: 7.25, long: 10.4 },
  { name: 'workboat', x: 3004.6, z: -5252.5, turn: -2.92, long: 6.6 },
  { name: 'clinker', x: 2998.6, z: -5264.6, turn: -1.5, long: 5 },
  { name: 'white', x: 2995.5, z: -5256.0, turn: 2.88, long: 4.4 },
  { name: 'covered', x: 3000.4, z: -5271.3, turn: 1.0, long: 4.2 },
  { name: 'cradle', x: 3001.0, z: -5257.65, turn: -2.86, long: 7.4 },
  { name: 'cart', x: 3010.4, z: -5264.0, turn: -2.33, long: 2.4 },
  { name: 'trailer', x: 2997.4, z: -5266.5, turn: -2.4, long: 4.2 },
  { name: 'inflatable', x: 3007.5, z: -5247.05, turn: 3.03, long: 2.3 },
  { name: 'skip', x: 3003.85, z: -5236.73, turn: 2.552, y: 6.58, long: 1 },
  ...KAYAKS.map(([tint, x, z, turn, end = 0]) => ({ name: 'kayak', tint, end, turn, long: 3.4, x: x - Math.cos(turn) * Math.cos(end) * 1.7, z: z - Math.sin(turn) * Math.cos(end) * 1.7 })),
  // The old Zetor, in the gap where the track from St Martin's campsite comes down through the dunes to the beach, and the campsite's Ford 1920 with its trailer at the
  // landward end of Lower Town Quay, clear of spring tides (docs/tractors.md). Their origins are under their (back) axles.
  { name: 'zetor', x: 2039.1, z: -5958.2, turn: -1.405, y: 6.585, rise: 0.20, lean: -0.01, pale: 0.4 },
  { name: 'ford', x: 1458.38, z: -6181.27, turn: 0.342, y: 3.317, rise: 0.145, lean: -0.032, pale: 0.3, since: 1987 },
  { name: 'bagtrailer', x: 1455.2, z: -6182.4, turn: 0.342, y: 2.956, rise: 0.096, lean: -0.027, pale: 0.3, since: 1987 },
];
const SEEN = 2500, REACH = 90, FINE = 1.3; // m: how far the light one is drawn; and the full one, at detail 1; the least detail that gets full ones at all
const base = import.meta.env?.BASE_URL ?? './';

// How it lies: ends and sides on the ground beneath.
export function lay({ x, z, turn, y, long, rise = 0, lean = 0, end = 0 }, heightAt) {
  const u = new THREE.Vector3(Math.cos(turn), 0, Math.sin(turn)), v = new THREE.Vector3(-u.z, 0, u.x), at = new THREE.Vector3(x, y ?? 0, z);
  u.y = rise; v.y = lean;
  if (y === undefined) {
    const h = (a, b) => heightAt(x + u.x * a + v.x * b, z + u.z * a + v.z * b), a0 = long * 0.12, a1 = long * 0.78, w = 0.9, aft = (h(a0, w) + h(a0, -w)) / 2, fore = (h(a1, w) + h(a1, -w)) / 2;
    u.y = (fore - aft) / (a1 - a0); v.y = (h(a0, w) + h(a1, w) - h(a0, -w) - h(a1, -w)) / (4 * w); at.y = aft - u.y * a0;
  }
  u.normalize(); const up = new THREE.Vector3().crossVectors(v, u).normalize(); v.crossVectors(u, up); if (end) { const w = u.clone(); u.multiplyScalar(Math.cos(end)).addScaledVector(up, Math.sin(end)); up.multiplyScalar(Math.cos(end)).addScaledVector(w, -Math.sin(end)); }
  return new THREE.Matrix4().makeBasis(u, up, v).setPosition(at);
}

// The ground a thing covers: the middle of its box, which way it points, and half its length and width: { x, z, u: [x, z], a, b }, m.
export function stand(matrix, box) {
  const c = box.getCenter(new THREE.Vector3()).applyMatrix4(matrix), e = matrix.elements, l = Math.hypot(e[0], e[2]) || 1, s = box.getSize(new THREE.Vector3());
  return { x: c.x, z: c.z, u: [e[0] / l, e[2] / l], a: (s.x * l + s.y * Math.hypot(e[4], e[6])) / 2, b: s.z / 2 };
}
// How far x, z is from the nearest of them: m, 0 on one.
export function offStands(stands, x, z) {
  let best = Infinity;
  for (const s of stands) { const dx = x - s.x, dz = z - s.z, p = Math.abs(dx * s.u[0] + dz * s.u[1]) - s.a, q = Math.abs(dz * s.u[0] - dx * s.u[1]) - s.b; best = Math.min(best, Math.hypot(Math.max(0, p), Math.max(0, q))); }
  return best;
}

// Smooth things mirror the sky that is there (sea/sky.js), and the ground below it.
export function mirror(m, env, pale = 0) { // pale: light thrown up on it by bright ground, as a share of what falls there
  if (pale) m.customProgramCacheKey = () => `mirror ${pale}`;
  m.onBeforeCompile = (s) => {
    if (!env.sky) return;
    Object.assign(s.uniforms, env.sky); if (pale) for (const k of ['uSunDir', 'uSunColor', 'uSkyHorizon', 'uSkyTop']) s.uniforms[k] = env.uniforms[k];
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${SKY_GLSL}${pale ? 'uniform vec3 uSunDir, uSunColor, uSkyHorizon, uSkyTop;' : ''}`).replace('#include <lights_fragment_end>', `
      { vec3 rv = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix); rv = normalize(mix(rv, inverseTransformDirection(normal, viewMatrix), material.roughness * material.roughness));
        float lod = 1.0 + 7.0 * sqrt(material.roughness), soft = 0.03 + 0.5 * material.roughness;
        vec3 low = skyLod(vec3(rv.x, 0.03, rv.z), 6.0) * vec3(0.30, 0.27, 0.20), seen = mix(low, skyLod(normalize(vec3(rv.x, max(rv.y, 0.02), rv.z)), lod), smoothstep(-soft, soft, rv.y));
        radiance += seen;${pale ? `
        reflectedLight.indirectDiffuse += BRDF_Lambert(material.diffuseColor) * ${pale.toFixed(2)} * (0.5 - 0.5 * inverseTransformDirection(normal, viewMatrix).y) * (uSunColor * max(uSunDir.y, 0.0) * 0.7 + 3.14 * mix(uSkyHorizon, uSkyTop, 0.5));` : ''} }
      #include <lights_fragment_end>`);
  };
  return m;
}

export async function createClose(ctx, heightAt) {
  const group = new THREE.Group(), loader = new GLTFLoader(), files = new Map(); group.name = 'close';
  loader.setMeshoptDecoder(MeshoptDecoder);
  const load = (name) => {
    if (!files.has(name)) files.set(name, loader.loadAsync(`${base}models/close/${name}.glb`).then((g) => {
      g.scene.traverse((o) => { if (!o.isMesh) return; o.castShadow = o.receiveShadow = !o.material.transparent; mirror(o.material, ctx.env, PLACES.find((p) => p.name === name.replace('-lite', '')).pale); for (const t of [o.material.map, o.material.normalMap, o.material.roughnessMap]) if (t) t.anisotropy = 8; });
      return g.scene;
    }));
    return files.get(name);
  };
  const tints = new Map(), dyed = (m, tint) => { const k = `${m.uuid} ${tint}`; if (!tints.has(k)) { const d = mirror(m.clone(), ctx.env); d.color.multiply(new THREE.Color(tint)); tints.set(k, d); } return tints.get(k); }; // one white model in many colours
  const place = (scene, matrix, tint) => { const o = scene.clone(); if (tint) o.traverse((k) => { if (k.isMesh) k.material = dyed(k.material, tint); }); o.matrix.copy(matrix); o.matrixAutoUpdate = false; o.updateMatrixWorld(true); o.traverse((k) => { k.matrixAutoUpdate = false; }); o.updateMatrixWorld = () => {}; group.add(o); return o; };
  const one = async (p) => {
    const matrix = lay(p, heightAt);
    try { const s = await load(`${p.name}-lite`); return { ...p, matrix, box: new THREE.Box3().setFromObject(s), lite: place(s, matrix, p.tint), full: null, asked: null }; } catch (e) { console.warn(`${p.name}: no model, so it is left out`, e); return null; } // the game goes on without it
  };
  const things = (await Promise.all(PLACES.map(one))).filter(Boolean);
  const update = (camera) => {
    const finer = ctx.detail?.finer ?? 1, waits = [];
    for (const t of things) {
      const d = Math.hypot(camera.position.x - t.x, camera.position.y - t.matrix.elements[13], camera.position.z - t.z), here = (ctx.year ?? 9999) >= (t.since ?? 0), near = here && finer >= FINE && d < REACH * finer;
      if (near && !t.full) waits.push(t.asked ??= load(t.name).then((s) => { t.full = place(s, t.matrix, t.tint); t.full.visible = false; }, (e) => { console.warn(`${t.name}: the full model did not load`, e); }));
      if (t.full) t.full.visible = near;
      t.lite.visible = here && d < SEEN && !(near && t.full);
    }
    return waits;
  };
  const stands = things.map((t) => stand(t.matrix, t.box));
  return { group, stands, update, settle: async (camera) => { await Promise.all(update(camera)); update(camera); } };
}
