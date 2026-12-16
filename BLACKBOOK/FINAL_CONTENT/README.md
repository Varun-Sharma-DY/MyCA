# FINAL_CONTENT – MyCA project report, content draft for guide review

| Item | File |
|---|---|
| Editable report | `MyCA_Report_Content_Draft.docx` |
| Final PDF (46 pages) | `MyCA_Report_Content_Draft.pdf` |
| Reference list and verification record | `REFERENCES.md` |
| Content audit checklist | `CONTENT_AUDIT_CHECKLIST.md` |
| Points needing your confirmation | `OPEN_QUESTIONS.md` |
| Report source (Markdown) | `source/` |
| Diagrams used (PNG) and their sources (SVG + Python generators) | `figures/diagrams/`, `figures/diagram_sources/` |
| Screenshots used (cropped/scaled only) | `figures/screens/` |
| Internal overlap and citation check (not a plagiarism scan) | `qa/internal_checks_output.md` |
| Page contact sheets used for visual inspection | `qa/pages/` |

## Rebuilding after an edit

From the `BLACKBOOK` folder:

```
python tools/build_docx.py --src FINAL_CONTENT/source --out FINAL_CONTENT/MyCA_Report_Content_Draft.docx --final
python tools/finalize_docx.py FINAL_CONTENT/MyCA_Report_Content_Draft.docx
```

The second command needs Microsoft Word; it refreshes the contents, figure and table lists and cross-references and exports the PDF. When editing the DOCX directly in Word, press Ctrl+A then F9 to refresh the same fields.

Screenshots were produced with `tools/capture_final*.mjs` against the running application (demonstration data) and cropped with `tools/prepare_final_screens.py`.
