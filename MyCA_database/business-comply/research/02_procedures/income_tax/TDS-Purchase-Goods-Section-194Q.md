# TDS on Purchase of Goods — Section 194Q

Built from `../../02_extracted_knowledge/tds_tcs/tds_purchase_goods_194q.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Resolves two gaps TDS-Special-High-Value-Transactions.md itself flagged

Rate is confirmed at 0.1% (5% no-PAN), and 194-O takes clean priority over 194Q for the same transaction — no dual computation needed.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-018 (new)
- **Procedure name:** TDS on Purchase of Goods — Section 194Q
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

0.1% TDS on goods purchases exceeding ₹50 lakh per seller in a year, by buyers with turnover exceeding ₹10 crore in the preceding year — deferring to Section 194-O where that provision already applies to the same transaction.

## WHEN (Trigger)

Purchase of goods from a resident seller exceeding ₹50 lakh (per-seller) in the financial year, by a buyer meeting the ₹10 crore turnover test.

## WHAT INFORMATION IS REQUIRED

Buyer's preceding-year turnover; cumulative per-seller purchase value for the year; seller PAN status; whether the transaction already fell under Section 194-O.

## WHAT DOCUMENTS ARE REQUIRED

Purchase invoices (GST-exclusive value); seller PAN.

## HOW — Step-by-Step

1. Confirm buyer turnover exceeded ₹10 crore in the immediately preceding financial year.
2. Track cumulative purchases from each seller separately across the financial year.
3. Check whether the transaction already fell under Section 194-O — if so, stop; 194Q does not apply.
4. Otherwise, deduct 0.1% (5% if no PAN) on the GST-exclusive value exceeding ₹50 lakh for that seller.
5. Deposit and report via the standard Section 393 mechanism.

## WHERE

Standard TAN-based TDS deposit/return mechanism.

## WHAT HAPPENS AFTER

TDS credit reflects in the seller's Form 26AS/AIS.

## WHAT IF SOMETHING GOES WRONG

Cross-referenced in full to `TDS-TCS-Interest-Penalties-Defaults.md`.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Confirming 194-O precedence for a specific transaction.
- Buyer-turnover computation for group/newly-formed entities.
- "Goods" definitional boundary questions.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Buyer-turnover threshold check | AUTOMATABLE | Given preceding-year financials. |
| Per-seller cumulative-purchase tracking | AUTOMATABLE | Given transaction-level purchase data, tracked separately by seller. |
| 194-O precedence check | AUTOMATABLE, given transaction-category data | A direct lookup once the transaction's e-commerce-platform status is known. |

## MyCA Applicability Connection

### Applicability level

**Transaction-level, with a per-seller (not aggregate) cumulative threshold and a clean priority rule against a sibling provision** — a good example of a potential dual-applicability question resolved by a simple precedence rule rather than requiring both computations.

### Genuine gaps discovered

1. **No structure tracks cumulative purchases per-seller** (as distinct from per-buyer-total) across a financial year.
2. **No structure checks 194-O precedence before applying 194Q** — needed to avoid double-deduction or misapplied priority.

## Sources

`../../01_raw_sources/tds_tcs/tds_purchase_goods_194q/SOURCES.md` (13 sources: 7 official/T1–T2, 6 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-15 (initial draft research date — not a verification pass).
- **Source publication/update date:** Current for AY 2026-27; Section 206C(1H) repeal (1 April 2025) removes the historical TCS overlap.
