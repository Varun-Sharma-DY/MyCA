# Sources — TDS on Interest, Commission/Brokerage & Professional/Technical Fees — Sections 194A/194H/194J

Research date: 2026-09-15. Procedure ID: `PROC-TDS-016` (new — `../tds_deductor_compliance.md` (PROC-TDS-003) lists 194A/194H/194J in its category table but explicitly flagged every one of their current rates/thresholds as `REQUIRES VERIFICATION`, not independently confirmed at the time. This file resolves those flags with fresh, dated research).

## ⚠️ Central Finding — Finance Act 2025 Materially Changed All Three Provisions

All three sections received **threshold increases** (and, for 194H, a **rate cut**) effective **FY 2025-26**, per the Finance Act 2025. This directly resolves `../tds_deductor_compliance.md`'s open questions on these three categories, and supersedes any pre-2025 commentary still citing the old figures.

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | Section 194A — interest (other than securities/bank-savings), current thresholds (CURRENT, effective FY 2025-26) | Central Govt (via secondary aggregation) | https://pyrelo.in/tools/data-tools/tds-rate-chart | Threshold raised to **₹50,000** (ordinary depositors, up from ₹40,000) and **₹1,00,000** (senior citizens, up from ₹50,000). **Rate remains 10%** with valid PAN. |
| 2 | Section 194H — commission/brokerage, current rate and threshold (CURRENT, effective FY 2025-26) | Central Govt (via secondary aggregation) | https://taxgst.in/tds-rates-thresholds-fy-2025-26/ | **Rate reduced to 2%** (from 5%). **Threshold raised to ₹20,000** (from ₹15,000). |
| 3 | Section 194J — professional/technical fees, current threshold (CURRENT, effective FY 2025-26) | Central Govt (via secondary aggregation) | https://taxgst.in/tds-rates-thresholds-fy-2025-26/ | **Threshold raised to ₹50,000** (from ₹30,000). **Rates unchanged**: **10%** for professional services/royalty; **2%** for technical services, call-centre operations, and certain royalty categories. |
| 4 | Section 194J professional-vs-technical distinction (CURRENT, cross-referenced) | Central Govt (via secondary aggregation) | https://www.taxbuddy.com/blog/tds-rate-section-194a-vs-194j-interest-vs-professional | "Professional services" (legal, medical, engineering, architecture, accountancy, technical consultancy, interior decoration, and other Section 44AA-notified professions) attract **10%**; "technical services" (managerial, technical, or consultancy services **not** amounting to the rendering of professional services in that sense, and not construction-related) attract **2%** — the same category taxonomy already established for Section 44AA in `../../income_tax/books_of_account.md`, now confirmed to also govern the 194J rate split. |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 5 | TaxBuddy — TDS Rate Under Section 194A vs Section 194J | https://www.taxbuddy.com/blog/tds-rate-section-194a-vs-194j-interest-vs-professional | Cross-check. |
| 6 | ClearTax — TDS Rate Chart for FY 2026-27 | https://cleartax.in/s/tds-rate-chart | Cross-check. |
| 7 | The India Post — TDS Rate Chart FY 2025-26 (AY 2026-27) | https://indiapost.org/tds-rate-chart | Cross-check. |
| 8 | IndiaFilings — TDS Rate Chart - Section-wise Rates & Threshold Limits | https://www.indiafilings.com/learn/tds-rate-chart | Cross-check. |
| 9 | TaxClue — TDS Rate Chart FY 2025-26 — All Sections | https://taxclue.in/blog/tds-rate-chart-fy-2025-26 | Cross-check. |

## Search queries run

1. "Section 194A interest TDS 10% threshold 40000 50000 senior citizen Section 194H commission brokerage 5% threshold 15000 Section 194J professional 10% technical 2% threshold 30000 current rate FY 2025-26"

## Known limitations

- Direct WebFetch of official Income Tax Department/CBDT Finance-Act-2025 notification text was not attempted in this pass; findings rest on convergent secondary-source corroboration across 5+ independent rate-chart sources, all consistently citing the same revised figures.
- **The exact Section 393 payment codes for 194A/194H/194J** were not independently re-verified in this pass beyond the codes already tentatively noted in `../tds_deductor_compliance.md` (1021/1006/1026-1027) — this file focuses on rate/threshold currency, not re-confirming the payment-code mapping.
- **Section 194A's exemption list** (e.g., interest paid by/to banking companies, cooperative societies engaged in banking, interest on notified bonds/debentures, interest paid by a firm to a partner) was not exhaustively catalogued in this pass — only the general threshold/rate structure is established.
- **Section 194H's exclusions** (e.g., commission paid by an underwriter, or turnover-based insurance commission separately covered under Section 194D) were identified conceptually via cross-reference to `../tds_insurance_194d_194da.md` but not exhaustively, independently re-derived here.
- **The exhaustive Section 44AA-notified-professions list** underlying the 194J professional/technical split was cross-referenced to `../../income_tax/books_of_account.md`'s own already-flagged incomplete list, not independently re-derived or completed here.
- Whether the Finance Act 2025 threshold changes for these three sections took effect from 1 April 2025 specifically, or from a different date within FY 2025-26, was described generally as "effective FY 2025-26" across sources but not pinned to an exact commencement date.
