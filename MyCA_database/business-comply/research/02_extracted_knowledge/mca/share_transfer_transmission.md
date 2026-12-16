# Share Transfer / Transmission Compliance — Extracted Knowledge

Sources: `../../01_raw_sources/mca/share_transfer_transmission/SOURCES.md` ([#]). Procedure `PROC-MCA-026` (NEW). Confidence: **SUPPORTED** (statute/rule reproductions opened; no Gazette/India Code text; stamp duty, demat and FEMA not researched).

## Transfer vs transmission — kept distinct
| Concept | Meaning | Governing text |
|---|---|---|
| **Transfer** | Voluntary change of holder (sale, gift) by instrument | s.56(1), Rule 11 [1][3] |
| **Transmission** | Passing of rights by operation of law (death, insolvency, etc.) | s.56(2), s.56(5) [1] |
| Allotment / issue | New securities from company | `PROC-MCA-013` (not this) |
| Capital alteration | Change of authorised/paid-up capital | `PROC-MCA-012` |

## Legal basis
Companies Act 2013 s.44 (securities are movable property, transferable per articles — not opened), s.56 (transfer and transmission) [1], s.58 (refusal and appeal) [2], s.59 (rectification of register — located, not opened); Companies (Share Capital and Debentures) Rules 2014 Rule 11, Form SH-4 (amended 4 May 2022), Form SH-5 [3][4].

## Applicability
Every company with securities; entity-type differences: private companies may refuse registration per articles but must give reasons/notice within 30 days (s.58(1)) [2]; public companies: refusal "without sufficient cause" appealable [2]; companies without share capital follow Rule 11(2) [3]; listed companies follow SEBI LODR (not researched) [6]; government-company nominee proviso in s.56(1) [1]; bonds have a lighter intimation route [1].

## Trigger events
Agreement to transfer/sale of physical shares; death of a member; insolvency/other operation of law; gift/succession.

## Procedure — physical shares (transfer)
1. Execute Form SH-4 (transferor and transferee), dated, duly stamped (stamp duty not researched) [1][3].
2. Deliver SH-4 and the share certificate/allotment letter to the company within 60 days of execution [1][3].
3. Partly paid shares: if transferor-only application, company sends SH-5 notice; transferee has two weeks to object [1][3].
4. Board (or authorised committee/officer) approves registration; company enters in register of members (`../mca/statutory_registers_records.md`).
5. Company delivers new certificate within one month of receipt of instrument [1].
6. If refusing (private company): notice to transferor and transferee within 30 days of delivery [2].

## Transmission
Company may register transmission on intimation from the person entitled, without a formal instrument [1]; legal representative may transfer the deceased member's securities as if the holder [1]; appeal rights same as s.58 [2]. Documentation (probate/succession certificate, indemnity) is practice, not in the opened text; SS-6 is a voluntary ICSI standard, not opened [5].

## Deadlines
| Item | Period | Source |
|---|---|---|
| Deliver SH-4 to company | 60 days from execution | [1][3] |
| Company issues certificate after transfer | 1 month from receipt of instrument | [1] |
| Private company refusal notice | 30 days | [2] |
| Appeal (private) | 30 days from notice / 60 days from delivery if no notice | [2] |
| Appeal (public) | 60 days of refusal / 90 days of delivery if no intimation | [2] |
| Company to comply with Tribunal order | 10 days | [2] |
| Partly paid: transferee objection | 2 weeks | [1] |

## Consequences
Company fine ₹25,000–₹5 lakh; officers in default ₹10,000–₹1 lakh (s.56(6)) [1]; non-compliance with Tribunal order: imprisonment 1–3 years and fine ₹1–5 lakh (s.58(6)) [2]; fraudulent depository transfer: s.447 [1]. Transfer without stamped instrument cannot be registered [1].

## Related filings/records
Register of members and index (MGT-1/2 — see `../mca/statutory_registers_records.md`); SBO declarations if the transfer crosses the 10% look-through threshold (`../mca/sbo_beneficial_ownership_ben.md`); PAS-3/SH-7 not applicable to transfers; MGT-7 lists shareholding at year end (`../mca/mgt7_annual_return.md`); income-tax capital gains/TDS/Form 15CA-CB where non-resident (see income-tax and foreign remittance procedures); FC-TRS (FEMA) for non-resident transfers — **named here from general knowledge, not researched → REQUIRES VERIFICATION**.

## Professional boundary
Company secretary/lawyer for articles-based restrictions, pre-emption/ROFR, refusal, transmission with disputed succession, Tribunal appeals; valuer/CA for FEMA pricing; user-executable for a plain private-company SH-4 transfer.

## Pending law
Corporate Laws (Amendment) Bill 2026 (JPC report tabled 3 Aug 2026; not law) — no share-transfer change identified in the opened PRS summary [8].

## RULE-EXTRACTION CANDIDATES
**INPUTS:** company type (private/public/listed/companies without share capital/government); securities held physical or dematerialised; transfer vs transmission; partly paid flag; execution date of SH-4; date of delivery to company; date of receipt; refusal (Y/N) and notice date; transferee resident status; articles restrictions; whether transfer crosses 10% look-through (SBO).
**CONDITIONS:** IF physical securities transfer → Form SH-4 required [3]. IF SH-4 not delivered within 60 days of execution → cannot be registered as a proper instrument (consequence not verified) [1][3]. IF partly paid AND transferor-only application → SH-5 notice; 2-week objection window [1][3]. IF private company refuses → notice within 30 days [2]. IF public company refuses without sufficient cause → appeal 60/90 days [2]. IF company receives transfer instrument → issue certificate within 1 month [1]. IF transmission by operation of law → no instrument required [1]. IF listed → SEBI LODR route [6] (not researched). IF non-resident party → FEMA/tax overlay (unverified).
**OUTPUTS:** action required (SH-4 execution/delivery); form (SH-4, SH-5); deadlines above; records (register of members, certificate, board minutes); penalty exposure (s.56(6)); escalation for refusal, disputed transmission, articles restrictions, FEMA.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Shareholder register with holding form (physical/demat) | Route (SH-4 vs demat) | MCA-026, MCA-014, MCA-002 | Yes | No | No | Yes (cap-table) |
| Company type (private/public/listed/OPC/small) | Refusal/appeal rules, exemptions | MCA-026 | Yes | No | No | Already collected |
| Transfer events (date, parties, shares, price, execution date) | Deadlines | MCA-026, MCA-014, income tax | Yes | No | **Yes** | Event log |
| Transferee residence | FEMA/tax | MCA-026, FEMA/tax procedures | Party-specific | No | **Yes** | Transaction-level |
| Articles provisions on transfer (ROFR, restrictions) | Refusal/lock-in | MCA-026 | Yes | No | No | Later (document capture) |
| Cross-holding percentage after transfer | SBO 10% look-through | MCA-014 | Yes | **Yes** | **Yes** | Derived |

## Open questions (REQUIRES VERIFICATION)
Gazette text of s.56/58 and Rule 11 (incl. whether "delivered" vs "registered" within 60 days); stamp duty rate/state variations; dematerialisation duty for private companies; SH-4 amendment effect (2022) beyond form; transmission documentation; s.59 rectification; FC-TRS mechanics; SS-6 status; listed-company route.
