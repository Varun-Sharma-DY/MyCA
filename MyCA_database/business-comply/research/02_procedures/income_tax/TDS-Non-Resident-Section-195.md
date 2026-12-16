# Income Tax TDS on Non-Resident Payments & Section 195 Compliance

Built from `../../02_extracted_knowledge/tds_tcs/tds_non_resident_195.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ RESOLVED 2026-09-15 — DTAA overrides the Section 397(2)/206AA no-PAN floor

The Supreme Court has dismissed SLPs confirming that a lower DTAA treaty rate applies even where a non-resident has not furnished PAN — settled law. Do not apply the 20% no-PAN floor where a lower treaty rate is available and substantiated.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-006 (**expanded 2026-09-15** to resolve its own former top open question)
- **Procedure name:** TDS on Non-Resident Payments & Section 195 Compliance
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The obligation to deduct TDS on payments to non-residents, at a rate determined by the income's characterization under the Act and any applicable DTAA, supported by the Form 145/146 (15CA/15CB-successor) remittance-certification framework and Form 41 (10F-successor)/TRC-based treaty-rate claims.

## WHEN (Trigger)

Any payment to a non-resident of a sum chargeable to tax under the Act — triggered at the time of credit or payment, whichever is earlier.

## WHAT INFORMATION IS REQUIRED

Payee's residency status and country; nature/characterization of the income; applicable DTAA (if any); payee's TRC and PAN status; remittance amount (for the ₹5 lakh Form-145-part gating).

## WHAT DOCUMENTS ARE REQUIRED

Form 145 (Part A/B/C/D as applicable); Form 146 (CA certificate, for taxable remittances >₹5 lakh); Form 41 + TRC (for DTAA-rate claims); Section 197-successor lower/nil-deduction certificate (where obtained); Form 144 (27Q-successor) quarterly return (cross-referenced).

## HOW — Step-by-Step

1. Characterize the payment (interest, royalty, FTS, business profits, capital gains, other).
2. Determine the domestic Section 393(2)/195 rate for that characterization.
3. Check DTAA eligibility: obtain TRC + Form 41 from the payee if a lower treaty rate is to be applied.
4. Check PAN status: apply the Section 397(2)/206AA 20% floor **only if no lower DTAA rate applies** — where a valid, substantiated treaty rate is lower, it prevails even without PAN (Supreme Court-settled, per the resolution above).
5. Determine the Form 145 part (A/B/C/D) based on amount and taxability; obtain Form 146 CA certification if Part C applies.
6. Deduct TDS, deposit, and report via Form 144 (27Q-successor) quarterly (cross-referenced to `TDS-Returns-Certificates.md`).

## WHERE

Form 145/146 filed on the e-filing portal at the time of remittance (bank-remittance-linked); Form 144 filed quarterly via the standard TDS-return mechanism.

## WHAT HAPPENS AFTER

The non-resident payee's TDS credit is available against their own India tax liability (if they file a return); the remitting bank relies on Form 145/146 to process the outward remittance.

## WHAT IF SOMETHING GOES WRONG

- **Incorrect characterization or missed DTAA claim**: over-deduction (recoverable by the payee via refund) or under-deduction (deductor liability — cross-referenced to `TDS-TCS-Interest-Penalties-Defaults.md`).
- **No Form 146 CA certificate obtained where required**: the remittance may be blocked by the remitting bank, which typically requires Form 145/146 as a condition of processing.
- **Missing PAN**: the 20% floor applies **unless** a lower, substantiated DTAA rate is available, in which case the treaty rate prevails (Supreme Court-settled).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- **Form 146 (CA certificate) is a legally mandated CA-only function** for taxable remittances above the threshold.
- DTAA characterization and treaty-rate eligibility, and substantiating a treaty-rate claim in the absence of PAN.
- Permanent Establishment determinations.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Form-145-part determination (A/B/C/D) given amount/taxability | AUTOMATABLE | Deterministic given accurate characterization data. |
| PAN-status check and 20% floor application | AUTOMATABLE **only after** a DTAA-rate check | Given payee KYC data — but the floor must yield to a lower substantiated treaty rate; applying it blindly on no-PAN alone would now be an established legal error. |
| Income characterization (interest/royalty/FTS/business profits) | PROFESSIONAL JUDGMENT REQUIRED | Often genuinely disputed even among professionals. |
| DTAA rate determination and its precedence over the no-PAN floor | PROFESSIONAL JUDGMENT REQUIRED | Treaty interpretation; the precedence rule itself is now settled law, but applying it to a specific treaty/payee requires judgment. |
| Form 146 CA certification | CA-ONLY, NOT AUTOMATABLE | Explicit professional-certification requirement. |

## MyCA Applicability Connection

### Applicability level

**Transaction-level with a payee-residency and treaty-status dependency** — a materially different applicability shape from resident-payee TDS, since the correct rate cannot be determined from the transaction alone without external treaty/residency data.

### Genuine gaps discovered

1. **No structure tracks payee residency/TRC/DTAA-eligibility status** — a foundational data-model gap for this entire procedure.
2. **No structure models income characterization** as a first-class fact distinct from payment category — necessary because Section 195/393(2)'s rate depends on this, unlike most resident-payee categories.
3. **[Resolved 2026-09-15, but not yet built]** Now that the DTAA-vs-206AA precedence rule is settled law, **no structure encodes "check DTAA rate before applying the no-PAN floor" as a mandatory sequencing rule** — a concrete, now well-justified automation target that did not exist before this expansion.
4. This procedure has the **clearest CA-only certification boundary** in the TDS/TCS domain researched so far (Form 146), analogous to the Tax-Audit/Form-3CD professional-certification boundary already established as a generalizable pattern in `Tax-Audit.md`.

## Sources

`../../01_raw_sources/tds_tcs/tds_non_resident_195/SOURCES.md` (**30 sources after the 2026-09-15 expansion**: 8 official/T1–T2, 22 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. The DTAA-overrides-206AA finding is corroborated across 6+ independent legal-publication sources reporting the same Supreme Court outcome. See extracted-knowledge Open Questions (4 remaining items) — the Section 206AA-vs-DTAA-rate interaction is now resolved.

## Last Verified

- **Last verified date:** 2026-09-15 (expansion date; the original 2026-09-06 draft is superseded on this point — not a full verification pass).
- **Source publication/update date:** Varies; Form 145/146/41 renumbering effective 1 April 2026; Equalisation Levy repeal dated 1 August 2024 (e-commerce) and 1 April 2025 (online advertising); DTAA-vs-206AA Supreme Court position reported as settled law as of 2025–2026.

## Expansion 2026-09-20 — Foreign remittance forms: Form 145 (ex-15CA) / Form 146 (ex-15CB), exemptions, sequencing; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Mapping:** "Form 15CA / 15CB — Foreign Remittances" is covered by this procedure (with `NR-TDS-TCS-Advance-Tax-Return-Reconciliation.md`, PROC-ITAX-029, which already lists Forms 145/146); **expanded, not duplicated**. Sources this pass (opened): TaxGarden and BVACA explainers on Forms 145/146 (Tier 5); search extracts (ClearTax, Vakilsearch, CACertificates, Vakiladda). CBDT rules/notification texts and the official ITD FAQ were **not** opened.

### Findings
- **Transition:** Form 15CA → **Form 145**, Form 15CB → **Form 146**, effective **1 Apr 2026** (Tax Year 2026-27 onward). Forms 15CA/15CB filed on or before 31 Mar 2026 remain valid for pre-April remittances; from 1 Apr 2026 Forms 145/146 apply to **all new remittances** even if the contract predates the transition (TaxGarden).
- **Form 145 parts (structure unchanged):** Part A — taxable remittance where aggregate to the payee is up to ₹5 lakh in the year; Part B — taxable, above ₹5 lakh, with an Assessing Officer's certificate/order; Part C — taxable, above ₹5 lakh, supported by **Form 146** from a chartered accountant; Part D — remittance **not chargeable to tax** (declaration).
- **Threshold:** ₹5 lakh is the **aggregate of taxable remittances to the same payee in the year**, not per transaction (BVACA; TaxGarden) — e.g., four payments of ₹1.6 lakh cross it at the fourth.
- **Form 146:** mandatory only where (i) the payment is taxable, (ii) aggregate to the payee exceeds ₹5 lakh, and (iii) there is no AO certificate; the CA certifies nature of payment, TDS rate, DTAA applicability (with TRC and Form 41) and deduction; it requires a **UDIN**; Part C of Form 145 cannot be submitted without the Form 146 acknowledgement number.
- **Sequence:** remitter assembles documents → CA files Form 146 first → remitter files Form 145 Part C citing the acknowledgement → **authorised dealer bank** processes the remittance only after evidence of compliance is shown → TDS deposited and reported in Form 144 quarterly return (BVACA). The bank reports to the department (Form 147; IFSC units Form 148 — bank-side forms).
- **Exceptions/exemptions:** the exemption list of the old Rule 37BB is described as preserved (about 33 RBI purpose-coded categories; individual LRS remittances; IFSC units — per BVACA) but one search extract says the list was **expanded** for AY 2026-27 → conflict `../../05_conflicts_and_review/conflicts/form_145_146_rule_number_and_exemption_list.md`. **Not every remittance needs Form 145/146**: exempt categories need neither form; non-taxable remittances use Part D only if not exempt.
- **Legal references (disagree between sources):** rule number — "Rule 37BB of the Income-tax Rules 2026" (TaxGarden) vs **Rule 220** (BVACA); statute — s.397(3)(d) (BVACA) vs s.393 table item 17 for TDS and s.462 for the ₹1 lakh penalty (TaxGarden). Not verified from the Act/Rules.
- **Penalty (TaxGarden):** ₹1,00,000 per instance for failure to furnish (old s.271-I; new s.462 per that source); plus TDS default consequences (interest and s.271C-type penalty) if tax is not deducted.
- **Payee side:** DTAA relief needs TRC and Form 41 (successor to Form 10F); non-residents must e-file it (manual reprieve ended 30 Sep 2023 per BVACA).

### RULE-EXTRACTION CANDIDATES
**INPUTS:** remitter (TAN/PAN); payee (non-resident, country, PAN/TRC); nature of payment and RBI purpose code; taxability (taxable/non-taxable/exempt under list); payment amount and cumulative taxable amount to the payee in the Tax Year; AO certificate (Y/N); DTAA claim (Y/N); date of remittance; bank/AD; remittance route (LRS individual, IFSC unit).
**CONDITIONS:** IF remittance to non-resident AND not in exempt list → Form 145 required before the bank processes it. IF taxable AND cumulative ≤₹5 lakh → Part A. IF taxable AND cumulative >₹5 lakh AND AO certificate → Part B. IF taxable AND cumulative >₹5 lakh AND no AO certificate → Form 146 by CA first, then Part C. IF non-taxable (no PE/treaty/statutory) → Part D. IF exempt category (LRS individuals, listed purpose codes, IFSC) → no form. IF remittance on/after 1 Apr 2026 → Forms 145/146 (not 15CA/15CB). Cumulative aggregation per payee per Tax Year.
**OUTPUTS:** form and part; CA certificate (with UDIN); bank instruction; TDS deduction/deposit and Form 144; penalty exposure (₹1 lakh per instance, verify); escalation for chargeability, DTAA/PE, exemption-list applicability.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Foreign vendor/payee master (country, PAN/TRC, relationship) | Chargeability, DTAA | TDS-006, ITAX-029, ITAX-016 | Yes | No | **Yes** | Yes |
| Cumulative taxable remittances per payee per Tax Year | ₹5 lakh threshold | TDS-006 | Yes | **Yes** | **Yes** | Derived (ledger-driven) |
| RBI purpose code and nature of each payment | Exempt list, taxability | TDS-006 | Yes | No | **Yes** | Transaction-level |
| AO certificates held (s.195/197-type) | Part B route | TDS-006, TDS-003 | Yes | No | **Yes** | Later |
| Bank/AD details and CA engaged | Sequencing | TDS-006 | Yes | No | No | Later |
| TRC and Form 41 on file for each payee | DTAA claim | TDS-006, ITAX-016 | Yes | No | **Yes** | Later (document capture) |
