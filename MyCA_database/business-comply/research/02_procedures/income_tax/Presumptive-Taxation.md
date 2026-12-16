# Income Tax Presumptive Taxation (Sections 44AD, 44ADA, 44AE & Non-Resident Regimes 44B/44BB/44BBA/44BBB/44D/44DA)

Built from `../../02_extracted_knowledge/income_tax/presumptive_taxation.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Distinct from existing routing-level coverage

`../ITR-1-2-3-4.md` covers presumptive taxation only for **ITR-4 routing**; `../Advance-Tax.md` covers only the **single-instalment timing relief**. This procedure is the dedicated computational/eligibility engine.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-009 (new)
- **Procedure name:** Presumptive Taxation — Sections 44AD, 44ADA, 44AE & Non-Resident Regimes (44B/44BB/44BBA/44BBB/44D/44DA)
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

Three schemes letting eligible small businesses, professionals, and transporters declare income as a fixed percentage/amount rather than computing actual profit from full books — trading compliance simplicity for a potentially higher declared-income floor.

## WHEN (Trigger)

A resident individual/HUF/firm (not LLP/company) with eligible business income ≤₹2 crore turnover (44AD), a specified professional with receipts ≤₹50 lakh (44ADA), or anyone owning ≤10 goods carriages (44AE).

## WHAT INFORMATION IS REQUIRED

Entity type; nature of business/profession; turnover/receipts; vehicle count and weight class (44AE); digital-vs-cash receipt split (44AD); prior-year scheme usage/opt-out history.

## WHAT DOCUMENTS ARE REQUIRED

None beyond ordinary transaction records — the scheme's entire purpose is to avoid full books-of-account requirements, subject to the opt-out consequence below.

## HOW — Step-by-Step

1. Classify the business: general eligible business (44AD), specified profession (44ADA), or goods transport (44AE).
2. Check the relevant ceiling: ₹2 crore turnover, ₹50 lakh receipts, or ≤10 vehicles.
3. Compute presumptive income: 8%/6% of turnover (44AD, split by digital-vs-cash receipts), 50% of receipts (44ADA), or the per-ton/per-vehicle monthly rate (44AE).
4. Compare to actual profit — declare the higher figure if actual profit exceeds the presumptive amount.
5. **If declaring below the presumptive rate and total income exceeds the basic exemption limit**: books of account (`../Books-of-Account.md`) and tax audit (`../Tax-Audit.md`) become mandatory for that year.
6. File via ITR-4 (`../ITR-1-2-3-4.md`) if otherwise eligible, or ITR-3 if not.
7. Pay advance tax in a single 15 March instalment if electing the presumptive scheme (`../Advance-Tax.md`).

## ⚠️ Expansion 2026-09-16 — Non-Resident/Foreign-Company Regimes

**Distinct from the resident schemes above** — applicable to non-residents/foreign companies for specific narrow activities:

| Section | Who | Activity | Rate |
|---|---|---|---|
| 44B | NR individuals/foreign companies | Shipping business | **7.5%** |
| 44BB | Non-residents | Oil-exploration plant/machinery hire | **10%** |
| 44BBA | Non-residents | Aircraft operation | **5%** |
| 44BBB | Foreign companies ONLY | Government-approved turnkey power projects (civil construction/erection/testing) | **10%** |

All four permit declaring a lower actual profit instead, provided books (Section 44AA(2)) are maintained and a tax audit report (Section 44AB) is obtained. **Section 44D (royalty/FTS, pre-1 April 2003 agreements) is now HISTORICAL**; **Section 44DA (CURRENT)** taxes royalty/FTS as ordinary business income where the non-resident/foreign company has a Permanent Establishment in India and the income is PE-connected, with deductions restricted to PE-connected expenditure (head-office remittances disallowed). Without a PE, a flat 10% rate is reported to apply (Section 115A cross-reference, unconfirmed).

**⚠️ A separate new-Act consolidation** ("Clause 61" of the Bill, unconfirmed against the enacted Act) merges 44B/44BB/44BBA/44BBB with **two further, entirely unresearched sections — 44BBC and 44BBD** — flagged as an open gap.

## WHERE

Reflected in ITR filing; no separate application process to opt in.

## WHAT HAPPENS AFTER

The declared presumptive income becomes the taxable business/professional income for the year, with no separate profit-and-loss computation required (unless opting out).

## WHAT IF SOMETHING GOES WRONG

- **Opting out after using Section 44AD**: the scheme becomes unavailable for the **next 5 years**, during which books and audit become mandatory if income exceeds the basic exemption limit.
- **Exceeding the vehicle/turnover/receipts ceiling mid-year**: the entire business loses scheme eligibility for that year, not just the excess.
- **Brokerage/commission income mixed into an otherwise-44AD business**: that income must be excluded and separately computed.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Whether a specific profession qualifies as "specified" under 44ADA.
- Any opt-out decision, given the 5-year lock-in.
- Mixed-income scenarios.
- Vehicle-weight classification disputes.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Presumptive-income computation, given clean turnover/receipts data | AUTOMATABLE | Pure formula arithmetic. |
| Ceiling/eligibility check | AUTOMATABLE | Deterministic given accurate entity-type and turnover/receipts/vehicle data. |
| Digital-vs-cash receipt split tracking | AUTOMATABLE, given transaction-level payment-mode data | A genuine data-granularity requirement beyond aggregate turnover. |
| Five-year lock-in tracking | AUTOMATABLE, given historical scheme-usage data | Requires multi-year state tracking, not available from a single year's data. |
| Specified-profession classification | PROFESSIONAL JUDGMENT REQUIRED at the margins | Clear-cut for the explicitly listed professions; ambiguous for adjacent/hybrid roles. |

## MyCA Applicability Connection

### Applicability level

**Income-level/taxpayer-level hybrid, with a genuinely stateful, multi-year tracking requirement (the five-year lock-in)** — the clearest example yet in the income-tax domain of a rule requiring historical state beyond the current year's data alone.

### Genuine gaps discovered

1. **No BP question or structure tracks a business's presumptive-scheme opt-in/opt-out history across years** — needed for the five-year lock-in determination, a genuinely new multi-year state requirement.
2. **No structure captures the digital-vs-cash receipt split at transaction level** — needed for the 44AD 6%-vs-8% rate determination, a data granularity beyond simple aggregate turnover.
3. **No BP question captures vehicle fleet composition (count and weight class)** for businesses potentially eligible for 44AE.
4. **New (2026-09-16): the non-resident regimes have zero prior MyCA representation** — relevant to any MyCA user in shipping, aviation, oil/gas services, or power-project construction with non-resident/foreign-company structuring, however small a subset of the overall user base.
5. **New: Section 44DA's PE-connected-expenditure-only deduction restriction is a genuinely distinct computation model** from the flat-percentage presumptive schemes elsewhere in this procedure — MyCA's data model must not conflate 44DA's business-income-with-restricted-deductions approach with the simpler flat-rate schemes.

## Sources

`../../01_raw_sources/income_tax/presumptive_taxation/SOURCES.md` (29 sources: 6 official/T1–T2, 23 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. **⚠️ Expanded 2026-09-16** with non-resident/foreign-company regimes. See extracted-knowledge Open Questions (8 items).

## Last Verified

- **Last verified date:** 2026-09-16 (expanded; original draft 2026-09-03).
- **Source publication/update date:** Varies; current for the AY 2026-27 filing cycle; Section 58 (2025 Act) not yet practically operative.
