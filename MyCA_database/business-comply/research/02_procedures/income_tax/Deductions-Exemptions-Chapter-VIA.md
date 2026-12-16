# Tax Deductions (Chapter VI-A) & Exemptions: Claims & Supporting Documentation

Built from `../../02_extracted_knowledge/income_tax/deductions_exemptions_chapter_via.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-017 (**new**)
- **Procedure name:** Tax Deductions (Chapter VI-A) & Exemptions — Claims & Supporting Documentation
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The deduction (Chapter VI-A, old 80C-80U) and exemption (Section 10) framework that reduces a taxpayer's taxable income — available generally only under the OLD tax regime, with narrow confirmed exceptions.

## WHEN (Trigger)

Filing an ITR under the old tax regime with qualifying investments/payments/expenditures to claim.

## WHAT INFORMATION IS REQUIRED

Investment/payment amounts by category; rent/landlord details for HRA.

## WHAT DOCUMENTS ARE REQUIRED

Investment proofs, premium receipts, donation receipts, rent receipts/landlord PAN (not exhaustively catalogued per section in this pass).

## HOW — Step-by-Step

1. Confirm old-regime filing (a prerequisite for most items here).
2. Identify qualifying investments/payments/expenditures.
3. Compute each deduction: **80C-family** (new Section 123, read with new **Schedule XV**); **80D** (new Section 126); **80TTA/80TTB** (merged into new Section 153); **HRA** (10(13A), least-of-three formula).
4. Aggregate and claim via the applicable ITR schedule.
5. Retain supporting documentation.

## WHERE

Income Tax Department e-filing portal, via the applicable ITR form.

## WHAT HAPPENS AFTER

Reduces taxable income and, consequently, the tax computed under advance-tax/self-assessment-tax procedures.

## WHAT IF SOMETHING GOES WRONG

Not independently researched — cross-reference `Penalties-Prosecution-Interest-Consequences.md` (`PROC-ITAX-020`).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Choosing between the old and new tax regime given the specific deduction profile available.
- Complex 80G donation-eligibility questions.
- Multi-section home-loan-interest scenarios.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Regime-eligibility check (old vs. new) | AUTOMATABLE | Given the taxpayer's regime choice, deduction availability is a lookup — pending confirmation of the complete new-regime exception list. |
| 80C/80D/80TTA-TTB computation | AUTOMATABLE | Given confirmed caps (not independently re-verified as unchanged in this pass). |
| Regime CHOICE itself | REQUIRES PROFESSIONAL JUDGMENT | A genuine, often financially significant decision requiring a full comparison, not a simple rule. |

## MyCA Applicability Connection

### Applicability level

**Universal for old-regime filers** — Chapter VI-A/Section 10 planning is one of the most common tax-planning activities for individual taxpayers and proprietors.

### Genuine gaps discovered

1. **This is a previously entirely-uncovered domain** despite being one of the highest-touch areas for individual/proprietor MyCA users — old-vs-new-regime deduction eligibility is a foundational planning question with no prior representation in this project.
2. **Schedule XV's actual content is unretrieved** — a materially important practical gap, since it is now apparently the operative reference for old-80C eligibility rather than the section text itself.
3. **The vast majority of individual Chapter VI-A sections remain unmapped to the new Act** — this procedure only resolved 3 of dozens of sections; a dedicated follow-up pass is warranted given the breadth of this topic.
4. **Per-deduction documentation requirements are unresearched** — despite being explicitly named in the requested topic's own title, this pass established only the section-mapping/regime-availability skeleton.
5. **The regime-choice decision itself is a natural candidate for a MyCA comparison tool** once the full deduction landscape (not just 3 sections) is mapped.

## Sources

`../../01_raw_sources/income_tax/deductions_exemptions_chapter_via/SOURCES.md` (0 official Tier 1-2, 9 secondary T4-T5; 9 total).

## Verification Status

**PARTIALLY VERIFIED.** Three specific section mappings and the general old-regime-only rule are corroborated. The great majority of Chapter VI-A and all of Section 10 beyond HRA remain unresearched. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Cited as applicable from 1 April 2026.
