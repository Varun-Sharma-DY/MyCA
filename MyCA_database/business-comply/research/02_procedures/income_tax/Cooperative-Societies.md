# Income Tax: Co-operative Societies (Tax Rates, Deductions, MAT/AMT & Return Compliance)

Built from `../../02_extracted_knowledge/income_tax/cooperative_societies.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-033 (new)
- **Procedure name:** Co-operative Societies — Tax Rates, Deductions, MAT/AMT & Return Compliance
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The entity-type-specific income tax computation rules for co-operative societies: the optional concessional-rate regimes (Section 115BAD, 22%; Section 115BAE, 15% for new manufacturing societies), the Section 80P tiered-deduction structure, and AMT at a special co-operative-specific 15% rate (Section 115JC(4)) for societies not opting into a concessional regime — layered on top of the general ITR-5 filing mechanism already documented in `../ITR-5.md`.

## WHEN (Trigger)

Every resident co-operative society, each assessment year, in computing its tax liability — a computation step, not a standalone filing event.

## WHAT INFORMATION IS REQUIRED

Society classification (credit/banking, consumer, or other, for Section 80P purposes); registration date and manufacturing-commencement date (for Section 115BAE eligibility); prior-year regime-election status (Section 115BAD/115BAE, both irrevocable once opted); book profit or adjusted total income (for AMT, if applicable).

## WHAT DOCUMENTS ARE REQUIRED

Books of account (`../Books-of-Account.md`); registration certificate (for Section 115BAE's 1 April 2023 cutoff test); audited financial statements where a tax audit applies (`../Tax-Audit.md`).

## HOW — Step-by-Step

1. Determine the society's Section 80P deduction category: full deduction (credit/banking societies), up to ₹1,00,000 (consumer societies), or up to ₹50,000 (other societies).
2. Determine whether the society has opted (or should opt) into a concessional regime:
   - **Section 115BAD** — 22% flat rate, any resident co-operative society, irrevocable. **Elect via Form 10-IF** (Rule 21AH), filed electronically before the Section 139(1) due date.
   - **Section 115BAE** — 15% flat rate, only if registered on/after 1 April 2023 AND manufacturing commenced by 31 March 2024 (**a passed deadline — not available to newly-registering societies now**). **Elect via Form 10-IFA** (Rule 21AHA), filed under digital signature or EVC before the Section 139(1) due date.
3. If opting into a concessional regime, confirm the specified deductions/exemptions being forgone. **Filing the ITR alone does not constitute the election — Form 10-IF/10-IFA must be separately filed.**
4. If NOT opting into a concessional regime, compute **AMT under Section 115JC at the special 15% rate** (not the general 18.5% AMT rate — Section 115JC(4), as amended by Finance Act 2022, effective AY 2023-24 onward) on adjusted total income; obtain **Form 29C** (CA-certified, Rule 40BA) on/before the Section 139(1) due date.
5. File via ITR-5 (`../ITR-5.md`), following that procedure's general filing/audit/deadline mechanics.

## WHERE

Income Tax Department e-filing portal, via ITR-5.

## WHAT HAPPENS AFTER

Processing follows the same mechanism as any ITR-5 filing (`../ITR-5.md`); a Section 115BAD/115BAE election, once made, is locked in for future years.

## WHAT IF SOMETHING GOES WRONG

- **Section 80P category misclassified**: risk of an incorrect deduction amount and scrutiny.
- **Section 115BAE eligibility incorrectly claimed** (e.g., manufacturing not actually commenced by 31 March 2024, or registered before 1 April 2023): risk of disallowance.
- **Regime election reversed after the fact**: not permitted — both Section 115BAD and 115BAE are irrevocable once opted.
- **Form 10-IF/10-IFA not filed by the Section 139(1) due date**: the election fails for that year, regardless of intent — normal-provision taxation applies instead.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Section 115BAD/115BAE regime-election decisions — irrevocable, genuine tax-planning judgment calls.
- Section 80P deduction-category classification (credit/banking vs. consumer vs. other).
- Form 29C (AMT computation report) preparation — CA-certified.
- State Co-operative Societies Act compliance (separate regime, not covered here).

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Section 80P deduction computation, given category classification | AUTOMATABLE | Formula-driven once category is known. |
| Section 80P category classification (credit/banking vs. consumer vs. other) | PROFESSIONAL JUDGMENT REQUIRED at the margins | Definitional boundaries not exhaustively catalogued in this research. |
| Section 115BAE eligibility check, given registration/manufacturing-commencement dates | AUTOMATABLE | Pure date-comparison logic. |
| AMT computation (15% of adjusted total income, given accurate figures) | AUTOMATABLE | Formula-driven now that the rate rule is confirmed (Section 115JC(4)). |
| Form 10-IF/10-IFA filing-deadline check (Section 139(1) due date) | AUTOMATABLE | A binary date comparison, but with severe consequences (election failure) if missed. |

## MyCA Applicability Connection

### Applicability level

**Entity-level (co-operative society), with an irrevocable-election dependency** (Section 115BAD/115BAE) structurally identical to the Section 115BAA/115BAB pattern already identified for companies in `../ITR-6.md`.

### Genuine gaps discovered

1. **No structure tracks a co-operative society's Section 115BAD/115BAE election status** — an irrevocable, one-time fact directly determining the applicable rate, mirroring the identical gap flagged for companies in `../ITR-6.md`.
2. **No structure tracks the Section 80P category classification** (credit/banking vs. consumer vs. other) needed to determine the correct deduction cap.
3. **No structure tracks the co-operative-specific AMT rate exception (15% vs. the general 18.5%)** — needed to avoid over-computing AMT liability for this taxpayer segment now that the rate rule is confirmed.
4. **This procedure is the first in this batch to surface a genuinely new taxpayer-type filing under an already-researched form (ITR-5)** without that form's own original research pass having explicitly named it — a reminder that entity-type coverage under shared forms should be periodically re-audited for completeness.
5. **⚠️ No structure distinguishes "intends to use the concessional regime" from "has actually filed Form 10-IF/10-IFA by the deadline"** — mirroring the identical gap flagged for companies (Form 10-IC/10-ID) in `../ITR-6.md`.

## Sources

`../../01_raw_sources/income_tax/cooperative_societies/SOURCES.md` (20 sources: 5 official/T1–T2, 15 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED, with two resolutions.** Materially thinner sourcing than most procedures in this project's income-tax arc for the rate provisions — no dedicated bare-Act or official-portal page was independently fetched for Section 115BAD/115BAE/80P. The Section 115BAD→203 new-Act mapping remains single-sourced. **⚠️ Expanded 2026-09-16**: the AMT-rate question (15% for co-operatives, via Section 115JC(4)/Finance Act 2022) is now well-corroborated; the pre-existing governing-Act conflict (`cooperative_societies_governing_act.md`) is RESOLVED via a Section 2(19) bare-Act mirror. **A third same-day expansion** adds Form 10-IF/10-IFA election mechanics, structurally paralleling companies' Form 10-IC/10-ID.

## Last Verified

- **Last verified date:** 2026-09-16 (expanded twice; original draft 2026-09-16, same day).
- **Source publication/update date:** Varies; current for AY 2026-27; Section 115BAE's manufacturing-commencement deadline (31 March 2024) has passed and is treated as a closed historical cutoff.
