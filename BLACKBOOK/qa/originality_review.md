# Originality review (internal checks only)

**This is not a plagiarism scan and no similarity percentage is reported or implied.**
No external similarity-detection service has been run on this report. Before submission the authors should run the DOCX or PDF through the checker their institution uses and attach its report (the Declaration page and Annexure F have placeholders for it).

## The Plagx extension

The VS Code extension named "Plagx" that is installed in this workspace was inspected. It contributes a colour theme only; it has no commands, scanner or network function, so it cannot detect plagiarism and was not used for any check. Nothing in this report relies on it.

## What was checked internally (`tools/internal_checks.py`, output in `qa/internal_checks_output.md`)

| Check | Result on the final sources |
|---|---|
| Overlap with the repository's own documents (701 Markdown files, runs of 8 consecutive words) | One paragraph of 95 shares a run with another file: a sentence about the CGST Act that also occurs in two dataset files, 2 % of that paragraph's word sequences. Everything else is free of 8-word overlaps with repository documents. |
| Repeated passages inside the report | Eleven paragraphs repeat an 8-word run. These are deliberate recurring phrases: the demonstration-data statement ("fixed reference date of 9 May 2025"), cross-references to "the server tier of Section 3.1.5", and the endpoint-catalogue description. |
| Citation bookkeeping | 25 references defined, 25 cited, none dangling, none unused. |
| Stock-phrase markers (18 phrases such as "cutting-edge", "seamless", "leverage") | None found. |

## How the text was produced

- All prose was written for this project from the repository, the test and build runs of 7 December 2026, and the cited sources. Statements about the code were checked against files; counts come from commands, not estimates.
- No passage was copied from the repository's README, `RULE_ENGINE_INTEGRATION.md`, the dataset documents, vendor pages or the cited papers. External ideas are paraphrased and carry a numbered citation.
- Screenshots were captured by the authors' own script from the running application with fictional data; diagrams were drawn from the code structure.

## What the internal checks cannot show

They cannot compare the report with the web, published papers, other reports or paraphrased material, and they are insensitive to rewording. A low result here says nothing about what an external scanner will report. Quoted statutory titles, standard names, identifiers and code terms are likely to be flagged by any scanner and are legitimate.

## Suggested steps before submission

1. Run the institutional similarity check and keep its report.
2. Review every flagged passage; where it is a technical term or a cited quotation, leave it; where it is prose, reword it or cite it.
3. Do not remove references to lower a score; the citations are what the statutory and technical statements rest on.
4. Re-run `tools/finalize_docx.py` (or press F9 in Word) after any edit so the contents, figure and table lists and cross-references update.
