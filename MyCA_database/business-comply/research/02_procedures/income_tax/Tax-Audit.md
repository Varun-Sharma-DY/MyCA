# Income Tax Tax Audit & Form 3CA/3CB/3CD

Built from `../../02_extracted_knowledge/income_tax/tax_audit.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Professional-certification boundary — read this before anything else

**MyCA may prepare, organize, and flag issues in the underlying data — it must never present itself as performing the Chartered Accountant's statutory certification of Forms 3CA/3CB/3CD.** This is a function reserved by law to a licensed CA, digitally signing under their own professional responsibility. This boundary is explicit and non-negotiable throughout this procedure.

## ⚠️ Governing law

Current audits (AY 2026-27) use Section 44AB and the existing Forms 3CA/3CB/3CD — the Income-tax Act 2025's Section 63 and the Income-tax Rules 2026's consolidated "Form 26" are not yet practically operative, consistent with `../ITR-1-2-3-4.md`'s governing finding.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-008 (new — no existing placeholder found for tax audit specifically)
- **Procedure name:** Tax Audit & Form 3CA/3CB/3CD
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT / ICAI (professional standards).

## WHAT / WHY

The CA-certified audit of a business/professional's accounts, required once turnover/receipts cross a statutory threshold — feeding directly into ITR-3/5/6 filing and extending the return deadline to 31 October.

## WHEN (Trigger)

Business turnover exceeds ₹1 crore (₹10 crore if ≥95% digital transactions) or professional gross receipts exceed ₹50 lakh, in the relevant year.

## WHAT INFORMATION IS REQUIRED

Complete books of account; loan/deposit records; TDS deduction/deposit records (`../TDS-Deductor-Compliance.md`); inventory records; other Form 3CD clause-supporting documentation; whether the entity is separately subject to another statutory audit (determines 3CA vs. 3CB).

## WHAT DOCUMENTS ARE REQUIRED

Form 3CA (if separately audited under another law, e.g., companies) or Form 3CB (if not); Form 3CD (common annexure to either).

## HOW — Step-by-Step

1. Determine threshold-crossing (turnover/receipts) for the year.
2. Determine Form 3CA vs. 3CB based on whether another statutory audit already applies.
3. **Engage a Chartered Accountant** — MyCA prepares/organizes supporting data (loan records, TDS records, inventory data) and may flag apparent issues, but does not certify.
4. CA completes and digitally signs Forms 3CA/3CB + 3CD on the e-filing portal.
5. Assessee accepts the report on the portal.
6. File by **30 September** (standard) or **31 October** (transfer-pricing cases, `../ITR-6.md`).
7. Proceed to ITR filing (`../ITR-1-2-3-4.md`/`../ITR-5.md`/`../ITR-6.md`), attaching the audit report.

## WHERE

Income Tax Department e-filing portal (CA-side and assessee-side actions).

## WHAT HAPPENS AFTER

The audit report becomes part of the ITR filing record; the ITR deadline extends to 31 October for audit cases.

## WHAT IF SOMETHING GOES WRONG

- **Audit not completed/report not filed**: Section 271B penalty, 0.5% of turnover/gross receipts, capped at ₹1,50,000 — waivable on proof of reasonable cause.
- **Wrong form used (3CA vs. 3CB)**: a compliance defect requiring correction.
- **Post-filing accounts revision**: the audit report may need to be revised, subject to CA re-certification.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

**The entire audit and certification process** — reserved exclusively to a Chartered Accountant. Additionally: substantive Form 3CD clause judgments (deduction eligibility, inventory valuation); Section 271B penalty-waiver arguments; audit-report revisions.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Threshold-crossing determination | AUTOMATABLE | Given accurate turnover/receipts and cash-transaction-percentage data. |
| Form 3CA-vs-3CB routing | AUTOMATABLE | Given known other-audit-obligation status. |
| Form 3CD supporting-data preparation (loan/TDS/inventory records) | AUTOMATABLE / DATA-PREPARATION | MyCA organizes and flags; does not certify. |
| **Audit report certification** | **CA-CERTIFIED ONLY** | Explicitly outside MyCA's scope by law, not merely by project policy. |
| Deadline tracking | AUTOMATABLE | Pure calendar computation. |

## MyCA Applicability Connection

### Applicability level

**Business-level threshold gate, feeding into an event-level (annual audit cycle) obligation** — the clearest example yet in this project of a procedure where the applicability determination is fully automatable but the substantive execution is entirely reserved to a licensed professional, a genuinely useful calibration point for the project's overall automation philosophy.

### Genuine gaps discovered

1. **No BP question tracks the ≥95%-digital-transaction fact** needed to determine whether the ₹1 crore or ₹10 crore turnover threshold applies — a materially consequential business-profile fact with no current representation.
2. **No structure tracks whether an entity is separately subject to another statutory audit** — the exact fact determining Form 3CA vs. 3CB.
3. **This procedure most clearly establishes the professional-certification boundary as a first-class applicability concept** — not every "automatable" determination should be automated in the sense of MyCA performing it; some determinations are automatable only up to the point of *identifying* that a CA must act, a distinction worth generalizing to other CA-certification-dependent procedures in this project (e.g., GSTR-9C, already researched, follows the same pattern).

## Sources

`../../01_raw_sources/income_tax/tax_audit/SOURCES.md` (29 sources: 6 official/T1–T2, 23 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. **⚠️ Expanded 2026-09-16**: Section 63 re-confirmed; Form 3CE resolved (NR/foreign-company royalty-FTS audit, cross-referenced to `Presumptive-Taxation.md`); 2025 Form 3CD clause amendments (12/19/21/22/26/31/36B/44) documented. See extracted-knowledge Open Questions (5 items).

## Last Verified

- **Last verified date:** 2026-09-16 (expanded; original draft 2026-09-03).
- **Source publication/update date:** Varies; current for the AY 2026-27 audit cycle (due 30 September/31 October 2026).
