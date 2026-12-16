# BusinessComply — Master Business Profile Questionnaire

## Status of inputs consulted

Per the research protocol, before writing this file the following were inspected:

- [`ENTITY_TYPES.md`](ENTITY_TYPES.md) — **populated**, used extensively (entity-specific question logic in Phase 2 is derived directly from it).
- [`REGISTRATION_UNIVERSE.md`](REGISTRATION_UNIVERSE.md) — **populated**, used extensively (every threshold/trigger cited below traces to this file, which itself carries the T1–T5 source citations).
- [`SOURCE_HIERARCHY.md`](SOURCE_HIERARCHY.md) — **exists only as a one-line placeholder stub** (purpose description, no tier definitions actually written out yet). Reporting this rather than inventing tier rules: the T1–T5 scheme referenced throughout this file is the *de facto* scheme already in use in `ENTITY_TYPES.md`/`REGISTRATION_UNIVERSE.md`'s "How to read this file" sections, not a ratified standard from `SOURCE_HIERARCHY.md` itself.
- [`MASTER_COMPLIANCE_MAP.md`](MASTER_COMPLIANCE_MAP.md) — **exists only as a one-line placeholder stub**. No cross-domain map exists yet to reconcile against.
- [`MASTER_QUESTION_BANK.md`](MASTER_QUESTION_BANK.md) — **exists only as a one-line placeholder stub**. No prior open-questions log exists to consult; this file effectively begins that inventory for the "business profile" layer (see **Research Limitations / Open Questions** at the end).

No compliance procedures were newly researched for this task. Every statutory threshold, form name, or registration trigger referenced below is reused from `ENTITY_TYPES.md` / `REGISTRATION_UNIVERSE.md` — where those files marked something as SUPPORTED-but-not-line-by-line-verified, or flagged it as an open item, that caveat is carried forward here rather than silently treated as settled.

---

## Purpose

This document is the **master set of business-profile questions** the BusinessComply application may need, at some point, to determine which registrations, tax obligations, and compliance procedures apply to a given Indian business. It is not itself an applicability engine — it does not decide what a business must do. It defines *what information the engine would need collected, and under what conditions each piece of information becomes relevant,* so that a later `04_rules/` layer can consume it.

It is modeled on how a competent CA/compliance professional actually gathers information: a short intake to establish who the business is, followed by branching, condition-triggered questions as each answer narrows down which compliance areas are even in play — not a 130-question form handed to every business on day one.

## Design Principles

1. **Progressive, not exhaustive-up-front.** Only ~15 questions (Phase 1) are asked of every business. Everything else fires only when a prior answer creates a real trigger.
2. **Collect once, reuse everywhere.** A fact like "number of employees" is captured a single time (Phase 6) and referenced by every domain that needs it (EPFO, ESIC, Contract Labour, Apprentices, Labour Welfare Fund) rather than re-asked per domain.
3. **Applicability-facts vs. current-holdings are different questions.** Phases 2–10 collect the *facts that determine whether a registration should apply* (e.g., headcount, turnover, activity). Phase 13 separately asks *what the business already holds* — a gap-analysis inventory, not a re-derivation of applicability. These are deliberately not merged, because a business can hold a registration it no longer needs, or need one it doesn't yet hold — both are useful signals.
4. **Prefer derivation over manual entry.** Anything obtainable from a certificate, filing, or system-of-record (PAN, GSTIN, CIN, LLPIN, IEC, incorporation date, paid-up capital, turnover-per-GSTR) is marked as such, even where no integration exists yet — the goal is to mark the *ceiling* of what should eventually be automated, not to pretend today's MVP has that integration built.
5. **This questionnaire does not determine legal applicability.** It collects the inputs an applicability engine (to be built in `04_rules/`, after dedicated procedure-level research) would consume. Several trigger conditions below reference thresholds already flagged in `ENTITY_TYPES.md`/`REGISTRATION_UNIVERSE.md` as **not fully verified** (state-variant thresholds, unconfirmed renewal cycles, etc.) — those gaps are inherited here, not resolved. Where a question's downstream logic depends on unresolved research, it is routed to **Category D — Professional Follow-Up** rather than silently assumed.
6. **Mirror the CA workflow.** Basic info → structural classification → likely-relevant-area detection → conditional depth → documents → professional judgment calls. See the Phase breakdown below.

### Question categories (per the task brief)

- **A — Core Onboarding:** asked of nearly every business (Phase 1).
- **B — Conditional:** fires only when a prior answer creates the trigger (Phases 2–12, most of Phase 13).
- **C — Document-Based:** preferably sourced from an uploaded document/registration/filing rather than typed (flagged per-question via the **Source** and **Doc?** columns; consolidated in Phase 14).
- **D — Professional Follow-Up:** the business owner's own answer isn't reliable/sufficient — needs an accountant/CA to confirm (flagged per-question and consolidated at the end).

### Answer-type vocabulary used throughout

Yes/No · Single select · Multiple select · Number · Currency (₹) · Percentage · Date · State/UT (single or multi-select from the 28 states + 8 UTs) · Text (short) · Document upload · Registration number · System-derived · Integration-derived.

---

## Phase 1 — Core Onboarding Questions

Asked of **every** business, regardless of type. This is deliberately short — it exists to route everything that follows, not to determine applicability by itself.

**BP-001**
Question: "What type of legal entity is the business?"
Category: Business Identity
Type: Single select
Options: Proprietorship / Partnership Firm / LLP / OPC / Private Limited Company / Public Limited Company / Section 8 Company / HUF / Trust / Society / Cooperative Society / Foreign Company — Branch/Liaison/Project Office / Other
Why: Determines the entire legal/regulatory framework — governing Act, MCA applicability, audit regime, and which entity-specific question block (Phase 2) fires.
Used for: All domains — this is the single highest-leverage question in the questionnaire.
Mandatory at onboarding: Yes | Conditional: No | Trigger: n/a
Related compliance areas: Every domain in `ENTITY_TYPES.md`.
Preferred source: User input, cross-checked against Certificate of Incorporation / Partnership deed / Registration certificate / PAN 4th-character code where available.
Automatable: Partial — PAN's 4th character encodes entity-type category and can cross-validate once PAN is captured (BP-003).
Documentation requested: Yes — incorporation/registration certificate.

**BP-002**
Question: "What is the registered/trading name of the business?"
Category: Business Identity | Type: Text | Options: n/a
Why: Basic identification; needed on every filing.
Used for: All domains (administrative).
Mandatory: Yes | Conditional: No
Related compliance areas: All.
Preferred source: User input, confirmed against incorporation/registration document.
Automatable: Partial (document OCR). | Documentation: Yes.

**BP-003**
Question: "What is the entity's (or, for a proprietorship, the proprietor's) PAN?"
Category: Business Identity | Type: Registration number (10-char alphanumeric)
Why: Universal tax identifier; required for GST, TDS/TCS, ITR, bank accounts, almost every downstream registration. Per `REGISTRATION_UNIVERSE.md` §1, near-universal — a proprietorship uses the proprietor's personal PAN (per `ENTITY_TYPES.md` §1), every other entity type holds its own.
Used for: PAN, Income Tax, GST, TDS/TCS, virtually all registrations.
Mandatory: Yes | Conditional: No
Related compliance areas: Registration Universe #1 (PAN).
Preferred source: Document (PAN card / PAN allotment letter) or system-derived once an Income Tax e-filing integration exists.
Automatable: Yes (once integrated) | Documentation: Yes.

**BP-004**
Question: "On what date did the business commence operations (or, for MCA-registered entities, get incorporated)?"
Category: Formation/Incorporation | Type: Date
Why: Determines financial-year exposure, whether thresholds are pro-rated for a part-year, and (for Startup India eligibility) the 10-year age window (`REGISTRATION_UNIVERSE.md` §14).
Used for: Income Tax, MCA annual compliance, Startup India/DPIIT eligibility.
Mandatory: Yes | Conditional: No
Related compliance areas: Entity formation, Startup India (#14).
Preferred source: Certificate of Incorporation / Registration certificate (document); system-derived from MCA records for company/LLP entity types.
Automatable: Partial | Documentation: Yes.

**BP-005**
Question: "In which state/UT is the business's principal place of business (registered office / main location) situated?"
Category: Locations | Type: State/UT single select
Why: Anchors GST special-category-state determination, and is the default answer for Professional Tax/Shops & Establishments/Trade Licence unless the business operates in additional states (Phase 9).
Used for: GST (threshold band), Shops & Establishments, Professional Tax, Trade Licence.
Mandatory: Yes | Conditional: No
Related compliance areas: Registration Universe #3, #5, #8, #16.
Preferred source: User input, confirmed against registration/incorporation address.
Automatable: Partial | Documentation: Yes (address proof).

**BP-006**
Question: "What is the broad nature of the business?"
Category: Nature of Business | Type: Single select
Options: Trading (buy/sell goods) / Manufacturing or industrial processing / Services (non-professional) / Professional services (CA, doctor, lawyer, architect, consultant, etc.) / E-commerce / Food business / Import/Export trading / Financial services / Other
Why: Routes Phase 10 (industry-specific) questions; a "manufacturing" or "food business" answer here is the entry gate for Factories Act, FSSAI, Pollution Control Board, and Legal Metrology follow-up.
Used for: Industry-specific licensing, Factories Act, FSSAI, GST-goods-vs-services threshold split.
Mandatory: Yes | Conditional: No
Related compliance areas: Registration Universe #9, #15, #18, #19.
Preferred source: User input.
Automatable: No | Documentation: No.

**BP-007**
Question: "Briefly describe the principal products/services the business deals in."
Category: Products/Services | Type: Text (short)
Why: Free-text detail behind BP-006, used by a professional (or, later, a classification model) to spot narrower industry triggers (e.g., BIS-QCO products, drugs/cosmetics, weighed/packaged goods) that a single-select category would miss.
Used for: Industry-specific licensing routing (Phase 10), professional review.
Mandatory: Yes | Conditional: No
Related compliance areas: Registration Universe #15, #19, #20, #24.
Preferred source: User input. | Automatable: No | Documentation: No.

**BP-008**
Question: "Does the business currently have any employees (excluding the owner/proprietor/partners themselves)?"
Category: Employees | Type: Yes/No
Why: Gateway to the entire labour/payroll question block (Phase 6) — EPFO, ESIC, Shops & Establishments staffing rules, Contract Labour Act, Apprentices Act, Professional Tax (employer side), and Labour Welfare Fund all hinge on this.
Used for: Payroll, EPFO, ESIC, Labour compliance.
Mandatory: Yes | Conditional: No
Related compliance areas: Registration Universe #6, #7, #10, #11, #12.
Preferred source: User input. | Automatable: Partial (payroll-software integration, once built) | Documentation: No.

**BP-009**
Question: "Is the business currently registered under GST?"
Category: Tax Profile / GST | Type: Single select — Yes / No / Not sure
Why: Gateway to Phase 3. A "Not sure" answer is itself useful — it signals the business needs a threshold check rather than a status confirmation.
Used for: GST.
Mandatory: Yes | Conditional: No
Related compliance areas: Registration Universe #3.
Preferred source: User input, cross-checked against GST Registration Certificate.
Automatable: Partial (GSTN portal/API lookup by PAN, once integrated) | Documentation: Yes.

**BP-010**
Question: "Does the business operate from, or have a registered office/branch/warehouse in, more than one state or union territory?"
Category: Locations / States of Operation | Type: Yes/No
Why: Gateway to Phase 9 (state-specific questions) — multi-state operation changes GST registration count, Professional Tax/LWF exposure, and Shops & Establishments/Trade Licence counts.
Used for: GST, Professional Tax, Shops & Establishments, Trade Licence, Labour Welfare Fund.
Mandatory: Yes | Conditional: No
Related compliance areas: Registration Universe #3, #5, #8, #11, #16.
Preferred source: User input. | Automatable: No | Documentation: No.

**BP-011**
Question: "Does the business import or export goods or services, or make/receive any payment to or from outside India?"
Category: Import/Export, Foreign Transactions | Type: Yes/No
Why: Gateway to Phase 8 — IEC, customs, RBI/FEMA, and foreign-transaction reporting only become relevant here.
Used for: IEC, customs, RBI/FEMA, foreign transactions.
Mandatory: Yes | Conditional: No
Related compliance areas: Registration Universe #4, #23.
Preferred source: User input. | Automatable: No | Documentation: No.

**BP-012**
Question: "What was the business's approximate gross turnover / gross receipts for the most recently completed financial year (or, if newly set up, the expected turnover for the current year)?"
Category: Turnover / Financial Characteristics | Type: Currency (₹), banded (e.g., <₹20L / ₹20L–40L / ₹40L–1Cr / ₹1Cr–2Cr / ₹2Cr–10Cr / ₹10Cr–50Cr / ₹50Cr–400Cr / >₹400Cr) or exact figure where known
Why: **The single most load-bearing number in the questionnaire.** Drives GST registration threshold (₹20L/₹40L, `REGISTRATION_UNIVERSE.md` §3), tax-audit threshold (₹1Cr/₹10Cr, income-tax domain per `ENTITY_TYPES.md`), MSME/Udyam classification (₹10Cr/₹100Cr/₹500Cr, §13), FSSAI tier (₹1.5Cr/₹50Cr, §15), Startup India eligibility (<₹200Cr/₹300Cr, §14), domestic-company tax-rate eligibility (≤₹400Cr, `ENTITY_TYPES.md` §4–6), and LLP audit threshold (₹40L, `ENTITY_TYPES.md` §3).
Used for: GST, Income Tax (tax audit), MSME/Udyam, FSSAI, Startup India, company tax rate, LLP audit.
Mandatory: Yes | Conditional: No
Related compliance areas: Registration Universe #3, #13, #14, #15; multiple `ENTITY_TYPES.md` thresholds.
Preferred source: User input for a new/unfiled business; **preferably system/integration-derived** from the most recent GSTR-3B/GSTR-9 summary, filed ITR, or accounting-software P&L once such integrations exist.
Automatable: Partial (Yes, once GST/accounting integration exists) | Documentation: Yes (last filed GST return or financial statements).

**BP-013**
Question: "What accounting/financial year does the business follow?"
Category: Financial Characteristics | Type: Single select — Standard (1 April–31 March) / Other (specify)
Why: Almost all Indian entities follow the standard year, but a foreign-parented entity may report on a different global fiscal calendar internally even while filing Indian returns on the standard year — worth confirming rather than assuming, especially for Phase 8 (foreign) entities.
Used for: Income Tax, MCA annual filings, accounting.
Mandatory: Yes | Conditional: No
Related compliance areas: Income Tax, MCA.
Preferred source: User input. | Automatable: No | Documentation: No.

**BP-014**
Question: "Is the business currently operating, or is this a new business being set up (pre-registration)?"
Category: Business Identity | Type: Single select — Already operating / Being newly set up
Why: Changes the entire posture of the questionnaire — an "already operating" business is asked applicability/gap-analysis questions (does X already apply, do you already hold Y), while a "being set up" business is asked forward-looking eligibility questions (will X apply once you start, what should you register for before you begin).
Used for: All domains (mode-of-questioning switch).
Mandatory: Yes | Conditional: No
Related compliance areas: All.
Preferred source: User input. | Automatable: No | Documentation: No.

**BP-015**
Question: "Who is the primary contact for this business profile, and what is their role (owner / proprietor / partner / director / accountant / other authorized representative)?"
Category: Business Identity | Type: Text + single select
Why: Administrative — needed to route professional follow-up questions (Category D) to the right person, and to know whether the respondent is likely to know detailed compliance facts (an accountant) versus needing simpler framing (an owner with no compliance background).
Used for: Application UX / follow-up routing (not itself a compliance-applicability fact).
Mandatory: Yes | Conditional: No
Related compliance areas: n/a (administrative).
Preferred source: User input. | Automatable: No | Documentation: No.

---

## Phase 2 — Entity-Specific Questions

Fires based on **BP-001**. Each block below only appears for the matching entity type(s). All questions in this phase reuse BP-004 (formation date) and BP-012 (turnover) rather than re-asking them.

### 2A — Proprietorship (if BP-001 = Proprietorship)

| ID | Question | Type / Options | Onboarding? | Conditional — Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-101 | Does the proprietor have other personal income sources (salary, house property, capital gains, other business) that should be considered alongside this business's income? | Yes/No | No | BP-001 = Proprietorship | A proprietorship has no separate return — business income merges into the proprietor's own ITR, so other personal income sources affect the applicable ITR form and slab. Category D: needs accountant confirmation for completeness. | User input, confirmed by accountant | No | No |

### 2B — Partnership Firm (if BP-001 = Partnership Firm)

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-110 | Is the firm registered with the state Registrar of Firms under the Indian Partnership Act, 1932? | Yes/No | No | BP-001 = Partnership | Registration is optional but affects the firm's ability to sue to enforce contractual rights (Sec. 69) and whether a Registrar-issued registration number exists. See `ENTITY_TYPES.md` §2. | User input, confirmed by Registrar of Firms certificate | Partial | Yes |
| BP-111 | How many partners does the firm have? | Number | No | BP-001 = Partnership | Basic structural fact; feeds partner-level remuneration/interest deductibility checks (Category D). | User input, confirmed by partnership deed | Partial | Yes |
| BP-112 | Please upload the partnership deed. | Document upload | No | BP-001 = Partnership | Source document for partner names, profit-sharing ratio, and capital contribution — all needed downstream (Phase 11). | Document | Partial (OCR/extraction) | Yes |

### 2C — LLP (if BP-001 = LLP)

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-120 | What is the LLP's LLPIN? | Registration number | No | BP-001 = LLP | Unique MCA identifier; needed for every MCA filing. | Document (Certificate of Incorporation) / MCA portal | Yes (via MCA integration) | Yes |
| BP-121 | How many Designated Partners does the LLP have? | Number | No | BP-001 = LLP | Minimum 2 required by law (`ENTITY_TYPES.md` §3); each needs a DIN, feeding Phase 11 ownership questions. | User input, confirmed by LLP Agreement | Partial | Yes |
| BP-122 | What is the LLP's total capital contribution (as per the LLP Agreement)? | Currency (₹) | No | BP-001 = LLP | Paired with BP-012 (turnover), this determines LLP statutory audit applicability: audit required if turnover > ₹40 lakh **or** contribution > ₹25 lakh (`ENTITY_TYPES.md` §3). | User input, confirmed by LLP Agreement / Form 8 filing | Partial | Yes |

### 2D — Company-type entities (if BP-001 ∈ {OPC, Private Limited Company, Public Limited Company, Section 8 Company})

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-140 | What is the company's CIN? | Registration number | No | BP-001 ∈ {OPC, Pvt Ltd, Public Ltd, Sec 8} | Unique MCA identifier for every filing (AOC-4, MGT-7, ADT-1, etc.). | Document (Certificate of Incorporation) / MCA portal | Yes (via MCA integration) | Yes |
| BP-141 | How many directors does the company currently have? | Number | No | Same as above | Minimum-director rules differ by sub-type (OPC: 1; Private: 2; Public: 3 — `ENTITY_TYPES.md` §4–6) — used to sanity-check against the selected entity type and feed Phase 11. | User input, confirmed by MCA master data | Partial | Yes |
| BP-142 | How many shareholders/members does the company have? | Number | No | Same as above | Private Ltd is capped at 200; Public Ltd requires a minimum of 7 (`ENTITY_TYPES.md` §5–6) — sanity-check + Phase 11 input. | User input, confirmed by MCA master data / share register | Partial | Yes |
| BP-143 | What is the company's current paid-up share capital? | Currency (₹) | No | Same as above | Drives the whole-time Company Secretary mandatory-appointment threshold (≥₹10 crore, `ENTITY_TYPES.md` §5) — a system-derived flag, not a separate question. | Document (AOC-4 filing) / MCA portal | Partial | Yes |

### 2E — OPC-specific (if BP-001 = OPC)

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-150 | Is the sole member an Indian citizen who has been resident in India for at least 182 days in the preceding financial year? | Yes/No | No | BP-001 = OPC | Statutory eligibility condition for OPC membership (`ENTITY_TYPES.md` §4) — relevant mainly at formation/eligibility-review time. | User input | No | No |
| BP-151 | Has a nominee been appointed for the OPC? | Yes/No | No | BP-001 = OPC | Mandatory OPC feature; nominee becomes member on the sole member's death/incapacity. | Document (nominee consent, Form INC-3) | Partial | Yes |

### 2F — Public Limited Company-specific (if BP-001 = Public Limited Company)

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-153 | Is the company's stock listed on a recognized stock exchange? | Yes/No | No | BP-001 = Public Limited Company | A public company need not be listed; if listed, additional SEBI-driven obligations apply (flagged as an open research item in `ENTITY_TYPES.md` §6 — not yet detailed in this knowledge base). Category D if Yes. | User input, confirmed by exchange listing records | No | No |

### 2G — Non-profit tax-exemption block (if BP-001 ∈ {Section 8 Company, Trust, Society} — cooperative societies use a different exemption route, see §2H)

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-160 | Does the entity hold Income-tax registration under Sec. 12A/12AB (income-tax exemption for charitable/religious entities)? | Yes/No | No | BP-001 ∈ {Sec 8, Trust, Society} | Exemption on surplus income requires this registration — it is *not* automatic from Companies Act/Trusts Act/Societies Act registration alone (`ENTITY_TYPES.md` §7, §9, §10). | Document (12A/12AB registration order) | Partial | Yes |
| BP-161 | Does the entity hold Sec. 80G registration (enabling donors to claim a deduction)? | Yes/No | No | Same as above | Separate registration from 12A; affects donor fundraising and is a distinct compliance/renewal track. | Document (80G registration order) | Partial | Yes |
| BP-162 | Does the entity receive, or intend to receive, any contribution (funds, articles, securities) from a source outside India? | Yes/No | No | Same as above | Gateway to FCRA (`REGISTRATION_UNIVERSE.md` §22) — no foreign contribution may be received without FCRA registration/prior permission. | User input | No | No |

### 2H — Trust / Society / Cooperative sub-typing (if BP-001 ∈ {Trust, Society, Cooperative Society})

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-164 | Which of the following best describes the entity? | Single select — Private trust / Public charitable trust / Society / Cooperative society (single-state) / Multi-state cooperative society | No | BP-001 ∈ {Trust, Society, Cooperative} | These four sub-types have **materially different governing statutes and registering authorities** (`ENTITY_TYPES.md` §9–11: Indian Trusts Act 1882 covers *private* trusts only; public charitable trusts fall under state Public Trusts Acts where they exist; societies fall under the Societies Registration Act 1860 or state variants; cooperatives fall under state Cooperative Societies Acts or the Multi-State Cooperative Societies Act 2002 — the latter's exact scope is flagged as an **unresolved conflict** in `05_conflicts_and_review/conflicts/cooperative_societies_governing_act.md`). | User input | No | No |
| BP-165 | Under which authority/Act is the entity registered? | Single select, options conditional on BP-164 (Sub-Registrar under Registration Act 1908 / State Charity Commissioner / State Registrar of Societies / State Registrar of Cooperative Societies / Central Registrar of Cooperative Societies) | No | Same as above | Confirms the exact registering authority — needed because closure, annual-filing, and audit obligations differ per authority (`ENTITY_TYPES.md` §9–11). | User input, confirmed by registration certificate | Partial | Yes |

### 2I — HUF-specific (if BP-001 = HUF)

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-170 | Does the HUF hold its own PAN, distinct from the Karta's personal PAN? | Yes/No | No | BP-001 = HUF | An HUF is a separate assessee and must file its own return under its own PAN (`ENTITY_TYPES.md` §8); BP-003 (Phase 1) may otherwise have captured only the Karta's personal PAN by mistake. | Document (HUF PAN card) | Partial | Yes |
| BP-171 | Who is the Karta of the HUF? | Text (name) | No | Same as above | The Karta manages the HUF's affairs and signs its filings — needed for Phase 11 (ownership/responsible persons). | User input, confirmed by HUF deed | No | Yes |
| BP-172 | Has any partition (full or partial) of the HUF occurred? | Yes/No | No | Same as above | Partial partition is **not recognized** for tax purposes post-31 Dec 1978 (`ENTITY_TYPES.md` §8, Sec. 171(9), old-Act numbering) — if Yes, route to Category D (Professional Follow-Up), since partition validity requires an Assessing Officer's order. | User input, confirmed by AO order under Sec. 171(3) | No | Yes |

### 2J — Foreign Company — Branch/Liaison/Project Office (if BP-001 = Foreign Company Office)

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-190 | Which type of office is this? | Single select — Branch Office / Liaison Office / Project Office | No | BP-001 = Foreign Company Office | The three office types have materially different permitted scope — a Liaison Office cannot earn income or make taxable supplies at all (`ENTITY_TYPES.md` §12), which changes GST/income-tax applicability entirely. | User input, confirmed by RBI approval letter | No | Yes |
| BP-191 | Has RBI approval been obtained, and what is the office's RBI-issued Unique Identification Number (UIN)? | Yes/No + Registration number | No | Same as above | RBI approval is a mandatory precondition, obtained *before* the office is established (`ENTITY_TYPES.md` §12). | Document (RBI/AD-bank approval letter) | Partial | Yes |
| BP-192 | Has Form FC-1 been filed with the ROC within 30 days of RBI approval? | Yes/No | No | Same as above | Mandatory MCA-side registration step for all three office types. | Document / MCA portal | Partial | Yes |
| BP-193 | In which country is the parent company incorporated? | Text | No | Same as above | Relevant to double-taxation-treaty and FEMA cross-border considerations (Category D — not researched in depth in this knowledge base). | User input | No | No |

---

## Phase 3 — GST Questions

Fires when **BP-009 = Yes**, or when BP-009 = "Not sure"/"No" but BP-012 (turnover) is approaching the applicable threshold, or when any Phase 8 answer indicates inter-state/cross-border supply (Sec. 24 CGST Act compulsory-registration categories, per `REGISTRATION_UNIVERSE.md` §3).

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-201 | What is the business's GSTIN? | Registration number | No | BP-009 = Yes | Primary GST identifier for all return filings. | Document (GST Registration Certificate) / GSTN portal | Yes (via GSTN API, once integrated) | Yes |
| BP-202 | Under which GST registration category is the business registered? | Single select — Regular / Composition Scheme / Casual Taxable Person / Non-Resident Taxable Person / Input Service Distributor / TDS Deductor under GST / E-commerce Operator | No | BP-009 = Yes | Materially changes return frequency, rate structure, and eligibility for input tax credit. | Document / GSTN portal | Partial | Yes |
| BP-203 | In which state(s) does the business hold a separate GST registration? | State/UT multi-select | No | BP-009 = Yes | A business with presence in multiple states typically needs a separate GSTIN per state; reconciles with Phase 9. | Document (GST Registration Certificates) / GSTN portal | Partial | Yes |
| BP-204 | What is the business's GST return filing frequency? | Single select — Monthly / Quarterly (QRMP scheme) | No | BP-009 = Yes | Determines the applicable return calendar (Category C — largely system-derivable). | GSTN portal | Yes (via integration) | No |
| BP-205 | Does the business make any inter-state taxable supply of goods or services? | Yes/No | No | BP-009 = Yes, or unresolved (No/Not sure) | Inter-state supply is a **compulsory GST registration trigger regardless of turnover** under Sec. 24(i), CGST Act (`REGISTRATION_UNIVERSE.md` §3) — critical for a currently-unregistered business approaching/below threshold. | User input | No | No |
| BP-206 | Does the business supply goods/services through an e-commerce operator, or itself operate as one? | Yes/No | No | BP-009 = Yes or unresolved | Another Sec. 24 compulsory-registration category, irrespective of turnover. | User input | No | No |
| BP-207 | Does the business act as an Input Service Distributor for any group/branch structure? | Yes/No | No | BP-009 = Yes | Sec. 24 compulsory-registration category; also relevant to Phase 11 (group-structure) questions. | User input | No | No |
| BP-208 | Is the business liable to pay GST under reverse charge for any of its supplies? | Yes/No | No | BP-009 = Yes or unresolved | Sec. 24 compulsory-registration category. | User input, Category D if uncertain | No | No |
| BP-209 | (If not GST-registered) Is turnover currently approaching the applicable registration threshold (₹40L goods / ₹20L services, lower in special-category states)? | System-derived (from BP-012 + BP-006 + BP-005) with user confirmation | No | BP-009 = No or Not sure | Predictive trigger — flags an unregistered business that may need to register soon. | System-derived, confirmed by user | Yes | No |
| BP-210 | Does the business primarily supply goods, services, or both? | Single select — Goods / Services / Both | No | BP-009 = Yes or unresolved | Determines which threshold band (₹40L vs ₹20L) applies; also affects tax-audit threshold logic (Phase 4). | User input | No | No |

---

## Phase 4 — Income Tax Questions

Fires for every operating business (Income Tax applies universally per `ENTITY_TYPES.md`), but most sub-questions are conditional on turnover/structure signals already captured.

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-301 | What percentage of the business's total receipts/payments during the year were in cash (as opposed to banking channels)? | Percentage | No | BP-012 turnover is near the ₹1Cr/₹10Cr tax-audit band | Determines whether the enhanced ₹10 crore tax-audit threshold (available where cash transactions ≤5%) applies instead of the standard ₹1 crore threshold (`ENTITY_TYPES.md`/§ income-tax notes; Sec. 44AB, old-Act numbering). | User input, Category D to confirm precisely | No | No |
| BP-302 | Has the business opted for (or is it eligible for) a presumptive taxation scheme? | Yes/No, Category D to confirm eligibility | No | BP-001 ∈ {Proprietorship, Partnership} and turnover within presumptive-scheme limits | Changes both the tax-audit exposure and the ITR form used. Presumptive-scheme thresholds were **not independently verified** in `ENTITY_TYPES.md`/`REGISTRATION_UNIVERSE.md` — flagged for dedicated `income_tax` domain research. | User input, Category D | No | No |
| BP-303 | Does the business have any brought-forward losses or unabsorbed depreciation from a prior year? | Yes/No | No | BP-014 = Already operating | Affects current-year tax computation; needs accountant/prior-return confirmation. | Document (prior year ITR/computation), Category D | No | Yes |
| BP-304 | Does the business have any foreign income or hold any foreign assets? | Yes/No | No | BP-011 = Yes | Cross-links to Phase 8; foreign-asset/income reporting carries its own disclosure schedule in the ITR. | User input, Category D | No | No |
| BP-305 | (Companies only) Has the company elected any concessional corporate tax regime (e.g., a lower-rate option subject to conditions, per `ENTITY_TYPES.md` §4–6)? | Yes/No | No | BP-001 ∈ {OPC, Pvt Ltd, Public Ltd} | Materially changes the applicable tax rate; election is often irrevocable — Category D. | Document (prior ITR / Form 10-IC or equivalent), Category D | No | Yes |
| BP-306 | Does the business have any related-party or associated-enterprise transactions with an entity outside India? | Yes/No | No | BP-011 = Yes and BP-1004 (Phase 11) = Yes | Transfer-pricing gateway — deliberately **not researched in depth** in this pass; routed straight to Category D. See Research Limitations. | User input, Category D | No | No |
| BP-307 | Is the business aware of, or does it expect, any high-value transaction that may trigger a Statement of Financial Transaction (SFT) reporting obligation on a bank/registrar/other reporting entity? | Yes/No/Not sure | No | BP-014 = Already operating | Awareness-level question only — the underlying reporting rule sits with banks/registrars, not the business itself, but the business should know if it's likely to be flagged. Category D. | User input, Category D | No | No |

---

## Phase 5 — TDS/TCS Questions

Fires when the business makes payments of a type/value that could trigger TDS, or receives payments that could trigger TCS collection, or already holds a TAN.

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-401 | Does the business hold a TAN? | Yes/No + Registration number if Yes | No | BP-008 = Yes, or BP-402 has any selection | Required once any TDS/TCS obligation exists (`REGISTRATION_UNIVERSE.md` §2). | Document (TAN allotment letter) | Partial | Yes |
| BP-402 | Does the business make any of the following payments above the applicable threshold: salary, contractor payments, professional/technical fees, rent, interest, or commission? | Multiple select | No | BP-014 = Already operating | Each payment type carries its own TDS section and threshold (not individually re-derived here — flagged for dedicated TDS/TCS domain research); this question just establishes *which* categories are in play. | User input | No | No |
| BP-403 | Does the business collect TCS on the sale of any specified goods (e.g., scrap, specified high-value goods, or as an e-commerce operator)? | Yes/No | No | BP-006 relevant, or BP-206 (e-commerce) = Yes | TCS obligations run in parallel to TDS and are frequently overlooked. | User input | No | No |
| BP-404 | What is the business's TDS/TCS return filing frequency? | System-derived — quarterly (standard pattern) | No | BP-401 = Yes | Mostly a fixed/known cadence rather than a genuine variable — kept as a confirmable fact rather than a free question. | System-derived | Yes | No |
| BP-405 | Does the business itself have TDS deducted from payments it receives (e.g., by customers)? | Yes/No | No | BP-014 = Already operating | Relevant for Form 26AS reconciliation and advance-tax credit planning; Category D. | User input, Category D | No | No |

---

## Phase 6 — Payroll & Employee Questions

Fires when **BP-008 = Yes**.

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-501 | What is the business's total current employee headcount (including temporary/casual/contract workers)? | Number | No | BP-008 = Yes | **The single most load-bearing employment number.** Drives EPFO (mandatory at 20+, `REGISTRATION_UNIVERSE.md` §6), ESIC (mandatory at 10+ for most categories, §7), Contract Labour Act (20+ default, state-variant 5–50, §10), and Apprentices Act (eligible at 4+, mandatory at 30+, §12). | User input, or payroll-software integration | Partial | No |
| BP-502 | How many of those employees earn gross wages of ₹21,000/month or less (₹25,000 for persons with disabilities)? | Number | No | BP-501 ≥ 10 | ESIC coverage is per-employee, wage-gated (`REGISTRATION_UNIVERSE.md` §7) — total headcount alone isn't enough to determine ESIC exposure. | User input, or payroll-software integration | Partial | No |
| BP-503 | Does the business engage contract labour through a contractor (as opposed to direct employees)? If Yes, how many contract workers? | Yes/No + Number | No | BP-008 = Yes | Contract Labour (Regulation & Abolition) Act applicability is state-variant (5–50 workers) and applies to both the principal employer and the contractor (`REGISTRATION_UNIVERSE.md` §10). | User input | No | No |
| BP-504 | In which state(s) do the business's employees physically work? | State/UT multi-select | No | BP-008 = Yes | Professional Tax and Labour Welfare Fund applicability is determined by **where the employee physically works**, not the employer's registered-office state (`REGISTRATION_UNIVERSE.md` §5, §11) — and neither PT nor LWF exists in every state. | User input | No | No |
| BP-505 | What is the nature of the business premises where employees work? | Single select — Factory/manufacturing unit / Shop or retail premises / Office / Warehouse/godown / Other | No | BP-008 = Yes | Routes to Factories Act vs. Shops & Establishments Act applicability (`REGISTRATION_UNIVERSE.md` §8–9). | User input | No | No |
| BP-506 | (If Factory) Does the manufacturing process use power (electricity/mechanical power)? | Yes/No | No | BP-505 = Factory | Determines whether the Factories Act threshold is 10 workers (with power) or 20 workers (without power) (`REGISTRATION_UNIVERSE.md` §9). | User input | No | No |

---

## Phase 7 — MCA / Company / LLP Questions

Fires when **BP-001 ∈ {LLP, OPC, Private Limited, Public Limited, Section 8}**. Focuses on *event-driven* MCA obligations, not entity-classification facts already captured in Phase 2.

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-601 | (Companies, not LLP) When was the last Annual General Meeting held? | Date | No | BP-001 ∈ {OPC, Pvt Ltd, Public Ltd, Sec 8} (note: OPC is exempt from holding an AGM per `ENTITY_TYPES.md` §4) | AOC-4/MGT-7 filing deadlines run off the AGM date. | Document (AGM minutes) / MCA portal | Partial | Yes |
| BP-602 | When was the last annual return/financial-statement filing made (AOC-4 + MGT-7/MGT-7A for companies; Form 8 + Form 11 for LLP)? | Date | No | BP-001 ∈ {LLP, OPC, Pvt Ltd, Public Ltd, Sec 8} | Directly indicates current compliance standing — 3 consecutive years of non-filing triggers director disqualification for companies (`ENTITY_TYPES.md` §5, Sec. 164(2)). | Document / MCA portal | Yes (via MCA integration) | Yes |
| BP-603 | Has there been any change in directors/designated partners during the year? | Yes/No | No | Same as above | Triggers event-based ROC filings (e.g., DIR-12-type forms) distinct from the annual filing cycle. | User input, confirmed by MCA master data | Partial | No |
| BP-604 | Has there been any change in shareholding or partner capital contribution during the year? | Yes/No | No | Same as above | Similarly triggers event-based filings and feeds Phase 11 (ownership) currency. | User input | No | No |
| BP-605 | Has the business created, modified, or satisfied any charge (loan security, mortgage) on its assets during the year? | Yes/No | No | BP-001 ∈ {LLP, OPC, Pvt Ltd, Public Ltd, Sec 8} | Triggers charge-registration filings with the ROC — a distinct MCA compliance track not covered by the standard annual filing. | User input, confirmed by loan/security documents | No | Yes |

---

## Phase 8 — Import / Export / Foreign Transaction Questions

Fires when **BP-011 = Yes**.

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-701 | Does the business import goods? | Yes/No | No | BP-011 = Yes | Basic branch — feeds IEC/customs applicability. | User input | No | No |
| BP-702 | Does the business export goods? | Yes/No | No | BP-011 = Yes | Same, export side; also relevant to RCMC eligibility. | User input | No | No |
| BP-703 | Does the business import or export **services only**, with no physical movement of goods? | Yes/No | No | BP-011 = Yes | Per `REGISTRATION_UNIVERSE.md` §4, IEC is not required for services exports **unless** Foreign Trade Policy benefits are being claimed — this distinction matters. | User input | No | No |
| BP-704 | Does the business hold an IEC? | Yes/No + Registration number | No | BP-701 or BP-702 = Yes (or BP-703 = Yes and claiming FTP benefits) | Mandatory precondition for goods trade (`REGISTRATION_UNIVERSE.md` §4). | Document (IEC certificate) / DGFT portal | Partial | Yes |
| BP-705 | Which countries is the business trading with? | Text / Multi-select | No | BP-701 or BP-702 = Yes | Relevant to treaty, customs classification, and sanctions/SCOMET screening (Category D for the latter). | User input | No | No |
| BP-706 | Has the business received foreign direct investment (FDI), or made any investment outside India (overseas direct investment)? | Yes/No | No | BP-011 = Yes | FEMA-relevant; not independently researched in this pass — routes to Category D. | User input, Category D | No | No |
| BP-707 | Does the business hold any foreign bank accounts, or have any foreign-currency loans/external commercial borrowings? | Yes/No | No | BP-011 = Yes | FEMA-relevant, Category D. | User input, Category D | No | No |
| BP-708 | Is the business claiming, or does it intend to claim, any Foreign Trade Policy benefits or incentives on its exports? | Yes/No | No | BP-702 = Yes | Gateway to RCMC (`REGISTRATION_UNIVERSE.md` §23) — only mandatory if FTP benefits are being claimed. | User input | No | No |
| BP-709 | Does the business deal in any SCOMET-listed (Special Chemicals, Organisms, Materials, Equipment, Technologies) goods? | Yes/No/Not sure | No | BP-701 or BP-702 = Yes | SCOMET exports require an IEC even where other exemptions would apply (`REGISTRATION_UNIVERSE.md` §4); "Not sure" routes to Category D. | User input, Category D if unsure | No | No |
| BP-710 | Does the business make or receive any other cross-border payments not already covered above — e.g., royalty, technical/consultancy fees, foreign contractor payments, or subscriptions? | Yes/No | No | BP-011 = Yes | Catch-all for foreign-currency exposure not captured by the goods/services/investment questions above; feeds TDS-on-foreign-remittance considerations (Category D). | User input, Category D | No | No |

---

## Phase 9 — State-Specific Questions

Fires when **BP-010 = Yes**. Deliberately does *not* re-ask about employee locations (already captured at BP-504) — this phase covers non-employee-driven state presence (offices, branches, warehouses).

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-801 | Besides the principal place of business (BP-005), in which other state(s)/UT(s) does the business have a registered office, branch, warehouse, depot, or other place of business? | State/UT multi-select | No | BP-010 = Yes | Drives per-state GST registration count, Shops & Establishments registration count, and Trade Licence count (`REGISTRATION_UNIVERSE.md` §3, §8, §16). | User input, confirmed by lease/ownership documents per location | No | Yes |
| BP-802 | Is the business's principal place of business (or any additional location from BP-801) located in a GST special-category state? | System-derived (from BP-005/BP-801 against the special-category-state list) | No | Always evaluated once BP-005/BP-801 are known | Special-category states carry lower GST thresholds (₹20L/₹10L vs. ₹40L/₹20L, `REGISTRATION_UNIVERSE.md` §3) — this is a lookup, not a user judgment call. | System-derived (reference table) | Yes | No |

---

## Phase 10 — Industry-Specific Questions

Fires based on **BP-006/BP-007** (nature of business) signals, and independently for the two elective-recognition questions (BP-909, BP-910).

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-901 | Is the business a food business at any stage — manufacture, processing, packaging, storage, transport, distribution, sale, catering, or import of food? | Yes/No | No | BP-006 = Food business, or text-matched keywords in BP-007 | Gateway to FSSAI (`REGISTRATION_UNIVERSE.md` §15) — tier (Registration/State/Central) is then determined by BP-012 (turnover) against the 1 April 2026 revised bands. | User input | No | No |
| BP-902 | Is the business engaged in a manufacturing or industrial process? | Yes/No | No | BP-006 = Manufacturing, or text-matched keywords in BP-007 | Gateway to Factories Act (already partly captured at BP-505/506) and Pollution Control Board Consent. | User input | No | No |
| BP-903 | (If manufacturing) What is the general nature of the industrial process or product? | Text / Single select of broad categories | No | BP-902 = Yes | Needed to map the business against CPCB's Red/Orange/Green/White pollution-category classification (257 sectors, `REGISTRATION_UNIVERSE.md` §18) — exact classification is **not enumerable from a simple question** and is routed to Category D (professional review against the CPCB list). | User input, Category D for final classification | No | No |
| BP-904 | Does the business manufacture, repair, or deal in weighing/measuring instruments, or pre-pack any commodity for sale? | Yes/No | No | BP-006/BP-007 relevant | Gateway to Legal Metrology registration/licensing (`REGISTRATION_UNIVERSE.md` §19). | User input | No | No |
| BP-905 | Does the business manufacture or import any product that might be covered by a mandatory BIS Quality Control Order (e.g., electronics, toys, cement, steel, iron/steel products)? | Yes/No/Not sure | No | BP-006/BP-007 relevant | BIS certification is only mandatory for QCO-notified products (679+ categories under 187 QCOs as of March 2025, `REGISTRATION_UNIVERSE.md` §20) — this cannot be reliably self-assessed by the business owner; "Not sure" and "Yes" both route to Category D. | User input, Category D | No | No |
| BP-906 | Does the business manufacture, sell, distribute, or import drugs or cosmetics? | Yes/No | No | BP-006/BP-007 relevant | Gateway to Drug Licence (`REGISTRATION_UNIVERSE.md` §24). | User input | No | No |
| BP-907 | Does the business occupy premises that might require a Fire NOC — e.g., a multi-storey building, hotel, hospital, mall, factory, or other high-occupancy premises? | Yes/No/Not sure | No | BP-006/BP-007 relevant, or BP-505 = Factory | Fire NOC is frequently a gating requirement for other approvals (Trade Licence, Occupancy Certificate) per `REGISTRATION_UNIVERSE.md` §17; "Not sure" routes to Category D. | User input, Category D | No | No |
| BP-908 | Does the business want to pursue trademark registration for its brand name/logo? | Yes/No | No | Always offered (elective, not a compliance obligation) | Purely elective per `REGISTRATION_UNIVERSE.md` §21 — captured as an intent signal, not an applicability determination. | User input | No | No |
| BP-909 | Does the business want to pursue Udyam (MSME) registration? If Yes, what is the current investment in plant, machinery, or equipment? | Yes/No + Currency (₹) | No | Always offered | Udyam is optional but a precondition for MSME benefits (`REGISTRATION_UNIVERSE.md` §13); classification needs both investment (this question) and turnover (BP-012, already captured). | User input | No | No |
| BP-910 | Does the business want to pursue Startup India / DPIIT recognition? | Yes/No | No | BP-001 ∈ {Private Limited, LLP, registered Partnership, Cooperative/Multi-State Cooperative} and BP-004 (formation date) within the last 10 years and BP-012 < ₹200Cr (₹300Cr for DeepTech) | Eligibility is entity-type-restricted per `REGISTRATION_UNIVERSE.md` §14 — **this entity-type restriction list itself was flagged as not independently cross-verified against the primary DPIIT notification**, so eligibility should be treated as provisional pending professional confirmation (Category D). | User input, Category D to confirm eligibility | No | No |

---

## Phase 11 — Ownership / Related Party Questions

Fires for every operating business with more than one responsible person (i.e., excludes solo proprietorships and single-member OPCs from most of this phase), and specifically whenever Phase 2/7 flag ownership changes.

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-1001 | Who are the directors / partners / designated partners / trustees / Karta / governing-body members of the business, and what are their DIN/DPIN numbers where applicable? | Text list (name + role + ID number) | No | BP-001 ≠ Proprietorship (or, for HUF, reuses BP-171) | Foundational ownership/control record — feeds related-party detection (BP-1004) and cross-checks against Phase 2/7 director-count questions. | Document (MOA/AOA, partnership deed, LLP Agreement, trust deed) / MCA portal | Partial | Yes |
| BP-1002 | What is the shareholding pattern or capital-contribution ratio among the owners? | Document upload / structured table | No | BP-001 ≠ Proprietorship, HUF | Needed for dividend/profit-distribution computations and for related-party/control determination. | Document (share register, partnership deed, LLP Agreement) | Partial | Yes |
| BP-1003 | Are any of the business's directors/partners/shareholders/trustees also directors/partners/shareholders in any other business? | Yes/No | No | BP-1001 answered | First-pass related-party screen. | User input | No | No |
| BP-1004 | Does the business transact (sales, purchases, loans, rent, services) with any related party — common directors, relatives, or group/associate companies? | Yes/No | No | BP-1003 = Yes | Related-party-transaction gateway; feeds BP-306 (Income Tax) and BP-1005 below. | User input, Category D | No | No |
| BP-1005 | Does the business have any transactions with an "associated enterprise" located outside India? | Yes/No | No | BP-1004 = Yes and BP-011 = Yes | Transfer-pricing gateway — deliberately not researched in depth in this pass (see Research Limitations); routed to Category D regardless of answer. | User input, Category D | No | No |
| BP-1006 | Is the business part of a group with a common parent/holding company (i.e., does it hold, or is it held by, another entity)? | Yes/No | No | BP-1001 answered | Group-structure fact relevant to consolidated reporting considerations and Sec. 24 (Input Service Distributor) applicability (Phase 3). | User input | No | No |
| BP-1007 | Has there been any change in controlling ownership (e.g., transfer of more than 25% of shares/capital) during the year? | Yes/No | No | BP-014 = Already operating | Triggers event-based MCA filings (Phase 7) and may have tax implications (e.g., carry-forward-of-losses restrictions) — Category D. | User input, Category D | No | No |

---

## Phase 12 — Accounting & Financial Activity Questions

Fires for every operating business (BP-014 = Already operating); several sub-questions are elective/occurrence-based.

| ID | Question | Type / Options | Onboarding? | Trigger | Why / Used for | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|---|---|
| BP-1101 | What accounting/bookkeeping system does the business currently use? | Single select — Tally / Zoho Books / QuickBooks / Other named software / Excel or manual records / None | No | BP-014 = Already operating | Determines the ceiling of what can later be integration-derived (Phase 15) rather than manually entered. | User input | No | No |
| BP-1102 | Does the business maintain regular books of account? | Yes/No | No | BP-014 = Already operating | Baseline bookkeeping-hygiene signal, relevant to audit-readiness and Category D advisory. | User input | No | No |
| BP-1103 | Has the business taken any secured or unsecured loans during the year? If Yes, approximate amount. | Yes/No + Currency (₹) | No | BP-014 = Already operating | Feeds balance-sheet completeness and, for companies, may intersect with Companies Act loan/security provisions (Category D). | User input, confirmed by loan documents | No | Yes |
| BP-1104 | Has the business made any investments (shares, mutual funds, property, fixed deposits, etc.) during the year? | Yes/No | No | BP-014 = Already operating | Relevant to income characterization (business income vs. capital gains/other sources) — Category D for classification. | User input | No | No |
| BP-1105 | Has the business given any loan or advance to a director, partner, or related party? | Yes/No | No | BP-1004 = Yes | For companies, this intersects with restrictions on loans to directors/related parties under the Companies Act — **not independently researched in this pass**; routed to Category D. | User input, Category D | No | No |
| BP-1106 | Has the business received any government grant, subsidy, or incentive during the year? | Yes/No | No | BP-014 = Already operating | Relevant to income characterization and to MSME/Startup India benefit tracking. | User input | No | No |
| BP-1107 | Does the business hold fixed assets such as property, plant, machinery, or vehicles? | Yes/No | No | BP-014 = Already operating | Relevant to depreciation computation and asset-register completeness. | User input, confirmed by asset register/invoices | No | Yes |
| BP-1108 | Has the business had any cash transaction or aggregate cash dealing during the year that might qualify as a "high-value transaction" for statutory reporting purposes? | Yes/No/Not sure | No | BP-301 (cash %) is non-trivial | Overlaps conceptually with BP-307 (Phase 4) but focuses on transaction-level rather than proportion-level cash exposure; routed to Category D given the underlying reporting thresholds were not researched in this pass. | User input, Category D | No | No |

---

## Phase 13 — Registrations & Licences (current-holdings inventory)

**Design note:** this phase is deliberately **not** a re-derivation of applicability (that's what Phases 2–10 already do). It is a gap-analysis checklist: "what does the business already hold," so the eventual applicability engine can compare *should-have* (derived from Phases 1–10) against *does-have* (this phase) and surface gaps or unnecessary holdings. Registrations #1 PAN, #2 TAN, #3 GST, and #4 IEC are **not repeated here** — they already have dedicated capture questions (BP-003, BP-401, BP-201, BP-704 respectively) that serve both the applicability and holdings purpose at once, since those four are near-universal enough to ask inline. IDs below mirror the registration's own number in `REGISTRATION_UNIVERSE.md` for direct cross-reference (e.g., BP-1205 ↔ Registration #5).

Each row's question is of the form: *"Does the business currently hold [registration]?"* — Type: single select (Yes, currently hold / No / Applied, pending / Not applicable to this business), with a document-upload option when Yes.

| ID | Registration (↔ `REGISTRATION_UNIVERSE.md` #) | Onboarding? | Trigger | Source | Auto? | Doc? |
|---|---|---|---|---|---|---|
| BP-1205 | Professional Tax (Registration/Enrolment Certificate) | No | BP-008 = Yes and BP-504 includes a PT-levying state | Document (PTRC/PTEC certificate) | Partial | Yes |
| BP-1206 | EPFO | No | BP-501 ≥ 20 (or voluntary opt-in) | Document (EPFO establishment code) / EPFO portal | Partial | Yes |
| BP-1207 | ESIC | No | BP-501 ≥ 10 and BP-502 > 0 | Document (ESIC establishment code) / ESIC portal | Partial | Yes |
| BP-1208 | Shops & Establishments | No | BP-008 = Yes or any commercial premises exists | Document (S&E Registration Certificate) | Partial | Yes |
| BP-1209 | Factories Act Licence | No | BP-505 = Factory | Document (Factory Licence) | Partial | Yes |
| BP-1210 | Contract Labour (Regulation & Abolition) Act — Registration/Licence | No | BP-503 = Yes | Document | Partial | Yes |
| BP-1211 | Labour Welfare Fund | No | BP-504 includes an LWF-levying state | Document | Partial | Yes |
| BP-1212 | Apprentices Act (NATS registration) | No | BP-501 ≥ 4 | Document / NATS portal | Partial | Yes |
| BP-1213 | Udyam Registration | No | BP-909 = Yes (already holds) | Document / Udyam portal | Yes (via Udyam API) | Yes |
| BP-1214 | Startup India (DPIIT) Recognition | No | BP-910 = Yes (already holds) | Document / Startup India portal | Partial | Yes |
| BP-1215 | FSSAI Registration/Licence | No | BP-901 = Yes | Document / FoSCoS portal | Partial | Yes |
| BP-1216 | Trade Licence (Municipal) | No | Any physical premises exists | Document | No | Yes |
| BP-1217 | Fire NOC | No | BP-907 = Yes/Not sure | Document | No | Yes |
| BP-1218 | Pollution Control Board Consent (CTE/CTO) | No | BP-902 = Yes | Document | No | Yes |
| BP-1219 | Legal Metrology Registration/Licence | No | BP-904 = Yes | Document | No | Yes |
| BP-1220 | BIS Certification (ISI/CRS) | No | BP-905 = Yes/Not sure | Document | No | Yes |
| BP-1221 | Trademark Registration | No | BP-908 = Yes (already holds) | Document / IP India portal | Partial | Yes |
| BP-1222 | FCRA Registration | No | BP-162 = Yes | Document / FCRA portal | Partial | Yes |
| BP-1223 | RCMC | No | BP-708 = Yes | Document / DGFT e-RCMC portal | Partial | Yes |
| BP-1224 | Drug Licence | No | BP-906 = Yes | Document | No | Yes |

---

## Phase 14 — Document-Derivable Information

Consolidated view of every question above whose **preferred source is a document** (Certificate of Incorporation, registration certificate, deed, filed return, financial statement, etc.) rather than free-typed user input. Order matches first appearance above.

| Document | Question(s) it can answer | Notes |
|---|---|---|
| PAN card / PAN allotment letter | BP-003 | Universal. |
| Certificate of Incorporation / Registration Certificate | BP-001 (confirmation), BP-004, BP-140, BP-120 | Entity-type-specific certificate. |
| Partnership Deed | BP-110 (confirmation), BP-111, BP-112, BP-1001, BP-1002 | Also source for partner profit-sharing ratio. |
| LLP Agreement | BP-121, BP-122, BP-1001, BP-1002 | |
| MOA / AOA, share register | BP-141, BP-142, BP-1001, BP-1002 | |
| AOC-4 / annual filing | BP-143, BP-602 | Paid-up capital and filing-currency check. |
| GST Registration Certificate | BP-201, BP-202, BP-203 | |
| TAN allotment letter | BP-401 | |
| IEC Certificate | BP-704 | |
| RBI/AD-bank approval letter | BP-191 | Foreign office only. |
| Nominee consent (Form INC-3) | BP-151 | OPC only. |
| Trust deed / registration certificate / Charity Commissioner order | BP-165, BP-171 (HUF deed for BP-171) | |
| 12A/12AB registration order | BP-160 | |
| 80G registration order | BP-161 | |
| AGM minutes | BP-601 | |
| MCA master data (director/shareholding records) | BP-141, BP-142, BP-603, BP-1001 | |
| Loan/security documents | BP-605, BP-1103, BP-1105 | |
| Registration certificates for #5–24 (per registration) | BP-1205–BP-1224 | See Phase 13. |
| Prior-year ITR / tax computation | BP-303, BP-305 | |
| Asset register / purchase invoices | BP-1107 | |
| Audited financial statements / last-filed GST return | BP-012 (turnover, where available) | Preferred over a user-estimated figure whenever available. |

## Phase 15 — Integration-Derivable Information

Facts that, **once a corresponding system integration exists**, should be pulled automatically rather than asked at all — this section states the ceiling to design toward, not a claim that these integrations exist today. None of these are built; every one is currently a document/user-input fallback (see the **Auto?** column throughout, which is "Partial" or "No" for all of them today).

| Potential integration | Question(s) it would answer | Current fallback |
|---|---|---|
| Income Tax e-filing / PAN verification API | BP-003, BP-303, BP-305 | Document upload / user input |
| GSTN API (by PAN or GSTIN) | BP-009, BP-201, BP-202, BP-203, BP-204, BP-012 (turnover, via GSTR-3B/9 summaries) | Document upload / user input |
| MCA21 API (by CIN/LLPIN) | BP-140, BP-120, BP-141, BP-142, BP-143, BP-602, BP-603, BP-605 | Document upload / user input |
| Udyam Registration API (by PAN) | BP-1213 | Document upload |
| DGFT IEC/RCMC portal API | BP-704, BP-1223 | Document upload |
| EPFO/ESIC establishment-code lookups | BP-1206, BP-1207 | Document upload |
| Accounting software integration (Tally/Zoho Books/QuickBooks, per BP-1101) | BP-012 (turnover), BP-1103, BP-1104, BP-1107 | User input / document upload |
| Payroll software integration | BP-501, BP-502, BP-503 | User input |
| FCRA portal (by registration number) | BP-1222 | Document upload |
| Trademark / IP India status API | BP-1221 | Document upload |

---

## Question Dependency Map

Selected high-value IF/THEN chains (not exhaustive of every single trigger already stated per-question above, but the structural backbone of the progressive-questioning logic):

```
IF BP-001 = "Proprietorship"              THEN ask BP-101
IF BP-001 = "Partnership Firm"            THEN ask BP-110–BP-112
IF BP-001 = "LLP"                         THEN ask BP-120–BP-122, and Phase 7 (BP-601–605, excluding AGM-only BP-601)
IF BP-001 ∈ {OPC, Private Ltd,
             Public Ltd, Section 8}       THEN ask BP-140–BP-143, and Phase 7 (BP-601–605)
IF BP-001 = "OPC"                         THEN additionally ask BP-150–BP-151
IF BP-001 = "Public Limited Company"      THEN additionally ask BP-153
IF BP-001 ∈ {Section 8, Trust, Society}   THEN ask BP-160–BP-162
IF BP-001 ∈ {Trust, Society, Cooperative} THEN ask BP-164–BP-165
IF BP-001 = "HUF"                         THEN ask BP-170–BP-172
IF BP-001 = "Foreign Company Office"      THEN ask BP-190–BP-193

IF BP-009 = "Yes"                         THEN ask Phase 3 (BP-201–BP-210)
IF BP-009 ∈ {"No","Not sure"}
   AND BP-012 near threshold              THEN ask BP-209 (predictive)
IF BP-205 = "Yes" OR BP-206 = "Yes"
   OR BP-207 = "Yes" OR BP-208 = "Yes"    THEN GST registration is compulsory regardless of BP-012 (Sec. 24 CGST Act)

IF BP-008 = "Yes"                         THEN ask Phase 6 (BP-501–BP-506)
IF BP-501 >= 10                           THEN ask BP-502 (ESIC wage-band); flag ESIC review
IF BP-501 >= 20                           THEN flag EPFO mandatory (BP-1206 becomes "should hold")
IF BP-501 >= 30                           THEN flag Apprentices Act mandatory (BP-1212 becomes "should hold")
IF BP-503 = "Yes"                         THEN flag Contract Labour Act review (state-variant threshold — Category D)
IF BP-505 = "Factory"                     THEN ask BP-506; flag Factories Act review
IF BP-504 includes a PT-levying state     THEN flag Professional Tax review (BP-1205)
IF BP-504 includes an LWF-levying state   THEN flag Labour Welfare Fund review (BP-1211)

IF any BP-402 selection is made,
   OR BP-008 = "Yes"                      THEN ask BP-401 (TAN)

IF BP-011 = "Yes"                         THEN ask Phase 8 (BP-701–BP-710)
IF BP-701 = "Yes" OR BP-702 = "Yes"       THEN ask BP-704 (IEC), BP-705, BP-709 (SCOMET)
IF BP-708 = "Yes"                         THEN flag RCMC requirement (BP-1223)
IF BP-706 = "Yes" OR BP-707 = "Yes"       THEN route to Category D (FEMA — not researched in this pass)

IF BP-010 = "Yes"                         THEN ask Phase 9 (BP-801–BP-802)

IF BP-006/BP-007 indicate food            THEN ask BP-901; IF Yes THEN determine FSSAI tier from BP-012
IF BP-006/BP-007 indicate manufacturing,
   OR BP-505 = "Factory"                  THEN ask BP-902–BP-906 as applicable
IF BP-902 = "Yes"                         THEN ask BP-903 (route to Category D for CPCB category), flag PCB Consent (BP-1218)
IF BP-905 ∈ {"Yes","Not sure"}            THEN route to Category D (BIS QCO match)
IF BP-907 ∈ {"Yes","Not sure"}            THEN flag Fire NOC review (BP-1217)
IF BP-908 = "Yes"                         THEN elective Trademark path (BP-1221)
IF BP-909 = "Yes"                         THEN elective Udyam path (BP-1213)
IF BP-910 = "Yes"                         THEN check BP-001/BP-004/BP-012 eligibility, route to Category D to confirm

IF BP-1003 = "Yes"                        THEN ask BP-1004
IF BP-1004 = "Yes"                        THEN ask BP-1005, BP-1105; route both to Category D
IF BP-1005 = "Yes"                        THEN transfer-pricing flag — Category D, unresearched domain

IF BP-162 = "Yes"                         THEN flag FCRA requirement (BP-1222)
```

---

## Required Initial Onboarding Dataset

Exactly the 15 questions in **Phase 1** (BP-001 through BP-015). Nothing else is asked before this set is complete; every later phase is gated off one or more of these answers (principally BP-001, BP-006, BP-008, BP-009, BP-010, BP-011, BP-012, BP-014).

## Questions That Should Be Asked Only Conditionally

Every question outside Phase 1 — i.e., BP-101 through BP-1224 (116 questions across Phases 2–13). None of these should be presented to a business for which the governing trigger condition (stated per-question above, and summarized in the Question Dependency Map) has not been met.

## Questions That Should Preferably Be Automatically Derived

Cross-reference of **Phase 14** (document-derivable) and **Phase 15** (integration-derivable) — in short, every registration/identifier number (PAN, TAN, GSTIN, CIN, LLPIN, IEC, Udyam number, RBI UIN), every incorporation/registration date, paid-up capital, and (once accounting/GST integration exists) turnover itself. These are marked "Auto: Partial" or "Auto: Yes" throughout rather than "No" — today's fallback is document upload or user input, but the design ceiling is automatic derivation.

## Professional Follow-Up / Escalation Questions

Every question tagged **Category D** above, consolidated:

- BP-101 (proprietor's other income sources — completeness check)
- BP-172 (HUF partition validity — requires AO order)
- BP-301 (exact cash-transaction percentage for tax-audit threshold)
- BP-302 (presumptive-scheme eligibility — thresholds not researched in this pass)
- BP-303, BP-305 (prior-year loss carry-forward; concessional-regime election — both need prior-return confirmation)
- BP-304, BP-306 (foreign income/assets; foreign-related-party transactions)
- BP-307 (SFT high-value-transaction awareness)
- BP-405 (TDS-credit reconciliation)
- BP-706, BP-707 (FDI/ODI, foreign bank accounts/ECB — FEMA, not researched in this pass)
- BP-709 (SCOMET match, if "Not sure")
- BP-710 (other cross-border payments)
- BP-903 (CPCB Red/Orange/Green/White classification — requires matching against a 257-sector list not enumerated in this knowledge base)
- BP-905 (BIS QCO product match — requires matching against 679+ product categories under 187 QCOs, not enumerated in this knowledge base)
- BP-907 (Fire NOC applicability, if "Not sure")
- BP-910 (Startup India/DPIIT entity-type eligibility — flagged as unverified against the primary DPIIT notification in `REGISTRATION_UNIVERSE.md` §14)
- BP-1004, BP-1005 (related-party transactions; transfer pricing / associated-enterprise determination — transfer pricing was not researched at all in this pass)
- BP-1105 (loans to directors/related parties — Companies Act restriction, not researched in this pass)
- BP-1108 (high-value cash transaction — underlying SFT thresholds not researched in this pass)

These are not weaknesses in the questionnaire — they are the honest boundary between "a business owner can self-report this" and "this needs a professional's judgment," which is exactly the CA-workflow distinction this document was asked to preserve.

---

## Sources

This document performed **no new external research** — by design, per the task brief ("research only what is necessary to validate that each information category is relevant"). Every threshold, form name, and trigger condition cited above traces back to:

- [`ENTITY_TYPES.md`](ENTITY_TYPES.md) — entity-type structural facts (director/shareholder minimums, audit regimes, MCA applicability, closure mechanisms).
- [`REGISTRATION_UNIVERSE.md`](REGISTRATION_UNIVERSE.md) — every registration trigger, threshold, and authority cited in Phases 3–10 and 13, including the three prominently-flagged recent threshold changes (FSSAI turnover bands eff. 1 Apr 2026, MSME/Udyam classification eff. 1 Apr 2025, ESIC's non-uniform 10-vs-20 employee threshold).

Both source files carry their own T1–T5 citations (primary legislation through general secondary sources) for every individual claim — this document does not re-cite them individually to avoid duplication; consult the linked file for the underlying citation on any specific threshold.

**Not consulted, because they don't yet contain content:** `SOURCE_HIERARCHY.md`, `MASTER_COMPLIANCE_MAP.md`, `MASTER_QUESTION_BANK.md` (all three are placeholder stubs — see the note at the top of this file).

## Research Limitations / Open Questions

Carried forward from the two source files, to the extent they affect question design here:

1. **Transfer pricing / "associated enterprise" definition (BP-1005, BP-306) is entirely unresearched.** This questionnaire can only detect the *existence* of a possible trigger (foreign-related-party transactions); it cannot yet ask the follow-up questions a real transfer-pricing engagement would require, because that domain hasn't been researched at all yet.
2. **State-variant thresholds are asked as facts (which state), not resolved into a threshold table.** Professional Tax, Labour Welfare Fund, Shops & Establishments, and Contract Labour Act all have state-by-state variation that `REGISTRATION_UNIVERSE.md` explicitly flagged as not exhaustively catalogued. BP-504/BP-801 collect *which* states — the actual per-state threshold lookup table needs to be built in a dedicated `state_compliance` research pass before the applicability engine can resolve these into a Yes/No.
3. **CPCB Red/Orange/Green/White sector list (BP-903) and BIS QCO product list (BP-905) are not enumerated anywhere in this knowledge base.** Both questions can only capture a screening signal; final classification needs either a dedicated reference-data import (the actual CPCB/BIS lists) or professional review — currently routed to Category D by necessity, not choice.
4. **Startup India/DPIIT entity-type eligibility (BP-910)** was flagged in `REGISTRATION_UNIVERSE.md` §14 as sourced from secondary summaries, not cross-verified against the primary DPIIT notification — the eligibility check in the dependency map should be treated as provisional.
5. **Cooperative societies' governing statute is an open, logged conflict** (`05_conflicts_and_review/conflicts/cooperative_societies_governing_act.md`) — BP-164/BP-165 capture the sub-type and registering authority as reported by the user, but the applicability engine should not assume this resolves the underlying statutory ambiguity.
6. **Presumptive taxation scheme thresholds (BP-302), SFT high-value-transaction thresholds (BP-307, BP-1108), and Companies Act director-loan restrictions (BP-1105)** are referenced as *concepts* the questionnaire should screen for, but none of the specific numeric thresholds have been researched in any pass to date — a dedicated `income_tax` and `mca_companies` domain pass is needed before these Category D flags can become actual rules.
7. **No compliance rules were created in this task**, consistent with the brief — everything above is input-collection design only. The applicability logic implied throughout (e.g., "BP-501 ≥ 20 → EPFO") is written as illustrative dependency-map shorthand, not as a finished `04_rules/` rule; it still needs the dedicated procedure-level research CLAUDE.md's pipeline calls for before being encoded as an actual rule.
8. **Business closure/dissolution intake is deliberately out of scope for this pass, and is a real gap, not an oversight to gloss over.** The task brief's completeness checklist explicitly names it. This questionnaire is framed around *onboarding an operating (or about-to-operate) business* (BP-014); winding a business down is a distinct lifecycle event needing its own question set — e.g., which closure mechanism applies (voluntary strike-off vs. formal winding-up vs. partition vs. dissolution-by-resolution, all already documented per entity type in `ENTITY_TYPES.md`), outstanding liabilities, asset disposal, pending litigation, and registration-cancellation sequencing across every registration the business holds (Phase 13). Recommend a dedicated `BUSINESS_CLOSURE_QUESTIONNAIRE.md` pass once this file is validated, rather than retrofitting closure questions into an onboarding-shaped document.
