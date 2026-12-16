# GST Input Tax Credit (ITC) — Complete Lifecycle — Extracted Knowledge

Research conducted 2026-08-28, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/itc/SOURCES.md`. This is one of the most technically dense procedures researched in this project to date. Structure follows the task's own explicit requirement — for every major rule: APPLICABLE WHEN / NOT APPLICABLE WHEN / REQUIRED INPUT/DOCUMENT / CALCULATION-LOGIC / ACTION REQUIRED / SOURCE / AUTOMATABLE OR HUMAN JUDGMENT.

## ⚠️ Read this before anything else in this file

ITC eligibility is **layered**: a claim can pass Section 16's basic eligibility conditions and still be **blocked** under Section 17(5), still need **partial reversal** under Rules 42/43 for mixed taxable/exempt use, still be **reversed** under Rule 37 for non-payment to the supplier or Rule 37A for supplier non-filing, and still be **restricted in utilization** (not eligibility) under Rules 86A/86B. These are **independent, cumulative gates**, not alternatives — a credit surviving one gate still needs to pass the others.

## Legal Basis Overview

Section 16 (eligibility/conditions/time limit), CGST Act, 2017; Section 17 (apportionment, blocked credits), CGST Act, 2017; Rule 36 (documentary requirements, referenced generally); Rule 37 (reversal for non-payment within 180 days); Rule 37A (reversal for supplier's GSTR-3B non-filing); Rules 42/43 (common-credit reversal for exempt/non-business use); Rules 86A (fraud-based blocking) and 86B (1% cash-payment restriction); Rule 88D (automated GSTR-2B-vs-GSTR-3B mismatch intimation, Form DRC-01C).

## 1. Section 16(2) — Basic Eligibility Conditions

- **APPLICABLE WHEN:** Every ITC claim, without exception — these are the four foundational, cumulative conditions.
- **The four conditions:**
  1. **Possession of a valid tax invoice or debit note** issued by a registered supplier.
  2. **The supplier has reported the invoice in their GSTR-1**, and it appears (accepted, per IMS — `../gstr_2b.md`) in the recipient's **GSTR-2B**.
  3. **The recipient has actually received the goods/services** (or, for "bill-to-ship-to" scenarios, deemed receipt per statutory provisions not independently re-detailed here).
  4. **The tax charged has actually been paid to the government** by the supplier — operationally evidenced by conditions 2 above, since GSTR-2B reflects supplier-side reporting.
- **Additional condition:** the recipient must have **filed their own return** (GSTR-3B) reflecting the claim.
- **NOT APPLICABLE WHEN:** Any one condition fails — e.g., invoice not in GSTR-2B (see `../gstr_2b.md`'s own missing-invoice/timing-issue findings), goods/services not yet received, or the recipient's own return unfiled.
- **REQUIRED INPUT/DOCUMENT:** Tax invoice/debit note; GSTR-2B status for the invoice; goods-receipt confirmation.
- **CALCULATION/LOGIC:** Binary gate — all four conditions must hold; no proportionate/partial satisfaction concept at this stage.
- **ACTION REQUIRED:** Reconcile purchase register against GSTR-2B (`../gstr_2b.md`) before claiming.
- **SOURCE:** `[3]`–`[9]`.
- **AUTOMATABLE OR HUMAN JUDGMENT:** Conditions 1/2 (document possession, GSTR-2B presence) are **AUTOMATABLE** via reconciliation (per `../gstr_2b.md`'s own automation analysis); condition 3 (actual receipt) is **DOCUMENT-DERIVABLE or MANUAL** confirmation; the overall eligibility determination for a borderline/disputed case is **PROFESSIONAL JUDGMENT REQUIRED**.

## 2. Section 16(3) — No Dual Benefit with Income-Tax Depreciation

- **APPLICABLE WHEN:** Capital goods/plant and machinery are purchased, and the taxpayer must decide how to treat the GST component of the cost.
- **NOT APPLICABLE WHEN:** N/A — this is a mandatory election, not a conditional trigger.
- **REQUIRED INPUT/DOCUMENT:** Fixed-asset purchase records, showing the GST component separately from the base cost.
- **CALCULATION/LOGIC:** Choose one: (a) claim GST ITC on the tax component and exclude it from the depreciable base for income tax, or (b) include the GST component in the depreciable base (claim income-tax depreciation on it) and forgo GST ITC on that component. **Both cannot be claimed on the same tax component.**
- **ACTION REQUIRED:** Correct bookkeeping segregation — GST component to the ITC account, base cost only to the Fixed Assets account, if ITC is being claimed.
- **SOURCE:** `[59]`–`[65]`.
- **AUTOMATABLE OR HUMAN JUDGMENT:** **PARTIALLY AUTOMATABLE** — the bookkeeping segregation itself is mechanical once the election is made; the election itself is a **PROFESSIONAL JUDGMENT** call weighing GST-ITC value against income-tax depreciation value over the asset's life.

## 3. Section 16(4) — Time Limit for Claiming ITC

- **APPLICABLE WHEN:** Claiming ITC on any invoice or debit note.
- **CURRENT deadline [since Finance Act 2022, effective 1 October 2022]:** the **earlier of** (a) **30 November** following the end of the relevant financial year, or (b) the date of **filing that year's annual return (GSTR-9)**.
- **HISTORICAL deadline [before 1 October 2022]:** the due date for filing the **September** return following the financial year — the Finance Act 2022 extension added roughly **41 extra days**.
- **A separate 2020 amendment [effective 1 January 2021]** delinked a **debit note's** ITC time limit from its **underlying original invoice's** date — the debit note's own issue date/FY now governs.
- **Practical trap:** filing GSTR-9 **before** 30 November **closes the ITC window earlier** than 30 November, since the rule uses "whichever is earlier."
- **NOT APPLICABLE WHEN:** N/A for ordinary claims — but note Rule 37's own reclaim-after-reversal carve-out (below) is **NOT subject to this time limit**.
- **REQUIRED INPUT/DOCUMENT:** Invoice/debit-note date; the business's own GSTR-9 filing date for the relevant FY.
- **CALCULATION/LOGIC:** MIN(30 November of FY+1, GSTR-9 filing date for FY) = deadline.
- **ACTION REQUIRED:** Track unclaimed ITC against this deadline; do not file GSTR-9 prematurely if outstanding ITC claims remain open.
- **SOURCE:** `[10]`–`[17]`.
- **AUTOMATABLE OR HUMAN JUDGMENT:** **AUTOMATABLE** — pure date-arithmetic deadline tracking, a high-value, low-complexity automation target (consistent with similar deadline-tracking findings already made for ITC-04 and LUT elsewhere in this project).

## 4. Section 17(5) — Blocked Credits ("Ineligible ITC")

- **APPLICABLE WHEN:** The underlying goods/service falls into a specifically listed blocked category, **regardless of** whether Section 16(2)'s conditions are otherwise satisfied.
- **Main blocked categories:**
  - **Motor vehicles** for transporting persons with seating capacity ≤13 (including driver) — **UNLESS** used for further supply of such vehicles (dealers), passenger transportation (taxi operators), or driving training.
  - **Food and beverages, outdoor catering, beauty treatment, health services, cosmetic/plastic surgery, club membership, health/fitness-center membership, life insurance, health insurance** — **UNLESS** the business is legally obligated to provide them, or they are used to make a further outward taxable supply of the same category.
  - **Works contract services for construction of immovable property** — **UNLESS** for plant & machinery, or as an input service for a further works-contract supply.
  - **Goods/services received by a taxable person for construction of immovable property on own account** (similar exclusion pattern, plant & machinery excepted).
  - **Employee travel benefits** (leave/home travel concession).
  - (General category, not independently re-detailed to a full list in this pass) goods lost, stolen, destroyed, written off, or disposed of as free samples/gifts.
- **NOT APPLICABLE WHEN:** The specific statutory exception within each category applies (e.g., a taxi operator's motor-vehicle purchase).
- **REQUIRED INPUT/DOCUMENT:** Nature/purpose classification of the purchased goods/service.
- **CALCULATION/LOGIC:** Categorical exclusion — no proportionate credit; either the whole item is blocked or it isn't (contrast Rules 42/43's proportionate mechanism, below, which applies to a *different* problem — mixed taxable/exempt use of an otherwise-eligible credit).
- **ACTION REQUIRED:** Classify each purchase against the blocked-credit list at the point of claiming; reverse if already claimed in error.
- **SOURCE:** `[18]`–`[26]`.
- **AUTOMATABLE OR HUMAN JUDGMENT:** **AUTOMATABLE** for clear-cut categories (e.g., a line-item coded as "employee health club membership"); **PROFESSIONAL JUDGMENT REQUIRED** for ambiguous cases (e.g., disputed "plant and machinery" classification, or whether a specific vehicle purchase falls within an exception) — directly consistent with the mixed-classification finding already made in `../gst_refunds.md`'s own automation analysis for Section 17(5).

## 5. Rules 42/43 — Common-Credit Reversal for Exempt/Non-Business Use

- **APPLICABLE WHEN:** A taxpayer claims ITC on inputs/input services/capital goods used **partly** for taxable supplies and **partly** for exempt supplies or non-business purposes (Rule 42: inputs/input services; Rule 43: capital goods).
- **NOT APPLICABLE WHEN:** The input/capital good is used **exclusively** for taxable supplies (full credit, no reversal) or **exclusively** for exempt/non-business use (already excluded under Section 17(2)/blocked, not a Rule 42/43 proportionate case).
- **Rule 42 formula:**
  - T = total common ITC on inputs/input services for the period.
  - T1 = ITC exclusively for non-business purposes.
  - T2 = ITC exclusively for exempt supplies.
  - T3 = ITC blocked under Section 17(5).
  - T4 = T − T1 − T2 − T3 (exclusively-taxable-use ITC, fully retained).
  - C2 = T4 (the "common credit" pool needing further apportionment) — *(note: T1+T2+T3 must be added back to output liability or otherwise reversed; C2 is what remains for proportionate treatment)*.
  - **D1 (provisional monthly exempt-attributable reversal) = (E ÷ F) × C2**, where E = exempt-supply value for the period, F = total state turnover for the period.
- **Rule 43 (capital goods):** uses a **60-month deemed useful life**; ITC is reversed **monthly**, based on that month's exempt-turnover ratio, for capital goods used for both taxable and exempt supplies.
- **REQUIRED INPUT/DOCUMENT:** Exempt-supply turnover; total state turnover; classification of each ITC line as exclusively-taxable/exclusively-exempt/exclusively-non-business/common.
- **ACTION REQUIRED:** Monthly (Rule 42) or per-capital-good-monthly (Rule 43) reversal computation; **reported in GSTR-3B Table 4(B)**, cross-referencing `../gstr_3b.md`.
- **SOURCE:** `[27]`–`[33]`.
- **AUTOMATABLE OR HUMAN JUDGMENT:** The **formula computation itself is AUTOMATABLE** once E, F, and the T1/T2/T3 classifications are known; **the classification of a given ITC line into T1/T2/T3/T4 is PROFESSIONAL JUDGMENT REQUIRED** in ambiguous cases, **AUTOMATABLE/rule-based** in clear-cut cases (e.g., an input used in a plant that produces only exempt goods).

## 6. Rule 37 — ITC Reversal on Non-Payment to Supplier Within 180 Days

- **APPLICABLE WHEN:** ITC has been claimed on an invoice, but the recipient has **not paid the supplier** (value + tax) within **180 days** of the invoice date.
- **NOT APPLICABLE WHEN:** Payment is made within 180 days, or (per general RCM principles) the supply is under reverse charge (self-paid, no "supplier payment" concept in the same sense — not independently re-confirmed as an explicit Rule 37 exclusion in this pass, flagged `REQUIRES VERIFICATION`).
- **REQUIRED INPUT/DOCUMENT:** Invoice date; payment records to the supplier (full or partial).
- **CALCULATION/LOGIC:** If unpaid at 180 days, reverse the ITC **proportionately** to the unpaid amount, in the **GSTR-3B filed after** the 180-day expiry; **interest under Section 50** (rate mechanics per Rule 88) also applies on the reversed amount.
- **Reclaim:** Once payment is subsequently made, the reversed ITC can be **reclaimed**, and — **importantly, this reclaim is NOT subject to Section 16(4)'s time limit.**
- **ACTION REQUIRED:** Track outstanding-payable ageing against the 180-day mark per invoice; reverse and later reclaim as payments clear.
- **SOURCE:** `[34]`–`[42]`.
- **AUTOMATABLE OR HUMAN JUDGMENT:** **AUTOMATABLE** — a pure date/payment-status monitoring task, given accounts-payable ageing data.

## 7. Rule 37A — ITC Reversal for Supplier's GSTR-3B Non-Filing

- **APPLICABLE WHEN:** ITC has been claimed on a supplier's invoice, but that **supplier fails to file their own GSTR-3B by 30 September** of the financial year **following** the year the ITC was availed.
- **NOT APPLICABLE WHEN:** The supplier files their GSTR-3B by that 30 September deadline.
- **Distinct from Rule 37:** Rule 37 concerns the **recipient's own** payment failure (a commercial/cash-flow matter); Rule 37A concerns the **supplier's compliance default** (entirely outside the recipient's control) — described in sources as "two distinct financial traps."
- **CALCULATION/LOGIC:** If the supplier hasn't filed by 30 September, the recipient must **reverse** the corresponding ITC **by 30 November** of that same following financial year, or **interest under Section 50** applies.
- **Reclaim:** Once the supplier **does** subsequently file their GSTR-3B for the relevant period, the recipient **may re-avail** the reversed credit in a later GSTR-3B — **with no stated time limit on this re-availment.**
- **REQUIRED INPUT/DOCUMENT:** Supplier's own GSTR-3B filing status per period (a **cross-party** data requirement, structurally similar to the supplier-data-dependency already flagged in `../gstr_2b.md`).
- **ACTION REQUIRED:** Monitor supplier filing compliance; reverse by the 30 November deadline where a supplier remains non-compliant.
- **SOURCE:** `[43]`–`[49]`.
- **AUTOMATABLE OR HUMAN JUDGMENT:** **AUTOMATABLE for detection** (supplier GSTR-3B filing status is portal-checkable, in principle, subject to the same integration-capability gap flagged elsewhere in this project); **the reversal/reclaim ACTION itself is a mechanical ledger entry once detected** — overall **PARTIALLY AUTOMATABLE**, with the underlying cross-party data dependency being the genuine constraint (echoing `../gstr_2b.md`'s own "cannot unilaterally resolve a supplier-side problem" finding).

## 8. Rule 88D / Form DRC-01C — Automated ITC-Mismatch Intimation

- **Legal basis:** Notified via **Notification No. 38/2023-Central Tax, dated 4 August 2023.**
- **APPLICABLE WHEN:** The ITC claimed in a taxpayer's GSTR-3B **exceeds** the ITC available in their GSTR-2B by **more than the LOWER of ₹1 lakh or 20% of the GSTR-2B ITC amount.**
- **NOT APPLICABLE WHEN:** The GSTR-3B/GSTR-2B gap is within this threshold.
- **CALCULATION/LOGIC:** System-generated; DRC-01C intimation sent via portal login and email.
- **ACTION REQUIRED (within 7 days of receipt):** Either (a) pay the excess amount plus Section 50 interest via **DRC-03** (`../payment_and_ledgers.md`), or (b) explain the discrepancy on the portal with supporting documents.
- **Related, distinct rule (not independently detailed in this pass):** **Rule 88C/DRC-01B** performs an analogous automated-intimation function for a **GSTR-1-vs-GSTR-3B liability** mismatch (not an ITC mismatch) — flagged as related context, not duplicated from any prior GSTR-1/GSTR-3B research in this project.
- **SOURCE:** `[1]`, `[2]`, `[50]`–`[58]`.
- **AUTOMATABLE OR HUMAN JUDGMENT:** **AUTOMATABLE for detection/flagging** (a direct GSTR-2B-vs-GSTR-3B comparison, consistent with `../gstr_2b.md`'s own reconciliation-automation findings); **the RESPONSE (pay vs. explain) is PROFESSIONAL JUDGMENT REQUIRED**, since it involves assessing whether the excess claim is legitimate (e.g., timing difference) or genuinely erroneous.

## 9. Rule 86A — Fraud-Based Blocking of the Electronic Credit Ledger

- **Legal basis:** Notification No. 75/2019-Central Tax, dated 26 December 2019.
- **APPLICABLE WHEN:** The Commissioner (or an authorized officer) has **"reasons to believe"** ITC has been **fraudulently availed or is ineligible**, and **credit is currently available** in the taxpayer's Electronic Credit Ledger.
- **NOT APPLICABLE WHEN:** No credit balance exists (courts have held Rule 86A **cannot** be used to create a **negative balance** or block **future, not-yet-accrued** credit — affirmed by the **Bombay High Court, October 2025**, and the **Supreme Court, June 2026**, per this pass's sources).
- **Effect:** A **temporary, provisional restriction** on utilizing existing ITC — not a debit or seizure. **Automatically lifts after 1 year** from imposition.
- **REQUIRED INPUT/DOCUMENT:** N/A for the taxpayer (officer-initiated); the taxpayer's response is typically a legal representation/appeal.
- **SOURCE:** `[66]`–`[72]`.
- **AUTOMATABLE OR HUMAN JUDGMENT:** **PROFESSIONAL JUDGMENT REQUIRED / USER CONFIRMATION REQUIRED** entirely — this is an officer-initiated enforcement action, not a taxpayer-side computation; MyCA's role, if any, would be limited to flagging the block and its 1-year auto-expiry, not resolving it.

## 10. Rule 86B — Mandatory 1% Cash Payment for Large Taxpayers

- **Legal basis:** Notification No. 94/2020-Central Tax, dated 22 December 2020, effective 1 January 2021.
- **APPLICABLE WHEN:** A registered person's **taxable supply value** (excluding exempt, nil-rated, zero-rated supplies) **exceeds ₹50 lakh in a given month.**
- **CALCULATION/LOGIC:** ITC cannot be used to discharge **more than 99%** of that month's output tax liability — **at least 1% must be paid in cash.**
- **NOT APPLICABLE WHEN:** Monthly taxable supply value is ≤₹50 lakh (no impact on small/micro businesses); certain exempted categories reportedly exist (e.g., taxpayers with substantial prior income-tax payment history, or meeting specified refund criteria) — **not independently researched to a complete list in this pass**, flagged `REQUIRES VERIFICATION`.
- **REQUIRED INPUT/DOCUMENT:** Monthly taxable-supply-value figure.
- **ACTION REQUIRED:** Ensure at least 1% of monthly output liability is settled via the Cash Ledger, not ITC alone, once the ₹50 lakh monthly threshold is crossed.
- **SOURCE:** `[73]`–`[81]`.
- **AUTOMATABLE OR HUMAN JUDGMENT:** **AUTOMATABLE** — a threshold check and a payment-mix rule, both mechanically computable once monthly taxable-supply data is known; the **exemption-eligibility determination** (if claimed) is **PROFESSIONAL JUDGMENT REQUIRED**.

## 11. ITC on Imports, Reverse Charge, ISD, and Job Work — Special Cases

- **Imports:** ITC available on IGST paid at import, evidenced by the Bill of Entry — cross-references the "Import of Goods" IMS section already documented in `../gstr_2b.md` (effective October 2025).
- **Reverse charge (RCM):** ITC available to the recipient who self-assesses and pays tax under RCM, **subject to timely self-invoicing.** **Rule 47A [CURRENT, effective 1 November 2024]** — self-invoice for RCM supplies from **unregistered persons** must be raised within **30 days** of receiving the supply (Finance Act 2024 amendment to Section 31(3)(f)). The **Section 16(4) ITC time limit is computed from the self-invoice's OWN financial year**, not the underlying transaction date. Non-compliance risks interest/penalty exposure and potential ITC-timing complications. `[82]`–`[85]`.
- **ISD (Input Service Distributor):** ITC distributed by an ISD to recipient branches flows through GSTR-6 (`../gstr_6.md`) into the recipient's GSTR-2B (`../gstr_2b.md`) — full mechanics already documented in those procedures, not re-derived here.
- **Job work:** ITC on inputs/capital goods sent for job work is governed by the goods-tracking (not ITC-claiming) mechanics of ITC-04 (`../itc_04.md`) — the ITC itself was already available at purchase; ITC-04 only tracks the *physical movement* and creates a *reversal risk* if goods aren't returned within the statutory time limit (1 year inputs/3 years capital goods), already fully detailed there.

## Credit/Debit Notes and Their ITC Impact — Cross-Reference

Full mechanics (Section 34, the October 2025 recipient-ITC-reversal-precondition amendment, the financial-credit-note carve-out) are documented in `../invoicing.md`/`../../02_procedures/gst/GST-Invoicing-Credit-Debit-Notes.md`, not duplicated here — this document notes only that a credit note received against a prior purchase **may require the recipient to reverse the corresponding ITC**, per that current-law finding.

## Interest/Penalty Consequences Summary

- Wrongful ITC availment/utilization: **24% interest** (Section 50), cross-referenced to `../payment_and_ledgers.md`.
- Rule 37/37A reversal delays: standard **18%** Section 50 interest on the reversed amount.
- DRC-01C non-response or unexplained excess: potential escalation to formal demand proceedings (Sections 73/74) — not independently detailed to full escalation mechanics in this pass.

## Professional Escalation

Per `../../CLAUDE.md` §13:
- Any Section 17(5) blocked-credit classification in an ambiguous case (e.g., disputed plant-and-machinery status, mixed-use vehicles).
- Any Rule 42/43 common-credit apportionment where the T1/T2/T3/T4 classification is contested.
- Any Rule 86A blocking action — this is an enforcement matter requiring legal representation, not a computational task.
- Rule 86B exemption-eligibility claims.
- DRC-01C responses involving a genuine, non-obvious explanation for the GSTR-2B/GSTR-3B gap.
- The Section 16(3) depreciation-vs-ITC election for significant capital-asset purchases.

## Sources

See `../../01_raw_sources/gst/itc/SOURCES.md` — 85 sources total (2 official/T1, 83 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict was logged to `../../05_conflicts_and_review/conflicts/` in this pass. Section 16(4)'s current-vs-historical deadline (Finance Act 2022, 1 October 2022), Rule 88A's IGST-first ordering (1 April 2019), Rule 88D's ₹1 lakh/20% threshold (4 August 2023), and Rule 86A's "no negative balance" judicial principle (Bombay HC October 2025, Supreme Court June 2026) were all well-corroborated. Several claims flagged `REQUIRES VERIFICATION` (Rule 37's RCM-exclusion status, Rule 86B's complete exemption list, Rule 88C's own mechanics).

## Open Questions

1. **Whether Rule 37's 180-day non-payment reversal explicitly excludes reverse-charge supplies** — not independently confirmed.
2. **Rule 86B's complete exemption-category list** — not independently researched.
3. **Rule 88C/DRC-01B's own full mechanics** (the liability-mismatch counterpart to Rule 88D) — identified only in passing.
4. **The exact "actual receipt" evidentiary standard** for Section 16(2)(b) in edge cases (e.g., bill-to-ship-to, drop-shipment) — not independently detailed.
5. **Goods lost/stolen/destroyed and free-samples/gifts ITC treatment** — general principle noted (blocked), not independently detailed to a full primary-source-anchored treatment in this pass.
