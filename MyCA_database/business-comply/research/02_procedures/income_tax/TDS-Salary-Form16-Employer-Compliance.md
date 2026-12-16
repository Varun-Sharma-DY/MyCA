# Income Tax TDS on Salary, Form 16 & Employer Year-End Compliance

Built from `../../02_extracted_knowledge/tds_tcs/tds_salary_form16.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-005 (new)
- **Procedure name:** TDS on Salary, Form 16 & Employer Year-End Compliance
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The employer's obligation to estimate each employee's annual taxable salary, deduct TDS at the applicable slab-based average rate through the year, and complete year-end compliance (Form 12BA perquisite statement, Form 138 Q4 annexure, Form 130/Form-16-successor certificate) — a deeper, employer-operations-focused treatment of Section 392, distinct from `TDS-Deductor-Compliance.md`'s brief general mention.

## WHEN (Trigger)

Every employer, for every employee whose estimated annual salary income (after standard deduction and any old-regime exemptions/deductions) exceeds the basic exemption threshold — a continuous, month-by-month obligation recomputed on any material change (increment, regime opt-out declaration, investment-proof submission, job change).

## WHAT INFORMATION IS REQUIRED

Employee's regime choice (new-regime default, or written old-regime opt-out); Form 12BB investment/exemption declarations (old-regime only); perquisite details for Form 12BA; prior-employer salary/TDS details for mid-year joiners; any Section 89 arrears situation.

## WHAT DOCUMENTS ARE REQUIRED

Form 12BB (renamed **Form 124**, effective 1 April 2026 — from employee); Form 12BA (issued by employer, successor number unconfirmed); Form 130 (issued by employer, successor to Form 16); Form 10E (filed by employee at return time, for Section 89 relief); prior-employer Form 12B-equivalent for job-changers.

## HOW — Step-by-Step

1. Determine each employee's regime (new-regime default unless a written opt-out is on file).
2. Collect Form 12BB and supporting proofs for old-regime employees claiming exemptions/deductions.
3. Estimate annual taxable salary, including perquisite valuation.
4. Compute the average TDS rate and deduct monthly; recompute on any revision.
5. Handle Section 89 arrears cases at the employer level where feasible (final relief is claimed by the employee via Form 10E at return time).
6. Deposit TDS monthly (7th of the following month; 30 April for March — cross-referenced to `TDS-Deductor-Compliance.md`).
7. File Form 138 (24Q-successor) quarterly, including the Q4 annexure carrying full annual salary detail (cross-referenced to `TDS-Returns-Certificates.md`).
8. Issue Form 130 (Part A/Part B) and Form 12BA by **15 June** following the Tax Year-end.

## WHERE

Quarterly filing via the standard TDS-return mechanism (TRACES/e-filing, cross-referenced); certificate issuance directly to the employee.

## WHAT HAPPENS AFTER

The employee uses Form 130/Form 12BA to complete their own ITR (`ITR-1-2-3-4.md`); any Section 89 relief is claimed then, supported by Form 10E.

## WHAT IF SOMETHING GOES WRONG

- **Under-estimation of annual salary / under-deduction**: employer risks being an "assessee in default" — cross-referenced in full to `TDS-TCS-Interest-Penalties-Defaults.md`.
- **Late Form 130/12BA issuance**: ₹100/day/certificate penalty, scaling directly with headcount.
- **Mid-year job change mishandled**: risk of TDS under-deduction across the two employments combined, surfacing at the employee's own return-filing stage as a shortfall.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Complex perquisite valuation (ESOPs, high-value accommodation/car benefits).
- Multi-year Section 89 arrears computation.
- Multiple-employer mid-year reconciliation disputes.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Regime-default application and opt-out tracking | AUTOMATABLE | Given a stored declaration per employee. |
| Monthly average-rate TDS computation | AUTOMATABLE | Standard slab-rate arithmetic, given accurate annual-salary estimate. |
| Perquisite valuation | PROFESSIONAL JUDGMENT REQUIRED for complex benefits / AUTOMATABLE for simple, rule-based ones | Depends on benefit complexity. |
| Section 89 arrears relief computation | PROFESSIONAL JUDGMENT REQUIRED / PARTIALLY AUTOMATABLE | Multi-year computation, but mechanically well-defined once prior-year data is available. |
| Form 130/12BA deadline tracking | AUTOMATABLE | Pure calendar computation. |

## MyCA Applicability Connection

### Applicability level

**Taxpayer-level (per-employee), with a continuous monthly recomputation dependency and a regime-declaration state** — every employer/employee pair carries its own running estimate that must be revised through the year, a materially more dynamic applicability shape than most one-off-transaction TDS procedures.

### Genuine gaps discovered

1. **No structure tracks a per-employee regime-opt-out declaration as a persistent, dated fact** — needed to correctly apply the new-vs-old-regime default rule.
2. **No structure tracks perquisite data** for Form 12BA computation.
3. **No structure tracks prior-employer salary/TDS data for mid-year joiners** — a genuine cross-employer data dependency this project has not yet modeled.
4. **No structure tracks multi-year arrears data** for Section 89/Form 10E relief computation.
5. This procedure is the first in the TDS/TCS domain with a **genuinely continuous, revision-driven computation** (vs. a fixed-percentage-per-transaction model) — architecturally distinct from every other TDS category researched so far.

## Sources

`../../01_raw_sources/tds_tcs/tds_salary_form16/SOURCES.md` (24 sources: 9 official/T1–T2, 15 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (6 items).

## Last Verified

- **Last verified date:** 2026-09-06 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; current for AY 2026-27; Section 392(7)/192A mapping references the 1 April 2026 effective date.
