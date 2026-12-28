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
def plate(p): return p.tint(p.scan('rusty_metal_02', 1.0), 0.8, 0.9), 0.5, 0.0, 0.0
def pane(p): return p.mix(p.ramp(p.noise(6, 6, 0.7), 0.4, 0.8), (0.03, 0.036, 0.038), (0.09, 0.095, 0.09)), p.lerp(p.noise(5, 5), 0.03, 0.14), 0.0, 0.0

def redoxide(p):  # brushed-on red over steel, gone at the edges
    c, r, _, h = gloss((0.27, 0.035, 0.022), 0.4, 0.4, 0.55, rough=0.45)(p); q = rust(p); f = p.ramp(p.noise(6, 8, 0.72), 0.55, 0.68); return p.mix(f, c, q[0]), p.lerp(f, r, q[1]), 0.05, p.m('ADD', h, p.m('MULTIPLY', f, 0.0006))
def cloth(col):  # canvas or tarpaulin: matt, dusty where it lies flat, mildewed in the folds
    def f(p): d = p.m('MULTIPLY', p.ramp(p.m('ADD', p.noise(4, 7, 0.7), p.m('MULTIPLY', p.up(), 0.2)), 0.5, 0.95), 0.4); c = p.mix(d, col, (0.3, 0.3, 0.27)); return p.mix(grime(p, 0.6), c, (0.03, 0.035, 0.03)), 0.72, 0.0, p.m('ADD', p.m('MULTIPLY', p.noise(260, 2), 0.0006), p.m('MULTIPLY', p.noise(9, 4), 0.012))
    return f
def zinc(p): g = galv(p); return p.mix(grime(p, 0.6), p.mix(0.5, g[0], (0.33, 0.36, 0.38)), (0.09, 0.08, 0.06)), g[1], 0.6, g[3]
