"""Diagrams A: system architecture, knowledge pipeline, use-case diagram, access-gate flowchart.
Every label below was taken from the repository (see 00_PLAN/01_PROJECT_ANALYSIS.md)."""
import os
from svgkit import Canvas

OUT = os.path.dirname(os.path.abspath(__file__))


def architecture():
    c = Canvas(900, 800)
    c.frame(10, 10, 640, 692, "Browser: static single-page application (React 19, TypeScript, HashRouter)", "ui", 14)

    # presentation
    c.frame(22, 44, 616, 106, "Presentation layer", "ui", 14, dash=False)
    c.rect(32, 82, 190, 58, "ui", ["Route guards", "login · terms · onboarding · shell"], 13)
    c.rect(232, 82, 190, 58, "ui", ["9 tab pages", "Home · Compliance · Notices ..."], 13)
    c.rect(432, 82, 196, 58, "ui", ["~120 components", "modals · workflow · settings"], 13)

    # state
    c.frame(22, 160, 616, 92, "State and hooks", "state", 14, dash=False)
    c.rect(32, 192, 120, 48, "state", ["AuthContext"], 14)
    c.rect(180, 192, 170, 48, "state", ["BusinessContext", "core + compliance"], 14)
    c.rect(378, 192, 170, 48, "state", ["PermissionContext", "role → permissions"], 14)
    c.rect(566, 192, 62, 48, "state", ["10", "hooks"], 13)
    c.arrow([(152, 216), (180, 216)])
    c.arrow([(350, 216), (378, 216)])

    # services
    c.frame(22, 262, 616, 208, "Service layer: domain logic (39 modules)", "svc", 14, dash=False)
    cells = [
        ("authService", "auditService (hash chain)"), ("complianceService", "complianceEngine (data gaps)"), ("workflowExecutionService", "escalationService"),
        ("recordsService", "documentIntelligenceService"), ("reconciliationService", "trustHierarchy"), ("noticeService", "noticeLogic · explanation"),
        ("memberService", "accessControl · authorization"), ("integrationsService", "(demo-mode sync)"), ("searchService · dataExport", "aiService (keyword-based)"),
    ]
    for i, (a, b) in enumerate(cells):
        x = 32 + (i % 3) * 202
        y = 296 + (i // 3) * 54
        c.rect(x, y, 194, 46, "svc", [a, b], 13, first_bold=True)

    # repositories
    c.frame(22, 480, 616, 70, "Repository layer", "repo", 14, dash=False)
    c.rect(32, 506, 596, 34, "repo", ["19 repository modules · contracts.ts (swap-in interfaces)"], 14)

    # data
    c.frame(22, 560, 616, 132, "Data layer (demo mode)", "data", 14, dash=False)
    c.rect(32, 596, 196, 80, "data", ["apiClient", "simulated REST: latency,", "status codes, ApiError"], 13, first_bold=True)
    c.cylinder(256, 592, 190, 88, ["localStorage /", "sessionStorage", "myca_* keys · audit ledger"], "data", 13)
    c.rect(474, 596, 154, 80, "data", ["Mock datasets", "demo business,", "10 obligations,", "records, notices"], 13, first_bold=True)
    c.arrow([(228, 636), (256, 636)])
    c.arrow([(474, 636), (446, 636)])

    # vertical flow arrows between layers
    for y0, y1 in [(140, 160), (252, 262), (470, 480), (550, 560)]:
        c.arrow([(330, y0), (330, y1)])

    # rule engine
    c.frame(664, 44, 226, 648, "Rule and knowledge engine", "engine", 14)
    c.cylinder(676, 76, 202, 62, ["04_rules JSON", "93 records · 225 rules"], "engine", 13)
    eng = [
        ("ruleRepository", "import.meta.glob"), ("ruleValidation", "schema + safety checks"), ("knowledgeEngineService", "load · query · provenance"),
        ("conditionEvaluator", "Kleene TRUE/FALSE/UNKNOWN"), ("ruleComplianceEngine", "evaluateCompliance()"),
    ]
    for i, (a, b) in enumerate(eng):
        y = 166 + i * 74
        c.rect(676, y, 202, 52, "engine", [a, b], 13, first_bold=True)
        if i == 0:
            c.arrow([(777, 138), (777, y)])
        else:
            c.arrow([(777, y - 22), (777, y)])
    c.rect(676, 540, 202, 138, "warn", ["Reached through the", "rules-engine port;", "verified by its own", "unit tests; screen", "integration is the", "next stage"], 13, dash=True)

    # planned / absent
    c.rect(10, 722, 290, 62, "warn", ["Proposed server tier", "Node.js API · PostgreSQL · Python"], 13, dash=True, first_bold=True)
    c.rect(310, 722, 290, 62, "warn", ["Government portals", "user acts there; MyCA never submits"], 13, dash=True, first_bold=True)
    c.rect(610, 722, 280, 62, "warn", ["Accounting software", "TallyPrime / Zoho Books (demo mode)"], 13, dash=True, first_bold=True)
    c.arrow([(130, 692), (130, 722)], dash=True)
    c.arrow([(450, 692), (450, 722)], dash=True, head=False)
    c.arrow([(750, 692), (750, 722)], dash=True, head=False)
    c.save(os.path.join(OUT, "fig_architecture.svg"))


def pipeline():
    c = Canvas(900, 470)
    c.rect(20, 30, 230, 96, "grey", ["01_raw_sources", "216 source files", "URLs and excerpts"], 14, first_bold=True)
    c.rect(335, 30, 230, 96, "grey", ["02_extracted_knowledge", "216 structured notes", "per procedure"], 14, first_bold=True)
    c.rect(650, 30, 230, 96, "svc", ["02_procedures", "217 drafted procedures", "human-readable legal text"], 14, first_bold=True)
    c.arrow([(250, 78), (335, 78)])
    c.tag(292, 68, "extract")
    c.arrow([(565, 78), (650, 78)])
    c.tag(607, 68, "draft")

    c.rect(650, 236, 230, 96, "warn", ["03_verified_procedures", "0 files: verification", "stage not yet run"], 14, dash=True, first_bold=True)
    c.rect(335, 236, 230, 96, "engine", ["04_rules", "93 JSON records", "225 rules · 269 obligations"], 14, first_bold=True)
    c.rect(20, 236, 230, 96, "engine", ["Rule engine (app)", "evaluateCompliance()", "→ 7-bucket output"], 14, first_bold=True)
    c.arrow([(790, 126), (790, 236)], dash=True)
    c.tag(790, 188, "stage not run", 13)
    c.arrow([(700, 126), (700, 180), (450, 180), (450, 236)])
    c.tag(575, 172, "converted one procedure at a time", 13)
    c.arrow([(335, 284), (250, 284)])
    c.tag(292, 274, "bundled")

    c.rect(335, 380, 230, 76, "grey", ["05_conflicts_and_review", "32 logged conflicts, never", "silently resolved"], 13, first_bold=True)
    c.arrow([(450, 380), (450, 332)], dash=True)
    c.rect(20, 380, 230, 76, "grey", ["Schemas (13 JSON files)", "rule · obligation · fact ·", "evidence · engine output"], 13, first_bold=True)
    c.arrow([(250, 418), (290, 418), (290, 300), (335, 300)], dash=True)
    c.save(os.path.join(OUT, "fig_knowledge_pipeline.svg"))


def usecase():
    c = Canvas(900, 780)
    c.rect(245, 12, 410, 756, "white", None, rx=10, dash=True)
    c.text(450, 34, "MyCA Compliance OS", 16, "middle", "bold")
    ucs = [
        "Sign in, accept terms, onboard",            # 0
        "Manage business profile",                   # 1
        "View obligations and calendar",             # 2
        "Run guided compliance workflow",            # 3
        "Upload records, confirm extracted values",  # 4
        "Decide reconciliation items",               # 5
        "Record and track government notices",       # 6
        "Prepare professional hand-off",             # 7
        "Connect accounting software (demo)",        # 8
        "Manage users and roles",                    # 9
        "View activity history, verify integrity",   # 10
        "Export business data",                      # 11
        "Ask MyCA assistant, global search",         # 12
    ]
    ys = [70 + i * 54 for i in range(len(ucs))]
    cx = 450
    for y, t in zip(ys, ucs):
        c.ellipse(cx, y, 168, 22, t, "ui", 13)

    left = {"Owner /\nAdmin": (80, 130), "Accountant /\nFinance": (80, 330), "Employee": (80, 540)}
    right = {"External CA /\nProfessional": (820, 230), "Auditor": (820, 520)}
    links = {
        "Owner /\nAdmin": [],
        "Accountant /\nFinance": [0, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12],
        "Employee": [0, 2, 4, 12],
        "External CA /\nProfessional": [0, 2, 3, 6, 7, 10, 12],
        "Auditor": [0, 2, 10, 12],
    }
    for name, (ax, ay) in {**left, **right}.items():
        c.actor(ax, ay, name, 13)
        side = 1 if ax > 450 else -1
        for i in links[name]:
            ex = cx + side * 168
            c.line(ax - side * 0 + (14 if side < 0 else -14), ay + 30, ex, ys[i], "#9CA3AF", 1.0)
    # the owner holds every permission, so the association is drawn to the system boundary itself
    c.arrow([(112, 160), (245, 160)], head=True, width=2.4)
    c.items.append('<rect x="122" y="128" width="112" height="28" fill="#FFFFFF" opacity="0.95"/>')
    c.text(178, 140, "all 13 use cases", 12, "middle", "normal", "#111827")
    c.text(178, 154, "(all 20 permissions)", 12, "middle", "normal", "#111827")
    c.save(os.path.join(OUT, "fig_usecase.svg"))


def access_gate():
    c = Canvas(900, 800)
    cx = 270
    rx = 520
    c.terminal(cx, 28, 200, 34, "Route requested")
    c.arrow([(cx, 45), (cx, 70)])

    def diamond_row(y, label):
        c.diamond(cx, y, 230, 66, label, "warn", 14)

    steps = [
        (105, ["Auth state", "still loading?"], ["Show 'Initializing'", "screen, then re-evaluate"]),
        (200, ["User", "authenticated?"], ["Login / Sign-up page", "then re-evaluate"]),
        (295, ["Terms and privacy", "accepted?"], ["Mandatory consent page:", "version + timestamp stored"]),
        (390, ["Onboarding done and", "at least one business?"], ["Onboarding wizard", "(draft autosave, resume)"]),
    ]
    # first diamond: 'yes' branches to loading screen, others 'no' branch
    for i, (y, q, side) in enumerate(steps):
        diamond_row(y, q)
        c.arrow([(cx + 115, y), (rx, y)])
        c.rect(rx, y - 28, 340, 56, "grey", side, 13)
        branch = "yes" if i == 0 else "no"
        c.tag(cx + 150, y - 8, branch, 13)
        nxt = steps[i + 1][0] - 33 if i + 1 < len(steps) else 450
        c.arrow([(cx, y + 33), (cx, nxt)])
        c.tag(cx + 20, y + 52, "no" if i == 0 else "yes", 13, "start")
    c.rect(cx - 140, 450, 280, 46, "svc", ["Resolve membership and role", "(PermissionContext)"], 13)
    c.arrow([(cx, 496), (cx, 520)])
    c.diamond(cx, 553, 230, 66, ["Active role", "in this business?"], "warn", 14)
    c.arrow([(cx + 115, 553), (rx, 553)])
    c.rect(rx, 525, 340, 56, "grey", ["Access-denied screen:", "suspended / removed / expired"], 13)
    c.tag(cx + 150, 545, "no", 13)
    c.arrow([(cx, 586), (cx, 622)])
    c.tag(cx + 20, 606, "yes", 13, "start")
    c.diamond(cx, 655, 230, 66, ["Tab permission", "granted?"], "warn", 14)
    c.arrow([(cx + 115, 655), (rx, 655)])
    c.rect(rx, 627, 340, 56, "grey", ["Permission-denied state", "(owner can grant access)"], 13)
    c.tag(cx + 150, 647, "no", 13)
    c.arrow([(cx, 688), (cx, 722)])
    c.tag(cx + 20, 708, "yes", 13, "start")
    c.rect(cx - 120, 722, 240, 40, "ui", ["Render tab page"], 14)
    c.terminal(cx, 784, 120, 28, "READY")
    c.arrow([(cx, 762), (cx, 770)])
    c.save(os.path.join(OUT, "fig_access_gate.svg"))


def deployment():
    """Proposed three-tier deployment (only the client tier is implemented)."""
    c = Canvas(900, 430)
    # client tier
    c.frame(10, 10, 270, 330, "Client tier (implemented)", "ui", 14, dash=False)
    c.rect(22, 46, 246, 56, "ui", ["MyCA single-page application", "React 19 · TypeScript · Vite"], 13, first_bold=True)
    c.rect(22, 116, 246, 56, "svc", ["39 service modules", "domain logic, unchanged"], 13, first_bold=True)
    c.rect(22, 186, 246, 56, "repo", ["Repository contracts", "the seam between tiers"], 13, first_bold=True)
    c.rect(22, 256, 246, 70, "repo", ["HTTP repository adapters", "replace the browser-storage", "implementations"], 13, first_bold=True, dash=True)
    for y0, y1 in [(102, 116), (172, 186), (242, 256)]:
        c.arrow([(145, y0), (145, y1)])
    # application tier
    c.frame(305, 10, 290, 330, "Application tier (proposed)", "warn", 14)
    items = [("Node.js REST API (Express)", "/api/v1 · 25-endpoint catalogue"),
             ("Authentication", "hashed passwords · server sessions"),
             ("Authorisation middleware", "same 6-role × 20-permission table"),
             ("Audit service", "hash chain + server-held key"),
             ("Rule-engine service", "existing evaluator behind its port")]
    for i, (a, b) in enumerate(items):
        c.rect(317, 46 + i * 58, 266, 48, "white", [a, b], 13, first_bold=True)
    c.arrow([(268, 291), (292, 291), (292, 70), (317, 70)], dash=True)
    c.tag(292, 185, "HTTPS", 12)
    # data / processing tier
    c.frame(620, 10, 270, 330, "Data and processing tier (proposed)", "warn", 14)
    c.cylinder(632, 44, 246, 66, ["PostgreSQL", "entities of the ER model"], "data", 13)
    c.cylinder(632, 120, 246, 66, ["Object storage", "documents + SHA-256 digests"], "data", 13)
    c.rect(632, 198, 246, 60, "engine", ["Python extraction service", "OCR: value + confidence + location"], 13, first_bold=True)
    c.rect(632, 270, 246, 60, "engine", ["Python import parser", "CSV / XLSX statements and ledgers"], 13, first_bold=True)
    for y in (77, 153, 228):
        c.arrow([(595, y), (632, y)])
    # external systems
    c.rect(305, 362, 290, 56, "grey", ["Accounting software", "read-only connectors"], 13, dash=True, first_bold=True)
    c.rect(620, 362, 270, 56, "grey", ["Government portals", "the user files there; no submission"], 13, dash=True, first_bold=True)
    c.rect(10, 362, 270, 56, "white", ["Users in six roles", "browser on any device"], 13, first_bold=True)
    c.arrow([(450, 362), (450, 340)], dash=True)
    c.arrow([(145, 362), (145, 340)])
    c.save(os.path.join(OUT, "fig_deployment.svg"))


if __name__ == "__main__":
    architecture(); pipeline(); usecase(); access_gate(); deployment()
    print("A done")
