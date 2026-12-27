// The sea, the sky and what the water does to a hull. Owned by the sea thread. The contract is in
// docs/conventions.md "The sea"; everything below it here is a PLACEHOLDER: a few sine waves on a flat-coloured
// sheet, a two-colour sky, and a hull that springs to the surface and is slowed by a simple drag.
import * as THREE from 'three';
import { CONDITIONS } from './conditions.js';

export { CONDITIONS } from './conditions.js';
export { createHull } from './hull.js';

const G = 9.81, RAD = Math.PI / 180, WAVES = 5;

export async function createSea({ renderer, env, bathymetry = () => -20, conditions = CONDITIONS.light }) {
  const waves = Array.from({ length: WAVES }, () => new THREE.Vector4()); // kx, kz, amplitude, omega
  let tide = 0, su = 0, sv = 0;
  const uniforms = { ...env.uniforms, uWaves: { value: waves }, uTide: { value: 0 }, uCentre: { value: new THREE.Vector2() } };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `uniform vec4 uWaves[${WAVES}]; uniform float uTide, uTime; uniform vec2 uCentre; varying vec3 vP; varying vec3 vN;
      void main() {
        vec2 p = position.xz + uCentre; float y = uTide; vec2 g = vec2(0.0);
        float fade = exp(-length(position.xz) / 900.0);
        for (int i = 0; i < ${WAVES}; i++) { vec4 w = uWaves[i]; float a = dot(w.xy, p) - w.w * uTime + float(i) * 1.7; y += fade * w.z * sin(a); g += fade * w.z * w.xy * cos(a); }
        vP = vec3(p.x, y, p.y); vN = normalize(vec3(-g.x, 1.0, -g.y));
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
      }`,
    fragmentShader: `uniform vec3 uSunDir, uSunColor, uSkyTop, uSkyHorizon, uFogColor; uniform float uFogDensity; varying vec3 vP; varying vec3 vN;
      void main() {
        vec3 V = normalize(cameraPosition - vP), N = normalize(vN), R = reflect(-V, N);
        float F = 0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
        vec3 c = mix(vec3(0.01, 0.09, 0.12), mix(uSkyHorizon, uSkyTop, pow(max(R.y, 0.0), 0.6)), F);
        c += uSunColor * pow(max(dot(R, uSunDir), 0.0), 220.0) * 1.5;
        float d = length(cameraPosition - vP) * uFogDensity;
        gl_FragColor = vec4(mix(uFogColor, c, exp(-d * d)), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  // Rings round the camera, finer near it.
  const R = 150, S = 160, pos = [0, 0, 0], idx = [];
  for (let i = 1; i <= R; i++) for (let j = 0; j < S; j++) {
    const r = 0.8 * i + 12000 * Math.pow(i / R, 7), a = (j / S) * Math.PI * 2;
    pos.push(Math.cos(a) * r, 0, Math.sin(a) * r);
  }
  const at = (i, j) => (i === 0 ? 0 : 1 + (i - 1) * S + (j % S));
  for (let i = 0; i < R; i++) for (let j = 0; j < S; j++) {
    idx.push(at(i, j), at(i + 1, j + 1), at(i + 1, j));
    if (i > 0) idx.push(at(i, j), at(i, j + 1), at(i + 1, j + 1));
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 2; // after the boats, whose "watermask" keeps the sea out of an open hull (docs/conventions.md)
  mesh.frustumCulled = false;

  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), new THREE.ShaderMaterial({
    uniforms: env.uniforms, side: THREE.BackSide, depthWrite: false, depthTest: false,
    vertexShader: 'varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position * 10.0, 1.0); }',
    fragmentShader: `uniform vec3 uSunDir, uSunColor, uSkyTop, uSkyHorizon; varying vec3 vD;
      void main() { vec3 d = normalize(vD); vec3 c = mix(uSkyHorizon, uSkyTop, pow(max(d.y, 0.0), 0.55));
        c += uSunColor * (pow(max(dot(d, uSunDir), 0.0), 900.0) * 4.0 + pow(max(dot(d, uSunDir), 0.0), 8.0) * 0.12);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  dome.frustumCulled = false;
  dome.renderOrder = -1000;
  const group = new THREE.Group();
  group.add(dome, mesh);

  const sea = {
    conditions: null,
    setConditions(c) {
      sea.conditions = c;
      tide = uniforms.uTide.value = c.tide.level;
      const cur = c.tide.current;
      su = Math.sin(cur.to * RAD) * cur.speed; sv = -Math.cos(cur.to * RAD) * cur.speed;
      // One swell and four wind waves spread about the wind. Amplitudes are a guess at a look, nothing more.
      const chop = 0.0035 * c.wind.speed ** 2, s = c.swell[0], f = c.wind.from;
      [[s.tp, s.from, s.hs / (2 * Math.SQRT2)], [3.6, f - 18, chop * 0.5], [2.9, f + 22, chop * 0.35], [2.2, f - 35, chop * 0.2], [1.7, f + 48, chop * 0.12]]
        .forEach(([T, from, a], i) => {
          const w = (2 * Math.PI) / T, k = (w * w) / G; // deep water
          waves[i].set(-Math.sin(from * RAD) * k, Math.cos(from * RAD) * k, a, w);
        });
    },
    update(dt, t, camera) { uniforms.uCentre.value.set(camera.position.x, camera.position.z); },
    render(scene, camera) { if (group.parent !== scene) scene.add(group); renderer.render(scene, camera); },
    sample(x, z, t, out = {}) {
      let y = tide, gx = 0, gz = 0, vx = su, vy = 0, vz = sv;
      for (let i = 0; i < WAVES; i++) {
        const q = waves[i], a = q.x * x + q.y * z - q.w * t + i * 1.7, s = q.z * Math.sin(a), c = q.z * Math.cos(a), k = Math.hypot(q.x, q.y);
        y += s; gx += q.x * c; gz += q.y * c;
        vx += (q.w * s * q.x) / k; vz += (q.w * s * q.y) / k; vy -= q.w * c;
      }
      const l = Math.hypot(gx, 1, gz);
      out.y = y; out.nx = -gx / l; out.ny = 1 / l; out.nz = -gz / l;
      out.vx = vx; out.vy = vy; out.vz = vz; out.depth = y - bathymetry(x, z);
      return out;
    },
    addWake() {},
    splash() {},
  };
  sea.setConditions(conditions);
  return sea;
}
