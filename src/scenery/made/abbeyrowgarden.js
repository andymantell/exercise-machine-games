// The gardens before Curlew, Plover and Snipe: terraces of flags, picket fences, lawns, hedges and what stands on them (P1231, P1278, P1292, P1307). Plants: tools/scenery/own/abbeyfarm.json. Judged: heights of the shrubs seen only from the air.
import { timber } from '../kit.js';
import { Frame } from '../parts.js';
import { barbecue, steamer, sunshade, teakTable as board, tiedParasol as parasol } from '../kit/furniture.js';
import { dryWall as drystone, pickets } from '../kit/yardwalls.js';
import { flags } from '../kit/ground.js';
import { growBig as plants, hedgeAlong as hedge, set } from '../kit/planting.js';
import { of } from '../kit/basics.js';
// Moved to the kit on 2027-01-01; still to be had here for work begun before that. Take them from the kit.
export { pickets } from '../kit/yardwalls.js';
export { barbecue } from '../kit/furniture.js';

const R = new Frame(-1023.983, -4850.576, 0.4861, -0.8739), N = new Frame(-1008.218, -4864.321, 0.4668, -0.8843), Y = 3.5, HALF = Math.PI;
const GREY = [0xa39a8c, 0x978e80, 0xaea597, 0x8b8276], PALE = GREY, GOLDEN = [0x7a8432, 0x66722a, 0x8f963c, 0x525e22];
export function aroundCurlew(m) {
  const f = R; plants(m, 'curlew'); if (m.level < 1) return; flags(m, f, [[2.2, 0], [13.0, 0], [13.0, 4.7], [6.1, 4.7], [5.0, 3.0], [2.2, 2.9]], Y, 31); flags(m, f, [[11.75, 4.7], [12.75, 4.7], [12.9, 18.4], [11.95, 18.6]], Y - 0.03, 33);
  pickets(m, f, [[1.3, 3.05], [4.6, 3.05]], Y); pickets(m, f, [[4.6, 3.05], [4.65, 11.2], [4.95, 14.4], [5.35, 16.5], [6.3, 18.1], [8.4, 19.0], [11.85, 17.7]], Y - 0.12); drystone(m, f, [[6.05, 4.9, 3.2, 3.68], [6.1, 10, 3.2, 3.66], [6.4, 15.2, 3.1, 3.62], [8.0, 16.7, 3.1, 3.62], [11.6, 17.0, 3.1, 3.6]], -1, 41, 0.34);
  if (m.level < 2) return; board(m, f, 8.9, 1.7, 1.9, 0.95, Y); parasol(m, f, 8.9, 1.7, Y, 5.95); m.box(f, 5.15, 5.75, 2.4, 3.7, Y, Y + 0.55, of('render', 0x7f8d98)); steamer(m, f, 7.7, 5.9, Y, 0.05); steamer(m, f, 8.7, 5.95, Y, 0.0);
  set(m, f, [...[-0.45, 0.5].flatMap((d) => [['seat', 8.9 + d, 0.85, Y + 0.05, 0.58, 0.05], ['seat', 8.9 + d, 2.6, Y + 0.05, 0.58, HALF]]), ['seat', 7.5, 1.7, Y + 0.05, 0.58, -HALF / 2], ['seat', 10.3, 1.7, Y + 0.05, 0.58, HALF / 2]]); barbecue(m, f, 13.35, 0.8, Y);
}
export function aroundPlover(m) {
  const f = R; plants(m, 'plover'); hedge(m, f, [[19.55, 4.2], [19.55, 11.3]], 3.35, { high: 1.5, wide: 1.25, tint: GOLDEN, coat: 2.2 }); if (m.level < 1) return; flags(m, f, [[15.1, 0], [19.0, 0], [19.0, 3.7], [15.1, 3.7]], Y, 35);
  pickets(m, f, [[14.5, 8.4], [14.55, 16.4]], Y - 0.15); pickets(m, f, [[12.95, 15.6], [13.0, 17.3], [14.6, 16.5], [19.35, 14.3], [19.3, 11.6]], Y - 0.2);
  sunshade(m, f, 17.2, 1.75, Y, { top: 2.35, r: 1.35 }); if (m.level < 2) return; board(m, f, 17.2, 1.75, 1.5, 0.9, Y); set(m, f, [['seat', 16.8, 0.95, Y + 0.05, 0.58], ['seat', 17.6, 0.95, Y + 0.05, 0.58], ['seat', 16.8, 2.6, Y + 0.05, 0.58, HALF], ['seat', 17.6, 2.6, Y + 0.05, 0.58, HALF], ['seat', 15.95, 1.7, Y + 0.05, 0.58, -HALF / 2]]); barbecue(m, f, 18.6, 0.6, Y);
  steamer(m, f, 16.3, 8.6, Y - 0.12, 0.05); steamer(m, f, 17.5, 8.7, Y - 0.12, -0.03);
  { const g = f, u = 16.95, o = 9.7, y = Y - 0.12, W = timber(g, 0xa3988a, 'u'); m.mesh.lathe({ x: g.at(u, o, 0)[0], z: g.at(u, o, 0)[2], sides: m.level > 2 ? 18 : 8, rings: [[0.01, y + 0.5], [0.3, y + 0.5], [0.3, y + 0.53], [0.01, y + 0.53]], ...of('boards', 0xa3988a) }); for (const [a, b] of [[-1, 1], [1, -1]]) for (const k of [-0.13, 0.13]) m.mesh.bar(g.at(u + a * 0.24, o + k, y), g.at(u + b * 0.22, o + k, y + 0.5), 0.018, W, 4); }
}
export function aroundSnipe(m) {
  const f = R, g = N; plants(m, 'snipe'); hedge(m, f, [[22.6, 12.4], [26.5, 10.7], [31.4, 8.4]], 3.2, { high: 1.45, wide: 1.7, tint: GOLDEN, coat: 2.4 }); if (m.level < 1) return; flags(m, g, [[0.9, 0], [5.15, 0], [5.15, 2.6], [3.0, 4.4], [2.6, 7.4], [1.75, 7.4], [1.5, 4.2], [0.9, 3.2]], 3.02, 37);
  // rails of pale boards before the store
  { const A = g.at(8.3, -5.4, 0), r = new Frame(A[0], A[2], ...g.t), y = 4.2; for (let i = 0; i < 4; i++) m.box(r, 0, 4.2, 0, 0.03, y + 0.2 + i * 0.24, y + 0.33 + i * 0.24, m.level > 1 ? timber(r, PALE[i % 3], 'u', i) : of('boards', PALE[0]), { back: true, under: true }); for (const u of [0.05, 1.1, 2.15, 3.2, 4.15]) m.box(r, u - 0.05, u + 0.05, -0.1, 0, y - 0.5, y + 1.1, of('boards', PALE[3]), { back: true }); }
  if (m.level < 2) return; board(m, g, 2.4, 2.5, 1.2, 0.9, 3.02); parasol(m, g, 3.1, 2.3, 3.02, 5.5); set(m, g, [['seat', 2.4, 3.4, 3.07, 0.58, HALF], ['seat', 3.6, 2.6, 3.07, 0.9, HALF / 2 + 0.2], ['seat', 1.5, 2.5, 3.07, 0.58, -HALF / 2]]); barbecue(m, g, 4.75, 0.5, 3.02);
}
