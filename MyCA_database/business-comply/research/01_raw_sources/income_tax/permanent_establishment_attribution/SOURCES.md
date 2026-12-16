# Sources — Permanent Establishment (PE) & Business Income Attribution

Research date: 2026-09-16. Procedure ID: `PROC-ITAX-030` (**new** — combines two closely related requested topics, "Section 9(1)(i) Business Connection, PE & Attribution" and "Permanent Establishment (PE) & Business Income Attribution," into one work-unit since they describe the same underlying mechanism from two angles; deepens the attribution-methodology gap `Section9-Deemed-Income-NR-Taxability.md` (`PROC-ITAX-024`) explicitly flagged as Open Question #4). ⚠️ Read `section9_deemed_income_nr_taxability.md` and `international_tax_dtaa_transfer_pricing.md` first — this procedure documents the PE CONCEPT and PROFIT-ATTRIBUTION methodology specifically, not the broader Section 9 deeming taxonomy (already covered) or the TP compliance-form mechanics (already covered).

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | Income Tax Department — Report of the Committee on Profit Attribution to Permanent Establishment in India | Income Tax Department (incometaxindia.gov.in) | https://incometaxindia.gov.in/hindi/Lists/Latest%20News/Attachments/261/Report_of_the_Committee_on_Profit_Attribution_to_PE_in_India_18_4_19.pdf | Official government committee report specifically on PE profit attribution — the most directly relevant Tier 1 source found for this topic. **Direct WebFetch failed (HTTP 403)** — cited but not independently read in this pass; its existence and title are confirmed via search, not its detailed content. |

## Tier 4–5 (Secondary)

| # | Source | URL | Notes |
|---|---|---|---|
| 2 | India Briefing — Permanent Establishment in International Taxation and Indian Tax Law | https://www.india-briefing.com/news/permanent-establishment-in-international-taxation-and-indian-tax-law-30295.html/ | Confirms PE is the "key gateway for taxing non-resident business profits in India," governed by **Section 5(2) and Section 9(1)(i)** of the Income-tax Act domestically, and **Articles 5 & 7 of DTAAs** at the treaty level. |
| 3 | India Company Incorporation — Permanent Establishment Rules in India – Complete Guide | https://indiacompanyincorporation.com/blog/permanent-establishment-rules-in-india/ | Cross-check. |
| 4 | DisyTax — Permanent Establishment in India – Tax Implications Explained | https://disytax.com/permanent-establishment-india/ | Cross-check. |
| 5 | CA Sahuja — Permanent Establishment (PE) in India — Comprehensive Guidance Note for Global Businesses | https://www.casahuja.com/2025/12/permanent-establishment-pe-in-india.html | Confirms India's domestic law defines PE broadly via "business connection" (Section 9(1)(i)), potentially taxing UNATTRIBUTED profits on a **gross presumptive basis (10-20% rates)** where full attribution computation isn't performed — a notable simplified/fallback mechanism distinct from the arm's-length attribution method. |
| 6 | Sorting Tax — Permanent Establishment in India - Article 5 | https://sortingtax.com/permanent-establishment-in-india-article-5/ | Cross-check on the treaty-level (Article 5) PE definition. |
| 7 | SMV Chambers — Permanent Establishment in India: Legal Guide | https://www.smvchambers.com/blog/permanent-establishment-in-india-explained | Cross-check. |
| 8 | PARAMA & Co. — Are you creating a Dependent PE taxable in India by appointing a sales agent in India? | https://paramaco.com/insights/dependent-pe-sales-agent-india/ | Confirms the **Dependent Agency PE** test: an agent who **habitually concludes contracts on behalf of the foreign enterprise, or plays the principal role leading to contract conclusion**, creates a PE even absent any fixed place of business. |
| 9 | Beacon Filing — Permanent Establishment (PE) — Tax Rules in India | https://beaconfiling.com/glossary/permanent-establishment | Cross-check. |
| 10 | Beacon Filing — Permanent Establishment Risk India | https://beaconfiling.com/blog/permanent-establishment-risk-india | Cross-check on practical PE-risk-avoidance considerations. |

## Search queries run

1. "Permanent Establishment India fixed place PE agency PE dependent agent Force of Attraction rule Rule 10 attribution profits business connection Section 9(1)(i)"

## Known limitations

- **The single most directly relevant official source (the Committee Report on Profit Attribution) could not be fetched** (HTTP 403) — its detailed methodology (the specific weightage/formula approach reportedly proposed, involving sales/manpower/assets factors) is **NOT independently confirmed in this pass**, only that such a report exists and addresses this exact topic. This is a significant, acknowledged gap: MyCA should prioritize obtaining this report's actual content before encoding any PE-attribution formula into `04_rules/`.
- **The "Force of Attraction" rule** (a treaty concept under which, once a PE exists, ALL India-sourced profits of a similar nature may be attracted to the PE's tax base, even if not routed through the PE itself) was **named in the search query but not independently confirmed/detailed** in the results returned — flagged as an open item, not assumed to apply or not apply.
- **Rule 10 of the Income-tax Rules** (the domestic-law attribution mechanic, referenced in the search query) was **not independently detailed** — only the general "arm's length, what the PE would have earned as an independent enterprise" principle is confirmed.
- **The gross-presumptive-rate fallback (10-20%) for unattributed profits** is named by one source but its exact triggering conditions and precise rate schedule were **not independently detailed**.
- **Service PE and Construction PE's specific day-count thresholds** (commonly cited as 90 days/183 days respectively in general international-tax practice, per one source's brief mention) were **not independently, deeply verified** against a primary source or cross-corroborated across multiple sources in this pass.
- **The Income-tax Act 2025's successor section number for Section 9(1)(i)/PE-defining provisions** was not specifically re-confirmed in this pass — cross-reference `PROC-ITAX-024`'s own finding that Section 9's number may be retained, not re-derived here.
- No official bare-Act text (Section 9(1)(i), Article 5/7 model text, or Rule 10) was independently WebFetched in this pass.
