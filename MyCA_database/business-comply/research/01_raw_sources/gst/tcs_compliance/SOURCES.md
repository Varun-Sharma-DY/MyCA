# Sources — GST TCS Compliance

Research date: 2026-09-03. Procedure ID: `PROC-GST-049`.

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | CGST Act, 2017 — Section 52 (collection of tax at source by ECO) | Central Govt — direct URL found at `taxinformation.cbic.gov.in`, not fetched (established domain failure history) | https://taxguru.in/goods-and-service-tax/concept-tcs-gst-section-52-cgst-act-2017.html ; https://gstgyaan.com/section-52-collection-of-tax-at-source-tcs-under-gst | Already substantially documented in `../eco_compliance/SOURCES.md` (`PROC-GST-043`, researched in the prior task) — this file adds the Income-Tax-TCS distinction, refund mechanics, and non-compliance-consequence angles specifically, per this task's cross-reference instruction. |
| 2 | CGST Act, 2017 — Section 52(9) (discrepancy communication between ECO's GSTR-8 and supplier's GSTR-1/GSTR-3B) | Central Govt (mirrored) | (per search-result aggregation) | Already covered at a summary level in `../eco_compliance/SOURCES.md`; this file cites the specific sub-section. |
| 3 | Income-tax Act, 1961 — Section 206C (Income Tax TCS, an entirely separate mechanism) | Central Govt (mirrored) | https://tax2win.in/guide/section-206c-tax-collection-at-source-tcs | Applies to specified goods (e.g., alcohol, coal) and specified high-value transactions (e.g., ₹50 lakh+ single-buyer receipts for sellers with turnover >₹10 crore) — a **wholly different legal basis, applicability population, and rate structure** from GST TCS. Cross-referenced conceptually; full Income Tax TCS research sits outside this project's GST-domain scope (the empty `tds_tcs` domain scaffolding noted in the prior task remains unresearched — Income Tax TCS is not independently detailed here beyond this distinguishing summary). |
| 4 | Notification No. 15/2024-Central Tax, effective 10 July 2024 | CBIC | (cross-referenced from `../eco_compliance/SOURCES.md`, already documented there) | 0.5% current GST TCS rate (0.25%+0.25% intra-state / 0.5% IGST inter-state), reduced from 1%. |
| 5 | GSTN — GSTR-8 official FAQs | GSTN | https://tutorial.gst.gov.in/userguide/returns/FAQs_GSTR-8.htm | Cross-referenced to `../gstr_8/SOURCES.md` (already fully researched, `PROC-GST-016`) rather than duplicated. **No separate "GSTR-8A" TCS-certificate form was found to exist** — unlike GST TDS's GSTR-7A, GST TCS credit flows to the supplier without an intermediate certificate document; confirmed as a genuine structural difference, not a research gap. |
| 6 | CGST Act, 2017 — Section 54 (refund, applied to TCS credited to a supplier's Electronic Cash Ledger) | Central Govt (mirrored) | https://www.mygstrefund.com/blog/gst-tcs-refund-compliance-section-52 | Refund of unutilized TCS-sourced cash-ledger balance follows the general Section 54 refund framework — cross-referenced to `../gst_refunds.md`, not re-derived here. |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 7 | PhonePe Business — What is TCS? Meaning, Applicability, Rates & TDS vs TCS Difference (2026) | https://business.phonepe.com/articles/tcs-meaning-explained-applicability-rates-and-compliance-guide-2026 | General TDS-vs-TCS cross-check. |
| 8 | RazorpayX — Difference Between TDS and TCS - A Complete Guide | https://razorpay.com/learn/business-banking/difference-between-tds-and-tcs/ | Cross-check. |
| 9 | TaxBuddy — Tax Collected at Source (TCS) | https://www.taxbuddy.com/blog/tax-collected-source | Cross-check. |
| 10 | GetSwipe — TDS under Income Tax & TCS under GST for E-Commerce Operators | https://getswipe.in/blog/article/tds-tcs-under-income-tax-gst-for-e-commerce-operators | Central cross-check on the Income-Tax-vs-GST TCS distinction for ECOs specifically. |
| 11 | Canara HSBC Life — What is TDS and TCS? Difference Between TDS and TCS | https://www.canarahsbclife.com/blog/tax-saving/what-is-the-difference-between-tds-and-tcs | Cross-check. |
| 12 | GimBooks — Key Difference Between TDS and TCS Explained | https://www.gimbooks.com/blog/difference-between-tds-and-tcs/ | Cross-check. |
| 13 | Khatabook — TCS on sale of goods under Section 206C(1H) of Income Tax | https://khatabook.com/blog/tcs-under-section-206-1h-finance-act-impact-of-e-invoicing--under-gst/ | Income Tax TCS 206C(1H) cross-check (the general sale-of-goods TCS provision, distinct from the e-commerce-specific 206C provisions). |
| 14 | MYGSTRefund — GST TCS Refund (Section 52): The Complete 2025 Guide for Sellers | https://www.mygstrefund.com/blog/gst-tcs-refund-compliance-section-52 | Refund-mechanics cross-check — refund conditional on GSTR-1/GSTR-3B being filed and no outstanding non-compliance. |
| 15 | MYGSTRefund — Tax Collected At Source (TCS) Under GST | https://www.mygstrefund.com/blog/tcs-gst-refund-guide | Cross-check. |
| 16 | TaxGuru — Concept of TCS under GST | Section 52 of CGST Act, 2017 | https://taxguru.in/goods-and-service-tax/concept-tcs-gst-section-52-cgst-act-2017.html | Cross-check. |
| 17 | ClearTax — TCS Under Section 52 of CGST Act: Single Transaction With Multiple e-Commerce Operators | https://cleartax.in/s/gst-tcs-multiple-ecommerce-operators-in-single-transaction | Edge-case cross-check (a single transaction routed through more than one ECO — flagged as an open question, not deeply researched). |
| 18 | ClearTax — Tax Collected At Source (TCS) Under Goods and Services Tax | https://cleartax.in/s/tcs-under-goods-and-services-tax | Cross-check. |
| 19 | ConsultEase — Applicability of TCS under GST (Section 52) | https://consultease.com/blog/applicability-tcs-gst-section-52 | Cross-check. |
| 20 | Legal Suvidha — GST Penalties & Late Fees FY 2026-27 | https://legalsuvidha.com/blog/gst-penalties-late-fees-guide | Late-fee cross-check for GSTR-8 (₹200/day, capped ₹10,000 — confirmed distinct from GSTR-7's ₹5,000 cap). |
| 21 | Accountune — GST Penalty for Late Filing 2026: Late Fee & Interest | https://accountune.com/gst-penalty-late-filing | Cross-check. |
| 22 | MAS LLP — GST Offences & Penalties: Avoid Late Fees & Interest in India | https://masllp.com/gst-offences-penalties-and-appeals/ | Cross-check, non-collection/under-collection consequences framing (cross-referenced conceptually to `../offences_penalties_prosecution.md`). |

## Search queries run

1. "GST TCS vs Income Tax TCS Section 206C distinction difference e-commerce"
2. "GST TCS certificate GSTR-8A refund excess TCS collected Section 52(9) interest late fee non-compliance consequences"

## Known limitations

- Direct WebFetch of India Code/CBIC bare-act text was not attempted for Section 52, despite a specific `taxinformation.cbic.gov.in` URL surfacing in search results, per this project's established domain-failure history; cross-checked via multiple independent mirrors.
- **Section 52's core mechanics (rate, computation, matching, credit flow) are already substantially documented in `../eco_compliance/SOURCES.md`** — this file and the corresponding extracted-knowledge/procedure files add specifically: the Income-Tax-TCS distinction, the confirmed absence of a separate TCS certificate form (unlike TDS's GSTR-7A), refund-eligibility conditions, and late-fee/interest specifics — per the task's explicit cross-reference instruction to avoid duplicating the ECO/GSTR-8 research.
- Income Tax TCS (Section 206C) itself is **not independently, exhaustively researched** in this file — it sits in the still-unresearched `tds_tcs` domain scaffolding (an Income Tax domain, distinct from GST) noted in the prior task; only the distinguishing summary needed for the GST-TCS-vs-Income-Tax-TCS contrast is included here.
- The single-transaction/multiple-ECO edge case (a supply routed through more than one e-commerce platform) was identified but not deeply researched — flagged as an open question.
- GSTR-8's own filing mechanics (deadline, form structure) are already fully documented in `../gstr_8/SOURCES.md` — not duplicated here.
