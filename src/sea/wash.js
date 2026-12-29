// The sea on the rocks: white water thrown up their faces and draining back, and the dark wet band it leaves. The graphics
// card keeps a map round the eye of how high the water has got at each stretch of shore (SURGE, drawn by gpu.js after the
// waves): it goes up with each crest that comes in and runs off again under its own weight. The land's own shader
// (src/scenery/ground.js) reads it through washAt. How far up a rock a crest is thrown is by eye, on the scale of the
// two to three times a wave's height that is measured on steep rough shores.
import { NEAR_GLSL } from './near.js';
import { BEACH_GLSL } from './beach.js';

export const SURGE_CELLS = [2, 3]; // which of the sea's windows it is kept for: 4 m cells, then 16 m

export const SURGE = /* glsl */ `in vec2 vUv; out vec4 o;
${NEAR_GLSL}${BEACH_GLSL}
uniform sampler2DArray uShape; uniform sampler2DArray uOld; uniform sampler2D uShore; uniform vec2 uCentre, uShift; uniform vec3 uGroundArea; uniform float uCell, uDt, uKeep, uTime, uNG; uniform int uLayer, uFrom;
float hash(vec2 p) { uvec2 q = uvec2(ivec2(p)) * uvec2(1597334677u, 3812015801u); return float((q.x ^ q.y) * 1597334677u >> 8) / 16777216.0; }
float noise(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y); }
float sea(vec2 uv) { return texture(uShape, vec3(uv, float(uFrom))).y; }
void main() {
  vec2 p = uCentre + (gl_FragCoord.xy - 0.5 * float(N_)) * uCell; vec4 s = texture(uShore, ((p - uGroundArea.xy) / uGroundArea.z * (uNG - 1.0) + 0.5) / uNG);
  if (s.r < 0.004) { float y = sea(vUv); o = vec4(y, 0.0, 0.0, y); return; } // no wet height: nothing here
  vec2 out_ = (s.ba * 2.0 - 1.0) / (uCell * float(N_)), side = vec2(-out_.y, out_.x);
  float h = max(max(sea(vUv + out_ * 5.0), sea(vUv + out_ * 12.0)), max(sea(vUv + out_ * 20.0 + side * 5.0), sea(vUv + out_ * 20.0 - side * 5.0)));
  // A gully throws the water high, the rock next to it hardly at all; and no two waves land the same.
  float where_ = 0.6 * noise(p / 13.0) + 0.4 * noise(p / 5.0 + 40.0), luck = noise(p / 19.0 + vec2(uTime * 0.13, -uTime * 0.07));
  float top = h > 0.0 ? h * (0.9 + 2.3 * smoothstep(0.25, 0.8, where_) * (0.35 + 1.1 * luck)) : h, climb = (0.7 * s.r + 2.0 * s.r * s.r) * (0.4 + where_);
  { float w; vec2 b = shoreAt(p, w); climb = mix(climb, 2.9 * runUp(b), w); } // a beach is wet as far as the highest of its waves go (beach.js); 2.9: washAt takes off 0.4 for gentle ground
  // Solved water has run up the rock itself: how high it stands here is how high it got, and a little more for what flies off its edge.
  vec4 near = nearAt(p, 1.0);
  if (near.y > 0.01) {
    float got = -9.0; for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) { vec4 q = nearAt(p + vec2(i, j) * uCell * 0.4, 0.001); if (q.w > 0.04) got = max(got, q.x); }
    if (got > -9.0) top = mix(top, got + max(got, 0.0) * 0.35 * luck, near.y);
  }
  ivec2 q = ivec2(gl_FragCoord.xy) + ivec2(round(uShift));
  bool had = uKeep > 0.0 && all(greaterThanEqual(q, ivec2(0))) && all(lessThan(q, ivec2(N_)));
  vec4 a = had ? texelFetch(uOld, ivec3(q, uLayer), 0) : vec4(top, climb, 0.0, 0.0); if (a.y <= 0.0) a = vec4(top, climb, 0.0, 0.0);
  float up = min(top, a.x + 11.0 * uDt), down = a.x - (0.7 + 0.45 * max(a.x - h, 0.0)) * uDt, r = max(up, max(down, h));
  float fresh = max(a.z * exp(-uDt / 2.6), smoothstep(0.15, 1.4, (r - a.x) / max(uDt, 0.004)) * smoothstep(0.1, 0.9, r + 0.2)); // white where it has just been thrown
  o = vec4(r, max(max(r, climb * 0.8), a.y - 0.05 * uDt), fresh * smoothstep(0.0, 0.12, s.r), h);
}`;

// For the land's shader: env.uniforms.uTide, uSurge and uSurgeAt are the sea's to set.
export const WASH_GLSL = /* glsl */ `
uniform highp sampler2DArray uSurge; uniform vec4 uSurgeAt[2]; uniform float uTide;
// x: how white, y: how wet, at a point on the shore; steep 0 on a flat beach to 1 on a wall; noise from the ground's tile.
vec2 washAt(vec3 p, float steep, vec4 broad, vec4 mid, sampler2D tile, vec2 across) {
  float up = p.y - uTide; if (up > 24.0 || up < -5.0) return vec2(0.0);
  vec2 a = (p.xz - uSurgeAt[0].xy) * uSurgeAt[0].z, b = (p.xz - uSurgeAt[1].xy) * uSurgeAt[1].z;
  vec4 s = max(abs(a.x), abs(a.y)) < 0.48 ? texture(uSurge, vec3(a + 0.5, 0.0)) : max(abs(b.x), abs(b.y)) < 0.48 ? texture(uSurge, vec3(b + 0.5, 1.0)) : vec4(0.0);
  if (s.y <= 0.0) return vec2(0.0);
  float ragged = (broad.b * 0.4 + mid.r * 0.6 - 0.5), k = mix(0.4, 1.0, steep), top = max(s.x, 0.0) * k * (1.0 + 1.1 * ragged) + min(s.x, 0.0), damp = max(s.y, 0.2) * k * (1.0 + 0.8 * ragged);
  float lace = texture2D(tile, across * vec2(0.29, 0.11) + vec2(0.0, uTime * 0.03)).b * 0.6 + texture2D(tile, across * vec2(1.7, 0.7) + vec2(0.0, uTime * 0.09)).b * 0.4;
  float white = smoothstep(0.0, 0.45, (top - up) / max(1.2 + abs(top), 0.3) + (lace - 0.5) * 0.9 + 0.12) * smoothstep(0.42, 0.62, lace + 0.45 * s.z + 0.10 * smoothstep(1.0, 0.0, abs(up - top))) * smoothstep(-0.4, 0.05, up - s.w) * smoothstep(0.03, 0.4, s.y - max(s.w, 0.0)) * (0.25 + 0.75 * max(s.z, smoothstep(0.7, 0.0, up - min(top, 0.6))));
  white *= smoothstep(0.2, 0.6, steep); // on a beach the water itself is drawn (beach.js)
  return vec2(white, (1.0 - smoothstep(0.75, 1.35, up / max(damp, 0.05) + (lace - 0.5) * 0.6)) * smoothstep(-0.6, 0.0, up - s.w));
}`;
