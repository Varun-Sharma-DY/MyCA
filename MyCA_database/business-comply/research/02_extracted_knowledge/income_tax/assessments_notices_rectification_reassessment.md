# Income Tax Assessments, Notices, Rectification & Reassessment — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/assessments_notices_rectification_reassessment/SOURCES.md`. **New procedure, `PROC-ITAX-018`**. ⚠️ Read `self_assessment_tax.md` (`PROC-ITAX-007`) and `advance_tax.md` (`PROC-ITAX-006`) first.

## Legal Basis

Income-tax Act, 1961 — Sections 143(1) (summary intimation), 142(1) (pre-assessment inquiry), 139(9) (defective return), 143(2)/(3) (scrutiny assessment), 144 (best judgment assessment), 147-149 read with 148/148A (reassessment/income escaping assessment), 153A-153C (search assessments), 154 (rectification), 156 (demand notice). **Income-tax Act, 2025 successor numbering is only partially confirmed**: faceless/electronic assessment now has explicit statutory authority under (new) **Section 532**; a savings clause for pending proceedings is (new) **Section 536**; the search-assessment mechanism is described as merged into the new Act's own "Section 147" — **a distinct provision from the new Act's reassessment framework, itself also derived from old 147-149/148A; these must not be conflated despite both tracing back to "Section 147"-family concepts.**

## Applicability

Every return filer is subject to at least the summary Section 143(1) intimation process; scrutiny/reassessment/best-judgment assessment apply only where the return is selected (by risk-based or targeted criteria not detailed in this pass) or where income is found to have escaped assessment.

## The Assessment/Notice Taxonomy (Current, Old-Act Numbering — New-Act Mapping Largely Unconfirmed)

| Old Section | Purpose | Timeline/Note |
|---|---|---|
| **143(1)** | Summary intimation — arithmetic/incorrect-claim checks, centrally processed | **9 months from close of the financial year** to issue; taxpayer gets a **30-day response window**. |
| **142(1)** | Pre-assessment inquiry notice — AO calls for documents/particulars before completing assessment | — |
| **139(9)** | Defective-return notice | — |
| **143(2)/(3)** | Scrutiny assessment — detailed examination | Now substantially administered as a **faceless** process, given explicit statutory backing under new Section 532. |
| **144** | Best judgment assessment — where the taxpayer fails to file/respond/maintain records | AO must still give the taxpayer an opportunity to respond before an ex-parte order — a retained safeguard. |
| **147-149 + 148A** | Reassessment — income escaping assessment | Consolidated into a new framework; **exact new section numbers unconfirmed and internally inconsistent across sources** (see Open Questions). |
| **153A-153C** | Search-triggered assessment | Merged into the new Act's own "Section 147" — **a DIFFERENT provision from the new Act's general reassessment mechanics**, despite tracing back to the same numbering family. |
| **154** | Rectification of mistakes apparent from the record | **4 years from the end of the financial year in which the order sought to be amended was passed.** New-Act number unconfirmed. |
| **156** | Demand notice | Issued following an assessment order determining tax payable. New-Act successor: **Section 289** — single-sourced, `REQUIRES VERIFICATION`. |

## ⚠️ Genuine Number-Reuse Risk, Flagged With Maximum Prominence

The new Income-tax Act 2025's own **Section 147** (search-assessment successor) is **NOT the same provision** as the mechanics colloquially still called "Section 147" when people refer to reassessment/income-escaping-assessment (itself now consolidated elsewhere, exact number unconfirmed). Because both are within the same broad "assessment triggered by new information" family, and because at least one source uses "Section 147" loosely to describe the new Act's search-assessment provision specifically, **MyCA's own section-reference data model must not assume "Section 147" means one single fixed thing across old and new Act citations** — this is analogous to this project's other confirmed number-reuse traps (ISMW/CLRA Form XIII; Section 92 gifts-vs-transfer-pricing, found elsewhere in this same batch).

## ⚠️ Internal Inconsistency — Reassessment Notice Mechanics

One source describes the reassessment-notice chain as running through new Sections 279 (assessment/reassessment bar without notice)/280 (notice, successor to old 148)/281 (procedure), while the primary narrative source (TaxGuru, directly fetched) instead frames the consolidation around new Sections 147 (as above) and 536 (savings clause), without mentioning 279-281 at all. **Not reconciled in this pass** — flagged as an internal inconsistency in the secondary material, not escalated to a formal conflict since neither source is a clear, comparable-tier primary citation.

## Trigger

Filing of a return (triggers the 143(1) intimation process); selection for scrutiny; discovery of income escaping assessment; a mistake apparent from the record (rectification); a search/survey action (search assessment).

## Frequency

Per assessment year, as triggered by the above events — not a recurring periodic obligation in itself.

## Deadline

- 143(1) intimation: 9 months from close of the financial year.
- 154 rectification: within 4 years from end of the FY in which the original order was passed.
- Other timelines (scrutiny completion, reassessment notice issuance windows) not independently confirmed in this pass.

## Prerequisites

A filed (or, for reassessment, even an unfiled) return for the relevant assessment year.

## Required Information

Not independently researched as a document/data checklist in this pass — this procedure documents the assessment *mechanism*, not a taxpayer-initiated filing requiring its own document list.

## Required Documents

Responsive documents/particulars as called for under a 142(1) inquiry notice — not independently catalogued.

## Calculations

Not applicable directly — any resulting tax demand (Section 156) would flow from the assessment order's own computation, cross-referenced to `advance_tax.md`/`self_assessment_tax.md` for the underlying tax-computation mechanics.

## Step-by-Step Procedure

1. Return is filed; Section 143(1) summary intimation issues within 9 months of FY-close.
2. Taxpayer has 30 days to respond to any 143(1) discrepancy flagged.
3. If selected for scrutiny, a 142(1) inquiry notice may issue, followed by a 143(2)/(3) assessment — now substantially faceless.
4. If the taxpayer fails to respond/file/maintain records, a 144 best-judgment assessment may follow, after an opportunity to be heard.
5. If income is later found to have escaped assessment, the reassessment framework (old 147-149/148A, new-Act numbering unconfirmed) applies.
6. A mistake apparent from the record may be corrected via a 154 rectification application, within 4 years of the original order.
7. Any resulting tax demand issues via a 156 notice.

## ⚠️ Expansion 2026-09-16 (second) — e-Proceedings Online Response Workflow

Closes a genuine gap: HOW a taxpayer actually responds to any of the above notices via the portal, as distinct from what each notice means.

**General e-Proceedings mechanics (current)**: login to the e-Filing portal (PAN/password/captcha) → 'e-Proceeding' menu → select the specific notice by Proceeding Name/Notice Reference ID.
- **For a 143(1) adjustment**: click each flagged variance individually and select **Agree** or **Disagree**, saving after each — a per-item, not blanket, response.
- **For a 142(1) notice specifically**: the response mechanic is DIFFERENT — submission redirects the taxpayer to the 'e-File > Income Tax Return' page to upload the return itself, rather than the variance-by-variance response used for 143(1).
- **E-Verification**: via EVC or DSC.
- **⚠️ Hard deadline, single-sourced**: Submit Response is available only until **7 days before the Proceeding Limitation Date, 6 PM** — and a submitted response **cannot be edited** afterward. `REQUIRES VERIFICATION` against the official User Manual's full text.

## Exceptions

Not independently researched — specific carve-outs from scrutiny/reassessment triggers were not confirmed.

## Corrections

Section 154 rectification is itself the correction mechanism for the assessment process — see above. **⚠️ Expanded 2026-09-16 (second) — the three online rectification-request TYPES (via Services > Rectification on the e-filing portal)**:
1. **"Reprocess the Return"** — the simplest type; submit and e-verify, no data re-entry required.
2. **"Tax Credit Mismatch Correction"** — for TDS/advance-tax/self-assessment-tax credit discrepancies.
3. **"Return Data Correction"** — for errors within the filed data itself.

A newer portal feature, **"Request to AO Seeking Rectification"**, was also identified as a distinct, direct-to-AO route — not independently, deeply researched in this pass.

## Consequences

## ⚠️ Expansion 2026-09-16 — Outstanding Demand: Interest, Penalty & the Portal Response Mechanism

What happens after a Section 156 demand notice — genuinely uncovered by both this file's own prior pass and by the Penalties/Prosecution/Interest procedure (`../penalties_prosecution_interest_consequences.md`, independently verified as not covering Sections 220/221):

**Section 220(2) — Interest on Unpaid Demand (Current, 1961 Act)**: if the demand isn't paid within **30 days** of service, **simple interest at 1% per month (or part of a month)** accrues automatically from the due date until payment — not discretionary. If the underlying tax payable is later reduced (e.g., on appeal or rectification), interest is proportionately reduced and any excess already paid is refunded (first proviso).

**Section 221 — Penalty for Default (Current, 1961 Act)**: where an assessee defaults (or is deemed in default), the AO **may** levy a penalty **in addition to** the arrears and Section 220(2) interest — capped so the **total penalty cannot exceed the tax in arrears** (Section 220(2) interest itself is excluded from that cap). The assessee must be given a reasonable opportunity to be heard, and no penalty applies where the default is shown to have good and sufficient reason.

**Responding to Outstanding Demand (Current, e-Filing Portal, directly confirmed via an official Income Tax Department User Manual)**: three response options — (1) **"Demand is Correct (Unpaid)"** → Pay Now via e-Pay Tax; (2) **"Demand is Correct (Already Paid)"** → upload challan proof (BSR code, serial number, payment date, challan copy); (3) **"Disagree with Demand"** → select disagreement reasons, pay any undisputed remaining portion if partially disputing. Submission yields a Transaction ID; all responses remain viewable on the portal.

**New finding, resolving a prior gap**: old **Section 156** → new **Section 289** — single-sourced, `REQUIRES VERIFICATION`. Sections 220's and 221's own new-Act successor numbers were not found.

**Cross-reference, not re-derived**: Section 245 (adjusting a *refund* against an outstanding demand, as distinct from the general demand-response mechanism above) is fully documented in `../refunds_interest_adjustment.md` — not duplicated here, per `CLAUDE.md` §16.

## Reconciliation

Not applicable.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any scrutiny assessment (143(2)/(3)) — professional representation strongly advisable given the detailed-examination nature.
- Any reassessment notice — determining whether the department's "income escaping assessment" basis is valid is a substantive legal question.
- Any best-judgment assessment (144) — indicates a serious compliance breakdown (non-filing/non-response) requiring urgent professional intervention.
- Distinguishing whether a specific "Section 147" citation refers to the old-Act reassessment provision or the new-Act's own, differently-scoped Section 147 — a genuine interpretive risk this file explicitly flags.
- **New (2026-09-16)**: any Section 221 penalty-for-default dispute (the "good and sufficient reason" exception is a fact-intensive determination), and any outstanding-demand disagreement requiring supporting documentation.

## Sources

`../../01_raw_sources/income_tax/assessments_notices_rectification_reassessment/SOURCES.md` (22 sources: 2 official/T1-T2, 20 secondary T4-T5).

## Verification Status

**PARTIALLY VERIFIED.** The old-Act notice/assessment taxonomy and the 143(1) 9-month/30-day timelines and the 154 4-year rectification window are corroborated (SUPPORTED). The Income-tax Act 2025 successor-section mapping is **largely unconfirmed** and internally inconsistent across the two most detailed sources gathered (REQUIRES VERIFICATION). No conflict formally logged (the inconsistency is treated as imprecise secondary paraphrasing of a complex framework, not two comparable-tier primary sources in direct disagreement). **⚠️ Expanded 2026-09-16**: Section 220 (1%/month interest)/Section 221 (penalty, capped at tax-in-arrears) mechanics and the official three-option outstanding-demand response process are now well-corroborated, including a directly-fetched official Income Tax Department User Manual. A new, single-sourced Section 156→289 mapping was found. **⚠️ Expanded 2026-09-16 (second)**: the e-Proceedings online response workflow (per-variance response for 143(1), return-upload for 142(1)) and the three Section 154 online rectification-request types are now documented.

## Open Questions

1. The exact Income-tax Act 2025 successor section numbers for 143(1), 143(2)/(3), 144, 147-149, 148A, 154, 142(1), 139(9), 220, and 221 — only Sections 532 (faceless authority), 536 (savings clause), and (single-sourced) 289 (demand notice) are confirmed with any specificity.
2. The reconciliation between the "147+536" framing and the "279/280/281" framing for the reassessment-notice mechanism — unresolved internal inconsistency.
3. Whether the new Act's own "Section 147" (search-assessment successor) risks being confused with reassessment mechanics in general usage — flagged as a live risk, not resolved.
4. Scrutiny-selection criteria (risk-based parameters) — not researched in this pass.
5. Exact reassessment time limits (how far back income-escaping-assessment can reach) — not independently confirmed.
6. **New (2026-09-16)**: the "Request to AO Seeking Rectification" newer portal feature — identified but not independently, deeply researched; the exact e-Proceedings response-deadline rule (7 days before Proceeding Limitation Date, 6 PM) — single-sourced, not cross-verified against the official User Manual's full text.
6. **New (2026-09-16)**: Sections 220's and 221's own new-Act successor numbers; whether the single-sourced Section 156→289 mapping holds up against a second source.

## Last Verified

- **Last verified date:** 2026-09-16 (expanded; original draft 2026-09-16, same day).
- **Source publication/update date:** Varies; TaxGuru source undated within the fetched excerpt but discusses the Income-tax Act 2025 as prospectively effective April 2026.
