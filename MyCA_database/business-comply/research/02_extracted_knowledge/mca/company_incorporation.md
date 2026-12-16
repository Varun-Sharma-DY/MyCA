# MCA Company Incorporation & Post-Incorporation Compliance (SPICe+) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/mca/company_incorporation/SOURCES.md`.

## ⚠️ The First "Origin" Procedure in This Domain

Every other `mca`-domain procedure researched in this project assumes a company already exists. This file documents the event that creates it — and because SPICe+ bundles ten government services into one application, it is naturally the index into several sibling procedures rather than a fully self-contained one.

## Legal Basis

Companies Act, 2013 incorporation provisions (Sections 3, 4, 7), filed via **SPICe+** (Simplified Proforma for Incorporating Company Electronically Plus) on **MCA V3**.

## SPICe+ Structure — Part A and Part B (Current)

| Part | Purpose | Timing |
|---|---|---|
| **Part A** | Name reservation | Reserved name valid **20 days** |
| **Part B** | Incorporation itself | Must be filed within the 20-day Part A window |

## Linked Forms Filed With Part B (Current)

| Form | Purpose |
|---|---|
| **AGILE-PRO-S** | GST, EPFO, ESIC, Professional Tax, and bank-account-opening applications — **mandatory** with every Part B filing |
| **e-MOA / e-AOA** | Electronic constitutional documents |
| **INC-9** | Declaration by first subscribers/directors |

**Ten services in one application**: name reservation, incorporation, DIN, PAN, TAN, GSTIN, EPFO, ESIC, Professional Tax (state-dependent), and bank account opening.

## PAN/TAN Issuance — a Distinctive Mechanism (Current)

**PAN and TAN are printed directly on the Certificate of Incorporation itself** — no separate PAN/TAN certificates are issued. This is a materially different mechanism from every other entity type this project's income-tax domain has documented, where PAN/TAN are obtained through separate applications. MyCA should not expect a company to produce a standalone PAN card/allotment letter the way an individual or proprietorship would.

## Post-COI Service Timelines (Current)

| Service | Typical timeline |
|---|---|
| Certificate of Incorporation | 7–10 working days (documents in order) |
| GSTIN (if opted via AGILE-PRO-S) | 7–10 working days after COI |
| EPFO / ESIC registration numbers | 1–3 working days after COI |
| Bank account | Not instantaneous — the empanelled bank is notified digitally and separately contacts the company for video KYC |

## The Post-Incorporation Compliance Calendar (Cross-Referenced, Not Independently Re-Derived)

This file assembles the calendar by pointing to sibling procedures already researched in this project, rather than re-deriving each obligation:

| Obligation | Cross-reference |
|---|---|
| First auditor appointment, within 30 days | `../auditor_appointment_resignation_adt.md` |
| Commencement-of-business declaration, within 180 days | `../commencement_of_business_inc20a.md` (researched in this same task) |
| First board meeting | `../board_general_meetings.md` |
| Statutory registers | `../statutory_registers_records.md` |
| Share certificates within 2 months (Section 56) | Not independently researched in this pass — flagged as an open item |

## Section 8 and OPC Incorporation Nuances (Cross-Referenced)

A Section 8 licence is generated **as part of** the same SPICe+ incorporation for a charitable-objects company — see `../section8_company_registration_conversion.md`. OPC-specific SPICe+ nuances were not independently re-derived here.

## Dependencies on Other Procedures

- **Commencement of Business** (`../commencement_of_business_inc20a.md`, researched in this same task) — the immediate next mandatory step for a company with share capital.
- **Registered Office** (`../registered_office_event_changes.md`) — established at incorporation.
- **Director/KMP Changes** (`../director_kmp_changes.md`) — first directors' DINs are obtained through this same process.
- **Auditor Appointment** (`../auditor_appointment_resignation_adt.md`) — the 30-day first-auditor clock starts at incorporation.
- **Share Allotment** (`../share_allotment_private_placement_pas.md`) — the subscribers' initial shares are the company's first allotment.
- **Section 8 Company** (`../section8_company_registration_conversion.md`) — the fresh-incorporation route for charitable-objects companies.

## Professional Escalation

Per `CLAUDE.md` §13:
- Object-clause drafting to avoid RUN/SPICe+ rejection.
- Foreign-subscriber/foreign-director documentation (apostille/notarization).
- Complex capital-structure or multiple-subscriber-class incorporations.

## Sources

See `../../01_raw_sources/mca/company_incorporation/SOURCES.md` (11 sources: 5 official/T1–T2, 6 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The SPICe+ Part A/Part B structure, the linked-forms bundle, and the PAN/TAN-on-COI mechanism are well-corroborated. The full fee structure and an independently-researched post-incorporation calendar are not established (the calendar here is assembled by cross-reference). No conflict logged.

## Open Questions

1. The complete SPICe+ fee structure by authorized-capital slab and state-varying stamp duty.
2. Section 56's 2-month share-certificate-issuance requirement — identified but not independently researched.
3. Foreign-subscriber/foreign-director documentation requirements.
4. Common rejection reasons, exhaustively catalogued.
5. INC-9's exact current content and Rule reference.

## Expansion 2026-09-20 — Post-registration compliance sequencing (startup / new company); RULE-EXTRACTION CANDIDATES; Business Profile Gaps

Applies to the post-incorporation compliance chain across this procedure and `PROC-MCA-019` (INC-20A). Sources this pass: s.56(4) (CAIRR, opened), s.96 (CAIRR, opened), s.248 (TaxGuru, opened), Rule 2(1)(c) Deposit Rules (CAIRR, opened), INC-20A penalty search extracts. Startup India DPIIT recognition is a **separate procedure** (`PROC-DPIIT-001`, NOT STARTED) and is not covered here.

### Findings
- **Commencement declaration (INC-20A):** s.10A — 180 days from incorporation for companies with share capital incorporated on or after 2 Nov 2018; penalty ₹50,000 (company) and ₹1,000/day per officer capped ₹1 lakh (already in `PROC-MCA-019`; re-corroborated by search extracts, not primary text).
- **Strike-off consequence:** s.248(1) lets the Registrar initiate removal where a company has not commenced business within one year of incorporation, or has carried on no business for the two preceding financial years without dormant status (TaxGuru summary, opened). Also cited: subscribers not paying up within 180 days. So INC-20A default and non-commencement feed the STK-1 risk (reconciliation flagged as open in `PROC-MCA-019`).
- **Share certificates:** s.56(4) — certificates on incorporation/allotment within 2 months (CAIRR, opened) — closes the open item "Section 56's 2-month share-certificate requirement" in `company_incorporation.md`.
- **First AGM:** s.96 — within 9 months from close of the first financial year; no AGM needed in the year of incorporation if the first AGM falls within that window (CAIRR, opened). OPCs are excluded from s.96.
- **Startup funding via convertible notes:** Deposit Rules Rule 2(1)(c)(xviii) — convertible notes ≥₹25 lakh, single tranche, converted/repaid within 5 years are not "deposits" (CAIRR, opened) — see `PROC-MCA-017`.
- **Items identified but NOT researched in this pass (do not encode):** first board meeting timing; first auditor appointment (30 days, in `PROC-AUDIT-001`, secondary); ADT-1; DIR-2/MBP-1/DIR-8; INC-22A active-company tagging; bank account opening; GST/Shops/PT registrations (see their procedures).
- **Pending law:** Corporate Laws (Amendment) Bill 2026 (JPC report tabled 3 Aug 2026; not law) — proposes widening "small company" limits to ₹20 crore paid-up capital / ₹200 crore turnover (from ₹10 crore/₹100 crore) per PRS summary; relevant to small-company exemptions but NOT current law.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** date of incorporation; company type (private/public/OPC/section 8/small); has share capital (Y/N); incorporated on/after 2 Nov 2018; date of INC-20A filing; first financial year-end; commencement of business date; share-subscription payment status; shares issued (date).
**CONDITIONS:** IF company has share capital AND incorporated ≥2 Nov 2018 → INC-20A due 180 days from incorporation (s.10A). IF INC-20A not filed → penalty (₹50,000; ₹1,000/day/officer, cap ₹1 lakh). IF no commencement within 1 year → STK-1 exposure (s.248(1)). IF first FY closed → first AGM due within 9 months (not OPC). IF shares allotted at incorporation → certificates within 2 months (s.56(4)). IF convertible-note funding ≥₹25 lakh single tranche ≤5 years → outside "deposit" definition.
**OUTPUTS:** INC-20A filing and deadline; first-AGM deadline; certificate deadline; strike-off risk flag; escalation for strike-off notices.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Incorporation date and first FY end | Anchors 180-day/9-month clocks | MCA-018/019, MCA-015 | Yes | No | No | Yes |
| Share capital company (Y/N) and subscription payment date | INC-20A scope | MCA-019 | Yes | No | No | Yes |
| Business commencement date | s.248(1) one-year ground | MCA-019/005 | Yes | No | No | Yes |
| Startup funding instruments (convertible notes ≥₹25 lakh) | Deposit exemption | MCA-017 | Yes | **Yes** | **Yes** | Later |
| Whether DPIIT-recognised (future PROC-DPIIT-001) | Startup-specific reliefs (unresearched) | DPIIT, MCA-017 | Yes | No | No | Later |
