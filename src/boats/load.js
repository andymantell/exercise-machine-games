// Loads a boat's model in the livery she wore in a given year. Until a boat has a model she gets a plain hull of
// her own length and beam, so a race can be laid out before the models are in.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { liveryFor } from './schema.js';
import { placeholderHull } from './placeholder.js';
import { mirror } from '../scenery/close.js';

const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);
const cache = new Map(); // url -> Promise<Object3D>
const base = import.meta.env?.BASE_URL ?? './';

// Shadows, and the lid that keeps the sea out of an open boat (docs/conventions.md "Open boats and the sea").
const lid = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide });
const flying = { value: 0 };
// The ensign streams from its staff: the picture's u runs from hoist to fly.
function fly(m) {
  m.onBeforeCompile = (s) => {
    s.uniforms.uFlag = flying;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uFlag;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      transformed.x += uv.x * (0.07 * sin(uv.x * 7.0 - uFlag * 7.0) + 0.03 * sin(uv.x * 13.0 + uv.y * 3.0 - uFlag * 11.0)) / length(modelMatrix[0].xyz);`);
  };
}
function ready(scene) {
  scene.traverse((o) => {
    if (!o.isMesh) return;
    if (o.material.name === 'ensign') { fly(o.material); o.onBeforeRender = () => { flying.value = performance.now() / 1000; }; }
    if (o.name === 'watermask') { o.material = lid; o.renderOrder = 1; } else o.castShadow = o.receiveShadow = !o.material.transparent;
  });
  return scene;
}

const fetchModel = (url) => {
  if (!cache.has(url)) cache.set(url, loader.loadAsync(base + url).then((g) => ready(g.scene)));
  return cache.get(url);
};

// A boat modelled in full (tools/close) has two files: a light one, model.url, drawn everywhere, and model.fine, which takes its place while the eye is near on a
// machine with power to spare. main.js says what machine this is: { detail, env }.
const REACH = 90, FINE = 1.3; // m, at detail 1; the least detail that gets the fine one at all (as scenery/close.js)
let world = null;
export const setWorld = (ctx) => { world = ctx; };
const near = new THREE.Vector3();
export const wantsFine = (distance, finer) => finer >= FINE && distance < REACH * finer;

function withFine(lite, url, dress) {
  const both = new THREE.Group(); both.add(lite);
  let fine = null, asked = false;
  const look = (renderer, scene, camera) => { // when either is drawn; what it changes shows from the next frame on
    const want = wantsFine(both.getWorldPosition(near).distanceTo(camera.position), world?.detail?.finer ?? 1);
    if (want && !asked) {
      asked = true;
      fetchModel(url).then((scene) => { fine = scene.clone(true); fine.visible = false; both.add(fine); watch(fine); }, (e) => console.error(`${url} did not load; the light model stays`, e));
    }
    if (fine && fine.visible !== want) { fine.visible = want; lite.visible = !want; }
  };
  const watch = (o) => o.traverse((k) => {
    if (!k.isMesh) return;
    k.onBeforeRender = look; if (world) mirror(k.material, world.env); dress?.(k, o === fine);
    for (const t of [k.material.map, k.material.normalMap, k.material.roughnessMap]) if (t) t.anisotropy = 8;
  });
  watch(lite);
  return both;
}

// Returns an Object3D: bow towards +Z, origin amidships at the waterline. Safe to add to the scene more than once
// (each call is its own copy; geometry is shared). dress(mesh, fine) sees every mesh as it comes, to change how it is drawn.
export async function loadBoat(b, year = new Date().getFullYear(), dress = null) {
  const livery = liveryFor(b, year);
  const url = livery?.url ?? b.model?.url;
  let object;
  try {
    object = url ? (await fetchModel(url)).clone(true) : b.model?.build ? await b.model.build({ year, livery, fine: (world?.detail?.finer ?? 1) >= FINE }) : placeholderHull(b);
  } catch (e) {
    console.error(`${b.name}: her model did not load, drawing a plain hull`, e);
    object = placeholderHull(b);
  }
  const fine = livery?.url ? livery.fine : b.model?.fine;
  if (fine) object = withFine(object, fine, dress);
  object.name = b.id;
  if (livery?.colours) paint(object, livery.colours);
  if (!fine && dress) object.traverse((o) => { if (o.isMesh) dress(o, false); });
  return object;
}

// Set the colours of the materials a livery names, on copies, so two boats of one model can differ.
function paint(object, colours) {
  const done = new Map();
  const one = (m) => {
    if (!m || !(m.name in colours)) return m;
    if (!done.has(m)) { const c = m.clone(); c.color = new THREE.Color(colours[m.name]); done.set(m, c); }
    return done.get(m);
  };
  object.traverse((o) => { if (o.isMesh) o.material = Array.isArray(o.material) ? o.material.map(one) : one(o.material); });
}
