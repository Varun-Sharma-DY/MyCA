# Apprenticeship: Registration, Contracts, Stipend & Compliance

Built from `../../02_extracted_knowledge/labour/apprenticeship_registration_compliance.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. Converts the existing `NOT STARTED` placeholder `PROC-APPR-001`, broadened beyond its original "NATS Establishment Registration" framing.

## ⚠️ Not Subject to the Labour Codes Transition

The Apprentices Act, 1961 is freestanding — not subsumed by any of the four Labour Codes. See `Labour-Codes-Transition-Status.md` for context on why this procedure is structurally different from the other 9 in this batch.

## Procedure Metadata

- **Procedure ID:** PROC-APPR-001
- **Procedure name:** Apprenticeship — Registration, Contracts, Stipend & Compliance
- **Compliance category:** Labour
- **Authority:** Ministry of Education (NATS) / Ministry of Skill Development and Entrepreneurship (NAPS) — two parallel schemes, split by apprentice category.

## WHAT / WHY

A framework for engaging apprentices, paying a government-part-subsidized monthly stipend, and complying with the Apprentices Act's mandatory-engagement ratio — operated through **two distinct central schemes split by apprentice category**: NATS (graduate/diploma/technician) and NAPS (trade/ITI/fresher).

## WHEN (Trigger)

Establishment decides to (or, at 30+ employees, is mandatorily required to) engage apprentices.

## WHAT INFORMATION IS REQUIRED

Apprentice category (determines NATS vs. NAPS); total workforce strength (for the mandatory-ratio test); stipend payment records; training/attendance records.

## WHAT DOCUMENTS ARE REQUIRED

**Contract of apprenticeship** (executed by apprentice/guardian and employer, registered with the Apprenticeship Adviser within 30 days — confirmed 2026-09-15); training/attendance records; reimbursement claim documentation.

## HOW — Step-by-Step

0. Execute the contract of apprenticeship; submit to the Apprenticeship Adviser for registration (30-day, digital, via portal).
1. **Classify each apprentice**: graduate/diploma/technician → **NATS** (nats.education.gov.in); trade/ITI/fresher/non-technical → **NAPS** (apprenticeshipindia.gov.in).
2. If the establishment has **30+ employees**, compute the mandatory-engagement requirement: **2.5%–15% of total manpower** (including contractual staff), with **≥5% reserved for freshers/skill-certificate holders**.
3. Register the establishment on the relevant portal(s).
4. Post requirements; select/enrol apprentices.
5. Pay the monthly stipend — NATS: ₹9,600 (Technician Vocational) / ₹10,900 (Diploma) / ₹12,300 (Graduate), effective 1 April 2026; NAPS rate not independently confirmed.
6. Record training/attendance.
7. File for government reimbursement: **50%** via DBT (NATS); **25%, capped at ₹1,500/month** (NAPS).

## WHERE

nats.education.gov.in (NATS) or apprenticeshipindia.gov.in (NAPS).

## WHAT HAPPENS AFTER

Apprentice completes training (NATS: 1 year uniform; NAPS: 6 months–2 years by trade); employer receives partial stipend reimbursement.

## WHAT IF SOMETHING GOES WRONG

- **Ratio shortfall**: ₹500 per apprentice-shortfall per month (first 3 months), escalating to ₹1,000/month thereafter until the threshold is met.
- **Stipend non-payment**: disqualification from NATS registration; recovery proceedings under the Apprentices Act, 1961; blacklisting from future government schemes; legal action by apprentices or the Board.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Borderline apprentice-category classification (NATS vs. NAPS) for non-standard qualifications.
- Whether the mandatory ratio applies separately or jointly across NATS/NAPS pools (unresolved).
- Apprentice contract disputes (termination/dispute-resolution mechanics still unresearched).

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Scheme selection (NATS vs. NAPS) | AUTOMATABLE | Given an apprentice-qualification-category field — resolved from an unresolved gap in the prior pass. |
| Mandatory-ratio compliance (2.5%–15%, 30+ employees) | AUTOMATABLE | Given total workforce strength (including contractual staff) and current apprentice count. |
| Stipend/reimbursement computation | AUTOMATABLE for NATS; PARTIALLY AUTOMATABLE for NAPS | NAPS's own wage-band specifics beyond the 25%/₹1,500 cap not independently confirmed. |

## MyCA Applicability Connection

### Applicability level

**Establishment-level** for the mandatory-ratio test (30+ employees); **per-apprentice-category** for scheme routing (NATS vs. NAPS).

### Genuine gaps discovered

1. **The NATS-vs-NAPS scheme boundary is now resolved** — a previously top-flagged gap; MyCA can route apprentices to the correct scheme based on qualification category alone.
2. **The mandatory-apprentice-engagement ratio is now resolved and automatable** — 30-employee trigger, 2.5%–15% band, 5% fresher reservation, and an escalating shortfall penalty are all confirmed.
3. **Whether the ratio applies jointly or separately across NATS/NAPS pools remains unresolved** — a residual gap for establishments engaging both apprentice types simultaneously.
4. **Contract-of-apprenticeship execution/registration mechanics are now resolved** (30-day Adviser registration, digital portal) — MyCA can model this step with confidence; only termination/dispute-resolution mechanics and the half-yearly-return requirement remain genuinely open.

## Sources

`../../01_raw_sources/labour/apprenticeship_registration_compliance/SOURCES.md` (5 official/T1–T2, 16 secondary T3–T5; 21 total).

## Verification Status

**PARTIALLY VERIFIED.** No conflict logged. NATS-vs-NAPS boundary, mandatory-ratio structure, and contract-registration mechanics newly resolved; termination/dispute-resolution mechanics, the half-yearly return, and joint/separate-ratio questions remain open.

## Last Verified

- **Last verified date:** 2026-09-15.
- **Source publication/update date:** NATS stipend rates effective 1 April 2026; ratio/penalty structure as currently reported.
