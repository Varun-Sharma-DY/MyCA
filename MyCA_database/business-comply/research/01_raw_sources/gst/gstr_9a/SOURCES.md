# Raw Source Index — GSTR-9A (Composition Taxpayer Annual Return — HISTORICAL)

Research conducted 2026-08-28. Per `CLAUDE.md` §9, source URLs and structured metadata are stored (no document warranted a local copy). No direct WebFetch was attempted on a GSTR-9A-specific primary page this pass. Tier scheme (T1–T5) as defined in `ENTITY_TYPES.md`/`REGISTRATION_UNIVERSE.md`. **This research establishes GSTR-9A as HISTORICAL/NOT CURRENT** — see `../../../02_extracted_knowledge/gst/gstr_9a.md` and `../../../02_procedures/gst/GSTR-9A.md`.

## Primary / official sources (Tier 1–2)

| # | Source title | Authority | Type | URL | Date accessed | Tier | Access method | Supports |
|---|---|---|---|---|---|---|---|---|
| 1 | FAQs > About Form GSTR-9A | GST Portal (tutorial.gst.gov.in) | Official FAQ page | https://tutorial.gst.gov.in/userguide/returns/FAQs_gstr9a.htm | 2026-08-28 | T1/T2 | Referenced via search-result description; not independently fetched in full in this pass | Historical filing mechanics |
| 2 | Circular No. 124/43/2019-GST | CBIC | Official circular (PDF) | https://cbic-gst.gov.in/pdf/circular-cgst-124.pdf | 2026-08-28 | T1 | Referenced via search-result description only; **not independently fetched** — `cbic-gst.gov.in` has failed direct fetch in every prior attempt in this project; not re-attempted here | Cited in connection with FY2017-18/2018-19 optional-filing threshold (₹2cr) — exact scope not independently confirmed from primary text, see "Known limitations" |

## Secondary sources (Tier 3–5)

| # | Source title | Organization | URL | Tier | Supports |
|---|---|---|---|---|---|
| 3 | GSTR-9A: Due Date, Applicability, Format, Penalty, FAQs | ClearTax | https://cleartax.in/s/gstr-9a | T4 | General overview, cross-checked across most claims |
| 4 | GSTR 9A: Eligibility, Due Dates, Format, How to File It, and Penalties | Bajaj Finserv | https://www.bajajfinserv.in/gstr-9a | T4 | Corroborates #3 |
| 5 | GSTR-9A Explained: Annual Return 2026 Guide | GetSwipe | https://getswipe.in/blog/article/gstr-9a-explained-annual-return-composition-scheme | T4 | Current-status framing |
| 6 | GSTR-9A Annual Return Filing – Overview, Due Dates & Format | Tax2Win | https://tax2win.in/guide/gstr-9a | T4 | Corroborates #3 |
| 7 | What is GSTR-9A? Usage and Filing Requirements | Busy | https://busy.in/gst/what-is-gstr-9a-usage-and-filing-requirements/ | T4 | General overview |
| 8 | GSTR 9A: Meaning, Due Date, Eligibility & Filing Process | 5paisa | https://www.5paisa.com/stock-market-guide/tax/gstr-9a | T4 | Corroborates #3 |
| 9 | GSTR-9A: A Complete Guide for Taxpayers | The Munim | https://themunim.com/blog/gstr-9a-complete-guide/ | T4 | General overview |
| 10 | GSTR 9A Annual Return: Meaning, Eligibility, Format & More | Pice | https://piceapp.com/blogs/gstr-9a-annual-return/ | T4 | Corroborates #3 |
| 11 | GSTR 9A Annual Return Filing Guide for Composition Scheme | Fincover | https://www.fincover.com/tax/gstr-9a/ | T4 | Corroborates #3 |
| 12 | GSTR-9 & GSTR-9C Reporting Requirements for FY 2019-20 | TaxGuru | https://taxguru.in/goods-and-service-tax/gstr-9-gstr-9c-reporting-requirements-fy-2019-20.html | T4 | GSTR-9A discontinuation dated alongside GSTR-9's own FY2019-20 exemption context |
| 13 | GSTR-9 Annual Return: Due Date, Applicability, Turnover Limit, Format, Eligibility, Rules | ClearTax | https://cleartax.in/s/gstr-9-annual-return | T4 | Cross-references `../gstr_9/SOURCES.md`; not independently re-fetched, cited for GSTR-9A discontinuation context only |
| 14 | GSTR-9 / GSTR-9C Applicability Checker | Coraa | https://coraa.ai/university/gstr-9-9c-applicability-checker | T4 | General applicability-threshold corroboration |
| 15 | Annual Return (GSTR-9) FY 2019-20 | CA Sunil Kumar | https://www.ca-sunilkumar.com/annual-return-gstr-9-fy-2019-20/ | T3/T4 (CA-authored) | FY2019-20 exemption-threshold context |
| 16 | GSTR-9 Filing - Annual GST Return Process & Due Dates | IndiaFilings | https://www.indiafilings.com/learn/a-comprehensive-guide-to-file-gstr-9 | T4 | General context |
| 17 | All About GSTR 9 Online Filing with Due Dates and Penalty | SAG Infotech | https://blog.saginfotech.com/gstr-9-online-return-filing | T4 | General context |

## Search queries run

1. GSTR-9A composition annual return history current status waived discontinued
2. GSTR-9A last applicable financial year notification waiver exemption FY 2019-20

## Known limitations of this raw-source layer

1. **No direct WebFetch was attempted on a GSTR-9A-specific page.** The official `tutorial.gst.gov.in` FAQ page (#1) was identified via search but not independently fetched.
2. **`cbic-gst.gov.in`'s Circular 124/43/2019-GST (#2) was not independently fetched** — its exact scope regarding the FY2017-18/2018-19 optional-filing threshold (₹2 crore) is corroborated via secondary description only, consistent with this domain's established unreliability across this project.
3. **One source's description of GSTR-4 as "now a quarterly return"** (in the context of describing GSTR-9A's replacement) directly **contradicts this project's own prior, well-corroborated research** (`../gstr_4/SOURCES.md`/`../../../02_extracted_knowledge/gst/gstr_4.md`), which established GSTR-4 as an **annual** return since FY2019-20, with CMP-08 as the separate quarterly payment statement. This single source's claim is treated as an error and **not used** — this project's own prior GSTR-4 research is authoritative here and is cross-referenced rather than re-derived.
4. **The exact notification number(s) anchoring GSTR-9A's discontinuation from FY2019-20 onwards** were not independently identified beyond general secondary-source convergence — flagged `REQUIRES VERIFICATION` for a precise citation.
