# E-Invoicing under GST — Extracted Knowledge

Research conducted 2026-08-27, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/e_invoicing/SOURCES.md`. Structure follows `../../CLAUDE.md` §10's template.

## ⚠️ Two things to get right before reading further

1. **E-invoicing (IRN-based) and the "Dynamic QR Code" for B2C invoices are TWO SEPARATE, INDEPENDENTLY-THRESHOLDED SYSTEMS, commonly confused.** E-invoicing (Rule 48(4)) applies to **B2B/export supplies only** and has never applied to B2C transactions. The Dynamic QR Code requirement (Notification 14/2020-CT) is a **different rule**, for **B2C invoices only**, gated at a **fixed ₹500 crore turnover threshold that has never been reduced**, and does not involve IRN/IRP registration at all. This document treats them as entirely separate topics and flags every place they are liable to be conflated. `[6][50][51][52][53][54]`
2. **The IRN format claim from one official-domain PDF fetch was discarded as unreliable** — see `../../01_raw_sources/gst/e_invoicing/SOURCES.md` "Known limitations" #1. This document uses the independently-corroborated **64-character SHA-256 hash** figure, not the single fetch's "16-digit" claim.

## Procedure

**E-Invoicing under GST** is the mandatory electronic authentication of specified categories of GST invoices (and, for the same taxpayers, credit notes and debit notes) through a government-notified **Invoice Registration Portal (IRP)**, which validates the invoice data, assigns a unique **Invoice Reference Number (IRN)**, digitally signs the invoice data, and returns a **QR code** — before the invoice can be treated as legally valid for the notified class of taxpayers. `[1][3][40][69]`

## Legal Basis

- **Rule 48(4), CGST Rules, 2017** — requires notified classes of registered persons to prepare invoices by uploading prescribed particulars (in the specified invoice schema) to the notified Invoice Registration Portal and obtain an IRN. `[1][3][40][42][70]`
- **Rule 48(5), CGST Rules, 2017** — any invoice issued by a person to whom Rule 48(4) applies, in any manner OTHER than as prescribed there, **"shall not be treated as an invoice"** — i.e., an invoice without a valid IRN is legally void for a mandated taxpayer, not merely irregular. `[1][40][42][43]`
- **Section 122(1)(i), CGST Act, 2017** — penalty for supplying goods/services without issuing an invoice, or issuing an incorrect/false invoice: **₹10,000 or the amount of tax evaded, whichever is higher.** `[42][44][46]`
- **Section 125, CGST Act, 2017** — general penalty (residual, for contraventions with no separately prescribed penalty), extendable up to **₹25,000.** `[44][45]`
- **Section 16(2)(a), CGST Act, 2017** — a recipient must hold a valid tax invoice to claim ITC; since an invoice without a required IRN is not a valid invoice, this is the statutory root of the ITC-denial consequence described below. `[42][43]`
- **Notification No. 14/2020-Central Tax, dated 21 March 2020** (as amended, including by Notification No. 71/2020-CT) — the SEPARATE Dynamic QR Code requirement for B2C invoices, ₹500 crore threshold. Not an e-invoicing/Rule-48 provision. `[6][50][51]`
- **The six threshold-reduction notifications** (Phase 1 through Phase 6) — see "Applicability — Current Threshold" below for the specific notification anchoring each phase, to the extent independently identifiable in this pass.
- **Circular No. 146/02/2021-GST** — cited by secondary sources as clarifying Dynamic QR Code applicability; not independently fetched (URL/filename inconsistency noted in SOURCES.md). `[12][51]`

## Applicability — WHO Must Generate E-Invoices

### Current threshold [CURRENT]

**Aggregate Annual Turnover (AATO) of ₹5 crore or more, in ANY financial year from 2017-18 onwards** — not merely the immediately preceding year. Once a taxpayer's turnover has crossed ₹5 crore in **any** year since GST's introduction, e-invoicing applies **permanently** going forward, even if turnover later falls below ₹5 crore. Effective **1 August 2023**, per **Notification No. 10/2023-Central Tax, dated 10 May 2023**, which reduced the threshold from ₹10 crore to ₹5 crore. `[9][15][16][17][18][19][20][21][22]`

### Full phase-wise threshold history [HISTORICAL — do not apply superseded phases to current transactions]

| Phase | Threshold (AATO) | Effective date | Anchoring notification (as cited by secondary sources) |
|---|---|---|---|
| 1 | ₹500 crore | 1 October 2020 | Notification 61/2020-CT (raising an earlier, never-effective ₹100cr plan — see note below) |
| 2 | ₹100 crore | 1 January 2021 | Notification 88/2020-CT (per general secondary-source convergence; not independently fetched) |
| 3 | ₹50 crore | 1 April 2021 | Notification 05/2021-CT (per general secondary-source convergence; not independently fetched) |
| 4 | ₹20 crore | 1 April 2022 | Notification 01/2022-CT (per general secondary-source convergence; not independently fetched) |
| 5 | ₹10 crore | 1 October 2022 | Notification 17/2022-CT (per general secondary-source convergence; not independently fetched) |
| 6 (CURRENT) | ₹5 crore | 1 August 2023 | **Notification 10/2023-CT, dated 10 May 2023** `[9][15]` |

**Note on Phase 1's apparent pre-history:** independent research in the prior E-Way Bill task (and corroborated generally in this pass) surfaced an earlier plan to introduce e-invoicing at a **₹100 crore** threshold effective 1 April 2020 (Notification 70/2019-CT), later deferred to 1 October 2020 at the same ₹100cr level (Notification 13/2020-CT) — but **before that 1 October 2020 date arrived, the threshold itself was raised to ₹500cr** (Notification 61/2020-CT), so what actually took effect on 1 October 2020 was ₹500cr, not ₹100cr. This is presented as a **reasoned reconciliation of two source threads**, not a directly-verified reading of Notification 61/2020-CT's own text — **SUPPORTED, not VERIFIED.** It does not affect any current-law conclusion in this document, since Phase 1 is historical regardless.

**Notification numbers for Phases 2–5 were not independently corroborated against a primary source in this pass** and rest on general secondary-source convergence rather than a specific fetched notification — flagged `REQUIRES VERIFICATION` if precise notification numbers are needed for citation purposes; the **thresholds and dates themselves** are very strongly corroborated across 8+ independent secondary sources and are treated as reliable. `[15]–[24]`

**₹2 crore further reduction — NOT current law.** Multiple secondary sources discuss a further reduction to ₹2 crore (or, per one lower-quality single source, ₹1 crore) as proposed/anticipated, but **none report an actual notification** as of the research date (2026-08-27). This document does **not** treat ₹2 crore as applicable. `[24][25]`

### Applicability is entity-level (business-wide), not transaction-type-gated

Once a taxpayer crosses the threshold, e-invoicing applies to **all** their notified document types (see "Document Types" below) — it is not something a taxpayer opts into per-transaction. However, **which specific transactions require an e-invoice is transaction-type-gated** (see "Transaction-Level Applicability" below) — a mandated taxpayer's purely B2C sales still do not require e-invoices even though the taxpayer itself is "in scope."

### Newly-crossing-the-threshold taxpayers

If a taxpayer's turnover **first** crosses ₹5 crore during a financial year (having been below it in all prior years since 2017-18), e-invoicing becomes mandatory **from the beginning of the following financial year** (1 April), not retroactively mid-year and not immediately upon crossing. `[27]` — **SUPPORTED** by a reasonably convergent secondary-source description; not independently verified against a primary notification/circular text in this pass, flagged `REQUIRES VERIFICATION` for exact statutory wording.

### Exempted categories (entity-based exemption, not transaction-based)

The following categories of registered persons are exempted from e-invoicing regardless of turnover — the exemption attaches to the **entity**, not to individual transaction types: `[35][36][38]`
- Insurance companies
- Banking companies / financial institutions, including NBFCs
- Goods Transport Agencies (GTA) transporting goods by road
- Passenger transport service providers
- Suppliers of services by way of admission to exhibition of cinematograph films in multiplex screens
- **SEZ units** (note: this exempts SEZ **units**, i.e., businesses operating inside an SEZ — it does NOT exempt **SEZ developers**, who remain subject to e-invoicing if they meet the turnover threshold and other conditions) `[35]`
- Government departments and local authorities (per general secondary-source convergence; not independently corroborated by a dedicated source in this pass — `REQUIRES VERIFICATION`)

## Transaction-Level Applicability — WHAT Types of Transactions Require an E-Invoice

**This is the section the task instructions specifically require to be distinguished from business-level applicability.** Even for a taxpayer to whom e-invoicing applies at the business level, only certain transaction types actually require an e-invoice:

### Requires an e-invoice (for a mandated taxpayer)
- **B2B tax invoices** (supplies to another registered person) `[37][38]`
- **Export invoices** (including SEZ supplies made BY a DTA supplier TO an SEZ, treated as a form of zero-rated/deemed-export-adjacent B2B supply for this purpose), and **deemed exports** `[37]` — this specific claim rests on a single, thinner secondary source in this pass; treated as `SUPPORTED`, not `VERIFIED`, and flagged for confirmation given its practical importance for exporters
- **Credit notes and debit notes issued under Section 34, CGST/SGST Act**, where they relate to a B2B or export supply — same reporting-obligation and time-limit rules apply to these as to invoices `[37][71]`
- **Reverse-charge supplies where the mandated taxpayer is the one issuing the invoice** (i.e., self-invoicing scenarios under Section 9(3)/9(4)) — this claim is based on general secondary-source convergence in this pass, not independently corroborated by a dedicated source; flagged `REQUIRES VERIFICATION`

### Does NOT require an e-invoice, even for a mandated taxpayer
- **B2C invoices** (supplies to unregistered persons) — e-invoicing has never applied to B2C transactions at all, regardless of the supplier's turnover. **This is the single most important business-level/transaction-level distinction in this entire topic and the most commonly confused with the separate Dynamic QR Code requirement below.** `[53][54][69]`
- **Nil-rated, exempt, or wholly non-GST supplies** — not researched to a dedicated primary/secondary source pairing in this pass beyond general inference from the B2B-only scope; flagged `REQUIRES VERIFICATION` rather than asserted as settled
- **Supplies by an exempted category of taxpayer** (see Applicability above), regardless of transaction type

### Conclusion on business-level vs. transaction-level applicability

**E-invoicing applicability cannot be determined entirely at onboarding/business-profile level.** Two independent gates must both be evaluated:
1. **Business-level gate** (can be resolved once, at onboarding, and re-checked periodically): does this business's AATO (in any year since FY2017-18) meet or exceed the current threshold, AND is it not in an exempted category? This determines whether the business is "in scope" for e-invoicing **at all**.
2. **Transaction-level gate** (must be evaluated per-transaction, cannot be resolved at onboarding): for an in-scope business, is *this specific* supply a B2B/export/deemed-export tax invoice, credit note, or debit note (requires e-invoice) — or a B2C, exempt, or nil-rated supply (does not)?

**A Compliance Engine must therefore evaluate individual transactions, not just the business profile, to determine whether any given invoice requires e-invoicing.** The business-level gate can pre-filter (a business below ₹5cr AATO in every year since 2017-18 never needs transaction-level e-invoice evaluation at all), but it cannot fully resolve applicability by itself once a business is in scope.

## Trigger

The trigger is the **creation of a qualifying tax document** (B2B/export tax invoice, credit note, or debit note under Section 34) by a business already in scope at the business level, for a counterparty/supply-type combination that falls within the "requires an e-invoice" list above.

## Frequency

**Event-based** — one IRN per qualifying document, generated at or near the time of invoice issuance, not a periodic filing.

## Deadline — Reporting Time Limit

### Current rule [CURRENT, effective 1 April 2025]
Taxpayers with **AATO ≥ ₹10 crore** may not report an e-invoice (or credit/debit note) on the IRP **more than 30 days** after the document's date. An invoice dated 1 April cannot be reported after 30 April; the IRP's own validation blocks late reporting rather than merely flagging it. Applies to **all document types** (invoices, credit notes, debit notes) for which an IRN is required. `[29][30][32][33]`

### Taxpayers below AATO ₹10 crore
**No reporting time limit applies** — these taxpayers may report e-invoices without the 30-day restriction. `[29][31]`

### Historical evolution of this rule [HISTORICAL — do not apply to current reporting]
1. **No time limit** existed originally for any taxpayer.
2. A **7-day** reporting limit was proposed for AATO ≥ ₹100 crore taxpayers, intended to take effect **1 May 2023** — but this was **deferred before it ever took effect**, via an advisory dated **6 May 2023**. The 7-day rule was never actually enforced. `[28][34]`
3. A **30-day** reporting limit for AATO ≥ ₹100 crore taxpayers then took effect **1 November 2023**. `[28][33][34]`
4. The 30-day rule's threshold was **lowered to AATO ≥ ₹10 crore**, effective **1 April 2025**, per a GSTN advisory dated 5 November 2024. `[29][30][32]`

**This is the same "planned-but-superseded-before-effect" pattern found elsewhere in this project's threshold research (see the Phase-1 note above)** — the 7-day rule is genuinely historical (never operative), distinct from a rule that was operative and later changed.

## Prerequisites

- Valid GST registration (GSTIN) for the supplier — `../../02_procedures/gst/GST-Registration.md`.
- The underlying invoice/credit note/debit note already prepared with all statutorily-required fields (GSTIN, HSN/SAC, taxable value, tax rates, etc.) before submission to the IRP — the IRP validates and registers, it does not originate invoice content.
- Access to the IRP, either directly (web/API) or via an integrated accounting/ERP system or GSP. `[65][66][67][68]`

## Required Information

- **Supplier information:** GSTIN, legal/trade name, address.
- **Recipient information:** GSTIN (for B2B), name, address, place of supply.
- **Invoice details:** invoice number, invoice date, document type (invoice/credit note/debit note).
- **Line-item details:** HSN/SAC code, description, quantity, unit, taxable value, tax rate (CGST/SGST/IGST/cess), tax amount.
- **Transport details (optional, at generation time):** transporter ID, mode of transport, vehicle number, distance — providing these at e-invoice generation time is what enables full (Part A **and** Part B) auto-population of the linked e-way bill; omitting them still auto-populates e-way bill Part A only. `[64]`
- **Reference/reverse-charge/export flags** as applicable to the transaction type.

*(Full IRP invoice schema field-by-field enumeration — e.g., the complete INV-01 schema version and every mandatory/optional field — was not independently reproduced from a primary schema document in this pass; general field categories above are well-corroborated, but a complete authoritative field list would need direct primary-source verification against the current GSTN e-invoice schema documentation before being used for actual system field-mapping.)*

## Required Documents

- The underlying commercial document itself (tax invoice / credit note / debit note) — e-invoicing does not create a new document type, it authenticates the existing one.
- Form GST INV-01 (the JSON schema submitted to the IRP) — not a user-facing "form" in the GSTR-return sense, but the structured data payload. `[1][40]`

## Calculations

No distinct e-invoicing-specific calculation exists beyond the underlying invoice's own GST computation (taxable value × applicable rate). The IRN itself is computed by the IRP as a **64-character SHA-256 hash** derived from the supplier's GSTIN, invoice number, financial year, and document type — **not something the taxpayer computes.** `[47][48]`

## Step-by-Step Procedure — HOW an Invoice Is Generated and an IRN Obtained

High-level only, per this project's established scope boundary for procedure files:

### Step 1 — Confirm applicability
Confirm the business is in scope (AATO ≥ current threshold in any year since FY2017-18, not in an exempted category) AND the specific document is a qualifying type (B2B/export tax invoice, credit note, or debit note — not B2C).

### Step 2 — Prepare the invoice
Prepare the invoice/credit note/debit note in the supplier's accounting/billing/ERP system with all required fields.

### Step 3 — Submit to the IRP
Submit the invoice data to the notified IRP, via one of several available methods (see "Integration Methods" below): direct portal entry, API integration (via a GSP), or offline JSON upload/export-then-upload.

### Step 4 — IRP validation and IRN generation
The IRP validates the data against GST rules, computes the IRN (64-character SHA-256 hash of GSTIN + invoice number + FY + document type), digitally signs the invoice JSON with its own private key, and generates a QR code.

### Step 5 — Return and embed
The signed JSON, IRN, and QR code are returned to the supplier's system, which prints/embeds them on the invoice issued to the recipient.

### Step 6 — Downstream propagation
Within approximately **T+2 days**, the invoice data auto-populates into the supplier's GSTR-1 (and correspondingly into the recipient's GSTR-2A/2B, and GSTR-4A/6A where applicable) — see "Reconciliation" below. Where the underlying transaction also requires an e-way bill, e-way bill Part A (and Part B, if transport details were included in Step 2) auto-populates as well — see "System Relationships" in the procedure file.

## Integration Methods — HOW the Invoice Reaches the IRP

- **Direct portal entry** on the IRP web interface (manual, low-volume use).
- **API integration**, typically via a **GST Suvidha Provider (GSP)** — a government-recognized intermediary. **TallyPrime is itself an ISO-certified GSP** and offers native, direct API integration: on saving an invoice, TallyPrime can automatically submit it to the IRP and retrieve the IRN/QR code without a separate manual step. `[65][67][68]`
- **Bulk/offline JSON export-upload**: invoices are exported as a JSON file from the accounting/ERP system, uploaded to the IRP (or an offline utility), and the returned IRN/QR details are re-imported into the source system — used where continuous API connectivity is unavailable. `[65][66]`

**Distinction for MyCA's own architecture:** the above are integrations **between the taxpayer's own accounting software and the government IRP** — they are not integrations MyCA has built or verified. Where a business already uses a GSP-integrated system like TallyPrime, MyCA could potentially read the *output* (IRN, QR code, invoice data) from that system's records, but this is a different kind of integration than MyCA submitting invoices to the IRP directly on the taxpayer's behalf, which is a distinct, unverified, and more involved undertaking (would itself likely require MyCA to become or partner with a GSP).

## Cancellation — WHEN Can an E-Invoice Be Cancelled

**Within 24 hours of IRN generation, on the IRP itself.** After 24 hours elapse, cancellation on the IRP is **not possible** — the only available correction mechanism is to issue a credit note or debit note against the original invoice (which itself may require its own e-invoice, if the taxpayer is in scope and the credit/debit note relates to a qualifying supply). `[71][72][73][74]`

## Amendments / Corrections — WHAT Can and Cannot Be Amended

**No amendment facility exists on the IRP itself.** Once an e-invoice is registered (and the 24-hour cancellation window has passed, or was not used), the IRP does not support editing the registered invoice data. Corrections proceed via:
1. **Cancellation within 24 hours** (full undo, invoice treated as never issued for IRP purposes), or
2. **A credit note or debit note** issued against the original invoice through the normal GST return process (and, if applicable, itself e-invoiced), for anything beyond the 24-hour window.

Some secondary sources describe an "amendment" step occurring on the **GST portal** (i.e., within GSTR-1, via its own Table 9A/9C amendment mechanics) rather than on the IRP — this is consistent with the general GSTR-1 amendment framework already documented in `../gstr_1.md`, but was not independently cross-verified in this pass as specifically applicable to IRP-originated invoice data; flagged `REQUIRES VERIFICATION`. `[71][72]`

## Exceptions

- B2C transactions (see Transaction-Level Applicability above).
- Exempted taxpayer categories (see Applicability above).
- Businesses that have never crossed the threshold in any FY since 2017-18.
- Nil-rated/exempt/non-GST supplies (flagged `REQUIRES VERIFICATION` above).

## Consequences — WHAT Happens If an Invoice Is Not Properly Registered

- **Legal invalidity**: per Rule 48(5), an invoice from a mandated taxpayer issued without a valid IRN **"shall not be treated as an invoice"** at all — not a minor defect, a fundamental non-issuance. `[1][40][42][43]`
- **ITC denial to the recipient**: since Section 16(2)(a) requires a valid tax invoice to claim ITC, and an IRN-less invoice from a mandated supplier is not a valid invoice, the **recipient** cannot claim ITC on it — a consequence that falls on the buyer, not (directly) the non-compliant supplier. `[42][43]`
- **No GSTR-1/2A/2B auto-population**: an invoice without a valid IRN will not auto-populate into the supplier's GSTR-1 or the recipient's GSTR-2A/2B, disrupting the reconciliation chain described below.
- **Monetary penalty**: ₹10,000 or the amount of tax evaded, whichever is higher, under Section 122(1)(i); potentially the general ₹25,000 penalty under Section 125 for related contraventions with no separately prescribed penalty. `[42][44][45][46]`
- **Downstream e-way bill/detention exposure**: where the same movement also requires an e-way bill, an invalid invoice can contribute to Section 129 detention/seizure exposure for goods in transit (cross-referencing the E-Way Bill procedure's own penalty section) — this is a compounding, not a separate, consequence. `[43]`
- **Commercial friction**: buyers may refuse delivery or withhold payment where a required e-invoice/QR code is missing, since it affects their own ITC position. `[42]`

## Reconciliation — Relationship with GSTR-1

- E-invoice data **auto-populates into GSTR-1** on an incremental, roughly **T+2 day** basis after IRN generation. `[57][58][59][60]`
- **Table 4A** (B2B supplies) and **Table 6A** (exports) are the primary tables populated from e-invoice data. `[57]`
- The same underlying IRN data subsequently flows into the **recipient's** GSTR-2A, GSTR-2B, and (for ISD/composition-adjacent scenarios) GSTR-4A/6A. `[55][60]`
- **If the taxpayer edits the auto-populated GSTR-1 data before filing**, the IRN linkage/visibility in downstream forms (2A/2B/4A/6A) may be affected — some sources describe IRN details becoming not visible in downstream forms once the underlying data is changed. This is a `SUPPORTED`, not `VERIFIED`, claim in this pass — the precise mechanics of what "changed" triggers this were not independently confirmed against a primary source. `[60]`
- **Auto-population stops once GSTR-1 for that period has been filed.** An e-invoice generated for a period whose GSTR-1 has already been filed will **not** retroactively auto-populate — it would need to be manually included in the current filing (subject to the reporting-period rules documented in `../gstr_1.md`). `[60]`
- This T+2/Table-4A/6A finding is **directly consistent** with the auto-population lag figure previously documented in this project's GSTR-1 research, reinforcing rather than contradicting it.

## Relationship with E-Way Bill

- Where the underlying transaction also requires an e-way bill (per `../../02_procedures/gst/E-Way-Bill.md`'s own applicability rules — value threshold, goods movement), the IRP can auto-populate **Part A** of the e-way bill (Form GST EWB-01) directly from the registered e-invoice data (GSTIN, invoice details, HSN, value). `[8][61][62][63]`
- **Part B (transport/vehicle details) also auto-populates**, but **only if** transport details (transporter ID, mode of transport) were included as optional fields at e-invoice generation time (Step 2/Required Information above). If they were omitted, Part B must still be completed separately, the same as for a non-e-invoice-linked e-way bill. `[64]`
- **This integration is optional/available, not mandatory** — where e-invoicing does not apply to a taxpayer (or to a specific transaction), the e-way bill is generated independently through the standalone e-way bill portal exactly as documented in `../e_way_bill.md`, with no IRP involvement.
- **Not every e-invoice requires an e-way bill** — e-invoicing concerns invoice-level authentication; the e-way bill's own trigger is physical goods movement above a value threshold (see `../e_way_bill.md`'s Applicability section). A pure-services e-invoiced supply, or a B2B goods sale below the e-way bill value threshold, generates an e-invoice with no accompanying e-way bill.
- **Not every e-way bill involves an e-invoice** — a business below the e-invoicing threshold (or an exempted category) still generates e-way bills independently for qualifying goods movements.

## The Separate Dynamic QR Code Requirement for B2C Invoices — Explicit Disambiguation

This is **not** part of e-invoicing (Rule 48) and does **not** involve the IRP or an IRN. It is documented here only because it is easily and frequently confused with e-invoicing, including within some of this task's own source checklist wording.

- **Legal basis**: Notification No. 14/2020-Central Tax, dated 21 March 2020, as amended (including by Notification No. 71/2020-CT, deferring the original 1 October 2020 start date to 1 December 2020, and a further penalty-waiver period extending practical compliance pressure to 1 April 2021). `[6][50][51]`
- **Threshold**: AATO **> ₹500 crore** (in any FY from 2017-18 onwards) — a **separate, much higher, never-reduced threshold**, unrelated to e-invoicing's own (repeatedly reduced) ₹5 crore threshold. `[50]`
- **Applies to**: B2C tax invoices (supplies to unregistered persons) issued by a qualifying (>₹500cr) supplier — i.e., **precisely the transaction category that e-invoicing itself explicitly excludes.**
- **What it requires**: a dynamic (payment-linked) QR code printed on the B2C invoice, containing supplier GSTIN, supplier UPI ID, payee bank account/IFSC, invoice number/date, total invoice value, and GST breakup (CGST/SGST/IGST/cess) — enabling the customer to pay by scanning it. `[50]`
- **No IRN is generated for these invoices** — this is a payment-facilitation and disclosure requirement, not an authentication/registration requirement.
- **A business could be subject to BOTH requirements simultaneously** (if AATO exceeds both ₹5cr and ₹500cr): its B2B/export invoices need IRN-based e-invoicing, and its separate B2C invoices need the Dynamic QR Code — two parallel, independently-triggered obligations on the same taxpayer, governed by different notifications, different thresholds, and different mechanics.

## Professional Escalation

Per `../../CLAUDE.md` §13:
- Any dispute over whether a specific transaction (deemed export, SEZ supply, reverse-charge self-invoice, a borderline exempt/nil-rated supply) requires an e-invoice, given several of these classifications in this pass rest on thinner sourcing (`REQUIRES VERIFICATION` flags above).
- Any situation where a recipient has been denied ITC due to a supplier's missing/invalid IRN — resolving this involves both parties and potentially a credit note/re-invoicing process with GST-return-timing implications.
- Structuring GSP/API integration for a business generating high invoice volumes, or resolving IRP-vs-GSTR-1 data mismatches after the 24-hour cancellation window has lapsed.
- Any Section 122/125 penalty notice, or downstream Section 129 detention exposure where a defective invoice accompanied a goods movement.
- Confirming current-law status of any figure in this document against a primary notification text before high-stakes reliance, given the sourcing limitations noted throughout (see SOURCES.md).

## Sources

See `../../01_raw_sources/gst/e_invoicing/SOURCES.md` — 74 sources total (14 official/T1–T2, several via failed or partially-unreliable direct-fetch attempts and the rest via secondary description; 60 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict was logged to `../../05_conflicts_and_review/conflicts/` in this pass. One data-reliability judgment call was made and documented transparently (discarding the "16-digit IRN" claim from an official-domain PDF fetch of uncertain extraction reliability, in favor of strong independent multi-source corroboration of "64-character SHA-256 hash" — see SOURCES.md "Known limitations" #1). Two historical "planned-but-superseded-before-taking-effect" sequences were identified and reconciled as current-vs-historical rather than treated as conflicts (the Phase-1 ₹100cr→₹500cr sequence, and the 7-day→30-day reporting-limit sequence). Several specific claims are flagged `REQUIRES VERIFICATION` inline above (deemed-export/SEZ e-invoicing specifics, reverse-charge self-invoicing, nil-rated/exempt-supply treatment, exact notification numbers for Phases 2–5, post-edit IRN-visibility mechanics in GSTR-1, GSTR-1-side amendment mechanics, government-department exemption) rather than asserted as settled fact.

## Open Questions

1. **Exact notification numbers for Phases 2–5** of the threshold-reduction history (88/2020-CT, 05/2021-CT, 01/2022-CT, 17/2022-CT as cited by secondary-source convergence) — not independently verified against primary notification text.
2. **Whether reverse-charge self-invoices genuinely require e-invoicing** for mandated taxpayers — thinly sourced in this pass.
3. **Whether nil-rated/exempt/wholly-non-GST supplies are explicitly excluded from e-invoicing**, or simply never came up in the sources reviewed because they're an edge case.
4. **The precise mechanics of what counts as "changing" auto-populated GSTR-1 data** such that IRN visibility is affected in downstream forms (2A/2B/4A/6A) — described generally, not mechanically, in the sources reviewed.
5. **Whether a GSTR-1-level "amendment" mechanism (Table 9A/9C style) genuinely applies to IRP-originated e-invoice data**, or whether credit/debit notes are the sole correction path once the 24-hour IRP cancellation window lapses — one source suggested the former, not independently cross-verified.
6. **Full IRP invoice schema (INV-01) field-by-field enumeration** — general field categories are well-corroborated; a complete authoritative field list was not reproduced from a primary schema document.
7. **Whether the ₹2 crore (or ₹1 crore) further threshold reduction has since been notified** — confirmed NOT notified as of 2026-08-27 in this pass; should be re-checked if this document is relied upon at a materially later date.
8. **Government department/local authority exemption status** — plausible per general GST-system conventions but not independently corroborated by a dedicated source in this pass.
