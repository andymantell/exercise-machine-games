// The vineyard above the barns, Higher Town, St Martin's, as P836 has it in the spring of 2013: seven rows running down the slope between its hedges, seen from beside the head of the first. Posts and stems of the first two rows stand where the photograph has them; further down and west their spacing goes on as it began.
// Judged: how many rows there are beyond the third, and where each begins (taken from the hedge's line in the laser survey), and that they all end 4 m short of the hedge at the foot of the field. Left out: the black sheets of weed mat round two of the stems, a dock leaf and a few poppies.
// V runs down the first row from its top post, o out to the west; heights are metres over mean sea, from the survey.
import { chance } from '../kit.js';
import { Frame } from '../parts.js';
import { built, landTable, of } from '../kit/basics.js';
import { vineRow } from '../kit/planting.js';
import { sward } from '../thicket.js';

const V = new Frame(3278.14, -5534.4, 0.2236, 0.9747), END = 46, HAY = [0xb09a6c, 0xa08a5e, 0xc0ab7c, 0x8c7850].map((c) => of('render', c)), LONG = [0x5f8030, 0x6f9038, 0x527028, 0x7f9a44].map((c) => of('render', c));
const LAND = landTable([-6, 0, 6, 12, 18, 24, 30, 36, 42, 48, 54], [-6, -3, 0, 3, 6, 9, 12], [[16.07, 15.01, 14.15, 13.3, 12.31, 11.25, 10.32, 9.32, 8.56, 7.92, 6.96], [15.86, 14.94, 14.14, 13.16, 12.19, 11.14, 10.25, 9.3, 8.67, 8.05, 6.9], [15.87, 14.79, 13.93, 12.99, 11.98, 11.17, 10.23, 9.28, 8.51, 7.9, 6.96], [15.76, 14.79, 13.84, 13.03, 12.03, 11.07, 10.13, 9.21, 8.39, 7.87, 7.11], [15.87, 15.16, 13.9, 12.9, 11.91, 10.96, 10.03, 9.08, 8.39, 7.84, 7.05], [15.87, 14.99, 13.72, 12.82, 11.81, 10.95, 10.22, 9.23, 8.23, 7.65, 6.99], [15.67, 14.59, 13.45, 12.83, 11.81, 11.0, 10.08, 8.78, 7.81, 7.28, 6.84]]);
// each row: how far west of the first, where its posts stand, and the stems read from the photograph
const ROWS = [[0, [0, 8.4, 17.8, 27.9, 37, END], [1.8, 3.1, 4.85, 6.7, 9.2, 11]], [1.5, [0, 9.5, 18.6, 28, 37, END], [5.1, 8.7, 10.5, 12.4]], [3.0, [0.75, 9.9, 19, 28.3, 37.2, END], [3.2, 5.4, 7.8]], [4.5, [8.4, 18, 27.6, 37.4, END], []], [6.0, [12.7, 21, 29.5, 38, END], []], [7.5, [18, 27, 36.5, END], []], [9.0, [26, 36, END], []]];

function rows(m) {
  ROWS.forEach(([o, posts, seen], i) => { const vines = [...seen]; let u = seen.length ? seen.at(-1) + 1.7 : posts[0] + 1.4; while (u < END - 1) { vines.push(u); u += 1.55 + 0.35 * chance(i * 17 + u * 3.3); } vineRow(m, V, { o, posts, vines, floor: LAND, seed: i + 1 }); });
  // uncut grass along both sides of the bare earth, near the head of the field
  if (m.level > 2) for (const o of [0, 1.5, 3]) for (const s of [-1, 1]) sward(m, V, { ring: [[-1.2, o + s * 0.34], [16, o + s * 0.34], [16, o + s * 0.6], [-1.2, o + s * 0.66]], floor: LAND, fine: true, many: 190, high: [0.07, 0.24], looks: LONG, wide: 0.004, thin: 0.5, seed: 7 + o * 4 + s });
  if (m.level > 2) for (const o of [0, 1.5, 3]) sward(m, V, { ring: [[-0.6, o - 0.34], [18, o - 0.3], [18, o + 0.3], [-0.6, o + 0.34]], floor: LAND, fine: true, many: 230, high: [0.03, 0.11], looks: HAY, wide: 0.005, thin: 0.4, seed: 31 + o * 4 }); // dry grass where the earth is sprayed bare
}

export const VINEYARD = [3283, -5512];
export const vineyard = built(rows);
