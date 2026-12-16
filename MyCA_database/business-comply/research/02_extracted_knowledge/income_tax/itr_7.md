# Income Tax Return Filing — ITR-7 (Trusts/Institutions/Political & Special Cases) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/itr_7/SOURCES.md`. Governing-law context cross-referenced from `../itr_1_2_3_4.md`.

## ⚠️ The Most Significant Structural Change in This Batch — RNPO Consolidation

The 1961 Act's scattered charitable/religious-exemption provisions — **Section 10(23C)** (specified institutions), **Section 11/12** (charitable trust exemption), **Section 12A/12AB** (registration) — are **consolidated under the Income-tax Act, 2025 into Part B of Chapter XVII, Sections 332–355**, a single self-contained code under the new term **"Registered Non-Profit Organisation" (RNPO)**. **Every entity with a valid, uncancelled registration under any of the four 1961-Act provisions as of 1 April 2026 automatically becomes an RNPO — no fresh application required.** Consistent with this task's governing AY-2026-27-uses-1961-Act finding (`../itr_1_2_3_4.md`), **the return currently being filed (AY 2026-27) still operates under the 1961-Act Section 10(23C)/11/12/12A/12AB terminology** — RNPO/Sections 332-355 will govern Tax Year 2026-27 onward, filed starting 2027.

## Legal Basis

- **Income-tax Act, 1961 (current for AY 2026-27)** — Section 11/12 (exemption), Section 10(23C) (specified institutions), Section 12A/12AB (registration).
- **Income-tax Act, 2025** — Part B, Chapter XVII, Sections 332–355 (RNPO framework, not yet practically operative for the current filing cycle).
- **CBDT Notification No. 7/2023** — Form 10B/10BB bifurcation, effective AY 2023-24 onward, still current.

## Applicability — Who Files ITR-7

Charitable/religious trusts and institutions claiming Section 11/12 or Section 10(23C) exemption; political parties (Section 13A-adjacent, not deeply researched in this pass — flagged as an open question); and other specified persons with special-case return obligations.

## Normal Business/Entity Returns vs. ITR-7 (Task-Required Distinction)

| | ITR-5/ITR-6 (`../itr_5.md`, `../itr_6.md`) | ITR-7 |
|---|---|---|
| Basis | Ordinary business/entity taxation | A **claimed exemption** (Section 11/12, 10(23C), or political-party status) is the entire premise of the filing |
| Even a company can file ITR-7 | No | **Yes** — a company claiming Section 11 exemption (e.g., a genuinely charitable Section 8 company) files ITR-7, not ITR-6 (cross-referenced from `../itr_6.md`'s own routing test) |

## Registration/Approval Dependency

Exemption eligibility depends on holding a **valid, current registration** under Section 12AB (or the historical 12A, for older registrations not yet migrated) or the relevant Section 10(23C) approval — **without which, Section 11/12 exemption cannot be claimed regardless of the entity's actual charitable activity**. This registration dependency is the single most important prerequisite gate for ITR-7 eligibility — an entity conducting genuinely charitable activity but lacking (or having lost) valid registration cannot claim the exemption and must be taxed as an ordinary entity instead.

## Audit Report — Form 10B vs. Form 10BB (Current, CBDT Notification 7/2023)

| | Form 10B | Form 10BB |
|---|---|---|
| Applies when | Total income before exemption **exceeds ₹5 crore**, OR the trust received **foreign contribution**, OR applied income **outside India** | All other cases (total income ≤₹5 crore, no foreign contribution, no income applied outside India) |
| Disclosure level | Heavier — designed for larger, foreign-facing, or cross-border-active organizations | Lighter |
| Due date | At least **one month before** the ITR-7 due date — typically **30 September 2026** for AY 2026-27 (`REQUIRES VERIFICATION` on the precise current-year date against a primary CBDT circular) |
| UDIN requirement | Both forms require a **Unique Document Identification Number** from the ICAI portal, since both are CA-certified audit reports/certificates |

**When is the audit required at all**: the trust's books must be audited by a Chartered Accountant where **total income before Section 11/12 exemption exceeds the basic exemption limit** (the threshold at which an ordinary taxpayer would owe tax) — i.e., essentially any trust with meaningful gross income is subject to this audit requirement, not merely large ones (Form 10B vs. 10BB then determines which specific report format applies based on the ₹5 crore/foreign-contribution/foreign-application tests above).

## Trust-Specific Schedules and Concepts (Task-Required)

- **Donations**: reporting of donations received, corpus vs. non-corpus classification.
- **Accumulation**: income set aside for future application (subject to specific accumulation-period and Form 10-filing conditions, cross-referenced conceptually — not independently deeply researched to current-year specifics in this pass).
- **Application of income**: the requirement that a specified proportion of income actually be applied toward the trust's charitable/religious objects within the relevant period to retain exemption.
- **Specified violations**: conditions (e.g., Section 13-type violations — benefit to specified persons, non-charitable investment patterns) under which exemption is forfeited, potentially triggering taxation at the maximum marginal rate — not independently, deeply researched to current-year specifics in this pass, flagged as an open question.

## ⚠️ Expansion 2026-09-16 — Registration Mechanics & Political Parties/Electoral Trusts

**Section 12AB Registration Lifecycle (Current, 1961 Act)**: time-limited registration (effective 1 April 2021, replacing perpetual 12A/12AA):
- **Form 10A** — first-time-only registration application.
- **Form 10AB** — subsequent renewal/permanent-registration application.
- **Form 10AC** — the actual registration CERTIFICATE (not an application): **3-year provisional** / **5-year regular** validity; **10-year validity** for trusts whose pre-exemption total income was ≤₹5 crore in each of the 2 preceding tax years.
- Per Section 12A(1)(ac)(ii), most existing registrations require renewal **6 months before 31 March 2026** — directly relevant to current (AY 2026-27) filers.
- **New-Act registration provision**: single-sourced evidence suggests **Section 332** specifically (within the already-confirmed 332-355 RNPO range) governs registration/its 10-year validity — plausible given its position at the start of the consolidated code, but not independently cross-verified; treat as `REQUIRES VERIFICATION`.

**Political Parties — Section 13A (Current, 1961 Act, RESOLVES Open Question #1)**: exempts income from house property, other sources, capital gains, and voluntary contributions, conditional on: (a) books of account enabling income computation; (b) a record of each voluntary contribution >₹20,000 including donor name/address; (c) CA-audited accounts; (d) reporting contributions >₹20,000 to the Election Commission. **Return filing remains mandatory** despite 100% exemption if pre-exemption income exceeds the basic exemption limit. **⚠️ Historical flag**: the donor-identity exception for contributions via **electoral bonds** describes a scheme the **Supreme Court struck down as unconstitutional in February 2024** — this is historical context, not a currently operative exemption route, and must not be presented as current law.

**Electoral Trusts — Section 13B**: exempts voluntary-contribution income conditional on distributing **95%+ of contributions received (plus prior-year opening surplus) to registered political parties within the same year**. **Rule 289 of the Draft IT Rules 2026** succeeds the 1961 Act's Rule 17CA, capping administrative expenses at **5% of total contributions**, subject to **₹5,00,000 (first year)** / **₹3,00,000 (subsequent years)** absolute caps.

**Form 24A**: searched for but not confirmed/detailed — remains an open question.

## Filing/Revised/Updated/Belated Returns

Follows the same Section 139 framework (current for AY 2026-27) documented in `../itr_1_2_3_4.md` — not independently re-derived here.

## Dependencies on Other Procedures

- **ITR-6** (`../itr_6.md`, researched in this same task) — the routing boundary for companies claiming Section 11 exemption.
- **Tax Audit** (`../tax_audit.md`, researched in this same task) — the general Section 44AB framework is distinct from, but conceptually adjacent to, the trust-specific Form 10B/10BB audit requirement (a trust audit is triggered by the income-before-exemption threshold, not the Section 44AB turnover threshold).
- **Non-Profit & Foreign Contribution Compliance** (flagged in `PROCEDURE_CATEGORIES.md` category 23, this project's own scaffolding) — 12A/12AB registration itself, and FCRA (a wholly separate Ministry-of-Home-Affairs-administered regime for foreign contributions), are cross-referenced conceptually, not independently researched here.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any Section 12AB registration-validity determination as a prerequisite to claiming exemption.
- Form 10B-vs-10BB classification for a specific trust.
- Any Section 13-type violation risk assessment.
- Accumulation-of-income and application-of-income computations.
- Political-party-specific ITR-7 obligations (not deeply researched in this pass).

## Sources

See `../../01_raw_sources/income_tax/itr_7/SOURCES.md` (26 sources: 6 official/T1–T2, 20 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The RNPO consolidation and Form 10B/10BB current framework are well-corroborated, including one detailed CA-practitioner mapping article and one ICAI-affiliated study document. **⚠️ Expanded 2026-09-16**: Section 12AB registration lifecycle (Forms 10A/10AB/10AC) and Section 13A/13B (political parties/electoral trusts) now documented — resolving prior Open Question #1. The electoral-bonds historical note is flagged to prevent stale-law presentation. No conflict logged.

## Open Questions

1. ~~Political-party-specific ITR-7 provisions (Section 13A successor)~~ — **RESOLVED 2026-09-16**: Section 13A (current, 1961 Act) documented in full; new-Act successor number not yet identified (new open item, see #6).
2. The precise current-year Form 10B/10BB due date, against a primary CBDT circular.
3. "Specified violations" (Section 13-type) current-year specifics.
4. Forms 10BD/10BE (donation-reporting, noted in passing) — not independently researched.
5. Whether the RNPO consolidation changes the substance of any exemption condition, or is purely a recodification — not verified clause-by-clause.
6. **New (2026-09-16)**: the exact new-Act section for registration (Section 332 claimed, single-sourced); Section 13A/13B's own new-Act successor numbers; Form 24A's exact purpose/applicability; Election Commission reporting procedural mechanics.
