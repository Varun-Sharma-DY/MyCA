# Udyam Registration — Extracted Knowledge

Sources: `../../01_raw_sources/other/udyam_registration/SOURCES.md`. Procedure `PROC-UDYAM-001`. Confidence: **SUPPORTED (concordant secondary; gazette/portal not opened)**.

## What it is
Free, online self-declaration registration of an enterprise as Micro, Small or Medium under the MSMED Act 2006, producing an Udyam Registration Number (URN)/certificate.

## Legal basis
MSMED Act 2006 (s.7 classification; s.15 payment timelines); MSME Ministry notification **S.O. 1364(E) of 21 Mar 2025, effective 1 Apr 2025** (supersedes S.O. 2119(E) of 26 Jun 2020).

## Classification (current — FY 2025-26 onward)
Both conditions must be met for a category:
| Category | Investment in plant & machinery/equipment | Turnover |
|---|---|---|
| Micro | ≤ ₹2.5 crore | ≤ ₹10 crore |
| Small | ≤ ₹25 crore | ≤ ₹100 crore |
| Medium | ≤ ₹125 crore | ≤ ₹500 crore |
Exports are excluded when computing turnover (source #3). **Historical (pre-1-Apr-2025):** Micro ₹1 cr/₹5 cr; Small ₹10 cr/₹50 cr; Medium ₹50 cr/₹250 cr.

## Who is covered
Proprietorship, partnership, HUF, LLP, companies, co-operatives, trusts engaged in production/service/trade; retail & wholesale traders included in MSME classification (#3).

## Prerequisites / identifiers
Aadhaar of proprietor/partner/authorised signatory; **PAN mandatory**; **GSTIN mandatory if GST-registered** (#3); bank details; NIC 2008 activity code; employees; P&M investment; previous-year turnover. Data pulled from ITD/GSTN.

## Process
udyam portal → Aadhaar OTP → PAN verification → enter enterprise details → submit → instant URN. No fee; no upload of documents (data-linked). Classification re-verified each FY using ITR and GST data with automatic reclassification (#3). Update on changes (address, activity, P&M) via portal — timeline not sourced.

## Benefits/linkages (why it matters)
- **s.43B(h) Income-tax Act:** payments to micro/small suppliers beyond MSMED s.15 limit (45 days where agreement; otherwise 15 days) are deductible only when paid (`../income_tax/expense_deductions.md`).
- Priority-sector lending, GeM/procurement preference, government schemes.
- Buyer-side: MSME dues disclosure — companies file MSME Form 1 (not researched in this repo); LLP Form 8 includes MSME disclosure (`../llp/llp_form_8_statement_of_account_solvency.md`).
- Needed as document for bank current account in practice (secondary).

## Penalties
None identified for not registering; cancellation/misdeclaration consequences not sourced → `REQUIRES VERIFICATION`.

## Interactions
GST (`../gst/`), Income tax (`../income_tax/presumptive_taxation.md`, `../income_tax/expense_deductions.md`), FSSAI, IEC.

## Professional boundary
None required; classification with borderline investment/turnover may need CA input.

## RULE-EXTRACTION CANDIDATES
- IF investment_PM ≤ 2.5 cr AND turnover(excl. exports) ≤ 10 cr → Micro; ≤25/100 → Small; ≤125/500 → Medium; else non-MSME.
- Category = highest tier for which BOTH conditions fail lower tier (decide by worst of the two).
- IF GST-registered → GSTIN required in Udyam.
- IF buyer has Udyam micro/small suppliers → s.43B(h) 45-day rule and MSME disclosure obligations.
- Annual reclassification trigger: new ITR/GST data.
- Mutually exclusive tiers; historical thresholds apply to years before 1 Apr 2025.

## Open questions (REQUIRES VERIFICATION)
Gazette text; mandatory-registration cases; update timelines; cancellation; composite-classification/grace rules; exact handling of exports.
