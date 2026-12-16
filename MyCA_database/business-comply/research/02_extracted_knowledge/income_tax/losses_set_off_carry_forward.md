# Income Tax: Losses — Set-Off, Carry-Forward & Return-Filing Conditions — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/losses_set_off_carry_forward/SOURCES.md`. Governing-law context cross-referenced from `../itr_1_2_3_4.md`.

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)**: Sections 70-80 (intra/inter-head set-off, category-specific carry-forward, shareholding-change restriction, and the filing-condition gate).
- **Income-tax Act, 2025**: **Chapter VII, Sections 108-115** — well-corroborated successor framework (Section 108 = old 70; 109 = old 71; 110 = old 71B; 111 = old 74; 112 = old 72, directly confirmed via a Bill-vs-enacted-Act comparison note; 113 = old 73; 114/115 = specified-business/specified-activity losses). **Old Section 79's and Section 80's own new-Act successor numbers were NOT found** — a genuine gap given their consequence for SME/startup taxpayers.
- **Official confirmation** (Income Tax Department e-filing portal, directly fetched): pre-1-April-2026 losses continue to be set off/carried forward under the new Act "in the manner provided under" the corresponding old-Act section — the transition does not re-characterize or reset losses, only continues their treatment under the new numbering.

## Intra-Head Set-Off — Section 70 / New Section 108 (Current, 1961 Act)

Losses under one source can be set off against income from **any other source within the same head** in the same year. **Exception**: long-term capital loss can be set off **only** against long-term capital gain, not short-term capital gain.

## Inter-Head Set-Off — Section 71 / New Section 109 (Current, 1961 Act)

A net loss under one head (after intra-head set-off) can be set off against income under **any other head** in the same year, subject to head-specific restrictions (e.g., capital losses generally cannot be set off against other heads — cross-referenced conceptually to `../capital_gains_transfer_reporting.md`, not re-derived here; business losses cannot be set off against salary income).

## Carry-Forward by Category (Current, 1961 Act)

| Loss category | Section (old / new) | Carry-forward window | Set-off restriction in future years |
|---|---|---|---|
| **Business loss** (non-speculative) | 72 / **112** | **8 assessment years** | Only against business/profession income |
| **Speculation business loss** | 73 / **113** | **4 assessment years** | Only against speculation-business profit |
| **Capital loss** (short-term and long-term) | 74 / **111** | **8 assessment years** | Long-term loss only against long-term gain; short-term loss against either short-term or long-term gain |
| **House-property loss** | 71B / **110** | **8 assessment years** | Against house-property income — **the one category that can still be carried forward even if the return is filed LATE** (a notable exception to the general filing-condition rule below) |
| Race-horse-activity loss | 74A(3) / not independently identified | Not independently researched | Against race-horse-activity income only (not exhaustively researched) |

## Section 79 / New Section — Shareholding-Change Restriction for Closely-Held Companies (Current, 1961 Act)

Where a **closely-held company** (public not substantially interested) undergoes a change in shareholding, prior-year business losses **cannot be carried forward** unless persons beneficially holding **≥51% of voting power** as of the loss year still hold **≥51%** as of the set-off year. **Purpose**: prevents "loss trafficking" — acquiring loss-making shell companies purely to absorb their tax losses. **Key exception**: **unabsorbed depreciation is immune from Section 79** — it carries forward indefinitely regardless of shareholding change, unlike ordinary business losses (a genuine, newly-identified cross-reference gap: `../depreciation.md` does not currently document this Section-79-immunity nuance — flagged there as a future expansion target, not resolved in this pass). **Startup exception**: an eligible start-up under Section 80-IAC can carry forward losses despite failing the 51%-continuity test, subject to conditions — not independently, deeply researched to exact current-year mechanics. **This provision's own new-Act successor section number was not found** in this pass.

## Section 80 / Section 139(3) — The Filing-Condition Gate (Current, 1961 Act) — THE SINGLE MOST CONSEQUENTIAL RULE IN THIS FILE

**A loss cannot be carried forward at all unless a return reporting it is filed within the Section 139(1) original due date** — filing late (even via a valid belated return under Section 139(4)) **forfeits the right to carry the loss forward**, though it does NOT prevent filing the return itself. This gate applies specifically to:
- Section 72(1) — business loss
- Section 73(2) — speculation-business loss
- Section 74(1) — capital loss
- Section 74A(3) — race-horse-activity loss

**Critical exception, easy to miss**: **house-property loss is NOT subject to this gate** — it can still be carried forward even if the return is filed after the due date. This asymmetry (one loss category exempted from an otherwise-universal filing-condition rule) is a genuine, high-value trap for a business user who assumes "just file late, it's fine" applies uniformly across all loss types. **This provision's own new-Act successor section number was not found** in this pass — a significant gap given its practical importance.

## Transition to the 2025 Act (Current — Confirmed via Official Source)

**Losses do not reset, re-characterize, or restart their carry-forward clock at the 1 April 2026 Act transition.** A loss from, e.g., AY 2023-24 continues to be carried forward under the new Act's Chapter VII numbering, but the **total carry-forward period is still measured from the original loss year** (e.g., an 8-year business loss from AY 2023-24 still expires 8 years after AY 2023-24, not 8 years after the Act-transition date). Confirmed directly from the Income Tax Department's own e-filing portal help page.

## Dependencies on Other Procedures

- **Books of Account** (`../books_of_account.md`) — the substantiation foundation for any loss claim.
- **Depreciation** (`../depreciation.md`) — unabsorbed depreciation's own carry-forward mechanics are related but distinct (indefinite window, Section-79-immune) — a flagged cross-file gap, not resolved here.
- **Capital Gains/Transfer of Assets Reporting** (`../capital_gains_transfer_reporting.md`) — the capital-loss computation itself.
- **ITR-1/2/3/4, ITR-5, ITR-6, ITR-7** — loss-carry-forward reporting is a schedule within each of these forms (Schedule CFL), not independently re-derived here.
- **MAT/AMT** (`../mat_amt.md`) — book-loss vs. tax-loss treatment interacts with MAT/AMT computation, not independently deeply researched here.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any Section 79 shareholding-change/beneficial-ownership-continuity determination — genuinely fact-intensive, case-law-heavy area.
- Section 80-IAC startup-exception eligibility.
- Any loss-carry-forward computation spanning the 2025-Act transition.
- Capital-loss set-off classification disputes (short-term vs. long-term counterparty rules).

## Sources

See `../../01_raw_sources/income_tax/losses_set_off_carry_forward/SOURCES.md` (16 sources: 3 official/T1–T2, 13 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED, with one directly-fetched official source.** The Section 70-80 framework and the Chapter VII/Sections 108-115 new-Act mapping are well-corroborated across multiple independent sources. The Section 139(3)/80 filing-condition rule and the transition mechanics are confirmed directly from the Income Tax Department's own official e-filing portal (a genuine Tier 2 source, directly WebFetched — comparatively rare in this project's recent batches given repeated incometaxindia.gov.in access failures). No conflict logged.

## Open Questions

1. **Section 79's and Section 80's own Income-tax Act 2025 successor section numbers** — not found despite the otherwise well-mapped Sections 108-115 range; the single highest-priority item in this file given both provisions' practical consequence.
2. Section 74A (race-horse-activity loss) — not independently, deeply researched to current-year mechanics or successor number.
3. Section 80-IAC's exact current-year startup-exception conditions for Section 79 purposes.
4. **Unabsorbed depreciation's indefinite-carry-forward/Section-79-immunity mechanics** — a newly-identified cross-file gap with `../depreciation.md`, flagged here but not resolved in either file.
5. Whether any further loss category beyond house-property loss is exempted from the Section 80/139(3) filing-condition gate — not exhaustively catalogued.
