"""Diagrams C: two sequence diagrams, the guided-workflow activity diagram and the audit hash-chain figure.
Messages mirror real calls in src/services/authService.ts, auditService.ts, ruleComplianceEngine.ts,
knowledgeEngineService.ts and conditionEvaluator.ts."""
import os
from svgkit import Canvas, PALETTE

OUT = os.path.dirname(os.path.abspath(__file__))


def seq(c, parts, y_top, y_bottom):
    for x, lines, style in parts:
        c.rect(x - 62, y_top, 124, 46, style, lines, 13, first_bold=True)
        c.line(x, y_top + 46, x, y_bottom, "#9CA3AF", 1.2, True)


def msg(c, xs, a, b, y, label, ret=False, size=12):
    x1, x2 = xs[a], xs[b]
    c.arrow([(x1, y), (x2, y)], dash=ret, width=1.5)
    lines = label.split("\n")
    c.lines((x1 + x2) / 2, y - 8 - (len(lines) - 1) * 6, lines, size, lh=13)


def selfmsg(c, xs, a, y, label, size=12, w=34):
    x = xs[a]
    c.arrow([(x, y), (x + w, y), (x + w, y + 22), (x, y + 22)], width=1.5)
    c.text(x + w + 6, y + 14, label, size, "start")


def signin():
    c = Canvas(900, 700)
    xs = [70, 205, 355, 505, 650, 805]
    parts = [
        (xs[0], ["User"], "white"), (xs[1], ["LoginPage", "useLoginForm"], "ui"), (xs[2], ["AuthContext +", "authService"], "svc"),
        (xs[3], ["apiClient.auth", "(simulated)"], "data"), (xs[4], ["Browser", "storage"], "data"), (xs[5], ["auditService"], "engine"),
    ]
    seq(c, parts, 10, 690)
    msg(c, xs, 0, 1, 100, "e-mail, password,\nremember-me")
    selfmsg(c, xs, 1, 118, "")
    c.text(xs[1] + 40, 132, "check e-mail format,", 12, "start")
    c.text(xs[1] + 40, 146, "password present", 12, "start")
    msg(c, xs, 1, 2, 182, "login(credentials)")
    msg(c, xs, 2, 3, 214, "authRepository.login()")
    msg(c, xs, 3, 4, 246, "read stored users")
    msg(c, xs, 4, 3, 274, "user record", True)
    msg(c, xs, 3, 4, 308, "write session:\nlocal or sessionStorage")
    msg(c, xs, 3, 2, 348, "user + token", True)
    msg(c, xs, 2, 5, 392, "recordQuietly(SESSION_SIGNED_IN)")
    msg(c, xs, 5, 4, 426, "read last entry of\nthe business chain")
    selfmsg(c, xs, 5, 450, "")
    c.text(xs[5] - 62, 476, "SHA-256(entry + prevHash)", 12, "end")
    msg(c, xs, 5, 4, 516, "append entry\n(sequence + 1)")
    msg(c, xs, 2, 1, 566, "user object", True)
    msg(c, xs, 1, 0, 606, "gate re-evaluates:\nterms, onboarding,\napp shell", True)
    c.text(450, 676, "Audit logging is best-effort: a failure there never blocks the sign-in.", 12, "middle", "normal", "#4B5563", True)
    c.save(os.path.join(OUT, "fig_seq_signin.svg"))


def rules():
    c = Canvas(900, 760)
    xs = [70, 215, 365, 515, 665, 820]
    parts = [
        (xs[0], ["Caller", "(test, future", "service)"], "white"), (xs[1], ["ruleCompliance", "Engine"], "engine"),
        (xs[2], ["knowledgeEngine", "Service"], "engine"), (xs[3], ["ruleRepository"], "repo"),
        (xs[4], ["condition", "Evaluator"], "engine"), (xs[5], ["Fact resolver", "(supplied by", "caller)"], "white"),
    ]
    seq(c, parts, 10, 750)
    msg(c, xs, 0, 1, 112, "evaluateCompliance(\ncustomerId, resolver,\nasOf)")
    msg(c, xs, 1, 2, 148, "load()")
    msg(c, xs, 2, 3, 178, "listRawRuleFiles()")
    msg(c, xs, 3, 2, 206, "raw JSON text", True)
    selfmsg(c, xs, 2, 224, "")
    c.text(xs[2] + 40, 238, "parse, validate per file;", 12, "start")
    c.text(xs[2] + 40, 252, "bad file → load report", 12, "start")
    msg(c, xs, 2, 1, 298, "KnowledgeBase\n(records, facts,\npredicates)", True)
    # loop frame
    c.items.append('<rect x="150" y="318" width="720" height="354" fill="none" stroke="#6B7280" stroke-width="1.3" stroke-dasharray="6,4"/>')
    c.items.append('<rect x="150" y="318" width="190" height="22" fill="#E5E7EB" stroke="#6B7280" stroke-width="1.3"/>')
    c.text(160, 334, "loop: each rule / obligation", 12, "start", "bold")
    msg(c, xs, 1, 4, 372, "evaluateCondition(rule.conditions)")
    msg(c, xs, 4, 5, 404, "resolve(factId)")
    msg(c, xs, 5, 4, 432, "value, or missing", True)
    msg(c, xs, 4, 1, 462, "TRUE / FALSE / UNKNOWN", True)
    selfmsg(c, xs, 1, 484, "")
    c.text(xs[1] + 40, 498, "exceptions; confidence", 12, "start")
    c.text(xs[1] + 40, 512, "hard constraints; caveats", 12, "start")
    msg(c, xs, 1, 4, 556, "resolveDeadline(obligation.deadline)")
    msg(c, xs, 4, 1, 590, "due date, or null with reason\n(never a guessed date)", True)
    selfmsg(c, xs, 1, 624, "")
    c.text(xs[1] + 40, 638, "place in one output bucket", 12, "start")
    msg(c, xs, 1, 0, 712, "EngineOutput\n(7 result buckets)", True)
    c.save(os.path.join(OUT, "fig_seq_rules.svg"))


def activity():
    c = Canvas(900, 850)
    cx = 270
    bw, bh = 330, 34
    c.items.append(f'<circle cx="{cx}" cy="22" r="9" fill="#111827"/>')
    stages = [
        "1. What is this?", "2. Why does it apply? (evidence basis)", "3. Information required",
        "4. Documents and records required", "5. What MyCA already has (provenance)", "6. Gaps and conflicts",
    ]
    y = 62
    prev = 31
    for s in stages:
        c.arrow([(cx, prev), (cx, y - bh / 2)])
        c.rect(cx - bw / 2, y - bh / 2, bw, bh, "ui", [s], 14)
        prev = y + bh / 2
        y += 50
    # decision 1
    d1 = 380
    c.arrow([(cx, prev), (cx, d1 - 32)])
    c.diamond(cx, d1, 270, 64, ["Blocking gaps or", "unresolved conflicts?"], "warn", 13)
    c.rect(560, d1 - 36, 320, 72, "grey", ["Resolve in Profile, Records or", "Integrations; user decides each", "discrepancy with a note"], 13)
    c.arrow([(cx + 135, d1), (560, d1)])
    c.tag(cx + 165, d1 - 8, "yes", 13)
    c.arrow([(720, d1 - 36), (720, 245), (cx + bw / 2, 245)], dash=True)
    c.tag(745, 232, "back to stage 5", 12)
    # decision 2
    d2 = 470
    c.arrow([(cx, d1 + 32), (cx, d2 - 32)])
    c.tag(cx + 20, d1 + 52, "no", 13, "start")
    c.diamond(cx, d2, 270, 64, ["Professional help", "required or advised?"], "warn", 13)
    c.rect(560, d2 - 36, 320, 72, "grey", ["Assemble hand-off package:", "facts, records, open items,", "reviewer checklist (not sent)"], 13)
    c.arrow([(cx + 135, d2), (560, d2)])
    c.tag(cx + 165, d2 - 8, "yes", 13)
    c.arrow([(720, d2 + 36), (720, 535), (cx + bw / 2, 535)], dash=True)
    # stages 7-10
    c.arrow([(cx, d2 + 32), (cx, 520 - bh / 2 + 4)])
    c.tag(cx + 20, d2 + 52, "no", 13, "start")
    rest = [(520, "7. Prepare and review"), (572, "8. Where to act (official portal link)")]
    for yy, s in rest:
        c.rect(cx - bw / 2, yy - bh / 2, bw, bh, "ui", [s], 14)
    c.arrow([(cx, 520 + bh / 2), (cx, 572 - bh / 2)])
    c.rect(cx - bw / 2, 622 - bh / 2, bw, bh, "warn", ["User files on the portal (outside MyCA)"], 13, dash=True)
    c.arrow([(cx, 572 + bh / 2), (cx, 622 - bh / 2)])
    c.rect(cx - bw / 2, 676 - bh / 2, bw, bh, "ui", ["9. Record the action (reference no., attestation)"], 13)
    c.arrow([(cx, 622 + bh / 2), (cx, 676 - bh / 2)])
    c.rect(cx - bw / 2, 730 - bh / 2, bw, bh, "ui", ["10. Store completion and evidence"], 14)
    c.arrow([(cx, 676 + bh / 2), (cx, 730 - bh / 2)])
    c.rect(560, 706, 320, 48, "engine", ["Audit entry appended;", "status becomes COMPLETED"], 13)
    c.arrow([(cx + bw / 2, 730), (560, 730)], dash=True, color="#1F6F68")
    c.arrow([(cx, 730 + bh / 2), (cx, 795)])
    c.items.append(f'<circle cx="{cx}" cy="805" r="11" fill="none" stroke="#111827" stroke-width="2"/><circle cx="{cx}" cy="805" r="6" fill="#111827"/>')
    c.text(720, 640, "MyCA records what the user", 12, "middle", "normal", "#4B5563", True)
    c.text(720, 655, "states; it files nothing.", 12, "middle", "normal", "#4B5563", True)
    c.save(os.path.join(OUT, "fig_activity_workflow.svg"))


def chain():
    c = Canvas(900, 400)
    c.rect(8, 120, 100, 60, "grey", ["genesis", "64 × '0'"], 13, first_bold=True)
    xs = [140, 400, 660]
    for i, x in enumerate(xs):
        n = i + 1
        c.rect(x, 40, 230, 190, "white", None, rx=6, sw=1.6)
        c.items.append(f'<rect x="{x}" y="40" width="230" height="26" rx="6" fill="#E7F3EC" stroke="#2E6B3A" stroke-width="1.6"/>')
        c.text(x + 115, 58, f"Audit entry  (sequence {n})", 14, "middle", "bold", "#2E6B3A")
        c.lines(x + 115, 112, ["id, timestamp, actor, action,", "entity, summary,", "previous and new value,", "source, context"], 12, lh=15)
        c.rect(x + 8, 150, 214, 30, "warn", [f"prevHash = {'genesis' if n == 1 else f'hash of entry {n-1}'}"], 12)
        c.rect(x + 8, 188, 214, 34, "engine", ["hash = SHA-256(all fields", "above, including prevHash)"], 12)
    c.arrow([(108, 150), (132, 150), (132, 165), (148, 165)], width=1.5)
    for i in range(2):
        xr = xs[i] + 230
        c.arrow([(xr - 8, 205), (xr + 14, 205), (xr + 14, 165), (xs[i + 1] + 8, 165)], width=1.5)
    c.rect(140, 262, 750, 112, "grey", None, rx=6)
    c.lines(515, 318, [
        "verifyChain(businessId) walks the entries in order and checks three things:",
        "1. the sequence number is the next expected one (no entry removed or reordered);",
        "2. prevHash equals the hash of the previous entry (the link is intact);",
        "3. recomputing SHA-256 over the stored fields reproduces the stored hash.",
        "The first failure is reported with its sequence number and a reason.",
    ], 13, lh=19)
    c.save(os.path.join(OUT, "fig_audit_chain.svg"))


def api_request():
    """Proposed request lifecycle in the target backend (design only)."""
    c = Canvas(900, 575)
    xs = [75, 215, 365, 515, 660, 815]
    parts = [
        (xs[0], ["HTTP repository", "adapter (client)"], "repo"), (xs[1], ["Express router", "+ validation"], "white"),
        (xs[2], ["Session and", "permission MW"], "warn"), (xs[3], ["Domain", "service"], "svc"),
        (xs[4], ["PostgreSQL"], "data"), (xs[5], ["Audit", "service"], "engine"),
    ]
    seq(c, parts, 10, 540)
    msg(c, xs, 0, 1, 96, "POST /api/v1/businesses/:id/...\n(session cookie, JSON body)")
    msg(c, xs, 1, 2, 136, "authenticate()")
    selfmsg(c, xs, 2, 154, "")
    c.text(xs[2] + 40, 166, "session -> user;", 12, "start")
    c.text(xs[2] + 40, 180, "membership + permission", 12, "start")
    msg(c, xs, 2, 1, 214, "401 / 403, or next()", True)
    selfmsg(c, xs, 1, 232, "")
    c.text(xs[1] + 40, 246, "schema check -> 422", 12, "start")
    msg(c, xs, 1, 3, 286, "service call (actor, input)")
    msg(c, xs, 3, 4, 322, "BEGIN; write rows")
    msg(c, xs, 3, 5, 360, "append(action, before, after)")
    msg(c, xs, 5, 4, 396, "lock chain head; insert entry\n(sequence + 1, prevHash, keyed hash)")
    msg(c, xs, 4, 3, 440, "COMMIT", True)
    msg(c, xs, 3, 1, 476, "result", True)
    msg(c, xs, 1, 0, 516, "{ data, status, message, timestamp }\nor ApiError { statusCode, fieldErrors }", True)
    c.text(450, 563, "Proposed design: the response envelope and error shape are those already used by the client tier.", 12, "middle", "normal", "#4B5563", True)
    c.save(os.path.join(OUT, "fig_api_request.svg"))


if __name__ == "__main__":
    signin(); rules(); activity(); chain(); api_request()
    print("C done")
