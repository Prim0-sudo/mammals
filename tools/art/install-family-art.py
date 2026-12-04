# Install a Codex delivery of weekly word-family pictures (docs/word-art-redo/2026-12-02-sight-families).
# Each <id>.png is trimmed to its subject and centred on a 1024 x 1024 transparent square (same fit as
# install-word-art.py), saved to assets/topics/mammals/phonics-pictures/<id>.png, and listed in
# src/topics/sight-word-pictures.js. Then run: python -I tools/art/png-to-webp.py
# usage: python -I tools/art/install-family-art.py <delivery folder> [id ...]
import os, re, sys
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SIZE, MARGIN = 1024, 62
OUT = os.path.join(ROOT, 'assets', 'topics', 'mammals', 'phonics-pictures')
MAP = os.path.join(ROOT, 'src', 'topics', 'sight-word-pictures.js')


def fit(src):
    im = Image.open(src).convert('RGBA')
    box = im.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
    im = im.crop(box)
    scale = (SIZE - 2 * MARGIN) / max(im.size)
    im = im.resize((max(1, round(im.width * scale)), max(1, round(im.height * scale))), Image.Resampling.LANCZOS)
    out = Image.new('RGBA', (SIZE, SIZE), (0, 0, 0, 0))
    out.paste(im, ((SIZE - im.width) // 2, (SIZE - im.height) // 2))
    return out


def main():
    args = sys.argv[1:]
    folder = os.path.abspath(args.pop(0))
    only = set(args)
    ids = sorted(f[:-4] for f in os.listdir(folder)
                 if f.endswith('.png') and f != 'contact-sheet.png' and (not only or f[:-4] in only))
    src = open(MAP, encoding='utf8').read()
    if 'const phonics = ' not in src:
        src = src.replace('const vocab = (id) => `assets/topics/mammals/vocabulary/${id}.webp`;\n',
                          'const vocab = (id) => `assets/topics/mammals/vocabulary/${id}.webp`;\n'
                          'const phonics = (id) => `assets/topics/mammals/phonics-pictures/${id}.webp`;\n')
    for wid in ids:
        fit(os.path.join(folder, wid + '.png')).save(os.path.join(OUT, wid + '.png'))
        key = wid if re.fullmatch(r'[a-z]+', wid) else f'"{wid}"'
        if not re.search(rf'^\s*"?{wid}"?:', src, re.M):
            src = src.replace('\n};', f'\n  {key}: phonics("{wid}"),\n}};', 1)
        print('installed', wid)
    open(MAP, 'w', encoding='utf8', newline='\n').write(src)


if __name__ == '__main__':
    main()
