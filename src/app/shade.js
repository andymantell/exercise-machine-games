// The sun's shadows over the islands. The boat's own light (env.js) keeps a small sharp shadow map round the hull; two
// more maps here cover the land about the eye and the land beyond. They hold only what stands still, so each is
// drawn again only when the eye has moved well across it, the sun has moved, or what stands there has changed.
//
// The two are carried by lights of no strength, so three.js hands their maps to every material that takes shadows;
// the change to its shader below has the one real sun take its shade from the finest map that covers a point.
import * as THREE from 'three';

const PICK = /* glsl */`
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS == 3 )
	{
		getDirectionalLightInfo( directionalLights[ 0 ], directLight );
		if ( receiveShadow ) {
			vec3 lit = vec3( 1.0 ), much = vec3( 0.0 );
			#define SHADE_OF( i ) { \\
				vec3 at = vDirectionalShadowCoord[ i ].xyz; vec2 rim = 1.0 - abs( at.xy * 2.0 - 1.0 ); \\
				much[ i ] = at.z < 1.0 ? smoothstep( 0.0, 0.12, min( rim.x, rim.y ) ) : 0.0; \\
				if ( much[ i ] > 0.0 ) lit[ i ] = getShadow( directionalShadowMap[ i ], directionalLightShadows[ i ].shadowMapSize, 1.0, directionalLightShadows[ i ].shadowBias, directionalLightShadows[ i ].shadowRadius, vDirectionalShadowCoord[ i ] ); }
			SHADE_OF( 1 )
			if ( much.y < 1.0 ) SHADE_OF( 2 )
			float shade = mix( mix( 1.0, lit.z, much.z ), lit.y, much.y );
			SHADE_OF( 0 ) // the boats are in this one only, so it adds to the others
			directLight.color *= min( shade, mix( 1.0, lit.x, much.x ) );
		}
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
#elif ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`;
const chunk = THREE.ShaderChunk.lights_fragment_begin, was = '#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )';
if (!chunk.includes(was)) throw new Error('three.js has changed how it adds up lights: see src/app/shade.js');
THREE.ShaderChunk.lights_fragment_begin = chunk.replace(was, PICK);

const MAPS = [ // half: m each way; tall: grows with the eye's height above this
  { half: 170, size: 4096, tall: 70 },
  { half: 1500, size: 4096, tall: 600 },
];
const MOVED = 0.22; // of the half width: how far the middle may be from where it was drawn
const SMALL = 2048; // where the machine is a phone
const LOOK = 60; // frames between looks at whether anything standing there has changed

export const STAND_IN = 5; // the layer of things that throw a shadow in these two maps and are never seen: simple shapes for boats at their moorings

export function makeShade(scene, env) {
  const phone = globalThis.matchMedia?.('(pointer: coarse)').matches;
  const lights = MAPS.map(({ size: most }) => {
    const size = phone ? SMALL : most;
    const l = new THREE.DirectionalLight(0xffffff, 0);
    l.castShadow = true; l.shadow.mapSize.set(size, size); l.shadow.autoUpdate = false; l.shadow.radius = 1;
    scene.add(l, l.target);
    return l;
  });
  const drawn = MAPS.map(() => null), stale = MAPS.map(() => false), things = new THREE.Scene(), nowhere = new THREE.WebGLRenderTarget(1, 1), blind = new THREE.PerspectiveCamera(1, 1, 0.1, 0.2), ahead = new THREE.Vector3(), mid = new THREE.Vector3(), lx = new THREE.Vector3(), ly = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  let frame = 0, seen = 0;
  things.matrixWorldAutoUpdate = false; blind.layers.enable(STAND_IN); blind.position.set(0, -9000, 0); blind.rotation.x = -Math.PI / 2; blind.updateMatrixWorld();
  // The leaves near the eye throw no shadow, and how many of a block's boulders show only says how many small ones are left out far off: neither counts.
  const count = () => { let n = 0; things.traverseVisible((o) => { if (o.isMesh && o.castShadow) n = (n * 31 + o.geometry.id) | 0; }); return n; };
  return {
    lights,
    // roots: the groups that hold what stands still. Call once a frame, after they have chosen what to show.
    update(renderer, camera, roots) {
      if (!renderer.shadowMap.enabled) return;
      things.children = roots; if (!renderer.shadowMap.autoUpdate) return;
      if (frame++ % LOOK === 0) { const n = count(); if (n !== seen) { seen = n; stale.fill(true); } }
      const dir = env.uniforms.uSunDir.value, eye = camera.position;
      camera.getWorldDirection(ahead); ahead.y = 0; if (ahead.lengthSq() > 1e-6) ahead.normalize();
      lx.crossVectors(up, dir).normalize(); ly.crossVectors(dir, lx).normalize();
      let busy = false; // one map a frame, so that two do not fall on the same one
      MAPS.forEach(({ half: least, tall }, i) => {
        if (busy) return;
        const half = least * 2 ** Math.max(0, Math.ceil(Math.log2(Math.max(eye.y, 1) / tall))), l = lights[i], was = drawn[i];
        mid.copy(eye).addScaledVector(ahead, half * 0.6); mid.y = 0;
        if (was && !stale[i] && was.half === half && was.dir.distanceToSquared(dir) < 1e-6 && was.mid.distanceTo(mid) < half * MOVED) return;
        const texel = (half * 2) / l.shadow.mapSize.x, a = Math.round(mid.dot(lx) / texel) * texel, b = Math.round(mid.dot(ly) / texel) * texel, reach = half * 1.5 + 200;
        l.target.position.set(0, 0, 0).addScaledVector(lx, a).addScaledVector(ly, b).addScaledVector(dir, mid.dot(dir));
        l.position.copy(l.target.position).addScaledVector(dir, reach);
        l.updateMatrixWorld(); l.target.updateMatrixWorld();
        Object.assign(l.shadow.camera, { left: -half, right: half, top: half, bottom: -half, near: 1, far: reach * 2 }); l.shadow.camera.updateProjectionMatrix();
        l.shadow.bias = -0.04 * (1 + texel) / (reach * 2); l.shadow.normalBias = texel * 1.2;
        l.shadow.needsUpdate = true; busy = !!was;
        // three.js draws shadow maps only on the way to a picture: one of nothing, of just what stands still.
        things.children = [...roots, l];
        const old = renderer.getRenderTarget(); renderer.setRenderTarget(nowhere); renderer.render(things, blind); renderer.setRenderTarget(old);
        stale[i] = false; drawn[i] = { half, mid: mid.clone(), dir: dir.clone() };
      });
    },
  };
}
