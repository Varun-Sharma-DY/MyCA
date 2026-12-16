"""Crops the raw (2x) application screenshots to the regions used in the report. Crops only remove
surrounding chrome (sidebar, backdrop); no pixel inside a crop is altered."""
import os
from PIL import Image

RAW = os.path.join(os.path.dirname(__file__), "..", "screenshots", "raw")
USED = os.path.join(os.path.dirname(__file__), "..", "screenshots", "used")
os.makedirs(USED, exist_ok=True)

# name -> (raw file, (left, top, right, bottom) in 2x pixels; None = keep whole image)
CROPS = {
    "ui_login": ("s01_login.png", None),
    "ui_onboarding": ("s02_onboarding.png", (300, 0, 2260, 1000)),
    "ui_home": ("s03_home.png", None),
    "ui_compliance": ("s04_compliance.png", (512, 112, 2560, 1500)),
    "ui_workflow_stage6": ("s05_workflow_stage6.png", (500, 60, 2080, 1560)),
    "ui_records": ("s06_records_repository.png", (512, 112, 2560, 1600)),
    "ui_reconciliation": ("s07_reconciliation.png", (512, 112, 2560, 1600)),
    "ui_notice_detail": ("s08_notice_detail.png", (380, 60, 2180, 1560)),
    "ui_integrations": ("s09_integrations.png", (512, 112, 2560, 1600)),
    "ui_users": ("s10_users_access.png", (512, 112, 2560, 1400)),
    # upper part only: filters, the "Verify integrity" result and the first ledger entry
    "ui_activity": ("s11_activity_history.png", (512, 112, 2560, 1118)),
    "ui_assistant": ("s12_assistant.png", (1548, 0, 2560, 1600)),
}

for name, (raw, box) in CROPS.items():
    im = Image.open(os.path.join(RAW, raw)).convert("RGB")
    out = im.crop(box) if box else im
    out.save(os.path.join(USED, name + ".png"), optimize=True)
    print(name, out.size)
