# FSSAI Renewal — Extracted Knowledge

Sources: `../../01_raw_sources/industry_specific/fssai_renewal/SOURCES.md` ([#]). Procedure `PROC-FSSAI-002`. Confidence: **SUPPORTED** (both the base Regulation and the superseding 2021 Order directly opened as official documents).

## What it is
The renewal regime for an FSSAI registration or licence — a distinct compliance event from `PROC-FSSAI-001`'s initial-application process, governed by Regulation 2.1.7 of the FSS (Licensing and Registration of Food Businesses) Regulations 2011, as **materially modified in practice** by a 2021 FSSAI Order introducing a post-expiry revival window.

## CURRENT RULE — the full renewal timeline [1][2]
| Stage | Rule |
|---|---|
| Validity | 1–5 years, as chosen by the Food Business Operator at application/renewal, subject to fee and condition compliance [1] |
| On-time renewal window | Application (Form A/B, Schedule 2) due **≥30 days before expiry** [1] |
| Late-but-before-expiry | Renewal filed after the 30-day window but **before the expiry date**: late fee of **₹100/day of delay** [1] |
| Pending-order grace | Registration/licence **continues in force** while a timely renewal application awaits a decision, for up to 30 days past expiry for that purpose [1] |
| **Post-expiry revival (CURRENT, per the 2021 Order)** | Renewal still possible for up to **180 days after the original expiry date**: **3× the annual fee** for days 1–90; a further 2× (**total 5×**) for days 91–180 [2] |
| Beyond 180 days | **No renewal permitted** — the FBO must apply for a **fresh** registration/licence (Regulation 2.1.1/2.1.3) to restart the business [1][2] |
| Conduct during the expired-but-not-yet-renewed period | **No business activity permitted**; any business conducted in that window is subject to FSS Act 2006 s.63 penalties [2] |
| Renewal precondition | All due **Annual Returns** must be filed via FoSCoS before a post-expiry renewal is granted [2] |
| Inspection | Accredited food-safety-auditor certificate holders are normally **exempt** from pre-renewal inspection, unless the Designated Officer orders one for recorded reasons [1] |

## HISTORICAL/TRANSITION NOTE — 2011 base text vs. the 2021 Order [1][2]
The **original** Regulation 2.1.7(5) text (2011) provided **no revival mechanism at all**: once a registration/licence expired without a timely renewal application, the FBO simply had to apply afresh. The **2021 FSSAI Order** (29 October 2021) changed this in practice, introducing the 180-day, 3×/5×-fee revival window described above — explicitly framed as an **interim policy**, valid "till the date of implementation/operationalization" of a then-pending Amendment Regulations 2021. Whether those Amendment Regulations were later formally notified (which would convert this from an administrative Order into codified Regulation text) is **not independently confirmed** — `REQUIRES VERIFICATION`. The Order is treated as **currently operative** because live FoSCoS/Food-Safety-Mitra renewal pages continue to describe the same mechanism.

## Interactions
`PROC-FSSAI-001` (initial registration/licence application — this file's companion, covering the fresh-application route both for first-time FBOs and for post-180-day-lapse FBOs); the underlying FSSAI tier (Registration/State Licence/Central Licence, per PROC-FSSAI-001) determines the base annual fee that the 3×/5× multiplier is calculated against.

## Consequences
- Missing the on-time window (but renewing before expiry): ₹100/day late fee.
- Missing the pre-expiry window entirely (registration/licence expires): must revive within 180 days at 3×/5× the annual fee (current rule), or apply completely afresh beyond 180 days.
- Conducting business during any lapse: FSS Act 2006 s.63 penalty exposure.

## Professional boundary
The threshold/timeline tracking itself is fully mechanical; any dispute over Designated Officer inspection orders, or contested penalty proceedings under FSS Act s.63, should go to a food-safety compliance consultant or advocate.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** FSSAI registration/licence expiry date; renewal application filing date; days elapsed since expiry (if any); Annual Return filing status; accredited-auditor-certificate status.
**CONDITIONS:** IF renewal filed ≥30 days before expiry → no late fee [1]. IF renewal filed <30 days before expiry but before the expiry date → ₹100/day late fee [1]. IF renewal not filed before expiry AND days-since-expiry ≤90 → revival possible at 3× annual fee [2]. IF days-since-expiry is 91–180 → revival possible at 5× (cumulative) annual fee [2]. IF days-since-expiry >180 → no renewal; fresh registration/licence required [1][2]. IF business conducted during the expired-unrenewed period → FSS Act s.63 penalty exposure [2]. IF post-expiry renewal sought → all due Annual Returns must be filed first [2].
**OUTPUTS:** renewal compliance-calendar trigger (30-day pre-expiry window); late-fee/revival-fee-multiplier calculator (₹100/day → 3× → 5× → fresh-application-required, by elapsed-days band); business-continuity risk flag (no lawful operation during an unrenewed lapse).

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| FSSAI registration/licence expiry date | Drives the entire renewal-timeline rule set | FSSAI-002, FSSAI-001 | Yes | No | No | Yes (from initial registration) |
| Annual Return filing status | Precondition for post-expiry revival | FSSAI-002 | Yes | No | No | Yes (annual) |
| Days elapsed since expiry (if lapsed) | Determines 3×/5×/fresh-application band | FSSAI-002 | Yes | **Yes** (90/180-day bands) | No | Computed |

## Open questions (REQUIRES VERIFICATION)
Whether the "FSS (Licensing and Registration of Food Businesses) Amendment Regulations, 2021" referenced in the 2021 Order was ever formally notified (converting the interim policy into codified Regulation text); whether the 180-day revival window applies identically to bare Registrations (not just Licences), given the 2011 text's note that the ₹100/day late fee itself does not apply to Registrations; current FSSAI Annual Return form/deadline details (out of scope for this procedure, cross-reference to a future FSSAI Annual Return research item if one is added).
