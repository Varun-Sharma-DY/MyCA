# GST Demand, Adjudication & Recovery — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/demand_adjudication_recovery/SOURCES.md`.

## Legal Basis

- **Section 73, CGST Act** — demand for tax unpaid/short-paid/wrongly-refunded/ITC wrongly availed/utilized, **for reasons other than fraud, wilful misstatement, or suppression of facts**. **HISTORICAL for tax periods before FY 2024-25**; superseded for later periods by Section 74A.
- **Section 74, CGST Act** — the same categories of demand, but **where fraud, wilful misstatement, or suppression of facts to evade tax is alleged**. **HISTORICAL for tax periods before FY 2024-25**; superseded for later periods by Section 74A.
- **Section 74A, CGST Act [CURRENT, from FY 2024-25 onwards]** — inserted by the **Finance (No. 2) Act, 2024**, effective **16 August 2024**, applicable to demands relating to **FY 2024-25 and subsequent years**. Consolidates Sections 73 and 74 into a **single provision with a common time limit**, removing the previous fraud/non-fraud procedural bifurcation at the time-limit level while still preserving different penalty tiers depending on whether fraud/suppression is found.
- **Section 75, CGST Act** — general provisions governing determination of tax under Sections 73/74/74A (procedural safeguards, recovery of self-assessed tax under Section 79 without a fresh SCN, the no-double-penalty rule).
- **Section 76, CGST Act** — tax collected but not paid to government (a distinct, narrower demand basis). `REQUIRES VERIFICATION` — not independently deep-researched in this pass.
- **Sections 78–79, CGST Act** — recovery of confirmed demands.
- **Section 83, CGST Act** — provisional attachment of property during pendency of proceedings.
- **Section 128A, CGST Act + Rule 164, CGST Rules [HISTORICAL — deadline passed]** — a one-time amnesty scheme, effective 1 Nov 2024, covering tax periods 1 July 2017–31 March 2020. Both the payment deadline (31 March 2025) and application deadline (30 June 2025) have **passed** as of this research date (2026-09-03) — documented here as historical/closed, not an ongoing relief option, unless a later reopening notification is found.

## Section 73 vs. Section 74 vs. Section 74A — Historical-to-Current Timeline

| | Section 73 (pre-FY24-25) | Section 74 (pre-FY24-25) | Section 74A (FY 2024-25 onwards, CURRENT) |
|---|---|---|---|
| Basis | No fraud/suppression alleged | Fraud/wilful misstatement/suppression alleged | Both — single provision, fraud/non-fraud determined at penalty stage, not at the time-limit stage |
| Time limit for issuing order | 3 years from GSTR-9 due date | 5 years from GSTR-9 due date | **42 months** from the annual-return due date or erroneous-refund date, **extendable by 6 months** — uniform regardless of fraud/non-fraud |
| SCN issuance | At least 3 months before the order deadline | At least 6 months before the order deadline | Order to be issued within **12 months** of the SCN's issuance |

**Practical consequence**: for FY 2024-25 onwards, the taxpayer no longer knows at the outset (from the applicable time limit alone) whether the department is proceeding on a fraud or non-fraud theory — that distinction now surfaces primarily through the **penalty percentage claimed**, not the limitation period. Cross-check across sources confirms substantial agreement on this structural shift, though `REQUIRES VERIFICATION` remains on some granular procedural details (e.g., whether Section 74A retains any residual fraud-specific procedural safeguard beyond the penalty tier).

## Penalty Tiers (all three sections, broadly convergent structure)

| Payment stage | Section 73 (non-fraud) | Section 74 / Section 74A-fraud-tier |
|---|---|---|
| Before SCN | **0% penalty** (tax + interest only) | Tax + interest + **15%** penalty |
| Within 30 days of SCN (Section 73) / within 60 days of SCN (Section 74A) | 10% of tax or ₹10,000, whichever higher | Tax + interest + **25%** penalty |
| Within 30/60 days of order | (n/a — order-stage penalty already fixed at the SCN-response tier for Section 73) | Tax + interest + **50%** penalty |
| After 30/60 days of order | 10% of tax or ₹10,000 (final, non-fraud) | Tax + interest + **100%** penalty |

Section 74A retains this same escalating-penalty logic but with **60-day** (not 30-day) windows at each stage, and applies whichever tier (15/25/50/100%) the facts of fraud/non-fraud support — i.e., 74A is a **single filing/time-limit framework** carrying **two possible penalty tracks** inside it, rather than two wholly separate provisions.

## Section 75 — Cross-Cutting General Provisions

- **Self-assessed tax recovery**: any amount of self-assessed tax (per a GSTR-3B/other return) or admitted interest remaining unpaid can be **recovered directly under Section 79**, without a fresh SCN under Section 73/74/74A — since the taxpayer has already admitted the liability by filing the return.
- **No double penalty**: where penalty is imposed under Section 73/74/74A for an act/omission, no further penalty for the *same* act/omission may be imposed under any other CGST Act provision.
- Various procedural safeguards (opportunity of hearing, reasoned order, upper limit on the order confirming a demand higher than the SCN's proposed amount) apply — not exhaustively itemized in this pass, `REQUIRES VERIFICATION` for the complete Section 75 sub-clause list.

## The DRC Form Sequence (Rule 142, CGST Rules)

| Form | Purpose | Stage |
|---|---|---|
| **DRC-01A** | Pre-SCN intimation — informal opportunity to pay/respond before a formal SCN is issued | Pre-notice |
| **DRC-01** | Formal show cause notice, summarizing alleged discrepancies and proposed demand | Notice |
| **DRC-06** | Taxpayer's detailed reply to DRC-01, with supporting documents/legal arguments | Response |
| **DRC-03** | Voluntary payment of tax/interest/penalty, before or after DRC-01/01A (cross-referenced in full to `../payment_and_ledgers.md` — not re-derived here; this file focuses on its role within the demand-and-recovery sequence specifically) | Response/mitigation |
| **DRC-04** | Officer's acknowledgement confirming receipt of a DRC-03 payment | Response confirmation |
| **DRC-05** | Intimation of conclusion of proceedings (issued where the matter is resolved without a further order, e.g., full voluntary payment accepted) | Conclusion (non-order route) |
| **DRC-07** | Final order confirming demand — **itself functions as the recovery notice**, triggering Section 78's 3-month payment window | Order |
| **DRC-13** | Garnishee notice to a third party who owes money to/holds funds for the defaulter, directing deposit | Recovery |
| **DRC-16** | Order of attachment/distraint and notice for sale of movable/immovable property | Recovery |

(**DRC-01B**/**DRC-01C** — automated GSTR-1-vs-3B and GSTR-3B-vs-2B mismatch intimations — are a **separate, non-SCN-driven pathway**; DRC-01C/Rule 88D is already documented in `../itc.md`, cross-referenced not duplicated here.)

## Recovery — Sections 78–79

- **Section 78**: a confirmed demand (DRC-07 order) must be **paid within 3 months** of service of the order — shortenable by the proper officer where recorded as expedient for revenue protection.
- **Section 79**: if unpaid after the Section 78 window, recovery proceeds via any combination of: (a) deduction from any amount payable to the taxpayer by the government; (b) **DRC-13 garnishee notice** to a third party owing money to the taxpayer; (c) attachment and sale of movable/immovable property (DRC-16); (d) recovery through the jurisdictional District Collector/Magistrate as if it were land revenue; (e) recovery through a Court, where applicable.

## Provisional Attachment — Section 83

- Available **only during the pendency** of proceedings under Chapter XII (Assessment), XIV (Inspection/Search/Seizure), or XV (Demands/Recovery) — i.e., a protective measure taken *before* a final demand is confirmed, not a recovery mechanism for an already-confirmed demand.
- Requires the **Commissioner's own written order**, on the opinion that attachment is necessary to protect government revenue — a discretionary, high-threshold power.
- **Automatically ceases after 1 year** from the date of the attachment order, regardless of whether the underlying proceeding has concluded.
- Can attach any property, including bank accounts, belonging to the taxable person.

## Amnesty — Section 128A [HISTORICAL, deadlines passed]

- Covered: tax periods **1 July 2017 to 31 March 2020**, Section 73-type demands (non-fraud) specifically.
- Waived: **interest (Section 50) and/or penalty** — **not** the underlying tax itself, and **not** late fees/redemption fines.
- Conditions: full tax payment by **31 March 2025**; waiver application (Form **GST SPL-01** for notice/statement-stage cases, **GST SPL-02** for order/appellate-order-stage cases) by **30 June 2025**; any pending appeal/writ petition on the same matter had to be withdrawn as a condition of the waiver; not available where the demand relates to an erroneous refund.
- **Both deadlines have passed** as of this research date — this scheme is now closed and documented purely as historical context (e.g., for understanding a business's compliance history), not as an available current relief mechanism. `REQUIRES VERIFICATION` in case of a later reopening/extension notification not found in this pass.

## Dependencies on Other GST Procedures

- **GST Payment & Electronic Ledgers** (`../payment_and_ledgers.md`) — DRC-03 voluntary payment mechanics, Section 50 interest computation, already fully documented; cross-referenced not duplicated.
- **GST ITC** (`../itc.md`) — DRC-01C/Rule 88D automated mismatch intimation, already fully documented; cross-referenced not duplicated. Wrongly-availed-ITC demands under Section 73/74/74A build directly on ITC-eligibility determinations documented there.
- **GST Composition Scheme** (`../composition_scheme.md`) — Section 10(5) wrongful-availment consequences are a specialized instance of the general Section 73/74/74A demand framework.
- **GST Appeals / Rectification / Review** (`../appeals_rectification_review.md`, researched in this same task) — a DRC-07 order is the starting point that triggers appeal rights; the two procedures are sequential stages of the same overall dispute lifecycle.

## Professional Escalation

Per `CLAUDE.md` §13 — this entire procedure category is disproportionately judgment/representation-heavy compared to routine filing procedures:
- **Any Section 74/74A fraud-tier allegation** — carries penalty exposure up to 100% of tax and potential Section 132 criminal prosecution shadow; requires legal representation, not self-service guidance.
- **Drafting a DRC-06 reply** to a show cause notice — a legal-argument document, not a form-filling exercise.
- **Any Section 83 provisional attachment** — immediate, high-stakes; requires urgent professional intervention.
- **Recovery proceedings under Section 79** once initiated — the taxpayer's practical options (payment, stay application, appeal) require professional judgment on strategy and timing.
- **Any dispute over whether a case is properly a Section 73/74/74A(non-fraud) or 74/74A(fraud) matter** — per the Gauhati High Court (2026), this is a factual-adjudication question not resolvable through simple rule-matching, and the statutory remedy is adjudication → appeal → GST Appellate Tribunal, not a writ petition.

## Sources

See `../../01_raw_sources/gst/demand_adjudication_recovery/SOURCES.md` (44 sources: 12 official/T1–T2, 32 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Core Section 73/74/74A structure, DRC form sequence, and recovery mechanics are well-corroborated. No conflict logged.

## Open Questions

1. Section 76 (tax collected but not paid to government) — not independently deep-researched — `REQUIRES VERIFICATION`.
2. Section 75's complete sub-clause list (procedural safeguards beyond the two summarized here) — `REQUIRES VERIFICATION`.
3. Rule 142's complete sub-rule text (142(1) through 142(8)) — assembled from secondary aggregation, not primary text — `REQUIRES VERIFICATION`.
4. Whether Section 128A's deadlines have been extended/reopened by any notification issued after this research pass — `REQUIRES VERIFICATION`.
5. Whether Section 74A retains any fraud-specific procedural safeguard distinct from the penalty-tier mechanism — `REQUIRES VERIFICATION`.
