# MCA Registered Office, Company Details & Event-Based Changes

Built from `../../02_extracted_knowledge/mca/registered_office_event_changes.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Scope: registered-office change only

This procedure researched registered-office change (INC-22/23/28, MGT-14) in depth. Company name change, MOA/object-clause alteration, authorized-capital changes, and private-to-public conversion — all conceptually part of this task's broad topic title — were NOT researched in this pass. Treat this procedure as covering registered-office change specifically, not the full breadth of "company details & event-based changes."

## Procedure Metadata

- **Procedure ID:** PROC-MCA-009 (new)
- **Procedure name:** Registered Office Change (INC-22 and Escalation Tiers)
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA) / Registrar of Companies (ROC) / Regional Director.

## WHAT / WHY

The obligation to notify the ROC of a registered-office change, via Form INC-22, with the approval requirement escalating (board resolution → special resolution → special resolution + Regional Director approval) depending on how far the move crosses city/ROC/state boundaries.

## WHEN (Trigger)

Any change of the company's registered office address.

## WHAT INFORMATION IS REQUIRED

Old and new addresses; whether the move crosses city, ROC-jurisdiction, or state boundaries (determines the applicable tier); resolution type obtained.

## WHAT DOCUMENTS ARE REQUIRED

Latest utility bill (≤2 months old); ownership/rent proof with NOC; photograph of the premises with the name board; board or special resolution as applicable; for Tier 3/4, INC-23/INC-28 and Regional Director approval documentation.

## HOW — Step-by-Step

1. Classify the move into its tier: same city/town/village (Tier 1); different city, same state/ROC (Tier 2); different ROC, same state (Tier 3); inter-state (Tier 4).
2. Obtain the required approval: board resolution (Tier 1); special resolution via MGT-14 (Tier 2+); Regional Director approval via INC-23/INC-28 (Tier 3/4).
3. File INC-22 within 30 days of the address change or the approving resolution.
4. Attach the required documents, including the GPS-tagged/name-board photograph.

## WHERE

MCA V3 portal (mca.gov.in); Regional Director approval processed separately for Tier 3/4.

## WHAT HAPPENS AFTER

The registered office is updated in the company's public MCA record.

## WHAT IF SOMETHING GOES WRONG

- **Late filing**: additional fee (exact current structure not independently confirmed in this pass).
- **Wrong tier/approval obtained**: filing rejection; common rejection reasons include mismatched documents and unclear premises photographs.
- **Tier 3/4 without Regional Director approval**: the change is not validly effected.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any Tier 3/4 (inter-ROC or inter-state) change, given the Regional Director approval process.
- Special-resolution drafting and shareholder-approval compliance.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Tier classification (city/ROC/state boundary check) | AUTOMATABLE | Given old and new addresses and a jurisdiction-mapping reference. |
| INC-22 due-date tracking (30 days) | AUTOMATABLE | Given the event/resolution date. |
| Resolution-type determination | AUTOMATABLE, given the tier classification | A direct rule lookup once the tier is known. |
| Regional Director approval process (Tier 3/4) | PROFESSIONAL JUDGMENT REQUIRED / NOT AUTOMATABLE | A regulatory approval process outside MyCA's own data. |

## MyCA Applicability Connection

### Applicability level

**Event-based, entity-level, with a jurisdiction-distance-gated approval tier** — a genuinely new applicability pattern in this project: the compliance burden itself scales with a geographic/administrative-boundary fact (city vs. ROC vs. state), not merely a monetary threshold as in most other procedures researched to date.

### Genuine gaps discovered

1. **No structure maps addresses to ROC jurisdictions** — the foundational fact needed to distinguish Tier 2 from Tier 3.
2. **No structure tracks registered-office-change events as first-class, dated facts** — needed for the INC-22 30-day deadline, the same gap pattern as `Director-KMP-Appointment-Resignation-Changes.md`.
3. **The broader "company details & event-based changes" scope named in this task was not fully researched** — a genuine, explicitly-flagged content gap (not merely a data-model gap) that should inform a future research task if MyCA needs to cover name changes, MOA alterations, or capital changes.

## Sources

`../../01_raw_sources/mca/registered_office_event_changes/SOURCES.md` (13 sources: 5 official/T1–T2, 8 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items), notably the broader-scope research gap.

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** General current-law context; no specific recent amendment date identified for this procedure's core provisions in this pass.

## Expansion 2026-09-20 — Registered office: verification, change tiers, display, consequences; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

Sources this pass (CAIRR reproductions, opened): s.12, s.13, Rule 25 of the Companies (Incorporation) Rules 2014; search extracts for Rules 26–28, INC-22/INC-23. Tier structure already in this file (INC-22 / INC-23 / INC-28) is confirmed; the items below add timelines, documents and consequences.

### Findings
- **s.12:** the company must have a registered office from the 15th day of incorporation, capable of receiving and acknowledging communications and notices; **verification within 30 days of incorporation** through INC-22 (revised January 2023) with supporting documents. **Notice of change within 15 days of the change** with similar verification (per the s.12 reproduction).
- **Change tiers (as reported):** (1) within the same city/local limits and within the same ROC jurisdiction — Board decision and INC-22 notice; (2) within the same State but to a different ROC jurisdiction — Regional Director confirmation is required (approval within 30 days, registered within 60 days per the reproduction; forms per existing file); (3) from one State/UT to another — alteration of the MOA by special resolution and **Central Government approval under s.13(4)** (delegated per existing file), with creditor notification and advertisement of at least 14 days in a vernacular and an English newspaper (reproduction); the Central Government has 60 days to process such applications and must be satisfied that debts are discharged or secured. **The exact resolution type for tiers (1) and (2), and which Rule 26/27/28 timelines apply, are `REQUIRES VERIFICATION` beyond the existing file.**
- **Bar on shifting:** not allowed if any inquiry, inspection, investigation is initiated or a prosecution is pending against the company (search extract of Rule 28).
- **Verification documents (Rule 25):** registered title documents in the company's name; notarised lease/rent agreement with rent receipts not older than one month; authorisation from the owner/occupant with proof of ownership; utility bill (telephone, gas, electricity etc.) not older than two months.
- **Physical verification:** the Registrar may verify the office in the presence of two independent local witnesses with photographs; suspected inactive/non-existent offices trigger this.
- **ACTIVE tagging (INC-22A):** companies incorporated before 31 Dec 2017 had to file ACTIVE particulars by 25 April 2019; non-compliant companies are restricted from filing certain changes (director appointments, capital changes, registered-office changes, amalgamations) — a filing-eligibility check for this and other MCA procedures.
- **Late filing:** higher additional fees apply where INC-22 is delayed two or more times within 365 days (search extract).
- **Display:** name and registered-office address on premises/business letters; s.12 penalty reported as ₹1,000 per day up to ₹1 lakh (single reproduction; `REQUIRES VERIFICATION`).
- **Effect:** for State-to-State shifts the alteration takes effect only after registration (s.13).

### RULE-EXTRACTION CANDIDATES
**INPUTS:** incorporation date; current and proposed address; city/local limits; ROC jurisdiction (current and proposed); State; pending inquiries/prosecutions; company type; ACTIVE status; verification documents available (title/lease/utility); prior late INC-22 filings in 365 days.
**CONDITIONS:** IF incorporation date +30 days → INC-22 verification due. IF address changes → notice within 15 days (s.12 reproduction). IF new ROC jurisdiction within same State → Regional Director confirmation. IF new State → MOA alteration by special resolution + Central Government (RD) approval + newspaper advertisement ≥14 days + creditor arrangements. IF any inquiry/inspection/investigation/prosecution pending → shift not allowed. IF ACTIVE not complied (pre-2018 companies) → change filings restricted. IF repeated late INC-22 within 365 days → higher additional fee.
**OUTPUTS:** tier determination; forms (INC-22, INC-23, INC-28 per existing file, MGT-14); approvals; notices/advertisements; documents; deadlines; escalation for inter-State shifts and pending proceedings.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Registered-office address, ownership/lease status and document set | Verification | MCA-009, MCA-018 | Yes | No | No | Yes |
| ROC jurisdiction per address (mapped) | Tier decision | MCA-009 | Yes | No | No | Derived |
| Pending inquiries/prosecutions/litigation | Bar on shifting | MCA-009, MCA-005 | Yes | No | No | Later |
| Proposed new address and reason/timing | Event trigger | MCA-009 | Yes | No | **Yes** | Event log |
| ACTIVE (INC-22A) status | Filing eligibility | MCA-009 and other MCA | Yes | No | No | Later |
| Lenders/charge-holders (creditor notices) | Inter-State shift | MCA-009, MCA-006 | Yes | No | No | Later |
