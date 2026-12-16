# GSTR-9 — Annual Return

Built from `../../02_extracted_knowledge/gst/gstr_9.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Three sections beyond the template's own list are used, all already-established additions from prior procedures (`Data Source Mapping`, `MyCA Applicability Connection`) or this task's explicit requirement (`Reconciliation Flow`, mirroring `GSTR-1.md`'s "Reconciliation Model").

## ⚠️ Current-law framing

Per this task's explicit instruction, this file distinguishes **CURRENT** from **HISTORICAL** GSTR-9 rules throughout — see `../../02_extracted_knowledge/gst/gstr_9.md`'s equivalent framing note for the full detail. Do not assume any figure below without checking its label.

## Procedure Metadata

- **Procedure ID:** PROC-GST-006 (repurposed from the prior generic "Other GST returns" placeholder in `../PROCEDURE_RESEARCH_STATUS.md` — see Status update)
- **Procedure name:** GSTR-9 — Annual Return
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central) and state GST departments — GSTN operates the filing portal.

## Applicability

- **WHAT is GSTR-9:** The consolidated annual return drawing together a full financial year's GSTR-1 and GSTR-3B filings into one reconciliation-facing document.
- **WHO needs to file it:** Normal (regular) registered taxpayers with **[CURRENT] aggregate turnover above ₹2 crore** in the financial year (permanent exemption below that threshold, per Notification No. 15/2025–CT).
- **WHO does not need to file it:** Taxpayers with turnover ≤ ₹2 crore (exempt, voluntary filing permitted); Input Service Distributors; Section 51 (TDS deductor) and Section 52 (TCS collector) registrants; casual taxable persons; non-resident taxable persons; composition taxpayers (who file GSTR-9A instead — status not independently re-verified, see extracted-knowledge Open Question #6).
- **Applicable entity types:** All 12 entity types in `../../00_master/ENTITY_TYPES.md` can potentially be affected, gated by turnover and registration category rather than legal form.
- **WHAT tax period does it cover:** One full financial year (1 April–31 March), consolidating that year's GSTR-1/GSTR-3B filings.
- **Relevant financial thresholds:** ₹2 crore (GSTR-9 mandatory-filing threshold, current/permanent) and ₹5 crore (GSTR-9C additional-requirement threshold).

## Legal Basis

Section 44, CGST Act, 2017; Rule 80, CGST Rules, 2017; Section 47(2) (late fee); Notification No. 15/2025–CT (permanent ₹2cr exemption); Notification No. 07/2023–CT (tiered late fee); Notification Nos. 12/2024–CT and 20/2024–CT (Table 8A source switch to GSTR-2B). Full detail and per-provision confidence: `../../02_extracted_knowledge/gst/gstr_9.md`'s Legal Basis section.

## Who Must Perform It

The registered person, via its authorized signatory (director/designated partner/proprietor/karta/trustee per entity type). Authentication: **DSC mandatory for companies and LLPs**; EVC (OTP) for other eligible entity types.

## Frequency

**Annual** — one filing per financial year.

## Deadline

**[CURRENT]** 31 December following the end of the financial year (e.g., FY 2025-26 → due 31 December 2026). **Extensions are historically common but not guaranteed** — both a very substantial historical extension (FY 2019-20 → 31 March 2021) and a confirmed-but-not-precisely-dated FY 2024-25 extension were found in this research. Always check for a year-specific extension notification; do not assume 31 December is final without confirming.

## Prerequisites

- **Prerequisites:** The full financial year's GSTR-1 and GSTR-3B filings must already be complete (GSTR-9 consolidates and reconciles against them, it does not independently collect this data from scratch).
- **Required registrations:** GST Registration (`GST-Registration.md`); no other registration is a GSTR-9-specific prerequisite.

## Required Information

- **Required business information:** Turnover for the year (to establish GSTR-9/GSTR-9C applicability), registration category.
- **Required financial information:** The full year's outward-supply totals, ITC availed/reversed, tax paid by head, and any prior-year transactions disclosed during the current year — see the Table structure in the extracted-knowledge file for the complete Part I–VI / Table 1–19 breakdown.
- **Required fields/information:** Field-by-field detail within each of the 19 tables was not researched in this pass, consistent with the "no step-by-step filing instructions yet" scope boundary.

## Required Documents / Records

- **Required documents:** None uploaded as part of GSTR-9 itself — a consolidation/reconciliation return drawing on already-filed GSTR-1/GSTR-3B data plus the taxpayer's own books.
- **Required records:** Books of account for the full financial year; the year's complete set of filed GSTR-1 and GSTR-3B returns; for GSTR-9C-liable taxpayers, audited financial statements.

## HOW Annual Information Should Be Reconciled / HOW GSTR-1 and GSTR-3B Data Should Be Compared

See the dedicated **Reconciliation Flow** section below — the task requires this documented as its own artifact, not folded into a brief "Verification" note.

## Step-by-Step Procedure

High-level only, per this task's scope boundary:

### Step 1
Confirm applicability — turnover above the current ₹2 crore threshold (and, separately, above ₹5 crore for GSTR-9C).

### Step 2
Log in to the GST Portal; the system presents data auto-populated from the year's GSTR-1 and GSTR-3B filings.

### Step 3
Reconcile the auto-populated figures against books of account — see Reconciliation Flow.

### Step 4
Complete Table 8's ITC reconciliation specifically, comparing Table 6 (claimed, via the year's GSTR-3B) against Table 8A (available, auto-populated from GSTR-2B for FY 2023-24 onward) and explaining any material Table 8D difference.

### Step 5
Manually complete any fields not auto-populated (Part V prior-year-transaction disclosures, Part VI other information).

### Step 6
Preview the complete draft return; cross-verify every figure against books one final time — **this is the last opportunity to catch errors, since GSTR-9 cannot be revised after filing.**

### Step 7
Where the reconciliation reveals additional liability or excess ITC claimed, prepare (but do not yet file) the corresponding **Form DRC-03** payment — see Amendments/Corrections below.

### Step 8
Authenticate via DSC (companies/LLPs) or EVC (other eligible entity types) and submit.

### Step 9
If applicable (turnover > ₹5 crore), proceed to GSTR-9C once the portal unlocks it (only available after GSTR-9 is filed).

### Step 10
Retain the generated ARN as proof of filing.

## Official Portal

- **Portal/platform:** GST Common Portal (GSTN)
- **Official portal URL:** https://www.gst.gov.in/

## Payment

GSTR-9 itself does not create a new payment channel for routine tax — the year's tax was already paid via GSTR-3B filings. Where annual reconciliation reveals **additional liability**, payment is made via **Form DRC-03**, with applicable interest, in cash (not via ITC, consistent with the general GST late-fee/interest payment pattern documented for GSTR-3B/GSTR-1).

## Verification

**HOW it is verified (by the government):** GSTR-9, like GSTR-1, has no pre-filing officer-approval step — it is a self-reconciled disclosure. Its practical "verification" happens through the disclosure itself (Table 8's ITC-mismatch-explanation requirement) and through subsequent departmental scrutiny/audit, not a portal-side pre-check.

## Records / Acknowledgement

- **Supporting records:** ARN; the full year's underlying GSTR-1/GSTR-3B filings and books of account; any DRC-03 payment record.
- **Acknowledgement requirements:** ARN, generated on successful filing, communicated via SMS/email.
- **Post-filing actions:** For GSTR-9C-liable taxpayers, proceed to GSTR-9C filing (portal-gated to unlock only after GSTR-9).

## What Happens if Discrepancies Are Discovered

- **Before filing:** correct directly within the return during preparation/preview — this is the only stage at which direct correction is possible.
- **After filing:** GSTR-9 **cannot be revised** — any discrepancy discovered post-filing (additional liability, excess ITC claimed) must be corrected via **Form DRC-03** (with interest), not by amending the filed GSTR-9. Note the one-directional asymmetry: DRC-03 can be used to **add** liability or **reduce** claimed ITC, but **not** to reduce previously-reported liability or claim additional credit.

## Amendments / Corrections

**Not permitted within the return itself** — this is a materially stricter regime than GSTR-1 (Table 9A/9C, or GSTR-1A) or GSTR-3B (Section 39(9) later-period adjustment), both of which have an in-return correction pathway. GSTR-9's only correction route is **external**, via DRC-03.

## Penalties / Consequences

- **Late filing (late fee):** **[CURRENT, per Notification 07/2023-CT]** ₹50/day (turnover ≤₹5cr, capped at 0.04%); ₹100/day (₹5cr–₹20cr, capped at 0.04%); ₹200/day (>₹20cr, capped at **either 0.5% or 0.25%** — **formally logged unresolved conflict**, see Verification Status).
- **[REQUIRES VERIFICATION — do not treat as confirmed]** Two lower-tier sources report that, starting FY 2025-26, GSTR-9 non-filing by the due date will **block subsequent GSTR-3B filing** — a new, more severe consequence than the late-fee-only regime of prior years. Neither source cites a specific notification. Flagged prominently rather than asserted.
- **3-year filing bar:** carried forward from `GSTR-3B.md`'s research — GSTR-9 was named among the returns subject to the general 3-year permanent filing bar (Finance Act 2023 proviso to Sec. 39, enforced from October 2025).
- **What happens if filing is late (beyond the fee):** interest exposure on any underlying tax underpayment surfaced by the reconciliation, at the same Section 50 rates as GSTR-3B (18%/24% p.a.) — not independently re-verified as GSTR-9-specific in this pass, but no reason found to expect otherwise.

## Special Cases

Composition taxpayers (GSTR-9A, status unconfirmed); voluntary filers below ₹2cr; the GSTR-9C self-certification-vs-CA/CMA-certification historical distinction (see extracted-knowledge file).

## Common Errors

Beyond the ITC-related patterns noted in the extracted-knowledge file's ITC Reconciliation section (excess-ITC claims relative to GSTR-2A/2B, ineligible-ITC claims, misclassification), not independently researched to a fully sourced "common mistakes" catalogue in this pass. Left as "Not yet researched" beyond that partial finding, per `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## WHEN GSTR-9C Is Relevant

**[CURRENT]** Whenever aggregate turnover exceeds **₹5 crore** in the financial year — a superset condition on top of GSTR-9's own ₹2cr threshold (a GSTR-9C-liable taxpayer is always also GSTR-9-liable). GSTR-9C is filed **after** GSTR-9 (the portal enforces this sequencing), sharing the same 31 December due date, and is now **self-certified** (current position; an older CA/CMA-certification requirement was found in one source and is treated as historical, though the exact change date is unconfirmed — see extracted-knowledge Open Question #3).

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13 and the facts above:
- Any Table 8 ITC mismatch requiring a reconciliation narrative — this is the single most commonly-flagged difficulty area across sources.
- Any DRC-03 payment determination, given GSTR-9's own no-revision rule raises the stakes of getting the annual figures right before filing.
- GSTR-9C preparation for turnover > ₹5 crore, given its audited-financial-statement reconciliation requirement.
- Any determination resting on the disputed >₹20cr late-fee cap or the unverified GSTR-9-blocks-GSTR-3B claim, until both are independently resolved.
- Any year where a due-date extension is rumored/demanded but not yet officially notified — do not assume relief without confirmation.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| The year's GSTR-1/GSTR-3B totals | AUTOMATABLE (portal-internal, auto-populated by GSTN from the taxpayer's own already-filed returns) | This automation exists **within the GST ecosystem itself**, not as a MyCA-built integration — MyCA's role is to help review/reconcile, not independently source this data (mirrors the equivalent finding in `GSTR-1.md` for e-invoice auto-population). |
| Turnover (for ₹2cr/₹5cr threshold determination) | BUSINESS PROFILE, or AUTOMATABLE via accounting software/GST data **if a verified integration existed** | `../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md` `BP-012` — no verified integration currently exists in this project. |
| Books of account (for reconciliation against auto-populated data) | MANUAL or AUTOMATABLE via accounting software (Tally/Zoho/QuickBooks) **if a verified integration existed** | No such integration currently exists or was verified in this project (consistent with `GSTR-3B.md`/`GSTR-1.md`'s equivalent findings). |
| GSTR-2A/2B-derived ITC data (Table 8A) | AUTOMATABLE (portal-internal, from the GST system's own GSTR-2B generation) | Same portal-internal-automation caveat as above. |
| Audited financial statements (for GSTR-9C) | DOCUMENT-DERIVABLE (uploaded/referenced financial statements) or REQUIRES PROFESSIONAL INPUT (the audit itself) | The underlying statutory audit is a separate procedure (cross-reference `../../00_master/ENTITY_TYPES.md`'s audit requirements per entity type); GSTR-9C's reconciliation against them is inherently a professional-judgment exercise for any material discrepancy. |
| Table 8 ITC-mismatch explanation narrative | REQUIRES PROFESSIONAL INPUT | Not a data-lookup task — requires judgment about *why* a discrepancy exists. |
| DRC-03 additional-liability computation | REQUIRES PROFESSIONAL INPUT | Given the one-directional correction asymmetry and interest computation involved. |

## Reconciliation Flow

Per the task's explicit requirement, documenting the intended future MyCA workflow as its own artifact — **no automation of filing is implied or built in this research phase; this is a design description only**, extending `GSTR-1.md`'s equivalent Reconciliation Model to the annual-return context.

```
ACCOUNTING DATA  +  GSTR-1 (full year)  +  GSTR-3B (full year)  +  OTHER GST DATA
   (books of account,        (the year's 12 monthly or           (GSTR-2B-derived
    sales/purchase            4 quarterly outward-supply          ITC data, e-way
    registers, fixed-         filings, already submitted)         bill data, prior
    asset register)                                                DRC-03 payments
        │                            │                                  │
        └────────────────────────────┴──────────────────────────────────┘
                                      │
                                      ▼
                              RECONCILIATION
        (a) Books ↔ GSTR-1 totals (Table 4/5 should equal annual turnover)
        (b) GSTR-1 ↔ GSTR-3B totals for the full year (consistent with the
            monthly/quarterly reconciliation already described in GSTR-3B.md
            and GSTR-1.md, now checked at the annual aggregate level)
        (c) GSTR-3B ITC claims (→ Table 6) ↔ GSTR-2B-derived available ITC
            (→ Table 8A) — the year's single most error-prone reconciliation,
            per this research's findings
        (d) Any prior-DRC-03 payments ↔ Table 9 tax-paid figures
                                      │
                                      ▼
                            GSTR-9 PREPARATION
        (populate Parts I–VI / Tables 1–19; explain any Table 8D difference;
         disclose Part V prior-year-transactions-in-current-year data)
                                      │
                                      ▼
                              USER REVIEW
        (business owner/accountant reviews the prepared annual return —
         the human-in-the-loop checkpoint; given GSTR-9's no-revision rule,
         this review step is higher-stakes than the equivalent step for
         GSTR-1/GSTR-3B, which retain in-return correction pathways)
                                      │
                                      ▼
                          OFFICIAL GST PORTAL
        (GSTR-9 preparation/submission happens entirely on the GST Common
         Portal — MyCA does not operate its own filing channel)
                                      │
                                      ▼
                                 FILING
        (DSC or EVC authentication, per entity type; if any additional
         liability was identified, the corresponding DRC-03 payment should
         be made — before or alongside GSTR-9 filing, per professional
         guidance, since GSTR-9 itself cannot later be revised to reflect it)
                                      │
                                      ▼
                             ACKNOWLEDGEMENT
        (ARN generated and retained; if turnover > ₹5 crore, the portal
         now unlocks GSTR-9C for the same-period reconciliation-statement
         filing, which follows its own, closely-related workflow)
```

This chain deliberately ends at ACKNOWLEDGEMENT (and notes the GSTR-9C handoff where relevant) rather than automating any filing step, consistent with the task's explicit instruction.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; any gap found is documented here, not silently fixed.

### Relevant business-profile questions (`../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md`)

- `BP-009` (GST registered?) — shared top-level gateway.
- `BP-202` (GST registration category) — determines exclusion (composition/ISD/TDS/TCS/CTP/NRTP entities don't file GSTR-9).
- `BP-012` (turnover) — **the central determinant**: resolves both the ₹2cr GSTR-9 threshold and the ₹5cr GSTR-9C threshold.
- `BP-204` (GST filing frequency) — indirectly relevant (GSTR-9 consolidates whichever frequency was used through the year), but not itself a GSTR-9 applicability determinant.

### Entity types

All 12 in `../../00_master/ENTITY_TYPES.md` potentially affected — turnover/registration-category-gated, not entity-type-gated, consistent with the pattern already established for GSTR-3B/GSTR-1/GST Registration.

### GST registration status

Precondition — GSTR-9 applicability is entirely downstream of holding (and the category of) GST registration.

### Turnover-related conditions

₹2cr (GSTR-9 mandatory-filing threshold, now permanent) and ₹5cr (GSTR-9C threshold) — both resolve directly from `BP-012`, no new question needed for the threshold check itself.

### Filing-frequency information

Not a GSTR-9 applicability determinant (GSTR-9 applies annually regardless of whether the taxpayer filed GSTR-1/GSTR-3B monthly or under QRMP through the year) — flagged here only to confirm this was checked and found *not* to be a dependency, rather than left unaddressed.

### Tax-period information

GSTR-9 is inherently tied to the financial year (1 April–31 March) — no separate BP question needed beyond the business's existing operating-period context (`BP-004`, `BP-013`).

### Relevant exemptions

Composition/ISD/TDS/TCS/CTP/NRTP exclusions — already captured via `BP-202`'s registration-category options, no new question needed.

### GSTR-9C applicability dependencies

Fully resolved by `BP-012` against the ₹5cr threshold — no additional BP question needed.

### Genuine gaps discovered (documented, not silently fixed)

1. **No dedicated applicability rule exists for GSTR-9 (or GSTR-9C) anywhere in `01_applicability/APPLICABILITY_RULES.md`.** Unlike GST registration (`RULE-GST-001`/`002`), no `RULE-GST-00X`-equivalent currently encodes "IF `BP-012` > ₹2cr THEN GSTR-9 applies" or "IF `BP-012` > ₹5cr THEN GSTR-9C additionally applies." This is the same category of gap already flagged for GSTR-1 in the prior task (no dedicated frequency/applicability rule) — recommend a future `01_applicability/` revision add both a GSTR-9 and a GSTR-9C rule, cross-referencing this file and `01_applicability/APPLICABILITY_ENGINE.md`'s "Applicable Procedures" table (which already names GSTR-9 as a known form, per that table's pre-existing GST-return-name list, but without frequency/threshold logic attached).
2. **The ₹2cr GSTR-9 exemption's "permanent vs. annually-renewed" legal mechanism is not something any current BP question or rule needs to track** (the *substance* — ₹2cr — is what matters for applicability, not the mechanism) — noted here only to confirm this distinction, while real, does not itself create an applicability-layer gap.
3. **No BP question or rule captures GSTR-9A's applicability for composition taxpayers** — since GSTR-9A's own current status is itself an open research question (extracted-knowledge Open Question #6), this is a downstream gap that can't be closed until that question is resolved.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/gstr_9/SOURCES.md` (50 sources: 6 official/T1–T3, all cited via secondary description — no direct fetch attempted this pass — and 44 secondary T3–T5) and `../../02_extracted_knowledge/gst/gstr_9.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** One formally logged unresolved conflict: `../../05_conflicts_and_review/conflicts/gstr_9_late_fee_cap_above_20cr.md` (>₹20cr late-fee cap, 0.5% vs. 0.25%). One significant claim flagged `REQUIRES VERIFICATION` due to thin sourcing (GSTR-9-non-filing-blocks-GSTR-3B, starting FY 2025-26). Several current-vs-historical distinctions identified and separated (₹2cr exemption mechanism, GSTR-9C certification requirement, Table 8A source) — see `../../02_extracted_knowledge/gst/gstr_9.md`'s Open Questions for the authoritative full list, not repeated here to avoid drift between the two files.

## Last Verified

- **Last verified date:** 2026-08-21 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies; most specific dated anchors found are Notification No. 15/2025–Central Tax (17 September 2025, permanent ₹2cr exemption), Notification No. 07/2023–Central Tax (FY 2022-23 late-fee revision), and Notification Nos. 12/2024–CT and 20/2024–CT (Table 8A source switch, FY 2023-24 onward).
