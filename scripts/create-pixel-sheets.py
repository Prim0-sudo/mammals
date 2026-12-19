"""Colour by number printables (owner, 5 Dec 2026): the Pixels pictures as worksheets.

One page per picture from src/topics/pixel-pictures.js, easy first, then medium and hard (19 Dec 2026): a square grid with the number of its colour in
each square, and the numbered colour key underneath. Writes assets/printables/worksheets/
colour-by-number-a4-v1.pdf (one picture per A4 page), colour-by-number-a5-v1.pdf (two copies of each
picture on landscape A4, cut in half) and src/topics/pixel-sheets.js for the Worksheets cards.
Run from the repository root after changing a pixel picture:  python -I scripts/create-pixel-sheets.py
"""
import json, os, subprocess
from reportlab.lib.pagesizes import A4, landscape
from reportlab.pdfgen import canvas

ROOT = os.getcwd()
OUTDIR = os.path.join(ROOT, 'assets', 'printables', 'worksheets')
os.makedirs(OUTDIR, exist_ok=True)
W, H = A4
LW, LH = landscape(A4)
S5 = (LW / 2) / W
M = 40
INK = (.12, .31, .22)
GREY = (.62, .62, .58)
LINE = (.55, .55, .52)

dump = "import('./src/topics/pixel-pictures.js').then(m => console.log(JSON.stringify(m.pixelPictures)))"
pictures = json.loads(subprocess.run(['node', '--input-type=module', '-e', dump], cwd=ROOT, capture_output=True, text=True, check=True).stdout)

rgb = lambda hexc: tuple(int(hexc[i:i + 2], 16) / 255 for i in (1, 3, 5))

def footer(c, note):
    c.setFont('Helvetica', 8); c.setFillColorRGB(.55, .55, .5)
    c.drawString(M, M - 18, 'Mammal Discovery Club · Colour by number'); c.drawRightString(W - M, M - 18, note)

def sheet(p):
    def draw(c):
        c.setFillColorRGB(*INK); c.setFont('Helvetica-Bold', 26); c.drawString(M, H - M - 22, f'Colour by number: {p["name"]}')
        c.setFont('Helvetica', 13); c.drawString(M, H - M - 50, 'Name:')
        c.setStrokeColorRGB(*GREY); c.setLineWidth(1); c.line(M + 44, H - M - 52, M + 280, H - M - 52)
        c.drawString(W - M - 200, H - M - 50, 'Date:'); c.line(W - M - 162, H - M - 52, W - M, H - M - 52)
        c.setFillColorRGB(.25, .25, .23); c.setFont('Helvetica', 15)
        c.drawString(M, H - M - 82, 'Colour each square with the colour of its number.')
        key = list(p['key'].items())
        key_rows = (len(key) + 1) // 2
        top, bottom = H - M - 100, M + 30 + key_rows * 34 + 36
        rows, cols = p['rows'], len(p['rows'][0])
        cell = min((W - 2 * M) / cols, (top - bottom) / len(rows), 34)
        x0 = (W - cell * cols) / 2
        y0 = top - (top - bottom - cell * len(rows)) / 2
        numbers = {letter: i + 1 for i, (letter, _) in enumerate(key)}
        c.setLineWidth(.7); c.setStrokeColorRGB(*LINE)
        for y, row in enumerate(rows):
            for x, ch in enumerate(row):
                if ch == '.': continue
                cx, cy = x0 + x * cell, y0 - (y + 1) * cell
                c.rect(cx, cy, cell, cell, stroke=1, fill=0)
                c.setFillColorRGB(.45, .45, .42); c.setFont('Helvetica', cell * .42)
                c.drawCentredString(cx + cell / 2, cy + cell * .34, str(numbers[ch]))
        # The key: a colour box, its number and its name, two to a row.
        ky = M + 30 + key_rows * 34
        c.setFillColorRGB(*INK); c.setFont('Helvetica-Bold', 14); c.drawString(M, ky + 4, 'Colour key')
        for i, (letter, (hexc, name)) in enumerate(key):
            kx, kyy = M + (i % 2) * (W - 2 * M) / 2, ky - 30 - (i // 2) * 34
            c.setFillColorRGB(*rgb(hexc)); c.setStrokeColorRGB(*LINE); c.setLineWidth(1)
            c.rect(kx, kyy, 26, 24, stroke=1, fill=1)
            c.setFillColorRGB(.15, .15, .14); c.setFont('Helvetica-Bold', 16); c.drawString(kx + 36, kyy + 6, f'{numbers[letter]}')
            c.setFont('Helvetica', 15); c.drawString(kx + 60, kyy + 6, name)
    return draw

A4NAME, A5NAME = 'colour-by-number-a4-v1.pdf', 'colour-by-number-a5-v1.pdf'
c4 = canvas.Canvas(os.path.join(OUTDIR, A4NAME), pagesize=A4)
c4.setTitle('Mammal Discovery Club: Colour by number'); c4.setAuthor('Mammal Discovery Club')
c5 = canvas.Canvas(os.path.join(OUTDIR, A5NAME), pagesize=landscape(A4))
c5.setTitle('Mammal Discovery Club: Colour by number (A5)'); c5.setAuthor('Mammal Discovery Club')
for p in pictures:
    draw = sheet(p)
    level = p.get('level', '').capitalize()
    draw(c4); footer(c4, f'{level} · Print on A4 at actual size (100%)'.lstrip(' ·')); c4.showPage()
    for i in (0, 1):
        c5.saveState(); c5.translate(i * LW / 2, (LH - H * S5) / 2); c5.scale(S5, S5)
        draw(c5); footer(c5, f'{level} · A5 · print on A4 landscape, cut in half'.lstrip(' ·')); c5.restoreState()
    c5.saveState(); c5.setStrokeColorRGB(*GREY); c5.setLineWidth(.8); c5.setDash(5, 4)
    c5.line(LW / 2, 14, LW / 2, LH - 14); c5.restoreState()
    c5.showPage()
c4.save(); c5.save()

pack = {'title': 'Colour by number', 'path': f'assets/printables/worksheets/{A4NAME}', 'bytes': os.path.getsize(os.path.join(OUTDIR, A4NAME)),
        'a5Path': f'assets/printables/worksheets/{A5NAME}', 'a5Bytes': os.path.getsize(os.path.join(OUTDIR, A5NAME)),
        'pageCount': len(pictures), 'pictures': [p['name'] for p in pictures]}
js = ('// Generated by scripts/create-pixel-sheets.py; run it again when a pixel picture changes.\n'
      f'export const pixelSheetsPack = {json.dumps(pack, indent=2)};\n')
open(os.path.join(ROOT, 'src', 'topics', 'pixel-sheets.js'), 'w', encoding='utf-8', newline='\n').write(js)
print(pack['path'], pack['bytes'] // 1024, 'KB;', pack['a5Path'], pack['a5Bytes'] // 1024, 'KB')
