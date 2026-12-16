# Income Tax TDS: Special TDS Provisions & High-Value Transactions

Built from `../../02_extracted_knowledge/tds_tcs/special_high_value_transactions.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-004 (new)
- **Procedure name:** TDS — Special Provisions & High-Value Transactions
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

TDS obligations triggered by specific one-off or high-value transaction types — cash withdrawal (194N), immovable property purchase (194-IA), rent by non-audit individuals/HUFs (194-IB), contractor/professional payments by non-audit individuals/HUFs (194M), high-turnover goods purchases (194Q), e-commerce operator payments to participants (194-O), business/professional benefits-in-kind (194R), and virtual digital asset transfers (194S) — distinct from the routine recurring-payment categories in `TDS-Deductor-Compliance.md` because several make an otherwise-non-deductor individual/HUF into a TDS deductor for that one transaction type.

## WHEN (Trigger)

Any of: a cash withdrawal exceeding the applicable threshold from a bank/post office/co-op society; purchase of immovable property ≥₹50 lakh; monthly rent >₹50,000 paid by a non-audit individual/HUF; aggregate contractor/professional/commission payments >₹50 lakh/year by a non-audit individual/HUF; goods purchase >₹50 lakh by a buyer with turnover >₹10 crore; an e-commerce operator crediting/paying a resident participant; a benefit/perquisite >₹20,000/recipient/year given by an above-audit-threshold payer; a VDA transfer >₹10,000/year aggregate.

## WHAT INFORMATION IS REQUIRED

Transaction type and value; payer's turnover/audit-liability status (for 194-IB/194M/194R gating); payee PAN/Aadhaar status; cumulative-threshold tracking data per payee per category per Tax Year; ITR-filing-history status of the account holder (for 194N's non-filer rate).

## WHAT DOCUMENTS ARE REQUIRED

Sale deed/agreement (property); rent agreement; contractor/professional invoices; e-commerce settlement records; VDA transaction records; benefit/perquisite valuation records.

## HOW — Step-by-Step

1. Identify the transaction as falling into one of these 8 special categories (rather than a routine Section 393 category already covered in `TDS-Deductor-Compliance.md`).
2. Check the payer's own applicability gate where relevant (audit-liability status for 194-IB/194M; audit threshold for 194R; turnover for 194Q).
3. Check whether the specific transaction/cumulative amount crosses the category's threshold.
4. Deduct at the category's prescribed rate; apply the category-specific no-PAN/Aadhaar escalated rate where applicable (194-O's 5%), or fall back to the general Section 397(2)/206AA 20% rate where the category has no rate of its own.
5. Deposit and report via the standard TAN-based mechanism, or the applicable challan-cum-statement mechanism for 194-IA/194-IB/194M (successor form number not confirmed).

## WHERE

TAN-based categories file through the standard quarterly-return mechanism (`TDS-Returns-Certificates.md`); 194-IA/194-IB/194M historically use a combined challan-cum-statement (e.g., legacy Form 26QB) rather than a separate quarterly return.

## WHAT HAPPENS AFTER

TDS credit flows to the payee's Form 26AS/AIS-equivalent record, usable against their own final tax liability.

## WHAT IF SOMETHING GOES WRONG

- **Non-deduction or short deduction**: cross-referenced in full to `TDS-TCS-Interest-Penalties-Defaults.md` for the interest/penalty/prosecution consequences.
- **194-IB/194M non-audit-status misjudged**: risk of applying the wrong provision (this special one-off provision vs. the routine Section 393 category).
- **194N non-filer-status misjudged**: risk of applying the wrong (lower) rate.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Audit-liability determination for the 194-IB/194M non-audit gate.
- Section 194R benefit/perquisite valuation.
- Section 194Q-vs-194-O overlap scenarios.
- Cross-border/exchange-intermediary VDA transactions.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Threshold-crossing detection per category | AUTOMATABLE | Given transaction-level data. |
| No-PAN/Aadhaar rate escalation | AUTOMATABLE | Given payee KYC-status data. |
| Non-audit-status gate (194-IB/194M) | PROFESSIONAL JUDGMENT REQUIRED at the margins | Requires knowing the payer's own Section 44AB status, itself sometimes disputed. |
| ITR-filer-history check (194N) | MUST COME FROM OFFICIAL RECORDS | Not derivable from MyCA's own data without portal integration. |
| Benefit/perquisite valuation (194R) | PROFESSIONAL JUDGMENT REQUIRED | In-kind valuation is inherently judgment-dependent. |

## MyCA Applicability Connection

### Applicability level

**Transaction-level and payment-level, hybrid with a payer-status gate** — several categories require knowing the payer's own tax-audit/filing status before determining whether the provision applies at all, layering a taxpayer-level fact on top of a transaction-level trigger.

### Genuine gaps discovered

1. **No structure tracks a payer's own audit-liability status as an input to 194-IB/194M applicability** — this is a cross-procedure dependency on `Tax-Audit.md`'s own Section 44AB determination that isn't currently wired as a gating fact for these provisions.
2. **No structure tracks a payee's ITR-filing history** for 194N's non-filer rate escalation.
3. **No structure tracks cumulative VDA/benefit-in-kind values per payee across a Tax Year** for the 194S/194R thresholds.
4. This procedure's individual/HUF-as-accidental-deductor pattern (194-IA/194-IB/194M) is a **genuinely new applicability archetype** in this project — most TDS/TCS procedures assume a business deductor; here, an ordinary individual property buyer or tenant becomes a deductor purely by transaction type, with materially lower TAN/portal familiarity than a business deductor — a significant UX/education consideration for MyCA.

## Sources

`../../01_raw_sources/tds_tcs/special_high_value_transactions/SOURCES.md` (24 sources: 10 official/T1–T2, 14 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-06 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; the 194-IB/194M rate reduction (5%→2%) is dated 1 October 2024; the 194-O rate reduction (1%→0.1%) is dated 1 October 2024; the Section 393 consolidation is effective 1 April 2026.
