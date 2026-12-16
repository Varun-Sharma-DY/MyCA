# MCA Board Meetings, General Meetings, Notices, Quorum & Minutes

Built from `../../02_extracted_knowledge/mca/board_general_meetings.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Secretarial Standards SS-1/SS-2 not researched

SS-1 and SS-2 (ICSI, given statutory force by Section 118(10)) impose mandatory procedural requirements beyond the bare Act and were not covered in this pass. Meeting compliance built only on what follows is incomplete in practice.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-015 (new)
- **Procedure name:** Board Meetings, General Meetings, Notices, Quorum & Minutes
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA) — governance obligations, largely non-filing.

## WHAT / WHY

The statutory governance calendar: holding board meetings at the required frequency, holding the AGM within the statutory window, giving proper notice, meeting quorum requirements, and recording minutes — the substrate on which most other MCA filings in this domain depend, since resolutions passed here are what get filed.

## WHEN (Trigger)

Recurring/calendar-driven: 4 board meetings per year (2 for OPC/small/dormant companies); one AGM per year within 6 months of financial year-end (9 months for the first AGM; OPCs exempt). Also event-driven where an EGM is convened for a specific resolution.

## WHAT INFORMATION IS REQUIRED

Company type (OPC/small/dormant vs. general — determines board-meeting frequency); financial year-end date; date of last board meeting (for the 120-day/90-day gap test); membership count (for public-company general-meeting quorum); director count (for board quorum).

## WHAT DOCUMENTS ARE REQUIRED

Notices (7 days for board, 21 clear days for general meetings); agenda; attendance records; minutes books; resolutions (for onward MGT-14 filing where applicable).

## HOW — Step-by-Step

1. Determine the applicable board-meeting frequency: 4/year with a 120-day maximum gap, or — for an OPC/small/dormant company — 1 per calendar half-year with a minimum 90-day gap (not available to a single-director OPC).
2. Issue notice: 7 days to every director (board); 21 clear days (general meeting).
3. Verify quorum: board — one-third of total strength or 2 directors, whichever is higher; general meeting — 2 members (private) or the membership-scaled number (public).
4. Hold the AGM within 6 months of financial year-end (9 months for the first AGM); OPCs are exempt.
5. Enter minutes in the minutes book **within 30 days** of each meeting.
6. File any resolutions requiring MGT-14 (Section 117(3)/179(3) — the exact list is unresolved).
7. Take DIR-8/MBP-1 director disclosures on record at the **first board meeting of each financial year** (`Director-KMP-Appointment-Resignation-Changes.md`).

## WHERE

Internal — meetings are held and minuted at the company level. Only resulting resolutions (MGT-14) reach the MCA V3 portal.

## WHAT HAPPENS AFTER

The AGM date sets the AOC-4 (30-day) and MGT-7/MGT-7A (60-day) filing deadlines; minutes become part of the company's permanent statutory records.

## WHAT IF SOMETHING GOES WRONG

- **Missed board-meeting frequency / exceeded 120-day gap**: a governance default; specific current penalty figures were not confirmed in this pass.
- **AGM not held within the statutory window**: cascades directly into late AOC-4 and MGT-7 filings, since both deadlines run from the AGM date.
- **Minutes not entered within 30 days**: a Section 118 default.
- **Quorum not met**: the meeting and any resolutions passed at it are open to challenge.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- SS-1/SS-2 compliance.
- Determining which resolutions require MGT-14 filing.
- EGM requisitions and contested meetings.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Board-meeting gap tracking (120-day / 90-day) | AUTOMATABLE | Given meeting dates and the company's OPC/small/dormant status. |
| AGM-window tracking (6/9 months) | AUTOMATABLE | Given the financial year-end and incorporation date. |
| Notice-period computation | AUTOMATABLE | 7-day / 21-clear-day arithmetic. |
| Board quorum check | AUTOMATABLE | Given total board strength. |
| Public-company general-meeting quorum | REQUIRES VERIFICATION before automating | Membership bands not confirmed. |
| Minutes-entry deadline (30 days) | AUTOMATABLE | Given the meeting date. |
| SS-1/SS-2 procedural compliance | PROFESSIONAL JUDGMENT REQUIRED | Unresearched; mandatory in practice. |

## MyCA Applicability Connection

### Applicability level

**Entity-level and recurring, with an entity-size-differentiated frequency** — and uniquely in this domain, **a non-filing obligation that nonetheless gates several filing obligations**. The AGM date in particular is a single company-specific fact from which two major annual filing deadlines derive.

### Genuine gaps discovered

1. **This procedure supplies the AGM date that `AOC-4-Financial-Statements.md` and `MGT-7-MGT-7A-Annual-Return.md` both flagged as an untracked foundational gap** — resolving, at the research level, the shared "no structure tracks AGM dates" finding from the first MCA batch. MyCA should treat the meetings calendar as the upstream source for those deadlines rather than asking for AGM dates independently.
2. **No structure tracks a meetings calendar** (board-meeting dates, gaps, AGM date) as first-class data.
3. **No structure models compliance obligations that produce no filing** — every other procedure in this project is discharged by submitting something; this one is discharged by holding and recording events, requiring a different completion-evidence model.
4. **No structure links resolutions to their MGT-14 filing requirement**, and the governing list is itself unresolved.

## Sources

`../../01_raw_sources/mca/board_general_meetings/SOURCES.md` (12 sources: 6 official/T1–T2, 6 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (7 items), notably SS-1/SS-2.

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** General current-law context; no specific recent amendment identified for these provisions in this pass.

## Expansion 2026-09-20 — AGM and Board Resolution compliance (two requested topics; one procedure, ID preserved); RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Mapping:** "AGM Compliance" and "Board Meeting / Board Resolution Compliance" were both requested; both are covered by this existing procedure (`PROC-MCA-015`), so it is **expanded, not duplicated**. Sources this pass (CAIRR reproductions, opened): s.96, s.99, s.101, s.117, s.179, Rule 24 M&A Rules; ICSI SS-1/SS-2 revised (effective 1 Apr 2024) and MCA General Circular 03/2025 via search extracts (not opened); PRS bill track (opened).

### AGM findings
- **s.96:** every company other than an OPC holds an AGM each year; gap between AGMs ≤15 months; first AGM within 9 months of close of the first financial year; later AGMs within 6 months of FY end; Registrar may extend the time for AGMs other than the first by up to 3 months for special reasons; meeting between 9 a.m. and 6 p.m. on a day that is not a National Holiday, at the registered office or specified place. Closes open question 7 (ROC extension).
- **s.99:** default → fine up to ₹1 lakh on company and each officer in default, plus up to ₹5,000/day continuing; s.97: Tribunal may direct an AGM on a member's application.
- **s.101 notice:** 21 clear days in writing or electronic mode; shorter notice for an AGM needs consent of ≥95% of members entitled to vote (other general meetings: majority in number and 95% of paid-up capital / voting power); notice to members, legal representatives, auditors and directors; accidental omission does not invalidate. One reproduction claims a 14-day rule for section 8 companies — **unverified, not used**.
- **SS-2 (revised, eff. 1 Apr 2024):** 21 clear days excluding the day of sending and of meeting; +2 days if by post/courier; shorter notice with 95% consent (search extracts).
- **Virtual AGM:** MCA General Circular 03/2025 (22 Sep 2025) allows AGMs/EGMs through VC/OAVM until further orders, without extending statutory deadlines (search extract; circular not opened). Status as of Sept 2026 to be re-checked.
- **Pending:** Corporate Laws (Amendment) Bill 2026 (JPC report tabled 3 Aug 2026, not law) would allow AGMs physically or by VC, with a physical AGM at least once every three years (PRS).
- AGM date drives AOC-4 (30 days) and MGT-7/7A (60 days) deadlines — existing coverage.

### Board meeting / resolution findings
- **s.179(3):** powers exercisable only by resolution at a Board meeting: calls on shares, buy-back (s.68), issue of securities, borrowing/lending/investment (clauses (d)–(f)), approve and present the Board's report, diversify business, approve amalgamation/merger/reconstruction, take over a company/acquire a controlling or substantial stake (CAIRR; clause text (d)–(f) incomplete in the page). **Rule 8, Meetings of Board Rules 2014** adds (as reported): political contributions; appointing/removing KMP; appointing internal and secretarial auditors — list not exhaustive in the opened source.
- **Exemption noted:** section 8 companies may decide (d)–(f) matters by circulation (GSR 466(E), 2015) provided no default in filing financial statements/annual returns; specified IFSC companies similar.
- **s.117 / Rule 24 / MGT-14:** file within 30 days of passing with explanatory statement; covers special resolutions; resolutions agreed by all members that would otherwise need special majority; auditor appointment/variation resolutions; class resolutions; resolutions relating to s.180 powers; voluntary winding-up; and Board resolutions under s.179(3) (as reported, with exemptions for banking/financial entities). Penalty as reported: company ₹10,000 + ₹100/day up to ₹2,00,000; officer ₹10,000 + ₹100/day up to ₹50,000 ("enhanced penalties under certain amendments" — unclear). MGT-14 form revised by MCA notification 21 Jan 2023 (CAIRR).
- **SS-1 (revised, eff. 1 Apr 2024):** notice and agenda with papers ≥7 days before the meeting; draft minutes to directors within 15 days; minutes entered within 30 days (search extracts).
- **Unresolved:** exact private-company exemptions from MGT-14 for Board resolutions ("private companies meeting compliance requirements have reduced obligations" is the only statement found) — `REQUIRES VERIFICATION`.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** company type (OPC/private/public/section 8/small/dormant); incorporation date; FY end; last AGM date; number of directors; meeting dates; resolutions passed (type: ordinary/special/board; subject matter, e.g., borrowing, buy-back, issue); default status on filings (for section 8 circulation relief); AGM mode (physical/VC); notice date and mode; auditor name.
**CONDITIONS:** IF company is not an OPC → AGM each year, ≤15 months apart, within 6 months of FY end (9 months for the first; ROC extension ≤3 months except the first). IF AGM held → notice ≥21 clear days (or 95% consent). IF special resolution / listed s.117(3) resolution passed → MGT-14 within 30 days. IF Board resolution under s.179(3) → passed at a meeting (not by circulation), MGT-14 per s.117(3) as applicable. IF section 8 company AND no filing default → circulation permitted for (d)–(f). IF minutes → entered within 30 days (SS-1). IF pending Bill enacted → AGM flexibility changes (not current).
**OUTPUTS:** AGM date/deadline; notice deadline; MGT-14 requirement and 30-day deadline; penalty exposure; documents (notice, minutes, attendance, resolutions); escalation for EGM requisitions, contested meetings, exemption interpretation.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Meetings calendar (board and AGM dates) | Deadline derivation | MCA-015, MCA-001, MCA-002 | Yes | No | **Yes** | Yes (event log) |
| Resolution register with type and subject | MGT-14 decision | MCA-015 | Yes | No | **Yes** | Event log |
| Company sub-type (OPC/small/dormant/section 8) | Meeting frequency, exemptions | MCA-015 | Yes | **Yes** (small-company limits) | No | Already collected |
| Filing-default status (financial statements/annual return) | Conditional relief (section 8/private) | MCA-015 | Yes | No | No | Derived |
| AGM mode and location | s.96(2) | MCA-015 | Yes | No | No | Later |
