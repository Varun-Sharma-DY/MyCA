# Income Tax TDS on Winnings (Lottery/Game Shows/Card Games, Online Games, Horse Races) — Sections 194B/194BA/194BB — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/tds_winnings_194b_194ba_194bb/SOURCES.md`. Governing-law context cross-referenced from `../tds_deductor_compliance.md`.

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)**: Section 194B (lottery/crossword puzzle/card game/other games), Section 194BA (online games), Section 194BB (horse races).
- **Income-tax Act, 2025**: All three consolidate into **Section 393(3)** — **Section 194B's Sl. No. 1 is directly confirmed**; 194BA and 194BB's own distinct serial numbers within 393(3) are not independently confirmed (assumed to sit in the same family, `REQUIRES VERIFICATION`).

## The Three Provisions Compared (Task-Required Synthesis)

| | 194B — Lottery/Puzzle/Card Game/Other Games | 194BA — Online Games | 194BB — Horse Races |
|---|---|---|---|
| Rate | 30% | 30% | 30% |
| Threshold | **₹10,000 per single payout** (per-transaction, not aggregate — per Budget 2025 clarification) | **None — TDS applies from Re 1 of net winnings** | ₹10,000 per single winning |
| Base of computation | Gross winning amount | **Net winnings**: (Amount Withdrawn + Closing Balance) − (Opening Balance + Non-Taxable Deposits) | Gross winning amount |
| 2025-Act mapping | **Section 393(3), Sl. No. 1** (confirmed) | Section 393(3) (confirmed sub-section; distinct Sl. No. not independently confirmed) | Section 393(3) (assumed same family; not independently confirmed) |

**All three are taxed at a flat 30% rate with no basic-exemption-limit offset** — unlike salary or business income, winnings-TDS is not slab-adjusted; the flat rate applies to the full winning amount regardless of the recipient's overall income level.

## Section 194BA — Net Winnings: The Materially Different Mechanic

Unlike 194B/194BB's simple single-payout-threshold gate, Section 194BA's **no-threshold, net-winnings-based** approach is a genuinely different computational model, grounded in **Income-tax Rule 133** and **CBDT Circular No. 5/2023** (existence/citation corroborated, full text not independently fetched in this pass). Because the net-winnings formula nets withdrawals and closing balance against opening balance and non-taxable deposits, **TDS can apply even on a very small net winning**, and the computation must track account-level running balances across a user's gaming-platform account, not merely each individual payout event — a materially more complex, stateful data requirement than any other provision in this "winnings" group.

## Distinguishing 194B from 194BA (An Open Classification Question)

The line between "other game of any sort" (194B, ₹10,000 gate) and "online game" (194BA, no threshold) is not fully reconciled in this pass — a real-money online card-game platform, for example, could plausibly implicate either provision depending on classification, with materially different TDS-trigger consequences (a threshold gate vs. no threshold at all). Flagged as a genuine open question, not resolved by assumption.

## Dependencies on Other Procedures

- **TDS Deductor Compliance** (`../tds_deductor_compliance.md`) — the general Section 393 framework this "winnings" sub-family sits within.
- **Interest, Penalties, Defaults & Notices for TDS/TCS** (`../interest_penalties_defaults.md`) — general default consequences apply identically here.
- **ITR-1/2/3/4** (`../../income_tax/itr_1_2_3_4.md`) — winnings income and its flat-rate taxation (cross-referenced conceptually, not independently re-derived — winnings are typically reported under "Income from Other Sources" and taxed at the same flat rate as the TDS itself, with no further slab adjustment).

## Professional Escalation

Per `CLAUDE.md` §13:
- Classifying a specific game/platform as falling under 194B vs. 194BA.
- Any net-winnings computation dispute for online-gaming platforms (Rule 133 mechanics).
- Payer-side compliance for gaming/gambling platforms operating across multiple game types simultaneously.

## Sources

See `../../01_raw_sources/tds_tcs/tds_winnings_194b_194ba_194bb/SOURCES.md` (16 sources: 6 official/T1–T2, 10 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Section 194B's Section 393(3) Sl. No. 1 mapping is directly confirmed by name. 194BA/194BB's own distinct serial numbers were not independently confirmed. No conflict logged.

## Open Questions

1. Section 194BA's and Section 194BB's own distinct Section 393(3) serial numbers (only 194B's Sl. No. 1 is directly confirmed).
2. The precise classification boundary between "other game" (194B) and "online game" (194BA) for borderline platforms.
3. Rule 133/CBDT Circular No. 5/2023's full net-winnings computation methodology, beyond the corroborated formula.
4. Whether Section 194B's per-single-transaction threshold basis is itself a Budget 2025 change or a pre-existing rule newly re-emphasized.
