"""Prints a page map of the exported PDF (page index, printed footer number, first text lines, images, fill ratio)
and writes page thumbnails / contact sheets to ../qa/pages for visual inspection."""
import os
import sys
import fitz  # PyMuPDF
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
PDF = os.path.abspath(os.path.join(HERE, "..", "output", "MyCA_Blackbook.pdf"))
QA = os.path.abspath(os.path.join(HERE, "..", "qa", "pages"))
if os.environ.get("QA_PDF"):
    PDF = os.path.abspath(os.environ["QA_PDF"])
    QA = os.path.abspath(os.environ.get("QA_DIR", QA))
os.makedirs(QA, exist_ok=True)

doc = fitz.open(PDF)
print("pages:", len(doc))
for i, page in enumerate(doc):
    blocks = page.get_text("blocks")
    texts = [b for b in blocks if b[6] == 0]
    body = [b for b in texts if 70 < b[1] < 770]
    first = (body[0][4].strip().replace("\n", " ")[:70] if body else "")
    foot = [b[4].strip() for b in texts if b[1] >= 780]
    ymax = max([b[3] for b in body], default=0)
    imgs = len(page.get_images())
    print(f"{i+1:3d} | foot={foot[0] if foot else '-':>4} | imgs={imgs} | fill={ymax/842:4.2f} | {first}")

# contact sheets of 12 pages (4 x 3)
if len(sys.argv) > 1 and sys.argv[1] == "sheets":
    per, cols, tw = 12, 4, 420
    for s in range(0, len(doc), per):
        thumbs = []
        for i in range(s, min(s + per, len(doc))):
            pix = doc[i].get_pixmap(dpi=60)
            im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
            im = im.resize((tw, int(tw * im.height / im.width)))
            thumbs.append(im)
        rows = (len(thumbs) + cols - 1) // cols
        th = thumbs[0].height
        sheet = Image.new("RGB", (cols * (tw + 8), rows * (th + 8)), "#888888")
        for k, im in enumerate(thumbs):
            sheet.paste(im, ((k % cols) * (tw + 8) + 4, (k // cols) * (th + 8) + 4))
        out = os.path.join(QA, f"sheet_{s // per + 1:02d}.png")
        sheet.save(out)
        print("wrote", out)
