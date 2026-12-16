# Income Tax: PAN, TAN, Aadhaar & Core Taxpayer Identification Compliance

Built from `../../02_extracted_knowledge/income_tax/pan_tan_aadhaar_identification.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Central current-law finding

**The general PAN-Aadhaar linking deadline has already passed.** Any PAN not linked has been **inoperative since 1 January 2026**, blocking ITR filing, freezing bank-account operations, and triggering higher TDS/TCS withholding — reactivation requires a ₹1,000 statutory fee (Section 234H) and up to 30 working days.

## Procedure Metadata

- **Procedure ID:** PROC-PAN-001 (existing NOT STARTED placeholder, converted to DRAFTED — not a new ID; **CONSOLIDATES `PROC-TAN-001`**, "TAN Application (Form 49B)", into this single procedure)
- **Procedure name:** PAN, TAN, Aadhaar & Core Taxpayer Identification Compliance
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT (via Protean/NSDL and UTIITSL as authorized PAN/TAN issuing agencies).

## WHAT / WHY

The two foundational identification numbers every taxpayer/deductor needs — **PAN** (Section 139A, universal, Form 49A) and **TAN** (Section 203A, deductor-specific, Form 49B) — plus the mandatory **PAN-Aadhaar linking** overlay (Section 139AA), whose deadline has already passed for most PAN holders, with an inoperative PAN now a live, current-law risk rather than a hypothetical one.

## WHEN (Trigger)

PAN: at business/individual formation, or before any specified high-value transaction/return filing. TAN: before any person begins deducting or collecting tax at source. Aadhaar linking: an ongoing, now-overdue obligation for any PAN holder eligible for Aadhaar who has not yet linked.

## WHAT INFORMATION IS REQUIRED

For PAN: identity/address proof, date of incorporation/birth, entity type. For TAN: entity details, the responsible person's information. For Aadhaar linking: Aadhaar number (or enrolment ID).

## WHAT DOCUMENTS ARE REQUIRED

Form 49A (PAN) or Form 49B (TAN); proof of identity/address/incorporation as applicable; Aadhaar card/enrolment acknowledgment for linking.

## HOW — Step-by-Step

1. Apply for PAN via Form 49A (Indian citizens/entities) or Form 49AA (foreign citizens/entities) through Protean/NSDL or UTIITSL.
2. If the entity/individual will deduct or collect tax at source, separately apply for TAN via Form 49B.
3. Quote PAN on all ITRs, tax payments, and specified high-value transactions; quote TAN on all TDS/TCS returns, challans, and certificates.
4. **Check current PAN-Aadhaar linking status** — if unlinked and Aadhaar-eligible, the PAN is likely already inoperative (since 1 January 2026 for the general population).
5. If inoperative, pay the ₹1,000 statutory fee (Section 234H) and complete linking; allow up to 30 working days for reactivation before relying on the PAN for filing/transactions.
6. **For any change to already-allotted PAN/TAN details** (name, address, DOB, etc.): submit the "Changes or Correction in existing PAN Data" (PAN) or the parallel TAN correction request via Protean (NSDL)/UTIITSL, uploading supporting proof; physical proof (if not e-uploaded) must reach Protean within 15 days of the online application. Allow 10-15 working days for processing.

## WHERE

Protean (NSDL)/UTIITSL portals for PAN/TAN application; Income Tax Department e-filing portal for Aadhaar linking and inoperative-status checks.

## WHAT HAPPENS AFTER

A validly allotted and Aadhaar-linked PAN/TAN supports all downstream income-tax/TDS-TCS compliance in this project — filing, withholding, payment, and identification across every other procedure.

## WHAT IF SOMETHING GOES WRONG

- **TAN not obtained despite a deduction obligation, or an incorrect TAN quoted**: ₹10,000 penalty under Section 272BB.
- **PAN left unlinked to Aadhaar past the deadline**: PAN becomes inoperative — blocks ITR filing, freezes bank-account operations, triggers higher TDS/TCS withholding on the holder's transactions.
- **Reactivation delayed**: up to 30 working days even after paying the fee and linking — plan around this lag, do not assume instant reactivation.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any PAN reactivation dispute or delay beyond the stated window.
- NRI/foreign-entity PAN application nuances (Form 49AA).
- Any situation where an inoperative PAN has already caused a downstream compliance failure.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| PAN-Aadhaar linkage/inoperative-status check | AUTOMATABLE, given portal-integration access | No verified integration currently exists in this project — a high-value check given how many downstream procedures this project has already documented assume a valid, operative PAN. |
| TAN mandatory-quoting completeness check (returns/challans/certificates) | AUTOMATABLE | Cross-referenced to the TDS-domain procedures that already require TAN. |
| PAN/TAN application itself | USER-EXECUTED on the official portal | MyCA can prepare the application data, not submit autonomously, consistent with the standing GST-domain principle already established for GST payments/registrations. |
| PAN/TAN correction-request field selection, given a known data discrepancy | AUTOMATABLE (preparation) / USER-EXECUTED (submission) | MyCA can identify which fields differ from official records; submission and proof upload remain user-executed. |

## MyCA Applicability Connection

### Applicability level

**Foundational, universal prerequisite** — PAN is a precondition for essentially every other procedure in this project's income-tax domain; TAN for every deductor-side procedure. This is architecturally the most upstream dependency identified in the income-tax category so far.

### Genuine gaps discovered

1. **⚠️ No structure currently tracks a business's/individual's PAN operative-status** — given the inoperative-PAN risk is now LIVE current law (not hypothetical), this is arguably the single highest-value, lowest-effort check MyCA could add: a business assuming its PAN is fine could be silently blocked from filing or subject to higher withholding without realizing why.
2. **No structure distinguishes PAN (universal) from TAN (deductor-specific) applicability** at the entity-profile level — a business's need for TAN depends on whether it deducts/collects tax at source, a fact not currently modeled as a discrete profile attribute in this project.
3. **This procedure is the first genuinely foundational, prerequisite-layer procedure formally researched in the income-tax domain** — every other procedure in this project implicitly assumes PAN/TAN already exist; this closes that assumption gap.
4. **⚠️ No structure tracks whether a PAN/TAN's official-record details (name, address) match the business's own current records** — the correction-workflow expansion makes clear this is a genuinely actionable, automatable discrepancy check once both datasets exist.

## Sources

`../../01_raw_sources/income_tax/pan_tan_aadhaar_identification/SOURCES.md` (26 sources: 8 official/T1–T2, 18 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The PAN/TAN framework and PAN-Aadhaar inoperative-status consequences are well-corroborated, including a government-authorized-registrar-adjacent source. The Section 262 new-Act mapping is single-sourced and only generally framed. **⚠️ Expanded 2026-09-16**: PAN/TAN correction-request mechanics now documented. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16 (expanded; original draft 2026-09-16, same day).
- **Source publication/update date:** Varies; the PAN-Aadhaar inoperative-status finding is current as of the research date and should be periodically re-verified given CBDT's ability to issue new relief circulars at any time.

## Expansion 2026-09-20 — TAN core compliance: RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Duplicate check:** PROC-TAN-001 was already CONSOLIDATED into this procedure; no separate TAN procedure is created. TAN facts recorded above: application on Form 49B via Protean (NSDL)/UTIITSL; required before any person deducts or collects tax at source; TAN quoted on TDS/TCS returns, challans and certificates; ₹10,000 penalty (s.272BB) for failure to obtain TAN or quoting an incorrect TAN; corrections via the change/correction request. **Income-tax Act 2025 (effective 1 Apr 2026):** the extracted file records s.397(1) as successor of s.203A and s.397(2) of s.206AA (better corroborated) and s.262 as successor to ss.139A/139AA (single-sourced) — the section mapping for s.272BB is not established here; REQUIRES VERIFICATION. TAN and correction fee amounts were not confirmed. No new sources were opened in this pass.

### RULE-EXTRACTION CANDIDATES (TAN)
**INPUTS:** entity type; whether the entity deducts/collects tax (salary, contractor, rent, professional fees, TCS on sales, foreign remittance); existing TAN; PAN operative status.
**CONDITIONS:** IF entity deducts or collects tax at source → TAN required (Form 49B) before deduction. IF TAN missing/incorrect on TDS documents → ₹10,000 penalty (s.272BB; verify successor section). IF PAN inoperative → higher-rate withholding and filing blocks (PAN-Aadhaar overlay above). TAN is separate from PAN; a person who does not deduct/collect tax does not need TAN.
**OUTPUTS:** TAN application required; Form 49B; portal Protean/UTIITSL; TAN quoted in TDS returns/challans (links to TDS procedures); escalation for correction disputes.

### Business-profile gaps
| Missing input | Why | Depends | Entity/state-specific | Onboarding? |
|---|---|---|---|---|
| Does the business deduct/collect tax (which nature)? | TAN trigger | PAN-001, TDS/TCS procedures | Not state-specific | Yes |
| TAN number(s) and date allotted | Tracking | PAN-001, TDS | Per-branch possibility unresearched | Yes |
| Payroll flag / employee count | TDS on salary → TAN | PAN-001, TDS-014 | No | Yes |
| Foreign-remittance flag | s.195 / TCS deductor status | PAN-001, TDS-006 | No | Yes |
