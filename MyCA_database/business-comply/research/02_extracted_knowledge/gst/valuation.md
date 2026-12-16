# GST Valuation — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/valuation/SOURCES.md`.

## Legal Basis

**Section 15, CGST Act, 2017** — the primary valuation provision. **CGST Rules, 2017, Chapter IV — Rules 27–35** — the mechanical valuation methods used when Section 15(1)'s plain transaction-value test cannot be applied. **56th GST Council Meeting (September 2025) / Circular No. 251/08/2025-GST / Circular No. 253/10/2025-GST** — current reform of the post-supply-discount condition in Section 15(3)(b). **Finance Act, 2026** — a *further* Section 15(3)(b) amendment, enacted but **not yet commenced** as of 2026-08-30 (effective date not yet notified) — flagged explicitly so this is never mistaken for current law.

## Section 15(1) — The Transaction Value Test (Ordinary Case)

The value of a supply is the **price actually paid or payable**, provided:
1. The supplier and recipient are **not related** persons, and
2. **Price is the sole consideration** for the supply.

If either condition fails, transaction value cannot be used and the Chapter IV Rules (below) take over.

## Section 15(2) — Mandatory Inclusions

- Any taxes/duties/cesses/fees/charges under any law **other than GST itself**, if charged separately by the supplier.
- Any amount the **supplier is liable to pay** but which has instead been incurred by the **recipient** and not included in the price.
- **Incidental expenses** — commission, packing, and any amount charged by the supplier for anything done at the time of, or before, delivery.
- **Interest, late fee, or penalty** for delayed payment of consideration.
- Subsidies directly linked to price, **except** subsidies given by the Central or State Government (government subsidies are specifically excluded from this inclusion).

## Section 15(3) — Exclusions (Discounts)

- **Discount given before or at the time of supply**, if it is duly recorded in the invoice — excluded from value.
- **Discount given after the supply** (post-supply discount) — excluded **only if**:
  - **[CURRENT, since the 56th GST Council Meeting reform, September 2025]** A GST-compliant **credit note** has been issued by the supplier under Section 34, **and** the recipient **reverses the corresponding ITC** attributable to that discount. The previously-mandatory condition that the discount be **established by an agreement entered into before or at the time of supply, and specifically linkable to relevant invoices**, has been **removed** — post-supply discounts can now be given without any pre-existing agreement, so long as the ITC-reversal condition is met.
  - **[HISTORICAL, pre-reform]** Required both a pre-existing agreement establishing the discount **and** a specific-invoice linkage, in addition to ITC reversal by the recipient — this dual condition created significant compliance friction and disputes, which the 2025 reform was designed to resolve.
- **Financial / commercial credit notes** (i.e., credit notes issued for purely commercial reasons, not adjusting the GST-taxable value) have **no effect** on the supplier's value of supply or tax liability, and correspondingly **the recipient is not required to reverse any ITC** on account of such a note (Circular 251/08/2025-GST). This is the exact same financial-vs-commercial credit note distinction already documented in `../invoicing.md`'s Section 34(2) finding — **this is the valuation-side (Section 15) mirror of that same reform package**; Section 34(2) governs the supplier's output-liability reduction, Section 15(3)(b) governs whether the discount is excluded from taxable value in the first place, and both now hinge on the same underlying fact (did the recipient reverse ITC / is this a genuine GST-adjusting credit note).
- **Circular 253/10/2025-GST** additionally withdrew a previously-required **CA-certificate** condition for claiming the discount-exclusion (a further compliance simplification within the same reform wave).
- **[NOT YET IN FORCE]** Finance Act 2026 further amends Section 15(3)(b) by omitting clause (i) entirely — enacted but **effective from a date yet to be notified**. Until that date is notified, the **September-2025-reformed** position (above) remains the operative current law. `REQUIRES VERIFICATION` — the effective-date notification should be checked before this is treated as settled.

## Chapter IV Rules — When Transaction Value Cannot Be Used

| Rule | Scenario | Method |
|---|---|---|
| **Rule 27** | Consideration not wholly in money (barter/part-exchange) | Open market value; or money consideration plus money-equivalent of the non-money part; or value of like-kind-and-quality supply; or (residually) cost-based/Rule 31 |
| **Rule 28** | Supply between **related** or **distinct persons** (e.g., separate GSTINs of the same PAN, principal-to-branch), other than through an agent | Open market value; or value of like-kind-and-quality supply; **proviso**: where the recipient is eligible for full ITC, the value **declared on the invoice** is deemed to be the open market value (a significant practical relief for most B2B related-party/distinct-person transactions) |
| **Rule 29** | Supply through an **agent** (principal-to-agent or agent-to-third-party) | Open market value of goods; or, at the supplier's option, 90% of the price charged by the recipient to an unrelated third party for like-kind-and-quality goods; or Rule 30/31 |
| **Rule 30** | Cost-based valuation (residual fallback for goods/services where Rules 27–29 don't resolve it) | **110% of the cost** of production/manufacture/acquisition (goods) or cost of provision (services) |
| **Rule 31** | Residual method — genuine last resort | Value determined using **reasonable means consistent with Section 15's principles**, applied with flexibility in the order of Rules 30/31 at the taxpayer's discretion in specific cases (e.g., for pure-agent-adjacent or non-standard transactions) |
| **Rule 32** | Special-case supplies: money changing (32(2)); air-travel-agent booking commission (32(3), deemed at 5% of basic fare for domestic, 10% for international, unless actual commission is used); life insurance business (32(4)); buying/selling second-hand goods where no ITC was availed on purchase (32(5) — value = **selling price minus purchase price**, i.e., margin-only taxation; negative margin is ignored, not a refund); tokens/vouchers/coupons/stamps (32(6) — face value less the money value of goods/services); lottery/betting/gambling/horse racing (32(7)) | Category-specific formulas, each a self-contained valuation method that overrides the general transaction-value test for that category |
| **Rule 33** | **Pure agent** — amounts incurred by a supplier on behalf of the recipient, to be excluded from the supplier's own value of supply | Excluded **only if all conditions are met**: (i) contractual authorization to act as pure agent for that specific expenditure; (ii) the pure agent neither holds nor intends to hold title to the goods/services procured; (iii) the pure agent does not use the procured goods/services for its own interest; (iv) the pure agent receives **only the actual amount incurred**, recovered separately from its own service fee — any markup on the reimbursed amount disqualifies the pure-agent exclusion for that amount entirely |

## Related-Party / Distinct-Person Valuation — Practical Notes

"Distinct persons" (Section 25(4)/(5)) includes separate GSTINs of the same PAN across states, and a head office vs. branch — a genuinely common scenario for any multi-state or multi-registration business, not a rare edge case. The **Rule 28 full-ITC-recipient proviso** (invoice value deemed open market value) is the practical relief that makes most ordinary inter-branch/inter-GSTIN B2B transfers valuation-neutral in effect, provided the recipient branch has full ITC eligibility.

## RCM Valuation

Tax under RCM is computed on the same **Section 15 value** as a forward-charge supply would be — no separate RCM-specific valuation rule exists as a general matter (cross-referenced to `../rcm.md`, confirmed only at a summary level in this pass — `REQUIRES VERIFICATION` for any RCM-category-specific valuation nuance).

## Ordinary vs. Special Valuation Cases (Task-Required Distinction)

- **Ordinary transaction-value cases**: unrelated parties, price is sole consideration, no barter/non-monetary element — the vast majority of B2B/B2C transactions. **AUTOMATABLE** given accurate invoice data.
- **Special valuation cases requiring judgment**: related-party/distinct-person transactions (Rule 28), agent transactions (Rule 29), any transaction with a non-monetary or partly-non-monetary consideration (Rule 27), pure-agent expense treatment (Rule 33, with its strict four-condition test), second-hand goods margin scheme (Rule 32(5)), and any residual/cost-based fallback (Rules 30/31) — these require either specialized data (open market value comparables, cost data) or genuine legal/factual judgment (is this really a pure agent arrangement? is this discount a genuine GST-adjusting credit note or a financial one?).

## Dependencies on Other GST Procedures

- **GST Invoicing, Credit Notes & Debit Notes** (`../invoicing.md`) — the Section 34(2)/credit-note mechanics that Section 15(3)(b)'s post-supply-discount condition directly depends on; the two findings (Section 34(2) there, Section 15(3)(b) here) are the **same underlying 2025 reform** viewed from the supplier's-liability side vs. the taxable-value side respectively.
- **GST ITC** (`../itc.md`) — the recipient's ITC-reversal obligation is the linchpin condition for both the Section 15(3)(b) exclusion and the Section 34(2) liability-reduction.
- **RCM** (`../rcm.md`) — RCM tax uses the same Section 15 valuation base.
- **Time of Supply / Place of Supply** (`../time_of_supply.md`, `../place_of_supply.md`, both researched in this same task) — valuation, time of supply, and place of supply are three independent determinations that together complete a transaction's tax computation (how much, when, where/which tax type).

## Professional Escalation

Per `CLAUDE.md` §13:
- Related-party/distinct-person valuation where the recipient does **not** have full ITC eligibility (the Rule 28 proviso relief does not apply) — open market value determination is inherently judgment-heavy.
- Pure-agent classification disputes — a frequently litigated area given the strict four-condition test.
- Any residual-method (Rule 31) valuation, by definition a last-resort, fact-specific determination.
- Distinguishing a genuine GST-adjusting (Section 34-compliant) credit note from a financial/commercial one, given the direct tax consequence now attached to that distinction.

## Sources

See `../../01_raw_sources/gst/valuation/SOURCES.md` (25 sources: 10 official/T1–T2, 15 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Core Section 15 framework and Rules 27–33 are well-corroborated. The September 2025 Section 15(3)(b) reform is corroborated by 5+ sources including direct cross-reference to the already-researched Section 34(2) finding, but not independently primary-text-verified. The Finance Act 2026 further amendment's not-yet-commenced status is explicitly flagged, not treated as current law. No conflict logged.

## Open Questions

1. Rule 31A (lottery/betting/gambling/horse racing) as a possibly-distinct rule from Rule 31/32(7) — not independently, exhaustively confirmed — `REQUIRES VERIFICATION`.
2. Exact effective-date notification status of the Finance Act 2026 further Section 15(3)(b) amendment — must be re-checked before treating it as current law.
3. Import/export customs-valuation interaction with GST valuation on imports — not deep-researched in this pass — `REQUIRES VERIFICATION`, likely belongs to a future import/export procedure.
4. Any RCM-category-specific valuation nuance beyond the general "same Section 15 value" position — `REQUIRES VERIFICATION`.
