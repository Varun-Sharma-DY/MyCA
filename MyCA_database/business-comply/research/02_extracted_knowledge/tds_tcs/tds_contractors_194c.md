# TDS on Payments to Contractors & Sub-Contractors — Section 194C — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/tds_contractors_194c/SOURCES.md`. Complements `../tds_deductor_compliance.md` (`PROC-TDS-003`), which documents 194C only as a summary table row.

## Legal Basis

**Income-tax Act, 1961 — Section 194C** (current for AY 2026-27), including its Explanation defining "work." Consolidates into **Section 393(1)**, payment codes **1023/1024** (already confirmed in `../tds_deductor_compliance.md`).

## The "Work" Definition — the Central Applicability Test

Section 194C applies only to payments for **"work,"** which is defined broadly to expressly include:
- **Advertising**
- **Broadcasting or telecasting**
- **Catering**
- **Contract manufacturing / supply of goods to specification**, using material **purchased from the customer**
- **Carriage of goods or passengers** by any mode of transport **other than railways**

## ⚠️ The Customer-Material Test — a Threshold Question, Not a Rate Question

Whether a manufacturing/supply contract falls within "work" at all turns on **who supplies the material**:
- **Customer supplies the material** → within Section 194C's "work" definition, TDS applies.
- **Contractor sources its own material** (not supplied by the customer) → **excluded from "work" entirely** — Section 194C does not apply to that contract at all, not merely at a different rate.

MyCA must treat this as a **gating question, not a rate lookup** — a wrongly-classified manufacturing contract risks either an unnecessary deduction or a missed one, not merely an incorrect percentage.

## Sub-Contractor Distinction (Current)

A **sub-contractor** is a person/entity contracting with the **main contractor** (not the original payer) to supply labour/workforce or otherwise carry out the whole or part of the undertaken work. **Payments by the main contractor to a sub-contractor are themselves independently subject to Section 194C** — a two-tier deduction chain (payer→contractor, contractor→sub-contractor), each governed by the same section but as separate deductor relationships.

## Rates and Thresholds (Current, Confirmed)

| Payee type | Rate | Threshold |
|---|---|---|
| Individual/HUF (valid PAN) | **1%** | ₹30,000 per single contract, or ₹1,00,000 aggregate/year |
| Other payees (companies, firms, etc.) | **2%** | Same thresholds |

## ⚠️ The Individual/HUF Payer Exemption — Now an Absolute Figure, Not a Floating Cross-Reference

**Since the Finance Act, 2020**, the individual/HUF-payer exemption from Section 194C (and 194J) is **written directly into the section as an absolute figure** — **₹1 crore (business) / ₹50 lakh (profession)** turnover in the preceding financial year — rather than by cross-reference to whatever Section 44AB's own audit threshold happens to be at the time. **This is a subtle but important structural point**: if Section 44AB's own thresholds are later amended, Section 194C's individual/HUF exemption figure does **not** automatically move with it — the two are now independent, coincidentally-aligned figures rather than one deriving from the other.

**Separately**, payments by an individual/HUF for **personal purposes** (their own or a family member's) are excluded from Section 194C **regardless of the turnover test** — a distinct, absolute carve-out.

## Transporter Exemption — Identified, Not Deeply Researched

A historical carve-out for transport operators furnishing PAN and owning ≤10 goods carriages was identified by title but **not independently, deeply researched** to its current mechanics — flagged as an open question, conceptually adjacent to `../special_high_value_transactions.md`'s own transporter-adjacent findings but not re-derived from that file either.

## Dependencies on Other Procedures

- **TDS Deductor Compliance** (`../tds_deductor_compliance.md`) — the general Section 393 framework and the already-confirmed rates/thresholds/payment codes this file deepens.
- **Books of Account** (`../../income_tax/books_of_account.md`) — the ₹1 crore/₹50 lakh individual/HUF threshold parallels (but is legally independent of) that file's own Section 44AA book-keeping thresholds.
- **Expense Deductions & Disallowances** (`../../income_tax/expense_deductions.md`) — Section 40(a)(ia)'s 30% disallowance for non-deduction applies identically to 194C defaults.

## Professional Escalation

Per `CLAUDE.md` §13:
- Classifying a manufacturing/supply contract under the customer-material test.
- Main-contractor-to-sub-contractor deduction-chain compliance.
- Transporter-exemption eligibility and reporting.

## Sources

See `../../01_raw_sources/tds_tcs/tds_contractors_194c/SOURCES.md` (16 sources: 5 official/T1–T2, 11 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The "work" definition, the customer-material test, the sub-contractor distinction, and the Finance-Act-2020 absolute-figure individual/HUF exemption are well-corroborated. The transporter exemption's current mechanics are not established. No conflict logged.

## Open Questions

1. The transporter exemption's exact current mechanics (PAN declaration, ≤10-vehicle test, reporting obligation).
2. Whether the ₹1 crore/₹50 lakh threshold has any look-back nuance beyond "immediately preceding financial year."
3. The precise scope of "carriage of goods/passengers" for single-vehicle owner-operators.
4. Multi-contract aggregation edge cases against the ₹30,000/₹1,00,000 dual threshold.
