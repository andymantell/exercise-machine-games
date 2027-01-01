# Boats that come and go

Visiting yachts leave their moorings, sail away, and others come in. A fishing boat hauls a string of pots, shoots it again and goes home (Andy, 2027-01-01: things "to make it feel alive. Short of
actually adding people", so nobody is to be seen aboard any of them). How the moored boats swing is in [harbours.md](harbours.md), "How they swing".

`src/boats/comings/`: `index.js` decides who goes, `plan.js` works out where and when, `grid.js` finds a way through water, `fleet.js` draws them, `sails.js` has the sails. `ways.gen.js` has the ways at sea.

## What is known

| What | From |
|---|---|
| St Mary's has 28 yellow visitors' buoys for boats up to 12 m and 6 green ones up to 18 m; no anchoring in the harbour | [the harbour](https://stmarys-harbour.co.uk/leisure/) |
| 3 knots at most in St Mary's Pool; New Grimsby is entered from the north at any tide, from the south near high water only; its stream runs up to 2 knots at springs | [Visit My Harbour](https://www.visitmyharbour.com/harbours/channel-west/new-grimsby-sound/expanded.asp) |
| Tresco's visitors' moorings take boats up to 13.7 m | [Tresco](https://www.tresco.co.uk/arriving/moorings) |
| Scilly's fishing boats are all under 11 m, many of them small open boats with few pots, and fish mostly from March to November | [Isles of Scilly IFCA](https://www.scillyifca.gov.uk/isles-of-scilly-fishery) |
| Where the buoys are, and the seabed under every way | `harbours.md`, `scilly-map.md` |

## What is judged

- **How many and how often.** Eleven of the yellow buoys have visitors' yachts, and about seven of those are in to begin with. One goes or comes every 70 to 170 s, with five under way at once at most. A real harbour is slower; this is so that there is something to see. Five yachts at New Grimsby do the same.
- **When.** Not in the dark, nor in 14 m/s of wind or more, nor where the tide leaves too little water. All the year round, as the moored boats are.
- **How they go.** They drop back from the buoy, turn, and motor out between the boats; sails go up outside the harbour and come down before one is entered. With the wind within 44° of the bow, or under 2.6 m/s, they motor. Sailing speed is by the length of the waterline and general practice, and so are the set of the sails, the reef over about 9.5 m/s and the heel. The stream does not set them off their line.
- **The yachts.** The two typical models of `tools/close/moorings.py` with no mooring gear (`way-sloop`, `way-ketch`), and sails made here. No real boat.
- **The fishing boat** is Gallos, SC177, as modelled from photographs ([ferries.md](ferries.md)). Her rope runs over the block on her starboard davit that the photographs show. All else she does is made up: that she works pots (the photographs also show a net drum), the four places she has them, eight to a string 18 m apart, 24 s to bring one up and 17 s to empty and bait it, and that they go back over her quarter. We found no source for how Scilly boats work, nor which buoys they use. Her mooring in the Pool is a guess, in a spot she can get out of.

Not done: the yachts' ensigns do not move in the wind as other flags do, as they are part of the typical models; no boat anchors, none goes to Tean, Porth Conger or Higher Town, the local launches still go out only to follow a race, and nobody fishes with nets or lines.

## Rules they keep

- No way passes within 190 m of a race's course while it is raced, and then no yacht moves in or out of a harbour.
- They give way to gigs, launches and ships ahead of them, by slowing. Lyonesse Lady and Star of Life wait for them.
- Every way out and in is tried against the boats as they lie at that moment, bow, middle and quarter. If there is none she stays, or goes away again.
- A yacht vanishes only when she is 2.6 km from the harbour's mouth and outside the picture, or 5 km off, and appears likewise.

## For other parts

`ctx.underWay.boats`: `{ id, name, kind: 'yacht' | 'fishing', position, heading, speed, length, doing }`, where `doing` is `leaving`, `sailing`, `motoring` or `mooring`, and for the fishing boat also `steaming`, `hauling` or `shooting`. Their hulls are in `ctx.traffic().launches` too. An engine that runs is told to `ctx.sound?.engine(id, 'launch' | 'fishing', x, y, z, effort)` every frame.

Another fishing boat is two changes: `FISHER` in `src/scenery/harbour.js`, who must have a home in `moorings.js`, and `FISHING` in `fleet.js`, where her hauler stands and her pots go.

## Looking and making

- `?comings=off`; or to begin with `leave`, `arrive`, `sail`, `haul` or `shoot`, and `&comingsat=` so many seconds along. `window.__game.comings`.
- `node tools/comings/ways.mjs` writes `ways.gen.js` and `src/scenery/made/guests.gen.js`, after any change to the seabed, a quay, a course or the moored boats' places.
- `python3 tools/close/moorings.py way-sloop` (or `way-ketch`), then as for the moored boats.
- `node --test test/comings.test.js`.
