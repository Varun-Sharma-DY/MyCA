# Country-by-Country Reporting (CbCR) & Master File

Built from `../../02_extracted_knowledge/income_tax/cbcr_master_file.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-027 (**new**)
- **Procedure name:** Country-by-Country Reporting (CbCR) & Master File
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

Group-level (not transaction-level) transfer-pricing disclosure: Master File (organizational/business/financial structure of the international group) and CbCR (per-jurisdiction financial aggregates), sitting above the individual-transaction TP documentation already covered in `International-Tax-DTAA-Transfer-Pricing.md`.

## WHEN (Trigger)

Membership in an international group meeting the Master File and/or CbCR revenue/transaction thresholds.

## WHAT INFORMATION IS REQUIRED

Group organizational structure, intangibles, intercompany financing, per-jurisdiction financial/tax data.

## WHAT DOCUMENTS ARE REQUIRED

Form 3CEAA (Parts A/B); Form 3CEAD; related Forms 3CEAC/3CEAE.

## HOW — Step-by-Step

1. Determine international-group membership.
2. File Form 3CEAA Part A (every constituent entity, no threshold).
3. Check Master File threshold: **₹500 crore** consolidated group revenue + (**₹50 crore** aggregate international transactions OR **₹10 crore** intangible-property transactions) — if met, file Part B by **30 November** of the Assessment Year.
4. Separately check CbCR threshold: **₹5,500 crore** consolidated group revenue — if met, file the **Form 3CEAC intimation ~30 September** (2 months before the CbCR deadline), then **Form 3CEAD within 12 months** of the reporting accounting year's end.
5. File Form 3CEAE if applicable (role not independently confirmed).

## WHERE

Income Tax Department e-filing portal.

## WHAT HAPPENS AFTER

Filed reports become available to tax authorities (including via international exchange-of-information mechanisms) for risk assessment and TP scrutiny.

## WHAT IF SOMETHING GOES WRONG

Not independently researched — cross-reference `Penalties-Prosecution-Interest-Consequences.md` (`PROC-ITAX-020`).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Threshold testing for any group approaching either figure.
- Multi-entity Indian-group filing-designation decisions.
- Any CbCR filing, given its cross-jurisdictional complexity.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Threshold testing (Master File / CbCR) | AUTOMATABLE, given confirmed consolidated-group financials | Numerically checkable once the underlying financial data is available. |
| Form 3CEAA Part A baseline filing | AUTOMATABLE | Applies regardless of threshold — a simple applicability flag for any international-group constituent entity. |
| Group-financial-data aggregation itself | REQUIRES PROFESSIONAL JUDGMENT | Consolidation and cross-jurisdictional data-gathering is inherently an accounting exercise. |

## MyCA Applicability Connection

### Applicability level

**Large multinational-group-specific** — relevant only to sizeable groups (₹500 crore+ consolidated revenue for Master File; ₹5,500 crore+ for CbCR), not a typical SME concern, but material for MyCA users that are Indian subsidiaries/parents of larger multinational structures.

### Genuine gaps discovered

1. **This fills a gap this project's own prior batch explicitly flagged** (`PROC-ITAX-016`'s Open Question on CbCR).
2. **The two-threshold structure (Master File ₹500 crore vs. CbCR ₹5,500 crore) is a genuinely important, previously entirely-absent data point** — MyCA's applicability engine needs BOTH thresholds modeled as independent triggers, not a single "large company" flag.
3. **Form 3CEAA's baseline Part A obligation (no threshold) is an easy-to-miss universal disclosure requirement** for ANY international-group constituent entity, however small its own individual size — a "must file regardless" fact MyCA should surface proactively rather than only flagging large entities.
4. **Section 286's new-Act successor number remains unconfirmed**, adding to this project's now-long list of capital-gains/international-tax-adjacent renumbering gaps.
5. **⚠️ Resolved 2026-09-16**: Form 3CEAA's deadline (30 November) and Form 3CEAC's role/deadline (parent-entity intimation, ~30 September) are now concrete, checkable compliance-calendar dates MyCA can surface directly.

## Sources

`../../01_raw_sources/income_tax/cbcr_master_file/SOURCES.md` (0 official Tier 1-2 [2 official-adjacent sources cited, not fetched], 14 secondary T4-T5; 14 total).

## Verification Status

**PARTIALLY VERIFIED.** Both thresholds well-corroborated including a PIB press-release citation. **⚠️ Expanded 2026-09-16**: Form 3CEAA/3CEAC deadlines resolved. Section 286's new-Act number and Form 3CEAE's role remain unconfirmed. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** General current-law framework.
