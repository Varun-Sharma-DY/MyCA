# GSTR-10 (Final Return) — Extracted Knowledge

Research conducted 2026-08-27, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/gstr_10/SOURCES.md`. Structure follows `../../CLAUDE.md` §10's template.

## ⚠️ The single most important distinction before reading further

**GST registration cancellation and GSTR-10 are two different, sequential steps — not the same event.** Cancellation (via Form GST REG-16 application, or officer-initiated under Section 29(2)) is confirmed by the officer's order in **Form GST REG-19**. **Only after** that cancellation is confirmed does the GSTR-10 filing obligation and its 3-month clock begin. GSTR-10 is the **closing return** that follows cancellation — it does not itself cancel a registration, and cancellation does not itself satisfy the GSTR-10 obligation. `[6][11][12][13][14][15][16]`

## Procedure

**GSTR-10** is the **one-time, final** GST return every regular registered taxpayer whose GST registration has been **cancelled or voluntarily surrendered** must file, declaring closing stock (inputs, semi-finished goods, finished goods, and capital goods) as of the day before cancellation took effect, reversing the corresponding ITC (or paying output tax on that stock, whichever is higher), and settling any outstanding liability — formally closing the taxpayer's GST compliance record. `[5][8]`

## Legal Basis

- **Section 45, CGST Act, 2017** — the final-return requirement. `[2][3]`
- **Rule 81, CGST Rules, 2017** — form and manner of furnishing GSTR-10. `[1]`

## Applicability — WHO Must File

### WHO it applies to
Every **regular** registered taxpayer whose GST registration has been **cancelled** — whether:
- **Voluntarily**, via application in **Form GST REG-16** (e.g., ceased operations, fell below threshold, changed business structure), or
- **By the proper officer**, on grounds under **Section 29(2)** (e.g., continuous non-filing, non-compliance). `[9][34]`

### WHO does NOT need to file GSTR-10
- **Composition-scheme taxpayers.**
- **Input Service Distributors (ISDs).**
- **Non-Resident Taxable Persons.**
- **Persons required to deduct TDS (Section 51) or collect TCS (Section 52).**

This exclusion list is corroborated by 3 independently-phrased descriptions within the same research pass, converging on the same four categories. `[34][35][36]` GSTR-10 is, in effect, specific to **regular taxpayers** exiting the GST system — the excluded categories either have their own distinct closing mechanisms or a structurally different relationship to registration that doesn't map onto GSTR-10's stock-declaration/ITC-reversal design.

## Trigger

Confirmed cancellation of a **regular** GST registration (via REG-19 order), whether the underlying cancellation was voluntary or officer-initiated.

## Frequency

**One-time / event-based** — filed once, upon cancellation, not periodically.

## Deadline — Due Date

**The later of:**
1. **Three months from the effective date of cancellation**, or
2. **Three months from the date of the cancellation order** (Form GST REG-19). `[5][6][7][16]`

Example: if the effective cancellation date is 1 January 2026 but the REG-19 order issues on 5 January 2026, the GSTR-10 deadline is **5 April 2026** (three months from the later date). `[5]`

## Prerequisites

- **GST registration cancellation confirmed** via Form GST REG-19 — GSTR-10 cannot be filed before this.
- **All periodic returns (GSTR-3B and GSTR-1) up to the effective date of cancellation must be filed first** — a hard portal-enforced precondition, mirroring the pattern already documented for GSTR-4's CMP-08 precondition and GSTR-9's own sequencing rules elsewhere in this project. `[4][47]`

## Required Information

- **Closing stock details**, as of the day immediately preceding the effective cancellation date, broken down by:
  - Inputs held in stock.
  - Inputs contained in semi-finished goods.
  - Inputs contained in finished goods.
  - Capital goods/plant and machinery held in stock. `[22][23]`
- **Tax payable / ITC to be reversed** on each of the above categories.
- **Any other outstanding liability.**

## Required Documents

- Underlying stock records/inventory as of the cut-off date.
- Records supporting original ITC availment on the goods now being reversed (needed to compute the capital-goods formula below).

## Calculations — ITC Reversal / Tax Payable

### General principle
The amount payable is the **higher of**:
(a) the input tax credit involved in the closing stock (inputs, semi-finished goods, finished goods, capital goods), or
(b) the **output tax payable** on such goods (i.e., if sold at their current value). `[22][23]`

### Capital goods — specific formula
Capital goods carry a deemed **5-year useful life** (60 months) for this purpose:

**ITC to reverse = ITC originally availed − (ITC availed × months of use ÷ 60)**

The final payable amount is the **higher of** this formula's result, or the **tax payable on the capital good's current transaction value.** `[22]`

### Payment mechanism
**Tax liability under GSTR-10 must be paid through the Electronic Cash Ledger only — the Electronic Credit Ledger (ITC balance) cannot be used to discharge it.** `[23]` This is a specific, easily-missed mechanical rule: a taxpayer cannot simply net the reversal against remaining ITC balance in the credit ledger; actual cash payment is required.

## Step-by-Step Procedure

High-level only, per this project's established scope boundary:

### Step 1
Confirm GST registration cancellation is finalized (REG-19 order issued).

### Step 2
Ensure all GSTR-3B and GSTR-1 filings up to the effective cancellation date are complete — a portal precondition.

### Step 3
Compile closing-stock details (inputs, semi-finished goods, finished goods, capital goods) as of the day before cancellation took effect.

### Step 4
Compute ITC-reversal/output-tax figures per category, applying the capital-goods formula where relevant.

### Step 5
Pay any resulting liability via the Electronic Cash Ledger.

### Step 6
File GSTR-10; verify via DSC or EVC (only PAN-based Class II/III DSC accepted). `[42]`

### Step 7 (if no stock/ITC/liability exists)
File a **NIL GSTR-10** — permitted where there is no closing stock, no capital goods, and no outstanding ITC on the cancellation date; **no CA certificate is required** for a NIL filing. `[42]`

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in) — same portal as other GST returns researched in this project.

## Payment

Via Electronic Cash Ledger only (see Calculations above) — this is a notable departure from the ITC-ledger-eligible payment mechanics of most periodic returns.

## Verification

DSC or EVC; **only PAN-based Class II and III DSC are accepted** by the GST Portal for this filing. `[42]`

## Records / Acknowledgement

An ARN is generated on submission, consistent with the pattern documented for other GST returns in this project. **GSTR-10 cannot be edited once filed** — it is a terminal, no-revision return. `[47]`

## Amendments / Corrections

None — see Records/Acknowledgement above; GSTR-10 is not revisable once submitted.

## Late Filing / Late Fee

### Current rule [CURRENT, as found in this pass]
₹200 per day (₹100 CGST + ₹100 SGST), capped at **₹10,000** (₹5,000 CGST + ₹5,000 SGST). `[26][29]`

### Historical relief [HISTORICAL — do not apply to current filings]
A **GST Amnesty Scheme reducing GSTR-10 late fees was in effect from 1 April 2023 to 30 June 2023.** This scheme has **expired** and is **not currently available.** `[27][28][31][33]`

**Do not confuse this with Section 128A** (effective 1 November 2024), which is a **separate, unrelated** conditional waiver of interest/penalties for **Section 73 tax demands for FY 2017-18 to FY 2019-20** — not a GSTR-10 filing-late-fee relief measure at all. `[29]`

### NIL-return late-fee cap
Not independently confirmed as distinct from the general figure above — most sources presented a single undifferentiated late-fee structure without a separate NIL-case reduction (contrast GSTR-4/GSTR-7's confirmed reduced/waived NIL treatment elsewhere in this project). Flagged `REQUIRES VERIFICATION`.

### A single-sourced, recent procedural claim [REQUIRES VERIFICATION — not independently corroborated]
One source states that, **"with effect from February 2026,"** where the last applicable GSTR-3B (filed before cancellation) was itself filed late, the **interest** for that GSTR-3B delay is collected **through GSTR-10** rather than through the ordinary GSTR-3B-linked interest mechanism. `[48]` This is a **single-sourced** claim, specific and recent enough to warrant caution — not cross-verified against any second source or primary notification/circular in this pass. Presented here as a flagged, unconfirmed data point, not as settled current law.

## Consequences

- Late fee/interest as above.
- **Revocation-of-cancellation interaction (an important, non-obvious point):** if a cancellation was **officer-initiated (suo motu)** and the taxpayer later seeks **revocation** (Form GST REG-21, per Rule 23 — available only for suo motu cancellations, not voluntary ones), **the GSTR-10 obligation does not simply disappear** merely because revocation is sought or granted. In practice, jurisdictional officers often **require GSTR-10 filing (or at least all pending periodic returns) as a condition for considering the revocation application**, and non-filing weakens the revocation case. **Section 29(3)** preserves pre-cancellation liabilities regardless of any later revocation. `[16][39][40]` This directly counters an intuitive but incorrect assumption that a reversed cancellation erases the GSTR-10 requirement — `SUPPORTED` by consistent framing across 3 sources, though the precise statutory mechanics of "GSTR-10 as a revocation precondition" (as opposed to general good-compliance-standing) were not independently confirmed against primary rule text.

## Special Cases

- Officer-initiated (suo motu) cancellation followed by a revocation application — see Consequences above.
- NIL GSTR-10 (no stock/ITC/liability) — no CA certificate required.
- The February 2026 GSTR-3B-interest-via-GSTR-10 claim, if confirmed, would represent a special procedural interaction between the final periodic return and the final return itself.

## Common Errors

- **Incorrect/incomplete closing-stock reporting** (inputs, semi-finished goods, finished goods, capital goods) — creates scrutiny risk. `[42]`
- **Overlooking ITC reversal** on stock still held at cancellation — can create additional liability exposure discovered later. `[42]`
- **Missing the 3-month deadline** — computed from the later of effective-cancellation-date or order-date, not simply the application date. `[42]`

## Professional Escalation

Per `../../CLAUDE.md` §13:
- Computing the capital-goods ITC-reversal formula accurately, especially for assets with irregular usage histories.
- Any officer-initiated cancellation where revocation is being considered — given GSTR-10's role as a practical (if not strictly statutory) precondition.
- Confirming the February 2026 GSTR-3B-interest-via-GSTR-10 claim before relying on it, given its single-sourced status.
- Any scenario involving significant closing stock value, given the "higher of ITC-reversal or output-tax" rule can produce a materially different (and non-obvious) result from a simple ITC-reversal calculation alone.

## Sources

See `../../01_raw_sources/gst/gstr_10/SOURCES.md` — 48 sources total (4 official/T1–T2, 44 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict was logged to `../../05_conflicts_and_review/conflicts/` for GSTR-10 specifically in this pass (a separate conflict was logged for the sibling procedure, GSTR-11 — see `../gstr_11.md`). The historical amnesty scheme (1 April–30 June 2023) was cleanly resolved as expired/historical, distinct from the unrelated Section 128A relief measure. The GST-registration-cancellation-vs-GSTR-10 distinction, and the revocation-does-not-erase-the-obligation nuance, were both explicitly documented per the task's specific emphasis. Several claims flagged `REQUIRES VERIFICATION` (the February 2026 GSTR-3B-interest-via-GSTR-10 claim, NIL-return late-fee cap, exact revocation-precondition statutory mechanics).

## Open Questions

1. **The "February 2026, GSTR-3B interest collected through GSTR-10" claim** — single-sourced, not cross-verified.
2. **GSTR-10's NIL-return late-fee cap**, if distinct from the general ₹10,000 cap.
3. **Exact statutory mechanics of "GSTR-10 as a revocation precondition"** — described consistently across sources as practice/administrative reality, not pinned to a specific rule provision making it a formal precondition.
4. **Whether the 3-month deadline itself has ever been extended by notification** (analogous to the historical due-date extensions seen for other returns in this project) — not identified in this pass, but not affirmatively ruled out either.
