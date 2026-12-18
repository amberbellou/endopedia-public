#!/usr/bin/env python3
"""Cut the image explorer pictures into site/img/explore/ from sources/images/.

Boxes are x0, y0, x1, y1 in pixels of the source file (None = whole picture).
Header bars on ultrasound pictures are cut off because some show dates.
Photos of children's bodies and of removed organs are left out on purpose.
Needs cwebp and Google Chrome (to draw SVGs).
"""
import os, subprocess, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "sources", "images")
OUT = os.path.join(ROOT, "site", "img", "explore")
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PICS = {
    "omma-us-belly": ("x-endometrioma-teen.jpg", (0, 0, 203, 181)), "omma-us": ("x-endometrioma-teen.jpg", (214, 0, 454, 181)),
    "omma-mri-t2": ("x-endometrioma-teen.jpg", (58, 199, 310, 395)), "omma-mri-t1": ("x-endometrioma-teen.jpg", (332, 199, 538, 395)),
    "deep-mri": ("x-deep-teen.jpg", (393, 0, 762, 416)), "deep-mri-typical": ("x-deep-teen.jpg", (401, 437, 762, 761)),
    "surface-us-1": ("x-surface-1.jpg", (10, 14, 772, 558)), "surface-cam-1": ("x-surface-1.jpg", (10, 576, 772, 1002)),
    "surface-us-2": ("x-surface-2.jpg", (15, 9, 660, 443)), "surface-cam-2": ("x-surface-2.jpg", (6, 463, 664, 829)),
    "surface-mri": ("x-surface-mri.jpg", (449, 518, 721, 736)),
    "girl-us": ("x-girl-us.jpg", None), "girl-mri": ("x-girl-mri.jpg", (385, 0, 766, 286)), "girl-ct": ("x-girl-ct.jpg", (0, 0, 428, 297)), "girl-micro": ("x-girl-micro.jpg", (0, 0, 480, 222)),
    "bowel-us": ("x-bowel-us.jpg", (10, 54, 682, 512)), "bowel-mri": ("x-bowel-mri.jpg", None), "bowel-ct": ("x-bowel-ct.jpg", None),
    "bowel-colonoscopy": ("x-bowel-colonoscopy.jpg", None), "bowel-micro": ("x-bowel-micro.jpg", None), "bowel-cam": ("x-bowel-surgery.jpg", (16, 22, 642, 372)),
    "adhesion-cam": ("x-adhesions-surgery.jpg", (21, 24, 729, 600)),
    "bladder-us": ("x-bladder-us.jpg", (0, 2, 295, 203)), "bladder-mri": ("x-bladder-multi.jpg", (0, 0, 368, 248)),
    "bladder-cam": ("x-bladder-multi.jpg", (4, 268, 290, 668)), "bladder-micro": ("x-bladder-multi.jpg", (310, 613, 528, 872)),
    "chest-drawing": ("x-diaphragm-drawing.jpg", (0, 0, 352, 526)), "diaphragm-mri": ("x-diaphragm-mri.jpg", (375, 8, 750, 396)),
    "diaphragm-cam-1": ("x-diaphragm-surgery.jpg", (12, 14, 380, 228)), "diaphragm-cam-2": ("x-diaphragm-surgery.jpg", (12, 243, 384, 506)), "chest-xray": ("x-chest-xray.jpg", None),
    "adeno-us": ("x-adeno-us.jpg", (10, 54, 684, 510)), "adeno-mri": ("x-adeno-mri.jpg", None),
    "fibroid-us": ("x-fibroid-us-mri.jpg", (0, 0, 346, 335)), "fibroid-mri": ("fibroid-mri.jpg", None), "fibroid-ct": ("x-fibroid-ct.jpg", None),
    "pmos-us": ("x-pmos-us.jpg", (366, 60, 676, 380)), "typical-ovary": ("x-typical-ovary.jpg", None), "typical-uterus": ("x-typical-uterus.jpg", None),
    "torsion-us": ("x-torsion.jpg", (215, 0, 466, 178)), "torsion-typical": ("x-torsion.jpg", (470, 0, 748, 178)), "torsion-ct": ("x-torsion.jpg", (86, 196, 432, 404)),
    "blocked-us": ("x-blocked.jpg", (0, 0, 368, 336)), "blocked-mri": ("x-blocked.jpg", (375, 0, 645, 336)),
    "hsg-septate": ("x-hsg.jpg", (9, 11, 352, 306)), "hsg-bicornuate": ("x-hsg.jpg", (386, 11, 789, 306)),
    "didelphys-mri": ("didelphys.png", (10, 752, 505, 1184)),
    "laparoscopy": ("t-laparoscopy.png", None), "hysteroscopy": ("t-hysteroscopy.png", None), "mri-machine": ("t-mri.jpg", None),
}

def webp(src, out, box=None, width=0):
    cmd = ["cwebp", "-quiet", "-q", "90"]
    if box: cmd += ["-crop", str(box[0]), str(box[1]), str(box[2] - box[0]), str(box[3] - box[1])]
    if width: cmd += ["-resize", str(width), "0"]
    subprocess.run(cmd + [src, "-o", out], check=True)

def main():
    os.makedirs(OUT, exist_ok=True)
    for name, (f, box) in PICS.items():
        webp(os.path.join(SRC, f), os.path.join(OUT, name + ".webp"), box, 1000 if f.startswith("t-") and f.endswith("png") else 0)
    webp(os.path.join(SRC, "endo-areas.jpg"), os.path.join(ROOT, "site", "img", "endo", "areas.webp"))
    with tempfile.TemporaryDirectory() as tmp:
        for name, f, w, h in (("colonoscopy", "t-colonoscopy.svg", 375, 282), ("adeno-drawing", "adeno.svg", 512, 512)):
            png = os.path.join(tmp, name + ".png")
            subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--user-data-dir=" + os.path.join(tmp, "p"), "--force-device-scale-factor=3",
                            f"--window-size={max(w,500)},{h}", "--screenshot=" + png, "file://" + os.path.join(SRC, f).replace(" ", "%20")], check=True, capture_output=True, timeout=60)
            webp(png, os.path.join(OUT, name + ".webp"), (0, 0, w * 3, h * 3) if name == "colonoscopy" else (0, 340, 1536, 1190))
    print(len(os.listdir(OUT)), "pictures in site/img/explore")

if __name__ == "__main__":
    main()
