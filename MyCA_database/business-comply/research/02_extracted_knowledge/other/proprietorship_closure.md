# Proprietorship Closure — Extracted Knowledge

Sources: `../../01_raw_sources/other/proprietorship_closure/SOURCES.md` ([#]). Procedure `PROC-CLOSURE-001`. Confidence: **PARTIALLY VERIFIED (LOW–MEDIUM)** — orchestration of per-registration exits; GST steps well covered in the repository; other exits unsourced.

## What it is
A proprietorship is the same legal person as the proprietor (`PROC-ENTFORM-001`). "Closure" means **stopping the business and completing exit steps under each registration/licence it held**; there is no incorporation/dissolution filing and no single authority.

## Exit map (independent conditionals — each applies only if the registration/obligation exists)
| Registration/obligation | Exit step | Where covered |
|---|---|---|
| **GST** | File all pending GSTR-1/GSTR-3B (and annual returns if applicable) and pay tax → **REG-16** cancellation application → officer order **REG-19** (typically within 30 days; REG-17 show-cause possible) → **GSTR-10** final return within **3 months of the later of cancellation date and order date** with closing stock and ITC reversal (Rule 44) → late fee/interest per GSTR-10 file | `PROC-GST-003`, `PROC-GST-017`; [1][2] |
| **Income tax** | Business discontinuance: file returns up to the closing year (ITR-3/ITR-4 as applicable), TDS/TCS returns for periods where tax was deducted, treatment of asset sales/closing stock; the proprietor's individual PAN continues | `PROC-ITAX-001`, `PROC-ITAX-010`, `PROC-ITAX-039` — closure-specific rules **not researched** |
| **TAN (if any)** | Continue TDS filings until final quarter; TAN surrender not researched | `PROC-PAN-001` |
| **Shops & Establishments / trade licence** | State/municipal cancellation or closure intimation | `PROC-SE-001` (Maharashtra: 30-day notification of material change; closure-specific steps not confirmed), `PROC-TL-001` |
| **EPFO / ESIC / PT / LWF** | Employer exit filings and final settlements; EPF exit workflow recorded as an unresolved gap | `PROC-EPFO-003`, `PROC-ESIC-001..003`, `PROC-PT-001/002`, `PROC-LWF-001` |
| **Udyam, FSSAI, IEC, Legal Metrology** | Cancellation/surrender procedures — not researched (Udyam surrender specifically unconfirmed) | `PROC-UDYAM-001`, `PROC-FSSAI-001`, `PROC-IEC-001`, `PROC-LM-001` |
| **Bank accounts, contracts, employees** | Close accounts, terminate contracts, final wages/statutory dues | Payroll/labour procedures |

## GST details (from opened source [1] and repository)
- GSTR-10 filers: those whose registration is cancelled/surrendered; exempt categories listed include ISD, NRTP and TDS/TCS deductors (composition-scheme exemption stated by [1] conflicts with the repository — conflict file).
- GSTR-10 contents: closing stock (inputs, semi-finished, finished, capital goods), ITC reversal and tax liability under CGST/SGST/IGST/cess; CA certificate needed only if closing stock exists but invoices are unavailable [1].
- Late fee: ₹200/day (₹100+₹100) — cap ₹2,000 per [1] vs ₹10,000 in the repository (unresolved); interest 18% on unpaid tax; all GSTR-1/3B up to cancellation date must be filed first; portal blocks filing after three years (from July 2025) [1].

## Special situations (not researched)
Proprietor's death/succession, sale or transfer of the business as a going concern, conversion into a company/LLP/partnership (see `PROC-ITAX-039`, `PROC-ENTFORM-002/003/005`).

## Consequences
Unfiled returns after closure continue to accrue late fees/penalties; uncancelled GST registration continues to require returns; continued licences may attract renewal fees/penalties.

## Professional boundary
CA/consultant for GST cancellation with stock, income-tax closing-year issues, and employee statutory exits.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** proprietorship (Y/N); date business ceased; registrations held (GST, TAN, S&E/trade licence, EPFO/ESIC, PT, LWF, Udyam, FSSAI, IEC, LM); pending returns; closing stock; employees; bank accounts; cancellation order date.
**CONDITIONS:** IF business ceases AND GST registered → file pending returns → REG-16 → GSTR-10 within 3 months of later of cancellation date/order [1]. IF closing stock exists → include in GSTR-10 with ITC reversal; CA certificate if invoices unavailable [1]. IF employees → EPFO/ESIC/payroll exits (per those procedures). IF licence/registration held → its own de-registration. Each exit is an independent conditional.
**OUTPUTS:** closure checklist by registration; deadlines (GSTR-10); final returns; professional escalation for closing stock, succession, employee dues.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Full list of registrations/licences with numbers and states | Exit checklist | CLOSURE-001, ENTFORM-001, all registration procedures | Yes | No | No | Yes |
| Date operations ceased and closure decision | Anchor for deadlines | CLOSURE-001 | Yes | No | **Yes** | Event log |
| Closing stock and capital goods with ITC | GSTR-10, Rule 44 | CLOSURE-001, GST-017 | Yes | **Yes** (values) | **Yes** | Later |
| Employees and statutory registrations | Exit compliance | CLOSURE-001, EPFO-003, ESIC | Yes | **Yes** (thresholds) | No | Yes |
| Pending returns/notices | Cancellation precondition | CLOSURE-001, GST-003 | Yes | No | **Yes** | Derived |

## Open questions (REQUIRES VERIFICATION)
Income-tax closing-year treatment; TAN surrender; Udyam/FSSAI/IEC cancellation processes; State-specific licence closure; GSTR-10 late-fee cap and composition treatment; succession/death scenarios; EPF/ESIC exit mechanics.
