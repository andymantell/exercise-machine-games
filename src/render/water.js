// Drawing the water: the solved window (heights, velocities, air and foam straight from the solver's textures)
// and the drawn river beyond it. Ripples and foam patterns are moved by the solved velocity with a two-phase flow
// map, so they travel down the river at the water's speed (skate-game's river-shallow.md, "The look").
import * as THREE from 'three';
import { DX, SURFACE_GLSL } from '../river/sim.js';

// A tiling texture: RGB a normal map of small ripples, A a foam pattern (lines and blobs).
export function makeWaterNoise(size = 256) {
  const data = new Uint8Array(size * size * 4);
  const hgt = new Float32Array(size * size), foam = new Float32Array(size * size);
  const octave = (period, seed) => {
    const g = new Float32Array(period * period);
    let a = seed;
    for (let i = 0; i < g.length; i++) { a = (a * 1664525 + 1013904223) >>> 0; g[i] = a / 4294967296; }
    return (x, y) => {
      const fx = (x / size) * period, fy = (y / size) * period;
      const i = Math.floor(fx), j = Math.floor(fy), tx = fx - i, ty = fy - j;
      const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
      const at = (p, q) => g[((q % period + period) % period) * period + ((p % period + period) % period)];
      const a0 = at(i, j), b0 = at(i + 1, j), c0 = at(i, j + 1), d0 = at(i + 1, j + 1);
      return (a0 + (b0 - a0) * sx) * (1 - sy) + (c0 + (d0 - c0) * sx) * sy;
    };
  };
  const o = [octave(8, 1), octave(16, 2), octave(32, 3), octave(64, 4)];
  const f = [octave(12, 9), octave(24, 10), octave(48, 11)];
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      hgt[i] = o[0](x, y) * 0.45 + o[1](x, y) * 0.3 + o[2](x, y) * 0.17 + o[3](x, y) * 0.08;
      // Foam: ridged noise, so it reads as lines and lace rather than clouds.
      const r = 1 - Math.abs(f[0](x, y) * 2 - 1);
      const r2 = 1 - Math.abs(f[1](x, y) * 2 - 1);
      foam[i] = Math.pow(r, 3) * 0.6 + Math.pow(r2, 4) * 0.5 + f[2](x, y) * 0.2;
    }
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const hx = hgt[y * size + ((x + 1) % size)] - hgt[y * size + ((x - 1 + size) % size)];
      const hy = hgt[((y + 1) % size) * size + x] - hgt[((y - 1 + size) % size) * size + x];
      const n = new THREE.Vector3(-hx * 6, -hy * 6, 1).normalize();
      data[i * 4] = (n.x * 0.5 + 0.5) * 255;
      data[i * 4 + 1] = (n.y * 0.5 + 0.5) * 255;
      data[i * 4 + 2] = (n.z * 0.5 + 0.5) * 255;
      data[i * 4 + 3] = Math.min(255, foam[i] * 255);
    }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

const FRAG_COMMON = /* glsl */ `
uniform sampler2D uNoise;
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyTop;
uniform vec3 uSkyHorizon;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec4 uWindow; // x0, z0, x1, z1 of the solved window, inset
in vec3 vWorld;
in vec3 vNormal;
in float vDepth;
in vec2 vVel;
in vec4 vAux; // air, foam, churn
out vec4 outColor;

vec3 sky(vec3 d) {
  float t = clamp(d.y, 0., 1.);
  vec3 c = mix(uSkyHorizon, uSkyTop, pow(t, 0.6));
  float sun = max(dot(d, uSunDir), 0.);
  c += uSunColor * (pow(sun, 900.) * 40. + pow(sun, 12.) * 0.25);
  // The valley's dark sides in the reflection near the horizon.
  c = mix(vec3(0.16, 0.2, 0.15), c, smoothstep(-0.02, 0.12, d.y));
  return c;
}

vec4 flowSample(vec2 uv, vec2 vel, float period, float phaseOff) {
  float p0 = fract(uTime / period + phaseOff), p1 = fract(uTime / period + phaseOff + 0.5);
  // Each layer jumps back when its phase wraps, so its weight must be zero then: a's weight is 0 at p0 = 0 or 1
  // and 1 at p0 = 0.5, when b (p1 = 0) is the one jumping.
  float wa = 1. - abs(1. - 2. * p0);
  vec4 a = texture(uNoise, uv - vel * p0 * period);
  vec4 b = texture(uNoise, uv - vel * p1 * period + vec2(0.37, 0.61));
  return mix(b, a, wa);
}

vec4 shadeWater(bool far) {
  float depth = vDepth;
  if (depth < 0.03) discard;
  vec3 V = normalize(cameraPosition - vWorld);
  float dist = length(cameraPosition - vWorld);
  float speed = length(vVel);
  float air = vAux.x, foam = vAux.y, churn = vAux.z;

  // Ripples: two scales carried by the flow; rougher where the water is fast and churned.
  vec2 vel = vVel;
  vec4 n1 = flowSample(vWorld.xz * 0.18, vel * 0.18, 1.6, 0.);
  vec4 n2 = flowSample(vWorld.xz * 0.55 + 0.3, vel * 0.55, 0.9, 0.25);
  vec3 d1 = n1.xyz * 2. - 1., d2 = n2.xyz * 2. - 1.;
  float rough = 0.35 + 1.2 * clamp(churn * 0.8 + speed * 0.1 + air * 2., 0., 1.6);
  rough *= mix(1., 0.4, clamp(dist / 120., 0., 1.)); // fewer ripples far off, where they alias
  vec3 detail = vec3(d1.x + d2.x * 0.7, 0., d1.y + d2.y * 0.7) * rough;
  vec3 N = normalize(vNormal + detail * 0.35);
  if (dot(N, V) < 0.02) N = normalize(N + V * 0.1);

  // White water: air in the water shows as a bright churn, foam on it as carried lace.
  float pattern = mix(n1.a, n2.a, 0.5);
  float aer = smoothstep(0.1, 0.45, air);
  float amount = clamp(foam * 40. + aer + churn * 0.35, 0., 1.);
  float lace = smoothstep(0.62 - amount * 0.45, 0.78 - amount * 0.3, pattern + aer * 0.25);
  // Fast water breaks at its surface even without trapped air: whitecaps on the fastest tongues and waves.
  float caps = smoothstep(4.0, 7.0, speed) * smoothstep(0.5, 0.75, pattern + (1. - vNormal.y) * 1.5);
  // The white mass itself is drawn by particles (spray.js, the churning lumps); the surface only takes a share.
  float white = clamp(aer * 0.3 + lace * amount * 0.75 + caps * 0.5, 0., 1.);
  if (far) white = 0.;

  // Body: clear mountain water, green-brown over the bed, dark green when deep.
  vec3 deep = vec3(0.015, 0.06, 0.055), shallow = vec3(0.12, 0.2, 0.13);
  float shallowness = exp(-depth * 1.1);
  vec3 body = mix(deep, shallow, shallowness);
  // Light through thin water on steep, fast faces (the green glow of a wave's face).
  body += vec3(0.05, 0.16, 0.12) * clamp(1. - N.y, 0., 0.4) * 2.5 * (1. - shallowness * 0.5);
  // Aerated water scatters light back: milky and pale under the white lumps, not clear.
  body = mix(body, vec3(0.45, 0.58, 0.56), aer * 0.75);
  float alpha = 1. - exp(-depth * 1.4);
  alpha = max(alpha, aer * 0.9);

  float NdV = max(dot(N, V), 0.);
  float fres = 0.02 + 0.98 * pow(1. - NdV, 5.);
  vec3 R = reflect(-V, N);
  vec3 refl = sky(R);
  vec3 H = normalize(V + uSunDir);
  float spec = pow(max(dot(N, H), 0.), 300.) * 6.;
  float diffuse = max(dot(N, uSunDir), 0.) * 0.6 + 0.4;
  vec3 col = body * diffuse * (uSunColor * 0.6 + 0.4) * (1. - fres) + refl * fres + uSunColor * spec * (1. - white);
  alpha = max(alpha, fres);
  vec3 foamCol = vec3(0.93, 0.96, 0.97) * (max(dot(normalize(vNormal + detail * 0.15), uSunDir), 0.) * 0.6 + 0.45) * (uSunColor * 0.5 + 0.55);
  col = mix(col, foamCol, white);
  alpha = mix(alpha, 1., white);

  float fog = 1. - exp(-pow(uFogDensity * dist, 2.));
  col = mix(col, uFogColor, fog);
  return vec4(col, alpha);
}
`;

// The solved window: one vertex a cell, displaced by the solver's surface.
// A solved window's surface. rect: the uniform holding the window's own rect (it fades toward its edge);
// hole: a rect inside it drawn by a finer window (not drawn here), or null.
export function makeSimWater(sim, noise, env, { rect = 'uWindow', hole = null, calm = 0 } = {}) {
  const n = sim.n;
  const pos = new Float32Array(n * n * 3);
  for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) { const o = (k * n + i) * 3; pos[o] = i; pos[o + 1] = k; }
  const idx = new Uint32Array((n - 1) * (n - 1) * 6);
  let t = 0;
  for (let k = 0; k < n - 1; k++)
    for (let i = 0; i < n - 1; i++) {
      const a = k * n + i, b = a + 1, c = a + n, d = c + 1;
      idx[t++] = a; idx[t++] = c; idx[t++] = b; idx[t++] = b; idx[t++] = c; idx[t++] = d;
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  const mat = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    transparent: true,
    depthWrite: true,
    uniforms: {
      ...env.uniforms,
      uState: { value: null }, uAux: { value: null },
      uCorner: { value: new THREE.Vector2() }, uDX: { value: 0 }, uN: { value: n },
      uNoise: { value: noise },
      uCalm: { value: calm }, uRect: env.uniforms[rect], uHole: hole ? env.uniforms[hole] : { value: new THREE.Vector4(1e9, 1e9, -1e9, -1e9) },
    },
    vertexShader: /* glsl */ `
      precision highp sampler2D;
      uniform sampler2D uState;
      uniform sampler2D uAux;
      uniform vec2 uCorner;
      uniform float uDX;
      uniform int uN;
      uniform vec4 uRect;
      uniform float uCalm; // 1: whiteness from speed only, as the drawn river (the coarse window carries no air)
      ${SURFACE_GLSL}
      out vec3 vWorld; out vec3 vNormal; out float vDepth; out vec2 vVel; out vec4 vAux;
      vec4 st(ivec2 c) { return texelFetch(uState, clamp(c, ivec2(0), ivec2(uN - 1)), 0); }
      float surf(ivec2 c, float fallback) {
        vec4 s = st(c); float h = s.x - s.w;
        vec4 a = texelFetch(uAux, clamp(c, ivec2(0), ivec2(uN - 1)), 0);
        return h > 0.03 ? s.x + min(0.25, 0.5 * h * a.x / (1. - a.x)) : fallback;
      }
      void main() {
        ivec2 c = ivec2(position.xy);
        vec4 s = st(c);
        vec4 a = texelFetch(uAux, c, 0);
        float h = s.x - s.w;
        float w = s.x + min(0.25, 0.5 * h * a.x / (1. - a.x)); // the air's bulk lifts the surface (half of it: stated)
        float wE = surf(c + ivec2(1, 0), w), wW = surf(c - ivec2(1, 0), w), wS = surf(c + ivec2(0, 1), w), wN = surf(c - ivec2(0, 1), w);
        vNormal = normalize(vec3(-(wE - wW) / (2. * uDX), 1., -(wS - wN) / (2. * uDX)));
        vDepth = h;
        // The surface's own velocity: turned back upstream in a stopper's roller (sim.js surfaceVelocity).
        vVel = surfaceVel(h > 0.02 ? s.yz / h : vec2(0.), a.w);
        vAux = a;
        float y = h > 0.03 ? w : s.w - 0.25;
        vWorld = vec3(uCorner.x + (float(c.x) + 0.5) * uDX, y, uCorner.y + (float(c.y) + 0.5) * uDX);
        // Toward the window's edge the solved surface fades into the look of the drawn river beyond it, so the
        // edge is a blend over FADE metres rather than a line: calmer normals, the far water's whiteness.
        const float FADE = 12.;
        float edge = min(min(vWorld.x - uRect.x, uRect.z - vWorld.x), min(vWorld.z - uRect.y, uRect.w - vWorld.z));
        float f = 1. - smoothstep(0., FADE, edge);
        vNormal = normalize(mix(vNormal, vec3(0., 1., 0.), f * 0.8));
        vAux = mix(vAux, vec4(0., 0., clamp(length(vVel) * 0.12, 0., 0.6), 0.), max(f, uCalm));
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.);
      }`,
    fragmentShader: /* glsl */ `
      precision highp float;
      ${FRAG_COMMON}
      uniform vec4 uRect; uniform vec4 uHole;
      void main() {
        if (vWorld.x < uRect.x || vWorld.z < uRect.y || vWorld.x > uRect.z || vWorld.z > uRect.w) discard;
        if (vWorld.x > uHole.x && vWorld.z > uHole.y && vWorld.x < uHole.z && vWorld.z < uHole.w) discard;
        outColor = shadeWater(false);
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  mesh.onBeforeRender = () => {
    mat.uniforms.uState.value = sim.state[0].texture;
    mat.uniforms.uAux.value = sim.aux[0].texture;
    mat.uniforms.uCorner.value.set(sim.cornerX, sim.cornerZ);
    mat.uniforms.uDX.value = sim.dx;
  };
  return mesh;
}

// The river beyond the window, as drawn: a flat surface at the drawn level with the drawn velocity.
export function makeFarWater(course, noise, env, { rect = 'uWindow' } = {}) {
  const rows = [], dsStep = 1.5;
  const cols = 24;
  const pos = [], depth = [], vel = [];
  for (let s = 0; s <= course.length; s += dsStep) {
    const hw = course.halfWidthAt(s) * 1.25 + 3;
    const lvl = course.levelAt(s), sp = course.speedAt(s), c = course.centreAt(s);
    for (let j = 0; j <= cols; j++) {
      const n = -hw + (2 * hw * j) / cols;
      const p = course.worldAt(s, n);
      const b = course.bedSN(s, n);
      pos.push(p.x, lvl, p.z);
      depth.push(lvl - b);
      const d = Math.max(0, lvl - b);
      vel.push(c.tx * sp * Math.min(1.3, d), c.tz * sp * Math.min(1.3, d));
    }
    rows.push(s);
  }
  const idx = [];
  for (let r = 0; r < rows.length - 1; r++)
    for (let j = 0; j < cols; j++) {
      const a = r * (cols + 1) + j, b = a + 1, c = a + cols + 1, d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('depth', new THREE.Float32BufferAttribute(depth, 1));
  geo.setAttribute('vel', new THREE.Float32BufferAttribute(vel, 2));
  geo.setIndex(idx);
  geo.computeBoundingSphere();
  const mat = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    transparent: true,
    uniforms: { ...env.uniforms, uNoise: { value: noise }, uRect: env.uniforms[rect] },
    vertexShader: /* glsl */ `
      in float depth; in vec2 vel;
      out vec3 vWorld; out vec3 vNormal; out float vDepth; out vec2 vVel; out vec4 vAux;
      void main() {
        vWorld = position; vNormal = vec3(0., 1., 0.); vDepth = depth; vVel = vel;
        vAux = vec4(0., 0., clamp(length(vel) * 0.12, 0., 0.6), 0.);
        gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: /* glsl */ `
      precision highp float;
      ${FRAG_COMMON}
      uniform vec4 uRect;
      void main() {
        if (vWorld.x > uRect.x && vWorld.z > uRect.y && vWorld.x < uRect.z && vWorld.z < uRect.w) discard;
        outColor = shadeWater(true);
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 1;
  return mesh;
}
