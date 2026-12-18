#!/usr/bin/env python3
"""Make the hormone charts in site/img/hormones/ and the birth control pictures in
site/img/bc/ from sources/images/.

The charts are from D'Souza AC et al. (2023). Only parts of each figure are used:
- cycle: figure 1, part A, with E2 and P4 written out. Parts B and C are left out because their color bars carry
  each other's labels in the paper.
- lengths: figure 2, parts A to C, with the panel letters and number scales cropped
  off. Part D is left out because its middle cycle ends on a different day than in B.
- levels: figure 3, part D, with the number scales cropped off.
Our own words replace "MC 1" to "MC 3". Needs Google Chrome and cwebp.
"""
import base64, os, subprocess, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "sources", "images")
IMG = os.path.join(ROOT, "site", "img")
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
FONT = 'font-family="Arial,Helvetica,sans-serif"'

def src(name, w, h):
    b = base64.b64encode(open(os.path.join(SRC, name), "rb").read()).decode()
    return f'href="data:image/jpeg;base64,{b}" width="{w}" height="{h}"'
def white(x, y, w, h): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#fff"/>'
def word(x, y, t, fill="#111", size=19): return f'<text x="{x}" y="{y}" {FONT} font-size="{size}" font-weight="600" fill="{fill}">{t}</text>'
def panel(im, x, y, w, h, top, extra=""):
    """Show the box x, y, w, h of an image, with its top at `top`."""
    return f'<svg x="2" y="{top}" width="{w}" height="{h}" viewBox="{x} {y} {w} {h}"><image {im}/>{extra}</svg>'

def charts():
    c1, c2, c3 = src("cycle-1.jpg", 700, 1440), src("cycle-2.jpg", 700, 1188), src("cycle-3.jpg", 700, 1605)
    yield "hormones/cycle", 644, 270, panel(c1, 30, 0, 640, 270, 0,
        white(160, 0, 40, 20) + word(162, 13, "Estrogen", "#111", 15) + white(302, 0, 40, 20) + word(304, 13, "Progesterone", "#111", 15))
    yield "hormones/lengths", 540, 850, (
        panel(c2, 73, 0, 324, 284, 0, white(322, 14, 70, 28) + word(262, 36, "Shorter cycle", "#d9730d") + white(90, 30, 160, 60))
        + panel(c2, 73, 316, 400, 284, 284, white(464, 316, 12, 226) + white(386, 326, 70, 28) + word(340, 348, "28-day cycle", "#2a20d8"))
        + panel(c2, 73, 614, 520, 282, 568, white(583, 614, 12, 226) + white(508, 622, 70, 30) + word(455, 646, "Longer cycle", "#d615b8")))
    yield "hormones/levels", 534, 382, panel(c3, 104, 1226, 534, 382, 0,
        white(630, 1226, 10, 300) + white(446, 1268, 62, 28) + word(444, 1290, "Lower", "#d9730d") + white(552, 1268, 62, 28) + word(552, 1290, "Middle", "#2a20d8") + white(554, 1310, 62, 28) + word(556, 1331, "Higher", "#d615b8"))

def main():
    for d in ("hormones", "bc"): os.makedirs(os.path.join(IMG, d), exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for name, w, h, body in charts():
            f, png = os.path.join(tmp, "p.html"), os.path.join(tmp, "p.png")
            open(f, "w").write(f'<!doctype html><meta charset="utf-8"><body style="margin:0;background:#fff"><svg width="{w}" height="{h}" style="display:block">{body}</svg>')
            subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--user-data-dir=" + os.path.join(tmp, "c"), "--force-device-scale-factor=2",
                            f"--window-size={max(w, 500)},{h + 200}", "--screenshot=" + png, "file://" + f], check=True, capture_output=True, timeout=60)
            subprocess.run(["cwebp", "-quiet", "-q", "90", "-crop", "0", "0", str(2 * w), str(2 * h), png, "-o", os.path.join(IMG, name + ".webp")], check=True)
        subprocess.run(["cwebp", "-quiet", "-q", "90", os.path.join(SRC, "bc-iud.png"), "-o", os.path.join(IMG, "bc", "iud.webp")], check=True)
        subprocess.run(["cwebp", "-quiet", "-q", "88", "-crop", "120", "0", "1440", "1180", "-resize", "1000", "0", os.path.join(SRC, "bc-pills.png"), "-o", os.path.join(IMG, "bc", "pills.webp")], check=True)
    print("made", *sorted(os.listdir(os.path.join(IMG, "hormones"))), *sorted(os.listdir(os.path.join(IMG, "bc"))))
if __name__ == "__main__":
    main()
