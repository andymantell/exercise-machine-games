# Naming the buildings in a lined-up photograph

For a photo that is lined up, say which building on the map is which in the photo, with a point on each.

The tools are in w/: `cd w`, then `python3 what.py NO ../tmp/a.jpg` draws the outline of every building the survey says is in sight over the photo (left) and the survey from the same place (right), and writes w/what<NO>.json: id, name, pixels, metres away, and a point inside as fractions of the photo. What it says is worked out, not seen. Your work is to look at each one, in crops large enough to judge, and keep only what is right.

- Where the outline is a little off, put the point on the building itself, on its wall or roof, not on a bush in front.
- If the whole set is shifted the same way, allow for it. If an outline is so far out that it could be the house next door, compare shapes, roofs, chimneys and neighbours; if still in doubt leave it out.
- Leave out what is hidden by a hedge or tree, or too small to be sure of (less than about 12 pixels wide in the full photo).
- Terraces and pairs: be sure which half each id is.
- Links in the data given with no `by`, or with `by` other than "claude", were made by Andy: keep clear of them, and only mention one if it looks wrong.
- Say if the photo shows a clear building that the map has nothing for.

Hand in out/check.jpg: the photo with your points and the ids on it. Result:
{"links": [{"thing": "w232609970", "x": 0.5391, "y": 0.4632, "label": "a few plain words", "sure": "certain" | "likely"}], "left_out": [{"thing": id, "why": "..."}], "notes": "..."}
Only "certain" ones will be saved by themselves.
