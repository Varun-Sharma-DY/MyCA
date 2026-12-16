# Procedure Schema

Purpose: The strict, standardized field set that every individual compliance procedure must eventually be documented against, "where applicable." This is a **data dictionary** — it defines what each field means and where it comes from. The copyable skeleton for actually writing a procedure is [`PROCEDURE_RESEARCH_TEMPLATE.md`](PROCEDURE_RESEARCH_TEMPLATE.md); this file is the specification that template implements.

## Relationship to the existing pipeline

`CLAUDE.md` §10 already defines a simpler structure for `research/02_extracted_knowledge/<domain>/<procedure>.md`:

```
# Procedure
## Legal Basis
## Applicability
## Trigger
## Frequency
## Deadline
## Prerequisites
## Required Information
## Required Documents
## Calculations
## Step-by-Step Procedure
## Exceptions
## Corrections
## Consequences
## Reconciliation
## Professional Escalation
## Sources
## Verification Status
## Open Questions
```

That structure remains correct for the **first extraction pass** — it's deliberately light, matching how much a researcher can respomsibly assert straight after reading primary/official sources for the first time. The schema below is **richer** because it targets the *later* pipeline stage: a procedure that has moved to `research/03_verified_procedures/` and is ready to inform the eventual procedure database (per this task's stated goal — "one procedure → authoritative research → structured knowledge → source verification → saved Markdown file → procedure database"). A procedure document is expected to **grow** from the CLAUDE.md §10 shape into this fuller shape as it matures through the pipeline, not to start here. Nothing in this schema overrides or replaces CLAUDE.md §10 — it extends it for the later stage.

## How to read the table below

- **Field** — the exact field name from the task brief.
- **Template section** — which heading in `PROCEDURE_RESEARCH_TEMPLATE.md` holds this field (the template groups related fields under one heading rather than giving each of the 42 fields its own heading, to keep the document usable).
- **Definition** — what the field captures.
- **Format** — expected shape of the answer (free text, list, table, date, enum, etc.).
- **Mandatory or "where applicable"** — per the task brief, most fields apply to most procedures, but a few are conditional by nature (e.g., "State-specific considerations" is only populated for procedures with state variance).
- **Cross-reference** — which existing `00_master`/`01_applicability` file already holds the general (non-procedure-specific) version of this fact, so a researcher isn't starting from zero.

**Note on structure:** the task's example template lists 20 headings. To give every one of the 42 required fields an unambiguous home without cramming unrelated fields together, one heading was added beyond that example: **Amendments / Corrections** (for the "Amendments/corrections" field, which doesn't fit naturally under Exceptions or Penalties). This is flagged here rather than silently done — everything else follows the example structure exactly.

---

## 1. Procedure Metadata

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Procedure ID | Unique identifier, format `PROC-<DOMAIN>-###` (domain codes reused from `01_applicability/APPLICABILITY_RULES.md` where one exists, e.g. `PROC-GST-003`) | Short code | Mandatory | `01_applicability/PROCEDURE...` — none yet; assigned fresh per `PROCEDURE_RESEARCH_STATUS.md` |
| Procedure name | Plain-language name of the specific procedure (e.g., "GSTR-3B Monthly Return Filing") | Short text | Mandatory | — |
| Compliance category | Which category from `PROCEDURE_CATEGORIES.md` this belongs to | Enum (from `PROCEDURE_CATEGORIES.md`) | Mandatory | `PROCEDURE_CATEGORIES.md` |
| Authority | The government body/department that administers this procedure | Short text | Mandatory | `REGISTRATION_UNIVERSE.md` (per-registration "Authority" field already gives the general version for 24 registrations) |

## 2. Applicability

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Applicable entity types | Which of the 12 entity types in `ENTITY_TYPES.md` this can apply to | List (subset of the 12) | Mandatory | `ENTITY_TYPES.md`; `01_applicability/APPLICABILITY_RULES.md` (per-rule "entity type" conditions) |
| Applicability conditions | The general circumstances under which this procedure becomes relevant | Free text / condition list | Mandatory | `01_applicability/APPLICABILITY_RULES.md` (the matching RULE-ID's `IF` clause) |
| Trigger conditions | The specific event/threshold that activates the obligation (may be identical to applicability conditions for a one-off procedure, or narrower for a recurring one — e.g., GST registration is *triggered* by crossing a threshold, but GSTR-3B is *triggered* by holding an active GST registration) | Free text | Mandatory | Same rule reference as above |
| Relevant financial thresholds | Any turnover, capital, contribution, or value threshold governing applicability | Number/currency with citation | Where applicable | `REGISTRATION_UNIVERSE.md` / `ENTITY_TYPES.md` (already holds several, e.g. LLP's ₹40L/₹25L audit threshold) |
| State-specific considerations | Whether/how the procedure varies by state | Free text, or "None identified" | Where applicable | `01_applicability/REGISTRATION_TRIGGERS.md` (state-dependency column) |
| Industry-specific considerations | Whether/how the procedure varies by industry/sector | Free text, or "None identified" | Where applicable | `01_applicability/REGISTRATION_TRIGGERS.md` (industry-dependency column) |
| Special cases | Unusual applicability scenarios not covered by the general rule | Free text | Where applicable | — |

## 3. Legal Basis

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Legal basis | The exact Act, Section, Rule, or Notification creating the obligation | Citation (Act name, section, year) | Mandatory | `ENTITY_TYPES.md` / `REGISTRATION_UNIVERSE.md` "Governing Act/Rules" fields give the general version |
| Source documents | The specific primary documents (bare Act text, notification PDF, circular) consulted | List of citations | Mandatory | `SOURCE_HIERARCHY.md` tiering applies |

## 4. Who Must Perform It

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| (Derived, not a separate top-level field in the task's list — restates Applicable entity types from a "who signs/files" perspective, and names the responsible role within the business, e.g. "Designated Partner" for LLP filings, "Director" for company filings) | Free text | Mandatory | `ENTITY_TYPES.md` "Key responsible persons" per entity |

## 5–6. Frequency and Deadline

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Frequency | How often the procedure recurs (one-time, monthly, quarterly, annual, event-based) | Enum | Mandatory | — |
| Due date / deadline | The specific date or date-formula for compliance | Date or date-formula | Mandatory | — |

## 7. Prerequisites

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Prerequisites | What must already be true/in place before this procedure can be performed | List | Mandatory | — |
| Required registrations | Which of the 24 `REGISTRATION_UNIVERSE.md` registrations (or others) must already be held | List (subset of 24 + PAN/TAN) | Mandatory | `REGISTRATION_UNIVERSE.md` |

## 8. Required Information

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Required business information | Non-financial facts about the business needed to complete the procedure | List | Mandatory | `BUSINESS_PROFILE_QUESTIONNAIRE.md` (map to specific BP-IDs where possible) |
| Required financial information | Financial figures needed (turnover, tax liability, contribution amounts, etc.) | List | Mandatory | `BUSINESS_PROFILE_QUESTIONNAIRE.md` Phase 4/12 |
| Required fields/information | The literal fields the form/portal asks for | List (as granular as the source material supports) | Where applicable | — (this is the most procedure-specific field; rarely derivable from `00_master`) |

## 9. Required Documents

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Required documents | Supporting documents to be uploaded/produced | List | Mandatory | `BUSINESS_PROFILE_QUESTIONNAIRE.md` Phase 14 (document-derivable information) |
| Required forms | The specific government form number(s) | List of form IDs | Mandatory | `01_applicability/APPLICABILITY_ENGINE.md`'s "Applicable Procedures" table holds the names already established |

## 10. Step-by-Step Procedure

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Step-by-step procedure | The literal sequence of actions to complete the procedure | Numbered steps | Mandatory (this is the core content of a completed procedure — **explicitly out of scope for this framework-building task**) | — |

## 11. Official Portal

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Portal/platform | Name of the system used (e.g., GST Common Portal, MCA21, FoSCoS) | Short text | Mandatory | `REGISTRATION_UNIVERSE.md` "Official portal" fields |
| Official portal URL | The exact URL | URL | Mandatory | `REGISTRATION_UNIVERSE.md` |

## 12. Payment

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Payment requirements | Fees, taxes, or other payments due as part of the procedure, and how to pay them | Free text / amount | Where applicable | `REGISTRATION_UNIVERSE.md` has fee figures for a few registrations already (e.g., FSSAI's ₹100/₹5,000/₹7,500 annual fees) |

## 13. Verification

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Verification/reconciliation requirements | How to confirm the filing was accepted correctly, and against what it should be reconciled (e.g., books of account, other returns) | Free text | Where applicable | — |

## 14. Records / Acknowledgement

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Supporting records | What must be retained, and for how long | Free text | Mandatory | — |
| Acknowledgement requirements | What proof of submission/compliance is generated and how it should be stored | Free text | Mandatory | — |
| Post-filing actions | What must happen after submission (e.g., informing a bank, updating another filing) | List | Where applicable | — |

## 15. Exceptions

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Exceptions | Circumstances where the general rule doesn't apply | Free text | Where applicable | `REGISTRATION_UNIVERSE.md` "Exemptions" fields for several registrations |

## 16. Amendments / Corrections *(added heading — see note above)*

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Amendments/corrections | How to correct an error after submission | Free text | Where applicable | — |

## 17. Penalties / Consequences

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Late filing | What happens if the deadline is missed, and any cure period | Free text | Mandatory | — |
| Penalties/consequences | Monetary penalties, interest, disqualification, or other consequences of non-compliance | Free text / amount | Mandatory | A few figures already exist (e.g., ₹100/day AOC-4/MGT-7 late fee, director disqualification after 3 years' non-filing — both in `ENTITY_TYPES.md` §5) |

## 18. Common Errors

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Common mistakes | Frequently-made errors when performing this procedure | List | Where applicable — this field is expected to be populated **last**, after enough real-world/professional-source pattern exists; it is not blocking for a procedure to reach VERIFIED status | — |

## 19. Professional Escalation

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Professional intervention requirements | When a CA/CS/lawyer must be involved, per `CLAUDE.md` §13 | Free text | Mandatory | `CLAUDE.md` §13 (the general list of escalation triggers) |

## 20. Sources

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Official sources | Primary/T1–T2 sources consulted, with URLs | List of citations | Mandatory | `SOURCE_HIERARCHY.md` |
| Secondary sources | T3–T5 sources consulted, with URLs | List of citations | Where applicable | `SOURCE_HIERARCHY.md` |

## 21. Verification Status

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Confidence level | One of `CLAUDE.md` §8's categories (VERIFIED / SUPPORTED / PARTIALLY VERIFIED / UNRESOLVED / CONFLICTING / OUTDATED / PROFESSIONAL REVIEW REQUIRED) | Enum | Mandatory | `CLAUDE.md` §8 |
| Open questions | Anything not yet resolved about this procedure | List | Mandatory (state "None" explicitly if truly none — never omit the field) | `MASTER_QUESTION_BANK.md` (currently an empty stub — this is where its content should eventually come from) |

## 22. Last Verified

| Field | Definition | Format | Mandatory? | Cross-reference |
|---|---|---|---|---|
| Last verified date | When this document was last checked against its sources | Date | Mandatory | — |
| Source publication/update date | When the underlying source material was itself published/last updated | Date | Where applicable (not always disclosed by the source) | — |

---

## Field count reconciliation

42 fields from the task brief, mapped into 22 template sections (21 from the task's example + 1 added — "Amendments / Corrections" — flagged above). No field was dropped; no field was silently merged into another without being listed in this table.
