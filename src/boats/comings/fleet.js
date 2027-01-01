// How a boat that is under way is drawn: a yacht with her own sails, or a fishing boat with her pots. Models: public/models/close/way-*.glb and moor-fishing.glb. Nobody is to be seen aboard (Andy, 2027-01-01: no people).
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { DYE, mirror } from '../../scenery/close.js';
import { loadBoat } from '../load.js';
import { POTS } from './plan.js';
import { Sails } from './sails.js';

const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const base = import.meta.env?.BASE_URL ?? './', files = new Map(), { smoothstep } = THREE.MathUtils;
// Where the fishing boat, Gallos, works her pots, m to port, up, and ahead of amidships. hauler: the block on her davit that the rope runs over, as in her photographs; rail and stow: where a pot rests on her side and then on her deck; over: where it goes back, over her quarter, as a gantry stands at her stern.
export const FISHING = {
  hauler: [-1.475, 2.0, 1.42], rail: [-1.38, 1.12, 0.85], over: [-1.75, 1.25, -2.3],
  stow: [[0.05, 0.33, -1.75], [0.72, 0.33, -1.72], [-0.05, 0.33, -1.03], [0.05, 0.69, -1.75], [-0.05, 0.33, -0.32], [-0.05, 0.69, -1.03], [-0.85, 0.33, -0.3], [-0.05, 0.69, -0.32]], // between the tubs and boxes on her deck
};

// A model's one mesh, in its boat's own axes.
const model = (name) => { if (!files.has(name)) files.set(name, loader.loadAsync(`${base}models/close/${name}.glb`).then((g) => {
  g.scene.updateMatrixWorld(true); let m; g.scene.traverse((o) => { if (o.isMesh) m ??= o; }); const { geometry } = m;
  for (const t of [m.material.map, m.material.normalMap, m.material.roughnessMap]) if (t) t.anisotropy = 8;
  return { geometry, material: m.material, matrix: m.matrixWorld.clone() };
})); return files.get(name); };
const put = (src, at, more) => { if (!src.includes(at)) throw new Error(`three.js has changed: no ${at} (src/boats/comings/fleet.js)`); return src.replace(at, more); };

function hull({ geometry, material, matrix }, colour, env) {
  const m = mirror(material.clone(), env), old = m.onBeforeCompile, o = new THREE.Mesh(geometry, m); m.onBeforeCompile = (s, r) => { old.call(m, s, r); s.uniforms.uHull = { value: colour }; s.fragmentShader = put(put(s.fragmentShader, '#include <common>', `#include <common>\nuniform vec3 uHull;\n${DYE}`), '#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = dyed( diffuseColor.rgb, uHull, vec3( 0.8 ) );'); };
  m.customProgramCacheKey = () => `under way ${!!material.map}`; o.applyMatrix4(matrix); o.castShadow = o.receiveShadow = true; return o;
}

const v = new THREE.Vector3(), w = new THREE.Vector3(), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), one = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), none = new THREE.Matrix4().makeScale(0, 0, 0);
const line = new THREE.CylinderGeometry(0.011, 0.011, 1, 5, 1).translate(0, 0.5, 0).rotateX(Math.PI / 2);

// The pots and the rope of the string she is working, in her own axes.
class Gear {
  constructor(pot, env) {
    const g = pot.geometry.clone().applyMatrix4(pot.matrix); g.computeBoundingBox(); const b = g.boundingBox; g.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2); g.scale(0.8, 0.86, 0.8);
    this.group = new THREE.Group(); this.pots = new THREE.InstancedMesh(g, mirror(pot.material.clone(), env), POTS.n); this.pots.frustumCulled = false; this.pots.castShadow = this.pots.receiveShadow = true; this.rope = new THREE.Mesh(line, new THREE.MeshStandardMaterial({ color: 0x3c6f73, roughness: 0.9 })); this.rope.frustumCulled = false; this.group.add(this.pots, this.rope); this.splashed = new Set();
  }
  // job: what plan.js work() gives, t into it; or null with nothing aboard. splash(x, z in her axes, how hard)
  show(job, t, speed, splash) {
    this.group.visible = !!job; if (!job) { this.splashed.clear(); return; } const { hauler: h, rail, stow, over } = FISHING, block = v.set(...h), ease = (a, b) => smoothstep(t, a, b), mix = (a, b, k, up = 0) => w.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + up * Math.sin(Math.PI * k), a[2] + (b[2] - a[2]) * k);
    job.pots.forEach((p, i) => {
      let at = null, turn = 0.1 * Math.sin(i * 7); const hang = [h[0] - 0.02, h[1] - 0.72, h[2]];
      if (t < p.up || (p.shot && t > p.shot + 1.5)) at = null;
      else if (t < p.rail) { const k = (t - p.up) / (p.rail - p.up); at = mix([h[0] - 0.25, -5, h[2] + 0.9], hang, k); turn += 1.6 * (1 - k) * Math.sin(t * 1.1); if (k > 0.72 && !this.splashed.has(`u${i}`)) { this.splashed.add(`u${i}`); splash(h[0], h[2], 0.5); } }
      else if (t < p.rail + 3) at = mix(hang, rail, ease(p.rail, p.rail + 3), 0.18);
      else if (t < p.stowed - 3) at = w.set(...rail);
      else if (t < p.stowed) at = mix(rail, stow[i], ease(p.stowed - 3, p.stowed), 0.5);
      else if (!p.shot || t < p.shot - 4) at = w.set(...stow[i]);
      else if (t < p.shot) at = mix(stow[i], over, ease(p.shot - 4, p.shot - 0.4), 0.45);
      else { const f = t - p.shot; at = w.set(over[0] - 0.35 * f, Math.max(-2.4, over[1] - 4.9 * f * f), over[2] - (0.25 + speed) * f); if (at.y < 0) { at.y *= 0.35; if (!this.splashed.has(`o${i}`)) { this.splashed.add(`o${i}`); splash(at.x, at.z, 1); } } }
      this.pots.setMatrixAt(i, at ? m4.compose(at, q.setFromAxisAngle(UP, turn), one.set(1, 1, 1)) : none);
    }); this.pots.instanceMatrix.needsUpdate = true;
    const [first, last] = [job.buoys[0][0], job.buoys[1][0]], out = job.buoys[1][1]; this.rope.visible = (t > first - 2 && t < last) || (t > out && t < job.done); if (!this.rope.visible) return;
    const from = t < last ? block : v.set(over[0] + 0.3, over[1] - 0.1, over[2] + 0.1), to = t < last ? w.set(h[0] - 0.25, -5, h[2] + 0.9) : w.set(over[0] - 0.5, -3.5, over[2] - 7); this.rope.position.copy(from); this.rope.rotation.set(0, 0, 0); this.rope.quaternion.setFromUnitVectors(one.set(0, 0, 1), to.sub(from).normalize()); this.rope.scale.set(1, 1, t < last ? 7 : 8.4);
  }
}

// b: a boat of scenery/harbour.js: a yacht, { kind, size, hull }, or the fishing boat, { boat }, who comes from the catalogue. Resolves to { group, show(distance, finer), sails, gear }.
export async function draw(b, env, year) {
  const group = new THREE.Group(), body = new THREE.Group(); group.rotation.order = 'YXZ'; group.visible = false; group.add(body);
  if (b.boat) { const gear = new Gear(await model('pot-lite'), env); body.add(await loadBoat(b.boat, year), gear.group); group.name = b.boat.name; return { group, body, sails: null, gear, show() {} }; } // her full model comes by itself
  const name = `way-${b.kind}`, lite = hull(await model(`${name}-lite`), b.hull, env), sails = new Sails(b.kind, env); body.scale.setScalar(b.size); body.add(lite, sails.group); group.name = 'a yacht under way'; let full = null, asked = false;
  const show = (d, finer) => { const want = finer >= 1.3 && d < 40 * finer; if (want && !asked) { asked = true; model(name).then((m) => { full = hull(m, b.hull, env); full.visible = false; body.add(full); }, (e) => console.warn(`${name}: no full model`, e)); } if (full) { full.visible = want; lite.visible = !want; } };
  return { group, body, sails, gear: null, show };
}
