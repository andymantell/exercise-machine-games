// The weathers to be picked, the live one among them: for the race menu and for flying round alike.
import { CONDITIONS, seaFrom, seaWord } from './conditions.js';

// The weather on Scilly now: null while it is being asked for, false if it could not be had.
let live = null;
export const setLive = (c) => { live = c ?? false; };
export const liveNow = () => live;
export const seaOf = (id) => (id === 'live' ? live || CONDITIONS.light : seaFrom(id) ?? CONDITIONS.light);
export const weathers = () => [{ id: 'live', name: 'Live now' }, ...Object.entries(CONDITIONS).map(([id, c]) => ({ id, name: c.name }))];
// The word for conditions in an address: a preset's id, or the weather itself.
export const seaId = (c) => Object.keys(CONDITIONS).find((k) => CONDITIONS[k].name === c.name) ?? seaWord(c);
