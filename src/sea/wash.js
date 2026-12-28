// The sea on the rocks: white water thrown up their faces and draining back, and the dark wet band it leaves. For the
// land's own shader (src/scenery/ground.js): env.uniforms.uTide and uShore are the sea's to set (field.js shoreField).
// How high it climbs, and the time it takes, are by eye; it does not follow each wave that arrives.
import { GROUND_AREA } from './areas.js';

export const WASH_GLSL = /* glsl */ `
uniform sampler2D uShore; uniform float uTide;
// x: how white, y: how wet, at a point on the shore; steep 0 on a flat beach to 1 on a wall; noise from the ground's tile.
vec2 washAt(vec3 p, float steep, vec4 broad, vec4 mid, sampler2D tile, vec2 across) {
  float up = p.y - uTide; if (up > 5.0 || up < -1.0) return vec2(0.0);
  float sea = texture2D(uShore, ((p.xz - vec2(${GROUND_AREA.x0}.0, ${GROUND_AREA.z0}.0)) / ${GROUND_AREA.size}.0 * ${GROUND_AREA.n - 1}.0 + 0.5) / ${GROUND_AREA.n}.0).r;
  float climb = (0.12 + 2.3 * sea * sea + 0.5 * sea) * mix(0.3, 1.0, steep) * (0.2 + 2.0 * smoothstep(0.3, 0.75, broad.b * 0.6 + mid.r * 0.4)); // a rock here takes it, one there is sheltered
  float beat = 0.5 + 0.5 * sin(uTime * 0.72 + broad.r * 26.0 + mid.b * 3.0), top = climb * (0.18 + 0.82 * beat * beat);
  float lace = texture2D(tile, across * vec2(0.29, 0.17) + vec2(0.0, uTime * 0.018)).b * 0.6 + texture2D(tile, across * vec2(1.7, 1.1) + vec2(0.0, uTime * 0.05)).b * 0.4;
  float white = smoothstep(0.3, 1.0, 1.0 - up / max(top, 0.05) + (lace - 0.5) * 1.5) * (0.55 + 0.45 * smoothstep(0.35, 0.65, lace)) * smoothstep(0.02, 0.2, sea) * smoothstep(-1.0, -0.3, up);
  return vec2(white, (1.0 - smoothstep(0.75, 1.35, up / max(climb, 0.05) + (lace - 0.5) * 0.6)) * smoothstep(-0.5, 0.05, up));
}`;
