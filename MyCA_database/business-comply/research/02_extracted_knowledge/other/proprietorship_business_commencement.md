# Proprietorship — Business Commencement — Extracted Knowledge

Sources: `../../01_raw_sources/other/proprietorship_business_commencement/SOURCES.md`. Procedure `PROC-ENTFORM-001`. Confidence: **PARTIALLY VERIFIED** (no primary sources exist for the entity itself; synthesis of researched registrations).

## What it is
A sole proprietorship is the unregistered default form of business for one individual. The proprietor and business are the **same legal person**; there is **no incorporation or entity-registration**. "Commencement" = sequencing the registrations the business actually needs.

## Legal basis
No entity statute. Obligations arise from tax, GST, labour, state and sector laws (see linked procedures). Liability of the proprietor is unlimited (general law; not researched).

## Applicability
Entity type: proprietorship. Also relevant to freelancers/professionals (profession, not business, still same identity).

## Registration decision map (each row is an *independent conditional*)
| Registration | Condition | Detail lives in |
|---|---|---|
| PAN | Proprietor's own PAN is used (no separate PAN) | `../income_tax/pan_tan_aadhaar_identification.md` |
| Bank current account | Practically needed; banks ask for two government documents (e.g., Udyam + GST/Shop licence) — secondary claim | — |
| GST | If aggregate turnover exceeds threshold (₹40 lakh goods / ₹20 lakh services quoted; special-category states/inter-state/e-commerce/RCM differ) | `../gst/` procedures; conflict log for special-category thresholds |
| Udyam | Voluntary but needed for MSME benefits and s.43B(h) protection | `udyam_registration.md` |
| Shops & Establishments | State law; premises/employees | state-compliance (unresearched) |
| Trade licence | Municipal; business-type dependent | PROC-TL-001 (not started) |
| FSSAI | Food business | `../industry_specific/fssai_registration_licence.md` |
| IEC | Import/export of goods | `../import_export/iec_application.md` |
| EPF/ESIC/PT | Employee thresholds/state | labour/payroll procedures |
| TAN | If TDS/TCS deducted | `../income_tax/pan_tan_aadhaar_identification.md` |

## Income tax profile
Files ITR-3 (business) or ITR-4 (presumptive, s.44AD/44ADA — `../income_tax/presumptive_taxation.md`); tax audit if s.44AB thresholds crossed (`../income_tax/tax_audit.md`); books per s.44AA (`../income_tax/books_of_account.md`); advance tax (`../income_tax/advance_tax.md`). Individual slab rates apply (not researched here).

## Records
Books of account; separate business bank account recommended (not legally mandated for proprietors — unverified).

## Professional boundary
Choice of structure (proprietorship vs LLP/company) and tax planning; registrations are user-executable.

## RULE-EXTRACTION CANDIDATES
- IF entity=proprietorship → no entity-registration obligation; PAN=proprietor PAN.
- Per-registration triggers listed above become independent rules that must be evaluated from the business profile (turnover, state, employees, activity, import/export, food).
- IF turnover crosses GST threshold → GST registration procedure applies (defer to GST rules).
- IF food business → FSSAI; IF importing/exporting goods → IEC.
- Mutually exclusive: proprietorship vs any registered entity for the same business.

## Open questions (REQUIRES VERIFICATION)
Primary-source basis for "no separate registration"; bank-account requirement; state Shops Act coverage; unlimited-liability statement (general law).
