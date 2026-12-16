# Raw Source Index — GST Refunds (Complete Application and Processing Workflow)

Research conducted 2026-08-28. Per `CLAUDE.md` §9, source URLs and structured metadata are stored (no document warranted a local copy). This is the broadest single research pass in this project to date, spanning ~10 refund categories, ~10 forms, multiple category-specific formulas, and a multi-stage processing workflow. No direct WebFetch was attempted on a refunds-specific primary page this pass. Tier scheme (T1–T5) as defined in `ENTITY_TYPES.md`/`REGISTRATION_UNIVERSE.md`.

## Primary / official sources (Tier 1–2)

| # | Source title | Authority | Type | URL | Date accessed | Tier | Access method | Supports |
|---|---|---|---|---|---|---|---|---|
| 1 | Section 54 | CBIC (taxinformation.cbic.gov.in) | Primary Act text repository | https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter11/section54_v1.00.html | 2026-08-28 | T1 | Not directly fetched — this domain has failed direct fetch in every prior attempt across this project; not re-attempted here | Section 54 legal basis, withholding provisions (54(10)/(11)) |
| 2 | Rule 91 [Grant of provisional refund] | CBIC (taxinformation.cbic.gov.in) | Primary rule text repository | https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter10/rule91_v1.00.html | 2026-08-28 | T1 | Not directly fetched, same domain limitation | Provisional refund (RFD-04) mechanics |
| 3 | Circular No. 125/44/2019-GST | CBIC (cbic-gst.gov.in) | Official circular (PDF) | https://cbic-gst.gov.in/pdf/circular-cgst-125.pdf | 2026-08-28 | T1 | Not directly fetched — this domain has failed direct fetch in every prior attempt across this project | Consolidated refund-processing procedures, risk-based provisional-refund evaluation |
| 4 | Circular No. 37/11/2018-GST | CBIC (cbic-gst.gov.in) | Official circular (PDF) | https://cbic-gst.gov.in/pdf/circularno-37-cgst.pdf | 2026-08-28 | T1 | Not directly fetched, same domain limitation | Export-realization documentary evidence requirements |
| 5 | Advisory on Refund Tracking | GST Portal (tutorial.gst.gov.in) | Official advisory (PDF) | https://tutorial.gst.gov.in/downloads/news/Advisory_on_Refund_Tracking.pdf | 2026-08-28 | T1/T2 | Referenced via search-result description; not independently fetched | Full RFD-form sequence/tracking status mapping |
| 6 | REFUND FORMS FOR CENTRE AND STATE (draft refund formats) | CBIC (cbic-gst.gov.in) | Official draft forms compilation (PDF) | https://cbic-gst.gov.in/aces/Documents/draft-refund-formats-26092016.pdf | 2026-08-28 | T1 | Not directly fetched, same domain limitation | Full RFD-form set reference |
| 7 | GOODS AND SERVICES RULES, 2017 — REFUND FORMS | Goa Commercial Tax Department (mirrored) | Official state-mirrored forms compilation (PDF) | https://goagst.gov.in/PDF/gst_forms/Refund.pdf | 2026-08-28 | T1/T2 (state government mirror) | Referenced via search-result description | Corroborates #6 |
| 8 | FORM-GST-RFD-07 [See rule 92(1), 92(2) & 96(6)] (official form, mirrored) | GSTN (mirrored by Karnataka Commercial Taxes Dept.) | Official form (PDF, mirrored copy) | https://gst.kar.nic.in/Documents/Forms/RFD-07.pdf | 2026-08-28 | T1/T2 (content) hosted on a T4 mirror | RFD-07 form structure (adjustment/withholding) |
| 9 | FORM-GST-RFD-07 (alternate mirror) | GSTN (mirrored) | Official form (PDF, mirrored copy) | https://gstindiapathway.org/admin/form_images/RFD-07.pdf | 2026-08-28 | T1/T2 (content) hosted on a T4 mirror | Corroborates #8 |
| 10 | FORM GST RFD-07 (Chhattisgarh mirror) | Chhattisgarh Commercial Tax Dept. (mirrored) | Official form (PDF, mirrored copy) | https://www.cggst.com/uploads/document/1745484356-rfd-07.pdf | 2026-08-28 | T1/T2 (state government mirror) | Corroborates #8/9 |
| 11 | Refund on Account of Supplies made to SEZ Unit/SEZ Developer (Without Payment of Tax) — FAQs | GST Portal (tutorial.gst.gov.in) | Official FAQ page | https://tutorial.gst.gov.in/userguide/refund/Refund_on_Account_of_Supplies_made_to_SEZ_Unit_WiPT_Faq.htm | 2026-08-28 | T1/T2 | Referenced via search-result description; not independently fetched | SEZ-supply refund documentation requirements |
| 12 | Refund of ITC paid on Exports of Goods and Services without payment of Integrated Tax — Manual | GST Portal (tutorial.gst.gov.in) | Official user manual | https://tutorial.gst.gov.in/userguide/refund/Refund_of_ITC_paid_on_Exports_of_Goods_and_Services_without_payment_of_Integrated_Tax.htm | 2026-08-28 | T1/T2 | Referenced via search-result description; not independently fetched | Export-refund documentation, LUT route |
| 13 | Application for Refund — Manual (Excess Balance in Electronic Cash Ledger) | GST Portal (tutorial.gst.gov.in) | Official user manual | https://tutorial.gst.gov.in/userguide/refund/Application_for_Refund_manual.htm | 2026-08-28 | T1/T2 | Referenced via search-result description; not independently fetched | Excess-cash-ledger refund mechanics |
| 14 | Application for Refund | GST Portal (tutorial.gst.gov.in) | Official user guide | https://tutorial.gst.gov.in/userguide/refund/Application_for_Refund.htm | 2026-08-28 | T1/T2 | Referenced via search-result description; not independently fetched | General RFD-01 filing mechanics |

## Secondary sources (Tier 3–5)

| # | Source title | Organization | URL | Tier | Supports |
|---|---|---|---|---|---|
| 15 | GST Refunds: Types, Application Process & Documents Required | TaxGuru | https://taxguru.in/goods-and-service-tax/gst-refunds-types-application-process-documents-required.html | T4 | General overview, refund-category list |
| 16 | GST Refund Types in India: Section 54, Rule 89 & 96 (2024) | Masters India | https://www.mastersindia.co/blog/types-of-gst-refunds-india/ | T4 | Corroborates #15 |
| 17 | Section 54 of CGST Act: Refund of Tax Under GST | ClearTax | https://cleartax.in/s/section-54-of-cgst-act | T4 | Legal framework overview |
| 18 | Refund as per section 54(8)(e) of CGST ACT 2017 | TaxTMI forum | https://www.taxtmi.com/forum/issue?id=119451 | T5 (forum) | Section 54(8)(e) residual-category discussion |
| 19 | Refund Rights under Section 54 of the CGST Act — From Single Bench Liberalism to Division Bench Restraint | TaxTMI | https://www.taxtmi.com/article/detailed?id=15066 | T4 | Judicial-interpretation context |
| 20 | Section 54 of CGST Act 2017: Refund of Tax | Effective Laws | https://effectivelaws.com/section-54-of-cgst-act-2017/ | T4 | Corroborates #17 |
| 21 | Section 54 of CGST Act: Refund of Tax Under GST | MyGSTRefund | https://www.mygstrefund.com/blog/Section-54-of-CGST-Act | T4 | Corroborates #17 |
| 22 | GST Refund for Exporters 2026: Process & Eligibility | DMI Finance | https://www.dmifinance.in/gst/gst-refund-process-for-exporters/ | T4 | Export-refund process overview |
| 23 | GST RFD-01: How to Claim Your Refund in 2026 (Types & Eligibility) | Razorpay | https://razorpay.com/learn/gst-rfd-01-refund-types-process/ | T4 | RFD-01 general process, form mapping |
| 24 | GST Refund on Exports Under LUT — Rule 96A & Rule 89 | Patron Accounting | https://www.patronaccounting.com/gst-refund-exports-lut | T4 | LUT/Rule 89 mechanics |
| 25 | GST Export of Services Freelancers: LUT & Zero-Rated Rules | IncorpX | https://www.incorpx.io/blog/gst-export-of-services-freelancers-india | T4 | Services-export specific treatment |
| 26 | GST Refund Process 2026 | ITC Refund Guide | BestTaxInfo | https://www.besttaxinfo.in/gst-refund-process-2026-itc-refund-guide/ | T4 | General process overview |
| 27 | GST Refund Process India 2026: Claim RFD-01, Timelines & Appeals | RudraCap | https://rudracap.com/gst-refund-process-india-2026-rfd-01-guide/ | T4 | Corroborates #23; timeline detail |
| 28 | GST Export: LUT Filing, Refund Process & Zero-Rated Supply | Virtual Auditor | https://virtualauditor.in/learn/gst-export-refund-lut-guide/ | T4 | LUT filing (RFD-11) mechanics |
| 29 | GST Refund for Exporters: LUT Bond, Form RFD-01 and the 60-Day Window | Tax Garden | https://taxgarden.in/blog/gst-refund-exporters-lut-bond-rfd-01-guide | T4 | Corroborates #24/28 |
| 30 | Inverted Duty Structure under GST: Refund Calculation & Practical Issues | TaxGuru | https://taxguru.in/goods-and-service-tax/inverted-duty-structure-gst-refund-calculation-practical-issues.html | T4 | Rule 89(5) formula, current-vs-historical |
| 31 | Inverted Duty Structure: Maximize ITC Using New Refund Formula | GST Hero | https://gsthero.com/blog/gst-refund-on-inverted-duty-structure-under-gst/ | T4 | Corroborates #30 |
| 32 | ITC refund under inverted rate structure – retrospective application | H N A & Co LLP | https://hnallp.com/a/itc-refund-under-inverted-rate-structure-retrospective-application | T3/T4 (CA-firm authored) | Formula-change retrospective-application discussion |
| 33 | Claiming GST Refund under Inverted Duty Structure: Rule 89(5) Formula, Section 54(3) Conditions & Practical Hurdles | TaxCorp | https://thetaxcorp.in/article/claiming-gst-refund-under-inverted-duty-structure-rule-895-formula-section-543 | T4 | Corroborates #30 |
| 34 | Inverted Duty Refund Calculator (Rule 89(5)) | The GST Calculator India | https://thegstcalculator.in/tools/inverted-duty-calculator | T4 | Formula-application tool |
| 35 | Rule 89(5) of CGST Rules — Refund of Unutilised ITC | CA Rahul Gupta | http://carahulgupta.com/gstupdate/rvg/Rule89-5-Cgst-Rules-ITC-Refund | T3/T4 (CA-authored) | Corroborates #30 |
| 36 | Inverted Duty Structure and refund of ITC | Taxo Online | https://taxo.online/latest-articles/inverted-duty-structure-and-refund-of-itc/ | T4 | Corroborates #30 |
| 37 | Rule 89(5) — CGST Rules (duplicate/alternate URL) | CA Rahul Gupta | https://carahulgupta.com/blogs/Rule89-5-Cgst-Rules-ITC-Refund | T3/T4 | Duplicate of #35 |
| 38 | Rule 89(5) of the CGST Act: A Detailed Analysis | MyGSTRefund | https://www.mygstrefund.com/blog/rule-89-5-cgst-refund-inverted-duty-structure | T4 | Corroborates #30 |
| 39 | Inverted Duty Structure under GST | KMG & Co. LLP | https://kmgcollp.com/inverted-duty-structure-under-gst/ | T3/T4 (CA-firm authored) | Corroborates #30 |
| 40 | GST Refund Limitation Period: Rules, Relevant Dates & Exceptions | Masters India | https://www.mastersindia.co/blog/gst-refund-limitation-period/ | T4 | Two-year limitation, category-wise relevant dates |
| 41 | Demystifying Section 54(1) & Explanation (2) for GST Refund Applications | TaxGuru | https://taxguru.in/goods-and-service-tax/demystifying-section-54-1-explanation-2-gst-refund-applications.html | T4 | Corroborates #40; ECL-refund exception |
| 42 | GST Refund under Section 54 | Eligibility, ITC Refund, Forms & Process Explained | Masters India | https://www.mastersindia.co/blog/section-54-gst-refund-process/ | T4 | General overview |
| 43 | Limitation Under Section 54 for GST Refund — Time Excluded for Deficiency Memo Processing | TaxTMI | https://www.taxtmi.com/article/detailed?id=15303 | T4 | Deficiency-memo-period exclusion from limitation |
| 44 | Clarification on relevant date to be considered as per Sec 54 | TaxTMI forum | https://www.taxtmi.com/forum/issue?id=119912 | T5 (forum) | Corroboration only |
| 45 | What is the time limit for claiming a GST refund? | GST Lawyer | https://gstlawyer.in/what-is-the-time-limit-for-claiming-a-gst-refund/ | T3/T4 (law-firm authored) | Corroborates #40 |
| 46 | How to Claim a GST Refund in India: Eligibility, Section 54 Process, RFD-01 and Timelines | Sansa Legal | https://www.sansalegal.com/post/how-to-claim-a-gst-refund-in-india-eligibility-section-54-process-rfd-01-and-timelines | T3/T4 (law-firm authored) | General process overview |
| 47 | UNJUST ENRICHMENT FOR REFUND | TaxTMI | https://www.taxtmi.com/article/detailed?id=10853 | T4 | Unjust-enrichment doctrine |
| 48 | Unjust Enrichment under GST | ClearTax | https://cleartax.in/s/unjust-enrichment-gst-refund | T4 | Corroborates #47 |
| 49 | CA Certificate Cannot Be Disregarded Without Evidence to Contrary | TaxGuru | https://taxguru.in/custom-duty/refund-directed-consumer-welfare-fund-brushing-ca-certificate-untenable.html | T4 | CA-certificate evidentiary standard |
| 50 | GST Refund in 2026: Claim Process and Rules | Patron Accounting | https://www.patronaccounting.com/gst-refund | T4 | General process overview |
| 51 | Refund — principles of unjust enrichment — CA certificate | TaxTMI | https://www.taxtmi.com/highlights?id=68934 | T4 | Corroborates #47/49 |
| 52 | GST Refund CA Certificate (Indirect Taxes) | CA Guide 2026 | Micro Advisor | https://microadvisor.in/gst-refund-ca-certificate-indirect-taxes-ca-guide-2026/ | T3/T4 (CA-firm authored) | ₹2 lakh CA-certificate threshold, Annexure 2 |
| 53 | Unjust Enrichment under Goods & Services Tax | CA Rajput | https://carajput.com/blog/unjust-enrichment-under-the-gst/ | T3/T4 (CA-firm authored) | Corroborates #47 |
| 54 | Know About Doctrine Of Unjust Enrichment In GST | Pice | https://piceapp.com/blogs/doctrine-of-unjust-enrichment-in-gst/ | T4 | Corroborates #47 |
| 55 | Consumer welfare fund under GST | CAclubindia | https://www.caclubindia.com/articles/consumer-welfare-fund-under-gst-38051.asp | T3/T4 | Section 57 CWF mechanics |
| 56 | RFD-04 Provisional Refunds 2026: Eligibility & 7-Day Processing Timeline | Medium (Jainpulkit) | https://medium.com/@jainpulkit525/rfd-04-provisional-refunds-2026-eligibility-7-day-processing-timeline-a9ab04a2d8b4 | T4 | Provisional-refund timeline |
| 57 | GST refund: What is a Provisional order for refund? | ClearTax | https://cleartax.in/s/clarification-on-gst-refund-sanction-form | T4 | Corroborates #56 |
| 58 | CBIC Issued Instructions on Sanction of 90% Provisional Refund Through Risk Identification and Evaluation | IR Global | https://irglobal.com/article/cbic-issued-instructions-on-sanction-of-90-provisional-refund-through-risk-identification-and-evaluation/ | T4 | Risk-based provisional-refund evaluation (Circular 125/44/2019-GST context) |
| 59 | Form GST RFD-04 – Provisional Refund Order | IRIS GST | https://irisgst.com/form-gst-rfd-04-provisional-refund-order/ | T4 | RFD-04 mechanics |
| 60 | Form RFD-04: Provisional GST Refunds Explained | FylFlix | https://blogs.wfyi.ai/articles/understanding-provisional-gst-refund-orders-form-rfd-04 | T4 | Corroborates #59 |
| 61 | GST refund: What is a provisional order for a refund? | MyGSTRefund | https://www.mygstrefund.com/GST-refund-provisional-order-for-refund/ | T4 | Corroborates #56 |
| 62 | Deficiency memo after 15 Days from date of refund application | VJM Global | https://www.vjmglobal.com/blog/deficiency-memo-after-15-days-can-not-be-issued | T3/T4 (CA-firm authored) | RFD-03's 15-day issuance window |
| 63 | RFD-03 Deficiency Memo – A way to Hold GST Refund Claim? | TaxGuru | https://taxguru.in/goods-and-service-tax/rfd-03-deficiency-memo-hold-gst-refund-claim.html | T4 | Corroborates #62 |
| 64 | Form GST RFD-03: GST Refund Deficiency Memo Explained | The Munim | https://themunim.com/blog/form-gst-rfd-03/ | T4 | Corroborates #62 |
| 65 | Form GST RFD-03: GST Refund Deficiency Memo India | DisyTax | https://disytax.com/form-gst-rfd-03-deficiency-memo-gst-refund/ | T4 | Corroborates #62 |
| 66 | Form GST RFD 03: GST Refund Deficiency Memo | Pice | https://piceapp.com/blogs/form-gst-rfd-03/ | T4 | Corroborates #62 |
| 67 | Deficiency Memo in GST | Parth R Joshi and Company | https://caparthjoshi.com/2024/10/08/deficiency-memo-in-gst/ | T3/T4 (CA-firm authored) | Corroborates #62 |
| 68 | GST Refund Deficiency Memo: Key Insights and Procedures | IndiaFilings | https://www.indiafilings.com/learn/deficiency-memo | T4 | Corroborates #62; fresh-application requirement |
| 69 | GST Refund: Deficiency Memo Issues and How to Handle | MyGSTRefund | https://www.mygstrefund.com/blog/gst-refund-deficiency-memo | T4 | Corroborates #62 |
| 70 | How to Claim GST Refund India: Step-by-Step Guide (RFD-01 to RFD-06) | MyGSTRefund | https://www.mygstrefund.com/blog/gst-refund-process-rfd-01-to-rfd-06 | T4 | Full form-sequence overview |
| 71 | RFD-01 and Related Forms Guide | ClearTax | https://cleartax.in/s/clarification-on-form-gst-rfd-01-format | T4 | Form-mapping, statement 1-7 framing |
| 72 | What is GST Refund Process, Rules and Status | Axis Max Life Insurance | https://www.axismaxlife.com/blog/tax-savings/gst-refunds | T4 | General overview |
| 73 | Form No. GST RFD-01 - Application for Refund | TaxTMI | https://www.taxtmi.com/forms?id=1227 | T4 | RFD-01 form-text reference |
| 74 | Form RFD-01 in GST: Refund Process, Documents & How to File Online | The Munim | https://themunim.com/blog/form-rfd-01-in-gst/ | T4 | Corroborates #71 |
| 75 | GST Refund Process: What You Need to Know | The Knowledge Academy | https://www.theknowledgeacademy.com/blog/gst-refund-process/ | T4 | General overview |
| 76 | GST Refund Process in India 2026: Step-by-Step | IncorpX | https://www.incorpx.io/blog/gst-refund-process-types-timeline-india | T4 | Corroborates #70 |
| 77 | All about GST Form PMT-03 and PMT-03A under GST | ClearTax | https://cleartax.in/s/gst-form-pmt-03 | T4 | PMT-03 re-credit mechanics |
| 78 | GST Refund: Process, Eligibility, Time Limit and Status Check | ClearTax | https://cleartax.in/s/refund-process-under-gst | T4 | General overview |
| 79 | How to Claim GST Refund for Excess Balance in Cash Ledger? | TaxGuru | https://taxguru.in/goods-and-service-tax/claim-gst-refund-excess-balance-cash-ledger.html | T4 | Excess-cash-ledger-balance refund category |
| 80 | GST Refund: Excess Balance in E-Cash Ledger | Learn by Quicko | https://learn.quicko.com/gst-refund-process-excess-balance-in-e-cash-ledger | T4 | Corroborates #79 |
| 81 | GST Refund of Excess Cash Ledger Balance — Sec 49(6) | Patron Accounting | https://www.patronaccounting.com/gst-refund-excess-cash-ledger | T4 | Corroborates #79; Section 49(6) legal basis |
| 82 | GST Cash Ledger Refund: How to Claim Excess Balance | Go For Filing | https://goforfiling.com/gst-cash-ledger-refund/ | T4 | Corroborates #79 |
| 83 | GST Refund for Excess Payment 2026: Your RFD-01 Masterclass | My Digital Filing | https://mydigitalfiling.in/gst-refund-claim-process-excess-payment-rfd-01/ | T4 | Corroborates #79 |
| 84 | Rule 92 GST - Order sanctioning refund | Teachoo | https://www.teachoo.com/6511/2159/Rule-92-GST---Order-sanctioning-refund/category/Chapter-10-Refund-Rules-(Rule-89-to-97)/ | T4 | Rule 92/RFD-07 mechanics |
| 85 | Order Passed for GST Refund | ClearTax | https://cleartax.in/s/remaining-gst-refund-forms | T4 | RFD-06 final-order mechanics |
| 86 | Form GST RFD-07: Adjustment of Sanctioned Refund Order | IRIS GST | https://irisgst.com/form-gst-rfd-07-adjustment-of-sanctioned-refund-order/ | T4 | Corroborates #84 |
| 87 | CGST Rule 92: Order Sanctioning Refund | FinTax Blog | https://fintaxblog.com/rule-92-of-cgst-rules-2017-order-sanctioning-refund/ | T4 | Corroborates #84 |
| 88 | Rule 92 - Order sanctioning refund | TaxRealTime | https://www.taxrealtime.in/gstlaws/provision/rule/113 | T4 | Corroborates #84 |
| 89 | Form GST RFD-07: GST Refund Adjustment & Withholding Order | DisyTax | https://www.disytax.com/form-gst-rfd-07-refund-adjustment-withholding/ | T4 | Corroborates #84/86 |
| 90 | Deemed Exports Under GST: Supplies to SEZ and EOU | Tally Solutions | https://tallysolutions.com/gst/deemed-exports-under-gst/ | T3/T4 (vendor official documentation) | Deemed-export category detail |
| 91 | GST Refund Process for Exporters: A 2026 Guide | Razorpay | https://razorpay.com/blog/gst-refund-process-exporters/ | T4 | Corroborates #22 |
| 92 | Refund of GST on Export of Services – Step-by-Step Process | DSRV India | https://www.dsrvindia.com/refund-of-gst-on-export-of-services | T3/T4 (CA-firm authored) | Services-export refund detail |
| 93 | GST Refund for Export: Eligibility, Process & FAQs | Eximity | https://www.eximity.in/blog/gst-refund-for-export | T4 | Corroborates #22 |
| 94 | GST Refund Claim Process for Businesses in India | IndiaFilings | https://www.indiafilings.com/learn/who-can-claim-refund-in-gst | T4 | Eligibility overview |
| 95 | GST Refund for Export And Supply To SEZ | IndiaFilings | https://www.indiafilings.com/learn/gst-refund-export-supply-sez/ | T4 | Corroborates #90 |
| 96 | 6% or 9% Interest on Late GST Refunds: Decoding Section 56 with Judicial Rulings | Taxscan | https://www.taxscan.in/top-stories/interest-on-late-gst-refunds-decoding-section-with-judicial-rulings-1430049 | T4 | Interest-rate framework, judicial developments |
| 97 | HC interprets relevant date and applicable rate for interest computation on delayed refund under GST | EY India | https://www.ey.com/en_in/technical/alerts-hub/2023/11/hc-interprets-relevant-date-and-applicable-rate-for-interest-computation-on-delayed-refund-under-gst | T3/T4 (Big-4 professional-firm alert) | Corroborates #96 |
| 98 | GST Refund Interest Calculator (Section 56 at 6%/9%) | Patron Accounting | https://www.patronaccounting.com/tools/gst-refund-interest-calculator | T4 | Corroborates #96 |
| 99 | GST Refund Interest Under Section 56 — 6% and 9% Rates | Patron Accounting | https://www.patronaccounting.com/gst-refund-interest-section-56 | T4 | Corroborates #96 |
| 100 | INTEREST ON REFUND OF AMOUNT PAID FOR ADMISSION OF APPEAL | TaxTMI | https://www.taxtmi.com/article/detailed?id=12416 | T4 | Appeal-related interest context |
| 101 | Interest on Delayed GST Refund: Legal & Tax Impact | TaxGroww | https://taxgroww.com/interest-on-delayed-gst-refund-legal-tax-impact/ | T4 | Corroborates #96 |
| 102 | Interest On Delayed Refund Under GST — Section 56 | Pice | https://piceapp.com/blogs/interest-on-delayed-refund-under-gst/ | T4 | Corroborates #96 |
| 103 | Difference Between BRC and FIRC: 2026 Guide for Exporters | Razorpay | https://razorpay.com/blog/difference-between-brc-and-firc/ | T4 | BRC/FIRC distinction |
| 104 | EFIRC, FIRC, and BRC Explained: Key Differences Exporters Should Know | Razorpay | https://razorpay.com/blog/efirc-firc-brc-essentials-differences | T4 | Corroborates #103 |
| 105 | Non receipt of BRC | TaxManagementIndia forum | https://www.taxmanagementindia.com/web/View_discussions_detail.asp?ID=117849 | T5 (forum) | Corroboration only |
| 106 | FIRC for GST Refund: Is It Required & How Do You Claim It? | XflowPay | https://www.xflowpay.com/blog/firc-for-gst-refund | T4 | Corroborates #103 |
| 107 | Mandatory Documentary Evidence for Export Realisation | TaxTMI forum | https://www.taxtmi.com/forum/issue?id=120022 | T5 (forum) | Corroboration only |
| 108 | What is BRC in Export? e-BRC Process, Self-Certification & DGFT Rules (2026 Guide) | Afleo | https://afleo.com/what-is-brc-in-export-updated-e-brc-process-self-certification-explained-2026-guide/ | T4 | e-BRC/EDPMS digital-shift detail |
| 109 | Bank Realization Certificate Impact on GST Refunds | ShipGlobal | https://shipglobal.in/blogs/bank-realization-certificate-gst/ | T4 | Corroborates #103 |
| 110 | Complete Guide to GST Refund Under Section 54: Zero-Rated, IDS & Key Judgments | TaxGuru | https://taxguru.in/goods-and-service-tax/complete-guide-gst-refund-section-54-zero-rated-ids-key-judgments.html | T4 | Comprehensive Section 54 overview |
| 111 | Mere Intention to Appeal Cannot Withhold Refunds: Section 54(11) Explained | TaxGuru | https://taxguru.in/goods-and-service-tax/mere-intention-appeal-withhold-refunds-section-54-11-explained.html | T4 | Section 54(11) judicial safeguard |
| 112 | Adjustments of GST Refund Amount under Section 54(10): A Critical Analysis | TaxGuru | https://taxguru.in/goods-and-service-tax/adjustments-gst-refund-amount-section-54-10-critical-analysis.html | T4 | Section 54(10) mechanics |
| 113 | Withhold / Deduct the refund [Section 54(10) to (12) of CGST Act] | TaxTMI | https://www.taxtmi.com/manuals?id=2573 | T4 | Corroborates #111/112 |
| 114 | NON-REFUND OF GST BY THE DEPARTMENT DESPITE THE ORDER OF APPELLATE AUTHORITY DIRECTING TO REFUND THE AMOUNT | TaxTMI | https://www.taxtmi.com/article/detailed?id=14130 | T4 | Enforcement-context discussion |
| 115 | GSTR 1 vs GSTR 3B: Key Differences, Filing Responsibilities & Best Practices | Razorpay | https://razorpay.com/learn/gstr-1-vs-gstr-3b/ | T4 | Cross-references `../gstr_1/SOURCES.md`/`../gstr_3b/SOURCES.md` |
| 116 | GST Refund Reconciliation India: RFD-01 to Bank | Terra Insight | https://www.terra-insight.com/insights/gst-refund-reconciliation/ | T4 | Reconciliation-workflow detail |
| 117 | RFD 01 & Form GST RFD 01A Filling Guide | Pice | https://piceapp.com/blogs/form-gst-rfd-01a/ | T4 | RFD-01A (historical manual-filing variant) context |
| 118 | GSTR-1 and GSTR-3B Reconciliation for Accurate GST Filing | IndiaFilings | https://www.indiafilings.com/learn/gstr-1-and-gstr-3b-reconciliation | T4 | Corroborates #115/116 |
| 119 | GST Refund — Eligibility, RFD-01 Filing & Sanction | TaxClue | https://taxclue.in/gst-refund | T4 | General overview |

## Search queries run

1. GST refund Section 54 CGST Act types categories overview complete list
2. GST refund RFD-01 zero-rated export LUT bond current process 2026
3. GST refund inverted duty structure formula Rule 89(5) net ITC adjusted total turnover
4. GST refund two-year limitation period relevant date category-wise Section 54
5. GST refund unjust enrichment consumer welfare fund CA certificate CA-02
6. GST refund provisional refund 90 percent RFD-04 90 days sanction
7. GST refund deficiency memo RFD-03 process time limit resubmission
8. GST refund forms RFD-01 RFD-02 RFD-04 RFD-05 RFD-06 RFD-07 RFD-08 RFD-09 mapping purpose stage
9. GST refund excess electronic cash ledger balance PMT-03 RFD-01 process
10. GST refund RFD-07 withholding order adjustment against demand Rule 92
11. GST refund SEZ supply deemed export eligibility who can claim recipient supplier
12. GST refund interest delayed Section 56 rate 6 percent 9 percent appeal
13. GST export refund shipping bill BRC FIRC bank realisation certificate documentation requirement
14. GST refund withholding recovery Section 54(10) 54(11) outstanding demand set off appeal
15. RFD-01 statement 3 3A 5 5A GSTR-1 GSTR-3B reconciliation required uploaded documents portal

## Known limitations of this raw-source layer

1. **No direct WebFetch was attempted on any refund-specific primary page.** `taxinformation.cbic.gov.in` and `cbic-gst.gov.in` were not attempted, per the standing project practice of not re-attempting domains that have failed in every prior attempt across this project (this is the 8th+ GST procedure in this project where these domains were skipped on this basis).
2. **The exact category-to-Statement-number (Statement 1 through 7) mapping in RFD-01** was not independently confirmed to a specific, complete table — sources confirm the existence of category-specific statements and that filing the wrong one is a common deficiency-memo cause, but a precise 1-7 mapping was not found. Flagged `REQUIRES VERIFICATION`.
3. **A significant internal inconsistency in one search result's description of RFD-07 Parts A/B** (describing the withholding-order action as occurring in "Part A" in one sentence and Part B's role as releasing a withheld refund in the next) was identified — treated as an ambiguity in that source's own phrasing, not resolved definitively in this pass; flagged `REQUIRES VERIFICATION`.
4. **The Supreme Court ruling described as capping IGST-refund delay interest at 6%, overturning a Gujarat HC 9% award**, is corroborated by only one dedicated source (#96) — significant given it appears to narrow the statutory 9% appellate-refund interest rate's practical application; flagged for primary-judgment verification in a future pass rather than treated as a settled, generally-applicable precedent.
5. **The "Budget 2026 removal of the ₹1,000 minimum-refund threshold for IGST paid on exported goods" claim** is single-sourced (within source #24's own search-result synthesis) — flagged `REQUIRES VERIFICATION` given its specificity and recency.
6. **RFD-01A** was encountered in one source (#117) as an apparently historical/superseded manual-filing variant of RFD-01 — not independently researched to a full current-vs-historical resolution in this pass; flagged as an open question rather than asserted either way.

## Added 2026-09-20 (research batch: tax and GST cross-border/refund topics)
| Source | Authority / tier | URL | Provision | Established | Status |
|---|---|---|---|---|---|
| Application for Refund (excess balance in electronic cash ledger) | GSTN Tier 2 | https://tutorial.gst.gov.in/userguide/refund/Application_for_Refund.htm | RFD-01 | Prerequisites, documents, 15-day draft | OPENED |
| GST Export Refunds Rule 96 vs Rule 89 | ClearTax, Tier 5 | https://cleartax.in/s/gst-export-refunds-rule-96-vs-rule-89 | Rules 96, 89 | Routes, timelines, limitation, 2024 simplifications | OPENED |
| CBIC instruction on 90 percent provisional refund (Instruction 6/2025) | IR Global summary, Tier 5 | https://irglobal.com/article/cbic-issued-instructions-on-sanction-of-90-provisional-refund-through-risk-identification-and-evaluation/ | Instruction 6/2025 | Provisional refund for inverted duty from 1 Oct 2025 | NOT OPENED (403), snippet only |
| Refund by recipient of deemed export (RFD-01A); Refund of ITC accumulated due to inverted tax structure (RFD-01A) | GSTN Tier 2 | https://tutorial.gst.gov.in/userguide/refund/Refund_by_Recipient_of_deemed_export_(RFD-01A).htm | RFD-01A | Other refund categories | Located, not opened |
