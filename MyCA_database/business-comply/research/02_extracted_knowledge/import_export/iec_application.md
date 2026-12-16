# IEC Application — Extracted Knowledge

Sources: `../../01_raw_sources/import_export/iec_application/SOURCES.md`. Procedure `PROC-IEC-001`. Confidence: **PARTIALLY VERIFIED** (official text not opened).

## What it is
A 10-character IEC issued by DGFT, in practice PAN-based, permitting a person to import or export goods (and services-related trade benefits).

## Legal basis
FT(D&R) Act 1992 s.7; Foreign Trade Policy 2023; Handbook of Procedures Para 2.05 (per prior research and secondary confirmation).

## Applicability
Any person importing/exporting goods from/to India, all entity types (proprietorship, partnership, LLP, company, trust, HUF). Exemptions exist (e.g., personal-use imports, certain government imports) — list not verified. Service exporters commonly need not obtain IEC for the service itself, but need it for goods/benefits — `REQUIRES VERIFICATION`.

## Prerequisites / identifiers
PAN of entity (IEC number = PAN-based; one IEC per PAN). Bank account (authorised dealer bank). Aadhaar-linked authentication of applicant/proprietor/partner/director (secondary). DSC or Aadhaar e-sign.

## Documents / data
PAN, proof of address/premises, bank certificate or cancelled cheque, applicant identity, DSC/e-sign, email & mobile.

## Process
DGFT portal → register/login → Apply for IEC → fill entity, addresses, bank, directors/partners → upload documents → pay fee → e-sign → IEC issued electronically (typically quick).

## Fee
₹500 (secondary; `REQUIRES VERIFICATION`).

## Validity / maintenance
Lifetime validity; **annual update/confirmation** of IEC details required during April–June each year (secondary; `REQUIRES VERIFICATION`); failure may deactivate IEC.

## Consequences
Importing/exporting without IEC violates FT(D&R) Act; customs clearance blocked (general); penalties under FT(D&R) Act s.11 — not verified.

## Interactions
Customs (ICEGATE registration), GST (LUT/refunds for exports), FEMA/AD bank code, Udyam, proprietorship commencement (`../other/proprietorship_business_commencement.md`).

## Professional boundary
Simple filing user-executable; customs classification/export incentives need customs broker/consultant.

## RULE-EXTRACTION CANDIDATES
- IF business imports or exports goods AND no exemption → IEC required.
- IEC key = PAN (one per PAN); IF PAN inoperative/unlinked → application blocked (dependency PROC-PAN-001).
- IF IEC exists → annual update window Apr–Jun (verify).
- IF exports and want GST refund/LUT → IEC dependency.
- Exemption class (personal use etc.) mutually exclusive with mandatory.

## Open questions (REQUIRES VERIFICATION)
Primary text of Para 2.05; fee; annual-update rule; exemptions; service-export position; modification procedure.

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
