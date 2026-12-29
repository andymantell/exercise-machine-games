// The scenes on the fly-around menu. To add one, put it in SCENES; the menu, the play button and the slider come by themselves.
//
// { id, name, about, open(world) }: open starts it and gives back its run:
//   long        s from start to end at the speed it plays
//   ready(u)    whether it can be shown at u, 0 at its start to 1 at its end; it waits there until it can. done: 0 to 1, how much is ready
//   show(u)     puts it so, every frame; returns what to say: { big, small }
//   close()     puts the world back, all but the sea: the menu's weather, tide and time come back by themselves (weather.js)
// world: { sea, ships(on) }, and whatever else a scene comes to need from main.js.
import { DATUM } from '../race/when.js';

// The lowest and highest the sea has stood at St Mary's by its tide gauge, which goes back to 1968 with a gap from about 1989 to 1994:
// readings of the British Oceanographic Data Centre, in metres from mean sea level. It read 4 cm higher on 3 February 2014, but the Centre
// marks that stretch as suspect. (docs/sea.md "The tide on the move")
export const LOWEST_EVER = { level: -3.31, when: '20 March 2007' }, HIGHEST_EVER = { level: 3.25, when: '30 March 2006' };
const half = (HIGHEST_EVER.level - LOWEST_EVER.level) / 2;
export const levelAt = (u) => LOWEST_EVER.level + half * (1 - Math.cos(Math.PI * u)); // slow at the turn of the tide, quickest half way
export function tideWords(level) {
  const cm = Math.round(level * 100), end = [LOWEST_EVER, HIGHEST_EVER].find((e) => Math.round(e.level * 100) === cm);
  return { big: cm === 0 ? 'Mean sea level' : `${Math.abs(cm / 100).toFixed(2)} m ${cm < 0 ? 'below' : 'above'} mean sea level`,
    small: end ? `The ${end === LOWEST_EVER ? 'lowest' : 'highest'} on record at St Mary's, ${end.when}` : `${(level + DATUM).toFixed(1)} m in the tide tables` };
}

const tide = {
  id: 'tide', name: 'Lowest to highest tide', about: 'The sea rises from the lowest it has been on record to the highest, in one minute. Fly anywhere while it does.',
  open({ sea, ships }) {
    const t = sea.tides({ low: LOWEST_EVER.level, high: HIGHEST_EVER.level });
    ships(false); // there would be no water under them for the first half
    return {
      long: 60, ready: (u) => t.ready(levelAt(u)), get done() { return t.done; },
      show(u) { const level = levelAt(u); t.set(level); return tideWords(level); },
      close() { ships(true); },
    };
  },
};

export const SCENES = [tide];
