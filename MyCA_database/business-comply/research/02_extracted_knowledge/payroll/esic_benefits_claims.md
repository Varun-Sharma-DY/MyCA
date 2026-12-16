# Employee State Insurance: Benefits, Claims & Employer Responsibilities — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/payroll/esic_benefits_claims/SOURCES.md`. **New procedure, `PROC-ESIC-003`** — expands the ESIC category beyond `PROC-ESIC-001`/`002`'s registration/contribution-filing focus into the benefits/claims side. Governing-law/transition context (SS Code subsuming ESI Act 1948, transition to 20 November 2026) fully documented in `esic_registration_applicability_contribution.md` — cross-referenced, not repeated.

## Legal Basis

ESI Act, 1948 (transitionally current until 20 November 2026) and its General Regulations, 1950 — layered under the Code on Social Security, 2020.

## Applicability

Every Insured Person (IP) covered under `PROC-ESIC-001`/`002` and their eligible dependants.

## Benefit Categories

| Benefit | Rate/Entitlement | Eligibility condition | Claim form |
|---|---|---|---|
| Medical benefit | Free OPD, hospitalisation, surgery, diagnostics, medicines, super-specialty care at ESIC hospitals/empanelled facilities | From the **first day** of insured employment | — |
| Sickness benefit | **70% of wages** during certified sickness, up to **91 days/year** | Certified illness | **Form 9** |
| Maternity benefit (ESI cash benefit) | **Full wages for 26 weeks**, extendable by a further month on medical advice | At least 70 days' contribution within the previous two contribution periods | **Form 10** |
| Temporary disablement benefit | **90% of monthly wages** until full recovery | Employment injury | Form 9 (per some sources; not independently distinguished from sickness-benefit form) |
| Permanent disablement benefit | **90% of wage**, monthly, per the certified extent of loss of earning capacity (Medical Board assessment); pension or lump sum depending on the certified percentage | Employment injury with lasting disability, Medical Board certification | **⚠️ CORRECTED 2026-09-15: Form 14** (not Form 16 as previously stated — see correction note below) |
| Dependent's benefit | **90% of wage**, monthly, to dependants | Insured person's death due to employment injury or occupational hazard | **Form 15** (submitted with death certificate, accident report, dependant-identification documents — corrected from the earlier "Form 22" reference, see below) |

## ⚠️ Corrections 2026-09-15 — Form-Number Errors from the Original Research Pass

Two form-number errors from this file's original pass are corrected here, based on stronger sourcing obtained in this expansion:

1. **Permanent Disablement Benefit**: the original pass cited "Form 16" (Kanakkupillai, a Tier 4-5 aggregator). This expansion found an **official India.gov.in (National Portal of India) page explicitly confirming Form 14** is the correct claim form for Permanent Disablement Benefit, corroborated by an independent secondary source (greytHR). Per `CLAUDE.md` §2, the official Tier-1/2 source takes precedence over the earlier Tier-4/5 claim — this is a **correction, not a formally logged conflict**, since the two sources are not of comparable credibility tier.
2. **Dependants' Benefit**: the original pass cited "Form 22" (also Kanakkupillai). Re-consulting the same aggregator in this expansion yielded **Form 15** for Dependants' Benefit instead — consistent with general ESI-scheme knowledge that Form 15 is the standard Dependants'-Benefit claim form. **Form 22 is more likely the claim form for ESI's separate Funeral Benefit** (a distinct benefit this project has not yet researched in depth) — flagged as a plausible explanation for the earlier error, not confirmed, and Funeral Benefit itself remains unresearched.

## ⚠️ RESOLVED 2026-09-13: ESI Maternity Benefit vs. Employer-Paid Maternity Leave

**Section 2(2) of the Maternity Benefit Act, 1961 provides that the MB Act does NOT apply to a factory or other establishment to which the ESI Act applies — except as provided in Sections 5A and 5B.** This means: for an **ESI-covered establishment**, the operative maternity mechanism for an eligible employee is the **ESI Act's own Section 50 cash benefit**, not a parallel employer-paid obligation under the Maternity Benefit Act. Practically:

- **ESI-covered, ESI-eligible employee** (contributions paid for ≥80 days in the preceding 2 consecutive contribution periods, per Section 50): receives the ESI cash maternity benefit directly from ESIC; the **26-week leave entitlement duration itself still runs per the same period the MB Act specifies** (i.e., the Code doesn't shorten the leave, only reallocates who pays the cash benefit).
- **General coordination/anti-double-payment mechanism**: where an employee avails leave from the employer for sickness, maternity, or temporary disablement, **the employer may deduct from the employee's leave salary the amount of ESI benefit the employee is entitled to for the corresponding period** — a general principle spanning all three ESI cash-benefit categories, not maternity-specific.
- **ESI-covered but ESI-ineligible employee** (e.g., insufficient contribution history under Section 50's 80-day test): the Sections 5A/5B carve-outs in the MB Act's Section 2(2) exclusion may restore some employer-side obligation — **the exact scope of these carve-outs was not independently, deeply researched in this pass** and remains a residual open question.

This resolves the top-flagged open question in this file's original research pass, and the equivalent question flagged in `../labour/maternity_benefit_compliance.md`.

## Claim Timing

- **Sickness benefit**: medical certificate obtained on the first day of illness from an ESIC dispensary/panel doctor, submitted to the local ESIC branch **within 3 days**.
- **Maternity benefit**: claim form plus pregnancy-confirming medical certificate submitted **30 days before the expected delivery date**.
- Timing for disablement/dependent's-benefit claims was not independently, separately researched in this pass.

## Trigger

A qualifying event: illness, pregnancy, employment injury, or death of an insured person.

## Frequency

Event-driven, per qualifying occurrence.

## Deadline

Per the claim-timing rules above.

## Prerequisites

Active Insured Person (IP) status (from `PROC-ESIC-001`/`002`); medical certification from an ESIC-affiliated provider.

## Required Information

IP number; nature/date of the qualifying event; contribution history (for eligibility tests, e.g., maternity's 70-day rule).

## Required Documents

Form 9 (sickness/temporary disablement), Form 10 (maternity), **Form 14 (permanent disablement, corrected 2026-09-15)**, **Form 15 (dependants' benefit, corrected 2026-09-15)** — plus supporting medical certification/death certificate/accident report/dependant-identification documents as applicable for each.

## Calculations

Sickness: 70% of wages; temporary disablement: 90% of wages; maternity: full wages; **permanent disablement and dependants' benefit: 90% of wage, monthly, per the certified extent of loss of earning capacity (Medical Board assessment) — confirmed 2026-09-15.**

## Step-by-Step Procedure

1. Employee experiences a qualifying event (illness, pregnancy, injury, or — for dependants — the insured person's death).
2. For disablement claims: obtain medical certification; visit the ESI hospital for a Medical Board evaluation, which certifies the extent of loss of earning capacity.
3. Submit the applicable claim form (9 sickness/temporary disablement, 10 maternity, **14 permanent disablement, 15 dependants' benefit**) with supporting documents within the relevant timing window.
4. ESIC processes and disburses the benefit (monthly pension or lump sum, per the certified percentage, for permanent disablement).

## Exceptions

Maternity benefit specifically requires the 70-day prior-contribution eligibility test — not automatic upon mere IP status.

## Corrections

Not independently researched.

## Consequences

Not applicable in the penalty sense — this is a benefit-claim process, not a compliance-filing obligation with its own default consequences (though the employer's underlying contribution-compliance failures could jeopardize an employee's benefit eligibility — not independently, specifically traced in this pass).

## Reconciliation

Not applicable.

## ⚠️ Cross-Reference 2026-09-13: ESI vs. Employee's Compensation Act (Section 53 Absolute Bar)

**Section 53 of the ESI Act, 1948 bars an insured person (or dependants) from claiming compensation under the Employee's Compensation Act, 1923 — or any other law — for an employment injury sustained as an insured person.** For disablement/dependants'-benefit claims (Forms 14/15 above), this confirms ESI is the EXCLUSIVE remedy for ESI-covered employees — not a parallel or supplementary one. See `../labour/employees_compensation_compliance.md` (`PROC-EC-001`) for the full resolution and the one remaining open adjacent question (Motor Vehicles Act claims, unsettled at Supreme Court level).

## Employer Responsibilities (task-named, lightly researched)

Beyond the registration/contribution obligations in `PROC-ESIC-001`/`002`, the employer's specific role in facilitating an employee's benefit claim (e.g., certifying attendance/wage records, not obstructing access) was **not independently, deeply researched** in this pass — flagged as a scope gap relative to the task's own three-part framing ("Benefits, Claims & Employer Responsibilities").

## Professional Escalation

Per `CLAUDE.md` §13:
- Disputed or denied benefit claims.
- Sections 5A/5B carve-out determinations for ESI-covered-but-ineligible employees (residual Maternity Benefit Act interaction).
- Permanent disablement assessment disputes (Medical Board percentage determination).
- Funeral Benefit's own claim mechanics, if a specific need arises (unresearched in this project).

## Sources

`../../01_raw_sources/payroll/esic_benefits_claims/SOURCES.md` (3 official/T1–T2, 15 secondary T3–T5; 18 total).

## Verification Status

**PARTIALLY VERIFIED.** Benefit rates/forms are now well-corroborated (SUPPORTED), including a 2026-09-15 correction of two form numbers (permanent disablement: Form 14, not 16; dependants' benefit: Form 15, not 22) based on an official India.gov.in citation superseding an earlier Tier 4-5 claim. The ESI-maternity/employer-leave coordination mechanism is corroborated via a bare-Act-mirrored Section 50 citation and Section 2(2) MB Act cross-check. Not independently traced to a primary ESI (General) Regulations 1950 citation. No conflict logged (the form-number correction is a tier-based correction per CLAUDE.md §2, not a genuine conflict between comparable sources).

## Open Questions

1. The exact scope of the Sections 5A/5B carve-outs (which restore some MB Act obligation even for ESI-covered establishments) — not independently, deeply researched.
2. Employer's specific responsibilities in facilitating employee benefit claims (task-named but not deeply researched).
3. Permanent disablement and dependants'-benefit claim-timing windows (not independently confirmed).
4. Whether benefit rates/forms are confirmed to continue unchanged under the SS Code's own successor provisions, as distinct from the still-transitionally-applicable ESI Act 1948.
5. ESI's Funeral Benefit (possibly Form 22) — flagged as a plausible identity for the previously-miscited form, but not itself researched in this project.
