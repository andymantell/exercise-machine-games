// Many of one kind of animal drawn together, each in a pose of its own. Models: tools/animals, which also says how a .bin is laid out (docs/animals.md).
// A model holds half a body; the other half is made here by turning it over. One buffer of points has four lists of triangles, for near to far. Where each bone of each animal is
// stands in a picture of numbers, a row an animal, which the shader reads, so every animal of a kind is drawn in one go at each level.
import * as THREE from 'three';
import { mirror } from './close.js';
import { STAND_IN } from '../app/shade.js';

const EXTRA = 3; // dots at the end of a row: colour and pattern; second colour and a number of its own; wet, dark muzzle, udder drawn up, dark points
const base = import.meta.env?.BASE_URL ?? './';

const SKIN = /* glsl */`
uniform highp sampler2D uPose; uniform vec3 uLo; uniform float uSize;
attribute vec4 joint, weight, mark1, mark2; attribute float who;
void boned( int b, int row, float w, inout vec4 x, inout vec4 y, inout vec4 z ) { x += w * texelFetch( uPose, ivec2( b * 3, row ), 0 ); y += w * texelFetch( uPose, ivec2( b * 3 + 1, row ), 0 ); z += w * texelFetch( uPose, ivec2( b * 3 + 2, row ), 0 ); }`;
const POSED = /* glsl */`
int row = int( who + 0.5 ); vec3 rest = uLo + position * uSize; vec4 rx = vec4( 0.0 ), ry = vec4( 0.0 ), rz = vec4( 0.0 );
boned( int( joint.x + 0.5 ), row, weight.x, rx, ry, rz );
if ( weight.y > 0.0 ) boned( int( joint.y + 0.5 ), row, weight.y, rx, ry, rz );
if ( weight.z > 0.0 ) boned( int( joint.z + 0.5 ), row, weight.z, rx, ry, rz );
if ( weight.w > 0.0 ) boned( int( joint.w + 0.5 ), row, weight.w, rx, ry, rz );
vec4 own = texelFetch( uPose, ivec2( BONES * 3 + 2, row ), 0 );`;
const PLACED = /* glsl */`
#if KIND == 0
vec4 from = vec4( rest + vec3( 0.0, 0.14 * own.z * mark2.y * ( 1.0 - mark1.x ), 0.0 ), 1.0 );
#else
vec4 from = vec4( rest, 1.0 );
#endif
vec3 transformed = vec3( dot( rx, from ), dot( ry, from ), dot( rz, from ) );`;
const COATS = /* glsl */`
varying vec3 vRest, vRestN; varying vec4 vMark1, vMark2; flat varying vec4 vPaint, vOther, vOwn;
float dot3( vec3 p ) { p = fract( p * vec3( 0.1031, 0.1030, 0.0973 ) ); p += dot( p, p.yxz + 33.33 ); return fract( ( p.x + p.y ) * p.z ); }
float lumps( vec3 p ) { vec3 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( mix( dot3( i ), dot3( i + vec3( 1, 0, 0 ) ), f.x ), mix( dot3( i + vec3( 0, 1, 0 ) ), dot3( i + vec3( 1, 1, 0 ) ), f.x ), f.y ), mix( mix( dot3( i + vec3( 0, 0, 1 ) ), dot3( i + vec3( 1, 0, 1 ) ), f.x ), mix( dot3( i + vec3( 0, 1, 1 ) ), dot3( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z ); }
vec3 coat( out float rough ) {
  vec3 p = vRest, c = vPaint.rgb, other = vOther.rgb; float pat = vPaint.a, seed = vOther.a * 97.0, tone = lumps( p * 3.1 + seed ), face = vMark1.x, muzzle = vMark1.y, horn = vMark1.z, wet = vMark1.w, eye = vMark2.x, bare = vMark2.y, hair = vMark2.z;
  rough = 0.72;
#if KIND == 0
  float leg = smoothstep( 0.62, 0.30, p.y ) * ( 1.0 - hair ), under = smoothstep( 0.78, 0.56, p.y ) * ( 1.0 - leg ) * ( 1.0 - face );
  if ( pat < 0.5 ) { c *= 0.86 + 0.26 * tone; c = mix( c, c * vec3( 1.35, 1.3, 1.25 ), 0.5 * under + 0.35 * smoothstep( 0.3, 0.9, muzzle ) ); c = mix( c, other, hair * smoothstep( 0.75, 0.55, p.y ) ); }
  else if ( pat < 1.5 ) { // fawn, darker on the face, the legs, the neck and the switch, with a pale ring round the muzzle
    float dark = max( max( leg * 0.75, face * smoothstep( 1.14, 1.3, p.x ) ), smoothstep( 0.5, 0.95, p.x ) * 0.45 ); c *= 0.88 + 0.22 * tone; c = mix( c, other, clamp( dark + hair, 0.0, 1.0 ) * 0.85 );
    c = mix( c, vec3( 0.72, 0.60, 0.44 ), smoothstep( 0.02, 0.35, muzzle ) * 0.9 ); c = mix( c, c * 1.5, under * 0.6 ); }
  else if ( pat < 2.5 ) { // patches with ragged edges on white
    float m = lumps( p * vec3( 2.3, 2.6, 2.1 ) + seed ) + 0.28 * ( lumps( p * 9.0 + seed ) - 0.5 ) + 0.10 * ( lumps( p * 31.0 ) - 0.5 ) + 0.22 * face * ( 1.0 - smoothstep( 0.05, 0.02, abs( p.z ) ) ) - 0.3 * leg - 0.3 * under;
    c = mix( other, c * ( 0.85 + 0.3 * tone ), smoothstep( 0.47, 0.52, m ) * ( 1.0 - hair ) ); }
  else { // a white face, brisket, belly and socks
    float m = face * smoothstep( 1.02, 1.10, p.x ) + smoothstep( 0.70, 0.60, p.y + 0.10 * ( lumps( p * 6.0 + seed ) - 0.5 ) ) * ( 1.0 - leg ) + smoothstep( 0.34, 0.28, p.y ) + smoothstep( 0.66, 0.78, p.x ) * smoothstep( 0.95, 0.82, p.y ) + hair * smoothstep( 0.85, 0.7, p.y );
    c = mix( c * ( 0.86 + 0.26 * tone ), other, smoothstep( 0.45, 0.55, m + 0.2 * ( lumps( p * 17.0 + seed ) - 0.5 ) ) ); }
  c = mix( c, mix( vec3( 0.34, 0.19, 0.14 ), vec3( 0.022, 0.019, 0.018 ), vOwn.y ), smoothstep( 0.35, 1.0, muzzle + 0.25 * ( lumps( p * 40.0 + seed ) - 0.5 ) ) * 0.8 );
  c = mix( c, mix( vec3( 0.50, 0.29, 0.22 ), vec3( 0.10, 0.07, 0.06 ), vOwn.y * 0.7 ), bare * 0.85 * ( 1.0 - face ) );
#elif KIND == 1
  float low = smoothstep( 0.66, 0.40, p.y + 0.12 * ( tone - 0.5 ) ) * ( 1.0 - hair );
  if ( pat < 0.5 ) { c *= 0.84 + 0.3 * tone; c = mix( c, other, hair ); }
  else if ( pat < 1.5 ) { c *= 0.84 + 0.3 * tone; c = mix( c, other, clamp( low + hair + smoothstep( 0.35, 0.8, muzzle ) * 0.8, 0.0, 1.0 ) ); }
  else if ( pat < 2.5 ) { // grey: dapples on the quarters and barrel, and darker below
    float d = lumps( p * 21.0 + seed ); c *= mix( 1.0, 0.84 + 0.24 * smoothstep( 0.25, 0.75, d ), smoothstep( 0.8, 1.0, p.y ) * ( 1.0 - face ) * ( 1.0 - smoothstep( 0.5, 0.9, p.x ) ) ); c = mix( c, other, clamp( low * 0.8 + hair * 0.45 + muzzle * 0.7, 0.0, 1.0 ) ); }
  else { float m = lumps( p * vec3( 1.9, 2.2, 1.6 ) + seed ) + 0.10 * ( lumps( p * 12.0 + seed ) - 0.5 ) - 0.35 * low + 0.2 * face; c = mix( vec3( 0.70, 0.66, 0.60 ), mix( c * ( 0.85 + 0.3 * tone ), other, hair ), smoothstep( 0.485, 0.505, m ) ); }
  if ( vOwn.z > 0.5 ) c = mix( c, vec3( 0.72, 0.69, 0.64 ), face * smoothstep( 0.034, 0.024, abs( p.z ) + 0.012 * ( tone - 0.5 ) ) * smoothstep( 1.17, 1.22, p.x ) * smoothstep( -0.1, 0.25, vRestN.y ) * ( 1.0 - hair ) ); // a blaze
  c = mix( c, mix( vec3( 0.34, 0.20, 0.17 ), vec3( 0.03, 0.027, 0.026 ), vOwn.y ), smoothstep( 0.6, 1.0, muzzle ) * 0.6 );
#else
  float up = smoothstep( -0.55, 0.45, vRestN.y + 0.5 * ( tone - 0.5 ) ); c = mix( other, c, up ); // dark above, pale below
  float a = lumps( p * vec3( 9.0, 13.0, 13.0 ) + seed ), b = lumps( p * vec3( 23.0, 29.0, 29.0 ) + seed ), blot = smoothstep( 0.57, 0.68, a + 0.35 * ( b - 0.5 ) ), fleck = smoothstep( 0.70, 0.76, b + 0.2 * ( a - 0.5 ) );
  c = mix( c, pat < 0.5 ? c * 0.30 : other * 1.1, clamp( blot * 0.8 + fleck * 0.5, 0.0, 1.0 ) * ( pat < 0.5 ? 1.0 - 0.45 * up : 0.55 ) * ( 1.0 - 0.6 * face ) );
  c = mix( c, c * 0.55, max( bare, muzzle ) * 0.6 ); c *= mix( vec3( 1.0 ), vec3( 0.50, 0.49, 0.47 ), vOwn.x ); rough = mix( 0.66, 0.24, vOwn.x ); // wet
  if ( hair > 0.5 ) { c = vec3( 0.45, 0.42, 0.36 ); rough = 0.4; }
#endif
  c = mix( c, vec3( 0.060, 0.052, 0.045 ) * ( 0.8 + 0.5 * tone ), horn ); rough = mix( rough, 0.5, horn );
  rough = mix( rough, 0.32, wet * ( 1.0 - eye ) ); c = mix( c, vec3( 0.012, 0.007, 0.005 ), smoothstep( 0.3, 0.6, eye ) ); rough = mix( rough, 0.07, smoothstep( 0.3, 0.6, eye ) );
  return c; }
float gRough;`;
// A lock of hair: strands of different lengths, across the ribbon and along it
const LOCK = /* glsl */`
if ( vMark2.z > 0.5 ) { float across = vMapUv0.x * 8.0, along = vMapUv0.y * 8.0, lock = floor( across ); across = fract( across ) * 7.0; float strand = floor( across ), r = fract( sin( strand * 12.99 + lock * 78.23 ) * 43758.5 ); if ( along > 0.55 + 0.5 * r || abs( fract( across ) - 0.5 ) > 0.5 - 0.42 * along * along ) discard; }`;

function look(kind, env, map, uniforms) {
  const plain = !map, m = new THREE.MeshStandardMaterial({ roughness: 1, normalMap: map, side: plain ? THREE.FrontSide : THREE.DoubleSide });
  mirror(m, env); const sky = m.onBeforeCompile; m.defines = { ...m.defines, KIND: kind.number, BONES: kind.bones.length };
  m.onBeforeCompile = (s, r) => {
    sky.call(m, s, r); Object.assign(s.uniforms, uniforms, { uSkyHorizon: env.uniforms.uSkyHorizon });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${SKIN}\nvarying vec3 vRest, vRestN; varying vec4 vMark1, vMark2; flat varying vec4 vPaint, vOther, vOwn; varying vec2 vMapUv0;`)
      .replace('#include <beginnormal_vertex>', `${POSED} vec3 objectNormal = vec3( dot( rx.xyz, normal ), dot( ry.xyz, normal ), dot( rz.xyz, normal ) );`)
      .replace('#include <begin_vertex>', `${PLACED} vRest = rest; vRestN = normal; vMark1 = mark1; vMark2 = mark2; vOwn = own; vPaint = texelFetch( uPose, ivec2( BONES * 3, row ), 0 ); vOther = texelFetch( uPose, ivec2( BONES * 3 + 1, row ), 0 ); vMapUv0 = ${plain ? 'vec2( 0.0 )' : 'uv'};`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${COATS}\nvarying vec2 vMapUv0; uniform vec3 uSkyHorizon;`)
      .replace('#include <color_fragment>', `${plain ? '' : LOCK} diffuseColor.rgb = coat( gRough );${plain ? '' : ' float hairs = vMark2.z > 0.5 ? 0.5 + 0.35 * ( fract( sin( floor( vMapUv0.x * 56.0 ) * 91.7 ) * 4375.8 ) - 0.5 ) : texture2D( normalMap, vNormalMapUv ).b; diffuseColor.rgb *= 0.68 + 0.64 * hairs;'}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp( gRough, 0.05, 1.0 );')
      .replace('#include <normal_fragment_maps>', plain ? '' : `if ( vMark2.z > 0.5 ) normal = normalize( vNormal ); else { vec2 b = texture2D( normalMap, vNormalMapUv ).xy * 2.0 - 1.0; normal = normalize( tbn * vec3( b, sqrt( max( 0.05, 1.0 - dot( b, b ) ) ) ) ); }`)
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
{ float gloss = clamp( 1.35 - 1.5 * gRough, 0.22, 1.0 ); material.specularColor *= gloss; material.specularColorBlended *= gloss; material.specularF90 *= gloss; }`) // hair throws little light straight back, wet hide and eyes do
      .replace('#include <aomap_fragment>', `{ float open = mix( 0.25, 1.0, vMark2.w ); reflectedLight.indirectDiffuse *= open; reflectedLight.indirectSpecular *= open * open; reflectedLight.directDiffuse *= mix( 0.75, 1.0, vMark2.w );
        float rim = 1.0 - saturate( dot( normal, geometryViewDir ) ); reflectedLight.indirectDiffuse += reflectedLight.indirectDiffuse * rim * rim * 0.22 * ( 1.0 - vMark2.x );
        vec3 r = inverseTransformDirection( reflect( - geometryViewDir, normal ), viewMatrix ); reflectedLight.indirectSpecular += uSkyHorizon * smoothstep( 0.4, 0.8, vMark2.x ) * ( 0.05 + 0.5 * smoothstep( 0.05, 0.3, r.y ) * ( 1.0 - smoothstep( 0.55, 0.75, r.y ) ) ); }`); // an eye has the bright sky in it
  };
  m.customProgramCacheKey = () => `animal ${kind.name} ${plain}`; return m;
}
function shadow(kind, uniforms) {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.BasicDepthPacking }); m.defines = { KIND: kind.number, BONES: kind.bones.length };
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, uniforms); s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${SKIN}`).replace('#include <begin_vertex>', `${POSED}${PLACED}`); };
  m.customProgramCacheKey = () => `animal shade ${kind.name}`; return m;
}

// The file's pieces as one set of buffers, both halves and the hair, and a list of triangles for each level.
export function unpack(buffer, hairAt) {
  const long = new DataView(buffer).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, long))), from = 4 + long, { half, hair0, hair1 } = head.sets, hairs = [hair0, hair1].filter(Boolean);
  const swap = head.bones.map((b) => { const o = b.endsWith('L') ? `${b.slice(0, -1)}R` : b.endsWith('R') ? `${b.slice(0, -1)}L` : b, i = head.bones.indexOf(o); return i < 0 ? head.bones.indexOf(b) : i; });
  const n = half.n * 2 + hairs.reduce((a, h) => a + h.n, 0), out = {}, middle = Math.round((-head.lo[2] / head.size) * 65535);
  for (const [name, Type, size] of [['position', Uint16Array, 4], ['normal', Int8Array, 4], ['uv', Uint16Array, 2], ['joint', Uint8Array, 4], ['weight', Uint8Array, 4], ['mark1', Uint8Array, 4], ['mark2', Uint8Array, 4]]) {
    const all = name === 'position' ? new Float32Array(n * 3) : new Type(n * size), step = name === 'position' ? 3 : size; let at = 0;
    for (const [set, over] of [[half, false], [half, true], ...hairs.map((h) => [h, false])]) {
      const a = new Type(buffer, from + set[name], set.n * size);
      for (let i = 0; i < set.n; i++) for (let k = 0; k < step; k++) { let v = a[i * size + k]; if (name === 'position') v = (over && k === 2 ? 2 * middle - v : v) / 65535; else if (over && name === 'normal' && k === 2) v = -v; else if (over && name === 'joint') v = swap[v]; all[at + i * step + k] = v; }
      at += set.n * step;
    }
    out[name] = new THREE.BufferAttribute(all, step, name !== 'position' && name !== 'joint');
  }
  const starts = [half.n * 2, half.n * 2 + (hair0?.n ?? 0)];
  const lists = half.levels.map(([at, count], l) => {
    const t = new Uint16Array(buffer, from + at, count), which = hairAt[l], h = which === null ? null : hairs[which], more = h ? new Uint16Array(buffer, from + h.levels[0][0], h.levels[0][1]) : [], all = new Uint16Array(count * 2 + more.length);
    all.set(t); for (let i = 0; i < count; i += 3) { all[count + i] = t[i] + half.n; all[count + i + 1] = t[i + 2] + half.n; all[count + i + 2] = t[i + 1] + half.n; } for (let i = 0; i < more.length; i++) all[count * 2 + i] = more[i] + starts[which]; return all;
  });
  return { head, attributes: out, lists };
}

// The end of its nose, lowest: what reaches the grass
function nose({ attributes: { position: p, mark1 }, head }) { let best = null, far = -1e9; for (let i = 0; i < p.count; i++) if (mark1.getY(i) > 0.5) { const x = head.lo[0] + p.getX(i) * head.size, y = head.lo[1] + p.getY(i) * head.size; if (x - y > far) { far = x - y; best = [x, y]; } } return best; }

export const KINDS = { cow: { number: 0, hairAt: [0, 1, 1, null], r: 1.5, y: 0.7 }, horse: { number: 1, hairAt: [0, 1, 1, 1], r: 1.6, y: 0.9 }, seal: { number: 2, hairAt: [0, null, null, null], r: 1.3, y: 0.2 } };

// What the moves need to know of a kind: its bones, each one's parent and joint, and where its nose is.
export function facts(name, made) { const { bones, joints } = made.head; return { ...KINDS[name], name, bones, parent: bones.map((b) => bones.indexOf(joints[b][0])), at: bones.map((b) => joints[b][1]), nose: nose(made) }; }

export async function createKind(name, room, env, { lite = false, renderer } = {}) {
  const of = `${base}models/animals/${name}`, [buffer, map] = await Promise.all([fetch(`${of}.bin`).then((r) => { if (!r.ok) throw new Error(`${name}: ${r.status}`); return r.arrayBuffer(); }), new THREE.TextureLoader().loadAsync(`${of}${lite ? '-lite' : ''}.webp`)]);
  map.flipY = false; map.anisotropy = 8; map.needsUpdate = true;
  const made = unpack(buffer, KINDS[name].hairAt), { head, attributes, lists } = made, kind = facts(name, made), { bones } = kind;
  const wide = bones.length * 3 + EXTRA, numbers = new Float32Array(wide * room * 4), pose = new THREE.DataTexture(numbers, wide, room, THREE.RGBAFormat, THREE.FloatType); pose.needsUpdate = true; pose.onUpdate = () => { kind.whole = false; }; // once all of it is on the graphics card, only the rows that change go there
  const uniforms = { uPose: { value: pose }, uLo: { value: new THREE.Vector3(...head.lo) }, uSize: { value: head.size } }, full = look(kind, env, map, uniforms), plain = look(kind, env, null, uniforms), shade = shadow(kind, uniforms), group = new THREE.Group();
  const mesh = (l, material) => {
    const g = new THREE.InstancedBufferGeometry(); for (const [k, a] of Object.entries(attributes)) g.setAttribute(k, a); g.setIndex(new THREE.BufferAttribute(lists[l], 1));
    const who = new THREE.InstancedBufferAttribute(new Float32Array(room), 1); who.setUsage(THREE.DynamicDrawUsage); g.setAttribute('who', who); g.instanceCount = 0;
    const m = new THREE.Mesh(g, material); m.frustumCulled = false; m.customDepthMaterial = shade; m.visible = false; m.matrixAutoUpdate = false; m.name = name === 'seal' ? 'a grey seal' : `a ${name}`; return m;
  };
  const levels = lists.map((_, l) => { const m = mesh(l, l < 2 ? full : plain); m.castShadow = l < 3; m.receiveShadow = true; m.raycast = hit; group.add(m); return m; }), stand = mesh(3, plain); // stand: unseen, for the shadow maps of what stands still
  stand.castShadow = true; stand.layers.set(STAND_IN); stand.raycast = () => {};
  const rows = []; kind.rows = rows; for (const m of levels) m.userData.rows = rows;
  return Object.assign(kind, { group, stand, levels,
    colour(row, paint, pattern, other, seed, own) { numbers.set([...paint, pattern, ...other, seed, ...own], (row * wide + bones.length * 3) * 4); pose.needsUpdate = true; pose.clearUpdateRanges(); kind.whole = true; },
    wet(row, v) { numbers[(row * wide + bones.length * 3 + 2) * 4] = v; },
    // m: each bone's three rows, as Pose makes them
    place(row, m) { numbers.set(m, row * wide * 4); if (!kind.whole) { pose.addUpdateRange(row * wide * 4, wide * 4); } pose.needsUpdate = true; },
    list(m, whose) { const a = m.geometry.attributes.who; for (let i = 0; i < whose.length; i++) a.array[i] = whose[i]; a.needsUpdate = true; m.geometry.instanceCount = whose.length; m.visible = whose.length > 0; },
    dispose() { pose.dispose(); map.dispose(); } });
}
// For naming what is pointed at: a ball round each is near enough.
const ball = new THREE.Sphere(), at = new THREE.Vector3();
function hit(ray, found) { const a = this.geometry.attributes.who.array; for (let i = 0; i < this.geometry.instanceCount; i++) { const r = this.userData.rows[a[i]]; if (!r) continue; ball.center.set(r.x, r.y + r.tall, r.z); ball.radius = r.r * 0.7; if (ray.ray.intersectSphere(ball, at)) { const distance = ray.ray.origin.distanceTo(at); if (distance >= ray.near && distance <= ray.far) found.push({ distance, point: at.clone(), object: this }); } } }

// Where the bones of one animal are. turn(bone, pitch, yaw, roll) bends at a joint: pitch lifts what is in front of it, yaw swings that to the animal's right, roll leans it that way.
export class Pose {
  constructor(kind) { this.kind = kind; const n = kind.bones.length; this.pitch = new Float32Array(n); this.yaw = new Float32Array(n); this.roll = new Float32Array(n); this.slide = new Float32Array(n * 2); this.out = new Float32Array(n * 12); this.of = Object.fromEntries(kind.bones.map((b, i) => [b, i])); }
  clear() { this.pitch.fill(0); this.yaw.fill(0); this.roll.fill(0); this.slide.fill(0); }
  turn(b, pitch, yaw = 0, roll = 0) { const i = this.of[b]; this.pitch[i] += pitch; this.yaw[i] += yaw; this.roll[i] += roll; }
  // x, y, z: where the point under the middle of it stands. heading: the way it faces, from x towards z. lift, lean: of the whole animal.
  set(x, y, z, heading, lift, lean, size) {
    const { kind: { at, parent }, out } = this, root = ROOT; about(root, heading, lift, lean); for (let k = 0; k < 9; k++) ROT[k] = root[k] * size; root.set([ROT[0], ROT[1], ROT[2], x, ROT[3], ROT[4], ROT[5], y, ROT[6], ROT[7], ROT[8], z]);
    for (let i = 0; i < at.length; i++) {
      const p = parent[i], m = p < 0 ? root : out, o = p < 0 ? 0 : p * 12, q = i * 12, [jx, jy, jz] = at[i], sx = jx + this.slide[i * 2], sy = jy + this.slide[i * 2 + 1];
      about(ROT, this.yaw[i], this.pitch[i], this.roll[i]);
      for (let r = 0; r < 3; r++) {
        const a = m[o + r * 4], b = m[o + r * 4 + 1], c = m[o + r * 4 + 2], t = m[o + r * 4 + 3], u = a * ROT[0] + b * ROT[3] + c * ROT[6], v = a * ROT[1] + b * ROT[4] + c * ROT[7], w = a * ROT[2] + b * ROT[5] + c * ROT[8];
        NEXT[r * 4] = u; NEXT[r * 4 + 1] = v; NEXT[r * 4 + 2] = w; NEXT[r * 4 + 3] = t + a * sx + b * sy + c * jz - u * jx - v * jy - w * jz;
      }
      out.set(NEXT, q);
    }
    return out;
  }
  // Where a point of the model has gone
  point(b, x, y, z = 0) { const q = this.of[b] * 12, m = this.out; return [0, 4, 8].map((r) => m[q + r] * x + m[q + r + 1] * y + m[q + r + 2] * z + m[q + r + 3]); }
}
const ROOT = new Float32Array(12), ROT = new Float32Array(9), NEXT = new Float32Array(12);
// Turned about the upright by yaw (x towards z), of what is pitched up, of what is rolled (y towards z)
function about(o, yaw, pitch, roll) { const a = Math.cos(yaw), b = Math.sin(yaw), c = Math.cos(pitch), d = Math.sin(pitch), e = Math.cos(roll), f = Math.sin(roll); o[0] = a * c; o[1] = -a * d * e - b * f; o[2] = a * d * f - b * e; o[3] = d; o[4] = c * e; o[5] = -c * f; o[6] = b * c; o[7] = -b * d * e + a * f; o[8] = b * d * f + a * e; }
