# GST Registration Cancellation and Revocation — Extracted Knowledge

Research conducted 2026-08-28, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/gst_registration_cancellation/SOURCES.md`. Structure follows `../../CLAUDE.md` §10's template. **This procedure was explicitly flagged as a dependency gap during the earlier GSTR-10 research** (`../gstr_10.md`) — this document closes that gap.

## ⚠️ Three things to get right before reading further

1. **Cancellation and GSTR-10 are sequential, not the same event.** Cancellation is confirmed first (via REG-19 order); only then does GSTR-10's own 3-month filing clock begin (`../gstr_10.md`).
2. **There is a distinct intermediate state — SUSPENSION — between "active" and "cancelled."** A registration under cancellation proceedings can be suspended before the proceedings conclude, with its own, materially different consequences (no new invoices with ITC pass-through, no Section 54 refund eligibility).
3. **Revocation of a cancellation does not erase pre-cancellation liabilities or the GSTR-10 obligation** (already established from the GSTR-10 side, cross-referenced here, not re-derived).

## Procedure

**GST Registration Cancellation** is the process by which a GSTIN ceases to be valid — either at the taxpayer's own request (voluntary) or by officer action (suo motu) — governed by **Section 29, CGST Act, 2017**, read with **Rules 20, 21, and 22, CGST Rules, 2017**. `[6][9]`

## Legal Basis

- **Section 29, CGST Act, 2017** — cancellation and suspension framework.
- **Section 30, CGST Act, 2017** — revocation of cancellation.
- **Rule 20** — application for cancellation (voluntary).
- **Rule 21** — grounds for officer-initiated cancellation.
- **Rule 21A** — suspension of registration.
- **Rule 22** — cancellation-order procedure (show cause, reply, order).
- **Rule 23** — revocation-of-cancellation procedure.
- **Rule 44** — ITC reversal on stock/capital goods, applicable on cancellation (shared mechanic with GSTR-10, `../gstr_10.md`). `[1][2][3][9]`

## Applicability — Two Distinct Pathways

### Voluntary cancellation (taxpayer-initiated)
Filed via **Form GST REG-16** — e.g., business ceased operations, fell below the registration threshold, or is undergoing a constitution change requiring fresh registration. `[6][13]`

### Officer-initiated (suo motu) cancellation
Initiated by the proper officer under **Section 29(2)** where specific grounds exist (see below), following a show-cause process. `[14][15]`

## Grounds for Officer-Initiated Cancellation (Rule 21)

- Non-conduct of business from the declared principal place of business.
- Issuing invoices without actual underlying supply of goods/services (fake invoicing).
- Violation of anti-profiteering provisions.
- Non-filing of returns for a **continuous period of 6 months** (regular taxpayers) or **3 consecutive tax periods** (composition taxpayers).
- Registration obtained through fraud, wilful misstatement, or suppression of material facts.
- Failure to commence business within **6 months** of obtaining **voluntary** registration.
- Non-deposit of collected tax, or failure to pay tax/interest/penalty within the statutory window. `[14][17][19]`

## Trigger

Voluntary: taxpayer decision (closure, threshold-fall, restructuring). Officer-initiated: any of the Rule 21 grounds coming to the officer's attention.

## Frequency

**One-time / event-based** per GSTIN.

## Suspension — the Intermediate State (Rule 21A)

Where the proper officer has reason to believe a registration is liable to cancellation (under Section 29 or Rule 21), the officer **may suspend** the registration **from a date they determine**, **pending completion of the cancellation proceedings** — this can occur automatically upon a voluntary cancellation application too (i.e., the period between application and the actual cancellation order is itself a suspended state). `[2][37][40]`

### Consequences during suspension
- Generally **cannot** issue new invoices passing ITC through to customers.
- **No refund under Section 54** is granted while suspended — a direct cross-reference to this project's own GST Refunds research (`../gst_refunds.md`), which did not itself address this specific blocking condition. `[43]`

### Revocation of suspension
- The officer may revoke the suspension **at any time during pendency**, if satisfied. `[2]`
- Where suspension arose from **non-filing**, it is **deemed automatically revoked** once **all pending returns are filed** — a self-curing mechanism distinct from the formal REG-21 revocation-of-cancellation process below (that process applies **after** cancellation is finalized; this applies **during** the pendency, before finalization). `[2]`

## Officer-Initiated Cancellation — Step-by-Step (Show Cause Process)

1. **Officer issues Form GST REG-17** — show cause notice — where grounds for cancellation are believed to exist. `[5][24]`
2. **Taxpayer replies via Form GST REG-18**, within **7 working days** of service of the notice. `[24][25]`
3. **If the officer is satisfied** with the reply, proceedings are dropped via **Form GST REG-20**. `[24]`
4. **If not satisfied**, the officer issues the **cancellation order in Form GST REG-19**, within **30 days** of the reply (or, for a voluntary application, within 30 days of the application itself). `[6][24]`

## Voluntary Cancellation — Step-by-Step

1. Taxpayer files **Form GST REG-16** with reasons and relevant details.
2. Officer reviews; if satisfied the person is no longer liable to be registered (or otherwise agrees), issues the cancellation order in **Form GST REG-19** within 30 days. `[6]`

## Effective Date of Cancellation

The cancellation order specifies the effective date — this is the anchor date for GSTR-10's own "3 months from the later of effective cancellation date or order date" deadline (`../gstr_10.md`), not independently re-derived here.

## ITC Reversal on Cancellation (Section 29(5) / Rule 44)

**On cancellation, the taxpayer must pay an amount equal to the ITC on:**
- Inputs held in stock.
- Inputs contained in semi-finished and finished goods held in stock.
- Capital goods held.

...as of the day immediately preceding the cancellation date — **the higher of** the ITC originally claimed on those goods, or the tax payable on their current transaction value; for capital goods, computed proportionally against remaining useful life (a 5-year deemed-life block, consistent with the identical formula already documented from the GSTR-10 side). `[44][45]` **This is the same Section 29(5)/Rule 44 mechanic already fully detailed in `../gstr_10.md`'s Calculations section — not re-derived here, only confirmed as the same underlying rule from the cancellation-legal-basis side.** GSTR-10 is the **return through which** this amount is actually reported and paid; Rule 44 is **how** it is calculated; Section 29(5) is **why** it is owed.

## Revocation of Cancellation (Section 30, Rule 23)

**Available only for suo motu (officer-initiated) cancellations** — not for voluntary cancellations, since there is no "reversal" of one's own closure request in the same sense. `[34]`

### Process
1. Taxpayer files **Form GST REG-21** within **90 days** of service of the cancellation order. `[29][34]`
2. **Extendable by up to a further 180 days** (total 270 days) where sufficient cause is shown, with reasons recorded in writing by the Commissioner or an officer not below Additional/Joint Commissioner rank. `[34]`
3. **Precondition:** all outstanding returns must be filed and associated interest/penalty/late fees paid **before** the portal permits submission of REG-21. `[34]`
4. Officer issues the revocation order in **Form GST REG-22**, ideally within **30 days** of the application; if no order issues within 30 days, revocation is **deemed approved by default**. `[29][34]`
5. If the officer is **not** satisfied, a show-cause notice issues in **Form GST REG-23**; the taxpayer replies via **Form GST REG-24** within **7 working days**. `[34]`

### Cross-reference: revocation does not erase prior obligations
Already established from the GSTR-10 side (`../gstr_10.md`) — revocation of a suo motu cancellation does not remove the GSTR-10 filing obligation, and Section 29(3) preserves pre-cancellation liabilities regardless of a later revocation. Not re-derived here.

## Official Portal

GST Portal (gst.gov.in).

## Payment

Section 29(5)/Rule 44 ITC-reversal amount, paid via the Electronic Cash Ledger (per GSTR-10's own documented cash-ledger-only rule, `../gstr_10.md`) at the point of filing the final return, not at the cancellation-application stage itself.

## Verification

Presumed DSC/EVC by analogy to the general GST-filing verification pattern documented elsewhere in this project — not independently re-confirmed as cancellation-specific in this pass.

## Records / Acknowledgement

ARN on application; REG-19 (cancellation order) or REG-22 (revocation order) as the formal record.

## Consequences

- Loss of ability to collect/pass on GST once cancellation is effective.
- Suspension's own distinct consequences (see above) during any pendency period.
- Section 29(5)/Rule 44 ITC-reversal liability, reported/paid via GSTR-10.
- Cascading obligation: GSTR-10 (`../gstr_10.md`) becomes due within 3 months of the later of the effective date or order date.

## Special Cases

Cancellation on death of a sole proprietor (via legal heirs, per Rule 20's referenced mechanism — not independently detailed to full procedural specifics in this pass); a business found ineligible for revocation (SCN via REG-23/REG-24 process).

## Common Errors

Not independently researched to a sourced catalogue in this pass — left as "Not yet researched," consistent with `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## Professional Escalation

Per `../../CLAUDE.md` §13:
- Any officer-initiated (suo motu) cancellation, given the show-cause/reply timelines are short (7 working days for REG-18) and the consequences (loss of registration, ITC reversal, suspension) are significant.
- Any revocation application, given the strict precondition (all returns filed, all dues cleared) and the 90+180-day hard limitation.
- Section 29(5)/Rule 44 ITC-reversal calculations for significant stock/capital-goods holdings.
- Any suspension-period business continuity question (can the business still operate, invoice, or claim refunds while suspended).

## Sources

See `../../01_raw_sources/gst/gst_registration_cancellation/SOURCES.md` — 49 sources total (5 official/T1–T2, 44 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict was logged to `../../05_conflicts_and_review/conflicts/` in this pass. The full REG-16 through REG-24 form sequence, the Rule 21 grounds list, the 7-working-day/30-day/90+180-day timelines, and the Rule 44 ITC-reversal mechanic (independently cross-confirmed against this project's own prior GSTR-10 research) were all well-corroborated. This procedure directly closes the dependency gap explicitly flagged during the GSTR-10 research.

## Open Questions

1. **Exact procedural mechanics for cancellation upon death of a sole proprietor** (via legal heirs) — referenced but not independently detailed.
2. **Whether/how a business can continue limited operations during a suspension pendency** — general consequences documented, operational specifics not fully detailed.
3. **Common-error catalogue** — not independently researched.
4. **Verification mechanism (DSC/EVC specifics) for cancellation-related filings** — assumed by analogy, not independently confirmed.
