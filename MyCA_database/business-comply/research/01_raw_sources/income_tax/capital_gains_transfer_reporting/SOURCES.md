# Sources — Capital Gains, Transfer of Assets & Reporting

Research date: 2026-09-16. Procedure ID: `PROC-ITAX-014` (**new** — no existing placeholder; confirmed absent via dedicated pre-research grep across all existing income-tax procedures, which found only passing cross-references to "capital gain" in `Advance-Tax.md`, `Depreciation.md`, `ITR-1-2-3-4.md`, and `TDS-Non-Resident-Section-195.md`, none a dedicated treatment). ⚠️ Read `Depreciation.md` (`PROC-ITAX-012`) first for the depreciable-asset/block-of-assets overlap (Section 50).

## Tier 4–5 (Secondary — no official Tier 1–2 source independently fetched in this pass)

| # | Source | URL | Notes |
|---|---|---|---|
| 1 | TaxGuru — Capital Gains under New Income tax Act, 2025 for Tax Period 2026-27 | https://taxguru.in/income-tax/capital-gains-income-tax-act-2025-tax-period-2026-27.html | **Directly WebFetched.** States capital-gains computation/exemption provisions are "reorganised into a more logical sequence," reinvestment exemptions (old 54/54B/54D/54EC/54F) now "clustered under new sections like **85-88**"; broader capital-gains chapter uses "new clauses such as **196-203**." **Explicitly does not provide a full section-by-section mapping** — old Sections 2(47) (transfer definition), 50 (depreciable assets), 50B (slump sale), 50C (stamp duty value), 55 (cost of acquisition), 55A (valuation) are named but their new numbers are NOT disclosed by this source. |
| 2 | Bajaj Finserv — LTCG Tax Rate FY 2026-27 - Long Term Capital Gains Rules, and Exemptions | https://www.bajajfinserv.in/investments/understanding-long-term-capital-gains-tax | Confirms current LTCG rate: **12.5% on gains above ₹1.25 lakh for equity** (Section 112A-successor), **12.5% without indexation for most other long-term assets**. |
| 3 | IncorpX — Capital Gains Tax on Property Sale 2026: Rates & Exemptions | https://www.incorpx.io/blog/capital-gains-tax-property-sale-india-2026 | Confirms a **transitional carve-out for resident individuals/HUFs on land/building acquired before 23 July 2024**: option to compute at 12.5% without indexation OR 20% with indexation, whichever gives lower tax. |
| 4 | Foros Knowledge Base — Capital Gains — Overview (Income-tax Act 2025) | https://foros.in/income-tax-act-2025/capital-gains-overview | General cross-check on the new Act's capital-gains chapter structure. |
| 5 | TaxNews/eTaxCare — Capital Gains Tax Rates FY 2025-26 vs FY 2026-27 (Old vs New Act Explained) | https://taxnews.etaxcare.in/2026/04/capital-gains-tax-rates-fy-2025-26-vs.html | Cross-check on the FY 2025-26-to-2026-27 rate transition. |
| 6 | TaxSocial — Capital Gains AY 2026-27: STCG, LTCG, 87A Rebate Trap & Sec 50AA | https://taxsocial.pro/article/capital-gains-tax-ay-2026-27-stcg-ltcg-shares-mutual-funds-87a-trap | Confirms **STCG on listed equity/equity mutual funds: 20% under Section 111A** (raised from 15%); flags a "Section 87A rebate trap" (interaction between the rebate and special-rate capital-gains income) as a distinct, not-independently-researched nuance. |
| 7 | Finlecture — Capital Gains Tax fy 2026-27: LTCG & STCG Rates, Exemptions & Calculator | https://finlecture.in/indian-tax-system/capital-gains-tax-fy-2026-27/ | Cross-check on rate table. |
| 8 | ClearTaxAdvisors — Capital Gains Tax in India: Complete Guide to LTCG, STCG, Rates & Exemptions (FY 2025-26) | https://cleartaxadvisors.in/capital-gains-tax-in-india/ | Cross-check, confirms the general loss-set-off structure: **short-term capital loss may be set off against both STCG and LTCG; long-term capital loss may be set off only against LTCG.** |

## Search queries run

1. "Income-tax Act 2025 capital gains Section 45 to 55A new section numbers LTCG STCG rates 2026-27 indexation removed exemption 54 54EC 54F"

## Known limitations

- **No official Tier 1-2 source (bare-Act mirror, CBDT circular, Income Tax Department portal page) was independently fetched in this pass** — the entire procedure rests on Tier 4-5 secondary sources, one of which (source #1) was directly WebFetched but is itself candid about not providing a full mapping.
- **The exact, section-by-section old-to-new mapping is NOT confirmed for the majority of capital-gains provisions** — only broad RANGE clusters are known (exemptions ~85-88; general chapter ~196-203), not exact individual section numbers for 45 (basic charge), 48 (computation), 50 (depreciable assets), 50B (slump sale), 50C (stamp duty value), 55 (cost of acquisition), 55A (valuation), or 2(47) (transfer definition). This is the single largest gap in this procedure and should be prioritized for a dedicated follow-up pass reading the actual Act schedule/mapping table.
- **Indexation removal**: sources describe indexation as "being phased out in favour of lower flat rates" generally, but the transitional carve-out (source #3) shows indexation has NOT been uniformly removed — a taxpayer may still elect the indexed 20% computation for pre-23-July-2024 land/building. This nuance/exception must not be flattened into a blanket "indexation is gone" statement.
- **Section 50B (slump sale)** and **Section 50C (stamp-duty-value-based full-value-of-consideration deeming rule)** — neither was independently researched in any depth beyond being named as existing old-Act provisions; their current mechanics, rates, and new-Act numbers are all unresearched.
- **The Section 87A rebate interaction with special-rate capital gains income** (flagged by one source as a "trap") was not independently investigated.
- Exemption conditions/caps for Sections 54/54B/54D/54EC/54F (e.g., the ₹10 crore reinvestment cap mentioned by one source) were not independently cross-verified against a second source — `REQUIRES VERIFICATION`.
- Reporting mechanics (which ITR schedule captures capital gains, Schedule CG's current structure) were not independently researched in this pass — cross-reference `ITR-1-2-3-4.md`/`ITR-6.md` for what little is already documented, not re-derived here.
