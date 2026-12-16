# Sources — GST Reverse Charge Mechanism (RCM)

Research date: 2026-08-30. Procedure ID: `PROC-GST-031`.

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | CGST Act, 2017 — Section 9(3), 9(4), 9(5) | Central Govt (mirrored) | https://www.aubsp.com/cgst-act-section-9-explained/ ; https://www.weandgst.in/section-9-3-cgst-act-explained/ | Bare-act text cross-checked across mirrors; direct CBIC/India Code fetch not attempted (established failure history). |
| 2 | Notification No. 4/2017-Central Tax (Rate) | CBIC | (referenced via secondary aggregation — see Known Limitations) | RCM-notified **goods** list (cashew nuts, bidi wrapper leaves, tobacco leaves, silk yarn, used vehicles/scrap from government, priority-sector lending certificates, raw cotton, supply of lottery). |
| 3 | Notification No. 13/2017-Central Tax (Rate), dated 28-06-2017 | CBIC | https://cbic-gst.gov.in/hindi/pdf/central-tax-rate/Notification13-CGST.pdf ; https://d23z1tp9il9etb.cloudfront.net/download/gstlaw/NOTIFICATION%20NO.%2013_2017-CENTRAL%20TAX%20(RATE)1724408472.pdf ; state-mirrored copy at https://www.tgct.gov.in/tgportal/Docs/Notifications/TGST/Updated%20TGST%20Rates,%202017%2013-2017-CT(R).pdf | RCM-notified **services** list (GTA, legal/arbitral, sponsorship, government services, director, insurance/recovery agent, renting of immovable property, copyright transfer, security services). Direct CBIC-domain fetch not re-attempted; state-portal mirror and archive-CDN mirror cross-checked instead. |
| 4 | Notification No. 07/2019-Central Tax (Rate) | CBIC | (referenced via secondary summary) | Current, narrowed scope of Section 9(4) — real-estate promoters only (cement from unregistered suppliers; shortfall below 80% registered-procurement threshold). |
| 5 | Notification No. 06/2024-Central Tax (Rate), dated 08-10-2024, effective 10-10-2024 | CBIC | https://www.cashflo.io/magazine/metal-scrap-brought-under-rcm-gst-cgst-rate-notification-dated-08-10-2024 ; https://semantictaxgen.in/gst-under-rcm-on-metal-scrap/ | RCM on metal scrap (Chapters 72–81) from unregistered to registered persons. |
| 6 | CGST Rules, 2017 — Rule 47A (effective 01-11-2024) | Central Govt | https://irisgst.com/rcm-time-of-supply-rule-changes-effective-from-1st-november-2024/ ; https://taxguru.in/goods-and-service-tax/rcm-time-supply-rules-effective-1st-november-2024.html | 30-day self-invoice deadline; cross-referenced from `../invoicing/SOURCES.md` where already partially covered — used here for the RCM-specific angle. |
| 7 | CGST Act — Sections 12(3), 13(3) (time of supply, RCM) | Central Govt (mirrored) | https://carajput.com/blog/self-invoicing-time-of-supply-for-suppliers-under-rcm/ | Earliest-of test: payment date / 60 days from invoice / date of receipt-in-books, per the amended framework. |
| 8 | CGST Act — Section 9(5) (e-commerce operator deemed-supplier liability) | Central Govt (mirrored) | https://cleartax.in/s/gst-on-notified-services-ecommerce-operators-95 | Cab/restaurant-aggregator/housekeeping notified categories. |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 9 | ClearTax — All about RCM under GST | https://cleartax.in/s/reverse-charge-gst | General framework cross-check. |
| 10 | TaxGuru — Services covered under RCM | https://taxguru.in/goods-and-service-tax/services-covered-reverse-charge-mechanism-rcm-gst.html | Notification 13/2017 service-list cross-check. |
| 11 | GSTHero — RCM Payment Voucher Procedure | https://gsthero.com/blog/reverse-charge-mechanism-under-gst-preparation-of-payment-voucher/ | Payment-voucher (Section 31(3)(g)) mechanics. |
| 12 | InvoiceDataExtraction — India GST RCM Self-Invoice Rules | https://invoicedataextraction.com/blog/india-gst-reverse-charge-rcm-self-invoice | Self-invoicing/Rule 47A cross-check. |
| 13 | GSTHero — RCM 20 FAQs | https://gsthero.com/blog/reverse-charge-mechanism-rcm-under-gst-20-toughest-faqs-answered/ | ITC/cash-ledger-only payment cross-check. |
| 14 | Ginesys — New RCM Liability & ITC Statement | https://www.ginesys.in/blog/new-rcm-liability-itc-statement | GST-portal RCM Liability/ITC statement (reconciles GSTR-3B 3.1(d) vs. 4A(2)/4A(3)). |
| 15 | Pice — Step-by-Step Guide For RCM Entry In GSTR-3B | https://piceapp.com/blogs/rcm-entry-in-gstr-3b/ | GSTR-3B Table 3.1(d)/4A(3) reporting mechanics. |
| 16 | DisyTax — RCM on Import of Services | https://disytax.com/rcm-on-import-of-services/ | Import-of-services RCM/IGST specifics. |
| 17 | TaxGuru — RCM for construction inputs from unregistered persons | https://taxguru.in/goods-and-service-tax/rcm-purchase-input-goods-services-construction-project-unregistered-person.html | Section 9(4) real-estate 80% threshold mechanics. |
| 18 | Voice of CA — Demystifying Section 9(4) | https://www.voiceofca.in/storage/document/Parulji_Article_DemistifyingRCM.pdf | Section 9(4) historical-vs-current scope cross-check. |
| 19 | ClearTax — GST on notified services by e-commerce operators u/s 9(5) | (same as #8) | Section 9(5) mechanics, threshold-exemption-for-actual-supplier point. |
| 20 | StudyCafe — List of E-commerce Services Notified Under Section 9(5) | https://studycafe.in/list-of-e-commerce-services-notified-under-section-95-of-gst-act-371686.html | Section 9(5) category cross-check. |
| 21 | VJM Global — TDS and GST Under RCM on Metal Scrap | https://www.vjmglobal.com/blog/tds-and-gst-under-rcm-on-supply-of-metal-scrap | Metal scrap RCM + parallel 2% TDS mechanics cross-check. |
| 22 | CAclubindia — Steel Scrap RCM & TDS | https://www.caclubindia.com/articles/reverse-charge-mechanism-rcm-on-steel-scrap-53539.asp | Cross-check. |
| 23 | TaxAJ — GST RCM Checker 2026 | https://www.taxaj.com/gst-rcm-checker | General cross-check. |
| 24 | IncorpX — RCM Under GST 2026 Updated List | https://www.incorpx.io/blog/rcm-under-gst-2026-updated-list-goods-services | Consolidated current-list cross-check. |

## Search queries run

1. "GST reverse charge mechanism Section 9(3) 9(4) CGST Act notified goods services list 2026"
2. "RCM notified services list GTA legal services director sponsorship notification 13/2017 central tax rate"
3. "RCM self invoicing payment voucher Rule 46 47A time of supply reverse charge Section 12(3) 13(3)"
4. "import of services reverse charge GST ITC RCM GSTR-3B table 3.1(d) 4A(3) reporting"
5. "Section 9(4) RCM unregistered supplier real estate promoter cement notification current applicability 2026"
6. "Section 9(5) e-commerce operator deemed supplier RCM cab services restaurant housekeeping"
7. "RCM metal scrap notification 2024 new category interest late payment RCM cash ledger only"

## Known limitations

- Notification 4/2017-CT(Rate)'s (RCM goods) complete current text was not independently fetched — the goods list here is assembled from secondary aggregation and is **not guaranteed exhaustive**; flagged `REQUIRES VERIFICATION`.
- Notification 13/2017-CT(Rate)'s complete current, amended text (with all subsequent amending notifications folded in) was not independently fetched in full; the service-category list is cross-checked across 3 sources but individual entry conditions (e.g., exact "business entity" recipient thresholds for legal services) are `REQUIRES VERIFICATION`.
- `taxinformation.cbic.gov.in`/`cbic-gst.gov.in` direct WebFetch was not attempted, per this project's established failure history; a Hindi-language CBIC PDF mirror and a state-portal mirror were used instead for citation purposes only, not fetched.
- RCM's interaction with Composition Scheme is cross-referenced from `../composition_scheme/SOURCES.md`, not re-researched here.
- The e-invoicing/self-invoicing document-numbering interplay is cross-referenced to `../invoicing/SOURCES.md`, not duplicated.
