# Applicability Engine

Purpose: The architectural overview of MyCA's applicability layer — how a business profile becomes a set of applicable registrations, compliance domains, and (where already-known) procedure names. This file is the entry point into the `01_applicability/` directory; [`APPLICABILITY_RULES.md`](APPLICABILITY_RULES.md), [`REGISTRATION_TRIGGERS.md`](REGISTRATION_TRIGGERS.md), and [`QUESTION_DEPENDENCIES.md`](QUESTION_DEPENDENCIES.md) hold the detail this file organizes.

**Relationship to existing files:** this entire directory formalizes facts already established in `00_master/ENTITY_TYPES.md`, `00_master/REGISTRATION_UNIVERSE.md`, and `00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md` (which itself already contains a narrative "Question Dependency Map," and `00_master/MASTER_COMPLIANCE_MAP.md`, which already contains a prose/table version of this same applicability logic). Nothing here contradicts those files. The difference is form, not substance: `MASTER_COMPLIANCE_MAP.md` is written for a human reader following a narrative; this directory restates the same logic as atomic, engine-ready RULE-IDs so it can eventually be evaluated programmatically. No new legal research was performed to build it — no new thresholds, dates, or statutory facts appear here that weren't already in the `00_master/` files.

**Relationship to `04_rules/`:** this is *not* that layer. Per `CLAUDE.md` §12, `04_rules/` is populated only after a procedure has been researched and verified domain-by-domain (raw sources → extracted knowledge → verified procedure → rule). None of that procedure-level research has happened yet for any domain in this project. What this directory determines is narrower and comes earlier: *which* domains and registrations are in play for a given business, not the procedural content within them (exact deadlines, form fields, penalty amounts, step-by-step filing instructions).

---

## The applicability model

```
BUSINESS PROFILE
      +
  ENTITY TYPE               (BP-001 and Phase 2 — ENTITY_TYPES.md)
      +
BUSINESS ACTIVITIES         (BP-006, BP-007, Phase 10 — nature of business, industry signals)
      +
  REGISTRATIONS             (BP-009, BP-704, Phase 13 — current holdings, gap-analysis input)
      +
FINANCIAL CHARACTERISTICS   (BP-012, BP-013, Phase 4, Phase 12 — turnover, FY, accounting posture)
      +
   EMPLOYEES                (BP-008, Phase 6 — headcount, wages, contract labour, premises)
      +
   LOCATIONS                (BP-005, BP-010, Phase 9 — states of operation)
      +
  TRANSACTIONS               (BP-402, BP-403, Phase 5, Phase 11 — payments, related-party dealings)
      +
  IMPORT/EXPORT              (BP-011, Phase 8 — cross-border goods/services/capital)
      +
 OWNERSHIP/CONTROL           (Phase 11 — directors/partners/shareholders, group structure)
      +
 OTHER RELEVANT FACTORS      (Phase 10 elective questions — Udyam/DPIIT/Trademark intent; Phase 7 MCA events)
      │
      ▼
┌─────────────────────────┐
│   APPLICABILITY ENGINE   │   evaluates every rule in APPLICABILITY_RULES.md
│  (rule evaluation logic  │   against the business-profile inputs above
│   described below)       │
└─────────────────────────┘
      │
      ▼
APPLICABLE REGISTRATIONS  +  APPLICABLE COMPLIANCE DOMAINS  +  APPLICABLE PROCEDURES
```

Each input category on the left corresponds to one or more phases of `BUSINESS_PROFILE_QUESTIONNAIRE.md` — the mapping is not arbitrary; it was derived by grouping that questionnaire's 15 phases against the ten categories the task specified. Where a questionnaire phase doesn't map cleanly to exactly one category (e.g., Phase 10's industry questions feed both "Business Activities" and, for a few elective items, "Other Relevant Factors"), that's noted inline above rather than forced into an artificial one-to-one mapping.

## How the engine evaluates a business

1. **Collect Phase 1** (`BUSINESS_PROFILE_QUESTIONNAIRE.md`, 15 questions) — establishes the ten input categories at a coarse level.
2. **For each rule in `APPLICABILITY_RULES.md`**, check whether its `IF` conditions can already be evaluated from the answers collected so far.
   - If **all** conditions are answerable and met → the rule's `THEN` outcome fires: the associated registration/domain is added to **Applicable Registrations** / **Applicable Compliance Domains**.
   - If conditions are answerable and **not** met → the rule's `ELSE` outcome applies (often "not applicable on this basis," sometimes "re-evaluate against a different rule").
   - If a condition depends on an answer **not yet collected** → the engine asks the specific follow-up question named in that rule's "Related questionnaire questions" (cross-referenced in `QUESTION_DEPENDENCIES.md`) — and *only* that question, not the whole phase it belongs to, wherever a rule depends on a single field within a larger phase.
3. **Repeat** until every rule has either fired, been excluded, or been explicitly parked as `REQUIRES PROCEDURE-LEVEL RESEARCH` / `PROFESSIONAL REVIEW REQUIRED` (in which case the engine should surface it as "needs professional confirmation," not silently drop it).
4. **Aggregate** the fired rules into three output buckets (below).

This is what produces the progressive-questioning behavior described in the task brief: a business that answers "No" to BP-011 (imports/exports) never gets asked any of the ten Phase 8 questions, because every rule that depends on them (RULE-IEC-001, RULE-CUSTOMS-001, RULE-RCMC-001) short-circuits at step 2 without needing further input.

## The three output buckets

**Applicable Registrations** — the specific registration/identifier that applies (e.g., "GST Registration," "EPFO," "FSSAI State Licence"). One-to-one with the 24 entries in `REGISTRATION_UNIVERSE.md` plus the baseline identifiers (PAN, TAN) and the flagged Customs gap.

**Applicable Compliance Domains** — the broader regime a registration sits inside (e.g., "Labour Compliance" as the domain containing EPFO/ESIC/Contract Labour Act/Apprentices Act/LWF; "MCA Compliance" containing annual filings and statutory audit). Domains group registrations for user-facing presentation — a business shouldn't be told "10 things apply," it should be told "3 domains apply, containing 10 things."

**Applicable Procedures** — the specific filing/form/return, **named only where the source files already established that name** (e.g., AOC-4, MGT-7/MGT-7A, Form 8, Form 11, ADT-1, DIR-3 KYC, STK-2, FC-1, Form V/IV/III under CLRA, Form I/II under Pollution Control Board consent, Form 49A/49B, ITR-5/6/7 by entity type, ANF-2A for IEC). Per the task brief, **this bucket is deliberately shallow** — it holds a form *name*, never filing instructions, deadlines, or field-level detail. Domains without an already-established form name (Customs, most TDS/TCS section-level obligations, GST return names beyond the well-known GSTR-3B/GSTR-1 nomenclature) are left as `REQUIRES PROCEDURE-LEVEL RESEARCH` in this bucket rather than populated with an invented or half-remembered form name.

---

## Coverage cross-check against `MASTER_COMPLIANCE_MAP.md`

Cross-checking every major compliance category named in `MASTER_COMPLIANCE_MAP.md`/`CLAUDE.md` §17's dataset goal against whether `APPLICABILITY_RULES.md` has a corresponding rule:

| Compliance category | Applicability pathway exists? | Status |
|---|---|---|
| Business registration (entity formation) | Yes — BP-001 directly selects entity type; `ENTITY_TYPES.md` fully covers formation authority per type | **Fully defined** |
| PAN / TAN | Yes — RULE-PAN-001, RULE-TAN-001 | **Fully defined** |
| GST | Yes — RULE-GST-001, RULE-GST-002 | **Fully defined** (trigger logic); underlying return-filing mechanics not yet researched |
| Income Tax | Yes — RULE-ITAX-001, RULE-ITAX-002 | **Partially defined** — regime/audit-threshold logic exists; presumptive-scheme interaction and Income-tax Act 2025 section remap are open |
| TDS/TCS | Yes, at the existence level — RULE-TDS-001/002 | **Partially defined** — obligation-category detection exists; section/rate/threshold resolution does not |
| MCA | Yes — RULE-MCA-001, RULE-MCA-002 | **Fully defined** (applicability); secretarial-audit threshold open |
| LLP compliance | Yes — RULE-LLP-001, plus RULE-MCA-001 for annual filings | **Fully defined** |
| Accounting | No dedicated rule — Phase 12 questions are collected but don't yet feed a distinct applicability determination (accounting obligations are largely universal, not conditionally triggered) | **Partially defined** — collection exists, no rule needed beyond "always applicable," not yet stated explicitly |
| Audit | Yes — RULE-ITAX-002 (tax audit), RULE-MCA-002 (statutory audit), RULE-LLP-001 (LLP audit) | **Fully defined** |
| Payroll | Collected via Phase 6, feeds EPFO/ESIC/PT/LWF rules; no standalone "payroll compliance" rule exists separately from those registrations | **Fully defined** via its constituent registrations |
| EPFO | Yes — RULE-EPFO-001 | **Fully defined** |
| ESIC | Yes — RULE-ESIC-001 | **Partially defined** — 10-vs-20 category split and notified-class confirmation open |
| Professional Tax | Yes — RULE-PT-001 | **Partially defined** — state list/slabs incomplete |
| Labour compliance (Contract Labour, Apprentices, LWF) | Yes — RULE-CLRA-001, RULE-APPR-001, RULE-LWF-001 | **Partially defined** — state-variant thresholds open for CLRA and LWF |
| Shops & Establishments | Yes — RULE-SE-001 | **Partially defined** — trigger is solid, per-state procedure is not |
| Import/export | Yes at the IEC level — RULE-IEC-001 | **Partially defined** |
| Customs | Flagged — RULE-CUSTOMS-001 | **Requires detailed legal research** (entire domain, not one figure) |
| RBI/FEMA | No dedicated rule beyond IEC — `BUSINESS_PROFILE_QUESTIONNAIRE.md`'s BP-706/BP-707 (FDI/ODI, foreign accounts/ECB) collect signal but route straight to Category D with no rule formalized | **Requires detailed legal research** |
| State compliance | Represented as a dependency *within* other rules (GST special-category, Professional Tax, LWF, CLRA, Shops & Establishments) rather than as its own domain | **Partially defined** — the pattern is established, the state-by-state data is not |
| Industry-specific compliance | Yes — RULE-FSSAI-001, RULE-PCB-001, RULE-LM-001, RULE-BIS-001, RULE-DL-001, RULE-FAC-001 | **Partially defined** — triggers exist; PCB and BIS both stop at "possible match, needs professional classification" because their underlying reference lists (257 CPCB sectors, 679+ BIS QCO products) aren't in this knowledge base |
| Government notices | No rule — not yet modeled as a distinct applicability category anywhere in `00_master/` | **Not yet defined** — flagged as a gap, not silently assumed absent |
| Business closure | No rule — `BUSINESS_PROFILE_QUESTIONNAIRE.md` explicitly scoped this out as a future dedicated questionnaire; `ENTITY_TYPES.md` documents each entity's closure mechanism, but no applicability rule connects a "wants to close" signal to it | **Not yet defined** — matches the known gap already logged in `RESEARCH_STATUS.md` |
| Related-party transactions | Collected (Phase 11) but no formal rule — routes to Category D | **Requires detailed legal research** |
| Transfer pricing | Collected as a screening signal (BP-1005) but explicitly and entirely unresearched | **Requires detailed legal research** |
| Ownership/control disclosure | Collected (Phase 11), feeds RULE-MCA-001/002 indirectly via entity-type but has no dedicated standalone rule | **Partially defined** |

## Final validation

Per the task's validation checklist:

1. **All major compliance categories cross-checked** — see the table above; every category from `CLAUDE.md` §17's dataset goal appears with an explicit status, including the three genuinely **not yet defined** (Government notices, Business closure) and four **requires detailed legal research** (Customs, RBI/FEMA, related-party transactions, transfer pricing). None were silently omitted.
2. **All major entity types cross-checked** — all 12 types in `ENTITY_TYPES.md` are represented in RULE-ITAX-001, RULE-MCA-001/002, RULE-LLP-001, and RULE-FCRA-001's entity-type conditions; no entity type is unreachable by any rule.
3. **All 24 registrations cross-checked** — `REGISTRATION_TRIGGERS.md` confirms a 1:1 match against `REGISTRATION_UNIVERSE.md` §1–24, plus the flagged Customs addition-candidate.
4. **Questionnaire dependencies cross-checked** — every gateway question in `QUESTION_DEPENDENCIES.md` resolves to a named rule or an explicit Category D flag; none dead-end silently.
5. **Missing applicability rules identified** — Government notices and Business closure have no rule at all (not partial — absent). Recorded above and in the summary below, not invented to fill the gap.
6. **Rules requiring detailed legal verification identified** — 11 PARTIALLY VERIFIED and 4 PROFESSIONAL REVIEW REQUIRED rules in `APPLICABILITY_RULES.md`, plus RULE-CUSTOMS-001's whole-domain gap, are explicitly tagged rather than presented as settled.
7. **No missing information was invented** — every threshold, list, and eligibility condition either traces to `ENTITY_TYPES.md`/`REGISTRATION_UNIVERSE.md` or is marked as a gap. No new web research was performed for this task, consistent with the brief.

## Applicable Procedures — what's already nameable vs. what isn't

| Domain | Known procedure/form name(s) | Status |
|---|---|---|
| MCA (companies) | AOC-4, MGT-7 / MGT-7A, ADT-1, DIR-3 KYC, STK-2 | Name known; filing mechanics unresearched |
| MCA (LLP) | Form 8, Form 11, Form 24 | Name known; filing mechanics unresearched |
| MCA (Section 8 closure) | INC-18, INC-20 | Name known; filing mechanics unresearched |
| Foreign Company Office | FC-1 | Name known; filing mechanics unresearched |
| PAN / TAN | Form 49A, Form 49B | Name known; filing mechanics unresearched |
| Income Tax return | ITR-5 (firm/LLP), ITR-6 (company), ITR-7 (trust/society/Sec.8), individual ITR (proprietorship/HUF) | Name known by entity type; computation/filing mechanics unresearched |
| GST returns | GSTR-3B (monthly/QRMP summary return), GSTR-1 (outward supply) — standard, widely-known nomenclature | Name known; filing mechanics and full return suite (GSTR-9, etc.) unresearched — not chased further per `CLAUDE.md` §16 |
| Contract Labour Act | Form III, Form IV, Form V | Name known; filing mechanics unresearched |
| Pollution Control Board | Form I (CTE), Form II (CTO) | Name known; filing mechanics unresearched |
| IEC | Form ANF-2A | Name known; filing mechanics unresearched |
| Customs | None | **REQUIRES PROCEDURE-LEVEL RESEARCH** — no form names exist in this knowledge base at all |
| TDS/TCS returns | Not resolved to specific form numbers in this pass | **REQUIRES PROCEDURE-LEVEL RESEARCH** |
| EPFO / ESIC returns | Not resolved to specific form numbers in this pass (referenced generically as "ECR"/monthly contribution in `REGISTRATION_UNIVERSE.md`, not independently verified as the current form name) | **REQUIRES PROCEDURE-LEVEL RESEARCH** |

## Summary of unresolved areas (do not treat as resolved)

- **Customs** — no registrations, no procedures, no rule beyond a bare existence flag. The single largest gap in the entire applicability layer.
- **RBI/FEMA beyond the foreign-office entity type** — FDI/ODI, ECB, and foreign bank account screening collect a signal but have no formal rule.
- **Transfer pricing and related-party transactions** — screening only, no rule.
- **Government notices and Business closure** — no applicability pathway exists at all yet.
- **State-variant thresholds** (Professional Tax, LWF, Contract Labour Act, Shops & Establishments procedure) — the *pattern* is modeled, the *state-by-state data* is not.
- **BIS and Pollution Control Board classification** — both stop at "possible match" because the underlying government reference lists (QCO products, CPCB sectors) are not in this knowledge base.
