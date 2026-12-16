# Raw Source Index — GSTR-1

Research conducted 2026-08-21. Per `CLAUDE.md` §9, source URLs and structured metadata are stored (no document warranted a local copy). No WebFetch attempts were made in this pass (unlike the GSTR-3B/GST Registration passes) — the same primary CBIC repository domain that failed/was inaccessible in both prior passes was judged not worth re-attempting for the same result; instead, GST Portal (tutorial.gst.gov.in) official advisory PDFs were identified and their content relied upon via consistent, detailed secondary-source description (multiple independent sources quoting the same advisories in matching detail). Tier scheme (T1–T5) as defined in `ENTITY_TYPES.md`/`REGISTRATION_UNIVERSE.md`.

## Primary / official sources (Tier 1–2)

| # | Source title | Authority | Type | URL | Date accessed | Tier | Access method | Supports |
|---|---|---|---|---|---|---|---|---|
| 1 | Creation of Outward Supplies Return in GSTR-1 (official user manual) | GST Portal (GSTN) | Official portal user guide | https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm | 2026-08-21 | T2 | Referenced via search result description, not independently re-fetched in full | Return preparation process, table structure |
| 2 | FAQs > Form GSTR-1 | GST Portal (GSTN) | Official portal user guide | https://tutorial.gst.gov.in/contextualhelp/Einv/GSTR_1.htm | 2026-08-21 | T2 | Referenced via search result description | General FAQ content |
| 3 | Manual — Filing Nil Form GSTR-1 Online by Normal Taxpayers | GST Portal (GSTN) | Official portal user guide | https://tutorial.gst.gov.in/userguide/returns/Manual__Filing_Nil_Form_GSTR-1_Online_by_Normal_Taxpayers.htm | 2026-08-21 | T2 | Referenced via search result description | Nil-return filing eligibility/process |
| 4 | FAQs — Filing Nil Form GSTR-1 through SMS | GST Portal (GSTN) | Official portal user guide | https://tutorial.gst.gov.in/userguide/returns/faq_nilreturngstr1.htm | 2026-08-21 | T2 | Referenced via search result description | SMS nil-filing eligibility/process |
| 5 | Advisory on auto-population of e-invoice details into GSTR-1 | GSTN | Official advisory (PDF) | https://tutorial.gst.gov.in/downloads/E-invoice_Advisory_GSTR-1_v3.pdf | 2026-08-21 | T2 | Referenced via search result description; not independently fetched | E-invoice→GSTR-1 auto-population mechanics, IRN handling |
| 6 | Advisory on auto-population of e-invoice details into GSTR-1 (earlier version) | GSTN | Official advisory (PDF) | https://tutorial.gst.gov.in/downloads/news/einovice_to_gstr1.pdf | 2026-08-21 | T2 | Referenced via search result description | Corroborates #5 |
| 7 | Advisory on GSTR-1/IFF: Introduction of New 14 and 15 tables | GSTN | Official advisory (PDF) | https://tutorial.gst.gov.in/downloads/news/updated_advisory_new_table1415_cr23892_sj_10.01.2024.pdf | 2026-08-21 | T2 | Referenced via search result description | New e-commerce-related Tables 14/15, effective January 2024 tax periods |
| 8 | Advisory on GSTR-1/IFF: Introduction of New 14A and 15A tables | GSTN | Official advisory (PDF) | https://tutorial.gst.gov.in/downloads/news/advisory_table14_15A_11.03.2024.pdf | 2026-08-21 | T2 | Referenced via search result description | Amendment tables for the Table 14/15 e-commerce data |
| 9 | FAQ on GSTR-1A — Amendment to GSTR-1 | GSTN (hosted via a government-vendor portal) | Official advisory (PDF) | https://cewacor.nic.in/Uploads/Attachment/MSEVendor//3ea8261f-c113-481f-91ad-7a74c0c52adb_GST%20Circular%2073%20Introduction%20of%20GSTR%201A%2020092024.pdf | 2026-08-21 | T2 (circular hosted on a .nic.in government vendor domain) | Referenced via search result description | GSTR-1A introduction, Notification No. 12/2024–Central Tax dated 10 July 2024 |
| 10 | Rule 59 (Form and manner of furnishing details of outward supplies) | CBIC (taxinformation.cbic.gov.in) | Primary rule text repository | https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule59_v1.00.html | 2026-08-21 | T1 | Not directly fetched (same domain access issue encountered in prior GSTR-3B/GST Registration research); referenced via search result description only | Invoice-wise vs. consolidated reporting thresholds (₹2.5 lakh inter-state B2C), GSTR-2A/4A/6A downstream availability |

## Secondary sources (Tier 4–5)

| # | Source title | Organization | URL | Tier | Supports |
|---|---|---|---|---|---|
| 11 | GSTR 1 — Monthly Statement of Outward Supplies with FAQs | TaxGuru | https://taxguru.in/goods-and-service-tax/gstr-1-monthly-statement-outward-supplies-faqs.html | T4 | General purpose/scope overview |
| 12 | How to File GSTR 1 on GST Portal | ClearTax | https://cleartax.in/s/guide-to-gstr1-filing | T4 | Filing process |
| 13 | Furnishing Details of Outward Supplies [GSTR 1] — Section 37 | TaxGuru | https://taxguru.in/goods-and-service-tax/furnishing-details-outward-supplies-gstr-1-section-37.html | T4 | Section 37 text/interpretation, original "10th" due date and September/GSTR-3 rectification-cutoff wording — **both flagged as likely superseded by later amendment, see extraction** |
| 14 | Section 37 — Furnishing details of outward supplies in GSTR-1 | GST Gyaan | https://gstgyaan.com/section-37-furnishing-details-of-outward-supplies-in-gstr-1 | T4 | Corroborates #13 |
| 15 | Form and manner of furnishing details of outward supplies — CGST Rule 59 | GSTZen | https://gstzen.in/a/form-and-manner-of-furnishing-details-of-outward-supplies-cgst-rule-59.html | T4 | Rule 59 text reproduction |
| 16 | GST Return Due Dates 2026: Monthly, Quarterly & Annual Calendar | DMI Finance | https://www.dmifinance.in/gst/gst-return-due-dates/ | T4 | Current 11th/13th due-date figures |
| 17 | What is GSTR 1? Due Date, Filing Process & Late Fees | Cashfree | https://www.cashfree.com/blog/gstr-1-due-date-filing-process/ | T4 | Corroborates #16 |
| 18 | GSTR-1 Due Dates 2026: Monthly & QRMP Schedule | Sahaj Guides | https://sahajapp.in/guides/gstr-1-due-dates-2026 | T4 | Corroborates #16; QRMP ₹5 crore threshold |
| 19 | GSTR-1: Statement of Outward Supplies | TaxBuddy | https://calculator.taxbuddy.com/guides/gstr-1 | T4 | Exempt-category list (composition, ISD, NRTP, OIDAR, TDS deductors, e-commerce TCS collectors) |
| 20 | What is GSTR-1: Filing Process, Late Fee, Eligibility & Due Dates | Kotak Bank | https://www.kotak.bank.in/en/stories-in-focus/taxes/gstr-1.html | T4 | Corroborates #19 |
| 21 | GSTR-1 HSN Summary: B2B & B2C Breakup Rule from May 2025 | Tally Solutions | https://tallysolutions.com/gst/b2b-and-b2c-breakup-for-hsn-summary-report-in-gstr-1/ | T4 | Table 12 HSN summary, B2B/B2C bifurcation change |
| 22 | Details to be Mentioned in GSTR-1 Return | ClearTax | https://cleartax.in/s/details-mentioned-return-gstr-1 | T4 | Table-by-table structure |
| 23 | GSTR-1 Table Wise Details Explained: Complete Guide for 2026 | eTaxSave | https://www.etaxsave.com/gstr-1-table-wise-details-explained-complete-guide-for-2026/ | T4 | Corroborates #22 |
| 24 | GSTR-1 Filing Guide 2026: Complete Table-Wise Explanation for Beginners | Taxolutions India | https://taxolutionsindia.blogspot.com/2026/05/gstr-1-filing-guide-2026-complete-table.html | T4 | Corroborates #22/23 |
| 25 | GST Late Fee Calculator 2026-27 — Interest & Caps | CalcGuru | https://calcguru.in/gst-late-fee-interest-calculator/ | T4 | Late fee figures (mirrors GSTR-3B structure) |
| 26 | GST Penalties & Late Fees FY 2026-27 | Legal Suvidha | https://legalsuvidha.com/blog/gst-penalties-late-fees-guide | T4 | Corroborates #25 |
| 27 | Auto-Population Of E-Invoice Details In GSTR-1 | myBillBook | https://mybillbook.in/s/gst-e-invoice/auto-population-of-einvoice-details-in-gstr-1/ | T4 | E-invoice auto-population mechanics |
| 28 | Auto-population of e-invoice details into GSTR1 | IRIS GST | https://irisgst.com/auto-population-of-e-invoice-details-into-gstr1/ | T4 | Corroborates #27; 2-day IRP-to-GSTR-1 transmission lag |
| 29 | E-Invoice Auto-Population in Form GSTR-1 Explained | IndiaFilings | https://www.indiafilings.com/learn/auto-generation-of-e-invoice-details-in-form-gstr-1 | T4 | Corroborates #27/28; source/IRN reset on manual edit |
| 30 | How to Amend GSTR 1: Step-by-Step Guide with Busy | Busy | https://busy.in/gst/amendments-of-details-in-gstr-1-and-error-messages/ | T4 | Table 9A/9C amendment process |
| 31 | Learn about crucial GST amendments... (GSTR-1 amend guide) | TaxBuddy | https://www.taxbuddy.com/blog/amend-gstr1-invoices | T4 | Corroborates #30 |
| 32 | GSTR 1A: Availability, Features, Filing Details, Amendments and ITC | IRIS GST | https://irisgst.com/gstr-1a-availability-features-filing-details-amendments-and-itc/ | T4 | GSTR-1A mechanics, timing relative to GSTR-1/GSTR-3B |
| 33 | GSTR-1A: Meaning, Due Date, Applicability, Format and Filing Process | ClearTax | https://cleartax.in/s/gstr-1a | T4 | Corroborates #32; connects GSTR-1A's rising importance to the July 2025 GSTR-3B hard-locking — **cross-confirms the date found in the GSTR-3B research pass** |
| 34 | New Tables 14 and 15 in GSTR-1 and practical cases | TaxGuru | https://taxguru.in/goods-and-service-tax/tables-14-15-gstr-1-practical-cases.html | T4 | Table 14/15 e-commerce reporting detail |
| 35 | New Tables 14 & 15 Added in GSTR-1 | GetSwipe | https://getswipe.in/blog/article/gstr-1-new-tables-14-15-updates | T4 | Corroborates #34 |
| 36 | New GSTR-1 Tables 14 & 15 Introduced for E-Commerce Operators | Ginesys | https://www.ginesys.in/blog/table-14-and-15-added-in-gstr-1-for-ecommerce-operators | T4 | Corroborates #34/35; auto-population link to GSTR-3B Table 3.1.1 |
| 37 | Details to be Mentioned in GSTR-1 Return (advances) | ClearTax | https://cleartax.in/s/details-mentioned-return-gstr-1 | T4 | Table 11 advances-received mechanics |
| 38 | GSTR-1 Table Wise Details Explained: The Definitive Compliance Guide for 2026 | Devesh Thakur & Co (Chartered Accountants) | https://cadeveshthakur.com/gstr-1-table-wise-details-explained-the-definitive-compliance-guide-for-2026/ | T3/T4 (CA-firm authored) | Corroborates #37; nil-rated/exempt/non-GST catch-all table, place-of-supply non-amendability |
| 39 | Step-by-Step Guide to Filing GSTR-1 on the GST Portal | GSTZen | https://gstzen.in/a/step-by-step-guide-to-filing-gstr-1-on-the-gst-portal.html | T4 | Filing/submission process, DSC vs. EVC |
| 40 | How to File GSTR-1 on the GST Portal: A Step-by-Step Guide | Tally Solutions | https://tallysolutions.com/gst/how-to-file-gstr-1-step-by-step/ | T4 | Corroborates #39 |
| 41 | GST Invoice Mandatory Fields Audit Checklist Under Rule 46 | Gimbooks | https://www.gimbooks.com/blog/gst-invoice-mandatory-fields-rule-46-checklist/ | T4 | Rule 46 invoice-numbering requirements |
| 42 | Invoice Numbering Rules Under GST Explained (2026) | Gimbooks | https://www.gimbooks.com/blog/invoice-numbering-rules-under-gst/ | T4 | Corroborates #41 |
| 43 | Guidance on Invoice Numbering Rules under GST | Rajput Jain & Associates | https://carajput.com/learn/guidance-on-invoice-numbering-rules-under-gst.html | T3/T4 (CA-firm authored) | Corroborates #41/42 |
| 44 | GSTR-1 Mismatch Reconciliation Guide for CFOs | Masters India | https://www.mastersindia.co/blog/gstr-1-vs-e-way-bill-e-invoice-tds-mismatch/ | T4 | Reconciliation model (GSTR-1 vs. e-way bill/e-invoice) |
| 45 | GST Reconciliation Guide: Matching GSTR-1, GSTR-3B & Books of Accounts | Verotus LLP | https://www.verotusllp.com/2026/08/gst-reconciliation-guide-matching-gstr.html | T3/T4 (professional-services-firm authored) | Reconciliation model (GSTR-1 vs. GSTR-3B vs. books) |
| 46 | Reconciling GSTR-3B, GSTR-1 and Books for Compliance | IndiaFilings | https://www.indiafilings.com/gst-return-filing/gstr-reconciliation | T4 | Corroborates #45; Section 37(3)/39(9) correction-mechanism distinction |
| 47 | Guide to file a Nil GSTR1 via SMS | ClearTax | https://cleartax.in/s/file-nil-gstr-1-sms-guide | T4 | SMS nil-filing process/eligibility detail |
| 48 | How to File Nil Returns via SMS in GST | Taxscan | https://www.taxscan.in/top-stories/how-to-file-nil-returns-via-sms-in-gst-complete-procedure-and-eligibility-explained-1445790 | T4 | Corroborates #47 |

## Search queries run

1. GSTR-1 official GST portal CBIC what is who must file details of outward supplies
2. CGST Act Section 37 furnishing details of outward supplies GSTR-1
3. CGST Rule 59 GSTR-1 form manner furnishing details outward supplies
4. GSTR-1 due date 2026 monthly quarterly IFF QRMP
5. GSTR-1 who is exempt not required to file composition ISD NRTP
6. GSTR-1 table structure B2B B2C exports SEZ credit debit notes HSN summary
7. GSTR-1 late fee Section 47 amount current 2026
8. GSTR-1 e-invoice relationship auto-population IRN QR code table
9. GSTR-1 amendment table 9A 9C amend previously reported invoices process
10. GSTR-1 advances received table 11 place of supply reverse charge nil rated exempt non-GST
11. GSTR-1 GSTR-1A new optional amendment return 2024 2025
12. GSTR-1 reconciliation GSTR-3B mismatch books of accounts e-way bill
13. GSTR-1 table 14 14A 15 15A e-commerce operator Section 9(5) supplies new tables
14. GSTR-1 submission process DSC EVC filing steps GST portal acknowledgement ARN
15. GST invoice numbering rules Rule 46 consecutive serial number requirements
16. GSTR-1 nil filing SMS how to file

No WebFetch attempts made in this pass — see note above.

## Known limitations of this raw-source layer

1. No direct primary-source fetch was attempted in this pass (unlike GSTR-3B and GST Registration, where one attempt each succeeded/failed). All Section 37, Rule 59, and Rule 46 text claims rest on T4 secondary quotation.
2. Several official GSTN advisory PDFs (sources #5–9) were identified by URL and described consistently across multiple independent secondary sources, but not independently fetched/read by this research directly.
3. Two facts show apparent historical evolution rather than current-source agreement (original Section 37 "10th" due date vs. current "11th"; original Section 37(3) "September/GSTR-3" rectification cutoff vs. the "30 November" figure found here and in the GSTR-3B research) — flagged as `REQUIRES VERIFICATION` in the extraction rather than treated as settled, since the exact amending instrument for either change was not independently identified.
