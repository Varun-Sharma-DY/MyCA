# MCA Company Incorporation & Post-Incorporation Compliance (SPICe+)

Built from `../../02_extracted_knowledge/mca/company_incorporation.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-018 (new)
- **Procedure name:** Company Incorporation & Post-Incorporation Compliance (SPICe+)
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA), with linked EPFO/ESIC/GST/banking touchpoints.

## WHAT / WHY

The integrated SPICe+ process through which a new company is incorporated, obtaining DIN, PAN, TAN, GSTIN, EPFO, ESIC, and bank-account access in one bundled application — the originating event for every other MCA-domain procedure in this project.

## WHEN (Trigger)

The decision to form a new company. One-time, not recurring.

## WHAT INFORMATION IS REQUIRED

Proposed name(s); registered office address; subscriber and first-director details (DIN applications); MOA/AOA objects and structure; authorized/subscribed capital.

## WHAT DOCUMENTS ARE REQUIRED

SPICe+ (Parts A and B); AGILE-PRO-S; e-MOA; e-AOA; INC-9; subscriber identity/address proofs; registered-office proof.

## HOW — Step-by-Step

1. File **SPICe+ Part A** to reserve a name (valid 20 days).
2. Within that window, file **SPICe+ Part B** with AGILE-PRO-S, e-MOA, e-AOA, and INC-9.
3. Receive the **Certificate of Incorporation** (typically 7–10 working days), with PAN and TAN printed on it.
4. Track GSTIN (7–10 days post-COI, if opted), EPFO/ESIC numbers (1–3 days post-COI), and bank-account video-KYC contact.
5. Proceed immediately into the post-incorporation calendar: first auditor (30 days, `Auditor-Appointment-Resignation-ADT-1-ADT-3.md`), commencement of business (180 days, `Commencement-of-Business-INC-20A.md`), first board meeting (`Board-General-Meetings.md`).

## WHERE

MCA V3 portal (mca.gov.in), with linked outcomes at GST, EPFO, ESIC, and the empanelled bank.

## WHAT HAPPENS AFTER

The company exists as a legal entity and enters the full ongoing-compliance calendar documented across this project's `mca` domain.

## WHAT IF SOMETHING GOES WRONG

- **Part B not filed within the 20-day Part A window**: the name reservation lapses, requiring a fresh RUN/Part A application.
- **Document mismatches**: common rejection trigger (not exhaustively catalogued in this pass).
- **Missing the downstream INC-20A/auditor deadlines**: cross-referenced to those procedures' own consequences.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Object-clause drafting.
- Foreign-subscriber/foreign-director documentation.
- Complex capital-structure incorporations.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Part A → Part B 20-day window tracking | AUTOMATABLE | Given the Part A approval date. |
| Post-COI service-timeline tracking (GST/EPFO/ESIC/bank) | AUTOMATABLE | Given the COI date. |
| Name-availability/object-clause risk | PROFESSIONAL JUDGMENT REQUIRED | Rejection-prone without review. |
| Post-incorporation calendar aggregation | AUTOMATABLE, by cross-referencing sibling procedures | This procedure's calendar output should trigger `Commencement-of-Business-INC-20A.md` and `Auditor-Appointment-Resignation-ADT-1-ADT-3.md` automatically. |

## MyCA Applicability Connection

### Applicability level

**Entity-level, one-time, and the root event for the entire `mca` domain** — every other procedure's applicability ultimately depends on a company having gone through this one first.

### Genuine gaps discovered

1. **No structure treats incorporation as the trigger event that seeds every downstream MCA deadline** (auditor appointment, INC-20A, first board meeting) — this project's sibling procedures each compute their own deadlines from their own anchor dates, but nothing currently chains them from a single incorporation date.
2. **No structure models the PAN/TAN-on-COI mechanism** as distinct from the separate-application model used elsewhere in this project's income-tax domain — a data-capture difference for company entities specifically.
3. **No structure tracks the Part A 20-day reservation window** as a hard precondition for Part B.

## Sources

`../../01_raw_sources/mca/company_incorporation/SOURCES.md` (11 sources: 5 official/T1–T2, 6 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (5 items).

## Last Verified

- **Last verified date:** 2026-09-13 (initial draft research date — not a verification pass).
- **Source publication/update date:** MCA V2 discontinued 18 June 2025; SPICe+ is the current V3 incorporation mechanism.

## Expansion 2026-09-20 — Post-registration compliance sequencing (startup / new company); RULE-EXTRACTION CANDIDATES; Business Profile Gaps

Applies to the post-incorporation compliance chain across this procedure and `PROC-MCA-019` (INC-20A). Sources this pass: s.56(4) (CAIRR, opened), s.96 (CAIRR, opened), s.248 (TaxGuru, opened), Rule 2(1)(c) Deposit Rules (CAIRR, opened), INC-20A penalty search extracts. Startup India DPIIT recognition is a **separate procedure** (`PROC-DPIIT-001`, NOT STARTED) and is not covered here.

### Findings
- **Commencement declaration (INC-20A):** s.10A — 180 days from incorporation for companies with share capital incorporated on or after 2 Nov 2018; penalty ₹50,000 (company) and ₹1,000/day per officer capped ₹1 lakh (already in `PROC-MCA-019`; re-corroborated by search extracts, not primary text).
- **Strike-off consequence:** s.248(1) lets the Registrar initiate removal where a company has not commenced business within one year of incorporation, or has carried on no business for the two preceding financial years without dormant status (TaxGuru summary, opened). Also cited: subscribers not paying up within 180 days. So INC-20A default and non-commencement feed the STK-1 risk (reconciliation flagged as open in `PROC-MCA-019`).
- **Share certificates:** s.56(4) — certificates on incorporation/allotment within 2 months (CAIRR, opened) — closes the open item "Section 56's 2-month share-certificate requirement" in `company_incorporation.md`.
- **First AGM:** s.96 — within 9 months from close of the first financial year; no AGM needed in the year of incorporation if the first AGM falls within that window (CAIRR, opened). OPCs are excluded from s.96.
- **Startup funding via convertible notes:** Deposit Rules Rule 2(1)(c)(xviii) — convertible notes ≥₹25 lakh, single tranche, converted/repaid within 5 years are not "deposits" (CAIRR, opened) — see `PROC-MCA-017`.
- **Items identified but NOT researched in this pass (do not encode):** first board meeting timing; first auditor appointment (30 days, in `PROC-AUDIT-001`, secondary); ADT-1; DIR-2/MBP-1/DIR-8; INC-22A active-company tagging; bank account opening; GST/Shops/PT registrations (see their procedures).
- **Pending law:** Corporate Laws (Amendment) Bill 2026 (JPC report tabled 3 Aug 2026; not law) — proposes widening "small company" limits to ₹20 crore paid-up capital / ₹200 crore turnover (from ₹10 crore/₹100 crore) per PRS summary; relevant to small-company exemptions but NOT current law.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** date of incorporation; company type (private/public/OPC/section 8/small); has share capital (Y/N); incorporated on/after 2 Nov 2018; date of INC-20A filing; first financial year-end; commencement of business date; share-subscription payment status; shares issued (date).
**CONDITIONS:** IF company has share capital AND incorporated ≥2 Nov 2018 → INC-20A due 180 days from incorporation (s.10A). IF INC-20A not filed → penalty (₹50,000; ₹1,000/day/officer, cap ₹1 lakh). IF no commencement within 1 year → STK-1 exposure (s.248(1)). IF first FY closed → first AGM due within 9 months (not OPC). IF shares allotted at incorporation → certificates within 2 months (s.56(4)). IF convertible-note funding ≥₹25 lakh single tranche ≤5 years → outside "deposit" definition.
**OUTPUTS:** INC-20A filing and deadline; first-AGM deadline; certificate deadline; strike-off risk flag; escalation for strike-off notices.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Incorporation date and first FY end | Anchors 180-day/9-month clocks | MCA-018/019, MCA-015 | Yes | No | No | Yes |
| Share capital company (Y/N) and subscription payment date | INC-20A scope | MCA-019 | Yes | No | No | Yes |
| Business commencement date | s.248(1) one-year ground | MCA-019/005 | Yes | No | No | Yes |
| Startup funding instruments (convertible notes ≥₹25 lakh) | Deposit exemption | MCA-017 | Yes | **Yes** | **Yes** | Later |
| Whether DPIIT-recognised (future PROC-DPIIT-001) | Startup-specific reliefs (unresearched) | DPIIT, MCA-017 | Yes | No | No | Later |
