"""Rust, runs and grime for Scillonian III: python3 wear.py writes public/models/scillonians/scillonian-iii-wear*.webp.

One picture is laid on her white, red and green paint and multiplies it, so white is clean paint. Where the rust is comes
from photographs of July 2026 and earlier ones: from the anchors down to the waterline, down her stem, under both rubbing
strakes and thickest where the lower one ends, below the freeing ports and mooring rollers, and thin runs under windows.
The runs themselves are drawn here from random numbers. No photograph is in the picture.

The picture is four strips, each 72 m long and 13.2 m high at the scale of the ship: port side, starboard side, the decks
from above, and last her front, her after end and a length of plain grime for everything inboard.
"""
import os
import numpy as np
from PIL import Image, ImageFilter

W, H = 4096, 512                  # one strip
LONG, Z0, LOW, HIGH = 72.0, -36.0, -1.2, 12.0
PX, PY = W / LONG, H / (HIGH - LOW)
SKINNED = ('hull', 'hull_low', 'boot', 'bottom', 'white', 'deck_green', 'deck_grey')
FRONT, BACK, PLAIN = 0, 850, 1700  # where the parts of the last strip start, in pixels
K = 18.15
S = lambda px, py: ((px - 650) / K, (446.5 - (px - 30) * 4.5 / 1240 - py) / K)  # as in scillonian_iii.py


def place(mat):
    """Where a point of this paint lies in the picture, as Blender counts it (0, 0 at the bottom left)."""
    outside = mat in ('hull', 'hull_low', 'boot', 'bottom')

    def at(p, n, c):
        up = lambda strip, y: 1 - (strip + min(.995, max(.005, (HIGH - y) / (HIGH - LOW)))) / 4
        u = (p[2] - Z0) / LONG
        if abs(n[1]) > .8:
            return u, 1 - (2 + min(.995, max(.005, (p[0] + 6.6) / 13.2))) / 4
        if abs(n[2]) > abs(n[0]) * 1.6:
            return ((FRONT if n[2] > 0 else BACK) + (p[0] + 6.6) * PX) / W, up(3, p[1])
        if outside and n[0] * c[0] > 0:
            return u, up(0 if n[0] > 0 else 1, p[1])
        return (PLAIN + (p[2] + 36) / 72 * (W - PLAIN - 8)) / W, up(3, p[1])
    return at


def noise(rng, h, w, cell_y, cell_x):
    """Soft random patches, 0 to 1, cell_x by cell_y pixels."""
    a = rng.random((max(2, h // cell_y + 2), max(2, w // cell_x + 2)), np.float32)
    return np.asarray(Image.fromarray((a * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), np.float32) / 255


class Strip:
    def __init__(self, rng, strength, w=W):
        self.rng, self.k, self.w = rng, strength, w
        self.rust = np.zeros((H, w), np.float32)  # how thick
        self.dirt = np.zeros((H, w), np.float32)
        self.ripple = noise(rng, H, w, 40, 2) * .6 + noise(rng, H, w, 160, 5) * .4

    def run(self, x, y, long, wide, amount, spread=1.0):
        """Rust running down from (x, y) in metres: a bundle of thin trails, thick at the top and fading."""
        for _ in range(max(1, round(wide * 14))):
            cx = (x + self.rng.normal(0, wide / 2.6)) * PX
            L = long * self.rng.uniform(.4, 1.5) * PY
            r = max(.7, self.rng.gamma(2, .55)) * spread
            top = (HIGH - y) * PY + self.rng.uniform(-2, 3)
            i0, i1 = int(max(0, cx - 4 * r - 6)), int(min(self.w, cx + 4 * r + 7))
            j0, j1 = int(max(0, top)), int(min(H, top + L))
            if i1 <= i0 or j1 <= j0:
                continue
            j = np.arange(j0, j1, dtype=np.float32)[:, None]
            t = (j - top) / L
            wander = np.cumsum(self.rng.normal(0, .06, j1 - j0))[:, None]
            i = np.arange(i0, i1, dtype=np.float32)[None, :]
            trail = np.exp(-(((i - cx - wander) / (r * (1 + t * .8))) ** 2)) * (1 - t) ** .9 * amount * self.rng.uniform(.4, 1)
            a = self.rust[j0:j1, i0:i1]
            a[:] = np.maximum(a, trail) if self.rng.random() < .5 else a + trail * .6

    def blot(self, x, y, w, h, amount):
        """A patch where the paint has gone and the plate has rusted, ragged at the edge."""
        i0, i1 = int(max(0, (x - w) * PX)), int(min(self.w, (x + w) * PX))
        j0, j1 = int(max(0, (HIGH - y - h) * PY)), int(min(H, (HIGH - y + h) * PY))
        if i1 - i0 < 3 or j1 - j0 < 3:
            return
        j, i = np.mgrid[j0:j1, i0:i1].astype(np.float32)
        d = np.hypot((i - x * PX) / (w * PX), (j - (HIGH - y) * PY) / (h * PY))
        rag = noise(self.rng, j1 - j0, i1 - i0, 5, 5)
        self.rust[j0:j1, i0:i1] += np.clip((1 - d) * 1.6 - rag, 0, .7) * 1.6 * amount

    def tint(self, floor=1.0):
        rust = np.clip(self.rust * self.k * (.55 + .75 * self.ripple), 0, 1.25)[..., None]
        dirt = np.clip(self.dirt, 0, 1)[..., None]
        stain, core = np.array([.97, .68, .25], np.float32), np.array([.47, .22, .08], np.float32)
        a = np.clip(rust * 1.5, 0, 1)
        out = 1 - a * (1 - stain)
        b = np.clip((rust - .45) * 1.5, 0, 1)
        out = out * (1 - b) + core * b
        return out * (1 - dirt * (1 - np.array([.72, .7, .62], np.float32))) * floor


def side(rng, strength, port):
    """One side of her, z along and y up."""
    s = Strip(rng, strength)
    at = lambda px, py: (S(px, py)[0] - Z0, S(px, py)[1])
    run = lambda px, py, *a: s.run(*at(px, py), *a)
    y = np.linspace(HIGH, LOW, H, dtype=np.float32)[:, None]
    # rain and salt: grey runs all down her, more towards the foot of the plating
    s.dirt += np.clip(s.ripple - .5, 0, 1) * (.42 + .3 * noise(rng, H, W, 300, 260)) * (1.15 - .06 * y) + noise(rng, H, W, 120, 200) * .1
    s.dirt += np.exp(-((y - .55) / .45) ** 2) * (.12 + .3 * s.ripple)  # splashed just over the water
    s.dirt += np.clip((.02 - y) * 1.6, 0, .55) * (.6 + .4 * noise(rng, H, W, 12, 30))  # weed below it
    # anchor: down from the pocket's mouth to the water, and out of its corners
    for px, w, a in ((1180, .25, 1.0), (1190, .4, 1.05), (1198, .22, .95)):
        run(px, 391, 3.0, w, a, 1.6)
    s.blot(*at(1189, 393), .75, .16, 1.0); s.blot(*at(1202, 374), .12, .4, .8)
    run(1190, 365, .5, .5, .55)
    run(1187, 354, .8, .25, .6)
    # her stem, where the cable rubs
    for px, py, w, h, a in ((1212, 398, .22, .35, 1.0), (1206, 407, .16, .28, 1.0), (1199, 418, .16, .2, .8)):
        s.blot(*at(px, py), w, h, a)
        run(px, py, 1.3, .16, .8, 1.2)
    # mooring rollers on the bulwark, the fairlead and the freeing port under them
    for px in (1206, 1218, 1230):
        run(px, 326, 1.1, .4, .6)
    run(1141, 346, .5, .2, .4); run(1035, 358, .7, 2.2, .5)
    # under the upper strake
    for px in np.arange(870, 1230, 21) + rng.uniform(-9, 9, 18):
        yy = np.interp(px, [861, 1000, 1150, 1234], [381, 371, 361, 355])
        run(px, yy, rng.uniform(.4, 1.6), .22, rng.uniform(.15, .55))
    # the lower strake: rust out of the end of it, all along under it, and where its brackets are
    run(911, 393, 1.6, .5, .95, 1.8)
    for px, w in ((944, .3), (930, .5), (912, .5), (895, .4)):
        run(px, 422, 1.2, w, 1.1, 1.8)
    s.blot(*at(930, 428), 1.5, .28, .9)
    base = 1.0 if port else .8
    for px in np.arange(40, 900, 9) + rng.uniform(-5, 5, 96):
        yy = np.interp(px, [30, 120, 300, 700, 800, 900], [423, 429, 433, 434, 431, 426])
        heavy = base * (1.0 if 560 < px < 880 else .55) * rng.gamma(1.6, .4)
        run(px, yy, rng.uniform(.4, 1.1), .3, min(1.1, heavy), 1.4)
    # a brown smear under the strake where she lies against the quay, thickest amidships
    along = np.interp((np.arange(W) / PX + Z0) * K + 650, [30, 120, 480, 600, 860, 948, 965], [.35, .1, .25, .6, .9, .9, 0]).astype(np.float32) * base
    patchy = np.clip(noise(rng, H, W, 40, 60) * .7 + noise(rng, H, W, 9, 7) * .6 - .35, 0, 1)
    s.rust += along * patchy * np.exp(-np.clip((.3 - y) / .55, 0, None) ** 2) * np.clip((.95 - y) / .12, 0, 1) * 1.1
    for px in (120, 262, 470, 655, 742, 838):
        s.blot(*at(px, 430), rng.uniform(.3, .8), .14, .9)
        run(px, 412, .5, .25, .35)
    # below the after freeing port, the hawse holes and the drains along the bridge deck
    run(195, 371, 1.0, 2.6, .4); run(57, 361, 1.4, .3, .5); run(45, 419, .9, .9, .8, 1.4)
    for px in np.concatenate([rng.uniform(235, 720, 9), rng.uniform(740, 855, 3)]):
        run(px, 327 if px < 735 else 285, rng.uniform(.5, 1.8), .1, rng.uniform(.15, .45))
    # windows weep from their lower corners, some more than others
    for row, h, pxs in ((345, 9.3, (273, 316, 348, 392, 437, 481, 526, 627, 693, 737, 793)), (389, 7.8, (272, 315, 347, 391, 436, 481, 537, 594, 649, 693, 738, 793, 838)), (297, 6.2, (770, 814))):
        for px in pxs:
            for e in (-6, 6):
                if rng.random() < .75:
                    run(px + e, row + h, rng.uniform(.3, 1.3), .07, rng.gamma(2, .14))
    # rust pricks through along the welds and the knuckle
    for _ in range(90):
        px = rng.uniform(60, 1200)
        py = rng.choice([np.interp(px, [33, 850, 1217], [411, 414, 392]), np.interp(px, [41, 860, 1246], [368, 368, 344]), rng.uniform(330, 430)])
        s.blot(*at(px, py), rng.uniform(.05, .13), rng.uniform(.04, .1), .8)
        run(px, py, rng.uniform(.1, .5), .05, .4)
    # welds between plates, faintly
    seam = np.ones((H, W), np.float32)
    for px in range(70, 1240, 109):
        seam[:, int((S(px, 0)[0] - Z0) * PX)] *= .95
    x = np.arange(W)
    for ys in ([(33, 390), (1240, 366)], [(33, 352), (1240, 330)]):
        r = [(HIGH - S(p, np.interp(p, [ys[0][0], ys[1][0]], [ys[0][1], ys[1][1]]))[1]) * PY for p in (x / PX + Z0) * K + 650]
        seam[np.clip(np.asarray(r, int), 0, H - 1), x] *= .95
    return s.tint(seam[..., None])


def decks(rng, strength):
    s = Strip(rng, strength)
    s.dirt += noise(rng, H, W, 60, 90) * .35 + noise(rng, H, W, 8, 10) * .25 + noise(rng, H, W, 2, 3) * .12
    for _ in range(140):
        x, y = rng.uniform(3, 69), rng.uniform(LOW, HIGH)
        s.blot(x, y, rng.uniform(.08, .3), rng.uniform(.06, .25), .6)
    return s.tint()


def ends(rng, strength):
    s = Strip(rng, strength)
    s.dirt += np.clip(s.ripple - .5, 0, 1) * .5 + noise(rng, H, W, 120, 200) * .12
    for start, windows, rows in ((FRONT, (-4.55, -3.8, -2.6, 2.6, 3.8, 4.55), (7.9, 4.7)), (BACK, (-3, -1, 1, 3), (3.0, 4.5))):
        c = start / PX + 6.6
        for x in windows:
            for e in (-.32, .32):
                s.run(c + x + e, rows[0] if abs(x) < 4.5 else rows[1], rng.uniform(.4, 1.6), .08, rng.gamma(2, .16))
        for x in rng.uniform(-5.4, 5.4, 9):
            s.run(c + x, rng.choice([9.9, 6.7, 1.6]), rng.uniform(.5, 2), .12, rng.uniform(.15, .55))
        if start == BACK:  # her stern, under the strake
            for x in rng.uniform(-3.5, 3.5, 12):
                s.run(c + x, .75, rng.uniform(.4, .9), .3, rng.uniform(.4, 1.0), 1.4)
    for x in rng.uniform(PLAIN / PX + 1, 71, 70):
        s.run(x, rng.uniform(1, 11), rng.uniform(.3, 1.2), .08, rng.uniform(.1, .4))
    return s.tint()


def picture(strength, seed=3):
    rng = np.random.default_rng(seed)
    a = np.vstack([side(rng, strength, True), side(rng, strength, False), decks(rng, strength), ends(rng, strength)])
    return Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8))


if __name__ == '__main__':
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public', 'models', 'scillonians')
    # 1 is as bad as the photographs of July 2026; Andy wanted about half of that (2026-12-29)
    for name, strength in (('scillonian-iii-wear', .5), ('scillonian-iii-wear-light', .25)):
        im = picture(strength)
        im.save(f'{out}/{name}.webp', quality=82, method=6)
        im.resize((W // 2, H * 2), Image.LANCZOS).save(f'{out}/{name}-small.webp', quality=82, method=6)
        print(name, os.path.getsize(f'{out}/{name}.webp') // 1024, os.path.getsize(f'{out}/{name}-small.webp') // 1024, 'KB')
