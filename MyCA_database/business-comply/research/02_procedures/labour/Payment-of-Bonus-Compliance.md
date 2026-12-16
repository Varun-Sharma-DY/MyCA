# Bonus: Payment of Bonus Act/Code, Eligibility, Calculation & Returns

Built from `../../02_extracted_knowledge/labour/payment_of_bonus_compliance.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. ⚠️ Read `Labour-Codes-Transition-Status.md` (`PROC-LC-001`) first.

## Procedure Metadata

- **Procedure ID:** PROC-BON-001 (**new**)
- **Procedure name:** Bonus — Payment of Bonus Act/Code, Eligibility, Calculation & Returns
- **Compliance category:** Labour
- **Authority:** State Labour Department / Inspector under the Payment of Bonus Act/Code on Wages.

## WHAT / WHY

An annual statutory bonus payable to eligible lower/moderate-wage employees, guaranteed at a minimum 8.33% of annual wages even absent employer profit, up to 20% where allocable surplus permits.

## WHEN (Trigger)

Annually, at financial year-end.

## WHAT INFORMATION IS REQUIRED

Employee monthly wages (eligibility test ≤₹21,000); days worked in the FY (≥30-day test); calculation-ceiling wage base (₹7,000 or minimum wage, whichever higher); employer's allocable surplus.

## WHAT DOCUMENTS ARE REQUIRED

Annual bonus return (historically Form D; successor unconfirmed).

## HOW — Step-by-Step

1. Test eligibility (≤₹21,000/month, ≥30 days worked).
2. Compute the calculation-ceiling wage base.
3. Compute allocable surplus.
4. Apply 8.33% minimum (guaranteed) up to 20% maximum (surplus-dependent).
5. Pay within the statutory deadline (unconfirmed under current law).
6. File the annual return.

## WHERE

Employer-administered; State Labour Department oversight.

## WHAT HAPPENS AFTER

Employees receive the statutory bonus; the return is filed with the labour authority.

## WHAT IF SOMETHING GOES WRONG

Penalty structure for non-payment not independently confirmed — flag rather than assume a figure.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Allocable-surplus computation, especially near threshold boundaries.
- Determining the correct percentage within the 8.33%–20% range.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Eligibility test (wage + days-worked) | AUTOMATABLE | Given monthly wage and attendance data. |
| Calculation-ceiling wage base | AUTOMATABLE | Requires the applicable state minimum wage as an input — cross-reference `Minimum-Wages-Compliance.md`'s unresolved rate-table gap. |
| Allocable-surplus computation | PROFESSIONAL JUDGMENT REQUIRED | Financial/accounting determination, not a simple payroll field. |

## MyCA Applicability Connection

### Applicability level

**Per-employee, annual**, with an employer-level financial computation (allocable surplus) as a gating input.

### Genuine gaps discovered

1. **The calculation-ceiling wage base depends on the applicable minimum wage**, which this project has not yet catalogued per state (see `Minimum-Wages-Compliance.md`) — a direct cross-procedure dependency that cannot be resolved until that gap is filled.
2. **Payment deadline and return form/number are unconfirmed** under current law — flag as open rather than assume 1965-Act figures persist unchanged.
3. **Allocable-surplus computation is inherently a professional/accounting judgment call**, not something MyCA can fully automate — should be modeled as a required input, not derived.

## Sources

`../../01_raw_sources/labour/payment_of_bonus_compliance/SOURCES.md` (2 official/T1–T2, 4 secondary T3–T5; 6 total).

## Verification Status

**PARTIALLY VERIFIED.** No conflict formally logged (one flagged-but-assessed-as-likely-stale secondary claim documented in the extracted-knowledge file, not adopted).

## Last Verified

- **Last verified date:** 2026-09-13.
- **Source publication/update date:** Code on Wages operationalized 21 November 2025 (central sphere); state-sphere timing per `PROC-LC-001`.
