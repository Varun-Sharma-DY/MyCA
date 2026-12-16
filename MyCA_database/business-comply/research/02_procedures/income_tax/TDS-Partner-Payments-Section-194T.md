# TDS on Partner Payments — Section 194T

Built from `../../02_extracted_knowledge/tds_tcs/tds_partner_payments_194t.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-023 (new)
- **Procedure name:** TDS on Partner Payments — Section 194T
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

10% TDS (20% without PAN) on salary, remuneration, commission, bonus, and interest paid or credited by a partnership firm or LLP to its partners, where the aggregate to a single partner exceeds ₹20,000 in the financial year — effective 1 April 2025, closing a gap flagged in a prior batch's `../ITR-5.md` expansion.

## WHEN (Trigger)

Any credit (including a book-entry provision) or payment of salary/remuneration/commission/bonus/interest by a firm/LLP to a partner, once that partner's aggregate for the year exceeds ₹20,000 — whichever of credit or payment occurs first.

## WHAT INFORMATION IS REQUIRED

Per-partner cumulative payment/credit tracking for the year (salary/remuneration/commission/bonus/interest categories); partner PAN status; the firm/LLP's own TAN.

## WHAT DOCUMENTS ARE REQUIRED

Partnership deed/LLP agreement (for remuneration/interest authorization, cross-referenced `../ITR-5.md`); books of account showing partner credit entries; partner PAN.

## HOW — Step-by-Step

1. Track cumulative salary/remuneration/commission/bonus/interest credited or paid to each partner separately across the financial year (capital withdrawals/drawings excluded — not subject to this TDS).
2. Once a partner's aggregate exceeds ₹20,000 for the year, deduct **10%** (20% if PAN not furnished) at the time of credit or payment, whichever is earlier.
3. Deposit the TDS via the standard mechanism (7th of the following month; 30 April for March) — cross-referenced in full to `../TDS-Deductor-Compliance.md`.
4. Report via Form 26Q (renamed Form 140 under the 2025 Act) — cross-referenced to `../TDS-Returns-Certificates.md`.
5. Issue a TDS certificate to the partner (Form 16A / successor).
6. Cross-check against Section 40(b)'s own deduction ceiling (`../ITR-5.md`) when computing the firm's own deductible remuneration/interest expense — note the unresolved question of whether TDS applies to the full paid amount or only the Section 40(b)-deductible portion.

## WHERE

Standard TAN-based TDS deposit/return mechanism (same portal/process as all other 194-series deductions).

## WHAT HAPPENS AFTER

TDS credit reflects in the partner's Form 26AS/AIS, usable against the partner's own tax liability on that income.

## WHAT IF SOMETHING GOES WRONG

Cross-referenced in full to `../TDS-TCS-Interest-Penalties-Defaults.md` — the general TDS-default interest/penalty framework; not independently re-derived here.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Whether TDS should be computed on the full paid/credited amount or only the Section 40(b)-deductible portion, where the two diverge.
- Corporate-partner applicability edge cases.
- Any dispute over "credit or payment, whichever is earlier" for book-entry-only provisions.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Per-partner cumulative payment/credit tracking against the ₹20,000 threshold | AUTOMATABLE | Deterministic given transaction-level payment/credit data, tracked separately by partner. |
| TDS computation (10%/20%) | AUTOMATABLE | Given PAN status and the threshold check above. |
| Capital-withdrawal/drawings exclusion | AUTOMATABLE, given transaction categorization | Requires correctly classifying each partner-ledger entry by type. |
| Section 40(b)-vs-full-amount TDS-base question | NOT CURRENTLY AUTOMATABLE | The underlying rule itself is unresolved (`REQUIRES VERIFICATION`) — cannot be automated with confidence until clarified. |

## MyCA Applicability Connection

### Applicability level

**Transaction-level, with a per-partner (not per-firm) cumulative threshold** — structurally similar to Section 194Q's per-seller cumulative-threshold pattern (`../TDS-Purchase-Goods-Section-194Q.md`), but on the payer's partner-payment side rather than a purchase side.

### Genuine gaps discovered

1. **No structure tracks cumulative partner payments per-partner across categories** (salary/remuneration/commission/bonus/interest combined) at the ₹20,000/year threshold granularity needed for this provision.
2. **No structure distinguishes capital withdrawals/drawings (excluded) from remuneration/interest (covered)** at the partner-ledger-entry level — a genuine categorization gap.
3. **This procedure is a direct dependency of `../Expense-Deductions-Disallowances.md` and `../ITR-5.md`**, both of which reference it — now closed with this dedicated procedure, resolving a gap explicitly flagged in a prior batch.

## Sources

`../../01_raw_sources/tds_tcs/tds_partner_payments_194t/SOURCES.md` (15 sources: 4 official/T1–T2, 11 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Rate/threshold/scope/timing well-corroborated across 11+ independent sources; no dedicated official primary-source page independently fetched. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16 (initial draft research date — not a verification pass).
- **Source publication/update date:** Effective 1 April 2025 (Finance (No. 2) Act, 2024); current for AY 2026-27.
