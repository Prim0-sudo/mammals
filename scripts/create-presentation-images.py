"""Slide pictures for the Mammal Discovery Club presentation: one 640 px JPEG per word and group card.

node scripts/export-printable-source.mjs <source.json>
python -I scripts/create-presentation-images.py --source <source.json>
Writes assets/presentation/<word id>.jpg and assets/presentation/group-<group id>.jpg.
"""
import argparse, json, os
import math
from PIL import Image, ImageDraw

parser = argparse.ArgumentParser()
parser.add_argument('--source', required=True)
args = parser.parse_args()
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = json.load(open(args.source, encoding='utf8'))
out = os.path.join(ROOT, 'assets', 'presentation')
os.makedirs(out, exist_ok=True)


def arrow(img, x, y, a):
    """The app's orange body-part arrow (partPointers: tip at x%, y% of the square picture, a = direction in
    degrees, 0 right, 90 down), drawn in so the slides point at the part too (owner, 18 Dec 2026)."""
    side = min(img.size)
    ox, oy = (img.width - side) / 2, (img.height - side) / 2
    tx, ty = ox + x * side / 100, oy + y * side / 100
    L, r = side * .2, math.radians(a)
    ux, uy = math.cos(r), math.sin(r)
    px, py = -uy, ux
    pt = lambda back, off: (tx - ux * back + px * off, ty - uy * back + py * off)
    d = ImageDraw.Draw(img)
    # Same shape as the app's SVG arrow (viewBox 100 x 28, the tip at its right end): white edge, orange core.
    for col, shaft, half, head, tip in (('white', .15, .145, .38, -.01), ('#f27a1e', .08, .08, .29, .05)):
        tail, neck = pt(L * .95, 0), pt(L * head * .8, 0)
        d.line([tail, neck], fill=col, width=round(L * shaft))
        r0 = L * shaft / 2
        d.ellipse([tail[0] - r0, tail[1] - r0, tail[0] + r0, tail[1] + r0], fill=col)
        d.polygon([pt(L * tip, 0), pt(L * head, L * half), pt(L * head, -L * half)], fill=col)


def save(path, name, crop=True, pointer=None):
    full = os.path.join(ROOT, path)
    if not os.path.exists(full) and full.endswith('.png'):  # some pictures only have their WebP twin
        full = full[:-4] + '.webp'
    im = Image.open(full).convert('RGBA')
    flat = Image.new('RGB', im.size, 'white')
    flat.paste(im, mask=im.getchannel('A'))
    if pointer:
        arrow(flat, *pointer)
    if crop:  # trim the white paper so the picture fills its slide frame
        box = flat.convert('L').point(lambda v: 255 if v < 238 else 0).getbbox()
        if box:
            pad = int(max(flat.size) * .03)
            flat = flat.crop((max(0, box[0] - pad), max(0, box[1] - pad), min(flat.width, box[2] + pad), min(flat.height, box[3] + pad)))
    flat.thumbnail((640, 640), Image.Resampling.LANCZOS)
    flat.save(os.path.join(out, name), 'JPEG', quality=82, optimize=True, progressive=True)


for w in src['words']:
    save(w['image'], f"{w['id']}.jpg", pointer=src.get('partPointers', {}).get(w['id']))
for c in src['categories']:
    save(c['image'], f"group-{c['id']}.jpg", crop=False)
total = sum(os.path.getsize(os.path.join(out, f)) for f in os.listdir(out))
print(len(os.listdir(out)), 'pictures', round(total / 1048576, 1), 'MiB')
