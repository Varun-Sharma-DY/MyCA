# GST Payment & Electronic Ledgers

Built from `../../02_extracted_knowledge/gst/payment_and_ledgers.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions beyond the base template: `Data Source Mapping` and `MyCA Applicability Connection` (established in prior procedures).

## ⚠️ Read this before anything else in this file

This document keeps **tax payment**, **ITC utilization**, **cash payment**, **liability creation**, **liability settlement**, **voluntary payment**, and **payment against demand** explicitly distinct throughout, per the task's own instruction — see the dedicated distinction section below.

## Procedure Metadata

- **Procedure ID:** PROC-GST-027 (new)
- **Procedure name:** GST Payment & Electronic Ledgers
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central); the three ledgers/registers and challan mechanism are portal-implemented (gst.gov.in).

## WHAT / WHY

The complete mechanism for discharging GST tax, interest, penalty, and fee liabilities, via three interlocking system ledgers/registers (Electronic Cash Ledger, Electronic Credit Ledger, Electronic Liability Register) and a challan-based payment process. Exists to give both taxpayer and government a transparent, auditable running account of liability, credit, and cash for every GSTIN.

## Applicability

Near-universal — every GST-registered taxpayer with any liability uses this mechanism. Not a selectively-triggered procedure the way most other GST procedures in this project are.

## Legal Basis

Section 49 (payment/ledgers), 49A/49B (ITC-utilization framework), 50 (interest), CGST Act, 2017; Rules 85 (Liability Register, PMT-01), 86 (Credit Ledger, PMT-02), 87 (Cash Ledger/challan, PMT-05/PMT-06), 88A (ITC-utilization order), CGST Rules, 2017. Full detail and per-claim confidence: `../../02_extracted_knowledge/gst/payment_and_ledgers.md`.

## The Three Ledgers/Registers

| | Purpose | Form |
|---|---|---|
| **Electronic Cash Ledger** | Monetary deposits via challan. | PMT-05 |
| **Electronic Credit Ledger** | Self-assessed available ITC. | PMT-02 |
| **Electronic Liability Register** | All liabilities under the Act. | PMT-01 |

**Liability creation** = a return (typically GSTR-3B, `../GSTR-3B.md`) crediting the Liability Register. **Liability settlement** = debiting the Credit Ledger and/or Cash Ledger against that liability.

## Required Information / Documents

Liability amount (from the triggering return); available ITC balance; available cash balance; bank account for NEFT/RTGS where used.

## Step-by-Step Procedure — Challan Generation and Payment

### Step 1
Determine the amount to be paid in cash (after any ITC offset per the utilization order below).

### Step 2
Generate a challan (**Form PMT-06**) on the GST Portal — a **CPIN** is issued.

### Step 3
Pay via net banking, credit/debit card, NEFT/RTGS (submit the generated mandate form to the bank), or over-the-counter (cash/cheque/DD, **capped at ₹10,000 per challan per tax period**).

### Step 4
**Challan expires automatically after 15 days** if unpaid — generate a fresh one if missed.

### Step 5
On successful realization, the collecting bank generates a **CIN**, confirming payment; the amount credits to the Electronic Cash Ledger.

## Order of Utilization of ITC — Section 49A/49B, Rule 88A [CURRENT, since 1 April 2019]

1. **IGST ITC must first be fully utilized against IGST liability.**
2. Remaining IGST ITC may then go to CGST and/or SGST/UTGST, **in any order**.
3. **CGST/SGST/UTGST ITC can only be used (for any tax head) after IGST ITC is fully exhausted first.**

## Interest — Section 50

- **Standard delay** (output tax paid late): **18% per annum**, simple interest.
- **Wrongful ITC availment/utilization or deliberate liability reduction**: **24% per annum.**
- **[CURRENT, Notification 16/2021-CT]** Interest is charged on the **net cash liability** (post-ITC-offset), **except** where the return is filed after proceedings have been initiated (single-sourced exception, `REQUIRES VERIFICATION`).

## DRC-03 — Voluntary Payment

Used for paying tax/interest/penalty **voluntarily**, before an SCN or within 30 days of one. Common triggers: post-audit shortfalls, excess-ITC findings, self-discovered under-reporting, reconciliation/scrutiny mismatches. Filed via GST Portal → Services → User Services → My Applications. Tax offsettable from Credit or Cash Ledger; **interest and penalty must be paid in cash only**. Updates all three ledgers/registers; generates a **PRN**. **Timely payment (pre-SCN or within 30 days of one) can reduce/eliminate Section 73/74 penalty exposure** — down to zero in non-fraud cases.

## Distinguishing Payment Types (Task-Required)

- **Tax payment** = the general act of discharging liability (cash or ITC).
- **ITC utilization** = one *method* of payment, governed by the Rule 88A order.
- **Cash payment** = funding the Cash Ledger via challan — needed for whatever portion ITC cannot cover.
- **Liability creation** = a return crediting the Liability Register.
- **Liability settlement** = debiting Cash/Credit Ledgers to clear a Liability Register entry.
- **Voluntary payment** = DRC-03, self-initiated.
- **Payment against demand** = settling a department-raised demand — can also use DRC-03, but the trigger/legal posture differs from a purely self-discovered voluntary payment.

## Dependencies on Other GST Procedures

GSTR-3B (`../GSTR-3B.md`) is the primary liability-creation trigger in the ordinary cycle. CMP-08 (`../CMP-08.md`) performs the analogous cash-only function for composition taxpayers. GSTR-10 (`../GSTR-10.md`) and GST Registration Cancellation's Rule 44 amount (`../GST-Registration-Cancellation.md`) are both settled via the Cash Ledger specifically. Excess cash-ledger-balance refunds and PMT-03 re-credit-on-rejection are documented in `../GST-Refunds.md`, not duplicated here.

## Official Portal

GST Portal (gst.gov.in).

## Failed/Incorrect Payments

Track via the portal's payment-status facility where a CIN isn't generated despite a bank debit; **PMT-07** identified as a related grievance form, not independently detailed — `REQUIRES VERIFICATION`.

## Ledger Reconciliation

Periodic reconciliation of all three ledgers against the taxpayer's own books — mechanics not independently detailed beyond the general principle; flagged as an open question.

## Records / Acknowledgement

CPIN and CIN as the challan/payment record trail; PRN for DRC-03 filings.

## Common Errors

Not independently researched to a sourced catalogue in this pass — left as "Not yet researched," per `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Any DRC-03 scenario involving audit/investigation/scrutiny findings — determining the correct amount and Section 73/74 exposure requires judgment.
- Interest-computation disputes (net vs. gross liability basis).
- Failed-payment scenarios not resolved by the portal's own tracking tools.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| Liability amount (from GSTR-3B/CMP-08) | AUTOMATABLE, once the triggering return's own figures are known | Directly derived from already-computed return data, not new data collection. |
| ITC-utilization-order computation (Rule 88A) | AUTOMATABLE | A deterministic, rule-based sequencing calculation. |
| Challan generation and CPIN tracking | AUTOMATABLE for data population; USER CONFIRMATION REQUIRED for actual payment authorization | MyCA can prepare the challan; the taxpayer/signatory must authorize the actual money movement — consistent with this project's standing principle that MyCA guides but does not autonomously move funds. |
| DRC-03 triggering-cause determination (audit finding, scrutiny mismatch, self-discovered error) | PROFESSIONAL JUDGMENT REQUIRED | Determining the correct amount and legal characterization of a voluntary payment is not a mechanical task. |
| Interest calculation | AUTOMATABLE, given the correct rate (18%/24%) and liability base are known | Simple-interest arithmetic once the classification (standard delay vs. wrongful ITC) is made — that classification itself may need professional input in disputed cases. |

**What MyCA would need to know to eventually support this procedure:** (1) real-time or near-real-time visibility into all three ledgers (requires the same GST-portal integration-capability gap already flagged for GSTR-2B/GSTR-2A); (2) the triggering return's computed liability; (3) a clear boundary between MyCA preparing a payment and the taxpayer authorizing it — MyCA should never be represented as able to autonomously execute a GST payment.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### Applicability level

**Universal / registration-level** — applies to every GST-registered taxpayer with any liability, the broadest applicability scope of any procedure researched in this project to date (broader even than GSTR-2B's own "every normal taxpayer" scope, since this includes composition taxpayers via CMP-08 too).

### Genuine gaps discovered (documented, not silently fixed)

1. **No dedicated rule exists for this procedure in `01_applicability/APPLICABILITY_RULES.md`** — but unlike every other procedure in this project, this may not represent a meaningful gap at all, since applicability is universal and fully derivable from `BP-009` (GST registered?) alone, with no further branching needed — similar in kind to GSTR-2B's own "cleanest applicability, non-gap" finding, now observed a second time for an even broader-scoped procedure.
2. **No BP question or applicability structure addresses ledger-balance state** (cash/credit ledger balances, outstanding liability) — a genuinely transaction/account-state-level data point with no home in a business-profile questionnaire, consistent with the recurring transaction-level-data boundary already identified across multiple procedures in this project.
3. **Rule 86B's ₹50 lakh monthly-taxable-supply threshold** (mandatory 1% cash payment, documented fully in `../ITC.md`) has no representation anywhere in the applicability layer — a genuinely new, specific threshold this project has not previously captured.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/payment_and_ledgers/SOURCES.md` (46 sources: 8 official/T1–T2, 38 secondary T3–T5) and `../../02_extracted_knowledge/gst/payment_and_ledgers.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` this pass. The three-ledger framework, Rule 88A ordering, and 18%/24% interest split were all well-corroborated. See `../../02_extracted_knowledge/gst/payment_and_ledgers.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-28 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies; the most specific dated anchors are Notification No. 16/2019-CT (Rule 88A, 1 April 2019) and Notification No. 16/2021-CT (net-liability interest basis).
