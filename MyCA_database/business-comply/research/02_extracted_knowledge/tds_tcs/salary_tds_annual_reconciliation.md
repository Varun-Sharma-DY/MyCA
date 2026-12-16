# TDS Salary Annual Reconciliation: Form 24Q Q4/Form 16/Form 26AS — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/salary_tds_annual_reconciliation/SOURCES.md`. Complements `../tds_salary_form16.md` (`PROC-TDS-005`), which covers computation and forms but not this file's year-end reconciliation mechanics.

## ⚠️ A Newly-Surfaced Conflict — What Is "Form 168"?

`../tds_returns_certificates.md`'s Open Question #3 flagged "Form 168" as a single-sourced claim for **TIS** (Taxpayer Information Summary). **This file's own research surfaced a second, independent claim that "Form 168" is instead the renumbered Form 26AS.** Both cannot be correct if each form retains a distinct identity under the new Act. **Not resolved here** — carried forward as an open, now doubly-sourced-but-conflicting question, and a candidate for formal conflict-logging if a third, tie-breaking source is found.

## Legal Basis

Cross-referenced in full from `../tds_deductor_compliance.md` (Section 392/393 framework) and `../tds_returns_certificates.md` (Form 138/130/131 renumbering) — not re-derived here.

## The Annexure Structure — Why Q4 Is Different (Current)

| Annexure | Filed with | Content |
|---|---|---|
| **Annexure I** | **Every quarter** (Q1–Q4) | Deductee-wise payment/deduction details |
| **Annexure II** | **Q4 only** | Comprehensive year-end summary: full salary breakup, Chapter VI-A investment declarations (80C/80D etc.), tax-exempt allowances |
| **Annexure III** | **Q4 only** | Identified as Q4-only alongside Annexure II; specific content not independently researched |

**This asymmetry is the structural reason salary-TDS reconciliation is fundamentally a Q4 event**: Q1–Q3 filings are provisional, payment-by-payment records, while only the Q4 Annexure II captures the complete annual picture.

## Form 16's Dependency Chain (Current)

1. **Part A** of Form 16 (Form 130) can only be downloaded from TRACES **after the Q4 Form 138 (24Q) statement is processed**.
2. **Part B is auto-generated directly from the Q4 Annexure II data** — it is not an independently verified document; it mechanically reflects whatever the employer reported in Annexure II.

**Practical consequence**: an error in Annexure II propagates directly and automatically into the employee's Form 16 Part B, and from there into their own return-filing figures — there is no independent check between the two.

## Multiple-Employer Reconciliation (Current, at a General Level)

An employee with more than one employer in a financial year must **declare the previous employer's salary and TDS figures to the current employer**, who incorporates them into its own annual computation and Q4/Form 16 reporting. **This resolves `../tds_salary_form16.md`'s own flagged open question at a conceptual level** — the mechanism exists and is described here — but **the specific current form used for this declaration (historically Form 12B) was not independently re-confirmed** to its present name/number.

## Dependencies on Other Procedures

- **TDS on Salary, Form 16 & Employer Year-End Compliance** (`../tds_salary_form16.md`) — the computation method and form identities this file's reconciliation workflow operates on.
- **TDS Returns, Certificates & Corrections** (`../tds_returns_certificates.md`) — the C1–C5 correction-statement mechanism used to fix a Q4 Annexure II error discovered after filing, and the source of the conflicting "Form 168" claim.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any material Form 16-vs-Form 26AS/AIS discrepancy investigation.
- Multi-employer aggregate-TDS shortfall situations.
- Late-arriving investment proofs requiring a Q4 recomputation after earlier quarters' provisional deductions.

## Sources

See `../../01_raw_sources/tds_tcs/salary_tds_annual_reconciliation/SOURCES.md` (11 sources: 5 official/T1–T2, 6 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Annexure I/II/III structure and the Form 16 Part A/B dependency chain are well-corroborated. The "Form 168" identity conflicts with a claim in a sibling file. No conflict formally logged yet (only two, not three+, sources are in tension) but flagged prominently as unresolved.

## Open Questions

1. **Whether "Form 168" is Form 26AS or TIS** — conflicts with `../tds_returns_certificates.md`'s own claim; unresolved.
2. The current form/number for an employee's previous-employer salary/TDS declaration (historically Form 12B).
3. A step-by-step troubleshooting playbook for common Form-16-vs-26AS discrepancy scenarios.
4. Annexure III's specific content.
