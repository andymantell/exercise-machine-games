# The explorer apart from the rowing

Agreed by Andy on 2026-12-31 and done the same day. What came of it is in [conventions.md](../conventions.md), "Three parts".

- **Why.** Andy wants separate repositories later (2026-12-30): scilly3d-data, scilly3d-editor, scilly3d-row, scilly3d-explore, scilly3d-trainer and scilly3d-photo-mode. Moving the lines first, in
  one repository, keeps that cheap; the repositories wait until the modelling slows down, as several jobs at a time change the islands.
- **What was tangled.** `src/main.js` ran everything, and flying was the rowing with the gig put away. Besides that, five imports: the day and tide (`when.js`, now in `src/sea/`) and the body that the
  kayakers borrow from the crews (`figure.js`, now in `src/scenery/`).
- **What stayed.** The folders of the islands keep their names, so the modelling, its tools and its notes were not touched.
- **What it cost.** Going from the start screen to flying loads the islands again.
- **Next, when Andy says.** The world's folders become one repository, `src/trainers/` and `src/workout/` another, and `src/race/` with `src/main.js` and `src/explore/` with `src/history/` one each. The map's
  data and the models going to a repository of their own is a separate job.
