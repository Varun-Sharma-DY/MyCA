# MCA Company Name Change (RUN / MGT-14 / INC-24)

Built from `../../02_extracted_knowledge/mca/company_name_change.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-010 (new)
- **Procedure name:** Company Name Change (RUN / MGT-14 / INC-24)
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA) / Registrar of Companies (ROC), on MCA V3.

## WHAT / WHY

The voluntary process of changing a company's registered name — reserving the new name (RUN), obtaining shareholder approval via special resolution (filed via MGT-14), and applying for Central-Government (ROC-delegated) approval (INC-24), resulting in a fresh Certificate of Incorporation.

## WHEN (Trigger)

A company's decision to change its name — a discretionary, event-based trigger, not a periodic one.

## WHAT INFORMATION IS REQUIRED

One or two proposed names; special-resolution approval; board-meeting authorization.

## WHAT DOCUMENTS ARE REQUIRED

RUN application; certified special resolution, notice, and explanatory statement (for MGT-14); altered MOA/AOA reflecting the new name; INC-24 application.

## HOW — Step-by-Step

1. Board meeting to authorize the name-change process.
2. File RUN with 1–2 proposed names (₹1,000 non-refundable fee); await approval (1–3 working days); the approved name is reserved for 20 days.
3. Hold an EGM/pass a special resolution approving the name change.
4. File MGT-14 within 30 days of the resolution.
5. File INC-24 to apply for approval of the name change.
6. On approval, the ROC issues a fresh Certificate of Incorporation.
7. Update downstream registrations (PAN, TAN, GST, and other registrations) — not detailed in this procedure, flagged as a dependency.

## WHERE

MCA V3 portal (mca.gov.in).

## WHAT HAPPENS AFTER

The company's legal name is updated in the MCA master record; a fresh COI is issued; downstream registrations require separate amendment.

## WHAT IF SOMETHING GOES WRONG

- **RUN rejection**: due to name-availability conflicts, prohibited words, or trademark similarity — must resubmit with a different name.
- **MGT-14 late filing**: additional fee (standard MCA late-fee slabs, not independently re-verified in this pass for this specific form).
- **RUN reservation lapses (20 days)**: the subsequent MGT-14/INC-24 steps must be completed within that window, or the name must be re-reserved.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Name-availability and trademark-conflict risk assessment.
- Coordinating downstream PAN/TAN/GST amendment filings.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| RUN reservation-window tracking (20 days) | AUTOMATABLE | Pure calendar computation once RUN is approved. |
| MGT-14 due-date tracking (30 days from resolution) | AUTOMATABLE | Given the resolution date. |
| Name-availability/trademark-conflict check | PROFESSIONAL JUDGMENT REQUIRED / MUST COME FROM OFFICIAL RECORDS | Requires a trademark/existing-name database check beyond MyCA's own data. |

## MyCA Applicability Connection

### Applicability level

**Entity-level, event-based, with a strict inter-step reservation-window dependency** — the RUN-to-MGT-14-to-INC-24 sequence must complete within the 20-day reservation window, a tighter multi-step timing chain than most procedures researched in this project.

### Genuine gaps discovered

1. **No structure tracks the RUN reservation window as a hard deadline gating subsequent steps** — a genuinely time-critical, multi-form sequencing requirement.
2. **No structure flags the downstream PAN/TAN/GST amendment obligations** a name change triggers across other domains already researched in this project.

## Sources

`../../01_raw_sources/mca/company_name_change/SOURCES.md` (10 sources: 5 official/T1–T2, 5 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** MCA V2 portal discontinued 18 June 2025; all filings now V3-only.

## Expansion 2026-09-20 — Name reservation, name availability and name change (requested topic 3); RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Mapping:** "Company Name Reservation / Name Change" is covered by this existing procedure (`PROC-MCA-010`) together with incorporation-time reservation (SPICe+ Part A, `PROC-MCA-018`) — expanded, not duplicated. Sources this pass (CAIRR reproductions, opened): Rules 8 and 9 of the Companies (Incorporation) Rules 2014, s.13; search extracts for RUN/INC-28. Gazette not opened.

### Findings
- **Name availability (Rule 8):** a proposed name is treated as resembling an existing name where it is identical after disregarding designations (Private/Pvt/Limited/Ltd/LLP/company/corporation), singular/plural, capitalisation, spacing/punctuation/special characters, tense, phonetic spelling, domain extensions, word order, articles, full translation/transliteration, place-name additions and numeral changes (numerals unless brand-related); some limbs can be overcome by an existing company's Board-resolution no-objection.
- **Undesirable/prohibited names (Rule 8A):** violation of the Emblems and Names Act 1950; inclusion of a registered trademark without the owner's consent; offensive words; resemblance to LLP names, reserved names or foreign entities; misrepresenting financial-business status; names of dissolved/struck-off companies within restricted periods (2–20 years, as reported); regulated-industry words ("Insurance", "Bank", "Nidhi" etc.) without compliance declarations; names consisting only of descriptive/generic words; electoral-trust names permitted for section 8 companies with affidavit documents. **Trademark/brand conflicts are a rejection ground where the registered trademark owner has not consented** — the trademark-database search itself is not an MCA step.
- **Reservation (Rule 9):** application through the MCA web service (RUN — Reserve Unique Name — or SPICe+ Part A / INC-1 historically) with the prescribed fee; initial validity **20 days**; extension available on payment before expiry (reported fee tiers: ₹1,000 for 40 days, ₹2,000/₹3,000 for 60 days — the reproduction is ambiguous about whether 40/60 days is the total or the extension → `REQUIRES VERIFICATION`). Amendments: Rules of 18 Feb 2020 (effective 23 Feb 2020), 24 Dec 2020 (effective 26 Jan 2021) and 19 Jan 2023 (revised SPICe+ and RUN).
- **Name change (s.13):** alteration of the name clause requires a **special resolution** plus **Central Government (Registrar/Regional Director) approval**, except where the only change is adding or deleting "Private" on class conversion; the Registrar enters the new name and issues a fresh certificate of incorporation; alteration takes effect only after registration. INC-24 (application), then INC-28 (filing of the approval order) within 30 days (search extract). A name released on change cannot be used again for 3 years unless the competent authority directs otherwise (search extract). Forms of the resolution: MGT-14 (see `Board-General-Meetings.md` expansion); MOA/AOA consequences: `MOA-AOA-Alteration.md`.
- **Post-approval requirements (partly researched):** updated certificate, altered MOA/AOA name clause, name display on premises/letterheads (s.12), and amendment of PAN/TAN, GST (`GST-Registration-Amendment.md`), bank, FSSAI, IEC, Udyam records — the sequence and timelines for each are **not** established here (existing open question 3 stays open).
- **Still open:** INC-24 fee; INC-25's role; compulsory name change; interplay between reserved name approval validity and SPICe+ incorporation timelines.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** existing name; proposed name(s); company type/class (private, public, section 8); whether change only adds/deletes "Private"; trademark ownership/consent; existing-company similarity and NOC; regulated-industry keywords; reservation date; special-resolution date; approval order date; ROC jurisdiction.
**CONDITIONS:** IF proposed name identical to an existing/reserved name after Rule 8 normalisation → reject. IF name contains a registered trademark without consent, prohibited emblem, or regulated word without compliance → reject (Rule 8A). IF reservation approved → 20-day validity (extension per Rule 9). IF change of name for an existing company → special resolution + approval (except adding/deleting "Private"); INC-28 within 30 days of approval (search extract). IF name change approved → fresh certificate; downstream registrations to be amended.
**OUTPUTS:** name-availability decision; RUN/SPICe+ Part A reservation; INC-24; MGT-14; INC-28; updated MOA/AOA; downstream amendment list; escalation for trademark disputes and objections.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Current legal name, CIN, name history and change dates | Reuse restrictions, downstream records | MCA-010, GST-002 | Yes | No | **Yes** | Yes |
| Proposed name(s) and trademark status | Availability | MCA-010, MCA-018 | Yes | No | **Yes** | Transaction-level |
| Regulated-industry activity flag | Restricted words | MCA-010 | Yes | No | No | Later |
| List of registrations bearing the name (PAN, GST, bank, FSSAI, IEC, Udyam) | Post-change amendments | MCA-010, GST-002, IEC-001, FSSAI-001 | Yes | No | **Yes** | Yes |
