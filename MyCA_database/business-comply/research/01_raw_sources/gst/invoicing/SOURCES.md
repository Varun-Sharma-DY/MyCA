# Raw Source Index — GST Invoicing, Credit Notes & Debit Notes

Research conducted 2026-08-28. Per `CLAUDE.md` §9, source URLs and structured metadata are stored (no document warranted a local copy). This procedure is explicitly distinguished from, and cross-references without duplicating, `../../02_procedures/gst/E-Invoicing.md`. No direct WebFetch was attempted on an invoicing-specific primary page this pass. Tier scheme (T1–T5) as defined in `ENTITY_TYPES.md`/`REGISTRATION_UNIVERSE.md`.

## Primary / official sources (Tier 1–2)

| # | Source title | Authority | Type | URL | Date accessed | Tier | Access method | Supports |
|---|---|---|---|---|---|---|---|---|
| 1 | Rule 46 | CBIC (taxinformation.cbic.gov.in) | Primary rule text repository | https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html | 2026-08-28 | T1 | Not directly fetched — this domain has failed direct fetch in every prior attempt across this project; not re-attempted here | Rule 46 mandatory tax-invoice particulars |
| 2 | Section 31 | CBIC (taxinformation.cbic.gov.in) | Primary Act text repository | https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html | 2026-08-28 | T1 | Not directly fetched, same domain limitation | Section 31 legal basis (invoice/bill of supply/vouchers) |
| 3 | Time of supply in GST (official flyer) | GST Council | Official flyer (PDF) | https://gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/Time%20of%20supply%20in%20GST.pdf | 2026-08-28 | T1/T2 | Referenced via search-result description; not independently fetched in full in this pass | Time-of-supply/time-of-issue context |

## Secondary sources (Tier 3–5)

| # | Source title | Organization | URL | Tier | Supports |
|---|---|---|---|---|---|
| 4 | Tax Invoice under GST \| Section 31 \| CGST Act 2017 | TaxGuru | https://taxguru.in/goods-and-service-tax/tax-invoice-gst-section-31-cgst-act-2017.html | T4 | General overview, cross-checked across most claims |
| 5 | Tax Invoice Requirements Under Section 31 of CGST Act & GST Rule 46 | TaxGuru | https://taxguru.in/goods-and-service-tax/tax-invoice-requirements-section-31-cgst-act-gst-rule-46.html | T4 | Corroborates #4 |
| 6 | Particulars of tax invoice [Section 31(1) & (2) read with Rule 46 of CGST] | TaxManagementIndia (quoting Rule 46 text) | https://www.taxmanagementindia.com/visitor/detail_manual.asp?ID=2755 | T4 | Corroborates #1 |
| 7 | GST Invoice Mandatory Fields Audit Checklist Under Rule 46 | GimBooks | https://www.gimbooks.com/blog/gst-invoice-mandatory-fields-rule-46-checklist/ | T4 | Corroborates #1 |
| 8 | GST Invoice Format: 16 Mandatory Fields (Rule 46) — 2026 | ZapInvoice | https://zapinvoice.in/blog/gst-invoice-format-requirements | T4 | Corroborates #1 |
| 9 | GST Invoice Rules: Mandatory Fields, Format, Time Limits, and E-Invoice Requirements (2026) | Tax Garden | https://taxgarden.in/blog/gst-invoice-rules-format-mandatory-fields-e-invoice-india-2026 | T4 | Corroborates #1; e-invoicing cross-reference |
| 10 | Mandatory Fields of GST Tax Invoice: Rule 46 Explained | The Learn Notes | https://thelearnnotes.com/blog/mandatory-fields-of-gst-tax-invoice-rule-46-explained | T4 | Corroborates #1 |
| 11 | Section 31 of the CGST Act: Rules for Issuing GST Invoices in India | TaxBuddy | https://www.taxbuddy.com/blog/section-31-of-the-cgst-act | T4 | Corroborates #4 |
| 12 | Section 31 of CGST Act: Tax Invoice under GST | ClearTax | https://cleartax.in/s/section-31-of-cgst-act | T4 | Corroborates #4 |
| 13 | Time of Supply of Goods & Services | H N A & Co LLP (CA Madhukar N Hiregange) | https://hnallp.com/assets/articles/4.Time-of-Supply_article_May-2017.pdf | T3/T4 (CA-authored) | Time-of-supply detail |
| 14 | Managing the Time Limit to Issue Invoice under GST | Taxilla | https://www.taxilla.com/gst-invoice-time-limit-guide | T3/T4 | Corroborates #4 |
| 15 | Section 31 - Tax invoice, Bill of supply, E-invoice, Revised invoice, Consolidated invoice, Voucher etc | GST Gyaan (quoting Section 31 text) | https://gstgyaan.com/section-31-Tax-invoice-Bill-of-supply-E-invoice-Revised-invoice-Consolidated-invoice-Voucher-etc | T4 | Section 31 legal basis |
| 16 | CGST Section 31: Tax Invoice Rules Explained | FylFlix | https://fylflix.wfyi.ai/blogs/comprehensive-overview-tax-invoice-regulations-cgst-act-section-31 | T4 | Corroborates #4 |
| 17 | CGST Act Section 31: Tax Invoice Rules, Components, Timelines & Compliance | WFYI | https://blogs.wfyi.ai/articles/cgst-act-section-31-tax-invoice-rules-timelines-components-and-compliance | T4 | Corroborates #4/16 |
| 18 | GST Section 31: Tax Invoice Rules, Timelines, Formats & Exceptions Explained | AUBSP | https://www.aubsp.com/cgst-act-section-31-explained/ | T4 | Corroborates #4 |
| 19 | Rule 51 - Refund voucher | CGGST (mirrored rule text) | https://www.cggst.com/rule-51 | T2/T4 (state government mirror) | Rule 51 refund-voucher primary text |
| 20 | Payment voucher (Rule 52) | CGGST (mirrored rule text) | https://www.cggst.com/rule-52 | T2/T4 (state government mirror) | Rule 52 payment-voucher primary text |
| 21 | Bill of supply (Rule 49) | CGGST (mirrored rule text) | https://www.cggst.com/rule-49 | T2/T4 (state government mirror) | Rule 49 bill-of-supply primary text |
| 22 | Transportation of goods without issue of invoice (Rule 55) | CGGST (mirrored rule text) | https://www.cggst.com/rule-55 | T2/T4 (state government mirror) | Delivery challan (already cross-referenced from `../itc_04/SOURCES.md`) |
| 23 | Rule 50 of CGST Rules – Receipt voucher | StudyCafe | https://studycafe.in/rule-50-cgst-rules-receipt-voucher-16458.html | T4 | Rule 50 receipt-voucher detail |
| 24 | Rule 51 GST - Refund voucher | Teachoo | https://www.teachoo.com/6462/2155/Rule-51-GST---Refund-voucher/category/Chapter-6-Tax-Invoice--Credit-and-Debit-Notes-Rules-(Rule-46-to-56)/ | T4 | Corroborates #19 |
| 25 | Rule 52 of CGST Rules - Payment voucher | StudyCafe | https://studycafe.in/rule-52-cgst-rules-payment-voucher-16465.html | T4 | Corroborates #20 |
| 26 | Rule 50 of the CGST Rules - Receipt voucher | GST Gyaan | https://gstgyaan.com/rule-50-of-the-cgst-rules-receipt-voucher | T4 | Corroborates #23 |
| 27 | Tax invoice or bill of supply to accompany transport of goods (Rule 55A) | CGGST (mirrored rule text) | https://www.cggst.com/rule-55a | T2/T4 (state government mirror) | Rule 55A (accompanying-document requirement) |
| 28 | GST INDIA Biz — Rule 52 Payment voucher | GST India Biz | https://gstindia.biz/rules/1-cgst-rules/rule/67-rule-52-payment-voucher | T2/T4 | Corroborates #20/25 |
| 29 | Section 34: Understanding Credit Notes in GST | TaxGuru | https://taxguru.in/goods-and-service-tax/section-34-understanding-credit-notes-gst.html | T4 | General overview, cross-checked across most claims |
| 30 | Time limit under various scenarios for availment of GST Credit | TaxTMI | https://www.taxtmi.com/article/detailed?id=9392 | T4 | Credit-note time-limit context |
| 31 | Section 34 - Circumstance for issue of credit notes or debit notes, its time limit and contents | GST Gyaan (quoting Section 34 text) | https://gstgyaan.com/section-34-circumstance-for-issue-of-credit-notes-or-debit-notes-its-time-limit-and-contents | T4 | Section 34 legal basis |
| 32 | Conditional Nature of Credit Notes under Section 34 of the CGST Act | LinkedIn (Hasthavaram) | https://www.linkedin.com/pulse/conditional-nature-credit-notes-under-section-34-cgst-hasthavaram | T4 | Corroborates #29 |
| 33 | Credit & Debit Notes Under GST: Section 34 Rules (2026 Guide) | GST Consultancy | https://gstconsultancy.com/blog/credit-debit-notes-gst-section-34 | T4 | Corroborates #29 |
| 34 | What Is a Debit Note vs Credit Note under GST Section 34: Indian Reference | Terra Insight | https://www.terra-insight.com/insights/what-is-debit-note-credit-note-section-34-glossary/ | T4 | Credit-note/debit-note distinction |
| 35 | Credit Note in GST: 2026 Rules, Time Limits, and Compliance Guide | Stashfin | https://www.stashfin.com/blogs/credit-note-in-gst | T4 | Corroborates #29 |
| 36 | GST Debit Note and Credit Note: Section 34 Rules | Tax Garden | https://taxgarden.in/blog/gst-debit-note-credit-note-section-34-rules-india-2026 | T4 | Corroborates #29/34 |
| 37 | Analysis of Amendment to Section 34(2) of CGST Act, 2017 in Finance Bill, 2025 | TaxGuru | https://taxguru.in/goods-and-service-tax/analysis-amendment-section-34-2-cgst-act-2017-finance-bill-2025.html | T4 | **Central finding source** — the October 2025 recipient-ITC-reversal precondition for supplier's credit-note-based liability reduction |
| 38 | GST - Discount Schemes and Credit Notes changes by Budget 2026 | Lexology | https://www.lexology.com/library/detail.aspx?g=22d7198d-3353-49b7-b9bd-62babc8c1dbd | T3/T4 (legal-publication) | Corroborates #37 |
| 39 | Credit Issued under Section 34 of CGST Act & Customer ITC Reversal | TaxGuru | https://taxguru.in/goods-and-service-tax/credit-issued-section-34-cgst-act-customer-itc-reversal.html | T4 | Corroborates #37 |
| 40 | No requirement to reverse of ITC in case of a Financial Credit Note & no GST liability on recipient in such cases | TaxGuru | https://taxguru.in/goods-and-service-tax/requirement-reverse-itc-case-financial-credit-note-gst-liability-recipient-cases.html | T4 | Financial/commercial credit-note exception — Circular 251/08/2025-GST |
| 41 | New GST Rule Links Credit Notes, Bad Debts & ITC | TaxGuru | https://taxguru.in/income-tax/new-gst-rule-links-credit-notes-bad-debts-itc.html | T4 | Corroborates #37 |
| 42 | GST Credit Note After ITC Reversal - Liability & GSTR-3B Treatment Explained | CAclubindia (forum) | https://www.caclubindia.com/forum/credit-note-received-against-reversal-of-itc-on-earlier-return-615149.asp | T5 (forum) | Corroboration only |
| 43 | GSTN Issues Advisory to Start New Invoice Series | Masters India | https://www.mastersindia.co/blog/gstn-issues-advisory-to-start-new-invoice-series/ | T4 | Invoice-numbering advisory context |
| 44 | Change in Invoice Numbering Mid-Year under GST | TaxTMI | https://www.taxtmi.com/forum/issue?id=120453 | T5 (forum) | Corroboration only |
| 45 | Is it mandatory to restart GST Invoice Number from 1 in every Financial Year? | TaxReply | https://taxreply.com/gst/Is_it_mandatory_to_restart_GST_Invoice_Number_from_1_in_every_Financial_Year_-1535.html | T4 | Direct answer to a common misconception, cross-checked |
| 46 | Commentary on Tax Invoice Number Under GST | TaxGuru | https://taxguru.in/goods-and-service-tax/commentary-tax-invoice-number-gst.html | T4 | Corroborates #45 |
| 47 | Guidance on Invoice Numbering Rules under GST | Rajput Jain & Associates | https://carajput.com/learn/guidance-on-invoice-numbering-rules-under-gst.html | T3/T4 (CA-firm authored) | Corroborates #45; multiple-series permission |
| 48 | GST Invoice Format & Rules - Mandatory Fields & Guide | IndiaFilings | https://www.indiafilings.com/learn/gst-invoice-format-rules | T4 | Corroborates #1 |
| 49 | Fresh Invoice Series for FY 2026-27 — How to Reset Under Rule 46(b) | GSTExtract | https://gstextract.com/blog/fresh-invoice-series-fy-2026-27 | T4 | Corroborates #45; best-practice framing |
| 50 | Is it mandatory to restart GST Invoice Number from 1 in every Financial Year? (duplicate) | My Business Filings | https://mybusinessfilings.com/blog-view.php?blog=43 | T4 | Duplicate of #45 |
| 51 | Reverse Charge Mechanism and Input Tax Credit Time Limits under GST | TaxGuru | https://taxguru.in/goods-and-service-tax/reverse-charge-mechanism-input-tax-credit-time-limits-gst.html | T4 | RCM self-invoicing (also cited in `../itc/SOURCES.md`) |
| 52 | Reverse Charge Mechanism (RCM) in GST: Complete Guide | Refrens | https://www.refrens.com/grow/rcm-gst/ | T4 | General RCM overview |
| 53 | New Rule 47A - Time limit for issuance of Self-Invoice under RCM | TaxTMI | https://www.taxtmi.com/article/detailed?id=13066 | T4 | Rule 47A, effective 1 November 2024 (duplicate of `../itc/SOURCES.md` #83) |
| 54 | Reverse Charge Mechanism (RCM) under GST | TaxTMI (forum) | https://www.taxtmi.com/forum/issue?id=120017 | T5 (forum) | Corroboration only |
| 55 | India GST Reverse Charge (RCM) and Self-Invoice Rules | Invoice Data Extraction | https://invoicedataextraction.com/blog/india-gst-reverse-charge-rcm-self-invoice | T4 | Self-invoice format detail |
| 56 | Self-invoicing, Time of supply for Suppliers under RCM | Rajput Jain & Associates | https://carajput.com/blog/self-invoicing-time-of-supply-for-suppliers-under-rcm/ | T3/T4 (CA-firm authored) | Corroborates #55 |
| 57 | Self Invoicing under RCM: Time Limit and Invoice Format | CAclubindia | https://www.caclubindia.com/articles/self-invoicing-under-rcm-time-limit-and-invoice-format-55633.asp | T3/T4 | Corroborates #55/56 |

## Search queries run

1. GST tax invoice Section 31 Rule 46 particulars mandatory fields current requirements
2. GST invoice time of issue Section 31 goods services deadline
3. Bill of supply receipt voucher payment voucher refund voucher Rule 49 50 51 52 CGST
4. GST credit note Section 34 debit note legal basis time limit current
5. credit note ITC impact recipient reversal Section 34(2) corresponding reduction
6. GST invoice numbering series rules Rule 46(b) unique consecutive financial year
7. reverse charge self invoice GST Section 31(3)(f) time limit RCM invoicing

## Known limitations of this raw-source layer

1. **No direct WebFetch was attempted on an invoicing-specific page.** `taxinformation.cbic.gov.in` was not attempted for Section 31/Rule 46 primary text, per the standing project practice; the official GST Council flyer (#3) was identified via search but not independently fetched.
2. **This is one of the most significant, most recent findings across this entire project's GST research to date**: Section 34(2)'s amendment (Finance Bill 2025, effective 1 October 2025) making a supplier's output-tax-liability reduction via credit note **conditional** on the recipient reversing the corresponding ITC (or proof the tax incidence was not passed on) — with the specific carve-out for pure "financial/commercial" credit notes (Circular No. 251/08/2025-GST, dated 12 September 2025). This is corroborated by 5+ independent sources but the primary CBIC circular/notification text was not independently fetched — flagged `REQUIRES VERIFICATION` for exact statutory wording despite strong secondary corroboration of the substance and dates.
3. **The complete Rule 46 16-field list** was corroborated at a categorical level (supplier/recipient details, HSN/SAC, tax breakup, place of supply, QR/IRN where e-invoicing applies) but not independently verified field-by-field against primary rule text.
4. **Rule 55A** (tax invoice/bill of supply to accompany goods transport) was identified as a related, distinct rule from Rule 55 (delivery challan, already covered from the ITC-04 side, `../itc_04/SOURCES.md`) but not independently researched to a full standalone treatment in this pass.
