# GSTR-8 (Return for GST TCS by E-Commerce Operators)

Built from `../../02_extracted_knowledge/gst/gstr_8.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions beyond the base template: `Data Source Mapping` and `MyCA Applicability Connection` (established in prior procedures).

## ⚠️ Read this before anything else in this file

1. **GST TCS (Section 52, CGST Act) is an entirely separate system from Income Tax TCS (Section 206C, Income-tax Act).** Income Tax TCS under Section 206C(1H) (sale-of-goods, receipt-basis) has **ceased to apply entirely from 1 April 2025** — GST TCS under Section 52 continues independently, on a supply basis, specific to e-commerce operators.
2. **Not every business that sells through an e-commerce platform is an "e-commerce operator."** An ordinary seller listing products on Amazon/Flipkart is a *supplier using* an ECO's platform — the GSTR-8 obligation falls on the platform itself (Amazon, Flipkart), not the seller. A business selling only its own goods via its own site is also not an ECO. This distinction is the single most consequential applicability fact for this procedure.

## Procedure Metadata

- **Procedure ID:** PROC-GST-016 (new)
- **Procedure name:** GSTR-8 — Return for GST TCS by E-Commerce Operators
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central) and state GST departments; filed via the main GST Portal (gst.gov.in).

## Applicability

- **WHAT is GSTR-8:** The monthly return filed by every e-commerce operator (ECO) collecting TCS under Section 52, reporting taxable supplies made by third-party suppliers through its platform, consideration collected, and TCS collected.
- **WHO is an ECO (Section 2(45)):** A person who owns, operates, or manages a digital/electronic platform through which **other (third-party)** suppliers sell goods/services (e.g., Amazon, Flipkart, Uber, Swiggy).
- **WHO is NOT an ECO:** A platform owner selling only its own goods (no third-party facilitation); an ordinary business merely selling *through* someone else's platform — that business is a supplier, not an operator.
- **WHO must file GSTR-8:** Every ECO required to collect TCS on supplies facilitated through its platform — registration compulsory under Section 24(x), irrespective of turnover.
- **WHEN it applies:** Each month an ECO facilitates a taxable supply by a third-party registered supplier through its platform.
- **Applicable entity types:** Not gated by the 12 entity types in `../../00_master/ENTITY_TYPES.md` directly — gated by the platform-operator role, which a business of any entity type could in principle hold, though in practice concentrated among larger marketplace businesses.

## Legal Basis

Section 2(45), CGST Act, 2017 (ECO definition); Section 52, CGST Act, 2017 (TCS requirement, rate, "net value of taxable supplies"); Section 24(x), CGST Act, 2017 (compulsory ECO registration); CGST Notification No. 15/2024-Central Tax, dated 10 July 2024 (current 0.5% rate). Full detail and per-claim confidence: `../../02_extracted_knowledge/gst/gstr_8.md`.

## Frequency

**Monthly.**

## Deadline

**10th of the month following the tax period** (or as amended by notification).

## Prerequisites

- **Prerequisites:** GST registration as an ECO (Section 24(x), compulsory regardless of turnover).
- **Required registrations:** ECO Registration — cross-reference `../../02_procedures/gst/GST-Registration.md` for general mechanics.

## TCS Rate and Calculation

- **[CURRENT, effective 10 July 2024]** 0.5% of net value of taxable supplies — 0.25% CGST + 0.25% SGST (intra-state), or 0.5% IGST (inter-state).
- **[HISTORICAL, before 10 July 2024]** 1% (0.5%+0.5%, or 1% IGST) — halved by Notification 15/2024-CT.
- **"Net value of taxable supplies"** = aggregate value of taxable supplies made through the ECO by registered suppliers during the month, **minus** the aggregate value of supplies returned during that same month. Excludes tax components. The rate is uniform regardless of the underlying product's own GST rate.

## Required Information

- **Table 3:** supplies attracting TCS — gross value to registered and unregistered persons, and value of supplies returned.
- **Table 4:** amendments to supplies-attracting-TCS details from earlier statements.

## Amendment Rules

**Unresolved internal inconsistency in sources reviewed**: one description suggests Table 4 amendments are allowed only once (where the original wasn't yet accepted or was rejected by the supplier); another suggests no limit where the supplier took no action at all. **Not reconciled in this pass** — `REQUIRES VERIFICATION` before relying on either version.

## Required Documents

Underlying platform transaction records (order/sale/return data) — not independently detailed to a specific document list in this pass.

## Step-by-Step Procedure

High-level only, per this project's scope boundary:

### Step 1
Confirm ECO status (owns/operates/manages the platform, facilitates third-party sales).

### Step 2
Compute net value of taxable supplies per supplier for the month (gross facilitated supplies minus returns).

### Step 3
Collect TCS at 0.5% (split by intra-/inter-state).

### Step 4
Deposit collected TCS.

### Step 5
File GSTR-8 by the 10th of the following month.

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in).

## Payment

TCS collected must be deposited by the ECO. Supplier-side credit mechanics presumed to mirror GSTR-7's recipient-acceptance pattern (auto-population into supplier's GSTR-2A, requiring active acceptance before reaching Electronic Cash Ledger) — inferred by structural analogy, not independently re-confirmed for GSTR-8 — `REQUIRES VERIFICATION`.

## Verification

Presumed DSC/EVC by analogy to the general GST-return pattern — not independently confirmed for GSTR-8 specifically — `REQUIRES VERIFICATION`.

## Records / Acknowledgement

Not independently researched beyond the general ARN-on-submission pattern.

## Penalties / Consequences — Late Fee, Interest

- ₹200/day (₹100 CGST + ₹100 SGST), capped at **₹5,000**.
- **Interest:** 18% per annum.
- **Unlike GSTR-7, no NIL-return late-fee waiver was found for GSTR-8** — a NIL TCS return filed late reportedly still incurs the full per-day penalty. Documented as a deliberate point of contrast, not assumed to mirror GSTR-7.

## A Narrow, Conditional Interest-Waiver Relief Measure

CBIC has, on at least one occasion (and per a separate earlier instance found in this pass, possibly more than once), waived interest on delayed GSTR-8 filing for **specified** ECOs who had already deposited collected TCS but couldn't file on time due to **portal technical glitches** — interest waived from deposit date to filing date. **This is narrow and conditional, not a standing "GSTR-8 has no interest" rule** — should not be relied upon as a default expectation without confirming a currently-operative notification covers the specific circumstances.

## Special Cases

ECOs facilitating both goods and services (uniform 0.5% rate); supplies returned across different months (cross-period netting mechanics not independently detailed); an ECO also selling its own goods on the same platform (own-account sales excluded from TCS; separation mechanics not independently detailed).

## Common Errors

Not independently researched to a sourced catalogue in this pass — left as "Not yet researched," per `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Determining ECO status where a platform arrangement is ambiguous (e.g., hybrid own-goods-plus-marketplace models).
- Resolving the unreconciled amendment-frequency inconsistency before relying on it for actual filing corrections.
- Any interest-waiver claim — confirming whether a specific delay genuinely falls within a currently-operative relief notification's scope.
- Cross-period return/refund netting questions.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| ECO status (own-platform vs. third-party facilitation) | BUSINESS PROFILE (coarse) | `BP-206` captures e-commerce involvement, but conflates ECO-itself with ECO-supplier — see MyCA Applicability Connection below; this is the SAME gap already flagged in GSTR-1 and E-Way Bill research, now most consequential here. |
| Platform transaction data (gross supplies, returns, per-supplier breakdown) | DOCUMENT-DERIVABLE or AUTOMATABLE (from the platform's own order-management system) | An ECO's own platform is itself the primary data source — likely a different integration surface than Tally/accounting software (which the rest of this project has generally assumed) — see gap below. |
| Supplier registration status (per third-party seller) | DOCUMENT-DERIVABLE | Needed to confirm TCS applies (registered suppliers only). |
| Net-value computation (gross minus returns) | AUTOMATABLE, if platform data is accessible | Formulaic once the underlying gross/returns figures are available. |

**What MyCA would need to know to eventually support this procedure:** (1) a reliable ECO-vs-supplier distinction, which the current `BP-206` question cannot make; (2) access to the platform's own transaction/order data — a fundamentally different data source than the Tally/accounting-software integration surface this project has generally assumed elsewhere, since an ECO's relevant data lives in its marketplace/platform system, not in conventional bookkeeping software; (3) per-supplier registration-status data to confirm TCS applicability.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### Relevant business-profile questions (`../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md`)

- `BP-206` (Does the business supply goods/services through an e-commerce operator, **or itself operate as one**?) — a **single Yes/No question conflating two entirely different roles**: an ordinary seller merely using a platform (never files GSTR-8) versus the platform operator itself (always files GSTR-8, if TCS-collecting). This is the **same BP-206 coarseness gap already flagged in this project's GSTR-1 and E-Way Bill research** ("can't distinguish ECO-supplier from ECO-itself") — but here it is not a secondary concern, it is **the entire applicability determination for this specific procedure**. A `BP-206 = Yes` answer currently cannot tell MyCA whether the business needs GSTR-8 at all, or merely needs to know its own supplier-side GST-registration obligations (a completely different, and far more common, consequence of the same underlying e-commerce fact).
- `BP-009` (GST registered?) — precondition.

### E-commerce operator status, platform/operator role, supplies facilitated, supplier/customer transaction structure

**None of these four task-specified dimensions can be resolved from `BP-206` alone**, given its conflated framing. Determining actual GSTR-8 applicability requires knowing not just "is e-commerce involved" but specifically "does this business own/operate the platform, and does it facilitate sales for OTHER registered persons through it" — a materially more specific question than what `BP-206` currently asks.

### Genuine gaps discovered (documented, not silently fixed)

1. **`BP-206`'s ECO-supplier/ECO-itself conflation is the single most consequential instance of this recurring gap found across this project's research to date** — for GSTR-1 and E-Way Bill, the conflation was a secondary complication; here, it is the entire applicability question for a procedure. Strongly reinforces the case (not decided here) for splitting `BP-206` into two distinct questions in a future questionnaire revision.
2. **No dedicated GSTR-8 procedure-level rule exists in `01_applicability/`** — the tenth consecutive GST procedure with this gap.
3. **No BP question addresses whether the business's e-commerce platform serves third-party sellers**, as distinct from being a direct-to-consumer sales channel for the business's own goods.
4. **This project's general assumption of Tally/accounting-software as the primary integration surface (visible throughout prior Data Source Mapping sections) does not fit an ECO's actual data source**, which is its own platform/marketplace system — a structural mismatch worth flagging for whoever designs MyCA's actual integration architecture, since an ECO-focused feature would need a different data-access strategy than the SME-accounting-software-focused approach assumed elsewhere.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/gstr_8/SOURCES.md` (37 sources: 5 official/T1–T2, 32 secondary T3–T5) and `../../02_extracted_knowledge/gst/gstr_8.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` this pass. The TCS rate reduction (1%→0.5%, effective 10 July 2024) resolved cleanly as current-vs-historical. GST TCS was explicitly and repeatedly distinguished from Income Tax TCS (Section 206C(1H), itself now repealed). One internal source inconsistency (amendment-frequency limits) was identified and flagged rather than silently resolved. The interest-waiver relief measure was documented as narrow/conditional, not generalized. Several further claims flagged `REQUIRES VERIFICATION` (supplier-credit mechanics, verification method, incorrect-reporting consequences, cross-period netting). See `../../02_extracted_knowledge/gst/gstr_8.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-27 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies; the most specific dated anchor is CGST Notification No. 15/2024-Central Tax, dated 10 July 2024 (current 0.5% TCS rate).
