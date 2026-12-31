// The sky: air, haze and clouds, painted into a map of the upper hemisphere that the background, the water's
// reflections and the scene's lights all read, so they always agree. The air is single scattering through Rayleigh,
// aerosol and ozone layers (coefficients of Bruneton and Neyret 2008 and Hillaire 2020) with an allowance for light
// scattered more than once. The clouds are volumes (clouds.js); the map is repainted a strip at
// a time, and the picture eases from one map to the next, so the clouds drift without costing a frame.
// Approximations, stated: see clouds.js.
import * as THREE from 'three';
import { fit } from '../app/air.js';
import { AIR_GLSL, CLOUDS_GLSL, Clouds, Light, makeNoise } from './clouds.js';
import { NIGHT_GLSL, Night } from './night.js';
import { Pass } from './pass.js';
import { SKY_GLSL } from './sky-map.js';
import { sunAt } from './sun.js';

const FULL = 2.6; // the light on level ground, in the same units, that needs no opening of the eye
const GROUND = [0.24, 0.22, 0.15]; // the share of light the land sends back: between turf (about 0.15) and dry sand (about 0.4)
const KEY = 0.262; // how bright the sky looked at is made when the sun is low
const MOON = [0.62, 0.84, 1.16], MOON_E = 0.20; // moonlight's colour as the eye has it, which sees blue best in the dark (Purkinje), and a full moon's strength, both by eye: the real one is 400,000 times weaker than the sun
const DARK = [0.0060, 0.0094, 0.0158]; // the sky on a clear night with no moon, by eye
export const SUN_E = 4.6; // the sun's strength above the air, in the scene's light units (three's directional light)

export { SKY_GLSL };

// The clear air, seen from the sea: painted afresh only when the sun or the haze changes.
const AIR = /* glsl */ `
in vec2 vUv; out vec4 o; uniform float uWarm; uniform vec3 uSol, uSolE, uMoon, uMoonE, uDim;
${AIR_GLSL}
vec3 air(vec3 d, vec3 src) {
  vec3 p0 = vec3(0.0, RG + 5.0, 0.0);
  float mu = dot(d, src), L = top(p0, d, RT), prev = 0.0; vec3 T = vec3(1.0), sky = vec3(0.0);
  for (int i = 1; i <= 40; i++) {
    float q = float(i) / 40.0, t = L * q * q, dt = t - prev, m = (t + prev) * 0.5; prev = t;
    vec3 p = p0 + d * m; vec3 n = dens(length(p) - RG); vec3 e = ext(n); vec3 st = exp(-e * dt);
    vec3 s = trans(p, src) * (BR * n.x * 0.0596831 * (1.0 + mu * mu) + BM * n.y * hg(mu, 0.8) * 0.9);
    // Light that has scattered before: even in all directions, a share of what the sun puts in (set so that
    // the sky gives about a sixth of the sun's light on a clear noon, as it does).
    vec3 again = (BR * n.x + BM * n.y) * 0.0795775 * (1.25 * trans(p, normalize(vec3(src.x, max(src.y, 0.17), src.z))) * mix(0.62, 1.0, smoothstep(0.0, 0.17, src.y)) + 0.02) * smoothstep(-0.2, 0.0, src.y);
    sky += T * (s + again) * (1.0 - st) / max(e, vec3(1e-9)); T *= st;
  }
  return sky;
}
void main() {
  float az = (vUv.x - 0.5) * 6.2831853, v = clamp((vUv.y - 0.001) / 0.998, 0.0, 1.0), el = max(v * v * 1.5707963, 0.0008);
  vec3 d = vec3(sin(az) * cos(el), sin(el), -cos(az) * cos(el));
  vec3 sky = air(d, uSol);
  // The band above a low sun is orange to the eye and in photographs; worked out from three colours alone it comes out greenish. Set by eye against six photographs.
  float warm = clamp(1.0 - 1.6 * sky.b / max(sky.r, 1e-6), 0.0, 1.0) * uWarm; sky *= vec3(1.0 + 0.10 * warm, 1.0 - 0.17 * warm, 1.0 - 0.10 * warm);
  sky *= uSolE; if (uMoonE.g > 0.0) sky += air(d, uMoon) * uMoonE;
  sky += uDim * (0.55 + 0.8 * pow(1.0 - d.y, 4.0)); // the night air's own faint light and the stars', more of it towards the horizon
  o = vec4(min(sky, vec3(60.0)), 1.0);
}`;

// The whole sky, clouds and all, for the water, the lights, and the background where the view's own clouds (clouds.js) are not walked.
const PAINT = /* glsl */ `
#define STEPS 40
#define SHAFT 14
in vec2 vUv; out vec4 o; uniform float uFogK, uFogTop; uniform sampler2D uAir; uniform vec3 uFrom;
${AIR_GLSL}
${CLOUDS_GLSL}
void main() {
  float az = (vUv.x - 0.5) * 6.2831853, v = clamp((vUv.y - 0.001) / 0.998, 0.0, 1.0), el = max(v * v * 1.5707963, 0.0008);
  vec3 d = vec3(sin(az) * cos(el), sin(el), -cos(az) * cos(el));
  float jit = 0.3 + 0.4 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  o = over(uFrom, d, textureLod(uAir, vUv, 0.0).rgb, jit);
  // Sea fog: a bright layer, its top uFogTop metres up.
  if (uFogK > 0.0) {
    float f = 1.0 - exp(-uFogK * min(uFogTop / max(d.y, 0.002), 60000.0)), down = max(uSun.y, 0.05), mu = dot(d, uSun);
    vec3 low = uSunE * trans(vec3(0.0, RG + 1200.0, 0.0), uSun);
    vec3 fog = low * (0.16 * down + 0.10 * exp(-uFogK * uFogTop / down) * hg(mu, 0.75)) + uSunE * vec3(0.026, 0.030, 0.034) * smoothstep(-0.1, 0.4, uSun.y);
    o.rgb = mix(o.rgb, fog, f);
  }
  o.rgb = min(o.rgb, vec3(60.0));
}`;

export class Sky {
  constructor(renderer, env, { width = 3072, noise = 128, clouds = null } = {}) {
    this.renderer = renderer; this.env = env;
    const opt = { type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false, wrapS: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false };
    this.maps = [0, 1, 2].map(() => new THREE.WebGLRenderTarget(width, width / 4, opt)); // two shown, one being painted
    this.small = new THREE.WebGLRenderTarget(64, 16, { ...opt, minFilter: THREE.LinearFilter, type: THREE.FloatType });
    this.uniforms = { uSkyA: { value: this.maps[0].texture }, uSkyB: { value: this.maps[1].texture }, uSkyMix: { value: 0 }, uSunDisc: { value: new THREE.Color() } };
    this.clear = new THREE.WebGLRenderTarget(1024, 256, opt); // the air alone
    const u = {
      uSun: env.uniforms.uSunDir, uSunE: { value: new THREE.Vector3(SUN_E, SUN_E, SUN_E) }, uSol: { value: new THREE.Vector3(0, 1, 0) }, uSolE: { value: new THREE.Vector3() }, uMoon: { value: new THREE.Vector3(0, 1, 0) }, uMoonE: { value: new THREE.Vector3() }, uDim: { value: new THREE.Vector3() }, uWarm: { value: 0 }, uHaze: { value: 1 }, uCover: { value: 0.3 }, uThick: { value: 900 }, uT: { value: 0 }, uLow: { value: 0 }, uShafts: { value: 1.2 }, uStorm: { value: 0 },
      uCirrus: { value: 0.4 }, uNoise: { value: makeNoise(renderer, noise) }, uAir: { value: this.clear.texture }, uAmb: { value: new THREE.Vector3() }, uSunAt: { value: new THREE.Vector3() }, uLight: { value: null }, uPast: { value: this.maps[1].texture },
    };
    this.now = { value: new THREE.Vector2() }; // where the clouds have drifted to at this moment; the map's are a little ahead
    this.sunlit = new Light(renderer, { ...u, uDrift: this.now }); u.uLight.value = this.sunlit.texture;
    this.night = new Night(); this.night.sky = this.uniforms;
    this.paint = new Pass(PAINT, { ...u, uFogK: { value: 0 }, uFogTop: { value: 120 }, uDrift: { value: new THREE.Vector2() }, uFrom: { value: new THREE.Vector3(0, 2, -4000) } });
    this.air = new Pass(AIR, u);
    this.clouds = clouds ? new Clouds(renderer, { ...u, uDrift: this.now }, clouds) : null;
    this.shrink = new Pass('in vec2 vUv; out vec4 o; uniform sampler2D uMap; uniform float uLod; void main() { o = textureLod(uMap, vUv, uLod); }', { uMap: { value: null }, uLod: { value: 5 } });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, side: THREE.BackSide, depthWrite: false, depthTest: false,
      uniforms: { ...env.uniforms, ...this.uniforms, ...this.night.uniforms, uView: { value: null }, uViewSize: { value: new THREE.Vector2(1, 1) }, uViewOn: { value: 0 } },
      vertexShader: 'out vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position * 2000.0, 1.0); }', // beyond the near plane however high the eye is (high.js)
      fragmentShader: `precision highp float; in vec3 vD; out vec4 o; uniform vec3 uSunDir, uSunDisc; uniform sampler2D uView; uniform vec2 uViewSize; uniform float uViewOn; ${SKY_GLSL}${NIGHT_GLSL}
        void main() { vec3 d = normalize(vD); vec2 uv = skyUv(d); vec4 a; if (uViewOn > 0.5) a = textureLod(uView, gl_FragCoord.xy / uViewSize, 0.0);
          else { vec2 e = 0.9 / vec2(textureSize(uSkyA, 0)), f = vec2(e.x, -e.y) * 0.5; e *= vec2(0.5, 1.0); f.x *= 2.0; // four near places, or the grain of the walk through the cloud shows
            a = 0.25 * mix(textureLod(uSkyA, uv + e, 0.0) + textureLod(uSkyA, uv - e, 0.0) + textureLod(uSkyA, uv + f, 0.0) + textureLod(uSkyA, uv - f, 0.0), textureLod(uSkyB, uv + e, 0.0) + textureLod(uSkyB, uv - e, 0.0) + textureLod(uSkyB, uv + f, 0.0) + textureLod(uSkyB, uv - f, 0.0), uSkyMix); }
          // The sun's disc (half a degree), and the glare round it that an eye or a lens adds.
          float c = dot(d, uSunDir), r = acos(clamp(c, -1.0, 1.0));
          vec3 s = uSunDisc * ((1.0 - smoothstep(0.0042, 0.0052, r)) * 60.0 + 0.55 * exp(-r * 42.0) + 0.05 * exp(-r * 9.0));
          o = vec4(a.rgb + s * a.a * a.a + beyond(d) * a.a * a.a + moonGlare(d) * (0.25 + 0.75 * a.a) * smoothstep(-0.02, 0.02, uMoonDir.y), 1.0); }`,
    }));
    this.dome.frustumCulled = false; this.dome.renderOrder = -1000; this.dome.add(this.night.group);
    this.slice = 0; this.hold = 0; this.time = 0;
  }

  // still: the clouds stay where they are, as when only the time changes.
  set(c, still = false) {
    const s = sunAt(c.date, c.time), R = Math.PI / 180, u = this.paint.uniforms, eu = this.env.uniforms, step = THREE.MathUtils.smoothstep, mo = this.night.set(c.date, c.time, s.elevation);
    const el = s.elevation * R, az = s.azimuth * R;
    u.uSol.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)); u.uMoon.value.set(...mo.dir);
    // Night. As the sun sinks the light falls 400,000 times and the eye opens to meet it: here the strengths themselves are set to what the eye makes of them.
    const dark = this.dark = step(-s.elevation, 3, 11), moon = MOON_E * mo.light ** 0.55 * step(-s.elevation, 4, 10) * step(mo.elevation, -0.6, 3);
    this.moonlit = this.byMoon = s.elevation < -5; // whose light falls on things: the sun gives none itself once it is down
    const dusk = SUN_E * (1 - step(-s.elevation, 2.5, 17)) ** 2; u.uSolE.value.set(dusk, dusk, dusk); u.uMoonE.value.fromArray(MOON).multiplyScalar(moon); u.uDim.value.fromArray(DARK).multiplyScalar(dark);
    eu.uSunDir.value.copy(this.byMoon && mo.elevation > -0.6 ? u.uMoon.value : u.uSol.value); if (this.byMoon) u.uSunE.value.copy(u.uMoonE.value); else u.uSunE.value.copy(u.uSolE.value);
    eu.uNight.value = step(-s.elevation, -1, 6); eu.uDark.value = step(-s.elevation, 3, 9); this.moon = mo;
    this.night.uniforms.uMoonDisc.value.setRGB(1, 0.98, 0.94).multiplyScalar(0.16 + 5.5 * step(-s.elevation, -4, 7)); this.night.uniforms.uStarsOn.value = step(-s.elevation, 8, 15) * (1 - 0.75 * Math.min(1, moon / MOON_E));
    this.faintest = -3.5 + 10 * step(-s.elevation, 1, 14) - 1.6 * Math.min(1, moon / MOON_E); // the faintest star to be seen: Venus soon after sunset, the bright ones at about -6, all by -14, but not beside a bright moon
    this.sun = s; this.c = c;
    u.uHaze.value = Math.min(6, Math.max(1, 30000 / Math.max(c.visibility, 3000)));
    u.uCover.value = c.cloud + Math.min(c.cloud * 2, 0.21 * Math.max(0, 1 - c.cloud / 0.8)); // so that the share of the sky they hide comes out as asked (measured)
    u.uThick.value = 500 + 700 * c.cloud; u.uCirrus.value = c.cirrus ?? 0.5;
    u.uFogK.value = c.visibility < 3000 ? 3.0 / c.visibility : 0;
    const a = (c.wind.from * Math.PI) / 180, v = Math.max(3, c.wind.speed) * 1.3;
    this.wind = [Math.sin(a) * v, -Math.cos(a) * v]; // the noise moves the other way
    u.uStorm.value = THREE.MathUtils.smoothstep(c.wind.speed, 12, 18) * THREE.MathUtils.smoothstep(c.cloud, 0.5, 0.7);
    u.uWarm.value = 1 - step(s.elevation, 6, 16); u.uLow.value = this.byMoon ? 1 - step(mo.elevation, 6, 16) : u.uWarm.value; this.low = u.uWarm.value;
    this.breathe();
    if (still) this.drift(-24); // back to where they were in the first of the two maps shown
    this.from = u.uDrift.value.clone(); this.now.value.copy(this.from); this.sunlit.all();
    u.uPast.value = this.maps[0].texture; if (!still) this.sliceAll(this.maps[2]); u.uPast.value = this.maps[2].texture;
    this.sliceAll(this.maps[0]); u.uPast.value = this.maps[0].texture; this.drift(12); this.sliceAll(this.maps[1]); this.drift(12);
    if (this.clouds) this.clouds.fresh = true;
    this.slice = 0; this.hold = 0;
    this.light();
  }
  drift(dt) { const d = this.paint.uniforms.uDrift.value; d.x += this.wind[0] * dt; d.y += this.wind[1] * dt; this.paint.uniforms.uT.value += dt; }
  // The clear air, and the light it gives the clouds.
  breathe() {
    this.air.render(this.renderer, this.clear); this.mips(this.clear);
    const W = 64, H = 16, px = this.read(this.clear), sum = [0, 0, 0];
    for (let j = 0; j < H; j++) { const w = (Math.sin(((j + 1) / H) ** 2 * Math.PI / 2) - Math.sin((j / H) ** 2 * Math.PI / 2)) / W; for (let i = 0; i < W; i++) for (let k = 0; k < 3; k++) sum[k] += px[(j * W + i) * 4 + k] * w; }
    this.paint.uniforms.uAmb.value.fromArray(sum); // the mean of the clear sky
  }
  read(rt) {
    const px = new Float32Array(64 * 16 * 4), u = this.shrink.uniforms; u.uMap.value = rt.texture; u.uLod.value = Math.log2(rt.width / 64);
    this.shrink.render(this.renderer, this.small); this.renderer.readRenderTargetPixels(this.small, 0, 0, 64, 16, px); return px;
  }
  // An eye, or a camera, turned to a low sun closes: the land goes dark against the sky, and the sky keeps its colour. By day nothing changes.
  meter(camera, dt) {
    const e = camera.matrixWorld.elements, x = -e[8], y = -e[9], z = -e[10], W = 64, H = 16, near = 9 * Math.min(7, Math.max(1, (50 / camera.fov) ** 1.4)); let sum = 0, all = 0; // a long lens sees less of the sky
    for (let j = 0; j < H; j++) { const el = ((j + 0.5) / H) ** 2 * Math.PI / 2, c = Math.cos(el), area = c * (j + 0.5);
      for (let i = 0; i < W; i++) { const az = ((i + 0.5) / W - 0.5) * 2 * Math.PI, w = area * Math.exp(near * (Math.sin(az) * c * x + Math.sin(el) * y - Math.cos(az) * c * z - 1)), o = (j * W + i) * 4; sum += w * Math.log(0.2126 * this.px[o] + 0.7152 * this.px[o + 1] + 0.0722 * this.px[o + 2] + 1e-4); all += w; } }
    this.bright = Math.exp(sum / all);
    const m = this.night.uniforms, off = m.uMoonDir.value.x * x + m.uMoonDir.value.y * y + m.uMoonDir.value.z * z, big = 2 * m.uMoonSize.value * 57.3 / camera.fov; // the moon itself, through a long lens
    let to = this.open + (Math.min(this.open, KEY / this.bright ** 0.55) - this.open) * this.low; const was = this.renderer.toneMappingExposure;
    if (this.dark && off > 0) to *= 1 - 0.86 * THREE.MathUtils.smoothstep(big, 0.04, 0.25) * THREE.MathUtils.smoothstep(off, Math.cos(camera.fov / 57.3 * 0.7), Math.cos(camera.fov / 57.3 * 0.35));
    this.renderer.toneMappingExposure = this.metered ? was + (to - was) * (1 - Math.exp(-dt / 0.8)) : to; this.metered = true;
    // Our eyes, and a photographer who opens the shadows, still see into the shade beneath such a sky. Judged by eye.
    this.env.around.intensity = 1 + (Math.max(1, this.open / this.renderer.toneMappingExposure) ** 0.75 - 1) * this.low;
  }
  // The view's own clouds, just before the world is drawn; done() after it. Fog hides them, and the map has the fog.
  view(camera, w, h) {
    this.night.view(this.faintest, h, this.since ?? 0);
    const u = this.dome.material.uniforms, p = this.paint.uniforms, at = p.uSunAt.value; this.eye = camera.position;
    if (Math.hypot(at.x - this.eye.x, at.z - this.eye.z) > 3000) { at.set(this.eye.x, 0, this.eye.z); this.sunlit.all(); } else this.sunlit.step();
    if (!this.clouds || p.uFogK.value > 0) return;
    this.clouds.render(camera, w, h); u.uView.value = this.clouds.texture; u.uViewSize.value.set(w, h); u.uViewOn.value = 1;
  }
  done() { this.dome.material.uniforms.uViewOn.value = 0; }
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
    const { renderer: r, env, c } = this, u = this.paint.uniforms, W = 64, H = 16, px = this.px = this.read(this.maps[0]);
    const sum = [0, 0, 0], row = new Float32Array(W * 3), hor = [0, 0, 0], zen = [0, 0, 0]; let hz = 0, zn = 0;
    for (let j = 0; j < H; j++) {
      const v = (j + 0.5) / H, e0 = (j / H) ** 2 * Math.PI / 2, e1 = ((j + 1) / H) ** 2 * Math.PI / 2, el = v * v * Math.PI / 2;
      const w = ((Math.sin(e1) ** 2 - Math.sin(e0) ** 2) * Math.PI) / W; // cosine-weighted solid angle
      for (let i = 0; i < W; i++) for (let k = 0; k < 3; k++) {
        const q = px[(j * W + i) * 4 + k];
        sum[k] += q * w; if (j === 2 || j === 3) { hor[k] += q; hz += 1 / 3; row[i * 3 + k] += q / 2; } if (j > 11) { zen[k] += q; zn += 1 / 3; }
      }
    }
    const s = env.uniforms.uSunDir.value, E = SUN_E, air = this.sunColour(s.y).map((a, k) => (a * u.uSunE.value.getComponent(k)) / E), fog = c.visibility < 3000 ? Math.exp(-3 * 120 / c.visibility / Math.max(s.y, 0.05)) : 1;
    // The sun at the sea: mostly clear between broken clouds, gone under a full sheet.
    const through = fog * (c.cloud < 0.6 ? 1 : Math.max(0, 1 - (c.cloud - 0.6) / 0.35) ** 1.5);
    this.uniforms.uSunDisc.value.setRGB(...air.map((a) => (this.byMoon ? 0 : a * E)));
    // What falls on things comes from the glow round a low sun as well as from its disc, and is less red than the disc alone. How much is judged by eye.
    const grey = 0.3 * u.uLow.value * (0.2126 * air[0] + 0.7152 * air[1] + 0.0722 * air[2]) * 1.5, fall1 = air.map((a) => a * (1 - 0.3 * u.uLow.value) + grey), m = Math.max(...fall1, 1e-9);
    env.sun.color.setRGB(...fall1.map((a) => a / m)); env.sun.intensity = m * E * through;
    env.uniforms.uSunColor.value.setRGB(...air.map((a, k) => (a * 0.8 + fall1[k] * 0.2) * E * through)); // the water mirrors the disc itself
    this.skyE = sum; // irradiance on a flat surface from the sky
    // Light in the shade: what comes from each part of the sky, and what sunlit ground throws back up, which is half of what a wall in shade gets.
    const probe = env.around.sh.coefficients, basis = new Array(9), d = new THREE.Vector3(), back = sum.map((x, k) => (x + air[k] * E * through * Math.max(s.y, 0)) * GROUND[k] / Math.PI);
    probe.forEach((v) => v.set(0, 0, 0));
    const add = (el, az, w, l) => { d.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)); THREE.SphericalHarmonics3.getBasisAt(d, basis); probe.forEach((v, n) => { v.x += l[0] * basis[n] * w; v.y += l[1] * basis[n] * w; v.z += l[2] * basis[n] * w; }); };
    for (let j = 0; j < H; j++) {
      const e0 = (j / H) ** 2 * Math.PI / 2, e1 = ((j + 1) / H) ** 2 * Math.PI / 2, w = (Math.sin(e1) - Math.sin(e0)) * 2 * Math.PI / W, el = Math.asin((Math.sin(e0) + Math.sin(e1)) / 2);
      for (let i = 0; i < W; i++) { const o = (j * W + i) * 4, az = ((i + 0.5) / W - 0.5) * 2 * Math.PI; add(el, az, w, [px[o], px[o + 1], px[o + 2]]); add(-el, az, w, back); }
    }
    // An eye opens as the light goes: some of the way, so that evening is still darker than noon.
    const lum = (v) => 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2], fall = lum(sum) + lum(air) * E * through * Math.max(s.y, 0);
    this.open = Math.min(2.4, Math.max(1, (FULL / Math.max(fall, 1e-3)) ** 0.42)); this.fall = fall; r.toneMappingExposure = this.open;
    env.uniforms.uSkyHorizon.value.setRGB(...hor.map((x) => x / hz)); env.uniforms.uSkyTop.value.setRGB(...zen.map((x) => x / zn));
    env.uniforms.uFogColor.value.setRGB(...fit(row, W, this.sun.elevation > -9 ? u.uSol.value : s)); // and what glows round the sun goes to app/air.js
    env.uniforms.uFogDensity.value = 1.978 / c.visibility; if (env.fog) env.fog.density = 1.978 / c.visibility; // 2 % contrast left at the visibility (Koschmieder)
  }
  sunColour(sinEl) {
    const haze = this.paint.uniforms.uHaze.value, el = (Math.asin(sinEl) * 180) / Math.PI;
    if (el < -0.6) return [0, 0, 0];
    const m = 1 / (Math.max(sinEl, 0) + 0.50572 * Math.pow(Math.max(el, -0.5) + 6.07995, -1.6364)); // Kasten and Young's air mass
    return [[5.802e-6, 0.65e-6], [13.558e-6, 1.881e-6], [33.1e-6, 0.085e-6]].map(([r, o], k) => Math.exp(-m * (r * 8000 + 4.44e-6 * [0.78, 1, 1.28][k] * haze * 1200) - Math.min(m, 12) * o * 15000));
  }

  // A strip of the next map each frame; when it is done, ease to it.
  update(dt) {
    this.time += dt; this.since = dt;
    const N = 192, rt = this.maps[2], edge = (i) => Math.floor((i * rt.width) / N); // whole pixels: a strip that ends between two leaves a line in the sky
    if (this.slice === 0 && this.eye) this.paint.uniforms.uFrom.value.set(this.eye.x, 2, this.eye.z);
    if (this.slice < N) {
      rt.scissorTest = true; rt.scissor.set(edge(this.slice), 0, edge(this.slice + 1) - edge(this.slice), rt.height);
      this.paint.render(this.renderer, rt); this.slice++;
      if (this.slice === N) this.mips(rt);
    }
    this.uniforms.uSkyMix.value = Math.min(1, this.uniforms.uSkyMix.value + dt / 12);
    if (this.uniforms.uSkyMix.value >= 1 && this.slice === N) {
      this.maps.push(this.maps.shift()); // b becomes a, the new one b
      this.uniforms.uSkyA.value = this.maps[0].texture; this.uniforms.uSkyB.value = this.maps[1].texture;
      this.paint.uniforms.uPast.value = this.maps[0].texture; this.uniforms.uSkyMix.value = 0; this.slice = 0; this.from.x += this.wind[0] * 12; this.from.y += this.wind[1] * 12; this.drift(12);
    }
    const ago = this.uniforms.uSkyMix.value * 12; this.now.value.set(this.from.x + this.wind[0] * ago, this.from.y + this.wind[1] * ago);
  }
}
