# Income Tax: Refunds, Interest on Refunds & Refund Adjustment — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/refunds_interest_adjustment/SOURCES.md`. Governing-law context cross-referenced from `../itr_1_2_3_4.md`.

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)**: Section 237 (right to refund), Section 238 (representative-assessee refund), Section 244A (interest on refund), Section 245 (set-off against outstanding demand).
- **Income-tax Act, 2025**: **Chapter XX, Sections 431-438** — well-corroborated consolidation. Section 433 = refund claim mechanism (successor to 237); Section 434 = a specific TDS-denial refund sub-case (30-day claim window); Section 437 = interest on delayed refunds (successor to 244A, **same 0.5%/month rate — a pure renumbering, no rate change**); Section 438 = set-off/withholding (successor to 245).

## Scope Note — Distinct from Deductor/Deductee TDS-Specific Refunds

This file covers the **general ITR-driven refund** of excess tax paid across advance tax, self-assessment tax, and TDS/TCS combined — as distinct from `../../tds_tcs/refund_excess_tds_tcs.md`, which documents refunds specifically from the **deductor's** (excess-deposit) and **deductee's** (correctly-deducted-but-excess-credit) perspectives within the TDS mechanism itself. The two are related but not duplicative: this file is the general-purpose refund framework any taxpayer encounters via their own ITR.

## Section 237 — Right to Refund (Current, 1961 Act)

A taxpayer is entitled to a refund where tax paid (by them or on their behalf) during a year exceeds the amount properly chargeable for that year. Claimed **via the ITR itself** — no separate refund application form for the standard case (cross-referenced to new-Act Section 433, which makes this explicit).

## Section 244A — Interest on Refund (Current, 1961 Act)

- **Rate**: simple interest at **0.5% per month (6% per annum)**.
- **De minimis exclusion**: **no interest** if the refund is less than **10% of total tax payable**, or is below **₹100**.
- **Start date**: if the ITR is filed **on or before the due date**, interest runs from **1 April of the assessment year** until the refund is issued; if filed **late**, interest runs only from the **actual filing date**.
- **Taxability**: the interest itself is taxable as **"Income from Other Sources"** in the year it is received — a commonly-missed detail.
- **New-Act continuity**: Section 437 confirms the identical 0.5%/month rate — a pure renumbering, not a substantive change.

## Section 245 — Set-Off of Refund Against Outstanding Demand (Current, 1961 Act)

The Department may adjust an upcoming refund against an **outstanding tax demand from an earlier year**, rather than paying it out.
- **Communication**: a formal e-filing-portal intimation, plus email/SMS alerts.
- **Response window**: **30 days** generally cited; one source states this was **reduced to 15 days from AY 2024-25** — `REQUIRES VERIFICATION` whether the 15-day window continues to apply for AY 2026-27, not independently, freshly re-confirmed against a current CBDT source in this pass.
- **Response options**: taxpayer may respond **"demand is correct"** (accepting the adjustment) or **"disagree"** — in full or in part — submitting supporting documents (challans, assessment orders, proof of earlier payment) through the portal.
- **Non-response consequence**: the demand is adjusted against the refund by default, with interest on the demand itself factored into the adjustment.
- **New-Act successor**: Section 438 (set-off and withholding of refunds).

## Refund Reissue — Bank-Account Failure Mechanics (Current, Practical)

A refund can fail to credit due to: incorrect bank account number, outdated IFSC, a closed/inactive account, PAN-to-bank-account name mismatch, or the account not being **pre-validated** on the e-filing portal ("My Bank Account" tab). **Critically, fixing the underlying bank-account issue does not automatically re-trigger the refund** — the taxpayer must separately submit a **"Refund Reissue Request"** through the portal after the account is corrected/validated.

## Dependencies on Other Procedures

- **ITR-1/2/3/4, ITR-5, ITR-6, ITR-7** — the refund claim is embedded within each form's own computation; not re-derived here.
- **Refund of Excess TDS/TCS** (`../../tds_tcs/refund_excess_tds_tcs.md`) — the deductor-side/deductee-side TDS-specific refund mechanism, distinct from this general framework.
- **Assessments, Notices, Rectification & Reassessment** (`../assessments_notices_rectification_reassessment.md`) — an outstanding demand subject to Section 245 set-off typically originates from an assessment/rectification order documented there.
- **Self-Assessment Tax** (`../self_assessment_tax.md`) — the ITNS 280N challan payment mechanics that (together with advance tax and TDS/TCS) determine whether a refund arises in the first place.

## Professional Escalation

Per `CLAUDE.md` §13:
- Disputing a Section 245 demand as incorrect, particularly where supporting documentation (old challans, assessment orders) must be located and presented.
- Section 238 representative-assessee refund scenarios.
- Any refund dispute proceeding to a formal grievance/appeal.

## Sources

See `../../01_raw_sources/income_tax/refunds_interest_adjustment/SOURCES.md` (15 sources: 5 official/T1–T2, 10 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 237/244A/245 mechanics and the Chapter XX (Sections 431-438) new-Act consolidation are well-corroborated across multiple independent sources, including two dedicated bare-act-mirror pages (eztax.in). No official incometaxindia.gov.in page was independently fetched. No conflict logged.

## Open Questions

1. **Whether Section 245's response window is currently 30 days or 15 days for AY 2026-27** — conflicting cited figures, not independently resolved; the single highest-priority item in this file.
2. Section 238's (representative-assessee refund) current-year specifics.
3. The exact current bank-account pre-validation step-by-step mechanics.
4. Whether Section 434's TDS-denial refund sub-case is genuinely new to the 2025 Act or has an unidentified old-Act predecessor.
