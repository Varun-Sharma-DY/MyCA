# Raw Source Index — GSTR-5 (Return for Non-Resident Taxable Persons)

Research conducted 2026-08-27. Per `CLAUDE.md` §9, source URLs and structured metadata are stored (no document warranted a local copy). **Two direct WebFetch attempts were made on official GST-portal pages — both succeeded** (a rarer outcome in this project than the usual mixed/failed results with `cbic-gst.gov.in`/`ewaybillgst.gov.in`), and directly resolved a due-date conflict found across secondary sources — see "Known limitations." Tier scheme (T1–T5) as defined in `ENTITY_TYPES.md`/`REGISTRATION_UNIVERSE.md`.

## Primary / official sources (Tier 1–2)

| # | Source title | Authority | Type | URL | Date accessed | Tier | Access method | Supports |
|---|---|---|---|---|---|---|---|---|
| 1 | Manual > Form GSTR-5 | GST Portal (tutorial.gst.gov.in) | Official user manual | https://tutorial.gst.gov.in/userguide/returns/GSTR-5.htm | 2026-08-27 | T1/T2 | **Fetch attempted — succeeded.** Confirmed the procedural filing workflow (data entry → payment → DSC/EVC submission) but did **not** contain due-date, late-fee, or frequency information. | Filing workflow/mechanics |
| 2 | FAQs > Form GSTR-5 | GST Portal (tutorial.gst.gov.in) | Official FAQ page | https://tutorial.gst.gov.in/userguide/returns/GSTR-5_FAQ.htm | 2026-08-27 | T1/T2 | **Fetch attempted — succeeded, and directly resolved the due-date conflict**: confirmed 13th of the succeeding month (current, tax periods from October 2022 onwards) vs. 20th of the succeeding month (historical, July 2017 – September 2022), both subject to the "or within 7 days of closing business, whichever is earlier" qualifier. Also confirmed the late-fee calculation *method* (days late × per-day rate) without stating the per-day rate itself, and confirmed the FAQ content does not address full non-filing consequences. | Due date (current vs. historical), late-fee calculation method |
| 3 | Form GSTR-5 [See rule 63] Return for Non-resident taxable person (official form template, mirrored) | GSTN (mirrored by GSTZen) | Official form (PDF, mirrored copy) | https://img-www.gstzen.in/articles/gst/forms/returns/gstr-5/form-gstr-5.pdf | 2026-08-27 | T1/T2 (content) hosted on a T4 mirror — not independently verified as an unaltered copy | Referenced via search-result description; not independently fetched in full | Form structure/field reference |
| 4 | Section 39 - Furnishing of returns in GSTR-3B, 4, 5, 6, 7 | GST Gyaan | Primary-section explainer (quotes Section 39 text) | https://gstgyaan.com/section-39-furnishing-of-returns-in-gstr-3b-4-5-6-7 | 2026-08-27 | T4 (secondary explainer of a T1 provision) | Referenced via search-result description | Section 39 legal basis |

## Secondary sources (Tier 3–5)

| # | Source title | Organization | URL | Tier | Supports |
|---|---|---|---|---|---|
| 5 | GSTR-5: For Non-Residents Taxable Persons – Return Filing, Format, Eligibility & Rules | Aditya Birla Capital | https://www.adityabirlacapital.com/abc-of-money/gstr5-gst-return | T4 | General overview; originally cited the (historical) 13th-only framing without the Oct-2022 changeover context — corrected against #2 |
| 6 | GSTR-5 Guide: Non-Resident Taxpayer Filing & 2026 Due Dates | Busy | https://busy.in/gst/what-is-gstr-5/ | T4 | Current due date, general overview |
| 7 | GSTR 5: A Guide for Non-Resident Taxpayers in India | CaptainBiz | https://www.captainbiz.com/blogs/gstr-5-everything-you-need-to-know/ | T4 | General overview |
| 8 | GSTR-5: For Non Resident Taxable Persons - Return Filing | ClearTax | https://cleartax.in/s/gst-return-gstr5 | T4 | General overview, cross-checked across most claims |
| 9 | Filing of GSTR-5 for Non-Resident Taxpayers | Compliance Calendar | https://www.compliancecalendar.in/learn/filing-of-gstr-5-for-non-resident-taxpayers | T4 | General overview |
| 10 | UNDERSTANDING GSTR-5 — STATUTORY PROVISIONS, FILING PROCESS AND COMPLIANCE UNDER GST | TaxOSmart | https://www.taxosmart.com/blogsv2/blogDetails/understanding-gstr-5-statutory-provisions-filing-process-and-compliance-under-gst | T4 | Statutory framework overview |
| 11 | GSTR-5 Filing for Non-Resident Taxpayers: Due Date & Penalty | IndiaFilings | https://www.indiafilings.com/learn/gstr-5-filing | T4 | Due date, penalty |
| 12 | GSTR-5 Return: Filing Guide for Non-Residents in India | DisyTax | https://disytax.com/gstr-5-return-filing-non-residents-india/ | T4 | General overview |
| 13 | Everything You Need to Know About GSTR 5 | Refrens | https://www.refrens.com/grow/gstr-5/ | T4 | Required fields, table structure |
| 14 | GSTR 5 Format - Details to Know | Accoxi | https://www.accoxi.com/blogs/gstr-5-format-details-to-know/ | T4 | Corroborates #13 |
| 15 | GSTR-5 Return Filing for Non-Residents: Rules & Requirements | 5paisa | https://www.5paisa.com/stock-market-guide/tax/gstr-5 | T4 | General overview |
| 16 | GSTR-5: For Non-Residents — Return Filing, Format, Eligibility & Consequences | Deskera | https://www.deskera.com/blog/gstr5/ | T4 | General overview |
| 17 | GSTR-5 Late Fees & Penalties for Non-Compliance | CaptainBiz | https://www.captainbiz.com/blogs/late-fees-and-penalties-for-non-compliance-in-gstr-5/ | T4 | Late fee/interest figures |
| 18 | GSTR 5 | OneGST | https://guidebook.onegst.com/gstr/gstr-5 | T4 | General overview |
| 19 | GSTR-5 Compliance for Non-Resident Taxable Persons in India | IndiaFilings | https://www.indiafilings.com/gst-registration-for-foreigners/gstr-5-filing | T4 | Registration/return relationship |
| 20 | Latest GSTR-5 Amendments, Changes and Revisions | CaptainBiz | https://www.captainbiz.com/blogs/latest-gstr-5-amendments-changes-and-revisions/ | T4 | Amendment mechanics, common errors |
| 21 | GST Compliance – Form GSTR-5 (Non-Resident Taxable Person) | GST India Guide | https://gstindiaguide.com/gst-compliance-form-gstr-5-non-resident-taxable-person/ | T4 | General overview |

## Search queries run

1. GSTR-5 non-resident taxable person return purpose CGST Rule 63 due date
2. GSTR-5 required fields outward supplies imports ITC amendment credit debit note
3. GSTR-5 late fee interest penalty non-resident registration validity expiry
4. GSTR-5 due date 13th vs 20th notification change Finance Act 2020 Section 39(5) which is current
5. "GSTR-5" due date "13th" OR "20th" site:gst.gov.in OR site:cbic.gov.in OR site:cbic-gst.gov.in
6. GSTR-5 non-filing blocks next month return Rule 138E impact consequences
7. GSTR-5 common errors mistakes stock details table 8 amendment restrictions

Plus 2 WebFetch attempts on official `tutorial.gst.gov.in` pages (#1, #2 above) — **both succeeded**, an unusually clean outcome relative to most prior GST procedures in this project.

## Known limitations of this raw-source layer

1. **The exact notification/circular anchoring the October 2022 due-date change (20th → 13th) was not independently identified** — the change itself, and its October 2022 effective boundary, is confirmed directly by the official GST-portal FAQ page (#2), but the specific notification number was not found in this pass. Treated as `SUPPORTED` (officially-confirmed fact, unconfirmed citation number) rather than fully `VERIFIED`.
2. **The claim that GSTR-5 non-filing blocks the following month's GSTR-5 filing** ("domino effect") rests on a single T4 source found in this pass, not corroborated by an official source or a second independent secondary source, and not confirmed to operate via the same Rule 59(6)/Rule 138E mechanisms already documented for regular taxpayers in `../gstr_1.md`/`../e_way_bill.md` (which apply to GSTR-3B/GSTR-1, not explicitly to GSTR-5's NRTP-specific filing chain). Flagged `REQUIRES VERIFICATION` in the extraction.
3. **The mirrored form PDF (#3)** is hosted on a third-party site (GSTZen), not the GST portal itself — treated as indicative of form structure only, not as an authoritative unaltered primary text.
4. **`cbic-gst.gov.in`/`taxinformation.cbic.gov.in` were not attempted** for Section 39/Rule 63 primary text, per the standing project practice of not re-attempting domains that have failed in every prior attempt across this project.
