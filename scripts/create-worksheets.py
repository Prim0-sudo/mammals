"""Mammal Discovery Club worksheets for Arts & Sheets > Worksheets: A4 portrait PDFs built from the game's own pictures.

Writes assets/printables/worksheets/<id>-a4-v1.pdf, mammals-worksheets-all-a4-v1.pdf, the A5 versions
(<id>-a5-v1.pdf and mammals-worksheets-all-a5-v1.pdf: two copies of a sheet side by side on landscape
A4, cut in half for two children) and src/topics/worksheets.js. Ported from Plants (16 November 2026), fitted to Mammals (28 November 2026).
Run from the repository root:  python -I scripts/create-worksheets.py
"""
import io, json, os
from PIL import Image
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas

ROOT = os.getcwd()
PICS = 'assets/topics/mammals/vocabulary'
V = lambda name: os.path.join(ROOT, PICS, f'{name}.png')
OUTDIR = os.path.join(ROOT, 'assets', 'printables', 'worksheets')
os.makedirs(OUTDIR, exist_ok=True)
W, H = A4
M = 40
INK = (.12, .31, .22)
GREY = (.62, .62, .58)
EDGE = (.72, .8, .64)
_cache = {}

def pic(path, box=900):
    """Crop to the animal, flatten on white; returns the image, its ratio and the crop box."""
    if path not in _cache:
        im = Image.open(path).convert('RGBA')
        bb = im.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox() or (0, 0, im.width, im.height)
        im = im.crop(bb)
        im.thumbnail((box, box))
        bg = Image.new('RGB', im.size, 'white'); bg.paste(im, mask=im.getchannel('A'))
        b = io.BytesIO(); bg.save(b, 'JPEG', quality=86); b.seek(0)
        _cache[path] = (ImageReader(b), im.width / im.height, bb)
    return _cache[path]

def draw_pic(c, path, x, y, w, h):
    """Fit a picture inside the box (x, y bottom-left), centred; returns where it landed."""
    img, ratio, _ = pic(path)
    if w / h > ratio: dw, dh = h * ratio, h
    else: dw, dh = w, w / ratio
    c.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh)
    return x + (w - dw) / 2, y + (h - dh) / 2, dw, dh

def header(c, title, task):
    c.setFillColorRGB(*INK); c.setFont('Helvetica-Bold', 26); c.drawString(M, H - M - 22, title)
    c.setFont('Helvetica', 13); c.drawString(M, H - M - 50, 'Name:')
    c.setStrokeColorRGB(*GREY); c.setLineWidth(1); c.line(M + 44, H - M - 52, M + 280, H - M - 52)
    c.drawString(W - M - 200, H - M - 50, 'Date:'); c.line(W - M - 162, H - M - 52, W - M, H - M - 52)
    c.setFillColorRGB(.25, .25, .23); c.setFont('Helvetica', 15); c.drawString(M, H - M - 82, task)
    return H - M - 100

def footer(c, note='Print on A4 at actual size (100%)'):
    c.setFont('Helvetica', 8); c.setFillColorRGB(.55, .55, .5)
    c.drawString(M, M - 18, 'Mammal Discovery Club · Worksheets'); c.drawRightString(W - M, M - 18, note)

LW, LH = landscape(A4)
S5 = (LW / 2) / W   # A4 portrait scaled to A5 portrait (about 0.707)

def two_up(c, fn):
    """Two A5 portrait copies of one worksheet on a landscape A4 page, with a cut line between."""
    for i in (0, 1):
        c.saveState(); c.translate(i * LW / 2, (LH - H * S5) / 2); c.scale(S5, S5)
        fn(c); footer(c, 'A5 · print on A4 landscape, cut in half'); c.restoreState()
    c.saveState(); c.setStrokeColorRGB(*GREY); c.setLineWidth(.8); c.setDash(5, 4)
    c.line(LW / 2, 14, LW / 2, LH - 14); c.restoreState()
    c.setFont('ZapfDingbats', 11); c.setFillColorRGB(*GREY); c.drawCentredString(LW / 2, LH - 12, '✂')

def word_bank(c, words, y, label='Word bank'):
    c.setFillColorRGB(*INK); c.setFont('Helvetica-Bold', 13); c.drawString(M, y, label)
    x = M; y -= 30
    c.setFont('Helvetica-Bold', 18)
    for w in words:
        tw = c.stringWidth(w, 'Helvetica-Bold', 18) + 28
        if x + tw > W - M: x = M; y -= 44
        c.setStrokeColorRGB(*EDGE); c.setFillColorRGB(.95, .97, .9); c.roundRect(x, y - 8, tw, 32, 10, fill=1, stroke=1)
        c.setFillColorRGB(*INK); c.drawCentredString(x + tw / 2, y + 2, w); x += tw + 12

def scissors_line(c, y):
    c.setDash(6, 5); c.setStrokeColorRGB(*GREY); c.line(M, y, W - M, y); c.setDash()
    c.setFont('Helvetica', 10); c.setFillColorRGB(*GREY); c.drawString(M, y + 4, 'Cut along the dashed line')

def cut_cards(c, cards, y, cols=4):
    """A row (or two) of cut-out picture cards under the scissors line, filling down to the margin."""
    rows = (len(cards) + cols - 1) // cols
    cw = (W - 2 * M - (cols - 1) * 10) / cols; ch = (y - 14 - M - (rows - 1) * 10) / rows
    for i, (name, label) in enumerate(cards):
        x = M + (i % cols) * (cw + 10); yy = y - 14 - (i // cols + 1) * ch - (i // cols) * 10
        c.setDash(4, 4); c.setStrokeColorRGB(*GREY); c.rect(x, yy, cw, ch); c.setDash()
        draw_pic(c, V(name), x + 8, yy + 22, cw - 16, ch - 30)
        c.setFillColorRGB(*INK); c.setFont('Helvetica-Bold', 11); c.drawCentredString(x + cw / 2, yy + 7, label)

def label_mammal(c):
    top = header(c, 'Label the mammal', 'Write the name of each part on the lines.')
    ix, iy, iw, ih = draw_pic(c, V('fox'), M, 240, W - 2 * M, top - 300)
    _, _, (bx, by, bx2, by2) = pic(V('fox'))
    c.setStrokeColorRGB(*GREY); c.setFillColorRGB(*INK); c.setLineWidth(1.2)
    # points on fox.png in its own pixels (1024 square), measured on the final art (28 Nov 2026):
    # fur, eye, ear, nose (in that order, so no lines cross) go to the top row of writing lines; tail, legs, paw to the bottom row
    marks = [(430, 430), (890, 278), (830, 175), (983, 342), (110, 760), (668, 700), (780, 872)]
    lw = 104
    top_y, bot_y = top - 34, 214
    slots = [(M + lw / 2 + i * (W - 2 * M - lw) / 3, top_y) for i in range(4)] + \
            [(M + lw / 2 + i * (W - 2 * M - lw) / 2, bot_y) for i in range(3)]
    for (ox, oy), (sx, sy) in zip(marks, slots):
        px = ix + (ox - bx) / (bx2 - bx) * iw; py = iy + ih * (1 - (oy - by) / (by2 - by))
        c.setLineWidth(1.2); c.circle(px, py, 3.5, fill=1, stroke=0)
        c.line(px, py, sx, sy + (-4 if sy > py else 4))
        c.setLineWidth(1.8); c.line(sx - lw / 2, sy, sx + lw / 2, sy)
    word_bank(c, ['ear', 'eye', 'nose', 'fur', 'legs', 'paw', 'tail'], 150)

def match_lines(c, title, task, left, right, pictures_right):
    """Two columns joined by a line: pictures on the left, pictures or words on the right."""
    top = header(c, title, task)
    row = (top - M - 20) / len(left)
    for i, (a, b) in enumerate(zip(left, right)):
        y = top - (i + 1) * row
        draw_pic(c, V(a), M, y + 6, 140, row - 12)
        c.setFillColorRGB(*INK); c.circle(M + 160, y + row / 2, 5, fill=1, stroke=0)
        if pictures_right:
            c.circle(W - M - 160, y + row / 2, 5, fill=1, stroke=0)
            draw_pic(c, V(b), W - M - 140, y + 6, 140, row - 12)
        else:
            c.circle(W - M - 190, y + row / 2, 5, fill=1, stroke=0)
            c.setFont('Helvetica-Bold', 26); c.drawString(W - M - 170, y + row / 2 - 9, b)

def match_words(c):
    match_lines(c, 'Match the words', 'Draw a line from each picture to its word.',
                ['bat', 'mole', 'seal', 'otter', 'badger', 'deer'],
                ['seal', 'deer', 'bat', 'badger', 'mole', 'otter'], False)

def mother_baby(c):
    match_lines(c, 'Mothers and babies', 'Draw a line from each mother to her baby.',
                ['cow', 'sheep', 'horse', 'cat', 'pig', 'kangaroo'],
                ['lamb', 'kitten', 'joey', 'calf', 'foal', 'piglet'], True)

def trace_words(c):
    top = header(c, 'Trace the words', 'Trace each word, then write it on your own.')
    items = ['cat', 'dog', 'fox', 'bat', 'pig', 'cow']
    row = (top - M - 10) / 6
    for i, w in enumerate(items):
        y = top - (i + 1) * row
        draw_pic(c, V(w), M, y + 8, 90, row - 16)
        base = y + row / 2 - 4
        c.setStrokeColorRGB(.8, .8, .76); c.setLineWidth(.8)
        for dy in (0, 34): c.line(M + 110, base + dy, W - M, base + dy)
        c.setDash(2, 3); c.line(M + 110, base + 17, W - M, base + 17); c.setDash()
        c.saveState()  # outline text and dashes stay inside this word, not the footer
        t = c.beginText(M + 120, base + 1); t.setFont('Helvetica', 44); t.setTextRenderMode(1)
        c.setStrokeColorRGB(.6, .6, .56); c.setLineWidth(1); c.setDash(3, 3); t.textOut(w); c.drawText(t)
        c.restoreState()

def animal_homes(c):
    top = header(c, 'Animal homes', 'Write the name of each home. Use the word bank.')
    items = ['badger', 'rabbit', 'squirrel', 'fox', 'beaver', 'otter']
    cw = (W - 2 * M - 20) / 2; rh = (top - 150 - 10) / 3
    for i, name in enumerate(items):
        x = M + (i % 2) * (cw + 20); y = top - (i // 2 + 1) * rh
        c.setStrokeColorRGB(*EDGE); c.setLineWidth(2); c.roundRect(x, y + 6, cw, rh - 12, 14)
        draw_pic(c, V(name), x + 12, y + 70, cw - 24, rh - 92)
        c.setFillColorRGB(*INK); c.setFont('Helvetica-Bold', 14); c.drawString(x + 14, y + 44, f'A {name} lives in a')
        c.setStrokeColorRGB(*GREY); c.setLineWidth(1.4); c.line(x + 14, y + 22, x + cw - 14, y + 22)
    word_bank(c, ['sett', 'warren', 'drey', 'den', 'lodge', 'holt'], 130)

def mammal_or_not(c):
    top = header(c, 'Mammal or not?', 'Mammals feed their babies milk. Cut out the pictures and sort them.')
    half = (W - 2 * M - 20) / 2
    bh = top - 300
    for i, label in enumerate(['Mammal', 'Not a mammal']):
        x = M + i * (half + 20)
        c.setStrokeColorRGB(*EDGE); c.setLineWidth(2); c.roundRect(x, top - bh, half, bh, 14)
        c.setFillColorRGB(*INK); c.setFont('Helvetica-Bold', 22); c.drawCentredString(x + half / 2, top - 32, label)
    y = top - bh - 22
    scissors_line(c, y)
    cut_cards(c, [('bat', 'bat'), ('penguin', 'penguin'), ('whale', 'whale'), ('shark', 'shark'),
                  ('frog', 'frog'), ('hedgehog', 'hedgehog'), ('butterfly', 'butterfly'), ('seal', 'seal')], y)

def draw_label(c):
    top = header(c, 'Draw your own mammal', 'Draw a mammal with fur. Then label its parts.')
    c.setStrokeColorRGB(*EDGE); c.setLineWidth(2); c.roundRect(M, 200, W - 2 * M, top - 210, 16)
    c.setStrokeColorRGB(.55, .4, .3); c.setLineWidth(3); c.line(M + 20, 260, W - M - 20, 260)
    c.setFont('Helvetica', 10); c.setFillColorRGB(*GREY); c.drawString(M + 24, 246, 'ground')
    word_bank(c, ['head', 'ears', 'eyes', 'nose', 'whiskers', 'fur', 'legs', 'paws', 'tail'], 170)

def fox_mask(c):
    """One mask per theme (owner list 4 Dec 2026): a fox face to colour, cut out and wear. Drawn as lines,
    life size on A4 (about 17 cm across, ears included); the eye holes and string holes are dashed to cut."""
    top = header(c, 'Make a fox mask', 'Colour the fox. Ask a grown-up to help you cut it out.')
    cx, cy = W / 2, 432
    P = lambda x, y: (cx + x, cy + y)
    c.setStrokeColorRGB(*INK); c.setLineWidth(4); c.setLineJoin(1)
    face = c.beginPath()
    face.moveTo(*P(0, -190))
    face.curveTo(*P(-80, -150), *P(-170, -90), *P(-215, -40))
    face.curveTo(*P(-230, 0), *P(-200, 60), *P(-175, 90))
    face.lineTo(*P(-160, 240)); face.lineTo(*P(-70, 125))
    face.curveTo(*P(-30, 140), *P(30, 140), *P(70, 125))
    face.lineTo(*P(160, 240)); face.lineTo(*P(175, 90))
    face.curveTo(*P(200, 60), *P(230, 0), *P(215, -40))
    face.curveTo(*P(170, -90), *P(80, -150), *P(0, -190))
    face.close(); c.drawPath(face, stroke=1, fill=0)
    c.setLineWidth(2)
    for s in (-1, 1):   # inner ears
        ear = c.beginPath(); ear.moveTo(*P(s * 152, 212)); ear.lineTo(*P(s * 92, 132)); ear.lineTo(*P(s * 160, 108)); ear.close()
        c.drawPath(ear, stroke=1, fill=0)
    # where the orange fur meets the white cheeks: a zigzag sloping from each cheek tip down to the nose
    for s in (-1, 1):
        fur = c.beginPath(); fur.moveTo(*P(s * 215, -40))
        n = 7
        for i in range(1, n + 1):
            t = i / n; x = 215 + (30 - 215) * t; y = -40 + (-124 + 40) * t + (14 if i % 2 and i < n else 0)
            fur.lineTo(*P(s * x, y))
        c.drawPath(fur, stroke=1, fill=0)
    nose = c.beginPath(); nose.moveTo(*P(-22, -138)); nose.curveTo(*P(-22, -120), *P(22, -120), *P(22, -138))
    nose.curveTo(*P(18, -152), *P(6, -160), *P(0, -162)); nose.curveTo(*P(-6, -160), *P(-18, -152), *P(-22, -138)); nose.close()
    c.drawPath(nose, stroke=1, fill=0)
    for x, y in ((48, -150), (64, -138), (44, -132)):   # whisker dots
        for s in (-1, 1): c.circle(*P(s * x, y), 3, stroke=1, fill=0)
    # cut-out eyes and string holes
    c.setDash(6, 4); c.setStrokeColorRGB(*GREY); c.setLineWidth(1.6)
    for s in (-1, 1):
        c.ellipse(cx + s * 75 - 36, cy + 10, cx + s * 75 + 36, cy + 50, stroke=1, fill=0)
        c.circle(*P(s * 192, 14), 7, stroke=1, fill=0)
    c.setDash()
    c.setFont('Helvetica', 10); c.setFillColorRGB(*GREY)
    c.drawCentredString(cx - 75, cy + 56, 'cut out'); c.drawCentredString(cx + 75, cy + 56, 'cut out')
    c.drawCentredString(cx - 192, cy - 4, 'hole'); c.drawCentredString(cx + 192, cy - 4, 'hole')
    # colour guide and steps
    y = 200
    c.setFillColorRGB(*INK); c.setFont('Helvetica-Bold', 13); c.drawString(M, y, 'Colour guide')
    x = M
    for fill, label in (((.98, .55, 0), 'fur: orange'), ((1, 1, 1), 'cheeks and chin: white'), ((.13, .13, .13), 'nose: black')):
        c.setFillColorRGB(*fill); c.setStrokeColorRGB(*GREY); c.setLineWidth(1); c.circle(x + 9, y - 24, 8, stroke=1, fill=1)
        c.setFillColorRGB(.25, .25, .23); c.setFont('Helvetica', 12); c.drawString(x + 24, y - 28, label)
        x += 24 + c.stringWidth(label, 'Helvetica', 12) + 26
    c.setFillColorRGB(*INK); c.setFont('Helvetica-Bold', 13); c.drawString(M, y - 62, 'Make it')
    c.setFillColorRGB(.25, .25, .23); c.setFont('Helvetica', 12)
    for i, step in enumerate(('1. Colour the fox.', '2. Cut round the thick line.', '3. A grown-up cuts out the eyes and the two holes.',
                              '4. Tie string or elastic through the holes.')):
        c.drawString(M, y - 84 - i * 18, step)

SHEETS = [
    ('label-the-mammal', 'Label the mammal', 'Easy', 'fox', label_mammal),
    ('match-the-words', 'Match the words', 'Easy', 'otter', match_words),
    ('trace-the-words', 'Trace the words', 'Easy', 'cat', trace_words),
    ('mothers-and-babies', 'Mothers and babies', 'Easy', 'lamb', mother_baby),
    ('animal-homes', 'Animal homes', 'Medium', 'badger', animal_homes),
    ('mammal-or-not', 'Mammal or not?', 'Medium', 'bat', mammal_or_not),
    ('fox-mask', 'Make a fox mask', 'Medium', 'fox', fox_mask),
    ('draw-your-own-mammal', 'Draw your own mammal', 'Hard', 'hedgehog', draw_label),
]

listed = []
ALL4 = 'mammals-worksheets-all-a4-v1.pdf'; ALL5 = 'mammals-worksheets-all-a5-v1.pdf'
allc = canvas.Canvas(os.path.join(OUTDIR, ALL4), pagesize=A4)
allc.setTitle('Mammal Discovery Club worksheets'); allc.setAuthor('Mammal Discovery Club')
for sid, title, level, cover, fn in SHEETS:
    path = os.path.join(OUTDIR, f'{sid}-a4-v1.pdf')
    c = canvas.Canvas(path, pagesize=A4); c.setTitle(f'Mammal Discovery Club worksheet: {title}'); c.setAuthor('Mammal Discovery Club')
    fn(c); footer(c); c.showPage(); c.save()
    fn(allc); footer(allc); allc.showPage()
    listed.append({'id': sid, 'title': title, 'level': level, 'cover': f'{PICS}/{cover}.webp',
                   'path': f'assets/printables/worksheets/{os.path.basename(path)}', 'bytes': os.path.getsize(path)})
    print(path, os.path.getsize(path) // 1024, 'KB')
allc.save()
pack = {'title': 'All worksheets', 'path': f'assets/printables/worksheets/{ALL4}', 'bytes': os.path.getsize(os.path.join(OUTDIR, ALL4)), 'pageCount': len(SHEETS)}

# A5: two copies of each sheet on landscape A4.
all5 = canvas.Canvas(os.path.join(OUTDIR, ALL5), pagesize=landscape(A4))
all5.setTitle('Mammal Discovery Club worksheets (A5)'); all5.setAuthor('Mammal Discovery Club')
for entry, (sid, title, level, cover, fn) in zip(listed, SHEETS):
    path = os.path.join(OUTDIR, f'{sid}-a5-v1.pdf')
    c = canvas.Canvas(path, pagesize=landscape(A4)); c.setTitle(f'Mammal Discovery Club worksheet (A5): {title}'); c.setAuthor('Mammal Discovery Club')
    two_up(c, fn); c.showPage(); c.save()
    two_up(all5, fn); all5.showPage()
    entry['a5Path'] = f'assets/printables/worksheets/{os.path.basename(path)}'; entry['a5Bytes'] = os.path.getsize(path)
    print(path, os.path.getsize(path) // 1024, 'KB')
all5.save()
pack['a5Path'] = f'assets/printables/worksheets/{ALL5}'; pack['a5Bytes'] = os.path.getsize(os.path.join(OUTDIR, ALL5))
js = ('// Generated by scripts/create-worksheets.py; run it again when a worksheet changes.\n'
      f'export const worksheets = {json.dumps(listed, indent=2)};\nexport const worksheetsPack = {json.dumps(pack, indent=2)};\n')
open(os.path.join(ROOT, 'src', 'topics', 'worksheets.js'), 'w', encoding='utf-8', newline='\n').write(js)
