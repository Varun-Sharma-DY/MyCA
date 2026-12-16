# Income Tax TDS on Interest on Securities (Section 193)

Built from `../../02_extracted_knowledge/tds_tcs/tds_interest_securities_193.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-011 (new)
- **Procedure name:** TDS on Interest on Securities (Section 193)
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The obligation to deduct TDS at 10% on interest paid on securities (debentures, bonds, government securities) to a resident, where the financial-year aggregate exceeds ₹10,000 (introduced Budget 2025) — distinct from Section 194A's general (non-securities) interest TDS already documented in `TDS-Deductor-Compliance.md`.

## WHEN (Trigger)

Payment or credit of interest on a security to a resident, at the earlier of the two events, where the financial-year aggregate exceeds ₹10,000.

## WHAT INFORMATION IS REQUIRED

Instrument classification (security vs. non-security debt instrument); recipient residency and PAN status; cumulative interest paid in the financial year.

## WHAT DOCUMENTS ARE REQUIRED

Security/debenture/bond issuance records; TDS certificate (cross-referenced to `TDS-Returns-Certificates.md`).

## HOW — Step-by-Step

1. Classify the instrument as a "security" for Section 193 purposes (as opposed to Section 194A's general interest scope).
2. Track cumulative interest paid to the recipient across the financial year.
3. Deduct 10% once the ₹10,000 threshold is crossed (20% if no valid PAN).
4. Deposit and report via the standard Section 393 mechanism.

## WHERE

Standard TAN-based TDS deposit/return mechanism.

## WHAT HAPPENS AFTER

TDS credit reflects in the recipient's Form 26AS/AIS.

## WHAT IF SOMETHING GOES WRONG

Cross-referenced in full to `TDS-TCS-Interest-Penalties-Defaults.md`.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Classifying a specific instrument as a "security" (Section 193) versus a general deposit/loan (Section 194A).
- Any Section 393(4)/Sl. No. 6 sub-provision application.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Instrument classification (security vs. non-security) | PROFESSIONAL JUDGMENT REQUIRED at the margins | Clear for standard bonds/debentures; ambiguous for hybrid instruments. |
| Cumulative interest-threshold tracking | AUTOMATABLE | Given interest-payment transaction data. |

## MyCA Applicability Connection

### Applicability level

**Payment-level, gated by instrument-type classification** — the correct rule (193 vs. 194A) cannot be determined from the payment amount alone; it depends on what was issued.

### Genuine gaps discovered

1. **No structure classifies debt instruments as "securities" vs. general deposits/loans** — the foundational fact this procedure's applicability depends on, and the same gap that separates it from `TDS-Deductor-Compliance.md`'s Section 194A category.
2. **No structure tracks cumulative interest-on-securities paid per recipient.**

## Sources

`../../01_raw_sources/tds_tcs/tds_interest_securities_193/SOURCES.md` (12 sources: 5 official/T1–T2, 7 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** ₹10,000 threshold effective FY 2025-26; Section 393(1) Sl. 5(i) consolidation effective 1 April 2026.
