"""Take-home sight word sheets (owner, 7 Dec 2026): 36 weeks of 4 to 15 words, two versions a week.

Full: 2 or 3 A4 pages. Practice pages hold up to 8 of the week's words to read, trace (school-print dotted
letters, scripts/school_print.py) and write; the last page has the word family with its 4 pictures and
dotted words, every word of the week to read, and a "Read to a grown-up" row.
Compact: the whole week on one A4 page, in smaller print, for older or quicker children.
The teacher picks one. Words come from the shared literacy pack (vendor/literacy, run npm start or npm test
once to link it), pictures from sight-word-pictures.js and then the pack's plain pictures.
Writes assets/printables/sight-words/:
  sight-words-week-NN-a4-v2.pdf           one week, full (2 or 3 pages)
  sight-words-week-NN-compact-a4-v2.pdf   one week, one page
  sight-words-all-a4-v2.pdf               all 36 weeks, full
  sight-words-all-compact-a4-v2.pdf       all 36 weeks, compact
  sight-words-all-compact-a5-v2.pdf       all 36 compact pages, two copies on landscape A4, cut in half
and src/topics/sight-sheets.js for the app.
Run from the repository root:  python -I scripts/create-sight-sheets.py
"""
import io, json, os, subprocess
from PIL import Image, ImageDraw, ImageFont
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
import sys as _sys; _sys.path.insert(0, os.path.join(os.getcwd(), 'scripts'))
from school_print import draw_word, word_width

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
KID = 'C:/Windows/Fonts/comicbd.ttf'   # single-storey a and g, as on the tracing sheets
pdfmetrics.registerFont(TTFont('Kid', KID))
pdfmetrics.registerFont(TTFont('Sans', 'C:/Windows/Fonts/arial.ttf'))
pdfmetrics.registerFont(TTFont('SansB', 'C:/Windows/Fonts/arialbd.ttf'))
APP = 'Mammal Discovery Club'

dump = ("Promise.all([import('./vendor/literacy/v1/src/sight-words.js'), import('./src/topics/sight-word-pictures.js'),"
        " import('./vendor/literacy/v1/src/pictures.js')])"
        ".then(([a, b, c]) => console.log(JSON.stringify({weeks: a.SIGHT_WEEKS, pics: {...Object.fromEntries("
        "Object.entries(c.NEUTRAL_PICTURES).map(([k, v]) => [k, 'vendor/literacy/' + v])), ...b.familyPictures}})))")
data = json.loads(subprocess.run(['node', '--input-type=module', '-e', dump], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
weeks, pics = data['weeks'], data['pics']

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
    c.setDash(3, 3); c.line(x0, base + size / 2, x1, base + size / 2); c.setDash()
    c.setStrokeColorRGB(*GREEN); c.setLineWidth(1.2); c.line(x0, base, x1, base)

def trace(c, word, x, base, size):
    """The word in shared school-print dots (owner's pick, 6 Dec 2026): baseline `base`, top line `size` pt up."""
    return draw_word(c, word, x, base, size, 'dots')

PER_PAGE = 8

def header(c, title, sub=None):
    c.setFillColorRGB(*LEAF); c.roundRect(M, H - M - 50, W - 2 * M, 50, 12, stroke=0, fill=1)
    c.setFillColorRGB(*GREEN); c.setFont('Kid', 22); c.drawString(M + 16, H - M - 33, title)
    if sub: c.setFont('Sans', 10); c.setFillColorRGB(.3, .3, .28); c.drawRightString(W - M - 16, H - M - 30, sub)
    c.setFillColorRGB(.2, .2, .18); c.setFont('Sans', 11)
    c.drawString(M + 4, H - M - 72, 'Name:'); c.drawString(W - M - 180, H - M - 72, 'Date:')
    c.setStrokeColorRGB(*GREY); c.setLineWidth(1)
    c.line(M + 40, H - M - 74, M + 280, H - M - 74); c.line(W - M - 148, H - M - 74, W - M - 4, H - M - 74)
    return H - M - 100

def heading(c, y, text, hint):
    c.setFillColorRGB(*GREEN); c.setFont('SansB', 14); c.drawString(M + 4, y, text)
    c.setFillColorRGB(.35, .35, .32); c.setFont('Sans', 9.5); c.drawRightString(W - M - 4, y, hint)

def word_rows(c, words, y, size, row, card_w, x0=M + 4, x1=W - M - 4):
    """A card with the word to read, then handwriting lines with the word traced once, room to write it."""
    for i, word in enumerate(words):
        base = y - i * row
        fs = size
        while c.stringWidth(word, 'Kid', fs) > card_w - 12: fs -= 1
        c.setStrokeColorRGB(*RULE); c.setLineWidth(1.1); c.setFillColorRGB(1, 1, 1)
        c.roundRect(x0, base - size * .45, card_w, size * 1.55, 8, stroke=1, fill=1)
        c.setFillColorRGB(.12, .12, .11); c.setFont('Kid', fs); c.drawCentredString(x0 + card_w / 2, base, word)
        lx = x0 + card_w + 12
        lines(c, lx, x1, base, size)
        trace(c, word, lx + 6, base, size)

def family(c, wk, top, cw, ch, size, box, gap=10, x0=M):
    for i, word in enumerate(wk['familyWords']):
        x = x0 + i * (cw + gap)
        c.setStrokeColorRGB(*RULE); c.setLineWidth(1.1); c.setFillColorRGB(1, 1, 1)
        c.roundRect(x, top - ch, cw, ch, 10, stroke=1, fill=1)
        p = picture(word)
        if p:
            img, pw, ph = p; s = min((cw - 16) / pw, box / ph)
            c.drawImage(img, x + cw / 2 - pw * s / 2, top - 8 - box / 2 - ph * s / 2, pw * s, ph * s)
        start, end = word[:len(word) - len(wk['family'])], word[-len(wk['family']):]
        c.setFont('Kid', size)
        sw, ew = c.stringWidth(start, 'Kid', size), c.stringWidth(end, 'Kid', size)
        tx = x + cw / 2 - (sw + ew) / 2; ty = top - box - 16 - size * .8
        c.setFillColorRGB(.12, .12, .11); c.drawString(tx, ty, start)
        c.setFillColorRGB(.13, .5, .3); c.drawString(tx + sw, ty, end)
        t = size * .75
        lines(c, x + 8, x + cw - 8, top - ch + 10, t)
        trace(c, word, x + cw / 2 - word_width(word) * t / 4, top - ch + 10, t)

def chips(c, words, y, size=15):
    """Every word of the week, to read, wrapped in rows."""
    x = M + 4
    for word in words:
        w = c.stringWidth(word, 'Kid', size) + 18
        if x + w > W - M - 4: x = M + 4; y -= size + 16
        c.setStrokeColorRGB(*RULE); c.setLineWidth(1); c.setFillColorRGB(1, 1, 1)
        c.roundRect(x, y - 6, w, size + 10, 7, stroke=1, fill=1)
        c.setFillColorRGB(.12, .12, .11); c.setFont('Kid', size); c.drawString(x + 9, y, word)
        x += w + 8
    return y

def grown_up(c, gy):
    c.setFillColorRGB(*GREEN); c.setFont('SansB', 13); c.drawString(M + 4, gy, 'I read my words to a grown-up')
    for i, d in enumerate(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']):
        bx = M + 4 + i * 60
        c.setStrokeColorRGB(*GREEN); c.setLineWidth(1.3); c.setFillColorRGB(1, 1, 1)
        c.roundRect(bx, gy - 36, 22, 22, 5, stroke=1, fill=1)
        c.setFillColorRGB(.2, .2, .18); c.setFont('Sans', 10); c.drawString(bx + 26, gy - 29, d)
    c.setFont('Sans', 10); c.drawString(M + 316, gy - 29, 'Grown-up:')
    c.setStrokeColorRGB(*GREY); c.setLineWidth(1); c.line(M + 368, gy - 31, W - M - 4, gy - 31)

def full_pages(c, wk, note):
    """2 or 3 pages: practice pages of up to 8 words, then the family page."""
    n, words = wk['week'], wk['words']
    parts = [words[i:i + PER_PAGE] for i in range(0, len(words), PER_PAGE)]
    total = len(parts) + 1
    for k, part in enumerate(parts):
        y = header(c, f'Week {n}: my take-home words', f'Page {k + 1} of {total}')
        heading(c, y, 'Read it, trace it, write it', 'Read the word, trace it, then write it on the line.')
        row = min(96, (y - 48 - (M + 40)) / len(part))
        word_rows(c, part, y - 48, 30, row, 130)
        footer(c, note); c.showPage()
    y = header(c, f'Week {n}: word family', f'Page {total} of {total}')
    heading(c, y, f'Word family: -{wk["family"]}', 'Same ending, new start. Say it, then trace it.')
    cw = (W - 2 * M - 3 * 10) / 4
    family(c, wk, y - 12, cw, 210, 28, 110)
    cy = y - 12 - 210 - 34
    heading(c, cy, 'All my words this week', 'Read each word. Colour it in when you know it.')
    end = chips(c, words, cy - 30, 18)
    gy = M + 56
    sy = end - 44
    heading(c, sy, 'Write a sentence', "Use one or more of this week's words.")
    k = int((sy - 30 - (gy + 30)) // 58)
    for i in range(max(k, 1)): lines(c, M + 4, W - M - 4, sy - 54 - i * 58, 26)
    grown_up(c, gy)
    footer(c, note); c.showPage()

def compact_page(c, wk, note):
    """The whole week on one page in smaller print."""
    n, words = wk['week'], wk['words']
    y = header(c, f'Week {n}: all my words', f'{len(words)} words · one page')
    heading(c, y, 'Read it, trace it, write it', 'Read, trace, then write it.')
    half = (len(words) + 1) // 2
    cols = [words[:half], words[half:]] if len(words) > 6 else [words]
    gy = M + 56; fam_h = 160
    avail = (y - 34) - (gy + 40 + fam_h + 50)
    row = max(36, min(80, avail / max(len(cols[0]) - 1 + .4, 1)))
    size = 24 if row >= 60 else 18
    colw = (W - 2 * M - 16) / len(cols)
    for j, col in enumerate(cols):
        x0 = M + 4 + j * (colw + 16)
        word_rows(c, col, y - 34, size, row, 84 if size == 18 else 110, x0=x0, x1=x0 + colw - 8)
    fy = gy + 40 + fam_h + 24
    heading(c, fy, f'Word family: -{wk["family"]}', 'Say it, then trace it.')
    cw = (W - 2 * M - 3 * 10) / 4
    family(c, wk, fy - 10, cw, fam_h, 22, 80)
    grown_up(c, gy)
    footer(c, note)

def footer(c, note):
    c.setFont('Sans', 8); c.setFillColorRGB(.55, .55, .5)
    c.drawString(M, M - 16, f'{APP} · Weekly sight words'); c.drawRightString(W - M, M - 16, note)

def a4(path, wks, title, compact=False):
    c = canvas.Canvas(path, pagesize=A4); c.setTitle(title); c.setAuthor(APP)
    pages = 0
    for wk in wks:
        if compact: compact_page(c, wk, 'Print on A4 at actual size (100%)'); c.showPage(); pages += 1
        else: full_pages(c, wk, 'Print on A4 at actual size (100%)'); pages += -(-len(wk['words']) // PER_PAGE) + 1
    c.save(); return os.path.getsize(path), pages

def rel(name): return f'assets/printables/sight-words/{name}'

for f in os.listdir(OUTDIR):
    if f.endswith('-v1.pdf'): os.remove(os.path.join(OUTDIR, f))
weekly = []
for wk in weeks:
    n = wk['week']
    full, comp = f'sight-words-week-{n:02d}-a4-v2.pdf', f'sight-words-week-{n:02d}-compact-a4-v2.pdf'
    fb, fp = a4(os.path.join(OUTDIR, full), [wk], f'{APP}: sight words week {n}')
    cb, _ = a4(os.path.join(OUTDIR, comp), [wk], f'{APP}: sight words week {n}, one page', True)
    weekly.append({'week': n, 'path': rel(full), 'bytes': fb, 'pages': fp, 'compactPath': rel(comp), 'compactBytes': cb})
ALL4, ALLC, ALL5 = 'sight-words-all-a4-v2.pdf', 'sight-words-all-compact-a4-v2.pdf', 'sight-words-all-compact-a5-v2.pdf'
all4, pages4 = a4(os.path.join(OUTDIR, ALL4), weeks, f'{APP}: take-home sight words, weeks 1 to {len(weeks)}')
allc, _ = a4(os.path.join(OUTDIR, ALLC), weeks, f'{APP}: take-home sight words, one page a week', True)
c5 = canvas.Canvas(os.path.join(OUTDIR, ALL5), pagesize=landscape(A4))
c5.setTitle(f'{APP}: take-home sight words, one page a week (A5)'); c5.setAuthor(APP)
for wk in weeks:
    for i in (0, 1):
        c5.saveState(); c5.translate(i * LW / 2, (LH - H * S5) / 2); c5.scale(S5, S5)
        compact_page(c5, wk, 'A5 · print on A4 landscape, cut in half'); c5.restoreState()
    c5.saveState(); c5.setStrokeColorRGB(*GREY); c5.setLineWidth(.8); c5.setDash(5, 4)
    c5.line(LW / 2, 14, LW / 2, LH - 14); c5.restoreState(); c5.showPage()
c5.save()

pack = {'title': 'Take-home sight words', 'path': rel(ALL4), 'bytes': all4, 'pageCount': len(weeks), 'pages': pages4,
        'compactPath': rel(ALLC), 'compactBytes': allc,
        'a5Path': rel(ALL5), 'a5Bytes': os.path.getsize(os.path.join(OUTDIR, ALL5)), 'weeks': weekly}
js = ('// Generated by scripts/create-sight-sheets.py; run it again when sight-words.js or its pictures change.\n'
      f'export const sightSheetsPack = {json.dumps(pack, indent=2)};\n')
open(os.path.join(ROOT, 'src', 'topics', 'sight-sheets.js'), 'w', encoding='utf-8', newline='\n').write(js)
print(pack['path'], all4 // 1024, 'KB,', pages4, 'pages;', ALLC, allc // 1024, 'KB')
