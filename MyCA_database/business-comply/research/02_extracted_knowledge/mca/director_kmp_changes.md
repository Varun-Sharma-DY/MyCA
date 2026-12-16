# MCA Appointment, Resignation & Changes in Directors / KMP — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/mca/director_kmp_changes/SOURCES.md`. Cross-referenced from `../dir3_kyc.md` (DIN-deactivation dependency) and `00_master/ENTITY_TYPES.md` §5–7.

## Legal Basis

**Companies Act, 2013 — Section 168** (resignation), **Section 169** (removal), **Section 203** (KMP appointment, read with **Rule 8A**, Companies (Appointment and Remuneration of Managerial Personnel) Rules, 2014). Filed on the **MCA V3 portal**.

## Core Filing Obligation — Form DIR-12 (Current)

Whenever a company **appoints** a new director, accepts a director's **resignation**, effects a director's **removal**, or changes a director's **designation**, or appoints/ceases a **KMP**, it must file **Form DIR-12** within **30 days** of the event. This is the mechanism that actually updates the ROC's director/KMP master-data record for the company.

## DIR-12 vs. DIR-11 — a Critical Distinction (Current)

| Form | Filed by | Effect |
|---|---|---|
| **DIR-12** | The **company** | **Updates the ROC's official master data** — the authoritative record |
| **DIR-11** | The **resigning director**, optionally | A **self-protective** intimation to the ROC that the director has resigned, useful if the company delays or refuses to file DIR-12 — but does **not** itself update the master data |

MyCA should understand DIR-11 as a director's own fallback safeguard, not a substitute for the company's DIR-12 obligation.

## Pre-Appointment Declarations — DIR-2, DIR-8, MBP-1 (Current)

| Form | Purpose | Timing |
|---|---|---|
| **DIR-2** | Written consent to act as director | At appointment |
| **DIR-8** | Declaration of non-disqualification under **Section 164(1)/(2)** — including disclosure of any company where the director triggered a Section 164(2)-type disqualification | At appointment, reappointment, **and at the first board meeting of every financial year** |
| **MBP-1** | Notice of the director's interest under **Section 184** — in companies, firms, body corporates, and associations of individuals (broader scope than DIR-8) | At appointment, and annually at the first board meeting of the year |

**Whether DIR-8/MBP-1 are ROC e-filings or purely internal board-record disclosures** was described inconsistently across sources and not independently, fully reconciled in this pass — flagged as an open question; treat as, at minimum, a mandatory internal board-record requirement, with any ROC-filing component unconfirmed.

## KMP Appointment — Section 203 (Current)

- **Mandatory whole-time Company Secretary**: every listed company, and every other company (public or private) with **paid-up share capital ≥₹10 crore** (Rule 8A) — consistent with, and now independently re-confirmed alongside, `00_master/ENTITY_TYPES.md` §5's existing figure.
- KMP under Section 203 comprises: **Managing Director/CEO/whole-time director, CFO, and Company Secretary** specifically — not every company officer.
- KMP appointment/cessation is notified via **DIR-12**, and for a Company Secretary specifically, also via **Form MR-1**.
- **Penalty for non-compliance**: **₹5 lakh for the company**, **₹50,000 for every defaulting director/KMP**.

## Dependencies on Other Procedures

- **DIR-3 KYC** (`../dir3_kyc.md`, researched in this same task) — a director must hold an **active DIN** to be validly appointed/to sign DIR-12; a deactivated DIN blocks this entire procedure.
- **AOC-4 / MGT-7** (`../aoc4_financial_statements.md`, `../mgt7_annual_return.md`) — the Section 164(2) disqualification trigger (3 consecutive years of non-filing) feeds directly into DIR-8's disclosure obligation and bars a disqualified director from being validly appointed elsewhere.
- **Registered Office/Event-Based Changes** (`../registered_office_event_changes.md`, researched in this same task) — a structurally parallel event-based MCA filing category.

## Professional Escalation

Per `CLAUDE.md` §13:
- Section 164(2) disqualification determinations.
- KMP-applicability boundary questions (e.g., borderline Manager-vs-CEO classifications).
- Complex director-removal disputes involving Section 169 procedural requirements (special notice, opportunity to be heard).

## Sources

See `../../01_raw_sources/mca/director_kmp_changes/SOURCES.md` (20 sources: 8 official/T1–T2, 12 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The DIR-12 30-day timeline, the DIR-11-vs-DIR-12 distinction, and the Section 203/Rule 8A ₹10 crore CS threshold are well-corroborated. The DIR-8/MBP-1 ROC-filing-vs-internal-record status is unresolved. No conflict logged.

## Open Questions

1. **Whether DIR-8/MBP-1 are ROC e-filings or purely internal board records** — the highest-priority item in this file, described inconsistently across sources.
2. DIR-12's exact current fee structure.
3. The precise statutory boundary of "KMP" under Section 203 for borderline roles.
4. Any MCA V3-specific structural changes to DIR-12 itself, beyond general portal-navigation differences from V2.

## Expansion 2026-09-20 — Director appointment, additional/alternate/nominee, resignation, removal, vacancy; DIR-12/DIR-2/DIR-11; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Boundary:** DIN issuance and the triennial DIR-3 KYC are researched in `DIR-3-KYC.md` (`PROC-MCA-004`); director qualification/disqualification/vacation in `Director-Qualification-Vacation-Disqualification.md` (`PROC-MCA-020`); DSC in `MCA-DSC-e-Filing-Prerequisites.md` (`PROC-MCA-027`). This expansion covers the appointment/resignation event workflow only. Sources this pass (CAIRR reproductions, opened): s.152, s.161, s.168 (+ search extracts for s.167, s.169), Rule 12, Rule 15 A&Q Rules.

### Findings
- **Appointment (s.152):** first directors — where the articles are silent, individual subscribers to the memorandum are deemed first directors; otherwise appointed by the company in general meeting; **DIN required** (s.153/154); the **consent to act (DIR-2) is filed with the Registrar within 30 days of appointment**; appointment is reported on **DIR-12 within 30 days**, fee by company class (standard/OPC/small); independent directors require an explanatory statement in the meeting notice; at least two-thirds of directors (excluding independent directors) are liable to retire by rotation, one-third retiring each AGM (longest-serving first); rules for deemed re-appointment on failed vacancy filling. Section 8 and government companies have modified requirements under notifications.
- **Additional director (s.161(1)):** if the articles allow, the Board may appoint an additional director (not a person who failed to be appointed at a general meeting) holding office **until the next AGM or the last date on which the AGM should have been held, whichever is earlier**.
- **Alternate director (s.161(2)):** Board may appoint for a director **absent from India for at least 3 months**; cannot hold office longer than the original director; where replacing an independent director, must satisfy independent-director qualifications.
- **Nominee director (s.161(3)):** appointed by the Board on nomination by an institution under law or agreement, or by government/other entities by reason of shareholding.
- **Casual vacancy (s.161(4)):** Board may fill, subject to the articles, for the remainder of the departing director's term.
- **Resignation (s.168):** written notice to the company; effective on **the later of receipt or the date specified in the notice**; company informs the Registrar in **DIR-12 within 30 days of receipt** (Rule 15; DIR-12 substituted 20 Jan 2023) and posts on its website; the director may also file **DIR-11** with reasons within 30 days; the resigning director remains liable for offences during tenure; if all directors resign/vacate, the promoter (or the Central Government) appoints directors until the company holds an election (as summarised); foreign directors may authorise a resident professional to file.
- **Removal (s.169):** ordinary resolution with reasonable opportunity of being heard; the special-notice requirement and exclusions (e.g., certain directors, independent directors' fixed term, proportional-representation directors) — **not confirmed** → `REQUIRES VERIFICATION`.
- **Vacation (s.167):** office vacates on s.164 disqualification, absence from all Board meetings for 12 months (with or without leave), or contravention of specified provisions (search extract) — detail in PROC-MCA-020.
- **Changes in a director's particulars (Rule 12):** DIR-6 with DIR-7 verification (digitally signed by a practising CA/CS/CMA) within 30 days; director informs the company within 15 days.
- **Still open (unchanged from prior file):** whether DIR-8 (non-disqualification declaration) and MBP-1 (interest disclosure) are e-filed or internal Board records; exact DIR-12 fee; V3-specific DIR-12 changes; KMP boundary.
- **Pending law:** Corporate Laws (Amendment) Bill 2026 (JPC report tabled 3 Aug 2026; not law) — no director-appointment change identified in opened summaries.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** company type (public/private/OPC/small/section 8/listed); event (first director/appointment/additional/alternate/nominee/casual vacancy/resignation/removal); appointee's DIN and DSC; date of appointment/receipt of resignation notice; articles' authorisations; AGM date; original director's absence period; independent-director status; number of directors; rotation count.
**CONDITIONS:** IF appointment → DIN required; DIR-2 consent and DIR-12 within 30 days. IF additional director → term ends at next AGM or last AGM date. IF original director absent from India ≥3 months → alternate appointment possible. IF resignation notice received → DIR-12 within 30 days; effective later of receipt/specified date; website posting; director may file DIR-11. IF all directors resign/vacate → promoter/Central Government appoints. IF removal → ordinary resolution + hearing (special-notice check unverified). Rotation: ≥2/3 rotating (excluding independent); 1/3 retire each AGM.
**OUTPUTS:** action (board/general-meeting approval), forms (DIR-2, DIR-12, DIR-11, MGT-14 where a special resolution is involved), deadlines (30 days), documents (consent, declarations, resolutions, notice), registers update, professional escalation (removal disputes, nominee/alternate structures).

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Director register (name, DIN, category, appointment/resignation dates, rotation status) | Deadlines | MCA-008, MCA-004, MCA-020, MCA-015 | Yes | **Yes** (2/3 rotation, minimum directors) | **Yes** | Yes |
| Articles provisions on additional/alternate/nominee powers | Authority to appoint | MCA-008, MCA-011 | Yes | No | No | Later |
| Independent-director requirement flag | Qualification, alternate rule | MCA-008, MCA-020 | Yes | **Yes** (thresholds per company class) | No | Derived |
| Director absence-from-India periods | Alternate director trigger | MCA-008 | Yes | **Yes** (3 months) | **Yes** | Event log |
| Resignation/removal notices and receipt dates | 30-day clocks | MCA-008 | Yes | No | **Yes** | Event log |
| DSC status of the signatory | Filing ability | MCA-027 | Yes | No | No | Yes |
