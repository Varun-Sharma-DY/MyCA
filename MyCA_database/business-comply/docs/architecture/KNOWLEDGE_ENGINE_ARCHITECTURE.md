# MyCA Knowledge Engine — Architecture

Status: **DESIGN — not implemented.** This document defines the architecture for the rule-extraction / knowledge-engine phase that follows the completed research phase (228 procedures tracked, 217 DRAFTED, per `research/02_procedures/PROCEDURE_RESEARCH_STATUS.md`). It does not implement the engine, does not convert the remaining procedures, and does not touch any UI. One procedure (`PROC-GST-004`, GSTR-3B) is converted end-to-end as a worked example — see `research/04_rules/gst/PROC-GST-004.json`.

Read alongside:
- `../../CLAUDE.md` — the research protocol this architecture must stay compatible with (§12 in particular: rules only after a procedure is researched *and verified*; the pipeline `SOURCE → FACT → VERIFIED KNOWLEDGE → PROCEDURE → RULE → USER ACTION`).
- `../../research/00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md` — the existing BP-### question inventory this architecture's canonical input model formalizes further, not replaces.
- `../../research/01_applicability/` — the existing applicability layer (RULE-`<DOMAIN>`-### IDs, IF/THEN/ELSE prose). This architecture's rule schema is the machine-readable evolution of that same numbering scheme, extended from "does this domain apply" into "what exactly must be done, by when, with what evidence."
- `../../research/02_procedures/PROCEDURE_SCHEMA.md` — the 42-field procedure data dictionary this architecture's rule/obligation schemas draw their fields from.
- `../../research/05_conflicts_and_review/conflicts/` — the existing conflict log this architecture's conflict model must represent, not resolve.

---

## 0. Why a new layer, not a rewrite

The existing pipeline already has five stages defined in `CLAUDE.md` §§9–12, three of which are populated and two of which are empty:

```
01_raw_sources/          ← populated (per-procedure source material)
02_extracted_knowledge/  ← populated (per-procedure structured knowledge)
02_procedures/           ← populated (217 DRAFTED procedure files — the "PROCEDURE" stage)
03_verified_procedures/  ← EMPTY (0 files) — the "VERIFIED KNOWLEDGE" stage never ran
04_rules/                ← EMPTY (0 files) — the "RULE" stage never ran
```

`research/02_procedures/*.md` is written for a **human researcher** to read and a **human reviewer** to verify. It is prose, with inline caveats, footnoted confidence markers, and narrative reasoning — exactly what `CLAUDE.md` asks for. It is not, and should not become, something an application queries at runtime. The knowledge-engine phase's job is to build the two missing stages *on top of* that authoritative layer without disturbing it:

```
02_procedures/*.md   (unchanged — remains the single source of legal truth, human-readable)
        │
        │  (manual/assisted conversion, one procedure at a time — never bulk/automatic)
        ▼
03_verified_procedures/  (a verification checkpoint: confirms a procedure is internally
                           consistent, current, and ready to be converted — see §9)
        │
        ▼
04_rules/*.json      (machine-readable RULE + OBLIGATION objects — this document's schemas)
        │
        ▼
   [ Compliance / Knowledge Engine — evaluates rules against a business profile ]
        │
        ▼
   [ API / service layer ]
        │
        ▼
   [ UI — reads engine output only, never contains a legal threshold itself ]
```

Nothing in `02_procedures/` is edited by this phase. A rule is a **derived artifact** of a procedure, carrying a pointer back to it — never the other way around.

---

## 1. Canonical Input Model

### 1.1 Method

The task brief suggests eight input categories (ENTITY, JURISDICTION, BUSINESS, PEOPLE, REGISTRATIONS, FINANCIAL, TRANSACTIONS, COMPLIANCE STATE). Rather than adopt that list blindly, it was cross-checked against what the 217 procedures and the existing `BUSINESS_PROFILE_QUESTIONNAIRE.md` (131 questions, BP-001–BP-1224, already organized into 15 phases) actually reference. The result: the brief's eight categories are **directionally correct and are kept**, but each is populated with the *specific* fields the research layer actually demands — not a generic guess — and each field is tagged with the existing BP-ID it already corresponds to, so the questionnaire is reused, not re-derived. Where a procedure needs a fact with **no existing BP-ID** (found while drafting the GSTR-3B worked example — e.g., "GSTR-1/IFF filed for the same period," a compliance-state fact, not a business-profile fact), that gap is flagged rather than silently invented.

### 1.2 The eight canonical input domains

Full field-level schema: `../../data/schemas/business_profile_schema.json`. Structure:

**ENTITY** — `entity_type` (BP-001, the single highest-leverage field in the whole model — it gates which of the 12 `ENTITY_TYPES.md` rule-branches even apply), `incorporation_or_commencement_date` (BP-004), `pan` (BP-003), `entity_subtype` (e.g. OPC vs private-limited, regular vs composition-scheme GST category — BP-202), `ownership_structure` (directors/partners/members list, Phase 11), `resident_status_of_entity` (for FEMA/foreign-office procedures), `group_structure` (holding/subsidiary/associate flags — needed by `PROC-ACCT-002`'s Ind AS roadmap test and `PROC-MCA-*` deemed-public rules).

**JURISDICTION** — `states_of_operation` (BP-005/BP-801/BP-802, multi-select — drives GST special-category status, Professional Tax/LWF/Shops & Establishments state-variance, QRMP 22nd-vs-24th grouping), `registered_office_state`, `place_of_business` (BP-005), `local_municipal_authority` (Trade Licence, Fire NOC — deliberately left coarse; `PROC-FIRE-001` is PROFESSIONAL_REVIEW by design and must not be force-fit into a deterministic jurisdiction lookup).

**BUSINESS** — `industry_sector` / `business_activity` (BP-006/BP-007 — feeds FSSAI, PCB, BIS, Legal Metrology triggers), `nature_of_supply` (goods/services/both — BP-210, gates the GST ₹40L/₹20L threshold split), `import_export_flag` (BP-011 — gates the entire IEC/RCMC/Customs/DGFT branch), `turnover` (BP-012 — the single most-reused financial threshold field in the entire dataset: GST registration, QRMP eligibility, tax audit s.44AB, Ind AS roadmap, SMC status, MSME/Udyam classification, small-company status all key off it).

**PEOPLE** — `employee_count` (BP-008 — gates EPFO/ESIC/Shops & Establishments/LWF/Factories Act; note the *non-uniform* 10-vs-20 ESIC threshold already flagged in `REGISTRATION_UNIVERSE.md` as a real source of rule-evaluation risk, not a simplification to smooth over), `employee_categories` (contract labour, apprentices — gates CLRA/Apprentices Act), `wage_bands` (Minimum Wages/Bonus/Gratuity applicability), `director_count` (public-company s.149(1)(a) floor), `resident_vs_nonresident_directors`.

**REGISTRATIONS** — a **repeating** structure, one entry per registration in `REGISTRATION_UNIVERSE.md`'s 24-item catalogue plus PAN/TAN: `{registration_type, held (Y/N), registration_number, date_obtained, status (active/suspended/cancelled), validity_expiry_date}`. This is the "current holdings" layer `BUSINESS_PROFILE_QUESTIONNAIRE.md` Phase 13 already separates from applicability-facts (design principle 3 in that file) — the engine needs both: whether GST *should* apply (a BUSINESS-domain fact) and whether the business *already has* a GSTIN (a REGISTRATIONS-domain fact), because they can diverge.

**FINANCIAL** — `turnover` (cross-referenced from BUSINESS, not duplicated), `paid_up_capital`, `net_worth` (Companies Act s.2(57) — the Ind AS/SMC/ODI-financial-commitment-limit gating figure appearing across `PROC-ACCT-002`, `PROC-RBIFEMA-003`), `borrowings`, `contribution` (LLP-specific — the ₹25L audit-exemption figure in `PROC-AUDIT-002`), `foreign_investment_flag`.

**TRANSACTIONS** — `related_party_transaction_flag`, `foreign_remittance_flag` (gates `PROC-TDS-*`'s Section 195/145/146 branch), `partner_payment_flag` (Section 194T), `asset_transfer_events`, `dividend_distribution_flag`. Deliberately kept as **event flags plus a date**, not full ledger data — the engine's job is to know a transaction *category* occurred and *when*, not to be a general ledger.

**COMPLIANCE STATE** — the one domain the task brief names but the existing questionnaire only partially covers: `filing_status` per obligation (never filed / filed-on-time / filed-late / overdue), `payment_status`, `previous_filing_dates` (needed for date-engine "days after event" deadlines — e.g. GSTR-3B's Rule 59(6) sequential-filing block depends on whether the *immediately preceding period* was filed), `outstanding_notices` (feeds `PROC-MCA-028`'s 60-day/90-day clocks), `uploaded_evidence` (pointers into the evidence model, §5).

### 1.3 What this model deliberately does not do

It does not attempt to be a full accounting/ERP data model. Every field exists because a specific rule or obligation, traced to an actual procedure, consumes it. Fields are added when a real procedure conversion needs one (see §9's migration strategy) — not spec'd in bulk ahead of need, which is exactly the mistake `CLAUDE.md` §1 warns against ("do not guess") applied to schema design, not just legal research.

---

## 2. Rule Schema

Full schema: `../../data/schemas/rule_schema.json`. A rule is the machine-readable evolution of one `01_applicability/APPLICABILITY_RULES.md` RULE-ID entry, or of the "RULE-EXTRACTION CANDIDATES" block already present at the end of nearly every `02_procedures/*.md` file (both were written by hand for this exact purpose across the whole research phase — this schema formalizes a pattern that already exists in prose, it does not invent one).

```
rule_id                     "RULE-GST-004-01" — <PROC-ID>-<sequence>, so a rule is always
                             nameable back to its procedure without a separate lookup
procedure_id                "PROC-GST-004"  — FK into 02_procedures/PROCEDURE_RESEARCH_STATUS.md
rule_version                semver, e.g. "1.0.0" — bumped whenever the underlying law/threshold
                             changes (see §6, source traceability, for how a version bump is triggered)
jurisdiction                { level: "central" | "state" | "state_group" | "municipal",
                               states: [...] | null }   — null/omitted = central, applies everywhere
effective_from               ISO date — when this rule version became legally operative
effective_to                 ISO date | null            — null = currently in force
priority                     integer — evaluation order when multiple rules could fire for the
                             same obligation_id (e.g. a general rule and a state-specific override)
conditions                   a CONDITION TREE (§2.1)
inputs                       list of canonical-input-model field paths this rule reads (§1) —
                             lets the engine compute "missing_information" (task 8) before evaluating
outputs                      { obligation_id, applicable: true|false, ... } (§3)
exceptions                   list of CONDITION TREEs — if ANY exception matches, the rule's
                             normal outcome is suppressed and replaced with the exception's own
                             (mirrors every procedure's "## Exceptions" section, e.g. GSTR-3B's
                             composition/NRTP/TDS-TCS-payer carve-outs)
dependencies                 list of other rule_ids or obligation_ids that must be evaluated first
                             (e.g. GSTR-3B's rule depends on the GST-registration rule having
                             already fired TRUE)
required_evidence            list of evidence_type references (§5)
confidence                   one of the confidence levels in §4 — NOT a free-text field;
                             inherited from the procedure's own "Verification Status," never
                             upgraded by the conversion process itself (§9)
source_reference              { procedure_id, procedure_file, extracted_knowledge_file,
                                sources_file, legal_citation, conflict_ref: [...] | null }
professional_review_required  boolean — true forces the engine's output into requires_review
                              (task 8) regardless of how the conditions evaluate
```

### 2.1 Condition tree

A condition is either a **leaf** (one comparison) or a **branch** (`AND` / `OR` / `NOT` over child conditions), so arbitrarily nested logic is representable without a bespoke parser per rule:

```json
{ "op": "AND", "children": [
  { "field": "entity.entity_type", "op": "in", "value": ["private_company", "public_company", "opc"] },
  { "op": "OR", "children": [
    { "field": "jurisdiction.registered_office_state", "op": "equals", "value": "Maharashtra" },
    { "field": "people.employee_count", "op": "greater_than_or_equal", "value": 100 }
  ]},
  { "op": "NOT", "children": [
    { "field": "registrations.gst.status", "op": "equals", "value": "cancelled" }
  ]}
]}
```

Supported leaf operators (exactly the task's list, no more): `equals`, `not_equals`, `greater_than`, `greater_than_or_equal`, `less_than`, `less_than_or_equal`, `between` (`value: [min, max]`, inclusive), `in`, `not_in`, `boolean`, plus date-aware variants of each comparison operator (`date_equals`, `date_before`, `date_after`, `date_between`) so a condition like "incorporation_date within the last 10 years" (DPIIT eligibility) is expressible without smuggling date arithmetic into a generic `greater_than`.

### 2.2 Why this, not a general expression language

A full expression/scripting DSL (e.g., arbitrary JS/Python snippets per rule) was deliberately rejected: it would make every rule un-auditable by a non-engineer, defeating §6's traceability goal, and would make `professional_review_required` impossible to enforce structurally (nothing stops an expression from just computing an answer). A closed set of typed operators over named fields is less expressive but is: (a) directly renderable back into the plain-English "why" a user/admin needs (task 6), (b) exhaustively testable, (c) impossible to accidentally encode a `REQUIRES_VERIFICATION` fact as a silent `TRUE`.

---

## 3. Obligation Model

A **rule** determines *whether* something applies. An **obligation** is the *thing itself* — the filing, payment, or record-keeping duty a business must actually execute. This split exists because several rules can point at the same obligation (e.g., GST-registration-by-turnover and GST-registration-by-compulsory-category are two different rules, both concluding "GST Registration obligation = applicable"), and because an obligation, unlike a rule, has a lifecycle (due, filed, overdue) that a business profile's COMPLIANCE STATE domain (§1.2) tracks over time.

Full schema: `../../data/schemas/obligation_schema.json`.

```
obligation_id                 "OBL-GST-004" — one per distinct real-world duty, not per rule
procedure_id                  FK to 02_procedures/
title / description           plain-language (feeds CLAUDE.md §14's WHAT/WHY/WHEN framing directly)
frequency                     enum: MONTHLY | QUARTERLY | ANNUAL | EVENT_BASED | ONE_TIME | CONTINUOUS
trigger                       a CONDITION TREE (reuses §2.1) OR a recurrence rule (§4 date engine)
deadline                      a DEADLINE reference (§4) — never a bare date; always the abstraction
applicable_jurisdiction       same shape as rule.jurisdiction
required_forms                list of {form_id, form_name}  — e.g. "GSTR-3B", "Form GST PMT-06"
required_documents            list of evidence_type references (§5)
required_records              list — retention-only items, distinct from filing-time documents
                               (e.g. GSTR-3B's underlying sales/purchase registers)
payment_requirement            { required: bool, computation_ref: string | null,
                                 payment_channel: string }
penalty                        list of PENALTY objects: { trigger_condition, amount_formula,
                                 cap, currency: "INR" }
interest                       list of INTEREST objects: { trigger_condition, rate_pct_per_annum,
                                 basis }
status                         enum, PER BUSINESS INSTANCE (not part of the static obligation
                               definition — see §8): NOT_YET_DUE | UPCOMING | DUE | OVERDUE |
                               FILED_ON_TIME | FILED_LATE | WAIVED | NOT_APPLICABLE
evidence                       list of evidence_type references produced BY completing the
                               obligation (e.g. the ARN generated on GSTR-3B filing) — distinct
                               from required_documents, which are consumed, not produced
professional_review_required   boolean, same semantics as the rule-level flag
```

### 3.1 Recurrence

`frequency` is a classification for display/grouping; the actual recurrence logic lives entirely in the date engine (§4) via `trigger`/`deadline`, so "MONTHLY" is never hard-coded as "add 30 days" anywhere — it is always resolved through the same deadline abstraction a `ONE_TIME` obligation uses, just re-evaluated on a recurrence cadence.

---

## 4. Date / Deadline Engine — Interface Only

Not implemented this phase (per the task). Full schema: `../../data/schemas/date_deadline_schema.json`. The abstraction exists because the research layer already demonstrates every one of the task's required deadline shapes occurring in real procedures — the engine must be a single reusable component, not one-off date math scattered per rule:

| Deadline type | Real example already in the research layer |
|---|---|
| `FIXED_CALENDAR_DATE` | GSTR-3B monthly: 20th of the following month |
| `DAYS_AFTER_EVENT` | Form FC-1: within 30 days of establishing a place of business (`PROC-ENTFORM-013`) |
| `DAYS_BEFORE_EVENT` | FSSAI renewal: ≥30 days before expiry (`PROC-FSSAI-002`) |
| `MONTH_END` | — (not yet observed in a converted procedure; interface reserved) |
| `QUARTER_END` | QRMP GSTR-3B: 22nd/24th of the month following the quarter |
| `FINANCIAL_YEAR_END` | AGM: within 9 months of FY close |
| `ASSESSMENT_YEAR_RULE` | ITR filing deadlines (AY-relative, not FY-relative) — and the explicit FY-vs-AY-vs-Tax-Year distinction `CLAUDE.md`-era batches were repeatedly told to preserve for the Income-tax Act 2025 transition |
| `ANNIVERSARY` | LO validity: 3-year renewal cycle from grant date (`PROC-ENTFORM-013`) |
| `RENEWAL_WINDOW` | FSSAI: 1–5 year validity, FBO's choice, with its own pre-expiry filing window |
| `GRACE_PERIOD` | FSSAI post-expiry revival: 180 days at escalating 3×/5× fee (`PROC-FSSAI-002`) |
| `SEQUENTIAL_DEPENDENCY` | GSTR-3B Rule 59(6): due date effectively gated on the *prior period's* filing status, not a calendar date at all |

Interface (not implementation):

```
Deadline.resolve(business_context, as_of_date) -> {
  due_date: ISODate,
  is_extended: bool,            // true if a period-specific CBIC/MCA notification moved it
  extension_source: SourceRef | null,
  grace_period_end: ISODate | null,
  status_as_of: "upcoming" | "due" | "overdue" | "in_grace_period" | "barred"
}
```

`is_extended` exists specifically because the research layer already recorded a real case (GSTR-3B March-2026 extension via Notification 01/2026-CT) where the *statutory* deadline and the *actual* deadline for one period diverge — the interface must support a per-period override table, not assume the formula is always authoritative. Holiday/weekend adjustment is modeled as an optional `observed_date_rule` on the interface (e.g., "if due date falls on a bank holiday, next working day") but **no procedure researched so far has confirmed whether this applies to any specific filing** — this is flagged as an open interface parameter, not defaulted to either behavior.

---

## 5. Evidence / Document Model

Full schema: `../../data/schemas/evidence_schema.json`. This formalizes a pattern that already exists, unlabeled, in every converted procedure's "Data Source Mapping" section (see the GSTR-3B worked example, §9) — this phase gives it a name and a schema rather than inventing new semantics.

```
evidence_type_id     "EVID-GSTIN-CERT"
title                 "GST Registration Certificate"
source_type           one of: USER_INPUT | DOCUMENT_UPLOAD | SYSTEM_DERIVED | INTEGRATION_DERIVED
                       (identical vocabulary to BUSINESS_PROFILE_QUESTIONNAIRE.md's own
                       "Preferred source" column — reused, not reinvented)
automatable            boolean | "PARTIAL" — mirrors the Data Source Mapping tri-state already
                       used in the GSTR-3B and other converted procedures (AUTOMATABLE / MANUAL /
                       REQUIRES PROFESSIONAL INPUT)
produced_by            obligation_id | null — set when this evidence is an OUTPUT of completing
                       an obligation (e.g. GSTR-3B's ARN), not an input to one
consumed_by            list of obligation_id / rule_id
verification_method    free text — how the engine (or a human reviewer) confirms the evidence
                       is genuine/current, where known
retention_period       a duration, cross-referenced to the procedure's own "Records" section
                       (e.g. Companies Act s.128: 8 years; Income-tax s.44AA: 6 years — this
                       schema is exactly where the ACCT-001-vs-ITAX-010 dual-retention finding
                       from the research phase becomes queryable rather than two prose paragraphs)
```

The `automatable` tri-state is deliberately preserved from the research layer rather than collapsed into a boolean: a `MANUAL` evidence requirement is a UI/workflow concern (ask the user), a `REQUIRES PROFESSIONAL INPUT` one is a routing concern (never silently ask the user for a professional judgment call, per `CLAUDE.md` §13) — conflating them would re-introduce exactly the "software pretending to replace a CA" failure mode `CLAUDE.md` §13 and §14 both warn against.

---

## 6. Confidence / Legal Safety Model

Reuses, does not replace, `CLAUDE.md` §8's existing vocabulary (`VERIFIED / SUPPORTED / PARTIALLY VERIFIED / UNRESOLVED / CONFLICTING / OUTDATED / PROFESSIONAL REVIEW REQUIRED`) and `01_applicability/APPLICABILITY_RULES.md`'s own legend (`SUPPORTED / PARTIALLY VERIFIED / PROFESSIONAL REVIEW REQUIRED / REQUIRES PROCEDURE-LEVEL RESEARCH`). The task asked for a hierarchy; the existing project already has two overlapping ones, so this phase's job is to **unify them into one ordered scale a rule's `confidence` field actually uses**, not add a third vocabulary:

```
VERIFIED_PRIMARY        Bare Act/Rule/Gazette/official-portal text directly opened and
                         cross-checked against at least one independent primary source.
                         (No procedure converted so far — including the GSTR-3B example —
                         currently qualifies for this tier; it is reserved for when a
                         03_verified_procedures/ pass, §9, actually re-confirms a primary
                         source rather than accepting the first-pass DRAFTED confidence.)
SUPPORTED_PRIMARY        Primary source opened and read, not independently cross-checked
                         against a second primary source. Most DRAFTED procedures with
                         "SUPPORTED" confidence land here on conversion.
SECONDARY_SUPPORTED       Multiple independent secondary (Tier 3-5) sources converge, no
                         primary text independently opened. Corresponds to CLAUDE.md's
                         "PARTIALLY VERIFIED."
REQUIRES_VERIFICATION     A specific figure/date/list within an otherwise-supported rule is
                         flagged unconfirmed (e.g. GSTR-3B's late-fee framework, QRMP
                         threshold). The RULE STILL EXISTS AND MAY FIRE, but its output must
                         carry a visible caveat — see §6.1.
PROFESSIONAL_REVIEW       The rule cannot be resolved by self-report/automation at all
                         (FIRE-001, PCB/BIS classification, transfer-pricing benchmarking).
                         The engine must route to a human, never compute an answer.
```

### 6.1 The hard constraint

A rule tagged `REQUIRES_VERIFICATION` or `PROFESSIONAL_REVIEW` **must never appear in the engine output's `applicable_compliances` bucket as a bare, unqualified fact** (task 8). Structurally enforced, not left to UI discipline: the engine's evaluation step (§8) partitions its own output by confidence tier *before* anything else happens — `PROFESSIONAL_REVIEW`-tagged rules can only ever land in `requires_review`; `REQUIRES_VERIFICATION`-tagged rules land in `applicable_compliances` **only** with a mandatory `caveat` field populated from the rule's `source_reference.conflict_ref` or the procedure's own Open Questions, never silently dropped or silently promoted.

---

## 7. Source Traceability

Every rule and every obligation carries `source_reference` (§§2, 3) resolving the full chain without a separate index table:

```
Rule (RULE-GST-004-01)
  → procedure_id (PROC-GST-004)
    → research/02_procedures/gst/GSTR-3B.md              (the authoritative prose)
      → research/02_extracted_knowledge/gst/gstr_3b.md    (structured knowledge)
        → research/01_raw_sources/gst/gstr_3b/SOURCES.md  (31 sources, tiered)
          → the actual legal provision (CGST Act s.39, Rule 61, s.47, s.50, Rule 59(6), etc.)
```

No rule is ever created without this chain resolving — enforced by `04_rules/` file-naming convention (§9: a rule file's path must contain a `procedure_id` that resolves in `PROCEDURE_RESEARCH_STATUS.md`) and by the schema itself (`source_reference.procedure_id` is a required field with no default). "Why is MyCA telling me I have this compliance?" (the task's own framing) is answered by walking this chain forward from the engine output's `rule_id`/`obligation_id` back to `source_reference` — a UI feature, not a new data structure, since the chain already exists in the schema.

---

## 8. Conflict Handling

Uses `research/05_conflicts_and_review/conflicts/` as-is — 29 conflict files today, each already structured as Status / Logged date / The question / Source A / Source B / Nature / Dates / Which source appears newer / Whether official clarification exists / Whether professional verification is required. This phase adds exactly one thing: a machine-readable pointer from a rule to the conflict file(s) it depends on, via `source_reference.conflict_ref` (a list, since a rule can depend on more than one open conflict — e.g. a GSTR-9C-adjacent rule inheriting both the GSTR-9 late-fee-cap conflict and its own).

A conflict is never resolved by the engine. When `conflict_ref` is non-empty and the referenced conflict's `Status` is `UNRESOLVED`:

```json
{
  "status": "unresolved",
  "confidence": "requires_verification",
  "possible_interpretations": [
    { "interpretation": "...", "source": "Source A citation", "conditions_if_true": {...} },
    { "interpretation": "...", "source": "Source B citation", "conditions_if_true": {...} }
  ],
  "professional_review_required": true
}
```

`possible_interpretations` is the direct machine-readable form of a conflict file's existing "Source A" / "Source B" prose sections — nothing new is asserted, the two (or more) already-logged positions are simply made structurally queryable. If a conflict file's `Status` later changes to `RESOLVED` (the project's own established practice — e.g. `cooperative_societies_governing_act.md`), the corresponding rule's `confidence` is manually re-tiered as part of that same resolution edit; the engine never auto-promotes a conflict's status.

---

## 9. Engine Input/Output Contract

**Input:** a fully- or partially-populated instance of the canonical input model (§1) for one business, plus an `as_of_date` (rules are date-sensitive; §4).

**Output:**

```json
{
  "customer_id": "...",
  "evaluated_at": "2026-09-22T00:00:00Z",
  "as_of_date": "2026-09-22",
  "applicable_compliances": [
    {
      "obligation_id": "OBL-GST-004",
      "rule_id": "RULE-GST-004-01",
      "confidence": "SUPPORTED_PRIMARY",
      "caveat": null,
      "next_deadline": "2026-10-20",
      "status": "UPCOMING"
    }
  ],
  "not_applicable": [
    { "obligation_id": "OBL-GST-CMP08", "rule_id": "RULE-GST-COMP-01",
      "reason": "registrations.gst.category != 'composition'" }
  ],
  "requires_review": [
    { "obligation_id": "OBL-FIRE-001", "rule_id": "RULE-FIRE-001-01",
      "reason": "PROFESSIONAL_REVIEW confidence tier — building-code classification
                 cannot be self-assessed", "professional_review_required": true }
  ],
  "missing_information": [
    { "field": "people.employee_count", "blocks_rules": ["RULE-EPFO-001-01", "RULE-ESIC-001-01"] }
  ],
  "upcoming_deadlines": [ { "obligation_id": "OBL-GST-004", "due_date": "2026-10-20", "days_remaining": 28 } ],
  "overdue_items": [],
  "missing_evidence": [
    { "evidence_type_id": "EVID-GSTIN-CERT", "required_by": ["OBL-GST-004"] }
  ]
}
```

`missing_information` is populated by walking every rule's `inputs` list (§2) against what the business profile actually has — this is what lets the engine implement the questionnaire's own "progressive, not exhaustive-up-front" principle (`BUSINESS_PROFILE_QUESTIONNAIRE.md` design principle 1) at evaluation time rather than only at intake time: a rule the engine can't yet evaluate produces a *specific* missing-field prompt, not a generic "please complete your profile."

Full schema: `../../data/schemas/engine_output_schema.json`.

---

## 10. Migration Strategy

Seven stages, matching the task's own framing, with this phase's actual scope marked:

| Stage | Content | Status |
|---|---|---|
| 1. Canonical schema | This document + `data/schemas/*.json` | **Done — this phase** |
| 2. Extract high-value shared inputs | Canonical input model (§1), reusing existing BP-IDs | **Done — this phase** |
| 3. Convert highest-value procedures | One worked example (`PROC-GST-004`) this phase; §10.1 names the next 10–20 | **1 of 20 done — this phase; remainder is future work** |
| 4. Test rules against procedure text | Manually re-read the source `02_procedures/*.md` file against the converted rule/obligation JSON for each conversion, confirming no fact was added, dropped, or silently upgraded in confidence | **Process defined, not yet run at scale** |
| 5. Connect rules to backend | Build the actual evaluation engine (condition-tree evaluator, date-engine implementation, evidence tracker) | **Not started — explicitly out of scope this phase** |
| 6. Connect UI | Wire a UI to the API/service layer's output contract (§8) | **Not started — explicitly out of scope; no UI exists in this workspace to modify (checked: no application code found anywhere under `MyCA_database/`)** |
| 7. Expand coverage progressively | Convert the remaining ~200 procedures, prioritized by reuse/value, each going through stages 3–4 individually | **Not started** |

**Why not "convert everything now":** every one of the 217 procedures carries its own confidence tier, its own open questions, and in several cases an unresolved conflict. Bulk-converting would either (a) silently flatten those caveats into confident-looking JSON, which is exactly the "AI → GUESS → USER ACTION" failure `CLAUDE.md` §18 exists to prevent, or (b) require re-reading all 217 files in one pass, which is not meaningfully different from re-doing the research phase. One procedure at a time, each with an explicit stage-4 re-check against its own source file, is slower but keeps the same accuracy discipline the research phase itself used.

### 10.1 First 10–20 procedures to convert, and why

Selected on two criteria: (a) **reuse** — how many other procedures/rules structurally depend on this one being converted first (e.g., "GST Registration held" is an input almost every GST rule needs), and (b) **business value** — universal, high-frequency, or high-penalty procedures a real SME encounters immediately.

| # | Procedure | Why first |
|---|---|---|
| 1 | `PROC-GST-004` GSTR-3B | **Converted this phase** (worked example, §9 of the JSON, `04_rules/gst/PROC-GST-004.json`) — highest-frequency recurring obligation in the dataset, exercises every schema element (recurring deadline, penalty+interest, sequential dependency, exceptions, conflict reference). |
| 2 | `PROC-GST-001` GST New Registration | Every GST rule (including #1 above) depends on this having fired first — the `dependencies` field (§2) is meaningless without it converted. |
| 3 | `PROC-GST-005` GSTR-1 | Second-highest-frequency GST obligation; also the auto-population source GSTR-3B's rule already references. |
| 4 | `PROC-GST-003` GST Registration Cancellation/Revocation | Completes the GST registration lifecycle (open/file/close) as a reusable state-machine pattern for every other domain's registration lifecycle. |
| 5 | `PROC-PAN-001` PAN/TAN/Aadhaar | The single most universal prerequisite in the entire dataset — almost every other rule's `dependencies` list should eventually point here. |
| 6 | `PROC-MCA-018` Company Incorporation (SPICe+) | Highest-value entity-formation procedure; also the one most other MCA procedures' `dependencies` chain back to. |
| 7 | `PROC-MCA-001` AOC-4 Filing | Universal annual company obligation; exercises the FY-end-relative deadline type not present in the GSTR-3B example. |
| 8 | `PROC-MCA-002` MGT-7/MGT-7A | Pairs with #7 — same annual cycle, same entity population, good test of the obligation model's "two obligations, one trigger event" pattern. |
| 9 | `PROC-MCA-004` DIR-3 KYC | Universal per-director annual obligation — tests a PEOPLE-domain (director-level, not entity-level) trigger, a shape not exercised by #1–8. |
| 10 | `PROC-LLP-001` LLP Form 8 | LLP-domain equivalent of #7/#8; also the one whose gap (audit mechanics) this project's own final gap-closure pass just split into `PROC-AUDIT-002` — good test of the `dependencies` field linking two sibling procedures. |
| 11 | `PROC-AUDIT-002` LLP Audit | Converted alongside #10 for the same reason. |
| 12 | `PROC-ITAX-008` Tax Audit (Form 3CD) | Highest-penalty, highest-professional-escalation income-tax procedure; a strong test of the `professional_review_required` flag co-existing with an otherwise-automatable applicability rule (the threshold check is automatable; the audit itself is not). |
| 13 | `PROC-EPFO-001` EPF Registration & Contribution | Highest-value PEOPLE-domain (headcount-triggered) procedure; establishes the pattern the whole Labour/Payroll category reuses. |
| 14 | `PROC-ESIC-001` ESIC Registration & Contribution | Pairs with #13; deliberately included specifically to encode the non-uniform 10-vs-20 threshold as a real test of the condition tree's `in`/`equals` operators over a state-dependent field, not a simplified single number. |
| 15 | `PROC-PT-001` Professional Tax Registration | Tests the `jurisdiction` field's `state_group`/state-variance shape directly — the highest-cardinality state-variant rule in the dataset. |
| 16 | `PROC-SE-001` Shops & Establishments | Near-universal (any physical premises) — pairs with #15 as a second state-variance test case. |
| 17 | `PROC-UDYAM-001` Udyam Registration | High business-value (unlocks MSME benefits), and a good test of a purely-elective (non-mandatory) rule outcome, a shape none of #1–16 exercise. |
| 18 | `PROC-CLOSURE-001` Proprietorship Closure | First business-closure-category conversion — tests the obligation model's `ONE_TIME`/terminal-state shape as distinct from recurring obligations. |
| 19 | `PROC-MCA-028` Penalty Adjudication (s.454) | Tests the conflict/notice-response pattern (60-day appeal, 90-day payment) as a cross-cutting obligation referenced *by* other MCA obligations' penalty objects, not just a standalone rule. |
| 20 | `PROC-FSSAI-001` + `PROC-FSSAI-002` (Registration/Licence + Renewal) | Tests the `RENEWAL_WINDOW`/`GRACE_PERIOD` date-engine interface end-to-end, including the current-vs-historical (2011 Regulation vs. 2021 Order) distinction as a real `effective_from`/`effective_to` versioning case. |

---

## 11. Implementation Location

No application code exists anywhere in this workspace — confirmed by inspection (`MyCA_database/` contains only `business-comply/{data,docs,research}` and this `CLAUDE.md`; no `package.json`, no frontend/backend directories, no UI framework of any kind). The task's own layered diagram is therefore a **greenfield recommendation**, not a retrofit, and is adopted as-is:

```
UI                                  ← does not exist yet; when built, must treat the engine
                                       purely as an API client (task 8's JSON contract, §8)
  ↓
API / service layer                 ← thin: receives a business profile + as_of_date,
                                       calls the engine, returns the contract in §8 verbatim
  ↓
Compliance / Knowledge Engine        ← the condition-tree evaluator, date-engine implementation,
                                       confidence-partitioning logic (§6.1) — a pure function of
                                       (rule set, business profile, as_of_date) → engine output
  ↓
Structured rule dataset              ← research/04_rules/**/*.json (this phase's schemas, §§2-3)
  ↓
Research/source layer                ← research/02_procedures/ (unchanged, authoritative)
```

**Recommended repository layout** for when implementation begins (not created this phase, beyond the `data/schemas/` and `research/04_rules/` directories this document already populates):

```
business-comply/
  research/                 ← existing, unchanged — the authoritative legal-research layer
    04_rules/                ← THIS PHASE: machine-readable rule+obligation JSON, one file
                                per procedure_id, mirroring 02_procedures/'s own <domain>/
                                subfolder structure (see 04_rules/README.md)
  data/
    schemas/                 ← THIS PHASE: the JSON Schemas §§1-8 define
    seed/                     ← future: any static reference data a rule needs that isn't
                                itself a legal fact (e.g. a state list, a QCO product list —
                                the CPCB/BIS reference-list gaps APPLICABILITY_ENGINE.md
                                already flagged as blocking full automation of PCB/BIS rules)
  services/                  ← future, does not exist yet
    knowledge-engine/         ← the pure evaluation function (§11 diagram, layer 3)
    api/                      ← the thin service layer (§11 diagram, layer 2)
  apps/                      ← future, does not exist yet
    web/                      ← the UI (§11 diagram, layer 1) — reads only the API's JSON
                                contract; MUST NOT import anything from research/ or data/
                                schemas/ directly, per the task's explicit constraint that
                                "the frontend must never contain the authoritative legal rules"
```

**Recommended database structure** (for when stage 5, §10, actually begins — a relational shape mirroring the JSON schemas 1:1, so the JSON files in `04_rules/` can be the migration seed rather than a parallel authoring surface):

```
business_profiles        (customer_id PK, entity_type, incorporation_date, ...)  — one row
                          per canonical-input-model instance (§1); most fields nullable,
                          reflecting the questionnaire's progressive-collection design
business_registrations   (customer_id FK, registration_type, held, number, status, expiry)
                          — the REGISTRATIONS domain's repeating structure, normalized
rules                     (rule_id PK, procedure_id FK, rule_version, jurisdiction JSONB,
                          effective_from, effective_to, priority, conditions JSONB,
                          confidence, professional_review_required, ...)
obligations               (obligation_id PK, procedure_id FK, title, frequency, trigger JSONB,
                          deadline JSONB, ...)
obligation_instances      (id PK, customer_id FK, obligation_id FK, due_date, status,
                          filed_at, ...)  — the per-business, per-period runtime state;
                          this is the ONLY table the recurring-obligation cadence actually
                          materializes into rows, so history/audit is queryable
evidence_records          (id PK, customer_id FK, evidence_type_id, obligation_instance_id FK,
                          source_type, file_ref, verified_at, ...)
conflicts                 (conflict_id PK, status, question, source_a, source_b, ...) —
                          mirrors 05_conflicts_and_review/conflicts/ 1:1, so a rule's
                          conflict_ref resolves via a normal FK, not a file path at runtime
```

`rules` and `obligations` are **reference/master data**, versioned and admin-managed (they change when law changes, not per customer). `obligation_instances` and `evidence_records` are **per-customer runtime data**. This split is what lets a law change (a rule's `effective_to` being set, a new `rule_version` row added) apply going forward without silently rewriting a business's historical filing record — the same current-vs-historical discipline the research phase applied to legal text now applies to the data model.

---

## 12. What this phase deliberately did not do

- Did not convert all 217 procedures — one (`PROC-GST-004`) converted end-to-end as proof the schema holds against real, messy, caveat-laden research content.
- Did not implement the date engine, the condition-tree evaluator, or any backend/UI code.
- Did not resolve any open conflict, upgrade any confidence tier, or silently fill any `REQUIRES VERIFICATION` gap encountered while drafting the worked example.
- Did not modify anything under `research/01_raw_sources/`, `research/02_extracted_knowledge/`, or `research/02_procedures/` — the authoritative layer is read-only from this phase's perspective.
