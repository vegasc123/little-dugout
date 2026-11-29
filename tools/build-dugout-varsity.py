# Builds "Dugout Varsity": a block varsity face modelled on the Little Dugout logo
# (slab serifs, octagonal rounds, pointed spurs at mid-height on vertical stems).
# Output: dugout-varsity.ttf / .woff / .woff2 and specimen.png
import math, sys
from shapely.geometry import Polygon, LineString, MultiPolygon, box
from shapely.geometry.polygon import orient
from shapely.ops import unary_union
from shapely import affinity
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

H = 700          # cap height
W = 150          # stem width before emboldening
E = 26           # serif overhang
SH = 72          # serif height
YC = 350         # spur line
BOLD = 12        # extra weight added to every outline at the end
YS = 1.22        # vertical stretch for tall, condensed varsity proportions

def R(x0, y0, x1, y1): return box(x0, y0, x1, y1)

def octo(x0, y0, x1, y1, c, corners='1111'):
    """Rectangle with chamfered corners: order bl, br, tr, tl."""
    bl, br, tr, tl = [ch == '1' for ch in corners]
    p = []
    p += [(x0, y0 + c), (x0 + c, y0)] if bl else [(x0, y0)]
    p += [(x1 - c, y0), (x1, y0 + c)] if br else [(x1, y0)]
    p += [(x1, y1 - c), (x1 - c, y1)] if tr else [(x1, y1)]
    p += [(x0 + c, y1), (x0, y1 - c)] if tl else [(x0, y1)]
    return Polygon(p)

def band(a, b, w):
    return LineString([a, b]).buffer(w / 2, cap_style=2, join_style=2)

def path(pts, w=140):
    return LineString(pts).buffer(w / 2, cap_style=2, join_style=2, mitre_limit=3)

def spur(x, d, y=YC, size=34, half=50):
    """Pointed bump on a vertical edge at x, pointing left (d=-1) or right (d=1)."""
    return Polygon([(x, y - half), (x + d * size, y), (x, y + half)])

def stem(x, y0=0, y1=H, top=True, bot=True, sl=True, sr=True, w=W):
    s = [R(x, y0, x + w, y1)]
    if top: s.append(R(x - E, y1 - SH, x + w + E, y1))
    if bot: s.append(R(x - E, y0, x + w + E, y0 + SH))
    if sl: s.append(spur(x, -1))
    if sr: s.append(spur(x + w, 1))
    return unary_union(s)

CLIP = R(-200, 0, 2000, H)

def slant_spur(xat, d, y=YC, size=34, half=50):
    """Spur on a slanted edge: xat(y) gives the edge's x at height y."""
    return Polygon([(xat(y - half), y - half), (xat(y) + d * size, y), (xat(y + half), y + half)])

def U(*g): return unary_union(list(g))

G = {}
# ---------------- letters ----------------
G['A'] = U(Polygon([(0, 0), (600, 0), (400, H), (200, H)]).difference(
             U(Polygon([(170, 0), (430, 0), (385, 160), (215, 160)]),        # gap between the legs
               Polygon([(222, 268), (378, 268), (300, 530)]))),               # counter above the crossbar
           R(-E, 0, 195, SH), R(405, 0, 600 + E, SH),
           slant_spur(lambda y: 200 * y / H, -1), slant_spur(lambda y: 600 - 200 * y / H, 1))
G['B'] = U(octo(0, 0, 500, 375, 110, '0110'), octo(0, 345, 470, H, 105, '0110'), stem(0, sr=False)).difference(
         U(octo(150, 120, 350, 260, 40, '0110'), octo(150, 450, 320, 585, 40, '0110')))
G['B'] = U(G['B'], spur(500, 1, 190), spur(470, 1, 520))
G['C'] = U(octo(0, 0, 520, H, 150).difference(octo(150, 120, 370, 580, 70)).difference(R(370, 260, 600, 440)),
           R(405, 440, 520, 520), R(405, 180, 520, 260), spur(0, -1), spur(150, 1))
G['D'] = U(octo(0, 0, 520, H, 150, '0110').difference(octo(150, 120, 370, 580, 70, '0110')),
           R(-E, 0, 150, SH), R(-E, H - SH, 150, H), spur(0, -1), spur(150, 1), spur(520, 1), spur(370, -1))
G['E'] = U(stem(0, sr=False, top=False, bot=False), R(-E, 0, 470, 120), R(-E, 580, 450, H), R(0, 295, 390, 405),
           R(395, 120, 470, 235), R(375, 465, 450, 580), R(330, 255, 390, 445))
G['F'] = U(stem(0, sr=False, top=False), R(-E, 580, 450, H), R(0, 295, 390, 405), R(375, 465, 450, 580), R(330, 255, 390, 445))
G['G'] = U(octo(0, 0, 530, H, 150).difference(octo(150, 120, 380, 580, 70)).difference(R(380, 390, 600, 450)),
           R(250, 300, 530, 390), R(410, 450, 530, 525), spur(0, -1), spur(150, 1))
G['H'] = U(stem(0), stem(440), R(150, 295, 440, 405))
G['I'] = stem(0)
G['J'] = U(octo(0, 0, 400, 300, 110, '1100').difference(R(150, 120, 250, 300)), stem(250, y0=150, bot=False),
           R(0, 120, 150, 250), R(-E, 180, 150 + E, 250))
G['K'] = U(stem(0, sr=False), band((120, 330), (470, H + 40), 165).intersection(CLIP), band((220, 420), (505, -40), 170).intersection(CLIP),
           R(380, H - SH, 610, H), R(395, 0, 625, SH), R(150, 280, 260, 440))
G['L'] = U(stem(0, bot=False, sr=False), R(-E, 0, 450, 120), R(380, 120, 450, 235), spur(150, 1, 400))
G['M'] = U(stem(0), stem(530), band((95, H), (345, 140), 130).intersection(CLIP), band((595, H), (345, 140), 130).intersection(CLIP))
G['N'] = U(stem(0, bot=True, sr=False), stem(450, top=True, bot=False, sl=False),
           band((60, H + 30), (540, -30), 160).intersection(CLIP))
G['O'] = U(octo(0, 0, 520, H, 150).difference(octo(150, 120, 370, 580, 70)), spur(0, -1), spur(520, 1), spur(150, 1), spur(370, -1))
G['P'] = U(octo(0, 280, 500, H, 115, '0110').difference(octo(150, 400, 350, 585, 45, '0110')), stem(0, top=False, sr=False), R(-E, H - SH, 150, H))
G['Q'] = U(G['O'], band((300, 170), (560, -70), 130).intersection(R(-200, -90, 2000, H)))
G['R'] = U(G['P'], band((250, 330), (480, -40), 160).intersection(CLIP), R(370, 0, 600, SH))
G['S'] = U(path([(430, 515), (430, 590), (390, 630), (110, 630), (70, 590), (70, 430), (110, 395), (390, 305), (430, 270), (430, 110), (390, 70), (110, 70), (70, 110), (70, 185)]),
           R(360, 470, 500, 515), R(0, 185, 140, 230), spur(0, -1, 510), spur(500, 1, 190))
G['T'] = U(R(0, 580, 560, H), stem(205, top=False), R(0, 490, 75, 580), R(485, 490, 560, 580))
G['U'] = U(octo(0, 0, 520, 400, 140, '1100').difference(octo(150, 120, 370, 400, 60, '1100')), stem(0, bot=False), stem(370, bot=False))
G['V'] = U(band((80, H + 20), (275, -20), 165).intersection(CLIP), band((470, H + 20), (275, -20), 165).intersection(CLIP),
           R(-E, H - SH, 190, H), R(360, H - SH, 550 + E, H))
G['W'] = U(*[band(a, b, 135).intersection(CLIP) for a, b in [((70, H + 20), (200, -20)), ((345, 640), (200, -20)), ((345, 640), (490, -20)), ((620, H + 20), (490, -20))]],
           R(-E, H - SH, 175, H), R(515, H - SH, 690 + E, H))
G['X'] = U(band((80, H + 30), (490, -30), 165).intersection(CLIP), band((490, H + 30), (80, -30), 165).intersection(CLIP),
           R(-E, H - SH, 200, H), R(370, H - SH, 570 + E, H), R(-E, 0, 200, SH), R(370, 0, 570 + E, SH))
G['Y'] = U(band((80, H + 20), (290, 300), 165).intersection(CLIP), band((500, H + 20), (290, 300), 165).intersection(CLIP),
           stem(215, y1=360, top=False), R(-E, H - SH, 195, H), R(385, H - SH, 580 + E, H))
G['Z'] = U(R(0, 580, 480, H), R(0, 0, 500, 120), band((410, 600), (90, 100), 170), R(0, 470, 75, 580), R(425, 120, 500, 230)).intersection(CLIP)
# ---------------- figures ----------------
G['0'] = U(octo(0, 0, 500, H, 145).difference(octo(150, 120, 350, 580, 60)), spur(0, -1), spur(500, 1), spur(150, 1), spur(350, -1))
G['1'] = U(stem(200, top=False, bot=False), Polygon([(205, H), (205, 555), (60, 480), (60, 610)]),
           R(110, 0, 440, SH), R(200, H - 30, 350, H))
G['2'] = U(path([(70, 500), (70, 590), (110, 630), (390, 630), (430, 590), (430, 440), (390, 395), (110, 250), (70, 210), (70, 60)]), R(0, 0, 500, 125), R(420, 125, 500, 220))
G['3'] = U(path([(70, 520), (70, 630), (390, 630), (430, 590), (430, 430), (390, 390), (190, 390)]),
           path([(250, 390), (390, 390), (430, 350), (430, 110), (390, 70), (70, 70), (70, 180)]), spur(500, 1, 520), spur(500, 1, 220))
G['4'] = U(stem(300, top=False, sl=False), R(0, 170, 520, 290), band((60, 220), (380, H + 20), 160).intersection(CLIP), R(300, 290, 450, H))
G['5'] = U(path([(430, 560), (430, 630), (80, 630), (80, 390), (390, 390), (430, 350), (430, 110), (390, 70), (70, 70), (70, 180)]), spur(500, 1, 220))
G['6'] = U(path([(430, 520), (430, 630), (110, 630), (70, 590), (70, 110), (110, 70), (390, 70), (430, 110), (430, 330), (390, 370), (110, 370)]), spur(0, -1))
G['7'] = U(R(0, 580, 500, H), R(0, 470, 75, 580), band((430, 640), (190, -30), 160).intersection(CLIP))
G['8'] = U(octo(25, 330, 475, H, 110).difference(octo(165, 445, 335, 590, 40)), octo(0, 0, 500, 385, 120).difference(octo(150, 115, 350, 270, 45)),
           spur(0, -1, 190), spur(500, 1, 190))
G['9'] = affinity.rotate(G['6'], 180, origin=(250, 350))
# ---------------- punctuation ----------------
G['-'] = R(0, 285, 250, 405)
G['.'] = octo(0, 0, 150, 150, 30)
G["'"] = Polygon([(0, H), (140, H), (110, 470), (30, 470)])
G['&'] = U(path([(430, 120), (110, 470), (110, 590), (150, 630), (300, 630), (340, 590), (340, 470), (90, 290), (70, 250), (70, 110), (110, 70), (330, 70), (500, 260)], 130))

def acute(x): return Polygon([(x - 50, 760), (x + 30, 760), (x + 130, 900), (x + 40, 900)])
def tilde(x):
    return path([(x - 150, 770), (x - 80, 840), (x + 80, 790), (x + 150, 860)], 70)
def dots(x): return U(R(x - 150, 760, x - 40, 870), R(x + 40, 760, x + 150, 870))
def cx(g): b = g.bounds; return (b[0] + b[2]) / 2
for base, acc in [('A', 'Á'), ('E', 'É'), ('I', 'Í'), ('O', 'Ó'), ('U', 'Ú')]:
    G[acc] = U(G[base], acute(cx(G[base])))
G['Ñ'] = U(G['N'], tilde(cx(G['N'])))
G['Ü'] = U(G['U'], dots(cx(G['U'])))

SB = 40
NAMES = {' ': 'space', '-': 'hyphen', '.': 'period', "'": 'quotesingle', '&': 'ampersand'}
def gname(ch):
    if ch in NAMES: return NAMES[ch]
    if ch.isdigit(): return ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][int(ch)]
    if ord(ch) < 128: return ch
    return 'uni%04X' % ord(ch)

glyphs, metrics, cmap = {}, {}, {}
pen = TTGlyphPen(None); glyphs['.notdef'] = pen.glyph(); metrics['.notdef'] = (500, 0)
pen = TTGlyphPen(None); glyphs['space'] = pen.glyph(); metrics['space'] = (230, 0); cmap[32] = 'space'
for ch, geom in G.items():
    geom = affinity.scale(geom, 1, YS, origin=(0, 0)).buffer(BOLD, join_style=2, mitre_limit=4).simplify(0.5)
    minx = geom.bounds[0]
    geom = affinity.translate(geom, SB - minx, 0)
    polys = list(geom.geoms) if isinstance(geom, MultiPolygon) else [geom]
    pen = TTGlyphPen(None)
    for p in polys:
        p = orient(p, sign=-1.0)  # TrueType: outer contours clockwise
        for ring in [p.exterior] + list(p.interiors):
            pts = [(round(x), round(y)) for x, y in list(ring.coords)[:-1]]
            pen.moveTo(pts[0])
            for q in pts[1:]: pen.lineTo(q)
            pen.closePath()
    n = gname(ch)
    glyphs[n] = pen.glyph()
    adv = round(geom.bounds[2] + SB)
    metrics[n] = (adv, SB)
    cmap[ord(ch)] = n
    if ch.isalpha() and ch.lower() != ch: cmap[ord(ch.lower())] = n  # lowercase shows capitals

order = ['.notdef'] + sorted(n for n in glyphs if n != '.notdef')
fb = FontBuilder(1000, isTTF=True)
fb.setupGlyphOrder(order)
fb.setupCharacterMap(cmap)
fb.setupGlyf(glyphs)
fb.setupHorizontalMetrics(metrics)
fb.setupHorizontalHeader(ascent=1120, descent=-200)
fb.setupNameTable({'familyName': 'Dugout Varsity', 'styleName': 'Regular', 'psName': 'DugoutVarsity-Regular',
                   'fullName': 'Dugout Varsity Regular', 'version': 'Version 1.000', 'copyright': '(c) 2026 Little Dugout'})
fb.setupOS2(sTypoAscender=1120, sTypoDescender=-200, sTypoLineGap=0, usWinAscent=1140, usWinDescent=220, sCapHeight=round(H * YS) + 2 * BOLD, sxHeight=round(H * YS) + 2 * BOLD, fsType=0)
fb.setupPost()
fb.save('dugout-varsity.ttf')
from fontTools.ttLib import TTFont
for flavor in ['woff', 'woff2']:
    f = TTFont('dugout-varsity.ttf'); f.flavor = flavor; f.save('dugout-varsity.' + flavor)
print('glyphs', len(order))
