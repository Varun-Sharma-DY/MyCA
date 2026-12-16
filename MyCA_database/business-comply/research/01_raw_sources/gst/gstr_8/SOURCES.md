# Raw Source Index — GSTR-8 (Return for GST TCS by E-Commerce Operators)

Research conducted 2026-08-27. Per `CLAUDE.md` §9, source URLs and structured metadata are stored (no document warranted a local copy). No direct WebFetch was attempted on a GSTR-8-specific primary page this pass. Tier scheme (T1–T5) as defined in `ENTITY_TYPES.md`/`REGISTRATION_UNIVERSE.md`.

## Primary / official sources (Tier 1–2)

| # | Source title | Authority | Type | URL | Date accessed | Tier | Access method | Supports |
|---|---|---|---|---|---|---|---|---|
| 1 | Pre-conditions of Filing Form GSTR-8 | GST Portal (tutorial.gst.gov.in) | Official FAQ page | https://tutorial.gst.gov.in/userguide/returns/FAQs_GSTR-8.htm | 2026-08-27 | T1/T2 | Referenced via search-result description; not independently fetched in full in this pass | Filing prerequisites |
| 2 | Manual > Form GSTR-8 | GST Portal (tutorial.gst.gov.in) | Official user manual | https://tutorial.gst.gov.in/userguide/returns/Manual_GSTR-8.htm | 2026-08-27 | T1/T2 | Referenced via search-result description; not independently fetched | Filing workflow/mechanics, table structure |
| 3 | Guide on Section 52 of the CGST Act - Collection of Tax at Source (TCS) under GST | GST Gyaan (quoting Section 52 text) | Primary-section explainer | https://gstgyaan.com/section-52-collection-of-tax-at-source-tcs-under-gst | 2026-08-27 | T4 (secondary explainer of a T1 provision) | Referenced via search-result description | Section 52 legal basis |
| 4 | Circular No. 246/03/2025-GST | CBIC | Official circular (PDF) | https://cbic-gst.gov.in/pdf/cir-cgst-246-03-2025.pdf | 2026-08-27 | T1 | Referenced via search-result description only; **not independently fetched** — `cbic-gst.gov.in` has failed direct fetch in every prior attempt in this project; not re-attempted here | Cited in connection with the GSTR-8 interest-waiver relief measure — exact scope not independently confirmed, see "Known limitations" |
| 5 | CGST Notification No. 15/2024-Central Tax, dated 10 July 2024 | CBIC (cited via secondary sources) | Notification (cited via secondary quotation) | Not independently fetched from a primary CBIC notification archive URL in this pass | 2026-08-27 | T1 (cited via secondary quotation) | Not directly fetched | Anchors the TCS rate reduction from 1% to 0.5%, effective 10 July 2024 |

## Secondary sources (Tier 3–5)

| # | Source title | Organization | URL | Tier | Supports |
|---|---|---|---|---|---|
| 6 | GSTR 8: Meaning, Due Date, Eligibility & Filing Process | 5paisa | https://www.5paisa.com/stock-market-guide/tax/gstr-8 | T4 | General overview, cross-checked across most claims |
| 7 | GST Returns for E-Commerce Operators - GSTR-8, TCS & Filing | Patron Accounting | https://www.patronaccounting.com/gst-returns-for-e-commerce-operator | T4 | Corroborates #6 |
| 8 | GSTR-8 Return: Filing Guide for E-commerce TCS Collectors | DisyTax | https://disytax.com/gstr-8-return-filing-ecommerce-tcs/ | T4 | General overview |
| 9 | GSTR-8 Filing Guide 2026: Meaning, Due Dates and Compliance | TaxOSmart | https://www.taxosmart.com/blogsv2/blogDetails/gstr-8-filing-guide-2026-meaning-due-dates-and-compliance | T4 | Due date, compliance overview |
| 10 | GST Compliance for E-commerce Operators: Section 52 & TCS Guide | ITRnGST | https://itrngst.com/guides/gst/gst-compliance-for-ecommerce-operators-section-52/ | T4 | Legal framework overview |
| 11 | GST on E-Commerce Operators India 2026: TCS, GSTR-8, and Seller Guide | Tax Garden | https://taxgarden.in/blog/gst-on-ecommerce-operators-tcs-section-52-india-2026 | T4 | Corroborates #10 |
| 12 | Tax Collected At Source (TCS) Under Goods and Services Tax | ClearTax | https://cleartax.in/s/tcs-under-goods-and-services-tax | T4 | General overview, TCS calculation |
| 13 | GST TCS on payment of goods and services | Microsoft Learn (Dynamics 365 India localization docs) | https://learn.microsoft.com/en-us/dynamics365/finance/localizations/india/ind-gst-tcs-payment | T3/T4 (vendor technical documentation) | Calculation mechanics, ERP-implementation framing |
| 14 | TCS (Tax Collected At Source) - Everything You Need To Know | EasyEcom | https://easyecom.io/blog/tax-collected-at-source | T4 | General overview |
| 15 | TCS Under Section 52 GST: The 0.5% Marketplace Rule | Patron Accounting | https://www.patronaccounting.com/blog/tcs-section-52-ecommerce-gst-explained | T4 | Rate detail, effective date |
| 16 | TCS Under GST with Example | Tally Solutions | https://tallysolutions.com/gst/gst-impact-on-tcs/ | T3/T4 (vendor official documentation) | Calculation worked example |
| 17 | TCS on Ecommerce Under GST: Rate, Rules & Compliance | DisyTax | https://disytax.com/tcs-on-ecommerce-under-gst/ | T4 | Corroborates #15 |
| 18 | TCS in GST u/s 52 | TaxTMI | https://www.taxtmi.com/forum/issue?id=119957 | T4 | Section 52 discussion |
| 19 | Electronic commerce operator under GST | TaxGuru | https://taxguru.in/goods-and-service-tax/electronic-commerce-operator-gst.html | T4 | Section 2(45) ECO definition |
| 20 | Decoding E-Commerce Operators from GST perspective | TaxGuru | https://taxguru.in/goods-and-service-tax/decoding-e-commerce-operators-gst-perspective.html | T4 | Corroborates #19 |
| 21 | Demystifying GST on E-Commerce: What Every Seller & Operator Must Know | TaxGuru | https://taxguru.in/goods-and-service-tax/demystifying-gst-e-commerce-seller-operator.html | T4 | ECO vs. ordinary-seller distinction |
| 22 | E-Commerce Operators under GST | Masters India | https://www.mastersindia.co/blog/e-commerce-operators-under-gst/ | T4 | Corroborates #19/21 |
| 23 | E-Commerce Operator (ECO) under GST – Short Summary | TaxGuru | https://taxguru.in/chartered-accountant/e-commerce-operator-eco-gst-short-summary.html | T4 | Corroborates #19 |
| 24 | Taxability Under GST for E-Commerce Sale of Services | RJA (carajput.com) | https://carajput.com/blog/taxability-under-gst-for-e-commerce-sale-of-services/ | T3/T4 (CA-firm authored) | Services-sector ECO treatment |
| 25 | E-Commerce: Understanding the Implications of GST on E-Commerce Businesses and Online Marketplaces | Mehta & Mehta | https://www.mehtandmehta.com/post/e-commerce-understanding-the-implications-of-gst-on-e-commerce-businesses-and-online-marketplaces | T3/T4 (law-firm authored) | General overview |
| 26 | GST on E-Commerce: A Seller & Operator's Guide | CAclubindia | https://www.caclubindia.com/articles/demystifying-gst-on-ecommerce-what-every-seller-and-operator-must-know-53548.asp | T3/T4 | Corroborates #21 |
| 27 | GSTR-8: Return Filing, Format, Eligibility and Rules | ClearTax | https://cleartax.in/s/gstr-8-gst-return | T4 | General overview, cross-checked across most claims |
| 28 | GSTR 8 - Due Date, Format, Return Filing, Late Fees | Bajaj Finance | https://www.bajajfinserv.in/gstr-8-filing-process | T4 | Corroborates #27 |
| 29 | GST Late Fees and Penalties: Rate Chart 2026 | IncorpX | https://www.incorpx.io/blog/gst-late-fees-penalties-rate-chart-2026 | T4 | Cross-form late-fee comparison |
| 30 | GSTR 8 Filing Due Dates | CA Portal (SAG Infotech) | https://caportal.saginfotech.com/blog/gstr-8-return-filing-due-date/ | T4 | Due date |
| 31 | CBIC Waives Interest on Delayed GSTR-8 Filing for E-Commerce Operators | IndiaFilings | https://www.indiafilings.com/learn/cbic-waives-interest-for-non-filing-of-gstr-8-by-prescribed-e-commerce-operators | T4 | Narrow, conditional interest-waiver relief measure |
| 32 | GST: Govt waives Interest for Non-Filing of GSTR-8 by Prescribed E-Commerce Operators | Taxscan | https://www.taxscan.in/gst-govt-waives-interest-for-non-filing-of-gstr-8-by-prescribed-e-commerce-operators/182010/ | T4 | Corroborates #31 |
| 33 | GST Notification CT 08/2022 to Waive-off Interest for GSTR 8 Non-Filing | SAG Infotech | https://blog.saginfotech.com/gst-notification-ct-08-2022-waive-off-interest-gstr-8 | T4 | Earlier, separate instance of a similar relief measure — suggests this type of narrow waiver has recurred more than once |
| 34 | TCS on Sale of Goods under Section 206C(1H) with FAQs | TaxGuru | https://taxguru.in/income-tax/tcs-sale-goods-section-206c1h-faqs.html | T4 | Income Tax TCS — used only for disambiguation from GST TCS |
| 35 | TCS under Section 206C(1H) on e-Invoicing: Rate, Applicability, Due Date, Example | ClearTax | https://cleartax.in/s/tcs-section-2061h-finance-act-2020-e-invoicing-gst | T4 | Corroborates #34; confirms Section 206C(1H)'s repeal effective 1 April 2025 |
| 36 | Section 206C of Income Tax Act - TCS on e-Invoicing | Tax2Win | https://tax2win.in/guide/section-206c-tax-collection-at-source-tcs | T4 | Corroborates #34 |
| 37 | Report TCS in GSTR1: Income Tax & GST Guide | CAclubindia | https://www.caclubindia.com/articles/reporting-tcs-under-income-tax-in-gstr-1-43317.asp | T3/T4 | Interaction (not merger) between income-tax TCS and GST invoice reporting |

## Search queries run

1. GSTR-8 GST TCS Section 52 e-commerce operator who must collect due date current
2. GST TCS rate 0.5 percent net value taxable supplies calculation formula
3. GSTR-8 vs income tax TCS section 206C(1H) difference distinguish separate systems
4. e-commerce operator definition GST Section 2(45) vs ordinary seller using platform
5. GSTR-8 late fee penalty interest e-commerce operator current 2026
6. GSTR-8 table structure required fields supplies made through operator supplies returned amendment
7. CBIC waives interest delayed GSTR-8 e-commerce operators notification circular

## Known limitations of this raw-source layer

1. **No direct WebFetch was attempted on a GSTR-8-specific page.** The official `tutorial.gst.gov.in` GSTR-8 FAQ/Manual pages (#1/#2) were identified via search but not independently fetched — a coverage gap of opportunity, not a known access failure.
2. **`cbic-gst.gov.in` was not re-attempted** for Circular 246/03/2025-GST (#4) or the CGST Notification 15/2024-CT primary text, per the standing project practice of not re-attempting domains that have failed in every prior attempt across this project. The interest-waiver relief measure's **precise current scope and conditions** (which specific e-commerce operators, which specific filing periods) were not independently confirmed beyond the general "technical-glitch, tax-already-deposited" framing found across 2 secondary sources — flagged `REQUIRES VERIFICATION`. A separate, earlier such waiver (#33, "CT 08/2022") suggests this may be a recurring type of narrow relief rather than a single standing rule — treated as historical/conditional context, not a general "GSTR-8 has no interest" rule.
3. **The Table 3/Table 4 GSTR-8 structure** (supplies attracting TCS; amendments) and the amendment-frequency-limit detail (a "once only unless rejected" rule from one source, apparently superseded by an "unlimited amendments" description from another within the same search result) were not fully reconciled in this pass — flagged `REQUIRES VERIFICATION` in the extraction rather than asserted as settled.
4. **Income Tax TCS sources (#34–37)** were used only for disambiguation purposes (confirming GST TCS/Section 52 and Income Tax TCS/Section 206C are separate systems) and not as authority for any GST-TCS-specific claim.
