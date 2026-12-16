# Income Tax TDS — Deductor Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/tds_deductor_compliance/SOURCES.md`. Governing-law context (Income-tax Act 2025, "Tax Year") cross-referenced from `../../income_tax/advance_tax.md`.

## Legal Basis

- **Income-tax Act, 2025 — Section 392** (TDS on salary, successor to Section 192).
- **Section 393** (TDS on all other payments — the entire 1961-Act 194-series consolidated into one section, differentiated by numeric **payment codes**).
- **Section 397(1)** (TAN, successor to Section 203A).
- **Section 395** (lower/nil deduction certificate, successor to Section 197).
- **Section 393(6)** (nil-deduction self-declaration, successor to Section 197A/Forms 15G/15H).
- **Section 40(a)(ia)**, 1961 Act (expenditure disallowance for TDS default) — successor-Act section number `REQUIRES VERIFICATION`.

## ⚠️ The Central Structural Change — Section 393's Consolidation

The single biggest change for any business acting as a TDS deductor: **the entire 194-series (194, 194A, 194C, 194H, 194I, 194J, 194Q, 194R, 194S, and 40+ others) has been consolidated into one section, Section 393**, with each historical payment category now identified by a **numeric payment code** (e.g., contractor payments → codes 1023/1024; professional fees → 1027; rent on building → 1009; commission → 1006; bank interest → 1021) rather than a separate section number. **Rates and thresholds are corroborated as substantively unchanged** — this is a **structural/administrative renumbering**, not a substantive rate/threshold change, per multiple independent sources' explicit characterization. TDS returns now reference the Section 393 payment code directly, not the old section mnemonic.

## Deductor Applicability

Any person (individual, HUF, firm, company, etc.) making a payment of a specified nature, where the aggregate/per-transaction value crosses the applicable threshold, **must** deduct TDS at the prescribed rate and hold a **TAN** (Section 397(1)) — a distinct registration from PAN, required specifically for the deductor role.

## Salary TDS — Section 392

- Unlike non-salary TDS, **not a fixed percentage** — computed by applying the **applicable income-tax slab rates** to the employee's **estimated annual taxable income**, with the employer bearing responsibility for a reasonable estimate.
- **[CURRENT]** New tax regime (the **default** regime from Tax Year 2026-27 onward) basic exemption limit: **₹4,00,000** — below this estimated annual income, no TDS is deductible. `REQUIRES VERIFICATION` on whether this is the precise, final current figure given rapid recent changes to slab structures.

## Non-Salary TDS — Section 393 (Business-Relevant Categories, Task-Scoped)

Per the task's explicit instruction not to blindly reproduce every historical section, the following are the categories most relevant to MyCA's target SME businesses:

| Category (legacy section) | Payment code(s) | Current rate | Threshold |
|---|---|---|---|
| Contractor payments (194C) | 1023/1024 | 1% (individual/HUF contractor) / 2% (other contractors) | ₹30,000 per single contract; ₹1,00,000 aggregate in the Tax Year |
| Professional/technical fees (194J) | 1027 (professional, 10%) / 1026 (technical, 2%) | 10% (professional) / 2% (technical services) | Threshold not independently re-confirmed to a specific current figure in this pass — `REQUIRES VERIFICATION` |
| Rent on building/land (194-I(b)) | 1009 | 10% | Threshold not independently re-confirmed to a specific current figure in this pass — `REQUIRES VERIFICATION` |
| Commission/brokerage (194H) | 1006 | Rate not independently re-confirmed to a specific current figure — historical rate 5%, `REQUIRES VERIFICATION` for current continuity | — |
| Interest (other than securities/bank savings) (194A) | 1021 | Rate not independently re-confirmed to a specific current figure in this pass — `REQUIRES VERIFICATION` | — |
| Purchase of goods (194Q) | Folded into Section 393, specific code not independently identified in this pass | `REQUIRES VERIFICATION` | `REQUIRES VERIFICATION` |
| E-commerce transactions (194O) | Folded into Section 393, specific code not independently identified | `REQUIRES VERIFICATION` | `REQUIRES VERIFICATION` |
| Virtual digital assets (194S) | Folded into Section 393, specific code not independently identified | `REQUIRES VERIFICATION` | `REQUIRES VERIFICATION` |

**92 total payment codes exist** (42 resident, 19 non-resident, 25 TCS-related — the TCS codes cross-referenced to `../tcs_compliance.md`, not duplicated here) — this table intentionally covers only the categories most likely relevant to MyCA's SME users, consistent with the task's own scoping instruction.

## Lower/Nil Deduction Certificate — Section 395 (Successor to Section 197)

- Payee applies to the Assessing Officer in **Form No. 128** (successor to old Form 13).
- On the AO's satisfaction that the payee's total income justifies a lower/nil rate, a certificate is issued specifying that rate — the deductor must then deduct at the certified rate, not the standard Section 393 rate, for payments covered by that certificate.
- **Transition rule**: a Section 197 (1961-Act) certificate remains **valid for payments made on/after 1 April 2026**, provided it was issued for projected receivables for **Tax Year 2026-27** — a specific, deductor-relevant continuity rule to avoid a compliance gap during the transition.

## ⚠️ Expansion 2026-09-16 — Form 128 Application, Validity & Rejection Mechanics

**Application (current)**: submitted via **TRACES or the e-Filing portal**, providing income estimates, past tax details, and supporting documents to the Assessing Officer.

**Validity period (current)**: an LDC/NDC is generally issued for a **specific transaction type** and valid only for the **specific financial year** in which issued — from the date of issuance until FY-end — unless revoked earlier by the tax authority. It is **not a standing, multi-year document**; a fresh application is needed each year.

**Clarification/rejection process (current)**: if the AO requires additional information, the application status shows **"pending clarification"** — the AO may request further documentation before deciding. On acceptance, the AO issues a certificate specifying the approved rate and its period/scope of validity. `REQUIRES VERIFICATION`: the exact appeal route (if any) for an outright certificate refusal was not independently confirmed.

## Nil-Deduction Self-Declaration — Section 393(6) (Successor to Section 197A/Forms 15G/15H)

For individuals whose estimated total income is below the taxable threshold, a self-declaration in **Form No. 121** (successor to Forms 15G/15H) allows the deductor to **not deduct TDS at all** on that payee's income, for Tax Years beginning on/after 1 April 2026.

## Deposit Timing

- **Standard deadline**: **7th of the month following** the month of deduction.
- **March deductions**: extended deadline of **30 April** (rather than the standard 7th) — a specific, longer window for the financial year's final month, corroborated as continuing.

## Consequence of Non-Deduction/Non-Deposit — Section 40(a)(ia)

If TDS is **not deducted or not deposited** on a payment to a resident, **30% of that expenditure is disallowed** as a deductible business expense when computing the payer's own taxable business income (i.e., only 70% remains allowable) — a direct, mechanical financial consequence distinct from (and in addition to) any interest/penalty consequence tied to the deductor-return-filing obligation itself (cross-referenced to `../tds_returns_certificates.md`).

## Salary vs. Non-Salary TDS Distinction (Task-Required)

| | Salary TDS (Section 392) | Non-Salary TDS (Section 393) |
|---|---|---|
| Rate basis | Applicable slab rates on estimated annual income | Fixed percentage per payment category |
| Recomputation | Ongoing, as the employer revises the annual estimate through the year | Fixed at the time of each payment, no running estimate |
| Threshold | The general basic exemption limit (₹4,00,000, new regime) | Category-specific per-transaction/aggregate thresholds |

## Dependencies on Other Procedures

- **TDS Returns, Certificates & Corrections** (`../tds_returns_certificates.md`, researched in this same task) — the quarterly-statement and certificate-issuance obligations that follow from the deduction obligations documented here.
- **Income Tax TCS** (`../tcs_compliance.md`, researched in this same task) — a parallel, distinct collection mechanism (Section 394) sharing some structural features (TAN, payment codes) with this file's Section 393 framework.
- **Self-Assessment Tax** (`../../income_tax/self_assessment_tax.md`) — TDS credited feeds into the payer's own final-liability computation.

## Professional Escalation

Per `CLAUDE.md` §13:
- Determining the correct payment code/category classification for a novel or ambiguous payment type.
- Salary-TDS annual-estimate computation for employees with variable/irregular compensation components.
- Any Section 395 lower/nil-deduction certificate application or interpretation.
- Section 40(a)(ia) disallowance disputes.

## Sources

See `../../01_raw_sources/tds_tcs/tds_deductor_compliance/SOURCES.md` (34 sources: 9 official/T1–T2, 25 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 392/393 consolidation and its "structural not substantive" character are well-corroborated across 6+ independent sources. Several specific current rate/threshold figures for individual payment categories beyond contractor payments were not independently re-confirmed in this pass and are flagged accordingly. **⚠️ Expanded 2026-09-16**: Form 128's application/validity/rejection mechanics are now documented. No conflict logged.

## Open Questions

1. Current rate/threshold figures for professional fees, rent, commission, and interest categories specifically — only contractor-payment figures were independently confirmed to a current-2026-27 figure in this pass.
2. Specific payment codes and current rates for purchase-of-goods (194Q-successor), e-commerce (194O-successor), and virtual-digital-asset (194S-successor) TDS.
3. The successor-Act section number for the Section 40(a)(ia) disallowance provision.
4. The complete current list of all 92 Section 393/394 payment codes (only the SME-relevant subset was catalogued here, per the task's own scoping instruction).
5. **New (2026-09-16)**: Form 128's exact rejection-appeal process (if any) — only the "pending clarification" intermediate status is confirmed.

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
