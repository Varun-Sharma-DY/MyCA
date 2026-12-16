# Procedure: GSTR-9 (Annual Return)

Researched 2026-08-21. Source citations `[#]` refer to `../../01_raw_sources/gst/gstr_9/SOURCES.md`'s numbered table. Overall verification status: **SUPPORTED** — no direct primary-text fetch attempted this pass; one formally logged conflict (late-fee cap above ₹20cr turnover); one significant claim (new GSTR-9-non-filing-blocks-GSTR-3B rule) flagged `REQUIRES VERIFICATION` due to thin sourcing despite its potential importance.

## ⚠️ Current-law framing (per this task's explicit emphasis)

GSTR-9 requirements have changed materially over the years — this file explicitly separates **CURRENT** (applicable now, 2026-08-21, for FY 2024-25 and FY 2025-26 filings) from **HISTORICAL** (applied to earlier financial years but has since changed) wherever a distinction was found. Do not assume any figure below without checking which label it carries.

## Purpose of GSTR-9

GSTR-9 is the **annual return** consolidating a full financial year's GST position — outward supplies, inward supplies, input tax credit availed, and taxes paid — drawing together the year's GSTR-1 and GSTR-3B filings into a single annual reconciliation-facing document [1, 7]. Legal basis: **Section 44, CGST Act, 2017**, read with **Rule 80, CGST Rules, 2017** [1, 14, 15, 16].

## Legal Basis

- **Section 44, CGST Act, 2017** — annual return [14, 16].
- **Rule 80, CGST Rules, 2017** — annual return mechanics, exclusions, GSTR-9C threshold [1, 15].
- **Section 47(2), CGST Act, 2017** — late fee for annual return (distinct sub-section from Sec. 47(1)'s general return late fee used for GSTR-3B/GSTR-1) [29, 30].
- **[CURRENT] Notification No. 15/2025–Central Tax**, dated 17 September 2025 — made the ₹2 crore GSTR-9 turnover exemption **permanent**, applicable from FY 2024-25 onward [17, 18].
- **[HISTORICAL] Prior year-specific exemption notifications** — the same ₹2 crore exemption existed for FY 2017-18 through FY 2023-24, but required **separate annual notification** each year rather than being a standing rule [see Applicability below].
- **[CURRENT] Notification No. 07/2023–Central Tax** — revised (reduced) the GSTR-9 late-fee structure into a turnover-tiered form, effective from FY 2022-23 onward [30].
- **[CURRENT] Notification Nos. 12/2024–Central Tax and 20/2024–Central Tax** — underpin Table 8A's auto-population source switching from GSTR-2A to GSTR-2B, effective from FY 2023-24 onward [41].

## Applicability

### Who must file [1, 7, 15]

Every **normal (regular) registered taxpayer** whose aggregate turnover in the financial year **exceeds the current exemption threshold** (see below) — this is the baseline Section 44/Rule 80 position.

### Who is exempt from Rule 80's own text [1, 15]

Per Rule 80 itself: **Input Service Distributors**, persons paying tax under **Section 51** (TDS deductors) or **Section 52** (TCS collectors/e-commerce operators), **casual taxable persons**, and **non-resident taxable persons** are excluded from the GSTR-9 filing requirement entirely (structurally similar to several other returns' exclusion lists documented in `gstr_1.md`/`gst_registration.md`).

### Turnover-based exemption — CURRENT vs. HISTORICAL [7, 17, 18, 20, 21]

- **[CURRENT — permanent, from FY 2024-25 onward]** Taxpayers with **aggregate turnover up to ₹2 crore** are exempt from mandatory GSTR-9 filing, per **Notification No. 15/2025–Central Tax** (17 September 2025). Filing remains **voluntary** for such taxpayers if they choose to file anyway.
- **[HISTORICAL — FY 2017-18 through FY 2023-24]** The same ₹2 crore exemption existed, but was granted via **separate notification for each individual financial year** rather than as a standing/permanent rule — meaning, in principle, the exemption could have lapsed for any given year if the government had not re-issued it. **This is the key current-vs-historical distinction the task asked to be captured explicitly: the exemption's *substance* (₹2 crore) has not changed across years, but its *legal mechanism* has — from an annually-renewed relaxation to a permanent rule.**
- Above ₹2 crore turnover: **GSTR-9 filing is mandatory** [7, 17].

### Composition taxpayers [not independently re-confirmed in this pass, cross-referencing prior research]

One source states composition taxpayers file a *different* annual return (GSTR-9A) rather than GSTR-9 [7] — this is **consistent** with composition taxpayers' general exclusion pattern already documented in `gst_registration.md` and `gstr_1.md` (composition taxpayers file GSTR-4 for periodic returns), but **GSTR-9A's own current status was not independently verified in this pass** — flagged as an open question, since GSTR-9A has historically been suspended/not required in some years of GST's history and this project has not researched it directly.

## Relevant Tax Periods / Filing Frequency

**Annual** — one return per financial year (1 April–31 March), covering that entire year's transactions in one consolidated document [1, 7].

## Due Date and Extension Provisions

- **[CURRENT] 31 December** following the end of the financial year — i.e., FY 2024-25's GSTR-9 was due **31 December 2025**; FY 2025-26's is due **31 December 2026** [1, 7, 15].
- **Extensions are historically common but not guaranteed.** [HISTORICAL example] For FY 2019-20, the due date was extended (in stages) to **31 March 2021** [24] — a very substantial extension, reflecting early-pandemic-era relief. [CURRENT-period example] For FY 2024-25, professional bodies (Bombay Chartered Accountants' Society and others) formally requested an extension citing compliance complexity, and **an extension did occur** [23, 25, 26] — but the **exact resulting revised date was not independently re-confirmed to a specific figure in this pass** (flagged `REQUIRES VERIFICATION`). **Do not assume 31 December is the actual operative deadline for any specific past financial year without checking for a year-specific extension notification** — this is a recurring pattern, not a one-off.

## GSTR-9C Relationship — Reconciliation Statement

- **[CURRENT] Threshold: aggregate turnover exceeding ₹5 crore** triggers a mandatory requirement to additionally furnish **Form GSTR-9C** — a **self-certified** reconciliation statement (no longer requiring third-party CA/CMA certification, per Section 44/Rule 80's current framing) [1, 15, 19, 27, 28]. **Note:** one earlier-found search snippet (from the very first search batch in this pass) described GSTR-9C as "CA or CMA-certified" [first search] — this appears to reflect an **older** requirement, since the Rule 80 description found subsequently (and consistently across multiple sources) uses **"self-certified"** language, consistent with a well-known historical change (GSTR-9C's mandatory third-party certification requirement was removed by amendment some years ago, shifting to self-certification). **This is flagged as a likely current-vs-historical distinction rather than a live conflict** — self-certification is treated as the current position, given it is the more recent and more consistently-repeated framing — but the exact amending instrument/date for the certification-requirement change was **not independently identified in this pass — REQUIRES VERIFICATION.**
- **Sequencing:** GSTR-9C must be filed **alongside/after** GSTR-9 — **"the portal unlocks GSTR-9C only after completing GSTR-9"** [27]. Both share the same **31 December** due date [27, 28].
- **Purpose:** GSTR-9C reconciles the figures reported in GSTR-9 against the taxpayer's **audited financial statements**, reporting differences with reasons [27, 28].
- **Applicability trigger relationship:** every taxpayer required to file GSTR-9C is, by definition, also required to file GSTR-9 (the ₹5cr threshold is a superset condition on top of the ₹2cr GSTR-9 threshold) — a taxpayer cannot be GSTR-9C-liable while being GSTR-9-exempt.

## Relationship with GSTR-1 and GSTR-3B

- GSTR-9 **consolidates** the financial year's GSTR-1 (outward supply detail) and GSTR-3B (summary tax payment) filings into one annual document [1, 7].
- **Table 4 and Table 5** (Part II, outward supplies) are populated based on the year's GSTR-1/GSTR-3B data, and **their total should equal the taxpayer's turnover for the year** [32, 33].
- **Table 6 and Table 7** (Part III, ITC) draw on the year's GSTR-3B ITC claims; **the difference between Table 6 and Table 7 indicates total credit available for utilization** during the year [33].
- **Table 8** cross-checks ITC actually claimed (via GSTR-3B, reflected into Table 6) against ITC that **appears available** per GSTR-2A/2B (Table 8A) — see ITC section below.
- **Correction-mechanism distinction** (consistent with `gstr_1.md`'s and `gstr_3b.md`'s own findings): GSTR-1 errors correct under Section 37(3) mechanics; GSTR-3B errors correct under Section 39(9) mechanics; **GSTR-9 itself cannot be revised at all once filed** — a materially different, stricter regime (see Corrections/Revisions below) [42, 43, 44].

## GSTR-9 Table Structure (Parts I–VI)

Per multiple converging sources [33, 34, 35], the form has **6 parts and 19 tables** [first search]:

- **Part I (Tables 1–3):** Basic registration information (GSTIN, legal/trade name, etc.).
- **Part II (Tables 4–5):** Outward supplies — Table 4 covers taxable, exempt, and nil-rated outward supplies; Table 5 covers other outward-supply detail; **Table 4 + Table 5 together should equal the year's turnover** [32, 33].
- **Part III (Tables 6–8):** Input tax credit — Table 6 (ITC availed, as reported through the year's GSTR-3B filings), Table 7 (ITC reversed/ineligible), and **Table 8** (the reconciliation-facing table comparing claimed ITC against GSTR-2A/2B-derived available ITC, for departmental analysis of over/under-availment) [33].
- **Part IV (Table 9):** Tax paid, by head (CGST/SGST/IGST/cess) and by category (tax, interest, late fee, penalty, other).
- **Part V (Tables 10–14):** Transactions/amendments pertaining to the **previous financial year but disclosed in returns filed during the current financial year** (i.e., late-reported prior-year transactions).
- **Part VI (Tables 15–19):** Other information — demands/refunds, HSN-wise summary of inward/outward supplies (**Tables 17–18, largely optional**), and other declarations [33].

### Optional vs. mandatory tables [34]

Several tables (notably the Part VI HSN summaries, Tables 17–18) have historically been made **optional** for certain financial years/taxpayer categories via specific relaxation notifications — the exact current optional/mandatory status **per table, per FY** was **not exhaustively re-verified table-by-table in this pass**, beyond the general finding that Tables 17–18 are "largely optional" [34]. Flagged as an open question for a future dedicated pass if MyCA needs field-level GSTR-9 preparation logic.

## ITC Reconciliation — Table 8 Detail

- **[HISTORICAL, up to FY 2022-23]** Table 8A auto-populated from **GSTR-2A** [40, 41].
- **[CURRENT, from FY 2023-24 onward]** Table 8A auto-populates from **GSTR-2B** instead — a **permanent** change, per **Notification No. 12/2024–Central Tax** (10 July 2024) and **Notification No. 20/2024–Central Tax** (8 October 2024) [40, 41]. This mirrors the parallel GSTR-2A→GSTR-2B shift already noted generally in the GST ecosystem (cross-reference `gstr_3b.md`'s Rule 36(4) discussion).
- **Table 8D** shows the **difference** between ITC available per Table 8A and ITC actually claimed (Table 6B + 6C-derived, roughly) — a **positive** difference (available-but-unclaimed ITC) should be explained via reconciliation narrative [36].
- **Reconciliation difficulty:** mismatches commonly arise because GSTR-3B's month-by-month ITC claims don't line up cleanly with the year-end GSTR-2A/2B position — this is described as an inherent **source-data-timing** issue, not necessarily an error in the taxpayer's own books [36, 39]. The GSTR-2B switch (being a static, period-locked statement rather than GSTR-2A's dynamic/continuously-updating nature) is reported to **reduce**, though not eliminate, this mismatch [40].
- **Common ITC-related errors** flagged by sources: claiming more ITC via GSTR-3B than the GSTR-2A/2B-available amount; claiming ITC on ineligible items (e.g., employee refreshments, personal expenses); misclassifying ITC across inputs/input services/capital goods categories [36].

## Outward Supplies, Inward Supplies, Tax Liability, Tax Paid

Covered structurally via Tables 4–5 (outward), Tables 6–8 (ITC/inward-supply-linked), and Table 9 (tax paid) above — field-level, line-item detail within each table was not independently researched to the granularity CLAUDE.md's "no step-by-step instructions yet" boundary would exceed for this framework-building phase.

## Amendments, Credit/Debit Notes, Advances

Per Part V (Tables 10–14): the annual return specifically captures **amendments and prior-year transactions disclosed in the current year's returns**, which by extension covers credit/debit notes and advances that were adjusted or corrected across the FY-end boundary — **table-by-table field detail for credit/debit notes and advances specifically within GSTR-9 was not independently broken out in this pass** beyond their general inclusion in the Part V "current year disclosures of previous year transactions" framing. Flagged as an area for deeper research if/when this procedure moves toward `03_verified_procedures/`.

## HSN/SAC Information

Reported in **Tables 17–18** (Part VI), described as "largely optional" [33]. The specific current-FY mandatory/optional status was not independently confirmed — see the Optional vs. mandatory tables note above.

## Exempt / Nil-Rated / Non-GST Supplies

Captured within **Table 4** (per its description as covering "taxable, exempt, and nil-rated supplies" collectively) [32] — not independently broken into a more granular sub-analysis in this pass.

## Reverse Charge

Not independently researched to a GSTR-9-specific level of detail in this pass beyond its general presence in the underlying GSTR-1/GSTR-3B data GSTR-9 consolidates (cross-reference `gstr_1.md`'s Table 4B and `gstr_3b.md`'s reverse-charge treatment). Flagged as an open question for a future pass.

## Imports

Not independently researched in this pass — GSTR-9's treatment of import-of-goods/import-of-services data specifically was not surfaced by any source consulted. Flagged as an open question.

## ITC Reversals

Captured within **Table 7** (Part III) [33] — see ITC Reconciliation above for the broader Table 6/7/8 relationship.

## Previous-Period Corrections / Additional Liability

- **GSTR-9 cannot itself be revised once filed** [43, 44] — see Corrections/Revisions below.
- Where GSTR-9 preparation reveals **additional tax liability** not previously paid (or ITC that should be reversed), the correction is made by **paying the differential via Form DRC-03**, with applicable interest, clearly narrating the financial year and reason for the payment [43].
- **Important asymmetry:** a taxpayer **can** use GSTR-9 (plus DRC-03) to **add** liability or **reduce** claimed ITC (i.e., pay more / claim less than originally reported) — but **cannot** use this route to **reduce** previously-reported liability or **claim additional/excess credit** through the annual return process [43]. This is a one-directional correction mechanism.

## Interest / Late Fee / Payment

- **Late fee — CURRENT structure, per Notification No. 07/2023–Central Tax, effective FY 2022-23 onward** [29, 30]:
  - Turnover **≤ ₹5 crore**: **₹50/day** (₹25 CGST + ₹25 SGST), capped at **0.04%** of turnover in the relevant state/UT.
  - Turnover **₹5 crore – ₹20 crore**: **₹100/day** (₹50 + ₹50), capped at **0.04%** of turnover.
  - Turnover **> ₹20 crore**: **₹200/day** (₹100 + ₹100), capped at either **0.5%** or **0.25%** of turnover — **genuinely disputed across sources; formally logged as an unresolved conflict**: `../../05_conflicts_and_review/conflicts/gstr_9_late_fee_cap_above_20cr.md`. Do not rely on either figure without further verification.
- **[HISTORICAL]** Prior to the FY 2022-23 revision, GSTR-9 late fee is reported to have followed a flatter, less-tiered structure (implied by the framing of Notification 07/2023-CT as a "reduction" — the pre-2023 specifics were **not independently researched** in this pass, since the task's focus is current-law, and this is flagged rather than guessed at).
- **Interest:** GSTR-9 itself is a consolidating/reconciliation return; interest exposure arises from underlying tax underpayment identified through it (paid via DRC-03, as above), at the same Section 50 rates already documented in `gstr_3b.md` (18% p.a. general, 24% p.a. on wrongly-availed-and-utilized ITC) — not independently re-verified as GSTR-9-specific in this pass, but no reason found to expect a different rate.
- **Payment mechanism:** via DRC-03 for any additional liability identified during annual reconciliation, in addition to whatever was already paid through the year's GSTR-3B filings.

## Portal Workflow / Verification / Submission / Acknowledgement

High-level, per this task's scope boundary:

1. Log in to the GST Portal; the system presents auto-populated data drawn from the year's GSTR-1 and GSTR-3B filings [49].
2. Review and correct the auto-populated data where necessary; manually complete any fields not auto-populated [49].
3. Preview the draft return and cross-verify against the taxpayer's own books of account [49].
4. Confirm the declaration and authenticate using **DSC** (mandatory for companies/LLPs) or **EVC** (OTP-based, for other eligible entity types) [12].
5. On successful filing, an **ARN** is generated and communicated via SMS/email — the acknowledgement/proof of filing [12].
6. **GSTR-9 cannot be revised after this point** [43, 44] — see Corrections/Revisions below.

## Corrections / Revisions — Whether Permitted

**Not permitted.** Once GSTR-9 is filed (submitted), **no changes can be made to it** [42, 43, 44]. This is a materially **stricter** regime than either GSTR-1 (correctable via Table 9A/9C in a later period, or GSTR-1A within the same period) or GSTR-3B (correctable via adjustment in a later period's return, per Section 39(9)) — GSTR-9 has **no equivalent correction pathway within the return itself**; any needed correction happens entirely **outside** GSTR-9, via **DRC-03** (see Previous-Period Corrections above).

## Consequences of Non-Compliance

- **Late fee**, per the tiered structure above (one figure disputed — see logged conflict).
- **[REQUIRES VERIFICATION — significant claim, thin sourcing]** Two lower-tier sources report that, **starting from FY 2025-26**, failure to file GSTR-9 by its due date will **block the taxpayer's ability to file subsequent GSTR-3B returns** (described as a **new** linkage not present in prior years, when GSTR-9 non-filing carried only the late-fee consequence) [9, 48]. **Neither source cites a specific notification number for this claim.** Given its potential significance (this would be a materially new and severe consequence, analogous to but distinct from the existing Rule 59(6) GSTR-1-blocking mechanism already documented for GSTR-3B non-filing in `gstr_3b.md`), this is flagged prominently as `REQUIRES VERIFICATION` rather than stated as confirmed fact — **do not encode this into `01_applicability/` or `04_rules/` without independently confirming it against a primary CBIC source first.**
- **E-way bill generation blocking** is a documented consequence of GST return non-filing generally (Rule 138E, triggered by two consecutive periods of non-filing) [46] — but this was found in the context of *general* GST return non-filing (i.e., GSTR-3B-driven, per the existing Rule 59(6)-adjacent mechanism already documented), not independently confirmed as a GSTR-9-specific trigger. Flagged as likely **not** GSTR-9-specific, but not fully disambiguated in this pass.
- **3-year filing bar:** the general 3-year permanent filing bar documented in `gstr_3b.md` (Finance Act 2023 proviso to Section 39, enforced from October 2025) was reported to apply across the GST return suite broadly, including **GSTR-9** by name in the original GSTR-3B research [47] — this project's prior finding is **carried forward and applies here too**, not re-derived independently in this pass.

## Special Cases

- Composition taxpayers file GSTR-9A instead (status not independently re-verified — see Applicability).
- Taxpayers below the current ₹2 crore threshold may file **voluntarily**.
- The GSTR-9C self-certification-vs-CA/CMA-certification distinction (see GSTR-9C Relationship above) is itself a special-case-flavored historical/current split worth double-checking for any specific past-year filing.

## Common Mistakes

Beyond the ITC-related common errors already noted under ITC Reconciliation (excess-ITC claims relative to GSTR-2A/2B, ineligible-ITC claims, ITC misclassification) [36], no further GSTR-9-specific "common mistakes" catalogue was independently researched to a sourced-and-verified standard in this pass. Consistent with `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## Professional Intervention Requirements

Per `../../CLAUDE.md` §13 and the facts above:
- Any Table 8 ITC mismatch requiring reconciliation narrative.
- Any additional-liability determination requiring DRC-03 payment (given GSTR-9's own no-revision rule, getting this right the first time — or handling the DRC-03 correction correctly — carries real stakes).
- GSTR-9C preparation/reconciliation against audited financial statements, for taxpayers above ₹5 crore turnover.
- Any determination involving the disputed >₹20cr late-fee cap, until resolved.
- Any determination resting on the REQUIRES-VERIFICATION GSTR-9-non-filing-blocks-GSTR-3B claim, given its potential severity if confirmed true.

## Open Questions

1. **Late-fee cap above ₹20 crore turnover** — 0.5% vs. 0.25%, formally logged conflict.
2. **GSTR-9-non-filing-blocks-subsequent-GSTR-3B claim** — thinly sourced (2 lower-tier sources, no notification number), flagged for priority verification given its significance.
3. **GSTR-9C certification requirement history** — self-certified (current, well-supported) vs. an apparently-older CA/CMA-certified framing found once — the specific amending instrument/date for this change was not identified.
4. **Exact revised due date for the FY 2024-25 GSTR-9/9C extension** — confirmed an extension occurred, exact new date not independently re-verified.
5. **Table-by-table optional/mandatory status per financial year** — only a general "Tables 17-18 largely optional" finding, not exhaustively re-verified.
6. **GSTR-9A's current status** (for composition taxpayers) — not independently researched in this pass; historically GSTR-9A has been suspended in some years.
7. **Pre-FY-2022-23 (historical) GSTR-9 late-fee structure** — not researched, since out of current-law scope for this pass, but flagged as a gap rather than silently omitted.
8. **Reverse charge and import-of-goods/services treatment within GSTR-9 specifically** — not independently researched.
9. **Credit/debit-note and advances field-level detail within GSTR-9's Part V tables** — only captured at a general "prior-year transactions disclosed in current year" level.
10. **Whether e-way-bill blocking (Rule 138E) is triggered by GSTR-9 non-filing specifically, or only by the underlying GSTR-3B-non-filing mechanism** — not disambiguated.

## Sources

See `../../01_raw_sources/gst/gstr_9/SOURCES.md` for the full numbered list (50 sources: 6 official/T1-T3, all cited via secondary description — no direct fetch attempted this pass — and 44 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT VERIFIED.** One formally logged unresolved conflict (late-fee cap above ₹20cr). One significant claim flagged `REQUIRES VERIFICATION` due to thin sourcing (GSTR-9-non-filing-blocks-GSTR-3B). Multiple current-vs-historical distinctions identified and explicitly separated per this task's emphasis, though several sub-points within those distinctions (exact amending instruments/dates) remain unconfirmed.
