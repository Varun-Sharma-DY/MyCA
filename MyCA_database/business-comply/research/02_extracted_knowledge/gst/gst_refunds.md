# GST Refunds — Complete Application and Processing Workflow — Extracted Knowledge

Research conducted 2026-08-28, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/refunds/SOURCES.md`. This is the broadest single research pass in this project to date — the structure below departs from the single-procedure `../../CLAUDE.md` §10 template where necessary to cover multiple refund categories, forms, and a multi-stage workflow coherently, per the task's own explicit multi-part structure (A–F).

## ⚠️ Read this before anything else in this file

**"GST Refunds" is not one procedure — it is a family of distinct refund categories, each with its own eligibility conditions, relevant date, and (in some cases) its own calculation formula, converging on a shared application form (RFD-01) and processing workflow.** Do not assume any rule below (formula, time limit, provisional-refund eligibility, documentation) applies uniformly across all categories — each is mapped explicitly to the category it governs, per the task's own explicit instruction.

## A. Refund Eligibility — Categories

Per **Section 54, CGST Act, 2017** — described by multiple sources as a **complete, exhaustive code**: courts have held no refund can be granted outside its four corners on equity grounds alone. `[19]` The main categories:

| Category | Description |
|---|---|
| **Zero-rated supplies — export of goods (with payment of IGST)** | IGST paid on goods physically exported, refunded to the exporter. |
| **Zero-rated supplies — export of goods (under LUT/Bond, without payment of tax)** | No IGST paid at export; refund instead claims **unutilized ITC** attributable to the zero-rated supply. |
| **Zero-rated supplies — export of services** | Same LUT/with-payment distinction as goods, but with services-specific documentation (BRC/FIRC — see Section E). |
| **Supply to SEZ unit/developer** | Treated as zero-rated; refund available to the **supplier** (with SEZ-officer endorsement) — see Section B. |
| **Deemed exports** | Specified supplies (e.g., to EOU/EHTP/STP/BTP units) treated as exports despite no physical cross-border movement; refund available to **either** supplier or recipient, not both. `[90]` |
| **Inverted duty structure** | Refund of accumulated, unutilized ITC where the tax rate on inputs exceeds the tax rate on output supplies. |
| **Excess balance in Electronic Cash Ledger** | A taxpayer's own over-deposited cash, unconnected to any specific supply. |
| **Excess tax payment (by mistake)** | Tax paid in excess of actual liability due to error. |
| **Tax paid under the wrong head** (e.g., CGST/SGST paid where IGST was actually due, or vice versa) | A specific mistaken-payment sub-category, distinct in mechanics (see Section E). |
| **Other Section 54(8)(e) categories** | Illegal/unconstitutional levies, double payment, retrospective effect of a notification, refund following order cancellation, and similar residual situations. `[18]` |

`[15][16][17][20][21][110]`

### Relevant Exclusions

Section 54(3)'s proviso **restricts** refund of unutilized ITC in specified circumstances — notably, ITC refund on zero-rated supplies and inverted duty structure is subject to the specific formula-based restrictions in Section E, not an unrestricted "refund whatever ITC is unutilized" entitlement. `[16]`

## B. Applicability — Per Category

### Zero-rated exports (goods/services) — with or without LUT

- **Who can claim:** The exporter (registered person making the zero-rated supply).
- **Conditions:** Valid GST registration; export genuinely occurred (evidenced per Section E's documentation requirements); if claiming under LUT (without IGST payment), a valid **LUT (Form RFD-11)** must be on file for the relevant period.
- **Required registrations:** GST registration; IEC (Importer-Exporter Code, for goods — cross-reference this project's existing `01_applicability/APPLICABILITY_RULES.md` IEC rule, RULE-IEC-001).
- **Time limit:** 2 years from the relevant date (Section 54(1)) — relevant date for exports is generally tied to the date of shipment (goods) or receipt of payment in convertible foreign exchange (services). `[40]`

### Supply to SEZ unit/SEZ developer

- **Who can claim:** The **supplier** (a DTA — Domestic Tariff Area — entity supplying to the SEZ unit/developer), not the SEZ unit/developer itself in the ordinary case.
- **Conditions:** Proof of receipt of goods/services **endorsed by the specified SEZ officer**; a statement of invoice/payment details; a **declaration that the SEZ unit/developer has not availed ITC** on the same supply (preventing double benefit). `[11]`
- **Required documents:** SEZ-officer-endorsed receipt proof, invoice statement, non-availment declaration.

### Deemed exports

- **Who can claim:** **Either** the supplier (if they paid tax but did not collect it from the buyer, and the buyer does not separately claim) **or** the recipient — **not both** for the same supply. `[90]`
- **Conditions:** Supply falls within a notified deemed-export category (e.g., to EOU/EHTP/STP/BTP units).

### Inverted duty structure

- **Who can claim:** A registered person whose **input** tax rate exceeds their **output** tax rate on the relevant supply, resulting in accumulated unutilized ITC.
- **Conditions:** Subject to the Rule 89(5) formula (Section E) — the refund is **not** simply "all accumulated ITC," but a formula-capped amount.
- **Exclusions:** Certain notified goods/services are excluded from inverted-duty refund eligibility even where a rate differential exists (specific excluded-category list not independently detailed in this pass — flagged as an open question).

### Excess Electronic Cash Ledger balance

- **Who can claim:** Any registered taxpayer with a cash-ledger balance exceeding what is needed for actual liabilities.
- **Conditions:** None beyond the balance itself existing — this is the **simplest** refund category, requiring no supply-level eligibility determination at all.
- **Time limit:** **The two-year limitation period under Section 54(1) does NOT apply to this category** — a specific, important exception. `[41]`

### Excess/mistaken tax payment, wrong-head payment

- **Who can claim:** The taxpayer who made the erroneous payment.
- **Conditions:** Evidence of the error (e.g., a payment made under CGST/SGST where IGST was actually due, or an overpayment relative to actual liability).
- **Time limit:** 2 years from the date of payment (the "relevant date" for this category). `[40]`

## C. Forms — Complete Mapping

| Form | Purpose | Stage |
|---|---|---|
| **RFD-11** | Letter of Undertaking (LUT) — filed **before** exporting without IGST payment, to avoid paying tax upfront on zero-rated exports. | Pre-condition, not part of the refund application itself. |
| **RFD-01** | The **main refund application** — covers essentially all Section 54 categories via category-specific statements/annexures. | Application filing. |
| **RFD-02** | **Acknowledgement** of a complete application. | Post-filing, if application is complete. |
| **RFD-03** | **Deficiency memo** — issued if the application is incomplete/deficient. | Post-filing, if application is deficient (alternative to RFD-02). |
| **RFD-04** | **Provisional refund order** — 90% of the claimed amount, for eligible categories (predominantly zero-rated-supply exports), within 7 days of RFD-02 acknowledgment. | Interim, before final scrutiny completes. |
| **RFD-05** | **Payment order** — directs disbursement of the sanctioned amount. | After sanction (provisional or final). |
| **RFD-06** | **Final sanction (or rejection) order** — replaces/finalizes the RFD-04 provisional order after complete scrutiny. | Final determination. |
| **RFD-07** | **Adjustment/withholding order** — Part A: refund adjusted against an outstanding demand; Part B: refund withheld, or a previously-withheld refund released (exact Part A/B allocation for the withholding action itself carries a minor internal source ambiguity — see `SOURCES.md` "Known limitations" #3). | Where an outstanding demand or withholding ground exists. |
| **RFD-08** | **Show cause notice** — issued if the officer believes the claim (or part of it) is inadmissible. | Where the officer disputes admissibility. |
| **RFD-09** | **Reply to show cause notice** — the taxpayer's response to RFD-08. | Taxpayer's rebuttal stage. |
| **RFD-07B / bank-account-validation step** | Bank-account validation, both post-RFD-01 filing and post-RFD-05 payment order. | Disbursement-mechanics checkpoint. |
| **PMT-03** | **Re-credit order** — where a refund claim is **rejected**, re-credits the corresponding amount (which the taxpayer would have debited from their Electronic Credit/Cash Ledger at application time) back to that ledger. | Post-rejection remediation. |
| **RFD-01A** | An apparently **historical/superseded manual-filing variant** of RFD-01 — not independently researched to a full current-vs-historical resolution in this pass; flagged as an open question. | Historical (unconfirmed scope). |

`[8][9][10][56][59][60][61][62][63][70][71][77][84][85][86][117]`

**Not every form applies to every refund category** — per the task's explicit instruction. Provisional refund (RFD-04) is predominantly associated with **zero-rated-supply** claims (exports/SEZ); the excess-cash-ledger-balance category, by contrast, is simple enough that it may not typically involve a provisional-refund stage at all (not independently confirmed either way in this pass, flagged as an open question).

## D. Complete Procedure — Chronological Workflow

High-level per-stage summary; each stage's What-the-taxpayer-does / What-the-officer-does / Required-info / Form / Deadline / Portal-action / Output is captured in the corresponding step of `../../02_procedures/gst/GST-Refunds.md`'s own step-by-step section, not duplicated in full here to avoid drift between the two files.

1. **Determine refund eligibility** — confirm the underlying fact pattern (export occurred, cash-ledger excess exists, inverted-duty-rate differential exists, etc.) matches one of Section 54's categories.
2. **Identify refund category** — map the fact pattern to the specific category (zero-rated/LUT, zero-rated/with-tax, SEZ, deemed export, inverted duty, excess cash ledger, excess/mistaken payment, other Section 54(8)(e)).
3. **Collect required data** — category-specific (see Section B).
4. **Collect supporting documents** — category-specific (see Section E, export documentation).
5. **Reconcile relevant GST data** — GSTR-1 vs. GSTR-3B reconciliation is a **prerequisite** for export-related claims; declared export values must agree between the two, or the claim will be queried before even reaching provisional sanction. `[116]` GSTR-1's **Table 6A** (exports), **Table 6B** (SEZ supplies), and **Table 6C** (deemed exports) are the specific tables feeding this reconciliation — cross-referencing this project's existing `../gstr_1.md` research. `[118]`
6. **Calculate refund amount** — per the category-specific formula (Section E) where applicable; for excess-cash-ledger/excess-payment categories, this is a direct figure, not a formula computation.
7. **Determine applicable limitation period** — 2 years from the category-specific relevant date, **except** excess-cash-ledger-balance claims (no limitation).
8. **Prepare application** — RFD-01, with the correct category-specific statement/annexure (Statement 1–7, exact mapping not fully confirmed in this pass) and supporting documents.
9. **Submit on GST portal** — electronic filing generates an ARN.
10. **Acknowledgement** — RFD-02 (complete application) issued, generally within a short window.
11. **Deficiency handling** — RFD-03 issued within **15 days** if the application is found deficient; **the original application is then NOT further processed — a fresh application must be filed.** `[62][68]`
12. **Provisional refund where applicable** — RFD-04, 90% of the claimed amount, within **7 days** of RFD-02, for eligible (predominantly zero-rated-supply) categories, subject to **system-driven risk-based evaluation**. `[56][58][59]`
13. **Officer processing** — substantive scrutiny of the full claim and supporting records.
14. **Clarification/query handling** — RFD-08 (show cause notice) if the officer believes any part of the claim is inadmissible; taxpayer responds via RFD-09.
15. **Final sanction/rejection** — RFD-06 (sanction, replacing/finalizing any RFD-04 provisional order) or rejection following the RFD-08/RFD-09 exchange.
16. **Refund order/payment** — RFD-05 payment order; disbursement to the taxpayer's validated bank account.
17. **Ledger adjustment where applicable** — RFD-07 Part A (adjustment against an outstanding demand) where relevant; PMT-03 re-credit where a claim is rejected and the taxpayer had debited their ledger at application time.
18. **Appeal/reapplication possibilities** — rejected claims can generally be appealed through the standard GST appellate process (not independently detailed to GST-refund-specific appellate mechanics in this pass); a fresh RFD-01 can be filed after a deficiency memo, within the (adjusted) limitation period.
19. **Record retention** — not independently researched to a refund-specific retention-period figure in this pass; presumed to fall under general GST record-retention principles (themselves not independently re-verified in this project).

**Standard processing timeline:** refund process completed within **60 days** of a complete application, with interest becoming payable if this is exceeded (Section E). `[22][27]`

## E. Refund-Specific Rules — Mapped to Category

### Two-year limitation period and category-specific relevant dates

**Section 54(1):** application must be filed before the expiry of **2 years from the "relevant date."** The relevant date is **not uniform** across categories — this is, per one source, "the most common way a genuine claim becomes time-barred." `[40]`

| Category | Relevant date (as found in this pass) |
|---|---|
| Export of goods | Generally tied to the date of shipment. |
| Export of services | Generally tied to receipt of payment in convertible foreign exchange. |
| Excess/mistaken tax payment | Date of payment. |
| **Excess Electronic Cash Ledger balance** | **No 2-year limitation applies at all** — a specific statutory exception. `[41]` |

**Deficiency-memo period exclusion:** the period between filing the original application and communication of an RFD-03 deficiency memo is **excluded** from the 2-year computation — it does not count against the taxpayer. `[43]`

### Unjust enrichment and the Consumer Welfare Fund

Most refund categories are subject to the **doctrine of unjust enrichment** — the taxpayer must demonstrate the refund will not result in an inequitable benefit from having passed the tax incidence on to another party (typically, the customer). `[47][48]`

- **Where a claim fails this test**, the sanctioned amount is transferred to the **Consumer Welfare Fund** (Section 57) rather than paid to the claimant. `[55]`
- **CA/CWA certification requirement:** for claims **exceeding ₹2 lakh**, a Chartered Accountant or Cost and Works Accountant certificate (Annexure 2 to RFD-01) is required, certifying the tax incidence was not passed on. `[52]`
- **Certificate evidentiary standard:** a CA certificate consistent with the taxpayer's own accounts (balance sheet, P&L) is generally accepted, but a certificate lacking invoice-level support or duty-claim detail has been held insufficient in at least one cited case. `[49]`

**This rule does not apply uniformly** — zero-rated-supply refunds (exports) are commonly understood to be structurally less exposed to unjust-enrichment scrutiny than domestic-transaction-related refunds, though this project's research in this pass did not independently confirm a category-by-category unjust-enrichment-applicability map beyond the general ₹2 lakh CA-certificate threshold — flagged as an open question.

### Export documentation

| Export type | Required documentary evidence |
|---|---|
| **Goods** | Statement of shipping bill/bill-of-export number and date, plus the corresponding export invoice number and date. `[103]` |
| **Services** | **BRC (Bank Realisation Certificate)** or **FIRC (Foreign Inward Remittance Certificate)** — proof of receipt of payment in foreign currency, linked to the specific export transaction. `[103][104][106]` |

**Digital shift:** since the 2016 EDPMS (Export Data Processing and Monitoring System) implementation, exporters increasingly use **digital IRMs/FIRAs** rather than physical FIRCs, which are no longer routinely issued for ordinary trade; banks now commonly upload BRCs directly to the **DGFT portal**, from which they can be retrieved for GST refund purposes. `[108][109]`

### LUT/Bond relationship

Exporting **without** paying IGST upfront requires a valid **LUT (Form RFD-11)**, filed electronically on the GST portal **before** the export occurs, for the relevant financial year. `[24][28]` Exporting **without** a valid LUT on file, but also without paying IGST, is not a compliant path — the LUT is a genuine precondition for the without-tax-payment route, not a formality.

### Formulas — Zero-Rated Supply (Rule 89(4)) and Inverted Duty Structure (Rule 89(5))

**These are two distinct formulas for two distinct categories — do not conflate them.**

#### Rule 89(4) — Zero-rated supply (export/SEZ under LUT, without tax payment)
**Refund amount = (Turnover of zero-rated supply of goods and services ÷ Adjusted Total Turnover) × Net ITC**

- **Net ITC** here (per the sources reviewed) generally **excludes** ITC on capital goods.

#### Rule 89(5) — Inverted duty structure

**[CURRENT, effective from Notification No. 14/2022-Central Tax, dated 5 July 2022]**
**Maximum Refund Amount = {(Turnover of inverted-rated supply of goods) × Net ITC ÷ Adjusted Total Turnover} − {tax payable on such inverted-rated supply × (Net ITC ÷ ITC availed on inputs and input services)}**

**[HISTORICAL, before 5 July 2022]**
**Maximum Refund Amount = {(Turnover of inverted-rated supply) × Net ITC ÷ Adjusted Total Turnover} − tax payable on such inverted-rated supply**

- **Net ITC for Rule 89(5) specifically** = ITC availed on **inputs** during the relevant period **only** — excluding both input services and capital goods. This is a **narrower** Net ITC definition than Rule 89(4)'s own (which includes input services, excluding only capital goods) — **the two rules do not share one universal "Net ITC" definition**, exactly the kind of category-specific mapping the task instructed against conflating. `[30][31][35][38]`

#### Adjusted Total Turnover (shared concept, both rules)
The sum of turnover in a State/UT (excluding services turnover) plus turnover of zero-rated services and non-zero-rated services, **excluding** exempt supplies other than zero-rated supplies, for the relevant period.

### Minimum refund threshold

**[CURRENT — recently changed, single-sourced]** A prior **₹1,000 minimum-refund threshold** for IGST paid on exported goods has reportedly been **removed**, described in one source as a "Budget 2026" change — meaning even sub-₹1,000 refunds are now payable for this category. `[24]` This is a **single-sourced, unconfirmed claim** given its specificity and recency — flagged `REQUIRES VERIFICATION` rather than presented as settled. Whether a general minimum-threshold rule (of any figure) applies to **other** refund categories was not independently confirmed in this pass.

### Provisional refund

**90% of the claimed amount**, via **RFD-04**, within **7 days** of the RFD-02 acknowledgment — **predominantly for zero-rated-supply (export) claims**, subject to **system-driven risk-based identification and evaluation** (per Circular No. 125/44/2019-GST context). `[56][58][59]` **Not a universal feature of every refund category** — e.g., a simple excess-cash-ledger-balance refund, having no supply-level risk profile in the same sense, may not follow this provisional-then-final two-step pattern in the same way (not independently confirmed either way in this pass).

### Deficiency memo

**RFD-03**, issued within **15 days** of application filing if deficiencies are found. **Consequence: the original application is not further processed at all — a fresh RFD-01 must be filed.** The deficiency-to-resubmission period is excluded from the 2-year limitation clock, and the 60-day processing clock **restarts** from the date of resubmission. `[62][63][68][69]`

### Interest on delayed refund (Section 56) — Three Distinct Scenarios, Not One Rate

| Scenario | Rate |
|---|---|
| **Standard delay** — refund not paid within 60 days of a complete application | **6% per annum**, computed as simple interest (Refund Amount × Rate × Days ÷ 365). `[96][102]` |
| **Refund arising from an appellate/court order in the taxpayer's favor**, where the department delays payment beyond 60 days of the post-appeal application | **9% per annum** (per the statutory proviso) — though a **Supreme Court ruling** has reportedly capped this at 6% in at least one case involving delayed IGST refunds, overturning a Gujarat High Court award of 9%, "particularly where the delay is not inordinate." Single-sourced in this pass — flagged for primary-judgment verification before treating the 9% rate as reliably available in practice. `[96]` |
| **Refund withheld under Section 54(11)**, later found payable (e.g., after the appeal/proceeding concludes in the taxpayer's favor) | Interest **"not exceeding six per cent"**, per Section 54(11) itself — a specific, capped-at-6% scenario distinct from both rows above. `[113]` |

**Two-tier computation on appeal-related delays:** where a refund follows an appellate order, one source describes a two-tier interest computation — 6% from day 61 of the *original* application until day 60 of the *post-appeal* application, then 9% from day 61 of the post-appeal application until actual credit. `[96]` This nuance was not independently cross-verified against a second source and is flagged `REQUIRES VERIFICATION`.

### Withholding and recovery (Section 54(10)/(11))

- **Section 54(10):** authorities may **withhold** a refund or **deduct** outstanding liabilities from it if the taxpayer has unfiled returns or unpaid tax/interest/penalty as of the "specified date" (the last date for filing an appeal under the Act). `[112][113]`
- **Section 54(11):** where the underlying order is under appeal or other proceedings, and the Commissioner believes granting the refund would adversely affect revenue due to malfeasance/fraud, the refund may be **withheld** (after a hearing) until the Commissioner determines. `[113]`
- **Judicial safeguard:** courts have held that **a mere intention to appeal is not sufficient** to withhold a refund under Section 54(11) — an **actual pending appeal and a stay order** are required; the withholding power is a procedural tool, not grounds for outright rejection of an otherwise-legitimate claim. `[111]`
- **RFD-07** is the form implementing both the demand-adjustment (Part A) and withholding (Part B, subject to the minor internal-source ambiguity noted in SOURCES.md) actions.

### Re-credit mechanism (PMT-03)

Where a refund claim is **rejected** (fully or partially) after the taxpayer had already **debited** their Electronic Credit/Cash Ledger by the claimed amount at application time, **PMT-03** is the order re-crediting that amount back to the ledger — restoring the taxpayer's position rather than leaving them out both the refund and the ledger balance. `[77]`

## Sources

See `../../01_raw_sources/gst/refunds/SOURCES.md` — 119 sources total (14 official/T1–T2, 105 secondary T3–T5). By far the largest source base assembled for any single research item in this project to date, reflecting the breadth the task explicitly required.

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict was logged to `../../05_conflicts_and_review/conflicts/` in this pass, though several items carry meaningful sourcing caveats flagged inline throughout rather than glossed over: the RFD-07 Part A/B internal ambiguity, the Supreme Court 6%-cap-on-9%-appellate-interest claim (single-sourced), the Budget-2026 ₹1,000-threshold-removal claim (single-sourced, unusually recent and specific), and the two-tier appellate-interest computation (single-sourced). The two formulas (Rule 89(4) zero-rated, Rule 89(5) inverted duty) were kept explicitly separate per the task's instruction, including their genuinely different Net ITC definitions — this is flagged prominently since conflating them would produce materially wrong refund-amount calculations. The current-vs-historical Rule 89(5) formula change (Notification 14/2022-CT) was cleanly resolved.

## Open Questions

1. **Exact category-to-RFD-01-Statement (1–7) mapping** — existence confirmed, precise table not found.
2. **RFD-07's precise Part A/B allocation for the withholding (as opposed to release-of-withholding) action** — minor internal ambiguity in the sources reviewed.
3. **Whether the Supreme Court 6%-cap ruling on appellate-refund interest is a narrow, fact-specific holding or a generally-applicable precedent** — single-sourced, not independently verified against the primary judgment.
4. **Whether the Budget 2026 ₹1,000-minimum-threshold removal is confirmed and its precise scope** — single-sourced, high specificity, recent.
5. **The two-tier (6% then 9%) appellate-refund-interest computation mechanics** — single-sourced.
6. **Whether provisional refund (RFD-04) applies, in practice, to the excess-cash-ledger-balance category** — not independently confirmed either way.
7. **Excluded-goods/services list for inverted-duty-structure refund eligibility** — existence noted, specific list not independently researched.
8. **RFD-01A's exact current-vs-historical status and scope** — encountered once, not independently resolved.
9. **Refund-specific record-retention period** — not independently researched; presumed to fall under general (also not independently re-verified) GST retention principles.
10. **GST-refund-specific appellate mechanics** (as distinct from the general GST appeal process) — not independently detailed in this pass.

## Expansion 2026-09-20 — Export refund (IGST paid vs accumulated ITC under LUT) and other refund categories (requested topics 8 and 9; one procedure, ID preserved); RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Mapping:** "GST Refund — Export / Accumulated ITC" and "GST Refund — Excess Cash Ledger / Other Eligible Refunds" are both covered by this procedure (`PROC-GST-023`, a family-of-categories procedure with forms RFD-01/02/03/04/05/06/08/09, PMT-03, formulas, unjust enrichment and re-credit) — **expanded, not duplicated**; export zero-rating in `PROC-GST-046`, LUT in `PROC-GST-026`, income-tax refunds in `PROC-ITAX-036`. Sources this pass: official GST portal tutorial on RFD-01 (excess cash-ledger refund; Tier 2, opened); ClearTax on Rule 96 vs Rule 89 (opened, Tier 5); search extracts (RegisterKaro/Razorpay/Patron, IR Global on CBDT 90% provisional refund instruction — the IR Global page returned HTTP 403). Statute/Rules text not opened.

### Findings
- **Export refund — two routes (mutually exclusive for the same supply):**
  | | Export **with payment of IGST** (Rule 96) | Export **under LUT/bond** (Rule 89) — accumulated ITC |
  |---|---|---|
  | Refund of | Exact IGST paid | Unutilised ITC on zero-rated supplies, formula-based (Rule 89(4): turnover of zero-rated supply × net ITC ÷ adjusted total turnover) |
  | Application | Shipping bill deemed to be the refund application after GSTR-1/GSTR-3B filing and customs processing (ICEGATE) | Form GST RFD-01 on the portal |
  | Processed by | Customs/ICEGATE (7–15 days after returns and customs clearance per commentary) | GST jurisdictional officer (30–60 days subject to scrutiny, commentary) |
  | Prerequisite | No LUT/bond | LUT/bond (see `LUT.md`) |
  | Documents | Shipping bill, EGM, GSTR-1, GSTR-3B | LUT/bond, invoices, BRC/FIRC, declarations, bank statements |
  | Provisional refund | Not applicable | 90% possible (RFD-04) |
  ClearTax states the exporter cannot claim both for the same supply.
- **Limitation:** 2 years from the relevant date under s.54 — shipping bill date for goods, BRC/FIRC receipt for services (ClearTax; existing file for other categories). The portal does **not** validate the relevant date; the taxpayer must ensure timely filing (official tutorial extract).
- **Restrictions omitted (single secondary source):** Notification 20/2024-Central Tax, effective 8 Oct 2024, omitted Rule 96(10) (blocking IGST-paid refunds for exporters using Advance Authorisation/EPCG/duty drawback) and Rule 89(4A)/(4B) (ITC exclusions on concessionally sourced inputs) — `REQUIRES VERIFICATION` (notification not opened); existing file states restrictions on certain ITC refunds under s.54(3) proviso — the two must be reconciled before encoding.
- **Provisional refund extension (search extracts):** CBIC Instruction 6/2025 extends 90% provisional refund to **inverted duty structure** claims filed from **1 Oct 2025**, sanctioned through risk-identification and evaluation; the existing file describes provisional refund as predominantly for zero-rated exports — update pending verification from the Instruction text.
- **Excess balance in electronic cash ledger (official tutorial, opened):** RFD-01 → Services > Refunds > Application for Refund → reason "excess balance in Electronic Cash Ledger"; prerequisites: applicable returns (GSTR-1, GSTR-3B, CMP-08 or GSTR-4 annual) filed by due dates and latest GSTR-3B filed for the refund period; the system auto-populates the ledger balance and the claim cannot exceed it; no mandatory statement template; up to 10 supporting documents (5 MB each); a draft can be saved for at most 15 days; ARN issued on filing. Search extract of the tutorial adds that the system does not validate the s.54(1) relevant date and that **no time limit** applies to excess cash-ledger balance refunds; no minimum refund amount.
- **Internal inconsistency in the existing file:** it states both "2 years from the date of payment" and "no 2-year limitation" for excess cash-ledger refunds → conflict `../../05_conflicts_and_review/conflicts/gst_excess_cash_ledger_refund_limitation.md`.
- **Other refund categories (from official tutorial titles / extracts):** supplies to SEZ units/developers (with or without payment of tax), **deemed exports** (refund by the supplier or, in specified cases, by the **recipient** via RFD-01A on the portal), **inverted duty structure** (RFD-01A route on the portal), export/zero-rated, excess payment/other refunds; order-based (appellate) refunds are handled through the order/re-credit process (existing PMT-03/RFD-06 mechanics). Category-wise limitation, documents, jurisdiction and interest beyond the existing file were not re-derived; deficiency (RFD-03), rejection (RFD-08/09 exchange), payment order (RFD-05) and re-credit (PMT-03) remain as documented above.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** supply type (export goods/services, SEZ, deemed export, inverted duty, other); route (IGST paid vs LUT); shipping bill/EGM/BRC-FIRC dates; ITC and turnover data for the Rule 89(4) formula; GSTR-1/GSTR-3B filing status; cash-ledger balance; refund history and pending RFD forms; date of payment/relevant date; scheme use (Advance Authorisation/EPCG/drawback).
**CONDITIONS:** IF exported with IGST payment → shipping-bill/ICEGATE refund (Rule 96); IF exported under LUT → RFD-01 accumulated-ITC refund (Rule 89) with formula; cannot combine for the same supply. IF returns not filed for the period → RFD-01 cannot be filed. IF claim is excess cash-ledger balance → amount ≤ available balance; limitation treatment unresolved. IF inverted duty and filed on/after 1 Oct 2025 → 90% provisional refund possible (verify). IF relevant date + 2 years passed → time-barred (except cash-ledger per unresolved reading). IF refund rejected after debiting ledger → PMT-03 re-credit (existing).
**OUTPUTS:** correct refund route; RFD-01/1A or shipping-bill claim; documents; deadlines; provisional refund (RFD-04) eligibility; escalation for rejections, unjust-enrichment questions and scheme-linked restrictions.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Export invoices, shipping bills, BRC/FIRC (dates, values, IGST paid/LUT) | Route, limitation, evidence | GST-023, GST-026, GST-046 | Yes | No | **Yes** | Transaction-level |
| Refund history and pending claims (ARN, status, amount) | Duplicates, follow-up | GST-023 | Yes | No | **Yes** | Yes |
| Cash and credit ledger balances (by head) | Excess cash refund, ITC accumulation | GST-023, GSTR-3B | Yes | **Yes** | **Yes** | Derived (portal data) |
| Input vs output tax rates (inverted duty flag) | Category | GST-023 | Yes | No | No | Later |
| Use of Advance Authorisation/EPCG/drawback | Restrictions (verify) | GST-023, GST-046 | Yes | No | No | Later |
| Bank account details on GST registration | Refund credit | GST-023 | Yes | No | No | Yes |
