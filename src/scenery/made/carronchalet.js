// Carron Farm's chalet, Higher Town (P1435, its west end and the side by the door): one storey of dark red shiplap on concrete blocks, under a low roof of felt. Its end walls run
// out past the sides as fins that widen from nothing at the foot to 40 cm under the eaves. The roof's height, fall and size are the laser survey's; the rest is read off the photograph.
// The east end has the window and the white door that show from Par Beach (docs/scenery.md, "What the 360s show"); its fittings, and the whole south side, are judged.
// The same make stands elsewhere on St Martin's, so the house itself is in the kit (kit/chalet.js), drawn there as this one is unless told otherwise.
import { plant } from '../garden.js';
import { chalet } from '../kit/chalet.js';
import gardens from './gardens.gen.js';

export const CARRON_CHALET = { 233939245: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); chalet(m); if (gardens.carronchalet) plant(m.mesh, gardens.carronchalet, level); } };
