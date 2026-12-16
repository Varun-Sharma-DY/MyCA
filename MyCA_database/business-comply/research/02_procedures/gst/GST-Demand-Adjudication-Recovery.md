# GST Demand, Adjudication & Recovery

Built from `../../02_extracted_knowledge/gst/demand_adjudication_recovery.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Read this before anything else in this file

This procedure is **disproportionately judgment/representation-heavy** compared to routine filing procedures elsewhere in this project. MyCA's role here is limited to procedural orientation and deadline tracking — it must never be represented as capable of drafting legal arguments, assessing fraud allegations, or replacing legal representation.

## Procedure Metadata

- **Procedure ID:** PROC-GST-036 (new)
- **Procedure name:** GST Demand, Adjudication & Recovery
- **Compliance category:** GST
- **Authority:** CBIC / jurisdictional GST proper officer, GST Portal.

## WHAT / WHY

The legal machinery by which the government determines and collects GST that was unpaid, short-paid, wrongly refunded, or wrongly credited as ITC — from the initial show cause notice through to forced recovery. Exists to enforce the self-assessment system's accuracy after the fact.

## WHEN (Trigger)

A discrepancy is identified (audit, scrutiny, automated mismatch, informer, investigation) that the department believes represents unpaid/short-paid tax or wrongly-availed ITC.

## WHAT INFORMATION IS REQUIRED

- The specific tax periods and amounts in question.
- Whether fraud/wilful misstatement/suppression is alleged (determines penalty tier — no longer the time-limit, for FY 2024-25 onward periods).
- Full supporting documentation for the underlying transactions (invoices, ITC records, payment history).
- Prior compliance history (relevant to strategy, not to the legal determination itself).

## WHAT DOCUMENTS ARE REQUIRED

DRC-01A (pre-notice, if issued); DRC-01 (formal SCN); DRC-06 (taxpayer's reply); DRC-03 (voluntary payment, if chosen); DRC-07 (final order, if issued).

## HOW — Step-by-Step

### Pre-Notice Stage
1. **DRC-01A** may be issued — an informal opportunity to pay or explain before a formal SCN. Not mandatory in every case.
2. Taxpayer may pay voluntarily via **DRC-03** at this stage — before-SCN payment carries the lowest penalty exposure (0% under Section 73-type facts; 15% under Section 74/74A fraud-tier facts).

### Notice and Response
3. **DRC-01** (formal SCN) issued, summarizing the alleged discrepancy and proposed demand.
4. Taxpayer has a **30-day window** (Section 73-type) or equivalent period to respond via **DRC-06** with a substantive reply, or pay via DRC-03 to reduce penalty exposure.

### Adjudication
5. Proper officer considers the reply, provides an opportunity of hearing, and issues a reasoned order.
6. If resolved without further order (e.g., full voluntary payment accepted), **DRC-05** (conclusion intimation) is issued instead.
7. Otherwise, **DRC-07** (final order confirming demand) is issued — this order itself functions as the recovery notice.

### Recovery (if unpaid)
8. Taxpayer has **3 months** from DRC-07 service to pay (Section 78) — shortenable by the officer for revenue-protection reasons.
9. If unpaid, recovery proceeds under **Section 79**: deduction from government payables, **DRC-13** garnishee notice to third parties, or **DRC-16** attachment/sale of property.
10. **Section 83 provisional attachment** may be imposed at any point during the pendency of the underlying proceeding (not only post-order) — a protective, Commissioner-ordered measure, automatically lapsing after 1 year.

## WHERE

GST Portal (gst.gov.in) for form filing; adjudication itself occurs before the jurisdictional proper officer (not a portal-only process).

## WHAT HAPPENS AFTER

A confirmed DRC-07 order either becomes final (unpaid → recovery) or is appealed (`../GST-Appeals-Rectification-Review.md`) within the applicable appeal window.

## WHAT IF SOMETHING GOES WRONG

- **Missed reply deadline**: the officer may proceed to decide on the basis of available material — a materially worse position than a timely, substantive reply.
- **Fraud allegation disputed**: this is a factual question the department and taxpayer may genuinely disagree on; per recent judicial guidance (Gauhati HC, 2026), the correct remedy is the statutory adjudication → appeal → Tribunal pathway, not a writ petition.
- **Recovery proceedings initiated**: options narrow considerably — payment, an appeal with a pre-deposit and stay application, or negotiated resolution, all requiring professional judgment on strategy.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Essentially always, once a formal DRC-01 is issued. Specifically: drafting any DRC-06 reply; any Section 74/74A fraud-tier allegation; any Section 83 provisional attachment; any recovery-proceeding strategy decision.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| DRC form deadline tracking (30/60-day response windows, 3-month payment window, 1-year attachment cessation) | AUTOMATABLE | Pure calendar computation once a notice/order date is known. |
| Penalty-tier computation (given the payment-stage and fraud/non-fraud classification) | AUTOMATABLE, given the classification | The classification itself (fraud vs. non-fraud) is **not** automatable — see below. |
| Fraud/non-fraud classification | PROFESSIONAL JUDGMENT REQUIRED | A legal and factual determination, explicitly not delegable to a rules engine. |
| DRC-01/DRC-06 substantive content (the actual notice allegations / the actual legal reply) | PROFESSIONAL JUDGMENT REQUIRED | Legal drafting and argumentation, outside MyCA's scope. |
| DRC-03 voluntary payment execution | USER CONFIRMATION REQUIRED | Consistent with `../GST-Payment-and-Ledgers.md`'s standing principle — MyCA can prepare, not authorize. |

## MyCA Applicability Connection

### Applicability level

**Event-level** — triggered by a specific department action (SCN issuance), not by any ongoing business-profile or transaction-level condition. Distinct in kind from every transaction-level procedure researched in the prior task (RCM, Place/Time of Supply, Valuation) and from business-level procedures like Composition Scheme.

### Genuine gaps discovered

1. **No applicability structure exists for event-driven (as opposed to business-profile-driven or transaction-driven) procedures at all** — this is a third, previously-undocumented applicability category (alongside business-level and transaction-level), specific to this procedure and its sibling, `../GST-Appeals-Rectification-Review.md`.
2. **No BP question or structure captures a business's litigation/dispute history** — relevant context for professional escalation but with no current data-model home.
3. **Deadline-tracking (3-month payment window, 30/60-day reply window, 1-year attachment cessation) is a genuinely automatable sub-component even though the substantive legal content is not** — a useful distinction for the later architecture phase: MyCA can be a reliable deadline-and-form tracker for demand/recovery matters without ever attempting the legal-judgment parts.

## Sources

`../../01_raw_sources/gst/demand_adjudication_recovery/SOURCES.md` (44 sources: 12 official/T1–T2, 32 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (5 items).

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific anchor is Section 74A's insertion by the Finance (No. 2) Act, 2024 (effective 16 August 2024).
