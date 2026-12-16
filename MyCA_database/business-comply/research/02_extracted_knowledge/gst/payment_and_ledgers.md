# GST Payment & Electronic Ledgers — Extracted Knowledge

Research conducted 2026-08-28, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/payment_and_ledgers/SOURCES.md`. Structure follows `../../CLAUDE.md` §10's template.

## ⚠️ Key distinctions before reading further

Per the task's explicit instruction, this document keeps these concepts separate throughout: **tax payment** (the act of discharging liability) vs. **ITC utilization** (offsetting liability with credit, not cash) vs. **cash payment** (funding the Electronic Cash Ledger) vs. **liability creation** (a GSTR-3B filing generating a liability entry) vs. **liability settlement** (debiting cash/credit ledgers against that liability) vs. **voluntary payment** (DRC-03, self-initiated) vs. **payment against demand** (DRC-03 or other mechanisms, officer-initiated).

## Procedure

**GST Payment & Electronic Ledgers** covers the mechanism by which a GST-registered taxpayer discharges tax, interest, penalty, and fee liabilities — through three interlocking system-maintained ledgers/registers and the challan-based payment process that feeds them. `[9][11]`

## Legal Basis

- **Section 49, CGST Act, 2017** — payment of tax, interest, penalty, and other amounts; establishes the three ledgers/registers. `[1][10]`
- **Section 49A/49B** — order of ITC utilization framework. `[10][27]`
- **Section 50, CGST Act, 2017** — interest on delayed payment. `[36]`
- **Rule 85** — Electronic Liability Register (Form PMT-01). `[3]`
- **Rule 86** — Electronic Credit Ledger (Form PMT-02). `[2]`
- **Rule 87** — Electronic Cash Ledger (Form PMT-05) and challan (Form PMT-06). `[7][8]`
- **Rule 88A** — order of utilization of IGST/CGST/SGST/UTGST ITC. `[27][34]`

## The Three Ledgers/Registers

| | Purpose | Form |
|---|---|---|
| **Electronic Cash Ledger** | Records monetary deposits (via challan) toward tax/interest/penalty/fee/other amounts. | PMT-05 |
| **Electronic Credit Ledger** | Records self-assessed ITC available to offset output liability. | PMT-02 |
| **Electronic Liability Register** | Records all liabilities under the Act. | PMT-01 |

`[9][22]` **Liability creation** happens when a return (typically GSTR-3B) is filed, crediting the Liability Register. **Liability settlement** happens by debiting the Credit Ledger (ITC utilization) and/or Cash Ledger (cash payment) against that liability, correspondingly crediting the Liability Register. `[1]`

## Applicability

Every GST-registered taxpayer with a tax/interest/penalty/fee liability — this is a near-universal mechanic, not a selectively-triggered procedure (see MyCA Applicability Connection in the procedure file for the implication of this).

## Challan Generation — Form PMT-06

### Payment modes
- **Internet/net banking** via an authorized bank.
- **Credit/debit card** via an authorized bank.
- **NEFT/RTGS** from any bank — a **mandate form** is generated alongside the challan and must be submitted to the bank when paying. `[19]`
- **Over-the-counter (OTC)** — cash, cheque, or demand draft via an authorized bank — **capped at ₹10,000 per challan per tax period.** `[19]`

### Challan validity
A **Challan Portal Identification Number (CPIN)** is generated on challan creation. **The challan automatically expires after 15 days** if unpaid, regardless of payment mode — a fresh challan must then be generated. `[6][20]`

### Payment confirmation — CIN
On successful realization, the **collecting bank generates a Challan Identification Number (CIN)**, confirming successful payment; the bank informs the common portal, and the amount is credited to the taxpayer's Electronic Cash Ledger. **CIN is the proof of successful payment.** `[6][21]`

## Order of Utilization of ITC — Section 49A/49B, Rule 88A

**[CURRENT, effective 1 April 2019, per Notification No. 16/2019-Central Tax]**

1. **IGST ITC must first be fully utilized against IGST liability.**
2. **Any remaining IGST ITC** may then be applied to CGST and/or SGST/UTGST liability, **in any order/proportion** the taxpayer chooses.
3. **CGST/SGST/UTGST ITC can be used towards IGST, CGST, or SGST/UTGST liability ONLY AFTER the entire available IGST ITC has been fully utilized first.** `[27][34]`

This sequencing is mandatory — a taxpayer cannot choose to use CGST/SGST ITC while IGST ITC remains unutilized.

## Interest — Section 50

| Scenario | Rate |
|---|---|
| **Standard delay** — output tax paid after the due date | **18% per annum**, simple interest (Amount × Rate × Days ÷ 365). |
| **Wrongful ITC availment/utilization, or deliberate output-liability reduction** | **24% per annum.** |

`[36][38]`

### Net-liability basis [CURRENT, per Notification No. 16/2021-Central Tax]
Interest under Section 50(1) is charged **only on the portion of liability paid through the Electronic Cash Ledger**, i.e., **after** utilizing available ITC — **except** where the return is filed **after** initiation of proceedings (in which case, per this single-sourced claim, the gross/pre-ITC-offset liability may form the interest base instead). This exception is corroborated by only one source in this pass — flagged `REQUIRES VERIFICATION`. `[40]`

## DRC-03 — Voluntary Payment

**Used for:** paying tax/interest/penalty/other amounts **voluntarily**, either **before** a show cause notice (SCN) issues, or **within 30 days of** an SCN issuing. `[41][45]`

### Common triggers
Post-audit shortfalls (tax, interest, penalty) or excess ITC claims identified by an auditor; newly-discovered under-/non-reporting discrepancies; findings from inspection/investigation, annual-return reconciliation, or portal scrutiny/mismatch cases. `[41]`

### Mechanics
- Filed via GST Portal: Services → User Services → My Applications → "Intimation of Voluntary Payment – DRC-03."
- Payment can be offset from the **Credit Ledger or Cash Ledger** for the tax portion — **interest and penalty must be paid in cash only.** `[41]`
- On filing, **all three ledgers/registers** (Liability, Cash, Credit) are updated accordingly, and a **Payment Reference Number (PRN)** is generated. `[41]`

### Benefit of timely voluntary payment
Paying via DRC-03 **before** an SCN, or **within 30 days** of one, can **reduce or eliminate penalty exposure under Sections 73/74** (down to zero in non-fraud cases). `[45]`

## Distinguishing Payment Types — Per the Task's Explicit Instruction

- **Tax payment** = the general act of discharging a GST liability (via cash or ITC).
- **ITC utilization** = one specific *method* of tax payment — offsetting liability with available credit, governed by the Rule 88A ordering above.
- **Cash payment** = funding the Electronic Cash Ledger via challan (PMT-06), a *precondition* for any liability portion that cannot be covered by ITC.
- **Liability creation** = a return (GSTR-3B) crediting the Electronic Liability Register with a new obligation.
- **Liability settlement** = the act of debiting Cash and/or Credit Ledgers to clear a Liability Register entry.
- **Voluntary payment** = DRC-03, self-initiated, before or shortly after an SCN.
- **Payment against demand** = settling an amount the department has formally demanded (via an order or SCN outcome) — DRC-03 can also serve this function post-SCN, but the trigger and legal posture differ from a purely voluntary, self-discovered payment.

## Dependencies on GSTR-3B and Other Returns

GSTR-3B (`../gstr_3b.md`) is the primary trigger for liability creation in the ordinary monthly/quarterly cycle — its filing debits the Credit Ledger (ITC utilized) and/or Cash Ledger (balance paid) per the Rule 88A ordering, and credits the Liability Register. CMP-08 (`../cmp_08.md`) performs an analogous function for composition taxpayers (cash-only, no ITC offset possible). GSTR-10 (`../gstr_10.md`) and GST Registration Cancellation's Rule 44 ITC-reversal amount (`../gst_registration_cancellation.md`) are also settled via the Cash Ledger specifically (not Credit Ledger), per those procedures' own prior research, not re-derived here.

## Ledger Reconciliation

Taxpayers should periodically reconcile the Electronic Cash Ledger, Electronic Credit Ledger, and Electronic Liability Register against their own books — no dedicated primary-source mechanics for this reconciliation process (as distinct from GSTR-2B/purchase-register reconciliation, already covered in `../gstr_2b.md`) were independently detailed in this pass; flagged as an open question.

## Failed/Incorrect Payments

Where a CIN is not generated despite a bank debit (a failed/stuck payment), the taxpayer can track status via the portal's payment-status-tracking facility; **PMT-07** was identified in sources as a related form (likely a grievance/complaint mechanism for a debited-but-unconfirmed payment) but not independently detailed to a full standalone treatment in this pass — flagged `REQUIRES VERIFICATION`. `[13][18]`

## Excess Cash Balance / Refund

Cross-referenced to, not duplicated from, `../gst_refunds.md`'s own dedicated prior research on excess Electronic Cash Ledger balance refunds (RFD-01, no 2-year limitation) and `PMT-03` (re-credit on refund-claim rejection).

## Professional Escalation

Per `../../CLAUDE.md` §13:
- Any DRC-03 scenario involving audit findings, investigation, or scrutiny-driven discrepancies — determining the correct liability amount and whether Section 73/74 penalty exposure applies requires judgment.
- Interest computation disputes, particularly around the net-vs-gross-liability basis exception.
- Any failed-payment/CIN-not-generated scenario that doesn't self-resolve via the portal's tracking tools.

## Sources

See `../../01_raw_sources/gst/payment_and_ledgers/SOURCES.md` — 46 sources total (8 official/T1–T2, 38 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict was logged to `../../05_conflicts_and_review/conflicts/` in this pass. The three-ledger framework, Rule 88A ordering, and the 18%/24% interest split were all well-corroborated across multiple independent sources. Several claims flagged `REQUIRES VERIFICATION` (the net-vs-gross-liability interest exception, PMT-07's exact function, ledger-reconciliation mechanics).

## Open Questions

1. **PMT-07's exact function** — referenced alongside PMT-06 but not independently detailed.
2. **The gross-liability-basis exception to Section 50(1)'s net-liability interest rule** (where a return is filed after proceedings begin) — single-sourced.
3. **Ledger-reconciliation mechanics** (as distinct from GSTR-2B/purchase-register reconciliation) — not independently detailed.
4. **NEFT/RTGS mandate-form specifics** — general mechanics confirmed, exact form content not detailed.
