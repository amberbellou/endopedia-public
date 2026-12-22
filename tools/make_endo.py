#!/usr/bin/env python3
"""Make the endometriosis pictures in site/img/endo/ from sources/images/.

Needs cwebp and dwebp. The "areas" picture is made by make_explore.py. Boxes are x, y, w, h in
pixels of the source file.
"""
import os, subprocess, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "sources", "images")
OUT = os.path.join(ROOT, "site", "img", "endo")

def webp(src, name, crop=None, width=0, q=88):
    cmd = ["cwebp", "-quiet", "-q", str(q)]
    if crop: cmd += ["-crop", *map(str, crop)]
    if width: cmd += ["-resize", str(width), "0"]
    subprocess.run(cmd + [src, "-o", os.path.join(OUT, name + ".webp")], check=True)

def main():
    os.makedirs(OUT, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        bmp = os.path.join(tmp, "s.png")
        subprocess.run(["dwebp", "-quiet", os.path.join(SRC, "endo-surgery.webp"), "-o", bmp], check=True)
        rows = {"peritoneum": 2, "ovary": 280, "uterus": 557, "deep": 834}
        cols = [0, 357, 715, 1072]
        for place, y in rows.items():
            for i, x in enumerate(cols, 1):
                webp(bmp, f"surg-{place}-{i}", (x, y, 345, 194))
        adh = os.path.join(tmp, "a.png")
        subprocess.run(["dwebp", "-quiet", os.path.join(SRC, "endo-adhesion-map.webp"), "-o", adh], check=True)
        webp(adh, "adhesions", (770, 42, 829, 858))
    webp(os.path.join(SRC, "endo-blausen.png"), "organs", (650, 0, 2340, 2280), 1200)
    webp(os.path.join(SRC, "anat-side.png"), "side", None, 1600)
    webp(os.path.join(SRC, "anat-front.png"), "typical", (640, 220, 1340, 970), 1200)  # typical uterus, outer labels cropped off
    print(len(os.listdir(OUT)), "pictures in site/img/endo")

if __name__ == "__main__":
    main()
