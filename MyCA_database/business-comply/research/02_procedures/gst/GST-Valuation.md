# GST Valuation

Built from `../../02_extracted_knowledge/gst/valuation.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Highlighted recent change

Section 15(3)(b)'s post-supply-discount condition was reformed (56th GST Council Meeting, September 2025 / Circular 251/08/2025-GST): the mandatory **pre-existing agreement** requirement was removed — the sole remaining condition is that the recipient **reverses ITC** via a Section-34-compliant credit note. This is the valuation-side mirror of the Section 34(2) credit-note finding already documented in `../GST-Invoicing-Credit-Debit-Notes.md`. A **further** amendment is on the statute books (Finance Act 2026) but **not yet in force** — do not treat it as current law until its effective date is notified.

## Procedure Metadata

- **Procedure ID:** PROC-GST-035 (new)
- **Procedure name:** GST Valuation
- **Compliance category:** GST
- **Authority:** CBIC / GST Council, under the CGST Act, 2017.

## WHAT / WHY

The rule set that answers **what the taxable value of a supply is** — the base GST is actually computed on. Exists to prevent under-valuation (e.g., artificially low prices between related parties) while giving a simple, mechanical default (transaction value) for the overwhelming majority of ordinary, unrelated-party transactions.

## WHEN (Trigger)

Every taxable supply requires a valuation determination — a per-transaction rule, like time of supply and place of supply.

## WHAT INFORMATION IS REQUIRED (transaction-level)

- Price actually paid or payable.
- Whether supplier and recipient are related persons or distinct persons (same PAN, different GSTIN).
- Whether consideration is wholly monetary.
- Any amounts the recipient pays on the supplier's behalf, or vice versa.
- Discount terms — timing (pre/at-supply vs. post-supply) and, for post-supply discounts, whether a Section-34-compliant credit note is issued and ITC reversed by the recipient.
- Any pure-agent expense pass-through, and whether all four Rule 33 conditions are met.
- Category-specific facts for Rule 32 special cases (second-hand goods purchase price, air-travel-agent fare type, etc.).

## WHAT DOCUMENTS ARE REQUIRED

No dedicated form — reflected in the taxable value field on the invoice; for post-supply discounts, a Section-34-compliant credit note (`../GST-Invoicing-Credit-Debit-Notes.md`) is the operative document.

## HOW — Decision Logic

1. **Are supplier and recipient unrelated, and is price the sole consideration?** If yes → **transaction value = price paid/payable**, adjusted for Section 15(2) inclusions and Section 15(3) exclusions. Most transactions stop here.
2. **If related/distinct persons** (not through an agent) → Rule 28: open market value, or like-kind-and-quality value; **if recipient has full ITC eligibility, invoice value is deemed acceptable** (practical relief).
3. **If through an agent** → Rule 29: open market value, or 90%-of-onward-sale-price option.
4. **If non-monetary/partly-non-monetary consideration** → Rule 27.
5. **If none of the above resolves it** → Rule 30 (110% of cost) or Rule 31 (residual, reasonable means).
6. **Special-case category?** (money changing, air travel agent, life insurance, second-hand goods, vouchers, lottery/betting) → apply the specific Rule 32 sub-rule formula.
7. **Pure-agent reimbursement present?** → exclude only if all four Rule 33 conditions are independently satisfied.
8. **Post-supply discount claimed?** → exclude from value only if a Section-34-compliant credit note is issued and the recipient reverses the corresponding ITC (no pre-agreement condition required, current law).

## WHERE

Not portal-executed — a determination embedded in invoicing/billing and reflected in GSTR-1/GSTR-3B taxable-value fields.

## WHAT HAPPENS AFTER

The determined taxable value, combined with the applicable tax rate, produces the GST amount charged — feeding directly into GSTR-1, GSTR-3B, and the recipient's ITC base.

## WHAT IF SOMETHING GOES WRONG

- **Under-valuation found on audit** (e.g., related-party transaction not at open market value): tax demand, interest (Section 50), and potential penalty under the general demand framework (cross-referenced to `../GST-Payment-and-Ledgers.md`).
- **Pure-agent exclusion improperly claimed** (one condition fails, e.g., a markup was added): the entire reimbursed amount becomes includible in value, not just the markup portion.
- **Post-supply discount claimed without recipient ITC reversal**: the exclusion is denied — supplier's value/liability stands at the pre-discount amount.
- **Financial credit note mistaken for a GST-adjusting one** (or vice versa): mismatched value/liability treatment between supplier and recipient, a genuine reconciliation risk given how recent this distinction is.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Related-party/distinct-person valuation where the recipient lacks full ITC eligibility.
- Pure-agent classification — a frequently litigated, strict four-condition test.
- Any Rule 31 residual-method valuation.
- Distinguishing a genuine GST-adjusting credit note from a financial/commercial one.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Ordinary transaction-value computation (unrelated parties, monetary consideration) | AUTOMATABLE | Direct arithmetic given invoice price and Section 15(2) inclusions/exclusions data. |
| Related-party/distinct-person flagging | AUTOMATABLE, given accurate counterparty-relationship data | Detection is mechanical; the resulting valuation method choice (Rule 28) may still need judgment if the full-ITC proviso doesn't apply. |
| Pure-agent four-condition check | PROFESSIONAL JUDGMENT REQUIRED | Not mechanically verifiable from transaction data alone — requires contractual/factual analysis. |
| Post-supply discount value-exclusion eligibility | PARTIALLY AUTOMATABLE | Mechanical once it's known whether a Section-34-compliant credit note was issued and ITC reversed; the underlying classification (GST-adjusting vs. financial credit note) needs judgment. |
| Rule 32 special-case valuation (second-hand goods, vouchers, etc.) | AUTOMATABLE, given category-specific input data | Formula-driven once the correct sub-rule/category is identified. |

## MyCA Applicability Connection

### Applicability level

**Universal at the transaction level**, alongside Time of Supply and Place of Supply — the third leg of the same rules-engine requirement (how much, when, where).

### Genuine gaps discovered

1. **No transaction-level data model exists for valuation determination** — needs counterparty relationship status (related/distinct person), consideration type (monetary/non-monetary), discount terms and credit-note linkage, and category flags for Rule 32 special cases. This is the **fourth** confirmation in this task (after RCM, Place of Supply, Time of Supply) of the same recurring structural gap — transaction-level input capture is now unambiguously established as a required architectural layer distinct from the business-profile questionnaire, observed independently across all four transaction-facing procedures researched in this task.
2. **No BP question or applicability structure captures a business's related-party/distinct-person transaction exposure** (e.g., inter-branch transfers across GSTINs under the same PAN) — a materially common scenario for any multi-state registered business, with no current representation.
3. **No structure captures whether a business acts as a pure agent** in any of its transactions, or the four-condition compliance status of such arrangements — a narrow but high-stakes fact given the all-or-nothing consequence of failing any one condition.
4. **The financial-vs-GST-adjusting credit note distinction**, already flagged as a new applicability dimension in `../GST-Invoicing-Credit-Debit-Notes.md`'s applicability findings, is now confirmed to have a **second, independent downstream consequence** (Section 15(3)(b) value-exclusion eligibility, not just Section 34(2) liability-reduction) — reinforcing that this single 2025 legal distinction touches multiple procedures and deserves a dedicated applicability-layer representation once the architecture phase begins.

## Sources

`../../01_raw_sources/gst/valuation/SOURCES.md` (25 sources: 10 official/T1–T2, 15 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items). The Finance Act 2026 further Section 15(3)(b) amendment is enacted but not yet in force — explicitly not treated as current law.

## Last Verified

- **Last verified date:** 2026-08-30 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific and most recent anchor is the 56th GST Council Meeting (September 2025) / Circular 251/08/2025-GST and Circular 253/10/2025-GST.
