# TDS Salary Annual Reconciliation: Form 24Q Q4/Form 16/Form 26AS

Built from `../../02_extracted_knowledge/tds_tcs/salary_tds_annual_reconciliation.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-014 (new)
- **Procedure name:** TDS Salary Annual Reconciliation — Form 24Q Q4/Form 16/Form 26AS
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT (TRACES).

## WHAT / WHY

The year-end mechanical process by which an employer's Q4 Annexure II filing generates Form 16 Part B, and by which the whole year's salary-TDS position is reconciled across Q1–Q4 filings, Form 16, and the employee's Form 26AS/AIS — complementing `Salary-TDS-Annual-Reconciliation.md`'s sibling procedure's computation-method focus.

## WHEN (Trigger)

The Q4 (January–March) filing window, once annually, following three quarters of provisional Annexure-I-only filings.

## WHAT INFORMATION IS REQUIRED

Full-year salary breakup; Chapter VI-A investment declarations; tax-exempt allowance figures; previous-employer salary/TDS data for employees who changed jobs mid-year.

## WHAT DOCUMENTS ARE REQUIRED

Form 138 (24Q) Annexure I (all quarters) and Annexure II/III (Q4 only); Form 130 (16) Part A (TRACES-generated) and Part B (auto-generated from Annexure II); the previous-employer declaration (historically Form 12B).

## HOW — Step-by-Step

1. File Annexure I with each of Q1–Q3 (payment-by-payment provisional data).
2. At Q4, compile the complete Annexure II (full salary, investment declarations, exempt allowances) and file alongside Annexure I and Annexure III.
3. After Q4 processing, download Form 130 Part A from TRACES; Part B auto-generates from Annexure II.
4. Issue the complete Form 130 to each employee.
5. For employees with a prior employer that year, incorporate their declared previous salary/TDS into the current employer's own Annexure II figures.
6. If a discrepancy surfaces against the employee's own Form 26AS/AIS, trace it back to the specific Annexure II entry and file a correction (cross-referenced to `TDS-Returns-Certificates.md`'s C3/C4 correction types).

## WHERE

Filed on the Income Tax Department's e-filing portal; Form 16 Part A generated via TRACES.

## WHAT HAPPENS AFTER

The employee's Form 130 and the underlying TDS credit become the basis for their own ITR filing.

## WHAT IF SOMETHING GOES WRONG

- **Annexure II error**: propagates automatically into Form 16 Part B with no independent check — requires a correction statement.
- **Multiple-employer aggregation missed**: risk of TDS shortfall discovered only at the employee's own return-filing stage.
- **Form 16 vs. Form 26AS mismatch**: requires tracing back to the originating employer's filing.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Material Form 16-vs-26AS/AIS discrepancy investigation.
- Multi-employer aggregate-shortfall situations.
- Late-arriving investment proofs requiring Q4 recomputation.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Annexure I → Annexure II consistency check | AUTOMATABLE | Given complete quarterly data. |
| Form 16 Part B generation | AUTOMATABLE (mechanical) | Directly derived from Annexure II — no independent verification layer exists to automate beyond input-accuracy checks. |
| Multiple-employer aggregation | AUTOMATABLE, given a reliable previous-employer data feed | The form/mechanism for this feed is itself an open question. |
| Form 16-vs-26AS discrepancy detection | AUTOMATABLE, given portal access to both | No verified portal integration currently exists in this project. |

## MyCA Applicability Connection

### Applicability level

**Entity-level (employer), annually anchored to Q4, with a mechanical single-point-of-failure** — Form 16 Part B has no independent verification step, making Annexure II accuracy the single highest-leverage data-quality point in the entire salary-TDS lifecycle.

### Genuine gaps discovered

1. **No structure flags Annexure II as a single point of failure** feeding directly into Form 16 Part B without independent verification.
2. **No structure captures the previous-employer salary/TDS declaration** for mid-year job changers.
3. **No structure reconciles Form 16 against Form 26AS/AIS automatically** to surface discrepancies before they reach the employee's own return.

## Sources

`../../01_raw_sources/tds_tcs/salary_tds_annual_reconciliation/SOURCES.md` (11 sources: 5 official/T1–T2, 6 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict formally logged (flagged, not yet three-sourced). See extracted-knowledge Open Questions (4 items), notably the "Form 168" identity conflict.

## Last Verified

- **Last verified date:** 2026-09-15 (initial draft research date — not a verification pass).
- **Source publication/update date:** General current-law context; Form 138/130/131 renumbering effective 1 April 2026.
