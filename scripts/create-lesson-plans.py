"""Mammal Discovery Club lesson plans as A4 PDFs (owner, 9 Dec 2026): the 20 guided lessons, laid out like the
app's lesson page (script layout): aims, key words and get ready, then each step with How in full and the
Why / Look for / Swap notes in tinted boxes, then checking, support and the home link. Every word of the plan stays.

Reads src/topics/lessons.js (built from docs/lessons by scripts/build-lessons.mjs).
Writes assets/printables/lesson-plans/lesson-NN-a4-v1.pdf and mammals-lesson-plans-all-a4-v1.pdf.
Run from the repository root:  python -I scripts/create-lesson-plans.py
"""
import json, os, re
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor, white
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import (BaseDocTemplate, Frame, PageTemplate, Paragraph, Spacer, Table, TableStyle,
                                KeepTogether, ListFlowable, ListItem, CondPageBreak, PageBreak)

ROOT = os.getcwd()
OUT = os.path.join(ROOT, 'assets', 'printables', 'lesson-plans')
os.makedirs(OUT, exist_ok=True)
src = open(os.path.join(ROOT, 'src', 'topics', 'lessons.js'), encoding='utf-8').read()
LESSONS = json.loads(src[src.index('['):src.rindex(']') + 1])

GREEN, GREEN2, INK, MUTED = HexColor('#1e5631'), HexColor('#247b41'), HexColor('#1f2a1c'), HexColor('#5d6d55')
LINE, SAY, PINK = HexColor('#d9e2c6'), '#fff1b8', HexColor('#c9719a')
TINT = {'Why': ('#eef5e3', '#1e5631'), 'Look for': ('#e9f2fb', '#24508a'), 'Swap': ('#fff7d6', '#7a5a00')}
W, H = A4
M = 42

S = lambda name, **k: ParagraphStyle(name, fontName=k.pop('font', 'Helvetica'), textColor=k.pop('color', INK), alignment=TA_LEFT, **k)
title = S('t', font='Helvetica-Bold', fontSize=21, leading=25, color=HexColor('#173f2c'))
sub = S('s', font='Helvetica-Bold', fontSize=8.5, leading=11, color=MUTED, spaceAfter=10)
label = lambda c=GREEN: S('l', font='Helvetica-Bold', fontSize=7.5, leading=10, color=c, spaceAfter=3)
body = S('b', fontSize=10, leading=14)
small = S('sm', fontSize=9, leading=12.5)
stepname = S('sn', font='Helvetica-Bold', fontSize=13, leading=16)
h3 = S('h3', font='Helvetica-Bold', fontSize=11, leading=14, color=GREEN, spaceBefore=8, spaceAfter=3)


def inline(t):
    """The plans' markdown: **bold**, `code`, and "lines to say" highlighted like the app."""
    t = t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
    t = re.sub(r'`([^`]+)`', r'\1', t)
    return re.sub(r'"(.+?)"', lambda m: f'<font backColor="{SAY}"><i>“{m.group(1)}”</i></font>', t)


def prose(text, style=body):
    """Numbered and bulleted lists, indented sub-bullets and paragraphs, as lesson-player.js reads them."""
    blocks = []
    for line in str(text or '').split('\n'):
        item = re.match(r'^(\d+)\. (.*)$', line) or re.match(r'^(-) (.*)$', line)
        subb = re.match(r'^\s+- (.*)$', line)
        last = blocks[-1] if blocks else None
        if item:
            tag = 'ul' if item.group(1) == '-' else 'ol'
            if last and last.get('tag') == tag: last['items'].append([item.group(2), []])
            else: blocks.append({'tag': tag, 'items': [[item.group(2), []]]})
        elif subb and last and last.get('items'): last['items'][-1][1].append(subb.group(1))
        elif not line.strip(): blocks.append({'tag': 'gap'})
        elif re.match(r'^\s', line) and last and last.get('items'):
            it = last['items'][-1]
            if it[1]: it[1][-1] += ' ' + line.strip()
            else: it[0] += ' ' + line.strip()
        elif last and last.get('tag') == 'p': last['text'] += ' ' + line.strip()
        else: blocks.append({'tag': 'p', 'text': line.strip()})
    out = []
    for b in blocks:
        if b['tag'] == 'p': out += [Paragraph(inline(b['text']), style), Spacer(1, 4)]
        elif b['tag'] in ('ol', 'ul'):
            items = []
            for text, subs in b['items']:
                parts = [Paragraph(inline(text), style)]
                if subs:
                    parts.append(ListFlowable([ListItem(Paragraph(inline(x), style), leftIndent=12) for x in subs],
                                              bulletType='bullet', start='•', leftIndent=14, bulletFontSize=8, spaceBefore=2))
                items.append(ListItem(parts, leftIndent=16, spaceAfter=4))
            out += [ListFlowable(items, bulletType='1' if b['tag'] == 'ol' else 'bullet', start=None if b['tag'] == 'ol' else '•',
                                 leftIndent=16, bulletFontName='Helvetica-Bold', bulletFontSize=9.5, bulletColor=GREEN), Spacer(1, 3)]
    return out


def box(head, flow, bg='#ffffff', head_color=GREEN, width=None):
    t = Table([[[Paragraph(head.upper(), label(HexColor(head_color) if isinstance(head_color, str) else head_color))] + flow]], colWidths=[width])
    t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), HexColor(bg)), ('BOX', (0, 0), (-1, -1), .6, LINE),
                           ('ROUNDEDCORNERS', [8, 8, 8, 8]), ('LEFTPADDING', (0, 0), (-1, -1), 9), ('RIGHTPADDING', (0, 0), (-1, -1), 9),
                           ('TOPPADDING', (0, 0), (-1, -1), 7), ('BOTTOMPADDING', (0, 0), (-1, -1), 8), ('VALIGN', (0, 0), (-1, -1), 'TOP')]))
    return t


def bullets(items, style=small):
    return [ListFlowable([ListItem(Paragraph(inline(x), style), leftIndent=10, spaceAfter=2) for x in items],
                         bulletType='bullet', start='•', leftIndent=10, bulletFontSize=7)]


topic = lambda l: re.sub(r'^\d+\.\s*', '', l['topicLesson'])


def lesson_story(l):
    cw = W - 2 * M
    story = [Paragraph(f"Lesson {l['n']} · {inline(l['title'])}", title), Spacer(1, 3),
             Paragraph(f"WEEK {l['week']} · DAY {l['day']} · TOPIC: {inline(topic(l)).upper()}", sub)]
    facts = [f"<b>{k}:</b> {inline(v)}" for k, v in (('New words', l.get('newWords')), ('Sight words', l.get('sightWords'))) if v]
    if facts: story += [Paragraph(' · '.join(facts), small), Spacer(1, 8)]
    m = re.match(r'^(.*?)\s*\((.*)\)\s*$', l['keyWords'])
    words = [Paragraph(inline(m.group(1) if m else l['keyWords']), S('kw', font='Helvetica-Bold', fontSize=9.5, leading=13, color=HexColor('#1f3d24')))]
    if m: words += [Spacer(1, 3), Paragraph(inline(re.sub(r'^and\s+', 'Also: ', m.group(2))), S('kw2', fontSize=8.5, leading=11.5, color=MUTED))]
    gap = 8
    c1, c2, c3 = cw * .38 - gap, cw * .25 - gap, cw * .37
    top = Table([[box('By the end, children can', bullets(l['objectives']), width=c1), box('Key words', words, bg='#f3f7ea', width=c2),
                  box('Get ready', bullets(l['preparation']), width=c3)]], colWidths=[c1 + gap, c2 + gap, c3])
    top.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'TOP'), ('LEFTPADDING', (0, 0), (-1, -1), 0), ('RIGHTPADDING', (0, 0), (-1, -1), 0)]))
    story += [top, Spacer(1, 14)]
    for s in l['steps']:
        song = 'song' in s['title'].lower()
        p = re.match(r'^([^:]+):\s*(.+)$', s['title'])
        tag, name = (p.group(1), p.group(2)) if p else ('Song' if song else 'Step', s['title'])
        head = Table([[Paragraph(f"<font color='{'#c9719a' if song else '#247b41'}' size='20'><b>{s['n']}</b></font>", S('n', leading=22)),
                       Paragraph(f"<font size='7.5' color='{'#8a2b55' if song else '#1e5631'}'><b>{inline(tag).upper()}</b></font><br/>{inline(name)}", stepname)]],
                     colWidths=[34, cw - 34 - 14])
        head.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'MIDDLE'), ('LEFTPADDING', (0, 0), (-1, -1), 0), ('BOTTOMPADDING', (0, 0), (-1, -1), 4)]))
        notes = []
        for k, v in (('Why', s.get('purpose') and s['purpose'][:1].upper() + s['purpose'][1:]), ('Look for', s.get('look')),
                     ('Swap', s.get('swapText') and (f"**{s['swapTitle']}:** " if s.get('swapTitle') else '') + s['swapText'])):
            if v: notes.append(box(k, [Paragraph(inline(v), small)], bg=TINT[k][0], head_color=TINT[k][1], width=None))
        inner = [head]
        if s.get('bigQuestion'):
            bq = Paragraph(f"<font size='7.5' color='#7a5a00'><b>BIG QUESTION</b></font><br/><b>{inline(s['bigQuestion'])}</b>",
                           S('bq', fontSize=12, leading=15, color=HexColor('#3d2f00')))
            t = Table([[bq]], colWidths=[cw - 22])
            t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), HexColor('#fff4c7')), ('BOX', (0, 0), (-1, -1), 1.2, HexColor('#f4c542')),
                                   ('ROUNDEDCORNERS', [8, 8, 8, 8]), ('LEFTPADDING', (0, 0), (-1, -1), 10), ('TOPPADDING', (0, 0), (-1, -1), 6), ('BOTTOMPADDING', (0, 0), (-1, -1), 8)]))
            inner += [t, Spacer(1, 6)]
        inner += prose(s['teacher'])
        if s.get('gotIt'):
            g = Table([[Paragraph(f"<font color='#1e5631'><b>\u2713 Got it if:</b></font> {inline(s['gotIt'])}", small)]], colWidths=[cw - 22])
            g.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), HexColor('#eaf6e2')), ('BOX', (0, 0), (-1, -1), 1, HexColor('#9fd08a')),
                                   ('ROUNDEDCORNERS', [8, 8, 8, 8]), ('LEFTPADDING', (0, 0), (-1, -1), 10), ('TOPPADDING', (0, 0), (-1, -1), 6), ('BOTTOMPADDING', (0, 0), (-1, -1), 7)]))
            inner += [Spacer(1, 4), g]
        if notes:
            n = len(notes); nw = (cw - 14 - 8 * (n - 1)) / n
            for t in notes: t._argW = [nw]
            row = Table([notes], colWidths=[nw + (8 if i < n - 1 else 0) for i in range(n)])
            row.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'TOP'), ('LEFTPADDING', (0, 0), (-1, -1), 0), ('RIGHTPADDING', (0, 0), (-1, -1), 0)]))
            inner += [Spacer(1, 4), row]
        card = Table([[inner]], colWidths=[cw], splitInRow=1)  # a long step may run over a page (Insects)
        card.setStyle(TableStyle([('BOX', (0, 0), (-1, -1), .6, LINE), ('LINEBEFORE', (0, 0), (0, -1), 5, PINK if song else GREEN2),
                                  ('LEFTPADDING', (0, 0), (-1, -1), 12), ('RIGHTPADDING', (0, 0), (-1, -1), 10),
                                  ('TOPPADDING', (0, 0), (-1, -1), 8), ('BOTTOMPADDING', (0, 0), (-1, -1), 10)]))
        story += [CondPageBreak(90), card, Spacer(1, 9)]
    for head, flow in (('Checking understanding', l.get('checking') and prose(l['checking'], small)),
                       ('Support and extend', l.get('support') and bullets(l['support'])),
                       ('Home link', l.get('home') and prose(l['home'], small))):
        if flow: story += [KeepTogether([Paragraph(head, h3)] + flow)]
    return story


def cards_story():
    """The routine cards from docs/lessons/LESSON-FRAME.md (19 Dec review), on their own pages, so a printed plan's
    "Class vote card" cue has its card beside it (from Fish a0470f3)."""
    frame = open(os.path.join(ROOT, 'docs', 'lessons', 'LESSON-FRAME.md'), encoding='utf-8').read()
    part = frame.split('## Routine cards', 1)[1].split('\n## ', 1)[0]
    intro, *cards = re.split(r'\n### ', part)
    story = [Paragraph('Routine cards', title), Spacer(1, 3),
             Paragraph('THE SAME ROUTINES RUN EVERY DAY. EACH PLAN NAMES ITS CARD AND ADDS ONLY WHAT IS NEW.', sub)]
    for c in cards:
        head, _, text = c.partition('\n')
        story += [KeepTogether([Paragraph(inline(head.strip()), h3)] + prose(text.strip(), small)), Spacer(1, 6)]
    return story


def footer(c, doc):
    c.saveState(); c.setFont('Helvetica', 7.5); c.setFillColor(MUTED)
    c.drawString(M, 22, 'Mammal Discovery Club · Lesson plans')
    c.drawRightString(W - M, 22, f'Page {doc.page}')
    c.restoreState()


def build(path, lessons):
    doc = BaseDocTemplate(path, pagesize=A4, title='Mammal Discovery Club lesson plans', author='Ludimi',
                          leftMargin=M, rightMargin=M, topMargin=M, bottomMargin=M)
    doc.addPageTemplates([PageTemplate(frames=[Frame(M, M, W - 2 * M, H - 2 * M, id='f', leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)], onPage=footer)])
    story = []
    for i, l in enumerate(lessons):
        if i: story.append(PageBreak())
        story += lesson_story(l)
    story += [PageBreak()] + cards_story()  # every plan, single or full set, ends with the routine cards
    doc.build(story)


for l in LESSONS:
    build(os.path.join(OUT, f"lesson-{l['n']:02d}-a4-v1.pdf"), [l])
build(os.path.join(OUT, 'mammals-lesson-plans-all-a4-v1.pdf'), LESSONS)
print(f'Wrote {len(LESSONS)} lesson plans and the full set to assets/printables/lesson-plans/')
