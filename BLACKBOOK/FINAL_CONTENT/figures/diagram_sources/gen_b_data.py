"""Diagrams B: ER diagram and the three data-flow diagrams (levels 0, 1, 2).
Entity and field names come from src/types/*.ts; stores correspond to the browser-storage keys catalogued in Chapter 4."""
import os
from svgkit import Canvas, PALETTE

OUT = os.path.dirname(os.path.abspath(__file__))


def note(c, cx, cy, lines, size=13, bold=False):
    """Multi-line label on a white backing so it stays readable where it crosses a line."""
    w = max(len(s) for s in lines) * size * 0.52 + 10
    h = len(lines) * size * 1.25 + 4
    c.items.append(f'<rect x="{cx-w/2:.1f}" y="{cy-h/2:.1f}" width="{w:.1f}" height="{h:.1f}" fill="#FFFFFF" opacity="0.95"/>')
    c.lines(cx, cy, lines, size, weight="bold" if bold else "normal")


def entity(c, x, y, name, attrs, style="ui", w=200):
    fill, stroke = PALETTE[style]
    h = 28 + len(attrs) * 19 + 6
    c.items.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="4" fill="#FFFFFF" stroke="{stroke}" stroke-width="1.6"/>')
    c.items.append(f'<rect x="{x}" y="{y}" width="{w}" height="26" rx="4" fill="{fill}" stroke="{stroke}" stroke-width="1.6"/>')
    c.text(x + w / 2, y + 18, name, 14, "middle", "bold", stroke)
    for i, a in enumerate(attrs):
        wt = "bold" if a.startswith("PK") or a.startswith("FK") else "normal"
        c.text(x + 10, y + 26 + 19 * (i + 1) - 4, a, 13, "start", wt)
    return h


def er():
    c = Canvas(900, 930)
    L, M, R = 25, 350, 675
    ents = {
        "user": (L, 30, "User", ["PK id", "email", "fullName", "termsAccepted", "onboardingCompleted"], "state"),
        "mem": (L, 200, "BusinessMembership", ["PK id", "FK businessId", "FK userId", "role", "status"], "state"),
        "acc": (L, 380, "AccountingConnection", ["PK id", "FK businessId", "provider", "status", "isDemoConnection"], "data"),
        "aud": (L, 540, "AuditLogEntry", ["PK id", "FK businessId", "sequence", "prevHash", "hash"], "svc"),
        "biz": (M, 200, "Business", ["PK id", "legalName", "entityType", "registrations", "operations", "financialProfile"], "ui"),
        "cmp": (M, 400, "ComplianceItem", ["PK id", "FK businessId", "code", "category", "status", "dueDate"], "ui"),
        "cpl": (M, 600, "WorkflowCompletionRecord", ["PK id", "FK complianceId", "referenceNumber", "completedOn", "recordedBy", "evidence (record ids)"], "ui"),
        "not": (R, 20, "GovernmentNotice", ["PK id", "FK businessId", "referenceNumber", "authority", "status", "responseDeadline"], "ui"),
        "att": (R, 215, "NoticeAttachment", ["PK id", "kind", "name", "FK recordId (optional)", "supersedesId"], "ui"),
        "rec": (R, 395, "BusinessRecordItem", ["PK id", "FK businessId", "category", "sha256Hash", "status", "trustLevel"], "ui"),
        "fld": (R, 590, "ExtractedField", ["PK id", "FK recordId", "fieldKey", "confidence", "status", "value"], "ui"),
        "dis": (R, 775, "ReconciliationDiscrepancy", ["PK id", "FK businessId", "status", "values (two or more)", "resolution"], "ui"),
    }
    for k, (x, y, n, a, s_) in ents.items():
        entity(c, x, y, n, a, s_)

    def lab(p, q, t):
        dx, dy = q[0] - p[0], q[1] - p[1]
        n = (dx * dx + dy * dy) ** 0.5
        ux, uy = dx / n, dy / n
        x = p[0] + ux * 15 + uy * 11
        y = p[1] + uy * 15 - ux * 11 + 5
        c.text(x, y, t, 14, "middle", "bold", "#1F2937")

    def rel(pts, a, b):
        c.arrow(pts, head=False, width=1.4)
        lab(pts[0], pts[1], a)
        lab(pts[-1], pts[-2], b)

    rel([(125, 165), (125, 200)], "1", "N")
    rel([(225, 245), (350, 245)], "N", "1")
    rel([(350, 300), (270, 300), (270, 445), (225, 445)], "1", "N")
    rel([(350, 330), (300, 330), (300, 605), (225, 605)], "1", "N")
    rel([(450, 348), (450, 400)], "1", "N")
    rel([(450, 548), (450, 600)], "1", "N")
    rel([(550, 230), (615, 230), (615, 85), (675, 85)], "1", "N")
    rel([(550, 315), (640, 315), (640, 440), (675, 440)], "1", "N")
    rel([(775, 168), (775, 215)], "1", "N")
    rel([(775, 344), (775, 395)], "N", "0..1")
    rel([(775, 543), (775, 590)], "1", "N")
    rel([(875, 825), (892, 825), (892, 465), (875, 465)], "N", "M")
    rel([(675, 850), (595, 850), (595, 470), (550, 470)], "N", "M")
    rel([(550, 670), (575, 670), (575, 500), (675, 500)], "N", "M")
    note(c, 165, 760, ["Notation: PK primary key, FK id", "reference; 1 / N / M cardinality.", "Persisted as JSON in browser", "storage (no SQL schema)."], 13)
    c.save(os.path.join(OUT, "fig_er.svg"))


def dfd0():
    c = Canvas(900, 560)
    c.process(350, 20, 200, 480, "0", ["", "MyCA", "Compliance OS", "", "single-page", "application"], "svc", 16)

    def ext(x, y, w, h, lines, dash=False):
        c.rect(x, y, w, h, "ext", lines, 14, dash=dash, rx=2, sw=1.8, first_bold=True)

    ext(10, 40, 200, 120, ["Business users", "Owner, Accountant,", "Employee"])
    ext(10, 350, 200, 120, ["External professionals", "CA, Auditor", "(role-limited access)"])
    ext(690, 40, 200, 100, ["Accounting software", "TallyPrime, Zoho Books", "(simulated connectors)"], True)
    ext(690, 190, 200, 100, ["Government authorities", "portals, notices, orders", "(reached by the user)"], True)
    ext(690, 340, 200, 100, ["Compliance rule dataset", "MyCA_database 04_rules", "(engine only; no screen)"], True)

    def flow(x1, x2, y, lines, dash=False):
        c.arrow([(x1, y), (x2, y)], dash=dash)
        c.lines((x1 + x2) / 2, y - 22 if len(lines) == 2 else y - 12, lines, 12, lh=14)

    flow(210, 350, 90, ["credentials, profile,", "records, decisions"])
    flow(350, 210, 145, ["obligations, gaps,", "evidence pack"])
    flow(210, 350, 395, ["review actions,", "notice work"])
    flow(350, 210, 450, ["read-only views,", "hand-off pack"])
    flow(690, 550, 80, ["ledger, sales,", "purchase data"], True)
    flow(550, 690, 125, ["sync requests"], True)
    flow(690, 550, 230, ["notice details", "(typed by user)"], True)
    flow(550, 690, 275, ["portal links only;", "nothing submitted"], True)
    flow(690, 550, 390, ["rules, facts,", "obligations"], True)
    c.text(450, 540, "Dashed entities and flows: simulated, user-mediated, or not connected to the interface.", 13, "middle", "normal", "#4B5563", True)
    c.save(os.path.join(OUT, "fig_dfd0.svg"))


def dfd1():
    c = Canvas(900, 770)
    procs = [
        ("1.0", ["Authenticate", "and authorise"]),
        ("2.0", ["Maintain profile,", "detect data gaps"]),
        ("3.0", ["Evaluate obligations,", "run guided workflow"]),
        ("4.0", ["Manage records and", "document intelligence"]),
        ("5.0", ["Reconcile sources,", "record decisions"]),
        ("6.0", ["Sync accounting data", "(simulated)"]),
        ("7.0", ["Track notices,", "prepare hand-offs"]),
        ("8.0", ["Append audit", "entries"]),
    ]
    stores = [
        ("D1", ["Users and", "sessions"]), ("D2", ["Business profile,", "memberships"]), ("D3", ["Obligations, drafts,", "completions"]),
        ("D4", ["Records and", "extracted fields"]), ("D5", ["Discrepancy", "resolutions"]), ("D6", ["Accounting", "connections"]),
        ("D7", ["Government", "notices"]), ("D8", ["Audit ledger", "(hash chain)"]),
    ]
    px, pw, ph, sx, sw, sh, pitch, y0 = 235, 220, 66, 690, 200, 50, 90, 18
    pys = [y0 + i * pitch for i in range(8)]
    for (tag, ln), y in zip(procs, pys):
        c.process(px, y, pw, ph, tag, ln, "svc" if tag != "8.0" else "engine", 14)
    for (tag, nm), y in zip(stores, pys):
        c.store(sx, y + 8, sw, sh, tag, nm, 13)

    def mid(i): return pys[i] + ph / 2
    def smid(i): return pys[i] + 8 + sh / 2
    # read/write flows to stores (process right edge -> store left edge)
    rw = [(0, 0, True), (1, 1, True), (2, 2, True), (3, 3, True), (4, 4, True), (5, 5, True), (6, 6, True)]
    for p, s, both in rw:
        c.arrow([(px + pw, mid(p)), (sx, smid(s))], both=both)
    reads = [(0, 1), (2, 1), (2, 3), (2, 4), (4, 3), (5, 3)]
    for p, s in reads:
        off = 10 if s > p else -10
        c.arrow([(px + pw, mid(p) + off), (sx, smid(s) - off // 2)], dash=True, width=1.2)
    # audit bus
    bx = 470
    c.line(bx, mid(0), bx, mid(7), "#1F6F68", 1.6, True)
    for i in range(7):
        c.arrow([(px + pw, mid(i) + 24 if False else mid(i) + 20), (bx, mid(i) + 20)], dash=True, head=False, color="#1F6F68", width=1.2)
    c.arrow([(bx, mid(7)), (px + pw, mid(7))], dash=True, color="#1F6F68", width=1.4)
    c.arrow([(px + pw, mid(7) - 6), (sx, smid(7) - 6)])
    note(c, bx, pys[7] + 100 - 10, ["audit events", "from 1.0 to 7.0"], 12)
    # users bus
    ux = 190
    c.rect(8, 150, 140, 130, "ext", ["Users", "Owner,", "Accountant,", "Employee,", "External CA,", "Auditor"], 13, rx=2, sw=1.8, first_bold=True)
    c.line(ux, mid(0), ux, mid(6), "#374151", 1.4)
    c.arrow([(148, 215), (ux, 215)], both=True)
    for i in [0, 1, 2, 3, 4, 6]:
        c.arrow([(ux, mid(i)), (px, mid(i))], both=True, width=1.3)
    c.rect(8, 520, 140, 76, "ext", ["Accounting", "software", "(simulated)"], 13, dash=True, rx=2, sw=1.8, first_bold=True)
    c.arrow([(148, 558), (200, 558), (200, mid(5)), (px, mid(5))], dash=True)
    note(c, 106, 632, ["Solid: data flow", "Dashed: read-only lookup,", "audit event or simulated flow"], 12)
    c.save(os.path.join(OUT, "fig_dfd1.svg"))


def dfd2():
    c = Canvas(900, 760)
    steps = [
        ("3.1", ["Select obligation,", "load requirement", "definitions"]),
        ("3.2", ["Resolve each", "requirement from", "profile, records, books"]),
        ("3.3", ["Detect gaps and", "conflicts, compute", "readiness"]),
        ("3.4", ["Assess need for", "professional help"]),
        ("3.5", ["Capture values and", "confirmations", "(draft)"]),
        ("3.6", ["Record completion", "and evidence"]),
    ]
    px, pw, ph, pitch, y0 = 300, 250, 78, 108, 18
    ys = [y0 + i * pitch for i in range(6)]
    for (t, ln), y in zip(steps, ys):
        c.process(px, y, pw, ph, t, ln, "svc", 14)
    for i in range(5):
        c.arrow([(px + pw / 2, ys[i] + ph), (px + pw / 2, ys[i + 1])])
    cxm = px + pw / 2
    note(c, cxm + 78, ys[0] + ph + 15, ["requirement list"], 12)
    note(c, cxm + 84, ys[1] + ph + 15, ["checks with provenance"], 12)
    note(c, cxm + 70, ys[2] + ph + 15, ["gaps, readiness"], 12)
    note(c, cxm + 80, ys[4] + ph + 15, ["saved draft"], 12)
    c.rect(10, 18, 130, 618, "ext", ["User", "", "role decides", "who may", "complete,", "confirm and", "record"], 13, rx=2, sw=1.8, first_bold=True)
    def uflow(y, lines, towards_process=True):
        a, b = (140, 300) if towards_process else (300, 140)
        c.arrow([(a, y), (b, y)])
        c.lines(220, y - 20, lines, 12, lh=14)
    uflow(ys[0] + 40, ["chosen", "obligation"])
    uflow(ys[3] + 40, ["assessment,", "reviewer checklist"], False)
    uflow(ys[4] + 40, ["values,", "confirmations"])
    uflow(ys[5] + 40, ["reference no.,", "attestation"])
    sx, sw, sh = 690, 200, 50
    st = [("D3", ["Obligations, drafts,", "completions"], ys[0] + 14), ("D2", ["Business profile"], ys[1] - 28),
          ("D4", ["Records and", "extracted fields"], ys[1] + 40), ("D5", ["Discrepancy", "resolutions"], ys[2] + 14),
          ("D3", ["Drafts"], ys[4] + 14), ("D3", ["Completions"], ys[5] + 14)]
    for tag, nm, y in st:
        c.store(sx, y, sw, sh, tag, nm, 13)
    c.arrow([(sx, ys[0] + 39), (px + pw, ys[0] + 39)], dash=True)
    c.arrow([(sx, ys[1] - 3), (px + pw, ys[1] + 24)], dash=True)
    c.arrow([(sx, ys[1] + 65), (px + pw, ys[1] + 56)], dash=True)
    c.arrow([(sx, ys[2] + 39), (px + pw, ys[2] + 39)], dash=True)
    c.arrow([(px + pw, ys[4] + 39), (sx, ys[4] + 39)])
    c.arrow([(px + pw, ys[5] + 39), (sx, ys[5] + 39)])
    c.rect(300, 690, 250, 46, "engine", ["8.0 Append audit entry", "(status change, completion)"], 13, first_bold=True)
    c.arrow([(px + pw / 2, ys[5] + ph), (px + pw / 2, 690)], dash=True, color="#1F6F68")
    c.save(os.path.join(OUT, "fig_dfd2.svg"))


if __name__ == "__main__":
    er(); dfd0(); dfd1(); dfd2()
    print("B done")
