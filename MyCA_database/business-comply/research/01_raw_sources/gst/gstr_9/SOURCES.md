# Raw Source Index — GSTR-9

Research conducted 2026-08-21. Per `CLAUDE.md` §9, source URLs and structured metadata are stored (no document warranted a local copy). No WebFetch attempts were made in this pass — the same primary CBIC repository domain that failed/was inaccessible in prior passes (GSTR-3B, GST Registration) was not re-attempted; official GST Portal advisories and GST Council/ICAI material were identified by URL and relied upon via consistent secondary description instead. Tier scheme (T1–T5) as defined in `ENTITY_TYPES.md`/`REGISTRATION_UNIVERSE.md`.

## Primary / official sources (Tier 1–2)

| # | Source title | Authority | Type | URL | Date accessed | Tier | Access method | Supports |
|---|---|---|---|---|---|---|---|---|
| 1 | Rule 80 of the CGST Rules | CBIC (taxinformation.cbic.gov.in) | Primary rule text repository | https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule80_v1.00.html | 2026-08-21 | T1 | Not directly fetched (same domain access issue as prior passes); referenced via search result description only | Rule 80 text — who must file, exclusions, GSTR-9C threshold |
| 2 | GOODS AND SERVICES TAX — GST Annual Returns (official flyer) | GST Council | Official flyer (PDF) | https://gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/gst-annual-return.pdf | 2026-08-21 | T1/T2 | Not fetched in this pass (the equivalent GST Council flyer for GST Registration failed as unreadable binary in a prior pass; not re-attempted here) | Not independently used as a direct-text source; existence/URL noted only |
| 3 | FAQs > About Form GSTR-9 | GST Portal (GSTN) | Official portal user guide | https://tutorial.gst.gov.in/userguide/returns/FAQs_gstr9.htm | 2026-08-21 | T2 | Referenced via search result description, not independently re-fetched in full | General FAQ content |
| 4 | Manual > GSTR-9 | GST Portal (GSTN) | Official portal user guide | https://tutorial.gst.gov.in/userguide/returns/Manual_gstr9.htm | 2026-08-21 | T2 | Referenced via search result description | Filing process/workflow |
| 5 | Technical Guide on GST Annual Return (Form GSTR-9) | Institute of Chartered Accountants of India (ICAI) | Official professional-body technical guide (PDF) | https://d23z1tp9il9etb.cloudfront.net/download/pdf25/Technical%20Guide%20on%20GST%20Annual%20Return%20(Form%20GSTR%209).pdf | 2026-08-21 | T3 (ICAI — statutory professional authority) | Referenced via search result description, not independently re-fetched in full | Table-wise structure and technical detail |
| 6 | Instructions for Form GSTR-9 | GSTN (hosted via a third-party software vendor) | Official form instructions (PDF) | https://www.winmansoftware.com/files/Forms/Instruct/Instructions_GSTR-9.pdf | 2026-08-21 | T1/T2 (official instructions, mirrored on a vendor site) | Referenced via search result description | Form-level instructions, terms used |

## Secondary sources (Tier 3–5)

| # | Source title | Organization | URL | Tier | Supports |
|---|---|---|---|---|---|
| 7 | GSTR-9 Annual Return: Due Date, Applicability, Turnover Limit, Format, Eligibility, Rules | ClearTax | https://cleartax.in/s/gstr-9-annual-return | T4 | General overview, ₹2cr/₹5cr thresholds, table count, late fee |
| 8 | GSTR-9 Annual Return: Due Date, Filing Guide 2026 | IncorpX | https://www.incorpx.io/blog/gstr-9-annual-return-due-date-filing-guide-2026 | T4 | Corroborates #7 |
| 9 | GSTR-9 Annual Return FY 2025-26: Complete Filing Guide — Who Must File, What Changed, and Why Missing 31 December 2026 Blocks Your Monthly Returns | SmartGST | https://smartgst.in/blog/gstr-9-annual-return-fy-2025-26-complete-guide | T4/T5 | Non-filing consequence claim (blocks subsequent GSTR-3B) — **flagged REQUIRES VERIFICATION, lower-tier source, no notification number identified** |
| 10 | GSTR-9 Annual Return Due Date 2026: What Businesses Must Know | TechMunshi | https://www.techmunshi.co.in/gstr-9-annual-return-due-date-2026/ | T4/T5 | Corroborates due-date figures |
| 11 | GSTR9 Filing Guide: GST Annual Returns 2026 | IndiaFilings | https://www.indiafilings.com/gst-annual-return/gstr9-filing-guide-gst-annual-returns-2026 | T4 | General overview |
| 12 | GSTR-9 Filing - Annual GST Return Process & Due Dates | IndiaFilings | https://www.indiafilings.com/learn/a-comprehensive-guide-to-file-gstr-9 | T4 | Corroborates #11 |
| 13 | GSTR-9 Annual Return Filing Guide FY 2025-26 | ClearTax Advisors | https://cleartaxadvisors.in/gstr-9-annual-return-filing-guide/ | T4 | Corroborates general overview |
| 14 | Section 44 of CGST Act: GST Annual Returns Clause-by-Clause Explained | ClearTax | https://cleartax.in/s/section-44-cgst-act | T4 | Section 44 text/interpretation |
| 15 | Annual return — CGST Rule 80 | GSTZen | https://gstzen.in/a/annual-return-cgst-rule-80.html | T4 | Rule 80 text reproduction (used in place of the failed/not-attempted primary fetch) |
| 16 | Section 44 — Annual return (GSTR 9 & 9C) | GST Gyaan | https://gstgyaan.com/section-44-cgst-act-annual-return | T4 | Corroborates #14 |
| 17 | GSTR-9/9C FY 2024-25: Mandatory Changes and Reconciliations | TaxGuru | https://taxguru.in/goods-and-service-tax/gstr-9-9c-fy-2024-25-mandatory-changes-reconciliations.html | T4 | FY 2024-25-specific changes |
| 18 | GSTR-9 + GSTR-9C FY 2024-25 — Due 31 Dec 2025, ₹2cr Permanent Exemption (N/N 15/2025-CT) | BatchWise | https://batchwise.ai/gst/gstr-9-and-9c-filing-guide/ | T4 | ₹2cr permanent-exemption notification detail |
| 19 | GSTR-9C Reconciliation FY 2024-25: Applicability, Threshold & Checklist | FinTax Blog | https://fintaxblog.com/gstr-9c-reconciliation-fy-2024-25-applicability-threshold-checklist/ | T4 | GSTR-9C threshold/applicability |
| 20 | GSTR-9 Turnover Limits and Requirements | WiseBooks | https://wisebooks.in/blog/gstr-9-turnover-limits-and-requirements | T4 | Corroborates thresholds |
| 21 | GSTR 9 Turnover Limit For FY 2024-25 | CAclubindia | https://www.caclubindia.com/articles/gstr-9-turnover-limit-for-fy-202425-54465.asp | T3/T4 (professional-community platform) | Corroborates #20 |
| 22 | GSTR-9 Applicability & FAQs for FY 2024-25 | Binary Semantics | https://www.binarysemantics.com/blogs/top-35-faqs-on-gstr-9/ | T4 | General FAQ content |
| 23 | GSTR-9 & GSTR-9C Due Date Extension: Know why it's Being Demanded and when it May Come | Taxscan | https://www.taxscan.in/top-stories/gstr-9-gstr-9c-due-date-extension-know-why-its-being-demanded-and-when-it-may-come-1440219 | T4/T5 (tax-news site) | Extension-demand context; caution against assuming an extension |
| 24 | Due date for furnishing of GSTR-9 and GSTR-9C for FY 2019-20 extended further to 31.03.2021 | Press Information Bureau (PIB), Government of India | https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1701546&reg=48&lang=2 | T2 | Historical precedent — extensions have occurred before, for a much-delayed FY 2019-20 |
| 25 | GSTR-9 & GSTR-9C Due Date Extension Demanded for FY 2024-25 Amid Compliance Issues | Taxonation | https://taxonation.com/show-detail-news/2879184/gstr-9-gstr-9c-filing-tax-bodies-demand-extension-of-december-31-deadline | T4/T5 | Corroborates #23 |
| 26 | GSTR-9C: Final Extended Due Date For FY 2024-25 | CAclubindia | https://www.caclubindia.com/articles/gstr9c-final-extended-due-date-for-fy-202425-54548.asp | T3/T4 | Confirms an FY 2024-25-specific extension occurred (exact new date not independently re-verified in this pass) |
| 27 | GSTR 9C: Reconciliation Statement and Certification | ClearTax | https://cleartax.in/s/gst-reconciliation-statement-gstr-9c | T4 | GSTR-9C mechanics, sequencing (unlocks only after GSTR-9 filed) |
| 28 | What is GSTR-9C? Due Date, Applicability, Turnover Limit & Filing Guide | Cashfree | https://www.cashfree.com/blog/gstr-9c-due-date-applicability-turnover-limit-filing-process/ | T4 | Corroborates #27 |
| 29 | GST Late Fees, Interest, and Penalties: What You Owe for Late GSTR-3B, GSTR-1, and GSTR-9 Filing | Tax Garden | https://taxgarden.in/blog/gst-late-fee-interest-penalty-gstr-3b-gstr-1-gstr-9-guide | T4 | Late-fee figures — **see logged conflict on the >₹20cr tier cap** |
| 30 | GSTR-9/9C Late Fee Calculation Guide for FY 2024-25 | FinTax Blog | https://in.fintaxblog.com/gstr-9-9c-late-fee-calculation-guide-for-fy-2024-25/ | T4 | Tiered late-fee structure, Notification No. 07/2023–Central Tax |
| 31 | GSTR-9 Late Fees: Understand the Real Cost of Delay | CAclubindia | https://www.caclubindia.com/articles/gstr9-overdue-what-is-the-real-late-fees-hit-54614.asp | T3/T4 | Corroborates #30; the alternate 0.25%-for->20cr figure — **conflict source** |
| 32 | Table 4 and 5 of Form GSTR-9 Explained | IRIS GST | https://irisgst.com/analysis-of-taxable-outward-supply-in-form-gstr-9/ | T4 | Table 4/5 outward-supply detail |
| 33 | Table-wise Technical Analysis of GSTR-9 (GST Annual Return) | TaxGuru | https://taxguru.in/goods-and-service-tax/table-wise-technical-analysis-gstr-9-gst-annual-return.html | T4 | Full Part I–VI / Table 1–19 structure |
| 34 | GSTR-9 Table-wise Analysis: Mandatory and Optional Tables for Indian Businesses | ClearTax | https://cleartax.in/s/gstr-9-optional-mandatory-tables | T4 | Corroborates #33; optional vs. mandatory table distinction |
| 35 | FORM GSTR-9 comprehensive Analysis: Parts, Tables & Declarations | TaxGuru | https://taxguru.in/goods-and-service-tax/form-gstr-9-comprehensive-analysis-parts-tables-declarations.html | T4 | Corroborates #33/34 |
| 36 | ITC Mismatch in GSTR-9: Causes, Adjustment Methods, Solutions | ClearTax | https://cleartax.in/s/gstr-9-annual-return-itc-mismatch | T4 | Table 8 ITC reconciliation mechanics and common mismatch causes |
| 37 | GSTR-9 Table 8A vs 8C: ITC Mismatch & Reconciliation Guide | MBG Corp | https://www.mbgcorp.com/in/insights/advisory-on-difference-in-value-of-table-8a-and-8c-of-gst-annual-return-f-y-2023-24/ | T3/T4 (professional-services-firm authored) | Table 8A/8C mismatch detail |
| 38 | Error in Table 8A of GSTR-9 for FY23-24: ITC Issues | TaxGuru | https://taxguru.in/goods-and-service-tax/error-table-8a-gstr-9-fy-23-24-itc-issues.html | T4 | FY-specific Table 8A issue |
| 39 | ITC Reconciliation: GSTR-2B vs 8A of GSTR-9 | CaptainBiz | https://www.captainbiz.com/blogs/itc-reconciliation-under-gst-gstr-2b-vs-table-8a-of-gstr-9/ | T4 | Table 8A source-data explanation |
| 40 | GST ITC Reconciliation in GSTR 9 Should be Done Using GSTR 2B, Not GSTR 2A | SAG Infotech | https://blog.saginfotech.com/gst-itc-reconciliation-gstr-9-should-done-gstr-2b-not-gstr-2a | T4 | Corroborates the GSTR-2A→GSTR-2B switch |
| 41 | GSTR-2B Replaces GSTR-2A in Form GSTR-9 | Binary Semantics | https://www.binarysemantics.com/blogs/gstr-2b-replaces-gstr-2a-for-itc-reconciliation-in-gstr-9/ | T4 | Corroborates #40; Notification Nos. 12/2024-CT and 20/2024-CT cited as the enabling instruments |
| 42 | GSTR-3B vs GSTR-1 vs GSTR-9: Differences & Corrections | Tally Solutions | https://tallysolutions.com/gst/what-are-the-differences-between-gstr-3b-and-other-gst-forms-and-how-do-i-correct-mistakes/ | T4 | Cross-return correction-mechanism comparison |
| 43 | What Happens if GSTR-9 is Wrongly Filed? Can GSTR-9 Be Revised After Filing? | ClearTax | https://cleartax.in/s/gstr-9-wrongly-filed-consequences | T4 | No-revision rule; DRC-03 correction route |
| 44 | GSTR-09-Guide: Incorporating Latest Changes and FAQs | TaxGuru | https://taxguru.in/goods-and-service-tax/gstr-09-guide-incorporating-latest-faqs.html | T4 | Corroborates #43 |
| 45 | GSTR-9: Frequently Asked Questions (FAQs) | ClearTax | https://cleartax.in/s/gstr-9-frequently-asked-questions | T4 | General FAQ content |
| 46 | E-Way Bill Blocked Due to GST Return Non-Filing: Here's How to Unblock Them | Taxscan | https://www.taxscan.in/top-stories/e-way-bill-blocked-due-to-gst-return-non-filing-heres-how-to-unblock-them-1445692 | T4/T5 | E-way bill blocking mechanism (Rule 138E) — general GST-return-non-filing consequence, not GSTR-9-specific in this source |
| 47 | GST Compliance Alert: 2 Rules That Can Permanently Block Your Filing in 2026 | Tax Garden | https://taxgarden.in/blog/gst-filing-blocked-3-year-cutoff-bank-mismatch-2026 | T4/T5 | Corroborates the 3-year filing-bar rule (cross-referenced from prior GSTR-3B research) |
| 48 | Major GST Changes 2026: GSTR-3B, 9 & 9C Filing | SSCO India | https://www.sscoindia.com/blog/gs-changes-2026-gstr-3b-9-9c-late-fee-return-block | T4/T5 | Corroborates the "new for FY 2025-26" GSTR-9-non-filing-blocks-GSTR-3B claim — **flagged REQUIRES VERIFICATION alongside #9, no notification number identified by either source** |
| 49 | How to File GSTR-9 and GSTR-9C Without Errors | Cygnet One | https://www.cygnet.one/blog/how-to-file-gstr-9-and-gstr-9c/ | T4 | Filing process detail |
| 50 | GSTR-9 & GSTR-9C Filing for FY 2024-25 on GST Portal | IndiaFilings | https://www.indiafilings.com/gst-annual-return/gstr-9-gstr-9c-for-fy-2024-25-now-live-on-gst-portal | T4 | Portal-availability confirmation for FY 2024-25 |

## Search queries run

1. GSTR-9 annual return official GST portal CBIC what is who must file 2026
2. CGST Act Section 44 annual return GSTR-9 CGST Rule 80
3. GSTR-9 turnover threshold exemption FY 2024-25 2025-26 current
4. GSTR-9 due date December 31 extension notification current year
5. GSTR-9C reconciliation statement applicability turnover threshold 5 crore relationship GSTR-9
6. GSTR-9 late fee Section 47(2) current amount turnover based
7. GSTR-9 turnover exemption history year wise notification annual extension permanent 2025
8. GSTR-9 table structure Part I II III IV V VI table 4 5 6 7 8 17 18
9. GSTR-9 table 8 ITC reconciliation GSTR-2A GSTR-2B mismatch difficulty
10. GSTR-9 revision correction not allowed after filing additional liability DRC-03
11. GSTR-9 filing process DSC EVC verification acknowledgement ARN portal
12. GSTR-9 non-filing consequences blocks e-way bill other returns 2026
13. "GSTR-9" late fee cap "0.04%" OR "0.25%" turnover Notification current

No WebFetch attempts made in this pass.

## Known limitations of this raw-source layer

1. No direct primary-source fetch was attempted in this pass. All Section 44 and Rule 80 text claims rest on T4 secondary quotation.
2. The GSTR-9-non-filing-blocks-subsequent-GSTR-3B claim (a significant, newly-reported FY 2025-26 change) is sourced only from two lower-tier (T4/T5) sources, neither of which cites a specific notification number — flagged `REQUIRES VERIFICATION` rather than presented as confirmed, despite its potential importance.
3. The >₹20 crore late-fee cap percentage carries a formally logged, unresolved conflict — see `../../../05_conflicts_and_review/conflicts/gstr_9_late_fee_cap_above_20cr.md`.
4. The exact revised due date for the FY 2024-25 GSTR-9/9C extension (referenced by source #26) was not independently re-verified to a specific new date in this pass — noted as "an extension occurred" without confirming the precise resulting deadline.
