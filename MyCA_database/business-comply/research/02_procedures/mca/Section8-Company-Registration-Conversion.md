# MCA Section 8 Company: Registration, Conversion & Licence Surrender

Built from `../../02_extracted_knowledge/mca/section8_company_registration_conversion.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-007 (converts existing NOT STARTED placeholder; scope broadened to cover entry as well as the placeholder's original exit-only framing)
- **Procedure name:** Section 8 Company: Registration, Conversion & Licence Surrender
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA) / Regional Director / Registrar of Companies (ROC).

## WHAT / WHY

The licensing regime for companies formed with charitable/social/educational/religious objects: obtaining Section 8 status (via fresh SPICe+ incorporation or conversion of an existing company under Rule 20), the resulting non-distribution and MOA/AOA-alteration-lock conditions, and the exit process (conversion to an ordinary company plus licence surrender).

## WHEN (Trigger)

Fresh incorporation with charitable objects; an existing company's decision to convert to Section 8 status; a Section 8 company's decision to convert out and surrender its licence.

## WHAT INFORMATION IS REQUIRED

Stated charitable/social objects; for conversion-in, the existing company's special resolution and amended MOA/AOA; for conversion-out, asset/liability position and a transferee Section 8 company with similar objects for any surplus.

## WHAT DOCUMENTS ARE REQUIRED

**Entry (fresh)**: SPICe+ with the licence generated as part of incorporation. **Entry (conversion)**: INC-12, special resolution (MGT-14), amended MOA/AOA, Regional Director approval. **Exit**: INC-18 (conversion to ordinary company, Regional Director approval, public notices), INC-20 (licence surrender).

## HOW — Step-by-Step

1. **Fresh incorporation**: obtain the Section 8 licence automatically through SPICe+ (`Company-Incorporation-Post-Incorporation-Compliance.md`) — no standalone licence form needed.
2. **Conversion of an existing company**: pass a special resolution, file MGT-14, obtain Regional Director approval under Rule 20, and file INC-12 with the amended MOA/AOA.
3. Operate under the non-distribution condition — apply profits only to the stated objects.
4. Any future MOA/AOA alteration requires **prior Central Government approval**, not merely ROC registration.
5. **To exit**: apply to the Regional Director in INC-18 to convert to an ordinary company (with public notices), then surrender the licence via INC-20; transfer any surplus to a similar-objects Section 8 company.

## WHERE

MCA V3 portal (mca.gov.in) for filings; Regional Director for conversion/exit approvals.

## WHAT HAPPENS AFTER

Entry: the company operates as a Section 8 company with its non-distribution and MOA/AOA-lock conditions. Exit: the company becomes an ordinary company, no longer bound by those conditions.

## WHAT IF SOMETHING GOES WRONG

- **MOA/AOA altered without Central Government approval**: a compliance breach given the licence-condition override.
- **Distribution of profits/surplus to members**: violates the core non-distribution condition.
- **Exit without proper asset transfer**: risks retaining assets that must go to a similar-objects Section 8 company.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any MOA/AOA alteration (Central Government approval process).
- The exit/licence-surrender process.
- Asset-transfer arrangements on conversion-out.
- Coordinating with separate 12A/12AB/80G income-tax registrations.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Route determination (fresh vs. conversion) | AUTOMATABLE | A simple branch based on whether the entity already exists. |
| MOA/AOA-alteration-lock enforcement | AUTOMATABLE as a flag / NOT AUTOMATABLE for the approval itself | The system can flag that Central Government approval is needed; it cannot obtain it. |
| Non-distribution compliance monitoring | PROFESSIONAL JUDGMENT REQUIRED at the margins | Requires financial-statement interpretation. |
| Exit-route (INC-18/INC-20) mechanics | REQUIRES VERIFICATION before automating | Carried forward from prior context, not independently re-verified this pass. |

## MyCA Applicability Connection

### Applicability level

**Entity-level, with a licence-condition overlay that overrides the general MOA/AOA framework** — the first procedure in this domain where a specific entity type's licence conditions supersede the otherwise-general alteration rules documented for all other companies.

### Genuine gaps discovered

1. **No structure flags that Section 8 companies face a stricter MOA/AOA-alteration gate** than `MOA-AOA-Alteration.md`'s general framework — a company-type-specific override this domain has not previously needed to model.
2. **No structure tracks the non-distribution condition** against actual financial flows.
3. **The exit route rests on unverified prior-context data** — a genuine confidence gap flagged for future verification.

## Sources

`../../01_raw_sources/mca/section8_company_registration_conversion/SOURCES.md` (11 sources: 6 official/T1–T2, 5 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Entry-route findings freshly researched and well-corroborated. Exit-route findings carried forward from prior context, not independently re-verified. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-13 (initial draft research date — not a verification pass).
- **Source publication/update date:** SPICe+/Rule 20 current-law context; MCA V2 discontinued 18 June 2025.
