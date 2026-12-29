// The sky: air, haze and clouds, painted into a map of the upper hemisphere that the background, the water's
// reflections and the scene's lights all read, so they always agree. The air is single scattering through Rayleigh,
// aerosol and ozone layers (coefficients of Bruneton and Neyret 2008 and Hillaire 2020) with an allowance for light
// scattered more than once. Clouds are ray marched through two layers of tiling noise; the map is repainted a strip at
// a time, and the picture eases from one map to the next, so the clouds drift without costing a frame.
// Approximations, stated: cloud shapes are noise and not that day's; clouds do not shade the sea one by one.
import * as THREE from 'three';
import { fit } from '../app/air.js';
import { Pass } from './pass.js';
import { sunAt } from './sun.js';

const FULL = 2.6; // the light on level ground, in the same units, that needs no opening of the eye
const GROUND = [0.24, 0.22, 0.15]; // the share of light the land sends back: between turf (about 0.15) and dry sand (about 0.4)
export const SUN_E = 4.6; // the sun's strength above the air, in the scene's light units (three's directional light)

// Direction to map and back. The map's rows bunch toward the horizon, where the eye is.
export const SKY_GLSL = /* glsl */ `
vec2 skyUv(vec3 d) { return vec2(atan(d.x, -d.z) * 0.15915494 + 0.5, sqrt(clamp(asin(clamp(d.y, 0.0, 1.0)) * 0.63661977, 0.0, 1.0)) * 0.998 + 0.001); }
uniform sampler2D uSkyA; uniform sampler2D uSkyB; uniform float uSkyMix;
vec3 skyLod(vec3 d, float lod) { vec2 uv = skyUv(d); return mix(textureLod(uSkyA, uv, lod).rgb, textureLod(uSkyB, uv, lod).rgb, uSkyMix); }
`;

const PAINT = /* glsl */ `
in vec2 vUv; out vec4 o;
uniform vec3 uSun; uniform float uSunE, uHaze, uCover, uThick, uT, uFogK, uFogTop, uCirrus; uniform vec2 uDrift; uniform sampler3D uNoise;
const float RG = 6360e3, RT = 6460e3;
const vec3 BR = vec3(5.802e-6, 13.558e-6, 33.1e-6); const vec3 OZ = vec3(0.650e-6, 1.881e-6, 0.085e-6); const float BM = 3.996e-6;
vec3 dens(float h) { return vec3(exp(-h / 8000.0), uHaze * exp(-h / 1200.0), max(0.0, 1.0 - abs(h - 25e3) / 15e3)); }
vec3 ext(vec3 d) { return BR * d.x + BM * 1.11 * d.y + OZ * d.z; }
float top(vec3 p, vec3 d, float r) { float b = dot(p, d), c = dot(p, p) - r * r, q = b * b - c; return q < 0.0 ? -1.0 : -b + sqrt(q); }
vec3 trans(vec3 p, vec3 d) {
  float b = dot(p, d), c = dot(p, p) - RG * RG;
  if (b < 0.0 && b * b - c > 0.0) return vec3(0.0);
  float L = top(p, d, RT); vec3 s = vec3(0.0); float prev = 0.0;
  for (int i = 1; i <= 10; i++) { float q = float(i) / 10.0; float t = L * q * q; s += ext(dens(length(p + d * (t + prev) * 0.5) - RG)) * (t - prev); prev = t; }
  return exp(-s);
}
float hg(float c, float g) { return 0.0795775 * (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * c, 1.5); }

float cloudAt(vec3 p, float h01, bool fine) {
  vec3 q = (p + vec3(uDrift.x, 0.0, uDrift.y)) / 5200.0;
  vec4 a = texture(uNoise, q);
  float big = a.r * 0.65 + texture(uNoise, q * 0.31 + 0.37).r * 0.35;
  float shape = smoothstep(0.0, 0.12, h01) * (1.0 - smoothstep(mix(0.35, 0.8, uCover), 1.0, h01));
  float d = big - (1.0 - uCover) * 0.52 - 0.17 - (1.0 - shape) * 0.45;
  if (d < -0.12) return 0.0;
  d -= (1.0 - texture(uNoise, q * 4.3 + vec3(0.0, uT * 0.0004, 0.0)).g) * 0.20;
  if (fine) d -= (1.0 - texture(uNoise, q * 15.0).g) * 0.09;
  return clamp(d * 5.0, 0.0, 1.0);
}
void main() {
  float az = (vUv.x - 0.5) * 6.2831853, v = clamp((vUv.y - 0.001) / 0.998, 0.0, 1.0), el = max(v * v * 1.5707963, 0.0008);
  vec3 d = vec3(sin(az) * cos(el), sin(el), -cos(az) * cos(el)), p0 = vec3(0.0, RG + 5.0, 0.0);
  float mu = dot(d, uSun);
  // Air
  float L = top(p0, d, RT), prev = 0.0; vec3 T = vec3(1.0), sky = vec3(0.0);
  vec3 ms = vec3(0.0);
  for (int i = 1; i <= 28; i++) {
    float q = float(i) / 28.0, t = L * q * q, dt = t - prev, m = (t + prev) * 0.5; prev = t;
    vec3 p = p0 + d * m; vec3 n = dens(length(p) - RG); vec3 e = ext(n); vec3 st = exp(-e * dt);
    vec3 sun = trans(p, uSun);
    vec3 s = sun * (BR * n.x * 0.0596831 * (1.0 + mu * mu) + BM * n.y * hg(mu, 0.8) * 0.9);
    // Light that has scattered before: even in all directions, a share of what the sun puts in (set so that
    // the sky gives about a sixth of the sun's light on a clear noon, as it does).
    vec3 again = (BR * n.x + BM * n.y) * 0.0795775 * (1.25 * trans(p, normalize(vec3(uSun.x, max(uSun.y, 0.08), uSun.z))) + 0.02 * smoothstep(-0.2, 0.0, uSun.y));
    sky += T * (s + again) * (1.0 - st) / max(e, vec3(1e-9)); T *= st;
  }
  sky *= uSunE;
  vec3 low = uSunE * trans(p0 + vec3(0.0, 1200.0, 0.0), uSun);
  vec3 amb = vec3(0.0);
  // High, thin cirrus: streaks along the wind aloft.
  if (uCirrus > 0.0) {
    float tc = top(p0, d, RG + 8500.0); vec3 pc = p0 + d * tc; vec2 c = (pc.xz + uDrift * 3.0) / 30000.0;
    float n = texture(uNoise, vec3(c.x * 0.7 + c.y * 0.35, 0.2, c.y * 2.6 - c.x)).r * 0.6 + texture(uNoise, vec3(c * 3.7, 0.7)).r * 0.25 + texture(uNoise, vec3(c.x * 9.0, 0.4, c.y * 22.0)).r * 0.15;
    float a = smoothstep(0.62 - 0.25 * uCirrus, 0.95, n) * 0.55 * smoothstep(0.02, 0.2, d.y);
    sky = mix(sky, uSunE * trans(pc, uSun) * (0.10 + hg(mu, 0.6)*0.9) + sky * 0.6, a);
  }
  // Clouds: base near 600 m, tops by how thick they are.
  float t0 = top(p0, d, RG + 650.0), t1 = top(p0, d, RG + 650.0 + uThick), vis = 1.0; vec3 lit = vec3(0.0); float dist = 0.0, wsum = 0.0;
  if (uCover > 0.02) {
    vec3 zen = uSunE * vec3(0.075, 0.095, 0.12) * smoothstep(-0.15, 0.5, uSun.y) + 0.12 * low * max(uSun.y, 0.0);
    float span = min(t1 - t0, 9000.0), ds = span / 36.0;
    float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    for (int i = 0; i < 36; i++) {
      float t = t0 + (float(i) + 0.375 + 0.25 * jit) * ds; vec3 p = p0 + d * t; float h = (length(p) - RG - 650.0) / uThick;
      if (h < 0.0 || h > 1.0 || t > 60000.0) continue;
      // The mean of four places along the step: with one, thin edges came out combed, in the pattern of jit.
      float c = 0.0;
      for (int j = 0; j < 4; j++) { vec3 q = p + d * ds * (float(j) * 0.25 - 0.375); float hh = (length(q) - RG - 650.0) / uThick; if (hh > 0.0 && hh < 1.0) c += cloudAt(q, hh, t < 15000.0) * 0.25; }
      if (c <= 0.0) continue;
      float od = 0.0;
      for (int j = 1; j <= 5; j++) { float l = 70.0 * float(j) * float(j) * 0.55; vec3 q = p + uSun * l; float hh = (length(q) - RG - 650.0) / uThick; if (hh < 1.0) od += cloudAt(q, hh, false) * 70.0 * float(j) * 0.8; }
      float sg = 0.022 * c, k = exp(-sg * ds);
      // Two lobes, and Wrenninge's trick for light scattered many times: deeper light, weaker and more even.
      float o1 = od * 0.022;
      vec3 L1 = low * (exp(-o1) * (0.7 * hg(mu, 0.75) + 0.3 * hg(mu, -0.2)) + 0.55 * exp(-o1 * 0.35) * hg(mu, 0.3) + 0.38 * exp(-o1 * 0.1) * 0.0795775) * 2.4;
      vec3 A = zen * mix(0.55, 1.15, h);
      lit += vis * (1.0 - k) * (L1 + A);
      dist += vis * (1.0 - k) * t; wsum += vis * (1.0 - k);
      vis *= k; if (vis < 0.01) break;
    }
    // Clouds far off fade into the air between.
    if (wsum > 0.0) { float a = exp(-dist / wsum * (1.1e-5 + 2.4e-5 * uHaze)); vis = mix(1.0, vis, a); lit *= a; }
  }
  o.rgb = sky * vis + lit;
  // Sea fog: a bright layer, its top uFogTop metres up.
  if (uFogK > 0.0) {
    float f = 1.0 - exp(-uFogK * min(uFogTop / max(d.y, 0.002), 60000.0));
    float down = max(uSun.y, 0.05);
    vec3 fog = low * (0.16 * down + 0.10 * exp(-uFogK * uFogTop / down) * hg(mu, 0.75)) + uSunE * vec3(0.026, 0.030, 0.034) * smoothstep(-0.1, 0.4, uSun.y);
    o.rgb = mix(o.rgb, fog, f);
  }
  o = vec4(min(o.rgb, vec3(60.0)), vis);
}`;

// Tiling 3D noise: r a cloud's billows (Perlin-like, eaten by cells), g finer cells.
function noise3(n = 48) {
  const data = new Uint8Array(n * n * n * 4);
  let s = 12345;
  const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  const value = (per) => {
    const g = Float32Array.from({ length: per ** 3 }, rnd), f = (t) => t * t * (3 - 2 * t);
    return (x, y, z) => {
      x *= per; y *= per; z *= per;
      const i = x | 0, j = y | 0, k = z | 0, a = f(x - i), b = f(y - j), c = f(z - k), I = (i + 1) % per, J = (j + 1) % per, K = (k + 1) % per;
      const at = (p, q, r) => g[(r * per + q) * per + p];
      const l = (p, q, t) => p + (q - p) * t;
      return l(l(l(at(i, j, k), at(I, j, k), a), l(at(i, J, k), at(I, J, k), a), b), l(l(at(i, j, K), at(I, j, K), a), l(at(i, J, K), at(I, J, K), a), b), c);
    };
  };
  const cells = (per) => {
    const g = Float32Array.from({ length: per ** 3 * 3 }, rnd);
    return (x, y, z) => {
      x *= per; y *= per; z *= per;
      const i = x | 0, j = y | 0, k = z | 0; let m = 9;
      for (let c = -1; c < 2; c++) for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) {
        const o = ((((k + c + per) % per) * per + ((j + b + per) % per)) * per + ((i + a + per) % per)) * 3;
        const dx = i + a + g[o] - x, dy = j + b + g[o + 1] - y, dz = k + c + g[o + 2] - z, d = dx * dx + dy * dy + dz * dz;
        if (d < m) m = d;
      }
      return 1 - Math.min(1, Math.sqrt(m));
    };
  };
  const v4 = value(4), v8 = value(8), v16 = value(16), c4 = cells(4), c8 = cells(8);
  let o = 0;
  for (let k = 0; k < n; k++) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++, o += 4) {
    const x = i / n, y = j / n, z = k / n, a = c4(x, y, z), b = c8(x, y, z);
    const p = v4(x, y, z) * 0.55 + v8(x, y, z) * 0.3 + v16(x, y, z) * 0.15;
    data[o] = 255 * Math.min(1, Math.max(0, (p * 0.6 + a * 0.4 - 0.2) * 1.5));
    data[o + 1] = 255 * (a * 0.45 + b * 0.55); data[o + 3] = 255;
  }
  const t = new THREE.Data3DTexture(data, n, n, n);
  t.format = THREE.RGBAFormat; t.minFilter = t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.needsUpdate = true;
  return t;
}

export class Sky {
  constructor(renderer, env, { width = 3072 } = {}) {
    this.renderer = renderer; this.env = env;
    const opt = { type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false, wrapS: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false };
    this.maps = [0, 1, 2].map(() => new THREE.WebGLRenderTarget(width, width / 4, opt)); // two shown, one being painted
    this.small = new THREE.WebGLRenderTarget(64, 16, { ...opt, minFilter: THREE.LinearFilter, type: THREE.FloatType });
    this.uniforms = { uSkyA: { value: this.maps[0].texture }, uSkyB: { value: this.maps[1].texture }, uSkyMix: { value: 0 }, uSunDisc: { value: new THREE.Color() } };
    this.paint = new Pass(PAINT, {
      uSun: env.uniforms.uSunDir, uSunE: { value: SUN_E }, uHaze: { value: 1 }, uCover: { value: 0.3 }, uThick: { value: 900 }, uT: { value: 0 },
      uFogK: { value: 0 }, uFogTop: { value: 120 }, uCirrus: { value: 0.4 }, uDrift: { value: new THREE.Vector2() }, uNoise: { value: noise3() },
    });
    this.shrink = new Pass('in vec2 vUv; out vec4 o; uniform sampler2D uMap; void main() { o = textureLod(uMap, vUv, 5.0); }', { uMap: { value: null } });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, side: THREE.BackSide, depthWrite: false, depthTest: false,
      uniforms: { ...env.uniforms, ...this.uniforms },
      vertexShader: 'out vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position * 2000.0, 1.0); }', // beyond the near plane however high the eye is (high.js)
      fragmentShader: `precision highp float; in vec3 vD; out vec4 o; uniform vec3 uSunDir, uSunDisc; ${SKY_GLSL}
        void main() { vec3 d = normalize(vD); vec2 uv = skyUv(d); vec4 a = mix(textureLod(uSkyA, uv, 0.0), textureLod(uSkyB, uv, 0.0), uSkyMix);
          // The sun's disc (half a degree), and the glare round it that an eye or a lens adds.
          float c = dot(d, uSunDir), r = acos(clamp(c, -1.0, 1.0));
          vec3 s = uSunDisc * ((1.0 - smoothstep(0.0042, 0.0052, r)) * 60.0 + 0.55 * exp(-r * 42.0) + 0.05 * exp(-r * 9.0));
          o = vec4(a.rgb + s * a.a * a.a, 1.0); }`,
    }));
    this.dome.frustumCulled = false; this.dome.renderOrder = -1000;
    this.slice = 0; this.hold = 0; this.time = 0;
  }

  // still: the clouds stay where they are, as when only the time changes.
  set(c, still = false) {
    const s = sunAt(c.date, c.time), R = Math.PI / 180, u = this.paint.uniforms, eu = this.env.uniforms;
    const el = s.elevation * R, az = s.azimuth * R;
    eu.uSunDir.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
    this.sun = s; this.c = c;
    u.uHaze.value = Math.min(6, Math.max(1, 30000 / Math.max(c.visibility, 3000)));
    u.uCover.value = c.cloud; u.uThick.value = 500 + 700 * c.cloud; u.uCirrus.value = c.cirrus ?? 0.5;
    u.uFogK.value = c.visibility < 3000 ? 3.0 / c.visibility : 0;
    const a = (c.wind.from * Math.PI) / 180, v = Math.max(3, c.wind.speed) * 1.3;
    this.wind = [Math.sin(a) * v, -Math.cos(a) * v]; // the noise moves the other way
    if (still) this.drift(-24); // back to where they were in the first of the two maps shown
    this.sliceAll(this.maps[0]); this.drift(12); this.sliceAll(this.maps[1]); this.drift(12);
    this.slice = 0; this.hold = 0;
    this.light();
  }
  drift(dt) { const d = this.paint.uniforms.uDrift.value; d.x += this.wind[0] * dt; d.y += this.wind[1] * dt; this.paint.uniforms.uT.value += dt; }
  sliceAll(rt) { rt.scissorTest = false; this.paint.render(this.renderer, rt); this.mips(rt); }
  mips(rt) {
    // three makes mips when a target is left: ask for it once, by an empty pass.
    rt.texture.generateMipmaps = true;
    const r = this.renderer, old = r.getRenderTarget();
    r.setRenderTarget(rt); const gl = r.getContext(), p = r.properties.get(rt.texture);
    gl.bindTexture(gl.TEXTURE_2D, p.__webglTexture); gl.generateMipmap(gl.TEXTURE_2D); r.state.unbindTexture();
    r.setRenderTarget(old); rt.texture.generateMipmaps = false;
  }

  // The scene's lights from the map: the sun through the air (and cloud), the sky's light, the haze.
  light() {
    const { renderer: r, env, small, c } = this, W = 64, H = 16, px = new Float32Array(W * H * 4);
    this.shrink.uniforms.uMap.value = this.maps[0].texture;
    this.shrink.render(r, small); r.readRenderTargetPixels(small, 0, 0, W, H, px);
    const sum = [0, 0, 0], row = new Float32Array(W * 3), hor = [0, 0, 0], zen = [0, 0, 0]; let hz = 0, zn = 0;
    for (let j = 0; j < H; j++) {
      const v = (j + 0.5) / H, e0 = (j / H) ** 2 * Math.PI / 2, e1 = ((j + 1) / H) ** 2 * Math.PI / 2, el = v * v * Math.PI / 2;
      const w = ((Math.sin(e1) ** 2 - Math.sin(e0) ** 2) * Math.PI) / W; // cosine-weighted solid angle
      for (let i = 0; i < W; i++) for (let k = 0; k < 3; k++) {
        const q = px[(j * W + i) * 4 + k];
        sum[k] += q * w; if (j === 2 || j === 3) { hor[k] += q; hz += 1 / 3; row[i * 3 + k] += q / 2; } if (j > 11) { zen[k] += q; zn += 1 / 3; }
      }
    }
    const s = env.uniforms.uSunDir.value, air = this.sunColour(s.y), fog = c.visibility < 3000 ? Math.exp(-3 * 120 / c.visibility / Math.max(s.y, 0.05)) : 1;
    // The sun at the sea: mostly clear between broken clouds, gone under a full sheet.
    const through = fog * (c.cloud < 0.6 ? 1 : Math.max(0, 1 - (c.cloud - 0.6) / 0.35) ** 1.5);
    this.uniforms.uSunDisc.value.setRGB(...air.map((a) => a * SUN_E));
    const m = Math.max(...air, 1e-4);
    env.sun.color.setRGB(...air.map((a) => a / m)); env.sun.intensity = m * SUN_E * through;
    env.uniforms.uSunColor.value.setRGB(...air.map((a) => a * SUN_E * through));
    this.skyE = sum; // irradiance on a flat surface from the sky
    // Light in the shade: what comes from each part of the sky, and what sunlit ground throws back up, which is half of what a wall in shade gets.
    const probe = env.around.sh.coefficients, basis = new Array(9), d = new THREE.Vector3(), back = sum.map((x, k) => (x + air[k] * SUN_E * through * Math.max(s.y, 0)) * GROUND[k] / Math.PI);
    probe.forEach((v) => v.set(0, 0, 0));
    const add = (el, az, w, l) => { d.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)); THREE.SphericalHarmonics3.getBasisAt(d, basis); probe.forEach((v, n) => { v.x += l[0] * basis[n] * w; v.y += l[1] * basis[n] * w; v.z += l[2] * basis[n] * w; }); };
    for (let j = 0; j < H; j++) {
      const e0 = (j / H) ** 2 * Math.PI / 2, e1 = ((j + 1) / H) ** 2 * Math.PI / 2, w = (Math.sin(e1) - Math.sin(e0)) * 2 * Math.PI / W, el = Math.asin((Math.sin(e0) + Math.sin(e1)) / 2);
      for (let i = 0; i < W; i++) { const o = (j * W + i) * 4, az = ((i + 0.5) / W - 0.5) * 2 * Math.PI; add(el, az, w, [px[o], px[o + 1], px[o + 2]]); add(-el, az, w, back); }
    }
    // An eye opens as the light goes: some of the way, so that evening is still darker than noon.
    const lum = (v) => 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2], fall = lum(sum) + lum(air) * SUN_E * through * Math.max(s.y, 0);
    r.toneMappingExposure = Math.min(2.4, Math.max(1, (FULL / Math.max(fall, 1e-3)) ** 0.42)); this.fall = fall;
    env.uniforms.uSkyHorizon.value.setRGB(...hor.map((x) => x / hz)); env.uniforms.uSkyTop.value.setRGB(...zen.map((x) => x / zn));
    env.uniforms.uFogColor.value.setRGB(...fit(row, W, s)); // and what glows round the sun goes to app/air.js
    env.uniforms.uFogDensity.value = 1.978 / c.visibility; if (env.fog) env.fog.density = 1.978 / c.visibility; // 2 % contrast left at the visibility (Koschmieder)
  }
  sunColour(sinEl) {
    const haze = this.paint.uniforms.uHaze.value, el = (Math.asin(sinEl) * 180) / Math.PI;
    if (el < -0.6) return [0, 0, 0];
    const m = 1 / (Math.max(sinEl, 0) + 0.50572 * Math.pow(Math.max(el, -0.5) + 6.07995, -1.6364)); // Kasten and Young's air mass
    return [[5.802e-6, 0.65e-6], [13.558e-6, 1.881e-6], [33.1e-6, 0.085e-6]].map(([r, o]) => Math.exp(-m * (r * 8000 + 4.44e-6 * haze * 1200) - Math.min(m, 12) * o * 15000));
  }

  // A strip of the next map each frame; when it is done, ease to it.
  update(dt) {
    this.time += dt;
    const N = 192, rt = this.maps[2], edge = (i) => Math.floor((i * rt.width) / N); // whole pixels: a strip that ends between two leaves a line in the sky
    if (this.slice < N) {
      rt.scissorTest = true; rt.scissor.set(edge(this.slice), 0, edge(this.slice + 1) - edge(this.slice), rt.height);
      this.paint.render(this.renderer, rt); this.slice++;
      if (this.slice === N) this.mips(rt);
    }
    this.uniforms.uSkyMix.value = Math.min(1, this.uniforms.uSkyMix.value + dt / 12);
    if (this.uniforms.uSkyMix.value >= 1 && this.slice === N) {
      this.maps.push(this.maps.shift()); // b becomes a, the new one b
      this.uniforms.uSkyA.value = this.maps[0].texture; this.uniforms.uSkyB.value = this.maps[1].texture;
      this.uniforms.uSkyMix.value = 0; this.slice = 0; this.drift(12);
    }
  }
}
