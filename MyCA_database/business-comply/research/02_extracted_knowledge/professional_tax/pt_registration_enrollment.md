# Professional Tax Registration & Enrollment (PTRC/PTEC-equivalent, State-Dependent) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/professional_tax/pt_registration_enrollment/SOURCES.md`. Converts the existing `NOT STARTED` placeholder `PROC-PT-001`. Companion procedure: `pt_deduction_returns_payment.md` (`PROC-PT-002`) — this file is deliberately scoped to **employer/self registration**, not periodic deduction/return/payment, per the task's explicit instruction to keep these distinct.

## ⚠️ State-Dependency Warning

Professional Tax is a **state subject**, capped at ₹2,500/person/year by Article 276 of the Constitution. **There is no single national PT law, rate, form, or portal.** This file researches **5 representative states** (Maharashtra, Karnataka, West Bengal, Gujarat, Tamil Nadu) — chosen for population/business density and to illustrate structural variation — and is explicitly not exhaustive. Any MyCA implementation must treat "which state" as a first-class routing field before any other PT logic applies.

## Legal Basis

State-specific Professional Tax Acts (e.g., Maharashtra State Tax on Professions, Trades, Callings and Employment Act; Karnataka Tax on Professions, Trades, Callings and Employments Act; West Bengal State Tax on Professions, Trades, Callings and Employments Act), all operating within the Article 276 constitutional ceiling. Tamil Nadu is structurally different: PT there is levied by **local bodies** (municipal corporations/panchayats) under the Tamil Nadu Municipal Laws (Second Amendment) Act, 1998 — not a single state-level Act/portal.

## Two Distinct Registration Types (do not conflate)

1. **Self/enrollment registration** — for a business, professional, or self-employed person's *own* PT liability (Maharashtra: PTEC; West Bengal: Certificate of Enrolment; other states use varying terminology).
2. **Employer/deductor registration** — for an employer that must deduct PT from *employee* salaries and remit it (Maharashtra: PTRC; West Bengal: Certificate of Registration). This is the registration relevant to payroll compliance and is the primary focus for MyCA's employer-facing use case.

Both may be required simultaneously for a business that is itself a taxable "person" (PTEC/enrolment) AND employs staff (PTRC/registration) — e.g., a sole-proprietor consultancy with employees needs both registrations in Maharashtra.

## Applicability (by researched state)

| State | Employer registration name | Self/enrollment name | Notes |
|---|---|---|---|
| Maharashtra | PTRC (Professional Tax Registration Certificate) | PTEC (Professional Tax Enrolment Certificate) | Registering authority: Maharashtra GRAS portal / Sales Tax Dept. |
| Karnataka | PTRC-equivalent, via Commercial Taxes Dept. portal | Separate enrollment for self-employed | Register within 30 days of becoming liable to deduct. |
| West Bengal | Certificate of Registration | Certificate of Enrolment | Both via wbprofessiontax.gov.in. |
| Gujarat | State-specific registration (mechanics not independently detailed in this pass) | Same | Confirmed abolition of the old 4-band schedule; salaries ≤₹12,000/month attract no PT. |
| Tamil Nadu | Registration with the relevant **local body** (municipal corporation/panchayat), not a state department | Same local-body model | Structurally distinct — no state-wide PT authority. |

## Trigger

Becoming an employer with employees whose wages exceed the applicable state's PT exemption threshold (for employer/deductor registration); commencing business/profession/trade in a PT-levying state (for self/enrollment registration).

## Frequency

One-off registration event (renewal requirements, where they exist, are documented in the companion return/payment procedure since they're tied to the periodic filing cycle in most researched states).

## Deadline

- Karnataka: within 30 days of becoming liable.
- Other researched states: registration timelines not independently confirmed to the same level of detail — **REQUIRES VERIFICATION** on a per-state basis before treating any single figure as universal.

## Prerequisites

Business PAN/registration proof; address proof; employee headcount data (for employer registration); bank details.

## Required Information

State of operation (first-class routing field); entity type; employee wage data (to determine which slab bands apply once enrolled); local-body jurisdiction (Tamil Nadu only).

## Required Documents

State-specific — generally PAN, incorporation/registration proof, address proof, and (for employer registration) an employee list with wages.

## Calculations

Not applicable at the registration stage (rates/slabs are documented in the companion deduction/return/payment procedure).

## Step-by-Step Procedure

1. Determine the applicable state(s) of operation — PT is assessed per-state for a multi-state employer, not centrally.
2. Determine whether the business itself owes PT as a taxable person (self/enrollment registration) and/or must deduct PT from employees (employer/deductor registration) — these are separate registrations in most researched states.
3. Register via the relevant state portal (Maharashtra GRAS; Karnataka Commercial Taxes Dept.; West Bengal wbprofessiontax.gov.in) or, in Tamil Nadu, with the relevant local municipal body.
4. Await certificate issuance (PTRC/PTEC or state-equivalent).

## Exceptions

- States that do not levy PT at all: no registration obligation there (this project's research did not independently catalogue the full non-PT-state list — flagged as a gap).
- Employees below the state's exemption threshold: no deduction obligation for them (see companion procedure), but this does not remove the employer's own PTRC/registration obligation if it has any liable employees.

## Corrections

Not independently researched in this pass.

## Consequences

Not independently researched for the registration stage specifically (see companion procedure for deduction/return/payment-stage penalties, which are better documented).

## Reconciliation

Not applicable at the registration stage.

## Professional Escalation

Per `CLAUDE.md` §13:
- Multi-state employers needing to determine PT obligations across several state regimes simultaneously.
- Tamil Nadu's local-body-based model, where the correct registering authority depends on the specific municipal jurisdiction.
- Determining whether both self/enrollment AND employer/deductor registration are required for a given business structure.

## Sources

`../../01_raw_sources/professional_tax/pt_registration_enrollment/SOURCES.md` (3 official/T1–T2, 8 secondary T3–T5; 11 total).

## Verification Status

**PARTIALLY VERIFIED.** Core state-list and registration-type distinctions are SUPPORTED across 5 researched states; this is explicitly a partial (5-of-many-states) research pass, not a complete state-by-state catalogue. No conflict logged.

## Open Questions

1. The full list of PT-levying states/UTs beyond the 5 researched here (general knowledge suggests Andhra Pradesh, Telangana, Madhya Pradesh, Kerala, Odisha, Assam, Bihar, Meghalaya, Sikkim, Tripura, Puducherry also levy PT — not independently re-verified in this pass).
2. Exact registration deadlines/document requirements for Maharashtra, West Bengal, Gujarat, and Tamil Nadu (only Karnataka's 30-day deadline was confirmed with specificity).
3. Registration-stage penalty/consequence structure (deferred to the companion procedure, which documents return/payment-stage penalties but not registration-stage ones specifically).
4. Whether every researched state requires both self/enrollment AND employer/deductor registration for a business with employees, or only one depending on entity type.
