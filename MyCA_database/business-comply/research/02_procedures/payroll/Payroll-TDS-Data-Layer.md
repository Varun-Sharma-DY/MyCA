# Payroll TDS Integration: Salary Structure, Perquisites, Deductions & the Payroll-Input → TDS-Calculation Data Layer

Built from `../../02_extracted_knowledge/payroll/payroll_tds_data_layer.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. **This procedure deliberately does not repeat Section 192/Form 24Q/Form 16 mechanics** — see `../income_tax/TDS-Salary-Form16-Employer-Compliance.md` (`PROC-TDS-005`) and `../income_tax/Salary-TDS-Annual-Reconciliation.md` (`PROC-TDS-014`) for those.

## Procedure Metadata

- **Procedure ID:** PROC-PAYROLL-001 (repurposes the existing `NOT STARTED` placeholder, narrowed per explicit task instruction)
- **Procedure name:** Payroll TDS Integration — Salary Structure, Perquisites, Deductions & the Payroll-Input → TDS-Calculation Data Layer
- **Compliance category:** Payroll
- **Authority:** Not a standalone filing obligation — a data-layer procedure feeding `PROC-TDS-005`/`PROC-TDS-014` (Income Tax Department/CBDT authority applies to those, not to this layer itself).

## WHAT / WHY

The structured data MyCA must collect and maintain — from onboarding through every payroll cycle to exit — to correctly drive salary TDS computation, **distinct from** the tax-law mechanics of Section 192 itself (already fully covered elsewhere).

## WHEN (Trigger)

Every payroll cycle (monthly); plus event triggers: joining, annual investment declaration (Jan/Feb), exit.

## WHAT INFORMATION IS REQUIRED

See the full field inventory in the extracted-knowledge file. Headline categories: employee identity/PAN, residential status, joining date, previous employer (same FY), salary-component breakdown, perquisites, tax-regime selection, investment declarations (Form 124, successor to Form 12BB), cumulative salary/TDS, exit date.

## WHAT DOCUMENTS ARE REQUIRED

Form 124 (renamed from Form 12BB, effective 1 April 2026) with investment proofs; Form 12BA data inputs (perquisite valuation); prior-employer salary/TDS certificate for mid-year joiners (form/number unconfirmed — cross-referenced gap).

## HOW — Step-by-Step

1. At onboarding: capture identity/PAN, residential status, joining date, previous-employer details (if same FY), and initial tax-regime selection.
2. Each payroll cycle: compute salary components, apply the employee's current declarations, run the average-rate TDS computation (mechanics owned by `PROC-TDS-005`), update cumulative salary/TDS.
3. Annually (Jan/Feb): collect Form 124 (old-regime employees only) with investment proofs.
4. At exit: capture exit date, perform final-month TDS true-up, trigger Form 16 issuance (mechanics owned by `PROC-TDS-014`).
5. At year-end: validate Q4 Annexure II data quality **before** relying on it, since Form 16 Part B is auto-generated from it with no independent verification layer (per `PROC-TDS-014`'s own finding).

## WHERE

Internal payroll system data layer — not a government portal interaction in itself (the downstream filings are, per the cross-referenced procedures).

## WHAT HAPPENS AFTER

Correctly structured data flows into the quarterly Form 24Q return and annual Form 16 — both owned by `PROC-TDS-005`/`PROC-TDS-014`.

## WHAT IF SOMETHING GOES WRONG

- **Missing/stale previous-employer declaration**: risk of TDS under-deduction at the new employer due to unaggregated prior salary — a genuinely open, unresolved gap in this project's research (no current form/number confirmed).
- **Uncollected or unvalidated Form 124 proofs**: risk of an old-regime employee's exemptions being disallowed at year-end, creating a TDS shortfall discovered only in Q4.
- **Annexure II data errors**: propagate directly into Form 16 Part B with no independent check (per `PROC-TDS-014`).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Complex perquisite valuations (ESOPs, rent-free accommodation) — Rule 3 mechanics remain a project-wide open gap.
- Multiple-employer aggregation disputes.
- Non-resident-employee salary TDS edge cases.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Salary-component breakdown | AUTOMATABLE, canonical shared field | Also drives EPF/ESI wage-definition computation — model once. |
| Tax-regime selection tracking | AUTOMATABLE | Given a per-employee regime-declaration field with an opt-out audit trail. |
| Form 124 declaration + proof collection | AUTOMATABLE for collection; PROFESSIONAL JUDGMENT for validating claimed deductions | |
| Previous-employer salary aggregation | NOT CURRENTLY MODELABLE with confidence | Current form/number unconfirmed — flag for manual handling until resolved. |
| Perquisite valuation (Rule 3) | PROFESSIONAL JUDGMENT REQUIRED | Genuinely open research gap. |
| Cumulative salary/TDS tracking | AUTOMATABLE | Standard running-total pattern. |

## MyCA Applicability Connection

### Applicability level

**Per-employee, continuous** — this is the data spine underlying every salary-TDS computation, not a discrete filing event in itself.

### Genuine gaps discovered

1. **The salary-component breakdown should be built as ONE canonical object shared across EPF, ESI, and TDS** — the single most consequential architectural finding in this entire batch, since three separate compliance domains currently would otherwise each ask for a similar but not identical breakdown.
2. **Previous-employer salary/TDS aggregation has no confirmed current form/number** anywhere in this project's research (flagged independently in both `PROC-TDS-005` and `PROC-TDS-014`, and again here) — a priority target for a future research pass.
3. **Perquisite valuation (Rule 3) remains unresearched in depth** across the entire project despite being directly relevant to Form 12BA/payroll accuracy.
4. **Non-resident-employee salary TDS** is not distinctly researched anywhere — only the general non-resident-*payee* Section 195 framework exists (`PROC-TDS-006`), which may not directly transfer to an employee context.

## Sources

`../../01_raw_sources/payroll/payroll_tds_data_layer/SOURCES.md` (governing law cross-referenced from `PROC-TDS-003/005/014/019`; 1 new secondary finding this pass).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. Four open questions carried forward, none newly created by this file beyond the shared-field synthesis.

## Last Verified

- **Last verified date:** 2026-09-13.
- **Source publication/update date:** Form 12BB→124 renumbering effective 1 April 2026.
