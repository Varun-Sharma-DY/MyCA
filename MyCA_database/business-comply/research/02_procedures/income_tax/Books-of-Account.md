# Income Tax Books of Account & Record-Keeping Requirements

Built from `../../02_extracted_knowledge/income_tax/books_of_account.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Renumbering — RESOLVED 2026-09-16

**Section 44AA → Section 62** of the Income-tax Act, 2025, confirmed via two independent sources — resolving the prior pass's unverified "no change" outlier claim.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-010 (new)
- **Procedure name:** Books of Account & Record-Keeping Requirements
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The requirement to maintain a prescribed minimum set of financial records, gated by income/turnover thresholds (or profession type), with a 6-year retention period. Exists to ensure a taxpayer's declared income can be substantiated on scrutiny.

## WHEN (Trigger)

Specified professionals: any activity in the profession (income-level-independent, above a receipts threshold). Other businesses/individuals/HUFs: income >₹2.5 lakh or turnover >₹25 lakh in any of the preceding 3 years. Presumptive-scheme opt-out or under-declaration: immediate reinstatement of the requirement.

## WHAT INFORMATION IS REQUIRED

Entity type; profession classification; income/turnover history (3 preceding years); presumptive-scheme status.

## WHAT DOCUMENTS ARE REQUIRED

Cash book, journal, ledger, and profession-specific registers (complete current list not exhaustively confirmed); digital/cloud-based records are explicitly permitted (Finance Act 2025).

## HOW — Step-by-Step

1. Determine taxpayer category: specified profession, other business/individual/HUF, presumptive-scheme user, company/firm, or trust.
2. Apply the relevant threshold test.
3. Maintain the prescribed books — digital/cloud-based records are current-law-valid.
4. Retain records for **6 years** from the relevant assessment year-end.
5. **If presumptive-scheme status is lost** (opt-out or under-declaration, `../Presumptive-Taxation.md`): books become mandatory immediately for that year.

## WHERE

No filing action — books are maintained and produced on demand (e.g., during tax audit, `../Tax-Audit.md`, or scrutiny).

## WHAT HAPPENS AFTER

Books support the tax audit (Form 3CD), expense substantiation, and any assessment/scrutiny process.

## WHAT IF SOMETHING GOES WRONG

- **Books not maintained when required**: risk of a Section 271A-type penalty (current figure not independently confirmed) and inability to substantiate deductions, risking a best-judgment-type assessment.
- **Records disposed of before the 6-year retention period ends**: a compliance gap discoverable on any later scrutiny.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Whether a specific profession is "specified" under the governing provision.
- Company/firm-specific books requirements.
- Trust-specific books-and-audit interaction.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Threshold-check (income/turnover vs. the applicable limit) | AUTOMATABLE | Deterministic given 3-year income/turnover history. |
| Retention-deadline tracking (6 years) | AUTOMATABLE | Pure calendar computation. |
| Specified-profession classification | PROFESSIONAL JUDGMENT REQUIRED at the margins | Clear-cut for listed professions; ambiguous for adjacent roles. |
| Digital-record compliance verification | AUTOMATABLE | Given the Finance Act 2025 amendment, any properly-maintained accounting-software record qualifies. |

## MyCA Applicability Connection

### Applicability level

**Taxpayer-level with a 3-year historical-data dependency** — the threshold test itself requires looking back across multiple prior years, not just the current year.

### Genuine gaps discovered

1. **No structure tracks a 3-preceding-year income/turnover history** for the Section 44AA threshold test specifically — a multi-year data requirement distinct from (though related to) the presumptive-scheme five-year lock-in tracking already flagged in `../Presumptive-Taxation.md`.
2. **No BP question captures profession-type classification** at the granularity needed to determine "specified profession" status.
3. **This procedure is foundational infrastructure for several other procedures** (Tax Audit, Expense Deductions, Depreciation) — worth flagging that MyCA's data-integration architecture should treat "adequate books exist" as a prerequisite gate for those other procedures' own automation, not an independent afterthought.

## Sources

`../../01_raw_sources/income_tax/books_of_account/SOURCES.md` (15 sources: 5 official/T1–T2, 10 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. **⚠️ Expanded 2026-09-16**: Section 62 and the ₹1.5 lakh threshold resolved. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-16 (expanded; original draft 2026-09-03).
- **Source publication/update date:** Varies; current for AY 2026-27; Section 62/Rule 46 effective 1 April 2026.
