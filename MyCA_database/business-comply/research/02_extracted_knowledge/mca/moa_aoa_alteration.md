# MCA MOA/AOA Alteration (Object Clause & Articles) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/mca/moa_aoa_alteration/SOURCES.md`. Fills a gap explicitly flagged by `../registered_office_event_changes.md`'s own Open Question #1.

## Scope Boundary — the Central Organizing Fact of This File

MOA has (at minimum) four distinct clauses that can each be altered, each with **materially different** procedures:

| Clause | Governing section | Where documented |
|---|---|---|
| Name | Section 13(2)/(3) | `../company_name_change.md` — dedicated RUN/INC-24 sequence |
| Registered office/state | Section 12/13 | `../registered_office_event_changes.md` — dedicated 4-tier INC-22/23/28 structure |
| **Objects** | **Section 13(1)** | **This file** |
| Capital | Section 61/64 | `../share_capital_increase_sh7.md` — dedicated SH-7 process |

**This file documents only the objects-clause alteration (and, separately, AOA alteration under Section 14) — the general "default" MOA-alteration process that applies when none of the other three specific clause-alteration procedures is in play.**

## Legal Basis

**Companies Act, 2013 — Section 13(1)** (MOA alteration, objects clause); **Section 14** (AOA alteration).

## Object-Clause Alteration — Section 13(1) (Current)

- Requires a **special resolution**.
- **The Registrar registers the alteration and certifies the registration — and the alteration has no legal effect until so registered.** This is a **constitutive** registration requirement, distinguishing it from the more common pattern (seen elsewhere in this project's MCA research) where a special resolution takes legal effect on the resolution date itself and MGT-14 is merely a reporting/notice filing. MyCA should model object-clause alteration as **legally incomplete until ROC registration**, not merely "filed."
- Filed via **MGT-14 within 30 days** of the special resolution.

## AOA Alteration — Section 14 (Current)

- A company may alter its Articles by **special resolution**, subject to the Act and the company's own MOA — described as a **statutory right**.
- Also filed via MGT-14 within 30 days.
- **Entrenchment provisions** (AOA clauses requiring a higher-than-ordinary threshold to alter, under Section 5(4)) were identified as a real feature of the Act but **not independently, deeply researched** in this pass — a genuine open question for any company whose AOA contains such provisions.

## Dependencies on Other Procedures

- **Company Name Change** (`../company_name_change.md`, researched in this same task) — the name-clause carve-out from this file's general framework.
- **Registered Office/Event-Based Changes** (`../registered_office_event_changes.md`) — the office/state-clause carve-out.
- **Increase/Alteration of Share Capital** (`../share_capital_increase_sh7.md`, researched in this same task) — the capital-clause carve-out.

## Professional Escalation

Per `CLAUDE.md` §13:
- Object-clause-alteration risk assessment where the company has raised funds from the public (potential dissenting-shareholder considerations, not independently researched).
- Any AOA entrenchment-provision alteration.
- Drafting the altered objects/articles text itself.

## Sources

See `../../01_raw_sources/mca/moa_aoa_alteration/SOURCES.md` (10 sources: 4 official/T1–T2 including one Tier-3 ICSI institutional source, 6 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 13(1)/14 special-resolution requirement and the constitutive-registration feature of Section 13(1) are well-corroborated, including by a Tier-3 ICSI guidance note. No conflict logged.

## Open Questions

1. Whether object-clause alteration for a company that has raised public money requires any additional dissenting-shareholder or other special procedure.
2. AOA entrenchment-provision (Section 5(4)) alteration mechanics.
3. The exact current MGT-14 fee structure for these filings specifically.
4. Whether any object-clause alterations still require Regional Director/NCLT involvement in specific circumstances, beyond the general direct-ROC-registration position described here.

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
