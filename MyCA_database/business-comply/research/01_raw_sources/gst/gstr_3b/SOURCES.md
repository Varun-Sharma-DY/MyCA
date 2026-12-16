# Raw Source Index — GSTR-3B

Per `CLAUDE.md` §9: source documents were not large enough or copyright-sensitive enough to warrant local copies, and one direct primary fetch failed (noted below) — so this index stores source URLs and structured metadata rather than downloaded files, as the protocol permits ("prefer storing the source URL and a structured extraction when the original document does not need to be copied").

Research conducted 2026-08-21. Search-result snippets alone were never treated as source material — every source below was either directly fetched (WebFetch) or is a page whose content was described in enough specific, checkable detail (statute text, dated advisory, specific notification number) across multiple independent search results to be treated as representing that page's actual content, per `SOURCE_HIERARCHY.md`'s tiering (T1–T5, as defined in `ENTITY_TYPES.md`/`REGISTRATION_UNIVERSE.md`'s "How to read this file" sections, since `SOURCE_HIERARCHY.md` itself remains an unpopulated stub).

## Primary / official sources (Tier 1–2)

| # | Source title | Authority | Type | URL | Pub/update date | Date accessed | Tier | Access method | Supports |
|---|---|---|---|---|---|---|---|---|---|
| 1 | FAQs > Form GSTR-3B (official user guide) | GST Portal (GSTN) | Official portal user guide | https://tutorial.gst.gov.in/userguide/returns/GSTR3B.htm | Not disclosed on page | 2026-08-21 | T2 | **Directly fetched (WebFetch) — full content retrieved** | Definition, who must file, due dates, filing location, auto-population behavior, nil-return conditions |
| 2 | Filing Nil Form GSTR-3B through SMS (official FAQ) | GST Portal (GSTN) | Official portal user guide | https://tutorial.gst.gov.in/userguide/returns/faq_nilreturngstr3b.htm | Not disclosed on page | 2026-08-21 | T2 | Referenced via search result description, not independently re-fetched in full | SMS nil-filing eligibility conditions and process |
| 3 | Rule 61 — Form and manner of furnishing of return | CBIC (taxinformation.cbic.gov.in) | Primary rule text repository | https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule61_v1.00.html | N/A | 2026-08-21 | T1 | **Fetch attempted — FAILED** ("unable to verify the first certificate"). Rule 61's text is instead relied upon only as quoted/reproduced by the T4 sources below (#7). This is a known limitation — the primary text was not independently confirmed in full. | Exclusion list (ISD, NRTP, Sec. 10/51/52 payers), due-date framework, payment-discharge mechanism |
| 4 | GST Portal homepage | GST Portal (GSTN) | Official portal | https://www.gst.gov.in/ | N/A | 2026-08-21 | T2 | Fetched — confirmed the portal's existence and general navigation, but GSTR-3B-specific content was not reachable from the homepage fetch alone | Confirms official filing portal identity/URL only |

## Secondary sources (Tier 4–5) — used for clarification, cross-confirmation, and discovery of primary citations

| # | Source title | Organization | Type | URL | Tier | Supports | Notification/Section cited |
|---|---|---|---|---|---|---|---|
| 5 | CBIC extends due date of March GSTR-3B to 21st April 2026 | TaxGuru | Tax news/professional blog | https://taxguru.in/goods-and-service-tax/cbic-extends-due-date-march-gstr-3b-21st-april-2026.html | T4 | Due-date extension example | Notification No. 01/2026–Central Tax |
| 6 | Official Notification: Govt Extends Due Date for GSTR-3B March 2026 | A2Z Taxcorp LLP | Tax news/professional blog | https://a2ztaxcorp.net/official-notification-government-extends-due-date-for-filing-gstr-3b-for-march-2026-to-21st-april-2026/ | T4 | Corroborates #5 | Notification No. 01/2026–Central Tax |
| 7 | Form and manner of submission of monthly return — CGST Rule 61 | GSTZen | Professional/compliance-software blog | https://gstzen.in/a/form-and-manner-of-submission-of-monthly-return-cgst-rule-61.html | T4 | Rule 61 text reproduction (used in place of the failed primary fetch, #3) | CGST Rule 61 |
| 8 | Furnishing of Return (GSTR-3B) — Section 39(1) & (2) | TaxTMI | Legal/tax reference site | https://www.taxtmi.com/manuals?id=2628 | T4 | Section 39 text and interpretation | CGST Act Sec. 39 |
| 9 | Section 50 of CGST Act: Interest on Late GST Payment | TaxBuddy | Professional tax-advisory blog | https://www.taxbuddy.com/blog/section-50-cgst-act-interest-on-late-gst-payment | T4 | Interest rate (18% / 24%), net-liability computation basis | CGST Act Sec. 50(1), 50(3) |
| 10 | Late Fees For Various GST Returns | TaxAdda | Professional tax-advisory blog | https://taxadda.com/late-fees-for-various-gst-returns/ | T4 | Late fee amounts, Section 47 | CGST Act Sec. 47; Notification 19/2021–Central Tax |
| 11 | GST Late Fee Calculator 2026-27 | CalcGuru | Compliance tool/blog | https://calcguru.in/gst-late-fee-interest-calculator/ | T4 | Turnover-tiered late-fee cap corroboration | Notification 19/2021–Central Tax |
| 12 | GSTR-3B: Due Date, Late Fee, Format, Return Filing, Eligibility, Rules | ClearTax | Professional tax-advisory blog | https://cleartax.in/s/gstr-3b | T4 | Due-date framework, QRMP overview, general eligibility | — |
| 13 | GSTR-3B Due Date 2026: Monthly & QRMP Filing Deadlines | PKC India | Professional tax-advisory blog | https://www.pkcindia.com/blog/gstr-3b-due-date-2026-monthly-qrmp-filing-deadlines-late-fee-interest/ | T4 | QRMP state-wise grouping (22nd/24th) | — |
| 14 | Filing Nil GSTR-3B Return Via SMS — Process & Compliance | IndiaFilings | Professional filing-service blog | https://www.indiafilings.com/learn/filing-of-nil-form-gstr-3b-return-via-sms | T4 | SMS nil-filing process detail | — |
| 15 | Blocking of GSTR-1 if GSTR-3B is not filed | ClearTax | Professional tax-advisory blog | https://cleartax.in/s/blocking-gstr-1-gstr-3b-not-filed | T4 | Rule 59(6) sequential-filing restriction | CGST Rule 59(6); Notification 94/2020–Central Tax |
| 16 | CGST Rule 59(6) Restricting filing of GSTR 1 where GSTR 3B not filed | FinTax Blog | Professional tax-advisory blog | https://fintaxblog.com/cgst-rule-596-restricting-filing-of-gstr-1-where-gstr-3b-not-filed/ | T4 | Corroborates #15, blocking/unblocking mechanics | CGST Rule 59(6) |
| 17 | GST IMS Kills Auto ITC in GSTR-3B: New Compliance Rules | TaxGuru | Tax news/professional blog | https://taxguru.in/goods-and-service-tax/gst-ims-kills-auto-itc-gstr-3b-new-compliance-rules.html | T4/T5 | October 2025 IMS-driven change to ITC auto-population | — (advisory-driven change, specific notification not identified in this pass) |
| 18 | GST Updates July 2026: GSTR-3B Auto-Population, Hard Locking, 3-Year Return Bar | TaxClear | Tax news/professional blog | https://taxclear.in/gst-updates-july-2026-gstr-3b-auto-population-hard-locking-3-year-return-bar-itc-matching-and-penalties/ | T4/T5 | Cross-confirms hard-locking, IMS, and 3-year bar as a connected set of 2025–26 changes | — |
| 19 | GSTR-3B is currently auto-populated based on GSTR-1 and GSTR-2B | A2Z Taxcorp LLP | Tax news/professional blog | https://a2ztaxcorp.net/gstr-3b-is-currently-auto-populated-based-on-details-furnished-in-gstr-1-and-gstr-2b/ | T4 | Auto-population mechanics | — |
| 20 | Hard-locking GSTR-3B: A new compliance milestone and its pitfalls | Lexology | Legal-industry publication | https://www.lexology.com/library/detail.aspx?g=1ef254e9-3fdc-417f-9177-55ee8ee88d24 | T4 | Hard-locking of Table 3.1/3.2 from July 2025 — **see logged conflict** | GSTN Advisory dated 7 June 2025 |
| 21 | Hard-Locking of Auto Populated in GSTR-3B: What Taxpayers Should Know | ClearTax | Professional tax-advisory blog | https://cleartax.in/s/hard-locking-in-gstr-3b | T4 | Corroborates #20 | GSTN Advisory dated 7 June 2025 |
| 22 | GSTN Advisory — Hard Locking (Non-editable) Auto-populated liability in GSTR-3B from July 2025 | taxreply.com (hosting/quoting GSTN) | Advisory mirror/quotation site | https://taxreply.com/gst/GSTN_Advisory_-_Hard_Locking__Non-editable__Auto-populated_liability_in_GSTR-3B_from_July_2025-1563.html | T4, quoting a T2 GSTN advisory | Closest-to-primary source for the July 2025 hard-locking date | GSTN Advisory dated 7 June 2025 |
| 23 | GSTN Advisory: GSTR-3B Table 3.2 to Become Non-Editable from Nov 2025 | SAG Infotech | Professional tax-advisory blog | https://saginfotech.wordpress.com/2025/12/08/gstn-advisory-gstr-3b-table-3-2-non-editable-nov-2025/ | T4/T5 | Conflicting date for Table 3.2 specifically — **see logged conflict** | GSTN Advisory (date within article not independently re-verified) |
| 24 | Correction Rectification and Amendment of GST Returns in GSTR 3B and GSTR 1 | GetSwipe | Professional/compliance-software blog | https://getswipe.in/blog/article/correction-rectification-and-amendment-of-gst-returns-in-gst-3b-and-gstr-1 | T4 | No direct revision; correction via next month's return; deadline tied to 30 Nov of next FY or annual return, whichever earlier | — |
| 25 | GSTN Advisory on Filing Pending GST Returns Before Three-Year Expiry | Taxmann | Professional tax-publisher | https://www.taxmann.com/post/blog/gstn-advisory-on-filing-pending-gst-returns-before-three-year-expiry | T3/T4 (Taxmann is a recognized professional tax publisher, closer to T3) | 3-year filing bar — legal basis and rollout timeline | Finance Act 2023 proviso to Sec. 39; Notification 28/2023–Central Tax; GSTN Advisory, effective from Sept/Oct 2025 tax period |
| 26 | Taxpayers Cannot File GST Returns Beyond 3 Years From Due Date | Centax Online | Professional tax-publisher | https://www.centaxonline.com/blog/taxpayers-cannot-file-gst-returns-beyond-3-years-gstn | T3/T4 | Corroborates #25 | Same as above |
| 27 | Everything to Know About GSTR-3B (applicability detail) | Refrens | Professional/business-tools blog | https://www.refrens.com/grow/gstr-3b/ | T4 | Composition/ISD/NRTP/OIDAR exclusion list — **ISD exclusion flagged REQUIRES VERIFICATION, see extracted knowledge file** | — |
| 28 | Understanding GSTR-3B Return Format & Table Details | LegalWiz | Professional filing-service blog | https://www.legalwiz.in/blog/gstr-3b-return-format | T4 | Table 3.1/3.1.1/3.2/4/5/6 structure | — |
| 29 | GST Payment Procedure via Electronic Cash Ledger | IndiaFilings | Professional filing-service blog | https://www.indiafilings.com/learn/making-gst-payment-electronic-cash-ledger | T4 | PMT-06 challan, cash/credit ledger mechanics | — |
| 30 | GST Late Fees & Interest: Guide to Penalties & Due Dates in India | DisyTax | Professional tax-advisory blog | https://disytax.com/gst-late-fees-interest-india-guide/ | T4 | Corroborates late fee/interest figures | — |
| 31 | GST Late Fee Waiver Status (March 2026) | SmartGST | Compliance tool/blog | https://smartgst.in/tools/gst-waiver-status | T4/T5 | Confirms no active GSTR-3B-specific amnesty scheme as of March 2026 | — |

## Search queries run (for traceability of the research process itself)

1. GSTR-3B official CBIC GST portal what is who must file
2. GSTR-3B due date 2026 notification CBIC
3. CGST Act Section 39 furnishing of returns GSTR-3B
4. CGST Rule 61 GSTR-3B form manner furnishing return
5. GSTR-3B late fee Section 47 CGST Act current amount per day
6. GSTR-3B interest late payment Section 50 CGST Act rate 18%
7. QRMP scheme GSTR-3B due date 22nd 24th state-wise quarterly
8. GSTR-3B nil return filing SMS facility how to
9. GSTR-3B sequential filing restriction Rule 59(6) GSTR-1 blocked
10. GSTR-3B input tax credit auto-populated GSTR-2B Rule 36(4) current status
11. GSTR-3B amendment correction revise return not possible next month
12. GSTR-3B hard locked non-editable auto-populated liability table 3 2025
13. GST return barred 3 years time limit Section 39 filing Finance Act 2023 GSTN advisory
14. GSTR-3B applicability composition scheme ISD NRTP casual taxable person SEZ exemption
15. GSTR-3B payment electronic cash ledger electronic credit ledger PMT-06 offset order
16. GSTR-3B late fee notification 2024 2025 amnesty scheme revised waiver
17. GSTR-3B form structure table 3.1 3.2 4 5 6.1 sections details

Plus 2 WebFetch attempts (tutorial.gst.gov.in — succeeded; taxinformation.cbic.gov.in — failed; gst.gov.in homepage — succeeded but not substantively useful).

## Known limitation of this raw-source layer

The single most authoritative possible source — the primary CBIC rule-text repository (taxinformation.cbic.gov.in) — could not be directly fetched (TLS certificate error). Every legal-provision claim in the extracted knowledge that traces to Rule 61, Section 39, Section 47, or Section 50 is therefore sourced via T4 professional summaries that quote the statutory text, not via this research's own direct reading of the primary document. This is flagged, not hidden, and is the main reason the overall confidence level is **SUPPORTED**, not **VERIFIED**.
