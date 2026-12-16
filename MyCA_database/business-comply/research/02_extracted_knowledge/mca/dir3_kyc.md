# MCA DIR-3 KYC & Related Annual Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/mca/dir3_kyc/SOURCES.md`.

## ⚠️ Annual Filing Abolished — Now Triennial, Effective 31 March 2026

**This procedure's own name ("annual compliance") is itself now partially outdated terminology** — Director KYC is no longer an annual obligation. Effective **31 March 2026**, via the **Companies (Appointment and Qualification of Directors) Amendment Rules, 2025** (G.S.R. 943(E), dated 31 December 2025), Rule 12A was substituted to require KYC filing **once every third consecutive financial year, by 30 June**, rather than annually. This is confirmed by an **official PIB press release** — the strongest source in this file. Many still-circulating secondary sources describe a "30 September 2026" annual deadline; **these describe the now-superseded regime and must not be applied to FY 2025-26-onward compliance planning.**

## Legal Basis

- **Companies Act, 2013 — Section 153/154** (DIN framework, general context, not independently re-derived here).
- **Companies (Appointment and Qualification of Directors) Rules, 2014 — Rule 12A**, as substituted by the **Companies (Appointment and Qualification of Directors) Amendment Rules, 2025** (G.S.R. 943(E), 31 December 2025, effective 31 March 2026).

## The New Triennial Cadence (Current, from 31 March 2026)

- Every individual holding a DIN as of **31 March** of a financial year must file KYC intimation **once every third consecutive financial year**, by **30 June** of the year following that third year.
- If there is **no change** in KYC particulars, **no filing is required** for the two intermediate financial years within each three-year cycle.
- The mandatory periodic filing is now specifically in **e-form DIR-3-KYC-WEB** (the simplified web-based reconfirmation form), replacing the former dual annual DIR-3-KYC/DIR-3-KYC-WEB requirement.

## The Two Forms — Still Distinct (Current)

| Form | When used |
|---|---|
| **DIR-3 KYC** (full e-form, with attachments) | First-time filing for a new DIN; or whenever KYC particulars (email, mobile, address) have changed since the last filing |
| **DIR-3 KYC-WEB** (simplified web reconfirmation) | The routine triennial reconfirmation where no particulars have changed |

## Mid-Cycle Changes Still Require Prompt Reporting (Current)

Even under the new triennial cadence, **any change in mobile number, email address, or residential address must be reported within 30 days** of the change — the triennial relief applies only to the routine, no-change reconfirmation cycle, not to substantive particulars updates.

## Consequences of Non-Compliance (Current, Mechanism Carried Forward from the Prior Regime)

- **₹5,000 penalty** to reactivate a deactivated DIN.
- **DIN deactivation**: a director with a deactivated DIN **cannot sign any MCA form requiring their digital signature** — directly blocking that director's participation in AOC-4, MGT-7, DIR-12, INC-22, and every other MCA filing this project's `mca` domain covers, a significant cross-procedure dependency.

## The Unresolved Transitional Question

**How the triennial cycle's "first" cycle is counted for a director who last filed under the old annual regime** was not independently, deeply reconciled in this pass. One source states the new regulations apply automatically to previously-annual-compliant directors, with the next filing due "at the conclusion of the current three-year cycle" — but the precise starting point of that cycle for any given director was not established with certainty. **This is flagged as the single most practically important open question in this file**, since it directly determines when any specific director's next filing is due.

## Dependencies on Other Procedures

- **Director/KMP Changes** (`../Director-KMP-Appointment-Resignation-Changes.md`, researched in this same task) — a valid, active DIN is a prerequisite for any director-related filing; DIN deactivation blocks DIR-12 signature capability.
- **AOC-4 / MGT-7** (`../aoc4_financial_statements.md`, `../mgt7_annual_return.md`) — these filings require a director's digital signature, which a deactivated DIN cannot provide.

## Professional Escalation

Per `CLAUDE.md` §13:
- Determining a specific director's individual triennial-cycle due date during this transition period.
- Any DIN-deactivation dispute or reactivation complication.

## Sources

See `../../01_raw_sources/mca/dir3_kyc/SOURCES.md` (16 sources: 6 official/T1–T2, 10 secondary T3–T5, including one source retained explicitly as an example of a now-outdated claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The triennial shift is confirmed by an official PIB press release and corroborated across 8+ independent secondary sources citing the same notification number and date — among the strongest-sourced single findings across this project's MCA research to date. The exact per-director transitional cycle-counting mechanics are not resolved. No conflict logged (the "30 September 2026" sources are treated as outdated, not as a live, credible-source-vs-source conflict, given the unambiguous authority and recency of the PIB confirmation).

## Open Questions

1. **The precise transitional cycle-counting mechanics for directors who last filed under the old annual regime** — the single highest-priority, practically important open item.
2. Whether the ₹5,000 penalty figure itself was changed by the December 2025 amendment or carries forward unchanged.
3. The August 2024 interim Rule 12A amendment's specific content, and how it relates to the current triennial rule.
4. The exhaustive DIR-3-KYC-WEB filing mechanics under the new cadence (beyond the general framework established here).

## Expansion 2026-09-20 — Director KYC / DIN triennial transition; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

Sources this pass (all secondary, opened): TaxUpdate India (DIR-3 KYC due 30 June 2026), TaxGuru (KYC once in 3 years w.e.f. 31 March 2026). MCA notification G.S.R. 943(E) dated 31 Dec 2025 (Companies (Appointment and Qualification of Directors) Amendment Rules, 2025) is cited by both but **not opened**.

### Findings (partly answers open question 1)
- **Cycle:** amended Rule 12A(1): every DIN holder files on or before **30 June of the immediately following every third consecutive financial year** (previously annual by 30 Sept). Only **DIR-3 KYC-Web**; offline forms discontinued (TaxGuru).
- **Applicability test:** directors holding a DIN as of 31 March of the relevant FY; DINs allotted after 31 March begin their cycle the next year (TaxGuru).
- **Transition (reported):** directors who filed KYC for FY 2024-25 under the old annual regime have their next deadline 30 June 2028 (TaxGuru; TaxUpdate says those who filed in Sept 2025 with unchanged details need not file until 2028). Due 30 June 2026 (already passed as of Sept 2026): first-time filers (DIN allotted by 31 Mar 2026, not yet filed), directors whose cycle falls in 2026, deactivated DINs needing reactivation (TaxUpdate).
- **Event-based update:** change in mobile number, email or residential address → separate DIR-3 KYC-Web within 30 days, independent of the cycle (Rule 12A(2), both sources).
- **Consequence:** DIN deactivation on default (cannot sign MCA filings or join new boards); reactivation fee ₹5,000 (TaxUpdate, Treelife via search). TaxGuru says late-fee guidance under the revised framework was "pending" → see conflict `../../05_conflicts_and_review/conflicts/dir3_kyc_transition_and_reactivation_fee.md`.
- MCA has not (per TaxUpdate) issued clarification on all transition scenarios.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** DIN number and allotment date; last DIR-3 KYC filing FY; DIN status (active/deactivated); change events (mobile/email/address) with dates; number of directors; other-company directorships (each director files once per DIN, not per company).
**CONDITIONS:** IF DIN held on 31 March of FY X AND FY X is the third consecutive FY after last filing → due 30 June of FY X+1. IF DIN allotted after 31 March → cycle starts next year. IF last KYC for FY 2024-25 → next due 30 June 2028 (reported). IF change in mobile/email/address → 30 days. IF default → deactivation; reactivation via DIR-3 KYC-Web with ₹5,000 fee (fee status unresolved).
**OUTPUTS:** action DIR-3 KYC-Web; frequency triennial + event-based; deadline; escalation for deactivated DIN/transition ambiguity; downstream: director cannot file/authorise filings (link MCA-008, MCA-020 s.164(2) disqualification, not re-researched).

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Each director's DIN, allotment date, last KYC year | Cycle computation | MCA-004, MCA-008 | Yes (per person) | No | No | Yes |
| DIN status (active/deactivated) | Ability to sign filings | MCA-004 | Yes | No | No | Yes |
| Director contact changes with dates | 30-day event clock | MCA-004 | Yes | No | **Yes** | Event log |
| Non-Indian/foreign director flag | KYC route differences (unresearched) | MCA-004 | Yes | No | No | Later |
