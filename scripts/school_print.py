"""School print letters for tracing (owner, 6 Dec 2026): one shared set of clean single-stroke paths for
all 52 letters, in the ball-and-stick style taught in school. Every tracing sheet uses this set.

Units: the baseline is y = 0, the x-height (dashed middle line) y = 1, the top line (ascenders and
capitals) y = 2 and the descender line y = -1. A letter is a list of strokes in the order a child
writes them; a stroke is a list of segments that run in the writing direction:
  ('L', x0, y0, x1, y1)              a straight line
  ('A', cx, cy, rx, ry, a0, a1)      an elliptical arc from angle a0 to a1 in degrees (y up;
                                     a1 > a0 turns anticlockwise, a1 < a0 clockwise)
  ('D', x, y)                        the dot on i and j
`path(ch)` gives each stroke as evenly spaced points; `draw_word` draws a word on a reportlab canvas.
"""
import math

R = 0.5            # bowl radius: a round letter fills the x-height
WIDTH = {}         # advance width of each letter, in units
LETTERS = {}

def _bowl(a0, a1, cx=R, cy=R, rx=R, ry=R):
    return ('A', cx, cy, rx, ry, a0, a1)

def letter(ch, width, *strokes):
    LETTERS[ch] = [list(s) for s in strokes]
    WIDTH[ch] = width

L = lambda x0, y0, x1, y1: ('L', x0, y0, x1, y1)
A = lambda cx, cy, rx, ry, a0, a1: ('A', cx, cy, rx, ry, a0, a1)
D = lambda x, y: ('D', x, y)

# ---- lower case (x-height letters are 1 unit tall; round letters are 1 unit wide) ----
# a, g and q are one stroke, as taught: round, up and down.
letter('a', 1.0, [_bowl(45, 405), L(.854, .854, 1, 1), L(1, 1, 1, 0)])
letter('b', 1.0, [L(0, 2, 0, 0)], [_bowl(180, -180)])
letter('c', 0.95, [_bowl(40, 320)])
letter('d', 1.0, [_bowl(30, 390)], [L(1, 2, 1, 0)])
letter('e', 1.0, [L(0, .5, 1, .5), _bowl(0, 320)])
letter('f', 0.8, [A(.6, 1.65, .3, .3, 20, 180), L(.3, 1.65, .3, 0)], [L(0, 1, .65, 1)])
letter('g', 1.0, [_bowl(45, 405), L(.854, .854, 1, 1), L(1, 1, 1, -.55), A(.55, -.55, .45, .4, 0, -165)])
letter('h', 0.95, [L(0, 2, 0, 0)], [A(.475, .55, .475, .45, 180, 0), L(.95, .55, .95, 0)])
letter('i', 0.25, [L(.1, 1, .1, 0)], [D(.1, 1.5)])
letter('j', 0.75, [L(.65, 1, .65, -.6), A(.3, -.6, .35, .35, 0, -170)], [D(.65, 1.5)])
letter('k', 0.9, [L(0, 2, 0, 0)], [L(.85, 1, 0, .4), L(0, .4, .9, 0)])
letter('l', 0.25, [L(.1, 2, .1, 0)])
letter('m', 1.5, [L(0, 1, 0, 0)], [A(.375, .6, .375, .4, 180, 0), L(.75, .6, .75, 0)],
       [A(1.125, .6, .375, .4, 180, 0), L(1.5, .6, 1.5, 0)])
letter('n', 0.95, [L(0, 1, 0, 0)], [A(.475, .55, .475, .45, 180, 0), L(.95, .55, .95, 0)])
letter('o', 1.0, [_bowl(60, 420)])
letter('p', 1.0, [L(0, 1, 0, -1)], [_bowl(180, -180)])
letter('q', 1.0, [_bowl(45, 405), L(.854, .854, 1, 1), L(1, 1, 1, -1)])
letter('r', 0.75, [L(0, 1, 0, 0)], [A(.45, .55, .45, .45, 180, 35)])
letter('s', 0.85, [A(.425, .75, .4, .25, 35, 270), A(.425, .25, .425, .25, 90, -145)])
letter('t', 0.75, [L(.35, 1.6, .35, 0)], [L(0, 1, .75, 1)])
letter('u', 0.95, [L(0, 1, 0, .45), A(.475, .45, .475, .45, 180, 360), L(.95, .45, .95, 1)], [L(.95, 1, .95, 0)])
letter('v', 0.9, [L(0, 1, .45, 0), L(.45, 0, .9, 1)])
letter('w', 1.3, [L(0, 1, .325, 0), L(.325, 0, .65, 1), L(.65, 1, .975, 0), L(.975, 0, 1.3, 1)])
letter('x', 0.9, [L(0, 1, .9, 0)], [L(.9, 1, 0, 0)])
letter('y', 0.9, [L(0, 1, .45, 0)], [L(.9, 1, 0, -1)])
letter('z', 0.9, [L(0, 1, .9, 1), L(.9, 1, 0, 0), L(0, 0, .9, 0)])

# ---- capitals (2 units tall, on the top line) ----
letter('A', 1.4, [L(.7, 2, 0, 0)], [L(.7, 2, 1.4, 0)], [L(.245, .7, 1.155, .7)])
letter('B', 1.2, [L(0, 2, 0, 0)], [L(0, 2, .65, 2), A(.65, 1.5, .5, .5, 90, -90), L(.65, 1, 0, 1)],
       [L(0, 1, .7, 1), A(.7, .5, .5, .5, 90, -90), L(.7, 0, 0, 0)])
letter('C', 1.7, [A(.95, 1, .95, 1, 40, 320)])
letter('D', 1.4, [L(0, 2, 0, 0)], [L(0, 2, .4, 2), A(.4, 1, 1, 1, 90, -90), L(.4, 0, 0, 0)])
letter('E', 1.1, [L(0, 2, 0, 0)], [L(0, 2, 1.1, 2)], [L(0, 1, .9, 1)], [L(0, 0, 1.1, 0)])
letter('F', 1.05, [L(0, 2, 0, 0)], [L(0, 2, 1.05, 2)], [L(0, 1, .85, 1)])
letter('G', 1.8, [A(.95, 1, .95, 1, 40, 360), L(1.9, 1, 1.15, 1)])
letter('H', 1.3, [L(0, 2, 0, 0)], [L(1.3, 2, 1.3, 0)], [L(0, 1, 1.3, 1)])
letter('I', 0.25, [L(.1, 2, .1, 0)])
letter('J', 1.05, [L(1.05, 2, 1.05, .5), A(.55, .5, .5, .5, 0, -180)])
letter('K', 1.2, [L(0, 2, 0, 0)], [L(1.15, 2, 0, .8)], [L(.4, 1.2, 1.2, 0)])
letter('L', 1.0, [L(0, 2, 0, 0), L(0, 0, 1, 0)])
letter('M', 1.6, [L(0, 2, 0, 0)], [L(0, 2, .8, .6), L(.8, .6, 1.6, 2), L(1.6, 2, 1.6, 0)])
letter('N', 1.3, [L(0, 2, 0, 0)], [L(0, 2, 1.3, 0), L(1.3, 0, 1.3, 2)])
letter('O', 2.0, [A(1, 1, 1, 1, 90, 450)])
letter('P', 1.15, [L(0, 2, 0, 0)], [L(0, 2, .65, 2), A(.65, 1.5, .5, .5, 90, -90), L(.65, 1, 0, 1)])
letter('Q', 2.0, [A(1, 1, 1, 1, 90, 450)], [L(1.2, .5, 1.95, -.1)])
letter('R', 1.2, [L(0, 2, 0, 0)], [L(0, 2, .65, 2), A(.65, 1.5, .5, .5, 90, -90), L(.65, 1, 0, 1)], [L(.5, 1, 1.2, 0)])
letter('S', 1.3, [A(.65, 1.5, .6, .5, 35, 270), A(.65, .5, .65, .5, 90, -145)])
letter('T', 1.4, [L(.7, 2, .7, 0)], [L(0, 2, 1.4, 2)])
letter('U', 1.3, [L(0, 2, 0, .65), A(.65, .65, .65, .65, 180, 360), L(1.3, .65, 1.3, 2)])
letter('V', 1.4, [L(0, 2, .7, 0), L(.7, 0, 1.4, 2)])
letter('W', 1.9, [L(0, 2, .475, 0), L(.475, 0, .95, 2), L(.95, 2, 1.425, 0), L(1.425, 0, 1.9, 2)])
letter('X', 1.3, [L(0, 2, 1.3, 0)], [L(1.3, 2, 0, 0)])
letter('Y', 1.3, [L(0, 2, .65, 1)], [L(1.3, 2, .65, 1)], [L(.65, 1, .65, 0)])
letter('Z', 1.3, [L(0, 2, 1.3, 2), L(1.3, 2, 0, 0), L(0, 0, 1.3, 0)])

GAP = 0.55          # space between letters, in units
APOSTROPHE = 0.3

def _points(seg, step):
    """Points along one segment, `step` units apart or closer, start included, end included."""
    if seg[0] == 'L':
        _, x0, y0, x1, y1 = seg
        n = max(1, round(math.hypot(x1 - x0, y1 - y0) / step * 4))
        return [(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n) for i in range(n + 1)]
    _, cx, cy, rx, ry, a0, a1 = seg
    n = max(8, round(abs(a1 - a0) / 2))
    return [(cx + rx * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy + ry * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]

def stroke_polyline(stroke):
    pts = []
    for seg in stroke:
        if seg[0] == 'D': return [(seg[1], seg[2])]
        p = _points(seg, .05)
        pts.extend(p[1:] if pts else p)
    return pts

def even(poly, spacing, ends=True):
    """Points every `spacing` units along a polyline, by arc length, spread so the last lands on the end."""
    if len(poly) == 1: return poly
    d = [0.0]
    for (x0, y0), (x1, y1) in zip(poly, poly[1:]): d.append(d[-1] + math.hypot(x1 - x0, y1 - y0))
    total = d[-1]; n = max(1, round(total / spacing)); out = []; j = 0
    for i in range(n + 1):
        t = total * i / n
        while j < len(d) - 2 and d[j + 1] < t: j += 1
        seg = d[j + 1] - d[j] or 1
        f = (t - d[j]) / seg
        out.append((poly[j][0] + (poly[j + 1][0] - poly[j][0]) * f, poly[j][1] + (poly[j + 1][1] - poly[j][1]) * f))
    return out

def word_width(word):
    w = 0
    for i, ch in enumerate(word):
        w += APOSTROPHE if ch == "'" else .8 if ch == ' ' else WIDTH[ch]
        if i < len(word) - 1: w += GAP
    return w

def draw_word(c, word, x, base, size, style='dots', ink=(.45, .45, .42), start=(.78, .2, .24), numbers=True, guides=False):
    """Draw `word` for tracing with its baseline at `base` and capitals `size` pt tall (x-height size/2).
    style: 'dots' (small even dots), 'dashes' (grey dashes) or 'solid' (pale grey letter).
    guides=True adds a red numbered start dot and a small arrow per stroke. Off by default: the owner said the
    red marks spoil the tracing (6 Dec 2026).
    Returns the width drawn, in points."""
    u = size / 2
    P = lambda p: (x + p[0] * u, base + p[1] * u)
    lw = max(.8, u * .07)
    for ch in word:
        if ch == "'":
            c.setFillColorRGB(*ink); c.circle(x + .1 * u, base + 1.8 * u, lw * .9, stroke=0, fill=1)
            x += (APOSTROPHE + GAP) * u; continue
        if ch == ' ':
            x += .8 * u; continue
        strokes = LETTERS[ch]
        for k, s in enumerate(strokes, 1):
            poly = stroke_polyline(s)
            if len(poly) == 1:          # the dot of i or j
                c.setFillColorRGB(*ink); c.circle(*P(poly[0]), lw * 1.1, stroke=0, fill=1)
                continue
            if style == 'dots':
                c.setFillColorRGB(*ink)
                for p in even(poly, .17): c.circle(*P(p), lw * .72, stroke=0, fill=1)
            else:
                path = c.beginPath(); path.moveTo(*P(poly[0]))
                for p in poly[1:]: path.lineTo(*P(p))
                c.setLineCap(1); c.setLineJoin(1)
                if style == 'dashes':
                    c.setStrokeColorRGB(*ink); c.setLineWidth(lw); c.setDash(lw * 2.2, lw * 2.0)
                else:
                    c.setStrokeColorRGB(.8, .8, .78); c.setLineWidth(lw * 2.4); c.setDash()
                c.drawPath(path, stroke=1, fill=0); c.setDash()
        # Start dots and arrows on top, so the trace never hides them.
        for k, s in enumerate(strokes if guides else [], 1):
            poly = stroke_polyline(s)
            if len(poly) == 1: continue
            sx, sy = P(poly[0]); r = max(2.2, u * .15)
            # The arrow: a short line beside the start, pointing the way the stroke goes.
            a = even(poly, .02)
            i = min(len(a) - 1, 22)
            dx, dy = a[i][0] - a[0][0], a[i][1] - a[0][1]; L_ = math.hypot(dx, dy) or 1; dx, dy = dx / L_, dy / L_
            nx, ny = -dy, dx
            # Put the arrow on the outside of the letter: the side away from the letter's centre.
            cxl = WIDTH[ch] / 2; cyl = .5 if max(p[1] for p in poly) <= 1.05 else 1
            if (a[0][0] - cxl) * nx + (a[0][1] - cyl) * ny < 0: nx, ny = -nx, -ny
            off = r * 1.9
            ax0, ay0 = sx + nx * off, sy + ny * off
            ln = u * .42
            ax1, ay1 = ax0 + dx * ln, ay0 + dy * ln
            c.setStrokeColorRGB(*start); c.setFillColorRGB(*start); c.setLineWidth(max(.6, lw * .5)); c.setLineCap(1)
            c.line(ax0, ay0, ax1, ay1)
            h = r * .95
            tri = c.beginPath(); tri.moveTo(ax1 + dx * h * .6, ay1 + dy * h * .6)
            tri.lineTo(ax1 - dx * h * .5 + nx * h * .6, ay1 - dy * h * .5 + ny * h * .6)
            tri.lineTo(ax1 - dx * h * .5 - nx * h * .6, ay1 - dy * h * .5 - ny * h * .6); tri.close()
            c.drawPath(tri, stroke=0, fill=1)
            c.circle(sx, sy, r, stroke=0, fill=1)
            if numbers and len(strokes) > 1 or numbers and size >= 40:
                c.setFillColorRGB(1, 1, 1); c.setFont('Helvetica-Bold', r * 1.5)
                c.drawCentredString(sx, sy - r * .52, str(k))
        x += (WIDTH[ch] + GAP) * u
    return word_width(word) * u


def word_image(word, size, ink=(43, 43, 40)):
    """The same dotted word drawn with Pillow, for pages made as images (Trace the words).
    size: baseline to top line, in pixels. Returns (RGBA image, baseline y in px from the top)."""
    from PIL import Image, ImageDraw
    u = size / 2; lw = max(.8, u * .07); pad = round(lw * 3)
    w = round(word_width(word) * u) + 2 * pad; h = round(3 * u) + 2 * pad   # top line (2u) to descender (-1u)
    base = pad + 2 * u
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    dot = lambda x, y, r: d.ellipse([x - r, y - r, x + r, y + r], fill=ink + (255,))
    x = pad
    for ch in word:
        if ch == "'":
            dot(x + .1 * u, base - 1.8 * u, lw * .9); x += (APOSTROPHE + GAP) * u; continue
        if ch == ' ':
            x += .8 * u; continue
        for s_ in LETTERS[ch]:
            poly = stroke_polyline(s_)
            if len(poly) == 1:
                dot(x + poly[0][0] * u, base - poly[0][1] * u, lw * 1.1); continue
            for px, py in even(poly, .17): dot(x + px * u, base - py * u, lw * .72)
        x += (WIDTH[ch] + GAP) * u
    return im, base
