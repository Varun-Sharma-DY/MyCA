# Applicability Rules

Purpose: The atomic, engine-ready rule set for determining which registrations and compliance domains apply to a given business. Each rule is a **formalization** of facts already established in [`../00_master/ENTITY_TYPES.md`](../00_master/ENTITY_TYPES.md) and [`../00_master/REGISTRATION_UNIVERSE.md`](../00_master/REGISTRATION_UNIVERSE.md) — restated here in atomic RULE-ID form so they can eventually be evaluated programmatically. **No new thresholds, dates, or legal facts were researched for this file.** Where the source files flagged a gap, that gap is carried forward as `REQUIRES PROCEDURE-LEVEL RESEARCH` rather than resolved by invention, per the task brief and `CLAUDE.md` §16.

This is **not** `04_rules/` content. Per `CLAUDE.md` §12, rules belong in `04_rules/` only after the underlying procedure has been researched and verified domain-by-domain. What follows is the applicability layer — it determines *that* a domain is in play, not the full procedural content of that domain (deadlines, exact form fields, penalty computations, etc.).

## Rule ID scheme

`RULE-<DOMAIN>-<###>`, where `<DOMAIN>` is a short code for the registration/compliance area (matching `REGISTRATION_UNIVERSE.md`'s registration names where one exists) and `<###>` numbers multiple rules within the same domain (e.g., GST has a threshold-based rule and a compulsory-category rule).

## Confidence / verification status legend

Reused from `CLAUDE.md` §8, not a new scale:
- **SUPPORTED** — condition and threshold clearly stated and consistently sourced in the master files; no known state-variance or unresolved gap affecting the rule itself.
- **PARTIALLY VERIFIED** — the rule's direction is correct, but a specific figure, scope, or eligibility list has a documented gap (state-variant threshold not exhaustively catalogued, list not cross-verified against a primary source).
- **PROFESSIONAL REVIEW REQUIRED** — the rule cannot be resolved by self-report at all; needs matching against an external reference list not in this knowledge base, or professional judgment.
- **REQUIRES PROCEDURE-LEVEL RESEARCH** — used instead of the above where the *entire domain*, not just one figure within it, has not yet been researched (currently: Customs only).

---

## RULE-PAN-001

**Compliance:** PAN (Permanent Account Number)

**IF:** the business is any operating or about-to-operate entity or individual.

**THEN:** PAN applicability = TRUE (universal).

**ELSE:** N/A — no carve-out identified.

**Additional conditions:** A proprietorship uses the proprietor's own personal PAN rather than obtaining a separate business PAN; every other entity type obtains its own PAN distinct from its owners'/members' personal PANs.

**Required business information:** Entity type.

**Related questionnaire questions:** BP-001, BP-003.

**Source:** `REGISTRATION_UNIVERSE.md` §1; `ENTITY_TYPES.md` §1–12 (per-entity "PAN requirement" subsections).

**Confidence:** SUPPORTED.

---

## RULE-TAN-001

**Compliance:** TAN (Tax Deduction and Collection Account Number)

**IF:** the business has employees (salary payments) **OR** makes contractor/professional/rent/interest/commission payments above the relevant threshold **OR** is liable to collect TCS.

**THEN:** TAN applicability = TRUE.

**ELSE:** TAN not currently required; re-evaluate if payment patterns change.

**Additional conditions:** Exceptions exist for deductions under Sec. 194-IA (property sale) and Sec. 194-IB (rent by individuals/HUFs not subject to audit) — old-Act numbering; these narrow exceptions are not independently re-verified against the Income-tax Act, 2025 renumbering.

**Required business information:** Whether the business has employees; categories of payments made (salary, contractor, professional fee, rent, interest, commission); whether the business collects TCS.

**Related questionnaire questions:** BP-008, BP-401, BP-402, BP-403.

**Source:** `REGISTRATION_UNIVERSE.md` §2.

**Confidence:** SUPPORTED for the existence-trigger; **PARTIALLY VERIFIED** for the exact threshold per payment category, since individual TDS-section thresholds were not researched in this project yet.

---

## RULE-GST-001

**Compliance:** GST Registration (turnover-based)

**IF:** aggregate turnover exceeds ₹40 lakh (goods, normal-category states) or ₹20 lakh (services, normal-category states); or ₹20 lakh (goods) / ₹10 lakh (services) in special-category states.

**THEN:** GST registration applicability = TRUE.

**ELSE:** Registration not mandatory on turnover grounds alone; voluntary registration remains available; re-evaluate against RULE-GST-002 (compulsory categories) before concluding GST is not applicable.

**Additional conditions:** Threshold band depends on (a) whether the state is a GST special-category state, and (b) whether the business primarily supplies goods, services, or both.

**Required business information:** State(s) of operation; nature of supply (goods/services/both); aggregate turnover.

**Related questionnaire questions:** BP-005, BP-012, BP-210, BP-801, BP-802.

**Source:** `REGISTRATION_UNIVERSE.md` §3, citing the CGST Act, 2017 and CBIC/GST Council material.

**Confidence:** SUPPORTED.

---

## RULE-GST-002

**Compliance:** GST Registration (compulsory categories, irrespective of turnover)

**IF:** the business makes inter-state taxable supply, **OR** acts as a casual taxable person, **OR** is liable under reverse charge, **OR** is a non-resident taxable person, **OR** is required to deduct tax under Sec. 51, **OR** supplies as an agent on behalf of another taxable person, **OR** acts as an Input Service Distributor, **OR** supplies goods/services through (or as) an e-commerce operator.

**THEN:** GST registration is compulsory regardless of turnover.

**ELSE:** N/A — fall back to RULE-GST-001.

**Additional conditions:** These categories are drawn directly from Sec. 24, CGST Act — a primary-legislation-sourced list, not a secondary summary.

**Required business information:** Nature of supply chain (inter-state, e-commerce, agency, reverse charge, ISD status).

**Related questionnaire questions:** BP-205, BP-206, BP-207, BP-208.

**Source:** `REGISTRATION_UNIVERSE.md` §3, citing Sec. 24 CGST Act (T1, primary).

**Confidence:** SUPPORTED.

---

## RULE-ITAX-001

**Compliance:** Income Tax — applicable regime

**IF:** entity type = Proprietorship or HUF → individual/HUF slab rates apply to business income.
**IF:** entity type = Partnership Firm or LLP → flat 30% + surcharge (12% above ₹1 crore) + 4% cess.
**IF:** entity type ∈ {OPC, Private Limited, Public Limited} → domestic company rate (25% if prior-year turnover ≤ ₹400 crore, else 30%) + surcharge + 4% cess.
**IF:** entity type = Section 8 Company, Trust, or Society → surplus is exempt only if separately registered under Sec. 12A/12AB; otherwise taxable as a normal entity of that legal form.
**IF:** entity type = Cooperative Society → Sec. 80P activity-specific deductions apply; no blanket exemption.
**IF:** entity type = Foreign Company Office → flat 35% + surcharge (0%/2%/5% tiered) + 4% cess, on India-sourced income only.

**THEN:** the matched regime above applies; Income Tax itself is universally applicable (this rule selects *which* regime, not *whether* Income Tax applies at all).

**ELSE:** N/A — every entity type has a matched regime above.

**Additional conditions:** **Critical:** the Income-tax Act, 1961 has been replaced by the Income-tax Act, 2025 (effective 1 April 2026). Rates/deductions are reported as substantively unchanged, but every old-Act section number cited throughout this knowledge base (44AB, 12A, 80P, 171, etc.) has not yet been mapped to its 2025-Act equivalent.

**Required business information:** Entity type; prior-year turnover (for company-rate eligibility); 12A/12AB registration status (for non-profits).

**Related questionnaire questions:** BP-001, BP-012, BP-160.

**Source:** `ENTITY_TYPES.md` §1–12 (per-entity "Income-tax treatment" subsections) and its Income-tax Act 2025 critical note.

**Confidence:** SUPPORTED for the entity→regime mapping; **PARTIALLY VERIFIED** for the exact current section numbers given the Act transition.

---

## RULE-ITAX-002

**Compliance:** Income Tax — Tax Audit (Sec. 44AB, old-Act numbering)

**IF:** business turnover > ₹1 crore (or > ₹10 crore where cash receipts/payments ≤ 5% of total transactions), **OR** professional gross receipts > ₹50 lakh.

**THEN:** tax audit applicability = TRUE.

**ELSE:** tax audit not triggered on turnover grounds; a presumptive-taxation election may still interact with this determination (see Additional conditions).

**Additional conditions:** Presumptive-taxation-scheme interaction (Sec. 44AD/44ADA/44AE-type provisions, old numbering) was flagged in `BUSINESS_PROFILE_QUESTIONNAIRE.md` as **not researched** — mark `REQUIRES PROCEDURE-LEVEL RESEARCH` for any business that has elected or may be eligible for a presumptive scheme, since it can change this rule's outcome.

**Required business information:** Turnover; percentage of transactions in cash; nature of business (trading/manufacturing vs. profession); presumptive-scheme election status.

**Related questionnaire questions:** BP-012, BP-301, BP-302, BP-006.

**Source:** `ENTITY_TYPES.md` §1–2, §8 (repeated Sec. 44AB citations); `REGISTRATION_UNIVERSE.md` cross-references.

**Confidence:** SUPPORTED for the threshold figures; **PARTIALLY VERIFIED** given the Sec. 44AB → Sec. 63 renumbering (Income-tax Act 2025) is not yet fully mapped, and **REQUIRES PROCEDURE-LEVEL RESEARCH** for the presumptive-scheme interaction.

---

## RULE-TDS-001 / RULE-TDS-002

**Compliance:** TDS obligation (001) / TCS obligation (002)

**IF (001):** the business makes salary, contractor, professional-fee, rent, interest, or commission payments above the section-specific threshold.
**IF (002):** the business sells specified goods (e.g., scrap, specified high-value goods) or operates as an e-commerce operator collecting on behalf of sellers.

**THEN:** a TDS (001) or TCS (002) obligation exists for that payment/transaction category.

**ELSE:** No obligation on the categories not selected.

**Additional conditions:** This rule can currently only confirm **that** an obligation-category is in scope — it cannot resolve to a specific section, rate, or exact threshold, because the ~15 individual TDS/TCS provisions in normal SME use have not been researched in this project (see `MASTER_COMPLIANCE_MAP.md`'s baseline-regime notes).

**Required business information:** Categories of payments made; whether TCS-triggering sales/e-commerce activity occurs.

**Related questionnaire questions:** BP-402, BP-403.

**Source:** `REGISTRATION_UNIVERSE.md` §2 (TAN, as the umbrella registration); section-level detail unresearched.

**Confidence:** PARTIALLY VERIFIED at the "obligation-category exists" level. **REQUIRES PROCEDURE-LEVEL RESEARCH** for section/rate/threshold resolution — flagged, not guessed.

---

## RULE-MCA-001

**Compliance:** MCA / ROC Annual Compliance

**IF:** entity type ∈ {LLP, OPC, Private Limited, Public Limited, Section 8 Company}.

**THEN:** annual ROC filings applicability = TRUE (AOC-4 + MGT-7/MGT-7A for companies; Form 8 + Form 11 for LLP — form names only, filing mechanics unresearched).

**ELSE:** entity type ∈ {Proprietorship, Partnership, HUF, Trust, Society, Cooperative} → no MCA/ROC filing applies; entity is not MCA-registered at all.

**Additional conditions:** Foreign Company Office entities file via a distinct FC-series ROC regime, not the standard AOC-4/MGT-7 track (see `ENTITY_TYPES.md` §12).

**Required business information:** Entity type.

**Related questionnaire questions:** BP-001.

**Source:** `ENTITY_TYPES.md` §3–7, §12.

**Confidence:** SUPPORTED.

---

## RULE-MCA-002

**Compliance:** Statutory Audit (Companies Act, Sec. 139)

**IF:** entity type ∈ {OPC, Private Limited, Public Limited, Section 8 Company}.

**THEN:** statutory audit applicability = TRUE, **regardless of turnover, activity level, or size**.

**ELSE:** N/A for entity types outside this set (they may still be subject to RULE-ITAX-002's tax audit or RULE-LLP-001's LLP audit instead).

**Additional conditions:** Secretarial-audit applicability at higher paid-up-capital/turnover thresholds was flagged in `ENTITY_TYPES.md` §5 as **not independently verified** — mark `REQUIRES PROCEDURE-LEVEL RESEARCH` for that specific sub-question.

**Required business information:** Entity type.

**Related questionnaire questions:** BP-001, BP-143.

**Source:** `ENTITY_TYPES.md` §4–7, citing Sec. 139, Companies Act 2013.

**Confidence:** SUPPORTED for the core rule; PARTIALLY VERIFIED / flagged for secretarial-audit sub-question.

---

## RULE-LLP-001

**Compliance:** LLP Audit (Sec. 34(4) LLP Act 2008 / Rule 24(8), LLP Rules 2009)

**IF:** entity type = LLP **AND** (turnover > ₹40 lakh **OR** capital contribution > ₹25 lakh).

**THEN:** LLP statutory audit applicability = TRUE.

**ELSE:** audit not mandatory on these grounds; LLP may still opt for voluntary audit.

**Additional conditions:** None identified beyond the threshold itself.

**Required business information:** Turnover; total capital contribution per the LLP Agreement.

**Related questionnaire questions:** BP-012, BP-122.

**Source:** `ENTITY_TYPES.md` §3.

**Confidence:** SUPPORTED.

---

## RULE-IEC-001

**Compliance:** IEC (Importer-Exporter Code)

**IF:** the business imports or exports goods, **OR** exports services while claiming Foreign Trade Policy benefits.

**THEN:** IEC applicability = TRUE.

**ELSE:** IEC not required (pure domestic business, or services-only export with no FTP benefit claim).

**Additional conditions:** Exemptions exist for personal-use imports/exports, government ministries/departments, and specified categories under the Foreign Trade (Exemption from Application of Rules) Order, 1993 — not independently captured as a dedicated questionnaire branch (minor gap). SCOMET-listed goods require an IEC even where other exemptions would otherwise apply.

**Required business information:** Import/export activity; goods vs. services; FTP-benefit-claim intent; SCOMET-goods involvement.

**Related questionnaire questions:** BP-011, BP-701, BP-702, BP-703, BP-708, BP-709.

**Source:** `REGISTRATION_UNIVERSE.md` §4.

**Confidence:** SUPPORTED.

---

## RULE-PT-001

**Compliance:** Professional Tax

**IF:** the business has employees **AND** operates in a state that levies Professional Tax, **OR** the business owner is a self-employed professional operating in a PT-levying state.

**THEN:** Professional Tax applicability = TRUE (employer PTRC, or self-employed PTEC).

**ELSE:** No PT obligation if the relevant state does not levy Professional Tax at all.

**Additional conditions:** Applicability is determined by **where the employee physically works**, not the employer's registered-office state; the full state-by-state list of PT-levying states and their income slabs has **not been exhaustively catalogued**.

**Required business information:** State(s) where employees physically work; nature of business (professional vs. other); employee income levels relative to the state slab (not currently captured by any BP question — gap).

**Related questionnaire questions:** BP-008, BP-504, BP-006.

**Source:** `REGISTRATION_UNIVERSE.md` §5.

**Confidence:** PARTIALLY VERIFIED — direction correct, state list and slabs incomplete.

---

## RULE-EPFO-001

**Compliance:** EPFO (Provident Fund) Registration

**IF:** total headcount (including temporary/contract/casual workers) ≥ 20.

**THEN:** EPFO registration applicability = TRUE, mandatory.

**ELSE:** not mandatory below 20; voluntary coverage remains available under Sec. 1(4) with EPFO approval and mutual consent (not currently captured as a distinct questionnaire branch — minor gap).

**Additional conditions:** Coverage is "sticky" — once triggered, remains applicable even if headcount later falls below 20.

**Required business information:** Total headcount.

**Related questionnaire questions:** BP-501.

**Source:** `REGISTRATION_UNIVERSE.md` §6, citing the EPF & MP Act, 1952, Sec. 1(3)(a)/(b).

**Confidence:** SUPPORTED.

---

## RULE-ESIC-001

**Compliance:** ESIC Registration

**IF:** total headcount ≥ 10 (standard threshold for most factories/notified establishments; some notified categories retain a 20-employee threshold) **AND** at least one employee earns ≤ ₹21,000/month gross (≤ ₹25,000 for persons with disabilities) **AND** the establishment falls within an ESIC-notified class.

**THEN:** ESIC registration applicability = TRUE.

**ELSE:** not triggered if headcount or wage-band conditions are unmet.

**Additional conditions:** The exact 10-vs-20 category split by establishment type has **not been resolved** against a primary ESIC notification; and no current questionnaire item explicitly confirms "is this establishment in an ESIC-notified class" — it is inferred loosely from premises type.

**Required business information:** Total headcount; number of employees within the wage ceiling; establishment/premises type.

**Related questionnaire questions:** BP-501, BP-502, BP-505.

**Source:** `REGISTRATION_UNIVERSE.md` §7.

**Confidence:** PARTIALLY VERIFIED — the 10-vs-20 split and notified-class confirmation are both flagged gaps.

---

## RULE-SE-001

**Compliance:** Shops & Establishments Registration

**IF:** the business has employees **OR** operates from any commercial premises (shop, office, establishment).

**THEN:** registration applicability = TRUE, in each state where such a premises exists.

**ELSE:** N/A — this is a near-universal, low-bar trigger; genuinely no-premises, no-employee businesses are the only exception, and are rare.

**Additional conditions:** Every state administers its own Shops & Establishments Act (different forms, portals, renewal cycles) — not individually catalogued state-by-state.

**Required business information:** State(s) of business premises; whether employees exist.

**Related questionnaire questions:** BP-005, BP-008, BP-801.

**Source:** `REGISTRATION_UNIVERSE.md` §8.

**Confidence:** SUPPORTED for the existence-trigger; PARTIALLY VERIFIED for exact per-state procedure.

---

## RULE-FAC-001

**Compliance:** Factories Act Licence

**IF:** the premises carries on a manufacturing process **AND** ((the process uses power **AND** worker count ≥ 10) **OR** (the process does not use power **AND** worker count ≥ 20)).

**THEN:** Factories Act licence applicability = TRUE.

**ELSE:** not triggered — the premises may still need Shops & Establishments registration instead (RULE-SE-001).

**Additional conditions:** Worker count includes anyone employed or who worked on any day in the preceding 12 months.

**Required business information:** Nature of premises (factory vs. other); whether the manufacturing process uses power; worker count.

**Related questionnaire questions:** BP-505, BP-506, BP-501.

**Source:** `REGISTRATION_UNIVERSE.md` §9, citing the Factories Act, 1948.

**Confidence:** SUPPORTED.

---

## RULE-CLRA-001

**Compliance:** Contract Labour (Regulation & Abolition) Act — Registration/Licence

**IF:** the business engages contract labour through a contractor, and the contract-worker count meets the applicable state threshold (central default: 20; several states set their own, reported range 5–50).

**THEN:** applicability = TRUE — principal-employer registration (Form V) and/or contractor licence (Form IV), depending on the business's role.

**ELSE:** not triggered below the applicable threshold.

**Additional conditions:** **The exact threshold depends on which state** — this project has not catalogued the state-by-state variants, so any determination below the 20-worker central default cannot be confirmed without further research.

**Required business information:** Whether contract labour is engaged; number of contract workers; state of engagement.

**Related questionnaire questions:** BP-503, BP-504.

**Source:** `REGISTRATION_UNIVERSE.md` §10.

**Confidence:** PARTIALLY VERIFIED — central default is SUPPORTED, state variants are REQUIRES PROCEDURE-LEVEL RESEARCH.

---

## RULE-LWF-001

**Compliance:** Labour Welfare Fund

**IF:** the business has employees in a state that has enacted an LWF Act (reported: AP, Chandigarh, Chhattisgarh, Goa, Gujarat, Haryana, Karnataka, Kerala, MP, Maharashtra, Odisha, Punjab, TN, Telangana, WB) **AND** the state's own employee threshold is met.

**THEN:** LWF applicability = TRUE.

**ELSE:** no LWF obligation in non-LWF states.

**Additional conditions:** State thresholds are only partially known (e.g., Maharashtra reported at 5 employees, Karnataka at 50) — not exhaustively catalogued for all 15 listed states.

**Required business information:** State(s) where employees are based; headcount.

**Related questionnaire questions:** BP-504, BP-501.

**Source:** `REGISTRATION_UNIVERSE.md` §11.

**Confidence:** PARTIALLY VERIFIED.

---

## RULE-APPR-001

**Compliance:** Apprentices Act

**IF:** total headcount ≥ 4 → eligible to engage apprentices (optional).
**IF:** total headcount ≥ 30 → mandatory to engage apprentices, at a 2.5%–15% workforce ratio.

**THEN:** applicability = eligible (4–29) or mandatory (30+), respectively.

**ELSE:** not eligible to engage apprentices at all below 4.

**Additional conditions:** Ratio requirements may vary by "designated trade" — not independently verified.

**Required business information:** Total headcount.

**Related questionnaire questions:** BP-501.

**Source:** `REGISTRATION_UNIVERSE.md` §12.

**Confidence:** SUPPORTED.

---

## RULE-UDYAM-001

**Compliance:** Udyam Registration (MSME)

**IF:** the business wants formal MSME recognition **AND** investment in plant/machinery/equipment and turnover both fall within a band: Micro (≤₹2.5Cr / ≤₹10Cr), Small (≤₹25Cr / ≤₹100Cr), or Medium (≤₹125Cr / ≤₹500Cr) — both conditions (investment AND turnover) must be satisfied for the matched category.

**THEN:** Udyam eligibility = TRUE, at the matched classification.

**ELSE:** either not eligible (exceeds Medium bands) or has not expressed interest — this registration is elective, not compulsory.

**Additional conditions:** Crossing either threshold (investment or turnover) upgrades the classification; classification limits were revised effective 1 April 2025.

**Required business information:** Intent to register; investment in plant/machinery/equipment; turnover.

**Related questionnaire questions:** BP-909, BP-012.

**Source:** `REGISTRATION_UNIVERSE.md` §13.

**Confidence:** SUPPORTED.

---

## RULE-DPIIT-001

**Compliance:** Startup India (DPIIT) Recognition

**IF:** the business wants this recognition **AND** entity type ∈ {Private Limited, LLP, registered Partnership, Cooperative/Multi-State Cooperative} **AND** entity age ≤ 10 years **AND** turnover < ₹200 crore (< ₹300 crore for DeepTech) **AND** the business demonstrates innovation/scalability (qualitative).

**THEN:** DPIIT-recognition eligibility = TRUE.

**ELSE:** not eligible — either entity type excluded, too old, turnover too high, or no innovation case made.

**Additional conditions:** The entity-type eligibility list (in particular, the exclusion of proprietorship and OPC) was **flagged as not independently cross-verified** against the primary DPIIT notification.

**Required business information:** Intent; entity type; incorporation date; turnover; qualitative innovation description.

**Related questionnaire questions:** BP-910, BP-001, BP-004, BP-012.

**Source:** `REGISTRATION_UNIVERSE.md` §14.

**Confidence:** PARTIALLY VERIFIED — entity-type eligibility list unconfirmed against primary source.

---

## RULE-FSSAI-001

**Compliance:** FSSAI Registration/Licence

**IF:** the business handles food at any stage (manufacture, processing, packaging, storage, transport, distribution, sale, catering, import).

**THEN:** FSSAI applicability = TRUE; tier determined by turnover — ≤₹1.5 crore → Registration; ₹1.5 crore–₹50 crore → State Licence; >₹50 crore → Central Licence (thresholds effective 1 April 2026). Certain categories (all caterers; proprietary foods; health supplements; nutraceuticals; non-specified foods needing prior approval) require a specific tier **regardless of turnover**.

**ELSE:** N/A — not a food business.

**Additional conditions:** None beyond the category overrides above.

**Required business information:** Food-business activity; turnover; specific food category (for the override list).

**Related questionnaire questions:** BP-901, BP-012, BP-007.

**Source:** `REGISTRATION_UNIVERSE.md` §15, citing FSSAI's order dated 13 March 2026 (T1, primary).

**Confidence:** SUPPORTED.

---

## RULE-TL-001

**Compliance:** Trade Licence (Municipal)

**IF:** the business operates from any physical premises within a municipal area.

**THEN:** Trade Licence applicability = TRUE.

**ELSE:** N/A for a business with no physical premises.

**Additional conditions:** Administered municipality-by-municipality — procedure, fee, and processing time vary and were not individually catalogued.

**Required business information:** Location(s) of physical premises.

**Related questionnaire questions:** BP-005, BP-801.

**Source:** `REGISTRATION_UNIVERSE.md` §16.

**Confidence:** SUPPORTED for the existence-trigger; **PROFESSIONAL REVIEW REQUIRED** for exact municipal procedure.

---

## RULE-FIRE-001

**Compliance:** Fire NOC

**IF:** the premises is above a specified size/height, or is a specified high-occupancy/high-risk use (hospital, hotel, mall, factory, multi-storey building).

**THEN:** Fire NOC applicability = likely TRUE, pending confirmation.

**ELSE:** likely not required for small, low-occupancy premises — but this cannot be confidently confirmed by self-report.

**Additional conditions:** Exact thresholds are set by the National Building Code, 2016 read with state Fire Service Acts/Rules — building-code-specific, not reliably self-assessable.

**Required business information:** Premises size/height; occupancy type/use.

**Related questionnaire questions:** BP-907, BP-505.

**Source:** `REGISTRATION_UNIVERSE.md` §17.

**Confidence:** PROFESSIONAL REVIEW REQUIRED.

---

## RULE-PCB-001

**Compliance:** Pollution Control Board Consent (CTE/CTO)

**IF:** the business operates an industrial unit classified as Red, Orange, or Green under CPCB's 257-sector Pollution Index.

**THEN:** CTE/CTO applicability = TRUE (Red/Orange/Green); White category is exempt.

**ELSE:** N/A for non-industrial or White-category businesses.

**Additional conditions:** **The 257-sector CPCB classification list itself is not enumerated anywhere in this knowledge base** — a business's free-text description of its industrial process cannot be mechanically matched to Red/Orange/Green/White without that reference list.

**Required business information:** Whether the business is manufacturing/industrial; the specific nature of the industrial process.

**Related questionnaire questions:** BP-902, BP-903.

**Source:** `REGISTRATION_UNIVERSE.md` §18.

**Confidence:** SUPPORTED for the existence-trigger; PROFESSIONAL REVIEW REQUIRED for the classification step itself.

---

## RULE-LM-001

**Compliance:** Legal Metrology Registration/Licence

**IF:** the business manufactures, repairs, or deals in weighing/measuring instruments, **OR** pre-packs/imports any commodity for sale.

**THEN:** applicability = TRUE — a manufacturer/repairer/dealer licence (Rule 11(1), General Rules) or a packaged-commodity registration (Packaged Commodities Rules), depending on which trigger applies.

**ELSE:** N/A.

**Additional conditions:** The questionnaire currently collapses these two distinct sub-triggers into a single screening question — which specific licence applies still needs disambiguation.

**Required business information:** Whether either trigger activity occurs.

**Related questionnaire questions:** BP-904.

**Source:** `REGISTRATION_UNIVERSE.md` §19.

**Confidence:** SUPPORTED for the existence-trigger; PARTIALLY VERIFIED for which specific sub-registration applies.

---

## RULE-BIS-001

**Compliance:** BIS Certification (ISI/CRS)

**IF:** the business manufactures or imports a product covered by a mandatory Quality Control Order (679+ product categories under 187 QCOs as of March 2025).

**THEN:** BIS certification applicability = TRUE (ISI Mark or CRS scheme, depending on product category).

**ELSE:** certification remains voluntary for non-QCO products.

**Additional conditions:** **The QCO product list is not enumerated in this knowledge base** — cannot be mechanically resolved from a business's self-description alone.

**Required business information:** Specific product manufactured/imported.

**Related questionnaire questions:** BP-905, BP-007.

**Source:** `REGISTRATION_UNIVERSE.md` §20.

**Confidence:** PROFESSIONAL REVIEW REQUIRED.

---

## RULE-TM-001

**Compliance:** Trademark Registration

**IF:** the business wants exclusive statutory rights to a brand name/logo.

**THEN:** eligible to file — purely elective, not a compliance obligation.

**ELSE:** N/A — no downside to not registering beyond weaker (common-law) brand protection.

**Additional conditions:** Once registered, renewal (every 10 years) becomes compulsory to keep the mark alive.

**Required business information:** Intent to register; goods/services class(es).

**Related questionnaire questions:** BP-908.

**Source:** `REGISTRATION_UNIVERSE.md` §21.

**Confidence:** SUPPORTED.

---

## RULE-FCRA-001

**Compliance:** FCRA Registration

**IF:** entity type ∈ {Section 8 Company, Trust, Society} **AND** the entity receives or intends to receive foreign contributions **AND** has existed ≥ 3 years **AND** has spent ≥ ₹15 lakh on core (non-administrative) activities over that period.

**THEN:** full FCRA registration applicability = TRUE.

**ELSE (entity younger than 3 years or below the ₹15-lakh spend bar, but still wants foreign contributions):** a case-by-case "prior permission" route applies instead of full registration.

**Additional conditions:** For-profit entity types (proprietorship, partnership, LLP, Pvt/Public Ltd) are not eligible for FCRA at all in their ordinary business capacity.

**Required business information:** Entity type; intent/plan to receive foreign contributions; entity age; core-activity spend over the preceding 3 years (**not currently captured by any BP question — gap**, see `QUESTION_DEPENDENCIES.md`).

**Related questionnaire questions:** BP-162, BP-001, BP-004.

**Source:** `REGISTRATION_UNIVERSE.md` §22.

**Confidence:** PARTIALLY VERIFIED — the eligibility-route branch (registration vs. prior permission) is well-documented, but the questionnaire cannot currently supply the ₹15-lakh figure needed to evaluate it.

---

## RULE-RCMC-001

**Compliance:** RCMC (Registration-cum-Membership Certificate)

**IF:** the business exports **AND** wants to claim Foreign Trade Policy benefits/incentives.

**THEN:** RCMC applicability = TRUE, from the Export Promotion Council/Commodity Board matching the product category.

**ELSE:** not required simply to export without claiming such benefits.

**Additional conditions:** Requires an active IEC as a precondition (see RULE-IEC-001). Which of the 26 EPCs/9 commodity boards applies is product-category-specific and not individually catalogued.

**Required business information:** Export activity; FTP-benefit-claim intent; product category.

**Related questionnaire questions:** BP-702, BP-708, BP-007.

**Source:** `REGISTRATION_UNIVERSE.md` §23.

**Confidence:** SUPPORTED for the existence-trigger; PARTIALLY VERIFIED for the specific EPC/Board mapping.

---

## RULE-DL-001

**Compliance:** Drug Licence

**IF:** the business manufactures, sells, distributes, or imports drugs or cosmetics.

**THEN:** Drug Licence applicability = TRUE, from the State Licensing Authority (new-drug approval/clinical trials route to CDSCO instead, where relevant).

**ELSE:** N/A.

**Additional conditions:** None identified beyond the sector trigger itself.

**Required business information:** Whether the business deals in drugs/cosmetics.

**Related questionnaire questions:** BP-906.

**Source:** `REGISTRATION_UNIVERSE.md` §24.

**Confidence:** SUPPORTED for the existence-trigger.

---

## RULE-CUSTOMS-001

**Compliance:** Customs

**IF:** the business imports or exports goods.

**THEN:** Customs compliance is *categorically* relevant.

**ELSE:** N/A.

**Additional conditions:** **This entire domain is unresearched.** `REGISTRATION_UNIVERSE.md` has no Customs-specific registration entries (AD Code, ICEGATE registration, Bill of Entry/Shipping Bill mechanics, customs-broker licensing are all absent). This rule can flag that Customs is in scope; it cannot yet name a specific registration or procedure.

**Required business information:** Import/export activity (already captured by RULE-IEC-001's trigger).

**Related questionnaire questions:** BP-701, BP-702.

**Source:** None yet — flagged in `MASTER_COMPLIANCE_MAP.md` as the single largest structural gap in the current taxonomy.

**Confidence:** REQUIRES PROCEDURE-LEVEL RESEARCH (entire domain, not a single figure within it).

---

## Rule count summary

**33 rules** across PAN (1), TAN (1), GST (2), Income Tax (2), TDS/TCS (2, combined in one entry), MCA (2), LLP (1), IEC (1), Professional Tax (1), EPFO (1), ESIC (1), Shops & Establishments (1), Factories Act (1), Contract Labour Act (1), Labour Welfare Fund (1), Apprentices Act (1), Udyam (1), Startup India/DPIIT (1), FSSAI (1), Trade Licence (1), Fire NOC (1), Pollution Control Board (1), Legal Metrology (1), BIS (1), Trademark (1), FCRA (1), RCMC (1), Drug Licence (1), Customs (1).

By confidence: **17 SUPPORTED**, **11 PARTIALLY VERIFIED**, **4 PROFESSIONAL REVIEW REQUIRED** (Fire NOC, BIS, and the classification steps within Pollution Control Board and Trade Licence's municipal procedure), **1 REQUIRES PROCEDURE-LEVEL RESEARCH at the whole-domain level** (Customs).
