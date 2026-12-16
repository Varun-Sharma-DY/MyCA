"""Builds a labelled contact sheet of PNGs for quick visual QA (not part of the report)."""
import sys, glob, os
from PIL import Image, ImageDraw

src, out, cols, w = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
files = sorted(glob.glob(os.path.join(src, "*.png")))
if len(sys.argv) > 5:
    keys = sys.argv[5].split(",")
    files = [f for f in files if any(k in os.path.basename(f) for k in keys)]
thumbs = []
for f in files:
    im = Image.open(f).convert("RGB")
    h = int(im.height * w / im.width)
    thumbs.append((os.path.basename(f), im.resize((w, h), Image.LANCZOS)))
rows = [thumbs[i:i + cols] for i in range(0, len(thumbs), cols)]
row_h = [max(t[1].height for t in r) + 18 for r in rows]
sheet = Image.new("RGB", (cols * (w + 8), sum(row_h)), "white")
d = ImageDraw.Draw(sheet)
y = 0
for r, rh in zip(rows, row_h):
    for i, (name, im) in enumerate(r):
        sheet.paste(im, (i * (w + 8), y + 16))
        d.text((i * (w + 8) + 4, y + 2), name, fill="black")
    y += rh
sheet.save(out)
print(out, sheet.size, len(thumbs))
