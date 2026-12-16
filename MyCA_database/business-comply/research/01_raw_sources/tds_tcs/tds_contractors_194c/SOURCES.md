# Sources — TDS on Payments to Contractors & Sub-Contractors — Section 194C

Research date: 2026-09-15. Procedure ID: `PROC-TDS-015` (new — `../tds_deductor_compliance.md` (PROC-TDS-003) documents 194C only as a single category-table row: rates 1%/2%, thresholds ₹30,000/₹1,00,000, payment codes 1023/1024. This file researches the "work" definition, sub-contractor distinction, and the individual/HUF exemption mechanics that file's own scoping deliberately did not cover).

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | Income-tax Act, 1961 — Section 194C, Explanation (definition of "work") | Central Govt (mirrored) | https://taxguru.in/income-tax/section-194c-tds-payments-contractors-sub-contractors.html | "Work" is defined broadly to expressly include **advertising**, **broadcasting or telecasting**, **catering**, and **contract manufacturing/supply of goods to specification** using material purchased from the customer, plus **carriage of goods or passengers by any mode of transport other than railways**. |
| 2 | The customer-material test for manufacturing contracts (CURRENT) | Central Govt (via secondary aggregation) | https://taxguru.in/income-tax/section-194c-tds-payments-contractors-sub-contractors.html | If the **customer supplies the material** for a manufacturing contract, it falls within "work" under Section 194C. **If the contractor sources its own material** (not supplied by the customer), the contract is **excluded** from Section 194C's "work" definition entirely — a materially important boundary since it determines whether 194C applies at all, not merely at what rate. |
| 3 | Sub-contractor definition (CURRENT) | Central Govt (via secondary aggregation) | https://taxguru.in/income-tax/section-194c-tds-payments-contractors-sub-contractors.html | A **sub-contractor** is a person/entity that contracts with the (main) contractor to supply labour/workforce, or otherwise carry out the whole or part of the work the main contractor has undertaken. Payments by the main contractor to a sub-contractor are themselves separately subject to Section 194C TDS. |
| 4 | Rates and thresholds (CURRENT, cross-referenced and confirmed) | Central Govt (via secondary aggregation) | https://blog.tdsman.com/2026/06/tds-on-payments-to-contractors-section-3931-section-194c/ | **1%** where the payee is an **individual/HUF** (with valid PAN); **2%** for **other payees** (companies, firms, etc.). Thresholds: **₹30,000 per single contract**, or **₹1,00,000 aggregate in the financial year** — confirms the figures already established in `../tds_deductor_compliance.md`, with the Section 393(1) mapping additionally reconfirmed here. |
| 5 | Individual/HUF payer exemption (CURRENT — a genuine, dated statutory change) | Central Govt (mirrored) | https://taxguru.in/income-tax/section-194j-194c-monetary-limit-unchanged-individual-huf.html | **Since the Finance Act, 2020**, Sections 194C and 194J's individual/HUF-payer exemption is **no longer defined by a floating cross-reference to whatever Section 44AB's audit threshold currently is** — instead, the exemption threshold is written **directly into 194C/194J itself** as an absolute figure: **₹1 crore (business) / ₹50 lakh (profession)** in the preceding financial year. An individual/HUF payer below this figure is **not required to deduct TDS under Section 194C at all**, regardless of the size of any single contractor payment. **Personal-use payments** by an individual/HUF (for personal purposes, or for a family member's personal purposes) are excluded from Section 194C entirely, independent of the turnover test. |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 6 | 5paisa — Section 194C: TDS on Contractor & Sub-Contractor Payments | https://www.5paisa.com/stock-market-guide/tax/194c-of-income-tax | Cross-check. |
| 7 | Axis Max Life Insurance — Section 194C - TDS on Payment to Contractor | https://www.axismaxlife.com/blog/tax-savings/section-194c | Cross-check. |
| 8 | Bajaj Finserv — Section 194C - TDS on Payment to Contractor | https://www.bajajfinserv.in/investments/section-194c-of-income-tax-act | Cross-check. |
| 9 | Scripbox — Section 194C of Income Tax Act: TDS on Payments to Contractors 2026 | https://scripbox.com/tax/section-194c/ | Cross-check. |
| 10 | TaxSpanner — TDS on Contractor and Sub-Contractor Payments | https://taxspanner.com/learning-resource/blog-articles/tds-on-contractor-and-sub-contractor-payments-key-provisions-of-section-194c | Cross-check. |
| 11 | Ebizfiling — Section 194C of the Income Tax Act: TDS on Contractors | https://ebizfiling.com/blog/section-194c-tds-on-payment-to-contractors/ | Cross-check. |
| 12 | Finance Whisper — Section 194C: TDS on Payments to Contractors & Sub-Contractors | https://finwhisp.com/section-194c-tds-on-payments-to-contractors-sub-contractors-rates-limits-compliance-guide/ | Cross-check. |
| 13 | Piramal Finance — What is Section 194c in TDS? | https://www.piramalfinance.com/vidya/a-comprehensive-guide-for-section-194c-in-tds | Cross-check. |
| 14 | CallMyCA — Section 194C – TDS on Contractor and Subcontractor Payments | https://callmyca.com/blog/section-194c | Cross-check. |
| 15 | StartupAdvisory — Section 194C: TDS on Payments to Contractors — 2026 Guide (Now Section 393) | https://www.startupadvisory.in/blog-section-194c-tds-on-contractor.htm | Section 393 mapping cross-check. |
| 16 | TaxQueries — Section 194C TDS on Contractors for FY 2026-27: Rates, Thresholds, Transporter Exemption | https://www.taxqueries.in/2023/08/demystifying-section-194c-understanding.html | Transporter-exemption cross-check (see limitations below). |

## Search queries run

1. "Section 194C contractor sub-contractor definition \"work\" explanation advertising broadcasting catering manufacturing customer material individual HUF exemption 44AB 2026"

## Known limitations

- Direct WebFetch of official Income Tax Department bare-act text was not attempted in this pass; findings rest on convergent secondary-source corroboration.
- **The specific transporter exemption** (historically, no TDS on payments to a transport-operator who furnishes PAN and owns ≤10 goods carriages, a specific carve-out cross-referenced conceptually to `../special_high_value_transactions.md`'s own Section 194C(6)/(7)-adjacent transporter framework, though not independently re-derived here) was identified by title in one source but **not independently, deeply researched** to its exact current mechanics/reporting requirement (historically a mandatory declaration + PAN furnished, with the payer required to report the transaction to the tax authority even at nil TDS).
- **The exact current Section 393 payment code(s) for Section 194C** (as distinct from the already-confirmed 1023/1024 in `../tds_deductor_compliance.md`) was not independently re-verified beyond that prior finding.
- **Whether the ₹1 crore/₹50 lakh individual/HUF exemption threshold is tested against the immediately preceding financial year only, or has any different look-back mechanic**, was described generally but not verified against primary text.
- **The precise scope of "carriage of goods or passengers by any mode of transport other than railways"** — specifically whether this excludes owner-operators of a single vehicle, or captures all such arrangements regardless of scale — was not exhaustively researched.
- **Aggregation mechanics across multiple contracts with the same contractor within a year** (i.e., how the ₹30,000-single-contract vs. ₹1,00,000-aggregate tests interact when a payer has several small contracts with one payee) were described at a high level but not stress-tested against edge cases.
