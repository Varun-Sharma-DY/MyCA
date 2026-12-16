# MCA Appointment, Resignation & Changes in Directors / KMP

Built from `../../02_extracted_knowledge/mca/director_kmp_changes.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-008 (new)
- **Procedure name:** Appointment, Resignation & Changes in Directors / KMP
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA) / Registrar of Companies (ROC).

## WHAT / WHY

The event-based obligation to notify the ROC (via Form DIR-12) whenever a company appoints, accepts the resignation of, or removes a director, changes a director's designation, or appoints/ceases a Key Managerial Personnel — under Sections 168, 169, and 203 of the Companies Act, 2013.

## WHEN (Trigger)

Any of: director appointment, resignation (Section 168), removal (Section 169), designation change, or KMP appointment/cessation (Section 203) — an event-based, not calendar-based, obligation.

## WHAT INFORMATION IS REQUIRED

Director/KMP identity and DIN; nature of the event (appointment/resignation/removal/designation change); consent (DIR-2) and non-disqualification declaration (DIR-8) for new appointments; interest disclosure (MBP-1); for CS appointments specifically, paid-up-capital status against the ₹10 crore Section 203/Rule 8A threshold.

## WHAT DOCUMENTS ARE REQUIRED

DIR-12; DIR-2 (consent, at appointment); DIR-8 (non-disqualification declaration, at appointment and annually); MBP-1 (interest disclosure, at appointment and annually); MR-1 (for Company Secretary appointments specifically); board/shareholder resolutions as applicable.

## HOW — Step-by-Step

1. Identify the triggering event.
2. For new appointments: obtain DIR-2 (consent) and DIR-8 (non-disqualification declaration) from the appointee; verify the appointee holds an active DIN (`DIR-3-KYC.md`).
3. Pass the requisite board/shareholder resolution.
4. File DIR-12 on the MCA V3 portal within 30 days of the event.
5. For a Company Secretary appointment specifically, additionally file MR-1.
6. At the first board meeting of every financial year, take note of updated DIR-8/MBP-1 disclosures from all directors.

## WHERE

MCA V3 portal (mca.gov.in), under Company e-Filing.

## WHAT HAPPENS AFTER

The ROC's director/KMP master data for the company is updated, reflected in the company's public MCA record.

## WHAT IF SOMETHING GOES WRONG

- **Late DIR-12 filing**: additional fee (exact current structure not independently confirmed in this pass).
- **Section 203 non-compliance (failure to appoint a mandated whole-time CS)**: ₹5 lakh fine for the company, ₹50,000 for every defaulting director/KMP.
- **Deactivated DIN on the appointee/resignee**: blocks the filing entirely until reactivated (`DIR-3-KYC.md`).
- **Company fails to file DIR-12 after a director's resignation**: the resigning director may self-file DIR-11 as a protective intimation, though this does not itself update the master data.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Section 164(2) disqualification determinations affecting a proposed appointee.
- KMP-applicability boundary questions.
- Section 169 removal-procedure disputes.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| DIR-12 due-date tracking (30 days from event) | AUTOMATABLE | Given the event date. |
| Section 203/Rule 8A CS-mandate threshold check | AUTOMATABLE | Given paid-up-capital data. |
| DIN-active-status check for the appointee/resignee | AUTOMATABLE, given portal-integration access | Cross-referenced to `DIR-3-KYC.md`'s own gap. |
| Section 164(2) disqualification screening | PROFESSIONAL JUDGMENT REQUIRED / MUST COME FROM OFFICIAL RECORDS | Requires checking the appointee's disqualification history across other companies, not derivable from this company's own data alone. |

## MyCA Applicability Connection

### Applicability level

**Event-based, entity-level (per company), with a per-individual (director/KMP) data dependency** — the first genuinely event-driven (rather than calendar-anchored) procedure in this project's MCA domain, structurally analogous to the GST domain's registration-amendment/event-based-change procedures already documented there.

### Genuine gaps discovered

1. **No structure tracks director/KMP appointment-resignation events as first-class, dated facts** — needed to compute the DIR-12 30-day deadline.
2. **No structure screens a proposed appointee's Section 164(2) disqualification history** — this requires cross-company data (the appointee's directorships elsewhere), a genuinely more complex data dependency than most single-company procedures in this project.
3. **No structure tracks paid-up-capital status against the ₹10 crore Section 203/Rule 8A threshold** to flag when a mandatory CS appointment becomes newly required.
4. **Direct dependency on `DIR-3-KYC.md`'s own DIN-active-status gap** — this procedure cannot be correctly automated until that dependency is resolved.

## Sources

`../../01_raw_sources/mca/director_kmp_changes/SOURCES.md` (20 sources: 8 official/T1–T2, 12 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items), notably the DIR-8/MBP-1 filing-vs-internal-record status.

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** General current-law context; no specific recent amendment date identified for this procedure's core provisions in this pass.

## Expansion 2026-09-20 — Director appointment, additional/alternate/nominee, resignation, removal, vacancy; DIR-12/DIR-2/DIR-11; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Boundary:** DIN issuance and the triennial DIR-3 KYC are researched in `DIR-3-KYC.md` (`PROC-MCA-004`); director qualification/disqualification/vacation in `Director-Qualification-Vacation-Disqualification.md` (`PROC-MCA-020`); DSC in `MCA-DSC-e-Filing-Prerequisites.md` (`PROC-MCA-027`). This expansion covers the appointment/resignation event workflow only. Sources this pass (CAIRR reproductions, opened): s.152, s.161, s.168 (+ search extracts for s.167, s.169), Rule 12, Rule 15 A&Q Rules.

### Findings
- **Appointment (s.152):** first directors — where the articles are silent, individual subscribers to the memorandum are deemed first directors; otherwise appointed by the company in general meeting; **DIN required** (s.153/154); the **consent to act (DIR-2) is filed with the Registrar within 30 days of appointment**; appointment is reported on **DIR-12 within 30 days**, fee by company class (standard/OPC/small); independent directors require an explanatory statement in the meeting notice; at least two-thirds of directors (excluding independent directors) are liable to retire by rotation, one-third retiring each AGM (longest-serving first); rules for deemed re-appointment on failed vacancy filling. Section 8 and government companies have modified requirements under notifications.
- **Additional director (s.161(1)):** if the articles allow, the Board may appoint an additional director (not a person who failed to be appointed at a general meeting) holding office **until the next AGM or the last date on which the AGM should have been held, whichever is earlier**.
- **Alternate director (s.161(2)):** Board may appoint for a director **absent from India for at least 3 months**; cannot hold office longer than the original director; where replacing an independent director, must satisfy independent-director qualifications.
- **Nominee director (s.161(3)):** appointed by the Board on nomination by an institution under law or agreement, or by government/other entities by reason of shareholding.
- **Casual vacancy (s.161(4)):** Board may fill, subject to the articles, for the remainder of the departing director's term.
- **Resignation (s.168):** written notice to the company; effective on **the later of receipt or the date specified in the notice**; company informs the Registrar in **DIR-12 within 30 days of receipt** (Rule 15; DIR-12 substituted 20 Jan 2023) and posts on its website; the director may also file **DIR-11** with reasons within 30 days; the resigning director remains liable for offences during tenure; if all directors resign/vacate, the promoter (or the Central Government) appoints directors until the company holds an election (as summarised); foreign directors may authorise a resident professional to file.
- **Removal (s.169):** ordinary resolution with reasonable opportunity of being heard; the special-notice requirement and exclusions (e.g., certain directors, independent directors' fixed term, proportional-representation directors) — **not confirmed** → `REQUIRES VERIFICATION`.
- **Vacation (s.167):** office vacates on s.164 disqualification, absence from all Board meetings for 12 months (with or without leave), or contravention of specified provisions (search extract) — detail in PROC-MCA-020.
- **Changes in a director's particulars (Rule 12):** DIR-6 with DIR-7 verification (digitally signed by a practising CA/CS/CMA) within 30 days; director informs the company within 15 days.
- **Still open (unchanged from prior file):** whether DIR-8 (non-disqualification declaration) and MBP-1 (interest disclosure) are e-filed or internal Board records; exact DIR-12 fee; V3-specific DIR-12 changes; KMP boundary.
- **Pending law:** Corporate Laws (Amendment) Bill 2026 (JPC report tabled 3 Aug 2026; not law) — no director-appointment change identified in opened summaries.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** company type (public/private/OPC/small/section 8/listed); event (first director/appointment/additional/alternate/nominee/casual vacancy/resignation/removal); appointee's DIN and DSC; date of appointment/receipt of resignation notice; articles' authorisations; AGM date; original director's absence period; independent-director status; number of directors; rotation count.
**CONDITIONS:** IF appointment → DIN required; DIR-2 consent and DIR-12 within 30 days. IF additional director → term ends at next AGM or last AGM date. IF original director absent from India ≥3 months → alternate appointment possible. IF resignation notice received → DIR-12 within 30 days; effective later of receipt/specified date; website posting; director may file DIR-11. IF all directors resign/vacate → promoter/Central Government appoints. IF removal → ordinary resolution + hearing (special-notice check unverified). Rotation: ≥2/3 rotating (excluding independent); 1/3 retire each AGM.
**OUTPUTS:** action (board/general-meeting approval), forms (DIR-2, DIR-12, DIR-11, MGT-14 where a special resolution is involved), deadlines (30 days), documents (consent, declarations, resolutions, notice), registers update, professional escalation (removal disputes, nominee/alternate structures).

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Director register (name, DIN, category, appointment/resignation dates, rotation status) | Deadlines | MCA-008, MCA-004, MCA-020, MCA-015 | Yes | **Yes** (2/3 rotation, minimum directors) | **Yes** | Yes |
| Articles provisions on additional/alternate/nominee powers | Authority to appoint | MCA-008, MCA-011 | Yes | No | No | Later |
| Independent-director requirement flag | Qualification, alternate rule | MCA-008, MCA-020 | Yes | **Yes** (thresholds per company class) | No | Derived |
| Director absence-from-India periods | Alternate director trigger | MCA-008 | Yes | **Yes** (3 months) | **Yes** | Event log |
| Resignation/removal notices and receipt dates | 30-day clocks | MCA-008 | Yes | No | **Yes** | Event log |
| DSC status of the signatory | Filing ability | MCA-027 | Yes | No | No | Yes |
