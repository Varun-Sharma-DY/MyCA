# Income Tax Depreciation & Capital Asset Tax Treatment

Built from `../../02_extracted_knowledge/income_tax/depreciation.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Unresolved section-number conflict

The 2025-Act successor to Section 32 is disputed between sources as **Section 33** or **Section 34** — formally logged at `../../05_conflicts_and_review/conflicts/depreciation_section_32_successor_number.md`. **⚠️ Updated 2026-09-16**: additional evidence (a source explicitly comparing the enacted Act "as passed" against the Bill draft) now leans toward **Section 33**, but per `CLAUDE.md` §7/§8 a single Tier 4-5 source does not upgrade a formally-logged conflict to resolved. Status remains **UNRESOLVED**; not resolved here.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-012 (new)
- **Procedure name:** Depreciation & Capital Asset Tax Treatment
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The block-of-assets/WDV depreciation mechanism allowing a business to recover the cost of capital assets over time as a tax deduction, including the 180-day half-rate rule, additional depreciation for new manufacturing/power-generation plant & machinery, and the short-term-capital-gains consequence of a block's disposal proceeds exceeding its WDV.

## WHEN (Trigger)

Any year in which a business holds depreciable capital assets used for business/professional purposes — a continuous, recurring computation each assessment year, not a one-time filing event. Additional depreciation triggers specifically on new-plant-and-machinery acquisition by eligible manufacturing/power-generation businesses.

## WHAT INFORMATION IS REQUIRED

Fixed-asset register: asset category (block), cost, date put to use, disposal proceeds/date if sold, opening WDV per block, manufacturing/power-generation business classification (for additional depreciation eligibility).

## WHAT DOCUMENTS ARE REQUIRED

Purchase invoices, installation/put-to-use records, sale/disposal records, prior-year depreciation schedules (Form 3CD Annexure/depreciation chart from the tax audit, where applicable — `../Tax-Audit.md`).

## HOW — Step-by-Step

1. Classify each capital asset into its block (by rate category).
2. Compute opening WDV per block; add cost of assets acquired during the year; subtract disposal proceeds during the year.
3. Apply the 180-day rule: full rate if put to use on/before the cutoff, 50% rate if put to use after.
4. Apply additional depreciation (20% of cost) for eligible new manufacturing/power-generation plant & machinery, subject to its own 180-day half-rate sub-rule.
5. Check block cessation/negative-WDV: if disposal proceeds exceed the block's WDV, treat the excess as short-term capital gain (cross-referenced conceptually to Capital Gains, out of this task's scope).
6. On succession/amalgamation/demerger, apportion the year's aggregate depreciation pro-rata by day-count between predecessor and successor.
7. For Tax Year 2026-27 onward: carry forward the 31 March 2026 WDV balance unchanged as the opening WDV under the 2025 Act's successor provision (33 or 34, unresolved).

## WHERE

Not a standalone filing; feeds into the business/professional-income computation of the applicable ITR form, and into Form 3CD's depreciation-reporting clauses under tax audit.

## WHAT HAPPENS AFTER

Depreciation reduces taxable business/professional income; the resulting closing WDV per block becomes next year's opening WDV.

## WHAT IF SOMETHING GOES WRONG

- **Asset put to use after the 180-day cutoff**: only 50% of the rate is allowed for that year — not a permanent loss, but a genuine timing effect.
- **Block WDV goes negative on disposal (proceeds exceed WDV)**: the excess is taxed as short-term capital gain.
- **Additional-depreciation eligibility incorrectly claimed** (e.g., non-manufacturing business, or an excluded asset like aircraft/ships): risk of disallowance on scrutiny.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any block-disposal computation approaching or exceeding WDV.
- Succession/amalgamation/demerger apportionment.
- Additional-depreciation eligibility (manufacturing/power-generation classification).
- Any computation spanning the 2025-Act transition given the unresolved successor-section conflict.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Block-of-assets WDV roll-forward | AUTOMATABLE | Deterministic given a fixed-asset register with cost/date/disposal data. |
| 180-day rule application | AUTOMATABLE | Pure date computation given put-to-use date. |
| Additional-depreciation eligibility | PROFESSIONAL JUDGMENT REQUIRED at the margins | Manufacturing/power-generation classification not always clear-cut. |
| Block-cessation short-term-capital-gains trigger | AUTOMATABLE (detection) / PROFESSIONAL JUDGMENT REQUIRED (edge cases) | Detecting proceeds > WDV is automatable; classification disputes are not. |

## MyCA Applicability Connection

### Applicability level

**Asset-level, with a block-aggregation and multi-year WDV-carry-forward dependency** — depreciation cannot be computed correctly without a persistent, block-organized fixed-asset register carried forward year over year, distinguishing this from single-year, single-transaction procedures.

### Genuine gaps discovered

1. **No structure appears to track a block-organized fixed-asset register** (assets grouped by rate-category block, with a running WDV) — this is a foundational data-model gap for automating this entire procedure.
2. **No mechanism tracks put-to-use dates separately from purchase/invoice dates**, which is necessary for the 180-day rule.
3. **The unresolved 2025-Act section-number conflict (33 vs. 34) blocks any confident user-facing citation** for Tax-Year-2026-27-onward computations — this should be resolved before any automation references the successor section by number.
4. This procedure is **foundational to Expense Deductions (capital-vs-revenue boundary) and Tax Audit (Form 3CD depreciation clauses)** — architecturally analogous to how Books of Account was flagged as foundational infrastructure.

## Sources

`../../01_raw_sources/income_tax/depreciation/SOURCES.md` (22 sources: 5 official/T1–T2, 17 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED, WITH ONE FORMALLY LOGGED CONFLICT** (`../../05_conflicts_and_review/conflicts/depreciation_section_32_successor_number.md`). **⚠️ Expanded 2026-09-16**: new evidence shifts the balance toward Section 33, but the conflict remains formally UNRESOLVED pending primary-text confirmation.

## Last Verified

- **Last verified date:** 2026-09-16 (expanded; original draft 2026-09-06).
- **Source publication/update date:** Varies; current for AY 2026-27; 2025-Act transition sources reference the 1 April 2026 effective date.
