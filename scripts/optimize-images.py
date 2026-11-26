#!/usr/bin/env python3
"""Make responsive, smaller copies of the site's images so phones don't download full-size files.

Usage (from the repo root, needs Pillow >= 11.3):
    python3 scripts/optimize-images.py                 # every raster image under public/images
    python3 scripts/optimize-images.py public/images/new/photo.jpg ...   # just these
    python3 scripts/optimize-images.py --avif public/images/web/x.jpg    # also AVIF copies

For each image it writes <name>-<width>.webp next to it (widths below, never upscaled; a copy is
dropped when it is not smaller than the original) and records it in src/data/responsiveImages.json.
That manifest feeds:
  - components/common/ResponsiveImg.tsx (our own <img> tags; <picture> with AVIF when present)
  - the patched StaticImage in components/framer/_framer-runtime.js (every Framer image)
The original file stays as the fallback and for og:image. Re-running is safe (skips up-to-date).
"""
import json
import re
import sys
from pathlib import Path

from PIL import Image

WIDTHS = [480, 828, 1200, 1600, 2400]
ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'
MANIFEST = ROOT / 'src' / 'data' / 'responsiveImages.json'
RASTER = {'.jpg', '.jpeg', '.png', '.webp'}
VARIANT = re.compile(r'-(480|640|828|960|1200|1280|1600|2400)\.(webp|avif)$')
SKIP = {'og-image.png', 'og-image.jpg'}


def sources(args):
    if args:
        return [Path(a).resolve() for a in args]
    return sorted(p for p in (PUBLIC / 'images').rglob('*')
                  if p.suffix.lower() in RASTER and not VARIANT.search(p.name) and p.name not in SKIP)


def process(src, avif):
    im = Image.open(src)
    im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') and 'transparency' in im.info or im.mode in ('RGBA', 'LA') else 'RGB')
    if im.mode == 'RGBA' and im.getchannel('A').getextrema()[0] == 255:
        im = im.convert('RGB')  # alpha channel present but fully opaque
    w, h = im.size
    orig_bytes = src.stat().st_size
    kept = []
    for tw in sorted({min(x, w) for x in WIDTHS}):
        th = max(1, round(h * tw / w))
        out = im if tw == w else im.resize((tw, th), Image.LANCZOS)
        base = src.with_name(f'{src.stem}-{tw}')
        webp = base.with_suffix('.webp')
        out.save(webp, quality=78, method=6)
        if webp.stat().st_size >= orig_bytes:
            webp.unlink()  # the original is already smaller: let the srcset use it for this width
            continue
        if avif:
            out.save(base.with_suffix('.avif'), quality=55, speed=4)
        kept.append(tw)
    entry = {'w': w, 'h': h, 's': kept}
    if avif and kept:
        entry['a'] = 1
    return entry


def main(argv):
    avif = '--avif' in argv
    args = [a for a in argv if a != '--avif']
    manifest = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
    for src in sources(args):
        url = '/' + src.relative_to(PUBLIC).as_posix()
        entry = process(src, avif or bool(manifest.get(url, {}).get('a')))
        if entry['s']:
            manifest[url] = entry
        else:
            manifest.pop(url, None)
        print(f"{url}  {entry['w']}x{entry['h']}  -> {entry['s'] or 'original is already smallest'}")
    MANIFEST.write_text('{\n' + ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v, separators=(",", ":"))}'
                                          for k, v in sorted(manifest.items())) + '\n}\n')


if __name__ == '__main__':
    main(sys.argv[1:])
