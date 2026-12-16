# Sources — MCA Company Incorporation & Post-Incorporation Compliance (SPICe+)

Research date: 2026-09-13. Procedure ID: `PROC-MCA-018` (new — no existing placeholder matched this topic; a keyword scan confirmed no prior incorporation/SPICe+ coverage anywhere in this project, which to this point has documented only post-incorporation, ongoing-compliance procedures).

## ⚠️ MCA V2 Portal Permanently Discontinued 18 June 2025

Cross-cutting fact for the `mca` domain — SPICe+ is filed exclusively on MCA V3.

## ⚠️ The First "Origin" Procedure in This Domain

Every other `mca`-domain procedure researched in this project assumes a company **already exists**. This is the first to document the event that creates it, and — because SPICe+ is a single integrated form bundling ten government services — it is also the natural index into several other procedures already researched here (registered office, directors/DIN, share capital) and into domains outside `mca` entirely (PAN/TAN in `income_tax`, GST in `gst`).

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | SPICe+ as the single integrated incorporation form (CURRENT) | MCA (via secondary aggregation) | https://legalsuvidha.com/blog/spicespice-plus-mca-form-for-company-registration | Every new company is incorporated via **SPICe+** on MCA V3, delivering **ten services** in one application: name reservation, incorporation, DIN, PAN, TAN, GSTIN, EPFO, ESIC, Professional Tax (state-dependent), and bank account opening. |
| 2 | SPICe+ Part A / Part B structure (CURRENT) | MCA (via secondary aggregation) | https://khannaandassociates.com/blog/spice-part-a-vs-part-b-exact-difference-sequence-for-faster-company-approval-in-india-2026/ | **Part A**: name reservation — the reserved name is valid for **20 days**, within which **Part B** (the actual incorporation application) must be filed. |
| 3 | Linked forms (CURRENT) | MCA (via secondary aggregation) | https://learn.cspratik.com/docs/mca-forms/companies-forms/incorporation-services/agile-pro-s-gst-epfo-esic-bank-account/ | Filed alongside SPICe+ Part B: **AGILE-PRO-S** (GST, EPFO, ESIC, Professional Tax, and bank-account-opening applications), **e-MOA**, **e-AOA**, and **INC-9** (declaration by first subscribers/directors). AGILE-PRO-S is mandatory with every SPICe+ Part B filing. |
| 4 | PAN/TAN issuance mechanism (CURRENT) | Central Govt (via secondary aggregation) | https://legalsuvidha.com/blog/spicespice-plus-mca-form-for-company-registration | **PAN and TAN are printed directly on the Certificate of Incorporation (COI) itself** — no separate PAN/TAN certificates are issued, a materially different mechanism from every other entity type researched in this project's income-tax domain, where PAN/TAN are obtained via separate applications. |
| 5 | Post-COI service timelines (CURRENT) | MCA/respective regulators (via secondary aggregation) | https://legalsuvidha.com/blog/spicespice-plus-mca-form-for-company-registration | **COI issuance**: typically 7–10 working days when documents are in order. **GSTIN** (if opted via AGILE-PRO-S): typically 7–10 working days after COI. **EPFO/ESIC registration numbers**: typically 1–3 working days after COI. **Bank account**: the empanelled bank receives a digital notification and separately contacts the company for video KYC — not instantaneous. |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 6 | Patron Accounting — SPICe+ Form: Company Incorporation Guide for India | https://www.patronaccounting.com/blog/form-spice-complete-guide-to-company-incorporation-in-india | Cross-check. |
| 7 | IncorpX — SPICe+ Form: Company Incorporation Guide 2026 | https://www.incorpx.io/blog/spice-plus-form-company-incorporation-guide-2026 | Cross-check. |
| 8 | MAS LLP — How to Register a Company in India: SPICe+ Form Guide (2026) | https://masllp.com/how-to-register-a-company-in-india-using-spice-form/ | Cross-check. |
| 9 | Khanna & Associates — SPICe+ Form Filing Complete Guide 2026 – Documents, Fees & Common Rejection Reasons | https://khannaandassociates.com/blog/spice-form-filing-in-2026/ | Rejection-reasons cross-check (not exhaustively catalogued in this pass). |
| 10 | LegalDev — SPICe+ Form Explained Step-by-Step (2026 Guide) | https://legaldev.in/blog/spice-plus-form | Cross-check. |
| 11 | Leagully — SPICe+ Company Registration: Step-by-Step Process, Fees & Documents (2025) | https://leagully.com/blog/spice-plus-company-registration-process | Cross-check. |

## Search queries run

1. "SPICe+ Part A Part B incorporation 2026 MCA V3 linked forms AGILE-PRO-S PAN TAN EPFO ESIC GST post incorporation compliance checklist"

## Known limitations

- Direct WebFetch of official MCA bare-act/form-instruction-kit text was not attempted in this pass; findings rest on convergent secondary-source corroboration.
- **The exact SPICe+ fee structure** (name-reservation fee, incorporation fee by authorized-capital slab, stamp duty variation by state) was **not exhaustively catalogued** in this pass — fees are known to vary by state (stamp duty) and by authorized capital, but a full slab table was not built.
- **The complete post-incorporation compliance calendar** (first board meeting within 30 days, appointment of first auditor within 30 days per `../auditor_appointment_resignation_adt.md`, opening a bank account, issuing share certificates within 2 months per Section 56, maintaining statutory registers per `../statutory_registers_records.md`) was assembled here only by **cross-referencing already-researched sibling procedures**, not by independently researching each item fresh in this pass — this file's own value-add is the incorporation event itself and the SPICe+ mechanics, not a from-scratch recomputation of obligations already documented elsewhere.
- **OPC-specific and Section-8-specific incorporation nuances** within SPICe+ (a Section 8 licence is generated as part of the same form, per `../section8_company_registration_conversion.md`) were cross-referenced, not independently re-derived here.
- **Common rejection reasons** for SPICe+ applications (name similarity, object-clause ambiguity, subscriber-document mismatches) were identified by one source but not exhaustively catalogued.
- **Foreign-subscriber/foreign-director incorporation nuances** (apostille/notarization requirements for overseas documents) were not researched in this pass.
- **The exact current INC-9 declaration content and Rule reference** was not independently, deeply researched beyond its identification as a linked form.

## Added 2026-09-20 (research batch: corporate compliance)
| Source | Authority / tier | URL | Provision | Established | Status |
|---|---|---|---|---|---|
| Section 56 - transfer and transmission (certificates within 2 months of incorporation/allotment) | Companies Act Integrated Ready Reckoner reproduction, Tier 3 | https://ca2013.com/transfer-and-transmission-of-securities/ | s.56(4) | Certificate delivery periods | OPENED |
| Section 96 - AGM | Companies Act Integrated Ready Reckoner reproduction, Tier 3 | https://ca2013.com/annual-general-meeting/ | s.96 | First AGM 9 months from close of first FY | OPENED |
| Strike off of company s.248 | TaxGuru, Tier 5 | https://taxguru.in/company-law/strike-company-section-248-companies-act-2013.html | s.248(1) | Non-commencement ground | OPENED |
| INC-20A penalty search extracts (TaxGuru, EZTax, others) | Secondary Tier 5 | https://taxguru.in/company-law/penalty-imposed-starting-business-filing-inc-20a.html | s.10A | 180 days; penalty amounts | Snippet only |
