// The sun's shadows over the islands. The boat's own light (env.js) keeps a small sharp shadow map round the hull; two
// more maps here cover the land about the eye and the land beyond. They hold only what stands still, so each is
// drawn again only when the eye has moved well across it, the sun has moved, or what stands there has changed,
// and then a part a frame.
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
  const drawn = MAPS.map(() => null), stale = MAPS.map(() => false), seen = MAPS.map(() => 0), things = new THREE.Scene(), nowhere = new THREE.WebGLRenderTarget(1, 1), blind = new THREE.PerspectiveCamera(1, 1, 0.1, 0.2), ahead = new THREE.Vector3(), mid = new THREE.Vector3(), lx = new THREE.Vector3(), ly = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  let frame = 0;
  things.matrixWorldAutoUpdate = false; blind.layers.enable(STAND_IN); blind.position.set(0, -9000, 0); blind.rotation.x = -Math.PI / 2; blind.updateMatrixWorld();
  // Drawing a whole map is thousands of things in one frame, which a phone shows as a stumble. So a map is drawn a part a frame in a spare one, by a
  // light that is in no scene, and takes the old one's place when it is whole.
  const painter = new THREE.DirectionalLight(0xffffff, 0), frustum = new THREE.Frustum(), sight = new THREE.Matrix4(), noClear = () => {};
  painter.castShadow = true; let spare = null, job = null; // job: { i, now, parts, next }
  const newShadow = (like) => { const s = new THREE.DirectionalLight().shadow; s.mapSize.copy(like.mapSize); s.autoUpdate = false; s.radius = like.radius; return s; };
  // three.js draws shadow maps only on the way to a picture: one of nothing, of just these.
  const paint = (renderer, list, first) => {
    things.children = [...list, painter]; painter.shadow.needsUpdate = true;
    const old = renderer.getRenderTarget(), clear = renderer.clear; if (!first) renderer.clear = noClear;
    try { renderer.setRenderTarget(nowhere); renderer.render(things, blind); } finally { renderer.clear = clear; renderer.setRenderTarget(old); }
  };
  const aim = (shadow, { half, mid, dir }) => {
    lx.crossVectors(up, dir).normalize(); ly.crossVectors(dir, lx).normalize();
    const texel = (half * 2) / shadow.mapSize.x, a = Math.round(mid.dot(lx) / texel) * texel, b = Math.round(mid.dot(ly) / texel) * texel, reach = half * 1.5 + 200;
    painter.shadow = shadow; painter.target.position.set(0, 0, 0).addScaledVector(lx, a).addScaledVector(ly, b).addScaledVector(dir, mid.dot(dir));
    painter.position.copy(painter.target.position).addScaledVector(dir, reach); painter.updateMatrixWorld(); painter.target.updateMatrixWorld();
    Object.assign(shadow.camera, { left: -half, right: half, top: half, bottom: -half, near: 1, far: reach * 2 }); shadow.camera.updateProjectionMatrix();
    shadow.bias = -0.04 * (1 + texel) / (reach * 2); shadow.normalBias = texel * 1.2;
    shadow.updateMatrices(painter); frustum.setFromProjectionMatrix(sight.multiplyMatrices(shadow.camera.projectionMatrix, shadow.camera.matrixWorldInverse));
  };
  // The leaves near the eye throw no shadow, and how many of a block's boulders show only says how many small ones are left out far off: neither counts.
  const count = () => { let n = 0; things.traverseVisible((o) => { if (o.isMesh && o.castShadow) n = (n * 31 + o.geometry.id) | 0; }); return n; };
  // The small sharp map round the boat is drawn every frame, and three.js would try every piece of every island against it. It gets a short list of those
  // instead: what stands within MARGIN of it, looked up again when it has moved or some frames have gone by.
  const wide = new THREE.OrthographicCamera(), round = new THREE.Vector3(Infinity), way = new THREE.Vector3(); let close = [], age = 0, still = null;
  const near = () => {
    const { sun } = env, c = sun.shadow.camera; sun.getWorldPosition(mid); way.setFromMatrixPosition(sun.target.matrixWorld).sub(mid);
    if (age++ % AGAIN && round.distanceToSquared(mid) < (MARGIN / 2) ** 2) return; round.copy(mid); age = 1;
    Object.assign(wide, { left: c.left - MARGIN, right: c.right + MARGIN, top: c.top + MARGIN, bottom: c.bottom - MARGIN, near: c.near - MARGIN, far: c.far + MARGIN }); wide.updateProjectionMatrix();
    wide.position.copy(mid); wide.lookAt(way.add(mid)); wide.updateMatrixWorld(); frustum.setFromProjectionMatrix(sight.multiplyMatrices(wide.projectionMatrix, wide.matrixWorldInverse));
    close = share(still, lone, frustum).flat();
  };
  const lone = new THREE.Layers(), shorten = (shadows) => {
    const draw = shadows.render.bind(shadows);
    shadows.render = (casters, into, camera) => {
      if (into !== scene || !still || !shadows.autoUpdate) { draw(casters, into, camera); return; }
      near(); const all = scene.children; scene.children = [...all.filter((o) => !still.includes(o)), ...close.filter(there)];
      try { draw(casters, into, camera); } finally { scene.children = all; }
    };
  };
  return {
    lights,
    // For stills: the next frame draws every map afresh, with what stands there by then. Otherwise a still can lack the shadows of what came in since the last look round.
    again() { round.setScalar(Infinity); stale.fill(true); },
    // Something that mostly stands still has moved: the near map is drawn again, a part a frame.
    stirred() { stale[0] = true; },
    // roots: the groups that hold what stands still. Call once a frame, after they have chosen what to show. whole: draw each map in one go, for stills.
    update(renderer, camera, roots, whole = false) {
      if (!renderer.shadowMap.enabled) return;
      if (!still) shorten(renderer.shadowMap); still = roots; things.children = roots; if (!renderer.shadowMap.autoUpdate) return;
      // Beyond the near map a change is a few texels, so that one looks less often.
      if (frame % LOOK === 0) { const n = count(); MAPS.forEach((_, i) => { if (n !== seen[i] && (whole || frame % (LOOK * (i ? 3 : 1)) === 0)) { seen[i] = n; stale[i] = true; } }); }
      frame++;
      const dir = env.uniforms.uSunDir.value, eye = camera.position;
      camera.getWorldDirection(ahead); ahead.y = 0; if (ahead.lengthSq() > 1e-6) ahead.normalize();
      let busy = false; // one map a frame, so that two do not fall on the same one
      MAPS.forEach(({ half: least, tall }, i) => {
        if (busy) return;
        const half = least * 2 ** Math.max(0, Math.ceil(Math.log2(Math.max(eye.y, 1) / tall))), was = job?.i === i ? job.now : drawn[i];
        mid.copy(eye).addScaledVector(ahead, half * 0.6); mid.y = 0;
        // What is there is of no use after a leap, or where the sun is being moved.
        const lost = whole || !was || was.mid.distanceTo(mid) > half * 0.8 || was.dir.distanceToSquared(dir) > 4e-4;
        if (was && !stale[i] && was.half === half && was.dir.distanceToSquared(dir) < 1e-6 && was.mid.distanceTo(mid) < half * MOVED) return;
        if (job && !lost) return;
        const now = { half, mid: mid.clone(), dir: dir.clone() }; stale[i] = false;
        if (lost) { if (job?.i === i) job = null; busy = !!was; const kept = painter.shadow; aim(lights[i].shadow, now); paint(renderer, roots, true); drawn[i] = now; if (job) { aim(spare, job.now); } else painter.shadow = kept; return; }
        aim(spare ??= newShadow(lights[i].shadow), now); job = { i, now, parts: share(roots, blind.layers, frustum), next: 0 }; busy = true;
      });
      if (busy || !job) return;
      const { i, now, parts } = job, part = parts[job.next].filter(there), hid = part.filter((o) => !o.visible), first = job.next++ === 0; // one put away meanwhile still belongs with the rest of this map
      hid.forEach((o) => { o.visible = true; });
      if (job.next === parts.length) { const l = lights[i], old = l.shadow; l.shadow = spare; paint(renderer, part, first); spare = painter.shadow = old; drawn[i] = now; job = null; } else paint(renderer, part, first); // what moves is in the last part, and looks for its map among the lights
      hid.forEach((o) => { o.visible = false; });
    },
  };
}

const MARGIN = 6, AGAIN = 15; // m round the boat's own map, and frames between looks at what of the islands is in it
const PART = 90, TRIANGLES = 6000; // as much as one frame draws: things, each counting one more for every so many triangles
const there = (o) => { while (o.parent) o = o.parent; return o.isScene; }; // not let go since
const plain = THREE.Object3D.prototype.onBeforeShadow;
// What throws a shadow within the frustum, shared out into parts of about PART. What notes where it was when its shadow was drawn (onBeforeShadow) is all in the last.
export function share(roots, layers, frustum) {
  const parts = [[]], movers = []; let much = 0;
  const walk = (o) => {
    if (!o.visible) return;
    if (!o.isMesh) { o.children.forEach(walk); return; }
    if (!o.children.length && !(o.castShadow && o.layers.test(layers) && (!o.frustumCulled || o.intersectsFrustum(frustum)))) return; // three.js goes through a mesh's children itself
    if (o.onBeforeShadow !== plain) { movers.push(o); return; }
    const g = o.geometry, corners = Math.min(g.index?.count ?? g.attributes.position?.count ?? 0, g.drawRange.count), times = o.isInstancedMesh ? o.count : g.isInstancedBufferGeometry && Number.isFinite(g.instanceCount) ? g.instanceCount : 1;
    if (much >= PART) { parts.push([]); much = 0; }
    parts.at(-1).push(o); much += 1 + (corners * times) / 3 / TRIANGLES;
  };
  roots.forEach(walk); parts.push(movers); return parts;
}
