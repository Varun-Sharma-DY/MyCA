# TDS on Purchase of Goods — Section 194Q — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/tds_purchase_goods_194q/SOURCES.md`. Resolves two open questions `../special_high_value_transactions.md` (`PROC-TDS-004`) explicitly left flagged: the exact current rate, and the 194Q-vs-194-O interaction.

## Legal Basis

**Income-tax Act, 1961 — Section 194Q** (current for AY 2026-27). Consolidates into **Section 393(1)** (already confirmed generally in `../special_high_value_transactions.md`).

## Core Rule (Current — Resolves PROC-TDS-004's Open Question #1)

**0.1%** TDS on the purchase value **exceeding ₹50 lakh** in the financial year, computed **excluding GST** — the ₹50 lakh itself is excluded from the taxable base, so only the amount beyond it is subject to TDS. **5%** if the seller does not furnish PAN (a category-specific rate, distinct from the general Section 397(2)/206AA 20% floor).

## Buyer-Applicability Threshold (Current)

Applies only where the buyer's total sales/gross receipts/turnover **exceeded ₹10 crore** in the **immediately preceding** financial year.

## Seller-Wise Threshold (Current)

The ₹50 lakh threshold is reckoned **separately per seller** — not as a single aggregate across all of a buyer's sellers in the year. A buyer purchasing ₹40 lakh from Seller A and ₹40 lakh from Seller B triggers no 194Q obligation to either, despite ₹80 lakh in total purchases.

## ⚠️ Section 194Q vs. Section 194-O — Resolves PROC-TDS-004's Open Question #5

**Where TDS has already been deducted on a transaction under Section 194-O** (e-commerce operator payments to resident participants, `../special_high_value_transactions.md`), **Section 194Q does not additionally apply** to that same transaction. This is a **clean, one-directional priority rule** — 194-O takes precedence — not a case requiring both provisions to be separately computed and reconciled.

## Section 194Q vs. the Repealed Section 206C(1H) — Now Moot

Since **Section 206C(1H)'s sale-of-goods TCS was repealed effective 1 April 2025** (`../tcs_compliance.md`), the historical 194Q-vs-206C(1H) overlap-resolution question is **moot** — only Section 194Q applies to goods purchases meeting its own thresholds; there is no longer a competing TCS provision on the same transaction type.

## Dependencies on Other Procedures

- **TDS — Special Provisions & High-Value Transactions** (`../special_high_value_transactions.md`) — the sibling Section 194-O provision this file's priority rule defers to, and the source of the two now-resolved open questions.
- **Income Tax TCS** (`../tcs_compliance.md`) — the repealed Section 206C(1H) this file's history references.
- **TDS Deductor Compliance** (`../tds_deductor_compliance.md`) — the general Section 393 framework.

## Professional Escalation

Per `CLAUDE.md` §13:
- Determining whether a specific transaction already fell under 194-O before applying 194Q.
- Buyer-turnover threshold computation for group-company or newly-formed-entity scenarios.
- "Goods" definitional boundary questions.

## Sources

See `../../01_raw_sources/tds_tcs/tds_purchase_goods_194q/SOURCES.md` (13 sources: 7 official/T1–T2, 6 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The 0.1% rate, the seller-wise ₹50 lakh threshold, the ₹10 crore buyer threshold, and the 194-O priority rule are well-corroborated across 6+ independent sources. No conflict logged.

## Open Questions

1. The precise Section 393(1) serial number/sub-clause for 194Q specifically.
2. The exhaustive "goods" definition and any exclusions.
3. Buyer-turnover aggregation rules for group companies or newly-formed entities.
4. Interaction between Section 194Q and Section 194-I for goods-versus-lease boundary cases.
