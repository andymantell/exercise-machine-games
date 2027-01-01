# Planes at St Mary's and the helicopter at Tresco

Skybus's Twin Otters come and go at St Mary's Airport by their timetable, an Islander stands there, and the Penzance helicopter comes and goes at Tresco Heliport (asked for by Andy on
2027-01-01). They follow the day, the hour and the wind that the sea's weather has (`sea.conditions`), in the rowing and in the explorer.

- **To watch one:** the explorer's menu, "A plane comes in" and "The Tresco helicopter": the eye goes along beside her. Fly more than 150 m away and she is left to go by herself.
- **Switches:** `?air=off` leaves them out; `?air=08:33` shows the airfields as at that time, whatever the time of day is. They are left out when `?islands=` is before 2020.
- **Code:** `src/air/`. `places.js` (where things are), `timetable.js`, `route.js` (how a path becomes a pose at each second), `flights.js` (each way in and out), `day.js` (a whole day) have no drawing in them
  and are what `test/aircraft.test.js` reads. `craft.js` draws one aircraft; `index.js` runs them all. `ground.gen.js` is the height of the ground they roll on: after a change to the land, `node tools/air/ground.mjs`.
- **Sound:** while an engine turns, `ctx.sound?.engine(id, kind, x, y, z, effort)` is called every frame, effort from 0 to 1.

## What comes from a source

| What | Source |
| --- | --- |
| Which aircraft: Twin Otters G-BIHO, G-CEWM, G-CBML, G-ISSG, G-NETS; Islanders G-SSKY, G-BUBN; S-76Cs G-PNZE, G-IOSH, G-SMRY | photographs and fleet lists, read on 2027-01-01 |
| Planes' times and places, summer (1 May to 31 October 2027) and February 2027; none on Sundays | the airline's public timetable, read on 2027-01-01 |
| The track over the ground to runways 09 and 14 | radar pictures of real flights in the airport's application to the Civil Aviation Authority (2018), laid over the islands by their coasts. The fit is good to about 20 m |
| The way in to 27 and 32 | the points of the airport's satellite approaches in its application of 2022. One of the radar pictures of 2018 comes straight in to 27 on the same line |
| A slope of 3.5 degrees; 1,500 feet before it on the straight ways in, about 1,100 on the circuits; 1,000 feet for flights leaving by sight, past St Martin's Head | the same papers |
| Runways' ends, taxiway A, the stands 1 to 6, the apron's outline; Tresco's grass strip and marked pad | OpenStreetMap |
| The dashes, the comb of short lines, where the green walkways begin, the bend of the yellow line | measured off a picture from a helicopter (Wikimedia Commons, "St. Mary's airport from the helicopter"), its camera solved on the terminal. The yellow line lies within a metre of the map's |
| Twin Otter on stand 3, Islander on stand 1 | Geograph 3425296 (April 2013) |
| The helicopter lands along the strip (08/26), into the wind, and is parked north of it; coming in from three miles at up to 1,500 feet; Monday to Saturday | the heliport's entry in the same papers, and the operator's pages |
| Sizes and shapes | Twin Otter: the maker's three-view drawing. Islander: the maker's drawing with dimensions. S-76C: her type certificate and a published 1:72 drawing. Colours and lettering: photographs, the lettering traced from G-BIHO side-on |

## What is judged or estimated

- **The helicopter's times.** They are not published where they could be read. Six visits a day from March to October and two in winter, spread over the heliport's opening hours, each 15 minutes long. How high she hovers,
  how fast she flies and her tracks away from the strip are estimated too. She really serves St Mary's as well, which is not shown.
- **The planes' way out.** Straight ahead to about 600 feet, then round towards St Martin's Head and Land's End. No track of one was found.
- **Runways.** The one most into the wind, with 14/32 preferred by 2 m/s. In the airport's figures for 2015, 14/32 had about 65 flights in a hundred.
- **Speeds** (140 knots on the way, 75 on the approach, 66 as she touches, 70 as she lifts), where she touches (170 m past the white bar), how hard she brakes, and where she turns round on the runway.
- **Which aeroplane flies which flight**, and that one goes home empty at 18:10: one more comes in than is down to go out. Which stand she takes after 3, and that she is turned to face the wind.
- **The Islander** stands all day and does not fly: the airline says all its passengers go by Twin Otter, and no times for her freight were found.
- **The circles** on the apron are 18 m across, as the map leaves room for; the photographs show them but not their size. How wide and long the green walkways are.
- **Winter** is February's timetable from November to April. In truth Newquay starts in March and Exeter runs from March to October.
- **The models:** the Twin Otter's rear body seen from above, her wings' rise, the undersides of all three; on the S-76 the stripes towards the tail, the back of her engine covers, the fine parts of the rotor's head, and where
  her registration is. G-CBML, G-ISSG and G-NETS wear G-CEWM's orange bands: no picture of their tails was clear enough.

Left out: passengers, baggage carts, steps and tugs; flaps, rudders and elevators that move; the helicopter's wheels swinging as they fold (they slide up into her); stands 5 and 6 and their circles; visiting light aircraft.

## Making the models again

Needs Python with `bpy`, and the repository's npm packages.

```
node tools/air/livery.mjs /tmp/air                      the painted sides, as pictures
VIEW=none BAKE=4096 python3 tools/air/twinotter.py /tmp/air     likewise islander.py, s76.py and spin.py (propellers and rotors); several minutes each
node tools/air/pack.mjs /tmp/air twinotter islander s76 s76gear s76rotor s76tail prop3 prop2
node tools/air/regs.mjs /tmp/air                        where the registrations go
python3 tools/air/letters.py                            the letters they are painted in
```

Each comes out twice in `public/models/air/`: `NAME-lite.glb` for phones and from afar, `NAME.glb` for a strong machine within 130 m.
