# ESIC Monthly Contribution Filing, Payment & Employee Data Compliance

Built from `../../02_extracted_knowledge/payroll/esic_monthly_contribution_filing.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ESIC-002 (converts existing `NOT STARTED` placeholder)
- **Procedure name:** ESIC Monthly Contribution Filing, Payment & Employee Data Compliance
- **Compliance category:** ESIC
- **Authority:** Employees' State Insurance Corporation (ESIC).

## WHAT / WHY

The recurring monthly cycle for an ESIC-registered establishment: register new joiners for their Insurance Number, file the monthly contribution data, and pay — with **no grace period** on the payment deadline.

## WHEN (Trigger)

The close of each calendar month, for an ESIC-registered establishment.

## WHAT INFORMATION IS REQUIRED

Per employee: IP number, wages, joining/exit data for the month, family/nominee details for new registrations.

## WHAT DOCUMENTS ARE REQUIRED

Monthly contribution data on the ESIC portal; the generated challan.

## HOW — Step-by-Step

1. Register any new joiner on the ESIC portal (employer-initiated only — the employee cannot self-register); system issues a 10-digit IP number and e-Pehchan card.
2. Log in, go to Monthly Contribution > File Monthly Contributions.
3. Review/update wage data for the month's joiners/exits.
4. Submit and generate the challan.
5. Pay online by the **15th of the following month** — no grace period; a payment on the 16th already attracts interest from the 16th.
6. File a NIL declaration in any month with no covered employees/contribution due.

## WHERE

ESIC employer portal (esic.gov.in).

## WHAT HAPPENS AFTER

Contributions are credited against each employee's IP number, sustaining their and eligible dependants' ESI benefit entitlement for the corresponding future benefit period.

## WHAT IF SOMETHING GOES WRONG

- **Late payment (even one day)**: 12% p.a. interest from the day after the deadline, plus Section 85-B damages graded by delay (5%–25%).
- **Skipping a NIL month's filing**: treated as a filing lapse even though no contribution was due — always file NIL rather than skip.
- **Contract-labour liability disputes**: procedural mechanism not independently confirmed in this pass — escalate for professional verification rather than assume an EPF-equivalent (Forms X/XI/XII) process applies identically.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Contract-labour/principal-employer ESI liability allocation.
- Any ESIC inspection/audit.
- Disputed coverage status at a contribution-period boundary.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| New-joiner IP registration | AUTOMATABLE (employer-initiated) | Given HR onboarding data; cannot be employee-self-service, unlike EPF's UAN self-generation. |
| Monthly wage/contribution computation | AUTOMATABLE | Given payroll wage data per employee. |
| NIL-month detection and filing | AUTOMATABLE | Given a zero-covered-employee or zero-contribution condition. |
| Payment-deadline tracking (no grace period) | AUTOMATABLE | Standard deadline-tracking pattern, but must NOT build in the grace-period buffer used for some other compliance types. |

## MyCA Applicability Connection

### Applicability level

**Establishment-level, recurring monthly**, with a per-employee IP-registration dependency.

### Genuine gaps discovered

1. **No structure confirms an ESI correction/revision mechanism** — MyCA should flag corrections as a manual/professional-escalation path until this is verified, rather than assume a self-service correction flow exists.
2. **Contract-labour ESI liability procedure unconfirmed** — treat as an open gap alongside the (better-documented) EPF equivalent.
3. **No grace period is a distinguishing rule from EPF and other filings** — MyCA's deadline-tracking logic must not apply a uniform buffer across all payroll-compliance types; ESI's 15th-deadline is strict from the 16th.
4. Cross-reference: IP-number status per employee is a shared onboarding field relevant to `employee_lifecycle_compliance_data.md` (Topic 10).

## Sources

`../../01_raw_sources/payroll/esic_monthly_contribution_filing/SOURCES.md` (2 official/T1–T2, 7 secondary T3–T5; 9 total).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-13.
- **Source publication/update date:** ESI General Regulations, 1950 (contribution/benefit periods, structurally unchanged); current portal process as described in 2026-dated secondary guides.
