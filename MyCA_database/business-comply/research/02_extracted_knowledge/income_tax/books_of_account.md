# Income Tax Books of Account & Record-Keeping Requirements — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/books_of_account/SOURCES.md`. Governing-law context cross-referenced from `../itr_1_2_3_4.md`.

## Legal Basis

**Income-tax Act, 1961 — Section 44AA** (CURRENT for AY 2026-27) — books of account and other documents. **Income-tax Act, 2025 — Section 62 (RESOLVED 2026-09-16)**, read with **Rule 46 of the Draft Income-tax Rules, 2026** (successor to old Rule 6F). **Finance Act, 2025** — digital record-keeping amendment.

## ⚠️ Expansion 2026-09-16 — The Renumbering Question Is Now RESOLVED

The prior pass's single-sourced, unverified "Section 44AA unchanged" claim is now confirmed **WRONG**. Two independent dedicated pages (from the same publisher, cross-corroborated by a separate CAclubindia article) confirm: **old Section 44AA → new Section 62**, consistent after all with the Act's general comprehensive renumbering pattern (Section 44AB→63, Sections 44AD/44ADA/44AE→58, Sections 115JB/115JC→206, Section 43B→37). New Section 62 also **empowers CBDT to notify further additional specified professions going forward** — an explicitly open-ended, extensible mechanism by design, not a fixed closed list.

## Who Must Maintain Books (Task-Required)

| Taxpayer category | Threshold |
|---|---|
| **Specified professions** (legal, medical, engineering, architecture, accountancy, technical consultancy, interior decoration, film artists, **plus newly-confirmed Information Technology and Company Secretary professionals** — complete exhaustive list still not fully catalogued) | Must maintain books **irrespective of income level**, once gross receipts exceed **₹1.5 lakh** (confirmed 2026-09-16) in any of the preceding 3 years, or are expected to exceed this for a newly set-up profession |
| **Other businesses / non-specified professions** (individuals/HUFs) | Must maintain books if **income exceeds ₹2.5 lakh OR turnover/gross receipts exceed ₹25 lakh**, in any of the preceding 3 years |
| **Presumptive-scheme taxpayers** (44AD/44ADA/44AE, cross-referenced to `../presumptive_taxation.md`) | **Exempt** from the books requirement **while validly using the scheme** — but the exemption is lost for any year in which they decline the scheme or declare below the presumptive rate |
| **Companies and firms carrying on business** | Generally required to maintain books regardless of the Section 44AA income/turnover thresholds (which are drafted primarily for individuals/HUFs) — not exhaustively source-verified in this pass, flagged as an open question |
| **Trusts** | Cross-referenced to `../../itr_7.md`'s own audit-linkage findings — books-of-account maintenance is a precondition to the Form 10B/10BB audit already documented there, not independently re-derived here |

## Ordinary Taxpayers vs. Presumptive-Tax Taxpayers vs. Special Categories (Task-Required Distinction)

- **Ordinary business/professional taxpayers**: subject to the Section 44AA thresholds above, in full.
- **Presumptive-scheme taxpayers** (`../presumptive_taxation.md`): exempt from books while validly in the scheme; the exemption is **conditional and reversible** — opting out or under-declaring income reinstates the full books requirement immediately.
- **Companies/firms**: books required essentially unconditionally once business is carried on, independent of the individual/HUF-focused Section 44AA income thresholds.
- **Trusts/RNPOs**: books requirement tied to the audit trigger already documented in `../../itr_7.md` (total income before exemption exceeding the basic exemption limit), not to Section 44AA's own thresholds.

## Digital Records (Current — Finance Act 2025 Amendment)

**Accounting software and cloud-based platforms are explicitly permitted** as valid means of maintaining the prescribed books — a direct, current-law basis for MyCA's own role in helping a business maintain compliant digital records, rather than merely supplementing paper-based bookkeeping. Electronic record-keeping and e-invoicing data are described as accepted as valid compliance evidence.

## Retention Period (Current)

**6 years** from the end of the relevant assessment year — e.g., for AY 2025-26 (FY 2024-25), retention is required until **31 March 2032**. This retention obligation applies independent of whether the taxpayer's return for that year has since been scrutinized or accepted without further inquiry.

## Consequences of Non-Maintenance

Cross-referenced conceptually to the general Section 271A-type penalty framework (a per-year monetary penalty for failure to maintain required books) — not independently, deeply researched to current figures in this pass, flagged as an open question. The more immediate practical consequence, already documented in `../presumptive_taxation.md` and `../tax_audit.md`, is that non-maintenance forecloses the ability to substantiate deductions/expenses claimed, and can trigger best-judgment-type assessment risk (conceptually analogous to the GST domain's own Section 62 best-judgment assessment, already researched there, though the income-tax-specific mechanism was not independently re-derived here).

## What Records MyCA Should Expect from Integrations/Uploads (Task-Required)

| Record category | Relevance |
|---|---|
| Sales records | Turnover determination (Section 44AA thresholds, presumptive-scheme ceilings) |
| Purchase records | Cost-of-goods and deduction substantiation |
| Expense records | Cross-referenced to `../expense_deductions.md`, researched in this same task |
| Bank records | Digital-vs-cash receipt tracking (Section 44AD, `../presumptive_taxation.md`); Section 43B actual-payment-basis verification (`../expense_deductions.md`) |
| Invoices | Both sales and purchase substantiation; overlaps with GST invoicing data already extensively researched in the GST domain |
| Fixed-asset records | Depreciation computation (`../depreciation.md`, researched in this same task) |
| Payroll records | Employee-cost deductions and TDS-on-salary cross-verification (`../../tds_tcs/tds_deductor_compliance.md`) |
| Loan records | Interest-expense deductibility and Section 43B-type actual-payment tracking |
| Investment records | Capital-gains computation (cross-referenced conceptually to `../depreciation.md`'s asset-disposal findings) |

## Statutory Tax Books vs. Internal Management Records (Task-Required Distinction)

- **Statutory tax books** (Section 44AA's own requirement): the minimum prescribed set (cash book, journal, ledger, and profession-specific registers where applicable) that the law itself mandates be kept and retained.
- **Internal management records**: any additional record-keeping a business chooses for its own operational/managerial purposes — not independently mandated by Section 44AA, though often overlapping in practice (e.g., a full accounting-software ledger typically satisfies both purposes simultaneously).

MyCA should be able to distinguish, for any given data source, whether it is being used to satisfy the **statutory minimum** or merely supporting the business's own broader record-keeping — relevant to correctly communicating compliance status to a user.

## Dependencies on Other Procedures

- **Presumptive Taxation** (`../presumptive_taxation.md`, researched in this same task) — the conditional books exemption.
- **Tax Audit** (`../tax_audit.md`) — books maintenance is a precondition to a meaningful tax audit; Form 3CD's clauses draw directly on the books.
- **Expense Deductions & Disallowances** (`../expense_deductions.md`, researched in this same task) — expense substantiation depends on adequate books.
- **Depreciation** (`../depreciation.md`, researched in this same task) — fixed-asset records.
- **ITR-7** (`../itr_7.md`) — trust-specific audit-linked books requirement.

## Professional Escalation

Per `CLAUDE.md` §13:
- Determining whether a specific profession is "specified" under Section 44AA(1).
- Any Section 271A-type penalty exposure for non-maintenance.
- Company/firm-specific books requirements beyond the individual/HUF-focused Section 44AA thresholds.
- Trust-specific books-and-audit interaction.

## Sources

See `../../01_raw_sources/income_tax/books_of_account/SOURCES.md` (15 sources: 5 official/T1–T2, 10 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 44AA thresholds and the Finance Act 2025 digital-record-keeping amendment are well-corroborated. **⚠️ Expanded 2026-09-16**: the 2025-Act successor section number (62) and the ₹1.5 lakh specified-professional threshold are now resolved. No conflict logged.

## Open Questions

1. The complete, exhaustive current list of "specified professions" beyond the now-confirmed categories.
2. Company/firm-specific books requirements beyond the individual/HUF-focused thresholds.
3. Section 271A-type penalty figures for non-maintenance.
4. The complete prescribed-books list from Rule 46 (successor to Rule 6F).
