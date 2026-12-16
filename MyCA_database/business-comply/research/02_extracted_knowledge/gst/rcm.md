# GST Reverse Charge Mechanism (RCM) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/rcm/SOURCES.md`.

## Legal Basis

- **Section 9(3), CGST Act** (mirrored at Section 5(3), IGST Act for inter-state supplies) — government may notify categories of goods/services where the **recipient**, not the supplier, pays tax.
- **Section 9(4), CGST Act** — RCM on notified classes of registered persons receiving supplies from **unregistered** persons. The original 2017 blanket version (any registered recipient buying anything from any unregistered supplier) was suspended almost immediately after enactment due to industry burden, and **has not been restored in general form**. Its **current, narrowed** form (Notification 07/2019-CT(Rate)) applies **only to real-estate promoters** — cement from unregistered suppliers (RCM regardless of any threshold), and other construction inputs/services where registered procurement falls below 80% of total inward supplies in a FY.
- **Section 9(5), CGST Act** — a distinct mechanism: for specified services, the **e-commerce operator** (not the recipient) is made liable to pay tax as if it were the supplier, for supplies made through its platform (cab aggregation, food-delivery restaurant services since 1 Jan 2022, housekeeping/local services). Not the same legal mechanism as 9(3)/9(4) RCM even though colloquially grouped with it — kept distinct in this file.
- **Notification No. 13/2017-CT(Rate)** (28 June 2017, as amended) — the operative RCM **services** list.
- **Notification No. 4/2017-CT(Rate)** — the operative RCM **goods** list.
- **Notification No. 06/2024-CT(Rate)** (8 Oct 2024, effective 10 Oct 2024) — added **metal scrap** (Chapters 72–81) from unregistered to registered persons.
- **Rule 47A, CGST Rules** (effective 1 Nov 2024) — 30-day self-invoice deadline.
- **Sections 12(3)/13(3), CGST Act** — RCM-specific time-of-supply rules for goods/services respectively.

## RCM Applicability vs. Forward Charge (Task-Required Distinction)

| | Forward charge (ordinary) | RCM |
|---|---|---|
| Who pays GST to government | Supplier | **Recipient** |
| Who issues the invoice | Supplier issues tax invoice | Recipient issues a **self-invoice** (Section 31(3)(f)) where the supplier is unregistered; where the supplier is registered and notified under 9(3), the supplier still issues an invoice but marks it "tax payable on reverse charge basis," and the recipient still remits the tax |
| ITC payment method | May use ITC | **RCM liability must be paid entirely in cash** — ITC cannot be used to discharge RCM liability itself (though ITC accrues *after* payment, for later use) |
| Trigger | Every ordinary taxable supply not RCM-notified | Only for goods/services **specifically notified**, or real-estate-promoter unregistered-purchase scenarios, or import of services |

## Current Notified Categories (Non-Exhaustive Summary — see Open Questions)

**Goods (Notification 4/2017-CT(Rate)):** cashew nuts (not shelled/peeled), bidi wrapper leaves (tendu), tobacco leaves, silk yarn, raw cotton (registered recipient buying from an agriculturist), supply of lottery, used vehicles/seized goods/old and used goods/waste and scrap supplied by government to registered persons, priority-sector lending certificates; **metal scrap** (Chapters 72–81, from unregistered to registered persons, since 10 Oct 2024).

**Services (Notification 13/2017-CT(Rate), as amended):** GTA freight (to specified categories of business recipients — factory/society/co-op/GST-registered person/body corporate/partnership/casual taxable person); legal services from an advocate/firm of advocates/arbitral tribunal to a business entity; sponsorship services to a body corporate/partnership; specified government/local-authority services to a business entity (excluding renting of immovable property, certain services listed as excluded); services of a **director** of a company/body corporate to that company (in a capacity other than as an employee); insurance agent services to an insurance company; recovery-agent services to a bank/NBFC/financial institution; copyright transfer by an author/music composer/artist to specified categories of recipients; **security services** (supply of security personnel) by any person other than a body corporate, to a registered person (with government/local-authority/composition-taxpayer exceptions); renting of motor vehicles by a non-body-corporate supplier to a body corporate recipient (specified conditions); renting of immovable property by an unregistered person to a registered person (added later — `REQUIRES VERIFICATION` on exact effective date).

**Import of services** (Section 5(3), IGST Act read with Section 7(4)): recipient in India pays IGST under RCM on services received from a supplier located outside India, regardless of whether the specific service is separately notified — this is a **standalone** RCM basis distinct from the Notification 13/2017 list.

**Section 9(4) (current, narrow):** real-estate promoters — cement from unregistered suppliers (unconditional RCM); other construction inputs/services where registered procurement in a FY is below the mandated 80% threshold (RCM on the shortfall, generally at 18%, cement itself always at 28% regardless of threshold).

**Section 9(5) (e-commerce-operator liability, a related but distinct mechanism):** passenger transport by radio taxi/motor cab/maxi cab/motorcycle via an e-commerce operator; restaurant services supplied through an e-commerce operator (since 1 Jan 2022 — Swiggy/Zomato-type platforms); housekeeping services (plumbing, carpentry, etc.) via an e-commerce operator, where the actual service-provider is not otherwise required to register under Section 22(1) (the actual supplier retains threshold-exemption from registration even though tax is remitted by the platform).

## Time of Supply Under RCM (Sections 12(3)/13(3), as amended — earliest of)

1. Date of payment as recorded in the **recipient's** books, or
2. Date of payment reflected in the recipient's **bank account/statement**, or
3. **60 days** from the date of the supplier's invoice (for a registered supplier under 9(3)) — or, for an unregistered-supplier self-invoice scenario, from the date of the recipient's own self-invoice.

An advance payment triggers RCM liability from the payment date itself — this is the key practical trap (RCM liability can arise **before** any invoice exists).

## Self-Invoicing and Payment Voucher (Section 31(3)(f)/(g))

- Where the supplier is **unregistered**, the recipient must issue a **self-invoice** (Section 31(3)(f)) — this is now subject to a **30-day** deadline from the date of receipt of goods/services (Rule 47A, effective 1 Nov 2024). Failure to self-invoice within this window risks loss of the corresponding ITC and a Section 16(4)-style time-limit problem, since the self-invoice's own date anchors the ITC clock (cross-referenced from `../invoicing.md`).
- A **payment voucher** (Section 31(3)(g)) must also be issued at the time of making payment to the supplier under RCM.
- Where the supplier **is registered** and the supply is 9(3)-notified (e.g., GTA, legal services, director services), the registered supplier typically still issues an invoice marked "tax payable on reverse charge" — a self-invoice by the recipient is not required in this scenario (only the payment voucher, at time of payment).

## Payment and ITC

- RCM liability **must be paid entirely from the Electronic Cash Ledger** — ITC balance cannot be used to discharge RCM liability (cross-referenced to `../payment_and_ledgers.md`'s Rule 88A discussion, which governs *output*-liability offset, not RCM's own cash-only rule).
- Once RCM tax is paid, the recipient (if otherwise eligible under Section 16) may **claim ITC** on that RCM-paid tax in the same or a later period, subject to the ordinary Section 16(2) eligibility conditions (cross-referenced to `../itc.md`) — this is a genuinely separate step from the RCM payment itself.
- **No ITC** is available on RCM tax paid by a **composition taxpayer** (cross-referenced to `../composition_scheme.md`), consistent with composition's general ITC bar.

## GSTR-3B / GSTR-1 Reporting

- **GSTR-3B Table 3.1(d)** — "Inward supplies liable to reverse charge" — taxable value and tax amount (IGST for import/inter-state RCM; CGST+SGST for intra-state).
- **GSTR-3B Table 4A(2)** — ITC on import of services (RCM). **Table 4A(3)** — ITC on other inward supplies liable to RCM. Source-noted: misclassification between 4A(2) and 4A(3) is a procedural lapse only and does not itself deny ITC, provided tax was actually paid and the credit is otherwise eligible.
- A dedicated **RCM Liability/ITC Statement** on the GST Portal reconciles the liability declared in 3.1(d) against the ITC claimed in 4A(2)/4A(3) across periods — a portal-level cross-check tool, not a separate filing.
- **GSTR-1**: the RCM-liable **recipient** does not report the RCM transaction in their own GSTR-1 as an outward supply (it is an inward supply for them); a **registered supplier** making a 9(3)-notified supply (e.g., a GTA) reports it in their own GSTR-1 as an outward supply marked "reverse charge applicable," even though they do not themselves remit the tax.

## Interest / Late Payment

RCM tax not paid by the due date attracts interest under **Section 50** at the standard rate, consistent with `../payment_and_ledgers.md`'s general interest framework — no RCM-specific interest rate exists.

## Dependencies on Other GST Procedures

- **GST Invoicing** (`../invoicing.md`) — self-invoice/payment-voucher mechanics, Rule 47A.
- **GST ITC** (`../itc.md`) — post-payment ITC eligibility under Section 16.
- **GST Payment & Electronic Ledgers** (`../payment_and_ledgers.md`) — cash-only payment rule, Section 50 interest.
- **GST Composition Scheme** (`../composition_scheme.md`) — RCM liability survives composition status; no ITC on RCM tax paid by a composition dealer.
- **GSTR-3B / GSTR-1** — reporting tables as above.
- **Time of Supply** (`../time_of_supply.md`, researched in this same task) — Sections 12(3)/13(3) are a subset of the broader time-of-supply framework.

## Professional Escalation

Per `CLAUDE.md` §13:
- Determining whether a specific service falls within a Notification 13/2017 category (e.g., whether a particular arrangement counts as "sponsorship" or "renting of immovable property" by an unregistered person) is frequently fact-specific and disputed in practice.
- Real-estate promoter 80% threshold computation across a full project year.
- Cross-border import-of-service characterization (place-of-supply and RCM interaction) in complex arrangements.

## Sources

See `../../01_raw_sources/gst/rcm/SOURCES.md` (24 sources: 8 official/T1–T2, 16 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Core Section 9(3)/9(4)/9(5) distinction, Rule 47A deadline, and GSTR-3B reporting tables are well-corroborated. No conflict logged.

## Open Questions

1. Notification 4/2017-CT(Rate)'s complete current goods list — not exhaustively confirmed from primary text — `REQUIRES VERIFICATION`.
2. Notification 13/2017-CT(Rate)'s complete current, amended services list (all amending notifications folded in), including exact "business entity" recipient-threshold conditions per entry — `REQUIRES VERIFICATION`.
3. Renting-of-immovable-property-by-unregistered-person RCM entry's exact effective date and current scope — `REQUIRES VERIFICATION`.
4. Whether any additional Section 9(4) categories beyond real-estate promoters currently exist — not found in this pass, but absence-of-evidence is not confirmed absence — `REQUIRES VERIFICATION`.
5. Exact recipient-category list (which categories of registered persons) liable for GTA RCM, beyond the commonly-cited list — `REQUIRES VERIFICATION`.
