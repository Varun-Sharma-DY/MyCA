# MCA MGT-7 / MGT-7A Filing (Annual Return)

Built from `../../02_extracted_knowledge/mca/mgt7_annual_return.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Small company threshold revised 1 December 2025

Use paid-up capital ≤₹10 crore AND turnover ≤₹100 crore for MGT-7A eligibility — NOT the older ₹4cr/₹40cr figures still found in older material (including this project's own `00_master/ENTITY_TYPES.md`, which predates the revision).

## Procedure Metadata

- **Procedure ID:** PROC-MCA-002 (converts existing NOT STARTED placeholder)
- **Procedure name:** MGT-7 / MGT-7A Filing (Annual Return)
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA) / Registrar of Companies (ROC).

## WHAT / WHY

The annual filing of a company's return (shareholding pattern, indebtedness, meetings held, and other governance data) with the ROC under Section 92 of the Companies Act, 2013 — MGT-7A for OPCs and small companies (per the revised Section 2(85) thresholds), MGT-7 for all other companies.

## WHEN (Trigger)

Annually, within 60 days of the AGM.

## WHAT INFORMATION IS REQUIRED

Small-company-status determination (paid-up capital, turnover, and exclusion checks for public/holding/subsidiary/Section 8 status); shareholding pattern; indebtedness; board/general meetings held during the year; registered-office GPS coordinates and photograph.

## WHAT DOCUMENTS ARE REQUIRED

MGT-7 or MGT-7A (as applicable); supporting shareholding and meeting records.

## HOW — Step-by-Step

1. Determine whether the company qualifies as a small company (≤₹10cr paid-up capital AND ≤₹100cr turnover, and not a public/holding/subsidiary/Section 8/special-Act company) or is an OPC — if so, file MGT-7A; otherwise file MGT-7.
2. Compile shareholding, indebtedness, and meeting data for the year.
3. File on the MCA V3 portal within 60 days of the AGM, including GPS coordinates and a photograph of the registered office.
4. If overdue, check whether CCFS-2026 (or a successor scheme) is currently active before assuming standard late fees apply.

## WHERE

MCA V3 portal (mca.gov.in), under Company e-Filing.

## WHAT HAPPENS AFTER

The annual return becomes part of the public MCA record.

## WHAT IF SOMETHING GOES WRONG

- **Late filing**: per-day additional fee (commonly cited ₹100/day, no cap, not independently re-verified) plus a Section 92(5) penalty on the company and every officer in default.
- **Prolonged non-filing (3 consecutive years, alongside AOC-4)**: Section 164(2) director disqualification — cross-referenced to `Director-KMP-Appointment-Resignation-Changes.md`.
- **During an active amnesty window (e.g., CCFS-2026, if live)**: reduced fee plus conditional immunity.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Small-company-status determination at the margins.
- Complex shareholding-pattern or indebtedness disclosures.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Small-company-status determination | AUTOMATABLE, given accurate capital/turnover/entity-relationship data | Deterministic threshold test once the underlying figures and exclusion checks are known. |
| Due-date tracking (60 days from AGM) | AUTOMATABLE | Given the AGM date, shared with `AOC-4-Financial-Statements.md`. |
| Shareholding-pattern/indebtedness compilation | AUTOMATABLE, given complete share-register/loan data | Mechanical compilation. |
| CCFS-2026 (or successor scheme) currency check | MUST COME FROM OFFICIAL RECORDS | Same gap as `AOC-4-Financial-Statements.md`. |

## MyCA Applicability Connection

### Applicability level

**Entity-level, with a genuinely dynamic small-company-status test** — unlike a fixed entity-type classification, small-company status must be re-evaluated each year against current paid-up capital and the preceding year's turnover, and the threshold itself was just materially revised — a data point requiring periodic re-verification, not a one-time classification.

### Genuine gaps discovered

1. **No structure tracks the current (post-1-December-2025) small-company thresholds** — this project's own `ENTITY_TYPES.md` reference material predates the revision and should be flagged for update.
2. **Shared AGM-date-anchoring gap** with `AOC-4-Financial-Statements.md` — both forms' deadlines derive from the same event.
3. **No structure tracks the exclusion checks** (public/holding/subsidiary/Section 8/special-Act status) needed to correctly apply small-company status even when capital/turnover alone would qualify.

## Sources

`../../01_raw_sources/mca/mgt7_annual_return/SOURCES.md` (17 sources: 6 official/T1–T2, 11 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (5 items).

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** Small-company threshold revision effective 1 December 2025; CCFS-2026 window cited as 15 April–31 August 2026 (status as of 2026-09-11 unverified).
