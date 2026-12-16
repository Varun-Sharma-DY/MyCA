# Society Dissolution — Extracted Knowledge

Sources: `../../01_raw_sources/other/society_dissolution/SOURCES.md` ([#]). Procedure `PROC-CLOSURE-004`. Confidence: **SUPPORTED** (central bare-Act text opened).

## What it is
Voluntary winding-up ("dissolution") of a society registered under the Societies Registration Act 1860, and the mandatory disposal of its residual property, under ss.13–14 of the Act.

## Dissolution mechanics (s.13) [2]
- **Threshold:** not less than **3/5ths of the members** of the society may determine that it shall be dissolved.
- **Effect:** dissolution takes effect forthwith, or at a time then agreed upon.
- **Settlement of affairs:** all necessary steps are taken for disposal/settlement of the society's property, claims and liabilities — according to the society's own rules if they address this, and otherwise as the governing body finds expedient.
- **Dispute resolution:** if a dispute arises among the governing body or members over the adjustment of affairs, it is referred to **the principal Court of original civil jurisdiction of the district** in which the society's chief building/registered office is situated, and that Court makes such order as it deems requisite.
- **Assent requirement:** no society may be dissolved unless **3/5ths of the members** have expressed a wish for dissolution by votes delivered in person or by proxy, **at a general meeting convened for the purpose**.
- **Government-interest carve-out:** if any Government is a member of, a contributor to, or otherwise interested in the society, it **cannot be dissolved without that Government's consent**.

## Disposal of residual property (s.14) [3]
- After all debts and liabilities are satisfied, any remaining property **must not** be paid to or distributed among the members.
- It must instead be given to **some other society**, determined by a vote of not less than 3/5ths of the members present (in person or by proxy) at the dissolution meeting — or, failing that determination, by the Court.
- **Carve-out:** this non-distribution rule does not apply to a society founded/established by the contributions of shareholders in the nature of a Joint-Stock Company.

## Process (as reconstructed from the statutory chain)
1. Governing body/members convene a general meeting specifically for considering dissolution.
2. Obtain assent of 3/5ths of members (in person or proxy) at that meeting.
3. If any Government has an interest in the society, obtain its consent before proceeding.
4. Settle all debts, claims and liabilities per the society's rules, or as the governing body finds expedient.
5. Determine, by 3/5ths vote at the dissolution meeting, which other society will receive any residual property (never the members themselves).
6. If a dispute arises among governing body/members over the settlement, refer it to the principal Court of original civil jurisdiction of the district.
7. File any Registrar-level intimation/deregistration required by the relevant state's practice (state-specific, not verified here).

## Interactions
`PROC-ENTFORM-011` (society registration — same Act); state Registrar deregistration procedures (not verified); income-tax consequences of dissolving a s.12AB-registered entity (accumulated income treatment — not researched here, prior-batch RNPO work under s.332 is the relevant cross-reference for registration, not dissolution).

## Consequences
Distributing residual property to members instead of another society would breach s.14; dissolving without the 3/5ths general-meeting assent, or without required Government consent, would not be a valid dissolution under the Act.

## Professional boundary
Settlement of complex liabilities, selection of the recipient society, and any dispute referred to Court should involve legal counsel; a straightforward, undisputed dissolution with no outstanding liabilities is more mechanical.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** member vote count/percentage; whether any Government is a member/contributor/interested party; existence of outstanding debts/liabilities; existence of a dispute among governing body/members; identity of the recipient society for residual property.
**CONDITIONS:** IF members voting for dissolution ≥3/5ths at a general meeting convened for the purpose → dissolution may proceed [2]. IF Government is a member/contributor/interested → Government consent additionally required [2]. IF residual property exists after settling debts → must be transferred to another society by 3/5ths vote, never distributed to members [3]. IF dispute arises over settlement → refer to the principal Court of original civil jurisdiction of the district [2].
**OUTPUTS:** dissolution-validity flag; residual-property-recipient determination; escalation trigger for disputes.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Member vote tally at dissolution meeting | s.13 3/5ths threshold | CLOSURE-004 | Yes | **Yes** (3/5ths) | No | At dissolution |
| Government-interest flag | Extra consent gate | CLOSURE-004 | Yes | No | No | At dissolution |
| Recipient society for residual property | s.14 mandatory transfer | CLOSURE-004 | Yes | No | No | At dissolution |

## Open questions (REQUIRES VERIFICATION)
State Registrar deregistration/intimation formalities after a s.13 dissolution; modern equivalent of "principal Court of original civil jurisdiction of the district"; income-tax treatment of accumulated income/corpus on dissolution of a s.12AB-registered society; state amendment Acts that may alter the 3/5ths threshold or add Registrar-level winding-up powers.
