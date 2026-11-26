#!/usr/bin/env python3
"""Make responsive AVIF + WebP copies of large showcase images.

Usage (from the repo root, needs Pillow >= 11.3 for AVIF):
    python3 scripts/optimize-images.py public/images/web/bills-on-solar.jpg ...

For each source image it writes <name>-<width>.avif / .webp next to it (widths below,
never upscaled) and rewrites src/data/responsiveImages.json, which ResponsiveImg reads to
emit <picture> sources. The original file stays as the fallback (and for og:image).
"""
import json
import sys
from pathlib import Path

from PIL import Image

WIDTHS = [640, 960, 1280, 1600, 2400]
ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'
MANIFEST = ROOT / 'src' / 'data' / 'responsiveImages.json'


def main(paths):
    manifest = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
    for p in paths:
        src = Path(p).resolve()
        im = Image.open(src).convert('RGB')
        w, h = im.size
        widths = sorted({min(x, w) for x in WIDTHS})
        for tw in widths:
            th = round(h * tw / w)
            out = im.resize((tw, th), Image.LANCZOS) if tw != w else im
            base = src.with_name(f'{src.stem}-{tw}')
            out.save(base.with_suffix('.avif'), quality=55, speed=4)
            out.save(base.with_suffix('.webp'), quality=80, method=6)
        url = '/' + src.relative_to(PUBLIC).as_posix()
        manifest[url] = {'width': w, 'height': h, 'widths': widths}
        print(url, widths)
    MANIFEST.write_text(json.dumps(dict(sorted(manifest.items())), indent=2) + '\n')


if __name__ == '__main__':
    main(sys.argv[1:])
