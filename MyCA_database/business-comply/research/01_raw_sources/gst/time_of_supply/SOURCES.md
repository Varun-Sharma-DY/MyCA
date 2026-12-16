# Sources — GST Time of Supply

Research date: 2026-08-30. Procedure ID: `PROC-GST-033`.

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | CGST Act, 2017 — Section 12 (time of supply of goods) | Central Govt (mirrored) | https://www.aubsp.com/cgst-act-section-12-explained/ ; https://www.mastersindia.co/blog/time-of-supply-of-goods-cgst-act-section-12/ | Direct India Code/CBIC fetch not attempted (established failure history); cross-checked across 3 mirrors. |
| 2 | CGST Act, 2017 — Section 13 (time of supply of services) | Central Govt (mirrored) | https://taxguru.in/goods-and-service-tax/time-supply-services-section-13-cgst-act-2017.html ; https://consultease.com/section-13-of-cgst-act/ | |
| 3 | CGST Act, 2017 — Section 14 (change in rate of tax) | Central Govt — direct fetch attempted at `taxinformation.cbic.gov.in` per search-result listing, but not re-attempted via WebFetch (established domain failure history); cited via mirror instead | https://gstgyaan.com/section-14-time-of-supply-on-change-in-rate-of-tax ; https://www.lawspedia.in/guide-on-section-14-of-cgst-act | Two-out-of-three-events test (supply date, invoice date, payment date) relative to the rate-change date. |
| 4 | GST Council flyer — "Time of Supply in GST" | GST Council | https://gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/Time%20of%20supply%20in%20GST.pdf | Official explanatory flyer, cited via search-result snippet; direct PDF fetch not attempted this pass. |
| 5 | Notification No. 66/2017-Central Tax, dated 15-11-2017 | CBIC | https://www.taxtmi.com/notifications?id=122725 | Exempts all registered persons (other than composition taxpayers) from paying GST on advances received for **supply of goods** — GST on such advances becomes payable only at invoice time. Does **not** extend to services or to composition taxpayers. Currently active per all sources checked; no superseding notification found in this pass. |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 6 | Masters India — Time of Supply of Services | https://www.mastersindia.co/blog/time-supply-services-section-13-cgst-act/ | Continuous-supply-of-services rule cross-check. |
| 7 | GST Gyaan — Compiler on Section 12 (goods) | https://gstgyaan.com/compiler-on-section-12-time-of-supply-of-goods | Cross-check. |
| 8 | GST Gyaan — Compiler on Section 13 (services) | https://gstgyaan.com/compiler-on-section-13-time-of-supply-of-services | Cross-check. |
| 9 | VATupdate — Understanding Time of Supply of Services | https://www.vatupdate.com/2024/01/03/understanding-the-time-of-supply-of-services-under-cgst-sgst-act/ | Cross-check. |
| 10 | Rajdhani College (academic mirror) — Time of Supply of Goods PDF | https://rajdhanicollege.ac.in/admin/ckeditor/ckfinder/userfiles/files/Time%20of%20Supply.pdf | Consolidated cross-check. |
| 11 | CA Kishan Kumar — "TIME OF SUPPLY" (Divyastra series PDF) | https://cakishankumar.com/wp-content/uploads/2022/09/GST-Divyastra-Ch-5-Time-of-Supply-R.pdf | Consolidated cross-check across Sections 12–14, vouchers, residual provisions. |
| 12 | TaxGuru — Time of Supply Section 12 to Section 14 | https://taxguru.in/goods-and-service-tax/time-supply-section-12-section-14-cgst-act.html | Cross-check on RCM time-of-supply-for-goods sub-rule. |
| 13 | TaxGuru — Time of Supply Section 14, Impact of Tax Rate Changes | https://taxguru.in/goods-and-service-tax/time-of-supply-section-14-cgst-act-impact-tax-rate-changes.html | Section 14 two-of-three-events test detail. |
| 14 | TaxTMI — Change in Rate of Tax (Section 14) | https://www.taxtmi.com/manuals?id=1916 | Cross-check. |
| 15 | Vakilsearch — Time of Supply under GST in India 2026 | https://vakilsearch.com/article/time-of-supply-under-gst/ | General 2026 cross-check. |
| 16 | TaxBuddy — GST on Advance Received | https://www.taxbuddy.com/blog/gst-on-advance-received | Notification 66/2017-CT cross-check. |
| 17 | CaptainBiz — Is GST Payable On Advance Payment Received for Goods | https://www.captainbiz.com/blogs/is-gst-payable-on-advance-payments/ | Cross-check, confirms services still taxed on advance receipt. |
| 18 | TaxWink — How to pay GST on advances for supply of goods or services | https://www.taxwink.com/blog/gst-on-advances-under-gst | Cross-check. |
| 19 | DisyTax — Treatment of Advance Received under GST | https://disytax.com/treatment-of-advance-received-under-gst/ | Cross-check. |
| 20 | GST Doctor — GST on Advances Received for Services | https://gstdoctor.com/articles/gst-on-advances-received-for-services-l1m8mess | Confirms services remain taxable on advance receipt (no equivalent exemption to Notification 66/2017). |
| 21 | Indian Tax Update — Section 12 FAQ Guide with 2025 Updates | https://indiantaxupdate.com/blog/view/section-12-time-of-supply-of-goods-under-the-gst-act--an-faq-guide-with-2025-updates | Recency cross-check. |

## Search queries run

1. "GST time of supply goods Section 12 CGST Act invoice date payment date earliest of removal"
2. "GST time of supply services Section 13 CGST Act invoice within 30 days payment date continuous supply"
3. "time of supply change in tax rate Section 14 CGST Act vouchers Section 12(4) 13(4) residual"
4. "time of supply advance payment goods GST notification 66/2017 exemption manufacturers no longer applicable"

## Known limitations

- Direct WebFetch of India Code/CBIC bare-act text was not attempted, per this project's established failure history; text cross-checked across 3+ independent mirrors for each section.
- RCM-specific time-of-supply detail (Sections 12(3)/13(3), the RCM sub-rules) is cross-referenced to `../rcm/SOURCES.md` (already researched in this same task) rather than re-derived independently here — this file focuses on the **forward-charge** goods/services rules, Section 14 rate-change rules, and vouchers/residual provisions.
- Continuous-supply-of-goods time-of-supply mechanics (as distinct from continuous supply of services, which is covered) were not separately, exhaustively researched — flagged as an open question.
- Associated-enterprises / import-of-service-specific time-of-supply nuance (Section 13(3) proviso for related-party transactions) was identified in passing but not independently deep-researched — flagged as an open question.
