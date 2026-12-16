# Books of Account Maintenance (Companies Act s.128) — Extracted Knowledge

Sources: `../../01_raw_sources/accounting/books_of_account_companies_act/SOURCES.md` ([#]). Procedure `PROC-ACCT-001`. Confidence: **SUPPORTED** (s.128 full text opened); Rule 3 electronic-mode detail `REQUIRES VERIFICATION`.

## What it is
The Companies Act's own, universal books-of-account obligation — distinct from, and running in parallel with, the Income-tax Act s.44AA/s.62 obligation already documented in `PROC-ITAX-010`. Every company, regardless of income, turnover, or threshold, must maintain proper books of account under s.128.

## Core obligation (s.128(1)–(2)) [1]
- Every company must **prepare and keep at its registered office** books of account and other relevant books/papers and financial statements for every financial year, giving a **true and fair view** of the company's affairs (including branch offices), explaining transactions at both the registered office and branches.
- Books must be kept on an **accrual basis** and the **double-entry system**.
- **Alternate location:** the Board of Directors may decide to keep books at another India location; the company must then **notify the Registrar in writing within 7 days**, giving the full address.
- **Electronic mode:** books may be kept electronically, "in such manner as may be prescribed" (Companies (Accounts) Rules 2014, Rule 3).
- **Branch offices:** deemed compliant if proper books are kept at the branch and **periodic summarised returns** are sent to the registered office (or the alternate location).

## Electronic-mode requirements (Rule 3) [2]
Electronic records must be capable of being displayed in legible form; a proper system for storage/retrieval/display/printout as the Audit Committee (if any) or Board deems appropriate; records must not be disposed of or rendered unusable except as legally permitted; periodic backups, including any backup kept outside India, must additionally be kept on servers **physically located in India**. (Full Rule 3 sub-clause text not independently re-verified — `REQUIRES VERIFICATION`.)

## Inspection rights (s.128(3)–(4)) [1]
Books maintained in India are open to inspection by **any director** during business hours; for financial information maintained outside India, copies must be maintained and produced for inspection subject to prescribed conditions; **subsidiary inspection** requires Board-resolution authorisation of the inspecting person.

## Retention period (s.128(5)) [1]
**8 financial years** immediately preceding a financial year (or, for companies existing less than 8 years, all preceding years), including vouchers, kept in good order — **longer** than the Income-tax Act's 6-year period documented in `PROC-ITAX-010`. If a Chapter XIV investigation is ordered against the company, the Central Government may direct a **longer retention period**.

## Penalty (s.128(6)) [1]
If the **Managing Director, whole-time director in charge of finance, Chief Financial Officer**, or any other person charged by the Board with s.128 compliance **contravenes** the section, that person is punishable with **imprisonment up to 1 year and/or a fine of ₹50,000 to ₹5,00,000**. (Note: this is a personal-officer penalty, not a company-level fine — distinct in structure from the Income-tax Act's s.271A-type penalty referenced in `PROC-ITAX-010`.)

## Interactions
`PROC-ITAX-010` (parallel Income-tax Act s.44AA/s.62 obligation — different authority, different retention period, different penalty structure; a company must satisfy BOTH); `PROC-ACCT-002` (Financial Statement Preparation — books feed the annual financial statements); `PROC-AUDIT-002` (LLP Audit — the LLP-side parallel obligation under LLP Act s.34(1)/LLP Rules Rule 24); `PROC-MCA-001` (AOC-4 filing — the financial statements prepared from these books); statutory audit (`PROC-AUDIT-001`).

## Consequences
Non-compliance triggers the s.128(6) personal-officer penalty (imprisonment up to 1 year and/or ₹50,000–₹5,00,000 fine) against the specific responsible officer, not the company as an entity — a materially different consequence structure from most other Companies Act default penalties (which are typically company-plus-officer).

## Professional boundary
Determining what constitutes a "true and fair view," structuring the accrual/double-entry system, and any electronic-records-system compliance (Rule 3) should involve a CA/accountant; the retention-deadline tracking itself is mechanical once the obligation is understood.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** entity type (company vs. non-company); financial-year-end date; location of books (registered office vs. Board-approved alternate location); electronic vs. physical record-keeping; existence of branch offices; existence of a Chapter XIV investigation.
**CONDITIONS:** IF entity type = company → s.128 books-of-account obligation applies **regardless of income/turnover threshold** (unlike PROC-ITAX-010's threshold-gated Income-tax Act obligation) [1]. IF books kept at a location other than the registered office → Registrar notification due within 7 days of the Board's decision [1]. IF books kept electronically → Rule 3 storage/backup/India-server conditions apply [2]. IF branch office exists → branch-level books + periodic summarised returns to registered office satisfy s.128(1) [1]. IF Chapter XIV investigation ordered → retention period may be extended beyond 8 years [1].
**OUTPUTS:** dual books-of-account compliance-calendar obligation (Companies Act 8-year retention running alongside Income-tax Act's 6-year retention); Registrar-notification trigger (alternate-location books); personal-officer-penalty escalation flag (s.128(6)).

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Entity type (company vs. other) | Gates s.128 applicability (universal for companies, no threshold) | ACCT-001 | Yes | No | No | Yes |
| Location of books (registered office vs. alternate) | Registrar 7-day notification trigger | ACCT-001 | Yes | No | **Yes** | Yes |
| Electronic vs. physical record-keeping | Rule 3 compliance gate | ACCT-001 | Yes | No | No | Yes |
| Officer designated for s.128 compliance (MD/CFO/whole-time director-finance) | Personal-penalty attribution | ACCT-001 | Yes | No | No | Yes |

## Open questions (REQUIRES VERIFICATION)
Full text of Companies (Accounts) Rules 2014 Rule 3 (electronic-mode sub-clauses); any post-2013 amendment to s.128 itself; interaction with the Companies (Accounts) Amendment Rules 2021 (already cited elsewhere in this project's ACCT-002 research) for any books-of-account-specific changes beyond Schedule III disclosures.
