# Sources — MCA Section 8 Company: Registration, Conversion & Licence Surrender

Research date: 2026-09-13. Procedure ID: `PROC-MCA-007` (converts existing NOT STARTED placeholder — same ID; **scope broadened** from the placeholder's exit-only framing "Section 8 Company Conversion & Licence Surrender (INC-18/INC-20)" to also cover the entry/registration route, since no research existed under this ID at all).

## ⚠️ MCA V2 Portal Permanently Discontinued 18 June 2025

Cross-cutting fact for the `mca` domain.

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | Companies Act, 2013 — Section 8 (formation of companies with charitable objects) | Central Govt (mirrored) | https://masllp.com/section-8-company/ | The core provision permitting incorporation of a company for charitable/social/educational/religious/similar objects, with **profits/income applied only to promoting those objects** and **no dividend distribution to members**. |
| 2 | Two routes into Section 8 status (CURRENT) | Central Govt (via secondary aggregation) | https://www.lawrbit.com/companies-act-procedures/conversion-of-any-existing-company-to-section-8-company/ | **Route A — fresh incorporation**: via the integrated **SPICe+** workflow, where a Section 8 licence number is generated **as part of incorporation** for a new company. **Route B — conversion of an existing company**: governed by **Rule 20**, Companies (Incorporation) Rules, 2014, requiring **Regional Director approval** and alteration of the MOA/AOA to embed the non-profit restrictions. |
| 3 | Form INC-12 — now conversion-only (CURRENT, a genuine recent narrowing) | Central Govt (via secondary aggregation) | https://www.registerkaro.in/post/inc-12-form-guide | **Historically**, a standalone INC-12 was filed to obtain the Section 8 licence *before* incorporation. **Currently**, under the integrated SPICe+ workflow, INC-12 is used **mainly by existing companies** seeking conversion to Section 8 status — fresh incorporations obtain the licence automatically through SPICe+ itself, with no separate INC-12 needed. |
| 4 | Conversion procedure requirements (CURRENT) | Central Govt (via secondary aggregation) | https://www.registerkaro.in/post/inc-12-form-guide | For an existing company converting to Section 8: file **INC-12**, supported by a **special resolution** (filed via **MGT-14**), and the **amended MOA/AOA**. |
| 5 | Post-conversion MOA/AOA lock (CURRENT) | Central Govt (via secondary aggregation) | https://genzcfo.com/growthx/section-8-company-registration-process-benefits-and-documents | A Section 8 company **cannot alter its MOA/AOA without prior Central Government approval** — a materially stricter constraint than the general Section 13/14 alteration framework documented in `../moa_aoa_alteration.md`, which does not require Central Government approval for an ordinary company's objects-clause change. |
| 6 | Exit route — conversion out of Section 8 (CURRENT, cross-referenced from the original placeholder's own framing) | Central Govt (via secondary aggregation, carried forward from the original task's own topic description) | (per the placeholder's own citation, `ENTITY_TYPES.md` §7) | A **two-stage process**: (1) convert to an ordinary company via application to the **Regional Director in Form INC-18**, with public notices and regulator intimation; (2) surrender the licence via **Form INC-20** on Regional Director approval. Remaining surplus/assets after liabilities must generally be **transferred to another Section 8 company with similar objects** — they cannot be distributed to members. This exit-route content is carried forward from `00_master/ENTITY_TYPES.md` §7 (prior project context, not independently re-verified in this specific pass, though consistent with the general non-distribution licence condition confirmed via source #1). |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 7 | LinkedIn (GenZCFO) — Section 8 Company Registration: Process, Benefits, and Documents | https://www.linkedin.com/pulse/section-8-company-registration-process-benefits-documents-genzcfo-bnjec | Cross-check. |
| 8 | NGO Experts — MOA and AOA Drafting for Section 8 Company | https://ngoexperts.com/blogs/moa-and-aoa-drafting-for-section-8-company | MOA/AOA drafting-requirement cross-check. |
| 9 | Patron Accounting — Section 8 Company Registration - Process, MOA, AOA & Fees | https://www.patronaccounting.com/section8-company-registration | Cross-check. |
| 10 | IndiaFilings — Simplified Guide to Section 8 Company Process | https://www.indiafilings.com/section-8-company-registration/simplified-guide-to-section-8-company-process | Cross-check. |
| 11 | Tax Garden — Section 8 Company: Registration, Tax & Compliance Guide | https://taxgarden.in/blog/section-8-company-registration-tax-exemption-compliance-india-2026 | Annual-compliance cross-check. |

## Search queries run

1. "Section 8 company license registration INC-12 conversion into Section 8 existing company MOA AOA Rule 20 2026"

## Known limitations

- Direct WebFetch of official MCA bare-act/rules text was not attempted in this pass; findings rest on convergent secondary-source corroboration for the **entry/conversion-in route** (sources #1–5, freshly researched this pass).
- **The exit/conversion-out route (INC-18/INC-20) rests entirely on `00_master/ENTITY_TYPES.md` §7's prior-context content, carried forward rather than independently re-researched in this specific pass** — this is a genuine limitation; the exit-route figures/forms should be treated with the same confidence level as when originally documented in that reference file (SUPPORTED, not independently re-verified here).
- **The minimum capital, minimum member count, and specific licence-application document list (INC-12/INC-13/INC-14/INC-15 attachments) for fresh Section 8 incorporation via SPICe+** were not exhaustively catalogued in this pass.
- **Whether a Section 8 company can itself be a private or public company** (both are permitted per `ENTITY_TYPES.md` §7's prior note — "private or public") and the resulting difference in minimum-director/minimum-member requirements was not independently re-derived here.
- **Tax-exemption registration (12A/12AB, 80G)** — a separate, parallel Income Tax Department registration layer distinct from the Companies Act Section 8 licence — was identified as adjacent but **not researched in this pass**, consistent with `CLAUDE.md` §16's modularity instruction; a company can hold the Section 8 licence without yet holding 12A/12AB/80G status, and MyCA should not conflate the two.
- **CSR-related interaction**: Section 8 companies are excluded from "small company" status (already noted in `../mgt7_annual_return.md`) but their own CSR-applicability status under Section 135 (`../csr_compliance.md`, researched in this same task) was not specifically cross-checked for any Section-8-specific nuance.
- The exact current INC-12/INC-18/INC-20 government fees were not independently confirmed in this pass.
