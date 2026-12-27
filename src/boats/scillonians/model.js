// Loads a Scillonian: the full model close to, a plainer one far off.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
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
      return g.scene;
    }));
  }
  return cache.get(file);
};

export async function shipModel(file) {
  const [near, far] = await Promise.all([fetchOne(file), fetchOne(`${file}-far`)]);
  const lod = new THREE.LOD();
  lod.addLevel(near.clone(true), 0, 0.05);
  lod.addLevel(far.clone(true), FAR, 0.05);
  return lod;
}
