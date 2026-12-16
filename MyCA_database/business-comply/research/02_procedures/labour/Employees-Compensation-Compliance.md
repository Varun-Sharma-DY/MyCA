# Employee Compensation: Workplace Injury, Compensation & Employer Compliance

Built from `../../02_extracted_knowledge/labour/employees_compensation_compliance.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. ⚠️ Read `Labour-Codes-Transition-Status.md` (`PROC-LC-001`) first, and `ESIC-Benefits-Claims.md` (`PROC-ESIC-003`) — the ESI-overlap question is now resolved, see below.

## Procedure Metadata

- **Procedure ID:** PROC-EC-001
- **Procedure name:** Employee Compensation — Workplace Injury, Compensation & Employer Compliance
- **Compliance category:** Labour
- **Authority:** Commissioner for Employee's Compensation (state-appointed) / Code on Social Security successor authority.

## WHAT / WHY

Statutory compensation payable to an employee (or their dependants) for injury or death arising out of and in the course of employment, applicable **only to employees NOT covered by ESI at the time of injury** — ESI-covered employees are routed exclusively to ESI's own benefit framework.

## WHEN (Trigger)

Workplace injury or death of a non-ESI-covered employee.

## WHAT INFORMATION IS REQUIRED

Employee wages (capped at ₹15,000/month for calculation); age (relevant-factor multiplier); ESI-coverage status at time of injury; nature of injury.

## WHAT DOCUMENTS ARE REQUIRED

**Form EE** (employer's report of fatal accidents to the Commissioner, with affidavit) — confirmed 2026-09-15. Claim application to the Commissioner's office (claimant-side form number not independently confirmed).

## HOW — Step-by-Step

1. **Determine ESI-coverage status at the time of injury.** If ESI-covered: route exclusively to `ESIC-Benefits-Claims.md` (`PROC-ESIC-003`) — Section 53 of the ESI Act bars any Employee's Compensation Act claim.
2. If NOT ESI-covered: employee/dependants notify the employer immediately; obtain medical treatment and a doctor's report.
3. For fatal accidents: employer may file Form EE (memorandum with affidavit) with the Commissioner.
4. Submit a claim application to the Commissioner — who may condone a late claim for sufficient cause.
5. Cap the wage base at ₹15,000/month; apply 50% (fatality) or 60% (permanent total disablement) of wages × age-based relevant factor, or the fixed minimum, whichever is higher.
6. If payment is delayed beyond one month from the due date, 12% p.a. simple interest accrues on the arrears (Section 10).

## WHERE

Commissioner for Employee's Compensation (state-level).

## WHAT HAPPENS AFTER

Compensation is paid to the employee or their dependants.

## WHAT IF SOMETHING GOES WRONG

**⚠️ Resolved 2026-09-15 for the interest component**: Section 10 confirms 12% p.a. simple interest on arrears delayed beyond one month from the due date. A separate penalty figure (as distinct from interest) was not independently confirmed.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any workplace fatality/serious injury.
- The unresolved Motor Vehicles Act adjacent-claim question for ESI-insured employees (Supreme Court larger-bench reference) — a live, unsettled question distinct from the now-resolved EC Act boundary.
- Disputed compensation calculations.

## ⚠️ RESOLVED 2026-09-13 — ESI Coverage Overlap (Section 53 Absolute Bar)

**Section 53 of the ESI Act, 1948 creates an absolute bar**: an ESI-insured person (or dependants) cannot claim compensation under this Act — or any other law — for an employment injury sustained as an insured person. Supreme Court-upheld. **Routing rule for mixed workforces**: apply this Act only to the non-ESI-covered subset of employees; ESI-covered employees' injury claims go exclusively through ESI. **One adjacent question remains genuinely open**: the Supreme Court has referred to a larger bench whether an ESI-insured employee can additionally claim Motor Vehicles Act compensation for the same injury — unsettled, unlike the now-confirmed EC Act boundary.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| ESI-coverage-status routing | AUTOMATABLE | Given an ESI-coverage-status field per employee (shared with `PROC-ESIC-003`) — routes the claim to the correct procedure. |
| Compensation calculation (wage × percentage × age factor) | PARTIALLY AUTOMATABLE | Formula structure known; exact age-based multiplier table not yet catalogued. |

## MyCA Applicability Connection

### Applicability level

**Per-employee, event-triggered**, gated by ESI-coverage status (now a resolved routing rule, not an open question).

### Genuine gaps discovered

1. **The ESI-coverage overlap/boundary rule is now resolved** — a previously top-flagged gap; MyCA can confidently route a workplace-injury case between this procedure and `PROC-ESIC-003` based on ESI-coverage status alone.
2. **The age-based relevant-factor multiplier table is still not catalogued** — needed for precise compensation computation for the non-ESI-covered subset.
3. Cross-reference: this procedure and `PROC-ESIC-003` should share the same "ESI-coverage status" field — confirmed as a shared, not independently-queried, data point.
4. **New gap surfaced**: the Motor Vehicles Act adjacent-claim question (unsettled at Supreme Court level) — MyCA should flag this as a professional-escalation trigger for any workplace injury involving vehicle/road-accident elements, rather than assume ESI coverage forecloses all other claims.
5. **Claim/Commissioner/Form EE mechanics now resolved (2026-09-15)** — MyCA can model the full claim workflow (notify employer, medical treatment, Commissioner application, condonation discretion, Form EE for fatalities, 12% p.a. default interest).

## Sources

`../../01_raw_sources/labour/employees_compensation_compliance/SOURCES.md` (5 official/T1–T2, 15 secondary T3–T5; 20 total).

## Verification Status

**PARTIALLY VERIFIED.** No conflict logged. ESI-overlap boundary, claim/Commissioner procedure, Form EE, and Section 10 interest are now resolved; the Motor Vehicles Act adjacent question and a separate (non-interest) penalty figure remain genuinely open.

## Last Verified

- **Last verified date:** 2026-09-15.
- **Source publication/update date:** SS Code (Central) Rules notified 8 May 2026; wage threshold last revised 3 January 2020 (pre-Code amendment); Section 53 case law as currently reported.
