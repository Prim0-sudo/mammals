# Page previews for the Worksheets cards (owner list 4 Dec 2026: "Worksheets packs UI"). Renders the
# first page of each A4 worksheet and tracing pack and saves a small WebP in
# assets/printables/previews/<name>.webp. Re-run after scripts/create-worksheets.py or a tracing rebuild.
# Uses Poppler's pdftoppm when it is installed, otherwise the pypdfium2 package (no install needed with
# uv: uv run --with pillow --with pypdfium2 python -I tools/art/worksheet-previews.py), 21 Dec 2026.
# usage: python -I tools/art/worksheet-previews.py
import glob, os, re, shutil, subprocess, sys, tempfile
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'assets', 'printables', 'previews')
DPI = 48
PDFTOPPM = shutil.which('pdftoppm')
if not PDFTOPPM:
    try:
        import pypdfium2
    except ImportError:
        sys.exit('pdftoppm (Poppler) or the pypdfium2 package is needed')


def first_page(pdf, tmp, name):
    if PDFTOPPM:
        subprocess.run([PDFTOPPM, '-f', '1', '-l', '1', '-r', str(DPI), '-png', '-singlefile', pdf, os.path.join(tmp, name)], check=True)
        return Image.open(os.path.join(tmp, name + '.png'))
    doc = pypdfium2.PdfDocument(pdf)
    try:
        return doc[0].render(scale=DPI / 72).to_pil()
    finally:
        doc.close()


pdfs = sorted(glob.glob(os.path.join(ROOT, 'assets/printables/worksheets/*-a4-v*.pdf')) +
              glob.glob(os.path.join(ROOT, 'assets/printables/tracing/*-a4-v*.pdf')) +
              glob.glob(os.path.join(ROOT, 'assets/printables/sight-words/sight-words-all-a4-v*.pdf')) +
              glob.glob(os.path.join(ROOT, 'assets/printables/sight-words/sight-words-all-compact-a4-v*.pdf')) +
              # The Word Play sheets are in the shared literacy pack (npm start links it into vendor/literacy).
              glob.glob(os.path.join(ROOT, 'vendor/literacy/v1/sheets/word-play/word-play-all-a4-v*.pdf')))
os.makedirs(OUT, exist_ok=True)
with tempfile.TemporaryDirectory() as tmp:
    for pdf in pdfs:
        name = re.sub(r'-a4-v\d+\.pdf$', '', os.path.basename(pdf))
        im = first_page(pdf, tmp, name).convert('RGB')
        im.thumbnail((360, 360), Image.Resampling.LANCZOS)
        im.save(os.path.join(OUT, name + '.webp'), 'WEBP', quality=82, method=6)
        print(name, im.size)
