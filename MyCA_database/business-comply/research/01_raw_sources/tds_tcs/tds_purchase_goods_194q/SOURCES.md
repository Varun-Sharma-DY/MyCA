# Sources — TDS on Purchase of Goods — Section 194Q

Research date: 2026-09-15. Procedure ID: `PROC-TDS-018` (new — `../special_high_value_transactions.md` (PROC-TDS-004) confirmed Section 194Q's Section 393(1) mapping but explicitly flagged its exact current RATE as unconfirmed, and separately flagged the 194Q-vs-194-O overlap as "not independently, deeply researched." This file resolves both).

## ⚠️ Both of PROC-TDS-004's Open Questions on This Topic Are Resolved Here

`../special_high_value_transactions.md`'s Open Questions #1 ("Section 194Q's current TDS rate... not independently re-confirmed") and #5 ("The Section 194Q-vs-194-O interaction... not independently, deeply researched") are both addressed by this file's fresh research.

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | Income-tax Act, 1961 — Section 194Q (TDS on purchase of goods) | Central Govt (mirrored) | https://www.equentis.com/blog/section-194q-of-the-income-tax-act/ | The provision requiring a large buyer to deduct TDS on purchase of goods from a resident seller. |
| 2 | Rate and threshold (CURRENT — resolves PROC-TDS-004's Open Question #1) | Central Govt (via secondary aggregation) | https://cleartax.in/s/an-overview-on-section-194q-of-the-income-tax-act-1961-ita | **0.1%** on the purchase value **exceeding ₹50 lakh** in the financial year, computed **excluding GST**. The ₹50 lakh itself is excluded from the taxable base — TDS applies only to the amount beyond it. |
| 3 | Buyer-applicability threshold (CURRENT) | Central Govt (via secondary aggregation) | https://cleartax.in/s/an-overview-on-section-194q-of-the-income-tax-act-1961-ita | Applies only to a buyer whose total sales/gross receipts/turnover **exceeded ₹10 crore** in the **immediately preceding** financial year. |
| 4 | Seller-wise threshold application (CURRENT) | Central Govt (via secondary aggregation) | https://cleartax.in/s/an-overview-on-section-194q-of-the-income-tax-act-1961-ita | The ₹50 lakh threshold is applied **per seller** — reckoned separately for each seller a buyer transacts with in the financial year, not as a single aggregate across all sellers. |
| 5 | No-PAN rate (CURRENT) | Central Govt (via secondary aggregation) | https://www.equentis.com/blog/section-194q-of-the-income-tax-act/ | **5%** if the seller does not furnish PAN — a specific, category-level rate distinct from the general Section 397(2)/206AA 20% floor. |
| 6 | ⚠️ **194Q-vs-194-O resolution (CURRENT — resolves PROC-TDS-004's Open Question #5)** | Central Govt (via secondary aggregation) | https://cleartax.in/s/an-overview-on-section-194q-of-the-income-tax-act-1961-ita | **If TDS has already been deducted on a transaction under Section 194-O** (e-commerce operator payments to participants, `../special_high_value_transactions.md`), **Section 194Q does NOT additionally apply** to that same transaction. This is a clean, one-directional priority rule (194-O takes precedence over 194Q for the same transaction), not a case requiring both to be separately evaluated and reconciled. |
| 7 | ⚠️ **194Q-vs-206C(1H) resolution (CURRENT — confirms and extends the existing repeal finding)** | Central Govt (via secondary aggregation) | https://cleartax.in/s/an-overview-on-section-194q-of-the-income-tax-act-1961-ita | Since **Section 206C(1H)'s sale-of-goods TCS was repealed effective 1 April 2025** (already documented in `../tcs_compliance.md`), the historical 194Q-vs-206C(1H) overlap-resolution mechanism (whichever applied first) is now **moot** — **only Section 194Q applies** to goods purchases meeting its own thresholds; there is no longer a competing TCS provision on the same transaction type. |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 8 | Bajaj Finserv — Section 194Q of the Income Tax Act | https://www.bajajfinserv.in/investments/section-194q-of-the-income-tax-act | Cross-check. |
| 9 | Microsoft Learn — TDS on purchases of goods (Dynamics 365 India localization) | https://learn.microsoft.com/en-us/dynamics365/finance/localizations/india/ind-tds-purchases-goods | ERP-implementation-level cross-check, useful for confirming the seller-wise threshold mechanic as implemented in practice. |
| 10 | tdsguru.in — Section 194Q: TDS on Purchase of Goods — Full Guide for FY 2026-27 | https://tdsguru.in/knowledge/section-194q-purchase-of-goods-guide.html | Cross-check. |
| 11 | Jethanica — Section 194Q of the Income Tax Act: TDS on Purchase of Goods | https://jethanica.in/section-194q-of-the-income-tax-act-1961/ | Cross-check. |
| 12 | TaxItEazy — Section 194Q TDS on Purchase of Goods – Complete Guide for FY 2025-26 | https://taxiteazy.com/blog/section-194q-tds-complete-guide-2025 | Cross-check. |
| 13 | Tax Garden — TDS on Purchase of Goods: Section 194Q / 393 Guide for FY 2026-27 | https://taxgarden.in/blog/tds-on-purchase-of-goods-section-194q-393-guide-india-fy-2026-27 | Cross-check. |

## Search queries run

1. "Section 194Q TDS purchase of goods 0.1% Rs 50 lakh threshold turnover 10 crore current rate FY 2025-26 194Q vs 194-O overlap buyer seller"

## Known limitations

- Direct WebFetch of official Income Tax Department bare-act text was not attempted in this pass; findings rest on convergent secondary-source corroboration across 6+ independent sources for the 0.1% rate specifically.
- **The precise Section 393(1) serial number/sub-clause for 194Q** (as distinct from the general "Section 393(1)" mapping already confirmed in `../special_high_value_transactions.md`) was not independently, further specified in this pass.
- **The definition of "goods" for Section 194Q purposes** (and any specific exclusions, e.g., securities, immovable property, or electricity) was not exhaustively catalogued.
- **The interaction between Section 194Q and Section 194-I's exclusion for goods purchase via a service/lease arrangement** was not independently researched.
- Whether the buyer-turnover ₹10 crore test has any special aggregation rule for group companies or a newly-formed entity with no prior-year turnover was not researched.
