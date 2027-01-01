// The boats on their moorings: St Mary's Pool, New Grimsby Sound, Tean Sound, Higher Town and Porth Conger (moorings.js, docs/harbours.md). The typical ones are twelve models
// drawn many times over, each with her own hull and float colours; the islands' launches are the ones in the catalogue, here only while they are not out.
// They swing between the wind and the tide (swing.js), ride the sea, and at low water sit on the sand. Some go out and come home (../boats/comings/): while b.out is true a boat is not drawn here, and her float lies on its own.
//
// How much is drawn follows the machine: far off, a few hundred triangles a boat; nearer, the light model; close to on a strong machine, the full one.
// createHarbour(ctx, heightAt) resolves to { group, update(camera, sea, time, year, raceYear), settle(camera), boats (the typical ones: kind, matrix and whether shown), launches(), fisher (the launch that is a fishing boat with pots), part(year), there(b), come(b, at, t), lie(b, t, wind), rides(b, sea, t) }: the last five are for the boats that come and go. raceYear: whose launches lie at home, if not that year's.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { STAND_IN } from '../app/shade.js';
import { facing } from '../boats/ambulance/calls.js';
import { loadBoat } from '../boats/load.js';
import { liveryFor } from '../boats/schema.js';
import { DYE, mirror } from './close.js';
import { VISITORS, steady } from './lifeboat.js';
import MADE from './made/harbours.gen.js';
import { HARBOURS, KINDS, LEAD, atHome, lying } from './moorings.js';
import { Risers } from './risers.js';
import { companies, settle as lean, swing } from './swing.js';
import GUESTS from './made/guests.gen.js';

const SEEN = 1900, LITE = 90, FULL = 36, LAUNCH = 170, FINE = 1.3; // m past a harbour's edge that its boats are drawn; within which a typical boat is the light one, and the full one, and a launch the light one, all at detail 1; the least detail that gets full ones
const RIDE = 90, SOME = 8, GLIDE = 0.25, SOON = 0.1; // m within which a boat in view rides every wave, at detail 1, looked up every SOON s and gone between evenly (a few mm out at most, by estimate). Further off the sea under her is looked up once in so many seconds, or frames if they are slow, for where she will be then, and she glides there (Andy, 2026-12-29: "they should tween between the positions")
const SOFT = 0.7; // s over which one model gives way to the next
const FIRST = 1970, ALL = 1995, MOULDED = { rib: 1985, speedboat: 1985 }; // years: nearly all these are glass fibre with outboards, so none before the first, half then, and the whole harbour by the second. Judged
const c = (r, g, b) => new THREE.Color(r, g, b), YELLOW = new THREE.Color(0xe0a106);
export const COLOURS = [c(0.78, 0.79, 0.77), c(0.012, 0.028, 0.095), c(0.02, 0.12, 0.38), c(0.42, 0.02, 0.018), c(0.015, 0.13, 0.055), c(0.018, 0.019, 0.022), c(0.3, 0.52, 0.66), c(0.68, 0.6, 0.42), c(0.3, 0.32, 0.33), c(0.72, 0.17, 0.02), c(0.74, 0.5, 0.03), c(0.16, 0.07, 0.03)]; // white, navy, blue, red, green, black, pale blue, cream, grey, orange, yellow, brown
export const FLOATS = [c(0.78, 0.13, 0.26), c(0.8, 0.17, 0.02), c(0.75, 0.75, 0.72), c(0.55, 0.02, 0.02), c(0.8, 0.52, 0.02), c(0.03, 0.13, 0.5)]; // pink, orange, white, red, yellow, blue
const FISHER = 'gallos';
const base = import.meta.env?.BASE_URL ?? './';

const put = (src, at, more) => { if (!src.includes(at)) throw new Error(`three.js has changed: no ${at} (src/scenery/harbour.js)`); return src.replace(at, more); };

// Lifts the place where the shade is looked up towards the sun, so that a boat which has moved since the maps were drawn takes no shade from where she was. She still takes the quay's and the hill's.
function lifted(m, env) {
  const old = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    old.call(m, s, r); s.uniforms.uSunAt = env.uniforms.uSunDir;
    s.vertexShader = put(put(s.vertexShader, '#include <common>', '#include <common>\nuniform vec3 uSunAt;'), '#include <shadowmap_vertex>', put(THREE.ShaderChunk.shadowmap_vertex, 'shadowWorldPosition = worldPosition +', 'shadowWorldPosition = worldPosition + vec4( uSunAt * 6.0, 0.0 ) +'));
  };
}
// One model gives way to the next speck by speck. The coming one is drawn where the grain of the screen is under how far it has got, the going one in the rest: one takes f, the other -f, and 1 is all of it.
const GRAIN = 'float grain = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ); if ( FADE >= 0.0 ? grain >= FADE : grain < - FADE ) discard;';
function fading(m, fade) { // fade: { value }, or none for many at once, each with its own aFade
  const old = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    old.call(m, s, r); if (fade) s.uniforms.uFade = fade; else s.vertexShader = put(put(s.vertexShader, '#include <common>', '#include <common>\nattribute float aFade; varying float vFade;'), '#include <begin_vertex>', '#include <begin_vertex>\nvFade = aFade;');
    s.fragmentShader = put(put(s.fragmentShader, '#include <common>', `#include <common>\n${fade ? 'uniform float uFade;' : 'varying float vFade;'}`), '#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n{ ${GRAIN.replaceAll('FADE', fade ? 'uFade' : 'vFade')} }`);
  };
  return m;
}
// A mesh's shape in its boat's own axes, in plain numbers.
function plain(o) {
  o.updateWorldMatrix(true, false); const g = new THREE.BufferGeometry(), from = o.geometry;
  for (const [n, size] of [['position', 3], ['normal', 3], ['color', 3], ['uv', 2]]) { const a = from.attributes[n]; if (!a) continue; const v = new Float32Array(a.count * size); for (let i = 0; i < a.count; i++) for (let k = 0; k < size; k++) v[i * size + k] = a.getComponent(i, k); g.setAttribute(n, new THREE.BufferAttribute(v, size)); }
  return g.setIndex(from.index).applyMatrix4(o.matrixWorld);
}

export async function createHarbour(ctx, heightAt) {
  const group = new THREE.Group(), loader = new GLTFLoader(), lights = ctx.env.shade?.lights ?? []; group.name = 'moored boats'; loader.setMeshoptDecoder(MeshoptDecoder);
  const fetchScene = (name) => loader.loadAsync(`${base}models/close/${name}.glb`).then((g) => { g.scene.updateMatrixWorld(true); return g.scene; }), first = (s) => { let m; s.traverse((o) => { m ??= o.isMesh ? o : undefined; }); return m; };
  const far = new Map(); (await fetchScene('afar')).traverse((o) => { if (o.isMesh) { const g = plain(o); g.userData = { rough: o.material.roughness }; far.set(o.name, g); } });
  const unseen = new THREE.MeshBasicMaterial(); // of the stand-ins
  const paint = (m, key) => { // many boats of one model, each with her own colours
    mirror(m, ctx.env); lifted(m, ctx.env); const old = m.onBeforeCompile;
    m.onBeforeCompile = (s, r) => { old.call(m, s, r); s.vertexShader = put(put(s.vertexShader, '#include <common>', `#include <common>\nattribute vec3 aHull, aBuoy;\n${DYE}`), '#include <color_vertex>', '#include <color_vertex>\nvColor.rgb = dyed( vColor.rgb, aHull, aBuoy );'); };
    fading(m); m.customProgramCacheKey = () => key; return m;
  };
  const coat = (roughness) => paint(new THREE.MeshStandardMaterial({ vertexColors: true, roughness }), 'moored'); // as dull as her own full model is on the whole, so that she does not change with the model
  const farLaunch = (roughness, fade) => { const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness }); mirror(m, ctx.env); lifted(m, ctx.env); fading(m, fade); m.customProgramCacheKey = () => 'launch afar'; return m; };

  // The typical boats, by kind.
  const boats = HARBOURS.flatMap((harbour) => (MADE[harbour.id] ?? []).map(([x, z, kind, size, hull, float, dries], i) => ({ harbour, x, z, kind, size, hull: COLOURS[hull], float: FLOATS[float], dries, back: size * (KINDS[kind].long / 2 + KINDS[kind].lead), long: KINDS[kind].long * size, draught: KINDS[kind].draught * size, share: (i * 0.618034) % 1 })));
  // The visitors on the yellow buoys: how many and which buoys is made up (docs/comings.md); the buoys are where they were seen. Each goes out from time to time, and then her buoy is free.
  for (const [i, [x, z, kind, size, hull, dries]] of GUESTS.mary.entries()) boats.push({ harbour: HARBOURS[0], x, z, kind, size, hull: COLOURS[hull], float: YELLOW, guest: true, dries, back: size * (KINDS[kind].long / 2 + KINDS[kind].lead), long: KINDS[kind].long * size, draught: KINDS[kind].draught * size, share: (0.37 + i * 0.618034) % 1 });
  const goers = boats.filter((b) => b.guest || GUESTS.goers.some(([x, z]) => b.x === x && b.z === z)); for (const b of goers) b.goes = true;
  let groups = companies(boats);
  const many = (geometry, material, n, cast) => {
    const g = geometry.clone(), m = new THREE.InstancedMesh(g, material, n); m.frustumCulled = false; m.count = 0; m.receiveShadow = !cast; m.castShadow = cast; if (cast) m.layers.set(STAND_IN);
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); if (!cast) for (const [k, w] of [['aHull', 3], ['aBuoy', 3], ['aFade', 1]]) g.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(n * w), w).setUsage(THREE.DynamicDrawUsage)); group.add(m); return m;
  };
  const kinds = Object.fromEntries(Object.keys(KINDS).filter((name) => far.has(`moor-${name}-lite`)).map((name) => { const own = boats.filter((b) => b.kind === name), g = far.get(`moor-${name}-lite`); return [name, { own, far: many(g, coat(g.userData.rough), own.length, false), cast: many(g, unseen, own.length, true), lite: null, full: null, asked: {} }]; }).filter(([, k]) => k.own.length));
  const want = (name, what) => { const k = kinds[name]; return (k.asked[what] ??= fetchScene(what === 'full' ? `moor-${name}` : `moor-${name}-lite`).then((s) => {
    if (what === 'lite') { const m = first(s); k.lite = many(plain(m), coat(m.material.roughness), k.own.length, false); } else { const m = first(s); for (const t of [m.material.map, m.material.normalMap, m.material.roughnessMap]) if (t) t.anisotropy = 8; k.full = m; }
  }, (e) => console.warn(`moor-${name}: no ${what} model`, e))); };
  // Boats drawn one at a time take shade on themselves, looked up where they were when each map was drawn (lifeboat.js).
  const still = (o, own) => { own.then ??= []; own.was ??= [0, 1, 2].map(() => new THREE.Matrix4()); o.castShadow = o.receiveShadow = true; o.onBeforeShadow = (r, q, k, eye) => { const i = lights.findIndex((l) => l.shadow.camera === eye); if (i < 0) return; (own.then[i + 1] ??= new THREE.Matrix4()).copy(own.root.matrixWorld); own.was[i + 1].identity(); }; };
  const hold = (own) => { if (!own.then) return; own.root.updateMatrixWorld(true); m4.copy(own.root.matrixWorld).invert(); own.then.forEach((w, i) => own.was[i].multiplyMatrices(w, m4)); };
  const alone = (b) => {
    const src = kinds[b.kind].full, m = mirror(src.material.clone(), ctx.env), old = m.onBeforeCompile; b.root = new THREE.Group(); const o = new THREE.Mesh(src.geometry, m); o.applyMatrix4(src.matrixWorld); b.root.add(o); b.root.matrixAutoUpdate = false; group.add(b.root);
    still(o, b); b.fade = { value: 1 }; m.onBeforeCompile = (s, r) => { old.call(m, s, r); s.uniforms.uHull = { value: b.hull }; s.uniforms.uBuoy = { value: b.float }; s.fragmentShader = put(put(s.fragmentShader, '#include <common>', `#include <common>\nuniform vec3 uHull, uBuoy;\n${DYE}`), '#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb = dyed( diffuseColor.rgb, uHull, uBuoy );'); };
    fading(m, b.fade); steady(m, b.was, 'moored alone');
  };

  // A launch's strop, from her stem head down to the float ahead of her.
  const rope = new THREE.MeshStandardMaterial({ color: 0x8d8468, roughness: 0.9 }), floats = [0xe06a86, 0xe0621a].map((k) => mirror(new THREE.MeshStandardMaterial({ color: k, roughness: 0.4 }), ctx.env));
  const tether = (g, back) => {
    const a = g.attributes.position, stem = new THREE.Vector3(0, 0, -99), o = new THREE.Group(); for (let i = 0; i < a.count; i++) if (Math.abs(a.getX(i)) < 0.35 && a.getZ(i) > stem.z && a.getZ(i) < back - LEAD + 0.3) stem.z = a.getZ(i); // her hull's end, not a bowsprit's
    for (let i = 0; i < a.count; i++) if (Math.abs(a.getX(i)) < 0.35 && Math.abs(a.getZ(i) - stem.z + 0.2) < 0.2) stem.y = Math.max(stem.y, Math.min(2.2, a.getY(i)));
    for (const side of [0.06, -0.06]) o.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[stem.y - 0.02, stem.z - 0.25, 1.6], [stem.y - 0.04, stem.z, 1], [stem.y * 0.55, stem.z + (back - stem.z) * 0.3, 0.6], [stem.y * 0.2, stem.z + (back - stem.z) * 0.68, 0.3], [0.1, back - 0.2, 0]].map(([y, z, k]) => new THREE.Vector3(side * k, y, z))), 14, 0.016, 6), rope));
    const ball = new THREE.Mesh(new THREE.LatheGeometry([[0, -0.3], [0.17, -0.25], [0.29, -0.09], [0.3, 0.04], [0.24, 0.2], [0.12, 0.31], [0.06, 0.36], [0.05, 0.44], [0, 0.45]].map(([x, y]) => new THREE.Vector2(x, y)), 18), floats[Math.round(back * 10) % 2]); ball.position.set(0, 0.08, back); ball.rotation.x = -0.5; o.add(ball); return o;
  };

  // The launches at home this year.
  let launches = [], listed = '', fresh = true; // fresh: the companies have changed
  const kept = new Map(), harbourOf = (id) => HARBOURS.find((h) => h.id === id);
  const list = (year, away) => {
    const key = `${year} ${[...away].join()}`; if (key === listed) return; listed = key; for (const l of launches) l.root.visible = false;
    launches = atHome(year, away).map(({ boat, home, x, z, back }) => {
      const url = liveryFor(boat, year)?.url ?? boat.model?.url, id = `${boat.id} ${url} ${x} ${z}`; let l = kept.get(id);
      if (!l) {
        l = { boat, harbour: harbourOf(home.at), x, z, back, long: boat.dims.length, draught: boat.dims.draught, dries: home.at === 'martins', share: ((x * 0.37 + z * 0.61) % 1 + 1) % 1, year, root: new THREE.Group() }; l.root.name = boat.name; l.root.matrixAutoUpdate = false; group.add(l.root);
        const g = far.get(url?.replace(/^.*\/|\.glb$/g, '')); if (g) { l.gone = { value: 1 }; l.far = new THREE.Mesh(g, farLaunch(g.userData.rough, l.gone)); l.far.receiveShadow = true; const cast = new THREE.Mesh(g, unseen); cast.layers.set(STAND_IN); cast.castShadow = true; l.cast = cast; l.root.add(l.far, cast, tether(g, back)); }
        kept.set(id, l);
      }
      l.root.visible = true; return l;
    });
    groups = companies([...boats, ...launches]); fresh = true;
  };
  const wantLaunch = (l) => (l.asked ??= loadBoat(l.boat, l.year, (o, fine) => {
    if (o.name === 'watermask') return;
    const m = o.material = o.material.clone(); mirror(m, ctx.env); if (o.material.name === 'ensign') { o.castShadow = o.receiveShadow = false; return; }
    fading(m, l.fade ??= { value: 1 }); if (fine) { still(o, l); steady(m, l.was, 'launch at home'); } else { o.castShadow = false; lifted(m, ctx.env); m.customProgramCacheKey = () => 'launch light'; }
  }).then((s) => { l.lite = s; s.visible = false; l.root.add(s); }, (e) => console.warn(`${l.boat.name}: no model at her mooring`, e)));

  list(ctx.raceYear ?? ctx.year, new Set()); const fisher = launches.find((l) => l.boat.id === FISHER); // she goes out to her pots (../boats/comings/), and then her float lies on its own too

  // The visitors' yellow buoys, and floats with no boat on them.
  const buoy = new THREE.LatheGeometry([[0, -0.28], [0.2, -0.24], [0.33, -0.1], [0.37, 0.08], [0.33, 0.25], [0.2, 0.37], [0.07, 0.41], [0.05, 0.47], [0.035, 0.5], [0, 0.5]].map(([a, b]) => new THREE.Vector2(a, b)), 20), skin = mirror(new THREE.MeshStandardMaterial({ roughness: 0.4 }), ctx.env), marks = [...MADE.buoys.map((b) => [...b, 1, YELLOW, HARBOURS[0], boats.find((o) => o.guest && o.x === b[0] && o.z === b[1]), true]), ...MADE.floats.map((b, i) => [...b, 0.72, FLOATS[i % 3], HARBOURS[3]]), ...goers.filter((b) => !b.guest).map((b) => [b.x, b.z, 0.65, b.float, b.harbour, b, false]), ...(fisher ? [[fisher.x, fisher.z, 0.8, floats[Math.round(fisher.back * 10) % 2].color, fisher.harbour, fisher, false]] : [])], buoys = new THREE.InstancedMesh(buoy, skin, marks.length); marks.forEach((b, i) => buoys.setColorAt(i, b[3])); buoys.frustumCulled = false; buoys.receiveShadow = false; group.add(buoys);

  // From under each float to the seabed.
  const risers = new Risers(boats.length + marks.length + 60, heightAt, (m) => mirror(m, ctx.env)), top = new THREE.Vector3(), afloat = marks.map(() => 0); group.add(risers.group);

  const m4 = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), turn = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), n = new THREE.Vector3(), size = new THREE.Vector3(), s = {}, ball = new THREE.Sphere(), frustum = new THREE.Frustum(), at = { x: 0, z: 0 }, sight = new THREE.Matrix4();
  const place = () => ({ p: new THREE.Vector3(), q: new THREE.Quaternion(), p0: new THREE.Vector3(), q0: new THREE.Quaternion(), p1: new THREE.Vector3(), q1: new THREE.Quaternion(), shown: NaN, since: 0, until: 0 });
  const lies = marks.map(place);
  const AIRS = { speed: 5, from: 240 }; let felt = -9; // where there is no sea yet; when the stream was last looked at
  let frame = 0, last = null; let only = ctx.query?.get('moored'); // ?moored=far, lite or full: every boat as that model, to compare them
  // Where she lies at time t: into p and q. wind: { speed, from }
  const pose = (b, wind, sea, t, level, close) => {
    const h = swing(b, t, wind); lying(b.x, b.z, b.back, h, at);
    const lean = b.long > 9 ? 0.2 : 0.5; let y = level; n.set(0, 1, 0); // how much of the slope at one spot she answers to: most of it is ripples
    if (sea?.sample && close) { // near to, she lies on the water at her two ends, so a hull spans the waves shorter than she is
      const k = b.long * 0.33, sx = Math.sin(h), sz = Math.cos(h); sea.sample(at.x + sx * k, at.z + sz * k, t, s); const fore = s.y; let over = s.nx * sz - s.nz * sx;
      sea.sample(at.x - sx * k, at.z - sz * k, t, s); over = (over + s.nx * sz - s.nz * sx) * lean * 0.5; const nose = (s.y - fore) / (2 * k); y = (fore + s.y) / 2; n.x = sx * nose + sz * over; n.z = sz * nose - sx * over;
    } else if (sea?.sample) { sea.sample(at.x, at.z, t, s); y = s.y; n.x = s.nx * lean; n.z = s.nz * lean; } // further off one look at the water does
    if (b.dries) { // on the bottom: along its slope, and over on one bilge
      const bed = heightAt(at.x, at.z) - 0.04 + b.draught, on = THREE.MathUtils.clamp((bed - y) / 0.25, 0, 1);
      if (on > 0) { const heel = (b.share > 0.5 ? 1 : -1) * 0.17 * on; n.x += on * (heightAt(at.x - 1.2, at.z) - heightAt(at.x + 1.2, at.z)) / 2.4 + Math.cos(h) * heel; n.z += on * (heightAt(at.x, at.z - 1.2) - heightAt(at.x, at.z + 1.2)) / 2.4 - Math.sin(h) * heel; y = Math.max(y, bed); }
    }
    q.setFromUnitVectors(UP, n.normalize()).multiply(turn.setFromAxisAngle(UP, h)); p.set(at.x, y, at.z);
  };
  const glides = (o, t, gap, ahead) => { // o.p and o.q are where it is shown. ahead(t) puts where it will be at t into p and q
    if (!(t - o.shown < 1)) { ahead(t); o.p.copy(p); o.q.copy(q); o.shown = o.until = t; } // not seen for a while
    if (t >= o.until) { o.p0.copy(o.p); o.q0.copy(o.q); o.since = o.shown; o.until = t + gap; ahead(o.until); o.p1.copy(p); o.q1.copy(q); }
    const f = (t - o.since) / (o.until - o.since); o.p.lerpVectors(o.p0, o.p1, f); o.q.slerpQuaternions(o.q0, o.q1, f); o.shown = t;
  };
  const write = (m, b, fade = 1) => { m.setMatrixAt(m.count, b.matrix); if (m.geometry.attributes.aHull) { b.hull.toArray(m.geometry.attributes.aHull.array, m.count * 3); b.float.toArray(m.geometry.attributes.aBuoy.array, m.count * 3); m.geometry.attributes.aFade.array[m.count] = fade; } m.count++; };
  const sent = (m) => { m.visible = m.count > 0; m.instanceMatrix.needsUpdate = true; for (const k of ['aHull', 'aBuoy', 'aFade']) if (m.geometry.attributes[k]) m.geometry.attributes[k].needsUpdate = true; };
  const lifeboats = VISITORS.map((v) => [v.x - (Math.cos(v.turn) * v.long) / 2, v.z - (Math.sin(v.turn) * v.long) / 2]); // where the menu can bring every lifeboat out at once, the moorings under them are left empty

  // Whether she belongs here in that year, out or not.
  const partOf = (year) => (year < FIRST ? 0 : Math.min(1, 0.5 + (0.5 * (year - FIRST)) / (ALL - FIRST)));
  const there = (b, year = ctx.year) => !(ctx.lifeboats === 'all' && b.harbour.id === 'mary' && lifeboats.some(([x, z]) => Math.hypot(b.x - x, b.z - z) < 14 + b.long)) && (!b.kind || (b.share < partOf(year) && year >= (MOULDED[b.kind] ?? 0)));

  const update = (camera, sea, t = 0, year = 2026, raceYear = year) => {
    const finer = ctx.detail?.finer ?? 1, eye = camera.position, waits = [], wind = sea?.conditions?.wind ?? AIRS, level = sea?.conditions?.tide?.level ?? 0;
    const jump = last === null || t < last || t - last > 1 || !sea; const step = jump || only ? 9 : (t - last) / SOFT, pace = jump ? 0 : t - last; last = t; frame++; const recast = jump || frame % 60 === 1; // the stand-ins, whose maps are seldom drawn
    camera.updateMatrixWorld(); frustum.setFromProjectionMatrix(sight.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const open = new Set(HARBOURS.filter((h) => Math.hypot(eye.x - h.x, eye.z - h.z) < SEEN + h.reach)); group.visible = open.size > 0;
    if (!group.visible) { if (jump || t - felt > 10) { felt = t; list(raceYear, new Set(ctx.traffic?.()?.following ?? [])); lean(groups, { wind, at: (x, z) => sea?.waves?.streamAt(x, z) ?? [0, 0], dt: Infinity }); } return waits; } // nobody near, but a boat may still have to find her way in among them
    list(raceYear, new Set(ctx.traffic?.()?.following ?? []));
    const here = (b) => !b.out && open.has(b.harbour) && there(b, year);
    const up = facing(sea?.conditions?.wind?.from ?? 240, 0), ux = Math.sin(up), uz = Math.cos(up), tie = (b, d) => { if (d < SEEN) risers.add(top.set(0, -0.12, b.back / (b.size ?? 1)).applyMatrix4(b.matrix), b.x, b.z, ux, uz, level, b.size ? 0.02 + 0.0012 * b.long : 0.034); }; risers.begin(eye, finer, t);
    if (jump || fresh || t - felt > 1) { felt = t; lean(groups, { wind, at: (x, z) => sea?.waves?.streamAt(x, z) ?? [0, 0], dt: jump ? Infinity : pace }); fresh = false; } else lean(groups, { wind, at: null, dt: pace }); // once a second for what pushes them, every frame for how they turn
    const toward = (k, on) => Math.min(1, Math.max(0, (k ?? (on ? 1 : 0)) + (on ? step : -step)));
    const seat = (b, i, d) => { const o = (b.lies ??= place()); let near = d < RIDE * finer; if (near && d > b.long * 3) { ball.center.set(b.x, level, b.z); ball.radius = b.long * 1.6 + b.back + 12; near = frustum.intersectsSphere(ball); } // behind the eye she may lag
      const close = near && (b.long > 9 || d < 40 * finer);
      if (jump) { pose(b, wind, sea, t, level, close); o.p.copy(p); o.q.copy(q); o.shown = o.until = t; } else glides(o, t, (near ? Math.max(SOON, 2 * pace) : Math.max(GLIDE, SOME * pace)) * (0.8 + 0.4 * (((i * 5) % SOME) / SOME)), (then) => pose(b, wind, sea, then, level, close)); // not all in the same frame
      (b.matrix ??= new THREE.Matrix4()).compose(o.p, o.q, size.setScalar(b.size ?? 1)); };
    for (const [name, k] of Object.entries(kinds)) {
      k.far.count = 0; if (k.lite) k.lite.count = 0; if (recast) k.cast.count = 0;
      k.own.forEach((b, i) => {
        const shown = here(b), d = Math.hypot(eye.x - b.x, eye.y, eye.z - b.z), full = shown && (only ? only === 'full' : finer >= FINE && d < FULL * finer);
        b.shown = shown; if (full && !k.full) waits.push(want(name, 'full'));
        b.near = shown ? toward(b.near, full && !!k.full) : 0; if (b.near && !b.root) alone(b); if (b.root) { b.root.visible = b.near > 0; b.fade.value = b.near || 1; }
        if (!shown) { b.mid = undefined; return; } seat(b, i, d); tie(b, d);
        if (b.near) { b.root.matrix.copy(b.matrix); hold(b); } if (b.near < 0.5 && recast) write(k.cast, b);
        const lite = only ? only !== 'far' : d < LITE * finer; if (lite && !k.lite) waits.push(want(name, 'lite')); b.mid = toward(b.mid ?? (k.lite ? undefined : 0), lite && !!k.lite);
        if (b.near === 1) return;
        ball.center.setFromMatrixPosition(b.matrix); ball.radius = b.long * 1.6; if (!frustum.intersectsSphere(ball)) return;
        if (b.near) write(k.lite ?? k.far, b, -b.near); else { if (b.mid) write(k.lite, b, b.mid); if (b.mid < 1) write(k.far, b, -b.mid || 1); }
      });
      sent(k.far); if (k.lite) sent(k.lite); if (recast) { sent(k.cast); k.cast.visible = k.cast.count > 0; }
    }
    launches.forEach((l, i) => {
      l.root.visible = here(l); if (!l.root.visible) return; const d = Math.hypot(eye.x - l.x, eye.y, eye.z - l.z), lite = only ? only !== 'far' : d < LAUNCH * finer; seat(l, i, d); tie(l, d); l.root.matrix.copy(l.matrix); l.root.matrixWorldNeedsUpdate = true; hold(l);
      if (lite && !l.lite) waits.push(wantLaunch(l)); l.mid = toward(l.mid ?? 0, lite && !!l.lite); if (l.lite) { l.lite.visible = l.mid > 0; l.fade.value = l.mid || 1; } if (l.far) { l.far.visible = l.mid < 1; l.gone.value = -l.mid || 1; }
    });
    buoys.visible = year >= FIRST && marks.some((b) => open.has(b[4]));
    if (buoys.visible) marks.forEach(([x, z, big, , , whose, always], i) => {
      if (whose && !always && !whose.out) { if (!lies[i].gone) { buoys.setMatrixAt(i, m4.makeScale(0, 0, 0)); buoys.instanceMatrix.needsUpdate = lies[i].gone = true; } return; } lies[i].gone = false; // her own float is on her rope
      const rides = sea?.sample && Math.hypot(eye.x - x, eye.z - z) < 180 * finer; if (!rides && !jump && (frame + i) % SOME) return; const o = lies[i], sit = (then) => { const w = rides ? sea.sample(x, z, then, s) : null; q.setFromUnitVectors(UP, n.set(w ? w.nx : 0, 1, w ? w.nz : 0).normalize()); p.set(x, w ? w.y : level, z); };
      if (jump) o.shown = NaN; glides(o, t, Math.max(0.1, 3 * pace) * (0.8 + 0.2 * (i % 3)), sit); afloat[i] = o.p.y; buoys.setMatrixAt(i, m4.compose(o.p, o.q, size.setScalar(big))); buoys.instanceMatrix.needsUpdate = true;
    });
    if (buoys.visible) marks.forEach(([x, z, big, , at, whose], i) => { if (open.has(at) && !(whose && !whose.out)) risers.add(top.set(x, Math.max(afloat[i], heightAt(x, z)) - 0.2 * big, z), x, z, ux, uz, level, 0.02 + 0.012 * big); }); risers.end();
    return waits;
  };
  // A boat that comes home: at { p, q } she is as last drawn by whoever had her, and rides her mooring from there.
  const come = (b, { p: a, q: o }, t) => { b.out = false; const l = (b.lies ??= place()); l.p.copy(a); l.q.copy(o); l.shown = l.until = t; };
  return { group, boats, fisher, launches: () => launches, part: partOf, there, come, lie: (b, t, wind) => swing(b, t, wind), rides: (b, sea, t) => { pose(b, sea.conditions.wind, sea, t, sea.conditions.tide.level, true); return { p, q }; }, update, as: (model) => { only = model; }, settle: async (camera) => { for (let i = 0; i < 2; i++) await Promise.all(update(camera, null, 0, ctx.year, ctx.raceYear)); last = null; } };
}
