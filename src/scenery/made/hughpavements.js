// The pavements of Hugh Street, Hugh Town, from Mumford's corner to the post office and the cafe: grey concrete behind granite kerbs, a yellow line, and the broken white lines at the mouth of the street. Kerbs near the corner from P1134, further on by P118, P189 and the houses' fronts.
// u runs along the granite terrace from the corner, o out from it over the road; each place has the height of the pavement there, a hand over the road the game has.
import { kerbedPavement, roadLine } from '../kit/ground.js';
import { of } from '../kit/basics.js';

const KERB = [[-5, -6.25, 3.46], [-5.94, -3.18, 3.39], [-6.3, -1.62, 3.35], [-6.26, -0.57, 3.32], [-5.8, 0.71, 3.29], [-4.4, 1.39, 3.27], [-0.87, 1.55, 3.24], [6.4, 1.47, 3.23], [14, 1.35, 3.18], [24, 1.3, 3.25], [34, 1.3, 3.3], [44, 1.3, 3.41], [54, 1.3, 3.47], [64, 1.4, 3.59], [72, 1.5, 3.65], [76.5, 1.2, 3.6], [78.5, 0, 3.58], [79, -3, 3.65]], WALL = [[-4, -7, 3.52], [-4, -3.2, 3.43], [-3.9, -2, 3.39], [-3.5, -1, 3.35], [-3, -0.5, 3.34], [-2, 0, 3.32], [-0.87, 0, 3.32], [6.4, 0, 3.31], [14, 0, 3.25], [24, 0, 3.33], [34, 0, 3.37], [44, 0, 3.48], [54, 0, 3.53], [64, 0, 3.6], [72, 0, 3.67], [75, -0.5, 3.66], [76, -1.3, 3.66], [76.2, -3, 3.69]];
const FAR_KERB = [[-11.8, 10, 3.53], [-11.5, 8.2, 3.44], [-10.5, 7.3, 3.36], [-2, 7.2, 3.28], [8, 7.15, 3.19], [15, 7.2, 3.18], [22, 7.2, 3.21], [28, 6.7, 3.27], [34, 5.9, 3.31], [44, 5.7, 3.42], [54, 5.5, 3.53], [58, 5.2, 3.58], [66, 5.2, 3.62], [74, 5.3, 3.62], [80, 5.7, 3.57], [85.7, 6.07, 3.51]], FAR_WALL = [[-9.9, 10, 3.54], [-9.9, 9, 3.47], [-9.9, 8.4, 3.44], [-2, 8.3, 3.35], [8, 8.2, 3.27], [15, 8.7, 3.27], [22, 8.6, 3.29], [28, 8.1, 3.34], [34, 6.9, 3.35], [44, 6.7, 3.48], [54, 6.5, 3.6], [58, 6.2, 3.65], [66, 6.3, 3.68], [74, 6.4, 3.7], [80, 7.1, 3.66], [85, 7.61, 3.57]];
const LOOK = of('concrete', 0x8a867f);

// The terrace's side between two of its places, T its frame; the other side the same.
export const nearPavement = (m, T, i, j) => kerbedPavement(m, T, WALL.slice(i, j + 1), KERB.slice(i, j + 1), { look: LOOK, line: 0.22 });
export const farPavement = (m, T, i, j, line = 0) => kerbedPavement(m, T, FAR_WALL.slice(i, j + 1), FAR_KERB.slice(i, j + 1), { look: LOOK, line });
// The line down the middle of Church Street and the double broken line where Hugh Street gives way to it (P1134), set out by P114, which looks straight down on them; its third pair would lie on Mumford's kerb.
export function giveWay(m, T) {
  if (m.level < 2) return; const dash = (a, b, wide) => roadLine(m, [a, b].map(([u, o]) => { const [x, , z] = T.at(u, o, 0); return [x, z, 3.2 + Math.max(0, -u - 7.5) * 0.032]; }), { wide });
  for (let i = 0; i < 3; i++) dash([-9.63 + i * 0.98, 0.33 + i * 0.3], [-9.18 + i * 0.98, 0.46 + i * 0.3], 0.1);
  for (const o of [0, 0.42]) for (let i = 0; i < 2; i++) dash([-6.6 + i * 0.98, 0.79 + o + i * 0.3], [-6.14 + i * 0.98, 0.93 + o + i * 0.3], 0.16);
  dash([-6.67, 0.95], [-7.0, -2.53], 0.08);
}
