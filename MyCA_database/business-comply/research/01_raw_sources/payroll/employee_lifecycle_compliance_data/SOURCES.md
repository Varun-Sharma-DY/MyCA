# Sources — Employee Onboarding/Exit Compliance: Cross-System Lifecycle Data Model

Research date: 2026-09-13. Procedure ID: `PROC-PAYROLL-002` (**new** — no existing placeholder found; next sequential Payroll ID after `PROC-PAYROLL-001`). Per the task's explicit instruction, this is a **statutory-compliance-dependency map**, not an HR-management procedure — it synthesizes triggers already researched in this batch's EPFO/ESIC/PT procedures and this project's existing TDS procedures, plus new grounding on Gratuity and the Full-and-Final (FnF) settlement timeline (neither previously researched in this project).

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | Payment of Gratuity Act, 1972 (subsumed into the Code on Social Security, 2020, effective 21 November 2025) | Central Govt | Cited via https://www.taxmann.com/post/blog/analysis-gratuity-under-code-on-social-security/ | 5-year continuous-service requirement **confirmed unchanged** under the SS Code (240 days worked in the preceding 12 months defines "continuous service" for above-ground, non-seasonal employees) — waived on death, disablement, or expiry of a fixed-term contract. |
| 2 | Code on Wages, 2019 — Section 17(2), Full-and-Final settlement timeline | Central Govt | Cited via https://ezhrm.in/full-and-final-settlement-india-2026-2-day-rule-hr-guide/ | **Caps the FnF settlement clock at 2 working days** from the last working day — replacing the informal 30–45 day cushion many employers previously used. A materially important, previously unresearched finding for this project's payroll/lifecycle arc. |
| 3 | Income-tax Act — Section 10(10) gratuity exemption, Section 10(10AA) leave-encashment exemption | Central Govt (mirrored) | Cross-referenced via general secondary sources | Gratuity exempt up to a **lifetime ₹20 lakh**; leave encashment exempt up to a **lifetime ₹25 lakh** (non-government employees). |

## Tier 3–5 (Secondary)

| # | Source | URL | Used for |
|---|---|---|---|
| 4 | Taxmann — Analysis: Gratuity under Code on Social Security 2020 – Eligibility, Calculation, Key Rules | https://www.taxmann.com/post/blog/analysis-gratuity-under-code-on-social-security/ | Confirms pro-rata gratuity for fixed-term employees (new under the SS Code) and compulsory gratuity insurance for employers (new). |
| 5 | Aristo Legal — The 4-Year 190-Day Rule: Is "5 Years" a Gratuity Myth in 2026? | https://www.aristolegal.co.in/post/https-www-aristolegal-co-in-ss-code-gratuity-eligibility-guide-2026 | Flags ongoing debate/litigation history around whether "5 years" is effectively "4 years 240 days" in some judicial interpretations — cited for awareness, not adopted as a confirmed rule change; the SS Code is reported to bring "absolute statutory clarity" resolving this litigation history, but the precise resolved definition was not independently, fully extracted in this pass. |
| 6 | Indian FinEstimator — New Gratuity Rules 2026: Eligibility, 15/26 Formula & ₹20L Cap | https://indianfinestimator.com/gratuity-rules-india | Confirms the 15/26 × (Basic+DA) × completed-years formula and ₹20 lakh cap are unchanged under the new framework. |
| 7 | Pocket HRMS — Full and Final Settlement in India: FnF Guide 2026 | https://www.pockethrms.com/guide/full-and-final-settlement/ | General FnF component list: pending salary, leave encashment, gratuity, bonus, recoveries. |
| 8 | EZHRM — TDS on Full and Final Settlement India 2026: HR Tax Guide | https://ezhrm.in/tds-on-full-final-settlement-india-2026-hr-tax-guide/ | Confirms TDS on FnF applies **component-wise under Section 192**, not on the gross FnF figure — each component (final salary, taxable portion of gratuity/leave-encashment above the exemption caps, bonus) is separately assessed. |
| 9 | EZHRM — Full & Final Settlement India 2026 – 2-Day Rule Guide | https://ezhrm.in/full-and-final-settlement-india-2026-2-day-rule-hr-guide/ | Cross-check on the Section 17(2) 2-working-day FnF timeline. |
| 10 | EZHRM — Full & Final Settlement Calculator India 2026: HR Guide | https://ezhrm.in/full-final-settlement-calculator-india-2026-hr-guide/ | Confirms the leave-encashment formula: (Basic ÷ 26) × pending earned-leave days; only earned/privilege leave is encashed, casual/sick leave typically lapse. |
| 11 | EZHRM — HR checklist cross-check | Same as #9 | Confirms the most-missed FnF steps: marking the PF EXIT date on EPFO, applying the ₹25 lakh leave-encashment exemption correctly, and issuing Form 16 (Part B) to ex-employees by 15 June — directly corroborating this project's own EPF-exit gap (flagged in `epf_final_settlement_transfer_withdrawal.md`) and Form-16-timing finding (`PROC-TDS-014`). |

## ⚠️ Expansion 2026-09-13 — Cross-System Registration, Joining & Exit Data Reconciliation (new work-unit, task-directed)

This expansion adds the specific data-RECONCILIATION layer the batch's Topic 1 named — verifying that an employee's registration actually exists and is consistent across EPF/ESI/PT/LWF, and detecting mismatches — distinct from the event-trigger map already built in this file.

| # | Source | URL | Notes |
|---|---|---|---|
| 12 | Kanakkupillai — Payroll Compliance Checklist in India - Key Statutory Requirements 2026 | https://www.kanakkupillai.com/learn/payroll-compliance-checklist-in-india/ | Confirms **UAN/ESIC-IP mapping errors trigger PF/ESI rejection and compliance notices** — a concrete, named failure mode for registration-data mismatches. |
| 13 | ALP Consulting — The Ultimate Indian Payroll Compliance Checklist 2026 | https://alp.consulting/payroll-compliance-checklist/ | **New-joiner PF enrollment has a Day-5 practical deadline**: even before salary structure is finalized, an employee should be registered on the EPFO portal within 5 days of joining — distinct from (and faster than) the establishment-level 1-month EPFO *registration* deadline already documented in `epf_registration_applicability_contribution.md`, which concerns the employer's own registration, not each new employee's enrollment onto an already-registered establishment's rolls. |
| 14 | ALP Consulting — same source, previous-UAN handling | (same URL) | **Employers should collect an incoming employee's previous UAN** (if any) rather than allow a new UAN to be generated — creating a duplicate UAN **separates the employee's PF accumulations** across two accounts, a data-integrity failure mode distinct from, but related to, the previous-employer salary/TDS-aggregation gap already flagged in `payroll_tds_data_layer.md`. |
| 15 | UKnowva — Payroll Compliance Checklist India 2026 updated | https://uknowva.com/checklist/payroll-compliances-in-india | **Exit date must be marked in the UAN portal within 15 days of exit** — failure to do so means the employer continues paying PF administrative charges for a departed employee, a concrete cost consequence of exit-data reconciliation failure. |
| 16 | Key4Comply — Payroll Checkpoints for Accurate Salary Processing (India 2026) | https://www.key4comply.com/blogposts/payroll-checkpoints-for-accurate-salary-processing-india-2026/ | **Confirms a named reconciliation-control chain**: Manpower → Attendance → Wage Register → Minimum Wage → PF → ESI → Contractor Invoice → Statutory Returns — each link should reconcile against the next before filing. **Recommends a monthly variance report comparing HRMS headcount against the ECR (EPF return) headcount** as a concrete, actionable reconciliation practice. |
| 17 | SavvyHRMS — Payroll Compliance Checklist in India: A Complete Guide for Employers | https://savvyhrms.com/payroll-compliance-complete-guide/ | Cross-check confirming PT deduction must align with the employee's actual work location (not merely the registered office), a location-consistency check directly relevant to cross-system reconciliation for multi-location employers. |
| 18 | EZHRM — Employee Onboarding Checklist India 2026: HR's Step-by-Step Guide | https://ezhrm.in/employee-onboarding-checklist-india-2026/ | General onboarding-checklist cross-check. |
| 19 | Mewurk — PF & ESIC Compliance in India: Rules, Checklist & Payroll Guide | https://www.mewurk.com/blog/pf-esic-compliance-india | Cross-check on PF/ESI enrollment checklist items. |

## Search queries run

1. "Payment of Gratuity Act 1972 Code on Social Security 2020 successor 5 years continuous service 2026 threshold changed"
2. "Full and Final settlement employee exit checklist India 2026 gratuity leave encashment TDS Form 16"
3. **[2026-09-13]** "payroll statutory compliance reconciliation checklist UAN IP number PT enrollment cross-verify audit new joiner exit India"

## Known limitations

- The concrete Day-5/15-day sub-deadlines (PF enrollment, exit-date marking) confirmed in this expansion were sourced from HR/payroll-compliance-checklist aggregators (Tier 4-5), not independently cross-checked against an official EPFO circular — SUPPORTED, not primary-verified.
- Gratuity itself is **not separately researched as a standalone MyCA procedure in this project** — it appears here only as a lifecycle-dependency input, per the task's explicit instruction to keep Procedure 10 focused on cross-system dependencies rather than duplicating detailed substantive research. A dedicated Gratuity procedure (covering the Payment of Gratuity Act/SS Code provisions in full depth, including the compulsory-insurance and pro-rata-for-fixed-term-employees changes) remains a genuine gap for a future batch.
- The Aristo Legal source's "4-year 190-day" litigation-history point was not fully resolved — flagged for awareness, not adopted.
- The Code on Wages 2019 Section 17(2) 2-day FnF rule's interaction with the Code on Social Security 2020's own claim-settlement timelines (e.g., EPF's 5-day/20-day claim timeline already documented in `epf_final_settlement_transfer_withdrawal.md`) was not independently reconciled — these are two different statutory clocks (employer-to-employee FnF payment vs. EPFO's own claim processing) that could create confusion if conflated; flagged for clarity in the extracted-knowledge file.
- No official Code on Wages 2019/SS Code 2020 bare-text was independently WebFetched in this pass.
