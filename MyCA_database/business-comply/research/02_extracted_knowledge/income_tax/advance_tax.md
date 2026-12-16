# Income Tax Advance Tax Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/advance_tax/SOURCES.md`.

## ⚠️ Governing Law and Terminology — Read First

**Income-tax Act, 2025** is current law as of this research date (2026-09-03), effective **1 April 2026**, replacing the Income-tax Act, 1961. **Income-tax Rules, 2026** (Notification 22/2026, 20 March 2026) replaced the 1962 Rules, same effective date. The current period is **Tax Year 2026-27** — the new Act **abolishes the Previous-Year/Assessment-Year distinction**, replacing both with one unified **"Tax Year"** concept (1 April–31 March, the year income is earned and reported). This document uses "Tax Year" throughout for current-law statements; "Assessment Year"/"Previous Year" appear only where describing historical (pre-1-April-2026) law.

## Legal Basis

- **Income-tax Act, 2025 — Sections 403–410** (advance tax) — successor to the Income-tax Act, 1961's Sections 207–219.
- **Sections 423–425** (interest for advance-tax default) — successor to Sections 234B (shortfall) and 234C (instalment-deferment).
- **Section 58** (presumptive taxation) — successor to Sections 44AD (businesses, turnover ≤₹3 crore) and 44ADA (professionals, receipts ≤₹75 lakh).
- **Income-tax Rules, 2026** — operative rules under the new Act, not independently detailed to specific rule numbers in this pass.

## Applicability

- **Section 403**: every assessee whose estimated tax liability for the Tax Year, **after reducing TDS/TCS credits**, is **₹10,000 or more** (Section 404) must pay advance tax.
- **Exemption**: a **resident senior citizen (60 years or above)** with **no income from business or profession** is exempt from advance tax entirely, even if their tax liability exceeds ₹10,000 — cross-referenced from 1961-Act-era sources and one "core obligation continues unchanged" claim; `REQUIRES VERIFICATION` against primary 2025-Act text for exact continuity.
- **Applicable entity types**: individuals, HUFs, firms/LLPs, companies — any assessee type with a qualifying tax liability; not gated by legal form.

## Computation — Section 405

**Formula: A = B − C**, where:
- **A** = advance tax payable.
- **B** = income-tax on the estimated total income for the Tax Year, computed at the rates in force.
- **C** = the amount of income-tax already deductible or collectible at source (TDS/TCS credits) on that estimated income.

This is the precise mechanism by which advance tax is distinguished from TDS/TCS (task-required distinction, below).

## Instalment Schedule (Current — Regular Taxpayers)

| Instalment | Cumulative % of full-year liability | Due date |
|---|---|---|
| 1st | 15% | 15 June |
| 2nd | 45% | 15 September |
| 3rd | 75% | 15 December |
| 4th | 100% | 15 March |

**Presumptive-taxation exception (Section 58, replacing Sections 44AD/44ADA, operationalized via Section 408(2))**: an assessee who has opted for the presumptive scheme may discharge the **entire** advance-tax liability in a **single instalment by 15 March** — no interim June/September/December instalments required. **Caution**: even for presumptive-scheme taxpayers, interest under Section 425 (the 234C successor) applies if the amount paid by 15 March is less than 100% of the full liability — the single-instalment relief is a *timing* concession, not a *tolerance* for underpayment.

`REQUIRES VERIFICATION`: the precise sub-section of 403-410 stating the instalment percentages/dates table itself (as distinct from Section 405's formula and Section 408's presumptive relief) was not pinned to one confirmed section number in this pass.

## Interest on Default — Sections 424/425

| Scenario | Successor of | Rate |
|---|---|---|
| **Section 424** — shortfall in aggregate advance tax paid relative to the assessed liability | Old Section 234B | **1% per month** (simple interest), on the shortfall, from 1 April following the Tax Year until the date of actual payment |
| **Section 425** — default/deferment in any individual instalment | Old Section 234C | **1% per month**, computed instalment-by-instalment on the specific shortfall for that period |

Both interest provisions preserve the pre-2025-Act 1% per month rate structure, per multi-source corroboration — though `REQUIRES VERIFICATION` remains on confirming this against primary Section 424/425 text directly rather than by inference from the "core framework preserved" secondary characterization.

## Advance Tax vs. TDS/TCS vs. Self-Assessment Tax (Task-Required Distinction)

| | Advance Tax | TDS/TCS | Self-Assessment Tax |
|---|---|---|---|
| Who pays | The taxpayer themselves, on their own **estimated** income | The **payer/collector**, at the time of a specific transaction, on the payee's behalf | The taxpayer themselves, at return-filing time, on the **final, actual** computed liability |
| Timing | Quarterly, during the Tax Year itself, based on estimation | Transaction-by-transaction, throughout the year | Once, before filing the return, after the Tax Year has ended and actual income is known |
| Basis | Estimated total income for the year | The specific payment/receipt amount | Actual total income, **net of** advance tax and TDS/TCS already paid/credited |
| Relationship | **C** in the Section 405 formula (TDS/TCS) is *subtracted* to determine advance tax owed | Feeds into advance tax's Section 405 "C" term, and separately into final liability reconciliation | The final "plug" figure — cross-referenced in full to `../self_assessment_tax.md`, researched in this same task |

## What MyCA Needs to Forecast Advance-Tax Liability (Task-Required)

| Input | Notes |
|---|---|
| Estimated total income for the current Tax Year | Requires either historical-income extrapolation or user-provided forward estimate — inherently uncertain, a genuine forecasting (not just computational) task |
| Applicable tax rates for the Tax Year | Reference-data requirement, must stay current |
| TDS/TCS already deducted/collected to date, and expected for the remainder of the year | Requires either portal integration (Form 26AS/AIS-equivalent) or user-supplied data |
| Whether the presumptive scheme (Section 58) applies | A business-profile fact |
| Whether the senior-citizen exemption applies | A business-profile fact (age, absence of business/professional income) |
| Payment dates against the instalment schedule | Pure calendar tracking once the liability estimate exists |

**The forecasting step is inherently different in kind from every GST computation researched in this project** — GST liability is computed from *actual, completed* transactions; advance tax requires a *forward-looking estimate* of income not yet fully realized, an inherently judgment-involving task even before any tax-law complexity is layered on.

## Dependencies on Other Procedures

- **Self-Assessment Tax** (`../self_assessment_tax.md`, researched in this same task) — the year-end reconciliation this quarterly estimation feeds into.
- **TDS Deductor Compliance** (`../../tds_tcs/tds_deductor_compliance.md`, researched in this same task) — the "C" (TDS/TCS credit) term in the Section 405 formula.
- **ITR Filing procedures** (`PROC-ITAX-001` through `005`, not yet researched in this project) — advance tax is reconciled at return-filing time.

## Professional Escalation

Per `CLAUDE.md` §13:
- Estimating total income for the year, especially for businesses with variable/seasonal income — a genuine forecasting judgment, not a mechanical task.
- Determining presumptive-scheme eligibility and its interaction with the advance-tax timing relief.
- Any Section 424/425 interest dispute.
- Complex scenarios involving capital gains or other income types arising unevenly across the year (which affect instalment-by-instalment liability differently than evenly-spread income).

## Sources

See `../../01_raw_sources/income_tax/advance_tax/SOURCES.md` (26 sources: 7 official/T1–T2, 19 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Income-tax Act 2025 transition, the "Tax Year" terminology change, the Section 403-410 framework, and the 15%/45%/75%/100% instalment schedule are all well-corroborated across many independent, recency-appropriate sources. No conflict logged.

## Open Questions

1. The precise sub-section stating the instalment percentage/date table itself — `REQUIRES VERIFICATION`.
2. Whether the senior-citizen advance-tax exemption is preserved verbatim under the 2025 Act — `REQUIRES VERIFICATION`.
3. Confirmation of the 1% per month rate for both Sections 424 and 425 against primary text directly.
4. The precise current Income-tax Rules 2026 rule numbers operationalizing Sections 403-410 (not independently identified in this pass).
