# International Taxation, DTAA, Transfer Pricing & Foreign Transactions — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/international_tax_dtaa_transfer_pricing/SOURCES.md`. **New procedure, `PROC-ITAX-016`**. ⚠️ Read `tds_non_resident_195.md` (`PROC-TDS-006`) and `tds_nri_passive_income_196a_196d.md` (`PROC-TDS-022`) first — those cover NR-payment withholding; this procedure covers the taxpayer's own DTAA relief and transfer-pricing compliance.

## Legal Basis

Income-tax Act, 1961 — Sections 90/90A (bilateral DTAA relief), 91 (unilateral relief for non-treaty countries), 92-92F (transfer pricing: 92A associated enterprises, 92B international transactions, 92BA specified domestic transactions, 92C arm's-length-price methods, 92D documentation, 92E accountant's report/Form 3CEB). **Income-tax Act, 2025 — this procedure has the fullest confirmed section-mapping of any renumbering-heavy topic in this batch**: DTAA relief → new **Section 159**; transfer pricing as a whole → new **Sections 161-173**, with 92A→**162**, 92B→**163**, 92BA→**164**, 92C→**165**, 92D→**171**, 92E→**172**.

## Applicability

Any taxpayer with cross-border income (DTAA relief) or international/specified domestic related-party transactions (transfer pricing) during the tax year.

## DTAA Relief (New Section 159)

For income earned up to 31 March 2026, relief is claimed under old Sections 90/90A (bilateral, treaty-country) or 91 (unilateral, non-treaty country). From 1 April 2026, the successor is new Section 159. The general mechanism — claiming a credit or exemption to avoid double taxation on the same income in two jurisdictions — is confirmed as continuing unchanged in substance.

## Transfer Pricing Framework

| Concept | Old Section | New Section |
|---|---|---|
| Associated enterprise rules | 92A | **162** |
| International transactions (definition/scope) | 92B | **163** |
| Specified domestic transactions | 92BA | **164** |
| Arm's-length-price methods | 92C | **165** |
| Documentation requirements | 92D | **171** |
| Accountant's report (Form 3CEB) | 92E | **172** |

**Confirmed substantive continuity**: the Government has clarified the 2025 Act's transfer-pricing reorganization is drafting/organizational simplification, not a policy change — the Arm's Length Principle, FAR (Functional-Asset-Risk) analysis, benchmarking methods, documentation requirements, Safe Harbour Rules, and Advance Pricing Agreements (APAs) all continue substantially unchanged in substance.

## ⚠️ Expansion 2026-09-16 — Tax Residency Certificate, Form 10F → Form 41 & DTAA Claim Mechanics

**Form 10F is renamed Form 41**, effective **1 April 2026**, for claiming DTAA benefits under the Income-tax Act 2025 — described as strengthening verification while retaining flexibility, particularly continued **PAN-free e-filing** (CBDT permits non-residents to register and file electronically WITHOUT a PAN). **Filing is mandatory for all non-residents claiming DTAA benefits, with or without PAN.** The form must be submitted to the person responsible for deducting tax **BEFORE receiving the income payment** — a timing requirement, not a post-hoc formality. **Without Form 10F/41, DTAA benefits may be denied, resulting in withholding at higher DOMESTIC rates** rather than the (usually lower) treaty rate.

**Tax Residency Certificate (TRC)**: generally valid for **ONE FISCAL YEAR only** — must be renewed/re-obtained annually, not treated as a standing document. **No alternative document is accepted in place of the TRC** for DTAA access — it is a strict, non-substitutable prerequisite.

## ⚠️ Expansion 2026-09-16 (second) — Form 41's Fields & TRC Acquisition Process RESOLVED

**Form 41 — four parts (Section 159(8) self-declaration)**: Part A (personal details of the non-resident taxpayer, including a foreign company); Part B (tax residency details — country of residence); Part C (the specific DTAA and Article under which relief is claimed); a fourth part not independently, fully detailed in this pass. **A TRC and Form 41's prescribed information must BOTH be satisfied simultaneously** — a TRC alone is insufficient.

**Filing mechanics (current)**: fully digital via the e-filing portal — registration is possible WITHOUT a PAN; the taxpayer fills and submits Form 41 electronically, verified via OTP to registered mobile/email; the TRC is UPLOADED with the form at filing time.

**TRC acquisition process (current, 5-step flow)**: (1) obtain a valid TRC from the home country's tax authority; (2) apply for an Indian PAN (or proceed PAN-free); (3) register on the Income Tax e-filing portal; (4) file Form 41 digitally; (5) share the acknowledgment with the Indian deductor.

## Genuine Gaps From the Original Pass — Now Resolved as Their Own Dedicated Procedures

The following gaps flagged in this procedure's original research pass have each been resolved as their own dedicated procedure in this batch, rather than folded back into this file, consistent with `CLAUDE.md` §16's modularity principle:

- **Section 9 deeming provisions** → `Section9-Deemed-Income-NR-Taxability.md` (`PROC-ITAX-024`).
- **Equalization Levy** → `Equalisation-Levy-Digital-Transactions.md` (`PROC-ITAX-025`) — confirmed **fully repealed**.
- **Place of Effective Management (POEM)** → `POEM-Place-Effective-Management.md` (`PROC-ITAX-026`).
- **Country-by-Country Reporting (Section 286) & Master File** → `CbCR-Master-File.md` (`PROC-ITAX-027`).

## ⚠️ Expansion 2026-09-16 — Form 3CEB Deadline & Penalty Resolved

**Form 3CEB is generally due 30 November following the end of the financial year.** Non-compliance attracts a **flat ₹1,00,000 penalty under Section 271BA** (confirmed as the specific provision — not Section 271AA, a related but distinct TP-documentation default). Case law (ITAT) has set aside this penalty for bona fide/technical filing delays — non-filing is not automatically penalized where reasonable cause is demonstrated. **A minor, unreconciled inconsistency**: one source cites a 31 October deadline in some contexts, not fully reconciled with the more commonly cited 30 November date — possibly reflecting an audit-linked vs. non-audit-linked distinction not independently disambiguated here.

## Genuine Gaps — Still Not Independently Researched

- **Safe Harbour Rules and APA specific current thresholds/procedures** — named as continuing, but not independently detailed.
- **Section 271BA's Income-tax Act 2025 successor section number** — not independently confirmed.
- **Form 10F/41's exact field requirements and the TRC's own acquisition process** (which foreign authority issues it, typical processing time) — only the filing/validity mechanics were confirmed in this expansion.

## Trigger

A cross-border income event (DTAA relief) or an international/specified domestic related-party transaction during the tax year (transfer pricing/Form 3CEB obligation).

## Frequency

Annual, per tax year.

## Deadline

Form 3CEB: generally **30 November** following the end of the financial year (a minor unreconciled 31 October variant exists in one source, not resolved).

## Prerequisites

For TP: an international or specified domestic transaction with an associated enterprise, exceeding any applicable threshold (threshold figures not independently confirmed in this pass).

## Required Information

Transaction details, associated-enterprise relationship, benchmarking analysis for arm's-length pricing.

## Required Documents

Form 3CEB (accountant's report); transfer-pricing documentation per new Section 171 (old 92D).

## Calculations

Arm's-length-price determination per the methods under new Section 165 (old 92C) — specific method mechanics (CUP, resale price, cost-plus, TNMM, profit split) not independently detailed in this pass.

## Step-by-Step Procedure

1. Determine whether a cross-border income event triggers DTAA relief eligibility (bilateral treaty vs. unilateral relief).
2. Determine whether any transaction with an associated enterprise qualifies as an "international transaction" or "specified domestic transaction" under new Sections 163/164.
3. If so, benchmark the transaction against the arm's-length price using an approved method (new Section 165).
4. Maintain documentation per new Section 171.
5. Obtain and file the accountant's report (Form 3CEB) per new Section 172.
6. Claim DTAA relief (new Section 159) where applicable, supported by a **Tax Residency Certificate (valid for one fiscal year, no substitute accepted)** and **Form 41** (successor to Form 10F, filed before receiving the income payment, mandatory with or without PAN).

## Exceptions

Not independently researched — threshold-based exemptions from TP documentation/reporting were not confirmed.

## Corrections

Not independently researched.

## Consequences

Form 3CEB default: **₹1,00,000 flat penalty under Section 271BA** — case law shows relief for bona fide/technical delays. Other TP consequences: cross-reference the general Penalties/Interest procedure (`PROC-ITAX-020`).

## Reconciliation

Not applicable.

## Professional Escalation

Per `CLAUDE.md` §13, explicitly naming "complicated international taxation" as an escalation example:
- Any transfer-pricing benchmarking exercise — inherently requires professional/accountant analysis (Form 3CEB itself is an accountant's report by statutory design).
- Any DTAA treaty-interpretation question.
- Any Advance Pricing Agreement application.
- POEM/residency determination for a foreign entity with Indian operations.

## Sources

`../../01_raw_sources/income_tax/international_tax_dtaa_transfer_pricing/SOURCES.md` (1 official Tier 1-2 [citation only, not fully fetched], 30 secondary T4-T5; 31 total).

## Verification Status

**PARTIALLY VERIFIED — the best-mapped renumbering topic in this project's international-tax research.** The TP section mapping (162/163/164/165/171/172) and the DTAA mapping (159) are corroborated across multiple secondary sources (SUPPORTED at that level), though no official source was independently, directly fetched. Substantive continuity (ALP/FAR/Safe Harbour/APA unchanged) is corroborated by explicit government clarification cited across sources. **⚠️ Expanded 2026-09-16**: Form 10F→41 renumbering, TRC validity/no-substitute rules, and Form 3CEB's deadline/penalty (30 November, ₹1,00,000 under Section 271BA) are well-corroborated. The four adjacent topics flagged in the original pass (Section 9, Equalization Levy, POEM, CbCR) have each been resolved as their own dedicated procedures. **⚠️ Expanded 2026-09-16 (second)**: Form 41's four-part field structure and the TRC acquisition process are now resolved, well-corroborated across 5+ independent sources. No conflict logged.

## Open Questions

1. ~~Safe Harbour Rules' and APA's current specific thresholds/procedures.~~ **PARTIALLY RESOLVED 2026-09-22** — see expansion below (SDT and documentation thresholds now confirmed; Safe Harbour margin percentages themselves remain open).

## Expansion 2026-09-22 — Specified Domestic Transaction and international-transaction thresholds RESOLVED (closes `PROC-TP-001`)

Sources: `../../01_raw_sources/income_tax/international_tax_dtaa_transfer_pricing/SOURCES.md` [32]–[35]. This resolves the threshold gap this file itself had flagged as "not independently confirmed in this pass," found while classifying `PROC-TP-001` ("Transfer Pricing Documentation & Reporting") during a NOT-STARTED gap-closure review — that row was substantively covered by this procedure and is now formally **CONSOLIDATED** here rather than duplicated.

### Specified Domestic Transaction (SDT) threshold — s.92BA / new s.164 [32][33]
- A **specified domestic transaction** is a domestic related-party transaction (not an international transaction) falling within s.92BA's listed categories (e.g., payments to persons covered by s.40A(2)(b), s.80-IA-related transactions — categories not individually itemised in this pass).
- **Threshold: aggregate value >₹20 crore** in the previous year, **effective from Assessment Year 2016-17 (1 April 2016)** — this is an **increase** from the original ₹5 crore threshold at the provision's introduction by Finance Act 2012. This is a **current, stable figure** (unchanged since AY 2016-17), not a recent or transitional one.
- Below ₹20 crore aggregate SDT value → the s.92BA/new-s.164 compliance regime (documentation, Form 3CEB reporting for the SDT leg) does not apply.

### International-transaction documentation de minimis [35]
- Documentation requirements (Rule 10D contemporaneous documentation) do **not** apply where the aggregate value of **international transactions** does not exceed **₹1 crore**.
- Distinguish this from the SDT ₹20 crore threshold above — they are separate thresholds for separate transaction categories (international vs. specified domestic).

### Safe Harbour Rules — eligible transaction categories [34]
- Prescribed under Rules 10TA–10TG (s.92CB).
- **Rule 10TC** specifies eligible international transactions for safe-harbour treatment, including (at minimum) **software development services** and **information technology-enabled services (ITeS)**.
- **Rule 10TD** specifies the circumstances (i.e., the margin/pricing bands) under which a declared transfer price is accepted without further TP scrutiny — the **current specific margin percentages were not independently confirmed** this pass and remain `REQUIRES VERIFICATION`.
- Where a safe-harbour-accepted transfer price is accepted under s.92CB, the assessee **forgoes the right to invoke Mutual Agreement Procedure (MAP)** relief under the applicable DTAA for that transaction.

### RULE-EXTRACTION CANDIDATES (added)
**INPUTS:** aggregate value of specified domestic transactions (previous year); aggregate value of international transactions (previous year); transaction category (software development/ITeS/other); safe-harbour election status.
**CONDITIONS:** IF aggregate SDT value >₹20 crore → s.92BA/new-s.164 SDT compliance regime applies (documentation, Form 3CEB). IF aggregate SDT value ≤₹20 crore → no SDT-specific TP compliance required. IF aggregate international-transaction value ≤₹1 crore → Rule 10D contemporaneous-documentation requirement does not apply (Form 3CEB/benchmarking obligations under s.92E are a separate question, not confirmed as similarly exempted). IF transaction falls within a Rule 10TC eligible category (e.g., software development, ITeS) AND the assessee validly elects safe harbour → Rule 10TD margin accepted without further scrutiny, but MAP relief is forgone for that transaction.
**OUTPUTS:** SDT-applicability flag (₹20 crore gate); international-transaction documentation-exemption flag (₹1 crore gate); safe-harbour-eligibility flag (transaction-category-based); MAP-forgone flag (safe-harbour election consequence).
2. Section 271BA's Income-tax Act 2025 successor section number.
3. TP documentation/reporting threshold amounts.
4. ~~Form 41's exact field requirements and the TRC's own foreign-authority acquisition process/timeline~~ — **RESOLVED 2026-09-16** (second expansion).
5. **New (2026-09-16)**: Form 41's fourth part content (beyond Parts A/B/C); TRC foreign-authority-specific processing timelines; whether Form 41's PAN-free route has practical limitations for the Indian deductor's own reporting.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Cited as applicable from 1 April 2026 (Income-tax Act 2025 effective date).

## Expansion 2026-09-20 — TRC vs Form 10F; Indian TRC (Form 10FA/10FB) and successor forms; DTAA relief; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Mapping:** "TRC / Form 10FA / DTAA Relief" is covered by this existing procedure (sections on TRC, Form 10F → Form 41 and DTAA claim mechanics, added 2026-09-16). The **10FA/10FB (Indian TRC) leg was not covered** — added here. **Expanded, not duplicated.** Sources this pass: TaxAJ TRC guide (opened, Tier 5); TaxTMI notification/form extracts for Rule 21AB (search); search extract that Forms 41/42/43 correspond to 10F/10FA/10FB (snippet only).

### Two different certificates/forms — do not confuse
| Instrument | Who provides/files | Purpose | Direction |
|---|---|---|---|
| **TRC of the payee's country** | Foreign tax authority of the **non-resident's** country of residence | Proves residence to claim treaty benefit in India (attach to Form 41 / Form 146 file) | Inbound (non-resident earning Indian income) — existing file |
| **Form 10F / Form 41 (successor)** | The **non-resident payee** (self-declaration; e-filed) | Prescribed particulars (status, PAN, nationality/country of residence, TIN, period of residence, address) supporting the TRC — s.90(5)/s.159(8) | Inbound — existing file |
| **Form 10FA application → Form 10FB certificate (Rule 21AB)** | An **Indian resident** applies to the Assessing Officer; AO issues the certificate of residence in India | Lets the Indian resident claim DTAA benefit **abroad** | Outbound |
| **Successor forms (Income-tax Act 2025)** | Forms **42 (application)** and **43 (certificate)** correspond to 10FA/10FB (search snippet; unverified) with Form 41 for 10F | — | — |

### Findings on the Indian TRC (Form 10FA / 10FB)
- Rule 21AB (inserted by CBDT Notification 39/2012, 17 Sep 2012): a resident applies to the AO in Form 10FA for a certificate of residence for the purposes of an agreement under s.90/90A; the AO, when satisfied, issues Form 10FB stating the validity period.
- Form 10FA information: name and address, status (individual/HUF/firm/company etc.), PAN/TAN if any, nationality or country of incorporation, address during the period, basis for claiming residence, period for which the certificate is required, and purpose (TaxAJ).
- Turnaround about 5–7 working days and a fee of ₹5,000 are stated by one commentary (TaxAJ) — **unverified; do not encode**.
- Residence tests for the applicant: see `Tax-Residency-Residential-Status-RNOR` (PROC-ITAX-031). Beneficial-ownership/anti-abuse conditions (e.g., limitation-of-benefit clauses, principal-purpose tests, and the MLI) and treaty-specific documentation are **not researched** here.
- **Withholding implications (existing coverage):** Indian payers relying on a treaty rate need the payee's TRC and Form 41; without them the domestic/higher rate applies (see `TDS-Non-Resident-Section-195.md`).
- **Transition:** Income-tax Act 2025 s.159 recodifies treaty relief; forms renumbered from Tax Year 2026-27; TRC validity is per fiscal year (existing file).

### RULE-EXTRACTION CANDIDATES
**INPUTS:** payee's residency (India/other country); country and DTAA in force; TRC held (country, period); Form 41 filed (Y/N, period); Indian resident's need to claim treaty relief abroad; residence tests satisfied for the period; payment nature and treaty article; PAN of non-resident.
**CONDITIONS:** IF non-resident payee claims DTAA rate on Indian-source income → TRC from home authority + Form 41 required before the payer applies the treaty rate. IF Indian resident needs a certificate for foreign relief → Form 10FA (Tax Year 2026-27+: Form 42) to AO; certificate 10FB (Form 43) with stated validity. IF TRC absent or expired → no treaty relief at source (domestic rate). TRC is period-specific (per fiscal year).
**OUTPUTS:** documents required (TRC, Form 41 / 10FA); filing (Form 41 by payee; Form 10FA by Indian resident); validity tracker; withholding rate decision; escalation for beneficial ownership, PE, LOB/MLI questions and residence disputes.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Residential status by year (resident/RNOR/NR) | Which leg applies | ITAX-016, ITAX-031 | Yes | **Yes** (day counts) | No | Yes |
| TRC and Form 41 register per foreign payee/customer (validity dates) | Treaty relief evidence | ITAX-016, TDS-006 | Yes | No | **Yes** | Yes |
| Countries of foreign customers/vendors and treaty position | DTAA article | ITAX-016 | Yes | No | **Yes** | Yes |
| Foreign income/foreign tax paid (Indian resident) | Outbound relief and FTC | ITAX-016, ITAX-028 | Yes | No | **Yes** | Later |
| DTAA usage flag (claims made/received) | Applicability | ITAX-016 | Yes | No | No | Yes |
