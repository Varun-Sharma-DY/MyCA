# Specified Financial Transactions (SFT) Reporting — Form 61A / Section 285BA — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/sft_reporting_285ba/SOURCES.md`. Governing-law context cross-referenced from `../tds_deductor_compliance.md`.

## ⚠️ A Materially Different Kind of Obligation

Unlike every other procedure in this project's TDS/TCS domain, SFT reporting is **not** a tax-deduction or tax-collection obligation. It is an **information-reporting obligation**: specified persons (banks, companies, mutual funds, registrars, government departments) report high-value transactions to the Income Tax Department, without deducting or collecting any tax. This data feeds directly into the **AIS (Annual Information Statement)** already documented in `../tds_returns_certificates.md` — SFT is the **upstream reporting mechanism** that populates part of what AIS later displays to taxpayers.

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)**: Section 285BA (obligation to furnish SFT/reportable account); Section 271FA (penalty for non-filing).
- **Income-tax Rules, 1962**: Rule 114E (reportable-transaction categories and thresholds).
- **Income-tax Act, 2025**: Successor section number **NOT identified** despite three dedicated searches — `REQUIRES VERIFICATION`, the single highest-priority open item in this file.

## Who Must Report — "Specified Reporting Persons" (Current)

Banks, companies, mutual funds, registrars, government departments, and other prescribed reporting financial institutions — entities that **originate or process** high-value financial transactions, not the individual taxpayer whose transaction is being reported. This creates a fundamentally different applicability shape from every deductor/collector procedure already documented: the "specified person" here is typically an institution reporting on **its customers/counterparties**, not a business reporting on its own tax position.

## Historical Context (Historical)

SFT succeeded the earlier **Annual Information Return (AIR)** mechanism, originally introduced in 2003 under Section 285BA, replaced by the current statement-of-financial-transaction framework via the **Finance Act 2014**. This is now purely historical background — AIR itself is not a current filing mechanism.

## Form 61A — Filing Mechanics (Current)

- Filed **online**, with a **digital signature**.
- Due **on or before 31 May** immediately following the financial year in which the transaction is registered/recorded — independently confirmed as a stable, recurring annual deadline across two consecutive reporting years (2024-25 due 31 May 2025; 2025-26 due 31 May 2026).
- **Form 61B** is a related, parallel form specifically for FATCA/reportable-account purposes (used by reporting financial institutions) — identified as adjacent but not independently, deeply researched in this pass.

## Consequences of Non-Filing — Section 271FA (Current)

**₹500/day** penalty for the initial failure to file within the due date. A commonly-cited escalated tier (₹1,000/day after a specific departmental notice remains unaddressed) was referenced by only one source in this pass and **not independently, freshly corroborated** — flagged `REQUIRES VERIFICATION`.

## Relationship to AIS/Form 26AS (Cross-Referenced)

`../tds_returns_certificates.md` already documents AIS as "a **broader** financial-transaction statement — salary, interest, dividends, mutual-fund/share transactions, property transactions, LRS remittances, credit-card payments, and other Specified Financial Transactions (SFT)." **This file identifies the upstream legal mechanism (Section 285BA/Form 61A) that generates the SFT component of that downstream AIS display** — a dependency relationship not previously made explicit in this project's research.

## Why This Matters for MyCA (Task-Required Synthesis)

Even though MyCA's target SME businesses are far more likely to be the **subject** of an SFT report (e.g., a large cash deposit, a property purchase, a high-value mutual-fund investment) than to be a **specified reporting person** filing one themselves, understanding this mechanism matters because:
1. It explains **why** certain transactions surface in a user's AIS even without a corresponding TDS/TCS deduction.
2. A business that **is** itself a specified reporting person (e.g., a registrar, an NBFC, certain large companies) has a genuinely distinct compliance obligation MyCA should be able to recognize.
3. SFT data can create **reconciliation mismatches** between a taxpayer's own records and their AIS — directly analogous to the Form 26AS reconciliation dependency already documented in `../tds_returns_certificates.md`.

## Dependencies on Other Procedures

- **TDS Returns, Certificates & Corrections** (`../tds_returns_certificates.md`) — the AIS framework this file's SFT mechanism feeds into.
- **Books of Account** (`../../income_tax/books_of_account.md`) — high-value transaction record-keeping that could surface in a counterparty's SFT report.
- **ITR-1/2/3/4** (`../../income_tax/itr_1_2_3_4.md`) — AIS/SFT-sourced data is used for return-filing reconciliation.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any business determining whether it qualifies as a "specified reporting person" under Rule 114E.
- Reconciling a material discrepancy between a taxpayer's own records and an SFT-sourced AIS entry.

## Sources

See `../../01_raw_sources/tds_tcs/sft_reporting_285ba/SOURCES.md` (19 sources: 5 official/T1–T2, 14 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Form 61A due date (31 May) is independently confirmed across two consecutive reporting years. **The 2025-Act successor section number for Section 285BA/271FA was not identified** — a genuine, unresolved gap distinct from this project's usual pattern of eventually confirming a successor number. No conflict logged (no source disputed any finding; the gap is an absence of information, not a contradiction).

## Open Questions

1. **The 2025-Act successor section number for Section 285BA** — the single highest-priority item in this file, unresolved despite three dedicated search attempts.
2. Section 271FA's 2025-Act successor number.
3. The complete Rule 114E reportable-transaction category/threshold table.
4. Whether Rule 114E itself has been reissued/renumbered under the 2025-Act-era Rules.
5. The escalated post-notice penalty tier's current status/figure.
6. Form 61B's (FATCA-parallel) detailed mechanics, identified as adjacent but not researched here.
