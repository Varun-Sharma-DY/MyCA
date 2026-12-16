# GSTR-8 (Return for GST TCS by E-Commerce Operators) — Extracted Knowledge

Research conducted 2026-08-27, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/gstr_8/SOURCES.md`. Structure follows `../../CLAUDE.md` §10's template.

## ⚠️ Two things to get right before reading further

1. **GST TCS (Section 52, CGST Act) is an entirely separate system from Income Tax TCS (Section 206C, Income-tax Act).** Income Tax TCS under Section 206C(1H) — the sale-of-goods-above-₹50-lakh provision most commonly confused with GST TCS — operated on a **receipt basis** (collected when payment is received) and, notably, **ceased to apply entirely from 1 April 2025** (a sunset, not merely a rate change). GST TCS under Section 52 is a **supply-basis** mechanism specific to **e-commerce operators**, and continues to apply independently of the Income Tax provision's repeal. `[34][35][36]`
2. **Not every business that sells through an e-commerce platform is an "e-commerce operator."** An ordinary seller merely listing products on Amazon/Flipkart-style platforms is a **supplier using the ECO's platform** — the GSTR-8/Section 52 TCS obligation falls on the **platform** (Amazon, Flipkart, etc.), not on the individual seller. A business selling only its own goods through its own website is not an ECO either — ECO status specifically requires facilitating **third-party** suppliers' sales through a platform the person owns/operates/manages. `[19][21][22]`

## Procedure

**GSTR-8** is the **monthly** return filed by every **e-commerce operator (ECO)** required to collect **Tax Collected at Source (TCS)** under **Section 52, CGST Act**, reporting the taxable supplies made by other (third-party) suppliers through its platform, the consideration collected, and the TCS amount collected on those supplies. `[6][7]`

## Legal Basis

- **Section 2(45), CGST Act, 2017** — defines "electronic commerce operator" as any person who owns, operates, or manages a digital/electronic facility or platform for electronic commerce. `[19]`
- **Section 52, CGST Act, 2017** — the TCS collection requirement, rate, and "net value of taxable supplies" computation basis. `[3][18]`
- **Section 24(x), CGST Act, 2017** — compulsory GST registration for every ECO, irrespective of turnover. `[19][22]`
- **CGST Notification No. 15/2024-Central Tax, dated 10 July 2024** — reduced the TCS rate from 1% to 0.5%, effective **10 July 2024**. `[5][15][17]` — `SUPPORTED`, corroborated by multiple independent sources; the primary notification text was not independently fetched.

## WHO Is an E-Commerce Operator (and Who Is NOT)

An ECO is a person who **owns, operates, or manages** a digital/electronic platform through which **other (third-party) suppliers** sell goods/services. Examples: Amazon, Flipkart, Snapdeal (goods); Uber, Ola, Swiggy (services). `[19][22]`

**NOT an ECO:**
- A person who owns/operates a platform but sells **only their own goods/services** through it (no third-party facilitation) — e.g., a manufacturer selling exclusively via its own branded website. `[21]`
- An ordinary business that merely **lists/sells products through** someone else's platform (e.g., a seller on Amazon) — this business is a **supplier using an ECO's services**, not itself an ECO. `[19][21]`

**This distinction is the single most consequential applicability fact for GSTR-8** — the overwhelming majority of businesses that "sell through e-commerce" are suppliers, not operators, and never file GSTR-8 themselves; only the (typically much smaller number of) platform-owning businesses do.

## Applicability — WHO Must File

Every ECO required to collect TCS under Section 52 on supplies of goods/services made by other registered suppliers through its platform. **Registration is compulsory, irrespective of turnover** (Section 24(x)). `[6][19][22]` Suppliers selling **through** a TCS-collecting ECO are, separately, themselves compulsorily registrable irrespective of their own turnover threshold (a distinct Section 24 category, already noted generally in `../../01_applicability/APPLICABILITY_RULES.md`'s RULE-GST-002 framing — see MyCA Applicability Connection in the procedure file).

## TCS Rate and Calculation

### Current rate [CURRENT, effective 10 July 2024]
**0.5%** of the "net value of taxable supplies" — split as **0.25% CGST + 0.25% SGST** (intra-state) or **0.5% IGST** (inter-state). `[5][15][17]`

### Historical rate [HISTORICAL, before 10 July 2024]
**1%** (0.5% CGST + 0.5% SGST, or 1% IGST) — halved by CGST Notification 15/2024-CT. `[15]`

### "Net value of taxable supplies" — the calculation base
The **aggregate value of taxable supplies** of goods/services made during a month by registered suppliers through the ECO, **reduced by** the aggregate value of taxable supplies **returned** to those suppliers during the same month. `[12][18]`

- Computed on the value **excluding** CGST/SGST/UTGST/IGST/cess shown on the invoice.
- **The TCS rate does not vary with the underlying product's own GST rate** — a 5%-GST item and an 18%-GST item both attract the same 0.5% TCS on their respective net taxable value. `[18]`

## Trigger

An ECO facilitating a taxable supply by a third-party registered supplier through its platform, for each month such facilitated supplies occur.

## Frequency

**Monthly.**

## Deadline — Due Date

**10th of the month following the tax period** (or as amended by notification). `[6][9][30]` No current-vs-historical due-date change was identified for GSTR-8 in this pass.

## Prerequisites

- GST registration as an ECO (Section 24(x), compulsory regardless of turnover).

## Required Information

- **Table 3:** details of supplies attracting TCS — gross value of supplies made to both registered and unregistered persons through the platform, and the value of supplies returned. `[2]`
- **Table 4:** amendments to supplies-attracting-TCS details from earlier statements. `[2]`

*(A complete field-by-field enumeration comparable to this project's deepest prior GSTR research was not fully reproduced in this pass; the table numbers and general structure above are corroborated, but exact sub-field lists were not independently verified against a primary schema document.)*

## Amendment Rules

Sources in this pass gave **inconsistent detail** on amendment frequency: one description suggested amendments in Table 4 are allowed **only once**, where the original TCS details were **not yet accepted** (or were **rejected**) by the supplier in their own TDS/TCS credit table; another description from the same search result suggested **no limit** on the number of amendments where the supplier has taken **no action** at all on the original record (accessed via the "Uploaded by the e-commerce operator" tab). **This apparent internal inconsistency was not resolved in this pass** — flagged `REQUIRES VERIFICATION` rather than asserting either version as definitive. `[2]`

## Required Documents

Underlying platform transaction records (order/sale/return data) supporting the Table 3/4 figures — not independently detailed to a specific document list in this pass.

## Step-by-Step Procedure

High-level only, per this project's established scope boundary:

### Step 1
Confirm ECO status (owns/operates/manages the platform, facilitates third-party sales — not merely an own-goods seller).

### Step 2
Compute net value of taxable supplies per supplier (gross facilitated supplies minus returns) for the month.

### Step 3
Collect TCS at 0.5% (0.25%+0.25% intra-state, or 0.5% IGST inter-state) on that net value.

### Step 4
Deposit collected TCS with the government.

### Step 5
File GSTR-8 by the 10th of the following month, reporting supplier-wise TCS details (Table 3) and any amendments (Table 4).

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in).

## Payment

TCS collected must be deposited by the ECO; the underlying supplier's credit mechanics mirror GST TDS's recipient-credit pattern (auto-population into the supplier's GSTR-2A, requiring supplier acceptance before reaching their Electronic Cash Ledger) — this is inferred by structural analogy to GSTR-7's confirmed mechanics (`../gstr_7.md`), not independently re-confirmed by a GSTR-8-specific source in this pass. `REQUIRES VERIFICATION`.

## Verification

Not independently detailed to the same depth as other returns in this pass — presumed DSC/EVC by analogy to the general GST-return verification pattern. `REQUIRES VERIFICATION`.

## Records / Acknowledgement

Not independently researched in this pass beyond the general ARN-on-submission pattern common to GST returns generally in this project.

## Late Filing / Late Fee

### Current rule [CURRENT]
- ₹200/day (₹100 CGST + ₹100 SGST), capped at **₹5,000.** `[29]`
- **Interest:** 18% per annum. `[29]`
- **Unlike GSTR-7's confirmed NIL-return late-fee waiver (since 22 June 2024), no equivalent NIL-return waiver was found for GSTR-8** in this pass — a NIL TCS return filed late reportedly still incurs the full per-day penalty. `[29]` This is an explicit, deliberate point of contrast documented here rather than assumed to mirror GSTR-7's treatment.

## A Narrow, Conditional Interest-Waiver Relief Measure

CBIC has, on at least one occasion, issued relief **waiving interest** on delayed GSTR-8 filing for **specified** ECOs who had **already deposited** the collected TCS in their electronic cash ledger but could not file on time due to **portal technical glitches**. Interest is waived from the date of cash-ledger deposit until actual filing, for the affected operators/periods. `[31][32]` A separate, earlier instance of a similarly-framed relief measure was also found (referenced as "Notification CT 08/2022"), suggesting this is a **recurring type of narrow, conditional relief** rather than a standing general rule. `[33]` **This is NOT a general "GSTR-8 has no interest" rule** — it applies only to specified operators/periods under specified conditions (tax already deposited, portal-caused delay) — and should not be relied upon as a default expectation.

## Consequences

Beyond late fee/interest, incorrect-reporting consequences (e.g., under- or over-collection of TCS relative to actual net taxable value) were not extensively detailed in the sources reviewed in this pass — flagged as an open question.

## Special Cases

- ECOs facilitating both goods and services (rate/mechanics apply uniformly at 0.5%, per the sources reviewed).
- Supplies returned within the same month (netted against gross supplies in the "net value" computation) vs. returns in a later month (mechanics for cross-period returns not independently detailed in this pass).
- An ECO that is also itself a direct seller of its own goods on the same platform — the TCS obligation applies to the **facilitated third-party supplies**, not to the ECO's own-account sales; the precise mechanics of separating the two within one platform's records were not independently detailed in this pass.

## Common Errors

Not independently researched to a sourced catalogue in this pass — left as "Not yet researched," consistent with `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## Professional Escalation

Per `../../CLAUDE.md` §13:
- Determining ECO status itself where a business's platform arrangement is ambiguous (e.g., a hybrid own-goods-plus-marketplace model).
- Resolving the unreconciled amendment-frequency inconsistency (once-only vs. unlimited) before relying on either for actual filing corrections.
- Any interest-waiver claim — confirming whether a specific delay genuinely falls within a currently-operative relief notification's scope, given this is narrow and conditional, not a standing rule.
- Cross-period return/refund netting questions affecting the "net value of taxable supplies" computation.

## Sources

See `../../01_raw_sources/gst/gstr_8/SOURCES.md` — 37 sources total (5 official/T1–T2, 32 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict was logged to `../../05_conflicts_and_review/conflicts/` in this pass. The TCS rate reduction (1% → 0.5%, effective 10 July 2024) resolved cleanly as current-vs-historical, anchored to a named notification corroborated by multiple sources. GST TCS was explicitly and repeatedly distinguished from Income Tax TCS (Section 206C(1H)), including the important fact that the income-tax provision has itself been repealed (effective 1 April 2025) while GST TCS continues independently. One internal inconsistency across a single search result (amendment-frequency limits) was identified and flagged `REQUIRES VERIFICATION` rather than silently resolved in either direction. The interest-waiver relief measure was documented as narrow and conditional, not generalized into a standing rule. Several further claims flagged `REQUIRES VERIFICATION` (supplier-credit mechanics, verification method, incorrect-reporting consequences, cross-period return netting).

## Open Questions

1. **Amendment-frequency rule for Table 4** — once-only vs. unlimited, internally inconsistent across sources reviewed.
2. **Supplier-side credit mechanics** — inferred by analogy to GSTR-7, not independently confirmed for GSTR-8 specifically.
3. **GSTR-8 verification mechanism (DSC/EVC specifics)** — assumed by analogy, not independently confirmed.
4. **Consequences of incorrect TCS reporting** (over/under-collection) — not detailed in sources reviewed.
5. **Cross-period return/refund netting mechanics** for the "net value of taxable supplies" computation.
6. **Precise current scope of the interest-waiver relief measure(s)** — which operators, which periods, whether currently still available or historical/expired.
7. **Mechanics for an ECO that also sells its own goods on the same platform** — separating own-account sales from TCS-triggering facilitated sales.
