# MCA Managerial Remuneration & Appointment of MD/WTD/Manager — Sections 196–205

Built from `../../02_extracted_knowledge/mca/managerial_remuneration_kmp.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Section 197's remuneration ceiling is a public-company rule

Most MyCA users are private companies and are not subject to the 11% cap at all. Don't apply it by default.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-024 (new)
- **Procedure name:** Managerial Remuneration & Appointment of MD/WTD/Manager — Sections 196–205
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA).

## WHAT / WHY

The eligibility/tenure rules for appointing a Managing Director, Whole-Time Director, or Manager (Section 196), the overall remuneration ceiling for public companies (Section 197, 11% of net profits, with Schedule V substituting an effective-capital test where profits are inadequate), and the Section 203(4) rule requiring any KMP vacancy to be filled within 6 months.

## WHEN (Trigger)

Appointment/reappointment of an MD/WTD/Manager; annual remuneration determination for a public company; any whole-time KMP position falling vacant.

## WHAT INFORMATION IS REQUIRED

Candidate age (for the 21/70 special-resolution triggers); proposed tenure; for public companies, net profit computation (Section 198) and proposed remuneration; KMP vacancy date (for the 6-month clock).

## WHAT DOCUMENTS ARE REQUIRED

Board/special resolutions for appointment; special resolution and Schedule V compliance documentation for remuneration above 11% or under inadequate profits; MR-1 (cross-referenced to `Director-KMP-Appointment-Resignation-Changes.md`).

## HOW — Step-by-Step

1. Check age (special resolution if under 21 or over 70, with an explanatory statement for over-70 appointments) and tenure (max 5 years; reappointment no more than 1 year before term-end).
2. For a **public company**: compute Section 198 net profit; cap total managerial remuneration at 11% (5%/10% per individual MD/WTD/manager; 1%/3% for non-executive directors).
3. If profits are inadequate or absent, apply **Schedule V** effective-capital slabs instead of the profit percentage.
4. To exceed either limit, pass a **special resolution**.
5. **Private companies**: Section 197's ceiling does not apply.
6. On any whole-time KMP vacancy, **fill it within 6 months** (Section 203(4)).

## WHERE

Internal board/shareholder process; MR-1/DIR-12 filed on MCA V3 (cross-referenced).

## WHAT HAPPENS AFTER

The appointed MD/WTD/Manager/KMP holds office on the approved terms; remuneration is reported through the annual financial statements.

## WHAT IF SOMETHING GOES WRONG

- **Remuneration paid in excess of the applicable limit without proper special-resolution/Schedule V approval**: non-compliance (specific consequence provisions not exhaustively researched in this pass).
- **KMP vacancy not filled within 6 months**: a Section 203(4) default.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Section 197/Schedule V remuneration computation.
- Age-restriction special-resolution justification.
- Section 204 secretarial audit scoping (unresearched here).

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Age/tenure eligibility check | AUTOMATABLE | Given candidate DOB and proposed term. |
| Public-vs-private applicability branch (Section 197) | AUTOMATABLE | A direct entity-type lookup, but consequential to get right given it determines whether the entire remuneration-cap analysis applies. |
| Net-profit/remuneration-percentage computation | AUTOMATABLE, given Section 198 net profit | The percentage arithmetic itself is mechanical once net profit is known. |
| Schedule V slab lookup | REQUIRES VERIFICATION before automating | Exact slab figures not catalogued in this pass. |
| KMP-vacancy 6-month clock | AUTOMATABLE | Given the vacancy date. |

## MyCA Applicability Connection

### Applicability level

**Entity-level (public/private branch) and event-based (appointment, vacancy)** — a clean example of a rule whose *applicability itself* (not just its computation) hinges on entity type, with real consequences for misapplying it to the wrong population.

### Genuine gaps discovered

1. **No structure gates Section 197's remuneration-cap analysis behind a public/private check** — applying it to a private company by default would be a straightforward, avoidable error.
2. **No structure tracks KMP-vacancy dates** against the Section 203(4) 6-month clock — a chained deadline analogous to `Commencement-of-Business-INC-20A.md`'s incorporation-triggered countdown.
3. **Schedule V's slab table is not encoded anywhere** — a content gap blocking any inadequate-profit remuneration computation.

## Sources

`../../01_raw_sources/mca/managerial_remuneration_kmp/SOURCES.md` (25 sources: 10 official/T1–T2, 15 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (5 items), notably Schedule V's exact slabs and the unresearched Sections 204/205.

## Last Verified

- **Last verified date:** 2026-09-13 (initial draft research date — not a verification pass).
- **Source publication/update date:** General current-law context; no specific recent amendment identified for these provisions in this pass.
