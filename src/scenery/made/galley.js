// The Galley, the fish and chip shop on Hugh Street, Hugh Town, with its restaurant upstairs (OpenStreetMap 992434213 and 992434216): a white shop house with a wide window under a red board, and the lower white house
// joined to it. P220 is its portrait; P307 shows it from the Parade. Both cameras were solved together with Spanish Ledge next door, within about a pixel.
// The whole stands 0.35 m along and 0.27 m nearer the street than the cameras say, to meet Spanish Ledge, which was built that much out. Judged: the backs, and the roofs behind (laser survey); the words on the small notices.
// Left out: the bicycle against the wall, boxes stacked in the window, people.
// u runs along the front, left to right from the street, o out from it; heights are above mean sea level.
import OWN from './own.gen.js';
import { block } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { bentPipe, hungBoard } from '../kit/fittings.js';
import { kerbedPavement } from '../kit/ground.js';
import { lettering } from '../kit/lettering.js';
import { gabledBlock } from '../kit/walls.js';
import { sillsAt } from '../kit/windows.js';

const moved = (x, z, tx, tz) => { const f = new Frame(x, z, tx, tz), [a, , b] = f.at(0.35, 0.27, 0); return new Frame(a, b, tx, tz); };
const G = moved(305.118, -528.304, -4.418, -0.965), H = moved(300.554, -529.091, -9.75, -2.141), GL = 4.75, HL = 9.4, FOOT = 3.1;
const WHITE = gloss(0xf2f3f0), LIME = of('render', 0xeeece4), NAVY = gloss(0x25305c, 'navy'), DADO = of('render', 0x2b3763), RED = gloss(0x7c1d22, 'red'), LEAD = of('render', 0x3c3f42), BLACK = gloss(0x222326, 'black'), DIM = of('render', 0x3b3833), FELT = of('slate', 0x5f5d57), CAPS = of('concrete', 0x716e66);
const SKIN = { slate: [0x67645c, 0x5d5a53, 0x736f66, 0x57544e], growth: [0x8f8763, 0x9a8b5a, 0x80795c], grown: lichen({ ridge: 0.3, all: 0.13, seed: 6 }), wide: 0.25, gauge: 0.18 };
const sash = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2], net: 'half' }, make: 'sash', paint: WHITE, frame: 0.075, deep: 0.09, ajar: false, sill: false });
const shopLight = (m, f, o, u0, u1, y0, y1, n, k, seed) => m.window(f, o, { u0, u1, y0, y1, style: { split: [], grid: [n, k], curtains: false }, make: 'casement', paint: WHITE, frame: 0.06, ajar: false, seed });

// A white fish of a few strokes on the board: nose at u, `w` long, way 1 swims to the left.
function fish(m, u, y, w, way) {
  const o = 0.225, P = (a, b) => [u + way * a * w, o, y + b * w], n = 7, top = Array.from({ length: n + 1 }, (_, i) => [0.72 * (i / n), 0.3 * Math.sin((Math.PI * i) / n) ** 0.8]); m.flat(G, [...top, ...top.slice(1, -1).reverse().map(([a, b]) => [a, -b])].map(([a, b]) => P(a, b)), [0, 1, 0], WHITE);
  for (const s of [1, -1]) m.flat(G, [P(0.66, 0), P(1, s * 0.34), P(0.9, 0)], [0, 1, 0], WHITE); if (w > 0.1) for (const a of [0.28, 0.44, 0.58]) m.flat(G, [[a, 0.34], [a + 0.05, 0.34], [a + 0.05, -0.34], [a, -0.34]].map(([p, b]) => { const q = P(p, b); q[1] += 0.002; return q; }), [0, 1, 0], RED);
}

function shop(m) {
  const fine = m.level > 1, near = m.level > 2, up = { u0: 1.3, u1: 3.24, y0: 7.08, y1: 8.33, style: { split: [0.31, 0.68], vent: [0, 0.72, 0], net: 'full' }, make: 'casement', paint: WHITE, frame: 0.085, deep: 0.05, ajar: false, sill: false };
  gabledBlock(m, G, { u0: 0, u1: GL, ridge: [-3.3, 10.05], front: { o: 0, eave: [0.14, 8.6] }, back: { o: -5.6, eave: [-5.75, 8.35] }, over: [0, 0.05], foot: FOOT, cover: FELT, slates: SKIN, crest: CAPS, spout: WHITE, seed: 3, walls: { front: { look: LIME, holes: [up], foot: 6.34 }, back: { look: LIME, holes: [sash(1.5, 2.4, 6.9, 8.0)] }, left: { look: LIME }, right: { look: LIME } } });
  if (fine) { m.box(G, up.u0 - 0.05, up.u1 + 0.05, -0.05, 0.05, up.y0 - 0.07, up.y0, WHITE, { under: true }); m.flat(G, [[0, 0.004, 6.9], [GL, 0.004, 6.9], [GL, 0.19, 6.37], [0, 0.19, 6.37]], [0, 1, 0.3], LIME); for (const [s, u] of [[-1, 0], [1, GL]]) m.flat(G, [[u, 0.004, 6.9], [u, 0.19, 6.37], [u, 0, 6.37]], [s, 0, 0], LIME); } // the wall swells out to the lead over the shop
  m.box(G, -0.12, GL + 0.1, 0, 0.33, 6.31, 6.36, LEAD, { under: true });
  // the shop's front: posts, the red board, windows over navy boards, the door between them
  m.box(G, 0.02, GL + 0.0, -0.1, 0.17, 6.0, 6.31, WHITE, { under: true }); m.box(G, 0.2, 4.56, 0.17, 0.22, 6.04, 6.28, RED, { under: true }); lettering(m, G, 'galley the galley', { mid: 2.4, o: 0.224, y: 6.095, high: 0.135, wide: 1.42, look: WHITE }); if (near) { [[0.3, 0.19], [0.8, 0.11], [1.12, 0.08], [1.4, 0.055]].forEach(([u, w]) => { fish(m, u, 6.16, w, 1); fish(m, 4.78 - u, 6.16, w, -1); }); }
  for (const [a, b] of [[0.02, 0.27], [4.58, GL]]) m.box(G, a, b, -0.1, 0.17, 3.75, 6.05, WHITE, { back: true });
  shopLight(m, G, 0.05, 0.27, 1.85, 4.22, 6.02, 3, 2, 21); m.box(G, 0.27, 1.9, -0.15, 0.13, 3.3, 4.12, NAVY); m.box(G, 0.25, 1.92, 0, 0.18, 4.1, 4.22, WHITE, { under: true }); m.box(G, 1.83, 1.93, -0.75, 0.13, 3.75, 6.02, WHITE, { back: true });
  const A = G.at(2.72, -0.28, 0), C = G.at(3.14, 0.1, 0), S = new Frame(A[0], A[2], C[0] - A[0], C[2] - A[2]), L = Math.hypot(C[0] - A[0], C[2] - A[2]); shopLight(m, S, 0, fine ? 0.05 : -0.06, L - 0.04, 4.22, 6.02, 1, 2, 23); m.box(S, 0, L, -0.1, 0.03, 3.3, 4.12, NAVY); m.box(S, 0, L, -0.05, 0.07, 4.1, 4.22, WHITE, { under: true }); m.box(S, -0.05, 0.05, -0.08, 0.05, 4.1, 6.02, WHITE, { back: true });
  shopLight(m, G, 0.05, 3.14, 4.58, 4.22, 6.02, 3, 2, 25); m.box(G, 3.12, 4.6, -0.15, 0.13, 3.3, 4.12, NAVY); m.box(G, 3.08, 4.6, 0, 0.18, 4.1, 4.22, WHITE, { under: true }); m.box(G, 3.07, 3.19, 0, 0.14, 4.2, 6.02, WHITE);
  m.window(G, -0.72, { u0: 1.9, u1: 2.72, y0: 3.82, y1: 5.66, style: 'door', leaf: 'farm', panes: [3, 3], paint: NAVY, frame: WHITE, step: false, lock: 'right' }); shopLight(m, G, -0.72, 1.9, 2.72, 5.68, 6.02, 1, 1, 27); m.box(G, 2.7, 2.78, -0.75, -0.24, 3.3, 6.02, WHITE, { back: true }); m.box(G, 1.85, 2.75, -0.75, 0.05, FOOT, 3.82, of('concrete', 0x77736b)); m.flat(G, [[1.9, -0.75, 6.02], [2.75, -0.75, 6.02], [2.75, 0, 6.02], [1.9, 0, 6.02]], [0, 0, -1], WHITE);
  if (near) { const note = (f, a, b, y, z, o, c) => m.box(f, a, b, o, o + 0.004, y, z, gloss(c)); note(G, 0.38, 0.72, 5.32, 5.55, 0.085, 0xe9e7df); note(G, 0.38, 0.72, 5.52, 5.58, 0.09, 0xb03038); note(G, 0.38, 0.72, 5.05, 5.28, 0.085, 0xdfe4e6); note(G, 1.4, 1.62, 4.9, 5.2, 0.085, 0xeceae4); note(S, 0.02, 0.16, 5.05, 5.25, 0.03, 0xf0f0ee); for (const [u, w, h, c] of [[0.42, 0.14, 0.34, 0x7fa9b8], [0.62, 0.22, 0.12, 0x4a3a66], [3.5, 0.26, 0.2, 0xc9c5ba], [4.1, 0.3, 0.5, 0x2c2d31]]) m.box(G, u, u + w, 0.02, 0.06, 4.28, 4.28 + h, of('render', c)); } // notices in the glass, and a few things on the sill
  bentPipe(m, G, [[GL - 0.1, 0.16, 8.4], [GL - 0.05, 0.06, 7.9], [GL - 0.05, 0.06, 7.45]], WHITE, 0.045); bentPipe(m, G, [[GL + 0.06, 0.05, 7.4], [GL + 0.06, 0.05, 3.8]], WHITE, 0.04);
}

function house(m) {
  const fine = m.level > 1, near = m.level > 2, top = [sash(1.28, 2.18, 6.12, 7.2), sash(3.5, 4.33, 6.12, 7.18), sash(5.97, 6.8, 6.12, 7.16)], low = [sash(1.42, 2.3, 4.3, 5.32), sash(6.3, 7.1, 4.18, 5.42)], door = { u0: 4.25, u1: 5.05, y0: 3.72, y1: 5.72, style: 'door', leaf: 'half', paint: NAVY, frame: WHITE, deep: 0.45, step: false, sill: false };
  gabledBlock(m, H, { u0: 0, u1: HL, ridge: [-2.95, 9.85], front: { o: 0, eave: [0.14, 7.52] }, back: { o: -5.4, eave: [-5.55, 7.85] }, over: [0, 0], foot: FOOT, cover: FELT, slates: { ...SKIN, grown: lichen({ ridge: 0.35, all: 0.18, seed: 9 }) }, crest: CAPS, spout: WHITE, seed: 23, walls: { front: { look: LIME, holes: fine ? [...top, ...low, door] : [...top, ...low, door].map((h) => ({ ...h, deep: 0.01 })) }, back: { look: LIME, holes: [sash(2.2, 3.1, 6.0, 7.1), sash(6.4, 7.3, 6.0, 7.1)] }, right: { look: LIME } } });
  if (fine) sillsAt(m, H, 0, [...top, ...low], WHITE, 0.06); if (m.level > 0.5) for (const [a, b] of [[0, door.u0], [door.u1, HL]]) m.box(H, a, b, 0, 0.02, FOOT, 3.93 - 0.02 * a, DADO); m.box(H, door.u0, door.u1, -0.45, 0.02, FOOT, 3.72, of('concrete', 0x77736b));
  if (fine) { const on = (t) => [0.35 + 4.1 * t, -2.9 + 3.0 * t, 9.9 - 2.33 * t + 0.03]; m.mesh.bar(H.at(...on(0)), H.at(...on(1)), 0.05, LEAD, 6); } // the strip of lead where the two roofs meet
  // the menu in its white case, framed in navy, and two boxes under it; the red board with the restaurant's name
  m.box(H, 2.92, 4.08, 0, 0.1, 4.62, 5.44, NAVY, { under: true }); if (fine) { m.box(H, 2.98, 4.02, 0.1, 0.105, 4.68, 5.38, WHITE); m.box(H, 3.02, 3.42, 0, 0.09, 4.0, 4.45, WHITE, { under: true }); m.box(H, 3.06, 3.38, 0.09, 0.095, 4.04, 4.41, DIM); m.box(H, 3.5, 3.98, 0, 0.08, 4.3, 4.56, NAVY, { under: true }); m.box(H, 3.5, 3.98, 0, 0.09, 3.96, 4.24, NAVY, { under: true }); m.box(H, 3.54, 3.94, 0.09, 0.095, 4.0, 4.2, WHITE); }
  hungBoard(m, H, 4.2, { o0: 0.06, o1: 0.68, y0: 5.44, y1: 6.02, face: RED, edge: BLACK, ink: gloss(0xe8ddc4, 'cream'), arm: null, words: [['galley small', 0.42, 0.075, 0.42], ['galley restaurant', 0.24, 0.12, 0.54], ['galley upstairs', 0.07, 0.11, 0.46]] }); if (fine) m.mesh.bar(H.at(4.2, 0, 6.04), H.at(4.2, 0.7, 6.04), 0.014, BLACK, 5);
  bentPipe(m, H, [[HL - 0.15, 0.14, 7.4], [HL - 0.15, 0.05, 7.1], [HL - 0.15, 0.05, 3.7]], WHITE, 0.04);
}

// Its pavement: worn grey cement, a granite kerb, the yellow line.
function street(m) { const line = (name) => OWN.gardens[`galley ${name}`].map(([, x, z, y, , , h]) => { const dx = x - G.x, dz = z - G.z; return [dx * G.t[0] + dz * G.t[1], dx * G.n[0] + dz * G.n[1], y + h]; }); kerbedPavement(m, G, line('wall'), line('kerb'), { look: of('concrete', 0x8b867c), stone: of('concrete', 0x8b8479), wide: 0.17, drop: 0.09, line: 0.22 }); }
export const GALLEY = { 992434213: built(shop, street), 992434216: built(house) };
