# Employee Onboarding/Exit Compliance: Cross-System Lifecycle Data Model — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/payroll/employee_lifecycle_compliance_data/SOURCES.md`. **New procedure, `PROC-PAYROLL-002`** — no existing placeholder found. Per the task's explicit instruction, this file maps **statutory compliance dependencies triggered by employee lifecycle events**, not general HR process — it deliberately does not repeat the detailed PF/ESIC/PT/TDS mechanics already fully documented elsewhere in this batch and project.

## Purpose

Four employee lifecycle stages — JOINING, MONTHLY, CHANGE, EXIT — each trigger a distinct bundle of statutory compliance actions across EPF, ESIC, PT, TDS, and (newly grounded here) Gratuity. This file is the **cross-reference map** connecting those triggers to the procedures that already document them in depth, plus the specific data fields needed to detect each trigger.

## JOINING — Statutory Dependencies Triggered

| Event | Compliance dependency | Owning procedure | Data needed |
|---|---|---|---|
| New employee joins | EPF coverage classification (excluded-employee test) | `epf_registration_applicability_contribution.md` | Joining wage |
| | UAN existence/self-generation | `epf_monthly_ecr_uan_reconciliation.md` | Aadhaar (for self-generation via UMANG) |
| | ESI coverage classification | `esic_registration_applicability_contribution.md` | Joining wage, disability status |
| | IP number registration (employer-initiated) | `esic_monthly_contribution_filing.md` | Name, wages, family/nominee details |
| | PT liability classification | `pt_registration_enrollment.md` / `pt_deduction_returns_payment.md` | State of employment, wage, gender (Maharashtra) |
| | TDS regime declaration, PAN capture | `payroll_tds_data_layer.md` | PAN, regime choice |
| | Previous-employer salary/TDS aggregation (if mid-year joiner) | `payroll_tds_data_layer.md` (flagged open gap) | Prior-employer declaration — **form/number still unconfirmed project-wide** |
| | Gratuity service-start-date tracking | This file (new grounding) | Date of joining (starts the 5-year continuous-service clock; "continuous service" = 240 days worked in the preceding 12 months for above-ground, non-seasonal employees, confirmed unchanged under the SS Code) |

## MONTHLY — Statutory Dependencies Triggered

| Event | Compliance dependency | Owning procedure |
|---|---|---|
| Payroll run | EPF ECR filing (15 days after month-close) | `epf_monthly_ecr_uan_reconciliation.md` |
| | ESI contribution filing (15th of following month, no grace period) | `esic_monthly_contribution_filing.md` |
| | PT deduction (cycle varies by state: monthly/annual/half-yearly) | `pt_deduction_returns_payment.md` |
| | TDS computation (average-rate, continuously revised) | `payroll_tds_data_layer.md` / `PROC-TDS-005` |
| | Attendance/leave data (for wage computation and, at exit, leave-encashment) | Payroll system — not independently researched as a compliance obligation in itself (an internal payroll input, not a statutory filing). |

## CHANGE — Statutory Dependencies Triggered

| Event | Compliance dependency | Owning procedure |
|---|---|---|
| Salary revision | Re-test EPF 50%-wage-rule/ESI wage-ceiling implications (ESI: coverage persists through the current contribution period even if the ceiling is crossed mid-period, per `esic_registration_applicability_contribution.md`) | EPF/ESI procedures above |
| | Re-test PT slab (may move to a different slab/band) | `pt_deduction_returns_payment.md` |
| Role/category change | Re-test apprentice-exclusion status (EPF/ESI) if the change affects employment category | EPF/ESI procedures above |
| Location/state change | Re-test PT state-of-liability (a transfer to a different state changes which state's PT regime applies) and LWF state-applicability (`labour_welfare_fund.md`) | PT/LWF procedures |
| Eligibility change (e.g., crossing the EPF/ESI wage ceiling) | EPF: excluded-employee status is fixed at joining and does NOT change on a later raise; ESI: coverage persists to the end of the current contribution period | `epf_registration_applicability_contribution.md`, `esic_registration_applicability_contribution.md` — **these two rules are structurally different from each other and must not be conflated** |

## EXIT — Statutory Dependencies Triggered

| Event | Compliance dependency | Owning procedure |
|---|---|---|
| Resignation/termination, last working day | Full-and-Final (FnF) settlement — **capped at 2 working days from the last working day under Code on Wages 2019 Section 17(2)**, a materially compressed timeline versus the informal 30–45 day cushion many employers previously used | New finding, this file |
| | Component-wise TDS on FnF (Section 192) — final salary, taxable portion of gratuity above ₹20 lakh lifetime exemption (Section 10(10)), taxable portion of leave encashment above ₹25 lakh lifetime exemption (Section 10(10AA)), bonus — **not TDS on the gross FnF figure** | New finding, this file; cross-referenced to `payroll_tds_data_layer.md` |
| | Gratuity eligibility test (5 years continuous service, waived on death/disablement/fixed-term-contract expiry) and computation ((Basic+DA) × 15/26 × completed years) | New finding, this file — **not a standalone MyCA procedure yet; flagged as a gap for future research** |
| | Leave encashment computation ((Basic ÷ 26) × pending earned-leave days; only earned/privilege leave, not casual/sick) | New finding, this file |
| | PF exit — mark "Date of Leaving" in ECR; employee-initiated final settlement/transfer via Composite Claim Form | `epf_monthly_ecr_uan_reconciliation.md`, `epf_final_settlement_transfer_withdrawal.md` |
| | ESI exit — mark exit in monthly filing | `esic_monthly_contribution_filing.md` |
| | Form 16 (Part B) issuance to ex-employees by 15 June of the following year — **an obligation that continues even after employment ends, easily missed** | `Salary-TDS-Annual-Reconciliation.md` (`PROC-TDS-014`), corroborated independently here |
| | Statutory record retention post-exit | Not independently researched in this pass — a gap |

## ⚠️ Expansion 2026-09-13 — Cross-System Registration, Joining & Exit Data Reconciliation

This section addresses the specific data-RECONCILIATION need this batch's Topic 1 named: verifying an employee's registration actually exists and stays consistent across EPF/ESI/PT/LWF, not merely mapping which event triggers which filing (already covered above).

### Concrete Sub-Deadlines Sharper Than the Establishment-Level Registration Dates

| Event | Deadline | Failure mode if missed |
|---|---|---|
| New-joiner PF enrollment onto an already-registered establishment's EPFO rolls | **Day 5** of joining (practical/checklist-sourced, not independently confirmed against an official EPFO circular) — distinct from the establishment's own 1-month *registration* deadline (`epf_registration_applicability_contribution.md`) | Delayed contribution start, compliance notice risk |
| Previous-UAN collection for a job-changing employee | Before/at enrollment | **Creating a duplicate UAN instead of reusing the existing one separates the employee's PF accumulations across two accounts** — a data-integrity failure distinct from (but related to) the previous-employer salary/TDS-aggregation gap already flagged in `payroll_tds_data_layer.md` |
| PF exit-date marking | **Within 15 days of exit**, in the UAN portal (via the ECR "Date of Leaving" field, per `epf_monthly_ecr_uan_reconciliation.md`) | **Employer continues paying PF administrative charges for a departed employee** if this is missed — a concrete, ongoing cost consequence, not merely a compliance-technicality |
| UAN/ESIC-IP-number data mismatch (name, DOB, or account-number inconsistency between HRMS and the EPFO/ESIC portal) | Ongoing | **PF/ESI contribution rejection and compliance notices** — a named, concrete failure mode |
| PT location consistency | Per pay cycle | PT must be deducted per the employee's **actual work location**, not merely the registered office — a multi-location-employer reconciliation risk |

### Recommended Reconciliation Control Chain

A named, concrete reconciliation practice: **Manpower → Attendance → Wage Register → Minimum Wage → PF → ESI → Contractor Invoice → Statutory Returns** — each link should reconcile against the next before filing, rather than each system being independently populated and filed without cross-checking. A concrete, actionable instance of this: **a monthly variance report comparing HRMS headcount against the ECR (EPF monthly return) headcount**, surfacing joiners/exits that were recorded in one system but not yet reflected in the other.

### Why This Matters for MyCA Specifically

The event-trigger map earlier in this file (JOINING/MONTHLY/CHANGE/EXIT → which filing) answers "what should happen." This reconciliation layer answers a different question: **"did what should have happened actually happen, consistently, across all four systems?"** — a data-integrity check, not a trigger-detection rule. MyCA should treat this as a distinct, ongoing background-verification capability (e.g., a periodic HRMS-vs-ECR headcount variance check), not something satisfied merely by correctly firing each individual trigger once.

## ⚠️ Two Distinct Statutory Clocks at Exit — Do Not Conflate

1. **Code on Wages 2019 Section 17(2)**: the **employer-to-employee** FnF payment deadline — 2 working days from the last working day.
2. **EPF's 5-day/20-day claim-settlement timeline** (documented in `epf_final_settlement_transfer_withdrawal.md`): the **employee-to-EPFO** claim-processing timeline, entirely separate and running on its own schedule once the employee initiates a claim.

These are not the same clock and should not be presented to a user as a single "exit timeline" — MyCA must model them as two independent processes.

## Legal Basis

Code on Wages, 2019, Section 17(2) (FnF timeline); Code on Social Security, 2020 (gratuity, subsuming the Payment of Gratuity Act, 1972); Income-tax Act Sections 10(10)/10(10AA) (gratuity/leave-encashment exemptions) and Section 192 (component-wise FnF TDS) — the latter cross-referenced from `payroll_tds_data_layer.md`, not re-derived.

## Trigger

Four lifecycle stages: JOINING, MONTHLY, CHANGE, EXIT (per the task's explicit framing).

## Professional Escalation

Per `CLAUDE.md` §13:
- Gratuity eligibility disputes (the "5 years vs. 4 years 240 days" litigation history flagged by one source, not fully resolved here).
- Complex FnF disputes, especially where the 2-working-day statutory clock conflicts with practical payroll-cutoff realities.
- Multi-state employee transfers affecting PT/LWF applicability simultaneously.

## Sources

`../../01_raw_sources/payroll/employee_lifecycle_compliance_data/SOURCES.md` (3 official/T1–T2, 16 secondary T3–T5; 19 total).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** This file is primarily a cross-reference synthesis; the reconciliation sub-deadlines and control-chain practice are sourced from HR/payroll-checklist aggregators (Tier 4-5), not independently confirmed against an official EPFO circular. No conflict logged.

## Open Questions

1. Gratuity is now a standalone MyCA procedure (`PROC-GRAT-001`, researched in this same batch) — this cross-reference is resolved; only its own remaining open items (insurance mechanism, successor form numbers) persist there.
2. The "5 years vs. 4 years 240 days" gratuity-eligibility litigation history and whether the SS Code has definitively resolved it.
3. Statutory record-retention requirements post-exit (not researched).
4. Whether the Code on Wages 2019 Section 17(2) 2-day rule has any exemptions/carve-outs (e.g., for disputed terminations) — not independently researched.
5. The previous-employer salary/TDS declaration form/number (a recurring open gap across `PROC-TDS-005`, `PROC-TDS-014`, and `payroll_tds_data_layer.md`, surfaced again here at the JOINING stage).
6. Whether the Day-5 PF-enrollment and 15-day exit-marking sub-deadlines are independently confirmable against an official EPFO source, or remain checklist-vendor practice only.
