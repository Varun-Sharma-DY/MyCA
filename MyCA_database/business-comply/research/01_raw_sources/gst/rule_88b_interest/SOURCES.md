# Sources — GST Rule 88B Interest Computation

Research date: 2026-09-03. Procedure ID: `PROC-GST-052`.

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | CGST Rules, 2017 — Rule 88B (manner of calculating interest on delayed payment of tax) | Central Govt — direct URL found at `taxinformation.cbic.gov.in`-mirroring aggregator `taxtmi.com`, not independently fetched from the primary CBIC domain (established domain failure history) | https://www.taxtmi.com/acts?id=40870 ; https://taxguru.in/goods-and-service-tax/cgst-rule-88b-section-50-interest-delayed-payment-gst.html | Inserted by **Notification No. 14/2022-Central Tax, dated 5 July 2022**, with the underlying Section 50 proviso applied **retrospectively to 1 July 2017** (GST's own commencement date) — a genuinely unusual retrospective scope, corroborated by multiple sources. |
| 2 | CGST Act, 2017 — Section 50 (interest on delayed payment, proviso) | Central Govt (mirrored) | (cross-referenced from `../payment_and_ledgers/SOURCES.md`, already documented there) | Rule 88B operationalizes Section 50's net-liability proviso — this file resolves, with a stronger source base, the `REQUIRES VERIFICATION` item left open in `../payment_and_ledgers.md`'s Open Question #2 regarding the net-vs-gross-liability exception. |
| 3 | GSTN — "Advisory on Interest Collection and Related Enhancements" (PDF) | GSTN | https://tutorial.gst.gov.in/downloads/news/advisory_on_interest_calculator.pdf | Official GST-portal advisory confirming the portal-side interest-calculator logic; describes the **effective-from-January-2026-tax-period (filed February 2026)** portal update that automates net-cash-liability computation, crediting the taxpayer for the Electronic Cash Ledger balance held between the due date and the date of debit. |
| 4 | Lakshmikumaran & Sridharan Attorneys — "New Rule 88B providing for manner of calculating interest — Susceptible to challenge?" | LKS Attorneys (established tax law firm) | https://www.lakshmisri.com/insights/articles/new-rule-88b-providing-for-manner-of-calculating-interest-susceptible-to-challenge/ ; https://www.lkslaw.com/insights/articles/new-rule-88b-providing-for-manner-of-calculating-interest-susceptible-to-challenge | Law-firm-published legal analysis (Tier 3, high-credibility) — raises the genuine legal question of whether a **Rule** can validly narrow a **Section 50 proviso's** scope to only the GSTR-3B-late-filing scenario (i.e., whether Rule 88B(2)'s gross-liability default for all other delay causes is itself vulnerable to challenge) — treated here as a documented legal-uncertainty point, not resolved. |
| 5 | Lexology (mirroring the LKS analysis) | Lexology | https://www.lexology.com/library/detail.aspx?g=15f38dcf-e7cb-4046-829b-363fb531f013 | Cross-mirror of source #4. |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 6 | ClearTax — Rule 88B of the CGST Act: Calculating Interest for Late GST Payments | https://cleartax.in/s/rule-88b-of-cgst-rules-interest-calculation | General framework cross-check. |
| 7 | Bizsolindia — "Analysis of Interest under GST" by CA Abhishek Malpani (June 2024) | https://www.bizsolindia.com/article-on-analysis-of-interest-under-gst-by-ca-abhishek-malpani-sr-advisor-bizsolindia-services-pvt-ltd-june-2024/ | Cross-check. |
| 8 | Growthinfy — Rule 88B of CGST Rules: Interest on Delayed GST Payment | https://growthinfy.com/rule-88b-of-cgst-rules/ | Cross-check. |
| 9 | Mundhra Consulting — GST Interest on Net Cash Liability 2026: New Calculation (Rule 88B) | https://mundhraconsulting.com/current-updates/gst-interest-on-net-cash-liability/ | Recency cross-check on the January 2026 portal-automation update. |
| 10 | TaxGuru — Interest on Delayed Payment of GST under Rule 88B of CGST Rules | https://taxguru.in/goods-and-service-tax/interest-delayed-payment-gst-rule-88b-cgst-rules.html | Cross-check, confirms the three-sub-rule structure (88B(1)/(2)/(3)). |
| 11 | GSTHero — Interest On Late Payment of GST: What New Rule 88B Says | https://gsthero.com/blog/interest-on-late-payment-of-gst-when-you-have-to-pay/ | Cross-check. |
| 12 | WFYI — Understanding CGST Rule 88B: Interest Calculation for Delayed GST Remittances | https://wfyi.ai/glossary/understanding-cgst-rule-88b-interest-calculation-delayed-gst-remittances | Cross-check. |

## Search queries run

1. "GST Rule 88B interest calculation CGST Rules 2017 net liability gross liability computation period 2026"
2. "Rule 88B(1) Rule 88B(2) Rule 88B(3) GST interest delayed payment wrongly availed ITC computation days"

## Known limitations

- Direct WebFetch of India Code/CBIC bare-rule text was not attempted, per this project's established failure history; cross-checked via multiple independent mirrors, including one established tax-law-firm legal analysis (LKS Attorneys) treated as a stronger-than-average secondary source given its professional legal-opinion nature.
- **This file resolves — with a stronger, multi-source base — the `REQUIRES VERIFICATION` flag left open in `../payment_and_ledgers/SOURCES.md`'s prior research** regarding the "gross-liability-basis exception" to Section 50(1)'s net-liability interest rule: that prior single-sourced claim is now confirmed to correspond to Rule 88B(2) specifically (any delayed-payment scenario **other than** late GSTR-3B filing before an SCN issues) — but this file does **not** retroactively edit `../payment_and_ledgers.md` itself, per this task's instruction to cross-reference rather than modify existing DRAFTED procedures.
- The LKS Attorneys legal-validity critique (whether Rule 88B(2) impermissibly narrows Section 50's proviso) was not independently, further researched beyond noting its existence and substance — flagged as a genuine open legal question, not a settled matter either way.
- The January 2026 portal-automation update's precise current operational status (i.e., whether it is fully live as described, given this research date of 2026-09-03 postdates the described rollout) was not independently re-confirmed against a more recent GSTN advisory — flagged `REQUIRES VERIFICATION`.
- Rule 88B's interaction with the DRC-01C/Rule 88D automated ITC-mismatch mechanism (already documented in `../itc/SOURCES.md`) and with Rule 37/37A reversal-delay interest (also in `../itc/SOURCES.md`) was cross-referenced conceptually but not independently re-derived here.
