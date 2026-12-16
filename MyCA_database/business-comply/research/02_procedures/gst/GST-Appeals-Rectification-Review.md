# GST Appeals / Rectification / Review

Built from `../../02_extracted_knowledge/gst/appeals_rectification_review.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Highlighted recent development

**The GST Appellate Tribunal (GSTAT) is now operational** — Principal Bench (New Delhi) commenced 16 February 2026, State Benches phased in through 2026 — after nearly 8 years without a functioning second-appeal forum. A backlog-appeal deadline of **30 June 2026** applied to orders communicated before 1 April 2026; **this deadline has already passed** as of this research date (2026-09-03). See the dedicated section below.

## Procedure Metadata

- **Procedure ID:** PROC-GST-037 (new)
- **Procedure name:** GST Appeals / Rectification / Review
- **Compliance category:** GST
- **Authority:** First Appellate Authority (departmental) → GST Appellate Tribunal (GSTAT) → High Court → Supreme Court; CBIC/Ministry of Finance.

## WHAT / WHY

The complete dispute-resolution pathway for challenging an adverse GST order, plus the narrower, faster rectification route for genuinely clerical/arithmetical errors. Exists to give taxpayers a structured way to contest demands, penalties, and other adverse decisions without every dispute requiring a court petition.

## WHEN (Trigger)

An adverse order is issued (typically a DRC-07 demand order, `../GST-Demand-Adjudication-Recovery.md`), or an order/notice/certificate contains an apparent clerical/arithmetical error.

## WHAT INFORMATION IS REQUIRED

- The order being challenged, its date of communication, and the issuing authority.
- The disputed vs. admitted portion of the amount in question (drives pre-deposit computation).
- For rectification: precisely what the alleged error is and whether it is genuinely clerical/arithmetical or a substantive disagreement.

## WHAT DOCUMENTS ARE REQUIRED

APL-01 (Section 107 first appeal); APL-05 (Section 112 GSTAT appeal, filed via `efiling.gstat.gov.in`, a separate portal from gst.gov.in); a rectification application (Section 161, no dedicated form number independently confirmed in this pass).

## HOW — The Four-Stage Pathway

1. **Rectification check first**: is this a genuine clerical/arithmetical error apparent on the record? If yes, apply under Section 161 (3-month window for the affected person; order due within 6 months, except for pure clerical/arithmetic fixes). If refused/unsatisfactory, proceed to appeal.
2. **First appeal (Section 107)**: file APL-01 within 3 months (+1 month condonable) of the order's communication; pay 100% of admitted amount + 10% of disputed tax (capped ₹20 crore per tax head).
3. **Second appeal to GSTAT (Section 112)**: file APL-05 via the GSTAT e-filing portal within 3 months (+3 months condonable) of the First Appellate Authority's order; pay 100% admitted + 10% of remaining disputed tax (capped ₹20 crore per tax head). **Backlog cohort**: orders communicated before 1 April 2026 had a 30 June 2026 outer filing deadline — now passed; verify residual condonation availability before assuming this route is closed for any specific old order.
4. **Third appeal to High Court (Section 117)**: only on a substantial question of law, from a State Bench GSTAT order, within 180 days.
5. **Final appeal to Supreme Court (Section 118)**: from a Principal Bench GSTAT order, or a certified High Court order.

(**Section 108 revision** runs parallel to this ladder — a departmental power to revise an erroneous, revenue-prejudicial order, usable only where no appeal is pending/available and within 3 years of the original order.)

## WHERE

First Appellate Authority: jurisdictional departmental office / GST Portal. GSTAT: dedicated `efiling.gstat.gov.in` portal — structurally separate from the main GST Portal. High Court/Supreme Court: standard judicial filing systems, outside GST-specific infrastructure entirely.

## WHAT HAPPENS AFTER

A favorable outcome at any stage typically results in the demand being set aside/modified and the pre-deposit being refundable/adjustable; an unfavorable outcome allows escalation to the next stage (subject to that stage's own time limit) or triggers recovery under `../GST-Demand-Adjudication-Recovery.md`.

## WHAT IF SOMETHING GOES WRONG

- **Missed the Section 107 4-month outer window**: no further condonation available — the order becomes final unless revision (Section 108) applies and its own conditions are met.
- **Missed the GSTAT backlog deadline (30 June 2026) with no valid Section 112(6) condonation**: appeal right for that specific old order may now be lost — this is a **live, time-critical risk for any business with an old, unappealed GST order**, given how recently this deadline passed.
- **Rectification request refused**: the only remedy is a full Section 107 appeal — rectification is not independently escalatable.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Drafting substantive grounds of appeal at any stage.
- Assessing "substantial question of law" for High Court appeal eligibility.
- Any Supreme Court escalation decision.
- Distinguishing a genuine clerical error from a substantive disagreement dressed up as one.
- Representation before any of the four forums.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Appeal-deadline computation (3/4 months Section 107; 3/6 months Section 112) | AUTOMATABLE | Pure calendar computation given the order's communication date. |
| Pre-deposit amount computation | AUTOMATABLE | Deterministic arithmetic given the admitted/disputed tax split — but that split itself may need professional input. |
| Forum/form routing (which stage, which form, which portal) | AUTOMATABLE | A deterministic lookup given the order type and prior-stage outcome. |
| Rectification-vs-appeal classification | PARTIALLY AUTOMATABLE | Clear-cut for obvious arithmetic slips; genuinely judgment-heavy at the margin. |
| Substantive grounds of appeal / legal argumentation | PROFESSIONAL JUDGMENT REQUIRED | Outside MyCA's scope entirely — explicitly not a rules-engine task. |

## MyCA Applicability Connection

### Applicability level

**Event-level**, the same category identified for `../GST-Demand-Adjudication-Recovery.md` — triggered by receipt of an adverse order, not by any ongoing business-profile or transaction-level condition. Confirms that category as a genuine, recurring architectural need (not a one-off).

### Genuine gaps discovered

1. **No applicability structure exists for event-level, deadline-cascade procedures** — this procedure has a genuinely novel shape compared to everything else researched: a chain of sequential, condition-dependent deadlines (each stage's clock starts only if the prior stage concluded adversely), which is a different data-modeling problem from either a fixed periodic deadline (GSTR-3B) or a single trigger-based deadline (GST Registration).
2. **No BP question or structure captures a business's outstanding/historical order inventory** — needed to even know whether the GSTAT backlog deadline (now passed) was relevant to a specific business, a genuinely time-sensitive gap given how recently that deadline closed.
3. **The GSTAT e-filing portal (`efiling.gstat.gov.in`) is a structurally separate system from the main GST Portal** — any future MyCA portal-integration work needs to account for this as a second, distinct integration surface, not an extension of existing GST Portal integration.

## Sources

`../../01_raw_sources/gst/appeals_rectification_review/SOURCES.md` (32 sources: 10 official/T1–T2, 22 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items), notably the residual-condonation-window uncertainty given proximity to this research date.

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific and most recent anchors are GSTAT's 16 February 2026 operational commencement and the 30 June 2026 backlog-appeal deadline.
