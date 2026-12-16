# MCA Share Allotment, Private Placement & Related PAS Filings

Built from `../../02_extracted_knowledge/mca/share_allotment_private_placement_pas.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-013 (new)
- **Procedure name:** Share Allotment, Private Placement & Related PAS Filings
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA) / Registrar of Companies (ROC).

## WHAT / WHY

The obligation to report a share allotment to the ROC (Form PAS-3), with a route-dependent deadline (15 days for private placement under Section 42, 30 days for general/public allotment under Section 39), alongside the private-placement-specific PAS-4 offer letter and PAS-5 offer record.

## WHEN (Trigger)

Any allotment of shares/securities — private placement, preferential allotment, rights issue, ESOP exercise, or public issue.

## WHAT INFORMATION IS REQUIRED

Allotment route classification (private placement vs. general/public); allottee details; consideration type (cash vs. non-cash, triggering the registered-valuer requirement); investor-selection records (for private placement, feeding PAS-4).

## WHAT DOCUMENTS ARE REQUIRED

PAS-3; for private placement: PAS-4 (offer letter, within 30 days of recording investor names) and PAS-5; registered valuer's report (for non-cash consideration); board/shareholder resolutions.

## HOW — Step-by-Step

1. Classify the allotment route (private placement/Section 42 vs. general allotment/Section 39 vs. rights issue/ESOP under Section 62 — the latter two not deeply covered by this procedure).
2. For private placement: issue PAS-4 within 30 days of recording investor names; keep raised funds in a separate account, unutilized, until allotment and PAS-3 filing are both complete.
3. Complete the allotment.
4. Obtain a registered valuer's report if consideration is non-cash.
5. File PAS-3 within 15 days (private placement) or 30 days (general/public) of allotment.

## WHERE

MCA V3 portal (mca.gov.in).

## WHAT HAPPENS AFTER

The allotment is reflected in the company's MCA share-capital record.

## WHAT IF SOMETHING GOES WRONG

- **Late PAS-3 filing**: ₹1,000/day, capped at ₹1,00,000 (general route) or **₹25,00,000 (private-placement route)** — a materially higher exposure for private placements.
- **Utilizing private-placement funds before allotment/PAS-3 filing**: a Section 42(4) violation.
- **Non-cash consideration without a valuer's report, or a PAS-3/valuation mismatch**: filing/compliance defect.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Registered-valuer engagement for non-cash allotments.
- PAS-4 offer-letter drafting and Section 42 offeree-limit compliance.
- Rights-issue/ESOP-specific procedural steps.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Route classification (private placement vs. general) | AUTOMATABLE, given structured allotment data | Determines the applicable deadline/penalty-cap pair. |
| PAS-3 due-date computation | AUTOMATABLE | Given the allotment date and route classification. |
| Fund-utilization-lock-up tracking (Section 42(4)) | AUTOMATABLE, given bank-account-level data | A genuinely useful automation target given the penalty severity. |
| Non-cash-consideration valuer-report requirement | AUTOMATABLE trigger / PROFESSIONAL JUDGMENT for the valuation itself | The trigger is deterministic; the valuation is a licensed function. |

## MyCA Applicability Connection

### Applicability level

**Event-based, entity-level, with a route-dependent deadline/penalty structure** — the same underlying event (share allotment) carries different deadlines and dramatically different penalty exposure depending on which statutory route it follows, a genuinely important classification-first pattern.

### Genuine gaps discovered

1. **No structure classifies an allotment by route (private placement vs. general vs. rights/ESOP)** — the foundational fact this entire procedure's deadline/penalty computation depends on.
2. **No structure tracks the Section 42(4) fund-lock-up status** — given the private-placement penalty cap is 25× the general-route cap, this is a high-value automation target.
3. **Rights issue and ESOP routes (Section 62) remain unresearched** — a genuine content gap for any MyCA user raising capital via those specific mechanisms.

## Sources

`../../01_raw_sources/mca/share_allotment_private_placement_pas/SOURCES.md` (10 sources: 6 official/T1–T2, 4 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (5 items).

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** MCA V2 portal discontinued 18 June 2025; all filings now V3-only.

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
