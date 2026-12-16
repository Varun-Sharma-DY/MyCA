# MCA Company Strike-Off / Removal of Name (STK-2)

Built from `../../02_extracted_knowledge/mca/strike_off_stk2.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-005 (converts existing NOT STARTED placeholder)
- **Procedure name:** Company Strike-Off / Removal of Name (STK-2)
- **Compliance category:** MCA (Companies) — business closure
- **Authority:** Ministry of Corporate Affairs (MCA) / Registrar of Companies (ROC), via C-PACE.

## WHAT / WHY

The voluntary process by which a company applies to have its name removed from the register (effectively closing the company) under Section 248(2), where it has no liabilities, no pending litigation, and no active charges.

## WHEN (Trigger)

A company's decision to cease operations and formally close, where it meets the eligibility conditions.

## WHAT INFORMATION IS REQUIRED

Confirmation of no name change/registered-office shift/pending prosecution/active charges in the preceding 3 months; statement of accounts as of a date within 30 days of filing; director DIN status.

## WHAT DOCUMENTS ARE REQUIRED

STK-2 (application); STK-3 (indemnity bond, all directors); STK-4 (affidavit, all directors); STK-8 (CA-certified statement of accounts).

## HOW — Step-by-Step

1. Confirm all annual filings (AOC-4, MGT-7) are current and all statutory dues settled.
2. Confirm no charges remain open (`Charges-Creation-Satisfaction-CHG.md`) and no name/office change or prosecution occurred in the preceding 3 months.
3. Obtain STK-8 (CA-certified accounts, dated within 30 days of filing).
4. Have all directors sign STK-3 and STK-4.
5. File STK-2 (₹10,000 fee) on MCA V3 via one authorised director with an active DIN and DSC.

## WHERE

MCA V3 portal (mca.gov.in), routed to C-PACE.

## WHAT HAPPENS AFTER

On approval, the company's name is struck off and it ceases to exist as a legal entity, subject to the 20-year restoration window under Section 252.

## WHAT IF SOMETHING GOES WRONG

- **Active charge or pending prosecution discovered**: application blocked until resolved.
- **A director's DIN is deactivated** (`DIR-3-KYC.md`): STK-3/STK-4 still require that director's physical signature even if another director files STK-2 electronically.
- **Post-strike-off liability discovered**: may trigger restoration proceedings under Section 252.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- STK-8 statement-of-accounts certification (CA-only).
- Pending-liability/contingent-litigation assessment.
- Dormant-status-vs-strike-off decision.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| 3-month clean-lookback check (name/office/prosecution/charges) | AUTOMATABLE, given event-history data | Cross-referenced to `Company-Name-Change-RUN-INC-24.md`, `Registered-Office-Company-Details-Event-Based-Changes.md`, and `Charges-Creation-Satisfaction-CHG.md`. |
| Annual-filing-currency check | AUTOMATABLE | Cross-referenced to `AOC-4-Financial-Statements.md`/`MGT-7-MGT-7A-Annual-Return.md`. |
| Director DIN-active status | AUTOMATABLE, given portal access | Cross-referenced to `DIR-3-KYC.md`. |
| Statement of accounts (STK-8) | CA-ONLY, NOT AUTOMATABLE | Licensed-professional certification. |

## MyCA Applicability Connection

### Applicability level

**Entity-level, event-based, gated by a composite eligibility test drawing on nearly every other MCA procedure in this domain** — the 3-month clean-lookback and pre-filing checklist make this the most cross-dependent procedure researched in this domain: it cannot be correctly evaluated without current data from charges, name/office-change history, and annual-filing status.

### Genuine gaps discovered

1. **No structure aggregates the multi-procedure eligibility check** (charges, name/office-change history, annual-filing currency, statutory dues) into a single strike-off-readiness assessment.
2. **No structure distinguishes DIN-active status needed for electronic filing vs. physical-signature availability needed for STK-3/STK-4** — a subtle two-tier signature requirement.
3. **Dormant status (Section 455) is not modeled as an alternative decision branch** to strike-off.

## Sources

`../../01_raw_sources/mca/strike_off_stk2/SOURCES.md` (12 sources: 6 official/T1–T2, 6 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (5 items).

## Last Verified

- **Last verified date:** 2026-09-13 (initial draft research date — not a verification pass).
- **Source publication/update date:** MCA V2 discontinued 18 June 2025; C-PACE routing current.

## Expansion 2026-09-20 — Business-exit map; section 248(1) grounds; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Mapping / overlap (kept explicit):** "Closure / Strike-Off / Business Exit Compliance" is entity-type dependent. **This procedure covers company strike-off (s.248) only.** Other exit routes: LLP strike-off (`PROC-LLP-003`, DRAFTED); proprietorship closure (`PROC-CLOSURE-001`), partnership dissolution (`-002`), HUF partition (`-003`), society dissolution (`-004`), cooperative winding-up (`-005`) and foreign-office closure (`PROC-RBIFEMA-001`) are all still NOT STARTED and were **not** researched in this batch (not requested by name). Company voluntary winding-up/IBC liquidation and dormant status (s.455/MSC-1) are also not researched. Sources this pass: TaxGuru s.248 guides (opened), Bar & Bench and Lexology extracts (search only), `PROC-MCA-019`.

### Findings
- **s.248(1) — Registrar-initiated grounds (reported):** company not commenced business within one year of incorporation; not carrying on any business/operations for the two immediately preceding financial years **and** has not applied for dormant status under s.455; subscribers have not paid the subscription within 180 days of incorporation. Notice **STK-1** with a 30-day window to show cause, then public notice and removal (compulsory route STK-5/STK-6/STK-7 sequence per search extracts — not fully verified). Closes open question 1 partially.
- **s.248(2) — voluntary:** application **STK-2** after extinguishing all liabilities, supported by a special resolution or consent of 75% of members by paid-up capital; documents STK-3 (indemnity bond) and STK-4 (affidavit) — already in this file; TaxGuru adds an accounts statement (certified within 30 days), bank-closure statement, and **MGT-14 filed with the special resolution** (single source; not in the existing file → `REQUIRES VERIFICATION`), two 15-day windows to cure defects, and a 30-day objection period after public notice.
- **Ineligibility (unchanged):** in the 3 months before the application — name change, registered-office shift, property disposal, non-essential business activity — plus pending tribunal compromise/arrangement applications and insolvency/winding-up proceedings (consistent with the existing "3-month clean-lookback" rule).
- **Effect:** the company ceases to exist and cannot operate; **restoration** via Tribunal under s.252 (period not in opened sources) — open question 4.
- **Interaction with post-registration compliance:** INC-20A default and non-commencement create s.248(1) exposure (`Commencement-of-Business-INC-20A.md`).
- **Pending law:** Corporate Laws (Amendment) Bill 2026 (JPC report tabled 3 Aug 2026) — decriminalisation and civil penalties generally; no strike-off-specific change identified in the opened summaries. Not law.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** entity type; date of incorporation; commencement date; years without business activity; dormant status; liabilities outstanding (Y/N); member consent percentage; special-resolution date; events in the last 3 months (name change, office shift, asset disposal, business activity); pending proceedings (NCLT/insolvency/winding-up); pending annual filings; number of directors and signatory availability.
**CONDITIONS:** IF company AND liabilities extinguished AND 75% members/special resolution AND none of the 3-month events AND no pending proceedings → eligible for STK-2. IF no commencement within 1 year OR no business for 2 preceding FYs without dormant status → ROC-initiated STK-1 exposure. IF STK-3/STK-4 needed → all directors sign (existing). IF entity is not a company → different procedure (LLP-003, CLOSURE-001…005).
**OUTPUTS:** strike-off eligible (Y/N); forms STK-2/3/4 (+ MGT-14 unverified); fee (existing ₹10,000 — reduced CCFS-2026 rate unresolved); documents; escalation for restoration, tax/GST clearances, and non-company entities.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Business-activity status by FY (operating/nil) | s.248(1) grounds | MCA-005, MCA-019 | Yes | **Yes** (2 years) | No | Yes |
| Outstanding liabilities and open tax/GST/labour registrations | Eligibility and clean exit | MCA-005, GST/income-tax exit steps | Yes | No | No | Later |
| Events in the last 3 months (name/office/asset/business) | Ineligibility lookback | MCA-005, MCA-009/010 | Yes | No | **Yes** | Event log |
| Pending litigation/insolvency proceedings | Ineligibility | MCA-005 | Yes | No | No | Later |
| Intent to exit and exit route chosen | Routing across entity types | MCA-005, LLP-003, CLOSURE-* | Yes (per entity type) | No | No | Yes |
