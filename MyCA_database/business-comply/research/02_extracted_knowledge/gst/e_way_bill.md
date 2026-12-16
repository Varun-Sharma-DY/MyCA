# Procedure: E-Way Bill

Researched 2026-08-21. Source citations `[#]` refer to `../../01_raw_sources/gst/e_way_bill/SOURCES.md`'s numbered table. Overall verification status: **SUPPORTED** — **both direct primary-source fetch attempts failed this pass** (connection reset), a step further removed from primary than most prior GST procedures in this project; no formal conflict logged (the one apparent discrepancy found — distance-validity 100km vs. 200km — resolved cleanly into current-vs-historical); state-specific thresholds deliberately not researched exhaustively, per the task's own instruction, with the resulting incompleteness flagged rather than filled by guessing.

## Purpose of E-Way Bill

An E-Way Bill is a digital compliance document that must be generated **before** the movement of goods commences, capturing consignor/consignee/transporter details, origin/destination, and goods information — it exists to give tax authorities real-time visibility into the physical movement of goods and to deter tax evasion via unreported transport [1, 3].

## Legal Basis

- **Rule 138, CGST Rules, 2017** — information to be furnished prior to commencement of movement of goods and generation of e-way bill; this is the core operative rule [4, 9, 10, 11].
- **Rule 138A** — documents/devices to be carried by the person in charge of a conveyance (implied by the broader Rule 138 framework; not independently pulled as separate primary text in this pass).
- **Rule 138B** — verification of documents/conveyances in transit (referenced in connection with cancellation restrictions, see below).
- **Rule 138C** — inspection/verification report (not independently detailed in this pass).
- **Rule 138D** — facility for uploading information regarding detention of a vehicle (not independently detailed in this pass).
- **Rule 138E** — restriction on e-way bill generation for return-non-filers [36, 37, 38].
- **Rule 138(3)** — the 50km Part-B (vehicle-details) relaxation for consignor-to-transporter movement [25].
- **Rule 138(10)** — distance-based validity period computation [20, 21].
- **Rule 138(14)** — list of movements/goods exempted from the e-way bill requirement [28, 30, 31].
- **Section 129, CGST Act, 2017** — detention, seizure, and release of goods/conveyances in transit [42, 43, 44, 45].
- **Section 130, CGST Act, 2017** — confiscation of goods/conveyances, and levy of penalty [42, 43, 44].
- **[CURRENT] Notification No. 94/2020–Central Tax**, dated 22 December 2020, effective **1 January 2021** — amended the distance-validity computation from 1 day per 100km to 1 day per 200km (see Validity Period below) [22, 23, 24].

## Applicability

### CURRENT threshold — general rule [3, 9, 10, 11]

An e-way bill is required for the movement of goods where the **consignment value exceeds ₹50,000**, transported by road, rail, air, or water, whether the movement is inter-state or intra-state — **subject to state-specific variation for intra-state movement** (see State-Specific Rules below).

### Who is responsible

Every person who **causes movement of goods** — whether for supply, for reasons other than supply (e.g., return, job work), or from an unregistered person to a registered person — is required to generate the e-way bill before commencement of movement [4, 9, 10, 11].

### Movement categories covered

- **Supply-related movements:** ordinary sale/purchase transactions.
- **Non-supply movements** that still require an e-way bill once the value threshold is crossed: branch/stock transfers, goods sent for **job work**, goods received back from job work, goods sent for repair, goods sent for testing, goods sent for **exhibition**/demonstration, goods sent on approval, and goods returned by customers [28].
- **Inter-state vs. intra-state:** the ₹50,000 threshold applies uniformly for inter-state movement nationally; for intra-state movement, the threshold is **state-notified** and varies (see below) [16].

## Consignor / Consignee / Transporter Responsibilities

- **Where the registered person (consignor or consignee) transports goods** in their own conveyance, a hired conveyance, or via public conveyance, **that person** generates the e-way bill after furnishing Part B information [4].
- **Part A** (consignor/consignee/supply-type/item/transport-mode details) is typically completed by the **consignor (seller) or consignee (buyer)** [54].
- **Part B** (transporter details — vehicle number for road, or transport document number for rail/air/ship) is typically completed by the **transporter**, or by the consignor/consignee directly if they know the vehicle details in advance [54].
- **Where a transporter is engaged**, the supplier may hand off Part A information to the transporter, who then completes Part B and generates the e-way bill, **with the supplier's authorization** [54].
- **Where neither consignor nor consignee generates the e-way bill**, the **transporter** may generate it (completing Part A themselves) based on the invoice/bill of supply/delivery challan handed to them [54].
- **The e-way bill's validity for movement purposes begins only once Part B is completed** — Part A alone generates a unique e-way bill number but does not authorize movement [54].

## Relevant Value Thresholds — CURRENT

- **Inter-state movement:** **₹50,000** consignment value, uniform across India, no state variation [16].
- **Intra-state movement (default/most states):** **₹50,000** [12, 16].

## State-Specific Thresholds — Deliberately Not Exhaustively Researched (per this task's instruction)

The following state-specific variations were identified with reasonable multi-source consistency [12, 13, 14, 15, 16, 17, 18, 19]:

- **₹1,00,000 intra-state threshold** (higher than the ₹50,000 default): **Bihar, Delhi, Jharkhand, Madhya Pradesh, Maharashtra, Punjab, Rajasthan, Tamil Nadu**.
- **Rajasthan — further special rule:** intra-**city** movement (i.e., within the same city, a narrower geography than "intra-state") carries a **₹2,00,000** threshold, reported effective from **1 April 2022** [16].
- **Kerala — special-goods rule:** a **₹10 lakh** threshold applies specifically to **specified gold and precious-stone goods**, distinct from the general intra-state threshold [16].
- **Jammu & Kashmir — full exemption:** intra-state movement is **exempted entirely from the e-way bill requirement, regardless of consignment value** [16].
- **West Bengal — recent, single-sourced change:** one source reports West Bengal has newly **clarified/mandated** an intra-state e-way bill requirement for goods above ₹50,000, **effective 1 June 2026** [13]. **This is flagged `REQUIRES VERIFICATION`** — it is single-sourced in this research pass, and its precise implication (did West Bengal previously have no intra-state requirement at all, similar to J&K, and is this a genuinely new introduction? or is this merely a re-clarification of an existing rule?) was not independently confirmed.

### Explicit gap statement — per this task's instruction not to research every state exhaustively

**No other state or UT (beyond those named above) was independently verified in this pass.** For any state/UT not explicitly listed — e.g., Uttar Pradesh, Karnataka, Gujarat, Andhra Pradesh, Telangana, West Bengal (beyond the single-sourced note above), Odisha, Haryana, Uttarakhand, Himachal Pradesh, the North-Eastern states, Goa, Chhattisgarh, and all Union Territories other than J&K — **this research assumes the ₹50,000 default applies but has not independently confirmed this state-by-state.** Before any business-specific determination is made for a state not named above, **state-specific verification is required.** This mirrors the same category of gap already documented for Professional Tax, Labour Welfare Fund, Shops & Establishments, and the Contract Labour Act in `../../00_master/REGISTRATION_UNIVERSE.md` — a recurring, structural characteristic of India's federal compliance landscape, not a one-off oversight.

## Exemptions and Special Cases (Rule 138(14) and related)

- Movements below the applicable value threshold.
- **Jammu & Kashmir intra-state movement** — full exemption regardless of value (see above).
- **Transportation for exhibition, demonstration, and similar purposes** — exempted under certain conditions (conditions not exhaustively detailed in this pass) [28].
- A broader list of exempted goods/movement-types exists under **Rule 138(14) and its Annexure**, covering specified categories of goods (e.g., certain exempt/non-taxable goods) — **the complete, current, itemized list was not independently reproduced in this pass**; sources consistently describe the existence of this annexure-based exemption list without all of them reproducing its full current contents [28, 30, 31]. **Flagged as an open question** — a dedicated future pass should pull the current annexure text directly.

## Job Work

Goods sent for job work, and goods received back from job work, require an e-way bill once the value threshold is crossed — treated as a non-supply movement requiring the same Part A/B generation process as a sale [28, 29].

## Returns, Branch Transfers, Exhibition/Display Movements, Repair/Testing

All treated as non-supply movements requiring an e-way bill above the threshold, per the same Rule 138(14)-adjacent list [28].

## Transport for Reasons Other Than Supply

Covered by the same non-supply movement category above — the e-way bill requirement is triggered by the **movement of goods above the value threshold**, not strictly by whether the movement constitutes a "supply" for GST-liability purposes.

## Imports

**If the importer moves goods from the Inland Container Depot (ICD) to the factory or any other place of business, an e-way bill must be generated** for that domestic leg of the movement [49, 50, 51]. Movement **within the customs area** (e.g., ICD/CFS to port/airport, or port/airport to ICD/CFS, under customs supervision or bond) is **exempt** from the e-way bill requirement [49].

## Exports

When goods meant for export are transported from the exporter's premises to the port, airport, or land customs station, an e-way bill is required for that domestic leg [49, 52, 53]. Movement from a place of business/warehouse to an ICD or CFS is likewise treated as **domestic movement requiring an e-way bill**, since it occurs before the goods formally enter the customs/export process [49].

## SEZ-Related Movement

An e-way bill is required for goods dispatched **from an SEZ** for export, or to the **Domestic Tariff Area (DTA)** within India, once the consignment value exceeds ₹50,000 [49]. Cross-reference `../../00_master/ENTITY_TYPES.md` — SEZ units/developers are not one of this project's 12 documented entity types as a standalone category, but the applicability logic here is activity-based (goods movement), not entity-type-based.

## Documents Required

Per Part A of Form GST EWB-01 [54, 55, 56]:
- **Recipient GSTIN** (where applicable).
- **Place of delivery.**
- **Invoice, bill of supply, or delivery challan number and date** — one of these three documents is required, as applicable to the transaction type.
- **HSN code** for the goods being transported.
- **Value of goods.**
- **Transport document number** (Goods Receipt Number for road; equivalent for rail/air/ship).
- **Reason for transportation** (a selectable category — supply, export, job work, etc.).

Per Part B:
- **Vehicle number** (for road transport), or
- **Transport document number** (for rail/air/ship — e.g., RR number, Airway Bill number, Bill of Lading).
- **Transporter ID** — a **15-digit Transporter ID (TRANSIN)** where a transporter is engaged, or the vehicle registration number for self-transportation [54].

## Invoice/Bill/Challan Requirements

The underlying commercial document (tax invoice, bill of supply, or delivery challan, as applicable to the transaction) must exist and be **carried during transport alongside the e-way bill** [54, 55, 56].

## GSTIN Requirements

Consignor and consignee GSTIN, names, and addresses are required Part A fields where the parties are registered [54].

## HSN Information

The HSN code corresponding to the goods being transported is a mandatory Part A field [54].

## Transporter Information / Vehicle Information

**Transporter ID (15-digit TRANSIN)** where a transporter is engaged; **vehicle registration number** for self-transportation or once assigned to a specific vehicle [54]. Both are Part B fields.

## Part-A / Part-B Workflow (Current)

1. **Part A** is completed (by consignor, consignee, or transporter, per the responsibility rules above) — this generates a unique e-way bill number but **does not yet authorize movement** [54].
2. **Part B** (transporter/vehicle details) must be completed before the e-way bill becomes valid for actual movement [54].
3. **50km Part-B relaxation (Rule 138(3)):** where goods are transported **up to 50 km within the same state/UT**, **from the consignor's place of business to a transporter's place of business** (for further onward transportation), **vehicle number in Part B is not mandatory** at that stage [25]. **Important limitation:** this relaxation applies **only** to the consignor-to-transporter leg — if goods move **directly from supplier to buyer** (no intermediate transporter handoff), vehicle number **is** mandatory even within the same 50km/intra-state scope [25]. Part A itself is still required regardless — this is a Part-B-only relaxation, not a full exemption [25].

## E-Way Bill Generation

Via the official e-way bill portal (ewaybillgst.gov.in), using the registered person's GSTIN [1, 3]. Field-by-field generation-screen detail was not researched in this pass, consistent with the "no step-by-step filing instructions yet" scope boundary for this framework-building phase.

## E-Way Bill Updating / Vehicle Changes / Transporter Changes

- **Vehicle number update:** via 'Update Vehicle No.' on the portal, entering the e-way bill number and new vehicle details — **permitted even after the 24-hour cancellation window has passed, provided the e-way bill is still within its validity period** [33, 35].
- **Transporter change:** via 'Update EWB Transporter', entering the e-way bill number and the new transporter's ID — the originally-assigned transporter (or the generator) can reassign to a new transporter ID [33].
- **Important interaction with cancellation:** updating Part B (vehicle/transporter/transshipment changes) **does not reset or extend the original 24-hour cancellation window** — that window remains fixed from the original generation time regardless of subsequent updates [33].

## Cancellation

**Within 24 hours of generation only**, and **only if the goods have not yet been transported** [32, 33, 34]. Once the 24-hour window lapses, the portal **automatically locks** the cancellation function — no further cancellation is possible through standard channels [32]. **Cancellation is also barred once the e-way bill has been verified in transit** by an authorized officer under Rule 138B, regardless of the 24-hour window [4, 32].

## Extension (of Validity)

Where, due to **exceptional circumstances** (including trans-shipment) the goods cannot be transported within the e-way bill's validity period, the **transporter** may extend validity by updating Part B — **extension is permitted within 8 hours before, or 8 hours after, the time of expiry** [20, 21] (i.e., a 16-hour window straddling the expiry moment — sources describe this as extendable "within eight hours from the time of its expiry," which this extraction reads as the post-expiry side of that window; the pre-expiry extension-eligibility window was not independently confirmed as symmetric in this pass — **flagged `REQUIRES VERIFICATION`** for the precise before/after mechanics).

## Validity Period — Distance-Based Rules

### [CURRENT, effective 1 January 2021, per Notification No. 94/2020–Central Tax] [20, 21, 22, 23, 24]
- **Regular cargo:** up to **200 km** → **1 day** validity; for every additional 200 km (or part thereof) → **+1 day**.
- **Over-dimensional cargo:** up to **20 km** → 1 day; every additional 20 km (or part thereof) → +1 day.
- The "relevant date" for computing validity is the e-way bill's generation date/time; each day is counted as a full 24-hour period from that point.
- Example given by sources: a 550 km regular-cargo movement yields a **6-day** validity (550km ÷ 200km = 2.75, rounded up to 3 units of 200km, but sources' own worked example states 6 days — **this specific worked example was not independently re-derived/verified against the stated formula in this pass; flagged `REQUIRES VERIFICATION`** since it does not appear to arithmetically match "1 day per 200km or part thereof" as stated — 550km should yield 3 days under that formula (1 day for the first 200km, +1 for the next 200km, +1 for the remaining 150km), not 6. This discrepancy was not resolved in this pass and should not be relied upon.).

### [HISTORICAL, prior to 1 January 2021]
- **1 day per 100 km** (or part thereof) — superseded by the above [22, 23, 24].

## Multiple Vehicles / Consolidated E-Way Bills

- **Form GST EWB-02** — a **consolidated e-way bill**, used when **multiple individual consignments** (each already backed by its own valid e-way bill) travel together **in a single vehicle/conveyance** [46, 47].
- EWB-02 is generated by the **transporter**, linking the already-existing individual e-way bills — it is a **consolidation/trip-sheet document, not a substitute** for the underlying individual e-way bills, and **has no independent validity period of its own** — each individual consignment must still reach its destination within its own e-way bill's validity [46].
- **"Regenerate CEWB"** allows updating the vehicle number on the consolidated e-way bill (e.g., for transshipment/vehicle changes) without needing to individually modify each underlying e-way bill [48].

## E-Way Bill Blocking / Unblocking

- **Rule 138E** — a registered person's **GSTIN is blocked from generating e-way bills** (as either consignor or consignee) if they have **failed to file GSTR-3B (or, for composition taxpayers, CMP-08) for two or more consecutive tax periods** [36, 37, 38]. This is the same underlying non-filing consequence already documented in `../../02_extracted_knowledge/gst/gstr_3b.md` (Rule 59(6) blocks GSTR-1; Rule 138E separately blocks e-way bill generation) — **two distinct blocking mechanisms triggered by the same underlying non-filing pattern, not one mechanism with two names.**
- **Practical effect:** a blocked GSTIN cannot generate e-way bills even to **receive** goods as consignee, not just to dispatch them as consignor [36].
- **Unblocking is automatic**, occurring by the next day once the defaulting return(s) are filed and the default reduces to fewer than two consecutive periods [36, 37].

## Common Portal Errors

Not independently researched to a sourced, specific catalogue in this pass — flagged as an open question, consistent with `../PROCEDURE_SCHEMA.md`'s "common mistakes populated last" principle.

## Enforcement / Checking

Authorized officers may **verify e-way bills and the underlying documents/conveyance in transit** (Rule 138B) [4]. Once verified in transit, the e-way bill **cannot subsequently be cancelled** (see Cancellation above).

## Detention / Seizure Consequences

- **Section 129, CGST Act:** authorizes **detention and seizure** of goods, conveyance, and related documents where goods are transported without a valid e-way bill, or where discrepancies are found [42, 43, 44, 45].
- **Notice requirement:** the officer must issue a notice **within 24 hours** of detention/seizure, stating reasons and the process for release [42].
- **Penalty for release (Sec. 129):**
  - If the **owner comes forward**: penalty = **200% of the tax payable** on the goods.
  - If the **owner does not come forward**: penalty = the **higher of** 50% of the value of the goods, or 200% of the tax payable [42].
- **Section 130, CGST Act — confiscation:** applies where there is **definite intent to evade tax** (not mere suspicion/procedural lapse) — a materially different, higher-intent-threshold provision than Section 129 [44]. Additional penalty under Sec. 130: **₹10,000 or the tax sought to be evaded, whichever is higher** [42].
- **Sections 129 and 130 operate independently** — they are not sequential stages of the same proceeding, and confiscation under Sec. 130 requires its own intent-based finding, not an automatic escalation from Sec. 129 detention [44].

## Records to Retain

The e-way bill number/reference, the underlying invoice/bill of supply/delivery challan, and transporter documentation — general document-retention-period rules were not independently researched for e-way bills specifically in this pass (an open item across multiple procedures in this project).

## Relationship with Invoices

Every e-way bill (above threshold) is generated **against** an underlying invoice, bill of supply, or delivery challan — the e-way bill does not replace or substitute for that document; both must be carried during transport [54, 55, 56].

## Relationship with E-Invoicing

- Where **e-invoicing applies** (cross-reference this project's not-yet-researched e-invoicing procedure — flagged as a gap, not assumed), the **Invoice Registration Portal (IRP)** can be used to generate the **e-way bill together with the IRN**, not as two fully separate processes [39, 40, 41].
- If Part B information (distance, transport mode, vehicle/transport-document details) is submitted **alongside** the e-invoice details, the e-way bill system returns the **e-way bill number, generation date, and validity date** back through the IRP, bundled with the IRN and signed QR code delivered to the taxpayer [41].
- **This integration is optional/available, not universally mandatory** — a business not subject to e-invoicing (cross-reference e-invoicing's own, separately turnover-gated applicability, not researched in this pass) still generates e-way bills through the standalone e-way bill portal in the ordinary way. **Do not assume e-invoicing and e-way bill obligations are the same thing, or that one implies the other** — they are governed by different rules with different (though sometimes overlapping) triggers.

## Relevant Exceptions

Sub-threshold movements; J&K intra-state movement; Rule 138(14) exempted goods/movement categories (list not exhaustively reproduced — flagged); the 50km Part-B (not full) relaxation for consignor-to-transporter legs; customs-area-internal import/export movement.

## Common Mistakes

Not independently researched to a sourced catalogue in this pass. Left as "Not yet researched," per `../PROCEDURE_SCHEMA.md`'s note.

## Professional Escalation Requirements

Per `../../CLAUDE.md` §13 and the facts above:
- Any detention/seizure notice under Section 129, or any suggestion of confiscation proceedings under Section 130 (given the intent-based threshold and materially different, higher-stakes consequences).
- Determining whether a specific state's intra-state threshold applies to a specific movement, for any state not explicitly confirmed in this research (see the State-Specific gap statement above).
- Structuring multi-consignment/multi-vehicle logistics involving consolidated e-way bills (EWB-02) and their regeneration mechanics.
- Any e-way bill blocking event (Rule 138E) — since this can halt inbound goods receipt, not just outbound dispatch.
- Any transaction where the e-invoicing/e-way-bill integration interaction is unclear.

## Open Questions

1. **Complete, current Rule 138(14)/Annexure exempted-goods list** — existence confirmed, full current itemized contents not reproduced in this pass.
2. **Precise before/after mechanics of the 8-hour extension window** — described as "within eight hours from expiry," not independently confirmed whether this is symmetric (8 hours before AND after) or one-sided.
3. **The 550km/6-day worked example** — does not appear to arithmetically match the stated "1 day per 200km or part thereof" formula (which would yield 3 days); this discrepancy was not resolved and should not be relied upon without independent recalculation.
4. **West Bengal's June-2026 intra-state e-way bill change** — single-sourced, exact prior-state (full exemption vs. an existing-but-different rule) not confirmed.
5. **State-by-state threshold confirmation beyond the 6 states/UTs explicitly researched** (Bihar, Delhi, Jharkhand, MP, Maharashtra, Punjab, Rajasthan, Tamil Nadu, Kerala, J&K, West Bengal) — the remaining ~22 states/UTs' intra-state thresholds were assumed at the ₹50,000 default but not independently confirmed, per this task's explicit instruction not to research every state exhaustively.
6. **Rule 138A/138C/138D detail** (documents to be carried, inspection reports, detention-upload facility) — only referenced structurally, not independently detailed.
7. **Common portal errors and common mistakes** — not researched in this pass.
8. **General e-way bill record-retention period** — not researched.

## Sources

See `../../01_raw_sources/gst/e_way_bill/SOURCES.md` for the full numbered list (56 sources: 6 official/T1-T3 — all cited via secondary description or, for 2 of them, via a failed direct-fetch attempt — and 50 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT VERIFIED.** Both direct primary-source fetch attempts failed this pass (a more significant limitation than most prior GST procedures researched in this project, which each achieved at least one successful primary fetch). No formal conflict logged — the one apparent discrepancy found (100km vs. 200km validity) resolved cleanly into a current-vs-historical distinction via a specifically-dated notification. State-specific thresholds were deliberately researched only partially, per the task's own instruction, with the resulting gap explicitly stated rather than filled by assumption. One arithmetic inconsistency (the 550km/6-day example) flagged rather than silently repeated.
