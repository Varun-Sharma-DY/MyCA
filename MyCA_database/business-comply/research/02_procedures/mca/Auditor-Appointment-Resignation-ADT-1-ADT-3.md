# MCA Appointment/Resignation of Auditor (ADT-1/ADT-3)

Built from `../../02_extracted_knowledge/mca/auditor_appointment_resignation_adt.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ ADT-1 mandatory for the first auditor too, effective 14 July 2025

Do not treat first-auditor ADT-1 filing as optional — that changed recently.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-003 (converts existing NOT STARTED placeholder; title expanded to cover resignation/ADT-3)
- **Procedure name:** Appointment/Resignation of Auditor (ADT-1/ADT-3)
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA) / Registrar of Companies (ROC).

## WHAT / WHY

The statutory-auditor lifecycle: first-auditor appointment by the Board (Section 139(6)), subsequent appointment by shareholders at the AGM for a 5-year term (Section 139(1)), mandatory rotation for larger/listed entities (Section 139(2)), and resignation (Section 140(2), filed by the auditor via ADT-3) or removal before expiry (Section 140(1)).

## WHEN (Trigger)

Company incorporation (first auditor, within 30 days); AGM (subsequent appointment); an auditor's decision to resign; a rotation-tenure limit being reached; a company's decision to remove an auditor before term expiry.

## WHAT INFORMATION IS REQUIRED

Auditor identity and CA-firm details; appointment date; whether rotation thresholds apply (paid-up capital, public borrowings, listed status); for resignation, the resignation-letter date.

## WHAT DOCUMENTS ARE REQUIRED

ADT-1 (appointment, company-filed); ADT-3 (resignation, auditor-filed); board/shareholder resolutions as applicable; for removal before expiry, the special resolution and Central Government approval.

## HOW — Step-by-Step

1. **First auditor**: Board appoints within 30 days of incorporation; file ADT-1 within 15 days of appointment (mandatory since 14 July 2025).
2. **Subsequent auditor**: Shareholders appoint at the AGM for a 5-year term; file ADT-1 within 15 days.
3. **Check rotation applicability**: listed company, unlisted public company ≥₹10 crore paid-up capital, or any company with ≥₹50 crore public borrowings — if within scope, track the 5-year (individual) / 10-year (firm) tenure limit and the 5-year cooling-off period.
4. **Resignation**: the auditor files ADT-3 within 30 days of the resignation-letter date.
5. **Removal before expiry**: obtain a special resolution and prior Central Government approval.

## WHERE

MCA V3 portal (mca.gov.in). ADT-1 is auto-approved in STP mode.

## WHAT HAPPENS AFTER

Auditor details are updated on the company's MCA Master Data within 24–48 hours (ADT-1); a resignation is recorded against the company once ADT-3 is filed by the auditor.

## WHAT IF SOMETHING GOES WRONG

- **Late ADT-1**: additional fee (cited generally as 2x–12x normal fee depending on delay, not exhaustively broken down in this pass).
- **ADT-3 not filed by the resigning auditor**: ₹50,000 + ₹500/day, capped at ₹5 lakh — a penalty on the auditor, not the company, given the auditor is the filer.
- **Rotation limit exceeded without replacement**: non-compliance with Section 139(2).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- The statutory audit function itself is inherently CA-only.
- Section 141 eligibility/disqualification determinations.
- Any removal-before-expiry process.
- Rotation-threshold applicability at the margins (especially the unconfirmed private-company ₹50 crore figure).

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| ADT-1/ADT-3 due-date tracking | AUTOMATABLE | Given appointment/resignation dates. |
| Rotation-threshold applicability check | AUTOMATABLE, given accurate paid-up-capital/borrowing/listed-status data | A direct rule lookup. |
| Rotation-tenure and cooling-off-period tracking | AUTOMATABLE, given a persistent per-auditor appointment history | Requires multi-year state tracking, similar in kind to `DIR-3-KYC.md`'s per-director cycle-tracking gap. |
| Auditor eligibility (Section 141) | PROFESSIONAL JUDGMENT REQUIRED | Not deeply researched in this pass; inherently fact-specific. |

## MyCA Applicability Connection

### Applicability level

**Entity-level for appointment triggers; a filer-inverted event for resignation** — ADT-3 is the first form in this project's MCA domain filed by someone other than the company itself (the auditor), a data-flow pattern MyCA has not previously needed to model.

### Genuine gaps discovered

1. **No structure tracks per-auditor tenure history** needed to compute rotation-limit and cooling-off-period compliance — a new multi-year state-tracking requirement, structurally similar to `DIR-3-KYC.md`'s per-director cycle gap but for a different actor (the audit firm/individual, not the director).
2. **No structure models a company-external filer** (the resigning auditor) submitting a form about the company — every other MCA procedure in this project assumes the company itself is the filer.
3. **No structure tracks rotation-threshold applicability** (paid-up capital, public borrowings, listed status) as a periodically-reassessed fact.

## Sources

`../../01_raw_sources/mca/auditor_appointment_resignation_adt/SOURCES.md` (20 sources: 10 official/T1–T2, 10 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (5 items), notably the unconfirmed private-company rotation threshold.

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** ADT-1 (first-auditor mandate) and ADT-3 (revised e-form) both effective 14 July 2025; MCA V2 portal discontinued 18 June 2025.
