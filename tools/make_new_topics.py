#!/usr/bin/env python3
"""Make the pictures for the toxic shock, vulva pain and STI pages (added 21 Dec 2026).

Sources in sources/images/, all from Wikimedia Commons at 960 px wide:
  tss-tampon-cup.jpg  "Tampon and cup 4.jpg", Jamin Mahmood of Vulvani, CC BY-SA 4.0
                      https://commons.wikimedia.org/wiki/File:Tampon_and_cup_4.jpg
  vulva-cruk.png      "Diagram showing the anatomy of the vulva CRUK 285.svg", Cancer Research UK, CC BY-SA 4.0
                      https://commons.wikimedia.org/wiki/File:Diagram_showing_the_anatomy_of_the_vulva_CRUK_285.svg
  sti-chlamydia.jpg   "Chlamydia trachomatis.tif", CDC PHIL #3802, Dr. E. Arum and Dr. N. Jacobs, public domain
                      https://commons.wikimedia.org/wiki/File:Chlamydia_trachomatis.tif
The pain during sex page reuses site/img/endo/side.webp (Blausen side view).
The vulva drawing has a see-through background, so it is put on white for dark mode.
Needs cwebp.
"""
import os, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JOBS = [  # source, output, extra cwebp options
    ("tss-tampon-cup.jpg", "tss/tampon-cup.webp", ["-resize", "720", "0"]),
    ("vulva-cruk.png", "vulva/diagram.webp", ["-blend_alpha", "0xffffff", "-resize", "900", "0"]),
    ("sti-chlamydia.jpg", "sti/chlamydia.webp", ["-resize", "800", "0"]),
]
def main():
    for src, out, opts in JOBS:
        dst = os.path.join(ROOT, "site", "img", out)
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        subprocess.run(["cwebp", "-quiet", "-q", "85", *opts, os.path.join(ROOT, "sources", "images", src), "-o", dst], check=True)
        print("site/img/" + out)
if __name__ == "__main__":
    main()
