# Income Tax Self-Assessment Tax & Tax Payment — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/self_assessment_tax/SOURCES.md`. Governing-law context (Income-tax Act 2025, "Tax Year" terminology) cross-referenced in full from `../advance_tax.md`, not repeated here.

## Legal Basis

- **Income-tax Act, 1961 — Section 140A** (self-assessment, **HISTORICAL** for periods before 1 April 2026).
- **Income-tax Act, 2025 — successor provision** (CURRENT) — exact section number `REQUIRES VERIFICATION` (not pinned down in this pass despite multiple searches); substance corroborated as continuing unchanged.
- **Successor to Sections 115JAA/115JD** (MAT/AMT credit) — per the Income Tax Bill 2025's drafting notes, Clause 206(13)–(16) as introduced; final Act section number `REQUIRES VERIFICATION`.

## What Self-Assessment Tax Is

The tax an assessee must pay **on their own computation**, **before filing their return**, to cover any shortfall between (a) their actual final tax liability for the Tax Year and (b) the sum of advance tax paid, TDS/TCS credited, and other reliefs/credits already available (Sections 90/90A/91 treaty relief, MAT/AMT credit). **No return can be validly filed with outstanding self-assessment tax due** — the return must be accompanied by proof of payment.

## Computation

Self-Assessment Tax = **Total tax liability on actual (not estimated) total income for the Tax Year, at applicable rates** − **Advance tax paid** − **TDS/TCS credited** − **Relief under Sections 90/90A/91 (treaty relief)** − **MAT/AMT credit utilized** + **Interest and fees due** (for late filing/late advance-tax payment, computed first and then included in the amount to be self-assessed and paid).

**Order of computation matters**: interest (successor to Sections 234A/234B/234C) is computed on the shortfall **before** the interest itself is added to the amount that must be paid as self-assessment tax — i.e., self-assessment tax is not merely the principal shortfall, but principal-plus-interest-plus-fees, all due before filing.

## MAT/AMT Credit Interaction (Task-Required Coverage)

- Companies subject to **Minimum Alternate Tax (MAT)** — where tax computed on book profit exceeds tax computed under normal provisions — pay MAT for that year but accumulate a **credit** for the excess (MAT paid minus normal tax), usable in **future years** when normal tax exceeds MAT.
- **Carry-forward period: 15 years** (extended from the historical 10 years under the 1961 Act framework, per multi-source corroboration) — continuing under the new Act.
- **Set-off limitation**: MAT credit can only be set off **up to the difference** between normal tax and MAT liability in the year it's used — it cannot reduce liability below the MAT floor for that later year either.
- **AMT** (Alternate Minimum Tax) — the equivalent mechanism for non-corporate assessees (LLPs, certain individuals/HUFs with specified deductions) — follows an analogous credit structure.
- **Self-assessment tax computation must account for any MAT/AMT credit being utilized in the current year**, reducing the amount otherwise payable.

## Self-Assessment Tax vs. Advance Tax vs. Regular-Assessment Demand (Task-Required Distinction)

| | Self-Assessment Tax | Advance Tax | Regular-Assessment Demand |
|---|---|---|---|
| Who computes | Taxpayer, on **actual** final income | Taxpayer, on **estimated** income | The Assessing Officer, after scrutiny/assessment |
| Timing | Once, just before filing the return | Quarterly, during the Tax Year | After the return is filed and processed/scrutinized, potentially much later |
| Cross-reference | This file | `../advance_tax.md` | Not researched in this task — a department-driven process outside this file's routine-computational scope, conceptually analogous to the GST demand/adjudication procedures already researched in the GST domain |

## Payment Mechanism — Challan (Current)

- **Historical**: **ITNS 280** (for AY periods up to AY 2026-27, i.e., income earned up to 31 March 2026).
- **[CURRENT, from Tax Year 2026-27 onwards]**: **ITNS 280N** — a new challan introduced for the Income-tax Act 2025 era, accessed via **PAN-based e-Pay Tax** services on the Income Tax Department portal.
- **A separate ITNS 280N must be generated for each minor head** — the relevant minor heads: **Advance Tax (100)**, **Self-Assessment Tax (300)**, **Regular Assessment Tax (400)**, Secondary Adjustment Tax (110), Accretion Tax (111), Other Receipts (500).
- **Major heads**: Corporation Tax (0020) or Income Tax Other Than Companies (0021), depending on assessee type.
- **Payment modes**: Net Banking, Debit Card, Credit Card, UPI, RTGS/NEFT, Pay at Bank Counter — six modes confirmed current.
- **TDS/TCS payments use a parallel, TAN-based challan — ITNS 281N** (cross-referenced to `../../tds_tcs/tds_deductor_compliance.md`, researched in this same task, not duplicated here).

## What MyCA Can Calculate vs. What Must Come from Official Records (Task-Required)

| Function | Classification |
|---|---|
| Computing the arithmetic shortfall, given accurate final-income, advance-tax, and TDS/TCS-credit figures | AUTOMATABLE |
| Determining actual TDS/TCS credited (as opposed to deducted-but-not-yet-reflected) | MUST COME FROM OFFICIAL RECORDS — Form 26AS/AIS-equivalent under the new Act (cross-referenced to `../../tds_tcs/tds_returns_certificates.md`'s own reconciliation findings), not independently computable by MyCA without portal integration |
| MAT/AMT credit balance and eligible utilization amount | MUST COME FROM OFFICIAL RECORDS / prior-year return data — a multi-year rolling balance not derivable from the current year's data alone |
| Interest computation on the shortfall | AUTOMATABLE, given accurate liability and payment-date data, cross-referenced to the successor of Sections 234A/234B/234C |
| Generating the actual ITNS 280N challan and completing payment | USER-EXECUTED on the official portal — MyCA can prepare the data, not submit the payment autonomously, consistent with the standing GST-domain principle already established for GST payments |

## Dependencies on Other Procedures

- **Advance Tax** (`../advance_tax.md`, researched in this same task) — the "advance tax paid" term subtracted in this file's computation.
- **TDS Deductor Compliance / TDS Returns, Certificates & Corrections** (`../../tds_tcs/`, both researched in this same task) — the TDS/TCS-credit term, and the Form 26AS/AIS-equivalent reconciliation this file's computation depends on.
- **ITR Filing procedures** (`PROC-ITAX-001` through `005`, NOT STARTED, not researched in this task) — self-assessment tax payment is a precondition to filing, but the return itself is out of scope here.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any MAT/AMT credit computation involving multi-year rolling balances.
- Treaty-relief (Sections 90/90A/91 successors) computation in cross-border scenarios.
- Any self-assessment-tax shortfall large enough to raise "assessee in default" exposure.
- Reconciling discrepancies between self-computed TDS/TCS credit and the official Form 26AS/AIS-equivalent record.

## Sources

See `../../01_raw_sources/income_tax/self_assessment_tax/SOURCES.md` (24 sources: 6 official/T1–T2, 18 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The self-assessment-tax substance (pay-before-filing, net of advance tax/TDS/TCS/reliefs) and the ITNS 280N challan/minor-head structure are well-corroborated. The exact 2025-Act successor section number to 140A was not established — flagged prominently. No conflict logged.

## Open Questions

1. **The exact Income-tax Act 2025 section number replacing Section 140A** — the single highest-priority item for a future verification pass.
2. The final Act section number for the MAT/AMT credit successor provision (vs. the Bill-stage Clause 206(13)-(16)).
3. The precise 2025-Act successor section number(s) for interest on late self-assessment-tax payment (successor to Section 234A specifically, as distinct from 234B/234C already addressed in `../advance_tax.md`).
4. Whether ITNS 280 (historical) remains usable in parallel with ITNS 280N for any transitional-period payments, or is fully retired for Tax-Year-2026-27-onward liabilities.
