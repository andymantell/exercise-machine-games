// Direction to the sky's map (sky.js) and back. The map's rows bunch toward the horizon, where the eye is.
export const SKY_GLSL = /* glsl */ `
vec2 skyUv(vec3 d) { return vec2(atan(d.x, -d.z) * 0.15915494 + 0.5, sqrt(clamp(asin(clamp(d.y, 0.0, 1.0)) * 0.63661977, 0.0, 1.0)) * 0.998 + 0.001); }
uniform sampler2D uSkyA; uniform sampler2D uSkyB; uniform float uSkyMix;
vec3 skyLod(vec3 d, float lod) { vec2 uv = skyUv(d); return mix(textureLod(uSkyA, uv, lod).rgb, textureLod(uSkyB, uv, lod).rgb, uSkyMix); }
`;
