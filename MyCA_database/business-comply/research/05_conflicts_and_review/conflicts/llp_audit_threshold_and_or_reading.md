# Conflict: LLP audit exemption — does it need BOTH limits met, or EITHER?

**Status: UNRESOLVED**

**Logged:** 2026-09-22, during Batch 1 rule extraction (`research/04_rules/llp/PROC-AUDIT-002.json`). Detected by extraction, not by new research — both positions already exist in the research layer.

**Procedures affected:** `PROC-AUDIT-002` (LLP Audit), `PROC-LLP-001` (LLP Form 8 — audit/certified-accounts attachment).

## The question

Under LLP Rules 2009 Rule 24(8), is an LLP exempt from audit when **both** turnover ≤ ₹40 lakh **and** contribution ≤ ₹25 lakh, or when **either** one of them is within its limit?

The two readings agree when both figures are within limits (exempt) and when both exceed them (audit required). They **disagree when exactly one figure exceeds its limit** — e.g. turnover ₹60 lakh with contribution ₹10 lakh.

## Source A — literal proviso text (primary text, bare-Rules mirror)

LLP Rules 2009, Rule 24(8), as opened from IndianKanoon (`01_raw_sources/llp/llp_audit/SOURCES.md` row 2), quoted verbatim in `02_extracted_knowledge/llp/llp_audit.md` §"Audit requirement and exemption":

> "Provided that a limited liability partnership whose turnover does not exceed, in any financial year, forty lakh rupees, **or** whose contribution does not exceed twenty-five lakh rupees shall not be required to get its accounts audited"

Read literally: exempt if turnover ≤ ₹40 lakh **OR** contribution ≤ ₹25 lakh → audit required only when **both** limits are exceeded.

## Source B — secondary sources, and the research layer's own rule candidates

- `02_extracted_knowledge/llp/llp_form_8_statement_of_account_solvency.md` (Tier 4, source #2): "Audit of accounts required where **turnover > ₹40 lakh OR partner contribution > ₹25 lakh** … LLPs at or below both = 'small LLP'".
- `02_extracted_knowledge/llp/llp_audit.md` §RULE-EXTRACTION CANDIDATES and `01_raw_sources/llp/llp_audit/SOURCES.md` row 2 summary: "audit mandatory unless turnover ≤₹40 lakh **AND** contribution ≤₹25 lakh".

Read: audit required when **either** limit is exceeded → exempt only when **both** are within limits.

## Nature of the conflict

A genuine logical divergence, not a figure mismatch — the ₹40 lakh / ₹25 lakh figures agree across all sources. It also exposes an **internal inconsistency in `llp_audit.md`**: its quoted primary text (Source A) and its own rule candidate (Source B) do not say the same thing. That inconsistency was introduced when the procedure was drafted (2026-09-22 gap-closure pass) and was not caught then; it is recorded here rather than silently corrected.

Numeric provenance checks cannot catch this class of error — every number matches; only the connective differs.

## Dates / which is newer

The bare-Rules mirror is undated and **its currency against the LLP (Amendment) Rules 2022 was not checked** (`llp_audit/SOURCES.md` Known limitations). The secondary sources describe the post-2022 position. So either (a) the literal proviso is current and practitioners read it differently, or (b) the mirror predates an amendment that changed the connective. Neither is established.

## Official clarification

Not located. Required: the current official text of Rule 24(8) (MCA / India Code, as amended by the LLP (Amendment) Rules 2022) or an MCA FAQ.

## How the rule dataset handles it

`PROC-AUDIT-002.json` encodes the two agreeing cases deterministically (both within limits → no mandatory audit; both exceeded → audit required) and routes the **mixed case** to `requires_review` with both interpretations attached. It does not pick one.

## Professional verification

**Yes** — CA/CS confirmation from the current official Rule text before the mixed case is automated.
