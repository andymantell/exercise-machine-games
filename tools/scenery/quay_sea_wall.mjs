// What quay_sea_wall.py paints on: every piece of concrete in the sea wall of St Mary's Quay, where it lies on the picture and how high it stands. Run by that file.
import { COAT, coatPieces } from '../../src/scenery/made/quayseawall.js';

const rows = (since) => coatPieces(since).filter((p) => !p.again).map(({ row, s, d, at, hex, sea, joints }) => ({ row, s, d, y: at.map((p) => p[1]), hex, sea, joints }));
console.log(JSON.stringify({ ...COAT, pieces: [...rows(false).filter((p) => p.row === 0 && p.s[0] < 23), ...rows(true)] }));
