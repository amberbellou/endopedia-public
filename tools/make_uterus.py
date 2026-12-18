#!/usr/bin/env python3
"""Make the fibroid and adenomyosis pictures in site/img/uterus/ from sources/images/.

Boxes are x0, y0, x1, y1 in pixels of the source file. Needs cwebp and dwebp.
"""
import os, subprocess, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "sources", "images")
OUT = os.path.join(ROOT, "site", "img", "uterus")
PICS = {
    "fibroid-drawing": ("fib-drawing.png", (440, 30, 1592, 1095)),
    "fibroid-in": ("fib-types-mri.jpg", (36, 2, 357, 302)), "fibroid-wall": ("fib-types-mri.jpg", (36, 338, 364, 650)), "fibroid-inside": ("fib-types-mri.jpg", (418, 338, 749, 650)),
    "fibroid-teen-us": ("fib-teen-us.jpg", (0, 0, 800, 591)), "fibroid-teen-mri": ("fib-teen-mri.jpg", (0, 20, 800, 845)),
    "adeno-diffuse": ("adeno-types.webp", (12, 169, 504, 428)), "adeno-focal": ("adeno-types.webp", (536, 169, 1028, 428)), "adeno-cystic": ("adeno-types.webp", (1062, 182, 1588, 428)),
}
def main():
    os.makedirs(OUT, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for name, (f, b) in PICS.items():
            src = os.path.join(SRC, f)
            if f.endswith(".webp"):
                png = os.path.join(tmp, f + ".png"); subprocess.run(["dwebp", "-quiet", src, "-o", png], check=True); src = png
            subprocess.run(["cwebp", "-quiet", "-q", "90", "-crop", str(b[0]), str(b[1]), str(b[2] - b[0]), str(b[3] - b[1]), src, "-o", os.path.join(OUT, name + ".webp")], check=True)
    print(len(os.listdir(OUT)), "pictures in site/img/uterus")
if __name__ == "__main__":
    main()
