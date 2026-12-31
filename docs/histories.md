# Histories of buildings and places

Asked for by Andy on 2026-12-31. They are read while flying round: a list on the menu, a sign over each place within 500 m, and a page that says what is known.
They are in the game for now, but are to go with the explorer mode when it is split from the gigs, so they keep to themselves.

## Andy's rules

- "We need to be accurate, not embellish or hallucinate, and quote all our sources."
- "Don't say anything you can't attribute to an actual source."
- "History is wooly! We should present these discrepancies rather than trying to decide what's is 'right'." Give each version with its source and pick no winner.
- Link the places whose stories join.

And so: say it in our own words, with short quotations, and link to the source rather than copying its text or pictures. Leave out anything about people who may be living.
The game is public, so nothing private goes in either. Historic England, British Listed Buildings, TripAdvisor and the Cornwall parish clerks' site ask automated readers to keep out:
link to them if it helps, but do not read them by machine. Say who a source is itself quoting ("citing Easton 2020").

## How it is made

| File | What |
|---|---|
| `src/history/places/<id>.json` | one place; adding a file adds the place |
| `src/history/sources.json` | every source, once: title, who by, year, a short name, address, rights |
| `src/history/index.js` | gathers those two. The folder is plain data and imports nothing from the rest of the game |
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

`?around&story=the-forge` opens one directly.

## Sources that can be read

- Out of copyright, on archive.org or Project Gutenberg: Heath 1750, Borlase 1756, Troutbeck 1796, Woodley 1822, North 1850, Whitfeld 1852, Uren 1907, Mothersole 1910. Their machine-read text has mistakes: check it before quoting.
- The conservation area report of 2024 and the research framework of 2019 (in `sources.json`) are the best guides to who has written what.
- The Ordnance Survey's 25 inch map of about 1906, at the National Library of Scotland, names chapels, wells and stations. `tools/scenery/survey1906.py` shows how to get its tiles.

## Places to do next

None is researched yet. What is said here is only why it looks promising, from the two reports and the books above.

- **Samson**: the houses left when the island was cleared by 1855. Woodley (1822) and later books describe the island, and the houses have been surveyed.
- **The Pest House, St Helen's**: its walls are described by Whitfeld in 1852 and Mothersole in 1910.
- **St Martin's chapel**: a chapel of 1822, then one of 1836 that is still in use.
- **The Daymark, St Martin's**, and **St Agnes' lighthouse**: built in 1683 and 1680, in one steward's time.
- **Old Town Church, St Mary's**: described by Troutbeck and by North, with the parish register.
- **Dolphin House, Tresco**: a clergyman's house of about 1820.
- **The Garrison and Star Castle, St Mary's**: a great deal in print.
- **Bryher's gig sheds**: boats known for pilotage and shipwreck rescue.
- **The council chamber in Garrison Lane, Hugh Town**: built as the Wesleyans' chapel in about 1830, with stone that farmers carted from Peninnis.
