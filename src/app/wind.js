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

// A flag made fast along its staff, and cloth hung by its top edge, for a shader. All in metres and world axes. src/scenery/cloth.js says which points of a building are cloth; the ships' ensigns are in src/boats/load.js.
//   streams(staff, u, air, gone): how far a point of a flag is from `staff`, the place on the staff level with it, u along the cloth. air: the wind it feels, m/s, x and z; gone: metres of that gone by.
//       It falls limp in a light air, lies out in a breeze, and its waves run from the staff to the fly at the same share of the wind's speed whatever that is.
//   swings(line, u, d, n, free, air, gone): the same for cloth hung from `line`, u along that and d down the cloth. n: across it, x and z. free: 1 if it can blow both ways, 0 if it has a wall behind it and n looks out.
// clothLit is the way that point faces, for the light: both sides of thin cloth alike, paler and darker along the waves. clothSide: square to the cloth, for what lies on it.
export const CLOTH = `vec3 clothLit, clothSide;
vec3 streams(vec3 staff, float u, vec2 air, float gone) {
  float speed = length(air), limp = exp(-speed * speed / 20.0), own = dot(staff.xz, vec2(3.1, 1.7)), fall = 0.05 + 1.33 * limp; vec2 d = speed > 0.01 ? air / speed : vec2(0.707, -0.707);
  float yaw = 0.14 * sin(gone * 0.17 + own) + 0.08 * sin(gone * 0.43 + own * 2.0); d = mat2(cos(yaw), sin(yaw), -sin(yaw), cos(yaw)) * d; vec2 e = vec2(-d.y, d.x);
  float a = 5.5 * u - gone * 2.3 + staff.y * 1.3 + own, b = 12.3 * u - gone * 5.1 + staff.y * 2.9, big = min(u, 1.2) * (0.03 + 0.085 * smoothstep(1.0, 8.0, speed));
  float fold = limp * 0.1 * min(1.0, u * 3.0), g = u * 9.0 + staff.y * 7.0 + 0.7 * sin(gone * 0.5 + own), w = big * (sin(a) + 0.3 * sin(b)) + fold * sin(g), lean = big * (5.5 * cos(a) + 3.7 * cos(b)) + fold * 11.0 * cos(g);
  float c = cos(fall), s = sin(fall); clothSide = normalize(vec3(e.x - d.x * lean, 0.0, e.y - d.y * lean)); clothLit = normalize(vec3(e.x * 0.3 - d.x * lean * 0.8, 0.9, e.y * 0.3 - d.y * lean * 0.8));
  return vec3(d.x * c * u + e.x * w, -s * u, d.y * c * u + e.y * w);
}
vec3 swings(vec3 line, float u, float d, vec2 n, float free, vec2 air, float gone) {
  float speed = length(air), own = dot(line.xz, vec2(1.3, 2.1)), push = dot(air, n); push = free > 0.5 ? push : max(push, 0.0) * 0.6;
  float beat = sin(gone * 1.1 + own * 2.0 - d * 5.0) + 0.5 * sin(gone * 2.3 + own * 5.0 - d * 9.0), shake = smoothstep(0.5, 9.0, speed) * (free > 0.5 ? 0.3 : 0.16);
  float one = sin(gone * 0.37 + own * 23.0), a = sign(push) * (1.0 - exp(-push * push / 75.0)) * (1.0 + 0.3 * one) + shake * beat * 0.75; if (free < 0.5) a = abs(a);
  vec2 t = vec2(-n.y, n.x); float side = shake * 0.35 * sin(gone * 1.7 + own * 3.0 - d * 4.0) * d + 0.3 * d * dot(air, t) / (6.0 + speed);
  clothSide = vec3(n.x * cos(a), sin(a), n.y * cos(a)); clothLit = normalize(vec3(n.x * (0.4 + 0.5 * shake * beat), 0.8, n.y * (0.4 + 0.5 * shake * beat)));
  return vec3(n.x * sin(a) * d + t.x * side, -cos(a) * d, n.y * sin(a) * d + t.y * side);
}`;
// A plant, or a leaf of one, that bends from its root: how far a point of it is moved.
//   bent(root, off, give): off: from the root to the point, in metres; give: radians it bends for each metre out in a full gale. It keeps its length, one that points into the wind is lifted up and over, and every leaf has a beat of its own.
//   leant(root, tall, up): a whole tree or hedge `tall` metres high, at `up` of its height, 0 to 1: stiff at the foot, and little of it anywhere.
// blowing(root): 0 in a calm to 1 in a full gale, in the gust that is passing there.
export const PLANT = `float blowing(vec3 root) { float push = uWind.z * gust(root.xz); return 1.0 - exp(-pow(push / 15.0, 1.5)); }
vec3 bent(vec3 root, vec3 off, float give) {
  float l = length(off); if (l < 0.01) return vec3(0.0); float blow = blowing(root), own = dot(root.xz, vec2(1.3, 2.1));
  float beat = sin(uWind.w * 0.9 + own + dot(off, vec3(2.1, 1.3, 2.7))) + 0.5 * sin(uWind.w * 2.1 + own * 2.0 + dot(off, vec3(5.1, 3.7, 6.3)));
  float a = min(give * l * (blow * 1.05 + (0.03 + 0.17 * blow) * beat), 1.15); vec3 to = vec3(uWind.x, 0.2 + 0.9 * max(0.0, -dot(off.xz, uWind.xy) / l), uWind.y) + vec3(-uWind.y, 0.0, uWind.x) * 0.25 * sin(uWind.w * 1.3 + own * 3.0 + dot(off, vec3(3.3, 2.2, 1.7)));
  return normalize(off + to * a * l) * l - off;
}
vec3 leant(vec3 root, float tall, float up) {
  float blow = blowing(root), own = dot(root.xz, vec2(0.37, 0.61)), a = min(tall, 14.0) * 0.055 * up * up * (blow * (1.0 + 0.3 * sin(uWind.w * 0.33 + own)) + 0.02 * sin(uWind.w * 0.6 + own * 2.0));
  return vec3(uWind.x, 0.0, uWind.y) * a + vec3(-uWind.y, 0.0, uWind.x) * a * 0.3 * sin(uWind.w * 0.41 + own * 3.0);
}`;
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
