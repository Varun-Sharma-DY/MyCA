# Entity Types

Purpose: Catalog of legally recognized Indian business entity types against which compliance obligations will be mapped. This establishes **who the business legally is** before any procedure-level research (GST, TDS, MCA filings, etc.) is attached to it.

Researched per the protocol in [`CLAUDE.md`](../../CLAUDE.md). This is a **master, cross-cutting file** (not tied to a single domain), so — consistent with CLAUDE.md §9's instruction to avoid unnecessary duplication — source provenance is recorded inline per entity below rather than in a separate `01_raw_sources/` folder.

---

## How to read this file

- **Verification status** (per entity): where each entity's research currently sits per CLAUDE.md §8.
- **Sources**: every source is tagged with its tier per `SOURCE_HIERARCHY.md` (T1 = primary legislation, T2 = official government portal, T3 = statutory/professional body, T4 = professional educational source, T5 = general secondary).
- Nothing here should be treated as final legal advice. Rates, thresholds, and form numbers are exactly the kind of detail that changes with each Finance Act / MCA notification — see the critical note below before relying on any figure.

## ⚠️ Critical time-sensitive note: Income-tax Act, 2025

Research (2026-08-21) surfaced a fact that affects **every entity type's "Income-tax treatment" section below**: the **Income-tax Act, 1961 has been replaced by the Income-tax Act, 2025** (Act No. 30 of 2025, assented 21 August 2025), effective **1 April 2026**. The new Act restructures ~800 sections into 536 sections across 23 chapters — e.g., Sec. 44AB (tax audit) becomes Sec. 63; Sec. 80C becomes Sec. 123; Secs. 11/12A/80G (charitable entities) are consolidated into a single chapter. Rates, deductions and exemptions are reported as substantively unchanged — this is a renumbering/simplification exercise, not a policy overhaul — but income earned up to 31 March 2026 is still assessed under the 1961 Act (first return under the new Act's numbering is only filed in 2027, for Tax Year 2026‑27). [Source: mstock — Income Tax Act 2025 (T4)](https://www.mstock.com/articles/income-tax-act-2025), [Mondaq — From 1961 to 2025 (T4)](https://www.mondaq.com/india/capital-gains-tax/1764908/from-1961-to-2025-what-taxpayers-need-to-know-as-the-new-income-tax-act-replaces-the-old-law-from-fy-2026-27), [Income Tax Dept — FAQs on Interplay and Transition (T2, primary)](https://www.incometaxindia.gov.in/documents/81799/11848482/FAQs-on-Interplay-and-Transition.pdf/05f80c1a-073c-a5d7-fb6f-55509242be53?t=1774082865717), [incometaxindia.gov.in — Income-tax Act 2025 as amended by FA 2026 (T1, primary text)](https://www.incometaxindia.gov.in/documents/d/guest/income_tax_act_2025_as_amended_by_fa_act_2026-pdf)

**Implication for this knowledge base:** below, I cite the old (1961 Act) section numbers where that's what the secondary sources discuss (they are still in everyday professional use during the transition), but flag the Act itself as superseded. A dedicated `income_tax` domain research pass should build the authoritative old-section → new-section mapping before any `04_rules/` logic is written — do not hardcode 1961 section numbers into rules without checking this first. Logged as an open item in `RESEARCH_STATUS.md`.

---

## Table of contents

1. [Sole Proprietorship](#1-sole-proprietorship)
2. [Partnership Firm](#2-partnership-firm)
3. [Limited Liability Partnership (LLP)](#3-limited-liability-partnership-llp)
4. [One Person Company (OPC)](#4-one-person-company-opc)
5. [Private Limited Company](#5-private-limited-company)
6. [Public Limited Company](#6-public-limited-company)
7. [Section 8 Company](#7-section-8-company)
8. [Hindu Undivided Family (HUF)](#8-hindu-undivided-family-huf)
9. [Trusts (Private & Public/Charitable)](#9-trusts-private--publiccharitable)
10. [Societies](#10-societies)
11. [Cooperative Societies](#11-cooperative-societies)
12. [Foreign Company — Branch / Liaison / Project Office](#12-foreign-company--branch--liaison--project-office)

---

## 1. Sole Proprietorship

**Verification status:** SUPPORTED (consistent across multiple T4 sources; no single dedicated central statute — see below)

- **Legal structure:** Not a separate legal entity — the proprietor *is* the business. No limited liability; the individual is personally liable for all business debts and obligations.
- **Governing legislation:** No single dedicated Act. Operates under general law (Indian Contract Act, applicable tax/GST/labour statutes) plus whichever registrations it opts into (Shops & Establishments Act of the state, GST Act, MSME/Udyam framework). Sole proprietorship is thus a *default* status, not a statutorily created one.
- **Formation authority:** None required to "form" it — it exists the moment an individual starts a business. Optional registrations (GST, Shops & Establishment, Udyam/MSME, professional/trade licences) are obtained from their respective state/central authorities as applicable.
- **Registration identifiers:** No unique entity identifier. Identified by the proprietor's own PAN and Aadhaar; may additionally hold a GSTIN (if GST-registered) and/or a Udyam Registration Number (if MSME-registered).
- **PAN requirement:** No separate PAN — the proprietor's personal PAN is used for the business in all filings, banking, and registrations. [IndiaFilings — GST Registration for Proprietorship (T4)](https://www.indiafilings.com/learn/gst-registration-for-proprietorship)
- **TAN applicability:** Required only if the proprietorship is liable to deduct TDS/collect TCS (e.g., on contractor/professional payments above prescribed limits) — same universal trigger as any other deductor under Sec. 203A. [TaxBuddy — Who Needs TAN (T4)](https://www.taxbuddy.com/blog/who-needs-tan-registration-before-deducting-tax-at-source)
- **GST applicability:** Same national thresholds as any other entity — mandatory once aggregate turnover exceeds ₹40 lakh (goods, normal-category states) / ₹20 lakh (services, normal-category states); lower thresholds (₹20 lakh goods / ₹10 lakh services) apply in special-category states. [ClearTax — GST Registration Threshold Limits (T4)](https://cleartax.in/s/gst-registration-limits-increased)
- **Income-tax treatment:** Taxed as the individual proprietor, at the applicable individual slab rates — there is no separate "proprietorship" tax rate or return; business income is reported under "Profits and Gains of Business or Profession" in the proprietor's own ITR.
- **MCA applicability:** None — proprietorships are not registered with or regulated by the MCA.
- **Audit requirements:** Tax audit under Sec. 44AB (old Act numbering) triggers at business turnover > ₹1 crore (₹10 crore if cash receipts/payments ≤5% of transactions) or professional gross receipts > ₹50 lakh. No statutory/company-style audit exists for this form. [IndiaFilings — Income Tax Audit Limit (T4)](https://www.indiafilings.com/learn/income-tax-audit-limit)
- **Annual compliance:** Proprietor's individual ITR (business income included); GST returns if registered; TDS returns if TAN-registered. No ROC or entity-level annual filing exists.
- **Key responsible persons:** The proprietor alone — full personal liability, no distinction between business and personal assets.
- **Closure mechanism:** No formal dissolution filing exists (unlike a company/LLP). Practically: cancel GST registration if held, close business bank accounts, settle outstanding tax dues, surrender any trade/Shops & Establishment licence, file a final return for the closing year. [TaxAJ — How to Close Proprietorship Firm (T4)](https://www.taxaj.com/close-proprietorship-firm)
- **Official sources:** No single official source exists because this is not a creature of statute; the above synthesizes CBIC GST rules (T2-derived via T4 summaries) and Income Tax Department individual-taxpayer treatment.

---

## 2. Partnership Firm

**Verification status:** SUPPORTED

- **Legal structure:** An unincorporated association of two or more persons who agree to share profits of a business. Partners have unlimited joint and several personal liability. Not a separate legal person distinct from its partners (contrast with LLP).
- **Governing legislation:** **Indian Partnership Act, 1932**. [Bare Act — mca.gov.in (T1)](https://www.mca.gov.in/Ministry/actsbills/pdf/Partnership_Act_1932.pdf), [Bare Act — indiacode.nic.in (T1)](https://cdn.s3waas.gov.in/s3f79921bbae40a577928b76d2fc3edc2a/uploads/2018/05/2018053152.pdf)
- **Formation authority:** State-level **Registrar of Firms**. Registration under the Act is **optional, not compulsory** — a firm can operate unregistered, but Sec. 69 of the Act bars an unregistered firm (or its partners) from suing to enforce contractual rights, which makes registration a practical necessity. [Government of Assam — Registration of Partnership Firm (T2)](https://rfsfinance.assam.gov.in/how-to/registration-of-partnership-firm)
- **Registration identifiers:** If registered, a Registration Number issued by the state Registrar of Firms under Sec. 58/Form I; separately, the firm holds its own PAN (distinct from partners' PANs).
- **PAN requirement:** Mandatory — the firm applies for its own PAN, separate from each partner's individual PAN.
- **TAN applicability:** Required if the firm deducts TDS/collects TCS.
- **GST applicability:** Same national turnover thresholds as any other entity (₹40 lakh / ₹20 lakh, or lower in special-category states). [ClearTax — GST Registration Threshold Limits (T4)](https://cleartax.in/s/gst-registration-limits-increased)
- **Income-tax treatment:** Firms (and LLPs) are taxed at a **flat 30%** rate on total income (not slab-based), plus 12% surcharge if income exceeds ₹1 crore, plus 4% health & education cess. Partner remuneration/interest is deductible by the firm subject to Income Tax Act limits (old Sec. 40(b)) and then taxed in the partners' hands. [incometax.gov.in — Partnership Firm/LLP for AY 2026-27 (T2)](https://www.incometax.gov.in/iec/foportal/help/partnership-firm-llp), [Taxmann — Tax Rates, Surcharge, Cess AY 2025-26/2026-27 (T4)](https://www.taxmann.com/post/blog/tax-rates-surcharge-cess) — subject to the Income-tax Act 2025 transition noted above.
- **MCA applicability:** None — partnership firms are registered with the state Registrar of Firms, not the MCA/ROC.
- **Audit requirements:** Tax audit under Sec. 44AB at the same thresholds as a proprietorship (>₹1 crore business turnover, or >₹10 crore with ≤5% cash transactions; >₹50 lakh for professional receipts). No independent "statutory audit" regime exists for firms as such. [IndiaFilings — Income Tax Audit Limit (T4)](https://www.indiafilings.com/learn/income-tax-audit-limit)
- **Annual compliance:** Firm's own ITR (Form ITR-5); GST returns if registered; TDS/TCS returns if TAN-registered; no ROC filings.
- **Key responsible persons:** All partners (unlimited personal liability, jointly and severally); the partnership deed governs internal roles, profit-sharing, and authority.
- **Closure mechanism:** Dissolution per the partnership deed or by mutual agreement/court order under the Indian Partnership Act's dissolution provisions; intimation to the Registrar of Firms (if registered); GST/TAN cancellation; final ITR for the dissolution year.
- **Official sources:** [mca.gov.in — Indian Partnership Act 1932 text (T1)](https://www.mca.gov.in/Ministry/actsbills/pdf/Partnership_Act_1932.pdf); state Registrar of Firms portals (T2); [incometax.gov.in (T2)](https://www.incometax.gov.in/iec/foportal/help/partnership-firm-llp).

---

## 3. Limited Liability Partnership (LLP)

**Verification status:** SUPPORTED

- **Legal structure:** A hybrid — a body corporate with **perpetual succession and separate legal personality** (like a company), but taxed and internally governed more like a partnership. Partners' liability is limited to their agreed contribution, except in cases of fraud.
- **Governing legislation:** **Limited Liability Partnership Act, 2008** and the **LLP Rules, 2009**.
- **Formation authority:** Registered with the **MCA**, via the Registrar of Companies acting as Registrar of LLPs.
- **Registration identifiers:** **LLPIN** (LLP Identification Number), assigned on incorporation. [IndiaFilings — LLP Audit Applicability (T4)](https://www.indiafilings.com/learn/llp-audit-applicability)
- **PAN requirement:** Mandatory, in the LLP's own name.
- **TAN applicability:** Required if the LLP deducts TDS/collects TCS.
- **GST applicability:** Same national turnover thresholds as any other entity.
- **Income-tax treatment:** Same as a partnership firm — flat **30%** on total income, +12% surcharge above ₹1 crore, +4% cess. LLPs (unlike firms) are also subject to Alternate Minimum Tax provisions in specified circumstances. [incometax.gov.in — Partnership Firm/LLP for AY 2026-27 (T2)](https://www.incometax.gov.in/iec/foportal/help/partnership-firm-llp) — subject to the Income-tax Act 2025 transition noted above.
- **MCA applicability:** Yes — full MCA/ROC filing regime (distinct forms from companies; see below).
- **Audit requirements:** Statutory audit under **Sec. 34(4) LLP Act 2008 read with Rule 24(8), LLP Rules 2009**, triggered only if turnover exceeds **₹40 lakh** OR contribution exceeds **₹25 lakh** in a financial year — i.e., audit is threshold-based, not automatic like a company. Auditor must be appointed by the Designated Partners within 30 days of incorporation (first year) or before each financial year-end thereafter. [IndiaFilings — LLP Audit Applicability (T4)](https://www.indiafilings.com/learn/llp-audit-applicability), [Patron Accounting — LLP Statutory Audit (T4)](https://www.patronaccounting.com/statutory-audit-llp)
- **Annual compliance:** **Form 11** (Annual Return — partners, contributions, changes during the year) due within 60 days of financial year close (by **30 May**); **Form 8** (Statement of Account & Solvency) due within 30 days of the expiry of six months from FY close (by **30 October**). Both are mandatory even with zero business activity. Plus the LLP's own ITR. [ClearTax — Form 11 LLP Annual Returns (T4)](https://cleartax.in/s/form-11-llp-annual-returns), [IndiaFilings — LLP Form 8 (T4)](https://www.indiafilings.com/learn/llp-form-8-statement-of-account-solvency)
- **Key responsible persons:** **Designated Partners** (minimum two), who bear statutory/compliance responsibility. Each must hold a DIN (the DPIN identifier has been merged into the DIN system — no new DPINs are issued; a person without a DIN gets one via the incorporation/appointment e-form). [LegalWiz — DPIN for LLPs (T4)](https://www.legalwiz.in/blog/designated-partner-identification-number-dpin-for-llps)
- **Closure mechanism:** **Form 24** (striking off, under Rule 37 LLP Rules 2009) for a defunct LLP with nil assets/liabilities and no business in the past year — the LLP equivalent of a company's STK-2; or formal **voluntary winding up** where there are assets/liabilities to settle. [IncorpX — Close or Strike Off an LLP (T4)](https://www.incorpx.io/guide/how-to-close-or-strike-off-llp-in-india)
- **Official sources:** LLP Act 2008 and LLP Rules 2009 (T1, via [ibclaw.in text](https://ibclaw.in/llp-rules-2009/)); [mca.gov.in — Disclosure, Audit and Filing Requirements (T2)](https://www.mca.gov.in/MinistryV2/disclosureauditandfilingrequirements.html).

---

## 4. One Person Company (OPC)

**Verification status:** SUPPORTED

- **Legal structure:** A private company with a **single member**, who must be an Indian citizen and resident (≥182 days in India in the preceding financial year). Full separate legal personality and limited liability, like any company. Must nominate a nominee who becomes member on the sole member's death/incapacity.
- **Governing legislation:** **Companies Act, 2013** (OPC provisions primarily Sec. 2(62), Sec. 3, Sec. 122).
- **Formation authority:** MCA / Registrar of Companies (ROC), via SPICe+ incorporation.
- **Registration identifiers:** **CIN** (Company Identification Number, with a code segment denoting OPC status).
- **PAN requirement:** Mandatory, company PAN.
- **TAN applicability:** Required if deducting TDS/collecting TCS.
- **GST applicability:** Same national turnover thresholds as any other entity.
- **Income-tax treatment:** Taxed as a **domestic company** — 25% if prior-year turnover ≤ ₹400 crore, else 30% (plus applicable surcharge/cess); companies can also elect concessional regimes (e.g., the erstwhile Sec. 115BAA-type option) subject to conditions. [caalley.com — Income Tax Rates AY 2026-27 (T4)](https://www.caalley.com/cas-referencer/income-tax-rates-ay-2026-27-and-2025-26) — subject to the Income-tax Act 2025 transition noted above.
- **MCA applicability:** Yes, full company-law compliance, with OPC-specific simplifications (e.g., no requirement to hold an AGM).
- **Audit requirements:** **Mandatory statutory audit regardless of turnover** — every company incorporated under the Companies Act, 2013 must appoint a statutory auditor under **Sec. 139**, irrespective of size or activity. [ibclaw.in — Sec. 139 Appointment of Auditors (T4, citing T1 text)](https://ibclaw.in/section-139-of-the-companies-act-2013-appointment-of-auditors/)
- **Annual compliance:** Annual return in **Form MGT-7A** (the OPC-specific simplified variant, in use from FY 2020-21 onward) instead of the standard MGT-7; **AOC-4** for financial statements; ACTIVE company compliance filing; one director minimum, and non-filing marks the company "ACTIVE Non-compliant" under Sec. 12(9). [mca.gov.in — One Person Company FAQs (T2)](https://www.mca.gov.in/content/mca/global/en/help-faq/faqs/company-services/incorporation/one-person-company.html)
- **Key responsible persons:** The sole member/shareholder; the nominee; minimum one director (can be the same person as the member).
- **Closure mechanism:** Same as any company — voluntary strike-off via **Form STK-2** (Sec. 248) if defunct/inactive for two financial years with no liabilities, or formal winding up if assets/liabilities remain. Note: the earlier rule mandating conversion of an OPC to a private limited company on crossing ₹50 lakh paid-up capital or ₹2 crore average turnover was **removed** by the Companies (Incorporation) Second Amendment Rules, 2021 (effective 1 April 2021) — conversion is now voluntary only. [Vinod Kothari Consultants — MCA eases OPC conversion (T4)](https://vinodkothari.com/2021/02/mca-eases-the-requirement-for-setting-up-and-conversion-of-an-opc/)
- **Official sources:** [mca.gov.in — One Person Company (T2)](https://www.mca.gov.in/MinistryV2/onepersoncompany.html); [mca.gov.in — Companies Act 2013 full text (T1)](https://www.mca.gov.in/Ministry/pdf/CompaniesAct2013.pdf).

---

## 5. Private Limited Company

**Verification status:** SUPPORTED

- **Legal structure:** A separate legal entity with limited liability; shares are not freely transferable and cannot be offered to the public. Minimum 2, maximum 200 shareholders (Sec. 2(68)).
- **Governing legislation:** **Companies Act, 2013**.
- **Formation authority:** MCA/ROC, via SPICe+ incorporation.
- **Registration identifiers:** **CIN**.
- **PAN requirement:** Mandatory, company PAN.
- **TAN applicability:** Required if deducting TDS/collecting TCS.
- **GST applicability:** Same national turnover thresholds as any other entity.
- **Income-tax treatment:** Domestic company rates — 25% (turnover ≤ ₹400 crore in the relevant prior year) or 30%, plus surcharge (7% between ₹1–10 crore income, 12% above ₹10 crore) and 4% cess. [caalley.com (T4)](https://www.caalley.com/cas-referencer/income-tax-rates-ay-2026-27-and-2025-26) — subject to the Income-tax Act 2025 transition noted above.
- **MCA applicability:** Yes — the full compliance regime.
- **Audit requirements:** Mandatory statutory audit for every company regardless of turnover (Sec. 139); separately, tax audit under Sec. 44AB applies if business turnover exceeds the same monetary thresholds as any other assessee; **secretarial audit** additionally applies to companies crossing prescribed paid-up capital/turnover thresholds (not separately verified in this pass — flagged below).
- **Annual compliance:** **AOC-4** (financial statements, incl. balance sheet, P&L, cash flow if applicable, auditor's & board's reports) within 30 days of the AGM; **MGT-7** (annual return) within 60 days of the AGM; minimum 4 board meetings + 1 AGM per year; auditor appointment (Form ADT-1); Director KYC (DIR-3 KYC) annually. Both AOC-4 and MGT-7 attract a ₹100/day late fee with no cap, and 3 consecutive years of non-filing triggers director disqualification under Sec. 164(2) for 5 years. [myhq — Compliance Under Companies Act 2013 (T4)](https://myhq.in/blog/virtual-office/compliance-under-companies-act-2013/), [taxtmi — AOC-4 vs MGT-7 (T4)](https://www.taxtmi.com/article/detailed?id=14005)
- **Key responsible persons:** Minimum 2 directors, minimum 2 shareholders (can overlap); a **whole-time Company Secretary is mandatory only once paid-up share capital reaches ₹10 crore or more** (Sec. 203 read with Rule 8A, Companies (Appointment and Remuneration of Managerial Personnel) Rules 2014 — this threshold was raised from ₹5 crore in 2019/2020). Below that, CS appointment is optional. [Taxmann — SC dismisses plea on Rule 8A threshold (T4)](https://www.taxmann.com/post/blog/sc-dismisses-plea-challenging-rule-8a-amendment-on-the-increase-in-paid-up-capital-threshold-for-cs-appointment/)
- **Closure mechanism:** Voluntary strike-off via **Form STK-2** (Sec. 248) for a defunct/inactive company with no liabilities (2+ years inactivity), requiring board resolution + shareholder approval + ₹10,000 government fee, taking roughly 2–3 months; or formal winding up (voluntary or via NCLT/IBC) if assets/liabilities remain to be settled. [Ebizfiling — File Form STK-2 (T4)](https://ebizfiling.com/blog/file-stk-2-for-closing-a-company/)
- **Official sources:** [mca.gov.in — Companies Act 2013 (T1)](https://www.mca.gov.in/Ministry/pdf/CompaniesAct2013.pdf); [mca.gov.in — Annual e-Filing (T2)](https://www.mca.gov.in/MinistryV2/annualefiling.html).

---

## 6. Public Limited Company

**Verification status:** SUPPORTED

- **Legal structure:** A separate legal entity that **can** offer shares to the public and list on a stock exchange (though not all public companies are listed). Shares are freely transferable.
- **Governing legislation:** **Companies Act, 2013**; additionally **SEBI regulations** (Listing Obligations and Disclosure Requirements, etc.) if the company is listed — SEBI-specific rules not independently verified in this pass (flagged below).
- **Formation authority:** MCA/ROC.
- **Registration identifiers:** **CIN**.
- **PAN requirement:** Mandatory.
- **TAN applicability:** Required if deducting TDS/collecting TCS.
- **GST applicability:** Same national turnover thresholds as any other entity.
- **Income-tax treatment:** Domestic company rates — same structure as private limited companies (25%/30% + surcharge + cess), unaffected by public/private status itself.
- **MCA applicability:** Yes — the full compliance regime, plus enhanced governance requirements (independent directors, audit committee, etc. for larger/listed public companies — thresholds not independently verified in this pass).
- **Audit requirements:** Mandatory statutory audit under Sec. 139, same as any company; listed public companies face additional SEBI-mandated audit/disclosure requirements not verified in this pass.
- **Annual compliance:** Same core ROC filings as a private company (AOC-4, MGT-7, ADT-1, DIR-3 KYC), plus listed companies face quarterly financial disclosures and other SEBI/stock-exchange requirements (not independently verified in this pass).
- **Key responsible persons:** **Minimum 3 directors** (max 15 by default, extendable by special resolution) and **minimum 7 shareholders** (no statutory maximum, unlike private companies' 200-shareholder cap). Directors need a DIN; shareholders can be individuals, companies, or LLPs, but only individuals may serve as directors. [Registerkaro — Minimum & Maximum Directors in Public Company (T4)](https://www.registerkaro.in/post/minimum-and-maximum-directors-in-public-company)
- **Closure mechanism:** Same STK-2 strike-off or formal winding-up mechanisms as private companies, under Sec. 248 of the Companies Act — with additional SEBI/exchange delisting steps if listed (not independently verified in this pass).
- **Official sources:** [mca.gov.in — Companies Act 2013 (T1)](https://www.mca.gov.in/Ministry/pdf/CompaniesAct2013.pdf); SEBI regulations (not directly consulted this pass — flagged as an open item).

---

## 7. Section 8 Company

**Verification status:** SUPPORTED

- **Legal structure:** A company (private or public) incorporated for charitable, social, educational, religious, or similar non-commercial objects. Full separate legal personality with limited liability, but **profits cannot be distributed as dividends** — they must be applied toward the company's stated objects.
- **Governing legislation:** **Companies Act, 2013, Section 8**; income-tax exemption regime (Secs. 11/12A/12AB/80G of the Income-tax Act) runs alongside as a separate registration layer.
- **Formation authority:** MCA/ROC — requires a **special Section 8 licence** from the MCA in addition to normal incorporation; since SPICe+ integration (2019), the licence is issued at the same time as incorporation.
- **Registration identifiers:** **CIN** (with the Section 8 licence noted); separately, a **12A/12AB registration number** and, if applicable, an **80G registration number** from the Income Tax Department for tax-exemption/donor-deduction purposes.
- **PAN requirement:** Mandatory.
- **TAN applicability:** Required if deducting TDS/collecting TCS.
- **GST applicability:** Same national turnover thresholds apply *if the entity makes taxable supplies*. However, specific "charitable activities" (as defined) by an entity registered under Sec. 12AA/12AB of the Income-tax Act are **exempt** under **Notification No. 12/2017-Central Tax (Rate)** — e.g., specified healthcare, education for the disadvantaged, religious/spiritual advancement activities. Commercial activity or paid services outside that definition (e.g., renting property, services to businesses) remain taxable. [TaxGuru — GST on Charitable and Religious Trust (T4, citing Notification 12/2017 — T1 instrument)](https://taxguru.in/goods-and-service-tax/gst-charitable-religious-trust.html)
- **Income-tax treatment:** No inherent exemption merely from being a Section 8 company — exemption requires **separate registration under Sec. 12A/12AB** (income-tax registration is distinct from the Companies Act licence). No dividend distribution to members. Subject to the Income-tax Act 2025 transition noted above.
- **MCA applicability:** Yes — full company compliance (largely as for a private/public company), plus the additional Sec. 8 licence conditions.
- **Audit requirements:** Mandatory statutory audit under Sec. 139 (as any company); additionally, income-tax audit requirements attach once 12A-registered income exceeds prescribed thresholds (not independently verified in this pass — flagged as an open item).
- **Annual compliance:** Standard ROC filings (AOC-4, MGT-7/MGT-7A depending on structure) plus income-tax filings relevant to registered charitable entities (e.g., Form 10B/10BB audit reports where applicable — not independently verified in this pass).
- **Key responsible persons:** Directors (minimum 2 for a private-structured Section 8 company, 3 if public-structured) — no shareholders in the profit-distribution sense, though the company retains "members."
- **Closure mechanism:** Materially more complex than an ordinary company's strike-off. **Two-stage process:** (1) convert the Section 8 company into an ordinary company first — board/member approval, application to the **Regional Director in Form INC-18**, public notices, regulator intimation; (2) surrender/revoke the Section 8 licence via **Form INC-20** on Regional Director approval. Any remaining surplus/assets after settling liabilities must generally be **transferred to another Section 8 company with similar objects** — they cannot be distributed to members, consistent with the non-distribution licence condition. FCRA registration status, unspent CSR funds, and Income Tax clearance are typically checked before approval. [Mondaq — An Inoperative Section 8 Company: Practical Exit Options (T4)](https://www.mondaq.com/india/shareholders/1749218/an-inoperative-section-8-company-practical-exit-and-transition-options)
- **Official sources:** [mca.gov.in — Companies Act 2013, Sec. 8 (T1)](https://www.mca.gov.in/Ministry/pdf/CompaniesAct2013.pdf); GST Notification 12/2017-Central Tax (Rate) (T1, cited via T4 summaries — original CBIC text not independently pulled this pass).

---

## 8. Hindu Undivided Family (HUF)

**Verification status:** SUPPORTED

- **Legal structure:** Not incorporated under any companies/commercial statute. Recognized under **Hindu personal law** as a body of persons lineally descended from a common ancestor (Hindu, Jain, Sikh, or Buddhist families), including their wives and daughters. The Income Tax Act separately recognizes the HUF as a distinct taxable "person."
- **Governing legislation:** Uncodified Hindu law / Hindu Succession Act, 1956 (for succession/coparcenary matters — not independently verified section-by-section in this pass); recognized as a separate assessee under the Income-tax Act.
- **Formation authority:** None — an HUF arises automatically by operation of Hindu law (e.g., upon marriage/birth within an eligible family), not through registration with any government authority. It is formalized in practice via an **HUF deed** and by applying for a PAN in the HUF's name.
- **Registration identifiers:** No entity-registration identifier (no CIN/LLPIN equivalent) — identified solely by its own **PAN**.
- **PAN requirement:** Mandatory — the HUF must hold its own PAN, separate from the Karta's and other members' individual PANs, since it files its own return. [Finnovate — What is HUF (T4)](https://finnovate.in/learn/blog/what-is-huf-and-how-it-works-india)
- **TAN applicability:** Required if the HUF (e.g., running a business) deducts TDS/collects TCS.
- **GST applicability:** Same national turnover thresholds apply if the HUF carries on a business/supply of goods or services exceeding the limits — general GST rules, no HUF-specific carve-out identified in this pass.
- **Income-tax treatment:** Taxed as a **separate assessee** distinct from its individual members, with its own basic exemption slab, its own Section 80C-type deduction basket, and its own Section 87A rebate eligibility — this is the primary reason HUFs are used for family tax planning. Managed by the **Karta** (traditionally senior-most coparcener; courts, including the Delhi High Court, have upheld a woman's eligibility to be Karta). Subject to the Income-tax Act 2025 transition noted above. [Policybazaar / Finnovate (T4)](https://finnovate.in/learn/blog/what-is-huf-and-how-it-works-india)
- **MCA applicability:** None.
- **Audit requirements:** Same Sec. 44AB tax-audit thresholds as any other assessee, if the HUF carries on business/profession.
- **Annual compliance:** HUF's own ITR; GST returns if registered; TDS/TCS returns if TAN-registered.
- **Key responsible persons:** The **Karta** manages financial/legal affairs on behalf of all coparceners; coparceners hold a birthright interest in HUF property.
- **Closure mechanism:** Only via a full **partition** — Section 171 of the Income-tax Act (old numbering) governs recognition of partition for tax purposes. **Partial partition is not recognized** for tax purposes post-31 December 1978 (Sec. 171(9)) — the HUF continues to be assessed as if no partition occurred unless the partition is total. A **complete** partition requires an Assessing Officer's order under Sec. 171(3) accepting the claim and fixing the date of partition, after which the HUF's PAN is surrendered. Alternatively, an HUF ends if all coparceners die leaving no legal heirs. [TaxGuru — Dissolution of HUF (T4)](https://taxguru.in/income-tax/dissolution-huf.html)
- **Official sources:** Income-tax Department HUF guidance (T2, page referenced but not independently fetched this pass — [incometaxindia.gov.in/huf](https://www.incometaxindia.gov.in/huf) appeared as a dead/placeholder link in search results and should be re-verified); multiple consistent T4 summaries as cited above.

---

## 9. Trusts (Private & Public/Charitable)

**Verification status:** SUPPORTED, with a notable legal nuance flagged below

- **Legal structure:** A fiduciary arrangement where a trustee holds/manages property for the benefit of beneficiaries (private trust) or a charitable/public purpose (public/charitable trust). Legal personality is more limited than a company's — the trust operates through its trustees.
- **Governing legislation:** **Important nuance:** the **Indian Trusts Act, 1882 governs private trusts only** — it does *not* govern public/charitable trusts. Public charitable trusts instead fall under **state-specific Public Trusts Acts** (e.g., the Bombay/Maharashtra Public Trusts Act, administered via a state Charity Commissioner) where such state legislation exists, or otherwise operate via a registered trust deed under the Registration Act, 1908, plus the Income-tax Act's exemption framework. [Lawgist/Taxguru — Trust under Indian Trust Act 1882 (T4)](https://taxguru.in/corporate-law/trust-indian-trust-act-1882.html)
- **Formation authority:** For private trusts: registration of the trust deed with the local **Sub-Registrar** under the Registration Act, 1908. For public/charitable trusts in states with a Public Trusts Act: the state **Charity Commissioner**. Separately, for tax-exemption purposes: the **Income Tax Department** (Sec. 12A/12AB registration) and, for donor deductions, **Sec. 80G** registration.
- **Registration identifiers:** Trust deed registration number (Sub-Registrar or Charity Commissioner, state-specific — not standardized nationally); **12A/12AB registration number** and **80G registration number** (Income Tax Department); PAN.
- **PAN requirement:** Mandatory, in the trust's own name.
- **TAN applicability:** Required if the trust deducts TDS/collects TCS.
- **GST applicability:** General turnover thresholds apply for taxable supplies. However, **specific "charitable activities"** (as defined) carried out by a trust registered under Sec. 12AA/12AB of the Income-tax Act are **exempt** under **Notification No. 12/2017-Central Tax (Rate)** — covering specified categories such as: education/skill-development for disadvantaged groups, healthcare services, and activities for the advancement of religion/spirituality/yoga. Commercial activity (e.g., renting property, paid services to businesses) outside these categories remains taxable. [TaxGuru — GST on Charitable and Religious Trust (T4)](https://taxguru.in/goods-and-service-tax/gst-charitable-religious-trust.html)
- **Income-tax treatment:** Exemption on surplus income requires **Sec. 12A/12AB registration**; donors to a trust with **Sec. 80G** registration can claim a deduction of 50–100% of their contribution, depending on category. Registration under Sec. 12A is granted for a defined period (reported as 5 years) and requires renewal. Subject to the Income-tax Act 2025 transition noted above. [NGOExperts — 12A and 80G for Trust (T4)](https://ngoexperts.com/blogs/how-to-get-12a-and-80g-for-trust)
- **MCA applicability:** None — trusts are not MCA/ROC-registered entities.
- **Audit requirements:** Income-tax audit obligations attach under the Sec. 12A(1)(b)-type framework once income exceeds the prescribed threshold (specific current threshold not independently verified in this pass — flagged as an open item); separately, most state Public Trusts Acts/Charity Commissioner regimes impose their own audit requirements (state-specific, not independently verified in this pass).
- **Annual compliance:** Trust's ITR (with audit report where applicable, e.g., Form 10B/10BB — not independently verified this pass); GST returns if registered; state Charity Commissioner annual filings where applicable (state-specific).
- **Key responsible persons:** Trustee(s), as named in the trust deed; a managing/board of trustees for larger trusts.
- **Closure mechanism:** Governed by the trust deed's own dissolution clause where present; for public/charitable trusts under a state Public Trusts Act, dissolution typically requires Charity Commissioner involvement (state-specific — not independently verified in this pass). Not independently verified with the same depth as the company/LLP/society mechanisms above — **flagged for dedicated follow-up research.**
- **Official sources:** Indian Trusts Act 1882 (T1, private trusts only); state Public Trusts Acts (T1, where applicable — not independently pulled this pass); Income Tax Department 12A/80G guidance (T2, not independently fetched this pass); GST Notification 12/2017-CT(Rate) (T1, cited via T4 summaries).

---

## 10. Societies

**Verification status:** SUPPORTED

- **Legal structure:** A registered association of seven or more persons for a literary, scientific, charitable, or similar purpose. Separate legal personality distinct from members, though generally regarded as a "looser" structure than a company or Section 8 entity.
- **Governing legislation:** **Societies Registration Act, 1860** (a central Act, but several states have enacted their own amended versions/state-specific society laws — not independently catalogued state-by-state in this pass).
- **Formation authority:** State-level **Registrar of Societies**.
- **Registration identifiers:** Registration number/certificate issued by the state Registrar of Societies (state-specific format); PAN.
- **PAN requirement:** Mandatory, in the society's own name.
- **TAN applicability:** Required if the society deducts TDS/collects TCS.
- **GST applicability:** General turnover thresholds apply for taxable supplies; the same charitable-activity exemption under Notification 12/2017-CT(Rate) can apply if the society is separately 12AA/12AB-registered and its activities fall within the defined exempt categories (see Trusts section above for the same underlying notification).
- **Income-tax treatment:** Same exemption framework as trusts — requires **Sec. 12A/12AB registration** for income exemption and **Sec. 80G** for donor deductions; not automatic merely from Societies Act registration. Subject to the Income-tax Act 2025 transition noted above.
- **MCA applicability:** None — registered with the state Registrar of Societies, not the MCA.
- **Audit requirements:** Must maintain proper books of account; in many states, accounts must be audited by a qualified auditor as part of the annual return process to the Registrar. Additionally, income-tax audit obligations apply if 12A-registered and above the prescribed income threshold (not independently verified this pass). [ComplianceCalendar — Annual Compliance Checklist for Societies (T4)](https://www.compliancecalendar.in/learn/annual-compliance-checklist-for-societies-in-india)
- **Annual compliance:** Mandatory **Annual General Meeting**; filing of the annual list of the governing body with the Registrar within 14 days of the AGM (or in January, if the society's rules don't provide for an AGM); audited financial statements and an activity report submitted to the Registrar; prompt reporting of any change in governing-body membership or registered address.
- **Key responsible persons:** The **governing body/managing committee**, as defined in the society's rules/memorandum.
- **Closure mechanism:** Governed by **Sections 13 and 14, Societies Registration Act, 1860**. Dissolution requires a resolution passed by **not less than three-fifths of members**; if the society has a government member/contributor/interest, dissolution additionally requires **government consent**. On dissolution, after settling all debts and liabilities, any **remaining property cannot be distributed to members** — it must be given to another society, as determined by a three-fifths member vote (or by court order, in default). Disputes among the governing body/members on winding-up are referred to the principal civil court of the district. [Indiankanoon — Sec. 13, Societies Registration Act 1860 (T1, primary text)](https://indiankanoon.org/doc/1509263/), [Indiankanoon — Sec. 14 (T1)](https://indiankanoon.org/doc/1663305/)
- **Official sources:** [indiacode.nic.in — Societies Registration Act 1860 (T1)](https://www.indiacode.nic.in/bitstream/123456789/14647/1/india_societies_registration_act.pdf); state Registrar of Societies portals (T2, e.g., Delhi's [industries.delhi.gov.in](https://industries.delhi.gov.in/industries/registration-act)).

---

## 11. Cooperative Societies

**Verification status:** SUPPORTED, with an important **conflict flagged** below — see `05_conflicts_and_review`

- **Legal structure:** A member-owned association for mutual economic benefit (credit, agricultural marketing, housing, etc.), operating on cooperative principles (one member, one vote; limited return on capital).
- **Governing legislation:** State-level **Cooperative Societies Act** of the relevant state for societies operating within one state; the central **Multi-State Cooperative Societies Act, 2002** for societies operating across more than one state.
- **Formation authority:** State **Registrar of Cooperative Societies** (single-state) or the **Central Registrar of Cooperative Societies** (multi-state).
- **Registration identifiers:** Registration number/certificate issued by the relevant Registrar (state or central).
- **PAN requirement:** Mandatory, in the society's own name.
- **TAN applicability:** Required if the cooperative deducts TDS/collects TCS.
- **GST applicability:** General turnover thresholds apply — no cooperative-specific GST carve-out identified in this pass.
- **Income-tax treatment:** Cooperative societies do **not** enjoy blanket tax exemption; instead, **Section 80P** of the Income-tax Act provides deductions (up to 100% for specified categories) on income from defined activities — e.g., primary agricultural credit societies, primary cooperative agricultural/rural-development banks, and marketing of members' agricultural produce. Eligibility is activity-specific, not automatic for all cooperative income. [Navi/TaxBuddy/Tax2win — Section 80P (T4)](https://navi.com/blog/section-80p-income-tax-act/) — subject to the Income-tax Act 2025 transition noted above.

  **⚠️ Flagged conflict:** one T4 source states the base registration statute as "the Co-operative Societies Act, **1912**" for Sec. 80P eligibility, while other sources in this same research pass reference the **Multi-State Cooperative Societies Act, 2002** or unspecified **state** Cooperative Societies Acts. These may all be simultaneously correct depending on the specific cooperative's registration (an old 1912-Act-registered society vs. a state-Act society vs. a multi-state society) — but this has **not been reconciled** in this pass. Logged to `05_conflicts_and_review/conflicts/` (see note at end of file) rather than silently picking one.
- **MCA applicability:** None — registered under cooperative law, not the Companies Act/MCA.
- **Audit requirements:** Audit requirements are set by the relevant state Cooperative Societies Act / the Multi-State Act (specific thresholds/frequency not independently verified in this pass — flagged as an open item).
- **Annual compliance:** Annual return/filings to the Registrar of Cooperative Societies (state-specific requirements — not independently catalogued in this pass); income-tax return claiming Sec. 80P deductions where applicable.
- **Key responsible persons:** The **managing/governing committee**, elected by and from the membership, per the society's bye-laws.
- **Closure mechanism:** Falls **exclusively within the jurisdiction of the Registrar of Cooperative Societies** — civil courts have no jurisdiction over cooperative winding-up. Two routes: (1) **voluntary dissolution**, decided by the members; (2) **compulsory dissolution/winding up ordered by the Registrar**, e.g., after inquiry/inspection, on application by ≥75% of members, or where statutory minimum membership (reported as 10 members in at least one jurisdiction) is no longer met or the society has ceased functioning on cooperative principles. A Registrar-appointed **liquidator** conducts the winding-up under the Registrar's general control. [Delhi Registrar of Cooperative Societies — Winding up of Cooperative Society (T2)](https://rcs.delhi.gov.in/rcs/winding-cooperative-society)
- **Official sources:** Multi-State Cooperative Societies Act, 2002 (T1, not independently pulled this pass); state Cooperative Societies Acts (T1, state-specific, not independently pulled this pass); [rcs.delhi.gov.in (T2)](https://rcs.delhi.gov.in/rcs/winding-cooperative-society); ICAI knowledge-base PDF on cooperative taxation (T3 — [kb.icai.org](https://kb.icai.org/pdfs/PDFFile5b28be5448b827.15060910.pdf), not independently opened this pass).

---

## 12. Foreign Company — Branch / Liaison / Project Office

**Verification status:** SUPPORTED

- **Legal structure:** Not a separately incorporated Indian entity — an extension of a company incorporated outside India, operating in India through one of three permitted office types, each with a materially different permitted scope:
  - **Branch Office (BO):** can carry on commercial/revenue-generating activity within RBI-permitted limits.
  - **Liaison Office (LO):** can only represent the parent and gather market information/facilitate communication — **cannot earn income or undertake commercial activity** in India.
  - **Project Office (PO):** set up for the duration of a specific contract in India; exists only for that project's life.
- **Governing legislation:** **Companies Act, 2013** (Secs. 379–393, "Foreign Companies" — section range not independently re-verified against current numbering this pass) governs the ROC-registration side; **FEMA** — specifically **Regulation 4 of FEMA 22(R)/2016** ("Foreign Exchange Management (Establishment in India of Branch Office or Other Place of Business) Regulations") — governs the RBI-approval side.
- **Formation authority:** **Two-step approval is required**: (1) **RBI approval** (via an Authorised Dealer Category-I bank), which must be obtained *before* the office is established; (2) **ROC registration** — the office must file **Form FC-1** with the MCA/ROC within **30 days of RBI approval**, attaching the RBI approval letter. All three office types (BO/LO/PO) require FC-1 filing. [SetIndiaBiz / Companiesnext / VJM Global (T4)](https://www.companiesnext.com/blog/key-compliance-requirements-for-liaison-office-in-india)
- **Registration identifiers:** A **Unique Identification Number (UIN)** issued by the RBI on approval; a foreign-company registration number/CIN-equivalent issued by the ROC on FC-1 filing.
- **PAN requirement:** Mandatory, in the office's name.
- **TAN applicability:** Required if the office deducts TDS/collects TCS (a Branch/Project Office with employees or vendor payments routinely will need one; a Liaison Office, having minimal financial activity, may still need one for limited purposes such as employee TDS).
- **GST applicability:** Depends on office type — a **Liaison Office generally cannot register/needs no GST registration**, since it is barred from earning income or making taxable supplies; a **Branch/Project Office undertaking permitted commercial activity** is subject to the same national GST turnover thresholds as any other entity, once it makes taxable supplies. This inference follows logically from the LO/BO scope distinction above but was **not independently confirmed against a dedicated GST-for-foreign-office source** in this pass — flagged as an open item.
- **Income-tax treatment:** Taxed as a **foreign company**, at a **flat 35%** rate (reduced from 40%, retroactively effective 1 April 2024, per an August 2024 Finance Act amendment) on India-sourced income, plus surcharge (0% up to ₹1 crore, 2% between ₹1–10 crore, 5% above ₹10 crore) and 4% cess. Certain older royalty/technical-service agreements may attract a 50% rate instead. A foreign company is taxed only on income received in India or accruing/arising (or deemed to accrue/arise) in India. [UNCTAD Investment Policy Hub (T5) / Shoonya (T4)](https://investmentpolicy.unctad.org/investment-policy-monitor/measures/4789/cuts-corporate-income-tax-rate-for-foreign-companies) — subject to the Income-tax Act 2025 transition noted above.
- **MCA applicability:** Yes — ROC filings via the foreign-company regime (FC-series forms), distinct from the domestic-company AOC-4/MGT-7 regime.
- **Audit requirements:** Required (details of the specific audit form/regime for foreign-company Indian offices not independently verified in this pass — flagged as an open item); closure requires a **ROC compliance report** confirming Companies Act compliance (see closure mechanism below).
- **Annual compliance:** Foreign-company ROC filings (FC-series — specific forms/deadlines not independently catalogued in this pass); Indian income-tax return for India-sourced income; TDS/TCS returns if TAN-registered.
- **Key responsible persons:** An authorised representative/nominated officer in India responsible for compliance, per the RBI approval and FC-1 filing.
- **Closure mechanism:** Closure application submitted to the designated **AD Category-I bank**, which forwards it to the RBI. Required documentation includes: the original RBI/AD-bank establishment approval; a statement of assets and liabilities and the manner of their disposal; confirmation that all Indian liabilities (including gratuity/employee dues) are settled; confirmation of no pending legal proceedings against the office in India; and a **ROC compliance report** on Companies Act adherence. Once the AD bank confirms everything is in order, it closes the office and its bank accounts and permits remittance of winding-up proceeds. [ASC Group / VJM Global (T4)](https://www.vjmglobal.com/blog/process-of-closure-of-project-office-liaison-office-branch-office)
- **Official sources:** FEMA 22(R)/2016 (T1, not independently pulled this pass); Companies Act 2013, foreign company provisions (T1, not independently re-verified this pass); RBI Master Directions on establishment of BO/LO/PO (T2, not independently pulled this pass — flagged as an open item for dedicated `rbi_fema` domain research).

---

## Open items for dedicated follow-up research

These were surfaced during this pass but deliberately **not** chased further, per CLAUDE.md §16 ("do not over-research") — they belong to dedicated domain-level procedure research (`income_tax`, `rbi_fema`, `state_compliance`, etc.) rather than this master overview file:

1. **Income-tax Act 2025 → old-Act section mapping** for every provision cited above (44AB, 12A/12AB, 80G, 171, 80P, firm/company rate sections) — needs a dedicated `income_tax` domain pass before any of these section numbers are hardcoded into `04_rules/`.
2. **Cooperative societies governing-statute conflict** (1912 Act vs. state Acts vs. Multi-State Act, 2002) — needs an entry in `research/05_conflicts_and_review/conflicts/` and targeted resolution research.
3. Secretarial audit applicability thresholds for private/public companies (mentioned but not sourced).
4. SEBI listing/disclosure obligations for public limited companies (not consulted this pass).
5. State-by-state variation in Societies Registration Act adoption (several states have their own amended versions).
6. Public Trusts Act coverage — which states have one, which don't, and what a trust in a non-Public-Trust-Act state does instead.
7. RBI Master Directions on Branch/Liaison/Project Offices — not independently pulled; current FEMA regulation citation (22(R)/2016) should be re-confirmed as still in force.
8. Income-tax audit thresholds specific to 12A-registered trusts/societies/Section 8 companies.
9. GST registration practice for Liaison Offices — inferred from scope restrictions, not directly confirmed against a GST-specific source.

## Next step

This file should be cross-checked against `MASTER_QUESTION_BANK.md` once that file is populated with entity-specific question sets, and `RESEARCH_STATUS.md` should be updated to reflect this pass (done — see that file).
