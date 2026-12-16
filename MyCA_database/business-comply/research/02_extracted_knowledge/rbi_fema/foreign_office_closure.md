# Foreign Office Closure (Branch/Liaison/Project Office) — Extracted Knowledge

Sources: `../../01_raw_sources/rbi_fema/foreign_office_closure/SOURCES.md` ([#]). Procedure `PROC-RBIFEMA-001`. Confidence: **SUPPORTED** (Regulation 4(l)–(m) text opened in full).

## What it is
Closure of a Branch Office (BO), Liaison Office (LO) or Project Office (PO) established under FEMA 22(R)/2016, and repatriation of winding-up proceeds, under Regulation 4(m) of the Establishment Regulations — a distinct, closure-stage compliance step from the ongoing Annual Activity Certificate (AAC) obligation under Regulation 4(l).

## Annual Activity Certificate — the ongoing compliance leading up to closure [1][2]
- BO/LO submits the AAC as at **31 March**, with audited financial statements including a receipts-and-payments account, **on or before 30 September** of that year.
- If the office's accounting year ends on a date other than 31 March, the AAC and audited statements are due **within 6 months of that year-end**, submitted to the AD Category-I bank **and** the Director General of Income Tax (International Taxation).
- A PO's AAC (from a Chartered Accountant) certifies project status and confirms the office's activities conform to the RBI general/specific permission.

## Closure process (Regulation 4(m)) [1][3]
A closure request is submitted to the **AD Category-I bank**, accompanied by:
(i) a copy of the original RBI/AD-bank approval for establishing the office;
(ii) an **auditor's certificate**: showing how the remittable amount was arrived at, supported by a statement of assets and liabilities and the manner of asset disposal; confirming all Indian liabilities (including gratuity and other employee benefits) are fully met or adequately provided for; and confirming no income from sources outside India (including export proceeds) remains unrepatriated to India;
(iii) confirmation from the applicant/parent company that no legal proceedings are pending in any Indian court against the office, and no legal impediment exists to the remittance;
(iv) a **Registrar of Companies report** confirming Companies Act 2013 compliance, where a BO/LO is being wound up;
(v) any other document specified by RBI/the AD bank.

**Remittance of winding-up proceeds** is then governed separately by the Foreign Exchange Management (Remittance of Assets) Regulations (not independently opened this pass).

## Special case — multiple projects under one Project Office [4]
Where a PO executing one project is later awarded another project (by the same or a different awarding entity), the FAQ confirms bank-account maintenance, AAC filing, closure-documentation submission on project completion, and books-of-account maintenance may be complied with at the **PO-entity level** rather than per individual project.

## Additional offices [4]
Closure of an "additional office" (opened via a fresh Form FNC under Reg.4(e)) follows the **same** Regulation 4(m) closure procedure as the primary office.

## Interactions
`PROC-ENTFORM-013` (establishment — same Regulations); Companies Act ROC filings for winding up a BO/LO (Reg.4(m)(iv) report, cross-referencing MCA strike-off/closure processes not independently detailed here); `PROC-RBIFEMA-003` (ODI — a separate outbound-investment closure regime with its own disinvestment/Form-FC process, not to be confused with this inbound-office closure).

## Consequences
Absent a proper Reg.4(m) closure filing (auditor's certificate, no-pending-litigation confirmation, ROC compliance report), the AD bank cannot process the winding-up remittance; specific monetary penalties for improper closure were not independently verified this pass.

## Professional boundary
The auditor's certificate (asset/liability statement, remittable-amount computation) requires a Chartered Accountant; the ROC compliance report requires coordination with company-law counsel; overall closure-file assembly benefits from a FEMA consultant given the AD-bank's approval role.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** office type (BO/LO/PO); accounting year-end date; outstanding Indian liabilities (including gratuity/employee benefits); unrepatriated foreign-sourced income; pending legal proceedings against the office; whether the office is a BO/LO (triggering the ROC compliance-report requirement) vs. a PO.
**CONDITIONS:** IF office exists → AAC due annually, by 30 September (31-March year-end) or within 6 months of a different year-end [2]. IF closure sought → auditor's certificate + no-pending-litigation confirmation + (for BO/LO) ROC compliance report required before the AD bank processes the closure request [3]. IF PO has multiple projects → AAC/closure documentation may be filed at the PO-entity level, not per-project [4]. IF outstanding Indian liabilities exist → must be fully met or adequately provided for before remittance of winding-up proceeds is certified [3].
**OUTPUTS:** AAC annual compliance-calendar obligation (30 September, or 6 months from year-end); closure-document checklist; escalation flag for the ROC compliance report (BO/LO only).

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Office accounting year-end | AAC deadline calculation | RBIFEMA-001 | Yes | No | No | Yes (annual) |
| Office type (BO/LO vs PO) | Whether ROC compliance report is required at closure | RBIFEMA-001 | Yes | No | No | Yes |
| Outstanding Indian liabilities at closure | Gate on remittance certification | RBIFEMA-001 | Yes | No | **Yes** | At closure |
| Number of active projects (for PO) | Entity-level vs. project-level filing | RBIFEMA-001 | Yes | No | No | At closure |

## Open questions (REQUIRES VERIFICATION)
Foreign Exchange Management (Remittance of Assets) Regulations' own text (governs the actual outward remittance mechanics); specific penalty for AAC non-filing or improper closure; whether a post-2019 amendment has altered Reg.4(l)–(m); the MCA-side ROC filing corresponding to Reg.4(m)(iv)'s "report from the Registrar of Companies" (not independently identified as a distinct MCA e-form this pass).
