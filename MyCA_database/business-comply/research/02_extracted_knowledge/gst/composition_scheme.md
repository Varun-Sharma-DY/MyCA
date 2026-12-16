# GST Composition Scheme — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/composition_scheme/SOURCES.md`.

## Legal Basis

- **Section 10, CGST Act, 2017** — the composition-levy provision itself. Sub-sections: 10(1) (goods/general eligibility, turnover cap), 10(2) (five exclusion conditions), 10(2A) (service-provider variant, inserted by the CGST Amendment Act 2018, effective 1 Feb 2019), 10(3) (option lapses on breach), 10(4) (no tax collection from recipient, no ITC), 10(5) (consequences of wrongful availment — regular tax + penalty).
- **CGST Rules, 2017 — Rules 3–7**: Rule 3 (intimation — migrating taxpayers, CMP-01), Rule 4 (effective date of composition option), Rule 5 (conditions and restrictions), Rule 6 (validity of option — including CMP-04 withdrawal and CMP-05/06/07 denial-by-officer process), Rule 7 (rate of tax — the operative rate table).
- **Notification No. 14/2019-CT** (7 March 2019, effective 1 April 2019) — raised the general turnover threshold from ₹1 crore to ₹1.5 crore (₹75 lakh for specified special-category states), superseding Notification 08/2017-CT.
- **Notification No. 2/2019-CT (Rate)** (7 March 2019, effective 1 April 2019) — created the Section 10(2A) service-provider composition scheme: 6% (3% CGST + 3% SGST) up to ₹50 lakh turnover.
- **Notification No. 34/2023-CT** (31 July 2023, effective 1 October 2023) — permits composition dealers to sell **goods** (not services) intra-state through e-commerce operators. `REQUIRES VERIFICATION` — not independently fetched, corroborated only by secondary sources.

## Applicability

**Two parallel composition tracks exist:**

1. **Section 10(1) — goods/mixed suppliers (manufacturers, traders, and Schedule II para 6(b) restaurant-type suppliers):** aggregate turnover in the *preceding* FY did not exceed ₹1.5 crore (₹75 lakh in specified special-category states — Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura, Uttarakhand; note some source variance on whether Assam and Himachal Pradesh are included in the reduced-limit list — flagged `REQUIRES VERIFICATION`).
2. **Section 10(2A) — service providers (and mixed suppliers exceeding the goods-scheme's service tolerance):** aggregate turnover in the preceding FY did not exceed ₹50 lakh, available in **all** states uniformly (no special-category-state reduction for this track).

**Not eligible (Section 10(2) exclusions, all tracks):**
- Supplier of services other than restaurant-type (Schedule II para 6(b)) supplies — except under the separate 10(2A) service track.
- Supplier of goods not leviable to GST (non-taxable goods).
- Inter-state outward supplier of goods or services (with a narrow carve-out for certain services per Notification 2/2019-CT(Rate) itself for the 10(2A) track — treated as `REQUIRES VERIFICATION`, not independently confirmed).
- Supplier through an e-commerce operator required to collect TCS under Section 52 — **except**, since 1 October 2023 (Notification 34/2023-CT), intra-state sale of **goods** only.
- Manufacturer of notified goods (ice cream, pan masala, all tobacco/manufactured tobacco substitutes — the commonly-cited trio; the complete current notified list is `REQUIRES VERIFICATION`, not exhaustively confirmed from primary text in this pass).
- Casual taxable person or non-resident taxable person.
- A person holding stock procured from an unregistered supplier without having paid tax under RCM where applicable, or stock procured inter-state, or stock imported from outside India, as of the date of opting in (relevant to the CMP-03 stock-declaration requirement).

## Composition Rates (Rule 7)

| Category | Rate | Basis |
|---|---|---|
| Manufacturers (general) | 1% (0.5% CGST + 0.5% SGST) | Of turnover in State/UT |
| Restaurant-type suppliers (Schedule II para 6(b), not serving alcohol) | 5% (2.5% + 2.5%) | Of turnover in State/UT |
| Traders/other suppliers of goods | 1% (0.5% + 0.5%) | Of **taxable** turnover in State/UT (distinguish from manufacturer's total-turnover base — `REQUIRES VERIFICATION` on this precise distinction, sources are not fully consistent) |
| Service providers (Section 10(2A)) | 6% (3% + 3%) | Of turnover in State/UT |

All rates are on **turnover in State/UT**, not on the taxable value of individual supplies the way regular GST works — no differentiated rates by HSN/SAC.

## Registration and Opting In (CMP-01/CMP-02)

- **New registrants**: choose composition at the time of GST registration itself (`GST-Registration.md`, cross-referenced not duplicated) — no separate CMP-02 needed for a brand-new registration.
- **Existing regular taxpayers wishing to switch**: file **CMP-02** on the GST Portal **before the start of the financial year** for which composition is sought (practical deadline: 31 March of the preceding FY). Applies prospectively from the next FY only.
- **CMP-01**: historical, transitional-only form for taxpayers migrating from the pre-GST regime — not relevant to any current opt-in.
- **CMP-03**: stock/ITC-reversal declaration filed within a prescribed window after opting in (details of stock held, inward supplies from unregistered/inter-state sources) — largely a historical/transitional-era form; a comparable function on exit is performed by **ITC-01** (see Exit below). `REQUIRES VERIFICATION` on whether CMP-03 retains any current operative role beyond migration-era use.

## Quarterly and Annual Compliance

- **CMP-08** (quarterly, self-assessed tax payment statement) — due by the **18th of the month following the quarter**. Fully documented in `../cmp_08.md`; cross-referenced, not duplicated here.
- **GSTR-4** (annual return) — due **30 June** following the FY-end. Fully documented in `../gstr_4.md`; cross-referenced, not duplicated here.
- No monthly/quarterly GSTR-1 or GSTR-3B filing obligation for a composition taxpayer — this is the core compliance-simplification benefit of the scheme.

## ITC and Invoicing Consequences

- **No ITC availability** on any inward supply while under composition (Section 10(4)) — the flip side of the concessional flat rate.
- **Cannot collect tax from recipients** — a composition taxpayer's counterparty (if GST-registered) correspondingly gets **no ITC** on purchases from a composition dealer, since no tax is separately charged/collected on the invoice.
- **Must issue a Bill of Supply, not a Tax Invoice** (Rule 5(1)(f)) — the bill must carry the legend "composition taxable person, not eligible to collect tax on supplies." Cross-referenced to `../invoicing.md`'s Bill of Supply section (Rule 49), not duplicated.

## RCM and Purchases from Unregistered Persons

- A composition taxpayer **must still pay tax under RCM** wherever RCM applies to an inward supply (e.g., specified RCM-notified services) — the flat composition rate does **not** substitute for RCM liability. RCM tax is paid at the **normal (non-composition) rate** applicable to that inward supply, not at the composition rate. Cross-referenced to the RCM procedure (`../rcm.md` — researched in this same task).
- **No ITC is available** on tax paid under RCM, consistent with the general Section 10(4) bar.
- Purchases from unregistered suppliers are **not themselves barred** by composition status; RCM on such purchases applies only where independently notified (see RCM procedure), not as a blanket composition-specific rule.

## Exit / Withdrawal from Composition

- **Voluntary exit**: file **CMP-04** within **7 days** of the event triggering withdrawal (either voluntary choice or the taxpayer becoming ineligible, e.g., turnover breach).
- **Automatic lapse**: per Section 10(3), the option **automatically lapses** the day aggregate turnover during the FY exceeds the applicable threshold — CMP-04 filing is still required to formalize this even though the substantive lapse is automatic and immediate.
- **Officer-initiated denial** (contravention found by the proper officer): **CMP-05** (show-cause notice, 15-day response window) → **CMP-06** (taxpayer's reply) → **CMP-07** (officer's order accepting or denying, within 30 days).
- **Post-exit stock/ITC reconciliation**: **Form ITC-01** must be filed within **30 days** of the date composition is withdrawn/denied, declaring stock of inputs and inputs contained in semi-finished/finished goods held on that date — this is the basis for the taxpayer to **claim** ITC on such stock now that regular-scheme ITC eligibility resumes (the reverse direction of the CMP-03 stock declaration on entry, which instead triggers an ITC **reversal**).
- From the effective date of exit, the taxpayer must switch immediately to Tax Invoices, monthly/quarterly GSTR-1 and GSTR-3B, and full ITC eligibility going forward.

## Wrongful Availment — Section 10(5)

- If the proper officer determines composition was availed wrongly (ineligibility, misdeclaration, or breach of conditions), the taxpayer becomes liable for tax under the **regular provisions** (Section 9) for the relevant period, **plus penalty**.
- **Penalty**: the general Section 73/74 framework applies — up to 10% of tax or ₹10,000 (whichever is higher) for non-fraud cases; equivalent amount under Section 74 for fraud/suppression/willful misstatement. Cross-referenced to the general demand/penalty framework, not independently re-derived here.
- **Interest**: chargeable under Section 50 on the resulting tax shortfall, consistent with the general interest framework documented in `../payment_and_ledgers.md`.

## Dependencies on Other GST Procedures

- **GST Registration** (`../gst_registration.md`) — composition can be chosen at initial registration.
- **CMP-08** (`../cmp_08.md`) — the quarterly payment mechanism under composition; not duplicated here.
- **GSTR-4** (`../gstr_4.md`) — the annual return under composition; not duplicated here.
- **GST ITC** (`../itc.md`) — composition taxpayers are wholly outside the normal ITC-eligibility framework documented there (no availment); on exit, ITC-01 restores eligibility going forward.
- **GST Invoicing** (`../invoicing.md`) — Bill of Supply requirement (not Tax Invoice) while under composition.
- **RCM** (`../rcm.md`, researched in this same task) — composition status does not exempt from RCM liability.

## Professional Escalation

Per `CLAUDE.md` §13:
- Determining eligibility in mixed-supply edge cases (e.g., a trader with incidental service income approaching the 10%-of-turnover-or-₹5-lakh service tolerance carve-out for Section 10(1) suppliers — `REQUIRES VERIFICATION`, this specific tolerance figure was not independently confirmed in this pass) requires professional judgment.
- Any Section 10(5) wrongful-availment proceeding.
- Turnover aggregation across multiple GSTINs held by the same PAN (composition eligibility is determined on a PAN-wide aggregate-turnover basis, not a per-GSTIN basis) — a computation prone to error without professional/software assistance.

## Sources

See `../../01_raw_sources/gst/composition_scheme/SOURCES.md` (25 sources: 7 official/T1–T2, 18 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Core rate table, turnover thresholds, and form sequence (CMP-01–08, ITC-01) are well-corroborated across independent sources. No conflict logged.

## Open Questions

1. The complete, current Section 10(2)(e) notified-goods exclusion list beyond ice cream/pan masala/tobacco — `REQUIRES VERIFICATION`.
2. Whether special-category-state list for the reduced ₹75 lakh threshold currently includes Assam and Himachal Pradesh (source variance observed) — `REQUIRES VERIFICATION`.
3. The exact service-income tolerance (commonly cited as up to 10% of turnover or ₹5 lakh, whichever higher, for an otherwise-goods composition taxpayer) — not independently confirmed from primary text — `REQUIRES VERIFICATION`.
4. Notification 34/2023-CT's exact scope (goods-only, intra-state-only e-commerce permission) — corroborated by secondary sources only — `REQUIRES VERIFICATION`.
5. CMP-03's current operative status (transitional-only vs. any ongoing use) — `REQUIRES VERIFICATION`.
6. The precise "taxable turnover" vs. "turnover" rate base distinction between manufacturers and traders under Rule 7 — source variance observed — `REQUIRES VERIFICATION`.
