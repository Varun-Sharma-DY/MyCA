# MCA Board Meetings, General Meetings, Notices, Quorum & Minutes — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/mca/board_general_meetings/SOURCES.md`.

## ⚠️ A Governance Obligation Discharged by Doing and Recording, Not by Filing

This is the first `mca`-domain procedure in this project with **no routine ROC form of its own**. Compliance consists of *holding* meetings at the statutory frequency, with proper notice and quorum, and *recording* minutes — not of submitting anything. Two linkages carry it into the filing world: certain **resolutions** passed at these meetings are filed via **MGT-14**, and the **AGM date is the anchor** from which AOC-4's 30-day and MGT-7's 60-day deadlines run (`../aoc4_financial_statements.md`, `../mgt7_annual_return.md`).

## Legal Basis

**Companies Act, 2013 — Section 173** (board meetings), **Section 173(5)** (OPC/small/dormant relaxation), **Section 174** (board quorum), **Section 96** (AGM), **Section 101** (notice), **Section 103** (general-meeting quorum), **Section 118** (minutes).

## Board Meetings — Frequency and the Entity-Size Relaxation (Current)

| Company type | Requirement |
|---|---|
| **General (private, public, etc.)** | **4 board meetings per year**, maximum **120-day gap** between consecutive meetings |
| **OPC / small company / dormant company** (Section 173(5)) | **1 board meeting in each half of a calendar year**, with a gap of **not less than 90 days** between the two |
| **OPC with only one director** | The Section 173(5) relaxation **does not apply** — a single-director OPC is outside this framework entirely |

**This is a materially lighter regime for small entities** (2 meetings vs. 4), and — combined with the fee concessions found in `../charges_creation_satisfaction_chg.md` — is a second concrete reason small-company status (per the revised Section 2(85) thresholds in `../mgt7_annual_return.md`) matters operationally beyond annual-return form selection.

**Notice for a board meeting**: at least **7 days' written notice** to every director (Section 173(3)).

## General Meetings — AGM Timing (Current)

| Scenario | Deadline |
|---|---|
| **First AGM** | Within **9 months** of the first financial year-end |
| **Subsequent AGMs** | Within **6 months** of financial year-end |
| **OPC** | **Exempt from holding an AGM altogether** |

**Notice for a general meeting**: **21 clear days** (Section 101).

**This resolves an open question flagged in `../aoc4_financial_statements.md`** (its Open Question #5: "The AGM's own statutory deadline, feeding into AOC-4's 30-day countdown, not independently re-derived") — the 6-month (subsequent) / 9-month (first) rule is now established.

## Quorum (Current)

| Meeting type | Quorum |
|---|---|
| **Board** (Section 174) | **One-third of total strength, or 2 directors, whichever is higher** |
| **General meeting — private company** (Section 103) | **2 members personally present** |
| **General meeting — public company** (Section 103) | A **membership-scaled** quorum (commonly cited as 5/15/30 members by membership band) — **bands not independently re-confirmed**, `REQUIRES VERIFICATION` |

## Minutes — Section 118 (Current)

Minutes of **every** meeting must be **entered in the minutes book within 30 days** of the meeting.

## ⚠️ Secretarial Standards SS-1 and SS-2 Were NOT Researched — the Top Gap

**SS-1** (board meetings) and **SS-2** (general meetings), issued by ICSI and given statutory force under **Section 118(10)**, impose procedural requirements **beyond the bare Act** — agenda circulation, notice content, leave of absence, recording mechanics — and are **mandatory for most companies**. They were **not researched in this pass**. Any MyCA implementation of meeting compliance built only on the Act's bare requirements documented here would be **incomplete in practice**.

## Dependencies on Other Procedures

- **AOC-4** (`../aoc4_financial_statements.md`) and **MGT-7/MGT-7A** (`../mgt7_annual_return.md`) — both deadlines run from the AGM date this procedure governs; this file **resolves their shared open question** about the AGM's own deadline.
- **MOA/AOA Alteration** (`../moa_aoa_alteration.md`), **Company Name Change** (`../company_name_change.md`), **Share Capital Increase** (`../share_capital_increase_sh7.md`), **Share Allotment** (`../share_allotment_private_placement_pas.md`) — each requires a resolution passed at a meeting governed by this procedure, and filed via MGT-14.
- **Statutory Registers & Records** (`../statutory_registers_records.md`, researched in this same task) — the minutes books are among the records that file catalogues.
- **Director/KMP Changes** (`../director_kmp_changes.md`) — DIR-8/MBP-1 disclosures are taken on record at the **first board meeting of every financial year**, a direct linkage to this procedure's meeting calendar.

## Professional Escalation

Per `CLAUDE.md` §13:
- SS-1/SS-2 compliance (unresearched here, and mandatory in practice).
- Determining which resolutions require MGT-14 filing under Section 117(3)/179(3), including whether the private-company exemption applies.
- EGM requisition disputes.
- Video-conferencing participation for restricted agenda items.

## Sources

See `../../01_raw_sources/mca/board_general_meetings/SOURCES.md` (12 sources: 6 official/T1–T2, 6 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 173/173(5) frequency rules, AGM timing, notice periods, board quorum, and the 30-day minutes rule are well-corroborated including by a leading-publisher (Taxmann) source. Public-company quorum bands and SS-1/SS-2 are not established. No conflict logged.

## Open Questions

1. **Secretarial Standards SS-1 and SS-2** — mandatory in practice, entirely unresearched here. The highest-priority gap.
2. The precise Section 103 public-company quorum bands.
3. **Which resolutions require MGT-14 filing** (Section 117(3)/179(3)), and whether the 2015 private-company exemption for certain board resolutions remains current — the key bridge between this governance procedure and this domain's filing procedures.
4. EGM mechanics under Section 100, including the members' requisition right.
5. Video-conferencing participation rules and any restricted agenda items.
6. Specific current penalties for meeting/minute defaults.
7. The ROC's power to extend the AGM deadline by up to 3 months (other than for a first AGM).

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
