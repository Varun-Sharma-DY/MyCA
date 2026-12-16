# Sources — Income Tax Return Filing (ITR-5 — Firm/LLP/AOP/BOI)

Research date: 2026-09-03. Procedure ID: `PROC-ITAX-002` (converting the existing "ITR Filing — Partnership/LLP (ITR-5)" NOT STARTED placeholder, scope confirmed/expanded to explicitly include AOP/BOI per this task — not a new ID).

Governing-law context (AY 2026-27 governed by the 1961 Act/Section 139; Tax Year 2026-27/Section 263 not yet practically operative) cross-referenced in full from `../itr_1_2_3_4/SOURCES.md`, not repeated here.

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | Income-tax Act, 1961 — general ITR-5 applicability provisions (current for AY 2026-27) | Central Govt (mirrored) | https://legalsuvidha.com/blog/itr-5-form-overview | ITR-5 applies to firms, LLPs, AOPs, BOIs, and other entities not eligible for ITR-1/2/3/4 or required to use ITR-6/7. |
| 2 | Income-tax Act, 1961 — Section 40(b) (partner remuneration/interest deduction conditions) | Central Govt (mirrored) | https://taxgarden.in/blog/partnership-firm-income-tax-rate-section-40b-itr-5-india-ay-2026-27 | Deduction requires **both** deed-authorization **and** compliance with the Finance-Act-prescribed ceiling; interest to partners generally deductible up to **12% simple interest per annum**. **Section 40(b)'s remuneration ceiling applies to firms but explicitly NOT to LLPs** — a key firm-vs-LLP distinction. |
| 3 | MCA Form 11 (LLP annual return) cross-reference | MCA (cross-referenced from this project's existing LLP-domain scaffolding, not independently re-researched — the `llp` domain remains largely unresearched in this project per prior task summaries) | (per search-result aggregation) | Partner names, PAN, profit-sharing ratios, and turnover figures in ITR-5 and MCA Form 11 must align — a cross-filing consistency requirement. |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 4 | IndiaTax.AI — ITR-5 Filing for Partnership Firm AY 2026-27 | https://indiatax.ai/blog/itr-5-partnership-firm-ay-2026-27 | General framework cross-check. |
| 5 | Legal Suvidha — ITR-5 Form Overview AY 2026-27 | https://legalsuvidha.com/blog/itr-5-form-overview | Cross-check. |
| 6 | PKC India — ITR-5 Filing Guide for Partnership Firms & LLPs AY 2026-27 | https://www.pkcindia.com/blog/itr-5-filing-for-partnership-firms-llps-due-date-and-step-by-step-process-for-ay-2026-27/ | Cross-check. |
| 7 | Amit Siddhi and Associates — Partnership Firm & LLP ITR Filing FY 2025-26 (AY 2026-27) | https://caamitaagrawal.com/blog/partnership-firm-llp-itr-filing-fy-2025-26-ay-2026-27 | Cross-check. |
| 8 | Reconscribe — ITR-5 AY 2026-27: Firms, LLPs and AOPs Guide | https://reconscribe.com/itr-5-ay-2026-27/ | Cross-check. |
| 9 | Tax Garden — ITR 5 Filing Guide AY 2026-27: Partnership Firms, LLPs, AOPs, and BOIs | https://taxgarden.in/blog/itr-5-filing-guide-ay-2026-27-partnership-firm-llp-aop | Cross-check across all four entity categories. |
| 10 | Tax Garden — Partnership Firm Tax: Rate & Rules AY 2026-27 | https://taxgarden.in/blog/partnership-firm-income-tax-rate-section-40b-itr-5-india-ay-2026-27 | Section 40(b) and schedule-structure cross-check. |

## ⚠️ Expansion 2026-09-16 — Finance Act 2024 Revised Section 40(b) Limits & Section 194T TDS

| # | Source | URL | Notes |
|---|---|---|---|
| 11 | Secondary aggregation — Finance (No. 2) Act, 2024 revised Section 40(b) remuneration limits | (per search aggregation) | Confirms the **Finance Act 2024 revision, effective AY 2025-26 onward** (i.e., already the operative limit for AY 2026-27, the year this project's ITR-5 procedure governs): on the **first ₹6,00,000 of book profit**, maximum deductible remuneration = the **greater of ₹3,00,000 or 90% of book profit**; on the **balance of book profit**, **60%**. **Worked example confirmed**: a firm with ₹10,00,000 book profit → ₹5,40,000 (90% of ₹6,00,000) + ₹2,40,000 (60% of the remaining ₹4,00,000) = **₹7,80,000 maximum deductible remuneration**. This is a materially more specific figure than this file's prior "Finance-Act-prescribed ceiling" placeholder language. |
| 12 | Secondary aggregation — Section 194T (TDS on partner payments) | (per search aggregation) | **New cross-domain finding**: **Section 194T**, effective **1 April 2025**, imposes **10% TDS** on payments of remuneration/interest/commission/bonus to a partner where the **aggregate to that partner exceeds ₹20,000 in the financial year**. This is a TDS-domain obligation, not independently deeply researched here — flagged as a dependency; this project's existing `tds_tcs` domain procedures do not appear to separately document Section 194T yet. |

## Search queries run

1. "ITR-5 firm LLP AOP BOI applicability partner remuneration interest Section 40(b) audit Schedule tax regime AY 2026-27"
2. "Section 40(b) revised limits Finance Act 2024 partner remuneration 90 percent 60 percent book profit AY 2025-26" (2026-09-16)
3. "Section 194T TDS partner remuneration interest 10 percent effective date firms LLP" (2026-09-16)

## Known limitations

- Direct WebFetch of official Income Tax Department bare-form/instruction pages was not attempted for ITR-5 specifically in this pass; cross-checked via 6+ independent secondary sources.
- **This project's existing LLP-domain research (`01_raw_sources/llp/`, `02_extracted_knowledge/llp/`) remains largely unresearched scaffolding** per prior task context — the MCA Form 11 cross-filing-consistency point is noted here as a dependency but not independently re-verified against dedicated LLP-domain research, since that domain has not yet been substantively researched in this project.
- The complete list of ITR-5 schedules (Schedule BP, Schedule Partners, Schedule 40(b), and others) was identified but not exhaustively catalogued to every schedule in this pass — only the categories most relevant to MyCA's SME/firm/LLP target audience were detailed.
- Tax-regime (old vs. new) implications specific to firms/LLPs/AOPs/BOIs under ITR-5 were not independently, deeply researched — firms/LLPs generally have a single flat-rate structure rather than the individual old-vs-new-regime slab choice, but this was not exhaustively confirmed against current-year specifics.
- Audit-linkage specifics (when a firm/LLP filing ITR-5 also requires a tax audit) are cross-referenced conceptually to `../tax_audit.md` (researched in this same task) rather than independently re-derived here.
- The exact current AOP/BOI-specific applicability nuances (e.g., taxation at maximum marginal rate in certain AOP/BOI configurations) were identified in general professional knowledge but not independently, freshly source-verified in this pass — flagged `REQUIRES VERIFICATION`.
- ~~Section 194T (source #12) was identified as a genuine TDS-domain gap~~ — **RESOLVED 2026-09-16**: see `../../tds_tcs/tds_partner_payments_194t/SOURCES.md` (`PROC-TDS-023`), a dedicated new procedure closing this cross-domain gap.
- The Section 40(b) revised-limits figures (source #11) rest on secondary-source aggregation, not an independently fetched primary Finance Act 2024 text.
