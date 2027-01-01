// The ships' flags: they stream from their staffs in the wind they feel, which is the shared one (src/app/wind.js) less the boat's own way through the air.
// The models have them as they were drawn, streaming aft. `rig` finds the staff of each once, as a model is loaded; `stream` lets the flags of one boat go.
import * as THREE from 'three';
import { CLOTH } from '../app/wind.js';

const FLAG = /^(ensign|flag|flag_blue|flag_white)$/; // the materials of cloth in the models, and only that
const APART = 3; // m: farther than this along the ship, and it is another flag

// Gives every point of a flag `staff`: the place on the staff level with it, and the metres along the cloth from there. scene: a boat, bow to +z, in metres.
export function rig(scene) {
  scene.updateMatrixWorld(true); const points = [], p = new THREE.Vector3(), home = scene.matrixWorld.clone().invert();
  scene.traverse((o) => {
    if (!o.isMesh || !FLAG.test(o.material.name) || o.geometry.attributes.staff) return;
    const at = o.geometry.attributes.position, uv = o.geometry.attributes.uv, m = home.clone().multiply(o.matrixWorld), back = m.clone().invert(), staff = new THREE.BufferAttribute(new Float32Array(at.count * 4), 4); o.geometry.setAttribute('staff', staff);
    for (let i = 0; i < at.count; i++) points.push({ p: p.fromBufferAttribute(at, i).applyMatrix4(m).clone(), u: uv && o.material.name === 'ensign' ? uv.getX(i) : null, i, staff, back });
  });
  points.sort((a, b) => b.p.z - a.p.z);
  for (let from = 0, i = 1; i <= points.length; i++) if (i === points.length || points[i - 1].p.z - points[i].p.z > APART) { one(points.slice(from, i)); from = i; }
}

// One flag: a is the head of its hoist, s from there to the foot, f from there out to the fly; every point of it is a + v s + u f, and its waves.
function one(points) {
  const a = points.reduce((q, r) => (r.p.y > q.p.y ? r : q)).p, hoist = points.filter((q) => (q.u !== null ? q.u < 0.01 : Math.abs(q.p.x - a.x) < 0.008)), s = hoist.reduce((q, r) => (r.p.y < q.p.y ? r : q)).p.clone().sub(a), out = (q) => (q.y - a.y) * s.z - (q.z - a.z) * s.y;
  const way = Math.sign(points.reduce((q, r) => (Math.abs(out(r.p)) > Math.abs(q) ? out(r.p) : q), 0)), most = Math.max(...points.map((q) => way * out(q.p))), f = points.filter((q) => way * out(q.p) > most * 0.98).reduce((q, r) => (r.p.y > q.p.y ? r : q)).p.clone().sub(a), long = Math.hypot(f.y, f.z);
  for (const { p, i, staff, back } of points) {
    const u = (way * out(p)) / most, v = Math.abs(s.y) > 1e-4 ? (p.y - a.y - u * f.y) / s.y : 0, h = s.clone().multiplyScalar(v).add(a).applyMatrix4(back); staff.setXYZW(i, h.x, h.y, h.z, Math.max(0, u * long));
  }
}

const here = new THREE.Vector3(), FAST = 25; // m/s: no boat goes so fast, she has been put somewhere else

// object: a boat of her own, made from a rigged model. env: the shared light and air.
export function stream(object, env) {
  if (!env?.wind) return;
  object.traverse((o) => {
    if (!o.isMesh || !o.geometry.attributes.staff || o.userData.streams) return;
    const m = o.material.clone(), { onBeforeCompile: old } = o.material, key = o.material.customProgramCacheKey.call(o.material), air = { value: new THREE.Vector3(env.wind.x * env.wind.speed, env.wind.z * env.wind.speed, 0) }, was = o.onBeforeRender, last = { at: null, t: 0, vx: 0, vz: 0 }; // air: what she feels, x and z, and how much of it has gone by
    o.material = m; o.userData.streams = true; o.receiveShadow = false; // the shadow maps have it streaming aft
    m.onBeforeCompile = (s, r) => {
      old.call(m, s, r); s.uniforms.uAir = air;
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 staff; uniform vec3 uAir;\n${CLOTH}`)
        .replace('#include <beginnormal_vertex>', `vec3 flown = streams((modelMatrix * vec4(staff.xyz, 1.0)).xyz, staff.w, uAir.xy, uAir.z), objectNormal = normalize(transpose(mat3(modelMatrix)) * clothLit);`)
        .replace('#include <begin_vertex>', 'vec3 transformed = staff.xyz + transpose(mat3(modelMatrix)) * flown / dot(modelMatrix[0].xyz, modelMatrix[0].xyz);');
      s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection = 1.0; vec3 normal = normalize(vNormal), nonPerturbedNormal = normal;'); // lit alike on both sides
    };
    m.customProgramCacheKey = () => `streams ${key}`;
    o.onBeforeRender = (...args) => {
      was.apply(o, args); const t = env.uniforms.uTime.value, dt = t - last.t; here.setFromMatrixPosition(o.matrixWorld); if (last.at && dt <= 0) return;
      if (last.at && dt < 0.5) { const vx = (here.x - last.at.x) / dt, vz = (here.z - last.at.z) / dt, k = 1 - Math.exp(-dt / 0.7); if (Math.hypot(vx, vz) < FAST) { last.vx += (vx - last.vx) * k; last.vz += (vz - last.vz) * k; } }
      const g = env.wind.speed * env.wind.gust(here.x, here.z), x = env.wind.x * g - last.vx, z = env.wind.z * g - last.vz; air.value.set(x, z, air.value.z + Math.hypot(x, z) * Math.min(Math.max(dt, 0), 0.5)); (last.at ??= new THREE.Vector3()).copy(here); last.t = t;
    };
  });
}
