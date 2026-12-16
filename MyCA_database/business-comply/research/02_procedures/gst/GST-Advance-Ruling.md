# GST Advance Ruling

Built from `../../02_extracted_knowledge/gst/advance_ruling.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Highlighted recent development

**Effective April 2026, GSTAT's Principal Bench also serves as the National Appellate Authority for Advance Rulings (NAAAR)**, resolving conflicting AAR/AAAR rulings across different states — the single biggest structural criticism of the advance-ruling system since 2017, now addressed in current law. See the dedicated section below.

## Procedure Metadata

- **Procedure ID:** PROC-GST-041 (new)
- **Procedure name:** GST Advance Ruling
- **Compliance category:** GST
- **Authority:** State-specific Authority for Advance Ruling (AAR) → state-specific Appellate Authority (AAAR) → GSTAT Principal Bench (as NAAAR, for cross-state conflicts).

## WHAT / WHY

The only GST mechanism that gives a taxpayer a **binding answer before a transaction occurs** (or while ongoing) — on classification, notification applicability, time/value of supply, ITC admissibility, tax liability, registration requirement, or whether an activity is a supply at all. Exists to give certainty in advance, rather than forcing a taxpayer to guess and risk a later dispute.

## WHEN (Trigger)

Taxpayer-initiated, any time before or during a transaction — but **not** available once the same question is already pending/decided in a proceeding for that applicant.

## WHAT INFORMATION IS REQUIRED

- The precise question, framed within one of Section 97(2)'s seven categories.
- The underlying transaction facts (proposed or ongoing) the ruling is sought against.
- Confirmation the question is not already pending/decided in another proceeding for the same applicant.

## WHAT DOCUMENTS ARE REQUIRED

Form **ARA-01** (application to the state AAR).

## HOW — Step-by-Step

1. Frame the question within a Section 97(2) category; confirm it is not barred by Section 98(2)'s pending-matter rule.
2. File **ARA-01** with the applicant's state AAR.
3. AAR forwards to the jurisdictional officer, may call for records; both sides heard.
4. Ruling pronounced within **90 days**.
5. If the two AAR members disagree, the matter is automatically referred to the **AAAR**.
6. Either party (applicant or officer) may appeal an AAR ruling to the **AAAR** within 30 days (+30 days condonable).
7. AAAR issues its order within 90 days of the appeal/reference.
8. **If the same/an identical question has produced conflicting rulings across states**, the matter can now be resolved via the **GSTAT Principal Bench acting as NAAAR** (current law from April 2026) — exact referral mechanics still settling.

## WHERE

State-specific AAR/AAAR (via the GST Portal's state-level advance-ruling application process); GSTAT Principal Bench (New Delhi) for NAAAR matters.

## WHAT HAPPENS AFTER

The ruling binds **only the applicant and their jurisdictional officer** (Section 103) — it is not a general precedent. The taxpayer proceeds with certainty on the specific question ruled upon.

## WHAT IF SOMETHING GOES WRONG

- **Unfavorable ruling**: binding on the applicant too — a double-edged outcome; appeal to AAAR is the remedy within 30(+30) days.
- **Conflicting AAR rulings across states on the same question**: previously no remedy existed; now potentially resolvable via NAAAR referral (current law, mechanics still settling).
- **Ruling obtained by fraud/suppression**: void (Section 104 — not independently deep-researched in this pass, cross-referenced as an open question).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Framing the ARA-01 question and supporting argument — inherently a professional/legal task.
- Deciding **whether** to seek a ruling at all, given its binding double-edged nature.
- Any AAAR appeal or NAAAR referral.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Section 97(2) category matching (which of the seven categories a question falls under) | PARTIALLY AUTOMATABLE | Mechanical for clear-cut questions; judgment-heavy for novel/borderline ones. |
| Section 98(2) pending-matter bar check | AUTOMATABLE, given accurate proceeding-history data | A deterministic check once the taxpayer's proceeding history is known. |
| 90-day/30(+30)-day deadline tracking | AUTOMATABLE | Pure calendar computation. |
| ARA-01 substantive content (the question and argument) | PROFESSIONAL JUDGMENT REQUIRED | Legal drafting, outside MyCA's scope. |
| Cross-state conflicting-ruling detection (is there a divergent ruling elsewhere on this same question?) | PARTIALLY AUTOMATABLE | Would require a structured ruling database MyCA does not currently have access to — a genuine future data-integration opportunity. |

## MyCA Applicability Connection

### Applicability level

**Event-level, but taxpayer-initiated rather than department-initiated** — a genuinely distinct sub-category from every other event-level procedure researched in this and the prior task (Demand/Adjudication/Recovery, Appeals/Rectification/Review, Assessment/Scrutiny, Inspection/Search/Seizure/Arrest, Offences/Penalties/Prosecution), all of which are triggered by department action. Advance Ruling is the first procedure in this "event-level" family where the taxpayer proactively initiates the event rather than reactively responding to one.

### Genuine gaps discovered

1. **Confirms event-level applicability as a stable architectural category, while also revealing a meaningful sub-distinction: department-initiated vs. taxpayer-initiated events** — worth carrying into the later architecture phase as a genuine two-way split within the event-level category, not a single undifferentiated bucket.
2. **No BP question or structure captures whether a business has ever sought or holds an advance ruling** — relevant compliance-position context (a ruling constrains the business's own future position on that question) with no current data-model home.
3. **A structured, queryable database of AAR/AAAR rulings across states would be a high-value future MyCA data asset** — directly relevant to both this procedure's own conflicting-ruling detection and to general research quality across every other GST procedure in this project, since a ruling on classification/valuation/place-of-supply questions could refine or contradict prior research findings; flagged as a distinct data-integration opportunity rather than an applicability-layer gap per se.

## Sources

`../../01_raw_sources/gst/advance_ruling/SOURCES.md` (21 sources: 14 official/T1–T2, 7 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. The NAAAR reform's precise mechanics remain genuinely unsettled in the source literature itself. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific and most recent anchor is the NAAAR designation, effective April 2026.
