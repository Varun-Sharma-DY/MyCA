# GST Registration Cancellation and Revocation

Built from `../../02_extracted_knowledge/gst/gst_registration_cancellation.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions beyond the base template: `Data Source Mapping` and `MyCA Applicability Connection` (established in prior procedures). **This procedure was explicitly flagged as a dependency gap during the earlier GSTR-10 research** (`../GSTR-10.md`) — this file closes that gap.

## ⚠️ Read this before anything else in this file

1. **Cancellation and GSTR-10 are sequential, not the same event** — cancellation confirmed first (REG-19), then GSTR-10's 3-month clock begins (`../GSTR-10.md`).
2. **SUSPENSION is a distinct intermediate state** between active and cancelled, with its own consequences (no ITC-pass-through invoicing, no Section 54 refund eligibility) — not the same as final cancellation.
3. **Revocation does not erase pre-cancellation liabilities or the GSTR-10 obligation** — already established from the GSTR-10 side, cross-referenced here.

## Procedure Metadata

- **Procedure ID:** PROC-GST-003 (existing row — this task completes previously-`NOT STARTED` research)
- **Procedure name:** GST Registration Cancellation and Revocation
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central) and state GST departments; filed via the main GST Portal (gst.gov.in).

## Applicability

- **WHAT is it:** The process by which a GSTIN ceases to be valid — voluntary (taxpayer-initiated) or suo motu (officer-initiated).
- **WHO can/must use it:** Any registered person seeking voluntary cancellation, or any registered person meeting a Rule 21 ground for officer-initiated cancellation.
- **Grounds for officer-initiated cancellation (Rule 21):** non-conduct of business from declared premises; fake invoicing; anti-profiteering violations; non-filing for 6 continuous months (regular) or 3 consecutive periods (composition); fraudulently-obtained registration; non-commencement of business within 6 months of voluntary registration; non-deposit of collected tax.
- **Applicable entity types:** Any of the 12 entity types in `../../00_master/ENTITY_TYPES.md` holding GST registration.

## Legal Basis

Section 29 (cancellation/suspension), Section 30 (revocation), CGST Act, 2017; Rules 20 (voluntary application), 21 (grounds), 21A (suspension), 22 (cancellation order), 23 (revocation), 44 (ITC reversal) CGST Rules, 2017. Full detail and per-claim confidence: `../../02_extracted_knowledge/gst/gst_registration_cancellation.md`.

## Frequency

One-time / event-based per GSTIN.

## Suspension — the Intermediate State (Rule 21A)

Where the officer believes cancellation grounds exist, the registration **may be suspended** pending completion of proceedings (including automatically during the gap between a voluntary application and its finalization). **During suspension:** generally cannot issue new ITC-pass-through invoices; **no Section 54 refund** is granted (direct cross-reference to `../GST-Refunds.md`, which did not itself address this blocking condition). Officer may revoke suspension anytime during pendency; **where suspension arose from non-filing, it is automatically deemed revoked once all pending returns are filed** — a self-curing mechanism distinct from formal revocation-of-cancellation.

## Step-by-Step Procedure — Officer-Initiated (Suo Motu)

### Step 1
Officer issues **Form GST REG-17** (show cause notice) where Rule 21 grounds are believed to exist.

### Step 2
Taxpayer replies via **Form GST REG-18** within **7 working days**.

### Step 3a (satisfied)
Officer drops proceedings via **Form GST REG-20**.

### Step 3b (not satisfied)
Officer issues the cancellation order in **Form GST REG-19**, within 30 days of the reply.

## Step-by-Step Procedure — Voluntary

### Step 1
Taxpayer files **Form GST REG-16** with reasons/details.

### Step 2
Officer reviews; issues cancellation order in **Form GST REG-19** within 30 days of application.

## ITC Reversal on Cancellation (Section 29(5) / Rule 44)

On cancellation, the taxpayer pays an amount equal to ITC on inputs held in stock, inputs in semi-finished/finished goods, and capital goods, as of the day before cancellation — **the higher of** ITC originally claimed or tax on current transaction value; capital goods computed proportionally against a 5-year deemed-life block. **This is the identical Section 29(5)/Rule 44 mechanic already fully detailed in `../GSTR-10.md`'s Calculations section** — Rule 44 is *how* it's calculated, Section 29(5) is *why* it's owed, GSTR-10 is the return through which it's *reported and paid*. Not re-derived here.

## Revocation of Cancellation (Section 30, Rule 23)

**Available only for suo motu cancellations**, not voluntary ones.

### Step 1
Taxpayer files **Form GST REG-21** within **90 days** of the cancellation order (extendable up to a further **180 days**, total 270, with Commissioner/Addl.-or-Joint-Commissioner-recorded written reasons).

### Step 2 (precondition)
All outstanding returns must be filed and dues cleared before the portal permits REG-21 submission.

### Step 3
Officer issues **Form GST REG-22** (revocation order), ideally within 30 days; deemed approved by default if no order issues within 30 days.

### Step 3b (not satisfied)
Officer issues show-cause via **Form GST REG-23**; taxpayer replies via **Form GST REG-24** within 7 working days.

**Revocation does not erase prior obligations** — already established from the GSTR-10 side (`../GSTR-10.md`): the GSTR-10 filing obligation persists, and Section 29(3) preserves pre-cancellation liabilities regardless of a later revocation.

## Official Portal

GST Portal (gst.gov.in).

## Payment

Section 29(5)/Rule 44 ITC-reversal amount, paid via the Electronic Cash Ledger at the GSTR-10 filing stage (per `../GSTR-10.md`), not at the cancellation-application stage.

## Verification

Presumed DSC/EVC by analogy to the general GST-filing pattern — not independently re-confirmed as cancellation-specific.

## Records / Acknowledgement

ARN on application; REG-19 (cancellation) or REG-22 (revocation) as the formal order record.

## Penalties / Consequences

Loss of ability to collect/pass on GST once cancellation is effective; suspension's own distinct consequences during any pendency; Section 29(5)/Rule 44 ITC-reversal liability; the cascading GSTR-10 obligation (3 months from the later of effective date or order date, per `../GSTR-10.md`).

## Special Cases

Cancellation on death of a sole proprietor (via legal heirs — referenced but not independently detailed to full procedural specifics); revocation ineligibility (REG-23/REG-24 SCN process).

## Common Errors

Not independently researched to a sourced catalogue in this pass — left as "Not yet researched," per `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Any officer-initiated cancellation, given short show-cause timelines (7 working days) and significant consequences.
- Any revocation application, given the strict all-returns-filed precondition and the hard 90+180-day limit.
- Rule 44 ITC-reversal calculations for significant stock/capital-goods holdings.
- Suspension-period business-continuity questions.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| Cancellation trigger (voluntary decision, or Rule 21 ground detection) | BUSINESS PROFILE (event, not currently captured) or REQUIRES PROFESSIONAL INPUT | Voluntary triggers are business decisions (MANUAL); Rule 21 grounds like 6-months non-filing could in principle be AUTOMATABLE-detectable from the taxpayer's own filing-status history (cross-reference the non-filing-detection logic already implicit in `../GSTR-3B.md`/`../GSTR-1.md` blocking mechanisms), though this project has no verified integration to act on this. |
| Stock/capital-goods data for Rule 44 reversal | DOCUMENT-DERIVABLE or AUTOMATABLE (from inventory/fixed-asset records) | Same data-source classification already established for GSTR-10's own identical calculation (`../GSTR-10.md`). |
| REG-16/REG-21 application data | DOCUMENT-DERIVABLE, populated from existing registration records | Largely a matter of retrieving already-known registration data, not new data collection. |
| Show-cause-notice response (REG-18/REG-24) | REQUIRES PROFESSIONAL INPUT | A legal/factual rebuttal to specific officer-alleged grounds — inherently a judgment task, not automatable. |

**What MyCA would need to know to eventually support this procedure:** (1) the business's own filing-compliance history, to proactively flag Rule 21 non-filing-ground risk before an officer acts; (2) stock/fixed-asset data (shared need with GSTR-10); (3) a clear trigger/workflow distinguishing voluntary-cancellation intent from suo-motu-notice response, since these are structurally different user journeys despite converging on similar forms.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### Applicability level

**Event-level** — the same characterization already established for GSTR-10 (`../GSTR-10.md`), since cancellation is the triggering event GSTR-10's own applicability depends on. This procedure and GSTR-10 together fully instantiate the "business closure" applicability category already flagged as entirely absent from `01_applicability/APPLICABILITY_ENGINE.md`.

### Genuine gaps discovered (documented, not silently fixed)

1. **This procedure directly closes the specific dependency gap explicitly flagged during the GSTR-10 research** — `PROC-GST-003` is no longer `NOT STARTED`. This is itself the primary applicability-architecture finding: the "business closure" category (already known to have zero rule representation) now has **two** of its constituent procedures researched (this one and GSTR-10), while the category itself still has no representation in `01_applicability/`.
2. **No BP question or applicability rule addresses cancellation intent or Rule-21-ground risk** — consistent with, and a direct instance of, the already-known business-closure gap.
3. **The suspension intermediate state has no representation anywhere in this project's applicability layer** — a genuinely new sub-finding, since suspension's refund-blocking effect (Section 54) creates a real interaction with `../GST-Refunds.md`'s own applicability logic that neither procedure's prior research anticipated. Flagged as a cross-cutting gap between the business-closure category and the refunds domain.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/gst_registration_cancellation/SOURCES.md` (49 sources: 5 official/T1–T2, 44 secondary T3–T5) and `../../02_extracted_knowledge/gst/gst_registration_cancellation.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` this pass. The full REG-16 through REG-24 form sequence, Rule 21 grounds, and timelines were all well-corroborated. The Rule 44 ITC-reversal mechanic was independently cross-confirmed against this project's own prior GSTR-10 research. See `../../02_extracted_knowledge/gst/gst_registration_cancellation.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-28 (initial draft research date — not a verification pass)
- **Source publication/update date:** Not independently pinned to a specific recent notification in this pass — Section 29/30's core mechanics appear stable, per the sources reviewed.
