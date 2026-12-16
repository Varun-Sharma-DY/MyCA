# Registration Universe

Purpose: Catalog of every major registration/identifier an Indian business **may** need — independent of whether any particular business actually needs it. This is the applicability-matrix layer: `ENTITY_TYPES.md` establishes *who the business legally is*; this file establishes *what registrations that business might be pulled into*, and under what conditions. A specific business's actual obligations are the intersection of its entity type (`ENTITY_TYPES.md`) against the trigger conditions below.

Researched per the protocol in [`CLAUDE.md`](../../CLAUDE.md). As with `ENTITY_TYPES.md`, this is a master cross-cutting file, so source provenance is recorded inline per registration rather than duplicated into `01_raw_sources/`.

**Verification status (overall): SUPPORTED** — sourced mainly from T2 (official portals) and consistent T4 (professional/filing-service) summaries; primary Act/Rule text not line-by-line verified for most entries. Treat every threshold number below as **provisional pending professional review** — several of them changed materially in the last 12 months (see the critical notes below), which is itself evidence that these figures move and must be re-checked before being encoded into `04_rules/`.

---

## ⚠️ Critical time-sensitive notes

Three thresholds below **changed very recently** (all effective within the last ~18 months of the current date, 2026-08-21) — flagging prominently because stale versions of these numbers are still widely repeated online:

1. **FSSAI turnover thresholds were raised effective 1 April 2026**: Basic Registration ceiling moved from ₹12 lakh → **₹1.5 crore**; State Licence band moved to ₹1.5 crore–₹50 crore (was ₹12 lakh–₹20 crore); Central Licence now applies above ₹50 crore (was above ₹20 crore). [FSSAI order dated 13 March 2026 (T1)](https://www.fssai.gov.in/upload/advisories/2026/03/69b4054bb6cd6Order%20dated%2013thMarch2026_Revised%20Turnover%20threshold.pdf)
2. **MSME/Udyam classification limits were revised effective 1 April 2025** (investment thresholds ~2.5x, turnover thresholds ~2x their prior values). See §13 below for current figures.
3. **ESIC's employee threshold is not a single national number** — 10 employees is now the standard trigger for most factories/notified establishments, but some categories retain a 20-employee threshold under specific central-government notifications. State and category variation was not exhaustively catalogued in this pass — flagged as an open item.

Also carrying forward from `ENTITY_TYPES.md`: the **Income-tax Act, 2025** has replaced the **Income-tax Act, 1961**, effective 1 April 2026 — this affects PAN's and TAN's governing-Act citation below (PAN/TAN sections 139A/203A are old-Act numbers; new-Act renumbering not yet mapped in this knowledge base).

---

## Quick-reference matrix

| # | Registration | Primary trigger | Mandatory / Optional | Authority |
|---|---|---|---|---|
| 1 | PAN | Any entity/individual entering the tax system | Mandatory (universal) | Income Tax Department (CBDT) |
| 2 | TAN | Liability to deduct TDS or collect TCS | Mandatory once triggered | Income Tax Department (CBDT) |
| 3 | GST Registration | Turnover threshold, or one of the Sec. 24 compulsory categories | Mandatory once triggered; voluntary below threshold | CBIC / GST Council (state + central) |
| 4 | IEC | Any import or export of goods (with exemptions); services only if claiming FTP benefits | Mandatory once triggered | DGFT (Ministry of Commerce) |
| 5 | Professional Tax | State levies PT + employer/professional crosses state income slab | Mandatory in PT-levying states once triggered | State Professional Tax Department |
| 6 | EPFO | Establishment reaches 20 employees (or voluntary opt-in below) | Mandatory once triggered; voluntary below threshold | EPFO (Ministry of Labour & Employment) |
| 7 | ESIC | Factory/notified establishment reaches 10 (or 20 for some categories) employees, wages ≤ ₹21,000/month | Mandatory once triggered | ESIC (Ministry of Labour & Employment) |
| 8 | Shops & Establishments | Any commercial premises/shop/establishment commencing operation | Mandatory (state-by-state) | State Labour Department |
| 9 | Factories Act Licence | 10+ workers with power, or 20+ without power, in a manufacturing process | Mandatory once triggered | State Chief Inspector of Factories |
| 10 | Contract Labour (Regn. & Abolition) Act | Principal employer/contractor engaging 20+ contract workers (state variants: 5–50) | Mandatory once triggered | State Labour Department |
| 11 | Labour Welfare Fund | State has an LWF Act + employer crosses state employee threshold | Mandatory in LWF-levying states once triggered | State Labour Welfare Board |
| 12 | Apprentices Act | 4+ workers = eligible to engage; 30+ workers = mandatory to engage | Optional 4–29 workers; mandatory at 30+ | Ministry of Skill Development (NATS/BOAT) |
| 13 | Udyam Registration | Any enterprise wanting formal MSME status/benefits | Optional, but a precondition for MSME benefits | Ministry of MSME |
| 14 | Startup India (DPIIT) | Entity meets innovation + age + turnover eligibility criteria | Optional | DPIIT (Ministry of Commerce) |
| 15 | FSSAI Registration/Licence | Any food business (manufacture, sale, storage, transport, distribution) | Mandatory (tier depends on turnover/activity) | FSSAI (via FoSCoS) |
| 16 | Trade Licence | Any shop/trade/commerce premises within a municipal area | Mandatory (state/municipal-by-municipal) | Municipal Corporation/Council |
| 17 | Fire NOC | Premises above specified size/height, or specified use (hospital, hotel, mall, factory, etc.) | Mandatory once triggered | State Fire Service Department |
| 18 | Pollution Control Board Consent (CTE/CTO) | Industry falls in Red/Orange/Green pollution category | Mandatory (Red/Orange/Green); exempt for White category | State/Central Pollution Control Board |
| 19 | Legal Metrology Registration/Licence | Manufacture, repair, dealing, or pre-packing of weighed/measured goods for sale | Mandatory once triggered | State Legal Metrology Controller |
| 20 | BIS Certification (ISI/CRS) | Product falls under a Quality Control Order (QCO) | Mandatory only for QCO-notified products; otherwise voluntary | Bureau of Indian Standards |
| 21 | Trademark Registration | Any business wanting exclusive statutory rights to a brand name/mark | Optional (but renewal, once registered, is compulsory to keep it alive) | Trade Marks Registry (CGPDTM) |
| 22 | FCRA Registration | Society/Trust/Sec.8 company wanting to receive foreign contributions | Mandatory once triggered (no receipt of foreign funds without it) | Ministry of Home Affairs |
| 23 | RCMC | Exporter wanting to claim Foreign Trade Policy benefits/incentives | Mandatory only if claiming FTP benefits; otherwise not required to export | Export Promotion Councils / Commodity Boards |
| 24 | Drug Licence | Manufacture, sale, distribution, or import of drugs/cosmetics | Mandatory once triggered | CDSCO (central) + State Drug Control Authority |

---

## Table of contents

**A. Core tax identifiers:** [1. PAN](#1-pan-permanent-account-number) · [2. TAN](#2-tan-tax-deduction-and-collection-account-number) · [3. GST Registration](#3-gst-registration) · [4. IEC](#4-iec-importer-exporter-code) · [5. Professional Tax](#5-professional-tax-registration)

**B. Labour & employment:** [6. EPFO](#6-epfo-registration-provident-fund) · [7. ESIC](#7-esic-registration) · [8. Shops & Establishments](#8-shops--establishments-registration) · [9. Factories Act Licence](#9-factories-act-licence) · [10. Contract Labour Act](#10-contract-labour-regulation--abolition-act-registrationlicence) · [11. Labour Welfare Fund](#11-labour-welfare-fund-lwf-registration) · [12. Apprentices Act](#12-apprentices-act-registration)

**C. MSME & promotional:** [13. Udyam Registration](#13-udyam-registration-msme) · [14. Startup India (DPIIT)](#14-startup-india-dpiit-recognition)

**D. Sector / premises licences:** [15. FSSAI](#15-fssai-registrationlicence) · [16. Trade Licence](#16-trade-licence-municipal) · [17. Fire NOC](#17-fire-noc) · [18. Pollution Control Board Consent](#18-pollution-control-board-consent-ctecto) · [19. Legal Metrology](#19-legal-metrology-registrationlicence) · [20. BIS Certification](#20-bis-certification-isicrs) · [24. Drug Licence](#24-drug-licence)

**E. Intellectual property:** [21. Trademark Registration](#21-trademark-registration)

**F. Non-profit / foreign funding:** [22. FCRA Registration](#22-fcra-registration)

**G. Export promotion:** [23. RCMC](#23-rcmc-registration-cum-membership-certificate)

---

## 1. PAN (Permanent Account Number)

- **Purpose:** Universal tax-identification number for tracking financial transactions and income tax compliance.
- **Authority:** Income Tax Department (CBDT), issued via NSDL/UTIITSL/Protean e-filing infrastructure.
- **Who needs it:** Every individual and every entity (company, LLP, firm, HUF, trust, society, etc.) that transacts in India's formal financial/tax system.
- **Applicability conditions:** Effectively universal — required to open a bank account, register for GST, file any tax return, or conduct most transactions above prescribed value limits.
- **Entity types affected:** All — every entity type in `ENTITY_TYPES.md` requires its own PAN (proprietorship uses the proprietor's personal PAN; every other entity type gets its own).
- **Turnover threshold:** None.
- **Employee threshold:** None.
- **Industry condition:** None — universal.
- **State condition:** None — central/pan-India.
- **Geographic condition:** None.
- **Mandatory/Optional:** Mandatory (near-universal).
- **Application procedure:** Form 49A (Indian applicants) via the Income Tax Department's e-filing portal or a PAN facilitation centre; supporting identity/address/date-of-birth proof required. [incometaxindia.gov.in — Form 49A (T2)](https://www.incometaxindia.gov.in/w/form-49a)
- **Renewal/update requirements:** PAN does not expire; correction/update applications exist for changes to name, address, etc.
- **Cancellation:** PAN can be surrendered (e.g., on an HUF's total partition, or a duplicate PAN discovered) via an application to the jurisdictional Assessing Officer.
- **Official portal:** [incometax.gov.in](https://www.incometax.gov.in) / Protean (formerly NSDL) e-Gov PAN services.
- **Governing Act/Rules:** Income-tax Act, Sec. 139A (old/1961-Act numbering — see the Income-tax Act 2025 transition note above); Income-tax Rules.
- **Official sources:** [incometaxindia.gov.in — Form 49A (T2)](https://www.incometaxindia.gov.in/w/form-49a); [incometaxindia.gov.in — Form No. 49A (T2)](https://www.incometaxindia.gov.in/documents/d/guest/form-no-49a).

## 2. TAN (Tax Deduction and Collection Account Number)

- **Purpose:** Identifier for entities/persons responsible for deducting TDS or collecting TCS, quoted on all TDS/TCS statements, challans, and certificates.
- **Authority:** Income Tax Department (CBDT), issued via NSDL/Protean.
- **Who needs it:** Any deductor of TDS or collector of TCS — companies, LLPs, firms, proprietorships, trusts, HUFs, even individuals/landlords in specified cases.
- **Applicability conditions:** Triggered the moment an entity becomes liable to deduct TDS (e.g., on salary, contractor payments, professional fees, rent, interest above prescribed limits) or collect TCS.
- **Entity types affected:** All — same universal deductor logic regardless of entity type.
- **Turnover threshold:** None directly — TAN is triggered by the *TDS/TCS obligation*, not turnover itself (though many TDS obligations are themselves turnover/payment-value gated).
- **Employee threshold:** None directly (though salary-TDS is one common trigger once an employer's salary payments cross the exemption threshold).
- **Industry condition:** None — universal.
- **Exceptions:** Not required for deductions under Sec. 194-IA (TDS on sale of immovable property) or Sec. 194-IB (TDS on rent by individuals/HUFs not subject to audit) — old-Act section numbers.
- **State condition:** None.
- **Geographic condition:** None.
- **Mandatory/Optional:** Mandatory once the TDS/TCS obligation exists; failure to obtain/quote it attracts a penalty of ₹10,000.
- **Application procedure:** Form 49B, filed online or via a TIN Facilitation Centre (NSDL-managed); processing fee ₹65 (₹55 + 18% GST). [Aditya Birla Capital — Form 49B (T4)](https://lifeinsurance.adityabirlacapital.com/articles/income-tax/form-49b-tan-application/)
- **Renewal/update requirements:** TAN is permanent — never expires, no renewal needed. Correction requests use the "Form for Changes or Correction in TAN."
- **Cancellation:** Surrender/cancellation application (typically to resolve duplicate TAN allotment) filed at a TIN Facilitation Centre or with the jurisdictional Income Tax Officer.
- **Official portal:** [tin.tin.proteantech.in](https://tin.tin.proteantech.in) (Protean/erstwhile NSDL TAN services).
- **Governing Act/Rules:** Income-tax Act, Sec. 203A (old/1961-Act numbering).
- **Official sources:** [Protean/NSDL — Instructions for Form 49B (T2-adjacent, official registrar infrastructure)](https://tin.tin.proteantech.in/tan/InstructionsTanChangeRequest.html); [TaxBuddy — Who Needs TAN (T4)](https://www.taxbuddy.com/blog/who-needs-tan-registration-before-deducting-tax-at-source).

## 3. GST Registration

- **Purpose:** Registers a business as a taxable person under the Goods and Services Tax regime, enabling it to collect and remit GST and claim input tax credit.
- **Authority:** GST Council framework, administered jointly by CBIC (central) and state GST departments.
- **Who needs it:** Any supplier of goods/services crossing the turnover threshold, or falling into one of the compulsory-registration categories regardless of turnover.
- **Applicability conditions:** **Threshold-based** — aggregate turnover exceeding ₹40 lakh (goods, normal-category states) / ₹20 lakh (services, normal-category states); ₹20 lakh (goods) / ₹10 lakh (services) in special-category states. [ClearTax — GST Registration Threshold Limits (T4)](https://cleartax.in/s/gst-registration-limits-increased) **AND separately, compulsory irrespective of turnover** under Sec. 24, CGST Act for: inter-state taxable supply; casual taxable persons; persons liable under reverse charge; non-resident taxable persons; persons required to deduct tax under Sec. 51; agents making taxable supply on behalf of others; Input Service Distributors; e-commerce operators and persons supplying through them. [CBIC — Section 24, CGST Act (T1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section24_v1.00.html)
- **Entity types affected:** All entity types — the same threshold/compulsory-category rules apply regardless of legal structure (see nuance for charitable trusts/societies under §7/§9/§10 of `ENTITY_TYPES.md` — specified charitable activities are exempt under Notification 12/2017-CT(Rate)).
- **Turnover threshold:** ₹40 lakh / ₹20 lakh / ₹20 lakh / ₹10 lakh as above (goods/services × normal/special-category states).
- **Employee threshold:** None.
- **Industry condition:** None generally, but specific goods/services categories carry their own compulsory-registration triggers (see Sec. 24 categories above).
- **State condition:** Special-category states carry lower thresholds.
- **Geographic condition:** Inter-state supply itself is a compulsory-registration trigger (Sec. 24(i)) regardless of turnover.
- **Mandatory/Optional:** Mandatory once a trigger is met; voluntary registration is permitted below threshold.
- **Application procedure:** Online via the GST common portal, with PAN, business address proof, bank details, authorized signatory details, and (typically) Aadhaar authentication.
- **Renewal/update requirements:** GST registration itself does not require periodic renewal (unlike, e.g., a casual taxable person's registration, which is time-bound); ongoing compliance is via periodic GST returns; changes to business details require amendment filings.
- **Cancellation:** Voluntary cancellation application on the GST portal (e.g., business closure, turnover falling below threshold with no compulsory trigger remaining), or cancellation initiated by the tax officer for non-compliance.
- **Official portal:** [gst.gov.in](https://www.gst.gov.in).
- **Governing Act/Rules:** Central Goods and Services Tax Act, 2017 and corresponding State GST Acts; CGST Rules, 2017.
- **Official sources:** [GST Council — Registration under GST Law flyer (T2)](https://gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/Registration_under_GST_Law_new.pdf); [CBIC — Section 24 CGST Act (T1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section24_v1.00.html); [CBIC — GST FAQ (T2)](https://cbic-gst.gov.in/aces/Documents/faq-on-gst.pdf).

## 4. IEC (Importer-Exporter Code)

- **Purpose:** Mandatory code for any entity engaging in cross-border trade of goods, without which customs clearance cannot occur.
- **Authority:** Directorate General of Foreign Trade (DGFT), Ministry of Commerce and Industry.
- **Who needs it:** Any business/individual importing or exporting goods; for services, only if claiming Foreign Trade Policy (FTP) benefits.
- **Applicability conditions:** No import/export of goods may be made without an IEC, unless specifically exempted.
- **Entity types affected:** All — one IEC per PAN, valid across all branches/locations of that entity.
- **Turnover threshold:** None.
- **Employee threshold:** None.
- **Industry condition:** SCOMET (Special Chemicals, Organisms, Materials, Equipment, and Technologies) exports require an IEC even where other exemptions would otherwise apply.
- **State condition:** None — pan-India, single central registration.
- **Geographic condition:** Inherent to the registration's purpose (cross-border trade).
- **Exemptions:** Goods imported/exported for personal use unconnected to trade/manufacture/agriculture; Central/State Government ministries/departments; specified categories under the Foreign Trade (Exemption from application of Rules in certain cases) Order, 1993.
- **Mandatory/Optional:** Mandatory once triggered (subject to the exemptions above).
- **Application procedure:** Online via the DGFT portal, Form ANF-2A, with PAN, bank proof, and address proof; each entity is limited to one IEC linked to its PAN. [Cashfree — What is IEC (T4)](https://www.cashfree.com/blog/what-is-import-export-code-iec/)
- **Renewal/update requirements:** IEC profile must be updated/confirmed annually on the DGFT portal (electronically, between April–June) to remain active — specific current periodicity not independently re-verified in this pass; flagged as an open item.
- **Cancellation:** Surrender application via the DGFT portal.
- **Official portal:** [dgft.gov.in](https://www.dgft.gov.in).
- **Governing Act/Rules:** Foreign Trade (Development & Regulation) Act, 1992; Foreign Trade Policy.
- **Official sources:** [DGFT — IEC Profile Management (T1/T2)](https://www.dgft.gov.in/CP/?opt=iec-profile-management); [Indian Trade Portal — Import-Export Code Number (T2)](https://indiantradeportal.in/vs.jsp?id=0%2C55%2C276).

## 5. Professional Tax Registration

- **Purpose:** State-level tax on income/professions/trades/employment; employers deduct and remit on behalf of employees, and self-employed professionals register and pay directly.
- **Authority:** State Professional Tax Department (a state subject — not levied centrally, and several states/UTs do not levy it at all).
- **Who needs it:** Employers (PTRC — Professional Tax Registration Certificate) whose employees' income exceeds the state threshold; self-employed professionals (doctors, lawyers, architects, CAs, freelancers, consultants) register and pay individually (PTEC — Professional Tax Enrolment Certificate).
- **Applicability conditions:** Only in states that levy PT (e.g., Maharashtra, West Bengal, Karnataka, Gujarat, Andhra Pradesh, Kerala, Tamil Nadu, Bihar, Assam, Madhya Pradesh among others); slab/threshold varies by state, determined by the state **where the employee physically works**, not the employer's registered-office state. [Treelife — Professional Tax Compliance (T4)](https://treelife.in/taxation/professional-tax-compliance-in-india/)
- **Entity types affected:** All — any entity with employees (as employer) or any individual professional (as self-employed).
- **Turnover threshold:** None directly — driven by individual income slabs, not entity turnover.
- **Employee threshold:** None for the employer-registration trigger itself (PTRC is required once *any* employee crosses the state's income slab) — though state-specific nuances were not exhaustively catalogued in this pass.
- **Industry condition:** None generally.
- **State condition:** **This entire registration is state-conditional** — it simply does not exist in non-PT states.
- **Geographic condition:** Determined by employee work-location, not company registration address.
- **Constitutional ceiling:** Capped at ₹2,500 per person per financial year (Article 276, Constitution of India — cross-check with primary text recommended).
- **Mandatory/Optional:** Mandatory in PT-levying states once triggered.
- **Application procedure:** Registration with the state Professional Tax Department (portal varies by state).
- **Renewal/update requirements:** Monthly employer deduction/deposit + monthly Form 5A statement; annual return in Form 5 within 60 days of financial year-end (Maharashtra-pattern cited; exact form numbers vary by state).
- **Cancellation:** State-specific closure/deregistration application on business closure or cessation of employment relationships.
- **Official portal:** State-specific (e.g., Maharashtra's MahaGST PT portal, Karnataka's e-PRERANA, etc.) — not centrally consolidated.
- **Governing Act/Rules:** State-specific Professional Tax Acts (e.g., Maharashtra State Tax on Professions, Trades, Callings and Employments Act, 1975) — individual state Acts not independently catalogued in this pass.
- **Official sources:** [Treelife — Professional Tax Compliance in India (T4)](https://treelife.in/taxation/professional-tax-compliance-in-india/); [IncorpX — How to Register for Professional Tax (T4)](https://www.incorpx.io/guide/how-to-get-professional-tax-registration).

## 6. EPFO Registration (Provident Fund)

- **Purpose:** Enrolls an establishment and its employees into the Employees' Provident Fund scheme (retirement savings + pension + insurance).
- **Authority:** Employees' Provident Fund Organisation (EPFO), Ministry of Labour & Employment.
- **Who needs it:** Any establishment reaching the employee threshold.
- **Applicability conditions:** Mandatory once an establishment employs **20 or more persons** (counted as maximum strength on any single day of the financial year, including temporary/contract/casual workers). [Vakilsearch — EPF Employer Registration (T4)](https://vakilsearch.com/article/epf-employer-registration-india-2026/) Establishments below 20 may opt for **voluntary coverage** under Sec. 1(4) with EPFO approval and mutual employer-employee consent.
- **Entity types affected:** All entity types with employees.
- **Turnover threshold:** None.
- **Employee threshold:** **20 employees** (mandatory trigger); voluntary below that.
- **Industry condition:** None — applies across factories, IT/BPO, services, education, hospitals, hotels, construction, etc.
- **State condition:** None — central scheme, uniform nationally. [EPFO — No Change in the 20-Employee Threshold (T2)](https://www.epfindia.gov.in/site_docs/PDFs/Updates/PIB_EPFAct.pdf)
- **Geographic condition:** None.
- **Sticky coverage:** Once covered, an establishment **remains covered even if headcount later falls below 20**.
- **Mandatory/Optional:** Mandatory at 20+ employees; optional (voluntary) below.
- **Application procedure:** Online via the EPFO Unified Portal/Shram Suvidha; entity documents (PAN, incorporation certificate, address proof), employee details.
- **Renewal/update requirements:** No periodic renewal — ongoing compliance is monthly ECR (Electronic Challan-cum-Return) filing and contribution remittance.
- **Cancellation:** Establishment closure requires final return filing and formal exit intimation to EPFO — specific procedure not independently verified in this pass.
- **Official portal:** [epfindia.gov.in](https://www.epfindia.gov.in) / Unified Portal.
- **Governing Act/Rules:** Employees' Provident Funds and Miscellaneous Provisions Act, 1952 — Sec. 1(3)(a)/(b) for mandatory threshold, Sec. 1(4) for voluntary coverage.
- **Official sources:** [EPFO — PIB clarification on the 20-employee threshold (T2, primary)](https://www.epfindia.gov.in/site_docs/PDFs/Updates/PIB_EPFAct.pdf); [EPFO — Employer Services presentation (T2)](https://www.epfindia.gov.in/site_docs/PDFs/Updates/Presentation_ERservices062016.pdf).

## 7. ESIC Registration

- **Purpose:** Enrolls an establishment and eligible employees into the Employees' State Insurance scheme (medical, sickness, maternity, disability, and dependent benefits).
- **Authority:** Employees' State Insurance Corporation (ESIC), Ministry of Labour & Employment.
- **Who needs it:** Factories and notified classes of establishments reaching the employee threshold, for employees within the wage limit.
- **Applicability conditions:** Standard trigger is **10 or more employees** for most factories and state-notified establishments (shops, restaurants, hotels, cinemas, road transport, newspaper establishments, educational institutions, hospitals); **some central-government-notified categories retain a 20-employee threshold** (e.g., certain warehouses/transport categories — not exhaustively catalogued in this pass). [SalaryBox — ESI Applicability 2026 (T4)](https://salarybox.in/esi-applicability-2026-which-companies-must-register-under-esic-complete-guide-for-employers/) Coverage is per-employee, gated by a **wage ceiling of ₹21,000/month gross** (₹25,000 for persons with disabilities).
- **Entity types affected:** All entity types with employees, in ESIC-notified establishment classes.
- **Turnover threshold:** None.
- **Employee threshold:** 10 (standard) or 20 (some notified categories) — **not a single uniform national number; flagged as an open item for state/category-level cataloguing**.
- **Industry condition:** Applies to factories and specifically notified establishment classes — not literally every establishment type.
- **State condition:** Coverage is extended state-by-state/area-by-area via notification — not automatically uniform across all of India for the "establishment" categories (as opposed to factories, which are covered more uniformly).
- **Geographic condition:** Tied to notified areas.
- **Sticky coverage:** Once covered, remains covered even if the employee count later falls below the threshold (upheld by the Supreme Court in multiple rulings).
- **Compliance timeline:** Registration must occur within 15 days of the threshold being met.
- **Mandatory/Optional:** Mandatory once triggered — not optional, and non-compliance can lead to prosecution.
- **Application procedure:** Online via the ESIC portal; entity and employee details, wage records.
- **Renewal/update requirements:** No periodic renewal; ongoing compliance is monthly contribution and return filing.
- **Cancellation:** Closure/exit process on establishment closure — specific procedure not independently verified in this pass.
- **Official portal:** [esic.gov.in](https://www.esic.gov.in).
- **Governing Act/Rules:** Employees' State Insurance Act, 1948.
- **Official sources:** [SalaryBox — ESI Applicability 2026 (T4)](https://salarybox.in/esi-applicability-2026-which-companies-must-register-under-esic-complete-guide-for-employers/); [Vakilsearch — ESI Registration in India (T4)](https://vakilsearch.com/article/esi-registration-india-employer-2026/) — **primary ESIC/gazette notification for the exact 10-vs-20 category split not independently pulled in this pass; flagged for follow-up.**

## 8. Shops & Establishments Registration

- **Purpose:** Registers a commercial premises/establishment with the state labour authority and regulates conditions of employment (working hours, leave, holidays, etc.) within that state.
- **Authority:** State Labour Department (each state has its own Shops & Establishments Act).
- **Who needs it:** Effectively any shop, commercial establishment, or premises where trade/business activity occurs.
- **Applicability conditions:** Applies to any premises meeting the state Act's definition of "shop" or "establishment" — very broad, low-bar coverage (contrast with the higher-threshold Factories Act).
- **Entity types affected:** All entity types operating commercial premises.
- **Turnover threshold:** None — driven by premises/activity, not turnover.
- **Employee threshold:** None for baseline applicability (though the specific compliance obligations under the Act, like working-hour rules, may scale with headcount — not independently verified in this pass).
- **Industry condition:** Broad — "shop or establishment" definitions vary somewhat by state but generally capture retail, offices, and most commercial premises.
- **State condition:** **This is a state Act — every state has its own version** (e.g., Maharashtra Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2017), with different procedures, forms, and thresholds. [TaxBuddy — Shop and Establishment Act (T4)](https://www.taxbuddy.com/shop-and-establishment-act)
- **Geographic condition:** Determined by the state in which the premises is located.
- **Mandatory/Optional:** Mandatory — must be obtained within 30 days of commencing operation (typical state pattern).
- **Application procedure:** Online via the respective State Labour Department portal (Delhi, Maharashtra, Karnataka, Telangana, etc. support online filing; some states still require offline filing at the local labour office).
- **Renewal/update requirements:** Varies by state — many states require periodic renewal; some have moved to one-time registration with no renewal (not independently catalogued state-by-state in this pass).
- **Cancellation:** State-specific closure application on business cessation.
- **Official portal:** State-specific — no single central portal.
- **Governing Act/Rules:** State-specific Shops & Establishments Acts (e.g., Maharashtra's 2017 Act) — not independently catalogued state-by-state in this pass.
- **Official sources:** [ClearTax — Shop and Establishment Act Registration (T4)](https://cleartax.in/s/shop-establishment-act-registration); [TaxGuru — Applicability of Shops & Establishment Registration (T4)](https://taxguru.in/corporate-law/applicability-shops-establishment-registration.html).

## 9. Factories Act Licence

- **Purpose:** Licenses and regulates premises where a manufacturing process is carried out, covering worker safety, health, and welfare.
- **Authority:** State Chief Inspector of Factories.
- **Who needs it:** Any premises carrying on a manufacturing process meeting the worker-count threshold.
- **Applicability conditions:** **10 or more workers** where the manufacturing process uses power; **20 or more workers** where it does not use power (worker count measured as those employed or who worked on any day in the preceding 12 months). [Kanakkupillai — Registration and Licensing of Factories (T4)](https://www.kanakkupillai.com/learn/registration-and-licensing-of-factories-under-factories-act-1948/)
- **Entity types affected:** All entity types operating a qualifying manufacturing premises.
- **Turnover threshold:** None.
- **Employee threshold:** 10 (with power) / 20 (without power).
- **Industry condition:** Manufacturing process specifically (as defined under the Act) — not general commercial activity.
- **State condition:** Administered by state Chief Inspectors of Factories; procedural details vary by state.
- **Geographic condition:** Tied to the physical factory premises location.
- **Mandatory/Optional:** Mandatory once triggered; operating an unlicensed factory is a punishable offence (fine up to ₹1 lakh and/or imprisonment up to 2 years under Sec. 92).
- **Application procedure:** Written notice to the Chief Inspector at least 15 days before commencing operations (triggering a mandatory site inspection), followed by formal licence application.
- **Renewal/update requirements:** Periodic renewal required (typically annual — exact periodicity not independently re-verified in this pass).
- **Cancellation:** Licence surrender/closure process on factory closure — specific procedure not independently verified in this pass.
- **Official portal:** State-specific (e.g., Delhi Labour Department's factories portal).
- **Governing Act/Rules:** Factories Act, 1948; State Factories Rules.
- **Official sources:** [Delhi Labour Department — FAQ on Grant of Licence under the Factories Act 1948 (T2)](https://labour.delhi.gov.in/labour/faq-grant-licence-under-factories-act-1948); [Wikipedia — Factories Act 1948 (T5, corroborating only)](https://en.wikipedia.org/wiki/Factories_Act,_1948_(India)).

## 10. Contract Labour (Regulation & Abolition) Act Registration/Licence

- **Purpose:** Regulates the employment of contract labour and provides for its abolition in specified circumstances; requires registration of principal employers and licensing of contractors.
- **Authority:** State Labour Department (Licensing Officer) — central Act, state-administered, with a Central Labour Commissioner track for central-sphere establishments.
- **Who needs it:** Principal employers engaging contract labour above the threshold (register), and contractors supplying that labour (obtain a licence).
- **Applicability conditions:** Central Act threshold is **20 or more contract workers** on any day in the preceding 12 months; **several states have prescribed their own thresholds (as low as 5, or as high as 50)**, so the applicable number depends on the state. [HRinformative — CLRA 1970 Guide (T4)](https://hrinformative.com/contract-labour-act-clra-1970-guide/)
- **Entity types affected:** All entity types acting as either principal employer or contractor.
- **Turnover threshold:** None.
- **Employee threshold:** 20 (central default) — state-variant (5–50 in different states).
- **Industry condition:** None specific — applies wherever contract labour is engaged above threshold.
- **State condition:** **State-variant thresholds** — this is a key applicability nuance (unlike EPFO/ESIC's more centrally uniform triggers).
- **Geographic condition:** Tied to the establishment's location/state.
- **Mandatory/Optional:** Mandatory once triggered — for both the principal employer (registration) and the contractor (licence).
- **Application procedure:** Principal employer files for a **registration certificate in Form V**; contractor supplying 20+ workers files for a **licence in Form IV**, accompanied by a Form III certificate from the principal employer confirming the engagement.
- **Renewal/update requirements:** Contractor licences remain valid for **12 months** from grant/renewal (Rule 25/29) and must be renewed annually.
- **Cancellation:** Licence/registration can be revoked for violation of conditions; formal surrender process on cessation of contract labour engagement — specific procedure not independently verified in this pass.
- **Official portal:** State Labour Department portals (state-specific, e.g., Shram Suvidha for central-sphere establishments).
- **Governing Act/Rules:** Contract Labour (Regulation and Abolition) Act, 1970; Central and State Contract Labour Rules.
- **Official sources:** [Chief Labour Commissioner — Contract Labour Act 1970 (T2, primary custodian)](https://clc.gov.in/clc/acts-rules/contract-labour-regulation-abolition-act-1970); [West Bengal Government — Bare Act text (T1)](https://wb.gov.in/acts/act_labour_contract_labour_act.pdf).

## 11. Labour Welfare Fund (LWF) Registration

- **Purpose:** State-administered welfare fund financed by employer and employee contributions, funding welfare activities (housing, education, healthcare, recreation) for workers.
- **Authority:** State Labour Welfare Board (a state subject — no central LWF Act).
- **Who needs it:** Employers in states that have enacted an LWF Act, once the state's employee threshold is crossed.
- **Applicability conditions:** **Only applies in states that have enacted an LWF Act** — reported as covering Andhra Pradesh, Chandigarh, Chhattisgarh, Goa, Gujarat, Haryana, Karnataka, Kerala, Madhya Pradesh, Maharashtra, Odisha, Punjab, Tamil Nadu, Telangana, and West Bengal; **not all states have one**. Within those states, thresholds, rates, and contribution periodicity vary — e.g., Maharashtra's threshold is reported as 5 employees, Karnataka's as 50. [FutureX Solutions — Labour Welfare Fund India 2026 (T4)](https://futurexsolutions.com/labour-welfare-fund-india-2026-state-wise-guide/)
- **Entity types affected:** All entity types with employees, in LWF-levying states.
- **Turnover threshold:** None.
- **Employee threshold:** State-variant (as low as 5 in some states, higher in others — not exhaustively catalogued in this pass).
- **Industry condition:** None specific.
- **State condition:** **This entire registration is state-conditional**, like Professional Tax — simply does not exist in non-LWF states.
- **Geographic condition:** Determined by the state of the establishment/employment.
- **Mandatory/Optional:** Mandatory in LWF-levying states once the state's threshold is crossed.
- **Application procedure:** Registration with the respective State Labour Welfare Board, using the establishment's registration certificate, PAN, GST number, and employee list.
- **Renewal/update requirements:** Ongoing employer contribution/remittance on a monthly, half-yearly, or annual basis depending on the state — no separate "renewal" of the registration itself identified in this pass.
- **Cancellation:** State-specific closure process on business cessation — not independently catalogued in this pass.
- **Official portal:** State-specific (individual State Labour Welfare Board websites).
- **Governing Act/Rules:** State-specific LWF Acts (e.g., Maharashtra Labour Welfare Fund Act, 1953) — not independently catalogued state-by-state in this pass.
- **Official sources:** [ClearTax — Labour Welfare Fund (T4)](https://cleartax.in/s/labour-welfare-fund); [FutureX Solutions — Labour Welfare Fund India 2026: State-Wise Guide (T4)](https://futurexsolutions.com/labour-welfare-fund-india-2026-state-wise-guide/).

## 12. Apprentices Act Registration

- **Purpose:** Regulates the engagement of apprentices for skill training, requiring establishment registration and formal, portal-registered apprenticeship contracts.
- **Authority:** Ministry of Skill Development and Entrepreneurship, via the Board of Apprenticeship Training (BOAT) / National Apprenticeship Training Scheme (NATS) portal.
- **Who needs it:** Establishments engaging (or required to engage) apprentices.
- **Applicability conditions:** Establishments with **4 or more workers are eligible** to voluntarily engage apprentices; establishments with **30 or more workers are mandatorily required** to engage apprentices, at a prescribed ratio (reported as 2.5%–15% of the workforce, including a minimum fresher-apprentice quota). Establishments with fewer than 4 workers may not engage apprentices at all. [IndiaFilings — NATS (T4)](https://www.indiafilings.com/learn/national-apprenticeship-training-scheme-nats)
- **Entity types affected:** All entity types with qualifying headcount.
- **Turnover threshold:** None.
- **Employee threshold:** 4 (eligibility floor) / 30 (mandatory trigger).
- **Industry condition:** None specific identified in this pass (though the underlying ratio requirements may vary by "designated trade" — not independently verified).
- **State condition:** None — central scheme, though implementation runs through the NATS portal uniformly.
- **Geographic condition:** None.
- **Mandatory/Optional:** Optional at 4–29 workers; mandatory at 30+.
- **Application procedure:** Establishment registers on the **NATS 2.0 portal**, selecting "Establishment" under enrolment type; each apprenticeship engagement is then formalized via a contract registered on the same portal.
- **Renewal/update requirements:** Ongoing — each apprenticeship contract has its own term; establishment registration itself does not appear to require periodic renewal (not independently verified in this pass).
- **Cancellation:** Not independently verified in this pass.
- **Official portal:** [NATS portal](https://www.mca.gov.in) — actual apprenticeship portal is the government's dedicated NATS/apprenticeshipindia.gov.in site (exact current URL not independently re-verified in this pass; flagged as an open item).
- **Governing Act/Rules:** Apprentices Act, 1961; Apprenticeship Rules.
- **Official sources:** [IndiaFilings — National Apprenticeship Training Scheme (T4)](https://www.indiafilings.com/learn/national-apprenticeship-training-scheme-nats); [Ahlawat & Associates — The Apprentices Act 1961 (T4)](https://www.ahlawatassociates.com/blog/the-apprentices-act-1961-a-pathway-to-skill-development-or-a-compliance-burden).

## 13. Udyam Registration (MSME)

- **Purpose:** Formal government recognition of an enterprise as a Micro, Small, or Medium Enterprise (MSME), unlocking priority-lending, subsidy, and procurement benefits.
- **Authority:** Ministry of Micro, Small and Medium Enterprises (MSME).
- **Who needs it:** Any enterprise wanting to be formally treated as an MSME for benefit purposes.
- **Applicability conditions:** Classification is a **composite criterion — both investment AND turnover** must be within limits for a category (crossing either threshold upgrades the classification). **Effective 1 April 2025 revised limits:** Micro — investment ≤ ₹2.5 crore AND turnover ≤ ₹10 crore; Small — ≤ ₹25 crore / ≤ ₹100 crore; Medium — ≤ ₹125 crore / ≤ ₹500 crore. [Taxmann — Revised MSME Classification (T4)](https://www.taxmann.com/post/blog/revised-msme-classification)
- **Entity types affected:** All entity types — proprietorship through company, LLP, etc.
- **Turnover threshold:** As above per category (₹10cr / ₹100cr / ₹500cr ceilings).
- **Employee threshold:** None directly — classification uses investment + turnover, not headcount.
- **Industry condition:** None generally — open to manufacturing and service enterprises alike.
- **State condition:** None — central registration.
- **Geographic condition:** None.
- **Mandatory/Optional:** **Optional** in the sense that a business can operate without it, but it is a **precondition for claiming any MSME-specific benefit** (priority-sector lending, delayed-payment protection under the MSMED Act, government procurement set-asides, subsidy eligibility).
- **Application procedure:** Self-declared, online, via the Udyam Registration portal, using PAN and (for GST-registered entities) GSTIN; no documents need to be uploaded — data is validated against government databases.
- **Renewal/update requirements:** No fixed-term renewal, but the enterprise must **update its investment/turnover figures each financial year** (auto-pulled from Income Tax/GST filings where linked) to keep its classification current.
- **Cancellation:** Deregistration/update available on the portal on business closure or reclassification.
- **Official portal:** [udyamregistration.gov.in](https://udyamregistration.gov.in).
- **Governing Act/Rules:** Micro, Small and Medium Enterprises Development Act, 2006; MSME classification notifications (revised 1 April 2025).
- **Official sources:** [Taxmann — Revised MSME Classification (T4)](https://www.taxmann.com/post/blog/revised-msme-classification); [Tata neu/nexarc — Udyam Registration Eligibility (T4)](https://blog.tatanexarc.com/msme/udyam-registration-eligibility/).

## 14. Startup India (DPIIT) Recognition

- **Purpose:** Formal recognition as a "startup" for eligibility to tax holidays, IP fee rebates, self-certification of certain labour/environmental compliances, and easier public procurement access.
- **Authority:** Department for Promotion of Industry and Internal Trade (DPIIT), Ministry of Commerce and Industry.
- **Who needs it:** Early-stage, innovation-driven entities wanting these specific benefits (not required to simply operate a business).
- **Applicability conditions:** Entity type restricted to **Private Limited Company, LLP, registered Partnership Firm, Cooperative Society, or Multi-State Cooperative** (not proprietorship, not a plain unregistered partnership); age **≤ 10 years from incorporation**; annual turnover **< ₹200 crore** (₹300 crore for DeepTech startups); must be working toward innovation/improvement of products, processes, or services (not a straightforward split/reconstruction of an existing business). All criteria must be met simultaneously. [Vakilsearch — DPIIT Registration (T4)](https://vakilsearch.com/article/startup-india-dpiit-registration/)
- **Entity types affected:** Company (Pvt Ltd), LLP, registered Partnership, Cooperative/Multi-State Cooperative — explicitly **excludes** sole proprietorship and OPC from the eligible-entity list per the sources reviewed (not independently cross-verified against the primary DPIIT notification in this pass — flagged as an open item).
- **Turnover threshold:** < ₹200 crore (< ₹300 crore for DeepTech).
- **Employee threshold:** None directly.
- **Industry condition:** Must demonstrate innovation/scalability — a qualitative, not purely numeric, criterion.
- **State condition:** None — central recognition.
- **Geographic condition:** None.
- **Mandatory/Optional:** Entirely optional — a business can operate indefinitely without ever seeking this recognition.
- **Application procedure:** Online application on the Startup India portal — entity details, directors/partners, sector, funding stage, employee count, authorized representative; upload incorporation certificate, PAN, and a write-up/pitch deck/website describing the innovation. **No government fee.**
- **Renewal/update requirements:** Recognition itself doesn't require periodic renewal, but benefit-eligibility (e.g., the tax holiday) is capped at "3 consecutive years out of the first 10" — meaning the startup elects when to claim it within that window.
- **Cancellation:** Recognition lapses automatically once the entity crosses the 10-year age limit or ₹200/300 crore turnover ceiling; can also be revoked for false declarations.
- **Official portal:** [startupindia.gov.in](https://www.startupindia.gov.in).
- **Governing Act/Rules:** DPIIT notifications under the Startup India initiative (not a standalone Act — a policy/notification-driven scheme).
- **Official sources:** [Taxmann — FAQs DPIIT Recognition for Startups (T4)](https://www.taxmann.com/post/blog/faqs-dpiit-recognition-for-start-ups/); [Vakilsearch — Startup India DPIIT Registration (T4)](https://vakilsearch.com/article/startup-india-dpiit-registration/).

## 15. FSSAI Registration/Licence

- **Purpose:** Authorizes and regulates any business handling food, ensuring food safety standards.
- **Authority:** Food Safety and Standards Authority of India (FSSAI), via the FoSCoS (Food Safety Compliance System) portal.
- **Who needs it:** Any food business operator — manufacture, processing, packaging, storage, transport, distribution, sale, or import of food.
- **Applicability conditions:** Tiered by annual turnover **(revised effective 1 April 2026):** **Basic Registration** up to ₹1.5 crore turnover (raised from ₹12 lakh); **State Licence** for ₹1.5 crore–₹50 crore (was ₹12 lakh–₹20 crore); **Central Licence** above ₹50 crore (was above ₹20 crore). [FSSAI order dated 13 March 2026 (T1)](https://www.fssai.gov.in/upload/advisories/2026/03/69b4054bb6cd6Order%20dated%2013thMarch2026_Revised%20Turnover%20threshold.pdf) **Certain categories require a specific tier regardless of turnover** — e.g., all caterers need at least a State Licence; proprietary foods, health supplements, nutraceuticals, and non-specified foods requiring prior approval need a Central Licence regardless of turnover.
- **Entity types affected:** All entity types conducting a food business.
- **Turnover threshold:** ₹1.5 crore / ₹50 crore tier boundaries (effective 1 April 2026 — see above).
- **Employee threshold:** None.
- **Industry condition:** Food business specifically — but extremely broad within that (manufacture, catering, retail, e-commerce food sale, etc.).
- **State condition:** Tier 2 (State Licence) is issued by the state FSSAI authority; Tier 3 (Central Licence) by the central FSSAI authority — the applicable authority itself is turnover/category-driven, not state-driven.
- **Geographic condition:** None beyond the state/central licence-issuing split above.
- **Mandatory/Optional:** Mandatory (tier depends on turnover/category, but some FSSAI authorization is always required for a food business).
- **Application procedure:** Online via the FoSCoS portal — registration/licence application with business and premises details, appropriate for the applicable tier.
- **Renewal/update requirements:** Annual fee structure — Registration ₹100/year, State Licence ₹5,000/year, Central Licence ₹7,500/year; licences are typically issued for 1–5 years and must be renewed before expiry.
- **Cancellation:** Surrender/closure application via FoSCoS on business cessation.
- **Official portal:** [foscos.fssai.gov.in](https://foscos.fssai.gov.in).
- **Governing Act/Rules:** Food Safety and Standards Act, 2006; Food Safety and Standards (Licensing and Registration of Food Businesses) Regulations, 2011 (as revised).
- **Official sources:** [FSSAI — Order dated 13 March 2026, Revised Turnover Threshold (T1, primary)](https://www.fssai.gov.in/upload/advisories/2026/03/69b4054bb6cd6Order%20dated%2013thMarch2026_Revised%20Turnover%20threshold.pdf); [FoSCoS — Kind of Business Eligibility (T2, primary portal document)](https://foscos.fssai.gov.in/assets/docs/Revised_31thMarch2026KindofBusinessEligibility.pdf).

## 16. Trade Licence (Municipal)

- **Purpose:** Local-government permission to carry on a specific trade/business activity at a specified premises, addressing public health, safety, and zoning concerns at the municipal level.
- **Authority:** Municipal Corporation / Municipal Council / Nagar Palika (local body — not state or central).
- **Who needs it:** Every shop, factory, restaurant, office, clinic, warehouse, or similar premises operating within a municipal area.
- **Applicability conditions:** Applies to notified trades/businesses within the municipality's jurisdiction; health/food-related trades face a more involved (inspection-based) process than general trades.
- **Entity types affected:** All entity types with a physical business premises within municipal limits.
- **Turnover threshold:** None.
- **Employee threshold:** None.
- **Industry condition:** Health/food trades (restaurants, factories) face a heavier process (15–30 working days, inspection-based) versus general trades (shops, offices — 7–15 working days).
- **State condition:** Framework traced to Section 331 of the Municipal Corporation Act pattern, but implementation is entirely **municipality-by-municipality** — every city/town's municipal body runs its own trade licence system.
- **Geographic condition:** Tied to the specific municipal jurisdiction of the premises.
- **Mandatory/Optional:** Mandatory before commencing business at that premises.
- **Application procedure:** Online via the relevant municipal corporation's portal — business details, premises details, employee details, document upload; physical inspection may follow.
- **Renewal/update requirements:** Most trade licences require **annual renewal**, commonly before 31 March.
- **Cancellation:** Surrender application to the municipal body on business closure or relocation.
- **Official portal:** Municipality-specific — no single national portal.
- **Governing Act/Rules:** Respective state Municipal Corporation Acts (pattern traced to Sec. 331-type provisions) — not independently catalogued municipality-by-municipality in this pass.
- **Official sources:** [IndiaFilings — Trade License Online (T4)](https://www.indiafilings.com/trade-license); [CitizenNest — Trade License Apply Online (T4)](https://www.citizennest.com/guide/trade-license-apply-online).

## 17. Fire NOC

- **Purpose:** Certifies that a premises has installed required fire-safety infrastructure (alarms, sprinklers, extinguishers, hydrants, emergency exits, water storage) as a precondition for occupancy and other business approvals.
- **Authority:** State Fire Service Department.
- **Who needs it:** Premises above a specified size/height, or of a specified high-occupancy/high-risk use.
- **Applicability conditions:** Required for residential complexes over 15 metres tall or 4–5 floors, and commercial buildings, hospitals, schools, factories, malls, theatres, and similar public/commercial premises. **Frequently a gating requirement for other approvals** — without a valid Fire NOC, authorities may withhold the Occupancy Certificate, the trade licence, or health licences for hotels/restaurants/hospitals. [ImarcEngineering — How to Obtain a Fire NOC (T4)](https://www.imarcengineering.com/blog/how-to-obtain-a-fire-noc-in-india)
- **Entity types affected:** All entity types operating a qualifying premises.
- **Turnover threshold:** None.
- **Employee threshold:** None directly (though occupancy/headcount at the premises can factor into the risk classification — not independently verified in this pass).
- **Industry condition:** Higher-risk uses (hospitals, factories, hotels, malls) face stricter requirements.
- **State condition:** Administered under respective **State Fire Service Acts/Rules**, layered on top of the national **National Building Code (NBC), 2016** framework — implementation and exact thresholds vary by state.
- **Geographic condition:** Tied to the physical premises and its building classification.
- **Mandatory/Optional:** Mandatory for the covered premises categories.
- **Application procedure:** Application to the state Fire Service Department with building plans and fire-safety installation details; inspection required.
- **Renewal/update requirements:** Periodic renewal required (state-specific periodicity — commonly annual, not exhaustively confirmed in this pass).
- **Cancellation:** Not independently verified in this pass.
- **Official portal:** State-specific (individual State Fire Service Department portals).
- **Governing Act/Rules:** National Building Code of India, 2016 (national standard-setting); respective State Fire Service Acts/Rules; local municipal bye-laws.
- **Official sources:** [ImarcEngineering — How to Obtain a Fire NOC in India (T4)](https://www.imarcengineering.com/blog/how-to-obtain-a-fire-noc-in-india); [Lawrbit — State-wise Fire Safety Certificate Guide (T4)](https://www.lawrbit.com/ehs/obtain-fire-safety-certificate-noc-india-state-wise/).

## 18. Pollution Control Board Consent (CTE/CTO)

- **Purpose:** Environmental clearance regulating establishment (CTE) and ongoing operation (CTO) of industrial units, under the Water and Air Acts.
- **Authority:** State Pollution Control Board (SPCB) / Central Pollution Control Board (CPCB) for certain categories.
- **Who needs it:** Industrial units classified in the Red, Orange, or Green pollution categories.
- **Applicability conditions:** CPCB classifies **257 industrial sectors** by Pollution Index into **Red (63 sectors, e.g., steel, chemicals, paper, distilleries, electroplating)**, **Orange (91 sectors, e.g., food processing, plastics, leather, pharma, printing)**, **Green (65 sectors, e.g., textile weaving, garments, packaging, light engineering)**, and **White (38 sectors, e.g., IT/ITeS, education, hospitality — minimal/no process emissions)**. [CyrilAmarchandBlogs / TaxTMI — CTE/CTO overview (T4)](https://www.taxtmi.com/article/detailed?id=15424)
- **Entity types affected:** All entity types operating a Red/Orange/Green-classified industrial unit.
- **Turnover threshold:** None.
- **Employee threshold:** None.
- **Industry condition:** **This registration is fundamentally industry-classification-driven** — the Red/Orange/Green/White categorization is the core applicability determinant.
- **State condition:** Administered by the relevant State Pollution Control Board (or Pollution Control Committee for UTs); some categories fall to CPCB directly.
- **Geographic condition:** Tied to the physical location/state of the industrial unit; certain ecologically sensitive zones may impose additional restrictions (not independently verified in this pass).
- **Exemptions:** **White category industries are exempt from CTE/CTO** entirely, given negligible environmental impact.
- **Mandatory/Optional:** Mandatory for Red/Orange/Green categories; not applicable to White.
- **Application procedure:** **CTE** (pre-construction) via **Form I**, with project/pollution-control-measure details, before construction begins; **CTO** (post-construction) via **Form II**, after verification of CTE compliance, performance testing, and (where relevant) hazardous-waste authorization.
- **Renewal/update requirements:** CTE is valid for **5 years**, extendable by 2 years on request; CTO renewal frequency is risk-tiered — **Red category renews more frequently than Orange or Green**.
- **Cancellation:** Not independently verified in this pass — presumably surrendered on unit closure with a closure/decommissioning process, but not confirmed.
- **Official portal:** State-specific SPCB portals (e.g., individual state Pollution Control Board online consent-management systems).
- **Governing Act/Rules:** Water (Prevention and Control of Pollution) Act, 1974; Air (Prevention and Control of Pollution) Act, 1981; Environment (Protection) Act, 1986.
- **Official sources:** [TaxTMI — CTE and CTO Under Indian Environmental Laws (T4)](https://www.taxtmi.com/article/detailed?id=15424); [Spans Envirotech — CPCB Consent to Establish Guide (T4)](https://spans.co.in/knowledge/cpcb-consent-to-establish-guide/).

## 19. Legal Metrology Registration/Licence

- **Purpose:** Regulates weights, measures, and pre-packaged commodity declarations to protect consumers from short-weighting/mislabeling.
- **Authority:** Controller of Legal Metrology (state-level, under the central Department of Consumer Affairs framework).
- **Who needs it:** Manufacturers, repairers, and dealers of weights/measures (licence); anyone pre-packing or importing a commodity for sale (registration under the Packaged Commodities Rules).
- **Applicability conditions:** Two distinct triggers: **(a)** any manufacture, repair, or dealing in weighing/measuring instruments requires a licence under Rule 11(1), Legal Metrology (General) Rules, 2011; **(b)** any pre-packing or import of a commodity for sale, distribution, or delivery requires registration under the Legal Metrology (Packaged Commodities) Rules, 2011, with mandatory declarations (net weight/volume/length, MRP, manufacture/packaging date, etc.) on the package. [RegisterKaro — Legal Metrology Act (T4)](https://www.registerkaro.in/post/legal-metrology-act)
- **Entity types affected:** All entity types engaged in either trigger activity.
- **Turnover threshold:** None.
- **Employee threshold:** None.
- **Industry condition:** Manufacturing/dealing in weighing-measuring instruments, or pre-packaging any commodity for sale — broad, covers food, consumer products, export goods, etc.
- **State condition:** Licensing is administered state-by-state via the state Controller of Legal Metrology.
- **Geographic condition:** None beyond the state-administered licensing structure.
- **Mandatory/Optional:** Mandatory once either trigger applies.
- **Application procedure:** Application to the state Controller of Legal Metrology; instruments must additionally be periodically verified at a government-approved test centre before use.
- **Renewal/update requirements:** Licences (for manufacturers/repairers/dealers) require **annual renewal**.
- **Cancellation:** Surrender application to the Controller on cessation of the licensed activity — specific procedure not independently verified in this pass.
- **Official portal:** State-specific (e.g., individual state Legal Metrology Department portals — no single national portal identified in this pass).
- **Governing Act/Rules:** Legal Metrology Act, 2009 (in force since 1 March 2011, replacing the Standards of Weights and Measures Act, 1976 and its Enforcement Act, 1985); Legal Metrology (General) Rules, 2011; Legal Metrology (Packaged Commodities) Rules, 2011.
- **Official sources:** [RegisterKaro — Legal Metrology Act (T4)](https://www.registerkaro.in/post/legal-metrology-act); [Government of Meghalaya — Legal Metrology FAQs (T2)](https://megweights.gov.in/faqs.html).

## 20. BIS Certification (ISI/CRS)

- **Purpose:** Certifies that a product conforms to the relevant Indian Standard, for consumer safety, public interest, and (where mandated) legal market access.
- **Authority:** Bureau of Indian Standards (BIS).
- **Who needs it:** Manufacturers/importers of products falling under a Quality Control Order (QCO); otherwise, certification is voluntary.
- **Applicability conditions:** BIS certification is **generally voluntary**, but the Central Government can make it **compulsory via a Quality Control Order (QCO) under Sec. 16, BIS Act** for reasons of public interest, health/safety, environmental protection, prevention of unfair trade practice, or national security. As of March 2025, **187 QCOs covering 679+ product categories** were in force. [India Briefing — BIS Certification Primer (T4)](https://www.india-briefing.com/news/bis-certification-in-india-a-brief-primer-35776.html/)
- **Entity types affected:** All entity types manufacturing or importing a QCO-covered product.
- **Turnover threshold:** None.
- **Employee threshold:** None.
- **Industry condition:** **This registration is fundamentally product-classification-driven** — applicability depends entirely on whether the specific product is QCO-notified, not on the manufacturer's industry/size generally.
- **State condition:** None — central certification.
- **Geographic condition:** Regulated products **cannot be manufactured, sold, or imported into India** without certification, once QCO-notified.
- **Two schemes:** **Scheme I (ISI Mark)** — factory-audited licence authorizing the ISI mark on conforming products; **Scheme II (Compulsory Registration Scheme/CRS)** — primarily for electronics/IT/lighting products, self-declaration after lab testing, no factory audit required.
- **Mandatory/Optional:** Mandatory only for QCO-notified products; voluntary otherwise.
- **Application procedure:** Application to BIS for the relevant scheme (ISI licence application with factory audit, or CRS self-declaration with lab test report).
- **Renewal/update requirements:** BIS licences require periodic renewal (periodicity not independently verified in this pass).
- **Cancellation:** Surrender/cancellation application to BIS on product discontinuation — specific procedure not independently verified in this pass.
- **Official portal:** [bis.gov.in](https://www.bis.gov.in).
- **Governing Act/Rules:** Bureau of Indian Standards Act, 2016; product-specific Quality Control Orders.
- **Official sources:** [BIS — Product Certification Overview (T1/T2, primary)](https://www.bis.gov.in/product-certification/product-certification-overview/?lang=en); [BIS — Products under Compulsory Certification (T1/T2, primary)](https://www.bis.gov.in/product-certification/products-under-compulsory-certification/?lang=en).

## 21. Trademark Registration

- **Purpose:** Grants statutory exclusive rights to use a brand name, logo, or mark in connection with specified goods/services, and the ability to legally prevent others from using a confusingly similar mark.
- **Authority:** Trade Marks Registry, under the Controller General of Patents, Designs and Trade Marks (CGPDTM).
- **Who needs it:** Any business wanting exclusive, enforceable statutory rights over its brand (not required to simply operate a business — common-law "passing off" protection exists even without registration, though registration is far stronger).
- **Applicability conditions:** Purely elective — any entity or individual may apply.
- **Entity types affected:** All entity types (and individuals).
- **Turnover threshold:** None.
- **Employee threshold:** None.
- **Industry condition:** Applicant selects from **45 classes** (Fourth Schedule, Trade Marks Rules) corresponding to their goods/services; protection is class-specific, not automatically all-encompassing.
- **State condition:** None — central registration valid pan-India.
- **Geographic condition:** None (India-wide protection; separate filings needed for protection in other countries).
- **Mandatory/Optional:** Optional to register at all — but **once registered, renewal is compulsory** to keep the mark alive (it is not itself an "optional" ongoing step after the initial choice to register).
- **Application procedure:** Filed with the Trade Marks Registry (online via the IP India portal), specifying the mark, class(es), and applicant details; examined, published for opposition, then registered if unopposed/opposition resolved in the applicant's favour.
- **Renewal/update requirements:** Initial validity is **10 years** from registration (Sec. 25); renewal application can be filed up to **1 year before expiry**, with a **6-month grace period** after expiry (with a surcharge) before the mark lapses. [SSRana — Trademark Renewal in India (T4)](https://ssrana.in/ip-laws/trademarks-in-india/trademark-renewal-in-india/)
- **Cancellation:** Can be cancelled/removed for non-use (rectification proceedings) or allowed to lapse by non-renewal; can also be voluntarily surrendered.
- **Official portal:** [ipindia.gov.in](https://ipindia.gov.in) (IP India — Trade Marks).
- **Governing Act/Rules:** Trade Marks Act, 1999 (registration procedure: Secs. 18–24; validity/renewal: Sec. 25); Trade Marks Rules, 2017.
- **Official sources:** [BananaIP — Trademark Registration Process India (T4)](https://www.bananaip.com/intellepedia/trademark-registration-process-india-steps-classes-renewal/); [SSRana — Trademark Renewal in India (T4)](https://ssrana.in/ip-laws/trademarks-in-india/trademark-renewal-in-india/).

## 22. FCRA Registration

- **Purpose:** Authorizes an eligible non-profit entity to receive and utilize foreign contributions, under government oversight designed to track foreign funding of Indian civil-society activity.
- **Authority:** Ministry of Home Affairs (MHA).
- **Who needs it:** Societies, Trusts, and Section 8 Companies (per `ENTITY_TYPES.md` §7/§9/§10) wanting to receive money, articles, or securities from a foreign source.
- **Applicability conditions:** No receipt of foreign contribution is permitted without FCRA registration or prior permission. Eligibility for registration requires the association to be **registered under an existing statute** (Societies Registration Act 1860, Indian Trusts Act 1882, or Sec. 8 of the Companies Act 2013), to have **existed for at least 3 years**, and to have **spent a minimum of ₹15 lakh on its core activities** (excluding administrative expenditure) over the preceding 3 years. [NGO Guide — FCRA Registration Procedure (T4)](https://www.ngoguide.net/post/foreign-contribution-regulation-act-fcra-registration-procedure-for-ngo-s) Newer/younger entities not meeting the 3-year/₹15-lakh bar can instead apply for **case-by-case "prior permission"** rather than full registration.
- **Entity types affected:** Societies, Trusts, Section 8 Companies specifically — **not** applicable to for-profit entity types (proprietorship, ordinary partnership, LLP, Pvt/Public Ltd company) in their ordinary business capacity.
- **Turnover threshold:** Not turnover-gated in the commercial sense, but the ₹15-lakh-over-3-years core-activity spend is a comparable eligibility gate.
- **Employee threshold:** None directly (though "key functionaries" must provide Aadhaar per recent amendments — a governance requirement, not a headcount threshold).
- **Industry condition:** Non-profit/charitable/religious/social-welfare activity — the domain in which Societies/Trusts/Sec. 8 companies operate.
- **State condition:** None — central registration/administration.
- **Geographic condition:** None specific to the registration itself (though funds must flow through a **single designated FCRA bank account**, reported as State Bank of India's New Delhi Main Branch — not independently re-verified in this pass).
- **Mandatory/Optional:** Mandatory before receiving any foreign contribution — no exceptions.
- **Application procedure:** Online application to the MHA via the FCRA portal, with organizational documents, activity reports, and financial statements evidencing the eligibility criteria above.
- **Renewal/update requirements:** Registration requires **periodic renewal** (reported as every 5 years — not independently re-confirmed against the primary Act/Rules in this pass); mandatory **annual electronic returns** disclosing foreign contributions received; public disclosure requirements.
- **Cancellation:** MHA can **suspend or cancel** registration for non-compliance (e.g., misuse of funds, non-filing of returns, breach of permitted-use conditions); recent amendments also restrict sub-granting of foreign contributions to other entities and cap administrative expenses.
- **Official portal:** [fcraonline.nic.in](https://fcraonline.nic.in).
- **Governing Act/Rules:** Foreign Contribution (Regulation) Act, 2010; Foreign Contribution (Regulation) Rules.
- **Official sources:** [fcraonline.nic.in — FAQ: Introduction to FCRA (T1/T2, primary)](https://fcraonline.nic.in/home/PDF_Doc/fc_faq_04102022.pdf); [PIB — FCRA Factsheet (T2)](https://www.pib.gov.in/FactsheetDetails.aspx?Id=150789&reg=48&lang=2).

## 23. RCMC (Registration-cum-Membership Certificate)

- **Purpose:** Certifies an exporter's membership with the relevant Export Promotion Council/Commodity Board, as a precondition for claiming Foreign Trade Policy benefits, incentives, and export authorizations.
- **Authority:** The relevant Export Promotion Council (EPC) or Commodity Board for the exporter's product category (26 EPCs and 9 commodity boards exist), coordinated via DGFT.
- **Who needs it:** Exporters wanting to claim benefits/concessions under the Foreign Trade Policy, or apply for specified export authorizations.
- **Applicability conditions:** Required by **any firm applying for an authorization to import/export or seeking any benefit/concession under the Foreign Trade Policy**; not required simply to export without claiming such benefits. Requires an **active IEC** as a precondition. [Razorpay — RCMC Certificate (T4)](https://razorpay.com/blog/rcmc-certificate/)
- **Entity types affected:** All entity types engaged in export, that wish to claim FTP benefits.
- **Turnover threshold:** None.
- **Employee threshold:** None.
- **Industry condition:** Product-category-driven — the applicant registers with the EPC/Commodity Board corresponding to its specific product line.
- **State condition:** None — central/product-category registration.
- **Geographic condition:** None specific to the registration.
- **Mandatory/Optional:** Mandatory only if the exporter wants to claim FTP benefits/incentives; not mandatory to export as such.
- **Application procedure:** Online, via the DGFT e-RCMC system, requiring an active/updated IEC profile and a linked Digital Signature Certificate or Aadhaar e-Signature.
- **Renewal/update requirements:** Valid for **5 financial years**, running from 1 April of the issuing year to 31 March 5 years later, unless otherwise specified; renewal required at expiry.
- **Cancellation:** Surrender/non-renewal on cessation of export activity or benefit-claim needs.
- **Official portal:** [dgft.gov.in — e-RCMC](https://www.dgft.gov.in/CP/?opt=e-rcmc).
- **Governing Act/Rules:** Foreign Trade (Development & Regulation) Act, 1992; Foreign Trade Policy (RCMC provisions).
- **Official sources:** [DGFT — e-Registration Cum Membership Certificate (T1/T2, primary)](https://www.dgft.gov.in/CP/?opt=e-rcmc); [Razorpay — RCMC Certificate (T4)](https://razorpay.com/blog/rcmc-certificate/).

## 24. Drug Licence

- **Purpose:** Authorizes and regulates the manufacture, sale, distribution, and import of drugs and cosmetics, ensuring quality and safety standards.
- **Authority:** Dual structure — **Central Drugs Standard Control Organisation (CDSCO)** (new drug approval, clinical trials, standard-setting) and the **State Drug Control Authority/State Licensing Authority** (manufacture/sale licensing within the state).
- **Who needs it:** Any business manufacturing, selling, distributing, or importing drugs or cosmetics.
- **Applicability conditions:** No manufacture or sale of drugs/cosmetics is permitted without a licence from the appropriate licensing authority.
- **Entity types affected:** All entity types engaged in the drugs/cosmetics trade.
- **Turnover threshold:** None identified in this pass.
- **Employee threshold:** None identified in this pass.
- **Industry condition:** **Pharma/cosmetics-specific** — this is a sector license, not a general-business one.
- **State condition:** Manufacture/sale licensing is administered by the **State Licensing Authority**, so procedure/forms vary by state; new-drug approval and clinical trials remain centralized under CDSCO regardless of state.
- **Geographic condition:** Tied to the state of the manufacturing/sale premises for the state-licensed activities.
- **Mandatory/Optional:** Mandatory once triggered — no exemption identified in this pass.
- **Application procedure:** Application to the State Licensing Authority, which conducts document pre-verification and (per the Act/Rules) inspection of the manufacturing/sale premises before granting a licence.
- **Renewal/update requirements:** Periodic renewal required (periodicity not independently verified in this pass — flagged as an open item).
- **Cancellation:** State Licensing Authority can suspend/cancel for non-compliance (spurious, harmful, or mislabeled products); surrender process on business closure — not independently detailed in this pass.
- **Official portal:** [cdsco.gov.in](https://cdsco.gov.in) (central); State Drug Control Authority portals (state-specific, no single unified portal).
- **Governing Act/Rules:** Drugs and Cosmetics Act, 1940; Drugs and Cosmetics Rules, 1945.
- **Official sources:** [CDSCO — Cosmetics (T1/T2, primary)](https://cdsco.gov.in/opencms/opencms/en/Cosmetics/cosmetics/); [ClearTax — Drug License (T4)](https://cleartax.in/s/drug-license).

---

## Open items for dedicated follow-up research

Deliberately not chased further in this pass, per CLAUDE.md §16 — these belong to dedicated domain-level or state-level research:

1. **ESIC's 10-vs-20 employee threshold split by establishment category** — primary ESIC notification not pulled; current summary is T4-sourced only.
2. **State-by-state Shops & Establishments Act catalogue** (every state has its own Act, forms, and renewal cycle — only the general pattern was captured here).
3. **State-by-state Professional Tax and Labour Welfare Fund slabs/thresholds** — both are entirely state-conditional registrations; only the existence-pattern and a few example figures were captured.
4. **State-variant Contract Labour Act thresholds** (5–50 workers depending on state) — not exhaustively catalogued.
5. **IEC annual profile-update periodicity** — mentioned in passing by one source, not independently confirmed.
6. **Startup India DPIIT entity-type eligibility list** (Pvt Ltd/LLP/registered partnership/cooperative) — not cross-verified against the primary DPIIT notification; proprietorship/OPC exclusion should be double-checked before being encoded into rules.
7. **FCRA renewal periodicity and designated bank-account details** — reported as 5-yearly renewal and SBI New Delhi Main Branch respectively, neither independently re-confirmed against primary MHA/FCRA text in this pass.
8. **BIS, Legal Metrology, Factories Act, and Drug Licence renewal periodicities** — flagged individually above as not independently confirmed.
9. **GST-specific interaction with each of these registrations** (e.g., does holding an FSSAI licence, Trade Licence, etc. change GST registration obligations) — not explored; each registration was researched independently per CLAUDE.md's modularity principle (§16).
10. This file, like `ENTITY_TYPES.md`, should be reconciled against `MASTER_QUESTION_BANK.md` once populated, and cross-linked once individual `02_extracted_knowledge/` procedure files exist for each registration's detailed application process.

## Next step

`RESEARCH_STATUS.md` updated to reflect this pass. Recommend prioritizing dedicated procedure-level research (`02_extracted_knowledge/`) for the highest-frequency registrations first — PAN, GST, TAN, Shops & Establishments, Professional Tax, EPFO, ESIC, and Udyam are likely to be relevant to the largest share of MyCA's target SME users.
