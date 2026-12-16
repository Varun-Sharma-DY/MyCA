# Income Tax TDS on Salary, Form 16 & Employer Year-End Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/tds_salary_form16/SOURCES.md`. Governing-law context cross-referenced from `../tds_deductor_compliance.md`, which only briefly touched Section 392. This file provides the deep employer-year-end treatment.

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)**: Section 192 (salary TDS), Section 192A (EPF withdrawal TDS), Section 89 (arrears relief).
- **Income-tax Act, 2025**: **Section 392** (salary TDS, already established in `../tds_deductor_compliance.md`); **Section 392(7)** (confirmed successor to Section 192A specifically); Section 89's successor number **not independently identified** — `REQUIRES VERIFICATION`.

## Computation Method (Current)

Unlike non-salary TDS's fixed-percentage-per-payment model, **salary TDS is computed by estimating the employee's total annual taxable salary income, applying the applicable slab rates for the full year, then deducting the resulting tax in equal (or adjusted) monthly instalments** — an **average-rate** method, recalculated through the year as the employer's estimate is revised (e.g., a mid-year salary revision, or a late investment declaration).

## Default Regime and the Opt-Out Mechanism (Current)

- The **new tax regime is the default** for salary-TDS purposes.
- An employee wishing to be taxed (and have TDS computed) under the **old regime instead** must submit a **written declaration to the employer** — without it, the employer must apply the new regime by default.
- **Standard deduction**: **₹75,000** (new regime) vs. **₹50,000** (old regime) — a fixed, allowance-independent deduction from gross salary before slab-rate application.

## Form 12BB — Employee Investment Declaration (Current) — ⚠️ RESOLVED 2026-09-13: renamed Form 124

Employees submit **Form 12BB** (renamed **Form 124** under the Income-tax Act 2025, effective 1 April 2026 — resolving this file's own former Open Question #3) to the employer, with supporting evidence, to claim old-regime-specific deductions/exemptions (HRA, LTA, home-loan interest, Chapter VI-A deductions such as Section 80C/80D) for salary-TDS computation purposes. **Only relevant if the employee has opted for the old regime** — under the new-regime default, most of these claims are unavailable, materially simplifying (from MyCA's perspective) the data-collection burden for new-regime employees. Corroborated across 8 independent secondary sources (single search pass) though not independently traced to the Act's own bare text — treated as SUPPORTED, not primary-verified. Form 12BA's own renumbering status remains unconfirmed.

## Form 12BA — Perquisite Statement (Current)

The employer issues **Form 12BA** alongside the annual TDS certificate (Form 130, successor to Form 16), detailing the value of each **perquisite** provided to the employee (e.g., rent-free accommodation, company car, ESOPs, other benefits-in-kind) — valued per the operative Rule (historically Rule 3 of the Income-tax Rules, 1962; current-Act successor Rule number not independently identified in this pass). **Perquisite valuation is a genuinely complex, judgment-dependent area not exhaustively re-derived here.**

## Section 192A — TDS on Premature EPF Withdrawal (Current)

- Applies where an employee withdraws EPF **before completing 5 years of continuous service**, and the withdrawal amount **exceeds ₹50,000**.
- **10% TDS with PAN furnished; 30% (maximum marginal rate) without PAN.**
- A Form 15G/15H self-declaration (where the employee's total income is below the taxable threshold) avoids TDS entirely, structurally identical to the general nil-deduction self-declaration mechanism already documented in `../tds_deductor_compliance.md` (Section 393(6)/Form 121) — though 192A/392(7) is its own distinct sub-provision.
- **Confirmed 2025-Act mapping: Section 192A → Section 392(7).**

## Section 89 Relief for Salary Arrears (Current)

Where an employee receives salary **arrears or advance in a lump sum** (e.g., a delayed increment, or a retrospective pay revision), Section 89 allows relief computed as though the amount had been received in the year(s) to which it actually relates, avoiding the higher-slab-rate distortion of a lump-sum receipt. **Filing Form 10E is mandatory** to claim this relief — a return claiming Section 89 relief without a corresponding Form 10E filing is liable to be denied the relief on processing. **A single, uncorroborated source claims Form 10E is renamed "Form 39" under the 2025 Act** — not accepted at face value, flagged `REQUIRES VERIFICATION`.

## Form 130 (Successor to Form 16) — Cross-Referenced, Not Re-Derived

Fully documented in `../tds_returns_certificates.md`: Part A (TRACES-generated, 7-character certificate number, no legal validity if self-typed) + Part B (employer-prepared salary breakup); **15 June** issuance deadline following the Tax Year-end; **₹100/day/certificate** late-issuance penalty.

## Employer Year-End Compliance Checklist (Task-Required Synthesis)

| Step | What it involves |
|---|---|
| 1. Collect regime-opt declarations | New-regime default unless the employee opts out in writing |
| 2. Collect Form 12BB (old-regime employees only) | Investment/exemption proofs |
| 3. Estimate annual taxable salary per employee | Including perquisites (Form 12BA basis) |
| 4. Deduct TDS monthly at the average rate | Recompute on any mid-year revision |
| 5. Handle Section 89 arrears cases | Employer-level relief computation is possible but the employee's own Form 10E filing at return time is what finalizes the claim |
| 6. Deposit TDS monthly | Cross-referenced to `../tds_deductor_compliance.md`'s 7th/30-April deadlines |
| 7. File Form 138 (24Q-successor) quarterly | Cross-referenced to `../tds_returns_certificates.md`, including the Q4-specific annexure carrying full annual salary detail |
| 8. Issue Form 130 + Form 12BA by 15 June | Year-end certificate issuance |

## Multiple-Employer Scenarios (Flagged, Not Deeply Researched)

Where an employee changes employers mid-year, Section 192(2) (current) requires the employee to furnish the new employer with details of salary/TDS from the prior employer (historically via a Form 12B-equivalent), so the new employer can correctly compute the cumulative annual-slab-based TDS rather than under- or over-deducting based on only the current employment's salary. **Not independently, deeply researched in this pass** — flagged as an open question given its practical importance for any employee who changes jobs mid-year.

## Dependencies on Other Procedures

- **TDS Deductor Compliance** (`../tds_deductor_compliance.md`) — the general Section 392 salary-TDS framework this file deepens.
- **TDS Returns, Certificates & Corrections** (`../tds_returns_certificates.md`) — Form 138 (24Q-successor) quarterly filing and Form 130 (16-successor) certificate issuance.
- **TDS — Special Provisions & High-Value Transactions** (`../special_high_value_transactions.md`, researched in this same task) — Section 392(7)/192A EPF-withdrawal TDS shares structural features with that file's special-category treatment.
- **Interest, Penalties, Defaults & Notices for TDS/TCS** (`../tds_tcs_interest_penalties_defaults.md`, researched in this same task) — consequences of salary-TDS under-deduction/late-deposit/late-filing.

## Professional Escalation

Per `CLAUDE.md` §13:
- Perquisite valuation for complex benefits (ESOPs, rent-free accommodation in high-value cases).
- Section 89 arrears-relief computation for multi-year, complex arrears scenarios.
- Multiple-employer mid-year TDS reconciliation disputes.
- Any regime-opt-out declaration ambiguity or dispute.

## Sources

See `../../01_raw_sources/tds_tcs/tds_salary_form16/SOURCES.md` (24 sources: 9 official/T1–T2, 15 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 192A→392(7) mapping is directly confirmed by name in one dedicated source. Section 89's successor number and Form 12BB/12BA's potential renumbering were not identified. The "Form 10E → Form 39" claim is single-sourced and not accepted. No conflict logged.

## Open Questions

1. Section 89's 2025-Act successor section number.
2. Whether Form 10E is renamed (the single "Form 39" claim is unverified).
3. ~~Form 12BB's and Form 12BA's current-Act successor form numbers.~~ **PARTIALLY RESOLVED 2026-09-13** — Form 12BB → Form 124, effective 1 April 2026 (8 corroborating secondary sources). Form 12BA's successor number remains unconfirmed.
4. Multiple-employer mid-year aggregation mechanics (Section 192(2) successor and current Form 12B-equivalent).
5. Perquisite valuation rules (Rule 3 successor) for Form 12BA computation.
6. Specific retirement-benefit (gratuity/leave encashment/superannuation) TDS treatment beyond the EPF-specific Section 192A/392(7) rule.
