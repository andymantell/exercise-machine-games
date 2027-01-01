# Histories of buildings and places

Asked for by Andy on 2026-12-31. They are read while flying round: the story of the islands in numbered chapters and a list of places on the menu, a sign over each place within 500 m, and a page that says what is known.
They belong to the explorer, `explore.html`, and the rowing has none of them.

## Andy's rules

- "We need to be accurate, not embellish or hallucinate, and quote all our sources."
- "Don't say anything you can't attribute to an actual source."
- "History is wooly! We should present these discrepancies rather than trying to decide what's is 'right'." Give each version with its source and pick no winner.
- Link the places whose stories join.

And so: say it in our own words, with short quotations, and link to the source rather than copying its text or pictures. Leave out anything about people who may be living.
The game is public, so nothing private goes in either. Historic England, British Listed Buildings, TripAdvisor and the Cornwall parish clerks' site ask automated readers to keep out:
link to them if it helps, but do not read them by machine. Say who a source is itself quoting ("citing Easton 2020").

The Isles of Scilly Museum's site and the BBC ask the same.

May we use them? Facts belong to nobody, so a published source may be read and its facts told again. Its wording, the way it is arranged and its pictures are protected while it is in copyright,
and naming the source does not replace permission. Short quotations with the source named are allowed (https://www.gov.uk/guidance/exceptions-to-copyright). So: our own words, a few words quoted at most, no pictures.
Wikipedia's text may be reused under CC BY-SA 4.0, but is told in our own words too.

## How it is made

| File | What |
|---|---|
| `src/history/places/<id>.json` | one place; adding a file adds the place |
| `src/history/story/story-<id>.json` | one chapter of the islands' story, from the drowned land to the twentieth century |
| `src/history/sources.json` | every source, once: title, who by, year, a short name, address, rights |
| `src/history/index.js` | gathers those three. The folder is plain data and imports nothing from the rest of the game |
| `src/explore/history-page.js` | a place's page as HTML; no browser needed |
| `src/explore/history.js` | the signs, the page and the list |

`src/explore/index.js` starts it, gives it its place on the menu and keeps `story=` in the address. The rowing knows nothing of it.
`test/history.test.js` fails if a statement has no source, a source is not listed, a link leads nowhere, or a place is not at its building.

A place:

- `at` [x, z] and `up`, m above the land: where the sign's point is. `building` (`w` and its OpenStreetMap id) or `landmark` (its name in `src/scenery/landmarks.js`), if it is one.
- `view` [x, y, z, yaw, pitch]: where it is seen from, aimed straight at it. The page and the menu are allowed for by themselves. The game's address gives these numbers as `fly=`.
- `about`: one line for the list. It must be borne out by something on the page.
- `sections`: each a `title` and `parts`. A part is one of
  - `{ says, from }`: a statement;
  - `{ differ, versions: [{ says, from }, ...] }`: a question that the sources answer differently;
  - `{ ours, from }`: something worked out by us, which the page marks as such. Only where the page would mislead without it.
- `from`: `[{ source, where, quote }]`. `where` is the page; `quote` is their own words, shown under the statement.
- `links`: `[{ to, says, from }]`. `missing`: what was looked for and not found. `more`: sources to read that were not used.

A chapter is the same with no `island`, `at`, `up` or `view`: it has no sign, and opening it moves nobody. Its `name` starts with its number, which gives the order. Chapters and places link to one another.

`explore.html?story=the-forge` opens one directly, and so does `?story=story-civil-war`.

Places that are no landmark in the game were found on the map of 1906. The ground holds nothing to see yet at Tresco Priory, Harry's Walls, Ennor Castle and the tomb on Porth Hellick Down: none is modelled. Nor are the Old Man of Gugh, the Giant's Punchbowl and the Long Rock, the ruins on Rosevear, the Post Office's stonework, the Troy Town maze, St Warna's Well, the tombs at Innisidgen in any detail, the shrine on Nornour or the inside of Piper's Hole.

## Sources that can be read

- Out of copyright, on archive.org or Project Gutenberg: Heath 1750, Borlase 1756, Troutbeck 1796, Woodley 1822, North 1850, Whitfeld 1852, Uren 1907, Mothersole 1910. Their machine-read text has mistakes: check it before quoting,
  and dates and sums most of all (Woodley's St Agnes lighthouse reads "1660" and is printed 1680). Troutbeck's is very bad: look at the picture of the page.
- English Heritage and Trinity House have a history page for each of their places.
- The conservation area report of 2024 and the research framework of 2019 (in `sources.json`) are the best guides to who has written what.
- The Ordnance Survey's 25 inch map of about 1906, at the National Library of Scotland, names chapels, wells and stations. `tools/scenery/survey1906.py` shows how to get its tiles.

## Places to do next

None is researched yet. What is said here is only why it looks promising, from the two reports and the books above.

- **Bryher's other gig sheds**, above all the Czar's: the sources read so far say only that it stands.
- **The ropewalk at Porthloo**, 1840: a line or two in the conservation report. Which wall it is has to be found first.
- **Old Town's quays**, and the salting trough called the Cat's Coffin.
- **Signal Rock, Higher Town**, once News Rock, and the watch-house on Turfy Hill: St Martin's lookouts (conservation report, page 70).
- **The schools**: Carn Thomas, 1854, and the one on Tresco that had been a chapel.
- **Porth Killier**, St Agnes: a Bronze Age house and its rubbish heap in the cliff.

These are short. Much more would need new sources, such as the books the two reports cite.
