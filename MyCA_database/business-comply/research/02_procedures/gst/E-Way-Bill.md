# E-Way Bill

Built from `../../02_extracted_knowledge/gst/e_way_bill.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Three sections beyond the template's own list are used, all already-established additions from prior procedures (`Data Source Mapping`, `MyCA Applicability Connection`) or this task's explicit requirement (`Invoice → E-Invoice → E-Way Bill Relationship`).

## ⚠️ Two research limitations flagged up front

1. **Both direct primary-source fetch attempts failed** this pass (connection reset on `cbic-gst.gov.in` and `ewaybillgst.gov.in`) — this procedure rests entirely on secondary-source corroboration, more so than any prior GST procedure in this project.
2. **State-specific thresholds were deliberately not researched exhaustively**, per this task's own instruction — see Applicability and the MyCA Applicability Connection section for the explicit gap statement.

## Procedure Metadata

- **Procedure ID:** PROC-GST-009 (new)
- **Procedure name:** E-Way Bill
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central) and state GST departments — GSTN operates the e-way bill portal (ewaybillgst.gov.in), distinct from the main GST return-filing portal.

## Applicability

- **WHAT is an E-Way Bill:** A digital document generated before goods movement begins, capturing consignor/consignee/transporter/goods/route details, giving tax authorities real-time visibility into physical goods movement.
- **WHEN is it required:** Movement of goods (by road, rail, air, or water) where consignment value exceeds **₹50,000** — for inter-state movement, this threshold is uniform nationally; for **intra-state movement, the threshold is state-notified and varies** (see State-Specific Rules below).
- **WHO must generate it:** Whoever **causes movement** of the goods — consignor, consignee, or transporter, depending on who has the relevant information and authorization (see Consignor/Consignee/Transporter Responsibilities below).
- **Applicable entity types:** All 12 entity types in `../../00_master/ENTITY_TYPES.md` can potentially be affected — driven by goods-movement activity, not legal form.
- **Trigger conditions:** Any goods movement (supply or non-supply — including job work, returns, branch transfers, exhibitions) crossing the applicable value threshold.

## Legal Basis

Rule 138 (and sub-rules 138A–138E), CGST Rules, 2017; Sections 129 and 130, CGST Act, 2017 (detention/seizure/confiscation); Notification No. 94/2020–Central Tax (distance-validity amendment, effective 1 January 2021). Full detail and per-provision confidence: `../../02_extracted_knowledge/gst/e_way_bill.md`'s Legal Basis section — several sub-rules (138A, 138C, 138D) were only referenced structurally, not independently detailed.

## Consignor / Consignee / Transporter Responsibilities

- **Consignor or consignee** (whichever is the registered person causing movement, in their own/hired/public conveyance): generates the e-way bill after completing both Part A and Part B.
- **Part A** (transaction/goods details): typically completed by the consignor or consignee.
- **Part B** (transporter/vehicle details): typically completed by the transporter, or by the consignor/consignee if vehicle details are known in advance.
- **Where a transporter is engaged**, Part A information may be handed to them for Part B completion and e-way bill generation, with the supplier's authorization.
- **Where neither consignor nor consignee generates it**, the transporter may generate it (completing Part A themselves) based on the commercial document provided.
- **Movement is not authorized on Part A alone** — validity begins only once Part B is complete.

## Applicability Determination — HOW

1. Confirm goods are being **moved** (physically transported) — not merely invoiced/sold without movement.
2. Confirm the **consignment value** — compare against ₹50,000 (inter-state, uniform) or the applicable **state-specific intra-state threshold** (see below).
3. Confirm the movement is not covered by a **Rule 138(14) exemption** (exempted goods/movement categories — full current list not reproduced in this research pass, flagged as an open question) or a **full state exemption** (Jammu & Kashmir, intra-state).
4. If applicable, confirm which **role** (consignor/consignee/transporter) is responsible for generation, per the rules above.

## State-Specific Rules — Central Rule Preserved Separately from State Variations

**Central/default rule:** ₹50,000 for both inter-state and intra-state movement.

**Confirmed state variations** (researched; see extracted-knowledge file for full source detail):
- **₹1,00,000 intra-state threshold:** Bihar, Delhi, Jharkhand, Madhya Pradesh, Maharashtra, Punjab, Rajasthan, Tamil Nadu.
- **Rajasthan, further:** ₹2,00,000 for intra-**city** movement specifically (narrower than intra-state).
- **Kerala:** ₹10 lakh threshold specifically for gold and precious-stone goods.
- **Jammu & Kashmir:** intra-state movement **fully exempted**, regardless of value.
- **West Bengal:** a single-sourced report of a newly-clarified/mandated ₹50,000 intra-state requirement effective **1 June 2026** — `REQUIRES VERIFICATION`.

**States/UTs requiring separate verification before relying on the ₹50,000 default:** every state/UT not named above — this includes (non-exhaustively) Uttar Pradesh, Karnataka, Gujarat, Andhra Pradesh, Telangana, Odisha, Haryana, Uttarakhand, Himachal Pradesh, Goa, Chhattisgarh, the North-Eastern states, and all Union Territories other than J&K. **This gap is explicit and deliberate, per this task's own instruction not to research every state exhaustively** — it is not an oversight, and it should not be silently assumed away by treating the ₹50,000 default as confirmed for these jurisdictions.

## Frequency

**Event-based** — one e-way bill per qualifying goods movement, not a periodic filing.

## Deadline

Must be generated **before** commencement of movement — there is no "due date" in the periodic-filing sense used elsewhere in this project's GST procedures; the obligation is tied to the movement event itself.

## Validity Period — HOW Long It Is Valid

**[CURRENT, effective 1 January 2021]** Distance-based: **200 km → 1 day**; every additional 200 km (or part thereof) → +1 day, for regular cargo (20km/day for over-dimensional cargo). **[HISTORICAL, pre-1 January 2021]** 100 km → 1 day (superseded). **Flagged inconsistency:** a commonly-cited "550km → 6 days" worked example does not appear to arithmetically match this formula (which would yield 3 days for 550km) — this was not resolved in this research pass and should not be relied upon without independent recalculation.

## Extension

Permitted only under **exceptional circumstances** (including trans-shipment), by the **transporter**, updating Part B — within an 8-hour window around expiry (exact before/after symmetry not independently confirmed — `REQUIRES VERIFICATION`).

## Prerequisites

- **Prerequisites:** GST registration (for the consignor/consignee, where applicable); the underlying commercial document (tax invoice, bill of supply, or delivery challan) already prepared; goods value assessed against the applicable threshold.
- **Required registrations:** GST Registration (`../../02_procedures/gst/GST-Registration.md`).

## Required Information

- **Required business information:** GSTIN of consignor/consignee (where registered); transporter ID or vehicle number.
- **Required financial information:** Consignment/goods value (for threshold determination).
- **Required fields/information:** Part A — recipient GSTIN, place of delivery, invoice/challan number and date, HSN code, goods value, transport document number, reason for transportation. Part B — vehicle number (road) or transport document number (rail/air/ship).

## Required Documents

- **Required documents:** Tax invoice, bill of supply, or delivery challan (whichever applies to the transaction) — must be carried alongside the e-way bill during transport.
- **Required forms:** Form GST EWB-01 (standard e-way bill); Form GST EWB-02 (consolidated, for multiple consignments in one vehicle).

## Step-by-Step Procedure

High-level only, per this task's scope boundary:

### Step 1
Confirm applicability (value threshold, exemptions, state-specific rule) before movement begins.

### Step 2
Complete Part A on the e-way bill portal — consignor/consignee/goods/transaction details.

### Step 3
Complete Part B — vehicle number (road) or transport document details (rail/air/ship) — noting the 50km consignor-to-transporter Part-B relaxation where applicable (Rule 138(3); does not apply to direct supplier-to-buyer movement).

### Step 4
Generate the e-way bill; note the validity period (distance-based, current 200km/day formula).

### Step 5
Carry the e-way bill, along with the underlying invoice/challan and transporter ID/vehicle documentation, during transport.

### Step 6 (if vehicle or transporter changes mid-transit)
Update via 'Update Vehicle No.' or 'Update EWB Transporter' on the portal — permitted even after the 24-hour cancellation window, provided the e-way bill remains within its validity period; this does not reset the 24-hour cancellation window.

### Step 7 (if cancellation is needed)
Cancel within 24 hours of generation, and only if goods have not yet been transported or the e-way bill has not been verified in transit.

### Step 8 (if multiple consignments share one vehicle)
Generate a consolidated e-way bill (EWB-02), linking the individual e-way bills — this does not replace them or carry independent validity.

## Official Portal

- **Portal/platform:** E-Way Bill Portal (GSTN) — distinct from the main GST return-filing portal.
- **Official portal URL:** https://ewaybillgst.gov.in/ (fetch attempted, failed — URL confirmed via search results only in this pass)

## Payment

No fee is charged for e-way bill generation itself (no source in this pass suggested otherwise).

## Verification

**WHAT happens during an inspection:** Authorized officers may verify the e-way bill and underlying documents/conveyance in transit (Rule 138B). Once verified in transit, the e-way bill **cannot subsequently be cancelled**, regardless of the 24-hour window.

## Records / Acknowledgement

- **Supporting records:** The e-way bill itself (number/reference); the underlying invoice/bill of supply/delivery challan; transporter documentation.
- **Acknowledgement requirements:** The generated e-way bill number and its printed/electronic form, carried during transport as proof of compliance.
- **Post-filing actions:** None beyond retention identified in this pass; general retention-period rules not independently researched.

## What Happens If the Vehicle/Transporter Changes

See Step 6 above — updatable via the portal without resetting the cancellation window, provided the e-way bill remains within validity.

## Exceptions

Sub-threshold movements; Rule 138(14) exempted goods/movement categories (full current list not reproduced); Jammu & Kashmir's full intra-state exemption; customs-area-internal import/export movement (ICD/CFS-to-port under bond/supervision); the 50km Part-B-only relaxation.

## Amendments / Corrections

Part B updates (vehicle/transporter) are the primary "correction" mechanism short of full cancellation — see Step 6. Full cancellation is time- and status-limited (see Cancellation below); there is no broader "amendment" facility analogous to GSTR-1's Table 9A/9C or GSTR-1A.

## Cancellation — WHEN Can It Be Cancelled

**Within 24 hours of generation**, and **only if goods have not yet been transported**. Barred once the 24-hour window lapses (automatic portal lock) or once the e-way bill has been verified in transit by an authorized officer.

## Extension — WHEN Can It Be Extended

See Validity Period/Extension above — exceptional circumstances only, by the transporter, within the (imprecisely-confirmed) 8-hour window around expiry.

## Penalties / Consequences

- **Detention/seizure (Section 129):** goods, conveyance, and documents may be detained/seized for movement without a valid e-way bill or discrepancies therein; notice required within 24 hours. Penalty on release: **200% of tax payable** if the owner comes forward; otherwise the **higher of 50% of goods' value or 200% of tax payable**.
- **Confiscation (Section 130):** applies only where **definite intent to evade tax** is established (not mere suspicion) — a materially higher threshold and a legally distinct proceeding from Section 129, not an automatic escalation. Additional penalty: **₹10,000 or the tax sought to be evaded, whichever is higher.**
- **E-way bill generation blocking (Rule 138E):** GSTIN blocked (as consignor **or** consignee) after 2 consecutive periods of GSTR-3B/CMP-08 non-filing — a distinct consequence from the Rule 59(6) GSTR-1-blocking mechanism already documented in `GSTR-3B.md`, triggered by the same underlying non-filing pattern. Unblocks automatically once the default is cured.

## Special Cases

Job work movements; branch/stock transfers; exhibition/demonstration movements; goods sent on approval; import/export domestic-leg movements; SEZ-to-DTA movements; consolidated multi-consignment shipments.

## Common Errors

Not independently researched to a sourced catalogue in this pass — left as "Not yet researched," per `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13 and the facts above:
- Any Section 129 detention/seizure notice, or any suggestion of Section 130 confiscation proceedings (given the intent-based threshold).
- Confirming a specific state's intra-state threshold for any state not explicitly verified in this research (see the State-Specific Rules gap statement).
- Structuring consolidated e-way bills / multi-vehicle logistics.
- Any Rule 138E blocking event, given it can halt inbound goods receipt as well as outbound dispatch.
- Resolving the flagged 550km/6-day arithmetic inconsistency, or the imprecise 8-hour extension-window mechanics, before relying on either for an actual time-sensitive movement.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| GSTIN (consignor/consignee) | BUSINESS PROFILE / DOCUMENT-DERIVABLE | Already captured in `../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md` `BP-003`/`BP-201`. |
| Invoice/challan number, date, HSN, value | AUTOMATABLE (from accounting/invoicing software, or from an e-invoice IRP where e-invoicing applies) **if a verified integration existed**, otherwise DOCUMENT-DERIVABLE | No verified MyCA-side integration exists; where e-invoicing applies, this data can flow through the IRP into the e-way bill system as a **GST-ecosystem-internal** automation, not a MyCA-built one. |
| Consignment value (for threshold determination) | AUTOMATABLE (from the same invoice/challan data) or MANUAL | Directly derivable once invoice data is available. |
| Transporter ID / vehicle number | MANUAL, or DOCUMENT-DERIVABLE (from transporter-provided documentation) | No verified transporter-data integration exists in this project. |
| State-specific threshold applicability | REQUIRES PROFESSIONAL INPUT (for any state not explicitly confirmed in this research) or BUSINESS PROFILE (origin/destination state, already captured) | `BP-005`/`BP-801` capture the state(s); the *threshold figure itself* for unconfirmed states needs professional/further verification, not assumption. |
| Distance (for validity-period computation) | AUTOMATABLE (portal-internal — the e-way bill system computes this from PIN codes/route) | Not a MyCA-side data requirement as such; flagged for completeness. |
| Razorpay/payment-system data (per the task's example source list) | Not applicable / no clear data requirement identified | E-way bill concerns physical goods movement, not payment settlement — no source in this pass identified a Razorpay-relevant data point specific to e-way bill generation. |
| Reason for transportation (supply/job-work/return/etc.) | BUSINESS PROFILE (partial, via transaction-type context) or MANUAL | Not currently captured by any specific BP question at the individual-transaction level (the questionnaire operates at the business-profile level, not the transaction level) — flagged as a scope boundary, not a gap per se, since transaction-level data collection is a different kind of system than the business-profile questionnaire. |

## Invoice → E-Invoice → E-Way Bill Relationship

Per the task's explicit requirement — documented as its own chain, distinguishing **independent** obligations from **conditional** ones:

```
SALES INVOICE
   (always required for a taxable supply — this obligation is
    independent of both e-invoicing and e-way bill requirements)
        │
        ▼
E-INVOICE, WHERE APPLICABLE
   (a SEPARATE, turnover-gated obligation — NOT researched in this
    project yet, flagged as a gap. Do NOT assume every invoice
    requires an e-invoice — e-invoicing has its own applicability
    threshold, entirely independent of the e-way bill threshold)
        │
        ▼  (IF e-invoicing applies AND goods are physically moved)
E-WAY BILL, WHERE APPLICABLE
   (a SEPARATE, value-and-movement-gated obligation. Do NOT assume
    every goods movement requires an e-way bill — only movements
    above the applicable threshold, per Applicability above.
    Where e-invoicing DOES apply, the e-way bill CAN be generated
    together with the IRN via the IRP — an optional, available
    integration, not a merger of the two obligations into one.
    Where e-invoicing does NOT apply, the e-way bill is generated
    independently via the standalone e-way bill portal, using the
    same invoice/challan data entered manually or via software)
        │
        ▼
GOODS MOVEMENT
   (the underlying physical event both the invoice and, where
    applicable, the e-way bill exist to document/authorize)
        │
        ▼
DELIVERY / RECORD RETENTION
   (invoice, e-invoice IRN/QR where applicable, and e-way bill
    number all retained as the transaction's compliance trail)
```

**Key distinctions, stated explicitly per the task's instruction:**
- **Every taxable supply needs a sales invoice.** This is independent of everything else in this chain.
- **Not every invoice needs an e-invoice.** E-invoicing has its own, separate turnover-based applicability (not researched in this project — flagged as a gap).
- **Not every goods movement needs an e-way bill.** Only movements above the applicable value threshold (₹50,000 inter-state; state-variant intra-state).
- **A sale with no physical goods movement** (e.g., a pure services supply, or a transfer of title without transport) does not trigger an e-way bill at all, regardless of invoice value.
- **A goods movement below the threshold, or covered by an exemption**, does not need an e-way bill even if it is invoiced.
- **Where both e-invoicing and the e-way bill threshold apply**, the two processes **can** be integrated via the IRP, but this is a **convenience/efficiency integration**, not a legal merger — each obligation's own applicability rule still governs independently.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; any gap found is documented here, not silently fixed.

### Relevant business-profile questions (`../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md`)

- `BP-009` (GST registered?) — relevant since e-way bill generation is GSTIN-linked for registered persons, though transporters can generate on behalf of unregistered parties in specified circumstances.
- `BP-006`/`BP-007` (nature of business, products/services) — signals whether the business is goods-moving at all (a pure-services business may never trigger this procedure).
- `BP-005`/`BP-801` (state(s) of operation) — **directly determines which state-specific intra-state threshold applies**, per the gap statement above.
- `BP-011`/`BP-701`/`BP-702` (import/export activity) — routes to the import/export/SEZ movement rules documented above.
- `BP-206` (e-commerce) — potentially relevant to goods movement patterns for e-commerce-facilitated sellers, though no source in this pass specifically tied e-way bill rules to e-commerce-operator status beyond the general goods-movement trigger.

### GST registration status

Precondition for GSTIN-based generation; transporters can generate on behalf of parties in specified circumstances, per the Consignor/Consignee/Transporter Responsibilities rules.

### Nature of goods

Not currently captured at a granular (HSN-level or exempted-goods-list) basis by any BP question — relevant because Rule 138(14)'s exempted-goods list is goods-specific, not business-general.

### Movement of goods / supply vs. non-supply movement

**No current BP question captures whether/how often a business physically moves goods**, or distinguishes supply-movements from non-supply movements (job work, branch transfer, returns, exhibition). This is a **transaction-level** signal, not a business-profile-level one — the questionnaire's own design (per `../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md`'s stated scope) operates at the business-profile level, so this isn't strictly a "gap" in that questionnaire so much as a boundary between what a business-profile questionnaire can capture and what a transaction-level e-way bill determination actually needs. Flagged as gap #1 below regardless, since MyCA's eventual applicability engine will need *some* mechanism to bridge this.

### Consignment value

Not a business-profile-level concept at all (it's a per-transaction figure) — same boundary note as above.

### Origin state / destination state / distance

`BP-005`/`BP-801` capture the business's own state(s) of operation, but **not** a specific shipment's origin/destination, which is inherently transaction-level.

### Transport mode

Not captured by any current BP question — transaction-level.

### Job work / import/export / e-commerce

Job work: no current BP question. Import/export: `BP-011`/`BP-701`/`BP-702` partially cover this at the business-profile level (does the business import/export at all), but not the transaction-level "is this specific movement an import/export leg." E-commerce: `BP-206`, same partial-coverage caveat.

### Genuine gaps discovered (documented, not silently fixed)

1. **The entire e-way bill applicability determination is fundamentally transaction-level, not business-profile-level** — this is the single largest structural observation from this research pass. `../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md` and `../../01_applicability/APPLICABILITY_RULES.md` are both designed to answer "which registrations/domains apply to this business," not "does this specific shipment need an e-way bill." **No rule in `01_applicability/APPLICABILITY_RULES.md` currently addresses e-way bill applicability at all** — it is entirely absent from that file's 33 rules and from `APPLICABILITY_ENGINE.md`'s "Applicable Procedures" table. Recommend a future architectural decision (not made here) on whether e-way bill applicability belongs in a business-profile-level screening rule ("does this business ever move goods above threshold, in which state(s)") versus a wholly separate transaction-level determination layer that doesn't yet exist in this project.
2. **No BP question captures whether a business physically moves goods at all**, distinct from whether it deals in goods (`BP-006`) — a goods-trading business that only ever drop-ships or never takes possession/movement responsibility might never trigger e-way bill obligations despite being a "goods" business per `BP-006`.
3. **State-specific threshold data itself is incomplete** (see the explicit gap statement above) — this is a data gap, not strictly an applicability-question gap, but it means even a fully-designed transaction-level e-way bill rule could not yet resolve correctly for ~22 unconfirmed states/UTs.
4. **E-invoicing applicability has not been researched anywhere in this project** — since e-way bill and e-invoicing interact (see the relationship chain above), this is a related gap worth noting even though it's not this task's own subject.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/e_way_bill/SOURCES.md` (56 sources: 6 official/T1–T3 — 2 via failed direct-fetch attempts, the rest via secondary description — and 50 secondary T3–T5) and `../../02_extracted_knowledge/gst/e_way_bill.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged (the one apparent discrepancy — 100km vs. 200km validity — resolved cleanly into current-vs-historical). Both direct primary-source fetch attempts failed this pass — a more significant sourcing limitation than most prior GST procedures in this project. State-specific thresholds deliberately incomplete, per instruction, with the gap stated explicitly rather than papered over. One unresolved arithmetic inconsistency (550km/6-day example) flagged rather than silently repeated. See `../../02_extracted_knowledge/gst/e_way_bill.md`'s Open Questions for the authoritative full list, not repeated here to avoid drift between the two files.

## Last Verified

- **Last verified date:** 2026-08-21 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies; the most specific dated anchor found is Notification No. 94/2020–Central Tax (22 December 2020, effective 1 January 2021, distance-validity amendment) and the single-sourced West Bengal change reported effective 1 June 2026.
