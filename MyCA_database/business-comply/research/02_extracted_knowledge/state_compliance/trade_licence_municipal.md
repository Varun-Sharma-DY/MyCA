# Municipal Trade Licence — Extracted Knowledge

Sources: `../../01_raw_sources/state_compliance/trade_licence_municipal/SOURCES.md` ([#]). Procedure `PROC-TL-001`. Confidence: **PARTIALLY VERIFIED (LOW)** — commentary only; municipal law is city/State-specific and was not opened.

## What it is
A licence from the **local municipal body** permitting a specified trade/business at specific premises within its area, typically to regulate health, safety and nuisance. **State-dependent and municipality-dependent** — there is no national rule; do not generalise one city's rule to India.

## Legal basis (illustrative, not exhaustive)
Each State's Municipal Corporation Act has its own licensing section, fee formula and renewal calendar [2] — examples cited: Mumbai Municipal Corporation Act 1888 (Maharashtra), Kolkata Municipal Corporation Act 1980 (West Bengal), Karnataka Municipal Corporations Act 1976 [2]. Delhi (MCD), Bengaluru (BBMP) and others follow their own Acts/bye-laws (not opened).

## Distinctions
| Instrument | Authority | Nature |
|---|---|---|
| **Trade licence** | Municipal corporation/council | Premises/trade regulation under municipal law |
| **Shops & Establishments registration** | State labour department | Employment conditions (`PROC-SE-001`) |
| **FSSAI licence/registration** | FSSAI/State food authority | Food safety (`PROC-FSSAI-001`) |
| Health trade licence | Municipal health department (varies) | Food/hotel/health-related trades [2] |
| Fire NOC, pollution consents | Fire dept., PCB | Separate (`PROC-FIRE-001`, `PROC-PCB-001/002`) |

## Who needs it (as reported)
Shops, factories, restaurants, offices, clinics and warehouses operating within a municipal area [2]; types described: industrial, shops, food establishments [1]. Whether small offices/home-based businesses or areas outside municipal limits are exempt is **not verified**.

## Process (generic, as reported)
1. Identify the municipal authority and licence category for the trade and premises.
2. Apply online (most corporations) or offline: municipal website → Trade License → form → upload documents → pay fee → application ID [1].
3. Inspection/approval (7–15 days in metros, up to 30 days elsewhere) [1]; certificate issued.
4. Display licence; renew annually (see below).

## Eligibility/documents [1][2]
Applicant 18+, no criminal record, lawful business; address/ID/PAN; property ownership or lease documents; NOC from landlord for rented premises; NOC from pollution board and neighbours where applicable; layout plan; property tax receipt, GST certificate/business registration proof and photographs (search extract).

## Validity and renewal [1][2]
Validity typically one year; renewal often in a 1 Jan–31 Mar window, with the renewal application due within 30 days before expiry (generalisation; varies by city) [1][2]. Late renewal → penalty and possible closure [1].

## Fees (indicative, city-specific, unverified)
Delhi MCD ₹500–₹50,000 by category; Mumbai BMC from ₹250; Bengaluru BBMP from ₹500 [2].

## Reported recent change
Delhi Police NOC no longer a precondition for health trade licences (hotels, restaurants, gaming parlours, auditoriums, amusement parks, swimming pools) from 24 Jun 2025 [2] — single secondary source.

## Consequences
Operating without a valid licence → municipal penalty, sealing/closure risk; other licences (bank account, FSSAI) may need the trade licence as supporting proof (practice).

## Professional boundary
Local-body practice varies; use a local consultant for fee categories, health trade licences, fire/pollution prerequisites and inspections.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** premises address (municipality, State); trade category; business type; premises ownership (owned/rented); landlord NOC; employees; food/health-related flag; existing licence number/date/expiry; other licences held.
**CONDITIONS:** IF business operates at premises within a municipal area AND trade is covered by that municipality's licensing schedule → trade licence required (municipality-specific). IF rented premises → landlord NOC. IF food/health trade → health trade licence rules apply (city-specific). IF licence valid → renew annually within city calendar (commonly by 31 Mar; verify per city). IF outside municipal limits (panchayat area) → local rules (unresearched).
**OUTPUTS:** licence required (Y/N/verify); documents; renewal date; fee (city rule table); escalation for health/fire/pollution prerequisites.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Premises address with municipality and ward | Authority and rules | TL-001, SE-001, PT-001, LWF-001 | Yes | No | No | Yes |
| Trade category (municipal schedule) | Licence class and fee | TL-001 | Yes | No | No | Yes |
| Premises ownership/lease and landlord NOC | Documents | TL-001 | Yes | No | No | Later |
| Existing licence details (number, issue/expiry dates, fee paid) | Renewal calendar | TL-001 | Yes | No | **Yes** | Yes |
| Food/health/fire/pollution-related activity flags | Prerequisite licences | TL-001, FSSAI-001, FIRE-001, PCB-001 | Yes | Partly | No | Yes |

## Open questions (REQUIRES VERIFICATION)
Municipal Acts and bye-laws; exemptions; fee schedules; renewal calendars per city; penalties; interplay with Shops & Establishments and FSSAI; whether some cities have discontinued trade licences for certain categories; municipal portal workflows.
