# Sources — TDS on NRI/Offshore Passive Income: Sections 196A, 196B, 196C, 196D (and Resident-Side Section 194K Cross-Reference)

Research date: 2026-09-16. Procedure ID: `PROC-TDS-022` (**new** — no existing placeholder; fills the last confirmed genuine gap in the "remaining major TDS transaction-specific sections" scope, after `PROC-TDS-004`'s `special_high_value_transactions.md` was found to already cover 194-IA/194-IB/194M/194N/194-O/194R/194S). ⚠️ Read `TDS-Deductor-Compliance.md` (`PROC-TDS-003`) and `TDS-Non-Resident-Section-195.md` (`PROC-TDS-006`) first — this procedure documents the *specific-income-category* NR withholding sections that sit alongside Section 195's general NR-payment withholding mechanism, not a replacement for it.

## Tier 3–5 (Secondary — no official Tier 1–2 source independently fetched in this pass)

| # | Source | URL | Notes |
|---|---|---|---|
| 1 | TaxTMI — Section 196A: TDS on income in respect of units (of non-resident) | https://www.taxtmi.com/manuals?id=1263 | **Section 196A**: withholding on mutual-fund-unit income paid to non-residents/foreign companies, at the time of credit or payment. **Rate reduced from 20% to 10%** for the current tax year (2026-27) per this source. |
| 2 | TaxTMI — Section 196A blog detail | https://www.taxtmi.com/tmi_blog_details?id=399982 | Cross-corroborates source #1's rate-reduction claim. |
| 3 | ebizfiling — Section 196B of the Income Tax Act: TDS on Units | https://ebizfiling.com/blog/section-196b-tds-on-income-from-units/ | **Section 196B**: applies only to a qualifying Offshore Fund, units purchased in foreign currency. Confirms **10% TDS** on income in respect of units (cross-referenced to Section 208 in the aggregated search synthesis — section number not independently verified against a primary source), and **12.5% TDS on long-term capital gains** arising from transfer of such units. |
| 4 | Busy.in — Section 194K: TDS on Mutual Fund Income | https://busy.in/tds/section-194k-tds-on-mutual-fund-distributions-demystified/ | **Section 194K** (resident-side, distinct from 196A's NR-side equivalent): TDS on mutual fund income/dividend distributions to RESIDENT unit-holders. Threshold **reduced from ₹10,000 to ₹5,000** per this source (`REQUIRES VERIFICATION` — single-sourced). |
| 5 | Tax Garden — Section 194K TDS on Mutual Funds 2026 | https://taxgarden.in/blog/section-194k-tds-mutual-fund-dividend-income-india-2026 | Cross-check on Section 194K's resident-side scope and current applicability. |
| 6 | TDSMAN — TDS/TCS Rate Chart, Tax Year 2026-27 | https://www.tdsman.com/downloads/TDS_and_TCS-rate-chart-2027.pdf | General rate-chart cross-check (not independently WebFetched in this pass — cited via aggregated search synthesis only). |
| 7 | IncorpX — New TDS Rates FY 2026-27: Section-Wise Chart | https://www.incorpx.io/blog/new-tds-rates-fy-2026-27-section-wise-chart | General rate-chart cross-check for 196C/196D confirmation. |
| 8 | Aggregated search synthesis — Section 196C (foreign currency bonds/GDRs) | Surfaced via WebSearch, no single URL isolated | **Section 196C**: 10% TDS on interest or dividend income from foreign currency bonds or Global Depository Receipts (GDRs) referred to in Section 115AC of the 1961 Act (successor-section cross-reference not independently confirmed). |
| 9 | Aggregated search synthesis — Section 196D (FII securities income) | Surfaced via WebSearch, no single URL isolated | **Section 196D**: 20% TDS on income in respect of securities held by Foreign Institutional Investors (cross-referenced to Section 210(1) in the aggregated synthesis — section number not independently verified against a primary source). |

## Search queries run

1. "Income Tax Section 196A 196B 196C 196D TDS non-resident mutual fund units offshore fund FII rates 2026 194K"

## Known limitations

- **No official Tier 1–2 source (bare-Act mirror, CBDT circular, or Income Tax Department portal page) was independently fetched in this pass** — every finding here rests on Tier 4–5 secondary sources, several of which were only accessible via WebSearch's own aggregated synthesis rather than direct WebFetch. This procedure's overall verification status is therefore weaker than most other TDS-domain procedures in this project, and is flagged as such.
- **The internal cross-references these sources give to "Section 208" (196B) and "Section 210(1)" (196D)** are themselves unconfirmed — it is not established in this pass whether these are references to sections of the *current* 1961 Act, the *new* Income-tax Act 2025, or a source's own internal citation error. Treated as `REQUIRES VERIFICATION`, not repeated as settled fact.
- **The Income-tax Act 2025 successor-section numbers for 196A/196B/196C/196D themselves were not found in this pass** — unlike several other TDS sections in this project (which have confirmed old→new mappings), these four sections' new-Act numbering remains completely unresearched. This is the single largest gap in this procedure.
- **Section 194K's ₹5,000 threshold-reduction claim is single-sourced** and not independently cross-corroborated against an official rate chart in this pass — `REQUIRES VERIFICATION`.
- **The interaction between Section 195 (general NR withholding) and these specific-category sections (196A-D)** — i.e., which section takes precedence when a payment could arguably fall under both — was not independently researched; cross-reference `PROC-TDS-006` for the general mechanism this procedure's categories sit alongside.
- Threshold/exemption conditions (e.g., a minimum payment threshold below which no withholding applies, if any) for each of the four sections were not independently confirmed.
- No content was found on TDS return/challan mechanics specific to these four sections (e.g., whether they route through the same Form 27Q used for other NR withholding, or a distinct form) — cross-reference `PROC-TDS-001`'s general returns/certificates treatment, not re-derived here.
