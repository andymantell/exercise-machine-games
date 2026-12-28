// The things modelled in Blender (tools/close): each with real thickness, scanned surfaces and its own pictures. A light version made from the same model
// stands there on every machine; one that has power to spare changes to the full one when the eye comes near.
//
// createClose(ctx, heightAt) resolves to { group, update(camera), settle(camera) }.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { SKY_GLSL } from '../sea/sky.js';

// name, where its origin stands (the stern of a boat, a gable of the hut), where it points from +x towards +z. y: its ground, when that is levelled; else it is laid on the land.
// Read off the photograph from Cruthers Hill, the place of each found by meeting its pixels with the ground: good to about half a metre across the view and a metre along it.
export const PLACES = [
  { name: 'hut', x: 3010.6, z: -5271.5, turn: Math.atan2(-2.6, 5), y: 5.5, long: 5.64 },
  { name: 'workboat', x: 3004.6, z: -5252.5, turn: -2.92, long: 6.6 },
  { name: 'clinker', x: 2998.6, z: -5264.6, turn: -1.5, long: 5 },
  { name: 'white', x: 2995.5, z: -5256.0, turn: 2.88, long: 4.4 },
  { name: 'covered', x: 3000.4, z: -5271.3, turn: 1.0, long: 4.2 },
  { name: 'cradle', x: 3001.0, z: -5257.65, turn: -2.86, long: 7.4 },
  { name: 'cart', x: 3010.4, z: -5264.0, turn: -2.33, long: 2.4 },
  { name: 'trailer', x: 2997.4, z: -5266.5, turn: -2.4, long: 4.2 },
  { name: 'inflatable', x: 3007.5, z: -5247.05, turn: 3.03, long: 2.3 },
];
const SEEN = 2500, REACH = 90, FINE = 1.3; // m: how far the light one is drawn; and the full one, at detail 1; the least detail that gets full ones at all
const base = import.meta.env?.BASE_URL ?? './';

// How it lies: ends and sides on the ground beneath.
export function lay({ x, z, turn, y, long }, heightAt) {
  const u = new THREE.Vector3(Math.cos(turn), 0, Math.sin(turn)), v = new THREE.Vector3(-u.z, 0, u.x), at = new THREE.Vector3(x, y ?? 0, z);
  if (y === undefined) {
    const h = (a, b) => heightAt(x + u.x * a + v.x * b, z + u.z * a + v.z * b), a0 = long * 0.12, a1 = long * 0.78, w = 0.9, aft = (h(a0, w) + h(a0, -w)) / 2, fore = (h(a1, w) + h(a1, -w)) / 2;
    u.y = (fore - aft) / (a1 - a0); v.y = (h(a0, w) + h(a1, w) - h(a0, -w) - h(a1, -w)) / (4 * w); at.y = aft - u.y * a0;
  }
  u.normalize(); const up = new THREE.Vector3().crossVectors(v, u).normalize(); v.crossVectors(u, up);
  return new THREE.Matrix4().makeBasis(u, up, v).setPosition(at);
}

// Smooth things mirror the sky that is there (sea/sky.js), and the ground below it.
export function mirror(m, env) {
  m.onBeforeCompile = (s) => {
    if (!env.sky) return;
    Object.assign(s.uniforms, env.sky);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${SKY_GLSL}`).replace('#include <lights_fragment_end>', `
      { vec3 rv = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix); rv = normalize(mix(rv, inverseTransformDirection(normal, viewMatrix), material.roughness * material.roughness));
        float lod = 1.0 + 7.0 * sqrt(material.roughness), soft = 0.03 + 0.5 * material.roughness;
        vec3 low = skyLod(vec3(rv.x, 0.03, rv.z), 6.0) * vec3(0.30, 0.27, 0.20), seen = mix(low, skyLod(normalize(vec3(rv.x, max(rv.y, 0.02), rv.z)), lod), smoothstep(-soft, soft, rv.y));
        radiance += seen; }
      #include <lights_fragment_end>`);
  };
  return m;
}

export async function createClose(ctx, heightAt) {
  const group = new THREE.Group(), loader = new GLTFLoader(), files = new Map(); group.name = 'close';
  loader.setMeshoptDecoder(MeshoptDecoder);
  const load = (name) => {
    if (!files.has(name)) files.set(name, loader.loadAsync(`${base}models/close/${name}.glb`).then((g) => {
      g.scene.traverse((o) => { if (!o.isMesh) return; o.castShadow = o.receiveShadow = true; mirror(o.material, ctx.env); for (const t of [o.material.map, o.material.normalMap, o.material.roughnessMap]) if (t) t.anisotropy = 8; });
      return g.scene;
    }));
    return files.get(name);
  };
  const place = (scene, matrix) => { const o = scene.clone(); o.matrix.copy(matrix); o.matrixAutoUpdate = false; o.updateMatrixWorld(true); o.traverse((k) => { k.matrixAutoUpdate = false; }); o.updateMatrixWorld = () => {}; group.add(o); return o; };
  const one = async (p) => {
    const matrix = lay(p, heightAt);
    try { return { ...p, matrix, lite: place(await load(`${p.name}-lite`), matrix), full: null, asked: null }; } catch (e) { console.warn(`${p.name}: no model, so it is left out`, e); return null; } // the game goes on without it
  };
  const things = (await Promise.all(PLACES.map(one))).filter(Boolean);
  const update = (camera) => {
    const finer = ctx.detail?.finer ?? 1, waits = [];
    for (const t of things) {
      const d = Math.hypot(camera.position.x - t.x, camera.position.y - t.matrix.elements[13], camera.position.z - t.z), near = finer >= FINE && d < REACH * finer;
      if (near && !t.full) waits.push(t.asked ??= load(t.name).then((s) => { t.full = place(s, t.matrix); t.full.visible = false; }, (e) => { console.warn(`${t.name}: the full model did not load`, e); }));
      if (t.full) t.full.visible = near;
      t.lite.visible = d < SEEN && !(near && t.full);
    }
    return waits;
  };
  return { group, update, settle: async (camera) => { await Promise.all(update(camera)); update(camera); } };
}
