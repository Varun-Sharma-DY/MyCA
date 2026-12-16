# Procedure: GSTR-9C (Reconciliation Statement)

Researched 2026-08-21. Source citations `[#]` refer to `../../01_raw_sources/gst/gstr_9c/SOURCES.md`'s numbered table. Overall verification status: **SUPPORTED** — no direct primary-text fetch attempted this pass; no new formal conflict logged (the one late-fee-adjacent messiness found reconciles into the conflict already logged during GSTR-9 research, not a new dispute); one clearly-outdated source caught and explicitly flagged rather than treated as a live conflict.

## ⚠️ Current-law framing (per this task's explicit emphasis)

GSTR-9C's certification requirement in particular has changed materially — this file explicitly separates **CURRENT** (applicable now, 2026-08-21) from **HISTORICAL** (applied to earlier financial years, has since changed) throughout. **This research also resolves a question left open by the prior GSTR-9 research pass** (`gstr_9.md`'s Open Question #3, "GSTR-9C certification requirement history") — see the Cross-reference note at the end of this file.

## Purpose of GSTR-9C

GSTR-9C is a **reconciliation statement** — it verifies the accuracy of a taxpayer's GST returns (as consolidated in GSTR-9) against the taxpayer's own **audited financial statements**, flagging and explaining any discrepancies for the tax authorities [2, 4]. Its purposes, per sources: supporting an audit trail, reducing the likelihood of departmental notices through proactive disclosure, and providing the DRC-03 mechanism for settling any unreconciled tax difference [2].

## Legal Basis

- **Section 44, CGST Act, 2017** — the same section governing GSTR-9 also provides for GSTR-9C (as a self-certified reconciliation statement — see Certification History below for how this wording itself changed) [14].
- **[HISTORICAL] Section 35(5), CGST Act, 2017 (as originally enacted)** — previously mandated that the reconciliation statement be **certified by a Chartered Accountant or Cost Accountant** following a GST audit. **This section was omitted/substituted, not merely amended in place** — the Finance Act, 2021 removed Section 35(5) and folded the (now self-certified) reconciliation-statement requirement into Section 44 instead [14].
- **Rule 80(3), CGST Rules, 2017** — the operative current rule: every registered person (other than persons covered by the second proviso to Sec. 44, ISDs, Sec. 51/52 registrants, casual taxable persons, and non-resident taxable persons) whose aggregate turnover exceeds **₹5 crore** must furnish a **self-certified** reconciliation statement in Form GSTR-9C along with the annual return, by **31 December** following the financial year end [1, 10, 21].
- **[CURRENT] Notification No. 29/2021–Central Tax**, dated 30 July 2021, effective **1 August 2021** — implemented the removal of mandatory CA/CMA certification [14].
- **Notification No. 30/2021–Central Tax**, dated 30 July 2021 — cited by one source as confirming the ₹5 crore threshold in its current form [2].
- **43rd GST Council Meeting** (28 May 2021) — the policy-level recommendation preceding the Finance Act 2021 amendment [14].

## Certification History — CURRENT vs. HISTORICAL (resolves `gstr_9.md`'s Open Question #3)

- **[HISTORICAL — up to FY 2019-20]** GSTR-9C required a **mandatory GST audit and certification by a Chartered Accountant or Cost Accountant (CMA)**, under the original Section 35(5), CGST Act. This was commonly referred to as the **"GST audit"** — a term whose formal meaning has effectively lapsed along with the requirement it described [16].
- **[CURRENT — from FY 2020-21 onward]** GSTR-9C is **self-certified by the taxpayer's own authorized signatory** — no CA/CMA certification is legally required. This change is exceptionally well-corroborated: **9 independent sources**, including 3 CA-firm-authored commentaries, converge on the same effective date, notification number, and underlying legislative mechanism (Finance Act 2021 → Sec. 35(5) omitted → Sec. 44 amended → Notification 29/2021-CT, 30 July 2021, effective 1 August 2021) [11, 12, 13, 14, 15, 18, 19, 20]. This is treated as **high-confidence SUPPORTED**, not merely "best-available."
- **Practical note:** self-certification does **not** mean professional involvement has become irrelevant — several sources note that many businesses **voluntarily** continue to engage a CA/CMA for accuracy, even though it is no longer a legal mandate; responsibility for correctness has effectively shifted onto the taxpayer's own CFO/finance function [11, 15, 16].
- **⚠️ Caught inconsistency, not a genuine conflict:** one lower-tier secondary source [41] describes GSTR-9C as requiring "certification... signed by a chartered accountant or cost accountant" as though this were still current. Given the overwhelming, notification-anchored, multiply-independently-corroborated evidence for self-certification (above), this single source is judged to be **outdated** (likely reflecting pre-August-2021 information not refreshed) rather than treated as a live, balanced dispute warranting a formal conflict entry. Flagged here as a concrete illustration of why "prefer the latest authoritative source" (per this task's own instruction) matters in practice — not every disagreement between sources is a genuine unresolved conflict; some are simply stale content.

## Relationship with GSTR-9

- GSTR-9C reconciles the figures **already reported in GSTR-9** (the annual return) against the taxpayer's **audited financial statements** [2, 4].
- **Sequencing:** the GST Portal **unlocks GSTR-9C only after GSTR-9 has been filed** — a hard portal-enforced dependency, already documented in `gstr_9.md` and reconfirmed here [2].
- **Applicability relationship:** every GSTR-9C-liable taxpayer (turnover > ₹5cr) is, by definition, also GSTR-9-liable (turnover > ₹2cr) — the ₹5cr threshold is a strict superset condition layered on top of GSTR-9's own ₹2cr threshold.
- **Shared due date:** both share the **31 December** deadline (subject to the same extension-uncertainty pattern documented in `gstr_9.md`).
- **Shared late-fee clock (new finding this pass):** the Section 47(2) late fee for the annual-return-filing obligation **accrues jointly** across GSTR-9 and GSTR-9C — specifically, the fee is calculated **from the later of** (a) the date GSTR-9 was actually filed, or (b) the annual return's due date, **until GSTR-9C is filed**, and **stops accruing only once both returns are filed** [27, 29, 30]. This means filing GSTR-9C late — even where GSTR-9 itself was filed on time — continues the fee clock. **This mechanistic detail layers on top of, rather than replaces, the tiered late-fee structure and its logged >₹20cr cap dispute already documented in `gstr_9.md`** (see Late Fee section below) — not re-litigated as a separate conflict.

## Who Is Required to Furnish It (CURRENT)

Every registered person with **aggregate turnover exceeding ₹5 crore** in the financial year — **excluding** (per Rule 80(3)'s own exclusion list, mirroring GSTR-9's) Input Service Distributors, Section 51/52 registrants (TDS/TCS), casual taxable persons, and non-resident taxable persons [1, 10, 21].

## Who Is Exempt

Taxpayers with turnover **≤ ₹5 crore** — GSTR-9C simply does not apply to them, regardless of whether they file GSTR-9 (mandatorily above ₹2cr, or voluntarily below it) [2, 7].

## Current Turnover/Applicability Conditions

**₹5 crore aggregate turnover**, per Rule 80(3) as currently in force [1, 10, 21] — this figure was **not independently traced back through its own historical evolution** in this pass (e.g., whether ₹5cr itself was preceded by a different threshold in GST's earliest years) — flagged as an open question, since this project's confirmed research only reaches back to the Notification 30/2021-CT confirmation point, not further.

## Relevant Financial Year / Due Date

**[CURRENT]** Filed for the same financial year as, and due on the same date as, GSTR-9 — **31 December** following the financial year end (e.g., FY 2025-26 → due 31 December 2026) [2, 25]. **Extensions follow the same historically-common-but-not-guaranteed pattern already documented in `gstr_9.md`** — for FY 2024-25, an extension was confirmed to have occurred, though the exact resulting date was not independently re-verified in either pass.

## Whether Filing Is Mandatory

**Mandatory** for turnover > ₹5 crore — there is no voluntary-filing option analogous to GSTR-9's sub-threshold voluntary filing (GSTR-9C simply isn't a form a sub-₹5cr taxpayer would file, since it exists specifically to reconcile against audited financials that smaller taxpayers may not even be required to prepare in the same form — cross-reference audit-requirement thresholds under `../../00_master/ENTITY_TYPES.md`, not independently re-cross-checked against the ₹5cr GST threshold in this pass).

## Whether Certification Is Mandatory / Who Can Certify

**Not mandatory (current).** See Certification History above. Where a business voluntarily chooses professional involvement, no source in this pass specified a *formal* "certification" role distinct from the self-certifying taxpayer's own declaration — voluntary CA/CMA involvement today functions as **preparation/review assistance**, not a distinct statutory certification act.

## Who Can Prepare It

**The taxpayer itself** (via its authorized signatory/finance function), with or without voluntary professional assistance [11, 15, 16]. No source suggested any restriction on *who within the business* may prepare it, beyond the general authorized-signatory framework already documented for other GST returns in this project.

## GSTR-9C Table Structure — Part A and Part B

Per converging sources [31, 32, 33, 34, 36], and cross-checked against the official form structure [35] (noting the caveat about that PDF's likely-outdated 2017-era origin):

- **Part A — Reconciliation Statement:**
  - **Basic Details** — financial year, GSTIN, legal/trade name.
  - **Turnover Reconciliation** — compares gross and taxable turnover per **audited financial statements** against the turnover reported in **GSTR-9**.
  - **Tax Paid Reconciliation (Table 9)** — GST-rate-wise comparison (5%/12%/18%/28%/etc.) of tax liability as per audited accounts vs. as reported in GSTR-9, broken down by CGST/SGST/IGST/cess.
  - **ITC Reconciliation** — reconciles ITC availed/utilized per audited financial statements against the ITC figures declared in GSTR-9.
  - **Reasons for Unreconciled Differences (Table 10 / "Table 9R")** — a dedicated section requiring **detailed explanation** for any unreconciled turnover/tax-liability difference.
  - **Additional Liability due to Non-Reconciliation** — a summary section drawing on the Table 6/8/10-level differences (under-reported tax liability or output turnover), to be settled via DRC-03.
- **Part B — Certification** — historically the auditor's certification block; **currently, per the self-certification regime, this section is completed by the taxpayer rather than by an independent auditor** [31].

## Reconciliation Requirements

### Turnover reconciliation
Audited financial statements' gross/taxable turnover vs. GSTR-9-reported turnover [31].

### Taxable turnover reconciliation
A sub-component of the above, isolating the taxable (as opposed to gross/exempt) portion for GST-specific comparison [31].

### Tax liability reconciliation
Rate-wise comparison of tax payable, per audited accounts vs. per GSTR-9 (Table 9) [36].

### Tax paid reconciliation
Comparison of actual tax paid (as reflected in the year's GSTR-3B filings, consolidated into GSTR-9) against the reconciled liability figure — the mechanism by which any shortfall becomes visible.

### ITC reconciliation
Audited-financials-derived ITC vs. GSTR-9-declared ITC [31] — this builds on top of, but is analytically distinct from, GSTR-9's own **internal** Table 8 reconciliation (GSTR-3B-claimed ITC vs. GSTR-2B-available ITC, documented in `gstr_9.md`); GSTR-9C's ITC reconciliation instead compares **GSTR-9's own figures against the books/audited financials**, a different axis of comparison.

### Additional liability
Where turnover, tax-liability, or ITC reconciliation reveals under-reported liability or over-claimed ITC, the **additional liability is quantified and settled via Form DRC-03**, selecting "Reconciliation Statement" from the form's dropdown [37]. Per `gstr_9.md`'s already-documented DRC-03 asymmetry (carried forward, not re-derived independently here): DRC-03 can be used to **add** liability, but **not** to reduce previously-reported liability or claim additional credit through this route.

### Reasons for differences
A **mandatory narrative disclosure** requirement (Table 10/"9R") — not optional even where the reconciling difference is immaterial in the taxpayer's own judgment; sources describe this as a required field, not a conditional one [36].

## Books of Accounts / Financial Statement Requirements

- **Audited financial statements** — Balance Sheet, Profit & Loss Account/Income & Expenditure Statement, and other financial statements for the relevant financial year, uploaded in **PDF format** as part of the GSTR-9C filing [40, 41].
- **GSTR-9 copy** — the annual return for the same financial year, referenced/attached [41].
- Underlying **books of account** supporting the audited financials (not separately uploaded, but must exist and be retrievable to support the reconciliation narrative).

## Audit-Related Information

Given the "GST audit" concept's effective lapse (see Certification History above), the **audit** relevant to GSTR-9C today is the **general statutory/tax audit** the business already undergoes for other purposes (e.g., Companies Act statutory audit, or Income-tax Act tax audit — cross-reference `../../00_master/ENTITY_TYPES.md` and `../../01_applicability/APPLICABILITY_RULES.md` `RULE-MCA-002`/`RULE-ITAX-002`), **not** a GST-specific audit requirement, since that requirement was removed in August 2021. **This is a meaningful terminology trap** — searching for "GST audit" surfaces almost entirely historical/pre-2021 material or material using the term loosely to mean "the reconciliation exercise," not a currently-operative distinct audit obligation.

## Required Documents / Required GST Data / Required Accounting Data

- **Required documents:** Audited financial statements (PDF upload); GSTR-9 for the same period.
- **Required GST data:** The full year's GSTR-1, GSTR-3B, and GSTR-9 figures (consolidated via GSTR-9, which GSTR-9C then reconciles against).
- **Required accounting data:** Audited books of account (Balance Sheet, P&L), underlying ledgers sufficient to explain any reconciling difference.

## Portal Workflow / Filing Procedure / Verification / Submission

High-level, per this task's scope boundary — largely mirrors GSTR-9's own process (documented in `gstr_9.md`), with GSTR-9C-specific additions:

1. File GSTR-9 first — GSTR-9C is portal-gated to unlock only afterward [2].
2. Prepare the reconciliation across Part A's tables (turnover, tax paid, ITC, reasons for difference).
3. Upload the audited financial statements (PDF) and reference the filed GSTR-9 [40, 41].
4. Complete Part B (self-certification, current position — see above).
5. Where additional liability is identified, prepare the corresponding DRC-03 payment [37].
6. Submit via DSC (mandatory for companies/LLPs) or EVC (other eligible entity types) — consistent with the general GST-return authentication pattern already documented across GSTR-3B/GSTR-1/GSTR-9.
7. Retain the resulting ARN as proof of filing.

## Acknowledgement / Records

ARN, generated on successful filing (consistent with the general GST-return acknowledgement pattern). Underlying audited financials, the filed GSTR-9, and any DRC-03 payment record should be retained.

## Amendments / Corrections — Whether Permitted

**Not permitted via any online revision facility** [39]. Per Section 44 read with Rule 80(3): once filed, GSTR-9C **cannot be replaced** if a wrong document was uploaded — there is no portal-based correction mechanism [39]. Where an error is discovered post-filing:

- **For document-level errors** (e.g., wrong audited-financials file uploaded): the taxpayer must **voluntarily and in writing intimate the jurisdictional proper officer**, physically submitting the correct documents alongside the originally (wrongly) uploaded ones, each clearly marked 'Incorrect'/'Correct', retaining a received-stamp/portal-download trail as evidence of bona fide error (relevant to mitigating penalty risk) [39]. **This specific mechanism was reported by a single practitioner-forum source [39] — flagged `REQUIRES VERIFICATION` given its procedural specificity and single-source origin, though it is broadly consistent with how manual correction processes work elsewhere in Indian tax administration.**
- **For liability-level errors** (under-reported tax): settled via **DRC-03**, as already described.

This is **materially the same no-revision posture as GSTR-9** (documented in `gstr_9.md`), extended here with GSTR-9C-specific detail on the document-correction workflow.

## Consequences of Non-Compliance / Late Filing / Interest / Late Fee / Penalty

- **Late fee:** Governed by the **same Section 47(2) tiered structure already documented (and partly disputed) in `gstr_9.md`** — turnover ≤₹5cr → ₹50/day capped at 0.04%; ₹5cr–₹20cr → ₹100/day capped at 0.04%; >₹20cr → ₹200/day capped at **0.5% or 0.25%, disputed** (see `../../05_conflicts_and_review/conflicts/gstr_9_late_fee_cap_above_20cr.md`). **GSTR-9C-specific addition this pass:** the fee clock runs from the later of GSTR-9's filing date or the annual-return due date, and **stops only once both GSTR-9 and GSTR-9C are filed** [27, 29, 30] — meaning a business that files GSTR-9 on time but delays GSTR-9C continues to accrue this joint fee.
- **Interest:** Any additional tax liability identified via reconciliation and paid through DRC-03 carries interest at the same Section 50 rates documented elsewhere in this project (18%/24% p.a.) — not independently re-verified as GSTR-9C-specific in this pass, but no reason found to expect otherwise.
- **The GSTR-9-non-filing-blocks-GSTR-3B claim flagged `REQUIRES VERIFICATION` in `gstr_9.md`** was not independently re-investigated for whether it also applies to (or is triggered by) GSTR-9C non-filing specifically — carried forward as an open question, not re-derived.

## Special Cases

- Sub-₹5cr taxpayers (GSTR-9C simply does not apply, regardless of GSTR-9 status).
- The document-correction-via-physical-intimation mechanism (single-source, flagged for verification).
- Businesses that voluntarily retain a CA/CMA despite self-certification no longer being mandatory.

## Common Errors

Not independently researched to the depth of a sourced "common mistakes" catalogue specific to GSTR-9C in this pass, beyond the general ITC-mismatch patterns already documented in `gstr_9.md` (which apply to the underlying GSTR-9 data GSTR-9C reconciles against). Left as "Not yet researched" for GSTR-9C-specific errors, per `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## Professional Intervention Requirements

Per `../../CLAUDE.md` §13 and the facts above — even though certification is no longer *mandatory*, several scenarios strongly warrant professional involvement:
- Any material turnover/tax-liability/ITC discrepancy requiring the mandatory Table 10 "reasons for difference" narrative.
- Any DRC-03 additional-liability determination arising from GSTR-9C reconciliation.
- The audited-financial-statements reconciliation itself, given it requires comparing GST-return figures against a business's statutory financial statements — a task most SME finance functions will want CA support for even without a legal mandate.
- Post-filing document-correction scenarios (the physical-intimation route), given the single-source, unverified specificity of that mechanism.
- Any determination resting on the still-open >₹20cr late-fee cap conflict or the unverified GSTR-9-blocks-GSTR-3B claim.

## Open Questions

1. **Whether ₹5 crore was preceded by a different GSTR-9C threshold** in GST's earliest years, prior to Notification 30/2021-CT — not traced back further in this pass.
2. **The document-level post-filing correction mechanism** (physical intimation to the jurisdictional officer) — single-source (a practitioner forum post), flagged `REQUIRES VERIFICATION`.
3. **Whether the GSTR-9-non-filing-blocks-GSTR-3B claim (flagged unverified in `gstr_9.md`) extends to or is separately triggered by GSTR-9C non-filing** — not independently investigated.
4. **Exact current table numbering** — cross-checked against multiple 2024-25-dated secondary sources rather than the (likely outdated, 2017-era) official-form PDF mirror found in this pass; table *substance* (turnover/tax/ITC reconciliation, reasons for difference) is well-supported, but exact current table *numbers* were not independently re-verified against a definitively current primary source.
5. **Whether GSTR-9C's own audit-requirement threshold aligns with, or is independent of, other statutory-audit thresholds** already documented elsewhere in this project (e.g., Companies Act Sec. 139 statutory audit, Income-tax Sec. 44AB tax audit) — not cross-checked in this pass.

## Cross-reference note for `gstr_9.md`

This research **resolves `gstr_9.md`'s previously-logged Open Question #3** ("GSTR-9C certification requirement history... exact amending instrument/date for this change was not identified"). The answer: **Finance Act, 2021** (omitting Sec. 35(5), amending Sec. 44) implemented via **Notification No. 29/2021–Central Tax**, dated **30 July 2021**, effective **1 August 2021**, applicable from **FY 2020-21** onward — self-certification is the current position, high-confidence, multiply-corroborated. Per this task's single-procedure scope, no edit was made to `gstr_9.md` itself; this note (and the equivalent note in `00_master/RESEARCH_STATUS.md`) preserves the connection for a future housekeeping pass.

## Sources

See `../../01_raw_sources/gst/gstr_9c/SOURCES.md` for the full numbered list (41 sources: 1 T1 primary rule citation via secondary quotation, 1 mirrored official form PDF of uncertain currency, and 39 secondary T3–T5, including one explicitly-flagged outdated source).

## Verification Status

**SUPPORTED — NOT VERIFIED.** No new formal conflict logged (the late-fee messiness found reconciles into the already-logged GSTR-9 conflict). One clearly outdated source caught and explained rather than treated as a live dispute. Several `REQUIRES VERIFICATION` points remain (document-correction mechanism, exact current table numbering, pre-2021-CT threshold history) — see Open Questions above.
