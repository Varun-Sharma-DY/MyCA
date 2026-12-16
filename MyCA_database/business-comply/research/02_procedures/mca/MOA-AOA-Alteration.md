# MCA MOA/AOA Alteration (Object Clause & Articles)

Built from `../../02_extracted_knowledge/mca/moa_aoa_alteration.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Scope: objects clause and AOA only

Name-clause, registered-office/state-clause, and capital-clause alterations each have their own dedicated procedures elsewhere in this domain (`Company-Name-Change-RUN-INC-24.md`, `Registered-Office-Company-Details-Event-Based-Changes.md`, `Share-Capital-Increase-SH-7.md`). This procedure is the general/default framework for everything else — principally the objects clause and the Articles.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-011 (new)
- **Procedure name:** MOA/AOA Alteration (Objects Clause & Articles)
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA) / Registrar of Companies (ROC).

## WHAT / WHY

The process of altering a company's objects clause (Section 13(1)) or Articles of Association (Section 14) via special resolution, filed with the ROC on Form MGT-14 — with the objects-clause alteration having no legal effect until the ROC registers and certifies it.

## WHEN (Trigger)

A company's decision to change its stated business objects or its internal governance rules (Articles).

## WHAT INFORMATION IS REQUIRED

The proposed altered objects/articles text; special-resolution approval; whether any AOA entrenchment provisions are implicated.

## WHAT DOCUMENTS ARE REQUIRED

Certified special resolution, notice, and explanatory statement; the altered MOA (objects clause) or AOA text; MGT-14.

## HOW — Step-by-Step

1. Board meeting to approve the proposed alteration and convene an EGM/circulate the resolution.
2. Pass the special resolution (75% approval).
3. File MGT-14 within 30 days of the resolution.
4. For objects-clause alterations specifically: await ROC registration and certification — the alteration has no legal effect until this step completes.

## WHERE

MCA V3 portal (mca.gov.in).

## WHAT HAPPENS AFTER

For objects-clause changes: the alteration becomes legally effective only on ROC registration/certification. For AOA changes: effective from the resolution date, with MGT-14 as the reporting filing.

## WHAT IF SOMETHING GOES WRONG

- **Late MGT-14 filing**: additional fee (standard MCA late-fee slabs, not independently re-verified for this specific form in this pass).
- **Objects-clause alteration never registered by the ROC**: the alteration remains legally ineffective regardless of the resolution having been passed — a materially different risk from most other special-resolution filings in this project's MCA domain.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Drafting the altered objects/articles text.
- Any AOA entrenchment-provision alteration.
- Dissenting-shareholder considerations where the company has raised public funds.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| MGT-14 due-date tracking (30 days from resolution) | AUTOMATABLE | Given the resolution date. |
| Clause-type classification (objects vs. name vs. office vs. capital) | AUTOMATABLE, given a structured alteration request | Routes to this procedure or one of the three sibling procedures. |
| ROC-registration-status tracking for objects-clause changes | MUST COME FROM OFFICIAL RECORDS | The legal-effect date depends on ROC action, not the filing date alone — not derivable from MyCA's own data. |

## MyCA Applicability Connection

### Applicability level

**Entity-level, event-based, with a legal-effect timing quirk unique to this procedure** — the objects-clause alteration's "not effective until registered" rule is a materially different completion-status model from every other special-resolution filing in this domain, where MGT-14 filing itself is generally treated as the completing step.

### Genuine gaps discovered

1. **No structure distinguishes "filed" from "legally effective" for objects-clause alterations specifically** — a subtle but important status-tracking gap given the constitutive-registration requirement.
2. **No structure classifies an alteration request by MOA-clause type** to route it to the correct one of this domain's four now-distinct clause-alteration procedures (name/office/objects/capital).
3. **No structure tracks AOA entrenchment provisions**, needed to determine whether a given AOA alteration requires more than the ordinary special-resolution threshold.

## Sources

`../../01_raw_sources/mca/moa_aoa_alteration/SOURCES.md` (10 sources: 4 official/T1–T2, 6 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** MCA V2 portal discontinued 18 June 2025; all filings now V3-only.

## Expansion 2026-09-20 — MOA/AOA alteration: resolutions, approvals, filings, limits; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

Sources this pass (CAIRR reproductions, opened): s.13, s.14 (page stated as valid on 18 Sept 2026, amendments through 2025), search extracts for INC-27/INC-28/MGT-14. Partly answers open questions 1, 2 and 4.

### Findings
- **MOA — s.13(1):** alteration by **special resolution** "after complying with the procedure specified in this section". Categories: (a) **name clause** — Central Government (Registrar/RD) approval except adding/deleting "Private" (see `Company-Name-Change-RUN-INC-24.md`); (b) **registered-office State change** — s.13(4), Central Government (RD) approval and creditor arrangements (see `Registered-Office-Company-Details-Event-Based-Changes.md`); (c) **objects clause** — special resolution; companies with unspent prospectus funds cannot vary the stated objects without a special resolution and an **exit opportunity for dissenting shareholders** per prescribed regulations (closes part of open question 1; mechanics not read); (d) **capital clause** — via s.61 (see `Share-Capital-Increase-SH7.md`).
- **Registrar timelines (as summarised):** Registrars must register objects changes within 30 days of receiving the special resolution; Central Government has 60 days on registered-office relocation applications.
- **Effectiveness:** an alteration of the memorandum takes effect **only on registration** — not on the date of the resolution.
- **AOA — s.14:** alteration by **special resolution**. Conversion **private → public** requires Central Government approval on the prescribed application; **public → private** requires approval by the Tribunal or, as summarised, the Regional Director following the December 2018 delegation (the reproduction also quotes text referring to "an order of the Central Government" — approving-authority wording `REQUIRES VERIFICATION`). Filing with the Registrar within **15 days** of the approval order with a printed altered-articles copy; **INC-27** filed with altered e-MOA/e-AOA within 15 days of the Regional Director's order (search extract). Separately, the special resolution is filed on **MGT-14 within 30 days** (s.117 — see `Board-General-Meetings.md` expansion): two different filings with different clocks.
- **Limits on alteration:** name and other approvals above; an alteration cannot bypass s.5(4) entrenchment provisions or the private-company definition (restrictions on transfer, member limit, no public invitations) — entrenchment mechanics remain open question 2.
- **Type-specific triggers:** name change; office shift; objects change; capital change; class conversion; entrenchment; consequential alteration of MOA/AOA after other events (e.g., increase in authorised capital).
- **Stamp duty:** state-specific on MOA/AOA alteration — not researched.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** company type; clause to be altered (name, office State, objects, capital, articles clause); whether private↔public conversion; prospectus-money unspent (Y/N); shareholder vote counts; resolution date; approval order date; registration date; existing entrenchment provisions; State (stamp duty).
**CONDITIONS:** IF MOA alteration → special resolution (s.13(1)) and effective only on registration. IF name change → Central Government approval (unless only "Private" added/deleted). IF State-to-State office shift → s.13(4) approval. IF objects change AND unspent prospectus funds → special resolution + dissenting-shareholder exit. IF AOA alteration → special resolution (s.14). IF private→public → Central Government approval; IF public→private → Tribunal/Regional Director approval (verify) then filing within 15 days. IF special resolution passed → MGT-14 within 30 days (s.117).
**OUTPUTS:** required resolution type; approval needed; forms (MGT-14, INC-24/28/22/23/27 as applicable); deadlines (30 days MGT-14; 15 days articles filing; Registrar 30/60-day processing windows); documents (explanatory statement, altered e-MOA/e-AOA); escalation for objects change with public money, conversions, entrenchment.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Current MOA/AOA documents (clauses, entrenchment) | Which clause and vote | MOA-011, MCA-010/012 | Yes | No | No | Later (document capture) |
| Proposed corporate action mapped to clause | Trigger | MOA-011 | Yes | No | **Yes** | Event log |
| Shareholder register and voting rights | Special-resolution majority | MOA-011, MCA-015 | Yes | **Yes** (75%) | No | Yes |
| Prospectus/public-money history | Objects exit rule | MOA-011 | Yes | No | No | Later |
| State of registered office (stamp duty) | Cost | MOA-011 | Yes | No | No | Yes |
