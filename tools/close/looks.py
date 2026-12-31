# The surfaces of the Par Beach models. Colours are read off the photograph from Cruthers Hill and given as light sent back (linear).
P = 3.14159 / 2
def rust(p): c = p.scan('rust_coarse_01', 1.3); return p.tint(c, 0.9, 0.75), p.lerp(0.5, p.scan('rust_coarse_01', 1.3, 'rough'), 0.9), 0.15, p.m('MULTIPLY', p.scan('rust_coarse_01', 0.5, 'height'), 0.002)
def redsteel(p):  # red lead gone to rust
    r = rust(p); f = p.ramp(p.noise(5, 8, 0.7), 0.42, 0.6); return p.mix(f, (0.2, 0.035, 0.022), r[0]), p.lerp(f, 0.55, r[1]), 0.1, p.m('MULTIPLY', f, 0.0008)
def galv(p): c = p.ramp(p.noise(30, 3, 0.8), 0.3, 0.7); r = p.ramp(p.noise(9, 8, 0.75, shift=3), 0.6, 0.72); return p.mix(r, p.mix(c, (0.33, 0.34, 0.35), (0.5, 0.51, 0.52)), (0.2, 0.085, 0.03)), p.lerp(c, 0.42, 0.6), p.lerp(r, 0.85, 0.1), 0.0
def steel(p): return (0.62, 0.62, 0.61), p.lerp(p.noise(14, 6), 0.18, 0.42), 1.0, 0.0
def rubber(p): d = p.ramp(p.noise(6, 8, 0.7), 0.35, 0.75); return p.mix(d, (0.012, 0.012, 0.013), (0.075, 0.066, 0.052)), p.lerp(d, 0.62, 0.92), 0.0, p.m('MULTIPLY', p.noise(120, 2), 0.0006)
def black(p): return (0.015, 0.016, 0.018), 0.45, 0.0, 0.0
def timber(p): c = p.scan('weathered_planks', 1.6, turn=(0, 0, P)); return p.tint(c, 0.6, 1.5), 0.8, 0.0, p.m('MULTIPLY', p.scan('weathered_planks', 1.6, 'height', turn=(0, 0, P)), 0.004)
def rope(p): return (0.04, 0.13, 0.32), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003)
def grime(p, much=0.5): return p.m('MULTIPLY', p.ramp(p.m('ADD', p.nook(0.12), p.m('MULTIPLY', p.noise(7, 8, 0.7), 0.6)), 0.45, 0.95), much)

def gloss(col, streak=0.35, chalk=0.25, much=0.25, under=(0.32, 0.26, 0.19), rough=0.2, planks=None):  # boat paint: brushed on, chalked by the sun, streaked by rain, chipped at the edges
    def f(p):
        fade = p.ramp(p.noise(1.1, 5, 0.6), 0.35, 0.75); run = p.m('MULTIPLY', p.ramp(p.noise(9, 5, 0.65, (1, 1, 0.09)), 0.52, 0.8), streak); pale = tuple(min(1, c * 0.75 + 0.14) for c in col)
        c = p.mix(p.m('MULTIPLY', fade, chalk), col, pale); c = p.mix(run, c, tuple(v * 0.42 + 0.02 for v in col)); c = p.mix(grime(p), c, (0.06, 0.05, 0.035)); c = p.mix(p.m('MULTIPLY', p.ramp(p.nook(0.03), 0.25, 0.6), 0.75), c, tuple(v * 0.2 + 0.004 for v in col)); h = p.m('MULTIPLY', p.noise(60, 3, 0.6, (0.12, 1, 1)), 0.0004)
        if planks: h = p.m('SUBTRACT', h, p.m('MULTIPLY', p.ramp(p.m('PINGPONG', p.m('ADD', p.sep[2], p.m('MULTIPLY', p.m('POWER', p.sep[0], 2.0), -0.028)), planks / 2), 0.006, 0.0), 0.0012))
        r = p.lerp(fade, rough, rough + 0.28); r = p.m('ADD', r, p.m('MULTIPLY', run, 0.3)); return p.worn(c, r, h, under, much=much)
    return f

def hull(top, band, bottom, line):  # three paints, parted by lines that rise with the sheer: line(p) is a height above the lower line
    def f(p):
        a, b, c = gloss(top, 0.5, 0.35, 0.3, planks=0.16)(p), gloss(band, 0.6, 0.1, 0.3)(p), gloss(bottom, 0.2, 0.7, 0.45, (0.12, 0.09, 0.06), 0.55, planks=0.16)(p); z = p.m('ADD', line(p), p.m('MULTIPLY', p.m('SUBTRACT', p.noise(5), 0.5), 0.012)); u, v = p.ramp(z, -0.002, 0.002), p.ramp(z, 0.063, 0.067)
        return p.mix(v, p.mix(u, c[0], b[0]), a[0]), p.lerp(v, p.lerp(u, c[1], b[1]), a[1]), 0.0, p.lerp(v, p.lerp(u, c[3], b[3]), a[3])
    return f

def boards(p):  # tarred boards gone brown, each its own shade
    c = p.scan('black_painted_planks', 1.6); own = p.n('ShaderNodeNewGeometry').outputs['Random Per Island']; h = p.m('MULTIPLY', p.scan('black_painted_planks', 1.6, 'height'), 0.002); grain = p.noise(40, 5, 0.7, (1, 1, 0.04)); w = p.scan('weathered_planks', 1.7)
    k = p.mix(0.5, p.tint(c, 0.4, 1.0), p.mix(1.0, w, (0.34, 0.18, 0.13), 'MULTIPLY')); k = p.mix(p.m('MULTIPLY', own, 0.45), k, (0.075, 0.042, 0.028)); k = p.mix(p.m('MULTIPLY', grain, 0.35), k, (0.02, 0.012, 0.01)); foot = p.ramp(p.sep[2], 0.7, 0.05); k = p.mix(p.m('MULTIPLY', foot, p.noise(5)), k, (0.09, 0.1, 0.055))
    return k, p.lerp(grain, 0.62, 0.85), 0.0, p.m('ADD', h, p.m('MULTIPLY', grain, 0.0014))
def dash(p):  # white cement dash, green at the foot and streaked under the eaves
    run = p.ramp(p.noise(7, 6, 0.7, (1, 1, 0.12)), 0.5, 0.85); foot = p.m('MULTIPLY', p.ramp(p.sep[2], 0.75, 0.0), p.ramp(p.noise(6, 8, 0.7), 0.3, 0.65)); c = p.mix(p.m('MULTIPLY', run, 0.45), p.tint(p.scan('white_stucco', 2), 1.0, 0.95), (0.3, 0.3, 0.27)); c = p.mix(p.m('MULTIPLY', foot, 0.8), c, (0.1, 0.12, 0.06)); c = p.mix(grime(p, 0.6), c, (0.12, 0.12, 0.1))
    return c, 0.9, 0.0, p.m('ADD', p.m('MULTIPLY', p.scan('white_stucco', 0.7, 'height'), 0.006), p.m('MULTIPLY', p.noise(70, 3), 0.004))
def felt(p):  # brown roof sheets, weathered in runs, spotted with lichen
    run = p.noise(5, 7, 0.7, (4, 0.35, 0.35)); spot = p.ramp(p.m('ADD', p.noise(16, 8, 0.75), p.m('MULTIPLY', p.noise(1.3, 3), 0.5)), 0.86, 0.92); c = p.mix(run, (0.085, 0.058, 0.045), (0.2, 0.155, 0.125)); c = p.mix(spot, c, (0.33, 0.33, 0.27)); c = p.mix(grime(p, 0.7), c, (0.03, 0.026, 0.02))
    return c, 0.82, 0.0, p.m('ADD', p.m('MULTIPLY', p.noise(180, 3), 0.0012), p.m('MULTIPLY', spot, 0.0012))
def lichen(p):  # the orange that grows along a ridge
    n = p.noise(13, 9, 0.72); f = p.ramp(n, 0.36, 0.5); g = p.ramp(p.noise(40, 6, 0.7, shift=5), 0.4, 0.65); c = p.mix(f, (0.22, 0.2, 0.17), p.mix(g, (0.5, 0.2, 0.022), (0.6, 0.34, 0.07))); return p.mix(grime(p, 0.5), c, (0.07, 0.05, 0.03)), 0.95, 0.0, p.m('MULTIPLY', p.m('ADD', f, p.m('MULTIPLY', g, 0.5)), 0.005)
def verge(p):  # pale board edges, the orange creeping down from the ridge
    f = p.ramp(p.m('ADD', p.noise(9, 9, 0.75), p.m('MULTIPLY', p.m('SUBTRACT', p.sep[2], 3.6), 0.28)), 0.5, 0.62); l = lichen(p); c = p.mix(p.noise(8, 8, 0.7), (0.5, 0.48, 0.42), (0.16, 0.14, 0.11)); return p.mix(f, c, l[0]), 0.9, 0.0, p.m('MULTIPLY', f, 0.004)
def upvc(p): return p.mix(grime(p, 0.8), (0.72, 0.73, 0.71), (0.16, 0.15, 0.11)), 0.28, 0.0, 0.0
def glass(p): return p.mix(p.ramp(p.noise(2.5, 3, 0.5, (6, 6, 0.3)), 0.45, 0.6), (0.014, 0.045, 0.042), (0.03, 0.1, 0.092)), 0.04, 0.0, 0.0  # green curtains close behind
def white(p): return gloss((0.72, 0.73, 0.71), 0.35, 0.1, 0.3)(p)
def grey(p): return gloss((0.16, 0.17, 0.18), 0.2, 0.3, 0.3, rough=0.5)(p)
def concrete(p): return p.mix(p.noise(6, 8), (0.2, 0.19, 0.16), (0.4, 0.38, 0.33)), 0.95, 0.0, p.m('MULTIPLY', p.noise(50, 5), 0.004)
def cowl(p): return p.mix(grime(p, 0.5), (0.46, 0.48, 0.5), (0.06, 0.055, 0.05)), p.lerp(p.noise(5), 0.16, 0.34), 0.6, 0.0

def inside(col, dirt=0.6): return lambda p: (lambda g: (p.mix(p.m('MULTIPLY', p.ramp(p.m('ADD', p.noise(5, 8, 0.7), p.m('MULTIPLY', p.up(), 0.15)), 0.5, 0.8), dirt), g[0], (0.13, 0.1, 0.07)), p.m('ADD', g[1], 0.2), 0.0, g[3]))(gloss(col, 0.1, 0.4, 0.45, rough=0.45)(p))
def pane(p): return p.mix(p.ramp(p.noise(6, 6, 0.7), 0.4, 0.8), (0.03, 0.036, 0.038), (0.09, 0.095, 0.09)), p.lerp(p.noise(5, 5), 0.03, 0.14), 0.0, 0.0

def redoxide(p):  # brushed-on red over steel, gone at the edges
    c, r, _, h = gloss((0.27, 0.035, 0.022), 0.4, 0.4, 0.55, rough=0.45)(p); q = rust(p); f = p.ramp(p.noise(6, 8, 0.72), 0.55, 0.68); return p.mix(f, c, q[0]), p.lerp(f, r, q[1]), 0.05, p.m('ADD', h, p.m('MULTIPLY', f, 0.0006))
def cloth(col):  # canvas or tarpaulin: matt, dusty where it lies flat, mildewed in the folds
    def f(p): d = p.m('MULTIPLY', p.ramp(p.m('ADD', p.noise(4, 7, 0.7), p.m('MULTIPLY', p.up(), 0.2)), 0.5, 0.95), 0.4); c = p.mix(d, col, (0.3, 0.3, 0.27)); return p.mix(grime(p, 0.6), c, (0.03, 0.035, 0.03)), 0.72, 0.0, p.m('ADD', p.m('MULTIPLY', p.noise(260, 2), 0.0006), p.m('MULTIPLY', p.noise(9, 4), 0.012))
    return f
def zinc(p): g = galv(p); return p.mix(grime(p, 0.6), p.mix(0.5, g[0], (0.33, 0.36, 0.38)), (0.09, 0.08, 0.06)), g[1], 0.6, g[3]

# ---- for buildings
def own(p): return p.n('ShaderNodeNewGeometry').outputs['Random Per Island']
def granite(p):  # Scilly's granite in a wall: each stone its own shade of buff and grey, speckled, with grey and white lichen
    o = own(p); fine = p.noise(150, 3, 0.8); c = p.mix(p.ramp(o, 0.15, 0.85), (0.17, 0.155, 0.135), (0.36, 0.285, 0.2)); c = p.mix(p.ramp(p.m('FRACT', p.m('MULTIPLY', o, 7.3)), 0.7, 0.95), c, (0.27, 0.25, 0.225)); c = p.mix(p.ramp(fine, 0.35, 0.7), p.mix(1.0, c, (0.55, 0.52, 0.5), 'MULTIPLY'), p.mix(1.0, c, (1.3, 1.27, 1.22), 'MULTIPLY'))
    c = p.mix(p.m('MULTIPLY', p.ramp(p.noise(5, 7, 0.7), 0.4, 0.75), 0.5), c, p.tint(p.scan('lichen_rock', 1.1), 0.7, 0.75)); spot = p.ramp(p.m('ADD', p.noise(22, 8, 0.78, shift=4), p.m('MULTIPLY', p.noise(1.8, 3), 0.4)), 0.8, 0.86); c = p.mix(p.m('MULTIPLY', spot, 0.8), c, (0.42, 0.42, 0.36))
    return p.mix(grime(p, 0.5), c, (0.055, 0.052, 0.036)), 0.93, 0.0, p.m('ADD', p.m('MULTIPLY', p.scan('lichen_rock', 0.6, 'height'), 0.02), p.m('MULTIPLY', p.noise(60, 5, 0.75), 0.006))
def mortar(p): n = p.noise(9, 8, 0.7); return p.mix(grime(p, 0.45), p.mix(n, (0.17, 0.15, 0.12), (0.33, 0.285, 0.225)), (0.06, 0.06, 0.04)), 0.97, 0.0, p.m('ADD', p.m('MULTIPLY', n, 0.02), p.m('MULTIPLY', p.noise(90, 4), 0.005))
def pointed(stone, bed, much=0.5):  # stones with their pointing spread over their edges, more here, less there. For walls laid with rag. much: how far in it reaches, 0 to 1
    def f(p):
        g, b = stone(p), bed(p); e = p.n('ShaderNodeAttribute'); e.attribute_name = 'edge'; e = e.outputs['Fac']; n = p.m('ADD', p.m('MULTIPLY', p.noise(5, 3, 0.5, shift=6), 0.9), p.m('MULTIPLY', p.noise(38, 7, 0.75, shift=3), 0.7)); k = p.ramp(p.m('SUBTRACT', p.m('ADD', p.m('MULTIPLY', n, 1.3), much - 0.95), e), -0.05, 0.13)
        return p.mix(k, g[0], b[0]), 0.95, 0.0, p.m('ADD', p.m('MULTIPLY', p.m('SUBTRACT', 1.0, k), g[3]), p.m('MULTIPLY', k, p.m('ADD', b[3], 0.004)))
    f.open = 0.75; return f
def warm(low, high, dark=0.25):  # granite dry in the light: buff, grey and brown, no two stones alike, speckled; low and high: the stones' plain colours at either end. dark: how many are much darker or redder than the rest
    def f(p):
        o = own(p); q = lambda k: p.m('FRACT', p.m('MULTIPLY', o, k)); c = p.mix(p.ramp(o, 0.1, 0.9), low, high); c = p.mix(p.ramp(q(7.3), 0.0, 1.0), p.mix(1.0, c, (0.8, 0.8, 0.82), 'MULTIPLY'), p.mix(1.0, c, (1.12, 1.1, 1.06), 'MULTIPLY')); c = p.mix(p.ramp(q(13.7), 1 - dark, 1.0), c, p.mix(1.0, c, (0.8, 0.66, 0.5), 'MULTIPLY'))
        wide, mid, fine = p.noise(7, 6, 0.65, shift=8), p.noise(34, 7, 0.78, shift=1), p.noise(170, 3, 0.8); c = p.mix(p.ramp(wide, 0.3, 0.7), p.mix(1.0, c, (0.74, 0.7, 0.64), 'MULTIPLY'), p.mix(1.0, c, (1.15, 1.15, 1.14), 'MULTIPLY')); c = p.mix(p.m('MULTIPLY', p.ramp(mid, 0.54, 0.34), 0.72), c, p.mix(1.0, c, (0.42, 0.4, 0.37), 'MULTIPLY')); c = p.mix(p.ramp(fine, 0.35, 0.7), p.mix(1.0, c, (0.72, 0.7, 0.68), 'MULTIPLY'), p.mix(1.0, c, (1.2, 1.19, 1.17), 'MULTIPLY'))
        spot = p.ramp(p.m('ADD', p.noise(24, 8, 0.78, shift=4), p.m('MULTIPLY', p.noise(1.8, 3), 0.4)), 0.82, 0.88); c = p.mix(p.m('MULTIPLY', spot, 0.6), c, (0.5, 0.49, 0.43)); return p.mix(grime(p, 0.3), c, (0.09, 0.082, 0.062)), 0.93, 0.0, p.m('ADD', p.m('MULTIPLY', p.scan('lichen_rock', 0.6, 'height'), 0.018), p.m('MULTIPLY', mid, 0.012))
    return f
def lime(c, stain=0.3):  # pale old pointing, sandy, stained by the rain. c: its plain colour
    def f(p): n = p.noise(9, 8, 0.7); k = p.mix(n, tuple(v * 0.72 for v in c), tuple(min(1, v * 1.22) for v in c)); k = p.mix(p.m('MULTIPLY', p.ramp(p.noise(2.2, 6, 0.7, shift=11), 0.45, 0.7), stain), k, tuple(v * 0.45 for v in c)); return p.mix(grime(p, 0.25), k, (0.1, 0.095, 0.07)), 0.97, 0.0, p.m('ADD', p.m('MULTIPLY', n, 0.008), p.m('MULTIPLY', p.noise(110, 4), 0.004))
    f.open = 0.75; return f
def band(p):  # old concrete, pocked, with stains run down it
    n, run = p.noise(4, 8, 0.7), p.ramp(p.noise(8, 6, 0.7, (1, 1, 0.12)), 0.48, 0.8); c = p.mix(n, (0.2, 0.175, 0.14), (0.4, 0.36, 0.3)); c = p.mix(p.m('MULTIPLY', run, 0.5), c, (0.1, 0.09, 0.07)); spot = p.ramp(p.noise(26, 8, 0.75), 0.6, 0.68); return p.mix(p.m('MULTIPLY', spot, 0.6), c, (0.44, 0.43, 0.36)), 0.95, 0.0, p.m('ADD', p.m('MULTIPLY', n, 0.008), p.m('MULTIPLY', p.noise(110, 4), 0.004))
def sheeting(low, high, start=0.0):  # corrugated cement, gone brown and black in the hollows, spotted with lichen
    def f(p):
        run = p.noise(5, 7, 0.7, (5, 0.35, 0.35)); c = p.mix(p.ramp(run, 0.25, 0.75), low, high); wave = p.m('MULTIPLY', p.m('ADD', p.m('COSINE', p.m('MULTIPLY', p.m('SUBTRACT', p.sep[0], start), 43.036)), 1.0), 0.5); c = p.mix(p.m('MULTIPLY', p.ramp(p.m('SUBTRACT', wave, p.m('MULTIPLY', p.noise(3, 6), 0.35)), 0.42, -0.1), 0.85), c, tuple(v * 0.3 for v in low)); # dirt lies in the troughs
        c = p.mix(p.m('MULTIPLY', p.ramp(p.nook(0.09), 0.12, 0.5), 0.72), c, tuple(v * 0.22 for v in low)); wide = p.noise(0.9, 4)
        a = p.ramp(p.m('ADD', p.noise(30, 8, 0.78), p.m('MULTIPLY', wide, 0.5)), 0.86, 0.92); b = p.ramp(p.m('ADD', p.noise(17, 9, 0.78, shift=7), p.m('MULTIPLY', p.noise(1.3, 3, shift=2), 0.5)), 0.93, 0.98); c = p.mix(p.m('MULTIPLY', a, 0.75), c, (0.5, 0.48, 0.41)); c = p.mix(p.m('MULTIPLY', b, 0.8), c, (0.05, 0.047, 0.04))
        return c, 0.93, 0.0, p.m('ADD', p.m('MULTIPLY', p.noise(170, 3), 0.0015), p.m('MULTIPLY', a, 0.0015))
    return f
def ridge(x):  # the same, with orange lichen thickening towards the sea from about x metres on (0: a little everywhere)
    def f(p):
        l = lichen(p); c = sheeting((0.27, 0.24, 0.2), (0.46, 0.41, 0.34))(p); far = p.m('MULTIPLY', p.m('SUBTRACT', p.sep[0], x), 0.05) if x else -0.16; g = p.ramp(p.m('ADD', p.noise(8, 9, 0.75, shift=9), far), 0.52, 0.62); return p.mix(g, c[0], l[0]), 0.94, 0.0, p.m('ADD', c[3], p.m('MULTIPLY', g, 0.004))
    return f
def silver(much):  # bare boards gone grey in the weather, dark in the grain. much: how pale
    def f(p):
        c = p.tint(p.scan('weathered_planks', 1.5), 0.25, 1.9); g = p.noise(55, 6, 0.72, (1, 1, 0.035)); k = p.mix(0.55, c, p.mix(g, (0.2, 0.2, 0.19), (0.62, 0.62, 0.6))); k = p.mix(1.0, k, p.mix(own(p), (0.72 * much,) * 3, (1.05 * much, 1.03 * much, 1.0 * much)), 'MULTIPLY')
        k = p.mix(p.m('MULTIPLY', p.ramp(g, 0.42, 0.3), 0.7), k, (0.035, 0.032, 0.028)); k = p.mix(p.m('MULTIPLY', p.ramp(p.sep[2], 0.45, -0.3), p.ramp(p.noise(5, 7), 0.3, 0.6)), k, (0.075, 0.085, 0.05)); return p.mix(grime(p, 0.7), k, (0.04, 0.038, 0.03)), 0.88, 0.0, p.m('ADD', p.m('MULTIPLY', g, 0.0028), p.m('MULTIPLY', p.scan('weathered_planks', 1.5, 'height'), 0.002))
    return f
def ply(p):  # a sheet of plywood, orange still, greying where the rain runs
    g = p.noise(16, 6, 0.65, (1, 1, 0.07)); run = p.ramp(p.noise(4, 8, 0.72, (1, 1, 0.25), 3), 0.42, 0.72); c = p.mix(g, (0.13, 0.06, 0.028), (0.3, 0.165, 0.08)); c = p.mix(p.m('MULTIPLY', run, 0.75), c, (0.27, 0.25, 0.22)); return p.mix(grime(p, 0.6), c, (0.05, 0.04, 0.03)), 0.8, 0.0, p.m('MULTIPLY', g, 0.0012)
def plastic(p):  # moulded polythene, scuffed along the keel, chalked by the sun; white, to be coloured where it is placed
    d = p.ramp(p.noise(3, 8, 0.7), 0.45, 0.8); s = p.ramp(p.noise(26, 6, 0.75, (0.12, 1, 1)), 0.55, 0.75); low = p.ramp(p.sep[2], 0.16, 0.02); c = p.mix(p.m('MULTIPLY', d, 0.25), (0.86, 0.86, 0.86), (0.62, 0.62, 0.6)); c = p.mix(p.m('MULTIPLY', p.m('MULTIPLY', s, low), 0.4), c, (0.55, 0.55, 0.53)); return p.mix(grime(p, 0.7), c, (0.2, 0.18, 0.14)), p.lerp(d, 0.3, 0.55), 0.0, p.m('MULTIPLY', s, p.m('MULTIPLY', low, -0.0008))
def webbing(p): return p.mix(p.noise(8, 6), (0.02, 0.021, 0.024), (0.06, 0.06, 0.062)), 0.85, 0.0, p.m('MULTIPLY', p.noise(220, 2), 0.0008)
def skippaint(much):  # thick yellow on plate steel: knocked, scraped along its length, rust weeping from every scar
    def f(p):
        fade = p.ramp(p.noise(2, 6, 0.65), 0.35, 0.75); weep = p.m('MULTIPLY', p.ramp(p.noise(11, 6, 0.7, (1, 1, 0.07)), 0.55, 0.8), 0.55); c = p.mix(fade, (0.6, 0.29, 0.008), (0.66, 0.36, 0.025)); c = p.mix(weep, c, (0.2, 0.075, 0.02)); c = p.mix(grime(p, 0.6), c, (0.07, 0.045, 0.02)); c = p.mix(p.m('MULTIPLY', p.ramp(p.sep[2], 0.3, 0.0), 0.45), c, (0.2, 0.13, 0.07))
        scrape = p.m('MULTIPLY', p.ramp(p.noise(24, 7, 0.75, (0.1, 0.4, 1)), 0.6, 0.68), 0.8); c = p.mix(scrape, c, (0.17, 0.065, 0.025)); c = p.mix(p.ramp(p.m('ADD', p.noise(7, 9, 0.75), p.m('MULTIPLY', p.sep[2], -0.05)), 0.58, 0.6), c, (0.13, 0.05, 0.02)); return p.worn(c, p.lerp(fade, 0.36, 0.62), p.m('MULTIPLY', scrape, -0.0006), p.tint(p.scan('rust_coarse_01', 0.8), 0.95, 0.8), 0.9, 0.05, much, 0.0008, 14)
    return f
def scoured(p):  # the inside: rust, darker into the corners, a last trace of yellow near the rim
    c = p.tint(p.scan('rust_coarse_01', 1.1), 0.9, 0.55); c = p.mix(p.m('MULTIPLY', p.ramp(p.m('ADD', p.noise(8, 7, 0.7), p.m('MULTIPLY', p.sep[2], 0.12)), 0.66, 0.72), 0.7), c, (0.45, 0.24, 0.03)); return p.mix(grime(p, 0.5), c, (0.035, 0.022, 0.014)), 0.92, 0.0, p.m('MULTIPLY', p.noise(45, 6, 0.7), 0.0012)
def dullblack(p): d = p.ramp(p.noise(5, 8, 0.7), 0.4, 0.75); return p.mix(grime(p, 0.6), p.mix(d, (0.016, 0.017, 0.019), (0.07, 0.07, 0.068)), (0.14, 0.11, 0.075)), p.lerp(d, 0.4, 0.75), 0.0, 0.0
def twine(a, b): return lambda p: (p.mix(p.ramp(p.noise(9, 7, 0.7), 0.35, 0.7), a, b), 0.88, 0.0, p.m('MULTIPLY', p.noise(150, 2), 0.0015))
netting, oldrope, bindrope = twine((0.012, 0.075, 0.065), (0.09, 0.2, 0.17)), twine((0.19, 0.2, 0.15), (0.42, 0.42, 0.34)), twine((0.03, 0.035, 0.035), (0.05, 0.2, 0.21))
def sack(p):  # white woven plastic, dusty, with a faded panel of print
    c = p.mix(grime(p, 0.7), p.mix(p.ramp(p.noise(6, 7, 0.7), 0.4, 0.8), (0.74, 0.75, 0.75), (0.5, 0.49, 0.45)), (0.22, 0.19, 0.14)); return c, 0.42, 0.0, p.m('MULTIPLY', p.noise(24, 5, 0.6), 0.004)
def leaf(p):  # ivy and bramble: dark waxy leaves, some yellow-green or gone red-brown, each its own shade
    k = own(p); c = p.mix(k, (0.026, 0.055, 0.016), (0.075, 0.12, 0.032)); c = p.mix(p.ramp(k, 0.9, 0.97), c, (0.16, 0.13, 0.04)); return p.mix(p.m('MULTIPLY', p.nook(0.06), 0.7), c, (0.01, 0.016, 0.007)), 0.42, 0.0, p.m('MULTIPLY', p.noise(120, 2), 0.0008)
def under(p): return (0.012, 0.017, 0.008), 0.95, 0.0, 0.0  # the dark behind the leaves
def tiles(p):  # waved concrete tiles gone grey, dark under each lap, the orange creeping down from the ridge and in from the verges
    run = p.noise(5, 7, 0.7, (3, 0.5, 0.5)); c = p.mix(p.ramp(run, 0.3, 0.75), (0.13, 0.115, 0.095), (0.27, 0.25, 0.215)); c = p.mix(p.m('MULTIPLY', p.ramp(p.noise(45, 5, 0.75), 0.45, 0.75), 0.5), c, (0.33, 0.31, 0.26)); c = p.mix(p.m('MULTIPLY', p.ramp(p.nook(0.05), 0.1, 0.45), 0.8), c, (0.025, 0.022, 0.018))
    high = p.ramp(p.sep[2], 3.05, 4.3); ends = p.ramp(p.m('ABSOLUTE', p.m('SUBTRACT', p.sep[0], 2.82)), 2.2, 3.1); f = p.ramp(p.m('ADD', p.noise(6, 9, 0.75, shift=3), p.m('ADD', p.m('MULTIPLY', high, 0.2), p.m('MULTIPLY', ends, 0.13))), 0.66, 0.74); l = lichen(p)
    return p.mix(f, c, l[0]), 0.92, 0.0, p.m('ADD', p.m('MULTIPLY', p.noise(170, 3), 0.0012), p.m('MULTIPLY', f, 0.003))
def frosted(p): return p.mix(p.noise(3, 3), (0.13, 0.175, 0.165), (0.2, 0.25, 0.235)), p.lerp(p.noise(60, 3), 0.16, 0.3), 0.0, p.m('MULTIPLY', p.noise(140, 2), 0.0005)
def hatch(p): c = boards(p); return p.mix(0.6, c[0], (0.085, 0.032, 0.022)), c[1], 0.0, c[3]  # a board painted red-brown
