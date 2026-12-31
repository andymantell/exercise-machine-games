// The light that comes out of windows after dark, and what it falls on. The panes themselves glow in the buildings' own material (scenery/material.js); this is the rest:
//   - a map, seen from above, of how much light reaches each place near the eye from all the lit windows round it, and from which way: every material three.js draws reads it (the change to its shaders is
//     below), so walls across the street, the ground, hedges, boats and people take it alike, each by the way it faces. Two halves: fine near the eye, coarse further off.
//   - points of light for windows too far off to be drawn as panes, which show for miles, and which the sea then mirrors as it does anything that stands above it.
// Approximations, stated: the light passes through what stands in its way, but falls off with the square of the distance and is gone in 16 m; no window throws shadows; which windows are lit
// is chance, a share of them by the hour (`share`, judged, not counted).
import * as THREE from 'three';
import { EACH } from '../scenery/windows.js';

export const GLOW = [1.0, 0.56, 0.22], BRIGHT = 2.2, PANE = 0.55; // the colour and strength of a lit window (as it lights other things, and as it looks), in the scene's light units, by eye: beside the moonlight it is far dimmer than it really is
const HALF = [60, 480], FAR = 16; // m: half the width of each half of the map; how far the light is followed

// The share of windows lit at a minute of the day, once it is dark.
const HOURS = [[0, 0.09], [60, 0.04], [300, 0.04], [390, 0.18], [450, 0.42], [540, 0.4], [960, 0.45], [1080, 0.6], [1290, 0.58], [1350, 0.42], [1410, 0.2], [1440, 0.09]];
export function share(minute) { let i = 1; while (HOURS[i][0] < minute && i < HOURS.length - 1) i++; const [a, p] = HOURS[i - 1], [b, q] = HOURS[i]; return p + ((q - p) * (minute - a)) / (b - a); }

const target = new THREE.WebGLRenderTarget(4, 2, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
target.texture.clone = () => target.texture; target.texture.isRenderTargetTexture = false; // three.js gives each material a copy of its uniforms, and will not copy this: they all share it
export const lamps = { map: target.texture, at: new Float32Array(4), on: new Float32Array(2) }; // plain arrays are not copied either

const swap = (chunk, from, to) => { const c = THREE.ShaderChunk[chunk]; if (!c.includes(from)) throw new Error(`three.js has changed a shader: see src/app/lamps.js (${chunk})`); THREE.ShaderChunk[chunk] = c.replace(from, to); };
swap('fog_pars_fragment', 'uniform vec3 uAirGlow;', `uniform vec3 uAirGlow;
uniform sampler2D uLampMap; uniform vec4 uLampAt; uniform vec2 uLampOn;
// What falls on a face looking along n at p. The map: r, the light; g and b, times the way it comes from, level; a, times the height it comes from.
vec3 lampLight( vec3 p, vec3 n ) {
	vec2 q = ( p.xz - uLampAt.xy ) / ${HALF[0]}.0; float near = 1.0 - smoothstep( 0.86, 0.97, max( abs( q.x ), abs( q.y ) ) ); vec4 m = vec4( 0.0 );
	if ( near > 0.0 ) m = near * textureLod( uLampMap, vec2( q.x * 0.25 + 0.25, q.y * 0.5 + 0.5 ), 0.0 );
	if ( near < 1.0 ) { q = ( p.xz - uLampAt.zw ) / ${HALF[1]}.0; if ( max( abs( q.x ), abs( q.y ) ) < 0.98 ) m += ( 1.0 - near ) * textureLod( uLampMap, vec2( q.x * 0.25 + 0.75, q.y * 0.5 + 0.5 ), 0.0 ); }
	if ( m.r < 1e-5 ) return vec3( 0.0 );
	float up = m.a / m.r - p.y; vec3 l = vec3( m.g / m.r, up / ( abs( up ) + 2.5 ), m.b / m.r ); float over = max( 0.0, -up - 1.2 );
	return vec3( ${GLOW.join(', ')} ) * uLampOn.x * m.r * max( 0.0, ( dot( n, l ) + 0.12 ) / 1.12 ) * exp( - over * over * 0.35 );
}`);
// Before the lights are added up: in the dark the eye loses its colours, reds first, so what the moon and the sky show it is nearly grey, and bluish. Lamplight shows things as they are.
THREE.ShaderChunk.lights_fragment_begin = `
#if defined( USE_FOG ) && defined( RE_IndirectDiffuse )
	if ( uLampOn.y > 0.0 ) {
		vec3 own = max( material.diffuseColor, vec3( 0.0 ) ); material.diffuseColor = mix( own, dot( own, vec3( 0.18, 0.60, 0.22 ) ) * vec3( 0.80, 0.98, 1.22 ), 0.82 * uLampOn.y );
		#ifdef STANDARD
			material.diffuseContribution = material.diffuseColor * ( 1.0 - metalnessFactor );
		#endif
	}
#endif
${THREE.ShaderChunk.lights_fragment_begin}`;
swap('lights_fragment_end', '#if defined( RE_IndirectSpecular )', `#if defined( RE_IndirectDiffuse ) && defined( USE_FOG )
	if ( uLampOn.x > 0.0 ) reflectedLight.indirectDiffuse += lampLight( cameraPosition + vAirWay, inverseTransformDirection( geometryNormal, viewMatrix ) ) * BRDF_Lambert( diffuseColor.rgb );
#endif
#if defined( RE_IndirectSpecular )`);
for (const k of ['lambert', 'phong', 'standard', 'physical', 'toon']) Object.assign(THREE.ShaderLib[k].uniforms, { uLampMap: { value: lamps.map }, uLampAt: { value: lamps.at }, uLampOn: { value: lamps.on } });

const QUAD = [-1, -1, 1, -1, 1, 1, -1, 1];

export class Lamps {
  // ask(year): resolves to the windows of that year (scenery/windows.js); more: others, EACH numbers each (scenery/close.js)
  constructor({ env, ask, more = [], phone = false }) {
    Object.assign(this, { env, ask, more, year: null, count: 0, size: phone ? 512 : 1024 }); this.group = new THREE.Group(); this.group.name = 'lit windows';
    this.lit = env.uniforms.uLit; this.drawn = null;
  }

  async fetch(year) {
    this.year = year; const found = await this.ask(year); if (this.year !== year) return; const list = new Float32Array(found.length + this.more.length); list.set(found); list.set(this.more, found.length);
    const n = list.length / EACH, all = new THREE.InstancedInterleavedBuffer(list, EACH), at = (k, size) => new THREE.InterleavedBufferAttribute(all, size, k);
    const geo = (g) => { g.setAttribute('place', at(0, 3)); g.setAttribute('way', at(3, 2)); g.setAttribute('pane', at(5, 4)); g.instanceCount = n; return g; };
    const flat = new THREE.InstancedBufferGeometry(); flat.setAttribute('position', new THREE.Float32BufferAttribute([...Array(4)].flatMap((_, i) => [QUAD[i * 2], QUAD[i * 2 + 1], 0]), 3)); flat.setIndex([0, 1, 2, 0, 2, 3]); geo(flat);
    const own = { uLit: this.lit, uMid: { value: new THREE.Vector2() }, uHalf: { value: 1 } };
    this.splat = new THREE.Mesh(flat, new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthTest: false, depthWrite: false, side: THREE.DoubleSide, uniforms: own,
      vertexShader: `in vec3 place; in vec2 way; in vec4 pane; uniform vec4 uLit; uniform vec2 uMid; uniform float uHalf; out vec2 vAt; flat out vec4 vPane;
        void main() {
          vAt = vec2(position.x * ${FAR}.0, (position.y * 0.5 + 0.5) * ${FAR}.0); vPane = vec4(place.y, pane.x * pane.y, pane.w, atan(way.y, way.x));
          vec2 p = place.xz + way * vAt.y + vec2(-way.y, way.x) * vAt.x; gl_Position = pane.z < uLit.x ? vec4((p - uMid) / uHalf, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
        }`,
      fragmentShader: `precision highp float; in vec2 vAt; flat in vec4 vPane; out vec4 o;
        void main() {
          float d = length(vAt), high = min(vPane.z, 6.0), r2 = d * d + high * high * 0.6 + 0.35, edge = 1.0 - smoothstep(${FAR * 0.55}, ${FAR}.0, d);
          float e = ${BRIGHT} * vPane.y * (vAt.y / max(d, 1e-3)) * (d / sqrt(d * d + high * high * 0.6 + 0.02)) / r2 * edge * edge; // from a pane of that size: as its cosine and the square of the distance have it
          vec2 back = -vAt / max(d, 1e-3), w = vec2(cos(vPane.w), sin(vPane.w)); vec2 l = w * back.y + vec2(-w.y, w.x) * back.x;
          o = vec4(e, e * l * min(1.0, d / 0.8), e * vPane.x);
        }`,
    })); this.splat.frustumCulled = false;
    this.above = new THREE.Scene(); this.above.add(this.splat); this.eye = new THREE.Camera();
    const spots = geo(new THREE.InstancedBufferGeometry().copy(flat));
    this.points?.removeFromParent();
    this.points = new THREE.Mesh(spots, new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, uniforms: { uLit: this.lit, uTall: { value: 1080 }, uFogDensity: this.env.uniforms.uFogDensity },
      vertexShader: `in vec3 place; in vec2 way; in vec4 pane; uniform vec4 uLit; uniform float uTall, uFogDensity; out vec2 vQ; flat out vec3 vC;
        void main() {
          vec3 to = cameraPosition - place; float d = length(to), face = dot(vec3(way.x, 0.0, way.y), to / d), pixel = 2.0 * d / (projectionMatrix[1][1] * uTall), wide = sqrt(pane.x * pane.y) / pixel;
          float k = (1.0 - smoothstep(2.0, 4.0, wide)) * smoothstep(0.02, 0.3, face) * uLit.y;
          float size = max(1.1, uTall / 1080.0); vQ = position.xy * 5.0; // in widths of the core
          vC = mix(vec3(${GLOW.join(', ')}), vec3(1.0, 0.72, 0.42), fract(pane.z * 7.3) * 0.7) * k * min(1.0, wide * wide * face * 1.1 / (size * size)) * exp(-1.978 * uFogDensity * d) * 1.6;
          vec4 p = projectionMatrix * viewMatrix * vec4(place + vec3(way.x, 0.0, way.y) * (0.2 + d * 0.004), 1.0); p.xy += position.xy * 5.0 * size * 2.0 / vec2(uTall * projectionMatrix[1][1] / projectionMatrix[0][0], uTall) * p.w;
          gl_Position = k > 0.0 && pane.z < uLit.x && wide > 0.02 ? p : vec4(2.0, 2.0, 2.0, 1.0);
        }`,
      fragmentShader: 'precision highp float; in vec2 vQ; flat in vec3 vC; out vec4 o; void main() { float r = dot(vQ, vQ); o = vec4(vC * max(0.0, exp(-r * 1.6) + 0.02 * exp(-r * 0.16) - 0.0007), 1.0); }',
    }));
    this.points.frustumCulled = false; this.points.renderOrder = 5; this.group.add(this.points); (this.env.lights ??= {}).windows = { attributes: { place: spots.attributes.place, way: spots.attributes.way, pane: spots.attributes.pane }, count: n }; this.count = n; this.drawn = null;
  }

  // Once a frame, before the world is drawn. time: 'HH:MM'.
  update(renderer, camera, year, time) {
    const night = this.env.uniforms.uNight.value, [h, m] = (time ?? '12:00').split(':').map(Number), on = night > 0.01;
    this.lit.value.set(share(h * 60 + m), night * PANE, night, 0); lamps.on[0] = on && this.count ? night : 0; lamps.on[1] = this.env.uniforms.uDark.value; if (this.points) this.points.visible = on;
    if (!on || !renderer) return;
    if (this.year !== year) this.ready = this.fetch(year).catch((e) => console.warn('lamps:', e));
    if (!this.count) return;
    this.points.material.uniforms.uTall.value = renderer.domElement.height;
    const { x, z } = camera.position, d = this.drawn;
    if (d && d.share === this.lit.value.x && Math.hypot(d.x - x, d.z - z) < HALF[0] * 0.2) return;
    this.draw(renderer, x, z); this.drawn = { share: this.lit.value.x, x, z };
  }
  draw(renderer, x, z) {
    const S = this.size, u = this.splat.material.uniforms, old = renderer.getRenderTarget(), auto = renderer.autoClear, sh = renderer.shadowMap.autoUpdate, colour = renderer.getClearColor(new THREE.Color()), alpha = renderer.getClearAlpha();
    if (target.width !== S * 2) target.setSize(S * 2, S);
    renderer.shadowMap.autoUpdate = false; renderer.setClearColor(0, 0); target.scissorTest = false; renderer.setRenderTarget(target); renderer.clear(true, false, false); renderer.autoClear = false;
    HALF.forEach((half, i) => {
      const cell = (half * 2) / S, a = Math.round(x / cell) * cell, b = Math.round(z / cell) * cell; lamps.at[i * 2] = a; lamps.at[i * 2 + 1] = b;
      u.uMid.value.set(a, b); u.uHalf.value = half; target.viewport.set(i * S, 0, S, S); target.scissor.set(i * S, 0, S, S); target.scissorTest = true; renderer.setRenderTarget(target); renderer.render(this.above, this.eye);
    });
    target.scissorTest = false; target.viewport.set(0, 0, S * 2, S); renderer.setRenderTarget(old); renderer.autoClear = auto; renderer.shadowMap.autoUpdate = sh; renderer.setClearColor(colour, alpha);
  }
}
