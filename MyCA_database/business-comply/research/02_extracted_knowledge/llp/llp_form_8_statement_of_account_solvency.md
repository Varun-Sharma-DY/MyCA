# LLP Form 8 — Statement of Account & Solvency — Extracted Knowledge

Sources: `../../01_raw_sources/llp/llp_form_8_statement_of_account_solvency/SOURCES.md`. Procedure: `PROC-LLP-001`. Confidence: **SUPPORTED (Tier 4 only; primary text not opened)**.

## What it is
Annual financial-disclosure filing by every LLP to the Registrar of Companies: statement of accounts (balance sheet, income & expenditure) plus a solvency declaration by the designated partners.

## Legal basis
LLP Act, 2008 **s.34(2)–(3)**; LLP Rules, 2009 **Rule 24** (sources #2, #4). Accounts to be maintained on cash or accrual basis per s.34(1) (not independently opened).

## Who is covered
Every LLP registered in India, **irrespective of whether it has commenced business** (source #4). Not applicable to partnership firms or companies. Foreign LLPs: not researched.

## Audit / certification trigger (RULE-EXTRACTION relevant)
Audit of accounts required where **turnover > ₹40 lakh OR partner contribution > ₹25 lakh** (source #2). LLPs at or below both = "small LLP" (LLP Amendment Act 2021 / Rules 2022) and audit-exempt. Form 8 is digitally signed by **≥2 designated partners**; professional (CA/CS/CWA in practice) certification is stated in #3 — whether certification is required for *all* Form 8s or only audit-triggered ones is inconsistent across sources → `REQUIRES VERIFICATION`.

## Due date & period
FY = 1 April–31 March. Due **30 October** (30 days after six months from FY end). Frequency: annual. LLP incorporated after 1 October: may file by the immediate due date or next year's (single-sourced) → `REQUIRES VERIFICATION`.

## Form, portal, attachments
eForm **LLP Form 8** on MCA V3 (mca.gov.in). Attachments (#3): statement of solvency; statement of accounts & income/expenditure; MSME disclosure where applicable (outstanding to micro/small suppliers); audited financials/auditor's report if audit applies.

## Prerequisites & data required from business
LLPIN; DPIN + DSC for ≥2 designated partners; closed books at 31 March; partner contribution & turnover figures; list of charges/loans; MSME supplier dues. Books: cash/accrual ledgers, trial balance.

## Fees & late consequences
Filing fee slab: not confirmed (`REQUIRES VERIFICATION`). **Additional fee ₹100 per day** of delay until filed (#2, #3), reported as uncapped. Statutory penalty provisions of s.34(3)–(4) not opened. Related: unfiled Form 8/11 block Form 24 strike-off (see `llp_form_24_strike_off.md`) and can lead to RoC striking-off action (not researched).

## Corrections
Revised filing route (Form 8 resubmission/condonation) not researched → `REQUIRES VERIFICATION`.

## Interactions
- **ITR-5** (`../income_tax/itr_5.md`): accounts should be consistent with LLP's income tax return; cross-filing consistency flag exists in ITR-5 research.
- **Form 11** (`llp_form_11_annual_return.md`): separate filing, separate due date.
- **Tax audit** (`../income_tax/tax_audit.md`): s.44AB audit is a distinct obligation from LLP-Act audit.
- **Udyam / MSME**: MSME-supplier disclosure attachment; Section 43B(h) linkage (`../income_tax/expense_deductions.md`).

## Professional boundary
Solvency declaration is a legal declaration of the designated partners; certification/audit by CA/CS/CWA is professional-only. MyCA prepares data only.

## Current vs historical
Current: post-1-Apr-2022 Rules. Historical (not researched): pre-2022 thresholds (₹40 lakh/₹25 lakh existed earlier as audit limits), LLP Settlement Scheme 2020.

## RULE-EXTRACTION CANDIDATES
- IF entity_type = LLP → Form 8 applies every FY (no business-commenced exemption).
- Due_date = 30 Oct following FY end; `REQUIRES VERIFICATION` for LLPs incorporated after 1 Oct.
- IF turnover > 40,00,000 OR contribution > 25,00,000 → audit + certified accounts required; ELSE small-LLP (exempt from audit).
- Inputs: LLPIN, FY turnover, total contribution, DP count with valid DSC (≥2), MSME dues flag.
- Consequence: days_late × ₹100 additional fee (no cap identified).
- Dependency: Form 8 & Form 11 filed-status gate for Form 24; DSC validity.

## Open questions (REQUIRES VERIFICATION)
1. Fee slab. 2. Small-LLP reduced additional-fee claim. 3. Certification for non-audit LLPs. 4. 1-Oct incorporation rule. 5. s.34(3)–(4) penalty text. 6. Revised filing route.
