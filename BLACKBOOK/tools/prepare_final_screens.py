"""Crops (and, for composites, places side by side) the genuine captures used in the final content draft.
Only cropping, scaling and placement on a white canvas are applied; no pixel content is edited.
Crop boxes were chosen to exclude every rupee amount shown by the demonstration data."""
import os
from PIL import Image, ImageDraw

BB = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
RAW = os.path.join(BB, "screenshots", "raw_final")
USED = os.path.join(BB, "screenshots", "used")
OUT = os.path.join(BB, "FINAL_CONTENT", "figures", "screens")
os.makedirs(OUT, exist_ok=True)


def crop(src, box):
    return Image.open(src).convert("RGB").crop(box)


def frame(im):
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, im.width - 1, im.height - 1], outline=(160, 160, 160), width=3)
    return im


def side_by_side(a, b, height, gap=60):
    a = a.resize((round(a.width * height / a.height), height), Image.LANCZOS)
    b = b.resize((round(b.width * height / b.height), height), Image.LANCZOS)
    c = Image.new("RGB", (a.width + b.width + gap, height), "white")
    c.paste(frame(a), (0, 0)); c.paste(frame(b), (a.width + gap, 0))
    return c


def stacked(a, b, width, gap=50):
    a = a.resize((width, round(a.height * width / a.width)), Image.LANCZOS) if a.width > width else a
    b = b.resize((width, round(b.height * width / b.width)), Image.LANCZOS)
    c = Image.new("RGB", (width, a.height + b.height + gap), "white")
    c.paste(frame(a), ((width - a.width) // 2, 0)); c.paste(frame(b), (0, a.height + gap))
    return c


def save(im, name):
    im.save(os.path.join(OUT, name + ".png"))
    print(name, im.size)


save(frame(crop(os.path.join(RAW, "f01_login_validation.png"), (791, 70, 1769, 1443))), "s01_login_validation")
save(Image.open(os.path.join(USED, "ui_onboarding_users.png")).convert("RGB"), "s02_onboarding_users")
home = os.path.join(RAW, "g01_home_tall.png")
save(stacked(crop(home, (576, 346, 1523, 781)), crop(home, (576, 824, 2496, 1383)), 1920), "s03_home_dashboard")
save(frame(crop(os.path.join(RAW, "g02_compliance_mca.png"), (512, 114, 2560, 1721))), "s04_compliance_centre")
save(side_by_side(crop(os.path.join(RAW, "f03_calendar_full.png"), (512, 112, 2560, 1600)),
                  Image.open(os.path.join(RAW, "f18_mobile_calendar.png")).convert("RGB"), 1488), "s05_calendar_desktop_mobile")
save(frame(crop(os.path.join(USED, "ui_workflow_stage6.png"), (0, 0, 1580, 1320))), "s06_workflow_stage6")
save(frame(Image.open(os.path.join(USED, "ui_records.png")).convert("RGB")), "s07_records")
save(frame(crop(os.path.join(RAW, "h01_decision_modal.png"), (768, 896, 1792, 1968))), "s08_reconciliation_decision")
save(frame(crop(os.path.join(RAW, "g03_notice_epfo.png"), (384, 916, 2176, 3085))), "s09_notice_detail")
save(frame(Image.open(os.path.join(USED, "ui_activity.png")).convert("RGB")), "s10_activity_verified")
save(frame(crop(os.path.join(RAW, "f16_employee_integrations.png"), (0, 0, 2560, 768))), "s11_employee_restricted")

# Records page and reconciliation decision dialog side by side (both already framed above)
rec = Image.open(os.path.join(OUT, "s07_records.png")).convert("RGB")
dec = Image.open(os.path.join(OUT, "s08_reconciliation_decision.png")).convert("RGB")
rec = rec.resize((round(rec.width * dec.height / rec.height), dec.height), Image.LANCZOS)
pair = Image.new("RGB", (rec.width + dec.width + 60, dec.height), "white")
pair.paste(rec, (0, 0)); pair.paste(dec, (rec.width + 60, 0))
save(pair, "s07_records_decision")
