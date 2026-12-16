# E-Invoicing under GST

Built from `../../02_extracted_knowledge/gst/e_invoicing.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions beyond the base template: `Data Source Mapping` and `MyCA Applicability Connection` (established in prior procedures), plus a new `System Relationships Workflow Chain` section required specifically by this task.

## ⚠️ Read this before anything else in this file

1. **E-invoicing (IRN/IRP-based) and the "Dynamic QR Code" for B2C invoices are two SEPARATE systems with different thresholds, different legal bases, and no overlap in the transactions they cover.** Nothing in this file that says "e-invoicing" applies to the Dynamic QR Code requirement, and vice versa — see the dedicated disambiguation section below.
2. **This procedure's applicability CANNOT be fully resolved at onboarding.** A business-level check (turnover, entity category) determines whether the business is "in scope" at all, but whether any *specific* invoice needs an e-invoice depends on that transaction's own counterparty type (B2B/export vs. B2C) — see MyCA Applicability Connection below.

## Procedure Metadata

- **Procedure ID:** PROC-GST-010 (new)
- **Procedure name:** E-Invoicing under GST
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central); the Invoice Registration Portal (IRP) infrastructure (einvoice1.gst.gov.in and other notified IRPs) is operated by GSTN/NIC — a distinct system from both the main GST return-filing portal and the e-way bill portal.

## Applicability — Business-Level

- **WHAT is e-invoicing:** Mandatory electronic authentication of specified invoices (and credit/debit notes) through a government IRP, which validates the data, issues a unique Invoice Reference Number (IRN), digitally signs the invoice, and returns a QR code — before the document is treated as legally valid for a mandated taxpayer.
- **WHO must use it — current threshold [CURRENT]:** Registered persons with **Aggregate Annual Turnover (AATO) ≥ ₹5 crore in ANY financial year since 2017-18** — effective **1 August 2023**, per **Notification No. 10/2023-Central Tax, dated 10 May 2023**. Once crossed in any year, the obligation is **permanent** and does not lapse if turnover later falls.
- **WHO is exempt:** Insurance companies; banking companies/financial institutions (including NBFCs); Goods Transport Agencies (road); passenger transport service providers; cinema-exhibition admission service providers; **SEZ units** (not SEZ developers, who remain in scope). These exemptions are entity-based, not transaction-based.
- **Applicable entity types:** Any of the 12 entity types in `../../00_master/ENTITY_TYPES.md` can be affected, driven by turnover and transaction mix, not legal form.

## Applicability — Transaction-Level (Task-Required Distinction)

**Even for an in-scope business, only certain transaction types require an e-invoice:**

| Requires an e-invoice | Does NOT require an e-invoice (even for an in-scope business) |
|---|---|
| B2B tax invoices (to a registered person) | **B2C invoices** — e-invoicing has never applied to B2C, at any threshold |
| Export invoices, deemed exports (SUPPORTED, thinner sourcing) | Nil-rated / exempt / non-GST supplies (`REQUIRES VERIFICATION`) |
| Credit notes / debit notes under Section 34, tied to a B2B/export supply | Supplies by an exempted-category taxpayer |
| Reverse-charge self-invoices (`REQUIRES VERIFICATION`) | — |

**Conclusion: business-level applicability can be resolved once, at onboarding (and periodically re-checked as turnover data updates). Transaction-level applicability CANNOT be resolved at onboarding — it requires the Compliance Engine to evaluate each invoice's counterparty type (registered vs. unregistered) and supply category at the time the invoice is created.** A business-level "in scope" flag is a necessary pre-filter, not a sufficient determination.

## Legal Basis

Rule 48(4) and Rule 48(5), CGST Rules, 2017 (generation requirement; invalid-invoice consequence); Section 122(1)(i) and Section 125, CGST Act, 2017 (penalties); Section 16(2)(a), CGST Act, 2017 (ITC-validity root cause); Notification No. 10/2023-Central Tax dated 10 May 2023 (current ₹5cr threshold); five earlier threshold notifications (Phases 1–5, historical); Notification No. 14/2020-Central Tax dated 21 March 2020, as amended (the SEPARATE Dynamic QR Code / B2C provision). Full detail and per-claim confidence: `../../02_extracted_knowledge/gst/e_invoicing.md`.

## Frequency

**Event-based** — one IRN per qualifying document (invoice/credit note/debit note), not a periodic filing.

## Deadline — Reporting Time Limit

**[CURRENT, effective 1 April 2025]** Taxpayers with AATO ≥ ₹10 crore cannot report an e-invoice more than **30 days** after its document date — the IRP blocks late reporting outright. **Taxpayers below ₹10 crore AATO face no reporting time limit.** **[HISTORICAL]** A 30-day rule for AATO ≥ ₹100cr took effect 1 November 2023 before its threshold was lowered; a still-earlier 7-day rule (proposed for AATO ≥ ₹100cr, intended 1 May 2023) was **deferred before ever taking effect** and should not be treated as having been operative at any point.

## Prerequisites

- **Prerequisites:** Valid GST registration; the underlying invoice/credit note/debit note prepared with all required GST fields.
- **Required registrations:** GST Registration (`../../02_procedures/gst/GST-Registration.md`).

## Required Information

- **Supplier/recipient:** GSTIN, name, address, place of supply.
- **Document:** invoice number, date, type (invoice/CN/DN).
- **Line items:** HSN/SAC, quantity, taxable value, tax rate/amount by head (CGST/SGST/IGST/cess).
- **Optional transport fields** (transporter ID, mode of transport): providing these at generation time enables full e-way bill Part A **and** Part B auto-population; omitting them still auto-populates Part A only.
- Full IRP schema field-by-field list not independently reproduced from a primary schema document in this pass — see extracted-knowledge Open Question #6.

## Required Documents

- The underlying tax invoice/credit note/debit note itself — e-invoicing authenticates the existing document, it does not create a new document type.

## Step-by-Step Procedure

High-level only, per this project's scope boundary:

### Step 1
Confirm business-level applicability (AATO ≥ ₹5cr in any year since FY2017-18; not an exempted category) AND transaction-level applicability (is this specific document a B2B/export tax invoice, credit note, or debit note — not B2C).

### Step 2
Prepare the invoice/CN/DN in the accounting/billing/ERP system with all required fields (optionally including transport details).

### Step 3
Submit to the notified IRP — via direct portal entry, API/GSP integration, or offline JSON export-upload.

### Step 4
IRP validates the data, computes the IRN (64-character SHA-256 hash of GSTIN + invoice number + FY + document type), digitally signs the JSON, generates a QR code.

### Step 5
Signed JSON/IRN/QR code returned to the supplier's system and embedded on the invoice issued to the recipient.

### Step 6
Within ~T+2 days, data auto-populates into GSTR-1 (Table 4A/6A) and, where applicable, e-way bill Part A (and Part B, if transport fields were provided).

## Official Portal

- **Portal/platform:** Invoice Registration Portal (IRP) — einvoice1.gst.gov.in and other notified IRPs — distinct from both the main GST return-filing portal and the e-way bill portal.
- **Access methods:** Direct web entry; API via a GSP (e.g., Tally is itself an ISO-certified GSP with native IRP integration); bulk/offline JSON upload.

## Payment

No fee is charged by the government for IRN generation itself; no source in this pass suggested otherwise (third-party GSP/software vendors may charge for their own integration services, which is a commercial matter outside this procedure's scope).

## Cancellation — WHEN Can It Be Cancelled

**Within 24 hours of IRN generation, on the IRP itself.** After 24 hours, cancellation on the IRP is not possible.

## Amendments / Corrections — WHAT Can and Cannot Be Amended

**No amendment facility exists on the IRP.** Correction paths are: (1) cancellation within the 24-hour window (full undo), or (2) a credit note or debit note issued against the original invoice through the normal GST return process for anything beyond 24 hours — itself potentially requiring its own e-invoice if the taxpayer/transaction is in scope. One source described a GSTR-1-side "amendment" mechanic (Table 9A/9C-style) as applicable to IRP-originated data; not independently cross-verified — `REQUIRES VERIFICATION`.

## Penalties / Consequences

- **Legal invalidity:** Per Rule 48(5), an invoice from a mandated taxpayer without a valid IRN "shall not be treated as an invoice" — a fundamental non-issuance, not a minor defect.
- **ITC denial to the recipient:** Under Section 16(2)(a), the recipient cannot claim ITC on an invoice that isn't legally valid — the consequence lands on the buyer, not only the non-compliant supplier.
- **No GSTR-1/2A/2B auto-population** for the defective invoice, breaking the reconciliation chain.
- **Monetary penalty:** ₹10,000 or the tax evaded (whichever higher) under Section 122(1)(i); potentially up to ₹25,000 under the general Section 125 penalty.
- **Compounding e-way bill exposure:** where goods also move, an invalid invoice can contribute to Section 129 detention/seizure exposure (cross-reference `../../02_procedures/gst/E-Way-Bill.md`'s own penalty section).
- **Commercial friction:** buyers may refuse delivery/payment where a required e-invoice/QR code is missing.

## Special Cases

Newly-threshold-crossing taxpayers (obligation starts from the beginning of the **following** financial year, not retroactively or immediately — `REQUIRES VERIFICATION` on exact statutory wording); SEZ supplies and deemed exports (thinner sourcing, flagged); reverse-charge self-invoices (thinner sourcing, flagged); a taxpayer simultaneously subject to BOTH e-invoicing (>₹5cr) and the separate Dynamic QR Code requirement (>₹500cr) on its B2C invoices — two independent, parallel obligations, not a merged one.

## Common Errors

Not independently researched to a sourced catalogue in this pass — left as "Not yet researched," consistent with `../PROCEDURE_SCHEMA.md`'s note that this field is populated last. (The most structurally important "common error" this research surfaced — conflating e-invoicing with the Dynamic QR Code requirement — is addressed as its own dedicated section below rather than filed here, since it is a systemic disambiguation issue, not a filing mistake.)

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Disputes over whether a specific transaction (deemed export, SEZ supply, reverse-charge self-invoice, borderline exempt/nil-rated supply) requires an e-invoice — several of these classifications rest on thinner sourcing in this pass.
- Any case where a recipient has been denied ITC due to a supplier's missing/invalid IRN.
- Structuring GSP/API integration for high invoice volumes, or resolving IRP-vs-GSTR-1 mismatches after the 24-hour window has lapsed.
- Any Section 122/125 penalty notice, or downstream Section 129 exposure tied to a defective invoice.
- Confirming the current-law status of any figure here against primary notification text before high-stakes reliance — several notification numbers (Phases 2–5) were not independently verified in this pass.

## The Separate Dynamic QR Code Requirement for B2C Invoices

Documented here explicitly because it is easily and frequently confused with e-invoicing:

| | E-Invoicing (this procedure) | Dynamic QR Code |
|---|---|---|
| Legal basis | Rule 48(4)/(5), CGST Rules | Notification 14/2020-CT (as amended) |
| Threshold | ₹5cr AATO (repeatedly reduced over 6 phases) | ₹500cr AATO (fixed, never reduced) |
| Applies to | B2B / export supplies only | B2C invoices only |
| Involves the IRP / IRN? | Yes | **No** |
| Purpose | Authentication/registration of the invoice itself | Payment facilitation (customer scans to pay) + disclosure |

**A business can be subject to both simultaneously** if its AATO exceeds both thresholds — its B2B/export invoices need IRN-based e-invoicing, and its B2C invoices separately need the Dynamic QR Code. These are two parallel obligations under two different notifications, not one obligation with two names.

## System Relationships Workflow Chain (Task-Required)

Per the task's explicit requirement — distinguishing **mandatory** steps from **conditional** ones, and explicitly not assuming every invoice needs e-invoicing or every e-invoice needs an e-way bill:

```
BUSINESS PROFILE
   (entity type, AATO history since FY2017-18, entity category —
    determines BUSINESS-LEVEL e-invoicing applicability, resolvable
    once at onboarding and re-checked as turnover data updates)
        │
        ▼
GST APPLICABILITY
   (GST registration itself — a precondition; see
    ../../02_procedures/gst/GST-Registration.md.
    ALWAYS required before any of the below can apply)
        │
        ▼
TRANSACTION
   (an actual supply occurs — ALWAYS happens for any sale;
    independent of e-invoicing/e-way bill applicability)
        │
        ▼
INVOICE
   (a tax invoice, credit note, or debit note is issued —
    ALWAYS required for a taxable supply, regardless of
    e-invoicing status. This obligation exists independently
    of everything below it in this chain)
        │
        ▼
E-INVOICE APPLICABILITY  (CONDITIONAL — requires BOTH gates)
   ├─ Gate 1 (business-level): is AATO ≥ ₹5cr in any FY since 2017-18,
   │  and not an exempted entity category?
   └─ Gate 2 (transaction-level): is THIS document a B2B/export tax
      invoice, credit note, or debit note — NOT a B2C invoice?
   Do NOT assume every invoice from an in-scope business needs an
   e-invoice — B2C invoices from the very same business do not.
        │
        ▼  (ONLY IF both gates above are satisfied)
IRN GENERATION
   (submission to the IRP; validation; IRN assigned;
    JSON digitally signed by the IRP)
        │
        ▼
QR CODE / REGISTERED INVOICE
   (QR code + IRN embedded on the invoice; the invoice is now
    legally valid for the mandated taxpayer — an invoice from
    a mandated taxpayer WITHOUT this step is not a valid invoice
    at all, per Rule 48(5))
        │
        ▼
E-WAY BILL, IF APPLICABLE  (CONDITIONAL — separate gate again)
   (governed entirely by ../../02_procedures/gst/E-Way-Bill.md's
    OWN applicability rule — physical goods movement above a value
    threshold. Do NOT assume every e-invoice needs an e-way bill:
    a services supply, or a below-threshold/non-moving goods
    supply, is validly e-invoiced with no e-way bill at all.
    WHERE an e-way bill IS separately required, e-invoice data can
    auto-populate e-way bill Part A (always, once IRN is issued)
    and Part B (only if transport fields were supplied at Step
    "IRN GENERATION" above) — a convenience integration, not a
    merger of the two obligations)
        │
        ▼
GSTR-1 DATA
   (e-invoice data auto-populates into GSTR-1 Table 4A/6A on a
    ~T+2 day basis — ALWAYS happens for a successfully-registered
    e-invoice, UNTIL that period's GSTR-1 is filed, after which
    auto-population stops for that period. Non-e-invoiced supplies
    still need to be entered into GSTR-1 the ordinary way, per
    ../../02_procedures/gst/GSTR-1.md)
        │
        ▼
ACCOUNTING RECONCILIATION
   (IRN/QR code, e-way bill number where applicable, and GSTR-1
    entries together form the transaction's compliance trail —
    same reconciliation logic already documented in
    ../../02_procedures/gst/GSTR-1.md, now anchored additionally
    to IRP-issued data for in-scope transactions)
```

**Key distinctions, stated explicitly per the task's instruction:**
- **Every taxable supply needs an invoice.** Independent of e-invoicing or e-way bill status.
- **Not every invoice needs an e-invoice.** Requires BOTH the business-level AATO/category gate AND the transaction-level B2B-vs-B2C gate.
- **Not every e-invoice needs an e-way bill.** The e-way bill has its own, entirely separate, movement-and-value-based applicability rule.
- **A B2C invoice never needs an e-invoice**, even from a business whose other (B2B) invoices are mandatorily e-invoiced — and may separately need only the unrelated Dynamic QR Code if the business exceeds ₹500cr.
- **Where both e-invoicing and e-way bill apply to the same transaction**, the IRP-to-EWB auto-population is a convenience integration, not a legal merger — each obligation's own rule still governs independently, exactly as already established in `../../02_procedures/gst/E-Way-Bill.md`'s own relationship chain.

## Data Source Mapping

No integration is claimed as existing on MyCA's own side; none was verified in this pass. Where an existing government-to-software integration exists (e.g., Tally's native GSP status), it is noted as such — a fact about the taxpayer's own software, not a MyCA-built integration.

| Required information | Classification | Notes |
|---|---|---|
| GSTIN, entity category, AATO history (business-level gate) | BUSINESS PROFILE | Turnover already the single highest-leverage figure across this project's GST procedures (`BP-012`); AATO-since-2017-18 specifically is NOT the same as current-year turnover — a distinct data point not obviously captured by any single existing BP question (see gap below). |
| Counterparty registration status (B2B vs. B2C) — transaction-level gate | DOCUMENT-DERIVABLE or AUTOMATABLE | Derivable from the recipient's GSTIN field being present/absent on the invoice itself — not a business-profile-level fact, requires per-transaction data. |
| Invoice/CN/DN line-item data (HSN, value, tax) | AUTOMATABLE, if a verified MyCA-side integration existed; otherwise DOCUMENT-DERIVABLE | No verified MyCA-side integration exists. Where the business already uses a GSP-integrated system (e.g., TallyPrime), the IRN/QR/invoice data could potentially be read from that system's own records — a different, lighter-weight integration than MyCA submitting to the IRP directly. |
| IRN, QR code, IRP validation status | AUTOMATABLE (government-ecosystem-internal, once submitted) | Not a MyCA-side data requirement to *generate* — only to *read back*, if MyCA later wants to display/verify e-invoice status. |
| Transport details (for e-way bill Part A/B auto-population) | MANUAL, or DOCUMENT-DERIVABLE | Optional at e-invoice generation time; same classification as already documented for the underlying e-way bill fields in `../../02_procedures/gst/E-Way-Bill.md`'s own Data Source Mapping. |
| Exempted-category status | BUSINESS PROFILE (partial) or REQUIRES PROFESSIONAL INPUT | No current BP question specifically asks "are you a bank/NBFC/insurer/GTA/SEZ-unit/etc." as a dedicated e-invoicing-exemption flag — see gap below. |
| Reporting-deadline-relevant AATO tier (₹10cr threshold for the 30-day rule) | BUSINESS PROFILE (derivable from the same AATO-history data, once captured) | A second, independent threshold check layered on top of the ₹5cr applicability threshold — not currently distinguished anywhere in the questionnaire. |

**What MyCA would need to know to eventually support automated invoice preparation:** (1) the business's AATO in every FY since 2017-18, not just the current year — a historical time-series, not a single figure; (2) per-invoice counterparty registration status, at the transaction level; (3) whether the business falls into one of the entity-based exempted categories; (4) whether the business already has an existing GSP/API integration (e.g., via Tally) whose output MyCA could read, versus needing to build or partner for direct IRP submission capability itself — a materially larger undertaking not scoped or evaluated in this research pass.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### Relevant business-profile questions (`../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md`)

- `BP-012` (turnover) — the closest existing proxy for the AATO gate, but **captures only current/recent turnover, not the "any year since FY2017-18" historical-maximum concept e-invoicing's own rule actually uses.** A business whose turnover has since fallen below ₹5cr, but which crossed it once in 2019-20, is still permanently in scope — `BP-012` as currently framed would not obviously surface this.
- `BP-009` (GST registered?) — precondition, same role as in every other GST procedure researched so far.
- `BP-006`/`BP-007` (nature of business) — could help identify some exempted categories (banking, insurance, GTA) if those categories are captured there, but no BP question was confirmed in this pass to specifically ask "are you a bank/NBFC/insurer/GTA/passenger-transporter/cinema-exhibitor/SEZ-unit" as a dedicated e-invoicing-relevant flag.
- `BP-011`/`BP-701`/`BP-702` (import/export) — relevant to the export/deemed-export transaction-level category, at the business-profile level only (does the business export at all, not whether a specific invoice is an export).
- `BP-206` (e-commerce) — same general partial-coverage caveat already logged in the E-Way Bill and GSTR-1 research: too coarse to resolve transaction-level questions on its own.

### Business-level GST registration status

Precondition; same as documented across every GST procedure in this project.

### Aggregate turnover / financial year

**The single most consequential gap found in this pass:** the questionnaire has no concept of "highest AATO in any FY since 2017-18" as distinct from current turnover — see `BP-012` note above.

### Nature of supplies (B2B / B2C / export / SEZ / exempt)

**Entirely transaction-level, not currently captured at the business-profile level at all** — consistent with the same boundary already identified in the E-Way Bill research between what a business-profile questionnaire can capture and what a transaction-level determination actually needs.

### Genuine gaps discovered (documented, not silently fixed)

1. **E-invoicing applicability is a two-gate determination — one business-level, one transaction-level — and `01_applicability/APPLICABILITY_RULES.md`'s 33 rules currently contain NO rule for either gate.** E-invoicing is absent from that file entirely, and absent from `APPLICABILITY_ENGINE.md`'s "Applicable Procedures" table — the same pattern already found and flagged for GSTR-9, GSTR-9C, and E-Way Bill, now recurring a fourth time. This is the clearest evidence yet that `01_applicability/` was designed around single-gate, business-profile-resolvable rules, and has no established pattern yet for procedures (like this one, and E-Way Bill before it) that need a second, transaction-level gate layered on top.
2. **No BP question captures AATO-since-2017-18 as a historical maximum**, distinct from current-year turnover — `BP-012` note above. This is not merely an e-invoicing-specific gap: the same "ever crossed a threshold, permanently in scope" pattern likely recurs elsewhere in GST (worth flagging for whoever eventually designs the applicability engine's turnover-handling logic, though not researched further here per this task's own scope boundary).
3. **No BP question maps directly to the entity-based exemption list** (banks/NBFCs/insurers/GTA/passenger-transporters/cinema-exhibitors/SEZ-units) as a dedicated flag — some of these may be partially inferable from `BP-006`/`BP-007`, but this was not confirmed in this pass.
4. **The transaction-level B2B/B2C/export/exempt classification has no home anywhere in this project's current design** — same structural boundary already flagged in the E-Way Bill research (transaction-level data collection is a different kind of system than the business-profile questionnaire), now reinforced by a second procedure needing exactly this.
5. **The Dynamic QR Code (₹500cr, B2C) requirement is entirely unresearched as its own procedure** — mentioned here only for disambiguation purposes. It is not tracked anywhere in `../PROCEDURE_RESEARCH_STATUS.md` and has no PROC-ID. Flagged as a related gap, not addressed as this task's own subject.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/e_invoicing/SOURCES.md` (74 sources: 14 official/T1–T2 — 2 via direct-fetch attempts of mixed/unreliable reliability, the rest via secondary description — and 60 secondary T3–T5) and `../../02_extracted_knowledge/gst/e_invoicing.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` this pass. One data-reliability judgment call was made and documented transparently (an official-domain PDF fetch's "16-digit IRN" claim was discarded in favor of strong independent corroboration of "64-character SHA-256 hash" — see SOURCES.md). Two historical "planned-but-superseded/deferred-before-taking-effect" sequences were identified and resolved as current-vs-historical rather than treated as conflicts (Phase-1's ₹100cr→₹500cr pre-history; the 7-day→30-day reporting-limit history). Several specific claims remain flagged `REQUIRES VERIFICATION` (deemed-export/SEZ e-invoicing specifics, reverse-charge self-invoicing, nil-rated/exempt-supply treatment, exact Phase 2–5 notification numbers, GSTR-1-side amendment mechanics). See `../../02_extracted_knowledge/gst/e_invoicing.md`'s Open Questions for the authoritative full list, not repeated here to avoid drift between the two files.

## Last Verified

- **Last verified date:** 2026-08-27 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies; the most specific dated anchor is Notification No. 10/2023-Central Tax (10 May 2023, effective 1 August 2023, current ₹5cr threshold) and the GSTN advisory dated 5 November 2024 (30-day reporting rule lowered to ₹10cr AATO, effective 1 April 2025).
