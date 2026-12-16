# Income Tax TDS on Dividend (Section 194)

Built from `../../02_extracted_knowledge/tds_tcs/tds_dividend_194.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-010 (new)
- **Procedure name:** TDS on Dividend (Section 194)
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The obligation of an Indian company to deduct TDS at 10% on dividend paid to a resident, where the aggregate dividend paid to that recipient in the financial year exceeds ₹10,000 (raised from ₹5,000 by Budget 2025).

## WHEN (Trigger)

Payment/credit of dividend by an Indian company to a resident shareholder, where the aggregate for the financial year exceeds ₹10,000.

## WHAT INFORMATION IS REQUIRED

Shareholder residency status; aggregate dividend paid to the shareholder in the financial year; PAN status.

## WHAT DOCUMENTS ARE REQUIRED

Dividend payment records; TDS certificate (Form 131/16A-successor, cross-referenced to `TDS-Returns-Certificates.md`).

## HOW — Step-by-Step

1. Confirm the recipient is a resident (non-resident dividend TDS falls under Section 195/393(2), `TDS-Non-Resident-Section-195.md`).
2. Track cumulative dividend paid to the recipient across the financial year.
3. Deduct 10% TDS once the ₹10,000 threshold is crossed (subject to the Section 397(2)/206AA no-PAN 20% floor if PAN is missing).
4. Deposit and report via the standard Section 393 mechanism (`TDS-Deductor-Compliance.md`, `TDS-Returns-Certificates.md`).

## WHERE

Standard TAN-based TDS deposit/return mechanism.

## WHAT HAPPENS AFTER

TDS credit reflects in the shareholder's Form 26AS/AIS, usable against their own tax liability.

## WHAT IF SOMETHING GOES WRONG

Cross-referenced in full to `TDS-TCS-Interest-Penalties-Defaults.md` for the general interest/penalty/default consequences of non-deduction or late deposit/filing.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Deemed-dividend classification disputes (Section 2(22)).
- Cross-border dividend payments (route to `TDS-Non-Resident-Section-195.md` instead).

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Cumulative dividend-threshold tracking per recipient | AUTOMATABLE | Given dividend-payment transaction data. |
| Residency-status check | AUTOMATABLE | Given shareholder KYC data. |
| Deemed-dividend classification | PROFESSIONAL JUDGMENT REQUIRED | Requires case-specific legal analysis. |

## MyCA Applicability Connection

### Applicability level

**Payment-level, with a per-recipient cumulative-threshold-tracking requirement** — structurally similar to several other TDS categories already documented (e.g., 194M's aggregate threshold in `TDS-Special-High-Value-Transactions.md`).

### Genuine gaps discovered

1. **No structure tracks cumulative dividend paid per shareholder across a financial year** — needed for the ₹10,000 threshold test.
2. **No structure distinguishes Section 194 (dividend) from Section 193 (interest on securities) and Section 194A (other interest)** as separate rule-engine categories — a genuine risk of conflating these three commonly-confused "investment income" provisions into a single incorrect bucket.

## Sources

`../../01_raw_sources/tds_tcs/tds_dividend_194/SOURCES.md` (8 sources: 4 official/T1–T2, 4 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** ₹10,000 threshold effective FY 2025-26 (Budget 2025); Section 393 consolidation effective 1 April 2026.
