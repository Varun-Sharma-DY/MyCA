# Sources — TDS Salary Annual Reconciliation: Form 24Q Q4/Form 16/Form 26AS

Research date: 2026-09-15. Procedure ID: `PROC-TDS-014` (new — `../tds_salary_form16/SOURCES.md` (PROC-TDS-005) documents the salary-TDS computation method, regime default, and forms in depth, but only cross-references "reconciliation" once, as a professional-escalation bullet, with no substantive research. This file researches the year-end reconciliation workflow itself, which that file explicitly did not).

## Scope Note — Distinguished from PROC-TDS-005

`../tds_salary_form16.md` covers HOW salary TDS is computed and which forms exist. **This file covers the year-end mechanical reconciliation process**: how Q1–Q3 provisional filings, the Q4 Annexure II year-end summary, Form 16 issuance, and the employee's own Form 26AS/AIS fit together, and what happens when they don't match.

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | TRACES — FAQs, Form 16 General | Income Tax Department (TRACES) | https://traces61contents.tdscpc.gov.in/en/faq-dedu-form16-general.html | **Official TRACES reference** on Form 16 generation mechanics. |
| 2 | Form 24Q's Annexure structure (CURRENT) | Central Govt (via secondary aggregation) | https://tax2win.in/guide/form-24q | **Annexure I** is filed with **every quarter** (deductee-wise payment/deduction details). **Annexure II and Annexure III are filed ONLY with the Q4 (Jan–Mar) statement** — Annexure II is a comprehensive year-end summary of the full salary breakup, Chapter VI-A (80C/80D etc.) investment declarations, and tax-exempt allowances. |
| 3 | Form 16 generation mechanics (CURRENT) | Central Govt (via secondary aggregation) | https://taggd.in/hr-glossary/24q-tds-returns/ | **Part A** of Form 16 (130) is downloaded from TRACES only after the **Q4 Form 24Q (138) is processed**. **Part B is auto-generated from the Annexure II data** — meaning Form 16's accuracy is entirely dependent on the accuracy of the Q4 Annexure II filing, not a separately-verified document. |
| 4 | Multiple-employer reconciliation mechanics (CURRENT) | Central Govt (via secondary aggregation) | https://taggd.in/hr-glossary/24q-tds-returns/ | An employee with more than one employer in a financial year must **declare the previous employer's salary and TDS details to the current employer**, who must factor this into its own TDS computation and Form 16/24Q reporting — resolving `../tds_salary_form16.md`'s own flagged open question on multiple-employer aggregation mechanics at a general level (the specific current form used for this declaration, historically Form 12B, was not independently re-confirmed in this pass). |
| 5 | Form 24Q/16/26AS-to-168 renumbering (CURRENT — a claim requiring caution) | Central Govt (via secondary aggregation) | https://taggd.in/hr-glossary/24q-tds-returns/ | States: **Form 24Q → Form 138**, **Form 16 → Form 130**, **Form 16A → Form 131** (all independently confirmed in `../tds_returns_certificates.md`), **and additionally that "Form 26AS" itself is renumbered to "Form 168."** This last claim requires caution: `../tds_returns_certificates.md`'s own Open Question #3 already flagged "Form 168" as a single-sourced claim specifically for **TIS** (Taxpayer Information Summary), not Form 26AS. This file's source instead attributes 168 to Form 26AS. **These two claims conflict on what Form 168 actually is** — flagged as an unresolved discrepancy, not silently picked between. |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 6 | ClearTax — Form 24Q- TDS Return on Salary Payment | https://cleartax.in/s/tds-return-salary-payment | Cross-check. |
| 7 | Mynd Solution — TDS Return Filing Guide 2026: Mastering Forms 24Q and 26Q | https://www.myndsolution.com/a-complete-guide-to-tds-return-filing-mastering-forms-24q-and-26q-for-business-compliance/ | Cross-check. |
| 8 | Patron Accounting — TDS Return Filing (24Q) - Salary TDS, Form 16 & Due Date | https://www.patronaccounting.com/tds-return-filing-24q | Cross-check. |
| 9 | Saral.pro — Form 24Q - TDS Return on Salary: A Brief Explanation | https://saral.pro/blogs/form-24q-2/ | Annexure structure cross-check. |
| 10 | Tax Garden — TDS Return Filing Guide: Form 24Q and 26Q for Employers | https://taxgarden.in/blog/tds-return-filing-form-24q-26q-employer-guide | Cross-check. |
| 11 | Casela Advisors — Best Form 24Q TDS Filing Services | https://caselaadvisors.com/form-24q/ | Cross-check. |

## Search queries run

1. "Form 24Q Q4 annexure II salary Form 16 Form 26AS reconciliation year end TDS short deduction excess deduction correction employer multiple employer Form 12B 2026"

## Known limitations

- Direct WebFetch of the official TRACES FAQ page was not attempted in this pass; found via search-result aggregation.
- **The "Form 26AS → Form 168" claim directly conflicts with an existing, separately-flagged claim in `../tds_returns_certificates.md`** (that Form 168 is TIS's new number). Both cannot be correct simultaneously if each is describing a distinct form retaining its own separate identity. **Not resolved in this pass** — flagged as a genuine, now-doubly-sourced-but-still-conflicting open question, a candidate for a formal conflict-log entry if a third source is found taking a clear side.
- **The specific year-end correction mechanics for short/excess salary TDS deduction discovered only at Q4** (e.g., an employee's investment proofs arriving late, or a mid-year regime-switch miscalculation) were not exhaustively, step-by-step researched — this file establishes the general Annexure I/II/Form-16 relationship, not a full troubleshooting playbook for every discrepancy scenario.
- **The current form used for an employee's previous-employer salary/TDS declaration to a new employer** (historically Form 12B) was not independently re-confirmed to its current name/number in this pass.
- **The precise linkage between an employee's own Form 26AS/AIS entry and a specific employer's Q4 Annexure II figure** (i.e., how a mismatch is practically detected and traced back to a filing error) was described only at a general level, not as a step-by-step reconciliation procedure.
