"""Take-home sight word sheets (Weekly sight words, 6 Dec 2026): one A4 page for each of the 25 weeks.

Each sheet has the week's 4 sight words to read, trace (dotted letters on handwriting lines, red start dot)
and write; the week's word family with its 4 pictures and dotted words; and a "Read to a grown-up" row with
a box for each school day and a signature line. Words and families come from src/topics/sight-words.js,
pictures from src/topics/sight-word-pictures.js (this app's pictures).
Writes assets/printables/sight-words/:
  sight-words-week-NN-a4-v1.pdf   one week (the week page's Print button)
  sight-words-all-a4-v1.pdf       all 25 weeks, one per A4 page
  sight-words-all-a5-v1.pdf       all 25 weeks, two copies of a week on landscape A4, cut in half
and src/topics/sight-sheets.js for the app.
Run from the repository root:  python -I scripts/create-sight-sheets.py
"""
import io, json, os, subprocess
from collections import deque
from PIL import Image, ImageDraw, ImageFont
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

ROOT = os.getcwd()
OUTDIR = os.path.join(ROOT, 'assets', 'printables', 'sight-words')
os.makedirs(OUTDIR, exist_ok=True)
W, H = A4
LW, LH = landscape(A4)
S5 = (LW / 2) / W
M = 36
GREEN = (.12, .34, .19)
LEAF = (.85, .93, .9)
GREY = (.6, .6, .55)
RULE = (.67, .75, .69)
RED = (.78, .2, .24)
KID = 'C:/Windows/Fonts/comicbd.ttf'   # single-storey a and g, as on the tracing sheets
pdfmetrics.registerFont(TTFont('Kid', KID))
pdfmetrics.registerFont(TTFont('Sans', 'C:/Windows/Fonts/arial.ttf'))
pdfmetrics.registerFont(TTFont('SansB', 'C:/Windows/Fonts/arialbd.ttf'))
APP = 'Mammal Discovery Club'

dump = ("Promise.all([import('./src/topics/sight-words.js'), import('./src/topics/sight-word-pictures.js')])"
        ".then(([a, b]) => console.log(JSON.stringify({weeks: a.SIGHT_WEEKS, pics: b.familyPictures})))")
data = json.loads(subprocess.run(['node', '--input-type=module', '-e', dump], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
weeks, pics = data['weeks'], data['pics']

# ---- dotted letters: the centre line of each letter, a dot every 15 px (as create-tracing-pdfs.py) ----
NB = [(-1, 0), (-1, 1), (0, 1), (1, 1), (1, 0), (1, -1), (0, -1), (-1, -1)]

def thin(fg):
    fg = set(fg); changed = True
    while changed:
        changed = False
        for step in (0, 1):
            gone = []
            for y, x in fg:
                n = [(y + dy, x + dx) in fg for dy, dx in NB]
                b = sum(n)
                if b < 2 or b > 6: continue
                if sum((not n[i]) and n[(i + 1) % 8] for i in range(8)) != 1: continue
                P2, P4, P6, P8 = n[0], n[2], n[4], n[6]
                if step == 0 and (P2 and P4 and P6 or P4 and P6 and P8): continue
                if step == 1 and (P2 and P4 and P8 or P2 and P6 and P8): continue
                gone.append((y, x))
            if gone: fg.difference_update(gone); changed = True
    return fg

def centre_line(fg):
    sk = thin(fg); dist = {}
    for s_ in sorted(sk):
        if s_ in dist: continue
        dist[s_] = 0; q = deque([s_])
        while q:
            y, x = q.popleft()
            for dy, dx in NB:
                t = (y + dy, x + dx)
                if t in sk and t not in dist:
                    dist[t] = dist[(y, x)] + 1; q.append(t)
    return dist

_dotted = {}
def dotted(word):
    """The word in dotted letters: (PNG reader, width px, height px, baseline px from top). Letters 150 px tall."""
    if word in _dotted: return _dotted[word]
    f = ImageFont.truetype(KID, 200); w = round(f.getlength(word)) + 30; h = 280
    im = Image.new('L', (w, h), 255); ImageDraw.Draw(im).text((15, 210), word, font=f, fill=0, anchor='ls')
    px = im.load(); dist = centre_line((y, x) for y in range(h) for x in range(w) if px[x, y] < 140)
    out = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(out)
    for (y, x), k in dist.items():
        if k % 15 == 0: d.ellipse([x - 5, y - 5, x + 5, y + 5], fill=(60, 60, 56, 255))
    buf = io.BytesIO(); out.save(buf, 'PNG', optimize=True); buf.seek(0)
    _dotted[word] = (ImageReader(buf), w, h, 210, 15)
    return _dotted[word]

_pic = {}
def picture(word):
    path = pics.get(word.lower())
    if not path: return None
    if path not in _pic:
        im = Image.open(os.path.join(ROOT, path)).convert('RGBA'); im.thumbnail((360, 360), Image.LANCZOS)
        bg = Image.new('RGB', im.size, 'white'); bg.paste(im, mask=im.split()[3])
        buf = io.BytesIO(); bg.save(buf, 'JPEG', quality=85); buf.seek(0)
        _pic[path] = (ImageReader(buf), im.width, im.height)
    return _pic[path]

def lines(c, x0, x1, base, size):
    """Handwriting lines for letters `size` pt from the baseline to the top line."""
    c.setStrokeColorRGB(*RULE); c.setLineWidth(.8); c.setDash()
    c.line(x0, base + size, x1, base + size)
    c.setDash(3, 3); c.line(x0, base + size * .52, x1, base + size * .52); c.setDash()
    c.setStrokeColorRGB(*GREEN); c.setLineWidth(1.2); c.line(x0, base, x1, base)

def trace(c, word, x, base, size):
    """Dotted word with its baseline at `base`, letters `size` pt tall (cap height), red start dot."""
    img, w, h, bl, pad = dotted(word)
    s = size / 150 * .98
    c.drawImage(img, x - pad * s, base - (h - bl) * s, w * s, h * s, mask='auto')
    c.setFillColorRGB(*RED); c.circle(x + 3, base + size * .72, 3, stroke=0, fill=1)
    return (w - 2 * pad) * s

def sheet(c, wk):
    n = wk['week']
    # Header band
    c.setFillColorRGB(*LEAF); c.roundRect(M, H - M - 62, W - 2 * M, 62, 14, stroke=0, fill=1)
    c.setFillColorRGB(*GREEN); c.setFont('Kid', 26); c.drawString(M + 18, H - M - 40, f'Week {n}: my take-home words')
    c.setFillColorRGB(.2, .2, .18); c.setFont('Sans', 12)
    c.drawString(M + 4, H - M - 90, 'Name:'); c.drawString(W - M - 190, H - M - 90, 'Date:')
    c.setStrokeColorRGB(*GREY); c.setLineWidth(1)
    c.line(M + 44, H - M - 92, M + 290, H - M - 92); c.line(W - M - 156, H - M - 92, W - M - 4, H - M - 92)

    # 1. Sight words: read, trace, write
    y = H - M - 128
    c.setFillColorRGB(*GREEN); c.setFont('SansB', 15); c.drawString(M + 4, y, 'Read it, trace it, write it')
    c.setFillColorRGB(.35, .35, .32); c.setFont('Sans', 10); c.drawRightString(W - M - 4, y, 'Start each word at the red dot.')
    size, row = 32, 76
    for i, word in enumerate(wk['words']):
        base = y - 52 - i * row
        # the word to read, in a card
        c.setStrokeColorRGB(*RULE); c.setLineWidth(1.2); c.setFillColorRGB(1, 1, 1)
        c.roundRect(M + 4, base - 16, 128, size + 34, 10, stroke=1, fill=1)
        c.setFillColorRGB(.12, .12, .11); c.setFont('Kid', 32); c.drawCentredString(M + 68, base, word)
        # trace it once, then the rest of the lines are for writing it
        x0 = M + 148
        lines(c, x0, W - M - 4, base, size)
        trace(c, word, x0 + 8, base, size)

    # 2. Word family
    fy = y - 52 - 3 * row - 52
    c.setFillColorRGB(*GREEN); c.setFont('SansB', 15); c.drawString(M + 4, fy, f'Word family: -{wk["family"]}')
    c.setFillColorRGB(.35, .35, .32); c.setFont('Sans', 10); c.drawRightString(W - M - 4, fy, 'Same ending, new start. Say it, then trace it.')
    cw = (W - 2 * M - 3 * 12) / 4; ch = 196; top = fy - 12
    for i, word in enumerate(wk['familyWords']):
        x = M + i * (cw + 12)
        c.setStrokeColorRGB(*RULE); c.setLineWidth(1.2); c.setFillColorRGB(1, 1, 1)
        c.roundRect(x, top - ch, cw, ch, 12, stroke=1, fill=1)
        p = picture(word)
        if p:
            img, pw, ph = p; box = 96; s = min((cw - 20) / pw, box / ph)
            c.drawImage(img, x + cw / 2 - pw * s / 2, top - 10 - box / 2 - ph * s / 2, pw * s, ph * s)
        start, end = word[:len(word) - len(wk['family'])], word[-len(wk['family']):]
        c.setFont('Kid', 28)
        sw, ew = c.stringWidth(start, 'Kid', 28), c.stringWidth(end, 'Kid', 28)
        tx = x + cw / 2 - (sw + ew) / 2; ty = top - 138
        c.setFillColorRGB(.12, .12, .11); c.drawString(tx, ty, start)
        c.setFillColorRGB(.13, .5, .3); c.drawString(tx + sw, ty, end)
        lines(c, x + 10, x + cw - 10, top - ch + 16, 22)
        img, dw, dh, bl, pad = dotted(word); dws = (dw - 2 * pad) * 22 / 150 * .98
        trace(c, word, x + cw / 2 - dws / 2, top - ch + 16, 22)

    # 3. Read to a grown-up
    gy = top - ch - 40
    c.setFillColorRGB(*GREEN); c.setFont('SansB', 15); c.drawString(M + 4, gy, 'I read my words to a grown-up')
    days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
    for i, d in enumerate(days):
        bx = M + 4 + i * 64
        c.setStrokeColorRGB(*GREEN); c.setLineWidth(1.4); c.setFillColorRGB(1, 1, 1)
        c.roundRect(bx, gy - 46, 28, 28, 6, stroke=1, fill=1)
        c.setFillColorRGB(.2, .2, .18); c.setFont('Sans', 11); c.drawString(bx + 32, gy - 37, d)
    c.setFont('Sans', 11); c.drawString(M + 336, gy - 37, "Grown-up:")
    c.setStrokeColorRGB(*GREY); c.setLineWidth(1); c.line(M + 392, gy - 39, W - M - 4, gy - 39)

def footer(c, note):
    c.setFont('Sans', 8); c.setFillColorRGB(.55, .55, .5)
    c.drawString(M, M - 16, f'{APP} · Weekly sight words'); c.drawRightString(W - M, M - 16, note)

def a4(path, wks, title):
    c = canvas.Canvas(path, pagesize=A4); c.setTitle(title); c.setAuthor(APP)
    for wk in wks: sheet(c, wk); footer(c, 'Print on A4 at actual size (100%)'); c.showPage()
    c.save(); return os.path.getsize(path)

def rel(name): return f'assets/printables/sight-words/{name}'

weekly = []
for wk in weeks:
    name = f'sight-words-week-{wk["week"]:02d}-a4-v1.pdf'
    size = a4(os.path.join(OUTDIR, name), [wk], f'{APP}: sight words week {wk["week"]}')
    weekly.append({'week': wk['week'], 'path': rel(name), 'bytes': size})
ALL4, ALL5 = 'sight-words-all-a4-v1.pdf', 'sight-words-all-a5-v1.pdf'
all4 = a4(os.path.join(OUTDIR, ALL4), weeks, f'{APP}: take-home sight words, weeks 1 to 25')
c5 = canvas.Canvas(os.path.join(OUTDIR, ALL5), pagesize=landscape(A4))
c5.setTitle(f'{APP}: take-home sight words (A5)'); c5.setAuthor(APP)
for wk in weeks:
    for i in (0, 1):
        c5.saveState(); c5.translate(i * LW / 2, (LH - H * S5) / 2); c5.scale(S5, S5)
        sheet(c5, wk); footer(c5, 'A5 · print on A4 landscape, cut in half'); c5.restoreState()
    c5.saveState(); c5.setStrokeColorRGB(*GREY); c5.setLineWidth(.8); c5.setDash(5, 4)
    c5.line(LW / 2, 14, LW / 2, LH - 14); c5.restoreState(); c5.showPage()
c5.save()

pack = {'title': 'Take-home sight words', 'path': rel(ALL4), 'bytes': all4, 'a5Path': rel(ALL5),
        'a5Bytes': os.path.getsize(os.path.join(OUTDIR, ALL5)), 'pageCount': len(weeks), 'weeks': weekly}
js = ('// Generated by scripts/create-sight-sheets.py; run it again when sight-words.js or its pictures change.\n'
      f'export const sightSheetsPack = {json.dumps(pack, indent=2)};\n')
open(os.path.join(ROOT, 'src', 'topics', 'sight-sheets.js'), 'w', encoding='utf-8', newline='\n').write(js)
print(pack['path'], all4 // 1024, 'KB;', pack['a5Path'], pack['a5Bytes'] // 1024, 'KB; weeks', min(w['bytes'] for w in weekly) // 1024, '-', max(w['bytes'] for w in weekly) // 1024, 'KB')
