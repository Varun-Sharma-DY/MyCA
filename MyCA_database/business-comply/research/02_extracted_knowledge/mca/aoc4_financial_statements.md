# MCA AOC-4 Filing (Financial Statements) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/mca/aoc4_financial_statements/SOURCES.md`. First procedure researched in the `mca` domain. Cross-referenced against `00_master/ENTITY_TYPES.md` §5–7 as prior context.

## ⚠️ CCFS-2026 Timing Flag — Check Currency Before Relying On This

The Companies Compliance Facilitation Scheme, 2026 (CCFS-2026, described below) was extended to run through **31 August 2026**. **Today's research date is 2026-09-11 — after that end date.** Unless the scheme has been further extended (not verified in this pass), it has likely already lapsed. This entire section should be treated as describing a scheme that **was** current and **may no longer be active** — MyCA must re-check MCA's current circulars before telling a user this relief is available.

## Legal Basis

**Companies Act, 2013 — Section 137** (copy of financial statements to be filed with the Registrar). Filed on the **MCA V3 portal**.

## What AOC-4 Is (Current)

The statutory form through which every company files its **financial statements** — balance sheet, profit & loss/income-and-expenditure account, cash flow statement (where applicable), auditor's report, and board's report — with the Registrar of Companies (ROC).

## Applicability (Current)

Every company registered under the Companies Act, 2013 — private, public, OPC, Section 8 — must file AOC-4 (or its XBRL variant, where applicable) annually. This is distinct from the income-tax return (ITR-6, `../../income_tax/itr_6.md`) — two separate filings to two separate authorities, a distinction already established in that file.

## Due Date (Current)

**Within 30 days of the AGM.** For a standard 31-March-year-end company, this is illustratively cited as 30 October for FY 2025-26 filings (assuming the AGM itself is held on schedule) — the AGM's own statutory deadline (historically within 6 months of financial-year-end, `REQUIRES VERIFICATION` for the precise current figure, not independently re-derived in this pass since it belongs conceptually to a separate AGM-governance procedure) determines the actual date.

## MCA V3 Changes Effective 14 July 2025 (Current)

- **Mandatory CSR-2-linked filing** — AOC-4 now requires linkage to the CSR-2 form for companies within Section 135's CSR-applicability scope (underlying Section 135 thresholds not independently, deeply researched in this pass).
- **New Board's Report disclosures**: POSH (Prevention of Sexual Harassment) compliance status and maternity-benefit disclosures.
- **Signed-PDF requirement for XBRL filers** — a procedural tightening for companies filing the XBRL variant.

## The AOC-4 Form Family and XBRL Applicability (Added 2026-09-11 — Resolves Former Open Question #4)

### Which variant to file

| Variant | When it applies |
|---|---|
| **AOC-4** (standard) | Default, where no XBRL trigger applies |
| **AOC-4 XBRL** | Where **any one** of the Rule 3 triggers below is met |
| **AOC-4 CFS** | Where the company must prepare **consolidated** financial statements (it has subsidiaries) — the precise Section 129(3) trigger was not researched |
| **AOC-4 NBFC** | Referenced for Ind-AS-reporting NBFCs — **not independently confirmed**, see the tension noted below |

### XBRL triggers — Rule 3, Companies (Filing of Documents and Forms in XBRL) Rules, 2015

AOC-4 XBRL is mandatory where **any one** of the following is true (these are **alternative, not cumulative** tests):

1. The company is **listed** on an Indian stock exchange — **and this extends to its Indian subsidiaries**, which are caught even though they are not themselves listed;
2. **Paid-up capital ≥ ₹5 crore**;
3. **Turnover ≥ ₹100 crore**;
4. The company prepares financial statements under **Ind AS** (Companies (Indian Accounting Standards) Rules, 2015).

### Sector exemption — the Rule 3(1) proviso

**NBFCs, housing finance companies, and companies in the banking and insurance sectors are exempt** from XBRL filing — a sector carve-out that **overrides the size tests**. A ₹500-crore-turnover NBFC does not file AOC-4 XBRL on the strength of limb 3.

**An unresolved tension**: the proviso exempts NBFCs from XBRL, yet an "AOC-4 NBFC" variant is separately referenced. These may address different populations (Ind AS vs. non-Ind-AS NBFCs), but this was not established — `REQUIRES VERIFICATION`.

### Why this matters beyond form selection

The **listed-company-subsidiary limb is the practical trap**: an otherwise small, unlisted private company that happens to be a subsidiary of a listed parent is pulled into XBRL filing. MyCA cannot determine XBRL applicability from the company's own size alone — it needs the **parent's listing status**, a data point outside the company's own financials.

## Companies Compliance Facilitation Scheme, 2026 (CCFS-2026) — Time-Sensitive, See Warning Above

- **Legal basis**: MCA General Circular No. 01/2026 (24 February 2026); extension via General Circular No. 03/2026 (8 July 2026).
- **Relief**: companies with pending AOC-4/MGT-7/MGT-7A/ADT-1 filings pay only the **normal fee plus 10% of the additional (late) fee** — a 90% waiver of the additional fee.
- **Immunity**: conditional immunity from penalty/adjudication proceedings, if the filing is made before an adjudicating officer's notice, or within 30 days of such a notice.
- **Window**: originally 15 April–15 July 2026, extended to **31 August 2026**.

## Standard Late-Fee Structure (Outside Any Amnesty Window — Carried Forward, Not Independently Re-Verified)

`00_master/ENTITY_TYPES.md` §5 cites a **₹100/day late fee with no cap** for AOC-4 (and MGT-7) — carried forward as prior context, **not independently re-confirmed against a primary MCA fee-rules source in this pass**, flagged `REQUIRES VERIFICATION`.

## Consequences of Prolonged Non-Filing (Carried Forward, Cross-Referenced)

`00_master/ENTITY_TYPES.md` §5 notes that **3 consecutive years of non-filing** (of both AOC-4 and MGT-7) triggers **director disqualification under Section 164(2)** for 5 years — carried forward as prior context, cross-referenced in full to `../Director-KMP-Appointment-Resignation-Changes.md` (researched in this same task) for the director-consequence mechanics, not re-derived here.

## Dependencies on Other Procedures

- **ITR-6** (`../../income_tax/itr_6.md`) — a separate, parallel filing obligation to a different authority; figures should be reconcilable in principle, though no structure currently cross-checks them (a gap already flagged in that file).
- **Tax Audit** (`../../income_tax/tax_audit.md`) — the audited financial statements AOC-4 transmits are the same statements underlying the income-tax audit process, where applicable.
- **MGT-7/MGT-7A** (`../MGT-7-MGT-7A-Annual-Return.md`, researched in this same task) — filed alongside AOC-4 as the other core annual ROC filing; both covered by the same CCFS-2026 relief.
- **Director/KMP Changes** (`../Director-KMP-Appointment-Resignation-Changes.md`, researched in this same task) — the Section 164(2) disqualification consequence of prolonged AOC-4/MGT-7 non-filing.

## Professional Escalation

Per `CLAUDE.md` §13:
- Determining CSR-2/Section 135 applicability.
- XBRL-filing threshold determination.
- Any CCFS-2026 immunity-eligibility assessment once/if the scheme's current status is reconfirmed.
- Complex consolidated-financial-statement (AOC-1) scenarios for companies with subsidiaries.

## Sources

See `../../01_raw_sources/mca/aoc4_financial_statements/SOURCES.md` (16 sources: 5 official/T1–T2, 11 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The 30-day-from-AGM due date and the V3/14-July-2025 changes are well-corroborated. CCFS-2026's existence and mechanics are corroborated across multiple sources including MCA-circular citations, but **its current live/lapsed status as of the research date (2026-09-11) is unverified** — flagged prominently. No conflict logged.

## Open Questions

1. **Whether CCFS-2026 remains active past its cited 31 August 2026 end date** — the single highest-priority, time-sensitive item in this file.
2. The exact standard (non-amnesty) late-fee figure — carried forward from `ENTITY_TYPES.md`, not independently re-verified.
3. Section 135 CSR-applicability thresholds underlying the new CSR-2-linked filing requirement.
4. ~~XBRL-filing applicability thresholds.~~ **RESOLVED 2026-09-11** — Rule 3, Companies (XBRL) Rules 2015: four alternative triggers (listed + Indian subsidiaries; paid-up capital ≥ ₹5 crore; turnover ≥ ₹100 crore; Ind AS preparers), with a proviso exempting NBFCs, housing finance companies, and banking/insurance companies. See the form-family section above.
5. ~~The AGM's own statutory deadline (feeding into AOC-4's 30-day countdown).~~ **RESOLVED 2026-09-11** by `../board_general_meetings.md` (researched in the same batch): **first AGM within 9 months** of the first financial year-end; **subsequent AGMs within 6 months** of financial year-end; **OPCs exempt from holding an AGM**.
6. **[NEW 2026-09-11]** The **AOC-4 NBFC** variant — existence, exact name, and how it reconciles with the Rule 3(1) proviso exempting NBFCs from XBRL.
7. **[NEW 2026-09-11]** The precise **Section 129(3) trigger for consolidated financial statements** (and thus AOC-4 CFS), and whether AOC-4 CFS carries its own due date or shares the parent form's.
