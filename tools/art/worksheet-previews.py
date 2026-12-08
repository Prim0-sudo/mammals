# Page previews for the Worksheets cards (owner list 4 Dec 2026: "Worksheets packs UI"). Renders the
# first page of each A4 worksheet and tracing pack with Poppler's pdftoppm and saves a small WebP in
# assets/printables/previews/<name>.webp. Re-run after scripts/create-worksheets.py or a tracing rebuild.
# usage: python -I tools/art/worksheet-previews.py
import glob, os, re, shutil, subprocess, sys, tempfile
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'assets', 'printables', 'previews')
PDFTOPPM = shutil.which('pdftoppm') or sys.exit('pdftoppm (Poppler) is needed')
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
        subprocess.run([PDFTOPPM, '-f', '1', '-l', '1', '-r', '48', '-png', '-singlefile', pdf, os.path.join(tmp, name)], check=True)
        im = Image.open(os.path.join(tmp, name + '.png')).convert('RGB')
        im.thumbnail((360, 360), Image.Resampling.LANCZOS)
        im.save(os.path.join(OUT, name + '.webp'), 'WEBP', quality=82, method=6)
        print(name, im.size)
