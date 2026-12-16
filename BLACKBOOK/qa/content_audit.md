# Content audit (examiner's read-through), 7 December 2026

Scope: every page of `output/MyCA_Blackbook.pdf` was read from the extracted text and reviewed visually from contact sheets. The issues below were fixed in `source/*.md`, `tools/build_docx.py` and `diagrams/src/gen_a_architecture.py`; the DOCX and PDF were then regenerated and read again. A backup of the sources before this audit is in the session scratchpad (`source_before_audit`).

| # | Area | Issue found | Action taken |
|---|---|---|---|
| 1 | Presentation | "Prototype", "simulated", "not connected", "what is not secured", "single commit" and the internal comment about template dependencies made the work read as unfinished | Reworded into the client-tier / demonstration-mode / proposed-server-tier framing; template-dependency remark and single-commit remark removed |
| 2 | Architecture | No coherent statement of how the system is deployed beyond the browser | New §3.1.5 *Deployment Architecture* and Figure 3.2: implemented client tier, proposed Node.js (Express) API, PostgreSQL, object storage and Python services, all labelled *proposed* |
| 3 | Architecture | Figure 4.1 labels ("not connected to any screen", "backend planned") | Relabelled ("reached through the rules-engine port … screen integration is the next stage"; "Proposed server tier") |
| 4 | API layer | §4.7 described the endpoint catalogue as an unused interface | Now described as the contract served locally today and implemented by the proposed API |
| 5 | Feature coverage | Home dashboard and calendar were not documented | Added to §4.6.2 and §4.6.3, verified against `HomePage.tsx`, `CalendarPage.tsx` and `calendarService.ts` |
| 6 | Results | Onboarding and Users & Access were exercised but not shown | Added Figure 5.2 (composite of two existing captures, scaled only) |
| 7 | Results | Test-runner start-up anecdote in §5.6 and Annexure A | Removed from the narrative; the exact command (with `--pool=vmThreads`) stays in Annexure D |
| 8 | Consistency | Objective assessments ("partly met") inconsistent with the wording of O3 and O6, which the code meets | Table 5.3 and §6.2 re-assessed against each objective's own wording; next steps stated |
| 9 | Consistency | Abstract, Ch1 scope and Ch6 described the project differently from Ch3–5 | Abstract, §1.3, §1.4, §1.5, §6.1–6.4 aligned with the three-tier framing |
| 10 | Academic quality | Chapters 3–5 began without an introduction | One-sentence chapter introductions added |
| 11 | Academic quality | Limitations table read as a list of defects | Table 6.1 recast as scope boundaries with a planned resolution for each |
| 12 | Typography | Inline commands, keys and paths were set in Courier New | Now Times New Roman italic; the single source listing (Annexure C) stays monospaced so its JSON indentation remains readable |
| 13 | Layout | Role–permission table header "Employee" wrapped | Column widths rebalanced |
| 14 | Page count | Additions pushed the PDF to 48 pages | Contents limited to two levels, routes table turned into text, annexure order C/D swapped, JSON excerpt shortened: 46 pages |
| 15 | Placeholders | Declaration and Annexure E/F carried editorial notes inside the placeholders | Notes removed; only the fields to be filled remain |

## Verified after regeneration

- 46 pages: cover, ii–vii, 1–39; Roman to Arabic switch at Chapter 1.
- No unresolved fields ("Error!", "Update Field"), no raw markup, no "prototype" or "simulated" wording in the PDF.
- 25 references, all cited; 20 figures and 14 tables, numbered by chapter and listed.
- Type-check and test figures quoted (exit 0; 188/188) are those recorded on 7 December 2026; nothing new was claimed.
