# Sources — Income Tax: PAN, TAN, Aadhaar & Core Taxpayer Identification Compliance

Research date: 2026-09-16. Procedure ID: `PROC-PAN-001` (converts the existing NOT STARTED "PAN Application (Form 49A)" placeholder; **CONSOLIDATES `PROC-TAN-001`** "TAN Application (Form 49B)" into this single procedure, since PAN/TAN/Aadhaar-linkage compliance forms one unified taxpayer-identification framework the task's own title bundles together — per this project's established consolidation practice, e.g. `PROC-ITAX-005`/HUF into `PROC-ITAX-001`).

Governing-law context (AY 2026-27 = 1961 Act) cross-referenced in full from `../itr_1_2_3_4/SOURCES.md`. This is genuinely foundational, previously-uncovered infrastructure — nearly every other procedure in this project's income-tax/TDS-TCS domains assumes PAN/TAN already exist.

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | Income Tax Department — Form No. 49A (PAN application) | Income Tax Department | https://www.incometaxindia.gov.in/documents/d/guest/form-no-49a | Official form page (identified via search; direct WebFetch returned HTTP 403, consistent with this project's established incometaxindia.gov.in access limitation). Form 49A = application for allotment of PAN for Indian citizens/entities incorporated in India, under **Section 139A**. |
| 2 | Income-tax Act, 1961 — Section 139A (PAN, CURRENT for AY 2026-27) | Central Govt (mirrored) | Multiple secondary aggregations | Governs PAN allotment and mandatory quoting requirements (ITRs, tax payments, specified high-value transactions — vehicle purchase, bank account opening, large deposits, credit card applications, demat account opening). |
| 3 | Income-tax Act, 1961 — Section 139AA (PAN-Aadhaar linking, CURRENT for AY 2026-27) | Central Govt (mirrored) | Multiple secondary aggregations | Mandates every PAN holder eligible for Aadhaar to quote/link their Aadhaar number. Failure results in the PAN becoming **inoperative**. |
| 4 | Income-tax Act, 1961 — Section 203A (TAN, CURRENT for AY 2026-27) | Central Govt (mirrored) | Multiple secondary aggregations | Requires every person who deducts/collects tax at source to obtain a TAN and quote it on all TDS/TCS returns, challans, and certificates. |
| 5 | Income-tax Act, 1961 — Section 272BB (TAN-related penalty, CURRENT for AY 2026-27) | Central Govt (mirrored) | Multiple secondary aggregations | Failure to obtain TAN, or quoting an incorrect TAN, attracts a **₹10,000 penalty** (Section 272BB(1) for non-obtainment, 272BB(1A) for incorrect quoting). |
| 6 | Income-tax Act, 1961 — Section 234H (PAN-Aadhaar late-linking fee, CURRENT) | Central Govt (mirrored) | Multiple secondary aggregations (IncorpX, Digital Panth, India Post) | Statutory **₹1,000 fee** for late PAN-Aadhaar linking, payable before an inoperative PAN can be reactivated. |
| 7 | Income-tax Act, 2025 — Section 262 (successor to Sections 139A/139AA) | Central Govt (mirrored) | Search-aggregated (general "similar to Section 139A/139AA" framing, not a dedicated bare-act-mirror citation) | **Single-sourced, general-framing new-Act mapping** — old Sections 139A/139AA → new **Section 262**, described only as "similar to" rather than confirmed via a dedicated citation. `REQUIRES VERIFICATION`. |
| 8 | Income-tax Act, 2025 — Section 397 (successor to Sections 203A/206AA, TAN + no-PAN higher-deduction rule) | Central Govt (mirrored) | AUBSP — Income Tax Act 2025: Section 397 for Tax Year 2026-27 | **Better-corroborated new-Act mapping**: old Section 203A (TAN obligation) → new **Section 397(1)**; old Section 206AA (higher TDS/TCS rate for no-PAN) → new **Section 397(2)**. Cross-referenced conceptually to this project's existing TDS-domain research on Section 397(2)-adjacent no-PAN rate rules (not independently re-verified here). New PAN/TAN-related forms (numbered 93, 94, 95, 96, 134, 135 per one source) apply only to fresh applications filed on/after 1 April 2026. |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 9 | TaxGuru — PAN and Aadhaar Compliance Under Income-tax Act, 1961 | https://taxguru.in/income-tax/pan-aadhaar-compliance-income-tax-act-1961.html | General framework cross-check. |
| 10 | Paisabazaar — Form 49A - Download New PAN Card Application Form | https://www.paisabazaar.com/pan-card/pan-card-form-49a/ | Cross-check. |
| 11 | CA Rajput — Form 49A: Indian nationals/entities formed into India | https://carajput.com/blog/form-49a/ | Cross-check. |
| 12 | Casela Advisors — Permanent Account Number (PAN) | https://caselaadvisors.com/permanent-account-number-pan/ | Cross-check, NRI-specific PAN considerations noted but not independently deep-researched. |
| 13 | Vakilsearch — TAN Application in India (2026): Form 49B Online Process, NSDL/Protean Filing, Documents and Section 272BB Penalty | https://vakilsearch.com/article/tan-application-form-49b-india-2026-online-process/ | TAN application process and penalty cross-check. |
| 14 | TaxGuru — Tax Deduction/Collection Account Number (TAN) | https://taxguru.in/income-tax/information-about-tan-in-q-a-format.html | Cross-check. |
| 15 | Protean (formerly NSDL) — PAN-Aadhaar Linking: Final Deadline and Key Steps | https://www.proteantech.in/articles/pan-aadhaar-link-deadline/ | **Official-registrar-adjacent source** (Protean/NSDL is the government-authorized PAN-issuing agency) confirming the general PAN-Aadhaar linking deadline structure. |
| 16 | ClearTax — PAN and Aadhaar Link – How to Link (2026) | https://cleartax.in/s/how-to-link-aadhaar-to-pan | Cross-check. |
| 17 | The India Post — PAN-Aadhaar Link 2026: Fee, Deadline, Status & Inoperative PAN Explained | https://indiapost.org/pan-aadhaar-link | **Central current-law finding**: confirms the general PAN-Aadhaar linking deadline **has already passed** — a special category (PAN allotted via Aadhaar enrolment ID before 1 October 2024) had until 31 December 2025 to link without consequence. **As of the research date (2026-09-16), non-compliant PANs have been inoperative since 1 January 2026.** |
| 18 | Digital Panth — PAN-Aadhaar News July 2026: Linking Deadline Passed, New Rules & Compliance Requirements | https://www.digitalpanth.com/pan-aadhar-news/ | Corroborates source #17 — deadline passed, inoperative status confirmed current as of mid-2026, no further extension or amnesty announced as of that source's publication. |
| 19 | Gulf News — Indian expats: PAN now 'inoperative'? You can still use it, but after paying a penalty | https://gulfnews.com/amp/story/your-money%2Ftaxation%2Findian-expats-pan-now-inoperative-you-can-still-use-it-but-after-paying-a-penalty-1.1688481271759 | NRI/expat-specific cross-check on inoperative-PAN consequences and reactivation. |
| 20 | Multiple aggregations — inoperative-PAN consequences | (per search aggregation) | Confirms: an inoperative PAN **blocks ITR filing**, **freezes/restricts bank-account operations**, and **triggers higher TDS/TCS deduction rates** (cross-referenced to Section 397(2)/old 206AA's no-PAN higher-rate mechanism, since an inoperative PAN is treated similarly to no PAN for withholding purposes) — **reactivation takes up to 30 working days** after linking and paying the ₹1,000 fee. |

## ⚠️ Expansion 2026-09-16 — PAN/TAN Correction & Change-Request Mechanics

Closes a genuine gap this file's own prior pass did not address — the correction/change workflow for an EXISTING PAN/TAN, as distinct from a fresh application.

| # | Source | URL | Notes |
|---|---|---|---|
| 21 | Income Tax Department — Request For New PAN Card Or/And Changes or Correction in PAN Data (official form/process page) | https://www.incometaxindia.gov.in/w/how-to-apply-for-pan-correction- | Official reference (identified via search; direct WebFetch returned HTTP 403, consistent with this project's established access limitation for this domain). Confirms any change to PAN-database details must be intimated via the "Request For New PAN Card Or/And Changes or Correction in PAN Data" form, processed through Protean (formerly NSDL) or UTIITSL. |
| 22 | Protean (NSDL) — Correct PAN Card Details Online | https://tinpan.proteantech.in/services/pan/correction.html | Confirms the online correction workflow: select "Changes or Correction in existing PAN Data," enter current PAN and email, tick the box beside each field to be changed, upload proof, pay the fee. Physical proof documents (where not e-uploaded) must reach Protean's Pune processing unit within **15 days** of the online application. |
| 23 | National Government Services Portal — Online Application for Changes or Correction in TAN Data | https://services.india.gov.in/service/detail/online-application-for-changes-or-correction-in-tan-data-1 | Confirms the parallel TAN correction workflow via the Protean (NSDL) portal — select fields to update, submit with required documents (TAN allotment proof, PAN, address/identity proof), receive an acknowledgement number to track the request. |
| 24 | Quicko — Application for Correction/Change in TAN on TIN NSDL | https://learn.quicko.com/application-for-correction-change-in-tan-tin-nsdl | Cross-check. |
| 25 | Startup Manager — TAN Correction Online - Step-by-Step Guide (2026) | https://startupmanager.in/tan-application-correction/ | Confirms processing time: **10-15 working days** after submission and document verification, consistent with the 15-day physical-document-submission window applicable to PAN correction. |
| 26 | The India Post — PAN Card Correction Online (2026): Update Name, DOB, Photo & Address | https://indiapost.org/pan-card-correction | Cross-check on the categories of correctable fields (name, date of birth, photo, address, father's/spouse's name). |

## Search queries run

1. "PAN application Form 49A allotment structure mandatory quoting Section 139A Aadhaar PAN linking current 2026" (2026-09-16)
2. "TAN application Form 49B Section 203A mandatory quoting TDS TCS returns penalty Section 272BB" (2026-09-16)
3. "PAN Aadhaar linking deadline penalty fee 1000 inoperative PAN consequences current 2026" (2026-09-16)
4. "Income Tax Act 2025 new section number PAN Section 139A Section 262 successor TAN Section 265" (2026-09-16)
5. "PAN correction Form request change income tax department online process NSDL Protean address name update" (2026-09-16)
6. "TAN correction change request online process documents required" (2026-09-16)

## Known limitations

- **Section 262's status as the new-Act successor to Sections 139A/139AA is single-sourced and only generally framed** ("similar to") rather than confirmed via a dedicated bare-act-mirror citation — treated as `REQUIRES VERIFICATION`, more uncertain than the Section 397 mapping for TAN.
- **Section 397's mapping for TAN (old 203A) is better corroborated** (a dedicated AUBSP article specifically on "Section 397") but still rests on a single source type (secondary commentary), not a directly-fetched bare-Act text — incometaxindia.gov.in returned HTTP 403 on direct fetch attempts, consistent with this project's established access limitation.
- **⚠️ Whether the PAN-Aadhaar linking deadline has genuinely, universally passed with NO further extension is treated as current-vs-historical law requiring explicit flagging** — sources converge that as of the 2026-09-16 research date no further extension/amnesty has been announced, but CBDT could issue a new circular at any time; this should be periodically re-verified, not treated as permanently settled.
- **The exact current PAN/TAN application fee amounts were not independently, freshly researched** in this pass — flagged as an open item.
- **NRI-specific PAN application nuances** (Form 49AA for foreign citizens/entities, distinct from Form 49A) were identified in passing (source #12) but not independently, deeply researched — flagged as an open question.
- **The exact correction/change fee amounts were not independently, freshly researched** in this pass.
- **Whether a correction application resets or otherwise affects the underlying PAN-Aadhaar-linkage operative status was not independently confirmed** — flagged as an open question given this file's own central finding on inoperative-PAN risk.
- **The complete correctable-field list for TAN (beyond the general "address/details" framing) was not exhaustively catalogued.**
- **The exact new PAN/TAN-related form numbers (93/94/95/96/134/135) cited by one source for post-1-April-2026 fresh applications were not independently cross-verified** against a second source.
