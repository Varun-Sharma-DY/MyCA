# International Taxation, DTAA, Transfer Pricing & Foreign Transactions

Built from `../../02_extracted_knowledge/income_tax/international_tax_dtaa_transfer_pricing.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-016 (**new**)
- **Procedure name:** International Taxation, DTAA, Transfer Pricing & Foreign Transactions
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

Relief from double taxation on cross-border income (DTAA), and the arm's-length-pricing compliance regime for international/specified-domestic related-party transactions (transfer pricing).

## WHEN (Trigger)

A cross-border income event (DTAA relief eligibility); an international or specified domestic transaction with an associated enterprise (TP/Form 3CEB obligation).

## WHAT INFORMATION IS REQUIRED

Transaction details, associated-enterprise relationship, benchmarking analysis.

## WHAT DOCUMENTS ARE REQUIRED

Form 3CEB (accountant's report); TP documentation per new Section 171; **Tax Residency Certificate (valid one fiscal year, no substitute accepted) and Form 41 (successor to Form 10F, mandatory e-filed with or without PAN, before the income payment)** for DTAA claims.

## HOW — Step-by-Step

1. Determine DTAA relief eligibility for cross-border income (bilateral treaty under new Section 159, or unilateral relief for non-treaty countries).
2. Determine whether a related-party transaction qualifies as international (new Section 163) or specified domestic (new Section 164).
3. Benchmark against arm's-length price (new Section 165).
4. Maintain documentation (new Section 171).
5. Obtain and file the accountant's report, Form 3CEB (new Section 172).
6. Claim DTAA relief with TRC and Form 41 support where applicable — **file Form 41 BEFORE receiving the income payment**, or risk denial of treaty benefits and withholding at higher domestic rates.
7. File Form 3CEB by **30 November** following the FY-end — default triggers a flat **₹1,00,000 penalty (Section 271BA)**, though ITAT has granted relief for bona fide/technical delays.

## WHERE

Income Tax Department e-filing portal; Form 3CEB filed alongside/before the tax audit.

## WHAT HAPPENS AFTER

TP adjustments (if any) flow into the assessed total income; DTAA relief reduces the effective Indian tax on the cross-border income.

## WHAT IF SOMETHING GOES WRONG

Form 3CEB default: ₹1,00,000 flat penalty under Section 271BA (bona fide/technical-delay relief available via ITAT precedent). Other consequences: cross-reference `Penalties-Prosecution-Interest-Consequences.md` (`PROC-ITAX-020`).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any transfer-pricing benchmarking exercise — Form 3CEB is by statutory design an accountant's report.
- Any DTAA treaty-interpretation question.
- Any Advance Pricing Agreement application.
- POEM/residency determination for a foreign entity with Indian operations.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| DTAA-vs-unilateral-relief routing | REQUIRES PROFESSIONAL JUDGMENT | Treaty existence/interpretation is not a simple lookup for edge cases. |
| TP transaction classification | REQUIRES PROFESSIONAL JUDGMENT | Determining "associated enterprise" status and transaction categorization is inherently fact-specific. |
| Arm's-length-price benchmarking | NOT AUTOMATABLE | By statutory design, requires an accountant's report. |

## MyCA Applicability Connection

### Applicability level

**Cross-border-transaction-specific** — relevant to any MyCA user with foreign income, foreign-related-party transactions, or a multinational group structure; not a general-SME concern but material for growth-stage/export-oriented businesses.

### Genuine gaps discovered

1. **This procedure has the best-confirmed section-mapping of any renumbering-heavy topic researched in this project's international-tax arc** (162/163/164/165/171/172/159) — a positive exception worth noting for future renumbering-research prioritization: TP appears to have been more thoroughly documented in available secondary sources than most other domains.
2. **The Form 10F→41 mandatory-e-filing-before-payment requirement is a high-value, concrete compliance-calendar fact** MyCA should surface proactively: a payer who processes a cross-border payment before the payee's Form 41 is on file risks the payee losing treaty-rate withholding entirely, a costly and often-avoidable error.
3. **The TRC's strict one-fiscal-year validity and no-substitute rule is another concrete, checkable fact** — MyCA's compliance-calendar logic should track TRC expiry per non-resident payee, not treat it as a one-time document.
4. **This procedure is explicitly named in `CLAUDE.md` §13 itself** ("complicated international taxation") as a professional-escalation example — MyCA's role here is guidance-and-referral, not self-service computation.
5. **The four originally-flagged adjacent gaps (Section 9, Equalization Levy, POEM, CbCR) have all been resolved as their own dedicated procedures in this same batch**, and Form 3CEB's deadline/penalty is now resolved too — this procedure's remaining gaps are now narrower (Safe Harbour/APA thresholds, Section 271BA's new-Act number).
6. **⚠️ Resolved 2026-09-16 (second expansion)**: Form 41's four-part field structure and the 5-step TRC acquisition process are now documented — MyCA can now walk a non-resident payee through the exact TRC-to-Form-41 pipeline (obtain TRC → apply for PAN or proceed PAN-free → register on e-filing portal → file Form 41 → share acknowledgment with the Indian deductor), not merely flag that the requirement exists.

## Sources

`../../01_raw_sources/income_tax/international_tax_dtaa_transfer_pricing/SOURCES.md` (1 official Tier 1-2 [citation only, not fully fetched], 30 secondary T4-T5; 31 total).

## Verification Status

**PARTIALLY VERIFIED — the best-mapped renumbering topic in this project's international-tax research.** Form 3CEB's 30 November deadline and ₹1,00,000 Section 271BA penalty are now confirmed. **⚠️ Expanded 2026-09-16 (second)**: Form 41's field structure and the TRC acquisition process are now resolved. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Cited as applicable from 1 April 2026.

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

## Expansion 2026-09-22 — Specified Domestic Transaction and international-transaction thresholds (closes PROC-TP-001)

Resolves this file's own previously-open threshold question, found while classifying `PROC-TP-001` during a NOT-STARTED gap-closure pass — that row was substantively covered here and is **CONSOLIDATED into this procedure** rather than duplicated (see `PROCEDURE_RESEARCH_STATUS.md`).

- **Specified Domestic Transaction (SDT) threshold (s.92BA/new s.164):** aggregate value **>₹20 crore** in the previous year, effective AY 2016-17 (a stable, current figure, up from the original ₹5 crore at 2012 introduction).
- **International-transaction documentation de minimis (Rule 10D):** does not apply where aggregate international-transaction value **≤₹1 crore**.
- **Safe Harbour eligible categories (Rule 10TC):** includes software development services and ITeS; **Rule 10TD's current specific margin percentages remain `REQUIRES VERIFICATION`**; electing safe harbour forgoes MAP relief for that transaction (s.92CB).

### RULE-EXTRACTION CANDIDATES (added)
IF aggregate SDT value >₹20 crore → SDT compliance regime applies. IF aggregate international-transaction value ≤₹1 crore → Rule 10D documentation exemption. IF transaction ∈ Rule 10TC eligible category AND safe harbour elected → Rule 10TD margin accepted, MAP forgone for that transaction.
