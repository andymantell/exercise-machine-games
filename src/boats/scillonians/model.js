// Loads a Scillonian: the full model close to, a plainer one far off.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { rig } from '../ensign.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);
const cache = new Map();
const FAR = 350; // m: beyond this her rails and fittings are finer than a pixel

// Laid on the plating a couple of centimetres off it, so far away they need help to stay in front of it.
const LAID_ON = /^(glass|band|trim|grille|lettering|logo_|light_|black|crest_|yellow|funnel_flag|dodger)/;

const fetchOne = (file) => {
  if (!cache.has(file)) {
    cache.set(file, loader.loadAsync(`${import.meta.env?.BASE_URL ?? './'}models/scillonians/${file}.glb`).then((g) => {
      g.scene.traverse((o) => {
        if (!o.isMesh) return;
        const m = o.material;
        if (LAID_ON.test(m.name)) { m.polygonOffset = true; m.polygonOffsetFactor = m.polygonOffsetUnits = /^(glass|lettering|funnel_flag|crest_[^e])/.test(m.name) ? -4 : -2; }
        o.castShadow = o.receiveShadow = true;
      });
      rig(g.scene); return g.scene;
    }));
  }
  return cache.get(file);
};

// Rust and grime: a picture that multiplies her paint, laid on by the texture coordinates in the model (tools/scillonians/wear.py).
const worn = new Map();
function wearPicture(name) {
  const small = globalThis.matchMedia?.('(pointer: coarse)').matches ? '-small' : '';
  if (!worn.has(name)) {
    worn.set(name, new THREE.TextureLoader().loadAsync(`${import.meta.env?.BASE_URL ?? './'}models/scillonians/${name}${small}.webp`).then((t) => {
      t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      return t;
    }, (e) => { console.error(`${name} did not load; she stays clean`, e); return null; }));
  }
  return worn.get(name);
}

export async function shipModel(file, wear = null) {
  const [near, far, map] = await Promise.all([fetchOne(file), fetchOne(`${file}-far`), wear && wearPicture(wear)]);
  if (map) for (const g of [near, far]) g.traverse((o) => { if (o.isMesh && o.geometry.attributes.uv && !o.material.map) { o.material.map = map; o.material.needsUpdate = true; } });
  const lod = new THREE.LOD();
  lod.addLevel(near.clone(true), 0, 0.05);
  lod.addLevel(far.clone(true), FAR, 0.05);
  return lod;
}
