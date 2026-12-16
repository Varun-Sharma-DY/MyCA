# Sources — Income Tax TDS: Special TDS Provisions & High-Value Transactions

Research date: 2026-09-06. Procedure ID: `PROC-TDS-004` (new).

Governing-law context (Income-tax Act 2025, "Tax Year", effective 1 April 2026) cross-referenced in full from `../tds_deductor_compliance/SOURCES.md`. This file **fills the specific gaps left open** in `../tds_deductor_compliance/SOURCES.md`/`.md` regarding Sections 194Q, 194-O, and 194S, and adds the one-off/high-value-transaction categories (194N, 194-IA, 194-IB, 194M, 194R) that file deliberately did not cover, per its own scoping to "recurring business payment" categories only.

## Scope Note — Why This Is a Separate Procedure, Not a Duplicate

`PROC-TDS-003` (TDS Deductor Compliance) documents the general Section 393 consolidation and the routine recurring-payment categories (contractor payments, professional fees, rent, commission, interest). **This procedure instead covers the "special"/one-off/high-value categories**: cash withdrawal (194N), immovable property purchase (194-IA), rent by individuals/HUF not liable to audit (194-IB), contractual/professional payments by individuals/HUF not liable to audit (194M), purchase of goods above a high aggregate threshold (194Q), e-commerce operator payments to resident participants (194-O), benefits/perquisites (194R), and virtual digital assets (194S) — a materially distinct rule engine because these categories are triggered by transaction *type and size* rather than being routine recurring business expense categories, several involve **individual/HUF payers who are not otherwise TDS deductors** (194-IB, 194M), and several have PAN/Aadhaar-linked rate escalations not present in the routine categories.

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | Income Tax Department — Section 194N bare-act page | Income Tax Department | https://www.incometaxindia.gov.in/w/section-194n-5 | Official reference (1961-Act numbering; current for AY 2026-27). |
| 2 | Income-tax Act, 1961 — Section 194-IA (property purchase TDS, CURRENT for AY 2026-27) | Central Govt (mirrored) | https://www.tataaia.com/blogs/tax-savings/detailed-guide-on-section-194ia-and-194ib-under-income-tax-act.html | Buyer of immovable property (sale consideration or stamp-duty value ≥ ₹50 lakh) deducts **1%** TDS. |
| 3 | Income-tax Act, 1961 — Section 194-IB (rent by individual/HUF, CURRENT) | Central Govt (mirrored) | https://www.bajajfinserv.in/section194ib-194ic-under-income-tax-act ; https://tax2win.in/guide/section-194i-tds-on-rent | Individuals/HUFs not liable to tax audit, paying rent >₹50,000/month, deduct TDS **once a year**. **Rate reduced from 5% to 2%, effective 1 October 2024.** |
| 4 | Income-tax Act, 1961 — Section 194M (contractual/professional/commission by individual/HUF, CURRENT) | Central Govt (mirrored) | https://www.stashfin.com/blogs/what-is-194m-of-income-tax-act | Threshold **₹50 lakh aggregate/year**; if exceeded, TDS applies to the **entire amount**, not just the excess. **Rate reduced from 5% to 2%, effective October 2024.** |
| 5 | Income-tax Act, 1961 — Section 194Q (purchase of goods, CURRENT) | Central Govt (mirrored) | https://getswipe.in/blog/article/section-194q-of-income-tax-act-applicability-tds-rate-examples-key-updates-for-2025 | Buyer with turnover >₹10 crore in the preceding year, purchasing goods from a resident seller where value >₹50 lakh in the year, deducts TDS; per the 2025 amendment framework, now the sole applicable TDS provision for such goods purchases (avoiding the historical 194Q-vs-206C(1H) overlap, itself now moot given 206C(1H)'s repeal, cross-referenced to `../tcs_compliance.md`). |
| 6 | Income-tax Act, 1961 — Section 194-O (e-commerce operator payments to resident participants, CURRENT) | Central Govt (mirrored) | https://www.terra-insight.com/insights/section-194o-tds-0-1-percent-current-rate-history-india/ ; https://taxgarden.in/blog/tds-on-ecommerce-payments-section-194o-393-guide-india-fy-2026-27 | Rate **0.1%** (reduced from 1%, effective 1 October 2024) of gross sale/service value facilitated. **Individual/HUF participant exemption**: no TDS if gross sales/services ≤₹5 lakh in the year, **provided PAN/Aadhaar furnished**; companies/firms/LLPs — no threshold, TDS from the first rupee. **5% rate if PAN/Aadhaar not furnished.** |
| 7 | Income-tax Act, 1961 — Section 194R (benefits/perquisites, CURRENT) | Central Govt (mirrored) | https://legalsuvidha.com/blog/cbdt-issues-guidelines-on-tds-under-section-194r-of-it-act-1961 | **10%** TDS on benefits/perquisites >₹20,000/recipient/year, given in connection with the recipient's business/profession, by any person **above the tax-audit threshold** (₹1 crore business / ₹50 lakh profession turnover in the preceding year). CBDT guidance: sales discounts are NOT benefits; free samples, sponsored trips, dealer capital assets, and influencer gifts ARE. |
| 8 | Income-tax Act, 1961 — Section 194S (virtual digital assets, CURRENT) | Central Govt (mirrored) | https://cleartax.in/s/tds-under-section-194s-of-income-tax-act ; https://disytax.com/section-194s-tds-virtual-digital-assets/ | **1%** TDS on VDA transfer consideration >₹10,000 in a year (aggregate). From FY 2025-26, VDA income is reported under a dedicated Schedule VDA in the ITR. |
| 9 | Income-tax Act, 2025 — Section 393 payment-code mapping for the above categories (CONFIRMED, multi-source) | Central Govt (mirrored) | https://blog.tdsman.com/2026/07/tds-on-cash-withdrawals-section-3933-section-194n/ ; https://blog.tdsman.com/2026/07/tds-on-purchase-of-goods-section-3931-section-194q/ ; https://onefinops.com/blog/section-194-to-393-tds-mapping-guide-fy-2026-27 ; https://thetaxcorp.in/article/tds-on-property-transactions-how-section-393-of-the-income-tax-act-2025 | **194N → Section 393(3)**; **194Q → Section 393(1)**; **194-IB → payment code 1007**; **194-IA → payment code 1010**; **194M → payment code 1025**; **194S (individual/HUF payer) → payment code 1036**; **194-O → Section 393(1), Sl. 8(v), payment code 1035** (rate confirmed unchanged at 0.1%). Independently corroborated across 5+ sources. |
| 10 | Income Tax Department — Section 194N cash-withdrawal current threshold/rate structure | Income Tax Department (via secondary aggregation) | https://cleartax.in/s/section-194n ; https://tdsguru.in/sections/194N.html | **ITR filers** (filed returns for the last 3 AYs): 2% TDS on cash withdrawal exceeding **₹1 crore**/year (aggregate, per payer bank/post office). **Non-filers**: 2% on ₹20 lakh–₹1 crore, 5% above ₹1 crore. **Co-operative societies**: threshold raised to **₹3 crore**. |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 11 | Motilal Oswal — Section 194N: TDS on Cash Withdrawals | https://www.motilaloswal.com/personal-finance/tax/section-194n-tds-implications-on-cash-withdrawal | Cross-check. |
| 12 | Bajaj Finserv — 194N of Income Tax Act | https://www.bajajfinserv.in/investments/section-194n-of-income-tax-act | Cross-check. |
| 13 | LegalKart — What Is Section 194IA & 194IB | https://www.legalkart.com/legal-blog/what-is-section-194ia-&-194ib-under-the-income-tax-act- | Cross-check. |
| 14 | Sndt.ac.in — TDS Rate Chart FY 2025-26 (AY 2026-27) | https://sndt.ac.in/pdf/downloads/fao-section/circular/2025/tds-tcs-chart-with-amendment.pdf | Institutional rate-chart cross-check (194-IB/194M rate reduction to 2%). |
| 15 | CalcGuru — TDS Rate Chart FY 2026-27 | https://calcguru.in/tds-rate-chart-fy-2026-27/ | Cross-check. |
| 16 | Adityabirlacapital — Section 194O: TDS on E-Commerce Transactions | https://www.adityabirlacapital.com/abc-of-money/section-194o-of-income-tax-act | Cross-check. |
| 17 | Ebizfiling — Section 194O of the Income Tax Act: TDS on E-Commerce | https://ebizfiling.com/blog/section-194o-of-income-tax-act/ | Cross-check. |
| 18 | Slideshare — TDS under Section 194R and 194S PDF | https://www.slideshare.net/slideshow/tdsundersection194rand194spdf/252019072 | Cross-check. |
| 19 | Busy.in — TDS on E-commerce & Crypto: Sections 194O & 194S | https://busy.in/tds/tds-on-e-commerce-transactions-virtual-digital-assets-cryptocurrency-in-india/ | Cross-check. |
| 20 | LoansJagat — 194S TDS – Virtual Digital Assets, Rate & Deduction Rules | https://www.loansjagat.com/tax/194s-tds | Cross-check. |
| 21 | Getswipe — Section 194Q of Income Tax Act | https://getswipe.in/blog/article/section-194q-of-income-tax-act-applicability-tds-rate-examples-key-updates-for-2025 | Cross-check, 194Q-vs-206C(1H) historical-overlap context. |
| 22 | TaxGarden — Section 194 → 393 TDS Mapping FY 2026-27 | https://onefinops.com/blog/section-194-to-393-tds-mapping-guide-fy-2026-27 | Payment-code cross-check. |
| 23 | Terra Insight — TDS Payment Code Lookup: New Income Tax Act 2025 | https://www.terra-insight.com/tools/tds-payment-code-lookup/ | Payment-code cross-check tool, used for cross-verification of codes 1007/1010/1025/1035/1036. |
| 24 | GimBooks — TDS on Cash Withdrawal: Section 194N Limits & Rules | https://www.gimbooks.com/blog/tds-on-cash-withdrawal/ | Cross-check. |

## Search queries run

1. "Section 194N 194-IA 194-IB 194M 194Q 194R 194S Income Tax Act 2025 new section number payment code cash withdrawal property purchase"
2. "Section 194-IA TDS property purchase 1% Section 194-IB rent individual 5% Section 194M contractor professional individual Rs 50 lakh threshold current rate 2026"
3. "Section 194N TDS cash withdrawal Rs 1 crore 2% rate 2025 2026 current threshold non-filer 20 lakh"
4. "Section 194R TDS benefits perquisites 10% Section 194S TDS virtual digital assets 1% crypto threshold 2025 2026 current"
5. ""Section 393" sub-section 194-IA 194-IB 194M 194Q 194R 194S Income Tax Act 2025 property rent professional purchase goods"
6. "Section 194-O TDS e-commerce operator participants 1% 0.1% Rs 5 lakh individual HUF threshold current 2025 2026 Section 393 payment code"

## Known limitations

- Direct WebFetch of official Income Tax Department or India Code bare-act text was not attempted for any of these sections, per this project's standing practice given established failure history with those domains; findings rest on convergent secondary-source corroboration.
- The **194Q-vs-194-O interaction** (a purchase transaction that could theoretically implicate both a buyer's 194Q obligation and a marketplace's 194-O obligation) was not independently, deeply researched — flagged as an open question for a future pass, consistent with `CLAUDE.md` §16's instruction not to over-research adjacent scenarios.
- Section 194R's exact list of what constitutes a "benefit or perquisite" beyond the headline examples (free samples, sponsored trips, dealer capital assets, influencer gifts — excluding sales discounts) was not exhaustively catalogued from the full CBDT guidelines (Circular No. 12/2022 and follow-ups) in this pass.
- Section 194S's TDS-vs-Section-115BBH (flat 30% VDA income tax) interaction, and the specific exchange-vs-peer-to-peer transaction responsibility split, were not independently, deeply researched.
- The precise Section 393 sub-clause/serial-number for 194-IA, 194-IB, 194M as distinct from their payment codes (i.e., which Sl. No. of Section 393's table each falls under, analogous to 194-O's confirmed "Sl. 8(v)") was not independently confirmed for each — only the payment codes themselves are confirmed.
- Section 194N's precise position within Section 393(3) (i.e., whether 393(3) is a single sub-section or itself contains further table entries) was not independently verified beyond the single confirmed mapping.
