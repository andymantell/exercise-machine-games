// The long boarded building above the Sea Garden, Tresco: dark lapped boards under green-grey wavy sheets in two lengths, the southern one wider and higher, with glazed doors and two tall pale blue windows to the west.
// Read from P1018, its camera solved with the laser survey (photo-tools/house); P1558 and P286 show a strip of the east side beyond the row before it: the same boards under a pale turquoise edge.
// W: u along the west front from its north end, o out to the west. Metres over mean sea. Plants, path and trees: tools/scenery/own/seagardenbarn.json.
// Judged, not seen: both gables and most of the east side, drawn as plain boards without openings, and what the building is for. The wall behind the tall shrubs (u 2 to 17) is plain too: they hide it. Left out: a gull on the roof.
import { plant } from '../garden.js';
import { chance, gutter } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, landTable, of } from '../kit/basics.js';
import { herringboneRing } from '../kit/ground.js';
import { rolledRidge, sheetVerge, slateLichen } from '../kit/roofs.js';
import { boardedBarn } from '../kit/walls.js';
import OWN from './own.gen.js';

export const SEA_GARDEN_BARN_FRAME = [-734.98, -5912.71, -0.1385, 0.9904];
const FOOT = 9.5, R = -4.46, JOIN = 13.35, END = 30.85, NORTH = -0.73, LOW = 15.05, HIGH = 15.44;
const SHEET = of('sheet', 0x747d79), RIDGE = of('concrete', 0x434c4b), BROWN = [0x43362a, 0x3a2f26, 0x4c3c2d, 0x352b23, 0x55432f], BOARDS = of('boards', 0x41352a), TRIM = of('boards', 0x30302e), PALE = gloss(0x8f9896, 'grey'), TURQUOISE = gloss(0x9fc4c0, 'grey'), BLUE = gloss(0x85b9c6);
const ORANGE = of('concrete', 0xb98040), RUSTY = [0xa98a5c, 0x9c8461, 0xb58a50, 0x8f8a78];
const TWIG = of('concrete', 0xa49a8a);
// two lights side by side above and two below, in one pale blue frame
const pane = (u0, u1, split) => [[10.5, 11.42], [11.42, 12.74]].map(([y0, y1]) => ({ u0, u1, y0, y1, style: { split: [split], curtains: false }, make: 'casement', paint: BLUE, frame: 0.04, sill: false, deep: 0.05, ajar: false }));

function barn(m) {
  const f = new Frame(...SEA_GARDEN_BARN_FRAME), near = m.level > 2, fine = m.level > 1, waves = { pitch: 0.146, deep: 0.05, vary: 0.06, hollow: 0.5 }, more = { foot: FOOT, tones: BROWN, look: BOARDS, wide: 0.15, verge: TRIM, cap: null, fascia: { front: TRIM, back: TURQUOISE }, lapped: { shade: 0.62, out: 0.03 } };
  const parts = [[NORTH, JOIN, LOW, [0.28, 12.92], [-9.22, 12.9], 0.1, -9.0, [0.52], 3], [JOIN, END, HIGH, [0.95, 13.0], [-10.07, 12.9], 0.75, -9.85, [0.4, 0.6], 7]];
  for (const [a, b, top, west, east, front, back, lengths, seed] of parts) {
    const south = a === JOIN; boardedBarn(m, f, { ...more, u0: a + (south ? 0 : 0.14), u1: b - (south ? 0.14 : 0), over: south ? 0.14 : 0.14, ridge: [R, top], front: { o: front, eave: west }, back: { o: back, eave: east }, cover: { sheet: SHEET, waves, lengths }, seed, walls: south ? { front: { holes: [...pane(18.05, 19.55, 0.53), { u0: 21.5, u1: 22.9, y0: 10.5, y1: 12.74, style: { split: [0.5], curtains: false }, make: 'casement', paint: BLUE, frame: 0.1, sill: false, deep: 0.05, ajar: false }, ...pane(24.85, 26.4, 0.5)] } } : {} });
    const l = south ? a - 0.14 : a, r = south ? b : b - 0.15, fall = (top - west[1]) / (west[0] - R), back_ = (top - east[1]) / (R - east[0]);
    rolledRidge(m, f, l, r, R, top, fall, RIDGE, { pitch: waves.pitch, seed });
    for (const [u, way, from] of south ? [[l, -1, 1.1], [r, 1, 0.5]] : [[l, -1, 0.48]]) { sheetVerge(m, f, u, way, [R, top], west, { look: RIDGE, grown: ORANGE, from, seed }); sheetVerge(m, f, u, way, [R, top], east, { look: RIDGE, grown: ORANGE, from: from + 0.15, seed: seed + 1 }); }
    for (const [e, s] of [[west, 1], [east, 2]]) slateLichen(m, f, { u0: l + 0.2, u1: r - 0.2, top: [R, top], foot: e, many: south ? 9 : 4, size: [0.03, 0.1], tones: RUSTY, lift: 0.043, seed: seed + s });
    if (fine) m.box(f, l + 0.1, r - 0.1, west[0] - 0.015, west[0] + 0.012, west[1] - 0.07, west[1] - 0.035, PALE, { under: true }); // the thin pale strip under the west eave
    if (near) gutter(m, f, l + 0.1, r - 0.1, east[0], east[1] - 0.03, TURQUOISE, -1);
  }
  if (!fine) return;
  m.box(f, 21.42, 22.98, 0.72, 1.05, 10.3, 10.5, of('concrete', 0x9a9388)); m.box(f, 23.1, 23.42, 0.8, 0.825, 11.68, 11.9, gloss(0xe9e9e4)); // the doorstep, and the small white plate beside the doors
  if (near) for (const u of [22.13, 22.27]) { m.mesh.bar(f.at(u, 0.74, 11.42), f.at(u, 0.79, 11.42), 0.012, gloss(0x8f9496, 'grey'), 6); m.mesh.bar(f.at(u, 0.79, 11.42), f.at(u + Math.sign(u - 22.2) * 0.1, 0.79, 11.42), 0.01, gloss(0x8f9496, 'grey'), 6); }
}

// Its planting, the bare grey twigs that stand out of the tall shrubs before the lower half, and the brick path round its south end.
function garden(m) {
  const f = new Frame(...SEA_GARDEN_BARN_FRAME), near = m.level > 2, rows = OWN.gardens.seagardenbarn; plant(m.mesh, near ? rows : rows.filter((r) => r[4] > 1.1), near ? 3 : Math.min(m.level, 1)); if (!near) return;
  for (const [u, o, y, n] of [[9.0, 5.4, 17.7, 24], [11.3, 4.9, 15.7, 28], [4.3, 5.3, 15.4, 12], [7.3, 5.9, 18.0, 10]]) for (let i = 0; i < n; i++) { const q = (k) => chance(i * 3.17 + k * 7.91 + u) - 0.5, A = [u + q(1) * 1.9, o + q(2) * 1.6, y - 0.9 + q(9) * 0.5]; for (const k of [3, 11]) { const B = [A[0] + q(k) * 1.1, A[1] + q(k + 1) * 0.8, A[2] + 0.5 + q(k + 2) * 0.5], C = [B[0] + q(k + 3) * 0.7, B[1] + q(k + 4) * 0.6, B[2] + 0.25 + q(k + 5) * 0.4]; m.mesh.bar(f.at(...A), f.at(...B), 0.014, TWIG, 4); m.mesh.bar(f.at(...B), f.at(...C), 0.007, TWIG, 3); } }
  herringboneRing(m, f, [[31.05, -3.4], [32.35, -3.4], [33.0, 2.6], [33.2, 6.0], [31.6, 6.0], [31.15, 2.0]], landTable([30, 34], [-4, 0, 3, 7], [[10.52, 10.3], [10.5, 10.4], [10.56, 10.52], [10.92, 10.86]]), { tones: [0xa58a78, 0x98796a, 0xb09785, 0x8d7466, 0xa88f7c].map((h) => of('concrete', h)), bed: of('concrete', 0x82705f), seed: 5 });
}
export const SEA_GARDEN_BARN = { 232634077: built(barn, garden) };
