# GSTR-2B (Auto-Drafted ITC Statement) — Extracted Knowledge

Research conducted 2026-08-28, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/gstr_2b/SOURCES.md`. Structure follows `../../CLAUDE.md` §10's template, adapted per this task's explicit instruction below.

## ⚠️ GSTR-2B IS NOT A RETURN THE TAXPAYER FILES

This is the single most important framing fact in this document, stated up front per the task's explicit instruction. GSTR-2B is a **system-generated, read-only statement** produced automatically by the GST portal. The taxpayer does not prepare it, does not submit it, and cannot edit it directly. The taxpayer's role is entirely on the **consumption** side: downloading/viewing it, reconciling it against their own purchase records, and using it to inform what they claim in GSTR-3B. Every section below is written with this framing — there is no "WHO must file GSTR-2B" question, because nobody files it.

## What GSTR-2B Is

**GSTR-2B** is an **auto-drafted Input Tax Credit (ITC) statement**, generated once per tax period for every normal registered taxpayer, compiled from the outward-supply and other data that **suppliers** report in **their own** filings — GSTR-1/IFF (regular suppliers), GSTR-5 (Non-Resident Taxable Persons, `../gstr_5.md`), and GSTR-6 (Input Service Distributors, `../gstr_6.md`). It shows, invoice-by-invoice, which ITC is **available** and which is **not available** to the recipient taxpayer. `[6][1]`

## Legal Basis

Not independently pinned to a specific CGST Rule number in this pass — GSTR-2B's mechanics are described consistently across sources as a GSTN-portal-implemented statement rather than a form defined the way GSTR-1/GSTR-3B/etc. are (Rule 60-series references were not independently confirmed for GSTR-2B specifically). Flagged `REQUIRES VERIFICATION` rather than asserted with a specific rule citation.

## WHO Receives It

Every **normal registered taxpayer** (i.e., not composition, not the specialized categories with their own return mechanisms) — generated automatically, with no application or request needed. `[6]`

## Generation Mechanism and Frequency

- **Generated once per month**, on the **14th day** of the succeeding month, for monthly filers. `[1][6]`
- **For QRMP-scheme taxpayers** (`../gstr_1.md`'s QRMP mechanics apply the same threshold/opt-in logic here): **no GSTR-2B is generated for the first two months of a quarter** — only a single, **quarterly-view** GSTR-2B is generated on the 14th of the month following quarter-end. `[33]`
- **Cut-off window**: data is drawn from supplier filings submitted between **14th of the prior month (00:00) and 13th of the current month (23:59)** — e.g., GSTR-2B for March 2026 draws from supplier filings between 14 March 2026 00:00 and 13 April 2026 23:59. `[6]`

## Data Sources Feeding GSTR-2B

- **GSTR-1 / IFF** — regular suppliers' outward-supply filings (the largest data source in practice).
- **GSTR-5** — Non-Resident Taxable Persons' outward supplies (`../gstr_5.md`).
- **GSTR-6** — Input Service Distributors' ITC-distribution invoices (`../gstr_6.md`) — this is the **downstream side** of the ISD mechanism already documented from the distributing entity's own perspective in `../gstr_6.md`; GSTR-2B is where a recipient branch actually **sees** ITC an ISD distributed to it.
- **Import/Bill-of-Entry data** (from October 2025 onwards, via a new IMS section — see below).

## GSTR-2B vs. GSTR-2A — Static vs. Dynamic (the Single Most Important Distinguishing Fact)

| | GSTR-2A | GSTR-2B |
|---|---|---|
| Nature | **Dynamic** — continuously updates in real time as suppliers upload/file | **Static** — generated once per period, then does not change on its own |
| Cut-off | None — no fixed cut-off date | Fixed 14th-to-13th window (see above) |
| Purpose | General, ongoing visibility into supplier-reported data | **The authoritative basis for that period's ITC claim** |

`[13][14][15][16][17][18][19]` — **ITC claims should be based on GSTR-2B, not GSTR-2A**, precisely because GSTR-2B's stability (once generated, it doesn't silently shift under a taxpayer mid-reconciliation) is what makes it usable as a claim basis — GSTR-2A's continuous real-time updates make it unsuitable for that purpose despite covering overlapping data.

## The Invoice Management System (IMS) — A Major Recent Change to How GSTR-2B Actually Works

**This is the most consequential recent development affecting GSTR-2B and must be understood as current law, not an optional add-on.**

### Timeline [CURRENT vs. HISTORICAL]
- **[HISTORICAL, before October 2024]** GSTR-2B was a pure auto-draft: whatever suppliers reported in GSTR-1/IFF/GSTR-5/GSTR-6 flowed directly into GSTR-2B with no recipient-side gating step.
- **1 October 2024** — IMS went live in **read-only mode**. `[24]`
- **14 October 2024** — recipient **actions** (Accept / Reject / Pending) opened. `[24]`
- **14 November 2024** — the **first IMS-based draft GSTR-2B** was generated, for the October 2024 return period. `[24]`
- **[CURRENT, from October 2025]** — **Section 38, CGST Act, was substituted** via **Notification No. 16/2025-Central Tax, dated 17 September 2025** — ITC is now **legally** (not just procedurally) tied to accepted IMS records. `[3][4]` This upgrades IMS from a portal convenience feature to a statutory gate on ITC itself.

### How IMS Changes What Flows Into GSTR-2B
For each invoice/debit note/credit note a supplier reports (via GSTR-1/GSTR-1A/IFF), the **recipient** can, before GSTR-2B is generated:
- **Accept** — the record flows into GSTR-2B as ITC-available.
- **Reject** — the record is excluded from GSTR-2B (e.g., the recipient disputes the invoice).
- **Keep Pending** — the record is temporarily excluded, to be resolved later.
- **Take no action** — **deemed acceptance** occurs by the GSTR-3B filing deadline. `[24]`

Recipients can attach **optional remarks** when rejecting or keeping a record pending; these remarks are visible in both GSTR-2B and the **supplier's own dashboard**, creating a two-way communication channel between buyer and seller directly through the GST system. `[24]`

### October 2025 Refinements [CURRENT]
- **Credit notes and downward amendments** can now be kept "Pending" for **one tax period** (monthly filers) or **one quarter** (QRMP filers), after which they are treated as deemed accepted (previously, some categories could not be held pending at all). `[24]`
- Upon **accepting** a credit note, the recipient can choose to reverse ITC **only to the extent it was actually availed** (a more precise, less punitive reversal mechanic than a blanket full reversal). `[24]`
- A new **"Import of Goods"** IMS section was introduced — Bill of Entry (BoE) data, including imports from SEZ, is now made available for individual per-BoE action within IMS. `[24]`

### GSTR-2B Regeneration
GSTR-2B still **auto-generates on the 14th regardless of IMS actions taken** — but a taxpayer can continue taking IMS actions **after** the 14th, up until GSTR-3B is actually filed, and **regenerate** GSTR-2B to reflect those later actions. `[24]` **This qualifies the "static" framing above in an important, practical way**: GSTR-2B does not silently change the way GSTR-2A does, but it is not perfectly immutable either — it can be deliberately regenerated by the taxpayer's own IMS actions before GSTR-3B filing. The "static" property is best understood as "does not change without the taxpayer's own action," not "cannot change at all."

## ITC Availability — Eligible vs. Ineligible

GSTR-2B presents a transaction-wise breakdown distinguishing:
- **ITC Available** — eligible for claim under current GST law.
- **ITC Not Available** — restricted, most commonly due to:
  - **Section 17(5) blocked credits** — e.g., certain motor vehicles, food and beverages, works-contract services related to immovable property (except when used for plant and machinery). `[27][30]`
  - Mismatched invoice details.
  - Supplier non-compliance (e.g., supplier itself under certain compliance restrictions).

`[27]` **Reporting note (cross-referencing `../gstr_3b.md`):** since **5 July 2022**, ineligible ITC under Section 17(5) is reported in **Table 4(B)** of GSTR-3B, not Table 4(D) as under the older mechanism — a current-vs-historical reporting-location change relevant to how GSTR-2B's ineligible-ITC flags actually get used downstream. `[26]`

## Reverse Charge Mechanism (RCM) Data

RCM transactions (goods or services) appear in GSTR-2B depending on supplier registration status, feeding into **Table 4A(3) or 4B(1)** of GSTR-3B — cross-referencing this project's existing GSTR-3B research (`../gstr_3b.md`) rather than duplicating the full RCM reporting mechanics here. `[27]`

## Timing Differences — Why an Invoice Might "Miss" a Period's GSTR-2B

**Not lost — merely deferred to the following period's GSTR-2B**, in the overwhelming majority of cases. Common causes:
- **Supplier filed GSTR-1 after the 13th cut-off** — e.g., an invoice dated within the period but the supplier's GSTR-1 filed on the 17th will appear in the **next** month's GSTR-2B, not the current one. `[34]`
- Supplier did not file GSTR-1 at all for the period.
- Wrong GSTIN, wrong invoice number, wrong tax period entered by the supplier.
- Supplier reported the invoice in a later period than the recipient expected.
- Typographical errors (invoice-number format mismatches, extra characters, missing digits, prefix differences).
- IMS/GSTN sync delays — a record visible in IMS but not yet reflected in a generated GSTR-2B until regeneration.
- ERP/ASP integration errors on the recipient's own side (incomplete or mis-mapped data fetched from the portal).

`[34][36][37][38]`

## Reconciliation with Purchase Records — the Core Recipient-Side Workflow

Reconciliation means **comparing the taxpayer's own purchase register** (from their accounting/ERP software) **against GSTR-2B**, categorizing each entry as:
- **Matched** — appears correctly in both.
- **Mismatched** — appears in both but with differing details (value, tax amount, etc.).
- **Unmatched / missing** — in the purchase register but not (yet) in GSTR-2B, or vice versa.

`[12][40][41]`

### What the Recipient CANNOT Do Directly
**The recipient/buyer cannot correct GSTR-2B themselves.** If a supplier has not uploaded an invoice, or uploaded it incorrectly, the buyer's only real remedy is to **identify the discrepancy and get the supplier to fix or upload it correctly** through the supplier's own return mechanism (GSTR-1/IMS response, etc.). `[36][38][39]` The buyer's own practical actions are limited to: **documentation** (maintaining a complete evidence file per missing/mismatched invoice — important for both GST notice defense and commercial recovery from the supplier) and **follow-up** (contacting the supplier). This is a genuinely **cross-party coordination problem**, not something resolvable unilaterally on the recipient's side — an important structural fact for how MyCA should eventually model this (see Data Source Mapping in the procedure file).

## Required Business Data (Recipient Side)

- The taxpayer's own **purchase register** (from accounting/ERP software), to reconcile against.
- GSTR-2B itself, downloaded as **JSON or Excel** from the GST Portal's Returns Dashboard. `[41]`

## Portal Access / Download

Available for download in **JSON** or **Excel** format via the GST Portal's Returns Dashboard (Returns Dashboard → select month → GSTR-2B). `[41]` Numerous third-party reconciliation tools (browser-based and downloadable) accept these formats and match them against exported purchase-register data from common accounting software (Tally, Zoho, Busy, etc.) — reported to reduce manual reconciliation effort substantially (one source cited a reduction from ~30 hours to ~5 hours monthly with automated tooling, though this figure is anecdotal/vendor-sourced, not independently verified). `[40][41][42]`

## Verification

Not applicable in the conventional sense — there is nothing to verify/sign, since GSTR-2B is not submitted by the taxpayer.

## Record Keeping

The taxpayer's own reconciliation records (matched/mismatched/unmatched worksheets) and downloaded GSTR-2B statements are what should be retained — not a "filing" in the conventional sense, since nothing was filed. Specific retention-period requirements for these records were not independently confirmed in this pass — treated as falling under general GST record-retention rules (not independently re-verified here either) rather than a GSTR-2B-specific rule.

## Common Reconciliation Errors

- Treating GSTR-2A data as the ITC-claim basis instead of GSTR-2B (see the static/dynamic distinction above).
- Claiming ITC on an invoice visible in GSTR-2B without checking whether IMS marks it as accepted/pending/rejected.
- Missing the practical reality that a "missing" invoice is usually a **timing** issue (deferred to next month), not a permanently lost one — leading to unnecessary panic or premature supplier disputes.
- Overlooking Section 17(5) blocked-credit flags and claiming ineligible ITC anyway.
- Failing to regenerate GSTR-2B after taking late IMS actions, then filing GSTR-3B against a stale draft.

## Special Cases

- QRMP taxpayers' quarterly-view-only GSTR-2B (no monthly GSTR-2B for the first two months of a quarter).
- Credit notes kept "Pending" under the October 2025 IMS rules (one-period/one-quarter maximum before deemed acceptance).
- Import-of-goods (Bill of Entry) ITC, now individually actionable in IMS from October 2025.
- ISD-distributed credit appearing in a recipient branch's GSTR-2B (the downstream side of `../gstr_6.md`'s ITC-distribution mechanics).

## Professional Escalation

Per `../../CLAUDE.md` §13:
- Any persistent, unresolved missing-invoice situation where supplier follow-up has not resolved the discrepancy within a reasonable period, given the recipient's own remedies are limited to documentation and follow-up.
- Complex Section 17(5) blocked-credit determinations.
- Disputes over IMS Accept/Reject/Pending classification with a supplier, particularly where commercial relationship friction is involved.
- Any scenario where the October 2025 Section 38 substitution's legal ITC-gating effect creates a dispute about whether credit was validly available for a given period.

## Sources

See `../../01_raw_sources/gst/gstr_2b/SOURCES.md` — 43 sources total (4 official/T1–T2, 39 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict was logged to `../../05_conflicts_and_review/conflicts/` in this pass. The GSTR-2A/GSTR-2B static-vs-dynamic distinction, the IMS timeline (October 2024 go-live, November 2024 first IMS-based GSTR-2B, October 2025 Section 38 substitution and further refinements), and the "missing invoice is usually a timing issue" finding were all well-corroborated across multiple independent sources. Several claims flagged `REQUIRES VERIFICATION` (the specific CGST Rule number for GSTR-2B itself, Notification 16/2025-CT's exact text, GSTR-2B-specific record-retention period, the anecdotal reconciliation-time-savings figure).

## Open Questions

1. **The specific CGST Rule defining GSTR-2B** — not independently pinned down in this pass; GSTR-2B is consistently described as a portal-implemented statement rather than tied to a single named rule the way other returns in this project have been.
2. **Notification 16/2025-Central Tax's exact text** (Section 38 substitution) — corroborated via secondary description only.
3. **GSTR-2B-specific record-retention requirements** — not found; treated as falling under general (also not independently re-verified) GST retention rules.
4. **Whether the reported "30 hours to 5 hours" reconciliation-time-savings figure is representative** — vendor/anecdotal sourcing only.
