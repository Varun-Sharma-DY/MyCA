# GST Registration Amendment (Form REG-14)

Built from `../../02_extracted_knowledge/gst/gst_registration_amendment.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions beyond the base template: `Data Source Mapping` and `MyCA Applicability Connection` (established in prior procedures).

## ⚠️ Read this before anything else in this file

**A change in PAN, or a business-constitution change resulting in a new PAN (e.g., proprietorship → partnership/company), CANNOT be filed as an amendment.** GSTIN is PAN-based — such changes require a fresh registration with ITC transferred via Form ITC-02 (a related, distinct, not-independently-researched procedure). Routing a PAN/constitution change through REG-14 is a category error.

## Procedure Metadata

- **Procedure ID:** PROC-GST-025 (new)
- **Procedure name:** GST Registration Amendment
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central) and state GST departments; filed via the main GST Portal (gst.gov.in).

## Applicability

- **WHAT is it:** The mechanism for updating previously-furnished GST registration details, filed in Form GST REG-14.
- **WHO must file it:** Any registered person whose registration particulars have changed.
- **WHEN it applies:** Within 15 days of the change occurring.
- **WHAT it does NOT cover:** PAN changes; constitution changes resulting in a new PAN — these require fresh registration + ITC-02.
- **Applicable entity types:** Any of the 12 entity types in `../../00_master/ENTITY_TYPES.md` holding GST registration.

## Legal Basis

Section 28, CGST Act, 2017; Rule 19, CGST Rules, 2017. Full detail and per-claim confidence: `../../02_extracted_knowledge/gst/gst_registration_amendment.md`.

## Frequency

Event-driven — filed whenever a relevant change occurs.

## Deadline

Within 15 days of the change.

## Core Fields vs. Non-Core Fields

- **Core [officer approval required]:** legal name (without PAN change); principal/additional place(s) of business (within the same state); addition/deletion of partners, directors, karta, managing committee members, trustees, CEO.
- **Non-core [auto-approved on submission]:** trade name, mobile, email, bank account details, and (per thinner sourcing, `REQUIRES VERIFICATION`) authorized signatory.

## Prerequisites

Existing valid GST registration.

## Required Information / Documents

Depends on the field: address changes need proof of new premises (rent agreement/ownership document/NOC); promoter/director changes need identity/address proof of the incoming person.

## Step-by-Step Procedure

High-level only, per this project's scope boundary:

### Step 1
Classify the change: core, non-core, or PAN/constitution (excluded).

### Step 2
For excluded changes, pursue fresh registration + ITC-02 instead of REG-14.

### Step 3
File Form GST REG-14 electronically with supporting documents.

### Step 4
Verify via DSC (companies/LLPs) or EVC.

### Step 5 (non-core)
Auto-approved and reflected immediately.

### Step 6 (core)
Officer reviews within 15 working days; deemed approved if no action taken.

### Step 7
Approval/rejection communicated via SMS/email; approval order (Form GST REG-15) available on the dashboard.

## Official Portal

GST Portal (gst.gov.in).

## Payment

No fee.

## Verification

DSC or EVC. **Common DSC errors:** not linked to signatory, DSC/signatory mismatch, expired certificate, PAN-on-DSC mismatch. **Common EVC issues:** outdated signatory contact details (old mobile numbers, departed employees still listed).

## Records / Acknowledgement

ARN on submission; Form GST REG-15 as the core-field approval-order record.

## Penalties / Consequences — Rejection Grounds

For core-field amendments: blurry document images, expired rent agreements, or a missing NOC are the most common causes of outright rejection.

## Special Cases

Change of state (as opposed to address within the same state) — not addressed in this research; plausibly requires a different mechanism, flagged as an open question.

## Common Errors

DSC/EVC verification failures; misrouting a PAN/constitution change through ordinary amendment.

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Any business-constitution change requiring fresh registration and ITC-02 transfer.
- Core-field amendments with contested/ambiguous supporting documentation.
- Persistent DSC/EVC failures blocking a time-sensitive amendment.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| Current registration details (baseline to detect a "change") | AUTOMATABLE, if a verified GST-portal integration existed | Same integration-capability gap already noted for GSTR-2A/2B — no verified MyCA-side GST-portal integration exists in this project to date. |
| New address/premises proof | DOCUMENT-DERIVABLE or MANUAL | Requires the taxpayer to supply and upload actual proof documents. |
| Promoter/director/partner change details | MANUAL or DOCUMENT-DERIVABLE | New-person identity/address proof, not typically held in existing accounting systems. |
| Core vs. non-core classification of a given change | AUTOMATABLE | A direct lookup against the classification table this document establishes, once the change type is known. |
| PAN/constitution-change detection (routing to fresh registration instead) | REQUIRES PROFESSIONAL INPUT or AUTOMATABLE-with-guardrail | The classification itself (is this a PAN change?) is simple; the consequence (route to an entirely different, more complex procedure) is high-stakes enough to warrant a confirmation step rather than silent automation. |

**What MyCA would need to know to eventually support this procedure:** (1) the business's current, portal-verified registration details as a baseline for change-detection; (2) a reliable trigger for "this change occurred" (event-driven, not periodic — a structurally different kind of prompt than most procedures in this project); (3) document-upload capability for premises/identity proof.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### Applicability level

**Event-level, layered on top of existing GST-registration status** — similar in kind to GSTR-10's own event-level characterization (`../gstr_10.md`), though the triggering event here (a business-detail change) is far more common and lower-stakes than deregistration.

### Genuine gaps discovered (documented, not silently fixed)

1. **No BP question or applicability mechanism addresses "has any registration detail changed since onboarding"** — the business-profile questionnaire is fundamentally a point-in-time intake design (per this project's own repeated observations elsewhere), not a change-tracking one. This is a **structurally recurring gap category** now observed across GST Registration Amendment, GSTR-5's registration-validity-expiry gap, and GSTR-10's business-closure gap — all concern **time-varying facts** the current onboarding-oriented questionnaire design doesn't naturally support.
2. **No dedicated GST Registration Amendment rule exists in `01_applicability/APPLICABILITY_RULES.md`** — consistent with the now well-established pattern across nearly every GST procedure beyond the original core six.
3. **This procedure and GST Registration Cancellation (researched alongside it in this same task, `../GST-Registration-Cancellation.md`) both depend on `PROC-GST-001` (GST Registration) having already been completed** — a natural, already-satisfied dependency, noted for completeness rather than as a gap.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/gst_registration_amendment/SOURCES.md` (32 sources: 3 official/T1–T2, 29 secondary T3–T5) and `../../02_extracted_knowledge/gst/gst_registration_amendment.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` this pass. Core/non-core classification, filing deadline, and PAN/constitution exclusion all well-corroborated. One claim (authorized signatory as non-core) flagged `REQUIRES VERIFICATION`. See `../../02_extracted_knowledge/gst/gst_registration_amendment.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-28 (initial draft research date — not a verification pass)
- **Source publication/update date:** Not independently pinned to a specific recent notification in this pass — Section 28/Rule 19's core mechanics appear stable, per the sources reviewed.
