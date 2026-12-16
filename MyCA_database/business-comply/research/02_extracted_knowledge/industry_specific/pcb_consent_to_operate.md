# Pollution Control Board — Consent to Operate (CTO) — Extracted Knowledge

Sources: `../../01_raw_sources/industry_specific/pcb_consent_to_operate/SOURCES.md` ([#]); shared background in `pcb_consent_to_establish.md`. Procedure `PROC-PCB-002`. Confidence: **PARTIALLY VERIFIED**.

## What it is
State Board consent to **operate** (start/continue operations) an industrial plant. The Air Act s.21 speaks of one consent to "establish or operate"; State Boards run it in two stages — **CTE** before establishment and **CTO** before commissioning/operation, with periodic **renewal** of CTO [1][2]. The two-stage naming and forms are State practice (not in the opened statutory text).

## Legal basis
Air Act 1981 s.21 (as amended by the Jan Vishwas Act 2023) [1][2]; Water Act 1974 s.25 (operation/new outlet) and s.27A guidelines (2024 amendment) [6]; MoEFCC white-category exemptions [4]; CPCB categorisation [5].

## Applicability
- **Operating** an industrial plant/process/treatment system that is not on the white-category exempt list (86 sectors, 17 Oct 2025) [4]. Existing plants in an area newly declared as an air pollution control area must apply within the prescribed period (not less than 3 months from the declaration) and are deemed to operate with consent until the application is refused [1].
- **2016 baseline:** "There shall be no necessity of obtaining the Consent to Operate for White category… An intimation to the concerned SPCB/PCC shall suffice" [3] — now overtaken by the Gazette exemptions of 2024–2025 [4], which exempt notified white-category plants from the consent requirement altogether; whether any intimation is still expected is State practice (`REQUIRES VERIFICATION`).

## Validity and renewal
- 2016 CPCB Directions: SPCBs may issue consent for **5 years (Red), 10 years (Orange), 15 years (Green)** [3].
- The Jan Vishwas Act 2023 (Air) and the 2024 Water Amendment (s.27A) authorise Central guidelines on consent **validity periods** binding on State Boards [2][6]; such guidelines were not located → validity `REQUIRES VERIFICATION`.
- Renewal timing (application before expiry), fees and forms: State-specific, not sourced.

## Conditions and enforcement
- Conditions: approved control equipment, running condition, chimney, other Board conditions; Board may vary conditions after hearing; consent transfers with the industry [1].
- Board may cancel consent or refuse further consent for breach of conditions after hearing [1].
- Penalties: Air Act s.37 (₹10,000–₹15 lakh; ₹10,000 per continuing day) for breach of s.22 emission standards or s.31A directions [2]; consent-related penalty provisions under the Water Act as amended (Bill text: imprisonment 1½–6 years for s.25/26 failure) — enactment text unverified [6].

## Prerequisites
CTE (if a new/expanded plant), commissioning, installed pollution control systems consistent with CTE conditions (practice; not sourced).

## Interactions
CTE (`PROC-PCB-001`); factory licence and OSH compliance (`PROC-FAC-*`); hazardous waste and other environmental authorisations (not researched); municipal trade licence (`PROC-TL-001`).

## Professional boundary
Environmental consultants for applications, monitoring reports and compliance with consent conditions.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** sector and category; on white-exempt list (Y/N); CTE granted (date/number); operating status; consent validity dates; State; control equipment; declaration of pollution control area.
**CONDITIONS:** IF plant operates AND not exempt → valid consent to operate required [1][2]. IF category Red/Orange/Green → validity guidance 5/10/15 years (2016 baseline; verify) [3]. IF newly declared pollution control area AND existing plant → apply within prescribed period (≥3 months); deemed consent till refusal [1]. IF conditions breached → cancellation risk [1]. IF white-exempt sector → no consent (verify intimation practice) [4].
**OUTPUTS:** CTO required/exempt; renewal date; SPCB filing; conditions tracker; penalty exposure; escalation.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Operating status and commissioning date | CTO trigger | PCB-002 | Yes | No | **Yes** | Yes |
| Consent number, issue date and validity | Renewal | PCB-002 | Yes | No | No | Yes |
| Category (Red/Orange/Green/White/Blue) | Validity/exemption | PCB-001/002 | Yes | Partly | No | Derived |
| Pollution control equipment and monitoring records | Conditions | PCB-002 | Yes | No | **Yes** | Later |
| State/SPCB | Forms/fees | PCB-002 | Yes | No | No | Yes |

## Open questions (REQUIRES VERIFICATION)
State CTO forms (row's "Form II"), fees and timelines; current validity guidelines (Central s.21A/s.27A); renewal windows; white-category intimation practice; enacted Water Act text; annual environment statement obligations.
