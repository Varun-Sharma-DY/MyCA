# GST Appeals / Rectification / Review — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/appeals_rectification_review/SOURCES.md`.

## Legal Basis

CGST Act, 2017, Chapter XVIII — **Section 107** (appeal to first Appellate Authority), **Section 108** (revisional authority's powers), **Section 109** (constitution of the GST Appellate Tribunal — GSTAT), **Section 112** (appeal to GSTAT), **Section 117** (appeal to High Court), **Section 118** (appeal to Supreme Court). Chapter XXI — **Section 161** (rectification of errors apparent on the face of the record).

## ⚠️ The Central, Very Recent Development — GSTAT Is Now Operational

For nearly eight years after the CGST Act's 2017 enactment, **no GST Appellate Tribunal existed** — meaning the second-appeal stage contemplated by Section 109/112 was a legal right without a functioning forum, forcing taxpayers into High Court writ jurisdiction as a practical substitute. This changed in 2026: **GSTAT commenced adjudicatory operations on 16 February 2026** (Principal Bench, New Delhi), with State Benches phased in through 2026 (e.g., Chennai Bench operational from 22 January 2026). The Tribunal is now a **two-tier structure**: **1 Principal Bench** (New Delhi — handles **place-of-supply disputes** specifically) and **31 State Benches across 45 locations** (all other disputes). This is documented here as **current, operational law**, not a pending reform — as of this research date (2026-09-03), GSTAT is a functioning forum.

## The Four-Stage Dispute Pathway

| Stage | Forum | Governing Section | Trigger |
|---|---|---|---|
| 1. First appeal | First Appellate Authority (departmental, jurisdictional) | Section 107 | Any order adverse to the taxpayer (e.g., a DRC-07 demand order — cross-referenced to `../demand_adjudication_recovery.md`) |
| 2. Second appeal | GST Appellate Tribunal (GSTAT) — Principal or State Bench | Section 112 | Order of the First Appellate Authority (or, per Section 108, a revisional order) |
| 3. Third appeal | High Court | Section 117 | GSTAT order, only on a **substantial question of law** |
| 4. Final appeal | Supreme Court | Section 118 | Principal Bench GSTAT order directly, or a High Court order certified fit for appeal |

**Section 108 (revision)** is a **parallel, not sequential**, departmental power — a Revisional Authority may call for and examine the record of any proceeding and, if it considers the decision erroneous and prejudicial to revenue interest, pass an order — but **cannot** act if the order is already under appeal (Sections 107/112/117/118), if the Section 107 appeal period hasn't yet expired, if more than **3 years** have passed since the original order, or if the same order was already revised once before. A Section 108 revisional order is itself appealable under Sections 117/118, keeping it within the same overall appellate hierarchy.

## Section 107 — First Appeal

- **Time limit**: 3 months from communication of the order, with the Appellate Authority empowered to condone a **further 1 month** on sufficient cause shown — **4 months maximum**.
- **Pre-deposit**: 100% of the **admitted** (undisputed) tax/interest/penalty/fee, plus **10%** of the **disputed** tax amount, capped at **₹20 crore** per tax head (CGST and SGST/IGST each). Payable from cash or ITC.
- **Form**: APL-01.
- **Filed with**: the jurisdictional First Appellate Authority — a departmental, not judicial, forum.

## Section 112 — Appeal to GSTAT

- **Time limit**: 3 months from communication of the First Appellate Authority's (or Revisional Authority's) order, with a further condonable period (per Section 112(6), up to **3 months**) on sufficient cause.
- **Pre-deposit**: 100% of admitted tax, plus **10%** of the remaining disputed tax (**reduced from 20% by the Finance (No.2) Act, 2024**, alongside a cap reduction from ₹50 crore to **₹20 crore** per tax head — cross-referenced as a HISTORICAL-to-CURRENT rate change, since some secondary sources still cite the pre-2024 20% figure for older matters).
- **Form**: **APL-05**, filed via the **dedicated GSTAT e-filing portal** (`efiling.gstat.gov.in`) — **not** the main GST Portal (gst.gov.in) — a structurally distinct filing system worth noting for any future MyCA integration planning.
- **Backlog-appeal special timeline [CURRENT-BUT-CLOSING/CLOSED]**: because GSTAT only became operational in 2026, a large backlog of Section 107-appeal-eligible orders had accumulated with no Tribunal to appeal to. The government notified a **uniform outer deadline of 30 June 2026** for filing GSTAT appeals against any order **communicated before 1 April 2026** (superseding the normal 3-month clock for that cohort specifically). **This deadline has already passed as of this research date (2026-09-03)** — a residual Section 112(6) condonation window (up to 3 further months) may still apply to some backlog cases on sufficient cause, but this boundary is close enough to the research date that it is flagged `REQUIRES VERIFICATION` rather than asserted as definitively still open or closed. Orders communicated **on or after 1 April 2026** are unaffected by the backlog rule and simply follow the standard Section 112 3-month clock.

## Sections 117–118 — High Court and Supreme Court Appeals

- **Section 117 (High Court)**: from a **State Bench** GSTAT order, only where a **substantial question of law** is involved; **180-day** filing window.
- **Section 118 (Supreme Court)**: from a **Principal Bench** GSTAT order directly (since Principal Bench matters are place-of-supply disputes, treated as having a more direct national-law character), or from a High Court order certified as fit for Supreme Court appeal.

## Section 161 — Rectification of Errors Apparent on the Face of the Record

- **What qualifies**: clerical mistakes, arithmetical errors, omissions, or other errors that are **apparent on the face of the record** — i.e., correctable without extensive re-interpretation or fresh investigation. Explicitly **not** a route for re-arguing the substance of a decision.
- **Applies to**: any order, decision, notice, certificate, or other document issued under GST law — not limited to adjudication orders; can apply to appellate/Tribunal orders as well (though this specific application was not deeply, separately researched — flagged as an open question).
- **Who can trigger it**: the issuing authority itself (suo motu), any GST officer, or the affected person.
- **Time limits**: an **affected person's** rectification request must be made within **3 months** of the original document; the rectification **order** itself must be passed within **6 months** of the original document — **except** this 6-month limit does **not** apply where the correction is a pure clerical/arithmetical slip.
- **Natural justice**: where rectification would adversely affect a person, an opportunity of hearing must first be given.
- **If rectification is refused or considered unsatisfactory**: the affected person's remedy is a **Section 107 appeal** — rectification is not itself a substitute for the appellate pathway, only a narrow, fast, no-appeal-needed fix for genuinely obvious errors.

## Routine Procedural Guidance vs. Judgment-Heavy Matters (Task-Required Distinction)

**Routine/procedural** (MyCA can meaningfully assist): deadline computation and tracking across all four appellate stages; pre-deposit amount computation (a pure arithmetic formula once the disputed/admitted tax split is known); identifying which forum/form applies to a given order type; flagging whether a Section 161 rectification request or a full Section 107 appeal is the procedurally appropriate route for a given error (a mechanical classification — "is this a clerical slip or a substantive disagreement?" — though the classification itself can occasionally be genuinely disputed).

**Judgment/representation-heavy** (professional escalation required): drafting the substantive grounds of appeal; assessing whether a "substantial question of law" exists for Section 117 purposes; any decision to escalate to the Supreme Court; representation before the Appellate Authority, GSTAT, or courts; strategic decisions about whether to pursue rectification, revision-risk exposure, or a full appeal.

## Dependencies on Other GST Procedures

- **GST Demand, Adjudication & Recovery** (`../demand_adjudication_recovery.md`, researched in this same task) — a DRC-07 order is the typical starting point that triggers Section 107 appeal rights; the two procedures are sequential stages of one overall dispute lifecycle.
- **GST Payment & Electronic Ledgers** (`../payment_and_ledgers.md`) — pre-deposit payment mechanics draw on the same Cash/Credit Ledger framework already documented there.

## Professional Escalation

Per `CLAUDE.md` §13 — like `../demand_adjudication_recovery.md`, this entire procedure category is inherently representation-heavy:
- Any appeal beyond the rectification stage requires drafting substantive legal grounds — outside MyCA's scope.
- Any Section 117/118 escalation (High Court/Supreme Court) is unambiguously a matter for legal counsel.
- Distinguishing a genuine Section 161 clerical-error case from a substantive disagreement masquerading as one can itself require judgment.
- Pre-deposit fund-planning for large disputed amounts may itself warrant professional/financial advisory input given the cash-flow impact.

## Sources

See `../../01_raw_sources/gst/appeals_rectification_review/SOURCES.md` (32 sources: 10 official/T1–T2, 22 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Core Section 107/112/161 framework and GSTAT's 2026 operational status are well-corroborated across many independent, dated sources. No conflict logged.

## Open Questions

1. The exact current boundary status of the Section 112(6) condonation window following the 30 June 2026 backlog deadline (i.e., whether any residual filing opportunity remains as of this research date) — `REQUIRES VERIFICATION`.
2. Sections 113–116 (Tribunal procedural provisions — orders, powers, authorized-representative appearance) — not independently, exhaustively researched — `REQUIRES VERIFICATION`.
3. The complete APL-01 through APL-08 form sequence across all appellate stages — only APL-01 and APL-05 specifically confirmed — `REQUIRES VERIFICATION`.
4. Section 161's application specifically to appellate/Tribunal-stage orders (as opposed to original adjudication orders) — `REQUIRES VERIFICATION`.
