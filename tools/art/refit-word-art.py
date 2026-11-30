# Shrink every installed word picture to the installer's margin (owner, 30 Nov 2026: animals touched the
# edge of tight frames, e.g. the puma's paw and tail, so every picture is about 8% smaller: 88% of the box
# instead of 96%). Re-fits each PNG from its own subject (downscale only), updates docs/supplied-artwork.json,
# then run: python -I tools/art/png-to-webp.py
# usage: python -I tools/art/refit-word-art.py
import hashlib, importlib.util, json, os

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('install', os.path.join(HERE, 'install-word-art.py'))
install = importlib.util.module_from_spec(spec)
spec.loader.exec_module(install)


def main():
    manifest = json.load(open(install.MANIFEST, encoding='utf8'))
    changed = 0
    for e in manifest['entries']:
        dest = os.path.join(install.ROOT, e['path'])
        if not os.path.exists(dest):
            continue
        install.fit(dest).save(dest, optimize=True)
        data = open(dest, 'rb').read()
        e.update(sha256=hashlib.sha256(data).hexdigest(), bytes=len(data))
        changed += 1
    with open(install.MANIFEST, 'w', encoding='utf8', newline='\n') as fh:
        json.dump(manifest, fh, indent=2, ensure_ascii=False)
        fh.write('\n')
    print(changed, 'pictures re-fitted to', round((install.SIZE - 2 * install.MARGIN) / install.SIZE * 100), '% of the box')


if __name__ == '__main__':
    main()
