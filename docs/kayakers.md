# Kayakers off the campsite beach

Four plastic kayaks live on the beach below St Martin's campsite, from 2003 on. On each visit two to four of them are out: they set off from the water's edge there, paddle side by side to one of the places below, and
come home to the same beach. The rest lie on the sand above the tide with a paddle across them. Who is out, and in which boat, changes from trip to trip,
but only among set groups: the orange boat's paddler with any of the others, or the yellow and the white boat as a pair. With four boats, two groups (four or five people who would need a fifth) are left out. `src/scenery/kayakers.js` has the trips and the route, `src/scenery/paddler.js`
the people and their stroke, `tools/close/kayaks.py` the boats. The photographs they are read from are private and are not in the repository; the people are generic on purpose.

| Boat | Length, beam | Which one, and how sure |
|---|---|---|
| `kayak-tekno`, orange | 2.06 m, 0.62 m ([Playak](https://playak.com/buyers-guide/boats-boards/riot-tekno)) | Riot Tekno, a playboat of 2002. Outline measured off the maker's pictures from above and the side |
| `kayak-charleston`, yellow | 4.55 m, 0.63 m (Dagger's catalogue) | Dagger Charleston: the lettering, sticker, lacing, two hatches and the skeg's cord with its knobs and cleat all match. The 15 is assumed; the 14 is 4.26 m |
| `kayak-freedom`, white | 4.00 m, 0.78 m (catalogue) | Perception Freedom, one sits on top of it. No hatch in the foredeck, as photographed, only the oval pressed for one |
| `kayak-dancer`, blue | 3.53 m, 0.61 m (catalogue) | Perception Dancer. Outline measured off a photograph from above and one from the side |

**Judged:** the hulls' shape between those outlines, the seats, the colours of the plastic, the weight of a paddler (78 kg, from which each boat's depth in the water is worked out), the clothes, the stroke (about 25 to 30 turns
of the paddle a minute, 1.3 m/s), which side of a ledge they go, how long they stop, and that nobody sets off in the dark or in more wind than each place allows (7 to 11 m/s).

**The tide.** The bay is shallow and much of it dries. The way is found afresh for each trip over water at least 0.3 m deep (`route`), from the edge as it is then, and again when the tide drops while they are out. Below about 0.8 m under mean sea level
there is no way out, and all four boats are on the sand.

**Where they go** (`PLACES` in `kayakers.js`). Mostly they paddle in among the islands and round them, and rest afloat for two or three minutes on the way. The usual trips: among the Eastern Isles, round Great Ganilly and Nornour or
round the Arthurs and between the Ganinicks; past Tean's west side into St Helen's Pool; and the ledges between St Martin's and St Mary's, all in turn or one alone (Parks, Moths, Pigs, Wra, Higher, and Guther's Island; places and names from
OpenStreetMap). Less often they land: on Tean, on Great Ganilly or Little Arthur. Now and then, about one trip in eight, they go to Bar Point on St Mary's or Rushy Porth on Tresco. The routes and the landing beaches are judged, not known: over water deep enough,
and sand that is not steep. The trips run in real time, so a turn round the Eastern Isles, 8 km, takes about an hour and three quarters.

At a beach the boats lie on the sand for ten minutes or so with nobody by them, in the order of a photograph of them on Tean (its spot there lined up to within about 30 m), or further up when the tide is in (`hauled`). They keep out of the moorings in Tean Sound and off Higher Town, and while there is a race they go nowhere that crosses its course.
Nobody is seen to climb in or out: if the camera is near, they rest afloat at the edge instead.

**The people.** Each is one body, `person-NAME.glb` for close to and `person-NAME-lite.glb` (about 11,000 triangles, 0.3 MB) from 14 m off and on phones. The full ones are 2.6 to 4.7 MB and are only fetched when the
camera comes near one. The bodies are blended from MakeHuman's CC0 shapes, picked to be ordinary and unlike one another, not from the photographs. The skin is painted for each (its own skin pictures have lashes, light and
shade in them, which made the faces look like masks), the eyes are balls with a cornea, the hair is some thousands of locks grown from the scalp, and the shirt is draped as cloth in Blender with the arms on the paddle.
Hats and sunglasses are worked out from each head: a hat's band goes round the forehead above the brows, and the brim stands out clear of the eyes. `paddler.js` moves the arms so that both hands stay on the shaft. A test holds
all that, and keeps the paddle off heads and hats through the whole stroke.

**Stated approximations:** the folds in a shirt are set, not moving; light under the skin is a red-tinted softening of the sun's edge (`src/scenery/people-look.js`); the bright sky in the eyes is painted by a formula; the light
thrown up by the water is a set lift; the hands' fingers do not move.

## Looking at them
`?kayaks=start`, `out`, `rest` (at the ledge), `landed` or `ashore` says what they are doing, `&kayakto=` where (a name from `PLACES`; `kayaks=tean` is landed on Tean), and `&kayakers=0` to `14` who is out (the order of `TRIPS`). For example `?go&kayaks=start&kayakers=4&tide=mid&fly=1978,2.4,-5930,-2.8,-0.1`.

## Making them again
    pip install bpy scipy
    curl -L -o /tmp/fonts/damion.ttf https://cdn.jsdelivr.net/fontsource/fonts/damion@latest/latin-400-normal.ttf   # for two of the names
    cd tools/close && python kayaks.py tekno look      # quick pictures in /tmp/s
    for n in tekno charleston freedom dancer; do python kayaks.py $n; done; python kayaks.py fit   # fit writes src/scenery/kayaks-fit.js
    export LETTERS=0.006 LITE=9000 SMALL=2048 PAINTED=1 MOST=14000 OFF=0.002; N="kayak-tekno kayak-charleston kayak-freedom kayak-dancer"
    python pictures.py /tmp/close $N; node pack.mjs /tmp/close $N; node mid.mjs $N

The people (MPFB is a zip whose `data` folder is wanted, the system assets another; the eyebrows' pack goes in `packs/eyebrows01_cc0` two folders above `data`; all are linked in [assets.md](assets.md)). About a minute and a half each:

    python people.py M/data SYSTEM_ASSETS /tmp/people cap shades wetsuit whitehat greenhat && node people.mjs /tmp/people cap shades wetsuit whitehat greenhat   # from tools/close
