# Employee Compensation: Workplace Injury, Compensation & Employer Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/labour/employees_compensation_compliance/SOURCES.md`. **New procedure, `PROC-EC-001`**. ⚠️ Read `Labour-Codes-Transition-Status.md` (`PROC-LC-001`) first. Cross-references `../payroll/esic_benefits_claims.md` (`PROC-ESIC-003`) for an important, unresolved coverage-boundary question.

## Legal Basis

Employee's Compensation Act, 1923 — subsumed into the **Code on Social Security, 2020**, operationalized via the Code on Social Security (Central) Rules, 2026 (notified 8 May 2026).

## Applicability

Employees suffering injury/death arising out of and in the course of employment. **Last substantively updated 3 January 2020**, raising the compensation-calculation wage threshold from ₹8,000 to ₹15,000/month.

## ⚠️ RESOLVED 2026-09-13: Overlap with ESI Coverage (Section 53 Absolute Bar)

**Section 53 of the ESI Act, 1948 creates an absolute bar**: an insured person (or their dependants) **cannot receive or recover compensation or damages under the Employee's Compensation Act, 1923 — or any other law — for an employment injury sustained as an insured person.** This is Supreme Court-upheld and settles the boundary this file's original research pass flagged as unresolved: **an employee covered by ESI at the time of injury is governed exclusively by the ESI Act's own disablement/dependent's-benefit framework (`../payroll/esic_benefits_claims.md`), not the EC Act, for that injury.** A related, broader principle at **Section 61 of the ESI Act** bars double-dipping across ESI and any other enactment's "similar" benefit generally, not just the EC Act specifically.

**Practical routing rule for a mixed workforce**: an establishment with some ESI-covered and some non-ESI-covered employees (e.g., those above the ESI wage ceiling) applies the **EC Act only to the non-ESI-covered subset** — ESI-covered employees' injury claims route exclusively through ESI.

**⚠️ One adjacent question remains genuinely open, not resolved by this finding**: the Supreme Court has referred to a **larger bench** the separate question of whether an ESI-insured employee can additionally claim **Motor Vehicles Act** compensation for the same injury (e.g., a road accident during work travel) — Section 53's bar is confirmed absolute for the EC Act specifically, but its reach into other adjacent compensation regimes (Motor Vehicles Act) is **not yet settled law**.

## Compensation Calculation

| Scenario | Calculation |
|---|---|
| Fatality | **50% of monthly wages** × a relevant (age-based) factor, **or a fixed minimum amount, whichever is higher** |
| Permanent total disablement | **60% of monthly wages** × the same relevant-factor structure |
| Wage threshold for calculation purposes | **₹15,000/month** (raised from ₹8,000 in a 2020 amendment; whether further revised under the SS Code itself not independently re-confirmed) |

The exact "relevant factor" (age-based multiplier) table was not independently, fully extracted in this pass — only the headline percentages are confirmed.

## ⚠️ Second Expansion 2026-09-15 — Claims, Commissioner Procedure, Forms & Employer Reporting

### Commissioner's Role

Appointed by the state or central government. **The Commissioner may entertain a claim even if not filed within the ordinarily-applicable time limit, if satisfied the delay was due to sufficient cause** — an important condonation discretion.

### Claim Procedure

1. Employee (or dependants) notifies the employer immediately after the accident.
2. Obtains medical treatment and records the doctor's report.
3. Submits a claim application to the relevant Commissioner's office.

### Employer Reporting — Form EE (Fatal Accidents)

Any employer who has received information of a **fatal accident** may, at any time, present the Commissioner a memorandum — supported by an affidavit made by the employer or a subordinate with knowledge of the facts — embodying the results of any investigation into the accident's circumstances/cause.

### Section 10 — Default Interest (confirmed)

Where an employer defaults on paying compensation within **one month** from the date it fell due, the Commissioner directs the employer to pay, in addition to the arrears, **simple interest at 12% per annum** — the same 12% figure already documented elsewhere in this project's labour procedures (e.g., gratuity), now confirmed specifically for Employee's Compensation Act defaults.

## Trigger

Workplace injury or death arising out of and in the course of employment.

## Frequency

Event-driven, per occurrence.

## Deadline

Not independently, specifically researched (historical notice/claim-filing timelines under the 1923 Act not re-confirmed against current law).

## Prerequisites

Employee wage data; injury/death documentation; ESI-coverage status (to resolve the overlap question above, once clarified).

## Required Information

Employee monthly wages (capped at ₹15,000 for calculation purposes); age (for the relevant-factor multiplier); nature of injury/disablement; ESI-coverage status.

## Required Documents

**Form EE** (employer's report of fatal accidents, to the Commissioner, with supporting affidavit) — confirmed 2026-09-15. Claim application to the Commissioner's office (specific claimant-side form number not independently confirmed).

## Calculations

See table above.

## Step-by-Step Procedure

1. Determine whether the injured/deceased employee was ESI-covered at the time of injury. **If ESI-covered, route exclusively to the ESI Act's disablement/dependants'-benefit framework (`../payroll/esic_benefits_claims.md`) — Section 53 bars any EC Act claim.**
2. If NOT ESI-covered: employee/dependants notify the employer immediately; obtain medical treatment and a doctor's report.
3. For fatal accidents: employer may present the Commissioner a Form EE memorandum (with affidavit) on the accident's circumstances/cause.
4. Submit a claim application to the Commissioner's office — the Commissioner may condone a late claim for sufficient cause.
5. Determine the wage base (capped at ₹15,000/month); apply the fatality (50%) or permanent-total-disablement (60%) formula with the applicable age-based relevant factor, or the fixed minimum, whichever is higher.
6. If payment is delayed beyond one month from the due date, 12% p.a. simple interest accrues on the arrears (Section 10).

## Exceptions

Not independently researched beyond the ESI-overlap question.

## Corrections

Not independently researched.

## Consequences

**⚠️ RESOLVED 2026-09-15 for the interest component**: Section 10 confirms 12% p.a. simple interest on arrears where payment is delayed beyond one month from the due date. A separate PENALTY (as distinct from interest) figure was not independently, specifically researched in this pass.

## Reconciliation

Not applicable.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any workplace fatality or serious injury — compensation computation and potential litigation exposure.
- The unresolved Motor Vehicles Act adjacent-claim question for ESI-insured employees (Supreme Court larger-bench reference).
- Disputed compensation-amount calculations.

## Sources

`../../01_raw_sources/labour/employees_compensation_compliance/SOURCES.md` (5 official/T1–T2, 15 secondary T3–T5; 20 total).

## Verification Status

**PARTIALLY VERIFIED.** Headline calculation percentages, the ₹15,000 threshold, the ESI-overlap boundary (Section 53 absolute bar), the Commissioner's condonation discretion, Form EE, and the Section 10 12%-p.a.-interest default rule are now corroborated (SUPPORTED), including via an official India Code bare-Act citation. No conflict logged.

## Open Questions

1. The Motor Vehicles Act adjacent-claim question for ESI-insured employees — genuinely unsettled law (Supreme Court larger-bench reference), distinct from the now-resolved EC Act boundary.
2. The current age-based "relevant factor" multiplier table.
3. Whether the ₹15,000 wage threshold has been further revised under the SS Code itself.
4. A separate PENALTY figure (as distinct from the now-confirmed 12% p.a. interest) for non-payment under current law.
5. The specific claimant-side claim-application form number (Form EE is confirmed for employer fatal-accident reporting; the employee/dependant's own claim form was not independently confirmed).
6. State-sphere applicability timing (inherited from `PROC-LC-001`).
