// Two garden sheds between the terrace and the stone house at New Grimsby, Tresco: a small brown boarded one with a nearly flat roof of felt, and a longer one of old boards painted blue-grey under pale sheets, a green netted frame beside it.
// Read from P95 (from the air, north) and P91 (from the hill, east), with the cameras solved on the houses round them. Metres over mean sea. Hedges and ground: tools/scenery/own/newgrimsbyhill.json.
// Judged, not seen: their doors and windows, but for the dark openings at the blue one's east end, and the brown one's south side.
import { Frame } from '../parts.js';
import { built, of } from '../kit/basics.js';
import { telegraphPole } from '../kit/fittings.js';
import { boardedBarn } from '../kit/walls.js';
import { halfDoor, lightPane } from '../kit/windows.js';

const BROWNS = [0x87726a, 0x937d74, 0x7b665e, 0x9d877d, 0x836e65], FELT = of('render', 0x737d6c), DARK_BROWN = of('boards', 0x6f5748);
function brown(m) {
  const f = new Frame(-1158.1, -5358.9, 3.6, 1.6); // u along its south side
  boardedBarn(m, f, { u0: 0.15, u1: 3.65, ridge: [-0.5, 8.6], front: { o: 0, eave: [0.12, 8.55] }, back: { o: -2.6, eave: [-2.74, 8.38] }, foot: 5.9, cover: { sheet: FELT, waves: { pitch: 1.3, deep: 0.006, vary: 0.05 } }, tones: BROWNS, look: of('boards', 0x84736b), wide: 0.15, verge: DARK_BROWN, cap: FELT, over: 0.1, seed: 5, walls: {
    front: { holes: [{ ...halfDoor(0.5, 1.3, 6.5, 8.4, DARK_BROWN), leaf: 'boards' }, lightPane(2.1, 3.1, 7.3, 8.05, DARK_BROWN, { frame: 0.06, deep: 0.05 })] } } });
}

const BLUES = [0xa3adb5, 0x96a1aa, 0xafb8be, 0x8b96a0, 0xb9bfc2], SHEET = of('sheet', 0xa9b9ca), POST = of('boards', 0xb4bbbf), NET = of('boards', 0x7fa48c), NETTING = of('render', 0x86ab92);
function blue(m) {
  const f = new Frame(-1166.2, -5356.3, 4.8, 1.9), L = 5.15, near = m.level > 2; // u along its south side
  boardedBarn(m, f, { u0: 0.45, u1: L, ridge: [-1.55, 8.16], front: { o: 0, eave: [0.17, 7.78] }, back: { o: -3.1, eave: [-3.27, 7.74] }, foot: 5.4, cover: { sheet: SHEET, waves: { vary: 0.12 } }, tones: BLUES, look: of('boards', 0xa0aab2), wide: 0.17, verge: POST, over: 0.14, seed: 11, walls: {
    front: { holes: [lightPane(0.95, 1.5, 6.95, 7.45, POST, { frame: 0.06, deep: 0.05 })] },
    right: { holes: [{ ...lightPane(-2.7, -1.75, 6.35, 7.6, POST, { frame: 0.07, deep: 0.12 }), style: 'one' }, { ...lightPane(-1.45, -0.5, 6.35, 7.6, POST, { frame: 0.07, deep: 0.12 }), style: 'one' }] } } });
  if (m.level > 1) m.box(f, 3.9, 5.0, 0.03, 0.5, 5.5, 6.75, of('render', 0xdadcd9), { back: true });
  // the netted frame before its west end: green laths with the net on them, from afar one pale green shape
  const g = new Frame(-1167.6, -5352.4, 4, 0.1), W = 3.9, D = -2.5, y0 = 5.4, y1 = 7.6;
  if (!near) { m.box(g, 0, W, D, 0, y0, y1, NETTING, { back: true }); return; }
  const post = (u, o) => m.box(g, u - 0.03, u + 0.03, o - 0.03, o + 0.03, y0, y1, NET, { back: true }), net = (a, b, n) => { for (let i = 1; i < n; i++) { const t = i / n; m.mesh.bar(g.at(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, y0), g.at(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, y1), 0.012, NETTING, 3); } for (let y = y0 + 0.5; y < y1; y += 0.14) m.mesh.bar(g.at(...a, y), g.at(...b, y), 0.012, NETTING, 3); };
  const C = [[0, 0], [W, 0], [W, D], [0, D]]; C.forEach((a, i) => { const b = C[(i + 1) % 4]; net(a, b, 28); m.mesh.bar(g.at(...a, y1), g.at(...b, y1), 0.035, NET, 6); });
  for (let i = 0; i <= 4; i++) { const u = (i * W) / 4; post(u, 0); post(u, D); m.mesh.bar(g.at(u, 0, y1), g.at(u, D, y1), 0.03, NET, 6); } for (let i = 1; i < 28; i++) m.mesh.bar(g.at((i * W) / 28, 0, y1), g.at((i * W) / 28, D, y1), 0.012, NETTING, 3);
}

// The pale pole that carries the wires past them stands by the lane (P95 and P91 agree on its place).
const pole = (m) => telegraphPole(m, [-1165.3, -5372.1], 7.7, 18.8, { look: of('boards', 0xb9a98a), r: 0.13 });

export const NEW_GRIMSBY_SHEDS = { 232619257: built(brown), 232619258: built(blue, pole) };
