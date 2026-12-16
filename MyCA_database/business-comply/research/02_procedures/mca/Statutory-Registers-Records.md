# MCA Maintenance of Statutory Registers & Records

Built from `../../02_extracted_knowledge/mca/statutory_registers_records.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-016 (new)
- **Procedure name:** Maintenance of Statutory Registers & Records
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA) — maintenance obligation, largely non-filing.

## WHAT / WHY

The obligation to maintain the statutory registers prescribed by the Companies Act — members (MGT-1), debenture holders (MGT-2), charges (CHG-7), directors and KMP (Section 170), loans/investments (MBP-2), interested-party contracts (MBP-4), and significant beneficial owners (BEN-3) — at the registered office, updated within 7 days of the relevant event.

## WHEN (Trigger)

Continuous. Each register is updated on the occurrence of its triggering event (a share allotment or transfer, a director change, a charge creation, an SBO declaration, a related-party contract), within **7 days**.

## WHAT INFORMATION IS REQUIRED

The underlying transactional data from the events themselves — allotment/transfer records, director particulars and their shareholdings, charge details, loan/investment details, related-party contract details, SBO declarations.

## WHAT DOCUMENTS ARE REQUIRED

The registers themselves (MGT-1, MGT-2, CHG-7, MBP-2, MBP-4, BEN-3, and the Section 170 register), duly authenticated.

## HOW — Step-by-Step

1. Identify which registers the company must maintain (all companies limited by shares maintain MGT-1; MGT-2 applies only where debentures/other securities have been issued; BEN-3 where SBOs exist).
2. On each triggering event, make the entry **within 7 days**, authenticated by a director, the company secretary, or a Board-authorised person.
3. Place **MBP-4 before the next Board meeting** and have it signed by all directors present.
4. Keep the registers at the registered office (Section 94 conditions for keeping them elsewhere were not researched in this pass).
5. Produce registers on inspection/demand.

## WHERE

At the company's registered office — not filed with the ROC.

## WHAT HAPPENS AFTER

The registers stand as the company's authoritative internal record and the source data for MGT-7/MGT-7A, DIR-12, CHG, and BEN-2 filings.

## WHAT IF SOMETHING GOES WRONG

- **Failure to maintain the Register of Members (Section 88)**: ₹50,000–₹3,00,000 on the company; ₹25,000–₹1,00,000 on each officer in default.
- **Registers out of step with filed data**: creates reconciliation risk against MGT-7, DIR-12, CHG and BEN-2 filings, since those draw on the same underlying facts.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Section 94 compliance where registers are kept away from the registered office.
- MBP-2/MBP-4 content determinations (Section 186 thresholds, related-party identification).
- Inspection demands or disputes.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| 7-day entry-deadline tracking | AUTOMATABLE | Given the triggering event date. |
| Register-of-members maintenance | AUTOMATABLE as a byproduct of allotment/transfer data | Cross-referenced to `Share-Allotment-Private-Placement-PAS.md`. |
| Register of directors/KMP | AUTOMATABLE as a byproduct of DIR-12 events | Cross-referenced to `Director-KMP-Appointment-Resignation-Changes.md`. |
| Register of charges (CHG-7) | AUTOMATABLE as a byproduct of CHG filings | Cross-referenced to `Charges-Creation-Satisfaction-CHG.md`. |
| MBP-4 board-signing step | NOT AUTOMATABLE — requires a physical/board act | Depends on the meetings calendar. |
| Electronic maintenance permissibility | REQUIRES VERIFICATION before building | Not researched; directly affects whether MyCA can host these registers at all. |

## MyCA Applicability Connection

### Applicability level

**Entity-level and continuous, with per-event 7-day sub-deadlines** — and, like `Board-General-Meetings.md`, a **non-filing obligation**, discharged by maintaining accurate records rather than submitting anything.

### Genuine gaps discovered

1. **The registers are the record layer beneath much of this domain** — members, directors, charges, and SBO data all already exist as inputs to filings researched separately. MyCA's highest-value approach is to maintain these registers **as a byproduct** of the transactional procedures, not as independent data entry. No structure currently models that shared-record relationship.
2. **Whether registers may be maintained electronically is unresearched** — this is a gating question for MyCA's own product role here, not merely a documentation gap.
3. **Section 94 (place of keeping) is unresearched** — relevant to any company whose records sit with an external professional, which is common for the SME segment this project targets.
4. **No small-company/OPC relaxation was established either way** — notable, since the two sibling procedures researched in this batch both carry small-entity concessions.

## Sources

`../../01_raw_sources/mca/statutory_registers_records/SOURCES.md` (13 sources: 7 official/T1–T2, 6 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (7 items), notably electronic maintenance and Section 94.

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** General current-law context; no specific recent amendment identified for these provisions in this pass.
