"""Which buildings each lined-up photograph shows, how clearly, and from which side -> one document a photo for the photo map's store.

usage: covers.py PHOTOS.json DTM.tif DSM.tif OUTDIR [NUMBER ...]
PHOTOS.json is the page's `photos` collection, a list of { id, data }; kept outside the repo. Writes OUTDIR/<id>.json for each photo with a `view`
(or only for the numbered ones), adds the sides each building has to page/map.json, and the count to docs/photos-wanted.md.

Every open wall and roof of the map's outlines is looked at from the camera, over the laser survey: walls, roofs and trees in between hide it. What counts
is pixels to the metre across the wall, less for one seen at a slant. A wall shared with the next building is not a side. A document is
{ no, eye, things: { id: [north, east, south, west, roof] } }, tenths of a pixel to the metre, 0 for a side not seen; `eye` says which line-up it is from.
Worked out, not looked at: a photo older than a building, or trees that have grown since, will make it wrong.
"""
import json
import math
import os
import sys

import numpy as np
import rasterio

HERE = os.path.dirname(os.path.abspath(__file__))
WELL, FAIR = 5, 2.5             # pixels to the metre: windows were read off the Hugh Town aerial at 5, colours and roofs at 2.5
MSL = 0.29                      # m, mean sea level in the survey
APART, STEP = 1.0, 2.0          # m: how far out from a wall it is looked at, and how often along it
SIDES = "NESW"


def heights(path):
    with rasterio.open(path) as r:
        return r.read(1)


def at(grid, x, z):
    h = grid[np.floor(np.asarray(z) + 10000).astype(int).clip(0, grid.shape[0] - 1), np.floor(np.asarray(x) + 10000).astype(int).clip(0, grid.shape[1] - 1)]
    return np.where(h < -30000, 0, h / 100 - MSL)


def inside(ring, x, z):
    a, b, odd = ring, np.roll(ring, -1, 0), np.zeros(np.shape(x), bool)
    for (x0, z0), (x1, z1) in zip(a, b):
        if z0 != z1:
            odd ^= ((z0 > z) != (z1 > z)) & (x < (x1 - x0) * (z - z0) / (z1 - z0) + x0)
    return odd


def points(things, dtm, dsm):
    """Where to look: [building, side (4 for the roof), length it stands for, x, y, z, and the way it faces]."""
    rings = [(k, np.reshape(r, (-1, 2)) / 10) for k, t in enumerate(things) for r in t["r"]]
    boxes = np.array([[*r.min(0), *r.max(0)] for _, r in rings])
    out = []
    deck = np.array([things[k].get("k") == "quay" for k, _ in rings])
    for n, (k, ring) in enumerate(rings):
        nxt = np.roll(ring, -1, 0)
        way = np.sign(np.sum(ring[:, 0] * nxt[:, 1] - nxt[:, 0] * ring[:, 1]))
        near = [m for m in np.flatnonzero((boxes[:, 0] < boxes[n, 2] + 2) & (boxes[:, 2] > boxes[n, 0] - 2) & (boxes[:, 1] < boxes[n, 3] + 2) & (boxes[:, 3] > boxes[n, 1] - 2) & ~deck) if m != n]     # what stands on a quay is not joined to it
        for a, b in zip(ring, nxt):
            long = math.dist(a, b)
            if long < 0.6:
                continue
            face = np.array([b[1] - a[1], a[0] - b[0]]) * way / long         # out of the building
            some = max(1, round(long / STEP))
            p = a + (b - a) * ((np.arange(some) + 0.5) / some)[:, None]
            q = p + face * APART
            open_ = ~np.any([inside(rings[m][1], *q.T) for m in near] or [np.zeros(some, bool)], 0)
            foot, eave = at(dtm, *q.T), at(dsm, *(p - face * 1.2).T)
            side = int(round(math.degrees(math.atan2(face[0], -face[1])) / 90)) % 4
            for (x, z), y0, y1, ok in zip(q, foot, eave, open_):
                if ok:
                    for part in (0.35, 0.8):
                        out.append([k, side, long / some / 2, x, y0 + max(2.2, min(y1 - y0, 9)) * part, z, face[0], face[1]])
        c = np.stack(np.meshgrid(np.arange(boxes[n, 0] + 1, boxes[n, 2], 2), np.arange(boxes[n, 1] + 1, boxes[n, 3], 2)), -1).reshape(-1, 2)
        c = c[inside(ring, *c.T)] if len(c) else c
        c = c if len(c) else ring.mean(0)[None]
        for (x, z), y in zip(c, at(dsm, *c.T)):
            out.append([k, 4, 1, x, y + 0.3, z, 0, 0])
    return np.array(out)


def project(v, w, h, x, y, z):
    """Where points fall in the photo, and how many pixels a metre is there."""
    e = v["eye"]
    dx, dy, dz = x - e[0], y - e[1], z - e[2]
    away = np.sqrt(dx * dx + dy * dy + dz * dz)
    if "round" in v:
        r = v["round"]
        f, face, tip, stretch = r["focal"], math.radians(r["face"]), math.radians(r["tip"]), r["stretch"]
        turn = (np.arctan2(dx, -dz) - face + math.pi) % (2 * math.pi) - math.pi
        return w / 2 + f * turn, h / 2 - f * stretch * (np.arctan2(dy, np.hypot(dx, dz)) - tip), f / away
    if "camera" in v:                   # solved by step 3: turned by yaw, pitch and roll, and its middle need not be the photo's
        c = v["camera"]
        side, ahead = dx * math.cos(c["yaw"]) + dz * math.sin(c["yaw"]), dx * math.sin(c["yaw"]) - dz * math.cos(c["yaw"])
        deep, up = ahead * math.cos(c["pitch"]) + dy * math.sin(c["pitch"]), dy * math.cos(c["pitch"]) - ahead * math.sin(c["pitch"])
        good = np.where(deep > 0.5, deep, np.nan)
        return c["cx"] + c["F"] * (side * math.cos(c["roll"]) + up * math.sin(c["roll"])) / good, c["cy"] - c["F"] * (up * math.cos(c["roll"]) - side * math.sin(c["roll"])) / good, c["F"] / good
    to = np.subtract(e[3:], e[:3])
    face, tip, roll = math.atan2(to[0], -to[2]), math.atan2(to[1], math.hypot(to[0], to[2])), math.radians(v.get("tilt", 0))
    f = h / 2 / math.tan(math.radians(v["angle"] / 2))
    ahead, u = dx * math.sin(face) - dz * math.cos(face), dx * math.cos(face) + dz * math.sin(face)
    deep, up = ahead * math.cos(tip) + dy * math.sin(tip), dy * math.cos(tip) - ahead * math.sin(tip)
    good = np.where(deep > 0.5, deep, np.nan)
    return w / 2 + f * (u * math.cos(roll) + up * math.sin(roll)) / good, h / 2 - f * (up * math.cos(roll) - u * math.sin(roll)) / good, f / good


def clear(eye, x, y, z, dsm, low):
    """Whether nothing in the survey stands between. The first 2 m are let off: outlines and survey differ by about that. So are the last 12 m to
    somebody on the ground: where they stood is not known to a metre, and nobody takes a photo of a hedge."""
    d = np.stack([eye[0] - x, eye[1] - y, eye[2] - z], 1)
    flat = np.hypot(d[:, 0], d[:, 2])
    ok, live, t = np.ones(len(x), bool), np.arange(len(x)), np.full(len(x), 2.0)
    while len(live):
        go = (t < flat[live] - (12 if low else 1)) & (y[live] + d[live, 1] * t / flat[live] < 90)       # nothing here stands higher
        live, t = live[go], t[go]
        s = t / flat[live]
        hit = at(dsm, x[live] + d[live, 0] * s, z[live] + d[live, 2] * s) > y[live] + d[live, 1] * s + 0.15
        ok[live[hit]] = False
        live, t = live[~hit], t[~hit] + np.maximum(0.7, t[~hit] * 0.004)
    return ok


def shown(v, w, h, spots, dsm, sides, low, part=1 / 3):
    """{ building: [N, E, S, W, roof] } in tenths of a pixel to the metre. part: how much of a side must show for it to count, of the third at least
    that must be inside the picture."""
    eye, (k, side, long, x, y, z, fx, fz) = np.array(v["eye"][:3]), spots.T
    px, py, fine = project(v, w, h, x, y, z)
    d = np.stack([eye[0] - x, eye[1] - y, eye[2] - z], 1)
    d /= np.linalg.norm(d, axis=1)[:, None]
    slant = np.where(side < 4, d[:, 0] * fx + d[:, 2] * fz, d[:, 1] + 0.35)     # a pitched roof shows from low down too
    ok = (px > 0) & (px < w) & (py > 0) & (py < h) & (slant > 0.17) & (fine * slant > 0.6)
    framed = ok.copy()
    ok[ok] = clear(eye, x[ok], y[ok], z[ok], dsm, low)
    fine = fine * np.minimum(slant, 1) * ok
    out = {}
    for b in np.unique(k[ok]).astype(int):
        row = []
        for s in range(5):
            on = (k == b) & (side == s)
            most = long[on & ok].sum()
            # what shows of a side is as clear as its middle point
            row.append(int(round(10 * float(np.median(fine[on & ok])))) if most and most > sides[b][s] * part and long[on & framed].sum() > sides[b][s] / 3 else 0)
        if max(row) >= 10 * FAIR / 2:
            out[b] = row
    return out


def main():
    photos, dtm, dsm, out = json.load(open(sys.argv[1])), heights(sys.argv[2]), heights(sys.argv[3]), sys.argv[4]
    only = {int(a) for a in sys.argv[5:]}
    where = f"{HERE}/page/map.json"
    page = json.load(open(where))
    things = page["things"]
    spots = points(things, dtm, dsm)
    sides = np.zeros((len(things), 5))
    np.add.at(sides, (spots[:, 0].astype(int), spots[:, 1].astype(int)), spots[:, 2])
    for t, s in zip(things, sides):         # the sides worth a photo: over 1.5 m of open wall
        t["f"] = int(sum(1 << i for i in range(4) if s[i] > 1.5))
    json.dump(page, open(where, "w"), ensure_ascii=False, separators=(",", ":"))
    os.makedirs(out, exist_ok=True)
    for r in photos:
        p = r["data"]
        if not (p.get("view") or {}).get("angle") or only and p["no"] not in only:
            continue
        e = p["view"]["eye"]
        low = e[1] - float(at(dtm, e[0], e[2])) < 5
        got = shown(p["view"], p["w"], p["h"], spots, dsm, sides, low)
        json.dump({"no": p["no"], "eye": p["view"]["eye"], "things": {things[b]["i"]: row for b, row in got.items()}}, open(f"{out}/{r['id']}.json", "w"), separators=(",", ":"))
        best = [max(row[:4]) / 10 for row in got.values()]
        print(f"P{p['no']}: {len(got)} buildings, {sum(b >= WELL for b in best)} with a wall clear, {sum(FAIR <= b < WELL for b in best)} fair")
    count(things, page["areas"], out)


def count(things, areas, out):
    """What is still missing, by area, over every photo worked out so far -> docs/photos-wanted.md. Only buildings a boat can see (`s`, build_map.py)."""
    best = {}
    for name in os.listdir(out):
        for ref, row in json.load(open(f"{out}/{name}"))["things"].items():
            best[ref] = np.maximum(best.get(ref, 0), row)
    rows, whole = [], np.zeros(5, int)
    for k, area in enumerate(areas):
        own = [(t, best.get(t["i"], np.zeros(5))) for t in things if t["a"] == k and t["s"] >= 4]
        clear = [(t, b) for t, b in own if max(b[:4]) >= 10 * WELL]
        bare = sum(any(t["f"] >> i & 1 and b[i] < 10 * FAIR for i in range(4)) for t, b in clear)
        none = sum(max(b) < 10 * FAIR for _, b in own)
        row = [len(own), none, len(own) - none - len(clear), len(clear), bare]
        whole += row
        rows.append((none, f"| {area['name']} | {' | '.join(map(str, row))} |"))
    doc = f"{HERE}/../../docs/photos-wanted.md"
    text = open(doc, encoding="utf-8").read()
    a, b = "<!-- buildings -->", "<!-- /buildings -->"
    if a not in text:
        text = text.replace("## Gigs\n", f"## Buildings: what no photo shows, by area\n\n{a}\n{b}\n\n## Gigs\n", 1)
    body = f"""{a}
Written by `tools/photomap/covers.py`, not by hand: worked out from where each lined-up photo was taken, for the {whole[0]} buildings a boat can see.
{whole[3]} have a wall clear enough to read its windows, but {whole[4]} of those have a side in no photo; {whole[2]} show only colours, shape or roof; {whole[1]} are in none, though some of
those had their colours read off the 360s.

| Area | Buildings | In no photo | Colours or roof only | A wall clear | Of those, a side missing |
|---|---|---|---|---|---|
"""
    body += "\n".join(line for n, line in sorted(rows, key=lambda r: -r[0]) if n) + "\n"
    open(doc, "w", encoding="utf-8").write(text[:text.index(a)] + body + text[text.index(b):])


if __name__ == "__main__":
    main()
