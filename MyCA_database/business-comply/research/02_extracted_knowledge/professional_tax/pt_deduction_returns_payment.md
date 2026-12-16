# Professional Tax Deduction, Periodic Returns & Payment (State-Dependent) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/professional_tax/pt_deduction_returns_payment/SOURCES.md`. Converts the existing `NOT STARTED` placeholder `PROC-PT-002`. Companion procedure: `pt_registration_enrollment.md` (`PROC-PT-001`).

## Legal Basis

Same state-specific PT Acts as `pt_registration_enrollment.md` — this file covers the periodic deduction/return/payment mechanics for the 5 researched states (Maharashtra, Karnataka, West Bengal, Gujarat, Tamil Nadu).

## Applicability

Every employer registered under `PROC-PT-001` (as an employer/deductor) must deduct PT from the salary of each employee whose wages exceed that state's exemption slab, and remit/report per the state's own cycle.

## State-by-State Slabs, Cycle, and Due Dates (5 researched states)

| State | Exemption threshold | Slab structure | Annual cap | Filing/payment cycle | Due date |
|---|---|---|---|---|---|
| Maharashtra | ₹7,500/month (men); ₹25,000/month (women) | Multi-band, gender-differentiated | ₹2,500/year (₹200 × 11 + ₹300 in Feb) | PTRC: monthly or annual (monthly triggered if prior-year liability >₹50,000); PTEC: annual only, no return | PTEC by 15 June; PTRC monthly by 15th of following month; PTRC annual by 15 March |
| Karnataka | ₹25,000/month (effective 1 April 2025) | Simplified two-band | ₹2,400/year | Monthly | 20th of following month |
| West Bengal | ₹10,000/month | 4-band, rising to ₹200/month above ₹40,001 | ₹2,400/year | **Annual** employer payment | 31 July (full financial year) |
| Gujarat | ₹12,000/month | Post-abolition of 4-band schedule | Not independently confirmed | Monthly (inferred from due-date source) | 15th of following month |
| Tamil Nadu | Varies by local body | Local-body-set | Local-body-set | **Half-yearly** | August and January |

**This table demonstrates genuine, structural cross-state variation in filing cycle** (monthly vs. annual vs. half-yearly) — not merely rate variation — which is the single most important MyCA data-model implication of this procedure.

## Trigger

Each state's own periodic cycle-end (monthly/half-yearly/annual, per the table above), for an employer with at least one PT-liable employee.

## Frequency

State-dependent: monthly (Karnataka, Gujarat, and Maharashtra PTRC above the ₹50,000 threshold), annual (West Bengal; Maharashtra PTRC below the threshold; Maharashtra PTEC), or half-yearly (Tamil Nadu).

## Deadline

Per the table above — genuinely different due-date conventions per state (day-of-month varies: 15th in Maharashtra/Gujarat, 20th in Karnataka; a single annual date in West Bengal; two half-year dates in Tamil Nadu).

## Prerequisites

Active PTRC/employer registration (from `PROC-PT-001`); employee wage data.

## Required Information

Per-employee wages (to determine slab); employee gender (Maharashtra's gender-differentiated slab); state and, in Tamil Nadu, local-body jurisdiction.

## Required Documents

State-specific PT return form (name/number not independently catalogued per state in this pass); payment challan.

## Calculations

Look up the employee's monthly wage against the applicable state's slab table (see above) to determine the deduction amount; aggregate across all liable employees for the employer's periodic payment.

## Step-by-Step Procedure

1. For each pay cycle, determine each employee's applicable PT slab based on current wages and (in Maharashtra) gender.
2. Deduct the slab amount from salary.
3. Aggregate deductions per the state's own filing cycle (monthly/annual/half-yearly).
4. File the return and pay via the state portal (or, in Tamil Nadu, the local body) by the applicable due date.
5. For Maharashtra PTRC holders: monitor cumulative annual PT liability — crossing ₹50,000 converts the *following* financial year's filing frequency from annual to monthly.

## Exceptions

- Employees below the state's exemption threshold: no deduction.
- Maharashtra: women earning up to ₹25,000/month are fully exempt regardless of the general male threshold — a gender-based exception, not merely a different band.

## Corrections

Not independently researched in this pass for any of the 5 states.

## Consequences

- **Maharashtra**: ₹1,000 per late return, plus 1.25%/month interest, plus a 10% penalty on unpaid tax.
- **Karnataka, West Bengal, Gujarat, Tamil Nadu**: penalty/interest structures **not independently researched to the same depth** — REQUIRES VERIFICATION before assuming parity with Maharashtra's figures.

## Reconciliation

Not independently researched in this pass.

## Professional Escalation

Per `CLAUDE.md` §13:
- Multi-state employers needing to run four structurally different filing cycles (monthly/annual/half-yearly) simultaneously without cross-state confusion.
- Maharashtra's PTRC monthly-vs-annual frequency-conversion trigger, which depends on the *prior* year's cumulative liability and is easy to miss.
- Tamil Nadu's local-body-specific rate/deadline determination.

## Sources

`../../01_raw_sources/professional_tax/pt_deduction_returns_payment/SOURCES.md` (3 official/T1–T2, 6 secondary T3–T5; 9 total).

## Verification Status

**PARTIALLY VERIFIED.** Maharashtra figures are the most deeply corroborated (SUPPORTED); Karnataka/West Bengal/Gujarat rate figures are SUPPORTED but their penalty structures are unconfirmed; Tamil Nadu's local-body model is confirmed structurally but not at the rate/penalty level. No conflict logged.

## Open Questions

1. Penalty/interest structures for Karnataka, West Bengal, Gujarat, and Tamil Nadu (only Maharashtra's is confirmed in detail).
2. The exact PT return form name/number for each of the 5 researched states.
3. Gujarat's annual cap and full slab structure beyond the ₹12,000 exemption point.
4. Whether states beyond these 5 (see companion procedure's Open Question #1) follow any of these four cycle patterns or introduce further variants.
5. Renewal requirements, if any, beyond Maharashtra's PTEC flat annual payment.
