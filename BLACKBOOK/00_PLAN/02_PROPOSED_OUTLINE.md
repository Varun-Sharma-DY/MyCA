# Proposed outline, page budget and open items (for approval)

Status: PROPOSAL. No chapter has been written. Generation starts only after approval.

## 0. Page budget

The brief gives two targets (≈34 pages in the objective, ≈40 pages in the formatting part). Proposed reading
that satisfies both: **≈41 pages in total = 9 Roman-numbered preliminary pages + ≈32 Arabic-numbered pages**
(Chapters 1–6, References, Annexure). A4, Times New Roman 12 pt, 1.5 spacing, justified, 14 pt chapter
headings, margins 3.5 cm left / 2.5 cm others (binding edge).

| Part | Pages | Notes |
|---|---|---|
| Cover, Certificate, Declaration, Acknowledgement, Abstract | 5 (i–v) | placeholders for institution, names, signatures |
| Table of Contents / List of Figures / List of Tables | 4 (vi–ix) | Word fields, auto-generated |
| Ch 1 Introduction | 4 | |
| Ch 2 Literature Survey | 4 | |
| Ch 3 System Design | 4 | |
| Ch 4 System Implementation | 8 | most diagrams |
| Ch 5 Result and Analysis | 6 | screenshots and test tables |
| Ch 6 Conclusion and Future Scope | 2 | |
| References | 1.5 | |
| Annexure | 2.5 | |

## 1. Detailed table of contents

**Preliminary pages**: Cover (project logo from `public/MyCA logo.jpg`), Certificate, Declaration,
Acknowledgement, Abstract (≈250 words + keywords), Table of Contents, List of Figures, List of Tables.

**Chapter 1 – Introduction**
1.1 Motivation (fragmented Indian compliance calendar; cost of missed deadlines; small-business access to professionals)
1.2 Objectives (6–7 measurable objectives, each later mapped to evidence in Ch 5/6)
1.3 Contribution (guided 10-stage workflow; provenance + trust hierarchy; tamper-evident audit ledger; role-based access; machine-readable rule layer with three-valued evaluation)
1.4 Problem Definition (+ scope and explicit non-goals: MyCA does not file, does not give legal advice)
1.5 Organization of Report

**Chapter 2 – Literature Survey**
2.1 The compliance landscape for Indian businesses (statutes and portals: CGST Act 2017, Income-tax Act, Companies Act 2013, EPF & MP Act 1952, DPDP Act 2023)
2.2 Existing solutions: government portals; accounting suites with compliance features; GST/ITR filing platforms; practice-management tools used by CA firms (capabilities and limits, from public vendor documentation only)
2.3 Technical foundations from the literature: legal knowledge representation (Sergot et al. 1986; Bench-Capon et al. 2012); three-valued logic (Kleene 1952); RBAC (Ferraiolo & Kuhn 1992; Sandhu et al. 1996); hash-chained/secure audit logs (Haber & Stornetta 1991; Schneier & Kelsey 1999); data provenance (W3C PROV); layered/repository architecture (Fowler 2002; Cockburn hexagonal architecture)
2.4 Comparative analysis table and gap analysis
2.5 How MyCA addresses the gaps

**Chapter 3 – System Design**
3.1 System Design: 3.1.1 requirements (functional / non-functional) · 3.1.2 design principles (never-submit, show-don't-decide, provenance on every value) · 3.1.3 actors and use cases · 3.1.4 layered design and ports (repositories, rules-engine port)
3.2 Methodology: 3.2.1 engineering approach evidenced by the repository (layered, contract-first, test-backed) · 3.2.2 knowledge-acquisition pipeline (source → extracted → procedure → verified → rule) and source hierarchy · 3.2.3 confidence tiers and conflict logging · 3.2.4 data-trust and conflict-handling model · 3.2.5 tamper-evident audit design
3.3 Limitations of the design environment (demo mode, no backend)

**Chapter 4 – System Implementation**
4.1 System Architecture · 4.2 Technology Stack (table, versions from `package.json`) · 4.3 Project structure
4.4 System Flowchart (access gate and application flow)
4.5 Data Design: 4.5.1 browser persistence (key catalogue) · 4.5.2 ER diagram of domain entities (Business, User, Membership, ComplianceItem, Record, ExtractedField, Discrepancy, Notice, AuditLogEntry, Connection) · 4.5.3 rule-dataset schema
4.6 Data Flow Diagrams (Level 0, Level 1, Level 2 for workflow evaluation)
4.7 Module Implementation (auth & onboarding; profile & gap detection; compliance workflow; records & document intelligence; reconciliation; notices & escalation; integrations; assistant & search; settings/export)
4.8 Service, Repository and "API" Layer (simulated REST client, endpoint catalogue, contracts)
4.9 Rule and Knowledge Engine (loader, validator, Kleene evaluator, deadline resolver, engine output) + sequence diagram
4.10 Authentication and Authorization (gate, RBAC matrix, membership resolution) + sequence diagram
4.11 Security Implementation (hash-chained ledger, masking, validation, stated limitations)

**Chapter 5 – Result and Analysis**
5.1 Experimental setup (environment, demo dataset – fictional – and reference date)
5.2 Module-wise results with real screenshots (≈12 figures, paired side-by-side)
5.3 Workflow demonstrations (10-stage workflow; notice lifecycle; discrepancy resolution; audit-chain verification)
5.4 Data operations (what is persisted, keys written, export)
5.5 Testing methodology
5.6 Test cases and results (19 files / 188 tests / 188 passed – re-run and recorded; selected cases tabulated by module; type-check result; plus UI walkthrough checks only if I execute and observe them)
5.7 Functional evaluation (objective-vs-evidence matrix; implemented / simulated / not connected)
5.8 Analysis (measured facts only: code size, build output size from a fresh build to a temp folder, test run time; strengths; limitations)

**Chapter 6 – Conclusion and Future Scope**
6.1 Achievements · 6.2 Objectives accomplished (table) · 6.3 Existing limitations (browser-only persistence, mock auth, simulated extraction/sync/assistant, rule engine not wired, verification stage empty, no UI tests) · 6.4 Future enhancements (backend + real auth + RLS, wire rule engine with fact mapping, real OCR/LLM with grounding, real connectors, reminders, E2E tests)

**References** (numeric, IEEE-style; only sources I can verify at writing time)
**Annexure** A Demo accounts and run instructions · B Route table and endpoint catalogue · C Full test inventory · D Excerpt of one machine-readable rule record (PROC-GST-004) · E Publication details (placeholder – none known) · F Acknowledgement/consent material (placeholder)

## 2. Figure and table plan (all generated from the real project)

Diagrams (Python-generated SVG sources, 300-dpi PNG exports, ≈11): system architecture; layered/repository
diagram; use-case diagram; access-gate flowchart; ER diagram; DFD L0, L1, L2; sequence – sign-in + audit append;
sequence – rule-engine evaluation; activity – notice lifecycle (or 10-stage workflow); knowledge pipeline;
audit hash-chain structure.

Screenshots (captured from the running app, headless Chrome, ≈12): login; onboarding step; Home; Compliance list;
10-stage workflow (two stages); Business Records repository; Reconciliation; Notices + detail; Accounting
Software; Settings → Users & Access; Settings → Activity History (chain verification); Assistant drawer.

Tables (≈14): objectives; literature comparison; requirements; tech stack; storage keys; ER entity summary;
RBAC matrix (6 roles × 20 permissions); audit action categories; routes; module status; test inventory;
selected test cases; objective-vs-evidence; limitations.

## 3. Things the report will say plainly (because the repository shows them)

1. There is no backend and no database server. "Database design" therefore means the typed domain model,
   the browser persistence layer and the separate JSON rule dataset. The ER diagram shows domain entities, not SQL tables.
2. The assistant, document extraction and accounting sync are simulated. `@google/genai`, `express` and
   `GEMINI_API_KEY` are template leftovers that no source file uses.
3. The login does not verify passwords; browser-side RBAC is not a security boundary (the code says so itself).
4. The rule engine and its 93-procedure dataset are real and tested but not connected to any screen;
   `docs/RULE_ENGINE_INTEGRATION.md` is out of date (it says 10 procedures).
5. No procedure has passed the "verified procedures" stage (folder empty), so no rule carries VERIFIED_PRIMARY.
6. There is one git commit, so the methodology section describes the architecture and knowledge workflow,
   not a sprint history.
7. All screen data is fictional demo data.

## 4. Missing information I need or will placeholder

- Institution, department, programme, academic year, student name(s) and enrolment number(s), guide, HOD, examiner, submission date (→ `[PLACEHOLDER]` tokens).
- Whether your institution prescribes a template (margins, cover layout, citation style). Default: IEEE numeric.
- Publication/patent/competition details (→ Annexure E placeholder otherwise).
- Team size (singular "I" vs "we").

## 5. Tools and what they can actually do (checked 2026-12-07)

| Need | Tool found | Plan |
|---|---|---|
| DOCX authoring | Python 3.14 + python-docx 1.2 | build script generates styles, SEQ captions, TOC/LOF/LOT fields, Roman→Arabic sections |
| Field update + PDF export + page count | Microsoft Word 16 (COM automation verified) | refresh TOC/LOF/LOT, export PDF, read true page count |
| PDF page previews for visual QA | PyMuPDF 1.28 | render each page to PNG and inspect |
| Screenshots | Google Chrome installed; headless capture verified on the login page | puppeteer-core in `BLACKBOOK/tools/` (project `package.json` untouched) |
| Diagram rasterisation | Chrome headless | SVG → PNG at 3× scale |
| Markdown → DOCX | pandoc, LibreOffice not installed | not needed; Markdown stays as editable source, build script reads it |
| **Plagx** | `plagiarismcheckerx.plagx-writer-theme 0.1.0` | **colour theme only.** Its own README: "it does not detect plagiarism or AI-generated text." It cannot scan this report. |

Consequences for Part 6: I will not report any similarity score. What I *can* do and will label honestly as an
internal review (not a plagiarism scan): duplicate-paragraph and repeated-sentence detection inside the report;
word-sequence overlap check between the report and the project's own docs (README, RULE_ENGINE_INTEGRATION.md,
KNOWLEDGE_ENGINE_ARCHITECTURE.md, research protocol) so I do not echo them; a citation audit (every external
claim carries a reference; every reference is real and verified via search); a generic-phrase scan. For an
actual similarity score you would need to upload the finished PDF/DOCX yourself to Plagiarism Checker X or
your institution's service (the readme also points to a separate "Plagx Writing Companion" extension for
citation/reference/word-limit checks; it is not installed and I have not verified what it does).

## 6. Output folder layout

```
BLACKBOOK/
  00_PLAN/        analysis + this outline
  source/         chapter Markdown (editable source of truth)
  diagrams/src/   diagram generator scripts + SVG;  diagrams/png/ 300-dpi exports
  screenshots/    captured app screenshots (only those used)
  tools/          build_docx.py, capture_screenshots.mjs, render_diagrams.py, qa_*.py
  output/         MyCA_Blackbook.docx, MyCA_Blackbook.pdf
  qa/             originality-review notes, page-preview PNGs, page-count log
```

## 7. Execution order after approval

1. Diagrams, then screenshots (so figure numbers are stable). 2. Chapters 1→6 as Markdown, each verified
against `01_PROJECT_ANALYSIS.md` and the code. 3. References verified by web search. 4. Build DOCX, update
fields in Word, export PDF, render pages, inspect breaks/numbering, fix, confirm final page count.
5. Internal originality review and write-up of what it did and did not check.
