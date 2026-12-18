#!/usr/bin/env python3
"""Make the shared-nerves picture in site/img/pain/ from sources/images/pain-nerves.jpg.

Keeps the organs and the first nerve hubs. The spine part is left out, because its
levels mix human and animal numbering, and the nerve names beside it are covered.
Needs Google Chrome and cwebp.
"""
import base64, os, subprocess, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
W, H, CUT = 760, 611, 372          # source size, and the right edge of the crop
COVER = [(303, 172, 80, 28), (315, 110, 60, 501), (262, 211, 30, 18), (284.5, 268, 60, 40), (225, 354, 31, 20), (231, 498, 96, 62)]
LINE = "276.8,359.5 345,345 345,415 284.3,402"   # the nerve that runs on to the spine
def main():
    out = os.path.join(ROOT, "site", "img", "pain"); os.makedirs(out, exist_ok=True)
    b64 = base64.b64encode(open(os.path.join(ROOT, "sources", "images", "pain-nerves.jpg"), "rb").read()).decode()
    rects = "".join(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#fff"/>' for x, y, w, h in COVER) + f'<polygon points="{LINE}" fill="#fff"/>'
    page = f'<body style="margin:0"><svg width="{CUT}" height="{H}" viewBox="0 0 {CUT} {H}" style="display:block"><image href="data:image/jpeg;base64,{b64}" width="{W}" height="{H}"/>{rects}</svg>'
    with tempfile.TemporaryDirectory() as tmp:
        f, png = os.path.join(tmp, "p.html"), os.path.join(tmp, "p.png")
        open(f, "w").write(page)
        subprocess.run([CHROME, "--headless", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=2", f"--window-size={CUT},{H}", f"--screenshot={png}", "file://" + f], check=True, capture_output=True)
        subprocess.run(["cwebp", "-quiet", "-q", "90", png, "-o", os.path.join(out, "nerves.webp")], check=True)
    print("site/img/pain/nerves.webp")
if __name__ == "__main__":
    main()
