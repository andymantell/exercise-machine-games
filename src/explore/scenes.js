// The scenes on the fly-around menu. To add one, put it in SCENES; the menu, the play button and the slider come by themselves.
//
// { id, name, about, open(world) }: open starts it and gives back its run:
//   long        s from start to end at the speed it plays
//   ready(u)    whether it can be shown at u, 0 at its start to 1 at its end; it waits there until it can. done: 0 to 1, how much is ready
//   show(u)     puts it so, every frame; returns what to say: { big, small }
//   close()     puts the world back, all but the sea: the menu's weather, tide and time come back by themselves (weather.js)
// dry: true where it leaves the sea alone, so that the sea need not be worked out again after it.
// world: { sea, ships(on), aircraft, fly }, and whatever else a scene comes to need from main.js.
import { DATUM } from '../sea/when.js';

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

// A flight, in and out again. The eye goes along with her, a little behind: it can look round and move about her, and once it has flown away from her it is left where it is.
const LEFT = 150; // m: that far away
const flight = ({ id, name, about, kind, back, words }) => ({
  id, name, about, dry: true,
  open({ aircraft, fly }) {
    const f = aircraft.show(kind); if (!f) return { long: 1, ready: () => true, done: 1, show: () => ({ big: 'No aircraft', small: 'They are left out of this view' }), close() {} };
    let was = null; const eye = fly.camera.position;
    return {
      long: f.long, ready: () => true, done: 1,
      show(u) {
        const t = u * f.long, p = f.pose(t); f.set(t);
        if (!was) { const [b, side, up] = back; eye.set(p.x - Math.sin(p.h) * b + Math.cos(p.h) * side, p.y + up, p.z - Math.cos(p.h) * b - Math.sin(p.h) * side); fly.yaw = Math.atan2(eye.x - p.x, eye.z - p.z); fly.pitch = -0.1; fly.turn(0, 0); }
        else {
          const x = eye.x - was.x, y = eye.y - was.y, z = eye.z - was.z, by = Math.atan2(Math.sin(p.h - was.h), Math.cos(p.h - was.h));
          if (Math.hypot(x, y, z) < LEFT) { const c = Math.cos(by), s = Math.sin(by); eye.set(p.x + x * c + z * s, p.y + y, p.z - x * s + z * c); fly.turn(by, 0); }
        }
        was = p; const stage = f.stage(t); return { big: words[stage](f), small: `${f.reg}, ${stage === 'in' || stage === 'down' ? `from ${f.from}` : stage === 'standing' ? `next to ${f.to}` : `to ${f.to}`}` };
      },
      close() { aircraft.show(null); },
    };
  },
});
const plane = flight({ id: 'plane', name: 'A plane comes in', about: 'Ride beside the Skybus from over the sea to her stand at St Mary’s, and out again. Which runway she uses goes by the wind.', kind: 'twinotter', back: [25, 9, 4],
  words: { in: (f) => `Coming in to runway ${f.runway}`, down: () => 'Down at St Mary’s', standing: () => 'On her stand', leaving: (f) => `Going out to runway ${f.runway}`, out: (f) => `Away to ${f.to}` } });
const helicopter = flight({ id: 'helicopter', name: 'The Tresco helicopter', about: 'Beside the helicopter as she comes in over the sea to Tresco’s heliport, lands, and leaves again.', kind: 'helicopter', back: [21, 8, 4],
  words: { in: () => 'Coming in to Tresco', down: () => 'Landing at Tresco', standing: () => 'Down at Tresco', leaving: () => 'Lifting off', out: () => 'Away to Penzance' } });

export const SCENES = [tide, plane, helicopter];
