# Question Dependencies

Purpose: Map the **important, branching** questions in [`../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md`](../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md) to the compliance areas and registrations they affect, and the follow-up questions they trigger. This is a question-centric lookup index — complementary to, not a duplicate of, the questionnaire's own per-question metadata and its "Question Dependency Map" (IF/THEN chains).

## Scope note

The questionnaire has 131 questions. This file does not re-document all of them — that would duplicate `BUSINESS_PROFILE_QUESTIONNAIRE.md` itself. It documents the **~55 questions that actually gate a phase, fire a rule in `APPLICABILITY_RULES.md`, or branch to multiple downstream questions** — i.e., the questions an engine implementer needs to treat as decision points. The remaining ~76 questions each feed exactly one rule's "Required business information" (already listed per-rule in `APPLICABILITY_RULES.md`) or are Category D professional-follow-up items that don't yet resolve to a formal rule at all. Phase 13's 20 registration-holding checklist items are also excluded here by design — they are gap-analysis *outputs* (what the business already holds), not upstream applicability *triggers*, so they don't have "follow-up questions triggered" in the same sense.

---

## Phase 1 — Core Onboarding (all 15 are gateways by design)

| ID | Information collected | Compliance areas affected | Registrations affected | Follow-up questions triggered |
|---|---|---|---|---|
| BP-001 | Legal entity type | Income Tax, MCA, LLP, Audit, Annual filings, Ownership disclosures, closure mechanism | Every entity-conditional registration in `REGISTRATION_UNIVERSE.md` | Entire Phase 2 block matching the selected type |
| BP-002 | Registered/trading name | Administrative only | None directly | None |
| BP-003 | PAN | Income Tax, GST, TDS/TCS, virtually all registrations | PAN itself; precondition for most others | None directly (identifier capture) |
| BP-004 | Formation/commencement date | Income Tax (FY exposure), Startup India age window | Startup India/DPIIT (RULE-DPIIT-001) | BP-910 eligibility check |
| BP-005 | State of principal place of business | GST threshold band, Shops & Establishments, Professional Tax, Trade Licence | GST, Shops & Establishments, Professional Tax, Trade Licence | BP-802 (special-category-state check) |
| BP-006 | Broad nature of business | Routes Phase 10 industry triggers; GST goods-vs-services split | FSSAI, Factories Act, Pollution Control Board, Legal Metrology (via Phase 10) | BP-901–910 as matched |
| BP-007 | Product/service description (free text) | Refines industry-specific routing beyond BP-006's category | BIS, Legal Metrology, RCMC's EPC/Board match, FSSAI category overrides | Feeds Category D professional review for BIS/PCB classification |
| BP-008 | Has employees | Payroll, EPFO, ESIC, Labour compliance, Professional Tax (employer side), TAN | EPFO, ESIC, Shops & Establishments, Professional Tax, TAN | Entire Phase 6 block |
| BP-009 | GST registered (Yes/No/Not sure) | GST | GST Registration | Entire Phase 3 block if Yes; BP-209 predictive check if No/Not sure |
| BP-010 | Operates in multiple states/UTs | GST (multi-state registration count), Professional Tax, LWF, Shops & Establishments, Trade Licence multiplicity | Same as above | Phase 9 (BP-801, BP-802) |
| BP-011 | Imports/exports/foreign payments | IEC, Customs, RBI/FEMA, foreign-transaction reporting | IEC, RCMC (indirectly) | Entire Phase 8 block |
| BP-012 | Gross turnover/receipts | **The single highest-leverage number** — GST threshold, tax-audit threshold, MSME/Udyam tier, FSSAI tier, Startup India eligibility, domestic-company tax rate, LLP audit threshold | GST, Udyam, FSSAI, Startup India | Feeds RULE-GST-001, RULE-ITAX-002, RULE-UDYAM-001, RULE-DPIIT-001, RULE-FSSAI-001, RULE-LLP-001 directly (no further question needed for the turnover side of each) |
| BP-013 | Financial year followed | Income Tax, MCA filing calendar | None directly | None |
| BP-014 | Already operating vs. being newly set up | Switches question-mode (gap-analysis vs. forward-eligibility) across every phase | All | Changes framing of Phase 2–13, not a new branch itself |
| BP-015 | Primary contact / role | Routes professional-follow-up (Category D) questions to the right respondent | None | None |

## Phase 2 — Entity-Specific (selected gateways)

| ID | Information collected | Compliance areas affected | Registrations affected | Follow-up questions triggered |
|---|---|---|---|---|
| BP-110 | Partnership registered with Registrar of Firms | Enforceability of contractual rights (Sec. 69); registration-number capture | None directly (not in `REGISTRATION_UNIVERSE.md`'s 24) | None |
| BP-122 | LLP capital contribution | LLP audit threshold | RULE-LLP-001 | None (paired with BP-012) |
| BP-143 | Paid-up share capital | Company Secretary mandatory-appointment threshold (₹10Cr) | None in the 24-registration set; MCA-internal | None (system-derived flag, not a further question) |
| BP-153 | Public Ltd company listed on an exchange | SEBI-driven obligations (unresearched domain) | None currently modeled | Category D — flagged, no further BP question exists yet |
| BP-160 | 12A/12AB registration held | Income-tax exemption eligibility for non-profits | Interacts with RULE-ITAX-001's non-profit branch | BP-161 (80G), BP-162 (foreign contributions) |
| BP-162 | Receives/intends foreign contributions | FCRA gateway | RULE-FCRA-001 | Category D — needs the ₹15-lakh spend figure this questionnaire doesn't yet capture |
| BP-172 | HUF partition occurred | HUF closure/continuation determination | None (not a registration trigger; affects PAN surrender) | Category D — requires AO order confirmation |
| BP-190 | Foreign office type (Branch/Liaison/Project) | GST applicability differs materially (Liaison Office generally cannot register) | GST (via office-type distinction), IEC/Customs (import/export activity) | BP-191–193 |

## Phase 3 — GST (selected gateways)

| ID | Information collected | Compliance areas affected | Registrations affected | Follow-up questions triggered |
|---|---|---|---|---|
| BP-205 | Inter-state taxable supply | Compulsory GST registration regardless of turnover | RULE-GST-002 | None further — this alone resolves the rule |
| BP-206 | Supplies through/as an e-commerce operator | Compulsory GST registration regardless of turnover | RULE-GST-002 | None further |
| BP-207 | Acts as Input Service Distributor | Compulsory GST registration regardless of turnover | RULE-GST-002 | None further |
| BP-208 | Liable under reverse charge | Compulsory GST registration regardless of turnover | RULE-GST-002 | None further |
| BP-210 | Goods / services / both | Which GST threshold band applies (₹40L vs ₹20L); also feeds tax-audit threshold logic | RULE-GST-001 | None further |

## Phase 4 — Income Tax (selected gateways)

| ID | Information collected | Compliance areas affected | Registrations affected | Follow-up questions triggered |
|---|---|---|---|---|
| BP-301 | % of transactions in cash | Determines ₹1Cr vs. ₹10Cr tax-audit threshold | RULE-ITAX-002 | Category D to confirm precisely |
| BP-306 | Foreign related-party transactions | Transfer-pricing screening | None modeled yet (unresearched domain) | BP-1005 (Phase 11) — same underlying fact, cross-linked |

## Phase 5 — TDS/TCS (selected gateways)

| ID | Information collected | Compliance areas affected | Registrations affected | Follow-up questions triggered |
|---|---|---|---|---|
| BP-402 | Which payment categories made (salary/contractor/professional/rent/interest/commission) | Determines which TDS obligation-category is in scope | RULE-TDS-001 | BP-401 (TAN) if not already answered |
| BP-403 | TCS collection on specified goods/e-commerce | TCS obligation | RULE-TDS-002 | None further |

## Phase 6 — Payroll & Employees (all six are consequential gateways)

| ID | Information collected | Compliance areas affected | Registrations affected | Follow-up questions triggered |
|---|---|---|---|---|
| BP-501 | Total headcount | **The single highest-leverage employment number** — EPFO (≥20), ESIC (≥10), Contract Labour Act (≥20 default), Apprentices Act (≥4 / ≥30) | RULE-EPFO-001, RULE-ESIC-001, RULE-CLRA-001, RULE-APPR-001, RULE-FAC-001 | BP-502 if ≥10; none further for EPFO/Apprentices (headcount alone resolves them) |
| BP-502 | Employees within ESIC wage ceiling | Resolves ESIC applicability beyond headcount alone | RULE-ESIC-001 | None further |
| BP-503 | Contract labour engaged + count | Contract Labour Act | RULE-CLRA-001 | Needs BP-504 (state) to resolve the state-variant threshold |
| BP-504 | States where employees physically work | Professional Tax and LWF are determined by employee work-location, not registered-office state | RULE-PT-001, RULE-LWF-001 | None further per state, but drives Phase 9 reconciliation |
| BP-505 | Nature of premises (Factory/Shop/Office/Warehouse) | Routes Factories Act vs. Shops & Establishments | RULE-FAC-001, RULE-SE-001 | BP-506 if Factory |
| BP-506 | Manufacturing process uses power | Resolves Factories Act's 10-vs-20 threshold | RULE-FAC-001 | None further |

## Phase 7 — MCA / Company / LLP

| ID | Information collected | Compliance areas affected | Registrations affected | Follow-up questions triggered |
|---|---|---|---|---|
| BP-601–605 (grouped) | AGM date, last annual filing, director/shareholding changes, charges created | Event-based ROC filing obligations distinct from the annual cycle; director-disqualification risk (Sec. 164(2)) | None in the 24-registration set (MCA-internal) | None further — these confirm/refresh MCA compliance-standing, they don't branch to new domains |

## Phase 8 — Import/Export/Foreign Transactions (selected gateways)

| ID | Information collected | Compliance areas affected | Registrations affected | Follow-up questions triggered |
|---|---|---|---|---|
| BP-701 / BP-702 | Import / export goods | IEC, Customs | RULE-IEC-001, RULE-CUSTOMS-001 | BP-704 (IEC held?), BP-705 (countries), BP-709 (SCOMET) |
| BP-708 | Claiming Foreign Trade Policy benefits | RCMC gateway | RULE-RCMC-001 | None further (needs BP-007 for EPC/Board mapping) |
| BP-709 | SCOMET-listed goods | IEC required even where other exemptions apply | RULE-IEC-001 (additional condition) | Category D if "Not sure" |

## Phase 9 — State-Specific

| ID | Information collected | Compliance areas affected | Registrations affected | Follow-up questions triggered |
|---|---|---|---|---|
| BP-801 | States/UTs with a place of business (beyond principal) | Multiplies GST registration count, Shops & Establishments, Trade Licence | RULE-GST-001, RULE-SE-001, RULE-TL-001 | None further — reconciles with BP-504 (employee states) for the full state footprint |

## Phase 10 — Industry-Specific (all nine are gateways)

| ID | Information collected | Compliance areas affected | Registrations affected | Follow-up questions triggered |
|---|---|---|---|---|
| BP-901 | Food-business activity | FSSAI | RULE-FSSAI-001 | Tier resolved directly from BP-012 (turnover) — no further question needed |
| BP-902 | Manufacturing/industrial process | Pollution Control Board; reinforces Factories Act signal | RULE-PCB-001 | BP-903 |
| BP-903 | Nature of industrial process | CPCB Red/Orange/Green/White classification | RULE-PCB-001 | Category D — cannot be mechanically resolved (no CPCB list in this KB) |
| BP-904 | Weighing/measuring instruments or pre-packing activity | Legal Metrology | RULE-LM-001 | None further (sub-licence disambiguation flagged as a gap, not a question) |
| BP-905 | Possible BIS-QCO product | BIS Certification | RULE-BIS-001 | Category D — cannot be mechanically resolved (no QCO list in this KB) |
| BP-906 | Drugs/cosmetics trade | Drug Licence | RULE-DL-001 | None further |
| BP-907 | Premises may need Fire NOC | Fire NOC | RULE-FIRE-001 | Category D if Yes/Not sure |
| BP-908 | Wants trademark | Trademark (elective) | RULE-TM-001 | None further |
| BP-909 | Wants Udyam + investment figure | MSME/Udyam | RULE-UDYAM-001 | None further (paired with BP-012) |
| BP-910 | Wants Startup India/DPIIT | Startup India | RULE-DPIIT-001 | Category D to confirm entity-type eligibility |

## Phase 11 — Ownership / Related Party (selected gateways)

| ID | Information collected | Compliance areas affected | Registrations affected | Follow-up questions triggered |
|---|---|---|---|---|
| BP-1004 | Related-party transactions | Income-tax related-party disclosure | None in the 24-registration set | BP-1005 |
| BP-1005 | Associated-enterprise transactions outside India | Transfer pricing | None modeled yet (unresearched domain) | Category D — routed regardless of answer |

---

## Coverage note

Every question listed above resolves to at least one rule in `APPLICABILITY_RULES.md` or explicitly routes to Category D (Professional Follow-Up). No gateway question was found that dead-ends without either a rule reference or an explicit "unresearched domain" flag — this was checked as part of the validation pass (see `APPLICABILITY_ENGINE.md`'s Coverage Cross-Check section).
