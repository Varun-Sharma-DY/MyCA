# Section 9 Deemed Income & Non-Resident Taxability — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/section9_deemed_income_nr_taxability/SOURCES.md`. **New procedure, `PROC-ITAX-024`** — deepens the gap `international_tax_dtaa_transfer_pricing.md` (`PROC-ITAX-016`) explicitly flagged. ⚠️ Read `international_tax_dtaa_transfer_pricing.md` and `tds_non_resident_195.md` first.

## Legal Basis

Income-tax Act, 1961, Section 9 (income deemed to accrue or arise in India), sub-sections (2) through (8). **Income-tax Act, 2025 — a notable, plausible finding: Section 9's number may have been RETAINED**, corroborated by two independent secondary sources both discussing "Section 9" specifically in the context of the new Act. **Not conclusively confirmed against a primary bare-Act text** — flagged as an unusually favorable (but still unverified) finding, given this project's repeated experience of near-total renumbering elsewhere.

## Applicability

Any non-resident (individual, company, or other entity) with income of a type Section 9 deems to accrue or arise in India — the foundational nexus rule determining WHETHER India has taxing rights over a non-resident's income in the first place, independent of DTAA relief (which operates only after Indian taxability is established under domestic law).

## The Deeming Categories

| Category | Test | Key feature |
|---|---|---|
| **Business connection / Significant Economic Presence (SEP)** | Business connection in India, OR SEP (merged into the same definition under the new Act) | SEP is presence-independent: **transactions exceeding ₹2 crore** OR **systematic/continuous interaction with 300,000+ Indian users** creates a taxable presence regardless of physical presence. |
| **Property/asset situated in India** | Income from any property, asset, or source of income situated in India | — |
| **Capital gains on Indian assets** | Transfer of a capital asset situated in India | — |
| **Salary for services rendered in India** | Services rendered in India | — |
| **Dividend from Indian companies** | Paid by an Indian company | — |
| **Interest, royalty, fees for technical services (FTS)** | Paid by specified Indian payers | **Deemed to accrue in India regardless of the non-resident's physical presence or business connection** — a source-based rule, structurally different from the presence-based business-connection/SEP test. |

## Business-Connection Income Without SEP — The Attribution Principle

For an ordinary business connection (not rising to SEP), **only the portion of income reasonably attributable to operations carried out in India** is deemed to accrue/arise in India — income not attributable to Indian operations is NOT taxable in India. This is the general default rule; SEP is the exception that taxes the FULL transaction value regardless of attribution, once its threshold is crossed.

## ⚠️ New-Act Reorganization (2025 Act)

The 2025 Act is reported to: (a) reorganize the old sub-(2)-to-(8) heads into separate, more clearly delineated sub-sections; (b) **merge SEP into the main business-connection definition** (previously a separate limb under old Section 9(1)(i) with its own Explanation 2A); (c) **expressly cover data-driven income** (a new, explicit category likely reflecting the digital-economy focus already seen in this project's Equalisation Levy findings, researched in this same batch); (d) use clearer language ("transfer or grant" of rights; "export out of India"). The exact new sub-section-by-sub-section structure was not found.

## Trigger

Any payment or income event connecting a non-resident to India in one of the ways above.

## Frequency

Per transaction/income event; assessed annually via the non-resident's ITR (if a filing obligation arises) or via TDS-at-source (Section 195, `PROC-TDS-006`) as the primary collection mechanism.

## Deadline

Not independently researched as a standalone deadline — Section 9 is a charging/deeming provision, not itself a filing obligation; downstream filing deadlines follow the general ITR/TDS frameworks.

## Prerequisites

Establishing the non-resident's income falls within one of Section 9's deeming categories — the threshold determination for whether India has any taxing right at all.

## Required Information

Nature of the income (business/property/capital gains/salary/dividend/interest/royalty/FTS), the Indian nexus (business connection/SEP/asset situs/payer residence), and transaction/user-engagement volume (for SEP determination).

## Required Documents

Not independently researched as a standalone checklist — this procedure documents a charging/deeming rule, not a filing procedure in itself.

## Calculations

For ordinary business connection: attributable-income computation (portion reasonably attributable to Indian operations) — mechanics not independently detailed in this pass. For SEP: the full transaction value once the ₹2 crore or 300,000-user threshold is crossed (not an attributable-portion computation) — a materially different, more taxpayer-adverse result.

## Step-by-Step Procedure

1. Determine whether the non-resident's income falls within one of Section 9's deeming categories.
2. For business-type income, determine whether an SEP threshold is crossed (₹2 crore aggregate transactions, or 300,000+ user interaction) — if so, the FULL transaction value is deemed to accrue in India.
3. If no SEP but an ordinary business connection exists, compute the ATTRIBUTABLE portion of income to Indian operations only.
4. For interest/royalty/FTS/dividend, apply the source-based deeming rule regardless of physical presence.
5. Cross-reference DTAA relief (`International-Tax-DTAA-Transfer-Pricing.md`) — Section 9 establishes DOMESTIC taxability; a DTAA may still reduce or eliminate the resulting Indian tax if a treaty applies and its conditions are met.
6. Cross-reference Section 195 withholding (`PROC-TDS-006`) as the primary collection mechanism for most Section 9-deemed income.

## Exceptions

Not independently researched beyond the attribution-vs-SEP distinction above.

## Corrections

Not independently researched.

## Consequences

Not independently researched — cross-reference `Penalties-Prosecution-Interest-Consequences.md` (`PROC-ITAX-020`).

## Reconciliation

Not applicable.

## Professional Escalation

Per `CLAUDE.md` §13, explicitly naming "complicated international taxation":
- Any SEP threshold determination — the ₹2 crore/300,000-user tests require careful transaction/user-data analysis.
- Any business-connection attribution computation.
- Any interaction between an SEP-triggered domestic liability and DTAA treaty protection — flagged as an unresolved, materially important open question in this pass.
- Royalty/FTS characterization disputes, especially in software/digital-service contexts.

## Sources

`../../01_raw_sources/income_tax/section9_deemed_income_nr_taxability/SOURCES.md` (0 official Tier 1-2, 9 secondary T4-T5; 9 total).

## Verification Status

**PARTIALLY VERIFIED.** The deeming-category taxonomy, the SEP thresholds, and the attribution-vs-SEP distinction are corroborated across multiple sources (SUPPORTED). The "Section 9 number retained in the new Act" finding is plausible but not conclusively confirmed. The SEP-vs-DTAA interaction is a significant, unresolved open question. No conflict logged.

## Open Questions

1. Whether the Income-tax Act 2025 genuinely retains "Section 9" as the section number, or whether this is a coincidental naming convention across two secondary sources — not conclusively confirmed.
2. The exact new sub-section-by-sub-section structure/numbering within Section 9 itself.
3. **Whether a DTAA can override an SEP-triggered domestic tax liability** — a materially important, unresolved practical question.
4. The exact attribution-computation methodology for ordinary business-connection income.
5. Detailed royalty/FTS definitions, especially for software/digital-service payments.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Discussed in the context of the Income-tax Act 2025's 1 April 2026 effective date.
