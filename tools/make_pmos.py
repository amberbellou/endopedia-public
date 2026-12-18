#!/usr/bin/env python3
"""Make the PMOS pictures in site/img/pmos/ from sources/images/.

Needs cwebp, sips and Google Chrome (to draw the SVG).
"""
import os, struct, subprocess, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "sources", "images")
OUT = os.path.join(ROOT, "site", "img", "pmos")
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

def content_box(bmp, pad=40):
    b = open(bmp, "rb").read()
    off = struct.unpack("<I", b[10:14])[0]; w, h = struct.unpack("<ii", b[18:26]); n = struct.unpack("<H", b[28:30])[0] // 8
    top_down, h = h < 0, abs(h); stride = (w * n + 3) // 4 * 4
    xs, ys = [], []
    for y in range(0, h, 3):
        row = off + (y if top_down else h - 1 - y) * stride
        for x in range(0, w, 3):
            if min(b[row + x * n: row + x * n + 3]) < 245: xs.append(x); ys.append(y)
    x0, y0 = max(0, min(xs) - pad), max(0, min(ys) - pad)
    return x0, y0, min(w, max(xs) + pad) - x0, min(h, max(ys) + pad) - y0

def main():
    os.makedirs(OUT, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        png, bmp = os.path.join(tmp, "o.png"), os.path.join(tmp, "o.bmp")
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--user-data-dir=" + os.path.join(tmp, "p"),
                        "--force-device-scale-factor=6", "--window-size=512,512", "--screenshot=" + png,
                        "file://" + os.path.join(SRC, "pmos-ovary.svg").replace(" ", "%20")], check=True, capture_output=True, timeout=60)
        subprocess.run(["sips", "-s", "format", "bmp", png, "--out", bmp], check=True, capture_output=True)
        box = content_box(bmp)
        subprocess.run(["cwebp", "-quiet", "-q", "90", "-crop", *map(str, box), "-resize", "1400", "0", png, "-o", os.path.join(OUT, "ovary.webp")], check=True)
        # close-up of the ovary that is drawn cut open
        x, y, w, h = box
        close = (x + round(w * .745), y + round(h * .13), round(w * .225), round(h * .25))
        subprocess.run(["cwebp", "-quiet", "-q", "90", "-crop", *map(str, close), png, "-o", os.path.join(OUT, "ovary-close.webp")], check=True)
        print("ovary", box)
    subprocess.run(["cwebp", "-quiet", "-q", "92", os.path.join(SRC, "pmos-hormones.jpg"), "-o", os.path.join(OUT, "hormones.webp")], check=True)

if __name__ == "__main__":
    main()
