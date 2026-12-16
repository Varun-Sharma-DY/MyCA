# Sources — DSC / MCA e-Filing Prerequisites

Research date: 2026-09-20. Procedure ID: `PROC-MCA-027` (**NEW** — repository inspected: DSC is mentioned only in passing in GST procedures, `strike_off_stk2.md` and `director_kmp_changes.md`; no MCA DSC/e-filing prerequisite procedure existed and no NOT STARTED row covered it). Scope: DSC requirements, MCA V3 user registration and DSC association; distinguishes **DSC (signature authentication)** from **DIN (director identity)**.

| # | Title | Authority | URL | Date | Provision | What it establishes | Current vs historical | Opened? |
|---|---|---|---|---|---|---|---|---|
| 1 | Register DSC on MCA V3 Portal — step-by-step | IndiaFilings (Tier 5) | https://www.indiafilings.com/learn/register-dsc-on-mca-v3-portal | Undated | MCA V3 process | Who registers (directors filing DIR-3/DIR-6, managers/secretaries/CEOs with PAN/DIN, practising CA/CS/CMA, foreign directors with DSC from an Indian Certifying Authority); only persons who sign e-forms need registration; needs valid DIN or PAN matching DIR-3/DIR-6 records; "Class 2" DSC; "Associate DSC" under MCA Services; role selection; DSC usually valid one or two years and must be re-registered on renewal | CURRENT (secondary) | **Opened** |
| 2 | MCA DSC FAQ / DSC requirements pages | MCA (Tier 2) | https://www.mca.gov.in/content/mca/global/en/help-faq/faqs/dsc-services/dsc-requirements.html ; …/digital-signature-certificate.html | Live | FAQ | Per search extract: Class-II or above signing certificate from a licensed Certifying Authority required for e-filing; DSC association maps a DSC to a user ID; eight CCA-licensed Certifying Authorities; issuance takes 3–7 days | CURRENT (snippet) | **NOT opened (HTTP 403)** |
| 3 | MCA V3 Consolidated FAQ (26 Apr 2022) | MCA (Tier 2) | https://www.mca.gov.in/Ministry/pdf/V3_Consolidated_FAQ_Dated_26042022.pdf | 2022 | FAQ | V3 process detail | Possibly dated | **NOT opened (HTTP 403)** |
| 4 | DSC registration guides (RegisterKaro, OnlineLegalIndia, Certificate.Digital, Anantam IAS) | Secondary (Tier 5) | e.g. https://www.registerkaro.in/post/how-to-register-dsc-on-mca-portal | 2025–26 | Process | Business User account needed (Registered User account cannot register DSC linked to DIN/DPIN); directors must have approved/active DIN; MCA DSC Registration Utility; some describe "Class 3" | CURRENT (snippets) | Snippet only (Certificate.Digital page fetched was a 404) |
| 5 | Rule 12, Companies (Appointment and Qualification of Directors) Rules 2014 (CAIRR) | MCA (Tier 3) | https://ca2013.com/rule-12-companies-appointment-and-qualification-of-directors-rules2014/ | Undated (refers to 30 June triennial KYC) | Rule 12 | DIR-6/DIR-7 (change in DIN particulars) need digital signature of a practising CA/CS/CMA; DIR-3 KYC due 30 June every third FY | CURRENT | **Opened** |
| 6 | `02_extracted_knowledge/mca/strike_off_stk2.md`; `PROC-MCA-004` DIR-3 KYC | Project | — | — | — | STK-2 needs one director with active DIN/DSC; MCA V2 discontinued 18 June 2025 | CURRENT | Internal |

## Search queries run
"MCA V3 portal DSC registration associate digital signature certificate class 3 director DIN required register DSC company master data authorised signatory"; "mca.gov.in DSC registration MCA V3 official FAQ …".

## Known limitations
- All official MCA DSC pages returned HTTP 403; requirements rest on one opened commentary and search extracts. DSC **class** is a discrepancy (Class 2 vs Class 3): `05_conflicts_and_review/conflicts/mca_dsc_class_requirement.md`.
- DSC fees, certifying-authority list, token/e-Sign options, renewal alerts and multi-signatory rules per form not researched.
- Statutory basis (Information Technology Act 2000 s.3; MCA e-filing rules) not opened.
