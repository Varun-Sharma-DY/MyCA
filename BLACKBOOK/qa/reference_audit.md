# Reference audit (7 December 2026)

Scope: the 25 entries in `source/07_references.md`, all of which are cited in the text (see `internal_checks_output.md`, section C).
No reference was invented; entries that could not be confirmed to the standard described below are marked for the authors to check.

## How each group was checked

| Group | Entries | Check performed in this project | Remaining action for the authors |
|---|---|---|---|
| Journal articles with a DOI | Sandhu et al. 1996; Haber & Stornetta 1991; Schneier & Kelsey 1999; Sergot et al. 1986; Bench-Capon et al. 2012 | Web search for title, authors and venue; the DOI was then resolved through the Crossref REST API. For Schneier & Kelsey the volume and issue (vol. 2, no. 2) and for Bench-Capon the full author list were taken from Crossref. | None beyond a final read-through. |
| Standard / recommendation | NIST FIPS 180-4; W3C PROV-DM | Web search; DOI resolved through Crossref (FIPS 180-4); W3C TR page for PROV-DM. | None. |
| Conference paper without DOI | Ferraiolo & Kuhn 1992 | Web search for title, venue and page range (pp. 554–563). | Confirm against the proceedings or a library record. |
| Books | Kleene 1952; Fowler 2002 | **Not looked up in this session.** Entries use standard bibliographic data (publisher, place, year). | Confirm against the library catalogue or the physical copy before submission. |
| Web documents, accessed 7 Dec 2026 | OWASP A01:2021; MDN SubtleCrypto.digest; Vite features; Cockburn hexagonal architecture; GST portal; Income Tax portal; TallyPrime; Zoho Books | Web search located each page; the access date records the day the search was made. React and Vitest home pages are the official project sites and were not separately searched. | Re-open each link once before submission; vendor pages change. |
| Statutes | CGST Act 2017 s. 37 (CBIC repository); Companies Act 2013 s. 137; EPF Act 1952; DPDP Act 2023; MCA portal | Located by web search. The hosts `mca.gov.in` and `indiacode.nic.in` refused automated retrieval, so these four entries carry **no access date**, and the cited text was not re-read from the cited file. The statements made about them in the report are limited to the section titles and subject matter. | Open each file in a browser, confirm the section numbers cited (CGST s. 37; Companies Act s. 137) and add an access date. |

## Entries removed

- An EPFO portal page was first considered for the employee-welfare regime; its URL returned HTTP 404 and the citation was dropped. The regime is cited through the EPF Act 1952 only.

## Claims the report makes about its sources

- Vendor features (TallyPrime, Zoho Books) are described only as stated on the vendor pages and are explicitly not tested.
- OWASP is cited for two statements: broken access control is category A01 in the 2021 list, and access control is reliable only in trusted server-side code.
- The report does not cite any source for a performance, accuracy or similarity figure, because none was measured or obtained.
