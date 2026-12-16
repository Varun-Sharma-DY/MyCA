# MCA Share Allotment, Private Placement & Related PAS Filings — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/mca/share_allotment_private_placement_pas/SOURCES.md`.

## ⚠️ Scope: allotment/issuance, not the capital-structure increase itself

See `../share_capital_increase_sh7.md` (researched in this same task) for the SH-7 authorized-capital-increase procedure this file's allotment activity often follows.

## Legal Basis

**Companies Act, 2013 — Section 42** (private placement); **Section 39** (allotment on a public/general issue); **Section 62** (further issue of share capital — rights issue, ESOP, preferential allotment, conceptually in scope but not deeply researched here). **Companies (Prospectus and Allotment of Securities) Rules, 2014**, particularly **Rule 14(3)**.

## PAS-3 Filing Timeline — Route-Dependent (Current)

| Allotment route | PAS-3 deadline | Governing section |
|---|---|---|
| **Private placement** | **15 days** from allotment | Section 42 |
| **Public/general issue** | **30 days** from allotment | Section 39(4) |

**These are materially different timelines gated by the allotment route** — MyCA must classify the allotment type correctly before computing the PAS-3 deadline, not apply a single default period.

## The Section 42(4) Fund Lock-Up (Current)

For private placements specifically, **money raised cannot be utilized until allotment is made AND PAS-3 is filed** — funds must sit in a separate bank account until both conditions are satisfied. This is a strong investor-protection mechanism with direct cash-flow-planning implications for any company raising funds via private placement.

## PAS-4 — Private Placement Offer Letter (Current)

- Issued **within 30 days** of recording the names of selected investors.
- **Mandatory only for private placement/preferential allotment under Section 42** — **not required** for rights issues, bonus issues, or public offerings, a significant scoping distinction.

## PAS-5 and the Registered-Valuer Requirement (Current)

- A **registered valuer's report is mandatory** whenever securities are allotted for **consideration other than cash**.
- PAS-3's valuation fields must **match the valuer's report exactly**.
- PAS-5 (the offer-record document) is attached alongside resolutions, the allottee list, and the valuation report where applicable.

## Penalty Structure — Also Route-Dependent (Current)

| Route | Late-filing penalty (PAS-3) |
|---|---|
| General/public-issue allotment (Section 39(5)) | ₹1,000/day, capped at **₹1,00,000** |
| **Private placement (Section 42(9))** | ₹1,000/day, capped at **₹25,00,000** — a dramatically higher ceiling |

**The private-placement route carries a 25× higher penalty cap** than the general-allotment route — a significant, route-dependent risk differential MyCA should surface clearly rather than presenting a single generic "PAS-3 penalty" figure.

## Scope Limitation — Section 62 Routes Not Deeply Researched

Rights issues (Section 62(1)(a)) and ESOP issuances (Section 62(1)(b)) were identified as conceptually within this procedure's scope but **not independently, deeply researched** to their own specific procedural mechanics (notice periods, board-vs-shareholder approval splits, offer-letter requirements distinct from PAS-4) in this pass. This file's substantively documented content is the PAS-3/PAS-4/PAS-5 private-placement-and-general-allotment-reporting framework.

## Dependencies on Other Procedures

- **Increase/Alteration of Share Capital** (`../share_capital_increase_sh7.md`, researched in this same task) — the authorized-capital precondition this file's allotment activity often depends on.
- **MOA/AOA Alteration** (`../moa_aoa_alteration.md`) — conceptually adjacent, not directly dependent.

## Professional Escalation

Per `CLAUDE.md` §13:
- Registered-valuer engagement for non-cash consideration allotments.
- Private-placement offer-letter (PAS-4) drafting and investor-list compliance under Section 42's own conditions (e.g., the 50/200-person offeree limits, not independently researched here).
- Rights-issue/ESOP-specific procedural compliance.

## Sources

See `../../01_raw_sources/mca/share_allotment_private_placement_pas/SOURCES.md` (10 sources: 6 official/T1–T2 including one official MCA instruction-kit PDF, 4 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The route-dependent PAS-3 timelines and penalty caps are well-corroborated. The Section 42 60-day allotment/refund rule was not freshly re-confirmed. No conflict logged.

## Open Questions

1. The Section 42 60-day allotment-timeline/refund-with-interest rule — referenced in prior project context, not freshly re-confirmed here.
2. Rights-issue (Section 62(1)(a)) and ESOP (Section 62(1)(b)) specific procedural mechanics.
3. The complete PAS-3 attachment/document list from the official instruction kit.
4. Preferential-allotment-specific nuances beyond the general Section 42 framework.
5. Section 42's offeree-number limits (commonly cited historically as 50/200 persons) — not independently re-confirmed in this pass.

## Expansion 2026-09-20 — Allotment routes separated: rights, ESOP, preferential (s.62(1)(c)), private placement (s.42); PAS-3/PAS-4/PAS-5 (requested topics 7 and 8; one procedure, ID preserved); RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Mapping:** "Share Allotment / PAS-3" and "Private Placement / Preferential Allotment" are both covered by this existing procedure (`PROC-MCA-013`, whose title already includes private placement) — **expanded, not duplicated**. Sources this pass (CAIRR reproductions, opened): s.42, Rule 14 (Prospectus and Allotment Rules), s.62, Rule 13 (Share Capital and Debentures Rules). Statute/Gazette text not opened. Addresses open questions 1, 2, 4 and 5.

### Allotment routes — kept separate
| Route | Provision | Approval | Key mechanics |
|---|---|---|---|
| **Rights issue** | s.62(1)(a) | Board offer to existing equity holders in proportion | Offer notice specifying shares offered, acceptance window **not less than 15 and not more than 30 days**; notice despatched (registered/speed post or electronic) at least **3 days** before the issue opens (s.62(2)); shorter periods possible if 90% of members consent in writing/electronically; renunciation rights unless articles say otherwise |
| **ESOP** | s.62(1)(b), Rule 12 | Special resolution; scheme conditions | Not researched in detail |
| **Preferential issue** | s.62(1)(c), Rule 13 | **Special resolution** in general meeting | Price/consideration must be determined on a **registered valuer's** valuation report; explanatory statement discloses objects, number of securities, pricing basis, valuer, allottees, change in control, shareholding pattern; **allotment within 12 months of the resolution**; securities fully paid at allotment; convertibles priced upfront or not earlier than 30 days before conversion eligibility; listed companies follow SEBI rules |
| **Private placement** | s.42, Rule 14 | **Special resolution** (Rule 14(1)) (once a year for NCD programmes per Rule 14(2)) | see below |
| General/public allotment | s.39 | — | PAS-3 within 30 days (existing file) |
**Interaction:** a preferential offer under s.62(1)(c) to identified persons also has to satisfy the s.42 private-placement conditions (Rule 14 references and commentary), so Rule 13 (pricing/resolution) and Rule 14 (offer letter/records/payment/return) apply together; a rights issue is separate from s.42.

### Private placement (s.42 / Rule 14) — as reported
- Offer only to identified persons: not more than **200 persons in aggregate in a financial year**, excluding qualified institutional buyers and employees under ESOP (Rule 14(2)(b); the statute's own default is 50 "or such higher number as prescribed"); each offer for at least **₹20,000 face value** (Rule 14(2)(c)); breach → deemed public offer.
- **PAS-4** offer letter with serially numbered application form, addressed to the person, sent within **30 days of recording the names** of offerees; **PAS-5** record of offers.
- Payment only through **banking channels from the subscriber's own bank account** (joint holders: first-named holder's account); no cash.
- **Allotment within 60 days** of receipt of application money; otherwise refund within 15 days; interest **12% p.a.** from the 60th day if not repaid.
- **Return of allotment (PAS-3):** s.42 reproduction says **within 15 days** of allotment; Rule 14(4) reproduction says **within 30 days** — see conflict `../../05_conflicts_and_review/conflicts/pas3_private_placement_filing_period_15_vs_30_days.md`. The existing repo (15 days for s.42, 30 days for general allotment under s.39(4)) is retained pending resolution.
- Consideration other than cash: valuation by a registered valuer (search extract). Utilisation restriction (existing file): funds not usable until allotment and PAS-3 filing.
- Share certificates: within 2 months of allotment (s.56(4); see `Share-Transfer-Transmission.md`).

### Exemptions
CAIRR notes reduced formalities for **private companies** under GSR 464(E) (2015) if they have no filing defaults, and a full exemption for **Nidhi companies** (GSR 465(E)) — which sub-clauses/sections are covered is `REQUIRES VERIFICATION`; do not assume private companies skip s.42/Rule 14.

### Consequences
Existing file's penalty table stands (private-placement PAS-3 late-filing penalty is higher than general allotment). Additional: contravention of the person limit → public-offer treatment; refund/interest exposure if allotment delayed beyond 60 days.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** allotment route; company type (private/public/listed/Nidhi); number of offerees in the FY (excluding QIBs/ESOP); offer dates; names-recording date; PAS-4 dispatch date; application-money receipt date; allotment date; consideration (cash/non-cash); valuation report; special resolution date; authorised-capital headroom; payment channel evidence; filing-default status.
**CONDITIONS:** IF route = rights → 15–30 day offer window, ≥3 days' pre-notice (or 90% consent shortening). IF route = preferential → special resolution + registered-valuer price + allotment within 12 months of resolution. IF route = private placement → special resolution; ≤200 offerees per FY; ≥₹20,000 face value per offer; PAS-4 within 30 days of recording names; bank-channel payment; allotment within 60 days else refund within 15 days (12% interest); PAS-3 within 15 days (s.42) — conflicting with Rule 14(4) 30 days. IF preferential to identified persons → s.42 also applies. IF non-cash consideration → valuation. IF issue exceeds authorised capital → increase first (SH-7). IF private company AND no filing defaults → possible reduced formalities (verify).
**OUTPUTS:** route classification; approvals; forms (PAS-4, PAS-5, PAS-3, MGT-14, SH-7 if needed); deadlines; payment evidence; valuation report; certificates within 2 months; penalties; escalation for valuation, non-cash consideration, and offeree-limit breaches.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Offeree/allottee register by FY (count, type, QIB/ESOP flags) | 200-person limit | MCA-013 | Yes | **Yes** | **Yes** | Event log |
| Allotment log (route, dates, amounts, consideration) | Deadlines | MCA-013, MCA-012, MCA-002 | Yes | No | **Yes** | Event log |
| Valuation reports (valuer, date) | Preferential/non-cash | MCA-013 | Yes | No | **Yes** | Later (document capture) |
| Bank-channel evidence per allottee | Payment rule | MCA-013 | Yes | No | **Yes** | Later |
| Authorised-capital headroom | Sequencing | MCA-012, MCA-013 | Yes | **Yes** | No | Derived |
| Filing-default status | Private-company relief | MCA-013 | Yes | No | No | Derived |
