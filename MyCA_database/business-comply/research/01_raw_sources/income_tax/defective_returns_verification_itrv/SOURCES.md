# Sources — Income Tax: Defective Returns, Verification, ITR-V & Filing Corrections

Research date: 2026-09-16. Procedure ID: `PROC-ITAX-035` (new).

Governing-law context (AY 2026-27 = 1961 Act/Section 139) cross-referenced in full from `../itr_1_2_3_4/SOURCES.md`. This file documents the **post-filing validity/correction mechanics** — a genuine gap distinct from `../itr_1_2_3_4/SOURCES.md`'s form-selection focus and `../assessments_notices_rectification_reassessment/SOURCES.md`'s post-assessment focus. `../assessments_notices_rectification_reassessment/SOURCES.md` already lists Section 139(9) as a legal-basis line item but does not detail its mechanics — this file fills that gap.

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | Income-tax Act, 1961 — Section 139(9) (defective return, CURRENT for AY 2026-27) | Central Govt (mirrored) | Multiple secondary aggregations (TaxBuddy, ClearTax, Aditya Birla Capital) | A filed return is treated as "defective" if it fails specified completeness/consistency checks. Notice issued electronically; taxpayer must cure the defect within **15 days** of the notice (extendable by the AO on a valid application). |
| 2 | Income-tax Act, 2025 — Section 263(7) (successor to Section 139(9)) | Central Govt (mirrored) | Multiple secondary aggregations | **Single-sourced new-Act mapping** — old Section 139(9) → new **Section 263(7)**, consistent with Section 263's already-established role (per this project's earlier `itr_1_2_3_4` research) as the consolidated successor to Sections 139/139D/194P. Plausible given that established consolidation, but not independently cross-verified against a second source or primary text; `REQUIRES VERIFICATION`. |
| 3 | Income-tax Act, 1961 — verification mechanisms (e-verification via Aadhaar OTP/net-banking/DSC, or physical ITR-V) | Central Govt (mirrored) | Cross-referenced from `../itr_1_2_3_4/SOURCES.md` (single-line prior mention, not previously detailed) | A filed return is not treated as validly submitted until verified — e-verification (Aadhaar OTP, net-banking, DSC, bank/demat EVC) or, where unavailable, physical signed ITR-V posted to CPC Bengaluru within the prescribed window. |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 4 | TaxBuddy — Section 139(9) of the Income Tax Act and response to it | https://www.taxbuddy.com/blog/notice-us-section-139-9-of-income-tax | 15-day response window and extension mechanism cross-check. |
| 5 | Aditya Birla Capital — Notice for Defective Return U/S 139(9) | https://www.adityabirlacapital.com/abc-of-money/income-tax-notice-us-139-9 | Cross-check. |
| 6 | ClearTax — 139(9): How to Respond to a Defective Return Notice? | https://cleartax.in/s/how-to-respond-to-a-defective-income-tax-return-notice | Cross-check, response-process mechanics. |
| 7 | Prakasha & Co — Section 139(9) IT Act: How to Fix the Defective ITR? | https://prakashaandco.com/section-139-9-it-act-how-to-fix/ | Cross-check. |
| 8 | DisyTax — Section 139(9) – Defective Return: Meaning, Rectification & Time Limit | https://disytax.com/section-139-9-defective-return/ | Cross-check on consequences of non-response. |
| 9 | Multiple aggregations — common defect triggers | (per search aggregation across ClearTax/TaxBuddy/Quicko/Enterslice/Tax Garden/myITreturn) | Confirms the recurring, SME-relevant defect categories: **wrong ITR form** (e.g., business income reported on ITR-1 instead of ITR-3/4); **tax-payable-vs-tax-paid mismatch**; **missing Balance Sheet/P&L schedules**; **missing/incomplete tax audit report** where Section 44AB applies (cross-referenced to `../tax_audit/SOURCES.md`); **TDS credit claimed without the corresponding income being offered to tax**. |

## Search queries run

1. "Section 139(9) defective return income tax notice curable defects 15 days response consequence" (2026-09-16)
2. "Income Tax Act 2025 new section number defective return Section 139(9) successor" (2026-09-16)
3. "defective return common reasons ITR wrong form tax payable mismatch balance sheet missing audit report not attached" (2026-09-16)

## Known limitations

- **Section 263(7)'s status as the confirmed new-Act successor to Section 139(9) is single-sourced** — treated as plausible (consistent with Section 263's already-established consolidation role) but not independently cross-verified against a second source or primary bare-Act text.
- **No official Income Tax Department or CBDT primary-source page was independently fetched** for Section 139(9) specifically in this pass; the incometaxindia.gov.in Section 139/139A pages were identified in adjacent searches but not directly fetched for this topic.
- **The exact current e-verification time window** (traditionally 30 days from filing, subsequently shortened by CBDT notification in past years) was not independently, freshly re-verified for AY 2026-27 in this pass — cross-referenced only at a general level from `../itr_1_2_3_4/SOURCES.md`'s single prior mention; flagged `REQUIRES VERIFICATION`.
- **The complete, exhaustive list of defect categories** (beyond the five SME-relevant ones catalogued above) was not exhaustively researched — CBDT periodically updates the specific defect-code list embedded in the e-filing utility, and this was not independently checked against a current CBDT circular.
- **Whether/how a "revised return" (Section 139(5)) differs procedurally from "curing a defective return" (Section 139(9))** was clarified only at a conceptual level (a defective-return cure is a mandatory response to a specific notice within a specific window; a revised return is a voluntary correction filed any time before the Section 139 deadline) — not independently, deeply cross-verified against a primary source distinguishing the two mechanisms' interaction (e.g., whether curing a defect uses the same JSON/schema as a revised return).
