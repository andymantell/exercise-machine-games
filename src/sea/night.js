// The night sky: the stars of the Yale catalogue, the planets, the Milky Way and the moon, each where it really is for the date and hour (heavens.js).
// The stars are points, the rest is drawn into the sky's dome (sky.js). All of it stands behind the clouds and dims towards the horizon.
// Approximations, stated: beside the moon's light the stars are far brighter than they are, and the range from the brightest to the faintest is squeezed, as no screen can
// show it; the Milky Way is as bright as a long exposure would have it at the start of what the eye can see. How bright each is was judged by eye.
import * as THREE from 'three';
import { heavens } from './heavens.js';
import { SKY_GLSL } from './sky-map.js';

const FAINTEST = 6.5, base = import.meta.env?.BASE_URL ?? './';

// What the sky's dome needs to draw the moon and the Milky Way. a: what is behind the clouds is seen through this much; ext: the air's dimming.
export const NIGHT_GLSL = /* glsl */ `
uniform sampler2D uMilky, uMoonFace; uniform mat3 uStarsAt, uMoonAt; uniform vec3 uMoonSun, uMoonDisc; uniform vec3 uMoonDir; uniform float uMoonSize, uStarsOn;
vec3 beyond(vec3 d) {
  vec3 c = vec3(0.0), air = exp(-vec3(0.10, 0.16, 0.30) * (1.0 / max(d.y + 0.03, 0.03) - 0.97));
  if (uStarsOn > 0.0) {
    vec3 q = d * uStarsAt; vec2 at = vec2(0.5 - atan(q.y, q.x) * 0.15915494, asin(clamp(q.z, -1.0, 1.0)) * 0.31830989 + 0.5); // d * m: the turn back
    vec3 m = textureGrad(uMilky, at, vec2(0.0006, 0.0), vec2(0.0, 0.0012)).rgb; m *= m; m = max(m - 0.012, 0.0); m = m / (0.25 + dot(m, vec3(0.33)));
    c += mix(vec3(dot(m, vec3(0.3, 0.5, 0.2))) * vec3(0.86, 0.96, 1.12), m, 0.45) * uStarsOn * 0.026 * air;
  }
  float mu = dot(d, uMoonDir), r = acos(clamp(mu, -1.0, 1.0)) / uMoonSize, soft = clamp(length(vec3(dFdx(d.x), dFdx(d.y), dFdx(d.z))) / uMoonSize * 1.2, 0.0, 0.5);
  if (r < 1.0 + soft && uMoonDisc.g > 0.0) {
    {
      vec3 n = vec3(dot(d, uMoonAt[0]), dot(d, uMoonAt[1]), 0.0) / sin(uMoonSize); n.z = sqrt(max(0.0, 1.0 - dot(n.xy, n.xy))); // across it, up it, towards us
      float in_ = dot(n, uMoonSun), lit = 2.0 * max(in_, 0.0) / (max(in_, 0.0) + n.z + 1e-3); // dust sends light back the way it came: a full moon is as bright at its rim (Lommel and Seeliger)
      vec3 face = textureLod(uMoonFace, vec2(atan(n.x, n.z) * 0.31830989 + 0.5, asin(clamp(n.y, -1.0, 1.0)) * 0.31830989 + 0.5), log2(1.0 + soft * 140.0)).rgb; face *= face;
      c += face * uMoonDisc * air * (min(lit, 1.3) + 0.006) * (1.0 - smoothstep(1.0 - soft, 1.0 + soft, r)); // and a little that the earth throws on to its dark side
    }
  }
  return c;
}
// The glare round the moon that an eye, a lens or thin haze adds: s, how much of her is lit.
vec3 moonGlare(vec3 d) { float r = acos(clamp(dot(d, uMoonDir), -1.0, 1.0)); return uMoonDisc * uMoonSun.z * (0.012 * exp(-r * 60.0) + 0.0035 * exp(-r * 11.0)); }
`;

const tint = (bv) => { // about the colour of a star by its B - V (Ballesteros 2012 for the heat, then a plain fit), paled, as the eye sees them
  const t = 4600 * (1 / (0.92 * bv + 1.7) + 1 / (0.92 * bv + 0.62)), x = Math.min(1, Math.max(-1, (t - 6500) / 5500));
  return x < 0 ? [1, 1 + x * 0.32, 1 + x * 0.68] : [1 - x * 0.38, 1 - x * 0.2, 1];
};

export class Night {
  constructor() {
    this.uniforms = {
      uMilky: { value: null }, uMoonFace: { value: null }, uStarsAt: { value: new THREE.Matrix3() }, uMoonAt: { value: new THREE.Matrix3() }, uMoonSun: { value: new THREE.Vector3(0, 0, 1) },
      uMoonDisc: { value: new THREE.Color(0, 0, 0) }, uMoonDir: { value: new THREE.Vector3(0, -1, 0) }, uMoonSize: { value: 0.0045 }, uStarsOn: { value: 0 },
    };
    const none = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); none.needsUpdate = true; this.uniforms.uMilky.value = this.uniforms.uMoonFace.value = none;
    this.group = new THREE.Group(); this.group.name = 'stars'; this.on = false;
  }

  // Fetched when night first comes near, so that a day costs nothing.
  load() {
    return (this.asked ??= (async () => {
      const picture = (name) => new THREE.TextureLoader().loadAsync(`${base}sky/${name}.webp`), [milky, face, stars] = await Promise.all([picture('milkyway'), picture('moon'), fetch(`${base}sky/stars.bin`).then((r) => { if (!r.ok) throw new Error(`stars: ${r.status}`); return r.arrayBuffer(); })]);
      milky.wrapS = THREE.RepeatWrapping; this.uniforms.uMilky.value = milky; this.uniforms.uMoonFace.value = face; this.make(new DataView(stars)); if (this.at) this.place(this.at);
    })().catch((e) => { console.warn('the night sky did not load', e); }));
  }

  make(v) {
    const n = v.byteLength / 6, extra = 4, at = new Float32Array((n + extra) * 3), how = new Float32Array((n + extra) * 4), R = Math.PI / 180;
    for (let i = 0; i < n; i++) {
      const a = (v.getUint16(i * 6, true) / 65536) * 2 * Math.PI, d = (v.getInt16(i * 6 + 2, true) / 32767) * 90 * R;
      at.set([Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)], i * 3); how.set([...tint(v.getUint8(i * 6 + 5) / 80 - 0.5), v.getUint8(i * 6 + 4) / 30 - 2], i * 4);
    }
    const g = new THREE.BufferGeometry(); this.count = n;
    g.setAttribute('position', new THREE.BufferAttribute(at, 3)); g.setAttribute('how', new THREE.BufferAttribute(how, 4));
    const m = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, uniforms: { ...this.uniforms, ...this.sky, uLimit: { value: 0 }, uBig: { value: 1 }, uTime: { value: 0 } },
      vertexShader: /* glsl */ `in vec4 how; out vec3 vC; out float vW; uniform mat3 uStarsAt; uniform float uLimit, uBig, uTime; ${SKY_GLSL}
        uniform vec3 uMoonDir; uniform float uMoonSize;
        void main() {
          vec3 d = uStarsAt * position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * d * 2000.0, 1.0);
          float mag = how.w, low = 1.0 / max(d.y + 0.03, 0.03) - 0.97; mag += low * 0.16; // half a magnitude or so a third of the way down, two by the horizon
          float see = (1.0 - smoothstep(uLimit - 1.4, uLimit + 0.4, mag)) * smoothstep(0.0, 0.01, d.y); vec2 uv = skyUv(d);
          float through = mix(textureLod(uSkyA, uv, 0.0).a, textureLod(uSkyB, uv, 0.0).a, uSkyMix); see *= through * through * step(uMoonSize, acos(clamp(dot(d, uMoonDir), -1.0, 1.0)));
          // The air's trembling: quick and strong low down. The planets, which are not points, hardly do it.
          float ph = position.x * 91.7 + position.y * 57.3, tw = how.x < 0.0 ? 0.0 : 0.10 + 0.5 * smoothstep(0.8, 8.0, low), t = uTime * 6.2831853;
          float shake = 1.0 + tw * (0.5 * sin(t * 1.9 + ph * 40.0) + 0.3 * sin(t * 3.1 + ph * 77.0) + 0.2 * sin(t * 5.3 + ph * 13.0));
          float flux = pow(10.0, -0.4 * (mag - 2.0) * 0.72) * see * shake, size = uBig * (1.15 + 0.55 * clamp(2.6 - mag, 0.0, 5.0)); // brighter ones spread, as in the eye
          vW = max(size, 1.3); vC = abs(how.rgb) * exp(-vec3(0.0, 0.03, 0.10) * low) * flux * 1.1 * pow(uBig, 0.5) / max(1.0, 0.55 * vW * vW / uBig / uBig * 0.5); gl_PointSize = see > 0.0 ? vW * 3.2 : 0.0;
          if (see <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,
      fragmentShader: `precision highp float; in vec3 vC; in float vW; out vec4 o; void main() { vec2 p = (gl_PointCoord - 0.5) * 3.2; float r = dot(p, p); if (r > 2.5) discard; o = vec4(vC * (exp(-r * 2.6) - 0.0015), 1.0); }`,
    });
    this.points = new THREE.Points(g, m); this.points.frustumCulled = false; this.points.renderOrder = -999; this.points.visible = this.on; this.group.add(this.points);
  }

  // sun: how high it is, degrees. Returns the moon.
  set(date, time, sun) {
    const h = (this.at = heavens(date, time)), m = h.moon, u = this.uniforms; this.sun = sun;
    if (sun < 2) this.load(); else if (m.elevation > -1) this.load();
    this.on = sun < -3; if (this.points) { this.points.visible = this.on; this.place(h); }
    const s = h.stars; u.uStarsAt.value.set(...s);
    // The moon's own axes: across its face to our right, up it to its north, and towards us.
    const z = new THREE.Vector3(...m.dir), y = new THREE.Vector3(...m.north).addScaledVector(z, -z.dot(new THREE.Vector3(...m.north))).normalize(), x = new THREE.Vector3().crossVectors(z, y);
    u.uMoonAt.value.set(x.x, y.x, z.x, x.y, y.y, z.y, x.z, y.z, z.z); u.uMoonDir.value.copy(z); u.uMoonSize.value = m.radius * Math.PI / 180;
    const w = new THREE.Vector3(...m.sun); u.uMoonSun.value.set(w.dot(x), w.dot(y), -w.dot(z));
    return m;
  }
  place(h) { const p = this.points.geometry.attributes.position, q = this.points.geometry.attributes.how; h.planets.forEach((o, i) => { p.setXYZ(this.count + i, ...o.dir); const c = tint(o.bv); q.setXYZW(this.count + i, -c[0], -c[1], -c[2], o.mag); }); p.needsUpdate = q.needsUpdate = true; }

  // faintest: the magnitude of the faintest star the eye would see in this light; high: the picture's height in pixels.
  view(faintest, high, dt) { if (!this.points) return; const u = this.points.material.uniforms; u.uLimit.value = Math.min(FAINTEST, faintest); u.uBig.value = Math.max(0.8, high / 1080); u.uTime.value = (u.uTime.value + dt) % 1000; }
}
