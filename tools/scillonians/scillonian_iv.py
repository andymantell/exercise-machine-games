"""Scillonian IV (Piriou, 2026). python3 scillonian_iv.py [--render DIR]

Sizes: 74.85 m over the hull vane, 12.80 m beam, 3.00 m draught (Isles of Scilly Steamship Group). Everything else is
measured by eye off the builder's published views and the trials photographs of July and October 2026, at the scale
those three figures give. S(px, py) reads a point off the side view, T(ty) a half breadth off the top view and F(fy) a
height off the end views, so each number can be checked against the picture it came from. No picture is in the model.
"""
from kit import *
from out import finish

K = 24.27  # pixels a metre in the side view: 1817 px for 74.85 m
S = lambda px, py: ((px - 990) / K, (707 - py) / K)
Z = lambda px: (px - 990) / K
Y = lambda py: (707 - py) / K
T = lambda ty: (564 - ty) / 24.0
TZ = lambda tx: Z(118 + (tx - 122) * 1744 / 1724)
F = lambda fy: (834 - fy) / 42.5
FX = lambda fx: (fx - 960) / 42.5  # front view: port is to the right

MAIN, UPPER, TOP = Y(580), Y(515), Y(452)


def build(detail=0):
    s = Ship('scillonian_iv', detail)
    s.material('hull', '#f1f2f2', 0.38)
    s.material('white', '#eff0ef', 0.45)
    s.material('bottom', '#17181a', 0.55)
    s.material('black', '#1b1c1e', 0.6)
    s.material('band', '#121417', 0.25)
    s.material('glass', '#2b363b', 0.08, 0.1)
    s.material('deck_blue', '#1d5f9c', 0.75)
    s.material('deck_grey', '#8d949a', 0.8)
    s.material('grille', '#8f8c8b', 0.8)
    s.material('trim', '#c9cdd0', 0.5)
    s.material('rail', '#e9ebec', 0.45)
    s.material('seat', '#e6e9ea', 0.55)
    s.material('steel', '#8b8a84', 0.35, 0.8)
    s.material('orange', '#e8641b', 0.5)
    s.material('red', '#c8202f', 0.5)
    s.material('flag', '#c8102e', 0.8, two_sided=True)
    s.material('flag_blue', '#12236b', 0.8, two_sided=True)
    s.material('logo_blue', '#1b69b6', 0.4)
    s.material('logo_red', '#cf2231', 0.4)
    s.material('lettering', '#14396e', 0.4)
    s.material('yellow', '#efe92a', 0.6)
    s.material('light_red', '#ff2a1a', 0.4)
    s.material('light_green', '#12d052', 0.4)

    # --- hull -------------------------------------------------------------------------------------------------------
    def line(pts):
        return [(Z(px), Y(py), b) for px, py, b in pts]
    keel = line([(118, 717, 0), (200, 730, 0), (330, 752, 0), (520, 780, 0), (700, 782, 0), (1600, 782, 0), (1798, 782, 0)])
    chine = line([(118, 717, 5.0), (200, 730, 5.4), (330, 750, 5.7), (520, 776, 5.9), (700, 778, 6.0), (1000, 778, 5.6), (1200, 778, 4.4), (1400, 778, 2.8), (1600, 778, 1.2), (1798, 778, 0)])
    wl = line([(118, 706, 5.75), (300, 706, 6.3), (520, 706, 6.4), (1000, 706, 6.4), (1200, 706, 5.95), (1350, 706, 5.0), (1500, 706, 3.55), (1650, 706, 1.9), (1798, 706, 0)])
    knuckle = line([(118, 660, 6.5), (300, 672, 6.5), (465, 687, 6.5), (800, 686, 6.5), (1000, 683, 6.5), (1280, 678, 6.42), (1400, 671, 6.2), (1500, 661, 5.8), (1600, 646, 4.9), (1700, 632, 3.4), (1780, 622, 1.7), (1842, 620, 0)])
    deck = line([(118, 580, 6.52), (400, 580, 6.52), (1200, 580, 6.5), (1300, 580, 6.44), (1350, 580, 6.37), (1400, 580, 6.29), (1450, 580, 6.19), (1500, 580, 5.98), (1550, 580, 5.62), (1600, 580, 5.17), (1650, 580, 4.62), (1700, 580, 3.94), (1748, 580, 3.19), (1784, 580, 2.48), (1808, 580, 1.94), (1836, 580, 1.17), (1852, 580, 0.55), (1862, 580, 0)])
    n = 40 if detail else 84
    s.hull([{'pts': keel, 'n': 1, 'sharp': True}, {'pts': chine, 'n': 3}, {'pts': wl, 'n': 1 if detail else 4, 'sharp': True},
            {'pts': knuckle, 'n': 2, 'sharp': True}, {'pts': deck}], nz=n, bow=1.8, mats=lambda y, z, r: 'bottom' if y < 0.02 else 'hull')
    rim = s.grid[-1]
    deck_pts = [tuple(p) for p in rim]
    # the bulb, skeg, rudders, shafts and the hull vane
    s.ball('bottom', (0, Y(747), Z(1786)), (1.05, 1.4, Z(1862) - Z(1786)), 12, 8)
    s.plate('bottom', [S(262, 782), S(700, 782), S(700, 770), S(330, 745), S(200, 731)], -0.35, 0.35)
    for side in (1, -1):
        x = side * FX(1067)
        s.tube('bottom', (x, Y(750), Z(197)), (x * 0.9, Y(762), Z(330)), 0.28, 0.4)
        s.box('bottom', x - 0.12, x + 0.12, Y(778), Y(731), Z(145), Z(175))
        s.tube('steel', (x, Y(750), Z(186)), (x, Y(750), Z(202)), 0.22, n=8)
        for k in range(4):
            a = k * math.pi / 2 + 0.3
            c, d = math.cos(a), math.sin(a)
            m = (x, Y(750), Z(197))
            s.add('steel', [(m[0] + c * .15 - d * .2, m[1] + d * .15 + c * .2, m[2] - .1), (m[0] + c * .15 + d * .2, m[1] + d * .15 - c * .2, m[2] + .1),
                            (m[0] + c * 1.15 + d * .4, m[1] + d * 1.15 - c * .4, m[2] + .15), (m[0] + c * 1.15 - d * .4, m[1] + d * 1.15 + c * .4, m[2] - .15)], [(0, 1, 2, 3), (3, 2, 1, 0)])
        s.box('bottom', side * 6.3, side * 8.05, Y(777), Y(772), Z(878), Z(900))  # stabiliser fin
    s.box('bottom', -4.9, 4.9, Y(731), Y(727), Z(46), Z(80))
    for x in (-FX(1107), 0, FX(1107)):
        s.plate('white', [S(118, 660), S(118, 688), S(60, 727), S(48, 727)], x - 0.08, x + 0.08)
    for side in (1, -1):  # the white tube frames that keep mooring lines off the vane
        a, b = (side * 2.5, Y(690), Z(47)), (side * 6.2, Y(690), Z(47))
        s.tube('white', a, b, 0.11, n=6)
        s.tube('white', a, (side * 2.5, Y(690), Z(120)), 0.11, n=6)
        s.tube('white', b, (side * 6.2, Y(690), Z(120)), 0.11, n=6)
        s.tube('white', b, (side * 4.95, Y(648), Z(120)), 0.11, n=6)

    # --- decks ------------------------------------------------------------------------------------------------------
    def deck_strip(mat, z0, z1, y, inset=0.0):
        p = [q for q in deck_pts if z0 < q[2] < z1]
        half = lambda z: float(np.interp(z, [q[2] for q in deck_pts], [q[0] for q in deck_pts])) - inset
        zs = [z0] + [q[2] for q in p] + [z1]
        for a, b in zip(zs[:-1], zs[1:]):
            s.poly(mat, [(half(a), y, a), (-half(a), y, a), (-half(b), y, b), (half(b), y, b)])
        return half
    half = deck_strip('deck_blue', Z(118), Z(330), MAIN)
    deck_strip('deck_grey', Z(1300), Z(1861.9), MAIN + 0.01)

    # The bulwark round the forecastle, leaning in from the deck edge.
    fore = [q for q in deck_pts if q[2] > Z(1592)]
    top_y = pchip([Z(1590), Z(1605), Z(1635), Z(1750), Z(1862)], [Y(580), Y(566), Y(546), Y(550), Y(556)])
    lean = pchip([Z(1590), Z(1640), Z(1862)], [0.02, 0.36, 0.30])
    for side in (1, -1):
        for a, b in zip(fore[:-1], fore[1:]):
            q = []
            for p in (a, b):
                l = float(lean(p[2]))
                q.append(((side * p[0], MAIN, p[2]), (side * max(0, p[0] - l), float(top_y(p[2])), p[2] - (l * 1.2 if p[2] > Z(1848) else 0)),
                          (side * max(0, p[0] - l - 0.18), float(top_y(p[2])), p[2] - (0.5 if p[2] > Z(1848) else 0)), (side * max(0, p[0] - 0.35), MAIN, p[2] - (0.4 if p[2] > Z(1848) else 0))))
            for k in range(3):
                f = [q[0][k], q[1][k], q[1][k + 1], q[0][k + 1]]
                s.add('hull', f, [(3, 2, 1, 0) if side > 0 else (0, 1, 2, 3)], k != 1)

    # --- the house, main deck to upper deck: flush with the side -------------------------------------------------------
    W = 6.5
    IN = 4.85  # half breadth of the after lounges, inside the two outside stairs
    for side in (1, -1):
        s.plate('white', [S(300, 580), S(1325, 580), S(1307, 503), S(1300, 515), S(345, 515)], side * W, side * (W - 0.25))
    s.box('white', -W + .2, W - .2, MAIN, UPPER, Z(345), Z(1300))
    s.box('white', -IN, IN, MAIN, UPPER - 0.25, Z(200), Z(346))
    s.slab('white', [(IN, Z(193)), (IN, Z(352)), (-IN, Z(352)), (-IN, Z(193))], UPPER - 0.28, UPPER, 'deck_blue')
    s.poly('deck_blue', [(W - .02, UPPER + .01, Z(345)), (-W + .02, UPPER + .01, Z(345)), (-W + .02, UPPER + .01, Z(1090)), (W - .02, UPPER + .01, Z(1090))])

    # --- upper deck: centre house, funnel casings ----------------------------------------------------------------------
    HP, HS = T(490), T(635)  # port and starboard walls of the centre house
    s.prism('white', [(HP, Z(545)), (HP, Z(1062)), (HS, Z(1062)), (HS, Z(545))], UPPER, TOP - 0.2)
    s.slab('white', [(HP, TZ(365)), (HP, Z(1075)), (HS, Z(1075)), (HS, TZ(365)), (T(605), TZ(351)), (T(521), TZ(351))], TOP - 0.3, TOP, 'white')
    for x in (HP - .15, HS + .15):
        for px in (385, 440, 495):
            s.tube('white', (x, UPPER, Z(px)), (x, TOP - .3, Z(px)), 0.06, n=6)
    for side in (1, -1):
        x0, x1 = side * W, side * 4.4
        s.plate('white', [S(523, 515), S(630, 515), S(626, 452), S(553, 452)], x0, x1)
        s.box('grille', side * (W + 0.02), side * (W - .1), Y(508), Y(470), Z(571), Z(622))
        for i, py in enumerate((444, 433, 424)):  # slatted cowl round the uptakes
            g = 0.12 * i
            y = Y(py)
            for q in ((x0 + side * g * .5, x0 - side * .18, Z(549 - 3 * i), Z(624 - i)), (x1 - side * g * .5, x1 + side * .18, Z(549 - 3 * i), Z(624 - i))):
                s.box('white', q[0], q[1], y - .16, y, q[2], q[3])
            s.box('white', x0, x1, y - .16, y, Z(549 - 3 * i), Z(553 - 3 * i))
            s.box('white', x0, x1, y - .16, y, Z(620 - i), Z(624 - i))
        s.tube('steel', (side * 5.15, Y(450), Z(577)), (side * 6.05, Y(383), Z(557)), 0.44, n=14)
        s.tube('steel', (side * 5.3, Y(450), Z(601)), (side * 6.1, Y(383), Z(582)), 0.16, n=8)

    # --- the bridge block ------------------------------------------------------------------------------------------------
    A, B, C, D = (6.42, *S(1097, 440)[::-1]), (6.5, *S(1212, 448)[::-1]), (5.45, *S(1238, 450)[::-1]), (4.95, *S(1268, 431)[::-1])
    E, G, H = (4.7, *S(1265, 452)[::-1]), (6.4, *S(1307, 505)[::-1]), (6.4, *S(1325, 580)[::-1])
    for side in (1, -1):
        m = lambda p: (side * p[0], p[1], p[2])
        o = lambda q: [m(p) for p in (q if side > 0 else q[::-1])]
        s.poly('white', o([(W, *S(1300, 515)[::-1]), (W, *S(1055, 515)[::-1]), (6.48, *S(1068, 475)[::-1]), A, B, G]))
        s.poly('white', o([B, C, E]))
        s.poly('white', o([B, E, G]))
        s.poly('white', o([C, D, E]))
        s.poly('white', o([G, H, (W, *S(1325, 580)[::-1]), (W, *S(1307, 505)[::-1])]))
    n2 = lambda p: (-p[0], p[1], p[2])
    s.poly('white', [n2(E), E, D, n2(D)][::-1])
    s.poly('white', [n2(G), G, E, n2(E)][::-1])
    s.poly('white', [n2(H), H, G, n2(G)][::-1])
    s.poly('white', [(-W, UPPER, Z(1055)), (W, UPPER, Z(1055)), (6.45, Y(440), Z(1092)), (-6.45, Y(440), Z(1092))][::-1])
    # wheelhouse: glass all round, leaning out to the roof
    lo = [(3.0, Y(438), Z(1082)), A, B, C, D]
    hi = [(3.0, Y(394), Z(1068)), (6.85, Y(394), Z(1080)), (6.9, Y(397), Z(1216)), (6.55, Y(399), Z(1236)), (5.25, Y(400), Z(1282))]
    ring_lo, ring_hi = lo + [n2(p) for p in lo[::-1]], hi + [n2(p) for p in hi[::-1]]
    N = len(ring_lo)
    for i in range(N):
        j = (i + 1) % N
        s.poly('glass', [ring_lo[i], ring_hi[i], ring_hi[j], ring_lo[j]][::-1])
        if not detail:  # mullions
            a0, b0, a1, b1 = (Vector(p) for p in (ring_lo[i], ring_lo[j], ring_hi[i], ring_hi[j]))
            k = max(1, round((b1 - a1).length / 1.25))
            for q in range(k):
                s.beam('black', a0.lerp(b0, q / k), a1.lerp(b1, q / k), 0.09)
    s.poly('white', [(p[0], p[1] + .02, p[2]) for p in ring_lo][::-1])
    roof = [(3.1, Z(1066)), (6.95, TZ(1093)), (7.3, TZ(1217)), (6.7, Z(1240)), (5.75, Z(1292))]
    roof = roof + [(-x, z) for x, z in roof[::-1]]
    ry = pchip([Z(1066), Z(1150), Z(1292)], [Y(377), Y(379), Y(389)])
    s.prism('white', roof, lambda z: float(ry(z)) - 0.5, lambda z: float(ry(z)), 'white')
    s.poly('white', [(x, float(ry(z)) - .5, z) for x, z in turned(roof, 1)])
    ry_ = lambda px: float(ry(Z(px)))

    s.freeze('hull', 'white', 'bottom')

    # --- windows, bands and doors ----------------------------------------------------------------------------------------
    def band(side, px, y0, y1, panes=True, step=43):
        """A black band with the panes that show in it. px runs along the bottom and top edges: (bl, br, tl, tr)."""
        bl, br, tl, tr = px
        s.patch('band', side, [S(bl, y1), S(br, y1), S(tr, y0), S(tl, y0)], 0.02, 1.5)
        if panes and not detail:
            a, b = max(bl, tl) + 6, min(br, tr) - 6
            k = max(1, round((b - a) / step))
            for i in range(k):
                p, q = a + (b - a) * i / k + 3, a + (b - a) * (i + 1) / k - 3
                s.patch('glass', side, [S(p, y1 - 3), S(q, y1 - 3), S(q, y0 + 3), S(p, y0 + 3)], 0.035, 2)
    for side in (1, -1):
        band(side, (119, 493, 119, 466), 605, 632)
        band(side, (600, 988, 600, 988), 605, 632)
        band(side, (302, 466, 325, 493), 540, 567)
        band(side, (935, 1257, 935, 1249), 540, 567)
        for px in (1106, 1164, 1222):
            s.window(side, *S(px, 615), 1.17, 1.12, .05)
        for px in (1164, 1222):
            s.window(side, *S(px, 488.5), 1.17, 1.12, .05)
        for px in (1048, 1106, 1164, 1227):
            s.patch('glass', side, circle(*S(px, 665.5), 0.2, 8 if detail else 14), 0.02)
        for px in (756, 900):  # the boarding doors
            s.patch('trim', side, rounded(*S(px, 554.5), 1.5, 2.06, .12), 0.02, 3)
            s.patch('white', side, rounded(*S(px, 554.5), 1.42, 1.98, .1), 0.03, 3)
            for d in (-10.5, 10.5):
                s.patch('glass', side, rounded(*S(px + d, 540.5), .36, .54, .06), 0.045, 3)
            s.box('white', side * W, side * (W + .28), Y(521), Y(517), Z(px - 20), Z(px + 18))
            s.box('white', side * W, side * (W + .22), Y(589), Y(583), Z(px - 20), Z(px + 20))
        s.patch('grille', side, [S(787, 580), S(829, 580), S(829, 523), S(787, 523)], 0.02, 3)
        s.patch('trim', side, [S(630, 580), S(694, 580), S(694, 540), S(630, 540)], 0.012, 3)
        s.patch('white', side, [S(631.5, 578.5), S(692.5, 578.5), S(692.5, 541.5), S(631.5, 541.5)], 0.022, 3)
        for a, b in ((408, 466), (489, 632), (777, 877), (934, 1283)):  # belting below the main deck
            s.plate('white', [S(a, 592), S(b, 592), S(b, 583), S(a, 583)], side * (W - .1), side * (W + .2))
        # the long black fender, swept up forward
        pts = [(465, 692), (700, 692), (900, 691), (1000, 690), (1100, 688), (1200, 685), (1280, 683)]
        for (a, ya), (b, yb) in zip(pts[:-1], pts[1:]):
            q = []
            for px, py in ((a, ya), (b, yb)):
                x = 6.52 if px < 1200 else 6.44
                q.append([(side * x, Y(py - 5), Z(px)), (side * (x + .42), Y(py - 4), Z(px)), (side * (x + .42), Y(py + 5), Z(px)), (side * (x - .1), Y(py + 13), Z(px))])
            f = [(q[0][k], q[1][k], q[1][k + 1], q[0][k + 1]) for k in range(3)]
            for g in f:
                s.poly('black', g[::-1] if side > 0 else g)
            for e, px in ((q[0], a), (q[1], b)):
                if px in (465, 1280):
                    s.poly('black', e if (side > 0) == (px == 465) else e[::-1])
        # anchor recess, fairleads, name and house mark
        # the anchor pocket: a dark mouth with a lip, and the anchor drawn up in it
        mouth = [S(1746, 643), S(1794, 643), S(1794, 610), S(1746, 610)]
        s.shape('black', side, mouth, 0.05, .3)
        for p, q in zip(mouth, mouth[1:] + mouth[:1]):
            s.beam('hull', s.on(side, *p, .04), s.on(side, *q, .04), .12)
        a, b = s.on(side, *S(1770, 617), .1), s.on(side, *S(1772, 636), .1)
        s.beam('steel', a, b, .16)
        for px in (1756, 1786):
            s.beam('steel', s.on(side, *S(1771, 637), .12), s.on(side, *S(px, 629), .16), .2, .14)
        s.text('lettering', 'SCILLONIAN IV', side, *S(1693, 594.5), 0.46, lift=0.025)
        for px, w in ((1701, 13), (1799, 5)):
            s.patch('black', side, [S(px - w, 579.5), S(px + w, 579.5), S(px + w, 576), S(px - w, 576)], 0.02, 1)
        mark(s, side, *S(1458.5, 622.5), 207 / K)
        # lights
        s.box('light_red' if side > 0 else 'light_green', side * W, side * (W + .4), Y(573), Y(568), Z(1277), Z(1290))
        s.box('black', side * W, side * (W + .45), Y(576), Y(573), Z(1274), Z(1290))
    # across the stern
    s.patch('band', -1, [(-6.4, Y(632)), (6.4, Y(632)), (6.4, Y(605)), (-6.4, Y(605))], 0.02, 13, 'z')
    if not detail:
        for i in range(8):
            a = -6.3 + i * 1.58
            s.patch('glass', -1, [(a + .07, Y(629)), (a + 1.51, Y(629)), (a + 1.51, Y(608)), (a + .07, Y(608))], 0.035, 3, 'z')
    s.text('lettering', 'SCILLONIAN IV', -1, 0, F(724), 0.42, axis='z')
    s.text('lettering', 'SCILLY', -1, 0, F(745), 0.22, axis='z')
    s.poly('glass', [(-IN + .1, Y(567), Z(200) - .02), (IN - .1, Y(567), Z(200) - .02), (IN - .1, Y(540), Z(200) - .02), (-IN + .1, Y(540), Z(200) - .02)][::-1])
    for x in (HP + (HS - HP) * .26, HP + (HS - HP) * .74):
        s.poly('glass', [(x - .85, Y(497), Z(545) - .02), (x + .85, Y(497), Z(545) - .02), (x + .85, Y(474), Z(545) - .02), (x - .85, Y(474), Z(545) - .02)][::-1])
    for x, sg in ((HP, 1), (HS, -1)):  # windows and doors of the centre house
        for a, b in ((630, 870),):
            q = [(x + sg * .02, Y(502), Z(a)), (x + sg * .02, Y(502), Z(b)), (x + sg * .02, Y(475), Z(b)), (x + sg * .02, Y(475), Z(a))]
            s.poly('band', q[::-1] if sg > 0 else q)
        q = [(x + sg * .02, UPPER, Z(884)), (x + sg * .02, UPPER, Z(935)), (x + sg * .02, Y(470), Z(935)), (x + sg * .02, Y(470), Z(884))]
        s.poly('trim', q[::-1] if sg > 0 else q)
    ew = [(FX(836), F(470)), (FX(886), F(470)), (FX(886), F(422)), (FX(836), F(422))]
    s.patch('glass', 1, ew, 0.03, 3, 'z')

    # --- foredeck ----------------------------------------------------------------------------------------------------------
    for a, b, h in ((1312, 1438, T(464)), (1465, 1590, T(476))):  # cargo hatches
        s.box('deck_grey', -h, h, MAIN, Y(552), Z(a) + .3, Z(b))
        s.box('deck_grey', -h - .12, h + .12, Y(552), Y(546), Z(a) + .2, Z(b) + .1)
        if not detail:
            for k in range(1, 8):
                z = Z(a) + .3 + (Z(b) - Z(a) - .3) * k / 8
                for x in (h, -h - .1):
                    s.box('deck_grey', x, x + .1, MAIN, Y(553), z - .05, z + .05)
            for z in ((Z(a) + Z(b)) / 2,):
                s.box('trim', -h, h, Y(546), Y(546) + .02, z - .03, z + .03)
    cz = Z(1655)
    s.tube('white', (0, MAIN, cz), (0, Y(520), cz), 0.86, n=16)
    s.tube('trim', (0, Y(521), cz), (0, Y(517), cz), 0.98, n=16)
    s.plate('white', [S(1636, 517), S(1668, 517), S(1668, 474), S(1660, 463), S(1640, 463)], -0.55, 0.55)
    s.plate('white', [S(1662, 464), S(1662, 473), S(1620, 480), S(1540, 492), S(1400, 474), S(1400, 465)], -0.34, 0.34)
    s.plate('white', [S(1398, 474), S(1416, 476), S(1445, 497), S(1540, 512), S(1546, 522), S(1420, 508), S(1410, 502)], -0.24, 0.24)
    s.beam('trim', (0, *S(1435, 487)[::-1]), (0, *S(1500, 491)[::-1]), 0.24)
    s.beam('trim', (0, *S(1545, 493)[::-1]), (0, *S(1630, 511)[::-1]), 0.24)
    s.tube('white', (-.3, *S(1420, 517)[::-1]), (.3, *S(1420, 517)[::-1]), 0.36, n=12)
    s.tube('white', (-.25, *S(1537, 523)[::-1]), (.25, *S(1537, 523)[::-1]), 0.4, n=12)
    s.tube('white', (0, MAIN, Z(1443)), (0, Y(512), Z(1443)), 0.22, n=10)
    s.rail([(-.5, Y(526), Z(1673)), (-.5, Y(526), Z(1690)), (.5, Y(526), Z(1690)), (.5, Y(526), Z(1673))], 1.7, 4)
    for x, z in ((1.1, 1697), (-1.1, 1697)):  # windlasses
        s.box('black', x - .75, x + .75, MAIN, MAIN + .35, Z(z) - .5, Z(z) + .5)
        s.tube('black', (x - .8, MAIN + .7, Z(z)), (x + .8, MAIN + .7, Z(z)), 0.42, n=10)
        s.tube('black', (x - .95, MAIN + .7, Z(z)), (x + .95, MAIN + .7, Z(z)), 0.22, n=8)
    for x, tx in ((3.2, 1632), (2.55, 1675), (0.55, 1775), (5.6, 1303)):
        for side in (1, -1):
            s.bitts(side * x, MAIN, TZ(tx))
    fm = Z(1853)
    s.tube('white', (0, Y(560), fm), (0, Y(438), fm), 0.1, 0.06, 8)
    s.box('black', -.13, .13, Y(441), Y(435), fm - .13, fm + .13)
    s.box('black', -.12, .12, Y(453), Y(447), fm + .1, fm + .4)
    for side in (1, -1):
        s._bar('rail', Vector((side * 1.3, Y(552), Z(1812))), Vector((0, Y(455), fm)), .05)

    # --- rails, stairs, seats, boats ---------------------------------------------------------------------------------------
    E1 = 0.08  # the rails stand just inside the deck edge
    for side in (1, -1):
        zs = np.linspace(Z(1325), Z(1592), 8)
        s.rail([(side * (half(z) - E1), MAIN, z) for z in zs], Y(556) - MAIN)
        s.rail([(side * (W - E1), MAIN, Z(296)), (side * (W - E1), MAIN, Z(120)), (0, MAIN, Z(120))], 1.05, 2, 1.6, pickets=.16)
        s.rail([(side * IN, UPPER, Z(345)), (side * IN, UPPER, Z(195)), (0, UPPER, Z(195))], 1.05, 2, 1.6, pickets=.16)
        s.rail([(side * (W - E1), UPPER, Z(352)), (side * (W - E1), UPPER, Z(530))], 1.05, 2, 1.6, pickets=.16)
        s.rail([(side * (W - E1), UPPER, Z(632)), (side * (W - E1), UPPER, Z(1056))], 1.05, 2, 1.6, pickets=.16)
        s.stairs((side * 5.65, MAIN, Z(287)), (side * 5.65, UPPER, Z(345)), 1.25, n=11)
        s.ring('orange', (side * (W - .02), Y(566), Z(246)), 0.3, 0.07)
        s.ring('orange', (side * (half(Z(1527)) + .02), Y(566), Z(1527)), 0.3, 0.07)
        for px in (973, 1032):
            s.raft(side * 5.75, Y(494), Z(px), 1.8, .43)
            
        s.raft(side * 5.75, Y(458), Z(1032), 1.6, .4)
        for x in (5.1, 6.3):
            s.box('white', side * x - .05, side * x + .05, UPPER, Y(456), Z(1030), Z(1034))
        s.box('white', side * 5.9, side * 6.35, UPPER, Y(478), Z(826), Z(833))  # embarkation davits, stowed
        s.beam('white', (side * 6.1, Y(464), Z(772)), (side * 6.1, Y(464), Z(832)), 0.2)
        s.beam('white', (side * 6.1, Y(464), Z(829)), (side * 6.1, Y(480), Z(829)), 0.22)
        s.bitts(side * 5.5, MAIN, Z(160)); s.bitts(side * 3.6, MAIN, Z(190)); s.bitts(side * 5.8, MAIN, Z(128), s=.9)
        s.box('black', side * .9 - .35, side * .9 + .35, MAIN, MAIN + .6, Z(118) + .05, Z(118) + .3)
        s.tube('black', (side * 3.6, MAIN, Z(180)), (side * 3.6, MAIN + .8, Z(180)), 0.3, n=10)
    s.rail([(HP, TOP, Z(1060)), (HP, TOP, Z(566)), (HS, TOP, Z(566)), (HS, TOP, Z(1060))], .85, 2, 1.8)
    # seats: rows as they stand on the deck plan, after terrace first
    for tx in (222, 239, 262, 282, 302, 322, 341):
        for a, b in ((458, 506), (527, 599), (620, 668)):
            s.bench(T(b), T(a), UPPER, TZ(tx))
    for tx in (395, 415, 436, 456, 477, 497, 517, 541):
        s.bench(T(705), T(657), UPPER, TZ(tx))
    for tx in (633, 653, 673, 693, 720):
        s.bench(T(705), T(670), UPPER, TZ(tx)); s.bench(T(458), T(422), UPPER, TZ(tx))
    for tx in (770, 790, 810, 830, 851, 872):
        s.bench(T(660), T(637), UPPER, TZ(tx))
    # rescue boat and its davit, port side
    bx, by, bz = 5.45, Y(489), Z(452)
    boat(s, bx, by, bz)
    s.tube('white', (3.95, UPPER, Z(440)), (3.95, Y(436), Z(440)), .16, n=8)
    s.beam('white', (3.95, Y(440), Z(440)), (5.4, Y(432), Z(446)), .2)
    # on the house top
    if not detail:
        for tx, x in ((590, T(530)), (590, T(570)), (737, T(546)), (860, T(520))):
            s.box('white', x - .3, x + .3, TOP, TOP + .75, TZ(tx) - .3, TZ(tx) + .3)
        for tx, x in ((800, T(530)), (795, T(575)), (858, T(600)), (990, T(540)), (925, T(515))):
            s.vent(x, TOP, TZ(tx), .9, .12)
        s.tube('red', (T(585), TOP, Z(1082)), (T(585), TOP + .8, Z(1082)), .08, n=6)
    s.stairs((T(643), UPPER, Z(985)), (T(643), TOP, Z(1045)), 1.0)
    r0 = T(505)
    for i in range(24):  # WINCH ONLY circle
        a, b = 2 * math.pi * i / 24, 2 * math.pi * (i + 1) / 24
        c = TZ(672)
        s.poly('yellow', [(r * math.cos(t), TOP + .02, c + r * math.sin(t)) for r, t in ((r0, a), (r0, b), (r0 - .28, b), (r0 - .28, a))])
    s.poly('yellow', [(x, TOP + .02, TZ(672) + z) for x, z in turned(circle(0, 0, .48), -1)])

    # --- mast ------------------------------------------------------------------------------------------------------------------
    base = ry_(1140)
    s.plate('black', [(Z(1128), base), (Z(1153), base), (Z(1147), Y(355)), (Z(1141), Y(340)), (Z(1124), Y(322)), (Z(1104), Y(268)), (Z(1098), Y(268)), (Z(1117), Y(328))], -.33, .33)
    s.plate('black', [S(1140, 330), S(1107, 336), S(1107, 333), S(1118, 327), S(1175, 327), S(1175, 330), S(1150, 337)], -.3, .3)
    s.plate('black', [S(1138, 366), S(1184, 358), S(1184, 355), S(1140, 357)], -.3, .3)
    for py, px in ((330, 1119), (283, 1108)):
        s.beam('black', (-2.8, Y(py) + .1, Z(px)), (2.8, Y(py) + .1, Z(px)), .16, .22)
        for x in (-2.75, 2.75):
            s.box('light_red', x - .1, x + .1, Y(py) + .2, Y(py) + .38, Z(px) - .1, Z(px) + .1)
    s.box('black', -.65, .65, Y(269), Y(266), Z(1094), Z(1109))
    for px, py, L in ((1167, 320, 3.8), (1179, 350, 2.6)):  # radars
        s.box('white', -.35, .35, Y(py + 6), Y(py - 3), Z(px) - .3, Z(px) + .3)
        s.box('white', -L / 2, L / 2, Y(py - 4), Y(py - 9), Z(px) - .13, Z(px) + .13)
    for side in (1, -1):
        s.tube('white', (side * 6.45, ry_(1100), Z(1098)), (side * 6.45, ry_(1100) + .5, Z(1098)), .1, n=6)
        s.ball('white', (side * 6.45, ry_(1100) + .75, Z(1098)), .42, 10, 6)
        for px in (1112, 1250):
            s.box('white', side * 2.6 - .25, side * 2.6 + .25, ry_(px), ry_(px) + .3, Z(px) - .15, Z(px) + .15)
        s._bar('rail', Vector((side * 1.5, ry_(1090), Z(1085))), Vector((side * 1.5, ry_(1090) + 3.2, Z(1085))), .04)
    # ensign
    s._bar('rail', Vector((.4, MAIN + 1, Z(120))), Vector((.4, Y(515), Z(103))), .05)
    ensign(s, (.4, Y(516), Z(103)), (.4, Y(536), Z(109)), 1.75)
    return s


def mark(s, side, z, y, w, mats=('logo_blue', 'logo_red')):
    """The Steamship Company's mark of four swept bars, w metres wide, drawn from the ship's side."""
    # the blue bars come first reading from the left, on either side of the ship
    k = w / 207
    top = lambda o: [(z + (px - 103.5) * (k if side < 0 else -k), y - (py - 19.5) * k) for px, py in rounder(o)]
    blue = [[(41, 8), (60, 1), (82, -2), (106, 1), (130, 8), (106, 20), (88, 10), (66, 6)],
            [(0, 24), (24, 14), (48, 13), (72, 16), (94, 24), (71, 37), (55, 26), (30, 22)]]
    red = [[(116, 22), (140, 11), (165, 14), (207, 11), (186, 20), (160, 23)], [(80, 39), (104, 27), (135, 30), (183, 26), (160, 37), (130, 40)]]
    for col, shapes in zip(mats, (blue, red)):
        for sh in shapes:
            s.shape(col, side, top(sh))


def boat(s, x, y, z, L=4.6):
    """The orange rescue boat."""
    st = [(-L / 2, .85, .85), (-L / 4, .95, .8), (L / 6, .9, .82), (L / 2.6, .55, .95), (L / 2, .05, 1.15)]
    for (z0, b0, h0), (z1, b1, h1) in zip(st[:-1], st[1:]):
        for sd in (1, -1):
            q = [(x, y + .1, z + z0), (x, y + .1 + (h1 - .8), z + z1), (x + sd * b1, y + h1, z + z1), (x + sd * b0, y + h0, z + z0)]
            m = [(x + sd * b0 * .75, y + .35, z + z0), (x + sd * b1 * .75, y + .4 + (h1 - .8), z + z1)]
            for f in ([q[0], q[1], m[1], m[0]], [m[0], m[1], q[2], q[3]]):
                s.poly('orange', f[::-1] if sd > 0 else f)
        s.poly('orange', [(x + b0, y + h0, z + z0), (x - b0, y + h0, z + z0), (x - b1, y + h1, z + z1), (x + b1, y + h1, z + z1)])
    s.poly('orange', [(x - .85, y + .85, z - L / 2), (x + .85, y + .85, z - L / 2), (x + .64, y + .35, z - L / 2), (x, y + .1, z - L / 2), (x - .64, y + .35, z - L / 2)])
    s.box('orange', x - .5, x + .5, y + .85, y + 1.2, z + .6, z + 1.4)
    s.box('black', x - .22, x + .22, y + .6, y + 1.5, z - L / 2 - .45, z - L / 2)


def ensign(s, hoist_top, hoist_foot, fly):
    """A Red Ensign streaming aft, with a ripple in it. The Union in the canton is simplified to its field and cross."""
    a, b = Vector(hoist_top), Vector(hoist_foot)
    n = 6
    p = lambda u, v: a.lerp(b, v) + Vector((.16 * math.sin(u * 5) * u, -.25 * u, -fly * u))
    for i in range(n):
        u0, u1 = i / n, (i + 1) / n
        for v0, v1 in ((0, .5), (.5, 1)):
            s.add('flag_blue' if v0 == 0 and u1 <= .51 else 'flag', [p(u0, v0), p(u1, v0), p(u1, v1), p(u0, v1)], [(0, 1, 2, 3)], True)


if __name__ == '__main__':
    finish(build, 'scillonian-iv')
