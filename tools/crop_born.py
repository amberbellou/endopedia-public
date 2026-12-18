#!/usr/bin/env python3
"""Cut each malformation drawing out of the source figures into site/img/born/.

Boxes are x0, y0, x1, y1 in pixels of the PubMed Central copies in
sources/images/. If a larger copy of the same figure replaces a source file,
the boxes scale with its width. Needs cwebp and sips (macOS).
"""
import os, re, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "sources", "images")
OUT = os.path.join(ROOT, "site", "img", "born")
PAD = 7
# figure: (width the boxes were measured at, {name: box})
BOXES = {
    "uterus-normal": (500, {"normal": (71, 91, 397, 369)}),
    "didelphys": (790, {"didelphys-1": (2, 0, 150, 106), "didelphys-2": (166, 3, 305, 109),
        "didelphys-3": (326, 6, 469, 115), "didelphys-4": (486, 10, 628, 117), "didelphys-5": (645, 15, 784, 124)}),
    "septate": (790, {"septate-1": (8, 18, 109, 111), "septate-2": (141, 18, 245, 111), "septate-3": (274, 17, 378, 110),
        "septate-4": (408, 16, 512, 109), "septate-5": (542, 16, 647, 111), "septate-6": (677, 15, 779, 109)}),
    "bicornuate": (790, {"bicornuate-1": (9, 7, 137, 98), "bicornuate-2": (168, 5, 295, 95), "bicornuate-3": (328, 0, 460, 90),
        "bicornuate-4": (488, 5, 615, 95), "bicornuate-5": (648, 9, 775, 97)}),
    "unicornuate": (675, {"unicornuate-1": (7, 4, 77, 101), "unicornuate-2": (144, 2, 245, 99), "unicornuate-3": (282, 2, 379, 98),
        "unicornuate-4": (422, 2, 511, 100), "unicornuate-5": (557, 0, 657, 98)}),
    "dysmorphic": (790, {"dysmorphic-1": (383, 55, 463, 143), "dysmorphic-2": (517, 54, 600, 143)}),
    "agenesis": (675, {"agenesis-1": (1, 5, 150, 138), "agenesis-2": (229, 2, 372, 134), "agenesis-3": (451, 2, 593, 134)}),
    "cervix": (790, {"cervix-1": (36, 1, 188, 142), "cervix-2": (262, 5, 410, 143)}),
    "transverse": (790, {"transverse-1": (2, 5, 112, 126), "transverse-2": (131, 5, 239, 125), "transverse-3": (264, 5, 374, 125),
        "transverse-4": (400, 5, 509, 125), "transverse-5": (539, 5, 649, 125), "hymen-1": (678, 5, 788, 125),
        "longitudinal-1": (189, 296, 330, 410), "longitudinal-2": (346, 305, 452, 419)}),
    "blocked": (645, {"blocked-hymen": (38, 47, 306, 300), "blocked-lower": (372, 47, 638, 302),
        "blocked-transverse": (41, 365, 306, 621), "blocked-ohvira": (402, 352, 613, 621)}),
}

def size(path):
    out = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", path], capture_output=True, text=True).stdout
    return tuple(int(n) for n in re.findall(r"pixel(?:Width|Height): (\d+)", out))

def main():
    os.makedirs(OUT, exist_ok=True)
    n = 0
    for fig, (w0, boxes) in BOXES.items():
        src = next(p for e in (".png", ".jpg") if os.path.exists(p := os.path.join(SRC, fig + e)))
        w, h = size(src); s = w / w0
        for name, (x0, y0, x1, y1) in boxes.items():
            a, b = max(0, round((x0 - PAD) * s)), max(0, round((y0 - PAD) * s))
            c, d = min(w, round((x1 + PAD) * s)), min(h, round((y1 + PAD) * s))
            subprocess.run(["cwebp", "-quiet", "-q", "92", "-crop", str(a), str(b), str(c - a), str(d - b),
                            src, "-o", os.path.join(OUT, name + ".webp")], check=True)
            n += 1
    for name in ("real-3d",):
        subprocess.run(["cwebp", "-quiet", "-q", "90", os.path.join(SRC, name + ".jpg"), "-o", os.path.join(OUT, name + ".webp")], check=True)
        n += 1
    print(n, "pictures in", os.path.relpath(OUT, ROOT))

if __name__ == "__main__":
    main()
