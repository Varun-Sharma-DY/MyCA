# Income Tax: Charitable/Business Asset Transfers, Conversion & Succession Tax Implications

Built from `../../02_extracted_knowledge/income_tax/business_conversion_succession_exit_tax.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-039 (new)
- **Procedure name:** Charitable/Business Asset Transfers, Conversion & Succession Tax Implications
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

Two distinct entity-transformation tax triggers: (1) **Section 47(xiii)/(xiv)** — the capital-gains exemption when a firm/LLP/proprietorship succeeds into a company, conditional on strict asset/shareholding-continuity rules; and (2) **Section 115TD** — the "exit tax" charging a charitable trust's accumulated **accreted income** at the Maximum Marginal Rate when it converts, merges into a non-charitable entity, or dissolves without transferring assets onward.

## WHEN (Trigger)

Section 47(xiii)/(xiv): at the point a proprietorship/firm/LLP succeeds its business into a company. Section 115TD: at conversion into a non-12AA/12AB-eligible form, merger into a dissimilar non-charitable entity, or dissolution without a qualifying 12-month asset transfer.

## WHAT INFORMATION IS REQUIRED

For conversion: the predecessor entity's asset/liability register, partner/proprietor capital-account balances, and the resulting shareholding structure. For trust exit tax: a fair-value asset/liability statement as of the triggering date (the "accreted income" computation).

## WHAT DOCUMENTS ARE REQUIRED

Succession/conversion agreement and share-allotment records (Section 47(xiii)/(xiv)); trust deed and registration-status documentation, valuation report for accreted income (Section 115TD).

## HOW — Step-by-Step

1. For a proprietorship/firm/LLP-to-company conversion, verify all four Section 47(xiii)/(xiv) conditions simultaneously: full asset/liability continuity, proportional shareholding matching capital-account balances, no non-share consideration, and minimum 50%-voting-power retention for the required period.
2. If any condition fails, treat the succession as a fully taxable transfer instead — compute capital gains accordingly.
3. For a charitable trust facing conversion/merger/dissolution, compute accreted income (fair value of assets minus liabilities as of the triggering date) BEFORE finalizing the transaction.
4. Apply Maximum Marginal Rate to the accreted income under Section 115TD if any of the three triggering events applies.
5. Cross-check the trust's Section 12AB registration status (`../ITR-7.md`) — a lapse or non-renewal can itself constitute the "conversion" trigger.

## WHERE

Income Tax Department (return reporting for the resulting entity); no separate application form identified for either mechanism beyond standard return schedules.

## WHAT HAPPENS AFTER

A qualifying Section 47(xiii)/(xiv) succession carries the predecessor's tax attributes forward tax-neutrally into the company; a Section 115TD exit-tax event is a one-time, final charge on the trust's accumulated economic benefit.

## WHAT IF SOMETHING GOES WRONG

- **Section 47(xiii)/(xiv) conditions not simultaneously satisfied**: the succession becomes a fully taxable capital-asset transfer — a materially costly, often unplanned-for outcome.
- **Minimum shareholding-retention period breached after conversion**: risk of retroactive exemption denial (exact mechanics not independently, deeply researched in this pass).
- **Charitable trust converts/merges/dissolves without assessing Section 115TD exposure first**: an unplanned, potentially very large MMR-rate tax charge on accumulated assets.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any Section 47(xiii)/(xiv) conversion — all conditions must be simultaneously verified.
- Any Section 115TD accreted-income computation and underlying valuation.
- Any charitable trust considering conversion, merger, or dissolution — assess exit-tax exposure BEFORE the triggering event.
- Minimum-shareholding-retention-period compliance tracking.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Section 47(xiii)/(xiv) condition-compliance check, given asset/shareholding data | PARTIALLY AUTOMATABLE | The proportionality/no-other-consideration tests are checkable given clean data; the "relating to the business" asset-scope question requires judgment. |
| Section 115TD accreted-income computation, given a fair-value asset/liability statement | AUTOMATABLE | Formula-driven once the valuation itself is supplied (the valuation exercise itself is not automatable). |
| Section 12AB registration-status monitoring | AUTOMATABLE, given portal-integration access | Cross-referenced to `../ITR-7.md`'s own flagged gap on tracking registration validity/expiry. |

## MyCA Applicability Connection

### Applicability level

**Event-driven, entity-transformation-level** — like `../Amalgamation-Demerger-Reorganisation.md`, this addresses the entity's own structural change rather than an ongoing periodic obligation, but for a different population (unincorporated-to-incorporated succession, and charitable-trust exit) than that procedure's company-to-company scope.

### Genuine gaps discovered

1. **No structure tracks the Section 47(xiii)/(xiv) minimum-shareholding-retention period post-conversion** — a multi-year condition whose breach can retroactively void the exemption, structurally similar to other multi-year tracking gaps already flagged in this project (e.g., the Section 44AD five-year presumptive-scheme lock-in).
2. **No structure proactively flags Section 115TD exposure BEFORE a charitable trust's conversion/merger/dissolution decision** — this is precisely the kind of forward-looking risk flag that would be most valuable delivered pre-transaction, not after.
3. **This procedure directly depends on `../ITR-7.md`'s own flagged gap** (no structure tracks Section 12AB registration validity/expiry) — a registration lapse is itself a potential Section 115TD trigger, tightening the case for closing that gap.

## Sources

`../../01_raw_sources/income_tax/business_conversion_succession_exit_tax/SOURCES.md` (17 sources: 4 official/T1–T2, 13 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Section 47(xiii)/(xiv) conditions and Section 115TD's triggering-event taxonomy are well-corroborated, including judicial-interpretation cross-checks. Both new-Act mappings rest on limited sourcing. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; current for AY 2026-27.
