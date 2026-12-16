# Raw Source Index — GST Registration

Research conducted 2026-08-21. Per `CLAUDE.md` §9, source URLs and structured metadata are stored rather than downloaded files (no document was large/sensitive enough to warrant a local copy). Two direct primary-fetch attempts were made; one succeeded, one failed on unreadable binary content — both noted below. Tier scheme (T1–T5) as defined in `ENTITY_TYPES.md`/`REGISTRATION_UNIVERSE.md`.

## Primary / official sources (Tier 1–2)

| # | Source title | Authority | Type | URL | Date accessed | Tier | Access method | Supports |
|---|---|---|---|---|---|---|---|---|
| 1 | GST Registration Rules Overview | CBIC (cbic-gst.gov.in) | Official CBIC page | https://cbic-gst.gov.in/gst-registration-rules.html | 2026-08-21 | T2 | **Directly fetched (WebFetch) — content retrieved** | Registration process (3-stage: declaration/submission/verification), GSTIN structure, base 3-working-day approval timeline, REG-02 acknowledgement |
| 2 | (GOODS AND SERVICES TAX) GST Registration under GST Law — official flyer | GST Council | Official flyer (PDF) | https://gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/Registration_under_GST_Law_new.pdf | 2026-08-21 | T1/T2 | **Fetch attempted — FAILED** (PDF returned as unreadable binary/structural data, not extractable text) | Not usable as a direct-text source in this pass; existence/URL confirmed only |
| 3 | Amendment of Non-Core Fields (official user manual) | GST Portal (GSTN) | Official portal user guide | https://tutorial.gst.gov.in/userguide/registration/Non-Core_Fields.htm | 2026-08-21 | T2 | Referenced via search result description, not independently re-fetched in full | Non-core field amendment (auto-approved) mechanics |
| 4 | Suo Moto Cancellation (official user manual) | GST Portal (GSTN) | Official portal user guide | https://tutorial.gst.gov.in/userguide/registration/Suo_Moto_Cancellation.htm | 2026-08-21 | T2 | Referenced via search result description, not independently re-fetched in full | Suo moto cancellation process |
| 5 | Rule 21A (Suspension of registration) | CBIC (taxinformation.cbic.gov.in) | Primary rule text repository | https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter3/rule21a_v1.00.html | 2026-08-21 | T1 | Not directly fetched (same domain that failed to load on TLS grounds during GSTR-3B research); referenced via search result description only | Suspension mechanics during pending cancellation |
| 6 | Section 122 (Penalty for certain offences) | CBIC (taxinformation.cbic.gov.in) | Primary Act text repository | https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter19/section122_v1.00.html | 2026-08-21 | T1 | Not directly fetched (same domain access issue); referenced via search result description only | Non-registration penalty provision |
| 7 | Rule 11 (Separate registration for multiple places of business within a State) | CBIC (taxinformation.cbic.gov.in) | Primary rule text repository | https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter3/rule11_v1.00.html | 2026-08-21 | T1 | Not directly fetched; referenced via search result description only | Multiple-registration-within-a-state mechanics |
| 8 | Casual taxable person in GST (official flyer, Hindi) | CBIC | Official flyer (PDF) | https://cbic-gst.gov.in/hindi/pdf/e-version-gst-fliers/OnlineCasualtaxpayers.pdf | 2026-08-21 | T1/T2 | Not fetched (Hindi-language flyer; existence noted, content relied upon via English-language secondary sources instead) | Casual taxable person framework (corroborating only) |
| 9 | Notification No. 10/2019–Central Tax | GST Council / CBIC | Official notification (via GST Council portal node) | https://gstcouncil.gov.in/node/4096 | 2026-08-21 | T1/T2 | Referenced via search result description, not independently re-fetched in full | ₹40 lakh goods-registration threshold and state opt-in/opt-out mechanism — **see logged conflict on special-category-state list** |
| 10 | Implementation of decisions taken by GST Council for MSME Sector — press release | Press Information Bureau (PIB), Government of India | Official press release | https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1567975&reg=48&lang=2 | 2026-08-21 | T2 | Referenced via search result description | Corroborates Notification 10/2019 rollout and state elections |

## Secondary sources (Tier 3–5)

| # | Source title | Organization | URL | Tier | Supports |
|---|---|---|---|---|---|
| 11 | GST Registration Rules and Applicability: Latest Guide for 2025 | CashFlo | https://www.cashflo.io/magazine/gst-registration-rules-and-applicability-latest-guide-for-2025 | T4 | General threshold framework, mandatory categories, 30-day registration timeline |
| 12 | Section 22 — Person who is liable for registration under GST | GST Gyaan | https://gstgyaan.com/section-22-person-who-is-liable-for-registration-under-gst | T4 | Section 22 text/interpretation, special-category-state definition (Art. 279A(4)(g)) |
| 13 | GST Registration Threshold Limit FY 2025-26 | BatchWise | https://batchwise.ai/gst/gst-registration-thresholds/ | T4 | Corroborates ₹40L/₹20L framework |
| 14 | Compulsory Registration Under GST: Section 24 and Full List | Bajaj Finserv | https://www.bajajfinserv.in/compulsory-registration-under-gst | T4 | Section 24 category list |
| 15 | Mandatory GST Registration under Section 24 of CGST Act | Tax2win | https://tax2win.in/guide/compulsory-registration-gst-act-section-24 | T4 | Corroborates #14 |
| 16 | Person Not Liable for Registration Under GST — Section 23 | GetSwipe | https://getswipe.in/blog/article/section-23-of-cgst-act | T4 | Section 23 text/interpretation |
| 17 | Section 23 of CGST Act — Persons not liable for registration | GST Gyaan | https://gstgyaan.com/section-23-of-the-cgst-act-persons-not-liable-for-registration | T4 | Corroborates #16; agriculturist exemption, exclusively-exempt-supply exemption |
| 18 | Benefits of Voluntary Registration under GST | TaxBuddy | https://www.taxbuddy.com/blog/voluntary-registration-under-gst | T4 | Section 25(3) voluntary registration mechanics and benefits |
| 19 | Voluntary Registration Under GST | TaxGuru | https://taxguru.in/goods-and-service-tax/voluntary-registration-gst.html | T4 | Corroborates #18 |
| 20 | List of Special Category States in GST | ClearTax | https://cleartax.in/s/special-category-states-in-gst | T4 | Special-category-state list — **conflicting with other sources, see logged conflict** |
| 21 | GST Registration Exemption up to 40 lacs w.e.f. 01-04-19 | TaxGuru | https://taxguru.in/goods-and-service-tax/gst-registration-exemption-40-lacs-w-e-f-01-04-19.html | T4 | Notification 10/2019 state-election detail — the most specific/best-anchored version found |
| 22 | Notification No 10/2019 Central Tax: Rs 40 Lakh GST Registration | TaxHeal | https://www.taxheal.com/notification-no-10-2019-central-tax-new-gst-registration-limit-from-01-04-2019.html | T4 | Corroborates #21 |
| 23 | GST Composition Scheme: Turnover Limit, Eligibility & Rates | Razorpay | https://razorpay.com/learn/gst-composition-scheme-benefits/ | T4 | Composition scheme ₹75L special-category threshold — used to disentangle from the registration threshold |
| 24 | GST Registration Process — Step by Step Guide | Masters India | https://www.mastersindia.co/blog/gst-registration-process-india/ | T4 | REG-01 Part A/B process detail |
| 25 | GST REG-01: Application for GST Registration Explained | Tax2win | https://tax2win.in/guide/gst-reg-01-application | T4 | Corroborates #24; 10-tab form structure |
| 26 | GST Biometric Authentication in 2025: Process, Requirements & State-wise Rules | The GST Co | https://thegstco.com/blogs/gst/gst-biometric-authentication-in-2025-process-requirements-state-wise-rules | T4/T5 | Aadhaar/biometric authentication rollout, state-by-state phasing |
| 27 | GST Registration Aadhaar Biometric Verification — Rules | IndiaFilings | https://www.indiafilings.com/learn/new-gst-registration-rules-aadhaar-biometric-verification-now-mandatory | T4 | Corroborates #26 |
| 28 | Time limit increased for grant of GST registration from 3 to 7 working days | TaxGuru | https://taxguru.in/goods-and-service-tax/time-limit-increased-grant-gst-registration-3-7-working-days.html | T4 | Explains the 3-day (base Rule 9) → 7-day (amended standard) evolution — reconciles with source #1 |
| 29 | New GST Registration Guidelines 2025 | MyGSTRefund | https://www.mygstrefund.com/news/gst-registration-guidelines-2025 | T4 | Corroborates risk-based 3/7/30-day tiering |
| 30 | GST REG-06: GST Registration Certificate Format & Validity | Tax2win | https://tax2win.in/guide/gst-reg-06-certificate | T4 | Certificate contents, GSTIN structure |
| 31 | Issue of registration certificate | Maharashtra GST Department | https://mahagst.gov.in/en/issue-registration-certificate | T3/T4 (state tax department page) | Corroborates certificate issuance process |
| 32 | How to Amend Core and Non-Core Fields of GST Registration (2026) | TAXAJ | https://www.taxaj.com/learn/amend-gst-registration-core-non-core-fields/ | T4 | Core/non-core field classification, REG-14/REG-15 process |
| 33 | Cancellation of GST Registration in India: Grounds, Procedure, and Legal Remedies | Dr. Abhishek Gandhi (advocate) | https://advocategandhi.com/cancellation-of-gst-registration-in-india-grounds-procedure-and-legal-remedies-explained/ | T3/T4 (legal-practitioner authored) | Voluntary cancellation grounds, REG-16/18/19 process |
| 34 | GST Registration Cancellation Procedure and Eligibility | IndiaFilings | https://www.indiafilings.com/learn/gst-registration-cancellation | T4 | Corroborates #33 |
| 35 | GST Registration – Suspension \| Cancellation \| Revocation Process Explained | Taxmann | https://www.taxmann.com/post/blog/gst-registration-suspension-cancellation-revocation-process-explained/ | T3/T4 (recognized tax publisher) | Suo moto cancellation, suspension, REG-17/18/19/20 sequence |
| 36 | Suo Moto Cancellation of GST Registration | ClearTax | https://cleartax.in/s/gst-registration-suo-moto-cancellation | T4 | Corroborates #35 |
| 37 | Revocation of cancellation of GST registration | ClearTax | https://cleartax.in/s/revocation-cancellation-gst-registration | T4 | REG-21/22, revocation time limits — **note internal 30-vs-90-day discrepancy flagged in extraction** |
| 38 | Revocation of Cancellation of GST Registration: Step-by-Step Guide (2026) | Tax Garden | https://taxgarden.in/blog/revocation-cancellation-gst-registration | T4 | Corroborates #37, extension provisions |
| 39 | Casual Taxable Person/Non-Resident Taxable Person | Mondaq | https://www.mondaq.com/india/tax-authorities/880364/casual-taxable-personnon-resident-taxable-person | T4/T5 | CTP/NRTP registration, advance tax deposit, REG-09, REG-11 extension |
| 40 | GST Registration Deposit for Casual and Non-Resident Taxpayers | IndiaFilings | https://www.indiafilings.com/learn/deposit-gst-registration | T4 | Corroborates #39; 90-day validity, refund-after-return-filing mechanics |
| 41 | Penalty for Not Registering or Late Registering Under GST | Masters India | https://www.mastersindia.co/blog/penalty-for-not-registering-or-late-registering-under-gst/ | T4 | Section 122 penalty figures, Section 129 goods-detention consequence |
| 42 | Section 122 of the CGST Act: Penalties for Non-Compliance | TaxBuddy | https://www.taxbuddy.com/blog/penalties-under-section-122-of-cgst-act | T4 | Corroborates #41 |
| 43 | Multiple GST Registrations in Same State/Union Territory | TaxGuru | https://taxguru.in/goods-and-service-tax/multiple-registrations-state-union-territory-now-reality.html | T4 | Section 25(2) evolution — "business vertical" → "multiple places of business" |
| 44 | Separate registration for multiple places of business within a State or UT | Maharashtra GST Department | https://mahagst.gov.in/en/separate-registration-multiple-places-business-within-state-or-union-territory | T3/T4 (state tax department page) | Corroborates #43 |
| 45 | GST for E-Commerce Operators: TCS, 9(5) & Compliance Guide | Masters India | https://www.mastersindia.co/blog/gst-implications-ecommerce-operator-guide/ | T4 | E-commerce operator/seller registration nuances, Section 9(5), TCS |
| 46 | GST Registration for Ecommerce Collecting TCS under GST | ClearTax | https://cleartax.in/s/gst-registration-for-ecommerce | T4 | Corroborates #45; goods/services-supplier-via-ECO threshold carve-out |

## Search queries run

1. GST registration official CBIC GST portal who is liable to register threshold
2. CGST Act Section 22 persons liable for registration threshold special category states current list
3. CGST Act Section 24 compulsory registration irrespective of threshold current list
4. CGST Act Section 23 persons not liable for registration exemption
5. GST voluntary registration Section 25(3) benefits process
6. GST special category states 2026 current list North Eastern states
7. GST composition scheme threshold special category states 75 lakh vs registration threshold 20 lakh difference
8. Notification 10/2019 Central Tax GST registration threshold 40 lakh states opted
9. GST registration process Form REG-01 documents required application steps
10. GST registration Aadhaar authentication biometric verification mandatory 2025 2026
11. GST registration deemed approval time limit 3 7 30 days REG-03 REG-04
12. GST registration certificate REG-06 GSTIN structure effective date of registration
13. GST registration amendment REG-14 core field non-core field process
14. GST registration cancellation REG-16 REG-19 voluntary cancellation process grounds
15. GST registration suo moto cancellation Section 29 REG-17 show cause suspension Rule 21A
16. GST revocation of cancellation REG-21 time limit process
17. GST casual taxable person non-resident taxable person registration REG-01 advance tax deposit validity 90 days
18. GST penalty for not registering Section 122 Section 25(9) failure to register consequences
19. GST multiple registrations single state business verticals Section 25(2) separate registration
20. GST registration e-commerce operator seller Section 24(ix) TCS Section 52 mandatory

Plus 2 WebFetch attempts (cbic-gst.gov.in/gst-registration-rules.html — succeeded; gstcouncil.gov.in official flyer PDF — failed, unreadable binary).

## Known limitations of this raw-source layer

1. Most Section-text and Rule-text claims (Sections 22/23/24/25/29/122, Rules 11/21A) are sourced via T4 secondary quotation, not this research's own direct reading of the primary CBIC repository — the same `taxinformation.cbic.gov.in` domain that failed on a TLS certificate error during the GSTR-3B research was not re-attempted here (same underlying access issue expected) and instead cited via search-result descriptions of that domain's content, which is one step further removed from primary than a direct fetch would be.
2. The official GST Council flyer PDF could not be parsed (binary/unreadable), removing what would have been the single best available primary-adjacent narrative source.
3. The special-category-states list carries a formally logged, unresolved conflict — see `../../../05_conflicts_and_review/conflicts/gst_special_category_states_threshold.md`.
