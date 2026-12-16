# Income Tax Assessments, Notices, Rectification & Reassessment

Built from `../../02_extracted_knowledge/income_tax/assessments_notices_rectification_reassessment.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-018 (**new**)
- **Procedure name:** Income Tax Assessments, Notices, Rectification & Reassessment
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The department's post-filing review pipeline: a summary check on every return (143(1)), escalating to detailed scrutiny (143(2)/(3)) or best-judgment assessment (144) for selected/non-compliant cases, a separate mechanism for income later found to have escaped assessment (reassessment), and a narrow correction channel for clerical/apparent errors (154 rectification).

## WHEN (Trigger)

Filing of a return (triggers 143(1)); selection for scrutiny; discovery of income escaping assessment; an apparent mistake in a prior order; a search/survey action.

## WHAT INFORMATION IS REQUIRED

Not a taxpayer-initiated filing — no independent document/data checklist beyond what's called for in a specific notice.

## WHAT DOCUMENTS ARE REQUIRED

Responsive documents/particulars per a 142(1) inquiry notice (not independently catalogued in this pass).

## HOW — Step-by-Step

1. Return filed → 143(1) summary intimation within 9 months of FY-close; taxpayer has 30 days to respond to any flagged discrepancy.
2. If selected for scrutiny: 142(1) inquiry notice → 143(2)/(3) assessment (now substantially faceless).
3. If the taxpayer fails to file/respond/maintain records: 144 best-judgment assessment, after an opportunity to be heard.
4. If income is later found to have escaped assessment: the reassessment framework applies (old 147-149/148A; new-Act numbering unconfirmed).
5. A mistake apparent from the record may be corrected via 154 rectification, within 4 years of the original order.
6. Any resulting tax demand issues via a 156 notice (new-Act successor: single-sourced **Section 289**).
7. **If the demand isn't paid within 30 days**: Section 220(2) interest accrues automatically at **1% per month**; the AO may additionally levy a Section 221 penalty (capped at the tax-in-arrears amount), after giving the taxpayer an opportunity to be heard.
8. **Respond to the demand via the e-Filing portal**: select "Demand is Correct (Unpaid)" → pay via e-Pay Tax; "Demand is Correct (Already Paid)" → upload challan proof; or "Disagree with Demand" → state reasons and pay any undisputed portion.
9. **Respond to any notice via e-Proceedings**: login → 'e-Proceeding' menu → select the notice by reference ID → for 143(1), Agree/Disagree per flagged variance; for 142(1), upload the return itself (a different mechanic) → e-Verify via EVC/DSC. Response is unavailable within 7 days of the Proceeding Limitation Date, and cannot be edited once submitted.
10. **File a Section 154 rectification online** via Services > Rectification, choosing "Reprocess the Return" (simplest), "Tax Credit Mismatch Correction," or "Return Data Correction" as applicable.

## WHERE

Income Tax Department e-filing portal; scrutiny/appeal proceedings are now substantially faceless (electronic-only, statutory authority under new Section 532).

## WHAT HAPPENS AFTER

A completed assessment (of any type) becomes the operative determination of tax liability for that year, appealable per the separate Appeals/Revision/Dispute Resolution procedure researched in this same batch (`PROC-ITAX-019`).

## WHAT IF SOMETHING GOES WRONG

General assessment-default consequences are deliberately not covered here — cross-reference `Penalties-Prosecution-Interest-Consequences.md` (`PROC-ITAX-020`). **⚠️ Expanded 2026-09-16**: the specific outstanding-demand consequences (Section 220 interest, Section 221 penalty) ARE documented above, since neither `PROC-ITAX-020` nor this file's own prior pass covered them — a genuine, now-closed gap. Refund-set-off against a demand (Section 245) is a distinct scenario, fully documented in `../Refunds-Interest-Adjustment.md`, not re-derived here.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any scrutiny assessment — professional representation strongly advisable.
- Any reassessment notice — whether the department's "income escaping assessment" basis is valid is a substantive legal question.
- Any best-judgment assessment — signals a serious compliance breakdown requiring urgent professional help.
- Distinguishing an old-Act "Section 147" citation from the new Act's own, differently-scoped Section 147.
- Any Section 221 penalty dispute (the "good and sufficient reason" exception is fact-intensive) or outstanding-demand disagreement requiring supporting documentation.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| 143(1) intimation timeline tracking | AUTOMATABLE | Given filing date, 9-month/30-day windows are computable. |
| Scrutiny-selection prediction | NOT AUTOMATABLE | Selection criteria not researched/disclosed; MyCA cannot predict scrutiny risk from this research alone. |
| 154 rectification deadline tracking | AUTOMATABLE | Given the original order's date, the 4-year window is computable. |
| Old-vs-new Act section-number resolution | REQUIRES PROFESSIONAL JUDGMENT / further primary-source research | Given the confirmed number-reuse risk and unconfirmed mapping. |
| Section 220(2) interest computation, given demand amount and payment date | AUTOMATABLE | Formula-driven (1%/month from the 30-day due date). |
| Section 154 rectification-type selection (reprocess vs. credit-mismatch vs. data-correction) | AUTOMATABLE, given the nature of the identified error | A classification task once the error type is known. |
| e-Proceedings response-deadline tracking (7 days before Proceeding Limitation Date) | AUTOMATABLE | A date computation, high-value given the response window cannot be extended once passed and a submitted response cannot be edited. |
| Outstanding-demand response-option routing (correct-unpaid / correct-paid / disagree) | AUTOMATABLE | Deterministic once payment/challan status is known; the "disagree" reasons themselves require professional judgment. |

## MyCA Applicability Connection

### Applicability level

**Universal — every return filer** is subject to at least the 143(1) summary-intimation stage; the deeper mechanisms (scrutiny/reassessment/best-judgment) apply conditionally.

### Genuine gaps discovered

1. **This entire procedural domain was completely unresearched in this project before this batch** — MyCA previously had no representation at all of what happens to a return after filing beyond the taxpayer's own self-assessment/advance-tax payment steps.
2. **The Income-tax Act 2025 successor-section mapping for this domain is the least-resolved of any major renumbering exercise in this project to date** — only two new-Act section numbers (532, 536) were confirmed with any specificity, against a domain spanning at least nine distinct old-Act provisions.
3. **A genuine number-reuse trap was identified**: the new Act's own Section 147 is confirmed to mean something different (search-assessment successor) from what casual usage might assume (general reassessment) — MyCA's section-citation data model must carry this distinction explicitly, not silently assume continuity.
4. **Scrutiny-selection criteria remain a complete unknown** — MyCA cannot offer any "risk of scrutiny" signal without dedicated further research.
5. **⚠️ Resolved 2026-09-16**: this procedure's own deferred "what happens after a demand notice" gap is now closed — MyCA can track Section 220 interest accrual and the three-option portal response mechanism, a genuinely actionable, high-value addition confirmed via an official Income Tax Department User Manual.
6. **⚠️ Resolved 2026-09-16 (second)**: MyCA can now walk a user through the ACTUAL portal steps for responding to any notice (not just explain what the notice means) and file a Section 154 rectification with the correct request type — closing the gap between "documenting the law" and "guiding the actual workflow" that this procedure's prior passes left open.

## Sources

`../../01_raw_sources/income_tax/assessments_notices_rectification_reassessment/SOURCES.md` (22 sources: 2 official/T1-T2, 20 secondary T4-T5).

## Verification Status

**PARTIALLY VERIFIED.** Old-Act taxonomy and key timelines (143(1)'s 9-month/30-day, 154's 4-year window) are SUPPORTED. New-Act section mapping is largely REQUIRES VERIFICATION, with one internal inconsistency flagged (not formally logged as a conflict). **⚠️ Expanded 2026-09-16**: Section 220/221 outstanding-demand mechanics and the official three-option response process are well-corroborated. **⚠️ Expanded 2026-09-16 (second)**: the e-Proceedings response workflow and the three Section 154 online rectification-request types are now documented. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16 (expanded twice; original draft 2026-09-16, same day).
- **Source publication/update date:** Varies; discusses the Income-tax Act 2025 as prospectively/currently effective from April 2026.
