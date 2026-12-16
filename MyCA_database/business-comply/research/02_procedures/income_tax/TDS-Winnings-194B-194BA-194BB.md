# Income Tax TDS on Winnings (Lottery/Game Shows/Card Games, Online Games, Horse Races) — Sections 194B/194BA/194BB

Built from `../../02_extracted_knowledge/tds_tcs/tds_winnings_194b_194ba_194bb.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-012 (new)
- **Procedure name:** TDS on Winnings — Lottery/Game Shows/Card Games (194B), Online Games (194BA), Horse Races (194BB)
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The flat-30%-rate TDS obligation on winnings from lottery/crossword puzzle/card game/other games (194B, ₹10,000 single-payout threshold), online games (194BA, no threshold, net-winnings basis), and horse races (194BB, ₹10,000 threshold) — all consolidating into Section 393(3) of the 2025 Act.

## WHEN (Trigger)

Any payout of winnings from a covered category: 194B/194BB at a single payout exceeding ₹10,000; 194BA on any net winning from Re 1 upward, computed per Rule 133's formula.

## WHAT INFORMATION IS REQUIRED

Game/competition type classification (194B vs. 194BA vs. 194BB); payout amount; for online games, the full running account data (opening balance, closing balance, withdrawals, non-taxable deposits) needed for the net-winnings computation.

## WHAT DOCUMENTS ARE REQUIRED

Payout records; for online gaming platforms, account-ledger data supporting the Rule 133 net-winnings formula; TDS certificate (cross-referenced to `TDS-Returns-Certificates.md`).

## HOW — Step-by-Step

1. Classify the winning category (194B / 194BA / 194BB).
2. For 194B/194BB: check whether the single payout exceeds ₹10,000; if so, deduct 30% on the full amount.
3. For 194BA: compute net winnings per Rule 133 (Withdrawn + Closing Balance − Opening Balance − Non-Taxable Deposits) and deduct 30% on any positive net winning, however small.
4. Deposit and report via the standard Section 393 mechanism.

## WHERE

Standard TAN-based TDS deposit/return mechanism; online-gaming platforms typically deduct at the time of withdrawal or at financial-year-end for any remaining net winnings.

## WHAT HAPPENS AFTER

TDS credit reflects in the recipient's Form 26AS/AIS; winnings are reported as income and taxed at the flat rate, with no further slab adjustment.

## WHAT IF SOMETHING GOES WRONG

Cross-referenced in full to `TDS-TCS-Interest-Penalties-Defaults.md` for interest/penalty/default consequences.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Classifying a borderline game/platform as 194B vs. 194BA.
- Net-winnings computation disputes for online-gaming platforms.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| 194B/194BB single-payout threshold check | AUTOMATABLE | Deterministic given payout data. |
| 194BA net-winnings computation | AUTOMATABLE, given complete account-ledger data | The formula itself is mechanical; the data completeness (all deposits/withdrawals/balances) is the practical challenge. |
| Game-type classification (194B vs. 194BA) | PROFESSIONAL JUDGMENT REQUIRED at the margins | Borderline real-money platforms. |

## MyCA Applicability Connection

### Applicability level

**Transaction-level for 194B/194BB; account-level/stateful for 194BA** — the online-gaming category is a materially different applicability shape (running-balance computation) from the simple single-payout-threshold model of the other two.

### Genuine gaps discovered

1. **No structure tracks online-gaming account-ledger data** (opening/closing balances, withdrawals, non-taxable deposits) needed for 194BA's net-winnings computation — a genuinely stateful requirement distinct from every other transaction-level TDS category in this project.
2. **No structure classifies a game/platform against the 194B-vs-194BA boundary.**
3. This procedure is most relevant to MyCA users who **operate** a lottery/gaming/horse-racing platform as a payer, rather than to typical SME users as recipients — a narrower applicability population than most procedures in this project, worth noting for prioritization.

## Sources

`../../01_raw_sources/tds_tcs/tds_winnings_194b_194ba_194bb/SOURCES.md` (16 sources: 6 official/T1–T2, 10 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** Section 393(3) consolidation effective 1 April 2026; Rule 133/Circular 5/2023 govern current online-gaming net-winnings computation.
