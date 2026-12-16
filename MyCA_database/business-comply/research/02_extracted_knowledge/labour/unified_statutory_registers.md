# Unified Statutory Registers, Wage Slips, Claims/Appeals Forms & Record-Retention (Code on Wages) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/labour/unified_statutory_registers/SOURCES.md`. **New cross-cutting procedure, `PROC-LREG-001`** — follows the same consolidation pattern as `Labour-Codes-Transition-Status.md` (`PROC-LC-001`) and the Employee Lifecycle Compliance Data layer (`PROC-PAYROLL-002`): synthesizes the record-keeping obligations that recur across every wage-paying employer, rather than documenting a single Act end-to-end. ⚠️ Read `PROC-LC-001` first for the general repeal-and-savings/state-sphere framework this file's applicability section depends on.

## Legal Basis

**Code on Wages, 2019, Section 67** (rule-making power) and **Chapter 8 ("Forms, Registers and Wage Slips") of the Code on Wages (Central) Rules, 2026** (Gazette of India, Extraordinary, Part II, Section 3(i), No. 309, G.S.R. 343(E), dated 8 May 2026), specifically **Rules 48-53**. These Rules supersede the record-keeping provisions of the four Acts the Code on Wages consolidates: the Payment of Wages Act 1936, the Minimum Wages Act 1948, the Payment of Bonus Act 1965, and the Equal Remuneration Act 1976 (this shared consolidation context is established once in `minimum_wages_compliance.md` and cross-referenced, not re-derived here).

**⚠️ Correction identified and applied in this pass**: an earlier, uncommitted internal working note had attributed these registers to "Section 123 of the Code on Social Security, 2020, and Rule 54 of the SS Rules, 2025." Direct reading of the primary Gazette text confirms this is **incorrect** — the registers documented here belong to the **Code on Wages**, not the Code on Social Security (a separate, distinct Code). This is recorded so the misattribution is not repeated elsewhere in the project.

## Applicability

Every employer of a **scheduled establishment to which the Code on Wages applies** — confirmed by Rule 51(1) as a blanket "every employer" obligation, not conditioned on a minimum employee-count threshold in the text directly read. **These specific Central Rules apply to central-sphere establishments** (railways, mines, oilfields, banking companies, and establishments carried on by or under the authority of the central government, per the PRS Legislative Research review). **State-sphere applicability depends on each state's own Wages Rules notification status** (per `PROC-LC-001`'s general framework) — not independently researched per-state in this pass; a state that has not yet notified its own Rules may still operate under the historical Minimum Wages Act / Payment of Wages Act record-keeping regime, which prescribed a **3-year** (not 5-year) retention period — a materially different figure.

## The Registers (Rule 51)

| Form | Title (as read directly from the Gazette PDF) | Purpose |
|---|---|---|
| **Form 1** | Employee Register (कर्मचारी रजिस्टर) | Comprehensive per-employee master record: employee code, name/surname, gender, father/mother/spouse name, DOB, birthplace, nationality, education, date of joining, designation, skill category (Highly Skilled/Skilled/Semi-Skilled/Unskilled), employment type (Permanent/Temporary/Fixed-Term/Badli), deployment, wages, promotion history, mobile number, UAN, PAN, nominee, family details, EPS/NPS, ESIC IP number, Aadhaar, bank account/IFSC, current/permanent address, service book number, exit date/reason, identification mark, photo, signature/thumb impression. |
| **Form 4** | Register of Wages, Overtime, Advance, Fine and Deduction for Damage and Loss (मजदूरी, ओवरटाइम, अग्रिम, जुर्माना और कटौती का रजिस्टर) | Per-employee, per-wage-period ledger: wage rate (basic + DA), total working days, overtime hours/production (piece-rate), gross earned wages, and itemized deductions — EPF, ESIC, society, income tax, insurance, advance recovery, fine recovery, damage/loss recovery — and net payment. |
| **Form 9** | Attendance Register-cum-Muster Roll (उपस्थिति रजिस्टर-सह-मस्टर रोल) | Daily attendance record, combined with the muster-roll function. |

**⚠️ Tier-based correction applied**: a widely-circulated secondary source (greytHR, two dedicated pages) has Forms 1 and 4's identities **reversed** — labeling Form I as the wages register and Form IV as the employee register. Direct verification against the Gazette of India text (Rule 51(1)(i)-(iii), read in full) confirms the assignment above is correct; the greytHR pages are treated as erroneous per `CLAUDE.md` §2 (a Tier 1 source overrides a conflicting Tier 4/5 source — not logged as an unresolved conflict, since the primary source directly and unambiguously settles the question).

## Related Forms (Same Chapter, Not "Registers" in the Rule 51(1) List)

| Form | Title | Trigger/Rule |
|---|---|---|
| Form 2 | Application for filing wage/discrimination claims | Section 45(1)/(5); Rule 49(1) |
| Form 3 | Appeal against a claims-authority order | Section 49(1); Rule 50(1) |
| Form 5 | Wage Slip | Issued electronically or physically at/before wage payment; Section 50(3); Rule 52 |
| Form 6 | Application for composition of offences (Part A) / composition certificate (Part B) | Section 56(1); Rule 54 — **not independently re-verified against the primary PDF in this pass**, taken from a secondary source |
| Form 7 | Nomination for undisbursed dues on employee death | Rules 44-46 — **not independently re-verified against the primary PDF**, taken from a secondary source |
| Form 8 | Notice to respondent/employer in claim and appeal proceedings | Rules 49(2)/50(2) — confirmed by cross-reference within the directly-read rule text |

## Record Retention (Rule 51(4))

**Registers maintained under these Rules must be preserved for FIVE YEARS from the date of the last entry made therein** — confirmed verbatim from the Gazette text. This is an **increase from the THREE-year retention period** that applied under the repealed Minimum Wages Act and Payment of Wages Act's own record-keeping rules. **This increase is itself a genuine applicability-transition fact**: a state-sphere employer still operating under the historical Acts (per `PROC-LC-001`) would remain on the 3-year standard until their state notifies its own equivalent Rules — MyCA should not assume 5 years applies universally from day one of the Code's operationalization.

## Digital Maintenance

Rule 48 and Rule 51(1) both permit registers/wage slips to be maintained **"electronically or physically"** — no requirement to choose one exclusively. Multiple secondary sources describe a general industry trend toward digital record-keeping as the practical norm, though this was not independently confirmed as a *mandatory* digital-only requirement from the primary text.

## Trigger

Ongoing, from the date an employer becomes subject to the Code on Wages (i.e., from commencement of employing workers).

## Frequency

Continuous maintenance obligation; Form 1 (Employee Register) and Form 4 (Wages Register) entries are made on an ongoing/per-wage-period basis; Form 9 (Attendance) is maintained daily; Form 5 (Wage Slip) is issued each wage-payment cycle.

## Deadline

- Wage slip (Form 5): on or before the payment of wages (Rule 52).
- No other specific filing deadline for the registers themselves — they are maintained continuously and produced on inspection/demand, not periodically filed with an authority (not independently confirmed either way for a possible periodic-upload requirement — flagged as an open question).

## Prerequisites

Employer must be registered as a scheduled establishment (cross-reference to `Factories-Registration-Licensing.md`, `Shops-Establishments-Registration.md`, or the relevant sector-specific registration, depending on the employer's establishment type) — establishment/labour-identification-number (LIN) is itself a field required on Forms 1 and 4.

## Required Information

The full Form 1 field set (see table above) for every employee; the full Form 4 field set for every wage period; daily attendance for Form 9.

## Required Documents

Not independently researched as a separate "documents to obtain" list in this pass — this procedure is itself the record-keeping requirement, not an application requiring external document submission.

## Calculations

Form 4's wage/deduction computation logic (gross earned wages minus itemized deductions = net payment) is cross-referenced to `payment_of_wages_compliance.md` and `minimum_wages_compliance.md` for the underlying wage-calculation rules; this procedure documents the register's structure, not the wage-calculation formulas themselves.

## Step-by-Step Procedure

1. Determine whether the employer falls under the Code on Wages (Central) Rules, 2026 (central-sphere) or a state's own, potentially not-yet-notified, Wages Rules (per `PROC-LC-001`).
2. Set up and maintain Form 1 (Employee Register) for every employee, populated at onboarding and updated for changes (promotion, exit, etc.) — cross-reference to the Employee Lifecycle Compliance Data layer (`PROC-PAYROLL-002`).
3. Maintain Form 4 (Wages/Overtime/Advances/Fines/Deductions Register) per employee, per wage period.
4. Maintain Form 9 (Attendance Register-cum-Muster Roll) daily.
5. Issue Form 5 (Wage Slip) to every employee electronically or physically, on or before each wage payment.
6. Preserve all registers for 5 years from the date of the last entry (central-sphere; 3 years if still under a historical Act's rules in a non-notified state).
7. Produce registers on inspection/demand by the authority; use Form 2 (claims)/Form 3 (appeals)/Form 8 (notice) mechanics if a wage dispute arises.

## Exceptions

Not independently researched in this pass (e.g., whether very small establishments below a certain employee count are exempt from any of these specific forms was not confirmed).

## Corrections

Not applicable in the periodic-filing sense; register entries are corrected/updated on an ongoing basis as employment facts change.

## Consequences

Not independently researched for register-specific penalties in this pass — cross-referenced conceptually to the Code on Wages' general penalty/composition framework (Form 6, Section 56), not separately re-derived here.

## Reconciliation

Not applicable in the traditional sense; however, these registers form the natural reconciliation backbone for the cross-system control chain already identified in `PROC-PAYROLL-002` (Manpower→Attendance→Wage Register→Minimum Wage→PF→ESI→Contractor Invoice→Statutory Returns) — Form 9 (Attendance) and Form 4 (Wages) are the specific artifacts that chain now names concretely.

## Professional Escalation

Per `CLAUDE.md` §13:
- Determining which retention period (3-year historical vs. 5-year Code-on-Wages) applies to a specific state-sphere employer, given that state's individual OSH/Wages Rules notification status.
- Any wage/discrimination claim reaching the Form 2/Form 3 claims-and-appeals process.
- Reconciling this Code-on-Wages register set against any parallel Code on Social Security register/return requirements (a genuinely separate set of obligations, not to be conflated per the correction noted above) — cross-reference needed once Code on Social Security registers are researched as their own procedure.

## Sources

`../../01_raw_sources/labour/unified_statutory_registers/SOURCES.md` (1 official Tier 1 [directly WebFetched Gazette PDF] + 1 Tier 3 [PRS Legislative Research], 8 secondary T4–T5; 10 total).

## Verification Status

**SUPPORTED for the core register set (Forms 1/4/9), wage slip (Form 5), and the 5-year retention period (Rule 51(4))** — all directly read and confirmed from the primary Gazette of India text. **A genuine Form-numbering error in a secondary source (greytHR) was identified and corrected** via direct primary-source verification, per `CLAUDE.md` §2 — not logged as an unresolved conflict. Forms 6/7/8's exact titles remain **PARTIALLY VERIFIED** (taken from a secondary source, not independently re-confirmed against the full 69-page primary document). State-sphere applicability timing remains **REQUIRES VERIFICATION** per `PROC-LC-001`'s general framework.

## Open Questions

1. Whether any digital-filing/portal-upload requirement exists for these registers (vs. maintain-and-produce-on-demand only) — not confirmed either way.
2. Forms 6, 7, and 8's exact titles/field content — not independently re-verified against the full primary Gazette text (only inferred from consistent Rule-numbering context and one secondary source).
3. Whether a minimum employee-count threshold exempts very small establishments from any of these specific forms.
4. Register-specific penalty amounts for non-maintenance — not independently researched (only the general composition-of-offences mechanism, Form 6, is known to exist).
5. **State-by-state Wages Rules notification status** — which states have already notified their own equivalent Rules (and with what retention period/form numbering, possibly different from the Central Rules') remains unresearched; this is the same open question flagged repeatedly across this project's OSH-Code-transition-dependent procedures.
6. Whether these Code-on-Wages registers overlap with, duplicate, or are wholly separate from any Code on Social Security-mandated registers/returns for the same employer — flagged for future research, not assumed either way.
7. PRS Legislative Research's own flag that certain 2026 Rules (deposit-for-appeal condition, nomination restricted to family members) may exceed the Code's delegated rule-making power — a live legal-uncertainty note, not resolved here, but relevant context for the Form 3 (appeal) and Form 7 (nomination) mechanics documented above.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Code on Wages (Central) Rules, 2026, notified 8 May 2026 (G.S.R. 343(E)); PRS Legislative Research review dated 30 June 2026.
