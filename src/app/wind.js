// The wind in the air, for everything that it moves or that is heard in it: grass, leaves, flags, smoke, washing, sound. One wind, taken from the weather (sea.conditions.wind, the
// Met Office's when that is live), its direction wandering a little and its gusts drifting over the islands with it. docs/conventions.md, "The wind".
//   in a shader:  Object.assign(s.uniforms, windUniforms(env)), and WIND among the declarations. uWind: x, z the way the air goes, speed in m/s, metres of air gone by so far;
//                 gust(p): how strong it blows at p (x, z), as a share of uWind.z, about 0.3 to 1.7 and 1 on average.
//   in code:      env.wind.x, .z, .speed, .blown, and env.wind.gust(x, z), the same numbers.
// Move things by how far the air has gone (uWind.w) and not by time multiplied by speed, or they jump when the wind changes.
// The speed is the forecast's, for 10 m up. How little of it is felt low down or in shelter is not worked out: each thing judges that for itself.
import * as THREE from 'three';

export const DOTS = 128, ACROSS = 512; // the picture of gusts: dots, and metres to where it repeats
const STRONG = 1.55; // how much the picture's range comes to

const rand = (i, j, k) => { const s = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
// Smooth noise that repeats, `many` lumps across.
function lumps(x, y, many, k) {
  const u = x * many, v = y * many, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, s = a * a * (3 - 2 * a), t = b * b * (3 - 2 * b), at = (p, q) => rand((i + p) % many, (j + q) % many, k);
  return (at(0, 0) * (1 - s) + at(1, 0) * s) * (1 - t) + (at(0, 1) * (1 - s) + at(1, 1) * s) * t;
}
let field = null;
// Gusts of 64, 32 and 16 m one within another, 0 to 255 with 127.5 the mean.
function gusts() {
  if (field) return field; const all = new Float32Array(DOTS * DOTS); let mean = 0;
  for (let j = 0, o = 0; j < DOTS; j++) for (let i = 0; i < DOTS; i++, o++) { const x = i / DOTS, y = j / DOTS; all[o] = lumps(x, y, 8, 1) * 0.5 + lumps(x, y, 16, 2) * 0.3 + lumps(x, y, 32, 3) * 0.2; mean += all[o] / all.length; }
  field = new Uint8Array(all.length * 4); all.forEach((v, o) => { field.fill(Math.round(Math.min(1, Math.max(0, 0.5 + (v - mean) * 1.25)) * 255), o * 4, o * 4 + 4); });
  return field;
}

export const WIND = `uniform vec4 uWind; uniform vec2 uBlown; uniform sampler2D uGusts;
float gust(vec2 p) { return 1.0 + (textureLod(uGusts, (p - uBlown) / ${ACROSS}.0, 0.0).r - 0.5) * ${STRONG}; }`;
export const windUniforms = ({ uniforms: u }) => ({ uWind: u.uWind, uBlown: u.uBlown, uGusts: u.uGusts });

export class Wind {
  // uniforms: the shared ones (env.js), to which it adds its own.
  constructor(uniforms) {
    const map = new THREE.DataTexture(gusts(), DOTS, DOTS); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.minFilter = map.magFilter = THREE.LinearFilter; map.needsUpdate = true;
    this.uniforms = Object.assign(uniforms, { uWind: { value: new THREE.Vector4(0.707, -0.707, 5, 0) }, uBlown: { value: new THREE.Vector2() }, uGusts: { value: map } }); // a light breeze from the south-west, where there is no weather (the photo map)
    this.time = 0; this.from = null; this.mean = 5;
  }
  get x() { return this.uniforms.uWind.value.x; }
  get z() { return this.uniforms.uWind.value.y; }
  get speed() { return this.uniforms.uWind.value.z; }
  get blown() { return this.uniforms.uWind.value.w; }

  // Once a frame. wind: { speed, from }, as the sea's conditions have it. A change of weather comes on over some seconds.
  update(dt, wind) {
    if (wind) {
      const to = (wind.from * Math.PI) / 180, k = this.from === null ? 1 : 1 - Math.exp(-dt / 3); this.from ??= to;
      this.from += Math.atan2(Math.sin(to - this.from), Math.cos(to - this.from)) * k; this.mean += (wind.speed - this.mean) * k;
    }
    const t = (this.time += dt), a = (this.from ?? (225 * Math.PI) / 180) + 0.09 * Math.sin(t * 0.083) + 0.06 * Math.sin(t * 0.211 + 1), speed = this.mean * (1 + 0.07 * Math.sin(t * 0.131) + 0.05 * Math.sin(t * 0.047 + 2));
    const w = this.uniforms.uWind.value, b = this.uniforms.uBlown.value, x = -Math.sin(a), z = Math.cos(a), far = speed * dt;
    w.set(x, z, speed, w.w + far); b.set((b.x + x * far) % ACROSS, (b.y + z * far) % ACROSS);
  }

  gust(x, z) {
    const b = this.uniforms.uBlown.value, d = gusts(), u = ((x - b.x) / ACROSS) * DOTS - 0.5, v = ((z - b.y) / ACROSS) * DOTS - 0.5, i = Math.floor(u), j = Math.floor(v), s = u - i, t = v - j;
    const at = (p, q) => d[((((j + q) % DOTS) + DOTS) % DOTS * DOTS + (((i + p) % DOTS) + DOTS) % DOTS) * 4] / 255;
    return 1 + ((at(0, 0) * (1 - s) + at(1, 0) * s) * (1 - t) + (at(0, 1) * (1 - s) + at(1, 1) * s) * t - 0.5) * STRONG;
  }
}
