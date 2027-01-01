// The sea marks of Scilly. Positions, colours and lights are from OpenStreetMap (ODbL), checked against sailing
// directions and photographs; docs/scilly-map.md, "Sea marks", says which shapes are measured, seen or guessed.
//
// e, n      British National Grid
// from      the first year it is drawn. `about: true` where that year is a guess
// light     [rhythm, colour, height above mean sea level in m, flash length in s]; litFrom: the year it was lit
// Lateral marks follow the European rule: coming in from sea, red to port and green to starboard.
export const BUOYS = [
  { id: 'round-rock', name: 'Round Rock', e: 82623, n: 7668, kind: 'north' },
  { id: 'gunner', name: 'Gunner', e: 82823, n: 8640, kind: 'south' },
  { id: 'steeple-rock', name: 'Steeple Rock', e: 84010, n: 11937, kind: 'west', light: ['Q(9) 15s', 'white'], from: 2002, about: true },
  { id: 'old-wreck', name: 'Old Wreck', e: 85675, n: 9621, kind: 'north', light: ['VQ', 'white'], litFrom: 2002 },
  { id: 'spencers-ledge', name: 'Spencers Ledge', e: 86568, n: 10558, kind: 'south', light: ['Q(6)+LFl 15s', 'white'], from: 2002, about: true },
  { id: 'spanish-ledge', name: 'Spanish Ledge', e: 90321, n: 8769, kind: 'east', light: ['Q(3) 10s', 'white'], litFrom: 2002 },
  { id: 'hats', name: 'Hats', e: 92582, n: 12851, kind: 'south', light: ['VQ(6)+LFl 10s', 'white'], litFrom: 2002 },
  { id: 'north-bartholomew', name: 'North Bartholomew', e: 88996, n: 9907, kind: 'can', light: ['Fl 5s', 'red'], litFrom: 2002 },
  { id: 'bacon-ledge', name: 'Bacon Ledge', e: 89975, n: 11191, kind: 'can', light: ['Fl(4) 5s', 'red'], from: 2002, about: true },
  { id: 'newman', name: 'Newman', e: 89927, n: 11050, kind: 'cone', light: ['Fl(2) 5s', 'green'], from: 2002, about: true },
  { id: 'wave-buoy', name: 'Wave buoy', e: 90372, n: 8029, kind: 'waverider', light: ['Fl(5) 20s', 'yellow'], from: 2014 },
];

export const BEACONS = [
  { id: 'crow-rock', name: 'Crow Rock', e: 90985, n: 13074.5, kind: 'crow', light: ['Fl(2) 10s', 'white', 7.7], litFrom: 2002 },
  { id: 'woolpack', name: 'Woolpack', e: 89735, n: 9681, kind: 'woolpack', light: ['Fl 5s', 'green', 4.9], litFrom: 2002 },
  { id: 'bartholomew', name: 'Bartholomew Ledges', e: 89106, n: 9655, kind: 'column', colour: 'red', top: 5.6, light: ['Q', 'red', 5.9], from: 2002, about: true },
  { id: 'hulman', name: 'Hulman', e: 88836, n: 13233, kind: 'pile', colour: 'green', topmark: 'cone', light: ['Fl 4s', 'green'], litFrom: 2002 },
  { id: 'little-rag-ledge', name: 'Little Rag Ledge', e: 88705, n: 13541, kind: 'pile', colour: 'red', topmark: 'can', light: ['Fl(2) 5s', 'red'], litFrom: 2002 },
  { id: 'higher-town', name: 'Higher Town beacon', e: 93077, n: 15143, ground: 2.6, kind: 'pile', colour: 'red', topmark: 'can', light: ['Fl 5s', 'red'], litFrom: 2002 },
  { id: 'bryher-east', name: 'Bryher beacon', e: 88301, n: 15264, kind: 'pile', colour: 'east', topmark: 'east', light: ['Q(3) 10s', 'white'], from: 2002, about: true },
  // Unlit poles, most of them ashore. Yellow diamonds commonly mark where a cable comes in; not checked here.
  // ground: the land's height at its foot, m. turn: which way its diamond faces, radians round from north and south.
  { id: 'pole-1', e: 89937, n: 13898, kind: 'pile', colour: 'black', ground: 2.6 },
  { id: 'pole-2', e: 88043.4, n: 14957, kind: 'pile', colour: 'yellow', post: 'timber', topmark: 'diamond', ground: 3.7, turn: 2.25 },
  { id: 'pole-3', e: 88230, n: 15230, kind: 'pile', colour: 'black', ground: 2.6 },
  { id: 'pole-4', e: 90054, n: 15034, kind: 'pile', colour: 'yellow', ground: 10.5 },
  { id: 'pole-5', e: 90036, n: 15195, kind: 'pile', colour: 'yellow', ground: 7.7 },
  { id: 'pole-6', e: 88680, n: 15324, kind: 'pile', colour: 'black', ground: 6.6 },
  { id: 'pole-7', e: 89388, n: 15494, kind: 'pile', colour: 'yellow', topmark: 'diamond', ground: 6.0 },
  { id: 'pole-8', e: 91304, n: 12886, kind: 'pile', colour: 'black' },
  { id: 'pole-9', e: 91654, n: 16013, kind: 'pile', colour: 'yellow', ground: 5.3 },
  { id: 'tins-walbert', name: 'Tins Walbert', e: 87342.5, n: 8781.5, kind: 'walbert', from: 2002 },
  { id: 'harbour-front', name: 'Front harbour mark', e: 90849, n: 10953, kind: 'triangle', light: ['Oc 10s', 'white', 11] },
  { id: 'harbour-rear', name: 'Rear harbour mark', e: 90948, n: 10932, kind: 'cross', light: ['Oc 10s', 'white', 28] },
];

// Lamps in towers the scenery builds (src/scenery/landmarks.js), and on the quay. r: how far the lamp is inside its glass.
export const LAMPS = [
  { id: 'bishop-rock', name: 'Bishop Rock', x: -9293.6, z: 3558.1, r: 2.3, light: ['Fl(2) 15s', 'white', 46.5], power: 3 },
  { id: 'round-island', name: 'Round Island', x: 183.4, z: -7718.6, r: 2.1, light: ['Fl 10s', 'white', 57.5, 0.4], power: 3 },
  { id: 'peninnis', name: 'Peninnis Head', x: 1106, z: 628.6, r: 1.3, light: ['Fl 20s', 'white', 38.5], from: 1911, power: 2 },
  { id: 'quay-head', name: "St Mary's Quay", x: 279, z: -970, r: 0.3, light: ['Fl 2s', 'white', 7.3] },
];
