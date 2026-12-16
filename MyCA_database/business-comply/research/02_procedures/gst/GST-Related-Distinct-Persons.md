# GST Inward/Outward Supplies with Related Persons & Distinct Persons

Built from `../../02_extracted_knowledge/gst/related_distinct_persons.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Read this before anything else in this file

**Related persons** (Section 15, an 8-category relationship list) and **distinct persons** (Section 25(4)/(5), a pure multi-registration concept) are different bases for the same Schedule I deeming trigger — a transaction can be one, the other, or both. **Deemed supply (Schedule I, taxable even without consideration) is not the same as "not a supply" (Schedule III, entirely outside GST)** — these are opposite outcomes, both covered here.

## Procedure Metadata

- **Procedure ID:** PROC-GST-051 (new)
- **Procedure name:** GST Inward/Outward Supplies with Related Persons & Distinct Persons
- **Compliance category:** GST
- **Authority:** CBIC / GST Portal.

## WHAT / WHY

The rules determining when a transaction between connected parties (by relationship or by common registration) is taxable despite no consideration changing hands, and when a transaction (notably employee services) is excluded from GST entirely. Exists to prevent related-party structuring from being used to move value outside the tax net, while explicitly carving out ordinary employment.

## WHEN (Trigger)

Any transaction between related persons, between distinct persons (same legal entity, multiple registrations), or involving business-asset disposal, principal-agent goods movement, or cross-border related-party service import.

## WHAT INFORMATION IS REQUIRED (transaction-level)

- Relationship between the parties (any of the 8 Section 15 categories, or common registration under Section 25).
- Whether consideration is present or absent.
- For asset transfers: whether ITC was originally availed.
- For employer-employee flows: direction (employee→employer is excluded; employer→employee is a deemed supply above ₹50,000/FY).
- For cross-border service flows: whether the counterparty is a related person/establishment.

## WHAT DOCUMENTS ARE REQUIRED

Tax invoice for the deemed supply (valued per Rule 28, `../GST-Valuation.md`); no document required for genuine Schedule III exclusions.

## HOW — Decision Logic

1. **Are the parties related (Section 15) or distinct (Section 25)?** If neither, ordinary supply rules apply (or no supply, if no transaction occurred).
2. **Is this a Schedule III exclusion** (e.g., employee services to employer)? If yes, **not a supply at all** — stop here.
3. **Does it fall within one of Schedule I's four entries** (asset disposal with prior ITC; related/distinct-person transfer; principal-agent goods movement; cross-border related-party service import)? If yes, it is a **deemed supply**, taxable even without consideration.
4. **Employer-to-employee specifically**: check the ₹50,000/FY gift-value proviso before concluding it's taxable.
5. **Value the deemed supply** per Rule 28 (`../GST-Valuation.md`), applying the full-ITC-recipient proviso where relevant.
6. **Common third-party input services**: route via mandatory ISD (`../GST-ISD-Compliance.md`), not cross-charge, since 1 April 2025.

## WHERE

Not portal-executed — a classification and valuation exercise reflected in invoicing and GSTR-1/GSTR-3B reporting.

## WHAT HAPPENS AFTER

A correctly-identified deemed supply is invoiced, valued, and reported like any other outward supply; the recipient (if a distinct person with its own registration) claims ITC accordingly.

## WHAT IF SOMETHING GOES WRONG

- **Missed deemed-supply classification** (e.g., an inter-branch transfer treated as a non-event): under-reported outward supply, a genuine audit/demand risk.
- **Employer-to-employee gifts exceeding ₹50,000/FY not taxed**: a compliance gap on the excess (or, per the open question, potentially the full value).
- **Continuing cross-charge for third-party common services post-1-April-2025**: no longer valid — must use ISD instead (`../GST-ISD-Compliance.md`).
- **Free-sample inter-unit transfer not identified as a distinct-person deemed supply**: a commonly-missed intermediate step before final third-party distribution.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Determining relatedness under the more fact-specific Section 15 categories (indirect control, sole-agent/distributor relationships).
- Tracking the ₹50,000/FY per-employee gift threshold across a financial year.
- Cross-border related-party service arrangements (RCM and valuation interaction).
- Distinguishing a genuine customer-facing free sample from an inter-unit transfer of the same goods.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Distinct-person identification (multi-registration check) | AUTOMATABLE | Deterministic given accurate registration data for the entity. |
| Related-person identification (clear categories: employer-employee, common directorship) | PARTIALLY AUTOMATABLE | Mechanical for clean cases; judgment-heavy for indirect-control/sole-agent categories. |
| Schedule I vs. Schedule III routing (given a classified relationship and transaction type) | AUTOMATABLE | Deterministic rule-matching once the relationship and transaction facts are known. |
| ₹50,000/FY employer-gift threshold tracking | AUTOMATABLE | A running per-employee-per-FY total, mechanically trackable. |
| Rule 28 valuation | AUTOMATABLE, given open-market-value or full-ITC-recipient data | Cross-referenced to `../GST-Valuation.md`'s own automation classification. |

## MyCA Applicability Connection

### Applicability level

**Transaction-level**, joining the established category from RCM/Place-of-Supply/Time-of-Supply/Valuation/Job-Work — but with a distinctive **relationship-graph** data requirement (who is related to whom, and how) layered on top of ordinary transaction facts, not previously required by any single-transaction-level procedure researched so far.

### Genuine gaps discovered

1. **No structure exists for modeling a business's relationship graph** (related persons, common directors/controllers, distinct-person registrations under the same PAN) — every transaction-level procedure so far has needed facts about a single counterparty; this procedure needs a **standing map of relationships** that then gets checked against each transaction, a structurally new data requirement.
2. **No BP question or structure tracks a running, per-employee, per-FY gift-value total** — a genuinely new "cumulative threshold" pattern distinct from any deadline or one-off threshold tracked elsewhere in this project.
3. **No BP question captures whether a business has employee-benefit programs that could cross the ₹50,000/FY threshold** — a business-model fact with direct compliance-burden implications.
4. **This procedure most clearly demonstrates the need for a relationship/ownership-graph data layer** as a prerequisite for reliably automating several other procedures already researched (ISD's common-services classification, Valuation's Rule 28, RCM's related-party import-of-services) — worth flagging as a shared foundational data requirement across multiple already-researched procedures, not just this one.

## Sources

`../../01_raw_sources/gst/related_distinct_persons/SOURCES.md` (27 sources: 6 official/T1–T2, 21 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items), notably the unresolved full-value-vs-excess-only question for the employer-gift threshold.

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; core Section 15/25/Schedule I/III framework unchanged in structure since 2017, no specific 2024-2026 amendment identified in this pass beyond the already-documented ISD mandate interaction.
