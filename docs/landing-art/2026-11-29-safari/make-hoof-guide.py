# Hoof chart for a proper walk on the spot: each hoof stays on the ground for 65% of the cycle and
# slides BACK (to the right, the animal faces left) at the walking speed, then swings forward.
# One full cycle carries the animal one stride, so a hoof slides stride x 65% while it is down.
import json, math
from PIL import Image, ImageDraw
LEGS = [("near hind", 0.00, "hind", (30, 90, 255)), ("near front", 0.25, "front", (230, 30, 30)),
        ("far hind", 0.50, "hind", (0, 190, 220)), ("far front", 0.75, "front", (255, 150, 0))]
DUTY = 0.65
def chart(name, frames, cw, ch, front, hind, stride, lift):
    ground = ch - 7
    old = Image.open(f"sprites/old-walks/{name}.png")
    scale = 3
    sheet = Image.new("RGB", (cw * scale * 4, ch * scale * 4), (250, 248, 240))
    data = []
    for i in range(frames):
        cell = old.crop((i * cw, 0, (i + 1) * cw, ch)).resize((cw * scale, ch * scale))
        faint = Image.new("RGBA", cell.size, (250, 248, 240, 255))
        cell.putalpha(cell.getchannel("A").point(lambda a: a * 0.25))
        faint.alpha_composite(cell)
        d = ImageDraw.Draw(faint)
        d.line([(0, ground * scale), (cw * scale, ground * scale)], fill=(160, 120, 80), width=1)
        row = {}
        for leg, phase, kind, col in LEGS:
            c = front if kind == "front" else hind
            reach = stride * DUTY
            t = ((i / frames) - phase) % 1
            if t < DUTY:
                u = t / DUTY; x = c - reach / 2 + reach * u; y = ground; down = True
            else:
                u = (t - DUTY) / (1 - DUTY); e = 0.5 - 0.5 * math.cos(math.pi * u)
                x = c + reach / 2 - reach * e; y = ground - lift * math.sin(math.pi * u); down = False
            row[leg] = [round(x, 1), round(y, 1), "ground" if down else "lifted"]
            r = 4 * scale // 2 + 2
            box = [x * scale - r, y * scale - r, x * scale + r, y * scale + r]
            d.ellipse(box, fill=col if down else None, outline=col, width=3)
        d.text((4, 4), f"frame {i + 1}", fill=(0, 0, 0))
        sheet.paste(faint.convert("RGB"), ((i % 4) * cw * scale, (i // 4) * ch * scale))
        data.append(row)
    sd = ImageDraw.Draw(sheet)
    for k in range(1, 4):
        sd.line([(k * cw * scale, 0), (k * cw * scale, sheet.height)], fill=(120, 120, 120))
        sd.line([(0, k * ch * scale), (sheet.width, k * ch * scale)], fill=(120, 120, 120))
    sheet.save(f"sprites/{name}-hoof-chart.png")
    json.dump(data, open(f"sprites/{name}-hooves.json", "w"), indent=1)
chart("zebra-walk", 16, 192, 160, front=72, hind=138, stride=100, lift=9)
chart("warthog-walk", 16, 128, 96, front=50, hind=92, stride=64, lift=6)
