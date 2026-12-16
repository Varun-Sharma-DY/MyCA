# TDS on Partner Payments — Section 194T — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/tds_partner_payments_194t/SOURCES.md`. Governing-law context cross-referenced from `../../income_tax/itr_1_2_3_4.md`.

## Legal Basis

- **Income-tax Act, 1961 — Section 194T** (CURRENT for AY 2026-27), inserted by the **Finance (No. 2) Act, 2024**, **effective 1 April 2025**.
- New-Act successor: cross-referenced conceptually to `../tds_deductor_compliance.md`'s established finding that the entire 194-series consolidates into **Section 393** with numeric payment codes under the Income-tax Act, 2025 — Section 194T's own specific payment code was **not independently identified** in this pass.

## What It Covers

TDS on payments made by a **partnership firm or LLP** to its **partners**, covering: **salary, remuneration, commission, bonus, and interest** (whether on capital or on a loan). **Does NOT cover**: capital withdrawal/drawings, or repayment of capital — these are excluded from the TDS obligation entirely (they are not "payments" of the covered character).

## Rate, Threshold & Timing (Current)

- **Rate: 10%** (**20%** if the partner's PAN is not furnished).
- **Threshold**: no TDS if the **aggregate payment to a single partner** does not exceed **₹20,000 in the financial year** — this is checked **per-partner**, not against the firm's total payments to all partners combined.
- **Timing of deduction**: at the time of **credit (including a book-entry provision) or payment, whichever is earlier** — a firm that merely credits remuneration to a partner's account in its books (without any physical payment) still triggers the TDS obligation at that point.
- **Applies to both firms and LLPs** — the provision does not distinguish between the two for applicability purposes (unlike Section 40(b), which applies its remuneration ceiling to firms but not LLPs, cross-referenced to `../../income_tax/itr_5.md`).

## Compliance Mechanics (Cross-Referenced, Not Re-Derived)

- **TAN required** — the deducting firm/LLP must obtain a Tax Deduction and Collection Account Number if it does not already have one.
- **Deposit deadline**: the standard TDS deposit mechanism applies — **7th of the following month** (30 April for March deductions, per Rule 30) — cross-referenced in full to `../tds_deductor_compliance.md`, not re-derived here.
- **Return**: reported via the standard **Form 26Q** (renamed **Form 140** under the Income-tax Act, 2025, per this project's prior-batch finding in `../tds_returns_certificates.md`) — not a separate, dedicated return form.
- **TDS certificate**: issued to the partner via the standard non-salary certificate mechanism (Form 16A / its renamed successor, cross-referenced to `../tds_returns_certificates.md`).

## Genuinely Open Practical Question — Interaction with Section 40(b)

Section 40(b) caps how much of a firm's partner remuneration/interest is actually **deductible** as a business expense (cross-referenced to `../../income_tax/itr_5.md`'s Finance Act 2024 limits: first ₹6,00,000 book profit → greater of ₹3,00,000 or 90%; balance → 60%; interest capped at 12% p.a.). **Whether Section 194T's TDS obligation applies to the FULL amount paid/credited, or only to the portion that is actually deductible under Section 40(b), was not independently, deeply researched in this pass** — flagged as a genuinely practical open question for any firm paying remuneration in excess of its own Section 40(b) ceiling.

## Dependencies on Other Procedures

- **ITR-5** (`../../income_tax/itr_5.md`) — Section 40(b)'s deduction-ceiling framework, which this provision's TDS obligation sits alongside.
- **Expense Deductions & Disallowances** (`../../income_tax/expense_deductions.md`) — cross-references this procedure for the TDS-on-partner-payments obligation.
- **TDS Deductor Compliance** (`../tds_deductor_compliance.md`) — the general deposit/return/Section 393 consolidation mechanics.
- **TDS Returns, Certificates & Corrections** (`../tds_returns_certificates.md`) — Form 26Q/140 reporting, Form 16A certificate issuance.
- **TDS/TCS Interest, Penalties & Defaults** (`../interest_penalties_defaults.md`) — non-compliance consequences, not independently re-derived here.

## Professional Escalation

Per `CLAUDE.md` §13:
- Whether TDS applies to the full paid/credited amount or only the Section 40(b)-deductible portion — a genuinely unresolved practical question.
- Corporate-partner applicability edge cases.
- Any dispute over the "credit or payment, whichever is earlier" timing rule for book-entry-only provisions.

## Sources

See `../../01_raw_sources/tds_tcs/tds_partner_payments_194t/SOURCES.md` (15 sources: 4 official/T1–T2, 11 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The rate/threshold/scope/timing findings are well-corroborated across 11+ independent secondary sources, though no dedicated official Income Tax Department or CBDT primary-source page was independently fetched in this pass. No conflict logged.

## Open Questions

1. **Whether Section 194T's TDS obligation applies to the full amount paid/credited or only the Section 40(b)-deductible portion** — the single highest-priority practical open item in this file.
2. Section 194T's own Income-tax Act 2025 successor section/payment-code — not independently identified.
3. Corporate-partner applicability — whether/how Section 194T applies where the "partner" is itself a company.
4. Penalty/interest consequences specific to Section 194T non-compliance — cross-referenced conceptually to the general TDS-default framework, not independently re-derived.
