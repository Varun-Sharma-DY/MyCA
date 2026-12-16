# Sources — TDS on Rent — Section 194-I

Research date: 2026-09-15. Procedure ID: `PROC-TDS-017` (new — `../tds_deductor_compliance.md` (PROC-TDS-003) lists 194-I(b) in its table with rate 10% but flagged the threshold as `REQUIRES VERIFICATION`; `../special_high_value_transactions.md` (PROC-TDS-004) deep-dives 194-IB (rent by NON-audit individuals/HUFs) but explicitly treats 194-I itself as the "routine category" it cross-references without researching. This file fills that specific gap: Section 194-I proper, for business payers and audited individuals/HUFs).

## ⚠️ Central Finding — the Section 194-I Threshold Was Raised to Match 194-IB's, Effective 1 April 2025

Section 194-I's threshold has historically been **lower**, in monthly-equivalent terms, than Section 194-IB's ₹50,000/month figure. **Finance Act 2025 raised Section 194-I's threshold from ₹2.4 lakh/year to ₹6 lakh/year (₹50,000/month), effective 1 April 2025** — bringing the two thresholds into **alignment** for the first time. This is a significant, recent change that resolves `../tds_deductor_compliance.md`'s own flagged verification gap, and materially changes the practical boundary between 194-I and 194-IB (now differentiated purely by **who pays** — audited vs. non-audited individual/HUF, or any other payer — rather than by a different threshold amount).

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | Income-tax Act, 1961 — Section 194-I (rent) | Central Govt (mirrored) | https://cleartax.in/s/section-194i-tds-on-rent | The core provision, distinguishing rate by asset category. |
| 2 | Rate split by asset category (CURRENT) | Central Govt (via secondary aggregation) | https://www.teachoo.com/945/367/-TDS-on-Rent---Section-194I-/category/Rates-of-TDS/ | **2%** for rent of **plant, machinery, or equipment**. **10%** for rent of **land, building (including factory building), or furniture/fittings**. |
| 3 | Threshold increase, effective 1 April 2025 (CURRENT — a genuine, recent statutory change) | Central Govt (via secondary aggregation) | https://www.incorpx.io/blog/tds-on-rent-section-194i-rules-2026 | Threshold raised from **₹2,40,000/year to ₹6,00,000/year (₹50,000/month)**, effective **1 April 2025**. |
| 4 | Applicability — who deducts under 194-I vs. 194-IB (CURRENT) | Central Govt (via secondary aggregation) | https://savetaxs.com/blog/section-194i-tds-on-rent | **194-I** applies to businesses/companies, and to **individuals/HUFs who were subject to tax audit in the preceding financial year**. **194-IB** applies specifically to individuals/HUFs **not** liable to tax audit (already deep-dived in `../special_high_value_transactions.md`) — now at the **same** ₹50,000/month threshold, differing only in payer category and rate structure (194-IB uses a flat 2% regardless of asset type, per that file's existing findings, vs. 194-I's 2%/10% split by asset type). |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 5 | Teachoo — Section 194I TDS on Rent - Rates of TDS | https://www.teachoo.com/945/367/-TDS-on-Rent---Section-194I-/category/Rates-of-TDS/ | Rate-split cross-check. |
| 6 | Tax2win — Section 194IB & 194IC of Income Tax Act | https://tax2win.in/guide/section-194i-tds-on-rent | Cross-check, 194-I/194-IB/194-IC taxonomy. |
| 7 | Bajaj Finserv — Section 194I of Income Tax Act - TDS on Rent U/S 194I | https://www.bajajfinserv.in/investments/section-194i-of-income-tax-act | Cross-check. |
| 8 | Canara HSBC Life — What is TDS on Rent? Section 194I of the Income Tax Act | https://www.canarahsbclife.com/blog/tax-saving/how-to-calculate-tds-on-rent | Cross-check. |
| 9 | TaxAJ — TDS on Rent for Commercial Property: Section 194-I | https://www.taxaj.com/learn/tds-on-rent-commercial-property-section-194i/ | Cross-check. |
| 10 | Bajaj Life Insurance — TDS on Rent: Section 1941 of Income Tax Act | https://www.bajajlifeinsurance.com/life-insurance-guide/tax/tds-on-rent-section-194-i-of-income-tax-act.html | Cross-check. |

## Search queries run

1. "Section 194-I rent TDS plant machinery equipment 2% land building furniture 10% threshold 240000 individual HUF audit 2026"

## Known limitations

- Direct WebFetch of official Income Tax Department/Finance Act 2025 notification text was not attempted in this pass; the threshold-increase finding rests on convergent secondary-source corroboration.
- **Section 194-I's exact Section 393 payment code** was not independently re-verified beyond the general "1009" figure already tentatively noted in `../tds_deductor_compliance.md` for "194-I(b)" specifically — whether the plant/machinery (2%) sub-category has its own distinct code from the land/building/furniture (10%) sub-category was not confirmed.
- **Section 194-IC** (TDS on payments under a Joint Development Agreement, referenced by one source alongside 194-IB) was identified as a related, adjacent provision but **not independently researched** in this pass — flagged as an open question, out of this file's core 194-I scope.
- **The exact commencement date and Finance Act 2025 clause number** for the threshold increase was described generally as "effective 1 April 2025" but not pinned to a specific notification/clause citation.
- **Exemptions from Section 194-I** (e.g., rent paid to government bodies, or by/to specified categories) were not exhaustively catalogued.
- Whether the plant/machinery vs. land/building/furniture distinction has any further sub-categories or edge-case treatment (e.g., a composite lease covering both) was not independently researched.
