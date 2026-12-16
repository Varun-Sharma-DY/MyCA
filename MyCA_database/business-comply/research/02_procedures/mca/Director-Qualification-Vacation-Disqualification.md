# MCA Director Qualification, Vacation & Disqualification (incl. Independent/Woman Directors)

Built from `../../02_extracted_knowledge/mca/director_qualification_vacation_disqualification.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Section 164(2) disqualification does not vacate the defaulting company's own board seat

It vacates the person's directorships in *every other* company — not the one that caused the default. Do not present this as a blanket "disqualified everywhere" rule.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-020 (new)
- **Procedure name:** Director Qualification, Vacation & Disqualification
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA).

## WHAT / WHY

The substantive rules governing who may be a director (Section 164 disqualification grounds), when a director's office becomes vacant (Section 167), and which companies must additionally appoint independent and/or woman directors (Section 149) — complementing `Director-KMP-Appointment-Resignation-Changes.md`'s DIR-12 filing mechanics with the underlying eligibility law.

## WHEN (Trigger)

At every appointment/reappointment (eligibility check); continuously (vacation grounds can arise at any time, e.g., 12 months' board-meeting absence, or a group company's 3-year non-filing default); annually at company-size reassessment (independent/woman director applicability).

## WHAT INFORMATION IS REQUIRED

The proposed/existing director's disqualification history across all their directorships; the company's paid-up capital/turnover/borrowings (for independent/woman-director applicability); board-meeting attendance records.

## WHAT DOCUMENTS ARE REQUIRED

DIR-8 (non-disqualification declaration, cross-referenced to `Director-KMP-Appointment-Resignation-Changes.md`); DIR-9 (company's disqualification report to the ROC); DIR-10 (director's removal-of-disqualification application).

## HOW — Step-by-Step

1. Before appointment, screen the candidate against Section 164's disqualification grounds — across **all** their directorships, not just the appointing company.
2. On learning of a Section 164(2) disqualification (via DIR-8), file **DIR-9 within 30 days**; determine which of the director's *other* directorships are affected — the defaulting company's own seat is unaffected.
3. Monitor Section 167 vacation grounds continuously (board-meeting attendance, Section 184 compliance, court/Tribunal orders).
4. Annually reassess independent/woman-director applicability against current paid-up capital/turnover/borrowings.
5. A disqualified director may apply for removal via **DIR-10**, or wait out the **5-year** re-eligibility period.

## WHERE

MCA V3 portal (mca.gov.in).

## WHAT HAPPENS AFTER

A validly appointed director holds office until a vacation/disqualification event occurs; a disqualified director cannot be validly appointed elsewhere until removal or the 5-year period lapses.

## WHAT IF SOMETHING GOES WRONG

- **A disqualified person is appointed/continues without detection**: appointment risk and potential downstream invalidity of board actions.
- **DIR-9 not filed within 30 days**: a company-level compliance default.
- **A mandatory independent/woman-director seat left vacant**: penalty exposure (precise timeline/figure not confirmed in this pass).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any Section 164(2) determination and its cross-company scope.
- DIR-10 applications.
- Vacancy-filling timing for mandatory director categories.
- Section 167 vacation-ground disputes.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Independent/woman-director threshold check | AUTOMATABLE | Given paid-up capital/turnover/borrowings data. |
| Section 164(2) 3-year non-filing trigger | AUTOMATABLE, given the company's own AOC-4/MGT-7 filing history | Cross-referenced to those procedures. |
| Cross-company disqualification scope determination | MUST COME FROM OFFICIAL RECORDS | Requires the director's full directorship history across *all* companies — not derivable from any single company's own data. |
| Board-meeting-absence vacation trigger | AUTOMATABLE, given attendance records | Cross-referenced to `Board-General-Meetings.md`. |

## MyCA Applicability Connection

### Applicability level

**Person-level (the director), cutting across every company they sit on** — the first procedure in this domain whose correct evaluation genuinely requires data about a person's *other* directorships, not just the company MyCA is servicing.

### Genuine gaps discovered

1. **No structure tracks a director's full cross-company directorship list** — required to correctly scope a Section 164(2) disqualification's effect, and a data requirement this project has not previously needed (every other procedure is single-company-scoped).
2. **No structure computes independent/woman-director applicability annually** against current size thresholds.
3. **No structure tracks board-meeting attendance toward the 12-month absence vacation ground** — a direct dependency on `Board-General-Meetings.md`'s own meeting-calendar data.

## Sources

`../../01_raw_sources/mca/director_qualification_vacation_disqualification/SOURCES.md` (15 sources: 7 official/T1–T2, 8 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-13 (initial draft research date — not a verification pass).
- **Source publication/update date:** General current-law context; no specific recent amendment identified for these provisions in this pass.
