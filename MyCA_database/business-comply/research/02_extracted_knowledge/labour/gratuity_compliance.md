# Gratuity: Applicability, Eligibility, Calculation, Payment & Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/labour/gratuity_compliance/SOURCES.md`. **New procedure, `PROC-GRAT-001`** — flagged as a priority gap by the prior payroll batch's `PROC-PAYROLL-002` (Employee Lifecycle Compliance Data). ⚠️ Read `labour_codes_transition_status.md` (`PROC-LC-001`) first — state-sphere applicability of the SS Code's gratuity provisions is not fully confirmed pending state rules notification.

## Legal Basis

Payment of Gratuity Act, 1972 (historical basis) — subsumed into the **Code on Social Security, 2020, Section 53** (Payment of gratuity).

## Applicability

Establishments with **10 or more employees** (confirmed continuation of the historical threshold).

## Eligibility

- **General rule**: 5 years of continuous service (waived on death, disablement, or expiry of a fixed-term contract).
- **New under the SS Code**: **fixed-term employees qualify after just 1 year of continuous service**, on a pro-rata basis — a materially reduced threshold specifically for fixed-term contracts, not available to regular/permanent employees.
- "Continuous service" is defined (per the prior payroll batch's cross-referenced finding) as 240 days worked in the preceding 12 months for above-ground, non-seasonal employees.

## Calculation

**Gratuity = (Last Drawn Wages × 15 × Completed Years of Service) ÷ 26**

- "Wages" here is the Code's uniform wage definition (basic + DA + retaining allowance), subject to the same **50% wage-add-back rule** already documented for EPF/ESI in the prior payroll batch — meaning an allowance-heavy salary structure can inflate the gratuity wage base beyond what a naive basic-only calculation would suggest. This has a direct **actuarial-liability impact** for employers, independently corroborated by two dedicated sources.
- Tax treatment: exempt up to a lifetime ₹20 lakh under Income-tax Act Section 10(10) (cross-referenced, not re-derived).

## New SS Code Provisions

- **Pro-rata gratuity for fixed-term employees** (1-year eligibility, as above).
- **Compulsory gratuity insurance for employers** — a new obligation requiring employers to insure their gratuity liability rather than self-fund pay-as-you-go. **⚠️ PARTIALLY RESOLVED 2026-09-13**: confirmed as a market-practice mechanism — insurers such as LIC offer Group Gratuity Cash Accumulation schemes (with an additional life-cover benefit) that meet this funding obligation; nomination under such a scheme is designed to mirror the statutory Form F process. **No source confirms a single mandated insurer/scheme under the Code itself** — employers appear free to select any qualifying insurer, and the Code's own enforcement/compliance-verification mechanism for this requirement was not found.

## ⚠️ Expansion 2026-09-13 — Payment Timeline, Forms & Penalties

### Payment Timeline

Employers must pay gratuity **within 30 days** of it becoming payable, after informing the Controlling Authority in writing. **If payment is delayed beyond 30 days, simple interest accrues from the due date.**

### Forms

- **Form F** — nomination form (already documented; employee nominates recipient(s) in case of death, signed by employee, witnesses, and employer).
- **Form I** — the employee's (or nominee's/legal heir's) application to claim gratuity.
- Whether these retain the same numbering under the SS Code (as opposed to the historical 1972 Act text these figures are drawn from) is **not independently confirmed** — flagged `REQUIRES VERIFICATION`, consistent with this project's general finding that many forms are renumbered under Code successors.

### Penalties (Section 9 of the 1972 Act — successor-numbering under the SS Code not independently confirmed)

| Offence | Penalty |
|---|---|
| False statement/representation to avoid payment | Imprisonment up to 6 months and/or fine up to ₹10,000 |
| General contravention of the Act/rules | Imprisonment 3 months–1 year and/or fine ₹10,000–₹20,000 |
| **Non-payment of gratuity specifically** | **Imprisonment 6 months–2 years** (a materially harsher tier reserved for actual non-payment) |

## ⚠️ Second Expansion 2026-09-15 — Employer Notice/Display Obligations (Forms A/U)

- **Form A — Notice of Opening**: within **30 days** of the Act/Rules becoming applicable, the employer must submit a notice to the Controlling Authority stating the precise employee count.
- **Form U — Abstract Display**: the employer must display an abstract of the Act and Rules, in Form U, **in English and in the language understood by the majority of employees**, at a **conspicuous place at or near the main entrance** of the establishment. Non-compliance is punishable with imprisonment, fine, or both (cross-referenced to the Section 9 general-contravention tier already documented).
- An official Ministry-hosted PDF of the Payment of Gratuity (Central) Rules, 1972 was obtained (source #20) — the strongest primary citation for this procedure to date, though not exhaustively parsed.

## Trigger

Employee completes the eligibility service period, or a qualifying event occurs (death, disablement, fixed-term-contract expiry). Establishment-level: crossing the applicability threshold triggers the Form A notice-of-opening obligation.

## Frequency

One-off, per qualifying employee/event.

## Deadline

**30 days** from the date gratuity becomes payable (confirmed 2026-09-13), with simple interest accruing on delayed payment beyond that window.

## Prerequisites

Employee service records; wage-component data (for the gratuity wage-base computation, shared with EPF/ESI/payroll-TDS-layer per prior batch findings).

## Required Information

Employee joining date, exit/event date, last-drawn wages (component breakdown), fixed-term-contract status (for the 1-year eligibility rule).

## Required Documents

**Form A** (notice of opening, employer→Controlling Authority, within 30 days of applicability), **Form F** (nomination, signed by employee/witnesses/employer), **Form I** (claim application), and **Form U** (abstract display at the establishment entrance) — all confirmed under the historical 1972 Act/Rules text; successor form numbers under the SS Code not independently confirmed.

## Calculations

See above.

## Step-by-Step Procedure

0. Within 30 days of the Act/Rules becoming applicable, submit Form A (notice of opening) to the Controlling Authority; display Form U (abstract) at the establishment entrance in English and the majority-employee language.
1. Confirm establishment applicability (10+ employees).
2. Determine employee eligibility: 5 years general service, or 1 year for fixed-term employees (pro-rata).
3. Compute using the (Wages × 15 × Years) ÷ 26 formula, using the Code's wage definition including the 50% add-back rule where applicable.
4. Employee/nominee/legal heir files Form I to claim; employer notifies the Controlling Authority in writing.
5. Pay within **30 days** of the amount becoming payable — simple interest accrues on any delay beyond this window.
6. Ensure compulsory gratuity insurance coverage is in place (e.g., a Group Gratuity Cash Accumulation scheme with a qualifying insurer — no single mandated insurer confirmed).

## Exceptions

Death, disablement, or fixed-term-contract expiry waive the general 5-year rule.

## Corrections

Not independently researched.

## Consequences

**⚠️ RESOLVED 2026-09-13**: simple interest accrues on payment delayed beyond 30 days; Section 9's three-tier penalty structure (see table above) applies for false statements, general contravention, and non-payment specifically. Successor-provision numbering under the SS Code (as opposed to the historical Section 9 text these figures are drawn from) is not independently confirmed.

## Reconciliation

Not applicable.

## Professional Escalation

Per `CLAUDE.md` §13:
- Actuarial gratuity-liability computation given the wage-base expansion under the Code's 50% rule.
- Compulsory gratuity insurance arrangement.
- Disputed eligibility (continuous-service computation edge cases).

## Sources

`../../01_raw_sources/labour/gratuity_compliance/SOURCES.md` (5 official/T1–T2, 16 secondary T3–T5; 21 total).

## Verification Status

**PARTIALLY VERIFIED.** Core eligibility/formula/threshold figures, payment timeline, penalty structure, and forms are now well-corroborated (SUPPORTED), including via bare-Act mirrors (Indian Kanoon, CLC.gov.in). The compulsory-insurance mechanism is confirmed as market-practice but not tied to a single mandated scheme. State-sphere applicability timing is inherited as unresolved from `PROC-LC-001`. No conflict logged.

## Open Questions

1. Whether Form F/Form I retain the same numbering under the SS Code, or have been renumbered (the confirmed figures are drawn from the historical 1972 Act text).
2. Whether Section 9's penalty structure has its own SS Code successor-section number.
3. The Code's own enforcement/compliance-verification mechanism for the compulsory gratuity insurance requirement (confirmed to exist, mechanism/verification not found).
4. State-sphere applicability timing (inherited from `PROC-LC-001`).
