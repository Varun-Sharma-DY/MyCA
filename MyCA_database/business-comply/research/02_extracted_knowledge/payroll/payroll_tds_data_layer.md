# Payroll TDS Integration: Salary Structure, Perquisites, Deductions & the Payroll-Input → TDS-Calculation Data Layer — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/payroll/payroll_tds_data_layer/SOURCES.md`. **Repurposes** the existing `NOT STARTED` placeholder `PROC-PAYROLL-001` ("Monthly Payroll Processing & Salary TDS Computation"), narrowed per the task's explicit instruction to the **payroll-input → TDS-calculation data layer** specifically — not a re-derivation of Section 192/Form 24Q/Form 16 mechanics, which remain fully owned by `PROC-TDS-003`, `PROC-TDS-005`, `PROC-TDS-014`, and `PROC-TDS-019`.

## Legal Basis

Cross-referenced in full from the four procedures named above — not re-derived here.

## Purpose of This File

Every other TDS-on-salary procedure in this project answers "what is the legal obligation and how is it filed." This file answers a different question: **what structured data must MyCA collect, from whom, and when, to correctly drive the monthly payroll → TDS computation** — the layer that sits *before* Section 192 mechanics even begin. This is the layer most directly relevant to MyCA's own product design, since it determines the input-collection UX and data model, not the tax law itself.

## The Five Distinct Stages (do not conflate)

Per the task's explicit instruction, these five stages must be kept analytically distinct even though they share data:

1. **Payroll computation** — gross salary, allowances, perquisites computed for the month, independent of tax.
2. **Employer TDS deduction** — applying Section 192's average-rate method to the computed salary, informed by the employee's declarations.
3. **Quarterly TDS return** — Form 24Q filing (owned by `PROC-TDS-005`/`PROC-TDS-014`).
4. **Annual Form 16** — Parts A and B (owned by `PROC-TDS-014`).
5. **Employee ITR** — the employee's own downstream filing, using Form 16/Form 26AS/AIS data (outside MyCA's employer-side scope, but the data trail must remain traceable back to it).

## The Payroll-Input Data Layer — Field Inventory

| Field | Needed for | Source | Notes |
|---|---|---|---|
| Employee identity/PAN | TDS deduction (rate/206AA exposure), Form 24Q, Form 16 | Onboarding | Cross-reference `PROC-TDS-019` for PAN-inoperative-status consequences. |
| Residential status | Determines whether Section 192 (resident-employee salary TDS) or Section 195 (non-resident) framework applies | Onboarding/HR | Cross-reference `PROC-TDS-006` for non-resident payments generally — an employee could in principle be a non-resident for tax purposes even on an Indian payroll; this project has not separately researched non-resident-employee salary TDS as distinct from Section 195's general non-resident-payee framework, a gap. |
| Joining date | Multiple-employer aggregation eligibility, EPF/ESI onboarding triggers, PT slab timing | Onboarding | Shared with EPF/ESI onboarding (`epf_registration_applicability_contribution.md`, `esic_registration_applicability_contribution.md`). |
| Previous employer (same FY) | Multiple-employer salary/TDS aggregation under Section 192(2) | Employee declaration at joining | `PROC-TDS-005` flagged this mechanic as identified-but-not-deeply-researched; `PROC-TDS-014` separately flagged the historical Form 12B-equivalent declaration form/number as unconfirmed. This file does not resolve either gap — flagged as a **shared, still-open cross-procedure gap**. |
| Salary components (basic/DA/HRA/allowances) | Payroll computation; also the EPF/ESI "50% wage rule" base (shared field, see `epf_registration_applicability_contribution.md`) | Payroll structuring | **This is the single most important shared field in this entire payroll/labour research arc** — the same basic/DA-vs-allowances breakdown drives EPF contribution base, ESI contribution base, and old-regime HRA exemption computation simultaneously. MyCA should model this once as a canonical salary-structure object, not duplicate it per compliance domain. |
| Perquisites/employer-provided benefits | Form 12BA computation (rent-free accommodation, company car, ESOPs, etc., under Income-tax Rules 1962 Rule 3) | Payroll/HR | `PROC-TDS-005` flagged perquisite valuation (Rule 3) as identified-but-not-deeply-researched — a genuine, still-open gap this file does not resolve. |
| Tax regime selection | Determines which exemptions/deductions are even eligible | Employee declaration, new-regime default with written opt-out | Cross-reference `PROC-TDS-005`. |
| Investment/declaration data (Form 12BB/**Form 124**) | Old-regime exemption/deduction computation | Employee declaration, typically Jan/Feb with proof | **New finding this pass**: Form 12BB is renamed **Form 124** effective 1 April 2026 — see Sources. Only relevant for old-regime employees. |
| Proof-of-investment documents | Substantiates the Form 124 declaration before year-end | Employee submission | Not independently, separately researched as a document-retention requirement in this pass. |
| Cumulative salary/TDS (year-to-date) | Average-rate recomputation each month (Section 192's continuous-revision method) | Payroll system, running total | Cross-reference `PROC-TDS-005`'s "genuinely continuous, revision-driven computation" finding. |
| Previous-employer income/TDS (mid-year joiner) | Aggregation for accurate average-rate computation | Employee declaration | Same open gap as "Previous employer" above. |
| Employee exit date | Final-month TDS true-up; triggers Form 16 issuance timing; also triggers EPF/ESI exit workflows (see `employee_lifecycle_compliance_data.md`) | HR/payroll | Shared field across TDS, EPF, ESI. |
| Form 16 reconciliation | Confirms Part B (employer-computed) matches Part A (TRACES-generated) | Year-end | Cross-reference `PROC-TDS-014`'s finding that Part B is auto-generated from Q4 Annexure II **with no independent verification layer** — a single point of failure MyCA should specifically guard against by validating Annexure II data quality before Q4 filing, not merely trusting the generated Form 16. |

## Cross-Domain Shared-Field Observations (original synthesis, not independently sourced)

1. **Salary-component breakdown (basic/DA vs. allowances)** is needed by EPF (wage-definition/50% rule), ESI (same rule), Professional Tax (Maharashtra's slabs, though PT slabs there use gross wage, not basic — a **distinction, not a duplication**, worth flagging), and old-regime TDS exemption computation (HRA). MyCA should model this as one canonical object with domain-specific derived views, not four separate collection flows.
2. **Joining/exit dates** are needed by EPF (UAN/coverage), ESI (IP registration/coverage), PT (slab timing in some states), and TDS (aggregation/Form 16 timing) — another canonical shared field.
3. **PAN status** (including the inoperative-PAN consequences already documented in `PROC-TDS-019`) affects TDS rate (206AA), and by extension interacts with the EPF/ESI onboarding flow only indirectly (neither EPF nor ESI registration itself requires PAN in the way TDS does) — flagged as a **non-shared** field despite superficial similarity, to avoid over-generalizing.

## Trigger

Every payroll cycle (monthly), plus specific declaration events (joining, annual investment declaration, exit).

## Frequency

Monthly (payroll computation and TDS deduction), annual (investment declaration/proof, Form 16), event-driven (joining/exit).

## Deadline

Governed entirely by the cross-referenced procedures (`PROC-TDS-005`/`PROC-TDS-014`) — not independently re-derived here.

## Professional Escalation

Per `CLAUDE.md` §13:
- Complex perquisite valuations (ESOPs, rent-free accommodation) — Rule 3 mechanics remain an open research gap across this project.
- Multiple-employer aggregation disputes.
- Non-resident-employee salary TDS edge cases (a gap this file surfaces but does not resolve).

## Sources

`../../01_raw_sources/payroll/payroll_tds_data_layer/SOURCES.md` (0 official/T1–T2 new in this pass — governing law fully cross-referenced from 4 existing procedures; 1 new secondary source; the Form 124 finding is also reflected as an expansion in `../tds_tcs/tds_salary_form16.md`).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** This file is primarily a data-layer synthesis of already-researched material plus one new, well-corroborated finding (Form 12BB→124). No conflict logged.

## Open Questions

1. Non-resident-employee salary TDS treatment as distinct from the general Section 195 non-resident-payee framework — not separately researched anywhere in this project.
2. Perquisite valuation (Rule 3) mechanics — flagged as open in `PROC-TDS-005`, still open here.
3. The historical Form 12B-equivalent (previous-employer salary declaration for mid-year joiners) current form/number — flagged as open in `PROC-TDS-014`, still open here.
4. Form 12BA's own current-Act successor form number (Form 12BB's is now confirmed as Form 124; 12BA's is not).
