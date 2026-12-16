# Income Tax Return Filing — ITR-6 (Companies)

Built from `../../02_extracted_knowledge/income_tax/itr_6.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Governing law

Current filing (AY 2026-27) governed by the 1961 Act — cross-referenced in full from `../ITR-1-2-3-4.md`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-003 (existing placeholder, converted from NOT STARTED to DRAFTED — not a new ID)
- **Procedure name:** ITR Filing — Companies (ITR-6)
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The income tax return for companies — except those claiming Section 11 charitable/religious exemption, which file ITR-7 instead. Captures MAT computation, full financial statements, and (where applicable) transfer-pricing detail.

## WHEN (Trigger)

Every registered company with taxable income (or otherwise required to file), each Tax Year/Assessment Year.

## WHAT INFORMATION IS REQUIRED

Full financial statements (balance sheet, P&L); book profit (for MAT); tax audit report detail (if applicable); transfer-pricing detail (if applicable); Section 11-exemption-claim status (routes to ITR-7 if claimed).

## WHAT DOCUMENTS ARE REQUIRED

Audited financial statements; Forms 3CA/3CD (tax audit, `../Tax-Audit.md`); Form 3CEB (transfer pricing, if applicable); **DSC for verification — mandatory for every company, domestic or foreign, no EVC/Aadhaar-OTP/ITR-V alternative; for a non-resident director of a foreign company, DSC is registered against their EMAIL ID rather than PAN**.

## HOW — Step-by-Step

1. Confirm the company is not claiming Section 11 exemption (if it is, use ITR-7, `../ITR-7.md`, instead).
1a. **Elect (or confirm a prior election of) a concessional tax regime if beneficial**: **Section 115BAA** (22% flat rate, any domestic company, no manufacturing deadline, irrevocable, forgoes specified deductions) or **Section 115BAB** (15% flat rate, new manufacturing companies only, registered on/after 1 Oct 2019, must have commenced manufacturing by 31 March 2024 — **this deadline has passed**, so only already-qualifying companies remain eligible; irrevocable; explicitly forgoes MAT applicability). Whether Section 115BAA also forgoes MAT applicability was not independently confirmed in this pass — `REQUIRES VERIFICATION`. **The election itself requires filing Form 10-IC (for 115BAA) or Form 10-ID (for 115BAB), electronically, DSC-verified, on or before the Section 139(1) due date — filing the ITR alone does NOT constitute the election.** Missing this deadline previously had time-bound CBDT condonation relief (Circular 17/2024, for AY 2020-21 through 2022-23 only) — not confirmed to extend to the current year.
2. Compute book profit and MAT liability (Schedule MAT, Section 115JB: higher of normal tax or 15% of book profit) — **skip this step entirely if the company has validly opted into Section 115BAB**, per that section's MAT exemption.
3. Attach tax audit report (Forms 3CA/3CD) if the audit threshold is crossed (`../Tax-Audit.md`).
4. Attach Form 3CEB if international/specified-domestic transactions with associated enterprises exist.
5. File by the applicable deadline (**31 October 2026** for audit cases; **31 August 2026** for non-audit companies).
6. Verify via DSC — mandatory for all companies; NR directors of foreign companies register their DSC via email ID rather than PAN.

## WHERE

Income Tax Department e-filing portal.

## WHAT HAPPENS AFTER

Processing; MAT credit (if generated) carries forward per `../Self-Assessment-Tax.md`'s findings; the return remains distinct from, and does not substitute for, MCA financial-statement filings (AOC-4/MGT-7).

## WHAT IF SOMETHING GOES WRONG

- **Wrong form filed** (ITR-6 when Section 11 exemption should route to ITR-7, or vice versa): a substantive misclassification requiring correction.
- **MAT miscomputed**: risk of understated liability.
- **Transfer-pricing detail omitted where required**: a significant compliance gap, professional-judgment territory.
- **Form 10-IC/10-ID not filed by the Section 139(1) due date**: the Section 115BAA/115BAB election fails for that year — the company is taxed under normal provisions instead, even if it intended and computed tax as if the concessional regime applied. Historical condonation relief (CBDT Circular 17/2024) applied only to AY 2020-21 through 2022-23; not confirmed for the current year.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Section 11-exemption-claim determination (the ITR-6-vs-ITR-7 routing decision).
- Any transfer-pricing scenario (Form 3CEB).
- MAT book-profit adjustment disputes.
- Foreign-company-specific considerations.
- **Section 115BAA/115BAB regime-election decisions** — irrevocable once made, with a materially different deduction/exemption/MAT profile; a genuine tax-planning decision requiring professional input.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| MAT computation, given accurate figures | AUTOMATABLE | Formula-driven. |
| Financial-statement data population, if integrated | AUTOMATABLE, given verified accounting-software integration | No verified integration currently exists in this project. |
| Section 11-exemption routing | USER/PROFESSIONAL CONFIRMATION REQUIRED | A substantive legal-status determination. |
| Transfer-pricing applicability/computation | PROFESSIONAL JUDGMENT REQUIRED | Outside MyCA's scope, consistent with the project's standing transfer-pricing gap. |
| Cross-check against MCA-filed financial statements | AUTOMATABLE, given both datasets | A genuine future integration opportunity, none currently verified. |
| Form 10-IC/10-ID filing-deadline check (Section 139(1) due date) | AUTOMATABLE | A binary date comparison, but with severe consequences (election failure) if missed — high-value to surface as a deadline reminder. |

## MyCA Applicability Connection

### Applicability level

**Entity-level (company)**, with a genuine **routing decision** (ITR-6 vs. ITR-7) based on a substantive legal-status claim (Section 11 exemption), not a mechanical fact.

### Genuine gaps discovered

1. **No BP question captures whether a company claims Section 11 exemption** — a fact with direct, binary consequences for which return applies.
2. **Confirms the still-unresearched transfer-pricing domain gap** already flagged in this project's `PROCEDURE_CATEGORIES.md` (category 24) — this procedure surfaces it again from the ITR-6 angle specifically.
3. **No structure cross-checks ITR-6 financial figures against MCA-filed financial statements** — a genuine, currently-unaddressed data-consistency opportunity between two domains (income tax and MCA) this project has researched largely independently of each other so far.
4. **⚠️ Resolved 2026-09-16**: the foreign-company DSC/e-verification gap this file's own prior pass explicitly flagged is now closed — MyCA can confidently tell a foreign-company user that DSC is mandatory (no EVC/Aadhaar-OTP alternative) and that its NR directors register via email ID, a genuinely useful, concrete onboarding fact for foreign-subsidiary MyCA users.
5. **No structure tracks a company's Section 115BAA/115BAB regime election** — a genuinely important, irrevocable, one-time (or annually-confirmed) status fact directly determining the applicable rate and which downstream deductions/MAT computation steps apply; this is now a shared data-model gap with `../MAT-AMT.md`.
6. **⚠️ No structure distinguishes "intends to use the concessional regime" from "has actually filed Form 10-IC/10-ID by the deadline"** — a genuinely consequential gap, since MAT/tax computation under the concessional regime is void without the separate, timely election filing; this is architecturally distinct from most other election/option procedures in this project which don't have a hard external filing-deadline gate on top of the ITR itself.

## Sources

`../../01_raw_sources/income_tax/itr_6/SOURCES.md` (27 sources: 8 official/T1–T2, 19 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. **⚠️ Expanded 2026-09-16** with foreign-company DSC/e-verification specifics, further expanded 2026-09-16 with Section 115BAA/115BAB corporate-tax-regime findings, and a third same-day expansion with Form 10-IC/10-ID election mechanics (Form 10-IC directly confirmed via an official Income Tax Department User Manual page) and CBDT Circular 17/2024 condonation relief. See extracted-knowledge Open Questions (6 items).

## Last Verified

- **Last verified date:** 2026-09-16 (expanded twice; original draft 2026-09-03).
- **Source publication/update date:** Varies; current for the AY 2026-27 filing cycle.
