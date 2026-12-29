"""Scillonian III (Appledore yard no. 421, 1977). python3 scillonian_iii.py [1977|1990|2000|2010] [--render DIR views...]

Measured off her builder's general arrangement of 1977 at 18.15 pixels a metre, the scale at which her 68 m comes out
right and so do her frames, 600 mm apart. S(px, py) reads a point off the profile and D(px, py) one off the bridge
deck plan, so each number can be checked against the drawing. The hull under the waterline is a fair guess between her
keel, her beam and her deck: no lines plan has been found. What changed over the years comes from dated photographs.
No drawing or photograph is in the model. Her rust and grime are a picture laid over the paint: wear.py.

  1977  as built: orange dodgers on the bridge wings, a white and blue rescue boat on the port side only
  1990  blue funnel with a white band and the house flag, blue crane and davits, white masts
  2000  buff again, with a big house flag on her funnel, a black rim to it and the mark of the bow thruster fitted in 1998
  2010  the company's mark on her side and funnel, orange boats, blue covers, a black cab on the crane
"""
import sys
import wear
from kit import *
from out import finish
from scillonian_iv import mark, ensign

K = 18.15
Z = lambda px: (px - 650) / K
Y = lambda py, px=650: (446.5 - (px - 30) * 4.5 / 1240 - py) / K
S = lambda px, py: (Z(px), Y(py, px))
SX = lambda x, px, py: (x, Y(py, px), Z(px))
DZ = lambda p: Z(230 + (p - 220) * 628 / 637)
DX = lambda y: (240.5 - y) / 18.4
NZ = lambda p: Z(858 - (1262 - p) * 0.986)

BRIDGE, NAV = Y(325), Y(280)  # the bridge deck, and the deck the wheelhouse stands on
WB = 5.65  # half breadth at the bridge deck


def build(detail=0, era=2010):
    s = Ship('scillonian_iii', detail)
    late = era >= 2010
    for n, c, r in (('hull', '#f0f0ec', .4), ('hull_low', '#f0f0ec', .4), ('white', '#eeeeea', .45), ('boot', '#b3221e', .55), ('bottom', '#7c2320', .6),
                    ('black', '#1c1d1f', .6), ('deck_green', '#2f6f57', .8), ('deck_grey', '#7f8688', .8), ('glass', '#26343a', .08), ('trim', '#d6d8d5', .5),
                    ('rail', '#eceeec', .45), ('slat', '#4b2e1e', .6), ('funnel', '#d9a45a', .5), ('funnel_band', '#d9a45a', .5), ('funnel_upper', '#d9a45a', .5), ('funnel_top', '#d9a45a', .5), ('plant', '#d9a45a', .5), ('funnel_flag', '#16213f', .5), ('crane', '#d9a45a', .5),
                    ('mast', '#d9a45a', .5), ('davit', '#d9a45a', .5), ('grille', '#4a4035', .8), ('lettering', '#1a1b1d', .5), ('dodger', '#17191b', .5),
                    ('orange', '#e2571f', .5), ('blue', '#1f4aa8', .6), ('tarp', '#7a3a2c', .8), ('steel', '#77756f', .45), ('logo_blue', '#1b4f9c', .4),
                    ('logo_red', '#cf2231', .4), ('crest_edge', '#2a2320', .5), ('crest_sky', '#3f8fc9', .5), ('crest_gold', '#d8a92c', .5), ('crest_green', '#2e8f4e', .5),
                    ('crest_blue', '#2458a8', .5), ('light_red', '#ff2a1a', .4), ('light_green', '#12d052', .4), ('flag', '#c8102e', .8), ('flag_blue', '#12236b', .8)):
        s.material(n, c, r, two_sided=n.startswith('flag'))
    paint = {'dodger': '#e0532a', 'boot': '#7e2a20'} if era == 1977 else {}
    if era == 1990:
        paint = {**dict.fromkeys(('funnel', 'funnel_upper', 'funnel_top', 'crane', 'davit'), '#1c56a0'), **dict.fromkeys(('funnel_band', 'mast', 'plant'), '#eeeeea'), 'boot': '#9c2b22'}
    if late:
        paint = {**dict.fromkeys(('funnel', 'funnel_band', 'funnel_upper'), '#f0f0ec'), 'funnel_top': '#1b1c1f'}
    if era != 1990:  # the buff of her first years was paler than today's golden yellow
        paint = {**dict.fromkeys(('crane', 'mast', 'davit', 'plant', 'funnel', 'funnel_band', 'funnel_upper', 'funnel_top'), '#d9aa66' if era < 2010 else '#d9a03e'), **paint}
    if era == 2000:  # golden, with a black rim to the funnel (May 2008)
        paint = {**dict.fromkeys(paint, '#d9a03e'), 'funnel_top': '#1b1c1f'}
    for n, c in paint.items():
        s.material(n, c, .5)

    bench = lambda x0, x1, y, z, back=1: s.slatted((x0, z), (x1, z), y, (0, back))  # across her, looking forward when back is 1
    for n in wear.SKINNED:
        s.skins[n] = wear.place(n)

    # --- hull -------------------------------------------------------------------------------------------------------
    L = lambda pts: [(Z(px), Y(py, px), b) for px, py, b in pts]
    keel = L([(50, 443, 0), (75, 456, 0), (150, 476, 0), (230, 490, 0), (300, 497, 0), (400, 499, 0), (800, 499, 0), (1120, 498, 0)])
    bilge = L([(49.5, 442.6, 0), (80, 452, 1.6), (150, 466, 2.9), (230, 480, 3.8), (300, 488, 4.3), (450, 494, 4.8), (700, 494, 4.8), (850, 494, 3.9), (950, 494, 2.7), (1050, 494, 1.3), (1136, 491, 0)])
    lower = L([(49, 442, 0), (52, 443, .9), (70, 447, 2.6), (110, 453, 4.1), (150, 457, 4.8), (230, 465, 5.3), (300, 470, 5.5), (450, 474, 5.75), (700, 474, 5.75), (850, 474, 5.2), (950, 474, 4.0), (1050, 474, 2.2), (1120, 474, .9), (1156, 473, 0)])
    boot = L([(45, 439, 0), (47, 439, 1.1), (52, 439, 2.1), (60, 439, 2.95), (80, 439.5, 4.05), (110, 440, 4.8), (150, 440.5, 5.25), (230, 441, 5.6), (300, 440.5, 5.72), (450, 440, 5.8), (700, 440, 5.8), (850, 439.5, 5.52), (950, 439, 4.75), (1050, 437, 3.0), (1120, 434.5, 1.55), (1160, 432.5, .7), (1186, 431, 0)])
    knuckle = L([(33, 410, 0), (35, 410, 1.05), (40, 410, 1.95), (50, 411, 2.95), (70, 411, 3.95), (95, 411, 4.65), (130, 412, 5.12), (200, 412, 5.55), (256, 413, 5.7), (340, 413, 5.8), (700, 414, 5.85), (850, 414, 5.8), (948, 412, 5.42), (1000, 409, 4.95), (1085, 402, 3.65), (1150, 397, 2.35), (1190, 394, 1.35), (1208, 392.7, .75), (1217, 392, 0)])
    deck = L([(41.5, 368, 0), (43, 368, 1.0), (47, 368, 1.9), (55, 368, 2.8), (70, 368, 3.75), (95, 368, 4.6), (130, 368, 5.1), (200, 368, 5.5), (260, 368, 5.68), (340, 368, 5.75), (700, 368, 5.8), (860, 368, 5.8), (948, 366, 5.65), (1000, 363, 5.35), (1085, 357, 4.35), (1150, 351.5, 3.2), (1195, 348, 2.2), (1222, 345.7, 1.45), (1236, 344.6, .95), (1242, 344.1, .6), (1246, 343.9, 0)])
    row = lambda y, z, r: mats[r]
    n = [1, 1, 2, 3, 3]
    mats = ['bottom'] * n[0] + ['bottom'] * n[1] + ['boot'] * n[2] + ['hull_low'] * n[3] + ['hull_low'] * n[4]
    s.hull([{'pts': keel, 'n': n[0], 'sharp': True}, {'pts': bilge, 'n': n[1]}, {'pts': lower, 'n': n[2]}, {'pts': boot, 'n': n[3]}, {'pts': knuckle, 'n': n[4], 'sharp': True},
            {'pts': deck}], nz=56 if detail else 110, bow=1.7, stern=1.7, mats=row, transom=False)
    rim = s.grid[-1]
    half = lambda z: float(np.interp(z, rim[:, 2], rim[:, 0]))
    deck_y = lambda z: float(np.interp(z, rim[:, 2], rim[:, 1]))
    kz, kh = s.grid[sum(n[:4])][:, 2], s.grid[sum(n[:4])]
    s.plate('bottom', [S(300, 497), S(150, 502), S(120, 502), S(130, 470), S(230, 488)], -.18, .18)  # skeg
    for side in (1, -1):
        s.box('bottom', side * 2 - .1, side * 2 + .1, Y(490), Y(456), Z(77), Z(99))
        s.tube('bottom', (side * 2, Y(478), Z(108)), (side * 2, Y(480), Z(190)), .16, .3)
        for k in range(4):
            a = k * math.pi / 2 + .4
            c, d, m = math.cos(a), math.sin(a), (side * 2, Y(478), Z(106))
            v = [(m[0] + c * .1 - d * .16, m[1] + d * .1 + c * .16, m[2] - .08), (m[0] + c * .1 + d * .16, m[1] + d * .1 - c * .16, m[2] + .08),
                 (m[0] + c * .85 + d * .3, m[1] + d * .85 - c * .3, m[2] + .12), (m[0] + c * .85 - d * .3, m[1] + d * .85 + c * .3, m[2] - .12)]
            s.add('steel', v, [(0, 1, 2, 3), (3, 2, 1, 0)])

    # --- plating above the upper deck -------------------------------------------------------------------------------
    span = lambda a, b, k: list(np.linspace(Z(a), Z(b), max(2, k // 2 if detail else k)))
    # stern bulwark: leans in a little and forward, as the stern does
    aft_z = [z for z in rim[:, 2] if z < Z(209)] + [Z(209)]
    top_aft = lambda z: Y(float(np.interp(z, [Z(41), Z(210)], [346, 352])), 100)
    lean = lambda z: (4.5 / K) * max(0, 1 - (z - Z(41.5)) / 3.0)
    for side in (1, -1):
        # .05 in at the top and .15 thick, easing to meet the side of the house without a step
        ease = lambda z: .05 * min(1, max(0, (Z(209) - z) / 1.2))
        v = [((side * half(z), deck_y(z), z), (side * max(0, half(z) - ease(z)), top_aft(z), z + lean(z)), (side * max(0, half(z) - .1 - ease(z)), top_aft(z), z + lean(z) + (.1 if z < Z(60) else 0)),
              (side * max(0, half(z) - .1 - ease(z)), deck_y(z), z + (.12 if z < Z(60) else 0))) for z in aft_z]
        for a, b in zip(v[:-1], v[1:]):
            for k in range(3):
                s.add('hull' if k != 2 else 'white', [a[k], b[k], b[k + 1], a[k + 1]], [(3, 2, 1, 0) if side > 0 else (0, 1, 2, 3)], k != 1)
    # the side of the house, sweeping up from the after bulwark and down into the bow
    ramp = pchip([Z(209), Z(212), Z(222), Z(230), Z(233)], [Y(352), Y(351), Y(338), Y(326), Y(325)])
    hw = lambda z: min(WB, half(z))
    s.wall('hull', [Z(p) for p in (209, 213, 218, 222, 226, 230, 233)] + span(260, 820, 18), deck_y, lambda z: float(ramp(z)) if z < Z(233) else BRIDGE, half, hw, .1)
    foot = pchip([Z(820), Z(822), Z(828), Z(838), Z(850), Z(862)], [Y(340), Y(348), Y(358), Y(364.5), Y(366.5), Y(367.5)])
    s.wall('hull', [Z(p) for p in (820, 822, 825, 828, 833, 838, 844, 850, 862)], deck_y, lambda z: float(foot(z)), half, half, .1)
    # bow bulwark
    ftop = pchip([Z(898), Z(910), Z(925), Z(940), Z(955), Z(1100), Z(1240), Z(1267)], [Y(367, 898), Y(362, 910), Y(354, 925), Y(347, 940), Y(343.5, 955), Y(334.5, 1100), Y(325, 1240), Y(323, 1267)])
    top_half = L([(898, 0, 5.78), (955, 0, 5.75), (1000, 0, 5.55), (1085, 0, 4.72), (1150, 0, 3.7), (1195, 0, 2.85), (1225, 0, 2.2), (1245, 0, 1.7), (1257, 0, 1.25), (1263, 0, .85), (1267, 0, 0)])
    hf = pchip([p[0] for p in top_half], [p[2] for p in top_half])
    fz = [z for z in rim[:, 2] if z > Z(900)]
    q = lambda z: (z - Z(898)) / (Z(1246) - Z(898))
    up = lambda z: Z(898) + (Z(1267) - Z(898)) * q(z) ** 1.0  # the top edge reaches further forward than the deck edge
    fz = [Z(898)] + fz
    for side in (1, -1):
        v = []
        for z in fz:
            zt = up(z)
            ht, back = float(hf(zt)), .12 if z > Z(1200) else 0
            v.append(((side * half(z), deck_y(z), z), (side * (half(z) + ht) / 2, (deck_y(z) + float(ftop(zt))) / 2, (z + zt) / 2), (side * ht, float(ftop(zt)), zt),
                      (side * max(0, ht - .14), float(ftop(zt)), zt - back), (side * max(0, half(z) - .14), deck_y(z), z - back)))
        for a, b in zip(v[:-1], v[1:]):
            for k in range(4):
                s.add('hull' if k < 3 else 'white', [a[k], b[k], b[k + 1], a[k + 1]], [(3, 2, 1, 0) if side > 0 else (0, 1, 2, 3)], k != 2)

    # --- decks ------------------------------------------------------------------------------------------------------
    def deck_strip(mat, z0, z1, lift=0.02, y=None):
        zs = [z0] + [z for z in rim[:, 2] if z0 < z < z1] + [z1]
        for a, b in zip(zs[:-1], zs[1:]):
            ya, yb = (y, y) if y is not None else (deck_y(a) + lift, deck_y(b) + lift)
            s.poly(mat, [(half(a) - .05, ya, a), (-half(a) + .05, ya, a), (-half(b) + .05, yb, b), (half(b) - .05, yb, b)])
    deck_strip('deck_green', rim[0, 2] + .02, Z(262))
    deck_strip('deck_green', Z(815), rim[-1, 2] - .02)
    bow_front = [(0, 0), (2.2, -.25), (3.8, -.75), (4.8, -1.15), (5.35, -1.6), (WB - .02, -2.1)]
    bow_front = rounder([(x, z) for x, z in bow_front] + [(0, -6)], 1)[:-1]
    front = [(x, Z(858) + z) for x, z in bow_front]
    outline = front + [(-x, z) for x, z in front[:0:-1]]
    port_first = sorted(outline, key=lambda p: -p[0])
    s.poly('deck_green', [(x, BRIDGE, z) for x, z in turned([(WB, Z(231)), *port_first, (-WB, Z(231))], -1)])
    s.poly('white', [(WB - .1, Y(367), Z(232)), (-WB + .1, Y(367), Z(232)), (-WB + .1, BRIDGE, Z(232)), (WB - .1, BRIDGE, Z(232))][::1])
    # rounded front of the house, from the upper deck to the top of the bridge wings
    WING = Y(262)
    for a, b in zip(port_first[:-1], port_first[1:]):
        s.add('hull', [(a[0], Y(369), a[1]), (b[0], Y(369), b[1]), (b[0], WING, b[1]), (a[0], WING, a[1])], [(3, 2, 1, 0)], True)
        i = lambda p: (p[0] * .985, p[1] - .1)
        c, d = i(a), i(b)
        s.add('white', [(c[0], NAV, c[1]), (d[0], NAV, d[1]), (d[0], WING, d[1]), (c[0], WING, c[1])], [(0, 1, 2, 3)], True)
        s.add('hull', [(a[0], WING, a[1]), (b[0], WING, b[1]), (d[0], WING, d[1]), (c[0], WING, c[1])], [(3, 2, 1, 0)])
    side_top = [S(708, 325), S(716, 320), S(724, 306), S(731, 291), S(737, 280), S(742, 269), S(749, 262), (Z(858) - 2.05, WING), (Z(858) - 2.05, Y(325))]
    side_top = [(z, y if abs(y - WING) > .2 else WING) for z, y in side_top]
    for side in (1, -1):
        s.plate('hull', side_top, side * WB, side * (WB - .1))
    s.poly('deck_grey', [(x, NAV, z) for x, z in turned([(WB - .1, Z(737)), *[(x * .985, z - .1) for x, z in port_first], (-WB + .1, Z(737))], -1)])
    s.poly('white', [(WB - .1, BRIDGE, Z(730)), (-WB + .1, BRIDGE, Z(730)), (-WB + .1, NAV, Z(737)), (WB - .1, NAV, Z(737))])

    # --- the long house on the bridge deck -----------------------------------------------------------------------------
    H = 1.85
    s.prism('white', [(H, DZ(399)), (H, Z(732)), (-H, Z(732)), (-H, DZ(399))], BRIDGE, NAV)
    s.slab('white', [(H + .12, DZ(397)), (H + .12, Z(738)), (-H - .12, Z(738)), (-H - .12, DZ(397))], NAV - .08, NAV + .02, 'deck_grey')
    s.box('white', DX(186), DX(208), BRIDGE, BRIDGE + 1.3, DZ(399), DZ(462))   # lifejacket lockers, port
    s.box('white', DX(279), DX(293), BRIDGE, BRIDGE + .95, DZ(399), DZ(462))   # life raft lockers, starboard
    for a, b in ((463, 575), (590, 648)):  # the locker seats along her starboard side
        s.slatted((DX(284), DZ(a)), (DX(284), DZ(b)), BRIDGE, (-1, 0))
    s.box('white', DX(197), DX(208), BRIDGE, BRIDGE + .9, DZ(590), DZ(648))
    s.box('white', DX(284), DX(299), BRIDGE, BRIDGE + 1.1, DZ(678), DZ(711))
    s.slatted((DX(210), DZ(391)), (DX(271), DZ(391)), BRIDGE, (0, -1))
    s.slatted((-WB + .5, DZ(650)), (-WB + .5, DZ(677)), BRIDGE, (1, 0))  # by the rail, abaft the bridge
    # forward cabins widen the house to the full breadth under the bridge
    s.box('white', DX(208), DX(284), BRIDGE, NAV - .1, DZ(679), DZ(780))
    # the plant on the after end of its roof
    pl = [S(437, 280), S(443, 260), S(449, 258), S(505, 258), S(505, 280)]
    s.plate('plant', pl, -1.45, 1.45)
    for side in (1, -1):
        for a, b in ((455, 474), (478, 497)):
            o = [(side * 1.47, Y(277), Z(a)), (side * 1.47, Y(277), Z(b)), (side * 1.47, Y(262), Z(b)), (side * 1.47, Y(262), Z(a))]
            s.poly('grille', o[::-1] if side > 0 else o)
    s.tube('plant', (0, Y(258), Z(470)), (0, Y(247), Z(470)), .3, n=10)
    s.tube('plant', (0, Y(249), Z(470)), (0, Y(246), Z(470)), .45, n=10)
    # louvred doors aft, and doors along the sides
    for side in (1, -1):
        for i in range(4):
            a = 405 + i * 16
            for m, g, x in (('trim', 0, .015), ('grille', 2.4, .03)):
                y0, y1 = (322, 284) if m == 'trim' else (296, 287)
                o = [(side * (H + x), Y(y0), Z(a + g)), (side * (H + x), Y(y0), Z(a + 14.5 - g)), (side * (H + x), Y(y1), Z(a + 14.5 - g)), (side * (H + x), Y(y1), Z(a + g))]
                s.poly(m, o[::-1] if side > 0 else o)
        for a in (612, 655):
            o = [(side * (H + .02), BRIDGE + .1, Z(a)), (side * (H + .02), BRIDGE + .1, Z(a + 14)), (side * (H + .02), BRIDGE + 2.0, Z(a + 14)), (side * (H + .02), BRIDGE + 2.0, Z(a))]
            s.poly('trim', o[::-1] if side > 0 else o)
        for a in (520, 548, 576):
            o = [(side * (H + .02), y, Z(p)) for p, y in rounded(a, BRIDGE + 1.5, .5 * K, .5, .12)]
            o = [(x, y, z) for x, y, z in o]
            s.poly('glass', o if side < 0 else o[::-1])

    # --- funnel -------------------------------------------------------------------------------------------------------
    def section(px0, px1, w, py0, py1, k=20):
        """A rounded, slightly bluff-fronted ring at this height; py runs from the after end to the forward."""
        c, a, out = (Z(px0) + Z(px1)) / 2, (Z(px1) - Z(px0)) / 2, []
        for i in range(k):
            t = 2 * math.pi * i / k
            e = 2 / 3.4
            x, z = w * math.copysign(abs(math.cos(t)) ** e, math.cos(t)), a * math.copysign(abs(math.sin(t)) ** e, math.sin(t))
            u = (z / a + 1) / 2
            out.append((x, Y(py0 + (py1 - py0) * u), c + z))
        return out
    nf = 12 if detail else 28
    rings = [section(488, 599, 1.62, 280, 280, nf), section(493.5, 595, 1.46, 248, 246, nf), section(498.5, 590, 1.3, 223, 217, nf), section(500, 588.5, 1.25, 214, 206, nf), section(505, 583, 1.05, 208, 200.5, nf)]
    for j, (a, b) in enumerate(zip(rings[:-1], rings[1:])):
        s.add(('funnel', 'funnel_band', 'funnel_upper', 'funnel_top')[j], a + b, [(i, nf + i, nf + (i + 1) % nf, (i + 1) % nf) for i in range(nf)], True)
    s.poly('black', rings[-1][::-1])
    for x in (-.45, .45):
        s.tube('black', (x, Y(206), Z(548)), (x, Y(198), Z(545)), .22, n=8)

    # --- wheelhouse -----------------------------------------------------------------------------------------------------
    sill, head, brow, roof = Y(261), Y(245.5), Y(240), Y(226)
    wl = [(1.75, Z(738)), (2.62, Z(821)), (1.6, Z(828.5)), (0, Z(831))]
    ring_ = lambda p, g, dz: [(x + (g if x else 0), z + (dz if i else -g)) for i, (x, z) in enumerate(p)]
    full = lambda p: p + [(-x, z) for x, z in p[::-1] if x]
    s.prism('white', full(wl), NAV, sill)
    lo, hi = full(wl), full(ring_(wl, .1, .16))
    for i in range(len(lo)):
        j = (i + 1) % len(lo)
        a, b, c, d = (Vector((lo[i][0], sill, lo[i][1])), Vector((lo[j][0], sill, lo[j][1])), Vector((hi[j][0], head, hi[j][1])), Vector((hi[i][0], head, hi[i][1])))
        back = lo[i][0] * lo[j][0] < 0 and lo[i][1] < Z(760)
        s.poly('white' if back else 'glass', [a, b, c, d][::-1] if (b - a).cross(d - a).dot(Vector((a.x + b.x, 0, a.z + b.z)) / 2 - Vector((0, 0, Z(785)))) < 0 else [a, b, c, d])
        if back:
            continue
        k = max(1, round((b - a).length / 1.0))
        for q_ in range(k + 1):
            s.beam('white', a.lerp(b, q_ / k), d.lerp(c, q_ / k), .13)
    s.prism('white', hi, head, brow)
    b0 = full([(2.3, Z(703)), (3.0, Z(822)), (1.9, Z(834)), (0, Z(838))])
    b1 = full([(2.05, Z(748)), (2.65, Z(816)), (1.6, Z(826)), (0, Z(830))])
    n_ = len(b0)
    s.add('white', [(x, brow - .12, z) for x, z in b0] + [(x, brow + .12, z) for x, z in b0] + [(x, roof, z) for x, z in b1],
          [(i, i + n_, (i + 1) % n_ + n_, (i + 1) % n_) for i in range(n_)] + [(i + n_, i + 2 * n_, (i + 1) % n_ + 2 * n_, (i + 1) % n_ + n_) for i in range(n_)][::1])
    fix_winding(s, 'white', 2 * n_, (0, roof - .5, Z(775)))
    s.poly('white', [(x, roof, z) for x, z in turned(b1, -1)])
    s.poly('white', [(x, brow - .12, z) for x, z in turned(b0, 1)])
    s.rail([(2.4, roof, Z(752)), (2.55, roof, Z(814)), (1.5, roof, Z(824)), (0, roof, Z(828)), (-1.5, roof, Z(824)), (-2.55, roof, Z(814)), (-2.4, roof, Z(752))], .85, 2, 1.3)
    s.box('white', -1.2, 1.2, NAV, brow, Z(690), Z(738))  # the electrical cabin behind
    # radar mast
    s.plate('mast', [S(712, 240), S(731, 240), S(727, 203), S(722, 180), S(714, 180), S(716, 203)], -.28, .28)
    s.box('mast', -.75, .75, Y(203), Y(201), Z(712), Z(752))
    s.box('mast', -.6, .6, Y(181), Y(179), Z(706), Z(740))
    s.tube('mast', (0, Y(181), Z(714)), (0, Y(112), Z(699)), .1, .05, 8)
    for y, px, w in ((152, 707, 2.6),):
        s._bar('mast', Vector((-w, Y(y), Z(px))), Vector((w, Y(y), Z(px))), .07)
    for py, px, w in ((196, 742, 2.6), (174, 738, 3.6)):
        s.tube('white', (0, Y(py + 5), Z(px)), (0, Y(py), Z(px)), .22, n=8)
        s.box('blue' if late and py == 174 else 'white', -w / 2, w / 2, Y(py), Y(py - 3.4), Z(px) - .12, Z(px) + .12)
    for px, x, top in ((757, 2.2, 104), (822, -2.4, 104)):
        s._bar('white', Vector((x, roof, Z(px))), Vector((x, Y(top), Z(px))), .05)
    s.tube('white', (0, roof, Z(786)), (0, roof + .9, Z(786)), .12, n=8)
    s.ball('steel', (0, roof + 1.05, Z(786)), .24, 8, 5)
    if era < 2010:
        s.ring('white', (0, roof + 1.2, Z(824)), .36, .04, 'z')  # direction finding loop
    else:
        s.tube('white', (1.62, NAV, Z(690)), (1.62, NAV + 2.9, Z(690)), .11, n=8)
        s.ball('white', (1.62, NAV + 3.5, Z(690)), .62, 12, 8)

    s.freeze('hull', 'hull_low', 'boot', 'white', 'funnel', 'funnel_band', 'funnel_upper', 'funnel_top')

    # --- windows, doors and marks on her side ---------------------------------------------------------------------------
    def win(side, px, py, w, h):
        s.window(side, *S(px, py), w, h, .14, .05)
    upper = [273, 316, 348, 392, 437, 481, 526, 627, 693, 737, 793]
    low = [272, 315, 347, 391, 436, 481, 537, 594, 649, 693, 738, 793, 838]
    for side in (1, -1):
        for px in upper:
            win(side, px, 345, .7, 1.02)
        for px in low:
            if not (side > 0 and px == 436):
                win(side, px, 389, .7, .85)
        for px in (770, 814):
            win(side, px, 297, .5, .68)
        for px in (90, 123, 165, 187, 231):  # ports of the crew's cabins
            for m, r in (('trim', .22), ('glass', .16)):
                s.patch(m, side, circle(*S(px, 384 + (px > 200) * 5), r, 8 if detail else 14), .02 + .012 * (m == 'glass'))
        s.window(side, *S(105, 361), .62, .6, .08, .05)
        s.patch('black', side, rounded(*S(57, 357), .5, .3, .15), .03)
        s.patch('black', side, rounded(*S(195, 369), 3.1, .24, .1), .03, 1)  # the long freeing port
        s.outline('trim', side, [S(562, 368), S(590, 368), S(590, 332), S(562, 332)])  # shell door for the gangway
        s.patch('trim', side, [S(575.6, 367), S(576.4, 367), S(576.4, 333), S(575.6, 333)], .02, 3)
        if side > 0:
            s.outline('trim', side, [S(428, 409), S(446, 409), S(446, 374), S(428, 374)])
        for px in (570, 582):
            s.patch('glass', side, circle(*S(px, 345), .14, 8 if detail else 12), .04)
        s.end = Z(862)
        for x in (2.6, 3.8):  # the cabins that look forward
            for m, g, l in (('trim', .06, .02), ('glass', 0, .032)):
                s.patch(m, 1, rounded(side * x, Y(297), .62 + 2 * g, .68 + 2 * g, .13), l, 3, 'z')
        s.window(1, side * 4.55, Y(350), .8, 1.2, .1, .05, axis='z', step=.15)
        s.end = None
        # wing dodgers and the board with her name
        s.patch('dodger', side, [S(803, 280), S(836, 280), S(836, 262.5), S(803, 262.5)], .035, .2)
        s.patch('black', side, [S(765, 269.5), S(799, 269.5), S(799, 263.5), S(765, 263.5)], .03, 3)
        s.text('white', 'SCILLONIAN III', side, *S(782, 266.5), .2, lift=.045)
        s.box('light_red' if side > 0 else 'light_green', side * WB, side * (WB + .22), Y(259), Y(256), Z(806), Z(812))
        # black rubbing strakes: one along the waterline, one high on the bow
        strake(s, side, [(861, 373.5, 0), (900, 371.5, 0), (1000, 365, 0), (1085, 360, 0), (1150, 355.5, 0), (1200, 352, 0), (1234, 349.5, 0)], .26, .34)
        s.patch('black', side, rounded(*S(1035, 355), 2.75, .3, .12), .03, 1)
        s.patch('black', side, circle(*S(1141, 343), .27, 14), .03)
        s.patch('steel', side, circle(*S(1141, 343), .15, 10), .045)
        # the anchor pocket and the anchor in it
        mouth = [S(1175, 393), S(1201, 390), S(1206, 365), S(1181, 369)]
        s.shape('black', side, mouth, .04, .3)
        for p, q in zip(mouth, mouth[1:] + mouth[:1]):
            s.beam('hull_low', s.on(side, *p, .04), s.on(side, *q, .04), .12)
        a, b = s.on(side, *S(1194, 370), .12), s.on(side, *S(1189, 386), .12)
        s.beam('steel', a, b, .17)
        for px in (1182, 1197):
            s.beam('steel', s.on(side, *S(1189, 387), .14), s.on(side, *S(px, 380), .2), .22, .16)
        s.text('lettering', 'SCILLONIAN III', side, *S(1112, 375), .52, FONT_MONO, .03, slant=.12, rise=.055)
        if era >= 1998:  # bow thruster mark
            c = S(1096, 424)
            s.outline('lettering', side, circle(*c, .42, 10 if detail else 20), .08, .03)
            for i in range(4):
                a = math.pi / 4 + i * math.pi / 2
                s.patch('lettering', side, [c, (c[0] + .32 * math.cos(a - .32), c[1] + .32 * math.sin(a - .32)), (c[0] + .32 * math.cos(a + .32), c[1] + .32 * math.sin(a + .32))], .054)
        if era in (1990, 2000):  # the house flag, a white cross on dark blue, seen as four squares
            # in 2008 it was a good deal bigger than in the 1990s
            c, fw, fh = (S(541, 235), 1.95, 1.2) if era == 2000 else (S(533, 235), 1.12, .96)
            if era == 2000:
                s.patch('white', side, rounded(*c, fw, fh, .02), .03)
            for i in (-1, 1):
                for j in (-1, 1):
                    s.patch('funnel_flag', side, rounded(c[0] + i * (fw / 4 + .05), c[1] + j * (fh / 4 + .05), fw / 2 - .1, fh / 2 - .1, .02), .045)
        if era == 1990:  # Royal Mail plate
            s.patch('light_red', side, rounded(*S(772, 314), 1.5, .42, .04), .03, 3)
        if late:
            mark(s, side, *S(790, 311.5), 2.6)
            mark(s, side, *S(560, 226), 2.3)
    # the long rubbing strake, right round the stern
    sy = pchip([Z(p) for p in (30, 120, 300, 700, 800, 900, 948)], [Y(p, q) for p, q in ((415, 30), (421, 120), (425, 300), (426, 700), (423, 800), (418.5, 900), (415.5, 948))])
    ring = []
    for p, a, b in zip(kh, np.vstack([kh[:1] * (-1, 1, 1), kh[:-1]]), np.vstack([kh[1:], kh[-1:]])):
        if p[2] < Z(946):
            n2 = Vector((b[2] - a[2], 0, a[0] - b[0])).normalized()
            y, at_ = float(sy(p[2])), Vector((p[0], 0, p[2]))
            q_ = [at_ - n2 * .25, at_ + n2 * .3, at_ + n2 * .3, at_ - n2 * .25]
            ring.append([(c.x, y + h, c.z) for c, h in zip(q_, (.05, 0, -.32, -.45))])
    for side in (1, -1):
        for a, b in zip(ring[:-1], ring[1:]):
            for k in range(3):
                s.add('black', [(side * x, y, z) for x, y, z in (a[k], b[k], b[k + 1], a[k + 1])], [(0, 1, 2, 3) if side > 0 else (3, 2, 1, 0)])
        e = [(side * x, y, z) for x, y, z in ring[-1]]
        s.poly('black', e if side < 0 else e[::-1])
    if not detail:  # mooring rollers on the bulwark, each side of the bow
        for side in (1, -1):
            for px in (1206, 1218, 1230):
                x, y, z = side * (float(hf(Z(px))) - .1), float(ftop(Z(px))), Z(px)
                s.tube('black', (x, y, z), (x, y + .2, z), .2, n=8)
    crest(s, Y(337, 1250))
    s.text('lettering', 'SCILLONIAN III', -1, 0, Y(378), .42, axis='z', lift=.04)
    s.text('lettering', 'SCILLY', -1, 0, Y(390), .34, axis='z', lift=.04)

    # --- masts ------------------------------------------------------------------------------------------------------------
    def lamp(p, m='black'):
        s.box(m, p[0] - .13, p[0] + .13, p[1] - .2, p[1] + .2, p[2] - .13, p[2] + .13)
    foot_, top_ = SX(0, 316, 325), SX(0, 288, 57)
    s.tube('mast', foot_, top_, .19, .1, 10)
    at = lambda a, b, t: tuple(a[i] + (b[i] - a[i]) * t for i in range(3))
    for side in (1, -1):
        s.tube('mast', (side * 1.1, BRIDGE, Z(284)), at(foot_, top_, .56), .11, .09, 8)
    s.beam('mast', (-1.1, Y(255), Z(289)), (1.1, Y(255), Z(289)), .1)
    for t in (.42, .72, .84, .97):
        p = at(foot_, top_, t)
        s.beam('mast', p, (0, p[1], p[2] + .42), .07)
        lamp((0, p[1] + .22, p[2] + .42))
    p = at(foot_, top_, .72)
    s._bar('mast', Vector((-1.25, p[1], p[2])), Vector((1.25, p[1], p[2])), .07)
    fb, ft = SX(0, 1163, 352), SX(0, 1145, 121)
    s.tube('mast', fb, ft, .2, .11, 10)
    for side in (1, -1):
        s.tube('mast', SX(side * 1.4, 1126, 354), at(fb, ft, .58), .12, .09, 8)
    s.box('mast', -.9, .9, Y(222, 1152), Y(220, 1152), Z(1152) - .2, Z(1152) + .3)
    for x in (-.75, .75):
        lamp((x, Y(218, 1152), Z(1152) + .1))
    s._bar('mast', Vector((-1.1, Y(152, 1150), Z(1148))), Vector((1.1, Y(152, 1150), Z(1148))), .08)
    lamp((0, Y(146, 1150), Z(1150) + .2)); lamp((0, Y(118, 1145), Z(1145)))
    if not detail:
        wires = [((0, Y(155, 1150), Z(1150)), (0, Y(322, 1262), Z(1258)))]
        for side in (1, -1):
            wires += [((side * 1.05, Y(152, 1150), Z(1148)), SX(side * 3.4, 1130, 334)), ((side * 1.2, Y(122), Z(295)), (side * 5.3, BRIDGE, Z(252))),
                      ((0, Y(125), Z(294)), (side * 5.3, BRIDGE, Z(370)))]
        for a, b in wires:
            s._bar('black', Vector(a), Vector(b), .022)
    s._bar('rail', Vector(SX(0, 1257, 324)), Vector(SX(0, 1257, 286)), .07)
    s.tube('rail', SX(0, 47, 352), SX(0, 43, 300), .05, .035, 6)

    # --- crane, stowed aft along the hatch ----------------------------------------------------------------------------------
    s.tube('crane', SX(0, 1081, 362), SX(0, 1081, 334), .8, n=16)
    s.box('black' if late else 'crane', -.85, .85, Y(334, 1081), Y(318, 1081), Z(1063), Z(1098))
    for x in (-.62, .62):
        for a, b, w in (((1060, 285), (1090, 275), .2), ((1090, 275), (1097, 281), .2), ((1097, 281), (1097, 320), .2), ((1097, 312), (1066, 313), .22), ((1067, 312), (1061, 286), .16),
                        ((1068, 312), (1077, 281), .16), ((1068, 312), (1058, 334), .2), ((1097, 300), (1078, 282), .12)):
            s.beam('crane', SX(x, *a), SX(x, *b), w)
        s.plate('crane', [S(1064, 283), S(1078, 281), S(1097, 283), S(1097, 279), S(1090, 272)], x - .05, x + .05)
        s.beam('crane', SX(x, 1062, 285), SX(x * .5, 878, 314), .16)
        s.beam('crane', SX(x, 1066, 313), SX(x, 1040, 322), .16)
        s.beam('crane', SX(x, 1040, 322), SX(x * .5, 878, 322), .16)
        for i, px in enumerate((1036, 1005, 974, 943, 912)):
            u = lambda p: x * (.5 + .5 * (p - 878) / 184)
            t, b = 314 + (285 - 314) * (px - 878) / 184, 322
            s.beam('crane', SX(u(px), px, t), SX(u(px), px, b), .1)
            if not detail:
                s.beam('crane', SX(u(px), px, b), SX(u(px + 28), px + 28, 314 - 29 * (px + 28 - 878) / 184), .07)
        s.beam('crane', SX(x, 1040, 288), SX(x, 1068, 312), .12)
    for px in (1036, 990, 943, 900):
        w = .62 * (.5 + .5 * (px - 878) / 184)
        t = 314 - 29 * (px - 878) / 184
        for y in (t, 322):
            s.beam('crane', SX(-w, px, y), SX(w, px, y), .08)
    s.plate('crane', [S(880, 312), S(860, 314), S(857, 320), S(862, 327), S(880, 323)], -.32, .32)
    s.tube('crane', SX(-.7, 1090, 276), SX(.7, 1090, 276), .28, n=10)
    s.tube('steel', SX(-.45, 1088, 301), SX(.45, 1088, 301), .34, n=12)
    s.beam('steel', SX(.2, 1066, 310), SX(.2, 975, 301), .16)
    if not detail:
        for x in (-.15, .15):
            s._bar('black', Vector(SX(x, 1090, 272)), Vector(SX(x, 868, 312)), .03)

    # --- foredeck -----------------------------------------------------------------------------------------------------------
    dy = lambda px: deck_y(Z(px))
    hatch = [(880, 965), (968, 1052)]
    for a, b in hatch:
        y0, y1 = dy(a), dy((a + b) / 2) + .85
        s.box('white', -1.87, 1.87, y0 - .1, y1, Z(a), Z(b))
        s.box('deck_grey', -1.97, 1.97, y1, y1 + .14, Z(a) - .02, Z(b) + .02)
        if not detail:
            for i in range(1, 6):
                z = Z(a) + (Z(b) - Z(a)) * i / 6
                s.box('deck_grey', -1.95, 1.95, y1 + .14, y1 + .2, z - .05, z + .05)
    if late:  # deck cargo, as in most photographs of her: a few small containers beside the hatch
        for a, x, m in ((868, 3.7, 'blue'), (868, -3.7, 'blue'), (912, -3.7, 'cargo_green')):
            if m not in s.mats:
                s.material(m, '#35523f', .6)
            box_cargo(s, m, x, dy(a) + .1, Z(a), 2.0, 2.1, 2.2, detail)
    elif era == 1977:  # crates under a brown sheet, as in the photograph of her first colours
        s.slab('tarp', [(4.9, Z(868)), (4.9, Z(925)), (2.6, Z(925)), (2.6, Z(868))], dy(880), dy(880) + 1.75)
    for side in (1, -1):
        rl = [Z(p) for p in (824, 840, 860, 880, 900, 920, 940, 955)]
        s.rail([(side * (half(z) - .1), max(deck_y(z), 0), z) for z in rl[:6]], 1.1, 3, 1.2)
        s.bitts(side * 3.3, dy(1100), Z(1100)); s.bitts(side * 1.4, dy(1200), Z(1190), s=.9); s.bitts(side * 4.7, dy(975), Z(1000))
        # windlasses
        w = (side * 1.05, dy(1143), Z(1143))
        s.box('black', w[0] - .5, w[0] + .5, w[1], w[1] + .4, w[2] - .7, w[2] + .7)
        s.tube('black', (w[0] - .55, w[1] + .75, w[2]), (w[0] + .55, w[1] + .75, w[2]), .42, n=10)
        s.tube('black', (w[0] - .75, w[1] + .75, w[2]), (w[0] + .75, w[1] + .75, w[2]), .2, n=8)
        for x, px in ((3.2, 1078), (4.6, 1035)):
            s.vent(side * x, dy(px), Z(px), 1.1, .16)
        s.box('white', side * 2.4 - .45, side * 2.4 + .45, dy(1160), dy(1160) + .8, Z(1160) - .5, Z(1160) + .5)

    # --- after well deck: seats, capstan, companion ladder ---------------------------------------------------------------------
    wy = Y(368) + .02
    for px in (118, 140, 160):
        for a, b in ((.9, 3.6), (-3.6, -.9)):
            bench(a, b, wy, Z(px))
    for side in (1, -1):
        s.bitts(side * 3.7, wy, Z(88)); s.bitts(side * 4.6, wy, Z(150), s=.9)
        s.box('white', side * 3.0 - .5, side * 3.0 + .5, wy, wy + 1.1, Z(200), Z(222))
        s.lifebuoy(side, lambda z: half(z) - .15, wy + .62, Z(180), .02)
    s.tube('black', (0, wy, Z(75)), (0, wy + .8, Z(75)), .36, .26, 12)
    s.tube('black', (0, wy + .72, Z(75)), (0, wy + .85, Z(75)), .4, n=12)
    s.stairs((.85, wy, Z(192)), (.85, BRIDGE, Z(230)), 1.35, n=10); s.stairs((-.85, wy, Z(192)), (-.85, BRIDGE, Z(230)), 1.35, n=10)

    # --- bridge deck: rails, seats, davits, boats ---------------------------------------------------------------------------------
    for side in (1, -1):
        s.rail([(side * 1.65, BRIDGE, Z(232)), (side * (WB - .08), BRIDGE, Z(232)), (side * (WB - .08), BRIDGE, Z(705))], 1.08, 4, 1.45)
        s.rail([(side * (H + .02), NAV, Z(580)), (side * (H + .02), NAV, Z(737)), (side * (WB - .3), NAV, Z(740))], 1.0, 3, 1.5)
        for px in (268, 420, 600, 690):
            s.ring('orange', (side * (WB - .16), BRIDGE + .6, Z(px)), .3, .055)
        for p, long in ((322, 1), (468, 1), (637, 1)):
            davit(s, side * DX(160), BRIDGE, DZ(p), side)
            if late and p != 468:  # winches under blue covers
                s.box('blue', side * DX(160) - .45, side * DX(160) + .5, BRIDGE + .15, BRIDGE + 1.35, DZ(p) + .25, DZ(p) + 1.35)
        if late:
            rib(s, side * 4.55, BRIDGE + .55, DZ(545))
            for p in (372, 398, 610):
                s.raft(side * 4.75, BRIDGE + .25, DZ(p), 1.25, .36)
                s.raft(side * 3.8, BRIDGE + .25, DZ(p), 1.25, .36)
        else:
            for p in (372, 618):
                s.raft(side * 4.2, BRIDGE, DZ(p), 1.25, .36)
        if side < 0 or late:
            continue
        lifeboat(s, 4.15, BRIDGE + .5, DZ(545))
    s.rail([(-1.65, BRIDGE, Z(232)), (-1.65, BRIDGE, Z(232.5))], 1.08, 4)
    dbl = lambda x0, x1, p: (bench(x0, x1, BRIDGE, DZ(p) + .3, back=1), bench(x0, x1, BRIDGE, DZ(p) - .3, back=-1))
    dbl(DX(179), DX(145), 262); bench(DX(179), DX(145), BRIDGE, DZ(290), back=1); bench(DX(195), DX(145), BRIDGE, DZ(231), back=-1)
    dbl(DX(336), DX(302), 263); bench(DX(336), DX(287), BRIDGE, DZ(231), back=-1)
    if not late:
        bench(DX(171), DX(145), BRIDGE, DZ(435), back=1); bench(DX(171), DX(145), BRIDGE, DZ(598), back=-1)
        for p in (437, 476, 515, 554, 593):
            dbl(DX(337), DX(312), p)
    for a, b in ((197, 217), (266, 286)):  # the two deck vents with a seat between
        s.box('white', DX(a), DX(b), BRIDGE, BRIDGE + 1.5, DZ(339), DZ(365))
        for z, f in ((DZ(339) - .02, 1), (DZ(365) + .02, -1)):
            o = [(DX(a) - .12, BRIDGE + .7, z), (DX(b) + .12, BRIDGE + .7, z), (DX(b) + .12, BRIDGE + 1.35, z), (DX(a) - .12, BRIDGE + 1.35, z)]
            s.poly('grille', o[::-1] if f < 0 else o)
    dbl(DX(264), DX(219), 351)
    for p in (268, 312):
        bench(DX(274), DX(207), BRIDGE, DZ(p), back=1 if p > 290 else -1)
    s.tube('white', (DX(200), BRIDGE, DZ(388)), (DX(200), BRIDGE + 1.3, DZ(388)), .3, n=10)
    s.tube('white', (DX(281), BRIDGE, DZ(388)), (DX(281), BRIDGE + 1.3, DZ(388)), .3, n=10)
    for x in (-1.3, 1.3):
        s.vent(x, NAV, Z(620), .9, .16); s.vent(x, NAV, Z(655), .7, .12)
    s.box('white', -1.1, .3, NAV, NAV + .9, Z(660), Z(680))
    ensign(s, SX(0, 43.3, 304), SX(0, 44.6, 322), 1.7)
    return s


FONT_MONO = '/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf'


def fix_winding(s, mat, count, centre):
    """Turn the last `count` faces of a material to look away from a point inside them."""
    vs, fs, _ = s.parts[mat]
    for i in range(len(fs) - count, len(fs)):
        p = [Vector(vs[k]) for k in fs[i]]
        if (p[1] - p[0]).cross(p[2] - p[0]).dot(sum(p, Vector()) / len(p) - Vector(centre)) < 0:
            fs[i] = fs[i][::-1]



def strake(s, side, pts, out, deep):
    """A square black fender that follows the plating through (px, py) points."""
    v = []
    for px, py, x in pts:
        z, y = S(px, py)
        a = None if x else s.on(side, z, y - deep / 2, 0)
        X = abs(a.x) if a is not None else x
        v.append([(side * (X - .1), y + .04, z), (side * (X + out), y, z), (side * (X + out), y - deep * .75, z), (side * (X - .1), y - deep, z)])
    for a, b in zip(v[:-1], v[1:]):
        for k in range(3):
            f = [a[k], b[k], b[k + 1], a[k + 1]]
            s.add('black', f, [(0, 1, 2, 3) if side > 0 else (3, 2, 1, 0)])
    s.poly('black', v[-1] if side < 0 else v[-1][::-1])
    s.poly('black', v[0][::-1] if side < 0 else v[0])


def crest(s, y, size=1):
    """The shield on her stem: sky and sea, a gold quarter, flowers on green, birds on blue."""
    w, h = .78 * size, 1.15 * size
    edge = lambda k: [(-w * k, y + h * .42 * k), (0, y + h * .36 * k), (w * k, y + h * .42 * k), (w * .92 * k, y - h * .1 * k), (w * .55 * k, y - h * .4 * k), (0, y - h * .6 * k),
                      (-w * .55 * k, y - h * .4 * k), (-w * .92 * k, y - h * .1 * k)]
    s.patch('crest_edge', 1, edge(1.08), .03, .08, 'z')
    k = edge(1)
    # looking at her bow her port side is on the right
    for m, right, high in (('crest_sky', -1, 1), ('crest_gold', 1, 1), ('crest_green', -1, -1), ('crest_blue', 1, -1)):
        s.patch(m, 1, clip(clip(k, lambda p: p[0] * right), lambda p: (p[1] - y) * high), .05, .08, 'z')
    up = lambda d: y + d * size
    s.patch('crest_blue', 1, [(-w * .97, up(.1)), (0, up(.1)), (0, y), (-w * .95, y)], .065, .1, 'z')
    s.patch('white', 1, [(w * .15, up(.26)), (w * .85, up(.3)), (w * .85, up(.15)), (w * .15, up(.11))], .065, .1, 'z')
    for a, b in ((-.42, -.2), (-.25, -.3), (-.36, -.36)):
        s.patch('white', 1, circle(a * size, up(b), .1 * size, 6), .065, .1, 'z')


def davit(s, x, y, z, side):
    """A slewing davit, its arm laid forward and up."""
    s.tube('davit', (x, y, z), (x, y + 1.75, z), .24, .2, 10)
    s.box('davit', x - .22, x + .22, y + 1.55, y + 2.0, z - .45, z + .3)
    s.beam('davit', (x, y + 1.8, z - .2), (x, y + 3.45, z + 4.05), .24, .3)
    s.box('davit', x - .16, x + .16, y + 3.2, y + 3.6, z + 3.95, z + 4.3)
    s.tube('steel', (x - .3, y + 1.15, z + .3), (x + .3, y + 1.15, z + .3), .2, n=8)


def rib(s, x, y, z, L=4.4):
    """An orange inflatable rescue boat."""
    for sd in (-1, 1):
        p = [(x + sd * .78, y + .35, z - L / 2), (x + sd * .78, y + .35, z + L * .18), (x + sd * .5, y + .45, z + L * .36), (x, y + .6, z + L / 2)]
        for a, b in zip(p[:-1], p[1:]):
            s.tube('orange', a, b, .23, n=8)
    s.box('orange', x - .7, x + .7, y + .1, y + .25, z - L / 2, z + L * .3)
    s.box('black', x - .2, x + .2, y + .3, y + 1.15, z - L / 2 - .2, z - L / 2 + .15)
    for d in (-1.2, 1.0):
        s.box('rail', x - .7, x + .7, y - .55, y + .12, z + d - .05, z + d + .05)


def lifeboat(s, x, y, z, L=5.2):
    """The motor rescue boat she was built with: white, a blue band and a sheet over her."""
    st = [(-L / 2, .45, .75), (-L * .4, .8, .7), (0, .98, .68), (L * .3, .7, .78), (L / 2, .03, .95)]
    for (z0, b0, h0), (z1, b1, h1) in zip(st[:-1], st[1:]):
        for sd in (1, -1):
            r = lambda zz, b, h: [(x, y, z + zz), (x + sd * b * .7, y + h * .4, z + zz), (x + sd * b * .97, y + h * .72, z + zz), (x + sd * b, y + h, z + zz), (x, y + h + .28, z + zz)]
            p, q = r(z0, b0, h0), r(z1, b1, h1)
            for k, m in enumerate(('white', 'white', 'blue', 'white')):
                f = [p[k], q[k], q[k + 1], p[k + 1]]
                s.add(m, f, [(3, 2, 1, 0) if sd > 0 else (0, 1, 2, 3)], True)
    zz, b, h = st[0]
    s.poly('white', [(x, y + h + .28, z + zz), (x + b, y + h, z + zz), (x + b * .7, y + h * .4, z + zz), (x, y, z + zz), (x - b * .7, y + h * .4, z + zz), (x - b, y + h, z + zz)])
    for d in (-1.4, 1.4):
        s.box('rail', x - .7, x + .7, y - .5, y + .2, z + d - .06, z + d + .06)


def box_cargo(s, mat, x, y, z, w, h, l, detail):
    s.box(mat, x - w / 2, x + w / 2, y, y + h, z, z + l)
    if not detail:
        for i in range(8):
            for side in (-1, 1):
                a = z + l * (i + .5) / 8
                s.box(mat, x + side * w / 2 - .03, x + side * w / 2 + .03, y + .15, y + h - .15, a - .05, a + .05)
        for i in range(8):
            a = x - w / 2 + w * (i + .5) / 8
            s.box(mat, a - .05, a + .05, y + .15, y + h - .15, z - .03, z + l + .03)


if __name__ == '__main__':
    eras = [int(a) for a in sys.argv[1:2] if a.isdigit()] or [1977, 1990, 2000, 2010]
    for e in eras:
        finish(lambda d: build(d, e), f'scillonian-iii-{e}')
