# Income Tax TDS on Non-Resident Payments & Section 195 Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/tds_non_resident_195/SOURCES.md`. Governing-law context cross-referenced from `../tds_deductor_compliance.md`. Form 144 (27Q-successor, the quarterly NR-TDS return) already documented in `../tds_returns_certificates.md` — cross-referenced, not re-derived.

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)**: Section 195 (TDS on payments to non-residents).
- **Income-tax Act, 2025**: **Section 393(2), Serial No. 17** (confirmed successor to Section 195).

## Core Rule (Current)

Any person responsible for paying a non-resident any sum **chargeable to tax under the Act** must deduct TDS **at the rates in force**, at the time of credit or payment to the payee's account, whichever is earlier. Unlike most Section 393 resident-payee categories (fixed percentage per category), Section 195/393(2)'s rate depends on the **characterization of the income** (interest, royalty, fees for technical services, business profits, capital gains, etc.) under the Act **and** any applicable DTAA — a materially more complex, characterization-dependent computation than the routine resident-payee categories.

## Forms — Confirmed 2025-Act Renumbering

| Legacy form | Current form (2025 Act) | Purpose |
|---|---|---|
| **Form 15CA** | **Form 145** | Remitter's own declaration/undertaking regarding the remittance, in four parts (A/B/C/D) by taxability and amount |
| **Form 15CB** | **Form 146** | Chartered Accountant's certificate on the nature/taxability of the remittance and the correct TDS rate, required for taxable remittances above the threshold |
| **Form 10F** | **Form 41** | Non-resident's self-declaration to claim DTAA benefits, alongside a Tax Residency Certificate (TRC) |

The **four-part Form 145 (15CA) framework and the ₹5 lakh threshold structure are confirmed to remain broadly unchanged** under the new Act — only form numbers and underlying section references (now Sections 393, 395, 397) have changed.

## Form 145 (15CA) — The Four Parts (Current)

| Part | When used |
|---|---|
| **Part A** | Remittance ≤₹5 lakh in the Tax Year — remitter files Part A alone, **no CA certificate required** |
| **Part B** | Remitter has obtained AO approval/order under the Section 195(2)/195(3)/197-successor provisions |
| **Part C** | Taxable remittance >₹5 lakh — filed alongside a Form 146 (15CB-successor) CA certificate |
| **Part D** | Remittance (or the relevant portion) is **not taxable** under the Act |

## Form 146 (15CB) — CA-Certification Requirement (Current)

Required alongside Form 145 Part C, for taxable remittances exceeding the ₹5 lakh threshold — a Chartered Accountant certifies the nature of the remittance, its taxability, the applicable rate (including any DTAA rate applied), and confirms the correct TDS has been/will be deducted. **A defined exemption list (Rule 37BB) removes certain categories/amounts from the Form 145/146 requirement altogether** — this list is "confirmed unchanged" per one source, but was not exhaustively catalogued in this pass.

## DTAA / Treaty Rate Application (Current)

Where a Double Taxation Avoidance Agreement exists between India and the non-resident's country of residence, the non-resident may claim the **lower treaty rate** instead of the domestic Section 195/393(2) rate, **provided**:
1. A valid **Tax Residency Certificate (TRC)** from the non-resident's home-country tax authority, and
2. **Form 41 (10F-successor)** self-declaration (providing details a TRC may not itself contain — e.g., PAN, period of residence, address) are furnished to the payer.

**An unresolved practical question** (raised in the sources themselves): the precise sequencing/necessity of TRC + Form 41 + a "No Permanent Establishment" declaration together, for every remittance, was not fully reconciled — flagged as an open question, not resolved by assumption.

## Section 197 Lower/Nil Deduction Certificate — Extended to Non-Residents (Current)

The same general Section 197-successor mechanism documented for resident payees in `../tds_deductor_compliance.md` (Section 395, Form 128 successor to Form 13) **also extends to non-resident payees** who expect their actual India tax liability to be lower than the standard Section 195/393(2) rate — they may apply to the Assessing Officer for a certificate authorizing a lower/nil rate.

## ⚠️ PAN, Section 206AA/397(2), and the DTAA-Rate Interaction — RESOLVED 2026-09-15: DTAA Wins

**Section 206AA** (successor: **Section 397(2)**, confirmed in `../interest_penalties_defaults.md`) mandates a **20% floor rate** where the payee has not furnished a valid PAN — applying to non-resident payees just as it does to residents. **This file's own Open Question on whether a lower DTAA-treaty rate can override that 20% floor is now resolved: it can, and does.** The **Supreme Court has dismissed Special Leave Petitions** (in appeals including Wipro, Vodafone, and Mphasis), thereby **confirming the Delhi High Court's ruling in *Danisco India P. Ltd. v. UOI*** — Section 206AA, a "domestic machinery provision," **cannot override a DTAA**, itself "a substantive sovereign guarantee." This follows the foundational **Special Bench Tribunal ruling in *Nagarjuna Fertilizers and Chemicals Ltd. v. ACIT***. **Where a beneficial treaty rate exists, that rate applies even if the non-resident has not furnished a PAN** — corroborated across 6+ independent legal-publication sources (including one dated December 2025) as **settled law**. MyCA must not apply the Section 397(2)/206AA 20% floor to a non-resident payment where a lower, applicable DTAA rate exists, merely because PAN is missing.

## Equalization Levy — Fully Repealed (Historical Context)

The **Equalisation Levy** (a separate 2%/6% cross-border digital-transaction levy, distinct from Section 195 TDS, that previously applied to certain non-resident e-commerce/digital-advertising payments) has been **fully repealed**: the 2% e-commerce-supply levy ended for consideration received on/after **1 August 2024**; the remaining 6% online-advertising levy was withdrawn effective **1 April 2025**. **This is now entirely historical — no current cross-border payment should be evaluated against the Equalisation Levy framework**, only against Section 195/393(2) and any applicable DTAA.

## Dependencies on Other Procedures

- **TDS Deductor Compliance** (`../tds_deductor_compliance.md`) — the general Section 393 framework and the Section 395/Form 128 lower-deduction-certificate mechanism this file extends to non-resident payees.
- **TDS Returns, Certificates & Corrections** (`../tds_returns_certificates.md`) — Form 144 (27Q-successor), the quarterly return specifically for non-resident-payee TDS.
- **Interest, Penalties, Defaults & Notices for TDS/TCS** (`../tds_tcs_interest_penalties_defaults.md`, researched in this same task) — Section 397(2)/206AA's 20% no-PAN floor.
- **GST Export/Zero-Rated Supply** (`../../gst/export_zero_rated_supply.md`) and **GST SEZ Supply** (`../../gst/sez_supply.md`) — conceptually adjacent cross-border-transaction procedures in a different tax domain, not to be conflated.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any Form 146 (15CB-successor) CA certification — **a legally mandated CA-only function for taxable remittances above the threshold**, MyCA cannot substitute for this.
- DTAA characterization and treaty-rate eligibility determinations.
- The Section 206AA/397(2)-vs-DTAA-rate interaction for any specific payment.
- Cross-border royalty/FTS/business-profits characterization disputes.
- Any Permanent Establishment (PE) determination for a non-resident payee.

## Sources

See `../../01_raw_sources/tds_tcs/tds_non_resident_195/SOURCES.md` (**30 sources after the 2026-09-15 DTAA-vs-206AA expansion**: 8 official/T1–T2, 22 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 195→393(2) Sl. 17 mapping, the Form 15CA→145/15CB→146/10F→41 renumbering, and (as of 2026-09-15) the DTAA-overrides-206AA finding are all well-corroborated — the last across 6+ independent legal-publication sources reporting the same Supreme Court outcome. The exact category-by-category current TDS rate table remains not independently, deeply researched. No conflict logged.

## Open Questions

1. ~~Whether the Section 206AA/397(2) 20% no-PAN floor can be overridden by a lower DTAA treaty rate.~~ **RESOLVED 2026-09-15 — yes, per Supreme Court-confirmed settled law (see above).**
2. The exact current TDS rates under Section 195/393(2) for each income characterization (interest, royalty, FTS, dividends, capital gains) — not exhaustively catalogued.
3. The precise TRC/Form 41/No-PE-declaration sequencing and necessity for a given remittance.
4. The complete Rule 37BB exemption list (payments not requiring Form 145/146 at all).
5. Grossing-up mechanics where the payer contractually bears the TDS cost.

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
