# GSTR-2B (Auto-Drafted ITC Statement)

Built from `../../02_extracted_knowledge/gst/gstr_2b.md`. This file **deliberately departs from `../PROCEDURE_RESEARCH_TEMPLATE.md`'s filing-return structure** where that structure doesn't fit — GSTR-2B is not filed by the taxpayer, so sections like "WHO must file," "verification," and "amendments" either don't apply or mean something different here. Per the task's explicit instruction, this procedure is modeled as an **operational reconciliation workflow**:

```
GST PORTAL DATA
   ↓
GSTR-2B GENERATION
   ↓
DOWNLOAD / ACCESS
   ↓
PURCHASE-REGISTER RECONCILIATION
   ↓
ELIGIBILITY CHECK
   ↓
ITC DECISION
   ↓
GSTR-3B PREPARATION
```

## ⚠️ Read this before anything else in this file

**GSTR-2B is not a return the taxpayer files.** It is a system-generated, read-only statement. Nobody "files GSTR-2B." The taxpayer's entire role is downstream: view it, reconcile it, decide what ITC to claim, and carry that decision into GSTR-3B (`../gstr_3b.md`). Any future MyCA workflow-engine representation of GSTR-2B must not present a "submit" or "file" action to the user for this component — the only user-facing actions are download, reconcile, and decide.

## Procedure Metadata

- **Procedure ID:** PROC-GST-021 (new)
- **Procedure name:** GSTR-2B — Auto-Drafted ITC Statement
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, generated automatically by GSTN; accessed via the main GST Portal (gst.gov.in).

## WHAT

An auto-drafted Input Tax Credit statement, generated once per tax period for every normal registered taxpayer, compiled from suppliers' own filings (GSTR-1/IFF, GSTR-5 for NRTPs, GSTR-6 for ISDs — `../gstr_5.md`, `../gstr_6.md`), showing invoice-by-invoice which ITC is available and which is not.

## WHO (Receives It — There Is No "Who Files It")

Every normal registered taxpayer, automatically — no application, opt-in, or request needed. Composition taxpayers and other specialized categories with their own return mechanisms are outside GSTR-2B's normal-taxpayer scope.

## WHEN — Generation Timing

- **Monthly filers:** generated on the **14th** of the succeeding month.
- **QRMP taxpayers:** **no GSTR-2B for the first two months of a quarter** — a single **quarterly-view** statement generated on the 14th of the month after quarter-end.
- **Cut-off window:** supplier filings from the 14th of the prior month (00:00) through the 13th of the current month (23:59).

## WHY — Purpose

To give the recipient taxpayer a **stable, authoritative basis** for their period's ITC claim — stable specifically because, unlike GSTR-2A (which updates continuously in real time as suppliers file), GSTR-2B does not shift under the taxpayer mid-reconciliation. **ITC claims should be based on GSTR-2B, not GSTR-2A.**

## Applicability — Business-Level, Automatic

Applies automatically to every normal registered taxpayer — there is no separate applicability determination to make (contrast every other procedure in this project, which requires an applicability check). The only relevant "applicability" question is whether the taxpayer is a **normal** taxpayer (GSTR-2B applies) versus a **composition/other specialized-category** taxpayer (a different or no equivalent mechanism applies).

## The Invoice Management System (IMS) — Central to How GSTR-2B Actually Works Today

**This is not an optional add-on — it is how GSTR-2B is currently generated, and must be understood as such.**

- **[HISTORICAL, before October 2024]** GSTR-2B was a pure auto-draft — whatever suppliers reported flowed directly in, with no recipient gating step.
- **1 October 2024:** IMS live in read-only mode. **14 October 2024:** recipient actions open. **14 November 2024:** first IMS-based GSTR-2B (for October 2024).
- **[CURRENT, from October 2025]** **Section 38, CGST Act, substituted** via **Notification No. 16/2025-Central Tax (17 September 2025)** — ITC is now **legally** tied to accepted IMS records, not merely procedurally.

**For each supplier-reported record**, the recipient can, before GSTR-2B generates: **Accept** (flows into GSTR-2B as ITC-available), **Reject** (excluded), or keep **Pending** (temporarily excluded). **No action by the GSTR-3B deadline = deemed acceptance.**

**October 2025 refinements:** credit notes/downward amendments can be kept Pending for one period (monthly) or one quarter (QRMP) before deemed acceptance; accepting a credit note allows ITC reversal only to the extent actually availed; a new "Import of Goods" IMS section makes Bill-of-Entry data individually actionable.

**Regeneration:** GSTR-2B auto-generates on the 14th regardless of IMS actions taken, but the taxpayer can keep acting in IMS up to GSTR-3B filing and **regenerate** GSTR-2B to reflect those later actions. GSTR-2B's "static" property means *does not change without the taxpayer's own action* — not *cannot change at all*.

## Required Data

- The taxpayer's own **purchase register** (from accounting/ERP software).
- GSTR-2B itself, downloaded from the GST Portal.

## Required Documents

None generated or submitted by the taxpayer — GSTR-2B is consumed, not produced. The relevant "documents" are the taxpayer's own purchase invoices (already held for other purposes) used as the reconciliation counterpart.

## Preparation — What "Preparing" Means Here

There is no return to prepare. "Preparation" in this context means: (1) keeping IMS actions (Accept/Reject/Pending) current on the portal before the 14th, and (2) maintaining an accurate, up-to-date purchase register to reconcile against once GSTR-2B is available.

## Step-by-Step Workflow

### Step 1 — GST Portal Data
Suppliers file GSTR-1/IFF (regular suppliers), GSTR-5 (NRTPs), or GSTR-6 (ISDs, distributing credit to recipient branches) during the cut-off window.

### Step 2 — GSTR-2B Generation
The portal auto-generates GSTR-2B on the 14th (or the QRMP quarterly-view equivalent), incorporating only IMS-accepted or deemed-accepted records (current, IMS-era mechanism).

### Step 3 — Download / Access
Taxpayer downloads GSTR-2B as JSON or Excel from the GST Portal's Returns Dashboard.

### Step 4 — Purchase-Register Reconciliation
Compare GSTR-2B against the taxpayer's own purchase register, categorizing each entry as **matched**, **mismatched**, or **unmatched/missing**.

### Step 5 — Eligibility Check
For matched entries, determine ITC eligibility — screen for Section 17(5) blocked credits (certain motor vehicles, food/beverages, works contracts on immovable property except plant/machinery) and other restriction categories.

### Step 6 — ITC Decision
Decide, per entry: claim as eligible ITC, treat as ineligible (report per the current Table 4(B) mechanism, per `../gstr_3b.md`), or hold pending further supplier follow-up for unresolved discrepancies.

### Step 7 — GSTR-3B Preparation
Carry the resulting ITC figures into GSTR-3B (`../gstr_3b.md`) for that period's filing.

**Note:** Steps 4–6 can loop back to further IMS action (Accept/Reject/Pending on the portal) and GSTR-2B regeneration before Step 7 is finalized, since the taxpayer can continue acting in IMS up to the GSTR-3B filing deadline.

## Portal

GST Portal (gst.gov.in), Returns Dashboard — download as JSON or Excel. Numerous third-party tools (browser-based and downloadable) accept these formats and match against exported purchase-register data from Tally/Zoho/Busy/etc.

## Verification

**Not applicable** — nothing is submitted or signed by the taxpayer in relation to GSTR-2B itself. (IMS actions themselves, and the eventual GSTR-3B filing, carry their own verification steps documented in their respective procedures.)

## Records

The taxpayer's own reconciliation worksheets (matched/mismatched/unmatched) and downloaded GSTR-2B statements should be retained — not a "filing," since nothing was filed. Specific retention-period requirements not independently confirmed in this pass.

## Error Handling — Timing Differences and Missing Invoices

**Most "missing" invoices are a timing issue, not a permanent loss.** Common causes:
- Supplier filed GSTR-1 **after** the 13th cut-off → the invoice appears in **next** month's GSTR-2B instead.
- Supplier didn't file at all, or filed with a wrong GSTIN/invoice-number/tax-period.
- Typographical mismatches (invoice-number format, extra characters, prefix differences).
- IMS/GSTN sync delay — visible in IMS but not yet in a generated GSTR-2B (regeneration resolves this).
- Recipient-side ERP/ASP integration errors (incomplete or mis-mapped data fetched from the portal).

**The recipient CANNOT correct GSTR-2B directly.** If a supplier hasn't uploaded, or uploaded incorrectly, the only real remedy is getting the **supplier** to fix/upload correctly through their own return mechanism. The recipient's own actions are limited to: **documentation** (a complete evidence file per missing/mismatched invoice — useful for both GST notice defense and commercial recovery from the supplier) and **follow-up** with the supplier. This is a cross-party coordination problem, not something the recipient (or MyCA, acting for the recipient) can unilaterally resolve.

## Consequences

Claiming ITC inconsistent with GSTR-2B (e.g., claiming more than GSTR-2B shows as available, or ignoring IMS-rejected/pending status) creates GSTR-3B/GSTR-2B mismatch exposure — cross-reference `../gstr_3b.md`'s own consequences for ITC-claim discrepancies, not duplicated here.

## Common Reconciliation Errors

- Using GSTR-2A instead of GSTR-2B as the ITC-claim basis.
- Claiming ITC on an invoice without checking its IMS Accept/Reject/Pending status.
- Treating a timing-deferred "missing" invoice as permanently lost, triggering unnecessary supplier disputes.
- Overlooking Section 17(5) blocked-credit flags.
- Filing GSTR-3B against a stale GSTR-2B draft without regenerating after late IMS actions.

## Special Cases

QRMP quarterly-view-only generation; credit notes held Pending under the October 2025 rules; import-of-goods (Bill of Entry) ITC via IMS; ISD-distributed credit appearing in a recipient branch's GSTR-2B (the downstream side of `../gstr_6.md`).

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Persistent, unresolved missing-invoice situations where supplier follow-up hasn't worked within a reasonable time.
- Complex Section 17(5) blocked-credit determinations.
- IMS Accept/Reject/Pending disputes with commercial-relationship implications.
- Disputes over whether credit was validly available for a period, given the October 2025 Section 38 legal-gating effect.

## Data Source Mapping and What Can Be Automated

This is GSTR-2B's most operationally important section, since the task specifically asks which portions can eventually be automated through MyCA and which require human verification.

| Step | Classification | Notes |
|---|---|---|
| Downloading GSTR-2B (JSON/Excel) | AUTOMATABLE, if a verified portal-API integration existed | No verified MyCA-side GST-portal integration exists in this project to date; this would need to be built or partnered for. |
| Matching GSTR-2B entries against a purchase register | AUTOMATABLE, given both datasets in a structured format | This is the step third-party reconciliation tools already automate — a well-understood, mechanically tractable matching problem once both sides are available in JSON/Excel/CSV. |
| Flagging mismatches/unmatched entries | AUTOMATABLE | A direct output of the matching step above. |
| Section 17(5) blocked-credit screening | AUTOMATABLE for clear-cut categories (e.g., a line-item tagged as a motor vehicle purchase); REQUIRES PROFESSIONAL INPUT for ambiguous cases (e.g., disputed "plant and machinery" classification for a works contract) | A mixed category — the easy cases are rule-based; the hard cases are genuinely judgment calls. |
| IMS Accept/Reject/Pending actions | REQUIRES PROFESSIONAL INPUT or MANUAL, for anything beyond obviously-correct matches | Rejecting or holding an invoice pending is a decision with commercial and compliance consequences (affects the supplier relationship and the recipient's own ITC timing) — not something to automate blindly, even where MyCA could technically execute the action via API. |
| Resolving a missing/mismatched invoice with a supplier | MANUAL (fundamentally a human, cross-party coordination task) | **This cannot be automated by MyCA acting only on the recipient's data** — it requires the supplier's own action on their own return. MyCA's role here is limited to detection and documentation-generation (e.g., producing the evidence file), not resolution. |
| Final ITC claim decision, and its transfer into GSTR-3B | REQUIRES PROFESSIONAL INPUT for material/high-value or disputed items; AUTOMATABLE for clean, fully-matched, unambiguous entries | Mirrors the general pattern already established across this project: routine, unambiguous cases are automatable; anything with genuine judgment or dispute involved needs a human. |

**Overall conclusion on automation:** GSTR-2B's **mechanical** reconciliation (download, match, flag) is highly automatable and is already a mature third-party-tooling space outside this project. What remains **structurally non-automatable** is (a) any step requiring a **decision with consequences** (rejecting an invoice, classifying an ambiguous blocked-credit item) and (b) **cross-party resolution** (getting a supplier to fix their own filing) — these require either professional judgment or a human relationship/communication step that no amount of MyCA-side automation can substitute for, since the authoritative data originates outside the recipient's own system.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### GST registration + supplier/ISD transaction ecosystem

Since GSTR-2B applies automatically to every normal registered taxpayer, its "applicability" is really just `BP-009` (GST registered?) combined with `BP-202` (registration category = Regular, not Composition/other specialized category). Both already exist. **This is the strongest, cleanest existing applicability hook found for any GST procedure in this project's research to date** — precisely because GSTR-2B has no independent applicability logic of its own; it inherits entirely from registration-category status already captured elsewhere.

### Applicability level

**Registration-level, automatic** — a new category distinct from every applicability level identified so far in this project (business-level, registration-level-conditional, transaction-level, event-level). GSTR-2B doesn't need a *rule* to determine applicability the way other procedures do; it needs only a **category check**, already fully answerable from existing data.

### Genuine gaps discovered (documented, not silently fixed)

1. **No dedicated GSTR-2B "rule" is needed or missing in the usual sense** — unlike every other procedure in this project's research, this is not really a gap, since applicability is already fully derivable from `BP-009`/`BP-202`. Noted explicitly as a **non-gap**, to avoid falsely padding this section with a finding that doesn't actually represent missing capability.
2. **The genuine gap is downstream, not in applicability**: MyCA has no verified GST-portal integration to actually *retrieve* GSTR-2B data (see Data Source Mapping above) — this is an integration-capability gap, not an applicability-determination gap, and belongs to a different category of future work than the applicability-layer gaps documented for other procedures in this project.
3. **No BP question or applicability structure currently anticipates a supplier-side data quality problem** (late/incorrect supplier filings) as a factor MyCA would need to help a user navigate — this is less a "missing question" gap and more a reminder that GSTR-2B's core operational challenge (supplier data quality) sits entirely outside what a business-profile questionnaire, by its nature, could ever capture.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/gstr_2b/SOURCES.md` (43 sources: 4 official/T1–T2, 39 secondary T3–T5) and `../../02_extracted_knowledge/gst/gstr_2b.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` this pass. The GSTR-2A/GSTR-2B static-vs-dynamic distinction and the full IMS timeline (October 2024 go-live through October 2025 Section 38 substitution) were well-corroborated across multiple independent sources. Several claims flagged `REQUIRES VERIFICATION` (the specific CGST Rule defining GSTR-2B itself, Notification 16/2025-CT's exact text, GSTR-2B-specific record-retention period). See `../../02_extracted_knowledge/gst/gstr_2b.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-28 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies; the most specific and consequential dated anchor is Notification No. 16/2025-Central Tax (17 September 2025, Section 38 substitution, effective October 2025) — the single most recent significant change documented in this file.
