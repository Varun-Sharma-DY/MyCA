# MCA Penalty Adjudication & Show-Cause Notice Response (Section 454) — Extracted Knowledge

Sources: `../../01_raw_sources/mca/penalty_adjudication_section454/SOURCES.md` ([#]). Procedure `PROC-MCA-028`. Confidence: **SUPPORTED** (s.454 full text opened); Companies (Adjudication of Penalties) Rules 2014 and Form ADJ field detail `REQUIRES VERIFICATION`.

## What it is
The **generic mechanism** by which the MCA imposes and a company/officer contests a penalty for **any** Companies Act non-compliance — the common "show-cause notice → hearing → adjudication order → appeal" pathway that underlies dozens of individually-numbered penalty provisions scattered across the Act (late AOC-4/MGT-7 filing, SBO non-disclosure, RPT non-compliance, etc.). This is the concrete instantiation of the previously-flagged "Government notices" applicability gap for the MCA domain — GST and Income-tax notice/appeal mechanics are already fully covered elsewhere in this project (see Interactions).

## Adjudicating officer appointment (s.454(1)–(2)) [1]
The Central Government appoints officers **not below the rank of Registrar** as adjudicating officers, by an order published in the Official Gazette, and specifies each officer's **jurisdiction**.

## Penalty imposition — the show-cause mechanism (s.454(3)–(4)) [1]
- The adjudicating officer may **impose a penalty** on the company **and** the officer-in-default, stating the specific non-compliance/default under the relevant Companies Act provision.
- **Before** imposing any penalty, the adjudicating officer must give the company and the officer-in-default a **reasonable opportunity of being heard** — this is the statutory basis for the show-cause-notice practice (issue notice → allow a written/oral response → then decide).

## Appeal to the Regional Director (s.454(5)–(7)) [1]
- Any person **aggrieved** by the adjudicating officer's order may appeal to the **Regional Director** having jurisdiction.
- The appeal must be filed within **60 days** of receiving the order copy, in the prescribed form (Form ADJ, per [2]) with prescribed fees.
- The Regional Director, after hearing the parties, may **confirm, modify, or set aside** the order.

## Consequence of non-payment (s.454(8)) [1]
If the penalty (per the adjudicating officer's or Regional Director's order) is **not paid within 90 days** of receiving the order copy:
- **Company:** punishable with a **fine of ₹25,000 to ₹5,00,000**.
- **Officer-in-default:** punishable with **imprisonment up to 6 months and/or a fine of ₹25,000 to ₹1,00,000**.

This escalation — from a civil-penalty adjudication into a punishable offence upon non-payment — is the key procedural trap: the underlying substantive default (e.g., late AOC-4 filing) already carries its own penalty figure documented in each individual MCA procedure's own "Penalties" section, but **failing to pay that adjudicated penalty within 90 days is itself a separate, additional offence** under s.454(8).

## Process (as reconstructed from the statutory chain)
1. Registrar/adjudicating officer identifies a Companies Act default (from any provision — filing delay, disclosure failure, etc.).
2. Adjudicating officer issues a **show-cause notice** to the company and the officer(s)-in-default.
3. Company/officer submits a response within the notice's stated timeframe (mechanics beyond s.454's bare text not independently verified — Companies (Adjudication of Penalties) Rules 2014 likely prescribe this in more detail, `REQUIRES VERIFICATION`).
4. Adjudicating officer passes an order imposing (or declining to impose) the penalty.
5. If aggrieved, the company/officer files an appeal (Form ADJ) to the Regional Director within 60 days.
6. Regional Director hears both sides and confirms/modifies/sets aside the order.
7. Penalty (as finally determined) must be paid within 90 days of the relevant order, or the s.454(8) escalated offence applies.

## Interactions
Every individually-researched MCA procedure whose own "Penalties/Consequences" section cites a Companies Act penalty figure (AOC-4, MGT-7, SBO/BEN, RPT/AOC-2, deposits/DPT, commencement of business/INC-20A, etc.) — this procedure documents the **common adjudication mechanism** those figures are enforced through, rather than duplicating each one's substantive default rule. Cross-reference: `PROC-ITAX-018`/`PROC-ITAX-019` (the Income-tax-domain equivalent notice/appeal mechanism); `PROC-GST-036` through `PROC-GST-039` (the GST-domain equivalent).

## Consequences
See s.454(8) above — the central, generalisable finding: non-payment within 90 days converts a civil penalty into a separately punishable offence, for both the company and the officer-in-default.

## Professional boundary
Responding to a show-cause notice, structuring the appeal to the Regional Director, and any argument on reasonable-cause/bona-fide-delay mitigation should go to a company secretary or advocate; recognising that a notice has been received and tracking the statutory 60-day appeal / 90-day payment deadlines is mechanical.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** underlying Companies Act default (which section); date of show-cause notice; date of adjudication order; date of order-copy receipt; appeal-filing date (if any); payment date.
**CONDITIONS:** IF Companies Act default identified by Registrar/adjudicating officer → show-cause notice issued, hearing opportunity given before penalty order [1]. IF order issued AND aggrieved → appeal to Regional Director must be filed within 60 days of order-copy receipt [1]. IF penalty (adjudicating officer's or RD's, as finalised) not paid within 90 days of order-copy receipt → s.454(8) offence triggers (company fine ₹25,000–₹5,00,000; officer imprisonment ≤6 months and/or fine ₹25,000–₹1,00,000) [1].
**OUTPUTS:** show-cause-notice-response workflow trigger; 60-day appeal-deadline compliance-calendar entry; 90-day payment-deadline compliance-calendar entry (escalation-risk flag); cross-reference to the specific underlying MCA procedure whose default triggered the notice.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Any open show-cause notice / adjudication order against the company | Triggers the entire workflow | MCA-028 | Yes | No | **Yes** (event-driven) | Not applicable at onboarding — event-triggered |
| Order-copy receipt date | 60-day appeal / 90-day payment deadline anchor | MCA-028 | Yes | No | **Yes** | Event-triggered |
| Payment status of an adjudicated penalty | s.454(8) escalation gate | MCA-028 | Yes | No | **Yes** | Event-triggered |

## Open questions (REQUIRES VERIFICATION)
Companies (Adjudication of Penalties) Rules 2014's granular procedural detail (show-cause-notice format, response-window length before the order is passed); Form ADJ's field-level content; whether any Companies Act (Amendment) Act since 2013 has revised s.454's penalty figures or appeal timeline.
