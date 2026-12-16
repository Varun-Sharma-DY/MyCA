# ESIC Monthly Contribution Filing, Payment & Employee Data Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/payroll/esic_monthly_contribution_filing/SOURCES.md`. Converts the existing `NOT STARTED` placeholder `PROC-ESIC-002`. Governing-law/transition context fully documented in `esic_registration_applicability_contribution.md` — cross-referenced, not repeated.

## Legal Basis

Employees' State Insurance Act, 1948 (transitionally current until 20 November 2026) and its General Regulations, 1950 (contribution/benefit periods) — layered under the Code on Social Security, 2020's uniform wage definition.

## Applicability

Every establishment registered under `PROC-ESIC-001`, for as long as it employs at least one ESI-covered employee.

## Trigger

The close of each calendar month, for an ESIC-registered establishment.

## Frequency

Monthly — **including a mandatory NIL declaration in any month with zero ESI-covered employees or zero contribution due**, a filing obligation independent of whether any amount is actually payable.

## Deadline

**15th of the following month**, for both filing and payment. **No grace period**: a payment made even one day late (the 16th) attracts interest from the 16th itself — confirmed explicitly, unlike some other Indian compliance regimes which build in administrative leniency.

## Prerequisites

Active 17-digit Employer Code (from `PROC-ESIC-001`); each covered employee must have a 10-digit Insurance Number (IP number) already allotted.

## Required Information

Per employee: IP number, name, date of joining/exit (for that month), wages, attendance/days worked (for contribution computation), bank/family/nominee details (for new registrations).

## Required Documents

Monthly contribution data as entered/reviewed on the ESIC portal; the generated challan as proof of payment.

## Calculations

4% total (3.25% employer + 0.75% employee) of ESI wages for the month, per employee, aggregated to the establishment-level challan — rate/base established in `esic_registration_applicability_contribution.md`, not recomputed here.

## Step-by-Step Procedure

1. For any new joiner: employer (not the employee) registers them on the ESIC portal with name, date of joining, wages, bank and family/nominee details; the system generates a 10-digit **IP number**. The employee/employer downloads the **e-Pehchan card**, to be affixed with a family photo and stamped at the ESI branch/dispensary on first use.
2. Log in to the ESIC employer portal; navigate to Monthly Contribution > File Monthly Contributions.
3. Review pre-populated employee wage data; update for the month's joiners/exits.
4. Verify and submit the monthly contribution filing.
5. Generate the challan and pay online — by the **15th of the following month**, with no grace period.
6. In a month with no covered employees or no contribution due, file a **NIL declaration** rather than skipping the filing.

## Exceptions

- NIL months still require a NIL filing.
- An employee whose wages cross the ₹21,000/₹25,000 ceiling mid-contribution-period remains covered (and contributions continue) for the rest of that period (cross-referenced from `esic_registration_applicability_contribution.md`).

## Corrections

Not independently confirmed in this pass — no formal ESI contribution correction/revision mechanism (analogous to a TDS correction statement) was found addressed by any source consulted. **Flagged as a genuine gap**, not assumed absent.

## Consequences

- **Late payment**: interest at 12% p.a. from the due date (16th if unpaid by the 15th, with no grace period), plus Section 85-B damages graded by delay length (5%/10%/15%/25%) — cross-referenced from `esic_registration_applicability_contribution.md`.
- **Non-filing**: presumably attracts similar consequences to non-payment, though this was not separately, explicitly detailed for the filing (as opposed to payment) obligation by the sources consulted.

## Reconciliation

Each Insured Person's contribution history is reflected against their IP number on the ESIC system; no separately named reconciliation statement (analogous to Form 26AS) was identified.

## Professional Escalation

Per `CLAUDE.md` §13:
- Contract-labour/principal-employer ESI liability allocation (procedural mechanism not independently confirmed — flagged for verification, by analogy to the confirmed EPF Forms X/XI/XII mechanism).
- Any ESIC inspection/audit.
- Disputed employee coverage status at a contribution-period boundary.

## Sources

`../../01_raw_sources/payroll/esic_monthly_contribution_filing/SOURCES.md` (2 official/T1–T2, 7 secondary T3–T5; 9 total).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. Two flagged gaps: correction/revision mechanism, and contract-labour ESI liability procedure.

## Open Questions

1. Whether a formal ESI contribution correction/revision mechanism exists.
2. The ESI-specific contract-labour/principal-employer liability procedure (form/mechanism), if one exists analogous to EPF's Forms X/XI/XII.
3. Whether NIL declarations use the same portal screen as a normal filing or a distinct mechanism.
4. Whether non-filing (as distinct from non-payment) carries separately documented consequences.
