# Sources — EPF Monthly ECR Filing, Payment, UAN & Contribution Reconciliation

Research date: 2026-09-13. Procedure ID: `PROC-EPFO-002` (converts existing `NOT STARTED` placeholder). Governing-law context (EPF Scheme 2026, effective 1 July 2026, under Chapter III of the Code on Social Security, 2020) cross-referenced in full from `../epf_registration_applicability_contribution/SOURCES.md` — not repeated here in detail.

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | EPFO Unified Portal — Employer ECR filing interface | EPFO | https://unifiedportal-emp.epfindia.gov.in | Official monthly Electronic Challan-cum-Return (ECR) filing and payment portal. |
| 2 | Employees' Provident Funds Scheme, 2026 — contractor/principal-employer provisions (Forms X, XI, XII) | Ministry of Labour and Employment | Cited via https://www.zoho.com/in/payroll/academy/taxes-and-compliance/epf-scheme-2026-guide.html and https://www.greythr.com/blog/epf-scheme-2026-payroll-compliance-changes-hr/ | Form X: principal employer declares all contractors on the EPFO portal. Form XI: contractor informs principal employer electronically within 10 days of month-close (name/UAN/wages/contributions per contractual employee). Form XII: principal employer submits a monthly abstract to the Commissioner within 20 days of month-close. |
| 3 | TaxGuru — Employees' Provident Fund Scheme, 2026: Ten Major Changes | https://taxguru.in/corporate-law/employees-provident-fund-scheme-2026-ten-major-changes.html | Confirms mandatory UAN, digital nominations, and **electronic monthly ECR returns within fifteen days** of month-close as the primary compliance mode under the 2026 Scheme — a continuation of the pre-2026 15th-of-following-month deadline, now framed as a Scheme-level digital-first mandate rather than an administrative practice. |

## Tier 3–5 (Secondary)

| # | Source | URL | Used for |
|---|---|---|---|
| 4 | HRCabin — EPF ECR File Format in Excel Download 2026 | https://www.hrcabin.com/uan-based-ecr-format-unified-pf-portal/ | ECR file format: UAN, member name, gross wages, EPF wages, EPS wages, EDLI wages, EPF contribution (employee/employer), EPS contribution, NCP (non-contributing period) days, refund of advances. |
| 5 | epfoin.com — EPFO Employer ECR Return Filing Guide (2026) | https://epfoin.com/employers/ecr-filing/ | Step-by-step: login → upload ECR text/Excel file → portal validates UANs against member master → generates Temporary Return Reference Number (TRRN) → generate challan → pay via net-banking → final ECR confirmation. |
| 6 | SRSG Consulting — The Complete Guide to EPFO ECR Filing in 2026 | https://www.srsgconsulting.com/articles/epfo-ecr-filing-guide-2026 | Confirms 15th-of-following-month due date for both filing and payment (combined challan-cum-return, no separate return date). |
| 7 | EZHRM — How to File PF ECR in 2026: Step-by-Step Guide for HR Teams | https://ezhrm.in/how-to-file-pf-ecr-2026-guide/ | New-joiner/exit handling within the ECR: new joiners added via the member portal with UAN linkage before the first ECR including them; exits marked via a "Date of Leaving" field (successor to the old Form 5/10 combined-return concept, since the 1952 Scheme's separate Form 5 (new joiners)/Form 10 (exits) were consolidated into the single UAN-based ECR years before the 2026 transition). |
| 8 | Prashasthi Corporate — How to Register for PF Online in 2026 | https://prashasthicorporate.com/guide/pf-registration-online/ | UAN self-generation via UMANG App/Aadhaar Face Authentication (cross-referenced from the registration procedure); this directly affects ECR filing since a new joiner without a self-generated UAN cannot yet be included in that month's ECR. |
| 9 | golegalconsultancy.com — EPF Penalty Calculation 2026 Section 14B, Para 32A & HC Judgment | https://golegalconsultancy.com/epf-penalty-calculation-2026-section-14b-para-32a/ | Late-payment consequences: interest (12% p.a., Section 127 SS Code/erstwhile 7Q) plus damages (Section 128 SS Code/erstwhile 14B, rationalized 0.25%–1.00%/month range per the 2026 Scheme). |
| 10 | Ollvy — PF ESIC Penalty Calculator India 2026 | https://www.ollvy.com/tools/penalty-calculator/pf-esic-penalty | Cross-check on interest/damages computation mechanics (day-count basis). |
| 11 | Lawbeat — The EPF Scheme, 2026: Evolution Through Streamlined Compliance | https://lawbeat.in/columns/the-epf-scheme-2026-evolution-through-streamlined-compliance-1611060 | Confirms the ₹500/day late-filing-return late fee, capped at the administrative charges payable for the relevant month. |

## Search queries run

1. "EPFO registration process documents Shram Suvidha portal PF code allotment UAN generation step by step 2026" (shared with PROC-EPFO-001)
2. "EPFO principal employer contractor employees PF compliance responsibility 2026"
3. "EPF Scheme 2026 ECR filing UAN form renumbering Form 5 10 12A 19 10C 31 successor"
4. "EPF Scheme 2026 Section 7Q interest 12 percent Section 14B damages successor clause number Code Social Security"

## Known limitations

- The exact current ECR file-format field list was cross-checked against only one secondary source (HRCabin) — not independently verified against an official EPFO ECR-format specification document. **REQUIRES VERIFICATION.**
- Whether Form X/XI/XII (contractor-declaration forms) are entirely new under the 2026 Scheme, or renamed/renumbered successors to pre-existing contractor-declaration mechanisms, was not independently reconciled — flagged.
- The precise interaction between a new employee's UAN self-generation delay (via UMANG/Aadhaar FAT) and that month's ECR filing deadline (i.e., what an employer should do if a new joiner has not yet self-generated a UAN by the 15th) was not found addressed in any source consulted — **REQUIRES VERIFICATION**, flagged as a genuine operational gap in the current public guidance, not just a research gap.
- The exact current damages slab breakpoints within the reported 0.25%–1.00%/month range were not independently confirmed (shared open question with `PROC-EPFO-001`).
