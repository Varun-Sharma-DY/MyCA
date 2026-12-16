# Raw Source Index — E-Way Bill

Research conducted 2026-08-21. Per `CLAUDE.md` §9, source URLs and structured metadata are stored (no document warranted a local copy). **Two direct primary-fetch attempts were made and both failed** (connection reset — `cbic-gst.gov.in` FAQ PDF and `ewaybillgst.gov.in` portal homepage), noted transparently as a limitation rather than hidden. Tier scheme (T1–T5) as defined in `ENTITY_TYPES.md`/`REGISTRATION_UNIVERSE.md`.

## Primary / official sources (Tier 1–2)

| # | Source title | Authority | Type | URL | Date accessed | Tier | Access method | Supports |
|---|---|---|---|---|---|---|---|---|
| 1 | Electronic Way Bill in GST (official flyer) | GST Council | Official flyer (PDF) | https://www.gstcouncil.gov.in/sites/default/files/2024-02/electronic-way-bill-050819.pdf | 2026-08-21 | T1/T2 | Referenced via search result description; not independently fetched (prior attempts at similar GST Council flyer PDFs in this project have failed as unreadable binary — not re-attempted here) | Purpose/definition of e-way bill |
| 2 | FAQs — E-Way Bill | CBIC | Official FAQ (PDF) | https://cbic-gst.gov.in/pdf/18062019-FAQs-EwayBill-Faq.pdf | 2026-08-21 | T2 | **Fetch attempted — FAILED** (connection reset) | Not usable as a direct-text source in this pass; existence/URL confirmed only |
| 3 | E-Way Bill Portal (ewaybillgst.gov.in) | GSTN | Official portal | https://ewaybillgst.gov.in/ | 2026-08-21 | T2 | **Fetch attempted — FAILED** (connection reset) | Confirms official portal identity/URL only |
| 4 | Rule 138 (Information to be furnished prior to commencement of movement of goods and generation of e-way bill) | CBIC (taxinformation.cbic.gov.in) | Primary rule text repository | https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html | 2026-08-21 | T1 | Not directly fetched (same domain access issue as prior GST procedures in this project); referenced via search result description only | Rule 138 text — generation requirement, who generates, threshold |
| 5 | ICAI Handbook on E-Way Bill under GST | Institute of Chartered Accountants of India (ICAI) | Official professional-body handbook (PDF) | https://idtc-icai.s3.ap-southeast-1.amazonaws.com/download/pdf20/Handbook-on-E-way-Bill-under-GST.pdf | 2026-08-21 | T3 (ICAI — statutory professional authority) | Referenced via search result description, not independently re-fetched in full | General technical detail |
| 6 | Notification No. 94/2020–Central Tax (validity-period amendment, 100km→200km/day) | CBIC | Official notification | (cited via secondary sources #22, #23 below; not independently fetched from a primary CBIC notification archive URL in this pass) | 2026-08-21 | T1 (cited via secondary quotation) | Not directly fetched | Distance-validity amendment — **resolves an internal search-result discrepancy, see extraction** |

## Secondary sources (Tier 3–5)

| # | Source title | Organization | URL | Tier | Supports |
|---|---|---|---|---|---|
| 7 | E-Way Bill vs E-Invoice in 2026: Difference, Limits & Rules | ZapInvoice | https://zapinvoice.in/blog/e-way-bill-vs-e-invoice | T4 | General overview, e-invoice relationship |
| 8 | E-Way Bill 2026 Guide: Limit, Rules & How to Generate | Accountune | https://accountune.com/e-way-bill-2026-complete-guide | T4 | General overview |
| 9 | Rule 138 of CGST Explained: E-Way Bill & Compliance | GetSwipe | https://getswipe.in/blog/article/blog-rule-138-cgst-e-way-bill-compliance | T4 | Rule 138 interpretation |
| 10 | Rule 138 — Information to be furnished... | GST Gyaan | https://gstgyaan.com/rule-138-of-the-cgst-rules-information-to-be-furnished-prior-to-commencement-of-movement-of-goods-and-generation-of-e-way-bill | T4 | Corroborates #9 |
| 11 | CGST Rule 138: Generation of e-way Bill for Movement of Goods | FinTax Blog | https://fintaxblog.com/rule-138-of-cgst-rules-2017-generation-of-e-way-bill-for-movement-of-goods/ | T4 | Corroborates #9/10 |
| 12 | E-Way Bill State-Wise Threshold Limits 2026: Validity & Penalty | Busy | https://busy.in/gst/state-wise-threshold-limits-for-e-way-bills/ | T4 | State-wise threshold table — primary source for the state-variant list used in the extraction |
| 13 | West Bengal Clarifies E-Way Bill Requirement as Intra-State Goods Above Rs. 50000 Need Mandatory Compliance from June 2026 | TaxGuru | https://taxguru.in/goods-and-service-tax/west-bengal-clarifies-e-way-bill-requirement-intra-state-goods-rs-50000-mandatory-compliance-june-2026.html | T4 | West Bengal-specific recent change — single-sourced, flagged |
| 14 | E-Way Bill Limit 2026: State-Wise GST Limits | MyBillBook | https://mybillbook.in/s/eway-bill-limit/ | T4 | Corroborates #12 |
| 15 | E-Way Bill Thresholds: State-Wise Limits & Business Impact | CaptainBiz | https://www.captainbiz.com/blogs/e-way-bill-generation-limit-state-wise-threshold-and-its-impact-on-businesses/ | T4 | Corroborates #12 |
| 16 | E-Way Bill Limit - Threshold Value & Applicability in India | IndiaFilings | https://www.indiafilings.com/learn/eway-bill-limit | T4 | Corroborates #12; Rajasthan ₹2L intra-city, Kerala gold/precious-stone ₹10L, J&K full exemption |
| 17 | E-Way Bill Limit: State-Wise List, Thresholds and Limits | Vakilsearch | https://vakilsearch.com/article/e-way-bill-limit/ | T4 | Corroborates #12/16 |
| 18 | E-Way Bill Limit in India 2026: State-Wise GST Rules | TMWala | https://tmwala.com/e-way-bill-limit-in-india-complete-state-wise-guide/ | T4 | Corroborates #12/16 |
| 19 | State-wise E-way bill threshold limit | OnlineTaxUpdate | https://onlinetaxupdate.com/state-wise-e-way-bill-threshold-limit/ | T4 | Corroborates #12/16 |
| 20 | VALIDITY PERIOD OF AN E-WAY BILL | TaxTMI | https://www.taxtmi.com/article/detailed?id=8673 | T4 | Distance-based validity mechanics |
| 21 | E Way Bill Distance, Validity Rules, Extension & Penalties | Busy | https://busy.in/gst/computing-distance-covered-determining-eway-bill-validity-its-extension/ | T4 | Corroborates #20 |
| 22 | Validity of e-way bill narrowed by increasing distance from 100 km. to 200 km. per day | TaxGuru | https://taxguru.in/goods-and-service-tax/validity-e-way-bill-narrowed-increasing-distance-100-km-200-km-day.html | T4 | Notification 94/2020-CT detail — resolves the 100km/200km discrepancy |
| 23 | E-Way Bill validity shrunk from 100 km/day to 200km/day - Rule 138 | TaxReply | https://taxreply.com/gst/E-Way_Bill_validity_shrunk_from_100_km_day_to_200km_day_-_Rule_138-751.html | T4 | Corroborates #22 |
| 24 | Validity of e-way bill narrowed... | A2Z Taxcorp LLP | https://a2ztaxcorp.com/validity-of-e-way-bill-narrowed-by-increasing-distance-from-100-km-to-200-km-per-day/ | T4 | Corroborates #22 |
| 25 | E-Way Bill Not Required for 50 Kms: Key Exceptions | TaxBuddy | https://www.taxbuddy.com/blog/e-way-bill-not-required-for-50-kms-when-is-e-way-bill-not-needed | T4 | Rule 138(3) 50km Part-B relaxation (consignor-to-transporter only) |
| 26 | E-Way Bill under GST: A Comprehensive Guide to Law, Compliance & Real-Life Issues | TaxGuru | https://taxguru.in/goods-and-service-tax/e-way-bill-gst-comprehensive-guide-law-compliance-real-life-issues.html | T4 | General legal framework |
| 27 | E-Way Bill under GST – Detailed Analysis | TaxGuru | https://taxguru.in/goods-and-service-tax/analysis-eway-bill-gst.html | T4 | Corroborates #26 |
| 28 | No Need for E-Way Bill on Common Goods | Marg ERP | https://margcompusoft.com/m/no-need-for-e-way-bill-on-common-goods/ | T4 | Rule 138(14) exemption categories |
| 29 | E-Way Bill for Job Work: Compliance Requirements for Manufacturers | ClearTax | https://cleartax.in/s/gst-eway-bill-manufacturers-compliance | T4 | Job-work-specific movement rules |
| 30 | When E-Way Bill is Not Required: Complete Guide for 2025 | The Munim | https://themunim.com/blog/when-e-way-bill-is-not-required/ | T4 | Exemption categories |
| 31 | E-Way Bill Exemption - Goods, Conditions & GST Rules | IndiaFilings | https://www.indiafilings.com/learn/e-way-bill-exemption | T4 | Corroborates #28/30 |
| 32 | How to Cancel E-Way Bill? - Detail Guide | Angel One | https://www.angelone.in/knowledge-center/income-tax/how-to-cancel-eway-bill | T4 | 24-hour cancellation rule |
| 33 | How To Update, Reject and Cancel an E-Way Bill | Busy | https://busy.in/gst/how-to-update-reject-and-cancel-e-way-bills-under-gst/ | T4 | Corroborates #32; vehicle/transporter update process |
| 34 | Modify, Reject and Cancel E-Way Bills under GST | ClearTax | https://cleartax.in/s/modify-gst-eway-bills | T4 | Corroborates #32/33 |
| 35 | How to Modify e Way Bill? | Masters India | https://www.mastersindia.co/blog/modify-e-way-bill/ | T4 | Vehicle/transporter update mechanics |
| 36 | Blocking & Unblocking of E-Way Bill Generation under GST | TaxGuru | https://taxguru.in/goods-and-service-tax/blocking-unblocking-e-way-bill-generation-gst.html | T4 | Rule 138E blocking/unblocking mechanics |
| 37 | How to Block and Unblock E‑Way Bill under GST | ClearTax | https://cleartax.in/s/blocking-unblocking-e-way-bills | T4 | Corroborates #36 |
| 38 | E-way Bill Blocking and Unblocking: Reasons and Impacts on Transporters | GoDigit | https://www.godigit.com/gst/blocking-and-unblocking-of-eway-bills | T4 | Corroborates #36 |
| 39 | Changes in E Way Bill After E-Invoicing | MyBillBook | https://mybillbook.in/blog/changes-in-eway-bill-after-einvoicing/ | T4 | E-invoice/e-way bill integration |
| 40 | E-invoicing and E-way Bill: Generating E-way Bill using IRP | IRIS GST | https://irisgst.com/e-invoicing-and-e-way-bill-generating-e-way-bill-using-irp/ | T4 | Corroborates #39 |
| 41 | E-invoicing and E-way Bill: How to generate EWB along with IRN | GSTN (e-invoice portal) | https://einvoice6.gst.gov.in/content/e-invoicing-and-e-way-bill-how-to-generate-ewb-along-with-irn/ | T2 (hosted on the official e-invoice GSTN subdomain) | Corroborates #39/40; official-adjacent source |
| 42 | E-Way Bill Penalty: Everything You Need To Know | Refrens | https://www.refrens.com/grow/e-way-bill-penalty-everything-you-need-to-know/ | T4 | Section 129/130 penalty figures |
| 43 | Penalties, Confiscation, Detention & Seizure on Non-generation of E-way Bill | IRIS GST | https://irisgst.com/penalties-and-confiscation-on-non-generation-of-e-way-bill/ | T4 | Corroborates #42 |
| 44 | Detention and Seizure of Vehicle & Goods on Non-Compliance of E-Way Bill Provisions | AMLegals | https://amlegals.com/detention-and-seizure-of-vehicle-goods-on-non-compliance-of-e-way-bill-provisions/ | T3/T4 (law-firm authored) | Corroborates #42/43; Section 129/130 distinction |
| 45 | Compiler on Section 129 - Detention, seizure and release of goods & conveyances in transit | GST Gyaan | https://gstgyaan.com/compiler-on-section-129-detention-seizure-release-of-goods-conveyances-in-transit | T4 | Section 129 text/interpretation |
| 46 | GST EWB-02 Form: Consolidated E-Way Bill & How to Generate | Busy | https://busy.in/gst/gst-ewb-02-form/ | T4 | Consolidated e-way bill mechanics |
| 47 | Consolidated e-Way Bills: Meaning and how to Generate | ClearTax | https://cleartax.in/s/generate-gst-consolidated-eway-bill | T4 | Corroborates #46 |
| 48 | Consolidated E-Way Bill (EWB-02): Generation, Cancellation Guide | Binary Semantics | https://www.binarysemantics.com/blogs/consolidated-e-way-bill-ewb-02-generation-regeneration-cancellation-practical-guide/ | T4 | Corroborates #46; regeneration/vehicle-change mechanics |
| 49 | GST E-Way Bill – Requirement for Imports and Exports | ClearTax | https://cleartax.in/s/gst-eway-bill-import-export | T4 | Import/export/SEZ/ICD/CFS movement rules |
| 50 | E-way Bill for Imports: Rules and Requirements for Import Transactions | IRIS GST | https://irisgst.com/eway-bill-for-imports/ | T4 | Corroborates #49 |
| 51 | E-Way Bills for Imports and Exports | Masters India | https://www.mastersindia.co/blog/e-way-bills-imports-exports/ | T4 | Corroborates #49/50 |
| 52 | E-way Bill for Exports: Rules and Requirements for Export Transactions | IRIS GST | https://irisgst.com/eway-bill-rules-and-requirements-for-export-transactions/ | T4 | Corroborates #49 |
| 53 | Is E-Waybill Required for Exports? | CaptainBiz | https://www.captainbiz.com/blogs/do-i-need-to-generate-an-e-waybill-for-exports/ | T4 | Corroborates #49/52 |
| 54 | e-Way Bill Requirements – Transportation of Goods by Road | ClearTax | https://cleartax.in/s/gst-eway-bill-road-goods-transport | T4 | Required documents, Part A/B field detail |
| 55 | Everything You Need to Know About E-Way Bill: Process, Documentation & Compliance | Credlix | https://www.credlix.com/blogs/everything-you-need-to-know-about-e-way-bill-meaning-process-requirements-documentation | T4 | Corroborates #54 |
| 56 | E-Way Bill: Rules, Limit, Documents Required, & How to Generate | Razorpay | https://razorpay.com/learn/gst-e-way-bill/ | T4 | Corroborates #54 |

## Search queries run

1. E-way bill official portal ewaybillgst.gov.in what is purpose CBIC
2. CGST Rule 138 e-way bill generation requirement current provisions
3. e-way bill threshold 50000 inter-state intra-state current CBIC notification
4. e-way bill state wise threshold limit variation list intra-state 2026
5. e-way bill validity period distance based rules Rule 138(10)
6. e-way bill Part A Part B who generates consignor consignee transporter responsibility
7. e-way bill validity 100 km per day OR 200 km per day amendment change notification date
8. e-way bill exemption job work returns branch transfer exhibition list Rule 138(14)
9. e-way bill cancellation 24 hours vehicle update transporter change process
10. e-way bill blocking unblocking Rule 138E GSTR-3B two consecutive returns
11. e-way bill e-invoice relationship IRN QR code integration required
12. e-way bill detention seizure penalty Section 129 130 consequences non-compliance
13. e-way bill consolidated multiple vehicles EWB-02 transhipment
14. e-way bill import export SEZ movement port airport ICD applicability
15. e-way bill vehicle details not required 50 km distance within state Part B relaxation Rule 138(3)
16. e-way bill required documents invoice delivery challan bill of supply HSN transporter ID

Plus 2 WebFetch attempts (CBIC FAQ PDF and ewaybillgst.gov.in portal) — **both failed** (connection reset).

## Known limitations of this raw-source layer

1. **Both direct primary-fetch attempts failed** in this pass (connection reset on both `cbic-gst.gov.in` and `ewaybillgst.gov.in`) — no primary-source page was directly read by this research at all, a step further removed from primary than several prior GST procedures in this project (which at least achieved one successful fetch each).
2. All Rule 138 (and its sub-rules 138A–138E) text claims rest entirely on T4 secondary quotation.
3. **State-specific thresholds were deliberately not researched exhaustively**, per the task's own instruction. Confirmed with reasonable multi-source consistency: the ₹50,000 default; the ₹1,00,000 group (Bihar, Delhi, Jharkhand, Madhya Pradesh, Maharashtra, Punjab, Rajasthan, Tamil Nadu); Rajasthan's further ₹2,00,000 intra-city rule; Kerala's ₹10 lakh gold/precious-stone rule; Jammu & Kashmir's full intra-state exemption; and West Bengal's reported June-2026 introduction of a ₹50,000 intra-state requirement (single-sourced). **Every other state/UT not named above was not independently verified in this pass** — see the logged gap in the extraction and the corresponding note in `05_conflicts_and_review/` (an entry was considered but not created, since no genuine cross-source disagreement was found — only incompleteness — consistent with how `REGISTRATION_UNIVERSE.md`'s equivalent state-variant gaps were handled).
4. The West Bengal claim (#13) is single-sourced and not independently cross-confirmed — flagged `REQUIRES VERIFICATION` in the extraction.
