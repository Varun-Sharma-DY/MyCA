# GST SEZ Supply Compliance

Built from `../../02_extracted_knowledge/gst/sez_supply.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Read this before anything else in this file

**Not every supply to an SEZ-located entity is automatically zero-rated.** Zero-rating applies only to supplies **for that specific SEZ unit's authorized operations** — a unit-specific scope defined by its own Letter of Approval, not a fixed national list. Also: "SEZ supply" means two **opposite** GST treatments depending on direction — supplies **to** SEZ are zero-rated; supplies **by** SEZ to DTA are treated as **imports**, taxed at the DTA recipient's end.

## Procedure Metadata

- **Procedure ID:** PROC-GST-047 (new)
- **Procedure name:** GST SEZ Supply Compliance
- **Compliance category:** GST
- **Authority:** CBIC / GST Portal; SEZ Development Commissioner / specified officer (SEZ Rules, 2006 — a separate regulatory framework).

## WHAT / WHY

The GST treatment of transactions crossing the SEZ/DTA boundary in either direction — zero-rated for genuine authorized-operations supplies into an SEZ, import-equivalent for supplies out of an SEZ into the DTA. Exists to preserve SEZs' export-processing character while preventing the SEZ boundary from becoming an unintended tax-avoidance mechanism for ordinary domestic trade.

## WHEN (Trigger)

Any supply crossing the SEZ/DTA boundary — evaluated per transaction, per direction.

## WHAT INFORMATION IS REQUIRED

- Direction of supply: to SEZ or by SEZ.
- Whether the specific supply falls within the receiving SEZ unit's authorized operations (unit-specific, not a general list).
- Route chosen (LUT/bond vs. IGST-payment) for supplies to SEZ.
- Specified-officer endorsement status.

## WHAT DOCUMENTS ARE REQUIRED

Bill of supply/GST invoice, shipping bill/bill of export, packing list, and **specified-officer endorsement** (supplies to SEZ); Bill of Entry (supplies by SEZ to DTA); LUT or GST RFD-11 indemnity bond + bank guarantee (bond route).

## HOW — Step-by-Step

### Supply TO SEZ
1. Confirm the supply is genuinely for the receiving unit's **authorized operations** — do not assume automatic eligibility from SEZ location alone.
2. Choose LUT/bond (no IGST) or IGST-payment-then-refund route (mirrors `../GST-Export-Zero-Rated-Supply.md`).
3. Deliver goods/services; obtain **specified-officer endorsement** confirming admission/receipt for authorized operations — a self-declaration from the SEZ unit alone is insufficient.
4. File refund application (`../GST-Refunds.md`) only after this endorsement is obtained.

### Supply BY SEZ (to DTA)
5. Treated as an **import** — Bill of Entry filed; **DTA recipient** pays IGST + applicable customs duty at clearance.
6. No zero-rating applies from the SEZ-supplier side of this transaction.

## WHERE

GST Portal (refund application); SEZ Development Commissioner's office (specified-officer endorsement — outside GST-portal infrastructure); customs/ICEGATE (Bill of Entry, SEZ-to-DTA).

## WHAT HAPPENS AFTER

Endorsed, properly-routed supplies to SEZ complete the zero-rating/refund cycle like any export. SEZ-to-DTA supplies complete an import-clearance cycle at the DTA recipient's cost.

## WHAT IF SOMETHING GOES WRONG

- **Supply assumed zero-rated without confirming authorized-operations scope**: refund/zero-rating denial risk — the single most common SEZ-compliance error.
- **Specified-officer endorsement not obtained**: refund application cannot proceed — a self-declaration is not an acceptable substitute.
- **SEZ-to-DTA supply not routed through proper Bill of Entry/import procedure**: customs and IGST exposure at clearance, borne by the DTA recipient.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Determining whether a specific supply falls within a given SEZ unit's authorized operations.
- Managing the specified-officer endorsement process.
- SEZ-to-DTA Bill-of-Entry/customs mechanics.
- Co-developer-specific SEZ arrangements (a research gap flagged for future work).

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Direction classification (to SEZ vs. by SEZ) | AUTOMATABLE, given accurate counterparty data | Deterministic once SEZ status and transaction direction are known. |
| Authorized-operations eligibility check | PROFESSIONAL JUDGMENT REQUIRED | Requires reference to the specific unit's Letter of Approval — not resolvable from GST law/MyCA data alone. |
| Route selection (LUT vs. IGST-payment) | PROFESSIONAL JUDGMENT REQUIRED | Cash-flow strategy decision, shared with `../GST-Export-Zero-Rated-Supply.md`. |
| Specified-officer endorsement tracking | AUTOMATABLE for status tracking; not automatable for obtaining the endorsement itself | MyCA can track whether this prerequisite is satisfied before a refund application is attempted. |
| SEZ-to-DTA import/customs computation | PROFESSIONAL JUDGMENT REQUIRED | Substantially outside GST-specific scope, involving customs duty computation. |

## MyCA Applicability Connection

### Applicability level

**Transaction-level, with a mandatory cross-framework dependency** (SEZ Rules, 2006, administered outside GST entirely) — the second procedure in this task (after Export/Zero-Rated Supply's RBI dependency) to expose a genuine external-regulator dependency, confirming this as a recurring pattern for cross-border/special-zone transaction types specifically.

### Genuine gaps discovered

1. **No BP question captures whether a business supplies to or receives from an SEZ** — a fundamental, currently-missing business-model classification.
2. **No structure exists for tracking a specific SEZ unit's authorized-operations scope** — an inherently unit-specific, externally-defined fact (via that unit's Letter of Approval) that cannot be generalized into a standard applicability rule, unlike almost every other condition researched in this project.
3. **Confirms, a second time, the external-regulator-dependency pattern** first identified under Export/Zero-Rated Supply (there: RBI/FEMA; here: SEZ Development Commissioner/specified officer) — worth treating as a distinct, recurring architectural category (cross-framework procedural dependencies) rather than two isolated incidents.
4. **The specified-officer endorsement is a genuine workflow gate MyCA could track as a prerequisite-completion checklist item** (has endorsement been obtained? Y/N) even without being able to obtain it — a narrow but valuable automation surface within an otherwise professional-judgment-heavy procedure.

## Sources

`../../01_raw_sources/gst/sez_supply/SOURCES.md` (27 sources: 8 official/T1–T2, 19 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. The 2024 Rule 89 amendment specifics are explicitly unresolved. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific anchors are Notification 21/2024-CT (effective 1 Nov 2024) and the not-fully-resolved Notifications 12/2024-CT and 20/2024-CT.
