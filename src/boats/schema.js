// What a boat in the catalogue looks like, and the checks every entry must pass (test/boats.test.js runs them).
// docs/conventions.md "Boats" explains each field. Plain data, no three.js, so tests and tools can read it.
//
// {
//   id: 'dolphin', name: 'Dolphin', kind: 'gig' | 'ferry' | 'pleasure' | 'ship' | 'work', // work: lies at her mooring whatever year the race is, and follows none
//   built: 1969 | null, builder: string | null, island: string | null,
//   service: [{ from: 1969, to: null, island?, role? }],      // to: null = still in service
//   dims: { length, beam, draught },                          // metres; draught is what the model floats at
//   mass: kg | undefined,                                     // all up, as raced or in normal use
//   model: { url: 'models/gigs/dolphin.glb' } | { build: async () => THREE.Object3D } | null, // null = placeholder
//                                                             // fine beside url: the same boat in full, for strong machines close to (tools/close)
//   seats: { seats, helm } | undefined,                       // where people sit, when not in ferries/seats.js; a livery may have its own
//   liveries: [{ from, to, name?, colours: { materialName: '#rrggbb' }, url? }], // url: a whole other model
//   sources: ['https://…' or a book and page],
//   estimated: ['dims.draught', 'liveries', …],               // what is a judgement, not from a source
//   notes?: string,
// }
export const KINDS = ['gig', 'ferry', 'pleasure', 'ship', 'work'];

const span = (s) => s && (s.from === null || Number.isFinite(s.from)) && (s.to === null || Number.isFinite(s.to)) && !(s.from !== null && s.to !== null && s.to < s.from);

// Problems with an entry, as text; none when it is sound.
export function boatProblems(b) {
  const bad = [];
  if (!/^[a-z0-9-]+$/.test(b.id ?? '')) bad.push('id must be lower case letters, digits and dashes');
  if (!b.name) bad.push('no name');
  if (!KINDS.includes(b.kind)) bad.push(`kind must be one of ${KINDS.join(', ')}`);
  for (const k of ['built', 'builder', 'island']) if (b[k] === undefined) bad.push(`${k} is missing (null if unknown)`);
  if (!Array.isArray(b.service) || !b.service.length || !b.service.every(span)) bad.push('service must be a list of { from, to } years (null if unknown or still going)');
  for (const k of ['length', 'beam', 'draught']) if (!(b.dims?.[k] > 0)) bad.push(`dims.${k} must be metres above 0`);
  if (b.model === undefined || (b.model && !b.model.url && !b.model.build)) bad.push('model must be { url }, { build } or null');
  if (!Array.isArray(b.liveries) || !b.liveries.every(span)) bad.push('liveries must be a list of { from, to, colours }');
  if (!Array.isArray(b.sources)) bad.push('sources must be a list');
  if (!Array.isArray(b.estimated)) bad.push('estimated must be a list (empty if all of it is sourced)');
  if (Array.isArray(b.sources) && !b.sources.length && !b.estimated?.length) bad.push('no sources, and nothing marked estimated');
  return bad;
}

// Was she afloat and working in this year? An unknown end (null) counts as open.
export const inService = (b, year) => b.service.some((s) => (s.from === null || s.from <= year) && (s.to === null || year <= s.to));

// The livery she wore in a year, else the nearest one before it, else the first.
export function liveryFor(b, year) {
  const l = b.liveries ?? []; // the lifeboat on a shout is put down with seats alone (../scenery/lifeboat.js)
  return l.find((x) => (x.from ?? -Infinity) <= year && year <= (x.to ?? Infinity))
    ?? l.filter((x) => (x.from ?? -Infinity) <= year).at(-1) ?? l[0] ?? null;
}
