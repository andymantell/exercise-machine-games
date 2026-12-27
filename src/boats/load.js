// Loads a boat's model in the livery she wore in a given year. Until a boat has a model she gets a plain hull of
// her own length and beam, so a race can be laid out before the models are in.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { liveryFor } from './schema.js';
import { placeholderHull } from './placeholder.js';

const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);
const cache = new Map(); // url -> Promise<Object3D>
const base = import.meta.env?.BASE_URL ?? './';

const fetchModel = (url) => {
  if (!cache.has(url)) cache.set(url, loader.loadAsync(base + url).then((g) => g.scene));
  return cache.get(url);
};

// Returns an Object3D: bow towards +Z, origin amidships at the waterline. Safe to add to the scene more than once
// (each call is its own copy; geometry is shared).
export async function loadBoat(b, year = new Date().getFullYear()) {
  const livery = liveryFor(b, year);
  const url = livery?.url ?? b.model?.url;
  let object;
  try {
    object = url ? (await fetchModel(url)).clone(true) : b.model?.build ? await b.model.build({ year, livery }) : placeholderHull(b);
  } catch (e) {
    console.error(`${b.name}: her model did not load, drawing a plain hull`, e);
    object = placeholderHull(b);
  }
  object.name = b.id;
  if (livery?.colours) paint(object, livery.colours);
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
