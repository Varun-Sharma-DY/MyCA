# Procedure Categories

Purpose: The category taxonomy that every procedure in `PROCEDURE_RESEARCH_STATUS.md` is organized under. Derived by cross-checking the task brief's suggested list against [`../00_master/MASTER_COMPLIANCE_MAP.md`](../00_master/MASTER_COMPLIANCE_MAP.md)'s coverage table, [`CLAUDE.md`](../CLAUDE.md) §17's dataset goal, and [`../00_master/REGISTRATION_UNIVERSE.md`](../00_master/REGISTRATION_UNIVERSE.md)'s A–G groupings — per the task instruction, the brief's suggested list was **not** assumed exhaustive.

## Categories confirmed from the task brief (all retained)

| # | Category | Maps to |
|---|---|---|
| 1 | GST | `01_applicability/APPLICABILITY_RULES.md` RULE-GST-* |
| 2 | Income Tax | RULE-ITAX-* |
| 3 | TDS/TCS | RULE-TDS-* |
| 4 | MCA (Companies) | RULE-MCA-* |
| 5 | LLP | RULE-LLP-* |
| 6 | Payroll | Phase 6 of `BUSINESS_PROFILE_QUESTIONNAIRE.md`; feeds EPFO/ESIC/PT below rather than having its own registration |
| 7 | EPFO | RULE-EPFO-001 |
| 8 | ESIC | RULE-ESIC-001 |
| 9 | Professional Tax | RULE-PT-001 |
| 10 | Labour (Shops & Establishments, Factories Act, Contract Labour Act, Apprentices Act, Labour Welfare Fund) | RULE-SE-001, RULE-FAC-001, RULE-CLRA-001, RULE-APPR-001, RULE-LWF-001 |
| 11 | Import/Export | RULE-IEC-001, RULE-RCMC-001 |
| 12 | Customs | RULE-CUSTOMS-001 (flagged gap — see below) |
| 13 | RBI/FEMA | Foreign Company Office provisions in `ENTITY_TYPES.md` §12; otherwise largely unresearched |
| 14 | Accounting | Phase 12 of `BUSINESS_PROFILE_QUESTIONNAIRE.md`; no dedicated registration, universal obligation |
| 15 | Audit | RULE-ITAX-002 (tax audit), RULE-MCA-002 (statutory audit), RULE-LLP-001 (LLP audit) |
| 16 | Industry-specific | RULE-FSSAI-001, RULE-PCB-001, RULE-LM-001, RULE-BIS-001, RULE-DL-001 |
| 17 | State-specific | Not a standalone registration set — represented as a *dependency dimension* inside GST, Professional Tax, LWF, CLRA, Shops & Establishments (see `MASTER_COMPLIANCE_MAP.md`'s own finding on this) |
| 18 | Other regulatory compliance | Catch-all — see the "Other/uncategorized" note at the end |

## Categories NOT in the task's suggested list, but required by cross-check (added, not silently assumed)

Identified by checking `MASTER_COMPLIANCE_MAP.md`'s coverage table and `ENTITY_TYPES.md`/`REGISTRATION_UNIVERSE.md` against the brief's 18-category list — each of these has real procedures attached to it that don't fit cleanly into any category above:

| # | Category | Why it's needed | Maps to |
|---|---|---|---|
| 19 | **Business Registration / Entity Formation** | The brief's list starts from "GST" onward and has no category for the founding act of incorporating/registering the business itself — every one of the 12 entity types in `ENTITY_TYPES.md` has its own formation procedure, and these are among the highest-value procedures MyCA can offer (a business starting out needs this before anything else) | `ENTITY_TYPES.md` §1–12 "Formation authority" |
| 20 | **PAN/TAN** | The brief's list omits these even though `CLAUDE.md` §17 explicitly names "PAN/TAN" as a dataset-goal domain, and they are the two most universal registrations in `REGISTRATION_UNIVERSE.md` | RULE-PAN-001, RULE-TAN-001 |
| 21 | **MSME / Promotional Registrations** (Udyam, Startup India/DPIIT) | Elective but high-value; doesn't fit under any tax/labour/industry category | RULE-UDYAM-001, RULE-DPIIT-001 |
| 22 | **Intellectual Property** (Trademark) | `REGISTRATION_UNIVERSE.md` §21 documents Trademark Registration as a full registration with its own renewal cycle; has no natural home in the brief's list | RULE-TM-001 |
| 23 | **Non-Profit & Foreign Contribution Compliance** (12A/12AB, 80G, FCRA) | Distinct from ordinary Income Tax — administered by different authorities (Income Tax Dept. for 12A/80G, Ministry of Home Affairs for FCRA) and restricted to Section 8/Trust/Society entity types; doesn't belong under general "Income Tax" | `ENTITY_TYPES.md` §7, §9, §10; RULE-FCRA-001 |
| 24 | **Related-Party Transactions & Transfer Pricing** | `MASTER_COMPLIANCE_MAP.md`'s coverage table explicitly flagged these as real compliance categories with no rule yet — they involve specific disclosure/documentation procedures under both the Companies Act and Income Tax Act, distinct from either domain's general obligations | Flagged gap in `01_applicability/APPLICABILITY_ENGINE.md` |
| 25 | **Government Notices** | Named explicitly in `CLAUDE.md` §17's dataset goal; `MASTER_COMPLIANCE_MAP.md` confirmed **no applicability pathway exists at all yet** — kept as its own category precisely because it has zero content, so it doesn't get lost by being folded into "Other" | Flagged gap |
| 26 | **Business Closure / Dissolution** | Named explicitly in `CLAUDE.md` §17's dataset goal; `ENTITY_TYPES.md` already documents each entity type's closure mechanism (STK-2, Form 24, partition, dissolution resolution, etc.) but `BUSINESS_PROFILE_QUESTIONNAIRE.md` explicitly scoped closure *intake* out of its own design — the procedures themselves are a legitimate, partially-sourced category | `ENTITY_TYPES.md` §1–12 "Closure mechanism" |

## Flagged gap: Customs (category 12 above)

Customs is retained as its own category (per the brief's suggested list) precisely *because* `MASTER_COMPLIANCE_MAP.md` identified it as the single largest structural gap in the whole knowledge base — no registrations, no procedures, no source material exist for it anywhere in this project yet (AD Code registration, ICEGATE registration, Bill of Entry/Shipping Bill mechanics, customs-broker licensing are all absent). Keeping it as an explicit category, rather than dropping it until content exists, ensures it isn't forgotten when procedure research begins.

## "Other / uncategorized" note

Category 18 ("Other regulatory compliance") is intentionally kept as a landing zone for any procedure that genuinely doesn't fit elsewhere once real research begins (e.g., a sector regulator not yet identified). It should stay small — if more than a handful of procedures accumulate under "Other," that's a signal a new dedicated category is needed, following the same cross-check discipline used to add categories 19–26 above.

## Full category list (final, 18 + 8 = 26)

1. Business Registration / Entity Formation
2. PAN/TAN
3. GST
4. Income Tax
5. TDS/TCS
6. MCA (Companies)
7. LLP
8. Payroll
9. EPFO
10. ESIC
11. Professional Tax
12. Labour (Shops & Establishments, Factories Act, Contract Labour Act, Apprentices Act, Labour Welfare Fund)
13. MSME / Promotional Registrations (Udyam, Startup India/DPIIT)
14. Import/Export
15. Customs *(flagged gap — see above)*
16. RBI/FEMA
17. Accounting
18. Audit
19. Industry-specific
20. Intellectual Property
21. Non-Profit & Foreign Contribution Compliance
22. Related-Party Transactions & Transfer Pricing
23. State-specific *(cross-cutting dimension, not a standalone procedure set — see note under category 17 in the first table)*
24. Government Notices *(flagged gap)*
25. Business Closure / Dissolution
26. Other regulatory compliance *(catch-all — should stay small)*
