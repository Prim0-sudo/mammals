"""Word Play take-home sheets (owner, 6 Dec 2026): one A4 sheet per week (36), plus all-weeks packs in A4
and A5, like the take-home sight word sheets. No pictures: big words in two colours, and the shared school
print tracing letters (scripts/school_print.py). Writes src/topics/word-play-sheets.js.

Each sheet: two opposites (read the word, trace its opposite, write it), a pair of similar words, a word with
two meanings (draw each meaning), a doing word (today / yesterday) and "I read my words to a grown-up".
Run: python -I scripts/create-word-play-sheets.py   (from the repo root; change APP in each app)
"""
import os, sys, json, subprocess
sys.path.insert(0, os.path.join(os.getcwd(), 'scripts'))
from reportlab.lib.pagesizes import A4, landscape
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from school_print import draw_word, word_width

ROOT = os.getcwd()
OUTDIR = os.path.join(ROOT, 'assets', 'printables', 'word-play')
os.makedirs(OUTDIR, exist_ok=True)
W, H = A4
LW, LH = landscape(A4)
S5 = (LW / 2) / W
M = 36
GREEN = (.12, .34, .19)
LEAF = (.85, .93, .9)
GREY = (.6, .6, .55)
RULE = (.67, .75, .69)
BLUE, BLUE_BG = (.12, .37, .66), (.9, .94, .98)
ORANGE, ORANGE_BG = (.75, .32, .06), (1, .94, .88)
PURPLE, PLUM = (.36, .23, .54), (.64, .22, .54)
TS = 40                   # tracing size: baseline to top line, in points
TRACE_STYLE = 'dots'      # the owner's pick from docs/tracing-letters/samples.pdf
pdfmetrics.registerFont(TTFont('Kid', 'C:/Windows/Fonts/comicbd.ttf'))
pdfmetrics.registerFont(TTFont('Sans', 'C:/Windows/Fonts/arial.ttf'))
pdfmetrics.registerFont(TTFont('SansB', 'C:/Windows/Fonts/arialbd.ttf'))
APP = 'Mammal Discovery Club'

dump = "import('./src/topics/word-play.js').then((a) => console.log(JSON.stringify(a.WORD_PLAY_WEEKS)))"
weeks = json.loads(subprocess.run(['node', '--input-type=module', '-e', dump], cwd=ROOT, capture_output=True, text=True, check=True).stdout)

def lines(c, x0, x1, base, size):
    """Handwriting lines: top line, dashed middle (x-height), baseline. `size` = baseline to top line."""
    c.setStrokeColorRGB(*RULE); c.setLineWidth(.8); c.setDash()
    c.line(x0, base + size, x1, base + size)
    c.setDash(3, 3); c.line(x0, base + size / 2, x1, base + size / 2); c.setDash()
    c.setStrokeColorRGB(*GREEN); c.setLineWidth(1.2); c.line(x0, base, x1, base)

def trace(c, word, x, base, size, room):
    """The word to trace, made smaller if it would not leave room to write it again."""
    s = size
    while word_width(word) * s / 2 > room and s > 16: s -= 1
    draw_word(c, word, x, base, s, TRACE_STYLE)

def card(c, x, y, w, h, word, ink, bg, fs=26):
    c.setFillColorRGB(*bg); c.setStrokeColorRGB(*ink); c.setLineWidth(1.6)
    c.roundRect(x, y, w, h, 10, stroke=1, fill=1)
    while c.stringWidth(word, 'Kid', fs) > w - 14 and fs > 12: fs -= 1
    c.setFillColorRGB(*ink); c.setFont('Kid', fs); c.drawCentredString(x + w / 2, y + h / 2 - fs * .35, word)

def arrow(c, x0, x1, y, both=True):
    c.setStrokeColorRGB(*GREY); c.setFillColorRGB(*GREY); c.setLineWidth(2); c.line(x0 + 4, y, x1 - 4, y)
    for x, d in ((x1, 1), (x0, -1)) if both else ((x1, 1),):
        p = c.beginPath(); p.moveTo(x - d * 1, y); p.lineTo(x - d * 9, y + 5); p.lineTo(x - d * 9, y - 5); p.close(); c.drawPath(p, stroke=0, fill=1)

def heading(c, y, title, note):
    c.setFillColorRGB(*GREEN); c.setFont('SansB', 15); c.drawString(M + 4, y, title)
    c.setFillColorRGB(.35, .35, .32); c.setFont('Sans', 10); c.drawRightString(W - M - 4, y, note)

def pair_row(c, base, a, b, ink_a, bg_a, ink_b, bg_b, both=True):
    """Card with word a, an arrow, card with word b; then lines to trace b and write it."""
    card(c, M + 4, base - 14, 104, 48, a, ink_a, bg_a)
    arrow(c, M + 110, M + 138, base + 10, both)
    card(c, M + 140, base - 14, 104, 48, b, ink_b, bg_b)
    x0 = M + 258
    lines(c, x0, W - M - 4, base, TS)
    trace(c, b, x0 + 8, base, TS, W - M - 4 - x0 - 16)

def sheet(c, wk):
    n = wk['week']
    c.setFillColorRGB(*LEAF); c.roundRect(M, H - M - 62, W - 2 * M, 62, 14, stroke=0, fill=1)
    c.setFillColorRGB(*GREEN); c.setFont('Kid', 26); c.drawString(M + 18, H - M - 40, f'Week {n}: Word Play')
    c.setFillColorRGB(.2, .2, .18); c.setFont('Sans', 12)
    c.drawString(M + 4, H - M - 90, 'Name:'); c.drawString(W - M - 190, H - M - 90, 'Date:')
    c.setStrokeColorRGB(*GREY); c.setLineWidth(1)
    c.line(M + 44, H - M - 92, M + 290, H - M - 92); c.line(W - M - 156, H - M - 92, W - M - 4, H - M - 92)

    # 1. Opposites
    y = H - M - 126
    heading(c, y, 'Opposites', 'Read the word. Trace its opposite, then write it.')
    for i, (a, b) in enumerate(wk['opposites']):
        pair_row(c, y - 50 - i * 66, a, b, BLUE, BLUE_BG, ORANGE, ORANGE_BG)

    # 2. Similar words
    y2 = y - 50 - 66 - 56
    heading(c, y2, 'Similar words', 'These two words mean nearly the same.')
    a, b = wk['similar']
    pair_row(c, y2 - 50, a, b, GREEN, LEAF, (.35, .54, .12), (.94, .97, .88))

    # 3. Two meanings: draw each one
    y3 = y2 - 50 - 46
    t = wk['twoMeaning']
    heading(c, y3, f'Two meanings: {t["word"]}', 'Draw a picture for each meaning.')
    bw = (W - 2 * M - 8 - 12) / 2; bh = 136; top = y3 - 12
    for i, m in enumerate(t['meanings']):
        x = M + 4 + i * (bw + 12)
        c.setStrokeColorRGB(*RULE); c.setLineWidth(1.2); c.setFillColorRGB(1, 1, 1)
        c.roundRect(x, top - bh, bw, bh, 12, stroke=1, fill=1)
        c.setFillColorRGB(*ORANGE); c.setFont('SansB', 13); c.drawString(x + 10, top - 20, f'{i + 1}.')
        c.setFillColorRGB(.2, .2, .18); fs = 11.5
        while c.stringWidth(m, 'Sans', fs) > bw - 40 and fs > 8: fs -= .5
        c.setFont('Sans', fs); c.drawString(x + 28, top - 20, m)

    # 4. Doing word: today and yesterday
    y4 = top - bh - 34
    now, past = wk['verb']
    heading(c, y4, 'Doing word', 'Today I ' + now + '. Yesterday I ' + past + '.')
    base = y4 - 62
    c.setFillColorRGB(.3, .3, .28); c.setFont('Sans', 10); c.drawString(M + 8, base + 40, 'Today'); c.drawString(M + 144, base + 40, 'Yesterday')
    card(c, M + 4, base - 14, 104, 48, now, PURPLE, (.95, .92, .98))
    arrow(c, M + 110, M + 138, base + 10, both=False)
    card(c, M + 140, base - 14, 104, 48, past, PLUM, (.98, .91, .96))
    x0 = M + 258
    lines(c, x0, W - M - 4, base, TS)
    trace(c, past, x0 + 8, base, TS, W - M - 4 - x0 - 16)

    # 5. Read to a grown-up
    gy = base - 46
    c.setFillColorRGB(*GREEN); c.setFont('SansB', 15); c.drawString(M + 4, gy, 'I read my words to a grown-up')
    for i, d in enumerate(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']):
        bx = M + 4 + i * 64
        c.setStrokeColorRGB(*GREEN); c.setLineWidth(1.4); c.setFillColorRGB(1, 1, 1)
        c.roundRect(bx, gy - 46, 28, 28, 6, stroke=1, fill=1)
        c.setFillColorRGB(.2, .2, .18); c.setFont('Sans', 11); c.drawString(bx + 32, gy - 37, d)
    c.setFont('Sans', 11); c.drawString(M + 336, gy - 37, 'Grown-up:')
    c.setStrokeColorRGB(*GREY); c.setLineWidth(1); c.line(M + 392, gy - 39, W - M - 4, gy - 39)

def footer(c, note):
    c.setFont('Sans', 8); c.setFillColorRGB(.55, .55, .5)
    c.drawString(M, M - 16, f'{APP} · Word Play'); c.drawRightString(W - M, M - 16, note)

def a4(path, wks, title):
    c = canvas.Canvas(path, pagesize=A4); c.setTitle(title); c.setAuthor(APP)
    for wk in wks: sheet(c, wk); footer(c, 'Print on A4 at actual size (100%)'); c.showPage()
    c.save(); return os.path.getsize(path)

def rel(name): return f'assets/printables/word-play/{name}'

weekly = []
for wk in weeks:
    name = f'word-play-week-{wk["week"]:02d}-a4-v1.pdf'
    size = a4(os.path.join(OUTDIR, name), [wk], f'{APP}: Word Play week {wk["week"]}')
    weekly.append({'week': wk['week'], 'path': rel(name), 'bytes': size})
ALL4, ALL5 = 'word-play-all-a4-v1.pdf', 'word-play-all-a5-v1.pdf'
all4 = a4(os.path.join(OUTDIR, ALL4), weeks, f'{APP}: take-home Word Play, weeks 1 to {len(weeks)}')
c5 = canvas.Canvas(os.path.join(OUTDIR, ALL5), pagesize=landscape(A4))
c5.setTitle(f'{APP}: take-home Word Play (A5)'); c5.setAuthor(APP)
for wk in weeks:
    for i in (0, 1):
        c5.saveState(); c5.translate(i * LW / 2, (LH - H * S5) / 2); c5.scale(S5, S5)
        sheet(c5, wk); footer(c5, 'A5 · print on A4 landscape, cut in half'); c5.restoreState()
    c5.saveState(); c5.setStrokeColorRGB(*GREY); c5.setLineWidth(.8); c5.setDash(5, 4)
    c5.line(LW / 2, 14, LW / 2, LH - 14); c5.restoreState(); c5.showPage()
c5.save()

pack = {'title': 'Take-home Word Play', 'path': rel(ALL4), 'bytes': all4, 'a5Path': rel(ALL5),
        'a5Bytes': os.path.getsize(os.path.join(OUTDIR, ALL5)), 'pageCount': len(weeks), 'weeks': weekly}
js = ('// Generated by scripts/create-word-play-sheets.py; run it again when word-play.js changes.\n'
      f'export const wordPlaySheetsPack = {json.dumps(pack, indent=2)};\n')
open(os.path.join(ROOT, 'src', 'topics', 'word-play-sheets.js'), 'w', encoding='utf-8', newline='\n').write(js)
print(pack['path'], all4 // 1024, 'KB;', pack['a5Path'], pack['a5Bytes'] // 1024, 'KB')
