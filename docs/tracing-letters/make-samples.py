"""Samples for the owner: 'and' and 'the' in three tracing styles, plus every letter (6 Dec 2026)."""
import os, sys
sys.path.insert(0, os.path.join(os.getcwd(), 'scripts'))
from reportlab.lib.pagesizes import A4, landscape
from reportlab.pdfgen import canvas
from school_print import draw_word, LETTERS
W, H = landscape(A4)
out = os.path.join('docs', 'tracing-letters')
def lines(c, x0, x1, base, size):
    u = size / 2
    c.setStrokeColorRGB(.67, .75, .69); c.setLineWidth(.8); c.line(x0, base + 2 * u, x1, base + 2 * u)
    c.setDash(3, 3); c.line(x0, base + u, x1, base + u); c.setDash()
    c.setStrokeColorRGB(.85, .88, .85); c.line(x0, base - u, x1, base - u)
    c.setStrokeColorRGB(.12, .34, .19); c.setLineWidth(1.2); c.line(x0, base, x1, base)
c = canvas.Canvas(os.path.join(out, 'samples.pdf'), pagesize=(W, H))
c.setFont('Helvetica-Bold', 20); c.drawString(40, H - 50, 'Tracing letters: pick a style')
cols = [('a', 'dots', 'Even small dots'), ('b', 'dashes', 'Grey dashes'), ('c', 'solid', 'Pale grey letter')]
cw = (W - 80) / 3; size = 72
for i, (key, style, name) in enumerate(cols):
    x0 = 40 + i * cw
    c.setFont('Helvetica-Bold', 15); c.setFillColorRGB(.12, .34, .19); c.drawString(x0 + 6, H - 95, f'({key}) {name}')
    for j, word in enumerate(['and', 'the']):
        base = H - 210 - j * 170
        lines(c, x0 + 4, x0 + cw - 14, base, size)
        draw_word(c, word, x0 + 26, base, size, style)
c.setFont('Helvetica', 11); c.setFillColorRGB(.3, .3, .3)
c.drawString(40, 40, 'Red dot = start here (numbered when a letter has more than one stroke). The small arrow shows which way to go.')
c.showPage()
# Every letter, dots style, for checking shapes.
for row, text in enumerate(['abcdefghijklm', 'nopqrstuvwxyz', 'ABCDEFGHIJKLM', 'NOPQRSTUVWXYZ']):
    base = H - 110 - row * 125; lines(c, 30, W - 30, base, 48)
    x = 40
    for ch in text: x += draw_word(c, ch, x, base, 48, 'dots') + 22
c.showPage(); c.save()
