# IEC Application

Built from `../../02_extracted_knowledge/import_export/iec_application.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`.

## Procedure Metadata
- **Procedure ID:** PROC-IEC-001 (converts NOT STARTED placeholder)
- **Procedure name:** Importer-Exporter Code (IEC) Application
- **Compliance category:** Import/Export registration
- **Authority:** DGFT

## Applicability
- **Applicable entity types:** All (PAN-holding).
- **Applicability conditions:** Import or export of goods, unless exempt.
- **Trigger conditions:** Before first import/export.
- **Financial thresholds:** None identified.
- **State-specific / industry-specific:** None; sector licences separate.
- **Special cases:** Exemptions (personal use, certain government imports) — unverified.

## Legal Basis
- **Legal basis:** FT(D&R) Act 1992 s.7; FTP 2023; HBP Para 2.05.
- **Source documents:** Not opened (see SOURCES.md).

## Who Must Perform It
Proprietor / partner / director / authorised signatory with DSC or Aadhaar e-sign.

## Frequency
One-time; annual update.

## Deadline
Before import/export; annual update Apr–Jun (unverified).

## Prerequisites
- **Prerequisites:** Operative PAN; bank account.
- **Registrations:** PAN.

## Required Information
- **Business information:** Entity details, addresses, directors/partners, bank.
- **Financial information:** None.
- **Form fields:** DGFT IEC application.

## Required Documents
PAN, address proof, bank certificate/cancelled cheque, identity documents, DSC/e-sign.

## Step-by-Step Procedure
### Step 1 — Confirm PAN active and linked.
### Step 2 — Register/login on DGFT portal.
### Step 3 — Select Apply for IEC; enter entity details.
### Step 4 — Enter bank and management details.
### Step 5 — Upload documents.
### Step 6 — Pay fee (₹500, verify).
### Step 7 — E-sign and submit; download IEC.
### Step 8 — Register on ICEGATE/AD bank as needed.

## Official Portal
- **Portal:** DGFT — https://www.dgft.gov.in

## Payment
₹500 (unverified).

## Verification
IEC certificate downloadable; check status on DGFT.

## Records / Acknowledgement
- **Records:** IEC certificate, annual updates.
- **Acknowledgement:** Application reference, IEC.
- **Post-filing actions:** Annual update; ICEGATE.

## Exceptions
Exempt imports/exports (unverified list).

## Amendments / Corrections
Modification via portal; annual update.

## Penalties / Consequences
- **Late filing:** IEC deactivation risk for missing update (unverified).
- **Penalties:** FT(D&R) Act s.11 (unverified).

## Common Errors
PAN mismatch; wrong bank; missing annual update.

## Professional Escalation
Customs classification, export incentives, FEMA.

## Sources
- **Official:** DGFT (not opened).
- **Secondary:** commercial guides.

## Verification Status
- **Confidence level:** PARTIALLY VERIFIED.
- **Open questions:** see extracted file.

## Last Verified
- **Last verified date:** 2026-09-20.

## MyCA Extensions
**Data mapping:** import_export flag, PAN, bank = profile fields. **Gaps:** exemption list, service-exports treatment. Possible consolidation with PROC-IEC-002 (modification).

## RULE-EXTRACTION CANDIDATES
See extracted file.

## Expansion 2026-09-20 — Primary-source corrections from FTP 2023 / HBP 2023 (DGFT)

Sources opened this pass (official DGFT texts): FTP 2023 Chapter 2 (para 2.05) and HBP 2023 Chapter 2 (paras 2.07–2.15) — see `../../01_raw_sources/import_export/iec_update_annual_confirmation/SOURCES.md`. These **resolve items previously marked REQUIRES VERIFICATION**:
- **Mandatory scope:** IEC is mandatory for any export/import of **goods** unless exempt; for **export of services or technology** an IEC is necessary on the date of rendering services **for availing FTP benefits** (para 2.05(a)) — it is not a general precondition for service exports.
- **Exempt categories (HBP 2.07):** Central/State Government departments; personal-use imports/exports not connected with trade, manufacture or agriculture; Nepal/Bhutan/Myanmar consignments up to ₹25,000 CIF; China border-post consignments up to ₹1 lakh (Gunji/Namgaya Shipkila) or ₹2 lakh (Nathula); permanent IECs for specified categories; the exemption does not apply to SCOMET exports (except by Government departments).
- **Validity:** permanent unless suspended/cancelled; one IEC per PAN; covers all branches (HBP 2.10, 2.12).
- **Annual update:** April–June each year, or confirm "no change"; IEC is de-activated if not updated and re-activated on updation (FTP 2.05(d)–(e)) — see `IEC-Update-Annual-Confirmation.md` (`PROC-IEC-002`).
- **Modification:** within 30 days of a change (HBP 2.14(b)); new IEC within 30 days for PAN-changing succession (2.14(e)).
- **Application:** online in ANF 2A with fee and documents; IEC auto-generated and e-IEC downloadable; post-verification by Regional Authority (HBP 2.08). Fee ₹500 remains from an undated DGFT overview.
- **Confidence upgrade:** PARTIALLY VERIFIED → SUPPORTED for these points (primary policy/procedure text).

### RULE-EXTRACTION CANDIDATES (added)
IF goods import/export AND not exempt (HBP 2.07) → IEC required. IF services export AND seeks FTP benefits → IEC required on date of service. IF SCOMET export → IEC required even for otherwise exempt categories (except Government). Annual update rule: see PROC-IEC-002.
