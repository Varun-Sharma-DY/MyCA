# Shops & Establishments Registration, Renewals & State-Level Compliance

Built from `../../02_extracted_knowledge/labour/shops_establishments_registration.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-SE-001 (converts existing `NOT STARTED` placeholder)
- **Procedure name:** Shops & Establishments Registration, Renewals & State-Level Compliance
- **Compliance category:** Labour (Shops & Establishments, Factories Act, Contract Labour Act, Apprentices Act, Labour Welfare Fund)
- **Authority:** State Labour Department (state-specific).

## WHAT / WHY

Registration of a commercial premises (shop, office, or similar establishment) under the relevant state's Shops and Establishments Act — a near-universal requirement for any non-factory business premises.

## WHEN (Trigger)

Commencing business operations at a commercial premises.

## WHAT INFORMATION IS REQUIRED

State/location of the premises (determines which renewal model applies); business constitution; employee details.

## WHAT DOCUMENTS ARE REQUIRED

PAN; address proof; identity proof of proprietor/partners/directors; constitution proof; employee details.

## HOW — Step-by-Step

1. Identify the state of the premises and its renewal model (perpetual vs. 5-year fixed-term — see below).
2. Register via the state's online portal (e.g., Maharashtra's Aaple Sarkar; Karnataka's paperless Aadhaar-based portal).
3. Submit the required documents.
4. **Perpetual-model states** (Maharashtra, Delhi, Rajasthan, Haryana; possibly Gujarat as of 2025-2026, REQUIRES VERIFICATION): monitor for material changes and notify within 30 days; no expiry.
5. **Fixed-term-model states** (Karnataka, Tamil Nadu, Telangana; West Bengal 10 years per one source; Punjab 3-5 years by category): track the applicable validity and renew before expiry.
6. **Kerala**: annual renewal (1-year validity) — the shortest cycle of any researched state.
7. **All states**: if the certificate lapses more than 6 months past expiry, the establishment may be treated as UNREGISTERED, attracting fresh penalties — renew at least 60 days before expiry.

## WHERE

State Labour Department online portals (state-specific).

## WHAT HAPPENS AFTER

The establishment holds a valid registration certificate (in Maharashtra, colloquially the "Gumasta License") required for various downstream purposes (e.g., opening a current bank account, applying for other licenses).

## ⚠️ Expansion 2026-09-13 — Working Hours, Weekly Holiday, Leave & Records

- **Working hours**: 9 hours/day, 48 hours/week (Maharashtra, Karnataka, Delhi confirmed) — inclusive of preparatory/finishing work. **Delhi spread-over**: 12 hours (shops) / 10.5 hours (other establishments).
- **Weekly holiday**: at least 24 consecutive hours' rest; denied rest requires compensatory leave within 2 months.
- **Records**: Form 'H' (opening/closing hours register, where uniform), Form 'I' (wages/leave record). Overtime registers are a frequent inspection focus.
- Tamil Nadu/Telangana/Rajasthan/Haryana's specific working-hours figures not independently confirmed.

## WHAT IF SOMETHING GOES WRONG

Non-compliance (registration or working-hours/leave/records) risks fines and prosecution exposure (specifically for habitual unpaid-overtime violations). **⚠️ Second expansion 2026-09-15**: Tamil Nadu's penalty is confirmed at up to ₹1,00,000; Telangana has a confirmed registration-failure fine of unconfirmed exact amount. Karnataka/Delhi/Maharashtra/Rajasthan/Haryana amounts remain unconfirmed — do not assume a specific figure for those states.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Multi-state employers tracking two structurally different renewal models simultaneously.
- Ambiguous "material change" determinations in perpetual-model states.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| State-of-premises renewal-model determination | AUTOMATABLE | Given a maintained state→renewal-model lookup table (perpetual vs. 5-year). |
| 30-day change-notification deadline tracking | AUTOMATABLE | Given a "material change" event trigger — though what counts as material may need professional judgment at the margins. |
| Renewal deadline tracking (5-year/10-year/annual/category-dependent) | AUTOMATABLE, with PROFESSIONAL JUDGMENT for Punjab's category mapping | Genuinely different cycles per state — not a single formula. |
| 6-month-lapse "treated as unregistered" risk flagging | AUTOMATABLE | Given expiry date and current date. |
| Working-hours/spread-over compliance tracking | AUTOMATABLE for the 3 confirmed states (Maharashtra/Karnataka/Delhi) | Given per-employee shift-timing data. |
| Weekly-holiday and compensatory-leave tracking | AUTOMATABLE | Given attendance/roster data per employee. |

## MyCA Applicability Connection

### Applicability level

**State-level**, with a **binary renewal-model split** (perpetual-with-notification vs. fixed-term-with-renewal) that is structurally distinct from every other state-dependent procedure in this batch (PT has cycle-type variation but no perpetual/fixed-term split; LWF is simply present-or-absent per state).

### Genuine gaps discovered

1. **No structure models the perpetual-vs-fixed-term renewal distinction** — this needs its own dedicated field in MyCA's compliance-calendar engine, separate from the simple "recurring deadline" pattern used elsewhere.
2. **Specific penalty fine amounts remain unresearched for most states** — only Tamil Nadu's ₹1,00,000 figure is fully confirmed; the general "6-month lapse = unregistered" consequence is now confirmed as a cross-state pattern.
3. **Small-establishment exemption thresholds are unresearched** — MyCA should not assume every commercial premises needs registration without further verification.
4. **Working-hours/spread-over data remains confirmed for only 4 of 11 states** (Maharashtra, Karnataka, Delhi, Telangana) — the 7 newly/previously-added states (Tamil Nadu, Rajasthan, Haryana, West Bengal, Gujarat, Kerala, Punjab) remain open on this specific dimension even where their renewal model is now known.
5. **Two internal inconsistencies in the renewal-model data require professional verification before use**: West Bengal (10-year vs. 3-year-renewal-application) and Gujarat (5-year vs. lifetime-validity) — MyCA should flag these states' renewal cycle as REQUIRES VERIFICATION rather than pick one figure.
6. Cross-reference: business constitution/identity documents are shared with several other registration procedures already documented in `ENTITY_TYPES.md`/`REGISTRATION_UNIVERSE.md` — reuse rather than duplicate that document-collection pattern.

## Sources

`../../01_raw_sources/labour/shops_establishments_registration/SOURCES.md` (5 official/T1–T2, 21 secondary T3–T5; 26 total).

## Verification Status

**PARTIALLY VERIFIED.** The renewal-model distinction, working-hours/leave/records figures, and Tamil Nadu's penalty figure are corroborated across multiple sources; now covers 11 states, up from 7. Two internal inconsistencies (West Bengal, Gujarat) flagged rather than silently resolved. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Maharashtra's 2017 Act (perpetual model); current 2026-dated secondary guides for other states.

## Expansion 2026-09-20 — Gujarat resolved; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Gujarat correction (Tier 1 opened):** Gujarat Shops and Establishments (Regulation of Employment and Conditions of Service) Act 2019 (Gazette 7 Mar 2019): registration required for establishments with 10+ workers within 60 days of commencement (s.6); certificate valid until change in ownership/nature of business — no periodic renewal (s.6(3)); establishments with fewer than 10 workers give an online *intimation* within 60 days (s.7) and must register once workers reach ten; closure intimation within 30 days; penalty for running without registration ₹10,000 including fees (s.28), residual fine up to ₹50,000 (s.29). Gujarat therefore belongs to the perpetual-validity group and the earlier "5-year vs lifetime" inconsistency is RESOLVED (`../../05_conflicts_and_review/conflicts/gujarat_shops_establishments_renewal_validity.md`). Step 4 above should list Gujarat as perpetual, with worker-count-based registration vs intimation. Later Gujarat amendments/rules not checked. Other states' registration thresholds, timelines and fines remain as recorded above; they must not be generalised to India.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** state of each premises; establishment type (shop/commercial/other); number of workers per premises; commencement date; registration certificate date/validity; change in ownership/nature; closure date.
**CONDITIONS (each state-specific; source = extracted file / Gujarat Act):** IF state in perpetual group (Maharashtra, Delhi, Rajasthan, Haryana, Gujarat-2019-Act) → no renewal; monitor change events (30-day notification in the states recorded). IF state in fixed-term group (Karnataka, Tamil Nadu, Telangana, West Bengal, Punjab) → renew before expiry. IF Kerala → annual renewal. IF Gujarat AND workers ≥10 → registration within 60 days; IF workers <10 → intimation within 60 days; IF workers later reach 10 → registration. IF certificate lapsed >6 months → treated as unregistered (as recorded; state-level verification pending). Registration is per premises, per state.
**OUTPUTS:** registration/intimation required; renewal date; change-notification deadline; records (Form H / Form I etc. as recorded); escalation for multi-state or ambiguous "material change".

### Business-profile gaps
| Missing input | Why | Depends | Entity/state-specific | Onboarding? |
|---|---|---|---|---|
| Premises list with state and city (per premises) | Registration is per premises/state | SE, PT, LWF | State-specific | Yes |
| Workers per premises (current and history) | Gujarat 10-worker split; thresholds in other states | SE, LWF, ESIC, EPFO | State-specific | Yes |
| Establishment type (shop/commercial/office/other) | Applicability, Kerala rate split | SE, LWF | State-specific | Yes |
| Date of commencement per premises | 60-day / 30-day clocks | SE | State-specific | Yes |
| Registration certificate number and expiry per premises | Renewal tracking | SE | State-specific | Yes |
