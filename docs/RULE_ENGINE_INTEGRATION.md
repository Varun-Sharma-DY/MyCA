# Connecting MyCA to the MyCA_database rule dataset

Status: the loader, validator, and a working (partial) evaluation engine exist and are
tested against the real dataset. **Nothing in the existing UI reads from this pipeline
yet** — see [What is and isn't wired up](#what-is-and-isnt-wired-up).

## Where the research database lives

`MyCA_database/business-comply/` at the project root, sibling to `src/`. The folder is
named `MyCA_database` on disk (lowercase `d`) — the earlier task brief that requested
this integration calls it `MyCA_Database`; Windows resolves both the same way because
NTFS is case-insensitive, but the code and this doc use the real on-disk name so nothing
breaks if the project is ever built on a case-sensitive filesystem (Linux CI, most cloud
deploy targets).

```
MyCA_database/business-comply/
  research/
    00_master/                 Cross-cutting reference docs (entity types, question bank, source hierarchy)
    01_applicability/           Prose IF/THEN applicability rules (human-authored, pre-dates 04_rules)
    01_raw_sources/              Per-procedure source material (URLs, excerpts) — research provenance
    02_extracted_knowledge/      Structured-but-prose knowledge per procedure
    02_procedures/               Human-readable procedure files — the authoritative legal text (217 procedures)
    03_verified_procedures/      A verification checkpoint stage — currently EMPTY (no procedure has
                                  had a second, independent verification pass yet)
    04_rules/                    Machine-readable RULE + OBLIGATION records — THIS is what the runtime reads
    05_conflicts_and_review/     Logged source conflicts, never silently resolved
  data/
    schemas/                     JSON Schemas 04_rules/*.json files conform to (rule_record_schema.json etc.)
  tools/rules/                   Authoring-time validator/query harness (Node scripts, not part of the app)
  docs/architecture/             The design doc for this rule layer (KNOWLEDGE_ENGINE_ARCHITECTURE.md)
```

**Naming note:** the integration brief calls the machine-readable folder `03_rules`. The
actual, current numbering is `04_rules` — an extra `03_verified_procedures` checkpoint
stage was inserted ahead of it after the brief was written. This doc and all the code
use the real folder, `04_rules`. Nothing under `01_raw_sources/`, `02_extracted_knowledge/`,
`02_procedures/` or `05_conflicts_and_review/` is read by the runtime — those stay
research-only, exactly as instructed.

## What the runtime engine consumes

Only `research/04_rules/**/*.json` — one file per procedure (e.g.
`gst/PROC-GST-004.json`), plus the three shared registries under `04_rules/_shared/`
(`fact_registry.json`, `evidence_registry.json`, `predicates.json`). As of this
integration, 10 procedures across `gst/`, `mca/` and `llp/` are converted; the other
~200 procedures still only exist as prose in `02_procedures/` and are invisible to the
runtime until someone converts them into a `04_rules/<domain>/<PROC-ID>.json` file —
nothing else needs to change for that to work (see below).

## Architecture

```
src/repositories/ruleRepository.ts     discovers + reads 04_rules/**/*.json as raw text,
                                        parses it — never throws, a bad file becomes a
                                        per-file error result

src/services/ruleValidation.ts         structural + safety-invariant validation of one
                                        parsed record; cross-record referential checks
                                        once the whole dataset is loaded

src/services/knowledgeEngineService.ts the one clean interface everything else uses:
                                        listRuleRecords / getRuleRecord / listRules /
                                        listObligations / getFact / getEvidenceType /
                                        getPredicate / getProvenance / getLoadReport

src/services/conditionEvaluator.ts     interprets the condition-tree data (three-valued
                                        Kleene logic) — this is what lets a NEW rule work
                                        without a code change: it reads the tree, it does
                                        not branch on which rule it is

src/services/ruleComplianceEngine.ts   evaluateCompliance(customerId, factResolver,
                                        asOfDate) — produces the exact shape
                                        data/schemas/engine_output_schema.json defines
```

Each layer only talks to the one below it. `ruleRepository.ts` is the *only* module that
names a path under `MyCA_database/`; nothing else does, and nothing under `components/`
or `pages/` imports any of these five files — see
[Why the UI can't reach this yet](#why-the-ui-cant-reach-this-yet).

### How rules are loaded

`ruleRepository.ts` uses Vite's `import.meta.glob('../../MyCA_database/business-comply/research/04_rules/**/*.json', { query: '?raw', import: 'default', eager: true })`
to read every matching file as raw text (not as a parsed JSON module — a JSON *syntax*
error in one file would otherwise fail Vite's whole module graph for the glob). Each
file is then `JSON.parse`d and structurally validated independently; one broken file
degrades to a reported error, never a crash (`getLoadReport()` returns
`{ loadedRecords, invalidFiles }`).

### How new rules become available

- **Dev mode:** add or edit a `04_rules/<domain>/<PROC-ID>.json` file and Vite's glob
  import re-evaluates automatically (a full reload is triggered) — no code change, no
  restart needed most of the time.
- **Production build:** resolved once at build time, same as any other bundled asset —
  a new rule file needs a rebuild (`npm run build`), same as changing any other source
  file. There is no server process in this app to hot-swap at runtime (see below).

Either way, nothing in `ruleRepository.ts`, `knowledgeEngineService.ts` or
`ruleComplianceEngine.ts` is written per-procedure. A converted `PROC-MCA-005.json`
dropped into `04_rules/mca/` is discovered, loaded, validated and evaluable through the
exact same generic code path as the 10 procedures that exist today — proven by
`src/services/knowledgeEngineService.test.ts`'s "loads exactly the procedures physically
present on disk" test, which reads the count from the filesystem rather than asserting a
number typed into the test.

### How to validate a newly extracted rule

Two independent checks exist, at two different times:

1. **Authoring time**, before a rule file is committed: run the research repo's own
   tool, `node MyCA_database/business-comply/tools/rules/validate.js`. This is the
   stricter check — it re-reads the cited research files and confirms every numeric
   figure's literal text actually appears in the cited section (`numeric_provenance`),
   which the runtime loader deliberately does not attempt (the runtime has no business
   re-parsing `02_procedures/*.md` at request time).
2. **Runtime / load time**, automatically, every time the app (or a test) loads the
   dataset: `knowledgeEngineService.load()` runs `validateRuleRecord()` on every file
   (required fields, confidence tier is one of the five defined values, the
   `PROFESSIONAL_REVIEW ⇒ professional_review_required` and
   `REQUIRES_VERIFICATION ⇒ has a caveat or conflict_ref` hard constraints) and
   `checkReferentialIntegrity()` across the whole loaded set (fact/predicate/evidence/
   caveat/obligation references actually resolve). Failures are collected, not thrown —
   inspect `knowledgeEngineService.getLoadReport()` and `.getIntegrityWarnings()`.

### Confidence, provenance and the AUTOMATABLE / MANUAL / PROFESSIONAL_REVIEW split

All preserved verbatim from the dataset — nothing here re-labels or upgrades anything:

- `ConfidenceLevel` (`types/knowledgeBase.ts`) is the same five-tier scale the dataset
  defines (`VERIFIED_PRIMARY` … `PROFESSIONAL_REVIEW`); the validator rejects any other
  string, so a sixth, invented tier can never reach the engine.
- Every rule/obligation/penalty/calculation carries its own `confidence`,
  `confidence_basis` and `src` (file + section) — `knowledgeEngineService.getProvenance()`
  resolves a `numeric_provenance` id back to the exact literal and source section a
  figure was read from.
- `FactRegistryEntry.automatable` (`true | false | 'PARTIAL'`) and
  `.requires_professional_input` are read as-is from `_shared/fact_registry.json`.
  `EvidenceRegistryEntry` carries the equivalent for documents. Nothing in this
  integration converts either into a plain boolean or infers a UI treatment from it —
  that mapping is future work for whoever wires a screen to this data.
- The hard constraint from `confidence_and_conflict_schema.json` — a `PROFESSIONAL_REVIEW`
  rule/obligation can only land in `requires_review`, a `REQUIRES_VERIFICATION` one can
  only land in `applicable_compliances` carrying a non-null `caveat` — is enforced
  structurally inside `ruleComplianceEngine.ts`, not left to a UI convention. See
  `ruleComplianceEngine.test.ts`'s hard-constraint tests, which exercise this against a
  real `PROFESSIONAL_REVIEW` obligation (`OBL-MCA-003-ELIGIBILITY-REVIEW`) and a real
  `REQUIRES_VERIFICATION` one with its real caveat text (`OBL-GST-004-QRMP`).

## Why the UI can't reach this yet

`engine_output_schema.json` itself states the intended boundary: *"The UI reads this
contract only and must never import rules/obligations/business_profile schemas
directly (the frontend must never contain the authoritative legal rules)."*

This app has no backend server (a leftover `express` dependency and a `clean` script
referencing a `server.js` are unused scaffolding from the original AI Studio template —
confirmed nothing in `src/` imports `express`). Building a real network-boundary API
this phase was explicitly out of scope. The compromise adopted here: the boundary is
enforced by **import convention** instead of a network hop — only
`services/knowledgeEngineService.ts`, `services/conditionEvaluator.ts` and
`services/ruleComplianceEngine.ts` (plus their own tests) import
`repositories/ruleRepository.ts` or `types/knowledgeBase.ts`; nothing under
`components/` or `pages/` does, and this integration doesn't add any such import. Because
nothing reachable from the app's entry point (`main.tsx`) imports this module graph, Vite
excludes it from the production bundle entirely — verified by building the app and
grepping `dist/` for rule-specific identifiers (`RULE-GST-004-01`, `PROC-GST-004`,
`FACT-GST-REG-HELD`): none appear; no `dist/assets/*rule*` or `*knowledge*` chunk exists
either.

This is weaker than a real network boundary (a determined reader of the *source* tree,
as opposed to the shipped bundle, can still see `04_rules/`) but it is honest about what
it is, and the layering (repository → service → engine, engine output matching the
documented contract) means swapping this for a real API later — an Express route, or a
Supabase Edge Function, that calls `knowledgeEngineService`/`ruleComplianceEngine`
server-side and returns `EngineOutput` — does not require touching the engine or the
loader, only where they run.

`evaluateCompliance()` takes a caller-supplied `FactResolver` (`factId => value`); this
integration does not build a mapping from MyCA's actual `Business`/`ComplianceItem`
types to the dataset's `fact_id`s (`FACT-GST-REG-HELD`, `FACT-ENTITY-TYPE`, …) — that
mapping, and wiring a real UI screen to `evaluateCompliance()`'s output, is exactly the
"proceed with rule extraction" step this task was told not to do yet.

## Known limitations (by design, this phase)

- **`count` conditions** (aggregate over a person collection, e.g. "how many directors
  are non-resident") resolve to `UNKNOWN` rather than being evaluated. Two of the ten
  converted procedures use one (`PROC-LLP-001`, `PROC-MCA-004`); DIR-3 KYC's per-director
  (`instance_scope.level: "person"`) evaluation is likewise not implemented.
- **Period-based deadlines** (QRMP's state-group 22nd/24th split; the nil-return late
  fee) are not computed — the source itself doesn't fully resolve them either (both are
  logged as `REQUIRES_VERIFICATION`/`not_converted`), so the engine returns `null` with
  the stated reason rather than a guess, matching `research/04_rules/README.md`'s own
  stance and the research protocol's "never invent a missing figure" rule.
- **`observed_date_rule`** (weekend/holiday adjustment) is defined in the schema but no
  converted procedure states one, so it's unused.
- Exceptions in `RULE-GST-004-01` (composition/NRTP/ISD/TDS/TCS carve-outs) are, as
  currently encoded, unreachable: the rule's own base `conditions` already restrict to
  `category in [regular, casual_taxable_person]`, which excludes every category an
  exception checks for. Not a bug in this integration — noted here so it isn't
  mistaken for one if a future test seems to skip the exception path.
- No mapping exists yet from MyCA's business-profile data model to this dataset's
  `fact_id`s (see above) — `evaluateCompliance()` is tested with hand-built fact sets,
  not real `Business` records.

## Running it

```
npx tsc --noEmit     # 0 errors from any file this integration touched
npm test             # vitest — src/repositories/ruleRepository.test.ts,
                      #          src/services/{ruleValidation,knowledgeEngineService,
                      #          conditionEvaluator,ruleComplianceEngine}.test.ts
npm run build         # production build; the knowledge-base module graph is excluded —
                      # verify with: grep -rl "PROC-GST-004" dist/  (expect: no matches)
```
