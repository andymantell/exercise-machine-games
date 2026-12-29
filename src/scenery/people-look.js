// How the kayakers' skin, eyes, hair and clothes take the light (models: tools/close/people.py).
// Approximations: skin lets light in, so its shaded edge is soft and red; here the sun's light is wrapped a little round the turn of the face, more in red than in green and blue.
// Light thrown up by the pale boat and the water is a set lift on the sky's.
import * as THREE from 'three';

const LIFT = { skin: '2.3, 1.95, 1.75', eyes: '1.2, 1.2, 1.25', lashes: '.7, .7, .7', hair: '1.7, 1.6, 1.5', cloth: '1.6, 1.6, 1.55' };
const WRAP = `{ vec3 l = directionalLights[0].direction; float n = dot(normal, l); vec3 w = vec3(.32, .13, .09), soft = clamp((n + w) / ((1. + w) * (1. + w)), 0., 1.) - clamp(n, 0., 1.); reflectedLight.directDiffuse += max(soft, 0.) * directionalLights[0].color * diffuseColor.rgb * RECIPROCAL_PI * .3; }`;
// A wet eye has the bright sky over the sea in it, and the dark of the brow above that.
const WET = `{ vec3 r = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix); reflectedLight.indirectSpecular += vec3(.75, .88, 1.) * .22 * smoothstep(.12, .3, r.y) * (1. - smoothstep(.55, .75, r.y)); }`;
export function dress(m) {
  const kind = LIFT[m.name] ? m.name : 'cloth'; m.side = kind === 'skin' || kind === 'eyes' ? THREE.FrontSide : THREE.DoubleSide;
  m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n${kind === 'skin' ? `#if NUM_DIR_LIGHTS > 0\n${WRAP}\n#endif\n` : kind === 'eyes' ? `${WET}\n` : ''}reflectedLight.indirectDiffuse *= vec3(${LIFT[kind]});`); };
  m.customProgramCacheKey = () => `person-${kind}`; return m;
}
