# TDS on Interest, Commission/Brokerage & Professional/Technical Fees — Sections 194A/194H/194J

Built from `../../02_extracted_knowledge/tds_tcs/tds_interest_commission_professional_194a_h_j.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Finance Act 2025 raised all three thresholds (and cut 194H's rate) — do not use pre-2025 figures

194A: ₹50,000/₹1,00,000 (senior citizen). 194H: 2% (was 5%), ₹20,000. 194J: ₹50,000, rates unchanged (10%/2%). This resolves `TDS-Deductor-Compliance.md`'s own flagged verification gaps on these three categories.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-016 (new)
- **Procedure name:** TDS on Interest, Commission/Brokerage & Professional/Technical Fees — Sections 194A/194H/194J
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

Current-law rates and thresholds for three commonly-encountered SME payment categories: interest other than on securities (194A), commission/brokerage (194H), and professional/technical fees (194J) — resolving verification gaps left open in `TDS-Deductor-Compliance.md`'s own general category table.

## WHEN (Trigger)

Payment of interest (194A), commission/brokerage (194H), or professional/technical fees (194J) exceeding the applicable threshold.

## WHAT INFORMATION IS REQUIRED

Payee category and PAN status; for 194A, whether the recipient is a senior citizen; for 194J, whether the service is "professional" or "technical" per the Section 44AA taxonomy.

## WHAT DOCUMENTS ARE REQUIRED

Invoices; payee PAN; service-classification documentation for 194J.

## HOW — Step-by-Step

1. Classify the payment: interest (194A), commission/brokerage (194H), or professional/technical fee (194J).
2. Check the current threshold: ₹50,000/₹1,00,000 (194A), ₹20,000 (194H), ₹50,000 (194J).
3. For 194J, classify professional (10%) vs. technical (2%) per the Section 44AA taxonomy.
4. Deduct at the applicable rate, deposit, and report via the standard Section 393 mechanism.

## WHERE

Standard TAN-based TDS deposit/return mechanism.

## WHAT HAPPENS AFTER

TDS credit reflects in the payee's Form 26AS/AIS.

## WHAT IF SOMETHING GOES WRONG

Cross-referenced in full to `TDS-TCS-Interest-Penalties-Defaults.md`.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Professional-vs-technical classification for 194J.
- 194A exemption-list applicability.
- 194H-vs-194D boundary for insurance-related commission.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Threshold-crossing detection (all three) | AUTOMATABLE | Given transaction-level data and current figures. |
| Senior-citizen status (194A) | AUTOMATABLE, given payee DOB | A direct lookup. |
| Professional-vs-technical classification (194J) | PROFESSIONAL JUDGMENT REQUIRED at the margins | Depends on the incomplete Section 44AA professions list. |

## MyCA Applicability Connection

### Applicability level

**Payment-level, with recently-revised thresholds requiring a currency check** — a clean example of a procedure whose primary value is confirming which year's figures apply, given how frequently secondary sources lag behind Finance Act changes.

### Genuine gaps discovered

1. **No structure tracks which threshold vintage (pre- or post-Finance-Act-2025) applies to a given transaction date** — relevant for any historical-period computation.
2. **No structure completes the Section 44AA professional-services list** needed for reliable 194J classification — a shared gap with `../../income_tax/books_of_account.md`.

## Sources

`../../01_raw_sources/tds_tcs/tds_interest_commission_professional_194a_h_j/SOURCES.md` (9 sources: 4 official/T1–T2, 5 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-15 (initial draft research date — not a verification pass).
- **Source publication/update date:** Finance Act 2025 changes, effective FY 2025-26.
