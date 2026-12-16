# Income Tax: Withholding Reconciliation — AIS, TIS, Form 26AS & TDS/TCS Mismatch

Built from `../../02_extracted_knowledge/income_tax/ais_tis_26as_reconciliation.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-037 (new)
- **Procedure name:** Withholding Reconciliation — AIS, TIS, Form 26AS & TDS/TCS Mismatch
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The taxpayer's own pre-filing reconciliation workflow across three related-but-distinct documents: **Form 26AS** (tax-credit-only), **AIS** (the broader financial-transaction superset), and **TIS** (an AIS-derived summary that feeds the ITR pre-fill) — including the AIS Feedback mechanism for disputing incorrect entries before they cause a post-filing mismatch notice.

## WHEN (Trigger)

Before filing any ITR, ideally as soon as AIS/TIS/Form 26AS become available for the relevant assessment year.

## WHAT INFORMATION IS REQUIRED

The taxpayer's own books/records for income, TDS credit, and reportable financial transactions, to compare against AIS/TIS/Form 26AS.

## WHAT DOCUMENTS ARE REQUIRED

AIS, TIS, and Form 26AS (all downloadable from the e-filing portal); the taxpayer's own supporting documentation for any disputed entry.

## HOW — Step-by-Step

1. Download and review AIS, TIS, and Form 26AS for the relevant assessment year.
2. Compare each against the taxpayer's own books/records.
3. For any discrepancy, submit AIS feedback (correct / not fully correct / not correct / duplicate / relates to another person / denied).
4. Wait up to 30 days for the reporting source entity's response.
5. If feedback is accepted, TIS updates automatically with the corrected derived value.
6. File the ITR using the updated TIS values — or, if feedback is still pending/rejected as the deadline approaches, file with the taxpayer's own correct, documented figures and retain the feedback acknowledgment.

## WHERE

Income Tax Department e-filing portal (AIS/TIS/Form 26AS download and feedback submission).

## WHAT HAPPENS AFTER

A well-reconciled return proceeds through normal Section 143(1) processing without a declared-income-vs-AIS discrepancy flag.

## WHAT IF SOMETHING GOES WRONG

- **Unreconciled AIS mismatch carried into the ITR**: risk of a Section 143(1)(a) discrepancy notice post-filing (cross-referenced `../Assessments-Notices-Rectification-Reassessment.md`) — materially more costly to resolve than pre-filing correction.
- **TDS credit claimed without the corresponding income being offered to tax**: a documented common defective-return trigger (cross-referenced `../Defective-Returns-Verification-ITR-V.md`).
- **Source entity disputes or ignores AIS feedback**: the taxpayer must file based on their own documented figures and be prepared to substantiate them later.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any AIS entry disputed but not corrected by the source entity within the response window.
- Material, unresolved AIS-vs-books discrepancies where the correct figure is genuinely ambiguous.
- Any Section 143(1)(a) discrepancy notice arising from an unreconciled mismatch.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| AIS-vs-books comparison, given both datasets | AUTOMATABLE, given portal-integration access | No verified integration currently exists in this project. |
| AIS feedback-type classification | PARTIALLY AUTOMATABLE | Common categories are pattern-matchable; genuinely ambiguous entries require judgment. |
| TIS-update/response-window tracking | AUTOMATABLE | A 30-day date computation from feedback submission. |

## MyCA Applicability Connection

### Applicability level

**Per-filing, pre-emptive reconciliation layer** — applies to every taxpayer with any AIS-reportable activity, structurally analogous to `../Defective-Returns-Verification-ITR-V.md`'s post-filing validity gate but operating BEFORE filing rather than after.

### Genuine gaps discovered

1. **No structure currently performs an AIS-vs-books comparison** — this is precisely the kind of automatable, high-value reconciliation MyCA could offer given access to both datasets, none of which currently exist as a verified integration in this project.
2. **No structure tracks AIS feedback submission status or the 30-day source-entity response window** — a genuinely actionable deadline-tracking opportunity.
3. **This procedure is the natural pre-filing complement to `../Defective-Returns-Verification-ITR-V.md`'s post-filing validity checks** — together they bracket the entire filing-validity lifecycle (pre-filing reconciliation → filing → post-filing verification/defect-curing).

## Sources

`../../01_raw_sources/income_tax/ais_tis_26as_reconciliation/SOURCES.md` (12 sources: 2 official/T1–T2, 10 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The three-document relationship, AIS feedback mechanism, and reconciliation sequence are well-corroborated. No dedicated official portal page independently WebFetched. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; current for AY 2026-27.
