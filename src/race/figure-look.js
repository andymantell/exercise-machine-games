// How a crew's skin, hair and cloth take the light: fine relief worked out in the shader, so no textures are needed.
// Approximation: light thrown up at the crew by the pale boat and the bright water is a set lift on the sky's light.
import * as THREE from 'three';

// Height in metres at a point of the part (p, its own axes). Faded out where too far to see. Skin is left smooth.
const FOLDS = `float w = sin(p.x * 17. + 3. * sin(p.y * 7. + who * 9.)) * sin(p.y * 13. + p.x * 11. + p.z * 9. + who * 17.);
    float h = .011 * w + .005 * sin(p.y * 31. + 5. * w + p.x * 23.) * sin(p.z * 19. + p.x * 13. + who * 5.);`;
const RELIEF = {
  cloth: FOLDS,
  limbCloth: `p.y *= .35; ${FOLDS} h *= .55;`, // limbs are 1 long in y, whatever their length
  hair: `float a = atan(p.x, p.z + .015), wave = 2. * sin(p.y * 34. + who * 7.);
    float lock = sin(a * 31. + p.y * 22. + wave) * .6 + sin(a * 67. - p.y * 30. + wave * 2. + who * 11.) * .4;
    float h = .0006 * lock;`,
};
const ROUGH = { cloth: 0.95, limbCloth: 0.95, hair: 0.62, skin: 0.6 };
const BOUNCE = { cloth: '1.2, 1.2, 1.2', limbCloth: '1.2, 1.2, 1.2', hair: '1.25, 1.2, 1.15', skin: '1.55, 1.3, 1.2' };

// The same lift for a surface with pictures of its own.
export function lit(m, kind = 'skin') {
  m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\nreflectedLight.indirectDiffuse *= vec3(${BOUNCE[kind]});`); };
  m.customProgramCacheKey = () => `lit-${kind}`; return m;
}
export function figureMaterial(kind) {
  const m = new THREE.MeshStandardMaterial({ roughness: ROUGH[kind], vertexColors: true });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPart; varying float vWho;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPart = position; vWho = fract(float(gl_InstanceID) * .618);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vPart; varying float vWho;')
      .replace('#include <normal_fragment_maps>', !RELIEF[kind] ? '#include <normal_fragment_maps>' : `#include <normal_fragment_maps>
        { // Mikkelsen's bump from a height's screen derivatives.
          float who = vWho, near = 1. - smoothstep(4., 22., vViewPosition.z);
          vec3 p = vPart; ${RELIEF[kind]}
          vec3 sx = dFdx(vViewPosition), sy = dFdy(vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx);
          float det = dot(sx, r1);
          vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
          normal = normalize(abs(det) * normal - near * g);
          ${kind === 'hair' ? 'diffuseColor.rgb *= 1. + .45 * lock * near; // sun-bleached and shaded locks' : ''}
        }`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\nreflectedLight.indirectDiffuse *= vec3(${BOUNCE[kind]});`);
  };
  m.customProgramCacheKey = () => `figure-${kind}`;
  return m;
}
