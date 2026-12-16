# Sources — Income Tax TDS on Dividend (Section 194)

Research date: 2026-09-11. Procedure ID: `PROC-TDS-010` (new).

Governing-law context (Income-tax Act 2025, "Tax Year", effective 1 April 2026) cross-referenced from `../tds_deductor_compliance/SOURCES.md`. **This is a genuinely new procedure** — Section 194 (dividend) was never previously researched in this project; `../tds_deductor_compliance.md`'s existing category table covers 194C/194J/194-I/194H/194A/194Q/194O/194S but not 194 (dividend) itself.

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | Income-tax Act, 1961 — Section 194 (TDS on dividend, CURRENT for AY 2026-27) | Central Govt (mirrored) | https://cleartax.in/s/section-194-income-tax-act | An Indian company paying dividend to a resident deducts TDS if the aggregate dividend paid in a financial year exceeds the prescribed threshold. |
| 2 | Budget 2025 — dividend TDS threshold change (CURRENT, effective FY 2025-26) | Central Govt / Finance Act 2025 (via secondary aggregation) | https://learn.quicko.com/section-194-tds-dividend-equity-shares | **Threshold raised from ₹5,000 to ₹10,000** — no TDS if aggregate dividend paid to a resident individual in the financial year is ≤₹10,000. |
| 3 | Section 194 rate (CURRENT) | Central Govt (via secondary aggregation) | https://tax2win.in/guide/section-194-income-tax-act | **10%** TDS on dividend payments exceeding ₹10,000 during the financial year. |
| 4 | Income-tax Act, 2025 — Section 393 (CONFIRMED successor to Section 194) | Central Govt (mirrored) | https://blog.taxque.in/tds-under-section-194-in-india | "From 1 April 2026 the deduction sits within Section 393 of the Income-tax Act, 2025, which consolidated the whole 194 series into one section organised as tables of serial numbers with numeric payment codes. The rate and the threshold are unchanged by the consolidation." Specific payment code/serial number **not independently identified** in this pass. |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 5 | Bankbazaar — Section 194 TDS on Payment of Dividend - Complete Info | https://www.bankbazaar.com/tax/section-194-income-tax-act.html | Cross-check. |
| 6 | Motilal Oswal — Section 194: TDS on Dividends | https://www.motilaloswal.com/personal-finance/tax/section-194-of-income-tax-act-tds-on-payment-of-dividend | Cross-check. |
| 7 | CalcGuru — Dividend TDS Calculator: Section 194, Rs 10,000 Threshold | https://calcguru.in/dividend-tds-calculator/ | Threshold cross-check. |
| 8 | Karr Tax — Section 194 of Income Tax - TDS on Dividends | https://www.karrtax.in/learn/tds/section-194-of-income-tax---tds-on-dividends- | Cross-check. |

## Search queries run

1. "Section 194 TDS dividend 10% threshold Rs 5000 Income Tax Act 2025 new section number successor Section 393 payment code"

## Known limitations

- Direct WebFetch of official Income Tax Department bare-act text was not attempted, per this project's standing practice given established failure history with those domains.
- **The specific Section 393 payment code/serial number for dividend TDS was not independently identified** in this pass — only the general "Section 393" consolidation is confirmed, consistent with the entire 194-series pattern already established in `../tds_deductor_compliance.md`; flagged `REQUIRES VERIFICATION`.
- **Section 194's no-PAN escalation and its interaction with Section 397(2)/206AA** (already documented in `../interest_penalties_defaults.md`) was not independently re-derived here — assumed to apply per the general cross-cutting rule, not separately confirmed for dividend specifically.
- Section 194's exemption for dividends paid to certain categories (e.g., LIC, GIC, or other insurers, or dividends paid in specified non-cash forms) was not independently, deeply researched — flagged as an open question.
- The interaction between Section 194 and dividend-distribution-tax history (DDT, abolished from FY 2020-21, making dividends taxable in the recipient's hands again) was identified only as general background context, not independently re-derived.
- Whether the ₹10,000 threshold applies per-company or in aggregate across all dividend-paying companies for a given resident recipient was not independently confirmed — logically it should be per-payer-company (consistent with how most Section 393 category thresholds work), but this was not explicitly stated by any source in this pass.
