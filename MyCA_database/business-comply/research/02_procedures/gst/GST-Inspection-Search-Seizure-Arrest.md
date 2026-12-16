# GST Inspection, Search, Seizure & Arrest

Built from `../../02_extracted_knowledge/gst/inspection_search_seizure_arrest.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Read this before anything else in this file

MyCA must **never overstate criminal exposure**. The overwhelming majority of GST discrepancies never approach the cognizable/non-bailable threshold that makes arrest legally available — this procedure documents the genuinely small minority of serious-evasion enforcement powers, not routine compliance risk. This procedure also keeps **four legally distinct powers separate**: Section 67 (search/seizure), Section 68 (goods-in-transit inspection), Section 71 (business-premises access — comparatively routine), and Section 69 (arrest — the most severe).

## Procedure Metadata

- **Procedure ID:** PROC-GST-039 (new)
- **Procedure name:** GST Inspection, Search, Seizure & Arrest
- **Compliance category:** GST
- **Authority:** CBIC / jurisdictional GST officers (Joint Commissioner+ for authorization), Magistrate (post-arrest), Supreme Court (Radhika Agarwal safeguards).

## WHAT / WHY

The department's enforcement powers to inspect premises/goods, search for evidence of evasion, seize goods/documents, and — in the most serious cases — arrest. Exists to give the department teeth against genuine, serious non-compliance, distinct from the routine assessment/scrutiny toolkit (`../GST-Assessment-Scrutiny.md`).

## WHEN (Trigger)

Section 67: Joint Commissioner+ forms a "reason to believe" evasion/suppression has occurred. Section 68: a conveyance carrying goods is intercepted. Section 71: routine audit/verification access is authorized. Section 69: Commissioner has evidence a cognizable, non-bailable Section 132 offence has occurred.

## WHAT INFORMATION IS REQUIRED

- For Section 71 access: the specific records requested and the 15-working-day production deadline.
- For Section 67/69: this is fundamentally department-initiated — the taxpayer's "information" is a defensive posture (their own records, legal counsel), not a proactive filing.
- For Section 68: transport documents (invoice, e-way bill — `../E-Way-Bill.md`).

## WHAT DOCUMENTS ARE REQUIRED

INS-01 (search/seizure authorization, issued to the officer, not the taxpayer); written arrest grounds (post-Radhika-Agarwal, communicated to the arrestee); transport documents for Section 68.

## HOW — What Happens at Each Stage

### Section 71 — Access to Business Premises (routine)
1. Officer presents written Joint Commissioner+ authorization.
2. Taxpayer produces requested records within 15 working days (extendable).

### Section 67 — Search and Seizure (serious)
3. Officer presents INS-01 authorization — search must stay within its stated scope.
4. Goods/documents/books liable to confiscation may be seized.

### Section 68 — Goods in Transit
5. Conveyance intercepted; person in charge produces transport documents; inspection permitted.

### Section 69 — Arrest (most severe)
6. Commissioner must already hold evidence establishing a cognizable, non-bailable Section 132 offence — arrest is not permitted as an investigative fishing exercise.
7. Written reasons to believe are recorded and **communicated to the arrestee**.
8. Presentation before a Magistrate within 24 hours.

## WHERE

Business premises, transit locations, or department offices — not a portal-based procedure.

## WHAT HAPPENS AFTER

Section 71/67 findings frequently feed into Section 73/74/74A demand proceedings (`../GST-Demand-Adjudication-Recovery.md`) or Section 132 prosecution (`../GST-Offences-Penalties-Prosecution.md`). A Section 69 arrest proceeds through ordinary criminal-procedure bail/trial mechanics, outside GST-specific portal infrastructure entirely.

## WHAT IF SOMETHING GOES WRONG

- **Search conducted beyond INS-01's authorized scope**: a genuine procedural-safeguard violation, per Radhika-Agarwal-era judicial scrutiny.
- **Arrest without written, communicated reasons to believe**: at least one High Court (Gauhati, July 2025) has already granted interim bail specifically on this basis.
- **Section 71 records not produced within 15 working days**: risks escalation to more serious enforcement action (Section 67) or a Section 73/74/74A demand.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- **Always**, for Section 67 search or Section 69 arrest — immediate legal representation, not self-service.
- Any Section 70 summons should prompt professional consultation before response.
- Section 71 access requests warrant at least professional awareness of scope limits and timelines.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Section 71 record-production deadline tracking (15 working days) | AUTOMATABLE | Pure calendar computation, a genuinely useful narrow alert. |
| Assessing whether a search/access request is within its stated authorization scope | PROFESSIONAL JUDGMENT REQUIRED | A legal, not data, determination. |
| Any response to a summons, search, or arrest | PROFESSIONAL JUDGMENT REQUIRED | Explicitly outside MyCA's scope — representation-only matter. |
| General educational content on what these powers mean and when they apply | AUTOMATABLE | MyCA can provide accurate, non-alarmist procedural orientation without engaging in case-specific guidance. |

## MyCA Applicability Connection

### Applicability level

**Event-level**, consistent with the other enforcement/dispute procedures researched across recent tasks (Demand/Adjudication/Recovery, Appeals/Rectification/Review, Assessment/Scrutiny) — triggered by department action, not business-profile state.

### Genuine gaps discovered

1. **Confirms the event-level applicability category** as the dominant shape across GST's entire enforcement/dispute-resolution lifecycle — now observed across four consecutive procedures.
2. **No BP question or structure captures whether a business has ever been subject to a Section 67/71 action** — relevant compliance-history context with no current data-model home, same gap pattern flagged under `../GST-Demand-Adjudication-Recovery.md`.
3. **This procedure has the narrowest genuinely-automatable surface of any researched so far** — essentially limited to the Section 71 15-day deadline and general educational content; everything else is explicitly professional-judgment-only. Worth flagging as a boundary case for the later architecture phase: not every procedure needs (or should have) a rich automation layer.

## Sources

`../../01_raw_sources/gst/inspection_search_seizure_arrest/SOURCES.md` (29 sources: 10 official/T1–T2, 19 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged; one open source-variance question (anticipatory bail for summons) flagged rather than resolved. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific and most recent anchor is Radhika Agarwal v. Union of India, 2025 INSC 272 (27 February 2025).
