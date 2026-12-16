# Shops & Establishments Registration, Renewals & State-Level Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/labour/shops_establishments_registration/SOURCES.md`. Converts the existing `NOT STARTED` placeholder `PROC-SE-001`, whose own note flagged "State-by-state procedure."

## Legal Basis

State-specific Shops and Establishments Acts (e.g., Maharashtra Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2017; Karnataka Shops and Commercial Establishments Act, 1961; Delhi Shops and Establishments Act, 1954) — no single central Act.

## Applicability

Virtually every commercial establishment (shop, office, restaurant, hotel, and most non-factory commercial premises) in the researched states requires registration — factories are typically separately regulated under the Factories Act (`PROC-FAC-001`, out of scope here per `CLAUDE.md` §16). Employee-count exemption thresholds for very small establishments were not independently confirmed in this pass.

## ⚠️ Third Expansion 2026-09-16 — Four Additional States

| State | Registration validity | Renewal mechanism |
|---|---|---|
| West Bengal | **10 years** (per one source) — but a second official source describes a "renewal application within 30 days after expiry of 3 years," an **internal inconsistency not reconciled** (possibly an interim 3-year step within a 10-year overall cycle) | REQUIRES VERIFICATION on the exact mechanism |
| Gujarat | Historically 5-year renewal — **reportedly moved to LIFETIME validity as of 2025-2026** (single-sourced, internally inconsistent across the aggregated material) | If confirmed, would align Gujarat with the perpetual-model group (Maharashtra/Delhi/Rajasthan/Haryana) — REQUIRES VERIFICATION |
| Kerala | **1 year (annual renewal)** — the shortest cycle of any researched state | Standard annual renewal |
| Punjab | **3-5 years, CATEGORY-DEPENDENT** — the first researched state where renewal cycle varies by establishment category rather than being uniform | REQUIRES VERIFICATION on the exact category-to-cycle mapping |

**General lapse consequence (all states)**: if a certificate remains expired for **more than 6 months**, the establishment may be treated as **UNREGISTERED**, attracting fresh penalties under the Act — a materially important distinction between "late renewal" and "effectively unregistered." A 60-day-before-expiry reminder practice is recommended.

## ⚠️ Central Finding: Renewal Requirements Vary Structurally by State

| State | Registration validity | Renewal mechanism |
|---|---|---|
| Maharashtra (2017 Act) | **Does not expire** | Duty to notify the Labour Department within 30 days of any material change (name, address, nature of business, employer, closure); moved to **auto-renewal via annual self-declaration**. |
| Delhi | **Does not expire** | Same 30-day change-notification duty as Maharashtra. |
| Rajasthan | **Does not expire** | Same pattern. |
| Haryana | **Does not expire** | Same pattern. |
| Karnataka | **Valid 5 years** | Renew 30 days before expiry; moved to a **fully paperless process with Aadhaar-based verification and e-signatures**. |
| Tamil Nadu | **Valid 5 years** | Renew 30 days before expiry; also uses **auto-renewal via annual self-declaration** per one source (a partial overlap with the no-expiry states' mechanism despite having a nominal 5-year validity — flagged as needing reconciliation). |
| Telangana | **Valid 5 years** | Renew 30 days before expiry. |

**This is the single most important applicability-layer finding for this procedure**: unlike EPF/ESI (uniform central rules) or even PT/LWF (state-specific but each state has one internally consistent rule), Shops & Establishments splits states into two structurally different **renewal-model categories** — perpetual-with-change-notification vs. fixed-term-with-renewal — and MyCA's compliance-calendar logic must model both.

## ⚠️ Expansion 2026-09-13 — Working Hours, Weekly Holiday, Leave & Records (task-directed scope broadening)

This section extends the procedure beyond registration/renewal into substantive employment-conditions content, per this batch's explicit task framing.

### Working Hours

Maharashtra, Karnataka, and Delhi are confirmed at **9 hours/day and 48 hours/week**, inclusive of preparatory/finishing work (e.g., opening/closing the shop). **Delhi's spread-over** (the total elapsed period, including rest breaks, within which the daily hours must be completed) is **12 hours for shops** and **10.5 hours for other establishments**. Tamil Nadu, Telangana, Rajasthan, and Haryana's specific figures were not independently confirmed in this pass.

### Weekly Holiday

Every worker must be allowed at least **24 consecutive hours of rest** per week; an establishment may otherwise remain open every day. If a worker is denied their weekly holiday, **compensatory leave must be granted within 2 months.**

### Records

Where opening/closing hours are ordinarily uniform, the employer maintains a register in **Form 'H'**, alongside a separate wages register and leave record in **Form 'I'**. Overtime registers are a frequent labour-inspection focus.

### Penalties (⚠️ second expansion 2026-09-15 — first state-specific figures obtained)

Non-compliance can result in fines and legal action; employers who habitually require overtime without paying the prescribed rate face prosecution exposure. **Tamil Nadu penalty confirmed: up to ₹1,00,000** — the first specific state penalty figure obtained for this procedure. Telangana has a confirmed registration-failure fine whose exact amount was not fully captured (source truncation). Karnataka/Delhi/Maharashtra/Rajasthan/Haryana amounts remain unconfirmed.

### Working-Hours Exception (⚠️ new 2026-09-15)

**Telangana permits IT companies in notified areas to operate 24 hours** via shift rotation — but each individual employee's 9-hour daily limit and weekly-off entitlement remain unchanged; this is an establishment-operating-hours exception, not an individual-working-hours exception.

## Trigger

Commencing business operations at a commercial premises in any of the researched states.

## Frequency

One-off registration, then either: ongoing change-notification duty (no-expiry states) or periodic renewal (5-year-validity states).

## Deadline

- Initial registration: typically required before or shortly after commencing operations (exact statutory window not independently confirmed per state in this pass).
- Change notification (no-expiry states): within 30 days of the triggering change.
- Renewal (5-year-validity states): 30 days before expiry.

## Prerequisites

Business identity/constitution proof; premises address proof.

## Required Documents

PAN; address proof; identity proof of proprietor/partners/directors; business constitution proof (partnership deed/incorporation certificate/etc.); employee details.

## Calculations

Not applicable — S&E registration is not a computed liability.

## Step-by-Step Procedure

1. Determine the state of the commercial premises.
2. Determine whether that state follows the perpetual (Maharashtra/Delhi/Rajasthan/Haryana) or fixed-term (Karnataka/Tamil Nadu/Telangana) renewal model.
3. Register via the state's online portal — e.g., Maharashtra's Aaple Sarkar self-registration portal (the certificate is colloquially known there as the "Gumasta License"); Karnataka's paperless Aadhaar-verified portal.
4. Submit PAN, address proof, identity proof, constitution proof, and employee details.
5. For perpetual-model states: monitor for material changes and notify the Labour Department within 30 days.
6. For fixed-term-model states: track the 5-year expiry and renew 30 days prior.

## Exceptions

Not independently researched in this pass (small-establishment employee-count exemptions were flagged as a gap, not confirmed absent).

## Corrections

The perpetual-model states' 30-day change-notification duty functions as the ongoing correction mechanism for those states; a distinct correction process for the fixed-term-model states was not independently researched.

## Consequences

Not independently researched in this pass for any state — a genuine gap.

## Reconciliation

Not applicable.

## Professional Escalation

Per `CLAUDE.md` §13:
- Multi-state employers needing to track two structurally different renewal models simultaneously.
- Any material change in a perpetual-model state that might trigger the 30-day notification duty but is ambiguous in scope (e.g., a minor address correction vs. a full relocation).

## Sources

`../../01_raw_sources/labour/shops_establishments_registration/SOURCES.md` (5 official/T1–T2 [4 cited-not-fetched, 1 portal], 21 secondary T3–T5; 26 total).

## Verification Status

**PARTIALLY VERIFIED.** The renewal-model distinction and the working-hours/weekly-holiday/records figures are corroborated across multiple independent secondary sources; official bare-Act PDFs are now cited (West Bengal, Gujarat) but not independently fetched/parsed. Now covers **11 states**. Two internal inconsistencies flagged (West Bengal validity, Gujarat renewal-vs-lifetime) rather than silently resolved. Tamil Nadu's penalty figure remains the only fully confirmed state-specific fine.

## Open Questions

1. Employee-count exemption thresholds for very small establishments, per state.
2. Specific penalty fine amounts for Karnataka/Delhi/Maharashtra/Rajasthan/Haryana/West Bengal/Gujarat/Kerala/Punjab, and the exact Telangana registration-failure figure (only Tamil Nadu's ₹1,00,000 figure is fully confirmed).
3. Full fee schedules per state.
4. Tamil Nadu's apparently overlapping "5-year validity" AND "auto-renewal via annual self-declaration" description — unreconciled.
5. **West Bengal's "10-year validity" vs. "3-year renewal-application" internal inconsistency** — new, unreconciled.
6. **Gujarat's "5-year renewal" vs. "lifetime validity as of 2025-2026" internal inconsistency** — new, unreconciled; if the lifetime-validity claim is confirmed, Gujarat would join the perpetual-model state group.
7. Punjab's exact category-to-renewal-cycle mapping (3-5 years, category-dependent) — not itemized.
8. Working-hours/spread-over figures for Tamil Nadu, Rajasthan, Haryana, West Bengal, Gujarat, Kerala, Punjab, and Madhya Pradesh (only Maharashtra/Karnataka/Delhi/Telangana confirmed).
9. Madhya Pradesh's registration/renewal model — not found in this pass despite a dedicated search attempt.
10. Registration requirements/renewal models for states beyond the 11 researched here.

## Update 2026-09-20 — Gujarat resolved (Tier 1)
Gujarat Shops and Establishments (Regulation of Employment and Conditions of Service) Act 2019 (Gujarat Government Gazette Extraordinary, 7 Mar 2019; https://prsindia.org/files/bills_acts/acts_states/gujarat/2019/2019Gujarat4.pdf, opened via pdftotext): s.6 registration within 60 days for establishments (10+ workers); s.6(3) certificate valid until change in ownership or nature of business (no periodic renewal); s.7 intimation for establishments with fewer than 10 workers, registration once workers reach ten, closure intimation within 30 days; s.28 penalty ₹10,000 including fees for no registration; s.29 residual fine up to ₹50,000. This resolves open question 6 above: see `../../05_conflicts_and_review/conflicts/gujarat_shops_establishments_renewal_validity.md`. Rules/fees and post-2019 amendments not checked.
