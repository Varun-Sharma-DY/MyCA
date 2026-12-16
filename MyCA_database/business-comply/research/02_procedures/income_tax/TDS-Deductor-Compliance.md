# Income Tax TDS — Deductor Compliance

Built from `../../02_extracted_knowledge/tds_tcs/tds_deductor_compliance.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. Filed under `02_procedures/income_tax/` for consistency with this task's other Income Tax Act 2025-era procedures — cross-domain with `01_raw_sources/tds_tcs/` and `02_extracted_knowledge/tds_tcs/`, mirroring this project's established practice of a procedure's `02_procedures/` location following logical grouping rather than rigidly mirroring the raw-source domain folder.

## ⚠️ Central structural change

**The entire 1961-Act 194-series (194, 194A, 194C, 194H, 194I, 194J, 194Q, 194R, 194S, and more) is now consolidated into one section — Section 393 — differentiated by numeric payment codes, not separate sections.** Salary TDS remains separately at Section 392. Rates and thresholds are corroborated as substantively unchanged — this is a structural renumbering, not a rate/threshold overhaul.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-003 (new)
- **Procedure name:** TDS — Deductor Compliance
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The substantive rules governing when and how much a business must deduct at source from payments it makes — contractors, professionals, rent, commission, interest, salary — before paying the recipient. Exists to collect tax progressively, at the point value is paid, rather than relying solely on the recipient's own eventual filing.

## WHEN (Trigger)

Any payment falling within a Section 392 (salary) or Section 393 (all other) category, once the category's threshold is crossed.

## WHAT INFORMATION IS REQUIRED

- Nature of the payment (which Section 393 payment code applies).
- Payment amount and cumulative aggregate for the Tax Year (thresholds are often both per-transaction and aggregate).
- Recipient's PAN (rate consequences for missing PAN, cross-referenced conceptually, not independently detailed in this pass).
- Any lower/nil-deduction certificate (Section 395/Form 128) or self-declaration (Section 393(6)/Form 121) on file for that recipient.
- For salary: the employee's estimated annual taxable income.

## WHAT DOCUMENTS ARE REQUIRED

TAN (Section 397(1)); Form 128 (lower/nil certificate, if applicable); Form 121 (nil-deduction self-declaration, if applicable).

## HOW — Step-by-Step

1. Obtain a TAN before making any TDS-liable payment.
2. Classify each payment against Section 392 (salary) or the relevant Section 393 payment code.
3. Check for a valid lower/nil-deduction certificate (Form 128, applied via TRACES/e-Filing portal, valid only for the specific transaction type and financial year of issuance) or self-declaration on file for that payee.
4. Deduct at the applicable rate (slab-based for salary; fixed percentage for non-salary categories) once the threshold is crossed.
5. Deposit the deducted amount by the **7th of the following month** (30 April for March deductions).
6. Proceed to quarterly return filing and certificate issuance (`../TDS-Returns-Certificates.md`).

## WHERE

Income Tax Department e-Pay Tax portal — TAN-based challan (ITNS 281N, cross-referenced to `../Self-Assessment-Tax.md`'s challan findings).

## WHAT HAPPENS AFTER

Deducted amounts are deposited, later reported in the quarterly statement, and reflected in the payee's Form 26AS/AIS-equivalent record and eventual self-assessment-tax computation.

## WHAT IF SOMETHING GOES WRONG

- **TDS not deducted or not deposited on a payment to a resident**: 30% of that expenditure is disallowed as a deductible business expense for the payer.
- **Late deposit**: interest consequence, cross-referenced conceptually to `../Advance-Tax.md`'s interest-mechanics research (the exact TDS-specific interest rate/section was not independently confirmed in this pass — see `../tds_returns_certificates.md` for the return-filing-side consequences).
- **Wrong category/rate applied**: risk of short-deduction, with the same 30%-disallowance and interest exposure.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Classifying a novel or ambiguous payment type against the Section 393 payment codes.
- Salary-TDS annual estimation for employees with variable compensation.
- Lower/nil-deduction certificate applications or interpretation.
- Section 40(a)(ia) disallowance disputes.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Threshold/rate lookup for a clearly-classified payment | AUTOMATABLE | Deterministic given a reference table of current codes/rates/thresholds. |
| Payment-category classification | PARTIALLY AUTOMATABLE | Mechanical for clear-cut categories; judgment-heavy for novel/mixed payments. |
| Salary TDS computation | AUTOMATABLE, given an accurate annual-income estimate | The estimate itself requires employer judgment. |
| Certificate/declaration validity check | AUTOMATABLE, given the certificate data | A lookup against on-file certificates. |
| Deposit-deadline tracking | AUTOMATABLE | Pure calendar computation. |

## MyCA Applicability Connection

### Applicability level

**Transaction-level (payment-by-payment classification) with a business-level gate (any business making qualifying payments)** — structurally similar in shape to several GST transaction-level procedures (RCM, Valuation), now confirmed to recur in the income-tax domain as well.

### Genuine gaps discovered

1. **No BP question captures which categories of payments a business regularly makes** (contractors, professional fees, rent, commission) — needed to determine which Section 393 categories are even relevant to that business.
2. **No structure tracks per-payee, per-category cumulative payment totals across a Tax Year** — needed for aggregate-threshold determination, a genuinely new multi-transaction aggregation requirement distinct from the GST domain's own per-invoice focus.
3. **No structure tracks lower/nil-deduction certificates or self-declarations on file per payee** — a payee-specific exception state that must be checked before every payment, confirming the "relationship-graph"-adjacent data need first identified in the GST domain's Related/Distinct Persons research now recurs (in a different shape — payee-specific certificate status rather than ownership relationships) in the income-tax domain.
4. **⚠️ Resolved 2026-09-16**: Form 128's application channel (TRACES/e-Filing), single-FY/single-transaction-type validity window, and "pending clarification" intermediate status are now documented — MyCA can now flag a certificate as expiring at FY-end rather than treating it as a standing document, and can explain a "pending clarification" status to a user rather than leaving it unexplained.

## Sources

`../../01_raw_sources/tds_tcs/tds_deductor_compliance/SOURCES.md` (34 sources: 9 official/T1–T2, 25 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. **⚠️ Expanded 2026-09-16**: Form 128 application/validity/rejection mechanics now documented. See extracted-knowledge Open Questions (5 items) — several specific rate/threshold figures beyond contractor payments require further verification.

## Last Verified

- **Last verified date:** 2026-09-16 (expanded; original draft 2026-09-03).
- **Source publication/update date:** Varies; most specific anchor is the Income-tax Act 2025's 1 April 2026 effective date and the Section 392/393 consolidation.

## Expansion 2026-09-20 — Lower/Nil TDS certificate (s.197 → s.395, Form 13 → Form 128): distinctions, mechanics, RULE-EXTRACTION CANDIDATES, Business Profile Gaps

**Mapping:** the requested "Section 197 — Lower/Nil TDS" is already covered here (section "Lower/Nil Deduction Certificate — Section 395" plus the 2026-09-16 Form 128 expansion) and, for non-resident payees, in `TDS-Non-Resident-Section-195.md` (PROC-TDS-006). It is **expanded, not duplicated**. Sources this pass (opened): TaxGuru on s.395/s.393(6); search extracts (ClearTax, IncomeTaxIndia Form 128 FAQ — the official FAQ returned HTTP 403 and was **not opened**). Income-tax Act 2025 and Rules 2026 texts not opened.

### Findings
- **Current mechanism (Tax Year 2026-27 onward):** Section **395** of the Income-tax Act 2025 consolidates old s.197 (TDS) and s.206C(9) (TCS); application in **Form 128** (successor to Form 13), Rule **213** of the Income-tax Rules 2026 (per extracts); the **Assessing Officer** issues the certificate specifying the rate and its period of validity, processed via **TRACES/e-filing**; available to companies, firms, LLPs, individuals and non-residents (TaxGuru; extracts).
- **Scope difference (search extract):** s.395(1) lets the payee seek a lower/nil certificate under **all** TDS provisions, whereas old s.197(1) covered only specified sections — `REQUIRES VERIFICATION` against the Act.
- **Transition:** a s.197 certificate stays valid for payments/credits on or after 1 Apr 2026 **only if** it was issued for projected receipts of Tax Year 2026-27 (this file; TaxGuru).
- **Certificate validity:** transaction-specific and limited to the financial/tax year of issue; not multi-year (existing file); a "child certificate"/revised certificate mechanism exists in search results (TaxHeal page titled "Child certificate against certificate issued u/s 395(1)") — **located, not opened**.
- **Deductor obligation:** the deductor must deduct at the certified lower rate or not at all for the covered payments and period; deducting at the standard rate is not required once a valid certificate covers the payment; deducting at a lower rate **without** a valid certificate exposes the deductor to short-deduction consequences (interest and penalty under the general default provisions — see `TDS-Interest-Penalties...` procedures; exact section numbers under the 2025 Act not verified).
- **Do not confuse with:**
  | Mechanism | What it is | Who/what |
  |---|---|---|
  | **Form 128 certificate (s.395)** | AO-issued lower/nil deduction/collection certificate | Any payee incl. companies/NRs; needs AO satisfaction |
  | **Form 121 self-declaration (s.393(6))** — successor to Forms 15G/15H | Payee's own declaration of nil tax on estimated total income; no AO approval | Resident individuals and non-company payees only; one UIN per PAN per Tax Year across payers (TaxGuru) |
  | **Lower/no deduction under specific provisions** | e.g., DTAA rate via TRC/Form 41, exemption thresholds per payment code, Section 393 table thresholds | Applies automatically when conditions are met; no certificate |
  | **Ordinary TDS thresholds** | Annual/single-payment thresholds below which no deduction is required | Deductor-side test; no certificate |
  Neither certificate nor declaration reduces actual tax liability; they change withholding timing/cash flow (TaxGuru).
- **Form 145 link (foreign remittance):** an AO certificate under s.195(2)/(3)/197 (2025-Act equivalents) moves a remittance to Part B of Form 145 (see `TDS-Non-Resident-Section-195.md` expansion).
- **Still open:** exact conditions/timing of application (e.g., lead time before the payment), documents required, appeal route on refusal, revised-certificate procedure and section numbers of consequences.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** payee type (resident individual/company/firm/LLP/non-resident); nature of income and TDS/TCS provision; estimated total income and tax for the year; past three years' returns; TAN of deductor(s); payment amounts and dates; certificate number, rate, validity dates, covered payments; Tax Year; whether payee is an individual eligible for nil declaration.
**CONDITIONS:** IF payee expects lower/nil tax than the withholding would imply AND wants relief at source → apply for Form 128 (any payee). IF payee is a resident individual/non-company AND estimated tax on total income is nil → Form 121 to each payer instead. IF certificate valid AND payment within its scope and period → deductor deducts at certified rate/nil. IF payment before certificate date or outside scope → standard rate. IF s.197 certificate for Tax Year 2026-27 projected receipts → valid for payments on/after 1 Apr 2026. IF DTAA relief for a non-resident → use TRC/Form 41 (not a certificate) unless AO determination is needed.
**OUTPUTS:** apply/not apply decision; Form 128 vs Form 121 route; certificate validity tracker; deductor instruction (rate); records (certificate copy); escalation for refused/delayed certificates and cross-year timing.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Estimated total income and tax for the year | Basis for certificate | TDS-003, TDS-006, PAN-Aadhaar-Declarations | Yes | **Yes** | No | Later |
| Payer/deductor list with TAN and payment nature | Certificate is deductor-specific | TDS-003 | Yes | No | **Yes** | Yes |
| Certificates held (number, rate, period, scope) | Deduction at certified rate | TDS-003, TDS-006 | Yes | No | **Yes** | Yes |
| Individual/non-company status and estimated-nil-tax flag | Form 121 eligibility | PAN-Aadhaar-Declarations | Yes | **Yes** | No | Later |
| Prior three years' returns and tax paid | AO application evidence | TDS-003 | Yes | No | No | Later |
