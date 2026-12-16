# Raw Source Index — GST Payment & Electronic Ledgers

Research conducted 2026-08-28. Per `CLAUDE.md` §9, source URLs and structured metadata are stored (no document warranted a local copy). No direct WebFetch was attempted on a payment-specific primary page this pass. Tier scheme (T1–T5) as defined in `ENTITY_TYPES.md`/`REGISTRATION_UNIVERSE.md`.

## Primary / official sources (Tier 1–2)

| # | Source title | Authority | Type | URL | Date accessed | Tier | Access method | Supports |
|---|---|---|---|---|---|---|---|---|
| 1 | Section 49 | CBIC (taxinformation.cbic.gov.in) | Primary Act text repository | https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section49_v1.00.html | 2026-08-28 | T1 | Not directly fetched — this domain has failed direct fetch in every prior attempt across this project; not re-attempted here | Section 49 legal basis (payment, ledgers) |
| 2 | Rule 86 | CBIC (taxinformation.cbic.gov.in) | Primary rule text repository | https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter9/rule86_v1.00.html | 2026-08-28 | T1 | Not directly fetched, same domain limitation | Electronic Credit Ledger (Rule 86, Form PMT-02) |
| 3 | Rule 85 | CBIC (taxinformation.cbic.gov.in) | Primary rule text repository | https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter9/rule85_v1.00.html | 2026-08-28 | T1 | Not directly fetched, same domain limitation | Electronic Liability Register (Rule 85, Form PMT-01) |
| 4 | Manual > Create Challan (Post Login) | GST Portal (tutorial.gst.gov.in) | Official user manual | https://tutorial.gst.gov.in/userguide/payments/Create_Challan_(Post_Login).htm | 2026-08-28 | T1/T2 | Referenced via search-result description; not independently fetched in full in this pass | PMT-06 challan-creation workflow |
| 5 | Create the Challan | GST Portal (tutorial.gst.gov.in) | Official user manual | https://tutorial.gst.gov.in/userguide/payments/Create_the_Challan.htm | 2026-08-28 | T1/T2 | Referenced via search-result description | Corroborates #4 |
| 6 | FAQs > Track Payment Status | GST Portal (tutorial.gst.gov.in) | Official FAQ page | https://tutorial.gst.gov.in/userguide/payments/Track_Payment_Status.htm | 2026-08-28 | T1/T2 | Referenced via search-result description | CIN/payment-status tracking |
| 7 | Form GST PMT-06 Challan for deposit of goods and services tax (official form, mirrored) | GSTN (mirrored by Karnataka Commercial Taxes Dept.) | Official form (PDF, mirrored copy) | https://gst.kar.nic.in/Documents/Forms/FORM_GST_PMT06.pdf | 2026-08-28 | T1/T2 (content) hosted on a T4 mirror | Referenced via search-result description | PMT-06 form structure |
| 8 | Form GST PMT-06 Payment Challan (See Rule 87(2)) (official form, alternate mirror) | GSTN (mirrored) | Official form (PDF, mirrored copy) | https://www.sesgovernance.com/pdf/home-reports/1518421907_GST-CHALLAN.pdf | 2026-08-28 | T1/T2 (content) hosted on a T4 mirror | Corroborates #7; Rule 87(2) reference |

## Secondary sources (Tier 3–5)

| # | Source title | Organization | URL | Tier | Supports |
|---|---|---|---|---|---|
| 9 | Types of Register/Ledgers Electronic Liability... | ICAI (IDTC) | https://idtc-icai.s3.amazonaws.com/download/knowledgeShare18-19/Payments-under-GST.pdf | T3 | Three-ledger framework, ICAI-authored |
| 10 | Compiler on section Section 49, 49A, 49B | GST Gyaan (quoting Section 49/49A/49B text) | https://gstgyaan.com/compiler-on-section-section-49-49a-49b-payment-of-tax-interest-penalty-and-order-utilisation-of-input-tax-credit | T4 | Section 49/49A/49B legal basis |
| 11 | Section 49 of CGST Act: GST Payment, ITC Utilization & Electronic Ledgers Explained | AUBSP | https://www.aubsp.com/cgst-act-section-49-explained/ | T4 | General overview, cross-checked across most claims |
| 12 | ECL - Electronic GST Ledgers: Payment of Taxes and other dues of GST | CAclubindia | https://www.caclubindia.com/articles/ecl-electronic-gst-ledgers-payment-of-taxes-and-other-dues-of-gst--55404.asp | T3/T4 | Corroborates #9 |
| 13 | Clarification on the Formats of Forms GST PMT-06 and GST PMT-07 | ClearTax | https://cleartax.in/s/clarification-on-the-format-of-forms-gst-pmt-06-and-gst-pmt-07 | T4 | PMT-06/PMT-07 form clarification |
| 14 | QRMP Scheme PMT-06 Payment Explained | TaxBuddy | https://www.taxbuddy.com/blog/qrmp-pmt06-gst-payment-taxbuddy | T4 | QRMP-specific PMT-06 usage (cross-references `../gstr_3b/SOURCES.md`) |
| 15 | How to File PMT 06 in GST? | Step-by-Step Process | MyHQ | https://digest.myhq.in/pmt-06-in-gst/ | T4 | Corroborates #4 |
| 16 | GST Payment & Challan (PMT-06) – Step-by-Step Guide for Businesses (2025) | Tech-Tax Solutions | https://www.techtax.in/gst-insights/gst-payment-&-challan-%28pmt-06%29-%E2%80%93-step-by-step-guide-for-businesses-%282025%29 | T4 | Corroborates #4 |
| 17 | GST PMT-06 Payment Challan - How to Generate and File | IndiaFilings | https://www.indiafilings.com/learn/gst-payment-challan-form-gst-pmt-06 | T4 | Corroborates #4 |
| 18 | A Comprehensive Guide to GST Payment Challans: Understanding PMT-06 and PMT-07 Forms | CompaniesInn | https://www.companiesinn.com/articles/comprehensive-guide-gst-payment-challans-pmt-06-pmt-07 | T4 | Corroborates #13 |
| 19 | GST Payment: Methods, Types, Rules & Procedure | IndiaFilings | https://www.indiafilings.com/learn/gst-payment-modes | T4 | Payment-mode detail (OTC ₹10,000 cap, NEFT/RTGS mandate form) |
| 20 | How to Track GST Payment Status and GST Payment Failures | ClearTax | https://cleartax.in/s/track-gst-payment-status-failure | T4 | Failed-payment troubleshooting |
| 21 | How to make payment in GST regime and how to track status | TaxGuru | https://taxguru.in/goods-and-service-tax/how-to-make-payment-gst-regime-and-how-to-track-status.html | T4 | Corroborates #20 |
| 22 | E-ledgers Under GST Law | ProfitBooks | https://profitbooks.net/e-ledgers-under-gst-law/ | T4 | Corroborates #9 |
| 23 | GST Payment Online – How to Make GST Challan Payment Online? | ClearTax | https://cleartax.in/s/gst-payment | T4 | Corroborates #4 |
| 24 | GST Electronic Cash Ledger: Key Functions and Processes | IndiaFilings | https://www.indiafilings.com/learn/gst-electronic-cash-ledger | T4 | Cash-ledger mechanics |
| 25 | Webinar: Payment Processes Under GST | GST India Online (GSTN-adjacent) | https://www.gstindiaonline.com/pages/downloads/doc/payment%20processes%20under%20gst.pdf | T3/T4 | General process overview |
| 26 | GST Payment Procedure via Electronic Cash Ledger | IndiaFilings | https://www.indiafilings.com/learn/making-gst-payment-electronic-cash-ledger | T4 | Corroborates #24 |
| 27 | Utilization of Input Tax Credit under GST Rule 88A, Section 49A and 49B | IRIS GST | https://irisgst.com/utilization-of-input-tax-credit-under-gst-rule-88a-section-49a-and-49b/ | T4 | Order-of-utilization mechanics, current rule |
| 28 | ITC Set Off Rules in GST: New Guidelines | Tax2Win | https://tax2win.in/guide/itc-setoff-rules-gst-guidelines | T4 | Corroborates #27 |
| 29 | Understanding Order of Utilization of ITC under new rules of GST | TaxGuru | https://taxguru.in/goods-and-service-tax/understanding-order-utilization-itc-rules-gst.html | T4 | Corroborates #27 |
| 30 | Order of Utilisation of Input Tax Credit Under GST | ClearTax | https://cleartax.in/s/gst-input-tax-credit-utilisation | T4 | Corroborates #27 |
| 31 | Order of Utilisation of Input tax credit | VJM Global | https://www.vjmglobal.com/blog/manner-of-utilisation-of-itc | T3/T4 (CA-firm authored) | Corroborates #27 |
| 32 | How to Utilize Input Tax Credit (ITC) Under GST: Rules & Priority | IIFL | https://www.iifl.com/blogs/tax/utilization-of-input-tax-credit-under-gst | T4 | Corroborates #27 |
| 33 | Order of ITC Utilisation Under GST: Rules, Sequence, and Practical Examples | The Munim | https://themunim.com/blog/order-of-itc-utilisation-under-gst/ | T4 | Corroborates #27 |
| 34 | Rule 88A – Order of utilization of input tax credit (April 2019) | Bizsolindia | https://www.bizsolindia.com/rule-88a-order-of-utilization-of-input-tax-credit-april-2019/ | T3/T4 (CA-firm authored) | Notification 16/2019-CT anchor, effective 1 April 2019 |
| 35 | Utilization of ITC: Practical Scenarios | K V Venkitaraman | https://kvvconsol.com/gst/utilization-of-itc-practical-scenarios/ | T3/T4 | Corroborates #27 |
| 36 | GST Interest on Delayed Payment: How TaxBuddy Calculates and Minimises Your Outflow | TaxBuddy | https://www.taxbuddy.com/blog/gst-interest-on-delayed-payment-taxbuddy | T4 | Interest mechanics |
| 37 | Interest Under Section 50 of CGST Act 2017 | ClearTax | https://cleartax.in/s/interest-under-section-50-cgst-act-2017 | T4 | Corroborates #36 |
| 38 | Interest on delayed payment of tax under section 50 of GST act – An analysis | TaxGuru | https://taxguru.in/goods-and-service-tax/interest-delayed-payment-tax-section-50-gst-act-analysis.html | T4 | Corroborates #36 |
| 39 | Section 50 Of CGST Act: GST Interest Framework | TMWala | https://tmwala.com/section-50-of-cgst-act/ | T4 | Corroborates #36 |
| 40 | Interest Under Section 50 CGST Act 2026 | Legal Suvidha | https://legalsuvidha.com/blog/analysis-on-interest-on-delayed-payment-of-tax-under-section-50-of-cgst-act | T4 | Corroborates #36; net-liability basis, Notification 16/2021-CT |
| 41 | GST Form DRC-03: Voluntary Tax Payment and How to File It | Aditya Birla Capital | https://www.adityabirlacapital.com/abc-of-money/gst-form-drc-03 | T4 | General overview, cross-checked across most claims |
| 42 | DRC-03 in GST | Bajaj Finserv | https://www.bajajfinserv.in/understand-drc-03-gst-form | T4 | Corroborates #41 |
| 43 | How to File DRC-03 in GST: Step-by-Step Guide (2026) | Razorpay | https://razorpay.com/learn/how-to-file-drc-03-gst/ | T4 | Corroborates #41 |
| 44 | DRC-03: Applicability and Procedure to Pay Additional Tax | ClearTax | https://cleartax.in/s/gst-form-drc-03 | T4 | Corroborates #41 |
| 45 | Easy Guide to Form GST DRC-03 Voluntary and SCN Payments | CompanyMitra | https://companymitra.com/format/easy-guide-to-form-gst-drc-03-voluntary-and-scn-payments/ | T4 | Section 73/74 penalty-waiver-on-timely-payment detail |
| 46 | Revised Form GST DRC-03: Voluntary Payment Procedure | IndiaFilings | https://www.indiafilings.com/learn/form-gst-drc-03-2 | T4 | Corroborates #41 |

## Search queries run

1. Electronic cash ledger electronic credit ledger electronic liability register Section 49 CGST Act
2. GST challan PMT-06 generation payment methods NEFT RTGS over the counter current
3. GST CIN payment confirmation cash ledger deposit process 15 days validity
4. Order of utilization ITC IGST CGST SGST UTGST Rule 88A Section 49A 49B current
5. GST interest calculation Section 50 18 percent 24 percent delayed payment net liability
6. DRC-03 voluntary payment form process GST when used

## Known limitations of this raw-source layer

1. **No direct WebFetch was attempted on a payment-specific page.** `taxinformation.cbic.gov.in` was not attempted for Section 49/Rules 85/86 primary text, per the standing project practice; the official `tutorial.gst.gov.in` challan/payment-tracking manuals (#4, #5, #6) were identified via search but not independently fetched.
2. **PMT-07's exact function** (referenced alongside PMT-06 in several sources as a related form) was not independently detailed to a full standalone treatment in this pass — flagged `REQUIRES VERIFICATION`, likely relates to grievance/complaint for a payment debited but CIN not generated, not independently confirmed.
3. **The precise interaction between the Section 50(1) net-liability interest basis (Notification 16/2021-CT) and its stated exception ("except where the return is filed after initiation of proceedings")** was corroborated by only one source in this pass — flagged `REQUIRES VERIFICATION`.
4. Excess-cash-ledger-balance refund mechanics (PMT-03A, RFD-01) are cross-referenced to, and not duplicated from, `../refunds/SOURCES.md`'s own prior, dedicated research.
