#!/usr/bin/env python3
"""Make the pictures for the "How your body works" page (added 22 Dec 2026).

Sources in sources/images/:
  anat-front.png   "Blausen 0399 FemaleReproSystem 01.png", Blausen.com staff (2014), CC BY 3.0, cropped
                   https://commons.wikimedia.org/wiki/File:Blausen_0399_FemaleReproSystem_01.png
  cycle-speck.png  "MenstrualCycle en.svg", Speck-Made, CC BY-SA 3.0, cropped (3840 px wide copy)
                   https://commons.wikimedia.org/wiki/File:MenstrualCycle_en.svg
Two shapes from the cycle drawing are left out on purpose: the largest follicle, where the dark dot
is drawn outside the egg, and the last faded shape, which needs a label to make sense.
The page also reuses endo/typical, endo/side and the drawings in born/.
The cycle drawing has a see-through background, so it is put on white for dark mode. Needs cwebp.
"""
import os, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F, M = "anat-front.png", "cycle-speck.png"
JOBS = [  # source, output, crop (x, y, width, height), final width
    (F, "where", (60, 210, 510, 590), 700),
    (F, "tube", (1090, 597, 300, 262), 660),
    (M, "follicles", (309, 0, 1022, 424), 1000),
    (M, "egg-out", (1806, 0, 450, 410), 450),
    (M, "after", (2286, 60, 1000, 378), 1000),
    (M, "lining-1", (312, 3324, 890, 1300), 700),
    (M, "lining-2", (2310, 3324, 1520, 1300), 1000),
    (M, "month", (300, 2940, 3540, 1690), 1400),
]
def main():
    out = os.path.join(ROOT, "site", "img", "body")
    os.makedirs(out, exist_ok=True)
    for src, name, crop, width in JOBS:
        subprocess.run(["cwebp", "-quiet", "-q", "85", "-blend_alpha", "0xffffff", "-crop", *map(str, crop),
                        "-resize", str(width), "0", os.path.join(ROOT, "sources", "images", src),
                        "-o", os.path.join(out, name + ".webp")], check=True)
        print("site/img/body/" + name + ".webp")
if __name__ == "__main__":
    main()
