# ESIC Registration, Applicability & Employer/Employee Contribution Compliance

Built from `../../02_extracted_knowledge/payroll/esic_registration_applicability_contribution.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Transition Note

ESI is currently in a dual-framework state: the Code on Social Security, 2020 supplies the new 10-employee threshold and uniform wage definition, but the ESI Act 1948's own rules/regulations/schemes continue to apply until a transition period ending **20 November 2026**. Re-verify closer to or after that date.

## Procedure Metadata

- **Procedure ID:** PROC-ESIC-001 (converts existing `NOT STARTED` placeholder; resolves-but-does-not-fully-close its "10-vs-20 category split" note)
- **Procedure name:** ESIC Registration, Applicability & Employer/Employee Contribution Compliance
- **Compliance category:** ESIC
- **Authority:** Employees' State Insurance Corporation (ESIC), Ministry of Labour and Employment.

## WHAT / WHY

A mandatory health-insurance and social-security contribution scheme for lower/moderate-wage employees of covered establishments, funded jointly by employer (3.25%) and employee (0.75%) contributions on wages up to a statutory ceiling.

## WHEN (Trigger)

Establishment (non-seasonal factory) crosses **10 employees**.

## WHAT INFORMATION IS REQUIRED

Entity details; employee headcount and wage data (to test against the ₹21,000/₹25,000 ceiling); apprentice-status flags; bank details.

## WHAT DOCUMENTS ARE REQUIRED

PAN; incorporation/establishment certificate; GST certificate; address proof; employee list with salaries; cancelled cheque; DSC/Aadhaar OTP.

## HOW — Step-by-Step

1. Determine coverage (10-employee threshold, non-seasonal factory).
2. Register on esic.gov.in: sign-up, email verification, Employer Registration Form-1, document upload, submit (no government fee).
3. Receive the 17-digit Employer Code (7–15 working days).
4. Register each covered employee for their Insurance Number (IP number) — see companion monthly-filing procedure.
5. Classify employees against the wage ceiling and apprentice exclusion.
6. Compute and remit contributions (4% total: 3.25% employer + 0.75% employee).

## WHERE

ESIC portal (esic.gov.in).

## WHAT HAPPENS AFTER

Covered employees and eligible dependants become entitled to ESI medical/cash benefits; monthly contribution filing begins (see companion procedure).

## WHAT IF SOMETHING GOES WRONG

- **Late payment**: 12% p.a. simple interest, plus Section 85-B damages graded by delay (5%/10%/15%/25% depending on how many months overdue) — whether this slab structure survives under the SS Code's own successor provision is unconfirmed.
- **Continued default**: prosecution exposure under Section 85 (imprisonment and/or fine).
- **Non-registration past the threshold**: registration itself is overdue-compliant but the underlying coverage/contribution obligation is backdated to the trigger date.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Borderline coverage calls given the still-open state-specific transition-period question on the 10-vs-20 threshold.
- Whether an employee crossing the wage ceiling mid-year drops out of coverage (unresolved ambiguity).
- Any ESIC inspection/audit response.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Employee headcount (10-employee threshold) | AUTOMATABLE | Given payroll/HR headcount data. |
| Wage-ceiling test (₹21,000/₹25,000) | AUTOMATABLE | Given a wages field and a disability-status flag per employee. |
| Apprentice exclusion | AUTOMATABLE | Given an employment-category field. |
| 50% wage-definition rule | AUTOMATABLE (shared with EPF) | Same salary-component-breakdown field as `epf_registration_applicability_contribution.md`. |

## MyCA Applicability Connection

### Applicability level

**Establishment-level** for the 10-employee threshold; **per-employee** for the wage-ceiling and apprentice-exclusion tests.

### Genuine gaps discovered

1. **The state-specific 10-vs-20 transition-period question is not fully resolved** — MyCA should flag establishments in states with a historical 20-employee ESI extension as needing manual review until the transition period (ending 20 November 2026) concludes and its effect is confirmed.
2. **Confirmed**: the wage-ceiling test is period-based, not joining-only — MyCA needs to track the two ESI contribution periods (April–September, October–March) per employee, since a mid-period raise above ₹21,000 does NOT remove coverage until the period ends.
3. Cross-reference: the wage-definition/50% rule is a **shared field** with `epf_registration_applicability_contribution.md` — model once.
4. Cross-reference: apprentice-exclusion status is shared with EPF's own apprentice exclusion — model as one employment-category field, not two.

## Sources

`../../01_raw_sources/payroll/esic_registration_applicability_contribution/SOURCES.md` (3 official/T1–T2, 12 secondary T3–T5; 15 total).

## Verification Status

**PARTIALLY VERIFIED.** Core rate/threshold/wage-ceiling figures SUPPORTED; the 10-vs-20 transition-period question narrowed but not closed. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-13.
- **Source publication/update date:** SS Code Labour Codes operationalized 21 November 2025; ESIC implementing notifications 10–11 December 2025; ESI Act 1948 transition period to 20 November 2026.

## Expansion 2026-09-20 — Registration applicability vs individual coverage; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Distinction (kept explicit):** *Employer registration applicability* (10-employee trigger in the recorded framework; the 10-vs-20 state-specific category question remains open; transition period to 20 Nov 2026 must be re-checked — that date is upcoming as of Sept 2026) is separate from *individual coverage/contribution* (wage ceiling ₹21,000, ₹25,000 for persons with disability; apprentice exclusion; 3.25%/0.75%) and from filing mechanics (`ESIC-Monthly-Contribution-Filing.md`, PROC-ESIC-002). Figures were researched 2026-09-13/15 from secondary sources and not re-opened against official notifications in this pass (REQUIRES VERIFICATION).

### RULE-EXTRACTION CANDIDATES
**INPUTS:** establishment type (non-seasonal factory / other); headcount; state (for the 10-vs-20 question); employee monthly wages; disability flag; apprentice flag; date threshold crossed; ESIC employer code.
**CONDITIONS:** IF headcount ≥ 10 (framework recorded) → registration; the state-specific 10-vs-20 split is unresolved → escalate. IF wage > ₹21,000 (₹25,000 for disability) → not covered on the ceiling test (mid-year crossing behaviour unresolved). IF apprentice → excluded. IF registered → 17-digit Employer Code; IP numbers per employee. IF late payment → 12% p.a. simple interest and damages (5%/10%/15%/25% graded by months overdue) — survival under the SS Code unconfirmed.
**OUTPUTS:** ESIC registration required (Y/N/escalate); portal esic.gov.in; contribution 4% split 3.25/0.75; records (employee list, IP numbers, wages); escalation for threshold ambiguity.

### Business-profile gaps
| Missing input | Why | Depends | Entity/state-specific | Onboarding? |
|---|---|---|---|---|
| Establishment category (factory / shop / other) and seasonal flag | Threshold class | ESIC-001 | Possibly state-specific | Yes |
| Headcount and monthly wages per employee | Ceiling test | ESIC-001/002 | No | Payroll-level |
| Disability and apprentice status per employee | ₹25,000 ceiling, exclusion | ESIC | No | Payroll-level |
| ESIC employer code(s) and sub-codes | Tracking | ESIC | Branch/state-level | Yes |
