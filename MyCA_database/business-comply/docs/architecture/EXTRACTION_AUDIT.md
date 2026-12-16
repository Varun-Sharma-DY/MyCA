# Extraction Audit — Rule-Extraction Readiness of the Research Corpus

Date: 2026-09-22. Scope: an evidence-based audit of all 216 procedure files, 216 extracted-knowledge files, and 216 SOURCES.md files, run to determine whether the corpus can be mechanically converted into a deterministic rule dataset, and in what order. **No procedures were extracted in this pass. No legal facts were researched, resolved, or changed.**

Companion documents: `KNOWLEDGE_ENGINE_ARCHITECTURE.md` (the schemas this audit validates and corrects), `../../data/schemas/*.json` (the schemas themselves), `../../research/04_rules/README.md` (conversion checklist and status tracker).

---

## Headline finding

The corpus is **structurally sound at the file level and inconsistent at the section level**. Every procedure has all three layers present and correctly paired. But the section headings inside those files vary enough that a single naive parser will fail on roughly two-thirds of the corpus. The extraction pipeline therefore needs **two field-mappings, not one** — this is the single most consequential finding for sequencing, and it is the reason the recommended first batch is not simply "the first 20 procedures."

One premise in the task brief needs correcting before planning against it:

> "The extracted-knowledge files already contain rule-extraction candidates, inputs, conditions, outputs, deadlines, thresholds, applicability rules, exceptions…"

This is true of **34%** of them, not all. Measured presence of an explicit `RULE-EXTRACTION CANDIDATES` block: 75/216 extracted-knowledge files; 83/216 procedure files; **158 unique procedures when both layers are unioned (73%)**. Explicit `INPUTS:`/`CONDITIONS:`/`OUTPUTS:` lines appear in ~30% of extracted-knowledge files. The remainder hold the same facts in prose and need a normalization pass. Planning on the assumption of uniform structure would have produced a pipeline that silently skipped or mis-parsed ~60 procedures.

---

## 1. Where the files live, and whether they pair up

```
research/01_raw_sources/<domain>/<procedure>/SOURCES.md    216 files
research/02_extracted_knowledge/<domain>/<procedure>.md     216 files
research/02_procedures/<domain>/<Procedure-Name>.md         216 files
research/03_verified_procedures/                              0 files  ← never populated
research/04_rules/                              1 file (worked example)
```

**215/216 pair cleanly** across all three layers. Two structural defects found, both trivial:

| Defect | Detail | Fix |
|---|---|---|
| Naming mismatch | `02_extracted_knowledge/gst/gst_refunds.md` vs `01_raw_sources/gst/refunds/SOURCES.md` | Rename one side; or let the pipeline's manifest carry an explicit override for this pair |
| Orphan directory | `02_extracted_knowledge/mca_companies/` is empty (0 files) | Delete |

Note the domain folder layout differs between layers: `02_procedures/income_tax/` holds 65 files because it contains both income-tax and TDS/TCS procedures, whereas `02_extracted_knowledge/` splits them into `income_tax/` (42) and `tds_tcs/` (23). The pipeline must key on **`PROC-ID`, not folder path** — `**Procedure ID:**` is present in 215/216 procedure files.

---

## 2. Actual section-level consistency (measured, not assumed)

### 2.1 Extracted-knowledge layer (216 files)

| Section | Present | % |
|---|---|---|
| Open questions | 216 | **100%** |
| Legal Basis | 184 | 85% |
| Professional-review signal (any form) | 210 | 97% |
| REQUIRES VERIFICATION marker (anywhere) | 167 | 77% |
| Verification Status | 165 | 76% |
| Sources | 165 | 76% |
| Penalty/Consequence | 142 | 65% |
| Applicability | 88 | 40% |
| Deadline / Due date | 78 | 36% |
| **RULE-EXTRACTION CANDIDATES** | **75** | **34%** |
| Trigger | 70 | 32% |
| Frequency | 67 | 31% |
| Business-profile gaps table | 65 | 30% |
| Explicit `CONDITIONS:` / `OUTPUTS:` lines | 65 | 30% |
| Required Documents | 58 | 27% |
| Exceptions | 52 | 24% |
| Conflict file reference | 37 | 17% |

`Open questions` being the only universal section is not an accident — it is the one section `CLAUDE.md` §10 made unconditional, and every batch honoured it. That is genuinely useful: **uncertainty is the best-preserved attribute in the entire corpus**, which is exactly the right property for a legal-compliance product.

### 2.2 Procedure layer (216 files) — two dialects

| Section | Present | % |
|---|---|---|
| Procedure Metadata | 216 | **100%** |
| Applicability | 216 | **100%** |
| Verification Status | 216 | **100%** |
| Last Verified | 216 | **100%** |
| `**Procedure ID:**` line | 215 | 99% |
| Data Source Mapping | 165 | 76% |
| MyCA Applicability Connection | 164 | 76% |
| RULE-EXTRACTION CANDIDATES | 83 | 38% |
| Penalties/Consequences | 81 | 37% |
| Official Portal / Legal Basis | 74 | 34% |
| Frequency / Deadline / Prerequisites / Required Documents | ~70 | 32% |
| Exceptions | 55 | 25% |

The bimodal split (100% for four sections, ~32% for the rest) resolves into **two distinct file dialects**:

**Dialect A — `PROCEDURE_RESEARCH_TEMPLATE.md` format (69 files, 32%)**
`## Applicability` · `## Legal Basis` · `## Frequency` · `## Deadline` · `## Prerequisites` · `## Required Documents` · `## Official Portal` · `## Exceptions` · `## Penalties / Consequences` · `## Professional Escalation`

**Dialect B — user-facing / `CLAUDE.md` §14 format (138 files, 64%)**
`## WHAT / WHY` · `## WHEN (Trigger)` · `## WHAT INFORMATION IS REQUIRED` · `## WHAT DOCUMENTS ARE REQUIRED` · `## HOW — Step-by-Step` · `## WHERE` · `## WHAT HAPPENS AFTER` · `## WHAT IF SOMETHING GOES WRONG` · `## WHEN PROFESSIONAL JUDGMENT IS REQUIRED` · `## Data Source Mapping` · `## MyCA Applicability Connection`

Plus 9 unclassified (mostly the very earliest and very latest files).

Dialect B has **no `Deadline` or `Frequency` heading at all** — that information sits inside `WHEN (Trigger)` prose. Any extractor keyed on `## Deadline` silently returns nothing for 64% of the corpus. This is the specific failure mode the audit was run to catch.

### 2.3 The most valuable sections are not the expected ones

`Data Source Mapping` (165 files, 76%) and `MyCA Applicability Connection` (164 files, 76%) are **more consistently present than any rule-oriented section**, and they already contain exactly what the engine needs:

- Data Source Mapping classifies every required input as `AUTOMATABLE` / `MANUAL` / `REQUIRES PROFESSIONAL INPUT` — 176 procedures carry an `AUTOMATABLE` tag, 97 carry a professional-input tag. This is a pre-built automatability boundary, written by the researcher who read the source, and it maps 1:1 onto `evidence_schema.json`'s `automatable` tri-state and `requires_professional_input` flag.
- MyCA Applicability Connection states the applicability level (entity-level / transaction-level / taxpayer-level) and lists the business-profile gaps.

**Recommendation: the extractor should read Data Source Mapping first, not the RULE-EXTRACTION block.** It has 2× the coverage and is better suited to populating the evidence and professional-review models.

### 2.4 Content density

| Signal | Procedures |
|---|---|
| Statutory section citation | ~90% |
| ₹ amount / lakh / crore threshold | ~67% |
| Explicit date or period expression | ~48% |
| Government form number | ~46% |

---

## 3. Confidence and conflict state

**Confidence markers across procedure files:** 161 `SUPPORTED` · 126 `NOT SOURCE VERIFIED` · 77 `PARTIALLY VERIFIED`. (Counts overlap — a file commonly carries "SUPPORTED — NOT SOURCE VERIFIED".)

**No procedure in the corpus qualifies for `VERIFIED_PRIMARY`**, and `research/03_verified_procedures/` is empty. The verification stage defined in `CLAUDE.md` §11 never ran. This is a correct and honest state, not a defect — but it means:

> Every rule emitted by the pipeline will be `SUPPORTED_PRIMARY` or lower. The engine must be built to operate usefully at that confidence level from day one, and the UI must be able to display a caveat on essentially every output. A design that only looks right when rules are `VERIFIED_PRIMARY` will never ship.

**Conflicts: 29 files, 28 UNRESOLVED, 1 RESOLVED.** Blast radius is small — only ~9 procedures reference an unresolved conflict directly. Conflict-file `Status:` line formatting varies (`**Status: UNRESOLVED**`, `- Status: UNRESOLVED — REQUIRES VERIFICATION…`, etc.), so the pipeline's conflict loader needs a tolerant parser rather than an exact-match one.

---

## 4. Schemas (deliverables A–E)

Four of the five requested schemas were produced in the preceding architecture phase and are **validated by this audit** (all 9 JSON files parse cleanly):

| Deliverable | File | Audit outcome |
|---|---|---|
| **A. Rule schema** | `../../data/schemas/rule_schema.json` | Holds. Condition tree (`condition_tree_schema.json`) covers every condition shape observed. |
| **C. Input/Fact schema** | `../../data/schemas/business_profile_schema.json` | **One bug found and fixed:** `registrations[].filing_frequency` was referenced by the GSTR-3B worked example but never defined. Added, along with an enumerated `category` examples list. |
| **D. Output/Obligation schema** | `../../data/schemas/obligation_schema.json` + `engine_output_schema.json` | Holds. |
| **E. Source/provenance** | `source_reference` block in rule/obligation schemas + `confidence_and_conflict_schema.json` | Holds, with one addition needed: provenance must record **which dialect** a fact was extracted from, so a later re-extraction can be diffed. Added to the Procedure schema below. |
| **B. Procedure schema** | `../../data/schemas/procedure_schema.json` | **Genuinely missing — created this pass.** It is the join record between prose and rules, and carries `dialect`, `extraction_status`, `confidence`, `open_questions`, `conflict_refs`, `requires_human_review`, `mvp_scope`. |

---

## 5. F — Classification of the corpus

Applied per procedure, keyed on PROC-ID, using: presence of a RULE-EXTRACTION block, presence of applicability/trigger, presence of a deadline/frequency signal, and presence of a threshold or form number.

| Bucket | Count | % | Meaning |
|---|---|---|---|
| **T1 — directly machine-extractable** | **82** | 37% | Has an explicit rule block *and* applicability *and* a cadence/deadline signal. Extractable with the Dialect-A mapping and spot-check review. |
| **T2 — requires normalization** | **97** | 44% | Facts are present but in Dialect-B prose (`WHEN (Trigger)`, `WHAT IF SOMETHING GOES WRONG`). Needs a prose→field normalization pass before rule emission. |
| **T3 — materially incomplete** | **37** | 17% | Core applicability or cadence genuinely absent, unverified, or state-variable. Must NOT be forced into a deterministic rule. |

### Per-domain distribution

| Domain | T1 | T2 | T3 | Note |
|---|---|---|---|---|
| mca | 22 | 6 | 3 | **Best-prepared domain.** Written late, in Dialect A, with rule blocks. |
| other (entity formation, closure, trademark, FCRA…) | 18 | 0 | 0 | Fully T1. |
| income_tax | 9 | 46 | 10 | Largest domain; overwhelmingly needs normalization. |
| gst | 3 | 30 | 17 | **Highest business value, worst readiness.** Written earliest, in Dialect B. |
| industry_specific | 7 | 0 | 0 | |
| import_export / llp | 5 / 5 | 0 | 0 | |
| rbi_fema | 4 | 0 | 0 | |
| labour | 2 | 10 | 6 | State-variance drives the T3s. |
| payroll | 2 | 5 | 1 | |
| accounting / professional_tax | 2 / 2 | 0 | 0 | |
| state_compliance | 1 | 0 | 0 | |

**The critical sequencing insight:** T1 readiness and business value are *inversely correlated*. MCA is ready but only applies to companies; GST applies to nearly every SME but is 90% T2/T3. **Extracting "all T1 first" would produce a technically tidy dataset that cannot answer the most common customer question.** The recommended sequence (§7) therefore leads with a normalization pass on the GST core, not with the T1 backlog.

---

## 6. G — Extraction pipeline

Six stages per batch. Batch size **12–18 procedures**, grouped by domain *and* dialect (never mixed, so one field-mapping applies per batch).

```
Stage 0  MANIFEST       Build/refresh procedure_schema.json records for the batch:
                        PROC-ID, dialect, source file paths, confidence, open_questions,
                        conflict_refs. Pure file-reading; no interpretation. Output:
                        data/manifest/procedures.json

Stage 1  MAP            Apply the dialect-specific field mapping:
                          Dialect A: ## Applicability → applicability
                                     ## Deadline / ## Frequency → obligation.deadline/frequency
                                     ## Exceptions → rule.exceptions
                                     ## Penalties → obligation.penalty/interest
                          Dialect B: ## WHEN (Trigger) → applicability + deadline + frequency
                                     ## WHAT IF SOMETHING GOES WRONG → penalty/interest
                                     ## WHEN PROFESSIONAL JUDGMENT IS REQUIRED → review flags
                                     ## Data Source Mapping → evidence[] + automatability
                        Output: a draft rule/obligation JSON per procedure.

Stage 2  NORMALIZE      T2 only. Convert prose figures into typed fields:
                        "₹40 lakh" → {amount: 4000000, currency: INR}
                        "20th of the following month" → FIXED_CALENDAR_DATE{day:20, offset:1}
                        "within 30 days of X" → DAYS_AFTER_EVENT{event:X, days:30}
                        Anything that will not normalize cleanly is NOT guessed — it is
                        emitted to _not_converted[] with the verbatim source sentence.

Stage 3  VALIDATE       Schema-validate against data/schemas/*.json. Assert invariants:
                        - every rule has a resolvable source_reference.procedure_file
                        - no rule carries confidence VERIFIED_PRIMARY
                        - every REQUIRES VERIFICATION item in the source appears either as
                          confidence REQUIRES_VERIFICATION or in _not_converted[]
                        - every Open Question in the source is carried to the manifest
                        Fail the batch on any violation rather than emitting a partial rule.

Stage 4  REVIEW         Human (or assisted) re-read of the source .md against the emitted
                        JSON, per the checklist in research/04_rules/README.md. Confirms no
                        fact was added, dropped, or upgraded in confidence. Sets
                        extraction_status: REVIEWED.

Stage 5  REGRESS        Re-run the whole emitted set against a fixture of ~6 synthetic
                        business profiles (proprietor/LLP/private-co × with/without
                        employees × GST-registered/not) and diff against the previous run.
                        Catches a new rule silently changing an existing profile's outcome.
```

**On LLM use:** Stages 1 and 2 are LLM-assisted (prose → structured fields is exactly what an LLM is good at). Stages 0, 3 and 5 are deterministic code. Stage 4 is human. **The LLM never decides what the law is** — it only restructures a sentence a researcher already wrote and sourced. Every emitted figure must appear verbatim in the source file; Stage 3 can enforce this mechanically with a substring check on numerics, which is worth building early.

**Throughput estimate:** ~15 procedures/batch. T1 batches are fast (mapping is near-mechanical); T2 batches roughly 2× slower. 216 procedures ≈ 14–16 batches. This is a multi-week job at full coverage — which is why the MVP set below is 34 procedures, not 216.

---

## 7. H — Minimum viable rule dataset

**Target: the compliance surface a typical Indian SME actually touches.** Not every nuance — the set that lets the engine answer "what applies to me, when is it due, what do I need" for the majority of customers.

**34 procedures across 6 clusters:**

| Cluster | Procedures | Why in MVP | Readiness |
|---|---|---|---|
| **Identity** (2) | PAN/TAN (`PROC-PAN-001`), Udyam (`PROC-UDYAM-001`) | Universal prerequisite; nearly every other rule depends on it | T1 |
| **GST core** (7) | Registration (`PROC-GST-001`), GSTR-1 (`PROC-GST-005`), GSTR-3B (`PROC-GST-004` ✅ done), GSTR-9 , GSTR-9C, CMP-08/composition, Registration cancellation (`PROC-GST-003`) | The highest-frequency recurring obligations in the product | **mostly T2 — needs normalization first** |
| **Income tax core** (6) | ITR by entity type (ITR-5/6/7 + individual), Advance tax, Tax audit applicability (`PROC-ITAX-008`), Books of account (`PROC-ITAX-010`) | Annual, universal, high-penalty | T2 |
| **TDS core** (4) | TAN compliance, quarterly TDS returns, TDS on contractors/professional fees (194C/194J), TDS on salary (192)/Form 16 | Triggered by employees or vendor payments — very common | T2 |
| **Entity/MCA** (9) | SPICe+ incorporation (`PROC-MCA-018`), AOC-4 (`PROC-MCA-001`), MGT-7/7A (`PROC-MCA-002`), DIR-3 KYC (`PROC-MCA-004`), ADT-1, INC-20A, LLP Form 8 (`PROC-LLP-001`), LLP Form 11, LLP audit (`PROC-AUDIT-002`) | Applies to every company/LLP customer; mostly fixed annual deadlines | **T1 — the ready-made backbone** |
| **Payroll/labour** (6) | EPFO registration + monthly ECR (`PROC-EPFO-001/002`), ESIC registration + monthly (`PROC-ESIC-001/002`), Professional Tax (`PROC-PT-001`), Shops & Establishments (`PROC-SE-001`) | Fires as soon as a customer has employees | T1/T2 mixed; PT and S&E carry state-variance review flags |

**Explicitly out of MVP:** transfer pricing, FEMA/ODI, FCRA, customs, industry licences (FSSAI/PCB/BIS/Drug), business closure, notices/adjudication, trusts/societies/cooperatives, foreign company offices. All remain in the corpus and get extracted in later batches — they are simply not what a first usable product needs.

**MVP acceptance test:** for a Maharashtra private limited company, GST-registered, 12 employees, ₹3 crore turnover, the engine returns the correct applicable set (GST monthly returns, TDS quarterly, EPFO/ESIC monthly, PT, AOC-4/MGT-7/DIR-3 KYC/ADT-1 annual, tax audit flag, ITR-6) with correct next-due dates and a caveat on every figure the research layer flagged unverified. If that one profile is right end-to-end, the architecture is proven.

---

## 8. I — What must stay a human-review flag

Five categories, **never** to be converted into an automatic deterministic rule. All five already exist as explicit markers in the corpus, so the pipeline can detect them rather than needing judgment:

| # | Category | Corpus signal | Examples | Count |
|---|---|---|---|---|
| 1 | **Professional judgment required** | `## WHEN PROFESSIONAL JUDGMENT IS REQUIRED`, `REQUIRES PROFESSIONAL INPUT` in Data Source Mapping | Transfer-pricing benchmarking; reverse-charge classification; ITC mismatch resolution; audit opinions; "true and fair view" | ~97 procedures carry the tag |
| 2 | **External reference list absent** | Procedure states the classifying list is not in the knowledge base | PCB Red/Orange/Green (257 CPCB sectors), BIS QCO (679+ products), Fire NOC occupancy class | 3 domains |
| 3 | **State-variant data absent** | `REQUIRES VERIFICATION` on a per-state figure | Professional Tax slabs, LWF rates, Shops & Establishments renewal, CLRA thresholds, Minimum Wages | ~15 procedures |
| 4 | **Unresolved conflict** | File reference into `05_conflicts_and_review/conflicts/` | GSTR-3B hard-locking date; GSTR-9 late-fee cap; s.32 successor numbering; GST special-category states | 28 conflicts / ~9 procedures |
| 5 | **Core figure unverified** | `REQUIRES VERIFICATION` on the threshold/penalty the rule itself turns on | GSTR-3B late-fee framework; QRMP eligibility threshold; FSSAI post-expiry scope | ~167 files carry the marker somewhere; only a subset affects a core rule |

**Enforcement is structural, not advisory.** Per `confidence_and_conflict_schema.json`, a `PROFESSIONAL_REVIEW` rule can only ever land in the engine output's `requires_review` bucket, and a `REQUIRES_VERIFICATION` rule can only enter `applicable_compliances` with a non-null `caveat`. Categories 1–3 map to `requires_human_review: true` on the Procedure record; categories 4–5 map to rule-level confidence.

Note the distinction that matters commercially: category 1 means *the engine should not answer*. Categories 3–5 mean *the engine should answer, but visibly hedged*. Collapsing these two into one "we're not sure" state would make the product either uselessly timid or dangerously confident.

---

## 9. Recommended extraction sequence

Ordered to reach a demonstrable MVP fastest, then backfill.

| Batch | Content | Bucket | Rationale |
|---|---|---|---|
| **1** | MCA/LLP backbone — AOC-4, MGT-7/7A, DIR-3 KYC, ADT-1, INC-20A, SPICe+, LLP Form 8/11, LLP audit (9) | T1 | Proves the pipeline on the best-prepared domain; fixed annual deadlines exercise the date engine's FY-relative path |
| **2** | Identity + entity formation — PAN/TAN, Udyam, proprietorship/partnership commencement (5) | T1 | Universal prerequisites that other rules' `dependencies` point at |
| **3** | **GST normalization spike** — Registration, GSTR-1, GSTR-3B(✅), GSTR-9/9C, CMP-08, cancellation (7) | T2 | The highest-value, lowest-readiness cluster. Doing it *third* (not last) de-risks the whole plan: if Dialect-B normalization is harder than estimated, we learn it on day 1–2, not week 3 |
| **4** | Payroll/labour — EPFO ×2, ESIC ×2, PT, S&E (6) | T1/T2 | Completes the "has employees" branch; introduces state-variance review flags |
| **5** | Income tax + TDS core — ITR ×4, advance tax, tax audit, books, TAN, TDS returns, 194C/194J, 192 (10) | T2 | Largest normalization load; deferred until the Dialect-B mapping is proven in batch 3 |
| **6** | MVP hardening — regression fixtures, the acceptance-test profile, caveat rendering | — | Ship gate |
| 7+ | Remaining ~180 procedures by domain, T1 before T2, T3 last and only as review-flagged records | mixed | Post-MVP |

Batches 1–5 are the MVP's 34 procedures (+ a few adjacent T1s that come free). Batch 3 is the schedule's main risk; it is deliberately placed early.

---

## 10. Changes made in this pass

- Created `../../data/schemas/procedure_schema.json` (deliverable B — was genuinely missing).
- Fixed `../../data/schemas/business_profile_schema.json`: added `registrations[].filing_frequency` and enumerated `registrations[].category` examples — a real bug, exposed by the audit, where the GSTR-3B worked example referenced an undefined field.
- Created this document.
- **No procedure, extracted-knowledge, or SOURCES file was modified. No rule was extracted. No conflict was resolved. No confidence level was upgraded.**

Two housekeeping fixes are recommended but **not applied** (they touch the research layer, which is out of scope for this phase without explicit approval): delete the empty `02_extracted_knowledge/mca_companies/` directory, and reconcile the `gst/gst_refunds` ↔ `gst/refunds` naming mismatch.
