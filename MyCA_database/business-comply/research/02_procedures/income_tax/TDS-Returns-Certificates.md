# Income Tax TDS Returns, Certificates & Corrections

Built from `../../02_extracted_knowledge/tds_tcs/tds_returns_certificates.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Highlighted recent change

**A 2-year time limit on TDS correction statements took effect 1 April 2026** — corrections for FY 2018-23 could no longer be filed on TRACES after **31 March 2026**, a deadline that has **already passed** as of this research date. Errors in those older returns are now permanently uncorrectable through the normal mechanism. This procedure also keeps **return filing distinct from TDS payment/deposit** (`../TDS-Deductor-Compliance.md`) throughout.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-001 (existing "TDS Periodic Return Filing" placeholder, converted from NOT STARTED to DRAFTED and scope-expanded to include certificates/corrections per this task — not a new ID)
- **Procedure name:** TDS Returns, Certificates & Corrections
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT / TRACES.

## WHAT / WHY

The quarterly reporting obligation (distinct from the monthly deposit obligation), the resulting certificates issued to deductees, and the correction mechanism for errors — the reporting layer that turns a deductor's individual deductions into a deductee's usable, verified tax credit.

## WHEN (Trigger)

Quarterly, for any TAN holder with reportable deductions in that quarter; certificate issuance follows each return; corrections as errors are discovered, subject to the new 2-year window.

## WHAT INFORMATION IS REQUIRED

- Deductee-wise, challan-wise, invoice-wise deduction details for the quarter.
- PAN of each deductee.
- Original filing date (for correction-window eligibility).

## WHAT DOCUMENTS ARE REQUIRED

Form 138 (salary), Form 140 (non-salary resident), Form 144 (non-resident) — quarterly statements. Form 130 (salary certificate), Form 131 (non-salary certificate) — issued to deductees.

## HOW — Step-by-Step

1. File the applicable quarterly statement (Form 138/140/144) by the due date (31 July/31 October/31 January/31 May).
2. Issue **Form 130** (salary) by **15 June** following the Tax Year-end, and **Form 131** (non-salary) within the prescribed post-quarter period.
3. **If an error is found**: check whether the original filing is within the **2-year correction window**.
4. **If within the window**: file the appropriate correction type on TRACES — C1 (PAN), C2 (challan), C3 (deductee/salary data), C4 (Form 138-specific salary detail), C5 (cancel the statement).
5. **If outside the window (e.g., FY 2018-23 after 31 March 2026)**: the normal TRACES correction route is closed — professional advice needed on any alternative remedy.
6. Deductee reconciles received certificates against Form 26AS/AIS before filing their own return.

## WHERE

TRACES portal (TAN-based login) — certificate download, correction-statement filing.

## WHAT HAPPENS AFTER

Correctly filed and certified TDS flows into the deductee's Form 26AS and self-assessment-tax computation (`../Self-Assessment-Tax.md`).

## WHAT IF SOMETHING GOES WRONG

- **Late Form 130/131 issuance**: ₹100/day per certificate — scales with employee/payee count.
- **Correction needed outside the 2-year window**: no normal remedy currently available.
- **Uncorrected PAN/challan error**: deductee's Form 26AS misstates their credit, risking a mismatch at their own return-filing/self-assessment stage.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any correction for a now-time-barred historical period.
- Complex multi-deductee correction scenarios.
- Reconciling material Form 26AS/AIS discrepancies.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Due-date/deadline tracking (returns and certificates) | AUTOMATABLE | Pure calendar computation. |
| PAN-format validation before filing | AUTOMATABLE | A mechanical pre-check preventing a common error category. |
| Correction-window eligibility check | AUTOMATABLE, given the original filing date | Deterministic once the 2-year rule and filing date are known. |
| Actual correction-statement filing on TRACES | USER-EXECUTED | A credentialed-portal action, consistent with the standing principle across this project. |
| Form 26AS/AIS reconciliation | AUTOMATABLE, given portal integration | No verified integration currently exists in this project. |

## MyCA Applicability Connection

### Applicability level

**Event-level (quarterly filing, deadline-driven) with a genuine deductor-to-deductee cross-party dependency** — structurally similar to the GST domain's own GSTR-1-to-GSTR-2B dependency, now confirmed to recur in the income-tax domain.

### Genuine gaps discovered

1. **No structure tracks the 2-year correction-window deadline per filed statement** — a genuinely time-sensitive, per-filing state requiring the original filing date as an input, directly analogous to the job-work long-running-deadline pattern already identified in the GST domain, now confirmed in a different domain.
2. **No BP question or structure captures a business's outstanding/uncorrected TDS-return errors** — relevant risk context with no current data-model home.
3. **Confirms the cross-party data dependency pattern** (a deductor's own filing accuracy directly determines a third party's — the deductee's — tax position) as a recurring cross-domain architectural theme, not unique to GST.

## Sources

`../../01_raw_sources/tds_tcs/tds_returns_certificates/SOURCES.md` (32 sources: 7 official/T1–T2, 25 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (5 items).

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific and most recent anchor is the 2-year correction-statement time limit (effective 1 April 2026, with the FY 2018-23 cutoff at 31 March 2026 already passed).
