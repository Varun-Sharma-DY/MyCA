# MCA DIR-3 KYC & Related Annual Compliance

Built from `../../02_extracted_knowledge/mca/dir3_kyc.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ No longer annual — now triennial, effective 31 March 2026

Director KYC shifted from an annual to a once-every-three-years obligation (30 June deadline) via a December 2025 rule amendment, officially confirmed by a PIB press release. Do not tell users this is due every 30 September — that described the now-superseded regime.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-004 (converts existing NOT STARTED placeholder)
- **Procedure name:** DIR-3 KYC & Related Director-KYC Compliance
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA).

## WHAT / WHY

The obligation for every DIN-holder to confirm/update their KYC particulars with the MCA — now once every third consecutive financial year (by 30 June), rather than annually, following the December 2025 Rule 12A amendment.

## WHEN (Trigger)

Every DIN-holder as of 31 March of a financial year, once every third consecutive financial year (routine reconfirmation); or within 30 days of any change to KYC particulars (email/mobile/address), regardless of where the director sits in their triennial cycle.

## WHAT INFORMATION IS REQUIRED

DIN; current KYC particulars (name, address, email, mobile, PAN/passport); whether any particulars have changed since the last filing.

## WHAT DOCUMENTS ARE REQUIRED

DIR-3 KYC (full form, for first-time filers or those with changed particulars) or DIR-3 KYC-WEB (simplified reconfirmation, no changes).

## HOW — Step-by-Step

1. Determine where the director sits in their individual triennial cycle (transitional mechanics not fully resolved in this pass — professional input recommended for edge cases).
2. If particulars are unchanged and the triennial reconfirmation is due: file DIR-3 KYC-WEB.
3. If particulars have changed (at any point, not only at the triennial checkpoint) or this is a first-time filing: file the full DIR-3 KYC form within 30 days of the change.
4. If a deadline is missed: pay the ₹5,000 penalty to reactivate the DIN via the DIR-3 KYC e-form.

## WHERE

MCA V3 portal (mca.gov.in).

## WHAT HAPPENS AFTER

The DIN remains active, allowing the director to sign MCA filings (AOC-4, MGT-7, DIR-12, INC-22, etc.).

## WHAT IF SOMETHING GOES WRONG

- **Missed deadline**: DIN deactivated automatically; ₹5,000 penalty to reactivate.
- **Deactivated DIN**: the director cannot sign any MCA form requiring their digital signature — blocking every other filing dependent on that director, a significant cascading consequence.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Determining a specific director's individual triennial-cycle due date during the transition period.
- Any DIN-deactivation/reactivation dispute.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Change-of-particulars detection | AUTOMATABLE | Given a stored prior-filing baseline to compare against. |
| Triennial-cycle due-date computation | PROFESSIONAL JUDGMENT REQUIRED / MUST COME FROM OFFICIAL RECORDS during the transition | The exact per-director starting point for the new cycle is not yet fully reconciled from available sources. |
| DIN-active-status check | AUTOMATABLE, given portal-integration access | No verified integration currently exists in this project, consistent with the general pattern flagged elsewhere. |

## MyCA Applicability Connection

### Applicability level

**Taxpayer-level (per-director), with a genuinely new triennial-cycle-tracking requirement** — this is now a multi-year, per-individual stateful tracking problem rather than a simple annual reminder, a materially different data-model shape from the old annual regime this project's prior context (`ENTITY_TYPES.md`) still describes.

### Genuine gaps discovered

1. **No structure tracks each director's individual position within their triennial cycle** — the foundational data point this entire procedure now depends on, and a genuinely new kind of multi-year per-person state this project has not previously needed to model at the individual-director level.
2. **No structure flags DIN-deactivation as a blocking precondition** for every other MCA filing requiring that director's signature — a cross-procedure dependency this domain's other four procedures (AOC-4, MGT-7, Director/KMP Changes, Registered Office/Event-Based Changes) all implicitly rely on.
3. **This project's own `00_master/ENTITY_TYPES.md` reference material describes DIR-3 KYC as an annual obligation** — now outdated as of the 31 March 2026 rule change; worth flagging for that file's own future update, though this task does not modify it directly per the instruction not to touch `01_applicability/` or other reference files beyond the designated research locations.

## Sources

`../../01_raw_sources/mca/dir3_kyc/SOURCES.md` (16 sources: 6 official/T1–T2, 10 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The triennial shift is confirmed by an official PIB press release, among the strongest-sourced findings in this project's MCA research. No conflict logged. See extracted-knowledge Open Questions (4 items), notably the transitional cycle-counting mechanics.

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** Rule 12A amendment notified 31 December 2025, effective 31 March 2026.

## Expansion 2026-09-20 — Director KYC / DIN triennial transition; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

Sources this pass (all secondary, opened): TaxUpdate India (DIR-3 KYC due 30 June 2026), TaxGuru (KYC once in 3 years w.e.f. 31 March 2026). MCA notification G.S.R. 943(E) dated 31 Dec 2025 (Companies (Appointment and Qualification of Directors) Amendment Rules, 2025) is cited by both but **not opened**.

### Findings (partly answers open question 1)
- **Cycle:** amended Rule 12A(1): every DIN holder files on or before **30 June of the immediately following every third consecutive financial year** (previously annual by 30 Sept). Only **DIR-3 KYC-Web**; offline forms discontinued (TaxGuru).
- **Applicability test:** directors holding a DIN as of 31 March of the relevant FY; DINs allotted after 31 March begin their cycle the next year (TaxGuru).
- **Transition (reported):** directors who filed KYC for FY 2024-25 under the old annual regime have their next deadline 30 June 2028 (TaxGuru; TaxUpdate says those who filed in Sept 2025 with unchanged details need not file until 2028). Due 30 June 2026 (already passed as of Sept 2026): first-time filers (DIN allotted by 31 Mar 2026, not yet filed), directors whose cycle falls in 2026, deactivated DINs needing reactivation (TaxUpdate).
- **Event-based update:** change in mobile number, email or residential address → separate DIR-3 KYC-Web within 30 days, independent of the cycle (Rule 12A(2), both sources).
- **Consequence:** DIN deactivation on default (cannot sign MCA filings or join new boards); reactivation fee ₹5,000 (TaxUpdate, Treelife via search). TaxGuru says late-fee guidance under the revised framework was "pending" → see conflict `../../05_conflicts_and_review/conflicts/dir3_kyc_transition_and_reactivation_fee.md`.
- MCA has not (per TaxUpdate) issued clarification on all transition scenarios.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** DIN number and allotment date; last DIR-3 KYC filing FY; DIN status (active/deactivated); change events (mobile/email/address) with dates; number of directors; other-company directorships (each director files once per DIN, not per company).
**CONDITIONS:** IF DIN held on 31 March of FY X AND FY X is the third consecutive FY after last filing → due 30 June of FY X+1. IF DIN allotted after 31 March → cycle starts next year. IF last KYC for FY 2024-25 → next due 30 June 2028 (reported). IF change in mobile/email/address → 30 days. IF default → deactivation; reactivation via DIR-3 KYC-Web with ₹5,000 fee (fee status unresolved).
**OUTPUTS:** action DIR-3 KYC-Web; frequency triennial + event-based; deadline; escalation for deactivated DIN/transition ambiguity; downstream: director cannot file/authorise filings (link MCA-008, MCA-020 s.164(2) disqualification, not re-researched).

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Each director's DIN, allotment date, last KYC year | Cycle computation | MCA-004, MCA-008 | Yes (per person) | No | No | Yes |
| DIN status (active/deactivated) | Ability to sign filings | MCA-004 | Yes | No | No | Yes |
| Director contact changes with dates | 30-day event clock | MCA-004 | Yes | No | **Yes** | Event log |
| Non-Indian/foreign director flag | KYC route differences (unresearched) | MCA-004 | Yes | No | No | Later |
