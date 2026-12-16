# Cooperative Society Registration (Multi-State) — Extracted Knowledge

Sources: `../../01_raw_sources/other/cooperative_society_registration_msc/SOURCES.md` ([#]). Procedure `PROC-ENTFORM-012`. Confidence: **SUPPORTED** for ss.6–7 (full text opened); s.9 body-corporate text `REQUIRES VERIFICATION`.

## What it is
Registration of a **multi-state cooperative society** (operating in more than one state) with the **Central Registrar of Cooperative Societies (CRCS)**, Ministry of Cooperation, under the Multi-State Cooperative Societies Act 2002. This is a distinct route from state-level cooperative society registration (not researched here) — the defining test is that the society's **objects serve members' interests in more than one state** [3].

## Who may apply, and the membership-composition tests (s.6) [2]
Application is made to the Central Registrar in the prescribed form, accompanied by **4 copies of the proposed bye-laws**. The signing/minimum-membership requirement depends on the society's composition:
| Composition | Minimum signing requirement |
|---|---|
| All members are individuals | At least **50 persons from each** of the states concerned |
| All members are cooperative societies | Authorised representatives of at least **5 such societies**, not all registered in the same state |
| Members include another multi-state cooperative society plus other cooperative societies | Representatives of each such society; at least **2** must not be registered in the same state |
| Mixed individual and cooperative-society members | At least **50 individuals from each of 2+ states**, AND at least **1 cooperative society from each of 2+ states, or 1 multi-state cooperative society** |

## Registration decision (s.7) [3]
The Central Registrar registers the society and its bye-laws if satisfied that:
1. the application complies with the Act and rules;
2. the proposed society's objects are to serve members' interests **in more than one state** (the core multi-state test);
3. the bye-laws provide for social and economic betterment of members through **self-help and mutual aid** in accordance with cooperative principles; and
4. the bye-laws are not contrary to the Act or rules.

**Timeline:** the application must be **disposed of within 4 months** of receipt. A refusal must be communicated, with reasons, within that same 4-month window, and only after giving the applicants a reasonable hearing opportunity. **Deemed-registration rule:** if the Central Registrar neither registers nor communicates a refusal within 4 months, the application is **deemed accepted**, and a registration certificate must issue.

## Body corporate status (s.9)
Heading confirms the registered society becomes a body corporate — full operative text (perpetual succession, common seal, capacity to sue/be sued, etc.) not independently re-verified this pass; `REQUIRES VERIFICATION`.

## Process (statutory chain)
1. Confirm the multi-state test is met (members/objects span >1 state) and identify the applicable s.6 membership-composition category.
2. Draft bye-laws satisfying the s.7 betterment/cooperative-principles and Act-compliance tests.
3. File the application with the Central Registrar (Form I per the MSCS Rules 2002), with 4 copies of the bye-laws.
4. Await disposal within 4 months; if silent, registration is deemed granted.
5. Obtain the registration certificate (s.8 — contents not independently verified this pass).

## Interactions
`PROC-CLOSURE-005` (winding-up — same Act, Chapter IX); Section 80P income-tax deduction eligibility (already-resolved conflict — cooperative societies registered under the 1912 Act or any state law, per Income-tax Act s.2(19), are eligible; MSCS-registered societies also fall within "any other law for the time being in force ... for the registration of cooperative societies").

## Consequences
Not independently quantified for non-compliant applications beyond the s.7 refusal/hearing/deemed-acceptance mechanism above.

## Professional boundary
Drafting bye-laws to satisfy the cooperative-principles test, and structuring the required multi-state membership composition, should involve a cooperative-law consultant or CS; the CRCS filing itself is procedural once bye-laws and membership are settled.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** member composition type (individuals/societies/mixed/multi-state-society); count of states represented; count of signing members/societies; bye-laws content (self-help/mutual-aid provisions).
**CONDITIONS:** IF objects serve members in >1 state AND membership composition meets the applicable s.6 minimum (50 individuals/state, or 5 societies not all same-state, etc.) AND bye-laws satisfy cooperative-principles test → eligible for CRCS registration [2][3]. IF Central Registrar neither registers nor refuses within 4 months → deemed registered [3].
**OUTPUTS:** multi-state-eligibility flag; membership-composition-category gate; 4-month registration-timeline tracker (compliance-calendar candidate); deemed-registration fallback flag.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Number of states in which the society will operate | Multi-state vs state-Act routing | ENTFORM-012 | Yes | **Yes** (>1 state) | No | Yes |
| Member composition (individuals/societies/mixed) | s.6 signing-threshold category | ENTFORM-012 | Yes | **Yes** (50/5/2 thresholds) | No | Yes |
| Application filing date | 4-month disposal/deemed-registration clock | ENTFORM-012 | Yes | No | No | Yes |

## Open questions (REQUIRES VERIFICATION)
Full text of s.8 (registration certificate contents) and s.9 (body-corporate consequences); registration fee schedule; MSCS Rules 2002 Form I field-level detail; impact of the Multi-State Cooperative Societies (Amendment) Act 2023 on ss.6/7/9; state Cooperative Societies Act route for single-state cooperatives (separate, unresearched scope).
