# GST Registration of Casual Taxable Person (CTP) & Non-Resident Taxable Person (NRTP)

Built from `../../02_extracted_knowledge/gst/ctp_nrtp_registration.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Read this before anything else in this file

CTP and NRTP are **not ordinary permanent registrations** — both are inherently **time-bound (90 days + one extension)** and **payment-conditional** (registration itself does not issue until an advance tax deposit is made). CTP has an Indian business presence elsewhere; NRTP has none in India at all. **CTP files ordinary GSTR-1/GSTR-3B; NRTP files the dedicated GSTR-5** — do not conflate the two return tracks.

## Procedure Metadata

- **Procedure ID:** PROC-GST-050 (new)
- **Procedure name:** GST Registration of Casual Taxable Person & Non-Resident Taxable Person
- **Compliance category:** GST
- **Authority:** CBIC / GST Portal.

## WHAT / WHY

The special, time-bound registration track for entities making occasional taxable supplies in a jurisdiction where they have no ongoing business presence (CTP) or no Indian presence at all (NRTP). Exists to bring genuinely occasional/short-term suppliers into the GST net without forcing them into an ordinary indefinite-validity registration.

## WHEN (Trigger)

CTP: an Indian business plans occasional supply activity (e.g., trade fair, exhibition, short-term project) in a state where it holds no registration. NRTP: a foreign entity plans any occasional taxable supply into India.

## WHAT INFORMATION IS REQUIRED

- Estimated tax liability for the intended registration period (drives the mandatory advance deposit).
- CTP: PAN, mobile, email, State/UT of intended supply.
- NRTP: passport (self-attested copy), an India-resident authorized signatory with valid PAN.
- Intended activity period (bounds the 90-day validity request).

## WHAT DOCUMENTS ARE REQUIRED

CTP: Form GST REG-01 (Part A declarations). NRTP: Form GST REG-09 (at least 5 days before commencement), self-attested passport copy. Both: REG-11 for extension, if needed.

## HOW — Step-by-Step

1. Apply for registration (REG-01 for CTP; REG-09, ≥5 days ahead, for NRTP).
2. Receive a temporary reference number; make the **mandatory advance tax deposit** equivalent to estimated liability.
3. Registration certificate issues **only once** the deposit reflects in the Electronic Cash Ledger.
4. Conduct business within the 90-day validity window.
5. **CTP**: file ordinary GSTR-1/GSTR-3B for the period (no annual return required).
6. **NRTP**: file GSTR-5 (mechanics in `../GSTR-5.md`), with ITC restricted to imported goods only.
7. **If more time is needed**: file REG-11 before expiry, with a further advance-tax payment for the extension period.
8. **At/after registration-period conclusion**: file all outstanding returns, then apply for refund of unutilized advance-tax-deposit balance via "Refund of Excess Balance in Electronic Cash Ledger."

## WHERE

GST Portal (gst.gov.in) — registration, return filing, and refund application.

## WHAT HAPPENS AFTER

The registration naturally lapses at the end of its validity (with or without extension) — no separate cancellation action is needed the way it is for a permanent registration, though outstanding returns and the refund application still require action.

## WHAT IF SOMETHING GOES WRONG

- **Advance tax under-estimated**: a compliance gap requiring top-up payment.
- **Advance tax over-estimated**: ties up working capital until the post-period refund, which itself requires all returns to be filed first.
- **Extension not filed before expiry**: activity beyond the validity window without extension risks operating without valid registration.
- **NRTP claims ITC on local procurement or imported services**: not permitted — restricted to imported-goods ITC only.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Estimating the advance tax deposit accurately.
- Determining whether an activity genuinely qualifies as CTP vs. requires a full permanent registration.
- Any NRTP registration, given the cross-border coordination and documentation involved.
- Timing the REG-11 extension and its associated payment.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| 90-day validity/extension deadline tracking | AUTOMATABLE | Pure calendar computation, high-value given the payment-conditional extension requirement. |
| Advance-tax-deposit estimation | PROFESSIONAL JUDGMENT REQUIRED | Requires forecasting actual business activity for the period — not mechanically derivable. |
| CTP-vs-NRTP-vs-permanent-registration classification | PROFESSIONAL JUDGMENT REQUIRED / PARTIALLY AUTOMATABLE | Mechanical for clear cases (foreign entity = NRTP; domestic entity in another state = CTP); judgment-heavy at the margins. |
| Post-period refund-of-balance filing | AUTOMATABLE for data preparation; USER CONFIRMATION REQUIRED for submission | Consistent with MyCA's standing role. |
| NRTP ITC-restriction application | AUTOMATABLE, given accurate procurement-source classification | Deterministic once it's known whether ITC relates to imported goods vs. local/imported-service procurement. |

## MyCA Applicability Connection

### Applicability level

**Temporary-state / event-level** — explicitly not an ordinary permanent-registration business-level fact. This is the first procedure in this project's research to be modeled as a genuinely **time-bound registration state** with its own lifecycle (application → payment-conditional issuance → 90-day window → optional payment-conditional extension → natural lapse → post-lapse refund), distinct from both the event-level enforcement procedures (Demand/Adjudication, Appeals, etc.) and the ordinary permanent registrations researched elsewhere.

### Genuine gaps discovered

1. **No BP question or applicability structure currently models a temporary/time-bound registration state at all** — every other registration-related fact in this project assumes a permanent, ongoing GSTIN. This procedure exposes a genuinely new applicability shape: a registration with its own built-in expiry and payment-conditional extension, requiring date-driven state tracking distinct from any deadline-tracking pattern used elsewhere.
2. **No BP question captures whether a business ever engages in short-term, out-of-state, or cross-border occasional supply activity** — the triggering fact for this entire procedure.
3. **The CTP-vs-NRTP boundary itself (Indian presence elsewhere vs. no Indian presence at all) is a classification MyCA would need to make reliably** to route a user to the correct sub-track (ordinary returns vs. GSTR-5, unrestricted vs. restricted ITC) — a meaningful new applicability-engine requirement.

## Sources

`../../01_raw_sources/gst/ctp_nrtp_registration/SOURCES.md` (26 sources: 8 official/T1–T2, 18 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; core Section 27 framework appears structurally unchanged, no specific 2024-2026 amendment identified in this pass.

## Expansion 2026-09-20 — CTP vs NRTP vs ordinary registration; extension cap resolved; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Mapping:** this is the existing procedure (`PROC-GST-050`); NRTP returns are in `GSTR-5.md` (PROC-GST-012) and the advance-deposit refund in `GST-Refunds.md`; **expanded, not duplicated**. Sources this pass: official GST portal FAQ "Registration by Non-Resident Taxable Person" (Tier 2, opened); search extracts for Rule 13/REG-09/REG-11 (IndiaFilings, TaxGuru, Tax2Win, RegisterKaro); GST Council flyer on CTP (PDF located, **not readable**).

### Findings
- **CTP vs NRTP vs ordinary:** an ordinary registrant has a fixed place of business in the State and needs registration only above the threshold (existing GST registration procedures). A **casual taxable person** occasionally supplies in a State where it has no fixed place of business and must register **before** starting (no threshold); an **NRTP** occasionally supplies in India without a fixed place of business or residence in India. Both use the s.27 advance-deposit mechanism and time-limited registration.
- **Timing:** apply **at least 5 days before** commencement of business (official FAQ for NRTP; extracts for CTP).
- **Forms:** NRTP — **GST REG-09** (official FAQ); CTP — standard registration form REG-01 per existing file (extracts vary); **OIDAR** non-resident providers supplying to non-taxable online recipients use **REG-10** (extracts) and are a different regime (not NRTP).
- **Official FAQ prerequisites (NRTP):** an **authorised signatory in India** with valid PAN, Indian mobile and email; **PAN is not mandatory for the NRTP itself** — PAN/passport/TIN or a unique government identification number is used; a place of business in the registration State is mandatory; bank details on the Bank tab made optional from 27 Dec 2018.
- **Advance deposit:** tax in advance on the estimated liability for the registration period; no fixed minimum (official FAQ); temporary reference number and certificate only after the deposit (existing file).
- **Validity and extension (resolves the open verification item):** valid for the period specified in the application **or 90 days from the effective date, whichever is earlier**; **extension only once, for a further 90 days**, by application in **Form GST REG-11** with further advance tax (official FAQ; multiple extracts) — a maximum of 180 days in total. Existing statement of an unverified "commonly cited" cap is now supported by the official FAQ.
- **Returns and after:** NRTP files **GSTR-5** (existing); CTP returns per existing file; balance of the advance deposit is refundable after settlement (existing file, cross-ref `GST-Refunds.md`). Amendment and cancellation mechanics for CTP/NRTP and the interaction with REG-16/GST cancellation were **not** researched.
- **Finance Bill 2025/2026 changes:** search extracts show no change to s.27 in the 2025 GST amendments (penalty pre-deposit, ITC distribution, SEZ/FTWZ provisions changed) — `REQUIRES VERIFICATION` for later notifications.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** supplier's residence/presence (India resident vs non-resident); fixed place of business in the State (Y/N); occasional supply nature; State of supply; expected duration; estimated turnover/tax for the period; authorised signatory in India (PAN, mobile, email); PAN/passport/TIN of NRTP; type of supply (goods/services; OIDAR to non-taxable persons).
**CONDITIONS:** IF supplies taxable goods/services occasionally in a State without a fixed place of business AND resident → CTP. IF non-resident with no fixed place of business/residence in India → NRTP. IF OIDAR to non-taxable online recipients → REG-10 regime. IF CTP/NRTP → apply ≥5 days before commencement; advance deposit of estimated tax; certificate valid the lesser of requested period or 90 days; extend once by 90 days (REG-11) with further deposit. IF NRTP → authorised signatory in India required; PAN of NRTP not mandatory. IF registration ends → refund of unutilised advance balance.
**OUTPUTS:** registration type; form (REG-09 / registration form for CTP / REG-10 / REG-11); advance deposit amount; validity and expiry date; returns (GSTR-5 for NRTP); refund of balance; escalation for estimating deposit and multi-State events.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Existing GST registrations by State (fixed places of business) | CTP need (no fixed place in the State) | GST-050, GST registration procedures | Yes | No | **Yes** (event in a new State) | Yes |
| Planned temporary events/exhibitions/events in other States (dates, expected sales) | CTP trigger and deposit | GST-050 | Yes | **Yes** (estimated tax) | **Yes** | Event log |
| Non-resident supplier status and India presence | NRTP/OIDAR classification | GST-050, GST-012 | Yes | No | No | Later |
| Authorised signatory in India (PAN, mobile, email) | NRTP registration | GST-050 | Yes | No | No | Later |
| CTP/NRTP registration validity dates and extension used | Expiry tracking | GST-050 | Yes | No | **Yes** | Yes |
