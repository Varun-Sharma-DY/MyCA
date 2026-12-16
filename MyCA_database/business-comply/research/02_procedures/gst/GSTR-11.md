# GSTR-11 (Return for UIN Holders Claiming Refund)

Built from `../../02_extracted_knowledge/gst/gstr_11.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions beyond the base template: `Data Source Mapping` and `MyCA Applicability Connection` (established in prior procedures).

## ⚠️ Read this before anything else in this file

1. **The "UIN" here is a GST-specific Unique Identification Number (Section 25(9), CGST Act) — NOT the RBI "UIN" already referenced in this project's `BP-191`** (the RBI-issued identifier for a foreign company's Indian branch/liaison office, `ENTITY_TYPES.md` §12). These are unrelated concepts sharing an abbreviation; do not conflate them anywhere this project's applicability layer is extended in future work.
2. **GSTR-11 is event-driven, not calendar-driven** — filed only for months in which the UIN holder actually received inward supplies, unlike most other periodic returns researched in this project.
3. **GSTR-11 is a reporting step, not the refund itself.** The actual refund is claimed via Form GST RFD-10, which cannot be filed without a preceding GSTR-11.

## Procedure Metadata

- **Procedure ID:** PROC-GST-018 (new)
- **Procedure name:** GSTR-11 — Return for UIN Holders Claiming Refund
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central); filed via the main GST Portal (gst.gov.in).

## Applicability

- **WHAT is GSTR-11:** The return filed by a UIN holder reporting inward supplies (purchases) received in India, for the purpose of claiming a refund of GST paid on those purchases.
- **WHO is a UIN holder:** Specialized agencies of the UN; multilateral financial institutions notified under the UN (Privileges and Immunities) Act, 1947; foreign consulates and embassies; any other person/class notified by the Commissioner.
- **WHO it applies to:** Every UIN holder, for each month inward supplies were actually received.
- **WHO it does NOT apply to:** Ordinary GST-registered taxpayers (file GSTR-1/GSTR-3B); this is not a general refund-application mechanism (that's RFD-01/other refund procedures) and not GSTR-10 (the final-return-on-cancellation procedure, `../gstr_10.md`).
- **WHEN it applies:** For any month in which the UIN holder received a taxed inward supply and intends to claim a refund on it — no obligation for months with no such receipts.
- **Applicable entity types:** Not gated by the 12 entity types in `../../00_master/ENTITY_TYPES.md` at all — a fundamentally different applicant population (diplomatic/international-organization entities), largely outside this project's core Indian-SME focus.

## Legal Basis

Section 25(9), CGST Act, 2017 (UIN classification); Section 54, CGST Act, 2017 (refund framework); Rule 82, CGST Rules, 2017 (form/manner). Full detail and per-claim confidence: `../../02_extracted_knowledge/gst/gstr_11.md`.

## Frequency

**Event-driven** — filed for months with actual inward-supply receipts; not a fixed monthly/quarterly cadence independent of purchasing activity.

## Deadline

**28th of the month following the month the inward supply was received.**

## Prerequisites

- **Prerequisites:** Valid UIN registration.
- **Required registrations:** UIN (Section 25(9)) — application via Form GST REG-13; officer issues the UIN and Form GST REG-06 certificate within 3 working days if satisfied.

## Required Information

- UIN (holder's name auto-populates from it).
- Inward-supply details: supplier GSTIN, invoice details, taxable value, tax amounts (CGST/SGST/IGST/cess).

## Required Documents

Underlying purchase invoices supporting the reported inward supplies.

## The Refund Relationship

1. **GSTR-11 must be filed first** — Form GST RFD-10 (the actual refund application) cannot be filed/processed without a corresponding filed GSTR-11 for that period.
2. **RFD-10 auto-populates from the filed GSTR-11.**
3. Tax authorities **cross-verify** RFD-10/GSTR-11 data against the **suppliers' own GSTR-1 filings** — a reconciliation logic structurally similar to GSTR-2A/2B buyer-seller cross-checks elsewhere in this project.
4. If in order, the refund is sanctioned and disbursed electronically to the bank account specified in RFD-10.

**GSTR-11 is the reporting/disclosure step; RFD-10 is the claim mechanism.** They are sequential and distinct, not the same filing.

## Step-by-Step Procedure

High-level only, per this project's scope boundary:

### Step 1
Confirm UIN registration is valid.

### Step 2
For months with inward supplies received, compile supplier GSTIN/invoice/tax-amount details.

### Step 3
File GSTR-11 by the 28th of the following month.

### Step 4
File Form GST RFD-10 (auto-populated from GSTR-11).

### Step 5
Authorities cross-verify against suppliers' GSTR-1; refund sanctioned and disbursed if in order.

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in).

## Payment

Not applicable — GSTR-11 does not involve the filer paying tax; it precedes a refund claim.

## Verification

Presumed DSC/EVC by analogy to the general GST-return pattern — not independently confirmed for GSTR-11's UIN-holder population specifically, which may have different authorized-signatory arrangements — `REQUIRES VERIFICATION`.

## Records / Acknowledgement

Not independently researched beyond the general ARN-on-submission pattern.

## Amendments / Corrections

Not found in any source reviewed in this pass — flagged as an open question rather than assumed to mirror another return's mechanism.

## Penalties / Consequences — ⚠️ Unresolved Conflict

**Whether any late fee/interest applies to GSTR-11 at all is a genuine, unresolved conflict**, formally logged at `../../05_conflicts_and_review/conflicts/gstr_11_late_fee_applicability.md`:
- **Position A** (2 sources): no late fee, no interest — GSTR-11 involves no tax payment by the filer, so the conventional framework doesn't attach; the real consequence is a delayed refund.
- **Position B** (1–2 sources): a conventional ₹200/day (₹100 CGST+₹100 SGST) late fee plus 11% annual interest applies.

**Not asserted as settled either way.** The consistent, higher-confidence consequence across all sources regardless of this conflict: **late/non-filing delays or prevents the refund**, since RFD-10 cannot proceed without a filed GSTR-11.

## Special Cases

A UIN holder with no purchases in a given month has no GSTR-11 obligation for that month; diplomatic/UN entities may have distinct verification arrangements not fully detailed in this pass.

## Common Errors

Not independently researched to a sourced catalogue in this pass — left as "Not yet researched," per `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Any UIN holder facing a delayed or rejected refund, given the multi-step RFD-10/GSTR-11/supplier-GSTR-1 cross-verification chain.
- Confirming whether a late-filing penalty genuinely applies, given the logged conflict.
- Initial UIN registration for a newly-arriving diplomatic mission or notified entity.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| UIN registration status | BUSINESS PROFILE (not currently captured — see gap below) | No BP question addresses UIN-holder status at all. |
| Inward-supply/purchase data (supplier GSTIN, invoice, tax amounts) | DOCUMENT-DERIVABLE or AUTOMATABLE (from accounting records) | Similar in kind to purchase-ledger data needed elsewhere in this project, though the *applicant population* (embassies, UN bodies) is unlikely to use the same accounting software base this project has generally assumed for Indian SMEs. |
| Supplier GSTR-1 cross-verification status | AUTOMATABLE (GST-ecosystem-internal, once portal-verifiable) | Not a MyCA-side data requirement to generate, only to read back if ever relevant. |

**What MyCA would need to know to eventually support this procedure:** given UIN holders are diplomatic missions, UN bodies, and similar international entities — not Indian SMEs — this procedure sits at the outer edge of, or entirely outside, MyCA's apparent core user base (a more extreme version of the same observation already made for GSTR-7's government/PSU deductor population and GSTR-8's ECO-specific data source). If ever supported, MyCA would need (1) a UIN-holder identification flag with no current home in the business-profile design, and (2) purchase-ledger data in whatever form these entities maintain it, likely via manual/document upload rather than an assumed Tally/accounting-software integration.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### UIN/person/entity status and refund context

**No business-profile question anywhere addresses UIN-holder status.** The closest same-named concept in the existing questionnaire, `BP-191` (RBI UIN for foreign branch offices), is — as flagged at the top of this file — an **entirely unrelated identifier**, and answering `BP-191` would tell MyCA nothing about GST-UIN status. This is not merely "no hook exists" (the pattern found for most procedures in this project) but **a same-named false hook that could actively mislead** a future rule-builder scanning the questionnaire for "UIN" and assuming `BP-191` already covers this case.

### Applicability level

**Registration-category-level, combined with event-level (month-by-month, tied to actual inward-supply receipt).** Neither dimension is captured anywhere in the current design.

### Genuine gaps discovered (documented, not silently fixed)

1. **No BP question captures UIN-holder status**, and the existing `BP-191` question's shared "UIN" terminology creates a **false-hook risk** distinct from a simple absence — flagged as the most actionable finding from this procedure's applicability research. Recommend (not implemented here) that any future applicability-engine documentation explicitly note this terminology collision alongside the `RULE-TDS-001` income-tax/GST-TDS collision already flagged in the GSTR-7 research, since both represent the same underlying risk pattern: reused terminology across genuinely different GST/regulatory concepts.
2. **No dedicated GSTR-11 rule exists in `01_applicability/APPLICABILITY_RULES.md`.**
3. **Given UIN holders' applicant profile (diplomatic missions, UN bodies) falls entirely outside this project's apparent core Indian-SME focus**, whether GSTR-11 warrants any business-profile representation at all — versus being treated as a permanent, professional-referral-only edge case — is itself an open design question for the user's judgment, not resolved here. This mirrors the same open question already flagged for GSTR-7's narrow government/PSU deductor population, now recurring a second time with an even narrower applicant base.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/gstr_11/SOURCES.md` (35 sources: 2 official/T1, 33 secondary T3–T5) and `../../02_extracted_knowledge/gst/gstr_11.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** **One formal conflict logged** (late-fee/interest applicability) — see `../../05_conflicts_and_review/conflicts/gstr_11_late_fee_applicability.md`. GSTR-11 was explicitly and repeatedly distinguished from GSTR-1, GSTR-3B, general refund-application procedures (RFD-10), and GSTR-10, per the task's instruction. The RBI-UIN/GST-UIN terminology collision was identified and flagged as a false-hook risk. Several further claims flagged `REQUIRES VERIFICATION` (Circular 36/10/2018's current status, verification mechanism, amendment mechanics). See `../../02_extracted_knowledge/gst/gstr_11.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-27 (initial draft research date — not a verification pass)
- **Source publication/update date:** Not independently pinned to a specific recent notification in this pass; the oldest dated anchor found (Circular 36/10/2018-GST) has an unconfirmed current-vs-superseded status given its age.
