# Professional Tax Registration & Enrollment (State-Dependent)

Built from `../../02_extracted_knowledge/professional_tax/pt_registration_enrollment.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. Companion procedure: `PT-Deduction-Returns-Payment.md` (`PROC-PT-002`).

## ⚠️ State-Dependency Warning

PT is a state subject (Article 276, ₹2,500/year cap). This procedure researches **5 representative states** (Maharashtra, Karnataka, West Bengal, Gujarat, Tamil Nadu) as a starting structural sample, not an exhaustive state list.

## Procedure Metadata

- **Procedure ID:** PROC-PT-001 (converts existing `NOT STARTED` placeholder)
- **Procedure name:** Professional Tax Registration & Enrollment
- **Compliance category:** Professional Tax
- **Authority:** State Government (Commercial Taxes/Professional Tax Department, or local municipal body in Tamil Nadu).

## WHAT / WHY

The registration step that precedes ongoing PT deduction/payment: a business register as an **employer/deductor** (to deduct PT from employee salaries) and/or as a **self-liable enrollee** (for its own PT liability as a taxable person) — two distinct registrations in most researched states.

## WHEN (Trigger)

Commencing business/employing staff in a PT-levying state, once wages/liability exceed the state's exemption threshold.

## WHAT INFORMATION IS REQUIRED

State(s) of operation; entity type; employee wage data; local-body jurisdiction (Tamil Nadu).

## WHAT DOCUMENTS ARE REQUIRED

PAN; incorporation/registration proof; address proof; employee list with wages (employer registration).

## HOW — Step-by-Step

1. Identify the state(s) of operation — PT is assessed per state.
2. Determine which registration type(s) apply: self/enrollment (PTEC/Certificate of Enrolment) and/or employer/deductor (PTRC/Certificate of Registration).
3. Register via the state portal (Maharashtra GRAS, Karnataka Commercial Taxes Dept., West Bengal wbprofessiontax.gov.in) or, in Tamil Nadu, the relevant local municipal body.
4. Await certificate issuance.

## WHERE

State-specific portals; Tamil Nadu uses local municipal bodies instead of a state department.

## WHAT HAPPENS AFTER

The business can begin deducting/remitting PT per the companion return/payment procedure.

## WHAT IF SOMETHING GOES WRONG

Registration-stage penalties were not independently confirmed in this pass (see companion procedure for the well-documented return/payment-stage penalty structure).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Multi-state employers reconciling several state PT regimes at once.
- Tamil Nadu's local-body model, where the correct authority depends on municipal jurisdiction.
- Determining whether both registration types are needed for a given entity.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| State-of-operation routing | AUTOMATABLE | Given a business-address/branch-location field — but the logic behind it differs materially per state, requiring a maintainable per-state rule table, not a single formula. |
| Self vs. employer registration-type determination | AUTOMATABLE with PROFESSIONAL JUDGMENT for edge cases | Given entity type and employee-count data. |
| Tamil Nadu local-body identification | PROFESSIONAL JUDGMENT REQUIRED | No single state authority; depends on the specific municipal jurisdiction. |

## MyCA Applicability Connection

### Applicability level

**State-level and, in Tamil Nadu, local-body-level** — PT applicability is fundamentally a per-jurisdiction lookup, not a single national rule.

### Genuine gaps discovered

1. **No structure exists yet for a maintainable, per-state PT rule table** — given only 5 of many PT-levying states are researched here, MyCA needs an extensible schema (state → registration types → thresholds → forms → portal) rather than hardcoded state-specific logic, so additional states can be added incrementally.
2. **Tamil Nadu's local-body model breaks the "state portal" assumption** that holds for the other 4 researched states — MyCA's jurisdiction-lookup logic must accommodate a "local body" jurisdiction type, not just "state."
3. **Registration-stage deadlines/documents are unevenly researched across states** (only Karnataka's 30-day deadline is confirmed) — flag remaining states as REQUIRES VERIFICATION rather than assume parity.
4. Cross-reference: employee wage data is shared across EPF/ESI/PT — should be modeled once as a common per-employee wage field, not duplicated per compliance domain.

## Sources

`../../01_raw_sources/professional_tax/pt_registration_enrollment/SOURCES.md` (3 official/T1–T2, 8 secondary T3–T5; 11 total).

## Verification Status

**PARTIALLY VERIFIED.** Core distinctions SUPPORTED for the 5 researched states; explicitly a partial state-coverage pass. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-13.
- **Source publication/update date:** Karnataka's threshold/structure change effective 1 April 2025; other state figures as currently reported in 2026-dated secondary guides.

## Expansion 2026-09-20 — RULE-EXTRACTION CANDIDATES; Business Profile Gaps; scope note

**Scope note:** Coverage remains 5 states (Maharashtra, Karnataka, West Bengal, Gujarat, Tamil Nadu). Other PT states/UTs (and states with no PT) are NOT researched; nothing here is an India-wide rule. Constitutional cap ₹2,500/person/year (Art. 276) is the only universal element. Primary state PT Acts were not opened in this pass.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** state(s) of operation; employer or self-employed; number of employees with wages above the state exemption; local-body jurisdiction (Tamil Nadu); date liability arose; gender of employee (Maharashtra slabs).
**CONDITIONS (from extracted file):** IF operating in PT-levying state AND has employees above exemption threshold → employer registration (PTRC / Certificate of Registration). IF business/profession/trade in PT state → self enrolment (PTEC / Certificate of Enrolment). IF both employer and self-liable → both registrations (Maharashtra sole-proprietor example). IF Karnataka → register within 30 days of becoming liable. IF Tamil Nadu → register with the relevant local body, not a state department. Other states' registration deadlines: unconfirmed. Exemption thresholds per companion procedure: Maharashtra ₹7,500 (men)/₹25,000 (women), Karnataka ₹25,000 (from 1 Apr 2025), West Bengal ₹10,000, Gujarat ₹12,000.
**OUTPUTS:** registration required (type); deadline (Karnataka only confirmed); authority/portal; escalation for Tamil Nadu jurisdiction and multi-state cases.

### Business-profile gaps
| Missing input | Why | Depends | Entity/state-specific | Onboarding? |
|---|---|---|---|---|
| Employee locations (work-state) per employee | PT is state-of-employment based | PT-001/002, LWF, SE | State-specific | Yes |
| Employee gender | Maharashtra slab | PT-002 | State-specific (Maharashtra) | Payroll-level |
| Employee monthly wages | Slab / exemption | PT-002 | State-specific | Payroll-level |
| Municipal body for TN premises | Authority | PT-001 | State-specific (TN) | Later |
| Existing PT registration numbers | Avoid re-registration | PT-001 | State-specific | Yes |
| Prior-year PT liability (Maharashtra PTRC monthly vs annual) | Cycle | PT-002 | State-specific | Later |
