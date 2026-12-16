# MCA AOC-4 Filing (Financial Statements)

Built from `../../02_extracted_knowledge/mca/aoc4_financial_statements.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. First procedure in the `mca` domain.

## ⚠️ CCFS-2026 currency check required

The relief scheme documented below (CCFS-2026) was extended only through 31 August 2026 — before this research date (2026-09-11). Re-verify its live status before telling any user this relief applies.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-001 (converted from a NOT STARTED placeholder; **expanded 2026-09-11** to cover the AOC-4 form family and XBRL applicability, resolving this procedure's own former Open Question #4)
- **Procedure name:** AOC-4 Filing (Financial Statements) — incl. AOC-4 XBRL and AOC-4 CFS
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA) / Registrar of Companies (ROC).

## WHAT / WHY

The annual filing of a company's financial statements (balance sheet, P&L, cash-flow statement where applicable, auditor's report, board's report) with the ROC, under Section 137 of the Companies Act, 2013.

## WHEN (Trigger)

Annually, following the company's AGM — every company registered under the Companies Act must file, regardless of activity level (subject to dormant-company/strike-off exceptions not covered in this procedure).

## WHAT INFORMATION IS REQUIRED

Audited financial statements; CIN; CSR-2 linkage data (where Section 135 applies); POSH-compliance and maternity-benefit disclosure data (for the board's report).

## WHAT DOCUMENTS ARE REQUIRED

Balance sheet, P&L/income-and-expenditure account, cash flow statement (where applicable), auditor's report, board's report, AOC-1 (where the company has subsidiaries), CSR-2 (where applicable).

## HOW — Step-by-Step

1. Finalize and get the financial statements audited (statutory audit is mandatory for every company regardless of turnover).
2. Hold the AGM (within 6 months of financial year-end; 9 months for a first AGM — `Board-General-Meetings.md`) and have the financial statements adopted.
3. **Select the correct variant**: file **AOC-4 XBRL** if any Rule 3 trigger applies — listed company **or Indian subsidiary of one**, paid-up capital ≥ ₹5 crore, turnover ≥ ₹100 crore, or Ind AS preparer — **unless** the company is an NBFC, housing finance company, or in banking/insurance, which the Rule 3(1) proviso exempts. Otherwise file standard **AOC-4**. File **AOC-4 CFS** additionally where consolidated financial statements are required.
4. File on the MCA V3 portal within 30 days of the AGM, including any required CSR-2 linkage and board's-report disclosures.
5. If a filing is overdue, check whether CCFS-2026 (or its successor scheme, if any) is currently active before assuming standard late fees apply.

## WHERE

MCA V3 portal (mca.gov.in), under Company e-Filing.

## WHAT HAPPENS AFTER

The financial statements become part of the public MCA record, searchable against the company's CIN.

## WHAT IF SOMETHING GOES WRONG

- **Late filing**: additional fee, commonly cited as ₹100/day with no cap (carried forward from prior project context, not independently re-verified in this pass).
- **Prolonged non-filing (3 consecutive years, alongside MGT-7)**: triggers director disqualification under Section 164(2) for 5 years — cross-referenced in full to `Director-KMP-Appointment-Resignation-Changes.md`.
- **During an active amnesty window (e.g., CCFS-2026, if live)**: reduced additional fee (10% of the normal additional fee) plus conditional penalty immunity.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- CSR-2/Section 135 applicability determination.
- XBRL-filing threshold determination.
- Consolidated financial statements (AOC-1) for companies with subsidiaries.
- Statutory audit itself (a CA-only certification function, cross-referenced conceptually to the income-tax domain's own Tax-Audit professional-boundary pattern).

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Due-date tracking (30 days from AGM) | AUTOMATABLE | Given the AGM date. |
| Late-fee computation | AUTOMATABLE | Given filing-date data and the current fee-rule figures. |
| CCFS-2026 (or successor scheme) currency check | MUST COME FROM OFFICIAL RECORDS | Requires checking MCA's current circulars at the time of use, not a static rule. |
| CSR-2/Section 135 applicability | PROFESSIONAL JUDGMENT REQUIRED at the margins | Threshold-based but requires financial-data interpretation. |
| **XBRL variant selection (Rule 3 triggers)** | **AUTOMATABLE on the size limbs; NOT on the listed-parent limb** | Paid-up capital/turnover/Ind AS status are internal facts. **The listed-company-subsidiary limb requires the parent's listing status — external data the company's own financials do not contain.** |
| **Sector exemption check (NBFC/HFC/banking/insurance)** | AUTOMATABLE, given an industry classification | Overrides the size tests; must be evaluated before the thresholds, not after. |
| Financial-statement preparation and audit | CA-ONLY, NOT AUTOMATABLE | Statutory audit is a licensed-professional function. |

## MyCA Applicability Connection

### Applicability level

**Entity-level (every registered company), temporally anchored to the AGM date** — the filing deadline is not a fixed calendar date but derived from a company-specific event (the AGM), a materially different applicability shape from most fixed-calendar-deadline procedures in this project's GST/Income-Tax domains.

### Genuine gaps discovered

1. **No structure tracks a company's AGM date** as the anchor event for AOC-4's (and MGT-7's) 30/60-day countdown — a foundational data point this entire MCA domain depends on. **[Update 2026-09-11: `Board-General-Meetings.md` now establishes the AGM's own statutory deadline (6 months / 9 months for a first AGM), so the meetings calendar is the correct upstream source for this date.]**
2. **No mechanism exists to check the current live/lapsed status of time-limited relief schemes like CCFS-2026** — a genuinely important gap given how quickly such schemes can lapse (this one may have already lapsed as of the research date itself).
3. **No structure links Section 135 CSR-applicability status to the AOC-4/CSR-2 filing requirement.**
4. This is the **first MCA-domain procedure researched in this project** — establishes `02_procedures/mca/` as a new domain folder, mirroring the existing `gst`/`income_tax`/`tds_tcs` pattern.
5. **[NEW 2026-09-11] No structure captures a company's parent's listing status** — required for the XBRL listed-subsidiary trigger, and the first data point in this domain that lives entirely **outside the company itself**. An otherwise small unlisted private company that is a subsidiary of a listed parent is pulled into XBRL filing, and nothing in its own financials reveals that.
6. **[NEW 2026-09-11] No structure captures industry classification** at the granularity needed for the NBFC/HFC/banking/insurance XBRL exemption, which overrides the size tests.

## Sources

`../../01_raw_sources/mca/aoc4_financial_statements/SOURCES.md` (**22 sources after the 2026-09-11 XBRL expansion**: 9 official/T1–T2 including the official MCA XBRL FAQ page, 13 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (7 items) — two of the original five are now **RESOLVED** (XBRL thresholds; the AGM deadline), and two new ones were opened by the XBRL research (the AOC-4 NBFC variant's reconciliation with the NBFC exemption; the Section 129(3) consolidation trigger).

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date, and the date of the AOC-4-family/XBRL expansion — not a verification pass).
- **Source publication/update date:** V3 AOC-4 changes effective 14 July 2025; Companies (XBRL) Rules 2015 govern the XBRL limb; CCFS-2026 window cited as 15 April–31 August 2026 (status as of 2026-09-11 unverified).
