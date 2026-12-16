# GST Registration

Built from `../../02_extracted_knowledge/gst/gst_registration.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`, matching the same two additions already established for `GSTR-3B.md` (Data Source Mapping) and `PROCEDURE_SCHEMA.md` (Amendments / Corrections) — no further structural changes made.

## Procedure Metadata

- **Procedure ID:** PROC-GST-001 (per `../PROCEDURE_RESEARCH_STATUS.md`)
- **Procedure name:** GST Registration (New Registration)
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central) and state GST departments — GSTN operates the filing portal.

## Applicability

- **Applicable entity types:** All 12 entity types in `../../00_master/ENTITY_TYPES.md` — GST registration applicability is driven by business activity/turnover/category, not by legal entity type as such (though entity type determines *how* the application is filled — e.g., which "constitution of business" option is selected, and who serves as authorized signatory).
- **WHAT is GST registration:** The process by which a business/person becomes a recognized taxable person under the GST regime, obtaining a GSTIN that authorizes it to collect and remit GST and claim input tax credit.
- **WHO needs it / WHEN mandatory:**
  - Threshold-crossing suppliers (₹40 lakh goods / ₹20 lakh services in normal-category states; ₹20 lakh goods / ₹10 lakh services in special-category states, subject to the state-specific elections flagged below).
  - Anyone falling into a Section 24 compulsory category regardless of turnover: inter-state supply, casual taxable persons, reverse-charge payers, e-commerce operators collecting TCS (and, subject to a turnover carve-out, suppliers via such operators), non-resident taxable persons, TDS deductors under GST, agents supplying on behalf of others, Input Service Distributors.
  - Full detail: `../../02_extracted_knowledge/gst/gst_registration.md`'s Applicability section.
- **WHEN optional:** Below the Section 22 threshold and outside every Section 24 category, registration is elective under Section 25(3) (voluntary registration).
- **Non-applicability:** Persons exclusively supplying wholly-exempt/non-taxable goods or services (Section 23); agriculturists, to the extent of produce from cultivation.
- **Relevant financial thresholds:** ₹40L/₹20L (normal states) and ₹20L/₹10L (special-category states, disputed list — see below), by goods/services split.
- **State-specific considerations:** Special-category-state threshold elections — **see the formally logged, unresolved conflict**: `../../05_conflicts_and_review/conflicts/gst_special_category_states_threshold.md`. Do not treat any single state list as confirmed-current without further verification.
- **Industry-specific considerations:** E-commerce (Section 9(5), TCS-related nuances); none else specifically identified in this pass.
- **Special cases:** Casual taxable persons and non-resident taxable persons follow a materially different, time-bound registration track (advance tax deposit, 90-day validity) rather than the standard indefinite-validity registration.

## Legal Basis

Sections 22, 23, 24, 25, 27 (implied), 29, 30 (implied), 52, and 122 of the CGST Act, 2017; Rules 8–13, 19–23, and 21A of the CGST Rules, 2017; Notification No. 10/2019–Central Tax. Full citation detail and confidence per-provision: `../../02_extracted_knowledge/gst/gst_registration.md`'s Legal Basis section — several Rule/Section numbers there are marked `REQUIRES VERIFICATION` because they were inferred from consistent secondary usage rather than independently confirmed against primary text.

## Who Must Perform It

The applicant business itself, through its authorized signatory (director/designated partner/proprietor/karta/trustee per entity type — cross-reference `../../00_master/ENTITY_TYPES.md`'s "Key responsible persons"), who submits and digitally signs (DSC/EVC) the application.

## Frequency

One-time (not a recurring filing) — though casual taxable person / non-resident taxable person registrations are inherently time-bound and may need to be repeated or extended for each occasion of taxable activity.

## Deadline

Within 30 days of becoming liable to register (standard case). Effective date of registration is backdated to the liability-trigger date if applied for within that 30-day window; otherwise effective only from the date of actual grant. CTP/NRTP: apply before commencing the relevant activity (a specific "5 days prior" figure was found in this research but **not independently confirmed — REQUIRES VERIFICATION**, so not asserted here as settled).

## Prerequisites

- **Prerequisites:** PAN of the entity (and proprietor, for a proprietorship); valid mobile number and email for OTP verification; for CTP/NRTP, an estimate of tax liability to compute the advance deposit; depending on risk-based portal selection, Aadhaar of the authorized signatory/promoter for e-KYC or biometric authentication.
- **Required registrations:** PAN (`../../00_master/REGISTRATION_UNIVERSE.md` §1) is the only true prerequisite *registration* — GST registration is itself usually one of the earliest registrations a business obtains, not dependent on holding others first.

## Required Information

- **Required business information:** Legal/trade name, constitution of business, state/jurisdiction, principal and additional places of business, nature of business activity, promoter/partner/director details, authorized signatory details.
- **Required financial information:** Estimated/actual aggregate turnover; for CTP/NRTP, estimated tax liability for the registration period.
- **Required fields/information:** The REG-01 form has ten tabs (Business Details, Promoter/Partners, Authorized Signatory, Authorized Representative, Principal Place of Business, Additional Places of Business, Goods and Services, State Specific Information, Aadhaar Authentication, Verification) — field-by-field detail within each tab was not researched in this pass, consistent with the "no step-by-step filing instructions yet" scope boundary for this phase.

## Required Documents

- **Required documents:** PAN card; photographs of promoters/partners/proprietor/authorized signatory; proof of constitution of business (per entity type); proof of principal (and additional) place(s) of business; identity/address proof for the business and authorized signatory; bank account proof (passbook/statement copy); authorization form for the authorized signatory.
- **Required forms:** Form GST REG-01 (standard applicants); Form GST REG-09 (non-resident taxable persons); Form GST REG-11 (CTP/NRTP validity extension).

## Step-by-Step Procedure

High-level only, per this task's scope boundary:

### Step 1
Access the GST Portal and begin a new registration; complete Part A of Form GST REG-01 — PAN, mobile number, email, state/UT.

### Step 2
Verify mobile number and email via OTP; upon PAN verification, a Temporary Reference Number (TRN) is generated.

### Step 3
Log in using the TRN and complete Part B of Form GST REG-01 — business details, promoters/partners, authorized signatory, principal/additional places of business, goods/services, bank details, state-specific information.

### Step 4
Upload supporting documents (see Required Documents).

### Step 5
Complete Aadhaar authentication if prompted; if flagged for biometric verification, attend a GST Suvidha Kendra for biometric authentication and in-person document verification.

### Step 6
Submit the application using DSC or EVC; an acknowledgement issues in Form GST REG-02.

### Step 7
The proper officer reviews the application — approves it, raises a query via Form GST REG-03 (responded to via Form GST REG-04 within 7 working days), or (per the process implied but not independently confirmed with a specific form number) rejects it.

### Step 8
On approval, GSTIN is allotted and the registration certificate (Form GST REG-06) becomes available for download from the portal.

## Official Portal

- **Portal/platform:** GST Common Portal (GSTN)
- **Official portal URL:** https://www.gst.gov.in/

## Payment

No government fee is charged for the standard GST registration application itself (fee-free process, consistent with the fee-free cancellation process noted in the extracted-knowledge file — though this specific "no fee" point was directly confirmed only for cancellation [REG-16] in the sources reviewed, not independently re-confirmed as a standalone statement for the *registration* application itself; treated as reasonably safe to state given no source suggested otherwise, but flagged as an inference). CTP/NRTP applicants must additionally make an **advance deposit of estimated tax liability** at the time of application — this is a tax deposit, not a fee.

## Verification

**HOW verification is performed / government verification process:** See Step 7 above — jurisdictional officer review, with a base 3-working-day timeline (Rule 9, original), a 7-working-day standard timeline (current, per amendment), a 3-working-day fast-track for low-risk Aadhaar-authenticated applicants, and a 30-day timeline where physical/biometric verification is triggered. Full detail: extracted-knowledge file's Verification Requirements section.

## Records / Acknowledgement

- **Supporting records:** Documents uploaded with the application; TRN and ARN generated during the process.
- **Acknowledgement requirements:** Form GST REG-02 (acknowledgement of application receipt); Form GST REG-06 (final registration certificate, containing GSTIN, effective date, and a verification QR code) — this is the primary acknowledgement/proof of successful registration.
- **Post-filing actions:** None beyond obtaining and retaining the REG-06 certificate identified in this pass.

## Exceptions

Section 23 exemptions (exclusively-exempt suppliers, agriculturists); the e-commerce-supplier threshold carve-out (flagged as commonly mis-stated as absolute in secondary sources); the special-category-state threshold dispute (see logged conflict); CTP/NRTP's fundamentally different, time-bound registration track.

## Amendments / Corrections

Form GST REG-14. Core fields (legal name, principal/additional places of business, partner/director details) require jurisdictional officer approval (order in Form GST REG-15, ~15 working days, deemed-approved if the officer takes no action in time). Non-core fields (trade name, mobile, email, authorized signatory, bank details) are auto-approved on submission. Must generally be filed within 15 days of the triggering event. A pending core-field amendment blocks filing any non-core-field amendment until resolved.

## Penalties / Consequences

- **What happens if the application is rejected:** The applicant would need to address the deficiency and reapply (specific rejection-form number and reapplication mechanics not independently confirmed in this pass — **REQUIRES VERIFICATION**).
- **Consequences of not registering when required:** Penalty under Section 122 of ₹10,000 or 10% of the tax due, whichever is higher; liability for the tax that should have been charged/paid during the unregistered period, plus interest; goods transported/stored without proper registration/documentation can be detained/seized under Section 129, released only on payment of tax, penalty, and dues; potential prosecution for willful non-compliance (not independently detailed).

## Common Errors

Not independently researched to the depth of identifying specific, sourced "common mistakes" in this pass — consistent with `../PROCEDURE_SCHEMA.md`'s own note that this field is populated last, after real-world/professional-source pattern evidence accumulates. Left as "Not yet researched."

## Professional Escalation

**WHEN should professional assistance be sought**, per `../../CLAUDE.md` §13 and the specific facts above:
- Determining whether a business qualifies for the Section 23 exclusively-exempt-supply exemption, where activity is mixed (taxable + exempt) — the "exclusively" qualifier makes this a genuine judgment call.
- Any registration decision resting on the special-category-state threshold election, until the logged conflict is resolved.
- Structuring multiple places of business within a state (Rule 11 election) — a strategic choice with compliance-burden trade-offs.
- Casual taxable person / non-resident taxable person registration, given the advance-tax-deposit estimation and time-bound-extension mechanics.
- Any suo moto cancellation show-cause notice (Form GST REG-17) — a suspension has immediate operational consequences (cannot invoice/file returns) and should not be handled without professional guidance.
- Revocation-of-cancellation applications, given the disputed time-limit figures (30 vs. 90 days) — confirm the currently-applicable limit with a professional before assuming either figure.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| PAN | DOCUMENT-DERIVABLE (PAN card) or BUSINESS PROFILE | Already captured in `../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md` `BP-003`. |
| Legal/trade name, constitution of business, entity type | BUSINESS PROFILE | Already captured via `BP-001`, `BP-002`. |
| Estimated/actual turnover | BUSINESS PROFILE, or AUTOMATABLE via accounting software (Tally/Zoho/QuickBooks) **if a verified integration existed** | `BP-012` — no such integration currently exists or was verified in this project. |
| Principal/additional place(s) of business | BUSINESS PROFILE + DOCUMENT UPLOAD (address proof) | `BP-005`, `BP-801`; address-proof documents remain MANUAL upload. |
| Promoter/partner/director/authorized-signatory details | BUSINESS PROFILE + DOCUMENT-DERIVABLE (identity documents) | Cross-reference `BP-1001` (Phase 11, ownership). |
| Bank account details | DOCUMENT UPLOAD (passbook/statement) or MANUAL entry | No verified bank-integration exists. |
| Photographs, identity/address proof | DOCUMENT UPLOAD / OCR-EXTRACTION (potential) | OCR extraction from uploaded documents is a plausible future automation but **not built or verified** — today, MANUAL review. |
| Aadhaar e-KYC / biometric authentication | EXTERNAL INTEGRATION (government UIDAI/GSTN system) | This is a government-side integration the application flow depends on, not a MyCA-side one — MyCA's role would be limited to informing the user this step is required and tracking its completion status, which is REQUIRES PROFESSIONAL INPUT / MANUAL from MyCA's own vantage point. |
| Nature of business / goods-services (HSN/SAC) | BUSINESS PROFILE (partial, via `BP-006`/`BP-007`) + REQUIRES PROFESSIONAL INPUT for exact HSN/SAC classification | HSN/SAC-level classification was not researched in this pass and is a genuine classification judgment call in many cases. |

## MyCA Applicability Connection

Per the task's explicit instruction: this section connects the procedure to `../../01_applicability/` **without modifying that architecture** — any gap found is documented here, not silently fixed.

### Relevant business-profile questions (`../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md`)

- `BP-009` (GST registered? Yes/No/Not sure) — the top-level gateway.
- `BP-012` (turnover) — resolves the Section 22 threshold check.
- `BP-210` (goods/services/both) — determines which threshold band applies.
- `BP-005`/`BP-801`/`BP-802` (state(s)) — determines special-category-state applicability (subject to the logged conflict).
- `BP-205` (inter-state supply), `BP-206` (e-commerce), `BP-207` (Input Service Distributor), `BP-208` (reverse charge) — the Section 24 compulsory-category signals, already present in Phase 3.
- `BP-202` (GST registration category, including Casual Taxable Person / Non-Resident Taxable Person options) — already captures the CTP/NRTP branch at a top level.

### Relevant applicability rules (`../../01_applicability/APPLICABILITY_RULES.md`)

- `RULE-GST-001` (threshold-based registration) and `RULE-GST-002` (Section 24 compulsory categories) — both are **confirmed consistent** with this deeper research; no contradiction found. `RULE-GST-001`'s confidence tag (SUPPORTED) should arguably be revisited given the special-category-state list conflict discovered here — **flagged, not changed**, since editing that file wasn't authorized by this task and the rule's core threshold-existence logic remains correct even though one input (which states count as special-category, at which threshold) is now known to be disputed.

### Required entity/financial information

Entity type (`ENTITY_TYPES.md`, all 12 types potentially affected), turnover, state(s) of operation, supply type (goods/services/inter-state/e-commerce/reverse-charge) — all already modeled in the existing questionnaire and rules, per above.

### Genuine gaps discovered (documented, not silently fixed)

1. **No BP question captures the Section 23 "exclusively exempt supply" exemption.** A business whose entire activity is wholly exempt/non-taxable is *not* liable to register even above the Section 22 threshold — but no current questionnaire question asks "is your supply exclusively exempt/non-taxable" to catch this exception before `RULE-GST-001` fires. This could cause a false-positive "you must register" determination for a genuinely exempt-only business. Recommend a new question in a future `BUSINESS_PROFILE_QUESTIONNAIRE.md` revision (out of scope for this task to add).
2. **No BP question captures "agriculturist" status** (Section 23's second exemption category) — same false-positive risk as above, narrower in practice but real.
3. **`BP-206` (e-commerce Y/N) does not capture the turnover-based carve-out** now discovered for goods/services suppliers via an e-commerce operator — the current binary question would treat any e-commerce-facilitated supplier as compulsorily registrable, when in fact a turnover threshold carve-out may apply. Recommend refining this question (or adding a follow-up turnover-comparison sub-question) in a future revision.
4. **No BP question captures intent to obtain multiple registrations within a single state** (the elective Rule 11 option) — minor/niche, but a real gap for businesses with genuinely distinct places of business who might want separate GSTINs for operational reasons.
5. **`RULE-GST-001`'s special-category-state threshold input is now known to rest on disputed data** (see the logged conflict) — this doesn't require a rule-logic change, but the rule's underlying reference data (which states, which threshold) needs the same verification pass flagged in the conflict file before being trusted for an actual business determination.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/gst_registration/SOURCES.md` (46 sources: 1 directly-fetched official CBIC page, 1 failed primary-fetch attempt, several T1 primary-repository pages cited via secondary description only, and the balance T3–T5) and `../../02_extracted_knowledge/gst/gst_registration.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** One formally logged unresolved conflict (special-category states — directly relevant to `RULE-GST-001`). Multiple points flagged `REQUIRES VERIFICATION` in the extracted-knowledge file, carried forward here rather than re-litigated (see that file as the single source of truth for open questions, to avoid drift between the two documents).

## Last Verified

- **Last verified date:** 2026-08-21 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies; the most specific dated anchor found is Notification No. 10/2019–Central Tax (7 March 2019) for the threshold-election history, and the 2025 state-by-state biometric-authentication rollout dates noted in the extracted-knowledge file.
