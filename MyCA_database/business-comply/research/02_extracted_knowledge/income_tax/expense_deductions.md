# Income Tax Business/Professional Expense Deductions & Disallowances — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/expense_deductions/SOURCES.md`. Governing-law context cross-referenced from `../itr_1_2_3_4.md`.

## ⚠️ The Central Numbering-Collision Warning of This File

**"Section 37" means two unrelated things depending on which Act governs.** Under the **1961 Act** (current for AY 2026-27), Section 37(1) is the **general business-expenditure deduction** provision. Under the **2025 Act**, Section 37 is the **successor to Section 43B** — the actual-payment-basis disallowance rule, a completely different substantive provision. This is the single most important fact in this file: **do not carry a "Section 37" reference across the AY-2026-27-vs-Tax-Year-2026-27 boundary without checking which Act it refers to.**

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)**: Section 37(1) (general expenditure), Section 43B (actual-payment-basis), Section 40A(3) (cash-payment disallowance), Section 40(a)(ia) (TDS-disallowance, cross-referenced in full to `../../tds_tcs/tds_deductor_compliance.md`), Section 40A(2) (related-party/excessive-payment disallowance, not deeply researched).
- **Income-tax Act, 2025**: **Section 37** (confirmed successor to Section 43B specifically — independently RE-corroborated 2026-09-16 by a second, separately-run search). The 2025-Act successor to Section 37(1)'s **own** general-expenditure provision was **still not identified** despite a dedicated follow-up search — confirmed only to sit somewhere within the new Act's consolidated PGBP block, **Sections 26-66 (Part D of Chapter IV)** — a genuine, unresolved gap, now narrowed but not closed.

## The Core Deduction Framework (Task-Scoped to SME-Relevant Provisions)

| Category | Current basis | Key rule |
|---|---|---|
| **General business expenditure** | Section 37(1), 1961 Act | Deductible if wholly/exclusively for business, not capital in nature, not personal expenditure |
| **Rent, repairs** | Sections 30-31, 1961 Act (not independently deeply re-researched in this pass, general framework only) | Deductible as ordinary revenue business expenses |
| **Depreciation** | Section 32 — cross-referenced in full to `../depreciation.md`, researched in this same task | Not re-derived here |
| **Employee costs** | General Section 37(1) deductibility, subject to Section 43B's actual-payment-basis rule for PF/ESI/welfare-fund contributions and bonus/leave-encashment | See below |
| **Interest** | Generally deductible under Section 36/37, subject to Section 43B for specified loan interest | See below |
| **Taxes/fees** | Deductible generally, subject to Section 43B's actual-payment-basis rule for taxes/duties/cess | See below |

## Section 43B — Actual-Payment-Basis Deductions (Current, 1961 Act)

Specified expenses are deductible **only when actually paid** — not merely accrued/recorded — **regardless of the taxpayer's accounting method**:
- Taxes, duties, cess, fees.
- Employer contributions to PF, ESI, and other employee-welfare funds.
- Leave encashment.
- Bonus.
- Specified interest on loans (from specified financial institutions).
- Payments to Indian Railways.
- **Overdue payments to Micro/Small Enterprises** beyond the timelines prescribed under the MSME Act (a specific sub-clause, Section 43B(h)) — payments overdue beyond **45 days** (the general MSME Act timeline) are disallowed until actually paid.

**Payment deadline for the deduction to count in the year of accrual**: the **due date for filing the ITR** for that year (not the due date for the underlying statutory payment itself) — i.e., a business has until its ITR filing deadline to actually pay these amounts and still claim the deduction for the accrual year; paying later defers the deduction to the year of actual payment.

## Section 40A(3) — Cash-Payment Disallowance (Current, 1961 Act)

Cash payments **exceeding ₹10,000 in a day to a single person** are disallowed as a business deduction. **⚠️ Resolved 2026-09-16**: the **₹35,000 transport-operator exception is confirmed** — cash payments up to ₹35,000 are permitted specifically for goods-carriage payments to transport operators without banking alternatives. **Rule 6DD confirmed** as the source of further exceptions, including payments to farmers/agricultural producers and transactions in areas without banking facilities — the complete exception list was not exhaustively itemized. This is a **blanket disallowance**, not merely a documentation requirement — the entire payment amount above the threshold is non-deductible, regardless of the payment's underlying legitimacy.

## Section 40(a)(ia) — TDS-Related Disallowance (Cross-Referenced)

Fully documented in `../../tds_tcs/tds_deductor_compliance.md` — **30% of expenditure disallowed** where TDS was not deducted/deposited on a payment to a resident. Not re-derived here.

## ⚠️ Expansion 2026-09-16 — The Full Section 40(a) Sub-Clause Taxonomy

Section 40(a) is a multi-part disallowance structure, of which 40(a)(ia) (above) is only one branch:

| Sub-clause | Covers | Disallowance |
|---|---|---|
| **40(a)(i)** | Payment to a **non-resident** (or foreign company) without TDS deduction/deposit | **100%** disallowed — materially harsher than the resident-payment rule |
| **40(a)(ia)** | Payment to a **resident** without TDS deduction/deposit | **30%** disallowed (already documented above) |
| **40(a)(ii)** | Any "rate or tax" levied on business profits (income tax itself; foreign taxes eligible for Section 90/91 relief) | **Never deductible** — a permanent disallowance, not a timing one |
| 40(a)(iii)/(v)/(ib) | Salary payable outside India without TDS; certain fringe-benefit-adjacent payments; equalisation levy non-deduction (now largely moot — the Equalisation Levy is confirmed REPEALED, per `../equalisation_levy_digital_transactions.md`) | Identified but **not exhaustively researched** to current-year specifics in this pass |

**A genuinely important, easy-to-miss distinction**: the NR-payment rule (40(a)(i)) disallows the **entire** payment (100%) for TDS non-compliance, while the resident-payment rule (40(a)(ia)) disallows only **30%** — a business paying a non-resident vendor without deducting TDS faces a materially harsher consequence than the same lapse on a resident vendor. Neither 40(a)(i)'s nor 40(a)(ii)'s own 2025-Act successor section number was found in this pass. A treaty non-discrimination question regarding 40(a)(i)'s 100% NR-disallowance was flagged by one source but not independently investigated — a professional-escalation item.

## Section 40(b) — Partner Remuneration/Interest (Cross-Referenced, Not Re-Derived)

A **sibling** sub-section to 40(a), not a sub-clause of it — governs deductibility of remuneration/interest paid by a firm/LLP to its partners. Comprehensively documented in `../itr_5.md` (Finance Act 2024 revised limits: first ₹6,00,000 book profit → greater of ₹3,00,000 or 90%, balance → 60%; 12% p.a. simple-interest cap on partner capital; the firm-vs-LLP distinction). Not re-derived here per `CLAUDE.md` §16.

## Related-Party/Excessive Payments (Section 40A(2), Not Deeply Researched)

Historically, payments to related persons (as defined) in excess of fair market value are disallowed to the extent of the excess. This provision was identified as within the task's requested scope but **not independently, deeply researched** to current-year specifics or its 2025-Act successor number in this pass — flagged as a genuine open question, distinct from the more thoroughly-researched Section 43B/40A(3) provisions above. Cross-referenced conceptually to the GST domain's own Related/Distinct Persons research (`../../gst/related_distinct_persons.md`) as a structurally analogous (though legally separate) related-party concept.

## Deductible vs. Capital vs. Personal vs. Exempt-Related vs. Disallowed (Task-Required Distinction)

| Category | Treatment |
|---|---|
| **Deductible revenue expenditure** | Fully deductible in the year incurred (or paid, for Section 43B items) |
| **Capital expenditure** | Not deductible as a revenue expense; recovered instead via depreciation (`../depreciation.md`) over the asset's useful life |
| **Personal expenditure** | Never deductible, regardless of any business connection |
| **Exempt-income-related expenditure** | Expenditure incurred to earn exempt income is itself disallowed (a distinct disallowance category, not independently deeply researched to its specific current section in this pass) |
| **Permanently disallowed expenditure** | Section 40A(3) cash-payment excess; illegal/prohibited expenditure — never deductible in any year |
| **Temporarily (timing-)disallowed expenditure** | Section 43B items paid late — deductible, but only in the **later** year of actual payment, not permanently lost |

## Dependencies on TDS, GST, Related-Party, Payroll, and Accounting Data (Task-Required)

| Dependency | Nature |
|---|---|
| **TDS** (`../../tds_tcs/tds_deductor_compliance.md`) | Section 40(a)(ia)'s 30% disallowance requires knowing TDS deduction/deposit status per payment |
| **GST** (cross-referenced conceptually to the GST domain's invoicing/valuation research) | GST-inclusive vs. GST-exclusive expense figures must be correctly separated; ITC-claimed GST is not itself an income-tax-deductible expense component |
| **Related-party data** (cross-referenced to `../../gst/related_distinct_persons.md`'s relationship-graph finding) | Section 40A(2)'s excessive-payment test requires knowing counterparty relationships |
| **Payroll data** | PF/ESI/bonus/leave-encashment payment-timing verification for Section 43B |
| **Accounting/books data** (`../books_of_account.md`) | The entire deduction-substantiation exercise depends on adequate books existing |

## Dependencies on Other Procedures

- **Books of Account** (`../books_of_account.md`, researched in this same task) — the substantiation foundation for any deduction claim.
- **Depreciation** (`../depreciation.md`, researched in this same task) — the capital-expenditure recovery mechanism.
- **TDS Deductor Compliance** (`../../tds_tcs/tds_deductor_compliance.md`) — Section 40(a)(ia)'s disallowance trigger.
- **Tax Audit** (`../tax_audit.md`) — Form 3CD's clauses directly report on several of these disallowance categories (loan/deposit reporting, TDS compliance, cash-payment checks).

## Professional Escalation

Per `CLAUDE.md` §13:
- Any Section 40A(2) related-party excessive-payment determination.
- Capital-vs-revenue expenditure classification disputes.
- Exempt-income-related expenditure apportionment.
- Any Section 43B payment-timing dispute, particularly the MSME 45-day sub-rule.

## Sources

See `../../01_raw_sources/income_tax/expense_deductions/SOURCES.md` (23 sources: 6 official/T1–T2, 17 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 43B→37 mapping is the strongest-sourced single finding in this file (now 4 independent sources including a dedicated bare-act mirror, after 2026-09-16 re-corroboration). **⚠️ Expanded 2026-09-16**: the ₹35,000 transport-operator cash-payment exception and Rule 6DD are now confirmed. **⚠️ Further expanded 2026-09-16**: the full Section 40(a) sub-clause taxonomy (40(a)(i)/(ia)/(ii)) documented, with the important 100%-vs-30% NR-vs-resident distinction; Section 40(b) cross-referenced to `../itr_5.md`. Section 40A(3)'s exact new-Act successor number, Section 40A(2), 40(a)(i)/(ii)'s own new-Act numbers, and old-37(1)'s own new-Act number remain unresolved. No conflict logged.

## Open Questions

1. **The 2025-Act successor section number for Section 37(1)'s own general-expenditure provision** — narrowed to somewhere within Sections 26-66, but not pinned to an exact number; remains the single highest-priority item in this file.
2. Section 40A(3)'s 2025-Act successor section number.
3. Section 40A(2) (related-party/excessive payments) — not deeply researched, successor number unknown.
4. The complete Rule 6DD exception list beyond farmers/no-banking-facility/transport-operator categories.
5. Exempt-income-related-expenditure's specific current section (historically Section 14A).
6. **New (2026-09-16)**: Section 40(a)(i)'s and 40(a)(ii)'s own 2025-Act successor section numbers; Section 40(a)(iii)/(v)/(ib)'s current-year specifics; the treaty non-discrimination question flagged for Section 40(a)(i)'s 100% NR-disallowance.
