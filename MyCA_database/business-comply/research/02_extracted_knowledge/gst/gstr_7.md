# GSTR-7 (Return for GST TDS Deductors) — Extracted Knowledge

Research conducted 2026-08-27, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/gstr_7/SOURCES.md`. Structure follows `../../CLAUDE.md` §10's template.

## ⚠️ The single most important fact to get right before reading further

**GST TDS (Section 51, CGST Act) is an entirely separate system from Income Tax TDS (Chapter XVII-B, Income-tax Act).** They are governed by different statutes, apply to different (though sometimes overlapping) sets of deductors, are computed on different bases, and are filed through entirely different returns (GSTR-7 vs. Form 24Q/26Q etc.). **A single payment for a works contract can attract BOTH GST TDS and Income Tax TDS simultaneously** — these are not alternatives, and satisfying one does not exempt a deductor from the other. `[13][27]`

## Procedure

**GSTR-7** is the **monthly** return filed by persons required to deduct **Tax Deducted at Source under GST (Section 51, CGST Act)** — overwhelmingly government departments, local authorities, and specified public-sector/notified entities — reporting the TDS deducted from payments made to suppliers for taxable goods/services, the amount deposited, and any refund of TDS claimed. `[5][9]`

## Legal Basis

- **Section 51, CGST Act, 2017** — the GST TDS deduction requirement, who must deduct, rate, and threshold. `[1][2][4]`
- **Rule 66, CGST Rules, 2017** (referenced generally; not independently detailed to the same depth as Rule 65/Rule 39 were for GSTR-6 in this pass) — GSTR-7 form and manner.

## WHO Must Deduct GST TDS — Section 51

- Central Government departments/establishments.
- State Government departments/establishments.
- Local authorities.
- Governmental agencies.
- Public Sector Undertakings (PSUs), and entities with **at least 51% government equity**.
- Other persons/entities specifically **notified by the Central Government**.
- (One source additionally described "societies registered under Section 51" — this phrasing is imprecise/likely a paraphrase of "societies notified under Section 51's notified-entity category" rather than a distinct fifth category; presented here with that caveat rather than as a confirmed independent category.) `[1][12][15]`

**This is a fundamentally different, and much narrower, population of deductors than Income Tax TDS**, which applies broadly to almost any payer (businesses, professionals, individuals above certain thresholds) making salary, contractor, professional-fee, rent, interest, or commission payments. GST TDS deductors are overwhelmingly government or government-adjacent entities — an ordinary private-sector SME will almost never itself be a GST TDS deductor, even though it will very likely be an Income Tax TDS deductor. `[13][27]`

## Applicability — Threshold and Rate

### Threshold
TDS applies only where the value of a **single contract exceeds ₹2.5 lakh**, **excluding GST**. `[5][15][18]`

### Rate [CURRENT]
- **Intra-state supply:** 1% CGST + 1% SGST/UTGST = **2% total**.
- **Inter-state supply:** **2% IGST**.
- Computed on the **taxable value** (excluding CGST/SGST/UTGST/IGST/cess shown on the invoice), i.e., on the supply's base value, not the tax-inclusive invoice total. `[5][15]`

No historical rate change was identified for GST TDS in this pass — the 1%/1%/2% structure appears to have been the rate since Section 51's inception, though this was not independently cross-verified against a dedicated "rate history" source (contrast the well-documented GST TCS rate change researched for GSTR-8 below).

## Exclusions from Deduction

TDS does **not** apply to:
- Payments to **unregistered suppliers** (they generally don't file GST returns in a way that would let them claim the TDS credit).
- **Exempt or non-taxable supplies.**
- **Composition-scheme suppliers'** invoices (their invoices don't separately show GST in the way TDS deduction assumes).
- Contracts **below the ₹2.5 lakh threshold**.
- Supplies under **reverse charge** (RCM).
- Certain **inter-government/inter-PSU** scenarios.
- Scenarios where the recipient's registration state differs from the place of supply in specific ways. `[35][36][37]`

*(This list rests primarily on a single dedicated source for its full breadth, with individual items corroborated separately elsewhere — flagged `REQUIRES VERIFICATION` for completeness rather than presented as an exhaustive, independently-triple-checked list.)*

## Trigger

A notified deductor making a payment to a supplier under a contract exceeding ₹2.5 lakh (excluding GST) for taxable goods/services, where none of the exclusions above apply.

## Frequency

**Monthly.**

## Deadline — Due Date

**10th of the month following the month TDS was deducted.** `[5][7][9][10][11]` No current-vs-historical due-date change was identified for GSTR-7 in this pass.

## Prerequisites

- GST registration as a **TDS deductor** (a distinct registration category from a regular taxpayer's GSTIN — mechanics not independently re-detailed to the same depth as GST Registration generally in this pass; cross-reference `../gst_registration.md`).
- A TAN or equivalent, depending on the deductor's own registration pathway (not independently confirmed as a GST-TDS-specific requirement distinct from the deductor's GSTIN itself).

## Required Information

- Deductor's GSTIN, legal name, tax period.
- Details of TDS deducted per supplier (deductee) — supplier GSTIN, contract/invoice value, TDS amount by tax head (CGST/SGST/IGST).
- TDS paid/payable, and any TDS refund claimed. `[9]`

## Required Documents

- Underlying contracts/invoices showing the payment triggering the deduction.

## Deduction Timing

TDS is deducted **at the time of payment** to the supplier (or credit to the supplier's account, whichever is earlier, per the general TDS-timing principle common to both GST and income-tax TDS regimes) — not at the time the contract is entered into, and not at invoice-issuance time independent of payment. `[39]` This specific "earlier of payment or credit" framing was found via a single source in this pass and not independently cross-verified against Section 51's own text — flagged `REQUIRES VERIFICATION`.

## Step-by-Step Procedure

High-level only, per this project's established scope boundary:

### Step 1
Confirm the deductor is a notified Section 51 entity, the contract exceeds ₹2.5 lakh (excluding GST), and no exclusion applies.

### Step 2
Deduct TDS (1% CGST + 1% SGST, or 2% IGST) at the time of payment/credit to the supplier.

### Step 3
Deposit the deducted TDS with the government.

### Step 4
File GSTR-7 by the 10th of the following month, reporting deductee-wise TDS details.

### Step 5
GSTR-7A (TDS certificate) is auto-generated once GSTR-7 is filed.

### Step 6
The deductee reviews the auto-populated TDS details (reflected in Part C of their GSTR-2A) and must **actively accept** them, filing the relevant TDS/TCS-credit-acceptance form, before the credited amount reaches their Electronic Cash Ledger.

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in).

## Payment

TDS deducted must be deposited by the deductor; the deductee's credit is a **cash-ledger** credit (not an ITC-style credit-ledger credit), reflecting GST TDS's function as an advance-tax-style deduction rather than an input-tax mechanism. `[21]`

## GSTR-7A — TDS Certificate

**Auto-generated** once the deductor files GSTR-7. **One certificate per GSTIN per return period**, covering all deductions made from that deductee across the period (not one certificate per individual deduction/invoice). `[21]`

## Recipient (Deductee) Credit Mechanics

1. TDS details auto-populate into the deductee's **GSTR-2A, Part C**, after the GSTR-7 due date. `[21]`
2. The deductee must **accept** the TDS (and, where applicable, TCS) credit details — this is an **active step**, not automatic.
3. Only upon acceptance and filing of the relevant credit-acceptance form does the amount reach the deductee's **Electronic Cash Ledger**, usable to discharge their own GST liability. `[21]`

**This is a materially different mechanic from ordinary ITC flow (GSTR-2B auto-reflection)** — GST TDS credit requires deductee action, not mere passive auto-population, before it becomes usable.

## Verification

Not independently detailed to the same depth as other returns in this pass — presumed DSC/EVC by analogy to the general GST-return verification pattern, not independently confirmed against a GSTR-7-specific source. `REQUIRES VERIFICATION`.

## Records / Acknowledgement

Not independently researched in this pass beyond the general ARN-on-submission pattern common to GST returns generally in this project.

## Amendments / Corrections

GSTR-7-specific amendment/correction mechanics were not extensively detailed in the sources reviewed in this pass — flagged as an open question.

## Late Filing / Late Fee

### Current rule [CURRENT]
- **With TDS liability:** ₹200/day (₹100 CGST + ₹100 SGST), capped at **₹5,000**. `[30][33][34]`
- **NIL return:** as of **22 June 2024**, **no late fee applies** to a NIL GSTR-7 — a specific, dated relief distinct from most other GST returns' NIL-return treatment (contrast GSTR-4's NIL cap of ₹500, which is a reduced fee, not a full waiver). `[33]`
- **No late fee applies under IGST** — the late-fee structure is CGST+SGST-only even for inter-state-deducting deductors, an unusual but specifically-reported detail. `[30]`
- **Interest:** 18% per annum on TDS payable, accruing **uncapped** (unlike the late fee, which is capped). `[30]`

These figures were found via general cross-form late-fee-comparison sources rather than a single GSTR-7-dedicated notification citation — flagged `REQUIRES VERIFICATION`.

## Consequences

Beyond late fee/interest, non-filing/incorrect-filing consequences specific to GSTR-7 were not extensively detailed in this pass — general principles (deductee unable to access cash-ledger credit until the deductor files and the deductee accepts) apply by direct implication of the recipient-credit mechanics above.

## Special Cases

- Payments spanning the ₹2.5 lakh threshold via multiple invoices under one contract (aggregation mechanics not independently detailed in this pass — flagged as an open question, given it directly affects threshold determination).
- Government-to-government or PSU-to-PSU payment scenarios excluded from deduction (see Exclusions above).

## Common Errors

Not independently researched to a sourced catalogue in this pass — left as "Not yet researched," consistent with `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## Professional Escalation

Per `../../CLAUDE.md` §13:
- Determining whether a specific entity is a "notified person" under Section 51 (beyond the clear government-department/PSU categories) — the notified-entity category is open-ended by design and requires checking current notifications.
- Any scenario where a single payment potentially triggers both GST TDS and Income Tax TDS, given the two systems' independent, non-overlapping compliance obligations.
- Contract-value aggregation questions where multiple invoices might collectively exceed the ₹2.5 lakh threshold.
- Any deductee failing to see expected cash-ledger credit — resolving this requires checking both the deductor's GSTR-7 filing status and the deductee's own acceptance-step completion.

## Sources

See `../../01_raw_sources/gst/gstr_7/SOURCES.md` — 39 sources total (4 official/T1–T2, 35 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict was logged to `../../05_conflicts_and_review/conflicts/` in this pass. GST TDS was explicitly and repeatedly distinguished from Income Tax TDS throughout, per the task's explicit instruction, including the important point that a single payment can attract both simultaneously. Several claims flagged `REQUIRES VERIFICATION` inline above (the full exclusions list's completeness, deduction-timing "earlier of payment or credit" framing, exact late-fee/NIL-waiver/no-IGST-late-fee sourcing, verification mechanism, contract-aggregation mechanics, and GSTR-7-specific amendment mechanics).

## Open Questions

1. **Whether the deduction-exclusions list is complete** — rests primarily on one dedicated source.
2. **Exact deduction-timing rule** ("earlier of payment or credit") — single-sourced.
3. **Contract-value aggregation mechanics** where multiple invoices under one contract might collectively cross ₹2.5 lakh.
4. **GSTR-7 verification mechanism (DSC/EVC specifics)** — assumed by analogy, not independently confirmed.
5. **GSTR-7-specific amendment/correction mechanics** — not detailed in sources reviewed.
6. **Precise current scope of the "no late fee under IGST" and "NIL-return full waiver since 22 June 2024" rules** — sourced from general comparison articles, not a dedicated notification citation.
7. **Whether GST TDS registration requires a separate process from ordinary GST registration**, and what "TAN" (if any) means in the GST-TDS-deductor context as distinct from the income-tax TAN — not independently clarified in this pass.
