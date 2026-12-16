# Income Tax Depreciation & Capital Asset Tax Treatment — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/depreciation/SOURCES.md`. Governing-law context cross-referenced from `../itr_1_2_3_4.md`.

## ⚠️ Unresolved Section-Number Conflict (Logged Formally) — Balance of Evidence Update 2026-09-16

The 2025-Act successor to **Section 32** is genuinely disputed between sources: **Section 33** (eztax.in, taxtmi.com, foros.in) vs. **Section 34** (taxguru.in, repeated across multiple articles). This is the first provision in this entire income-tax research arc where two credible-seeming secondary sources give **different specific numbers**, rather than one source simply being uncertain — logged per `CLAUDE.md` §7 at `../../../05_conflicts_and_review/conflicts/depreciation_section_32_successor_number.md`. **⚠️ Update 2026-09-16**: a further source explicitly comparing "Section 33... as PASSED" (the enacted Act) against the original Bill draft was found, tipping the balance of evidence toward **Section 33** — but this is a single additional Tier 4-5 source, not a directly-fetched primary text, so the conflict **remains formally UNRESOLVED**, not upgraded to settled. **Not silently resolved here; both numbers are still carried as `REQUIRES VERIFICATION`, with Section 33 now the better-evidenced of the two.**

## Legal Basis

- **Income-tax Act, 1961 — Section 32** (CURRENT for AY 2026-27) — depreciation, block-of-assets/WDV method.
- **Income-tax Act, 2025 — Section 33 or Section 34** (disputed — see conflict above) — successor provision, Tax Year 2026-27 onward.
- **Income-tax Act, 2025 — Section 67** — capital-gains charging provision, relevant to block-of-assets disposal (not independently deep-researched; cross-referenced conceptually only).

## Computation Method — Block of Assets / WDV (Current)

Depreciation is computed on the **written-down value (WDV) of an entire block of assets** (assets of the same class/rate pooled together) — **not asset-by-asset**. The block's opening WDV is increased by the cost of assets acquired during the year and reduced by sale proceeds of assets disposed of during the year; depreciation is then charged on the resulting aggregate WDV at the block's prescribed rate.

## Rates (Commonly Cited — Not Independently Verified Against Primary Rules Appendix)

| Asset category | Rate |
|---|---|
| Computers (including computer software) | 40% |
| General plant & machinery | 15% |
| Furniture & fittings | 10% |
| Residential buildings | 5% |
| Intangible assets (patents, trademarks, licenses, franchises, etc.) | 25% |

`REQUIRES VERIFICATION`: this is not an exhaustive rate schedule (e.g., commercial buildings, factory buildings, specific plant sub-categories, vehicles carry other rates not independently catalogued here) — only the most commonly-cited headline rates are recorded.

## The 180-Day Rule (Current)

If an asset is **put to use for less than 180 days** in the year of acquisition, only **50% of the prescribed rate** is allowed for that year (full rate applies from the following year onward). Conversely, an asset put to use on or before the 180-day cutoff point (commonly cited as on/before 3 October in a standard financial year) qualifies for the **full rate** in the year of acquisition.

## Additional Depreciation (Current)

An extra **20% of actual cost** is allowed (over and above normal depreciation) for **new plant & machinery** (not second-hand) acquired and installed by **manufacturing or power-generation businesses**, generally referenced as applying to acquisitions after 31 March 2005. **Aircraft and ships are excluded** from this additional-depreciation benefit (not exhaustively cross-checked for other exclusions). The additional-depreciation benefit is itself subject to its own 180-day-type half-rate rule when the asset is put to use for less than 180 days in the acquisition year.

## Succession, Amalgamation, and Demerger (Current)

Where a business undergoes succession, amalgamation, or demerger during the year, the **aggregate depreciation otherwise allowable is capped and apportioned on a pro-rata, day-count basis** between the predecessor and successor entities, rather than each entity separately claiming a full year's depreciation.

## Transition to the 2025 Act (Current — Confirmed)

**All existing WDV balances as on 31 March 2026 carry forward to Tax Year 2026-27 under the new Act without adjustment** — i.e., the block-of-assets WDV computed under the 1961 Act's Section 32 becomes the opening WDV for the same block under the new Act's successor provision. The block-of-assets concept and WDV method are **retained**, not restructured, under the new Act.

## Disposal / Block Cessation — Short-Term Capital Gains Treatment (Current, High-Level)

Because depreciation is computed block-wise, **selling an individual asset within a block does not itself trigger capital gains or halt depreciation**, unless the sale proceeds exceed the block's entire WDV or the block ceases to contain any assets. Where sale proceeds **exceed the WDV of the entire block**, the excess is treated as a **short-term capital gain**. This interacts with the (out-of-scope) general Capital Gains procedure and the 2025 Act's Section 67 charging provision — **not independently, deeply researched here**, per `CLAUDE.md` §16's instruction against over-researching adjacent procedures.

## Dependencies on Other Procedures

- **Books of Account** (`../books_of_account.md`) — fixed-asset registers are the foundational data source for block-of-assets tracking.
- **Expense Deductions & Disallowances** (`../expense_deductions.md`) — the capital-vs-revenue expenditure boundary determines whether a cost is depreciated here or deducted there.
- **Tax Audit** (`../tax_audit.md`) — Form 3CD includes depreciation-related reporting clauses.
- **Presumptive Taxation** (`../presumptive_taxation.md`) — presumptive-scheme taxpayers are deemed to have already claimed depreciation (WDV is deemed adjusted) even though it is not separately computed while in the scheme — `REQUIRES VERIFICATION` on the exact current mechanics of this deemed-WDV-adjustment rule, not independently re-derived here.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any block-of-assets disposal computation approaching or exceeding the block's WDV (short-term-capital-gains trigger).
- Succession/amalgamation/demerger pro-rata apportionment.
- Additional-depreciation eligibility disputes (manufacturing/power-generation classification).
- Any depreciation claim spanning the 2025-Act transition where the successor section number itself remains unresolved.

## Sources

See `../../01_raw_sources/income_tax/depreciation/SOURCES.md` (22 sources: 5 official/T1–T2, 17 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED, WITH ONE FORMALLY LOGGED CONFLICT.** The block-of-assets/WDV method, headline rates, 180-day rule, additional-depreciation benefit, and 2025-Act WDV-carry-forward transition rule are all well-corroborated across many independent secondary sources. **The 2025-Act successor section number (33 vs. 34) remains a genuine, formally logged conflict** per `CLAUDE.md` §7 — **⚠️ updated 2026-09-16**: additional evidence now leans toward Section 33, but the conflict is not upgraded to resolved absent primary-text confirmation.

## Open Questions

1. **The 2025-Act successor section number for Section 32 (33 vs. 34)** — formally logged conflict, now leaning toward 33 but still the single highest-priority unresolved item in this file.
2. The complete, exhaustive block-of-assets rate schedule beyond the commonly-cited headline rates.
3. The complete additional-depreciation exclusion list beyond aircraft/ships.
4. The exact mechanics of presumptive-scheme deemed-WDV-adjustment.
5. The precise interaction with the 2025 Act's Section 67 capital-gains charging provision for block-cessation short-term capital gains.
