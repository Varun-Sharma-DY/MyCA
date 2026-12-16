# Specified Financial Transactions (SFT) Reporting — Form 61A / Section 285BA

Built from `../../02_extracted_knowledge/tds_tcs/sft_reporting_285ba.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Not a TDS/TCS Obligation

This procedure is an **information-reporting obligation** (Section 285BA), not a tax-deduction or tax-collection obligation. It sits in the TDS/TCS domain folder for architectural consistency with this project's existing structure, but should not be confused with any Section 393/394 deduction/collection category.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-009 (new)
- **Procedure name:** Specified Financial Transactions (SFT) Reporting — Form 61A / Section 285BA
- **Compliance category:** TDS/TCS (information-reporting sub-category)
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The obligation of "specified reporting persons" (banks, companies, mutual funds, registrars, government departments) to report high-value financial transactions to the Income Tax Department annually via Form 61A, under Section 285BA — the upstream mechanism populating the SFT component of a taxpayer's own AIS.

## WHEN (Trigger)

Any reportable transaction (per Rule 114E's categories/thresholds, not exhaustively catalogued in this pass) recorded by a specified reporting person during a financial year — reported annually, not transaction-by-transaction in real time.

## WHAT INFORMATION IS REQUIRED

Transaction category, value, date, and counterparty identity (PAN) — sufficient to populate Form 61A's prescribed fields per Rule 114E.

## WHAT DOCUMENTS ARE REQUIRED

Form 61A (digitally signed); underlying transaction records supporting the report.

## HOW — Step-by-Step

1. Determine whether the business qualifies as a "specified reporting person" under Rule 114E.
2. Identify reportable transactions crossing the prescribed category-specific thresholds during the financial year.
3. Compile and digitally sign Form 61A.
4. File on or before **31 May** following the relevant financial year.

## WHERE

Filed online via the Income Tax Department's reporting portal, with a digital signature.

## WHAT HAPPENS AFTER

The reported data feeds into the counterparty taxpayer's own AIS (`../tds_returns_certificates.md`), used for their return-filing reconciliation.

## WHAT IF SOMETHING GOES WRONG

- **Non-filing/late filing**: Section 271FA penalty, ₹500/day for the initial default (an escalated post-notice tier is commonly cited but not independently confirmed in this pass).
- **Incorrect reporting**: risk of a mismatch surfacing in the counterparty taxpayer's AIS, potentially triggering a reconciliation notice to that taxpayer even though the reporting error originated elsewhere.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Determining "specified reporting person" status.
- Reconciling AIS discrepancies traced back to a specific SFT report.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Specified-reporting-person status determination | PROFESSIONAL JUDGMENT REQUIRED at the margins | Rule 114E's category list needs precise matching against the business's activities. |
| Threshold-crossing detection | AUTOMATABLE | Given accurate Rule 114E category thresholds (not exhaustively catalogued here) and transaction data. |
| Form 61A due-date tracking | AUTOMATABLE | Pure calendar computation. |

## MyCA Applicability Connection

### Applicability level

**Entity-level (specified-reporting-person status), with the reported transactions themselves being transaction-level** — a fundamentally different applicability shape from the rest of the TDS/TCS domain: most MyCA target SMEs will be the *subject* of an SFT report (via a bank, registrar, or mutual fund), not the *filer*, but any business that IS itself a specified reporting person carries a genuinely distinct obligation.

### Genuine gaps discovered

1. **No structure determines whether a business qualifies as a "specified reporting person"** — this is a foundational gate this procedure's applicability depends on.
2. **No structure tracks the complete Rule 114E category/threshold table** — needed both for entities that must file, and to help ordinary users understand why a given transaction of theirs might surface in their own AIS.
3. **This procedure establishes, for the first time in this project's TDS/TCS domain, the AIS-upstream-source relationship** — useful context for any future AIS-reconciliation feature MyCA builds, since a discrepancy's root cause may lie in a third party's SFT filing, not the user's own data.

## Sources

`../../01_raw_sources/tds_tcs/sft_reporting_285ba/SOURCES.md` (19 sources: 5 official/T1–T2, 14 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (6 items), notably the unresolved 2025-Act successor section number.

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** Form 61A due-date confirmed current for both Reporting Year 2024-25 and 2025-26.
