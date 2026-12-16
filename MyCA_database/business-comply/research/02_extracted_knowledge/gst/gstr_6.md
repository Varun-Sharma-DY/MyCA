# GSTR-6 (Return for Input Service Distributors) — Extracted Knowledge

Research conducted 2026-08-27, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/gstr_6/SOURCES.md`. Structure follows `../../CLAUDE.md` §10's template.

## ⚠️ The single most important fact to get right before reading further

**ISD registration and use of the ISD mechanism became MANDATORY effective 1 April 2025** (Finance Act 2024 amendments to Sections 2(61) and 20, CGST Act, notified via Notification No. 16/2024-Central Tax, dated 6 August 2024). **Before this date, using the ISD mechanism (as opposed to alternatives like cross-charge) was a matter of business choice, not a legal requirement.** Any source describing ISD as optional, or silent on the mandatory trigger, is describing the historical position. This document's research date (2026-08-27) is well after the transition, so "current" throughout this document means post-1-April-2025 law.

## Procedure

**GSTR-6** is the **monthly** return every **Input Service Distributor (ISD)** must file, reporting the common input services received (centrally, for or on behalf of multiple branches/units of the same legal entity) and the manner in which the corresponding Input Tax Credit (ITC) was distributed to those recipient units. `[7][9]`

## Legal Basis

- **Section 2(61), CGST Act, 2017** — defines an Input Service Distributor as an office of the supplier which receives tax invoices for input services (including services taxable under reverse charge, Sections 9(3)/9(4)) for or on behalf of distinct persons under Section 25, and is liable to distribute the related ITC per Section 20. `[16][17]`
- **Section 20, CGST Act, 2017** — prescribes the manner and conditions for ITC distribution by an ISD. `[5][14]`
- **Rule 39, CGST Rules, 2017** — the detailed procedural mechanics of ITC distribution (proportionate formula, same-state/inter-state tax-head rules, exclusively-attributable-service rule). `[20][22][23][24]`
- **Rule 65, CGST Rules, 2017** — prescribes GSTR-6's form and manner of filing, built on the GSTR-6A auto-populated statement. `[1]`
- **Notification No. 16/2024-Central Tax, dated 6 August 2024** — notified 1 April 2025 as the effective date for the Finance Act 2024 amendments making ISD registration mandatory. `[6][21][25]` — `SUPPORTED`, corroborated by 8+ independent sources; the CBIC gazette text itself was not independently fetched.

## WHAT Is an ISD and WHO Qualifies

An ISD is typically a **head office, corporate office, regional office, or centralized procurement/administrative unit** of a business that receives invoices for input services benefiting **multiple** GSTIN-registered units (branches) of the same legal entity (same PAN, different GSTINs — "distinct persons" under Section 25). `[7][9]`

**Essential conditions:** (a) it is an office of the supplier of goods/services; (b) that office receives tax invoices for input **services** specifically (not goods); (c) those services are common to, or otherwise need to be distributed across, multiple recipient GSTINs. `[13]`

## Applicability — WHO Must File

### Current rule [CURRENT, since 1 April 2025]
**Mandatory** — any office meeting the Section 2(61) ISD definition must register as an ISD (compulsory registration category under Section 24(viii)) and file GSTR-6 monthly. `[6][15][18][21][25]`

### Historical rule [HISTORICAL, before 1 April 2025]
ISD registration was **available but not compulsory** — a business with common input services could choose the ISD mechanism, or alternatively use the **cross-charge** mechanism (treating inter-branch service provision as a taxable supply between distinct persons) to achieve a broadly similar economic outcome. `[44]` The cross-charge alternative is described in sources as still existing conceptually post-2025, but the mandatory-registration trigger means a genuinely common, ISD-definition-meeting input service can no longer be handled via cross-charge alone without also registering as an ISD where the statutory conditions are met — the precise current interaction between ISD-mandatory-registration and cross-charge's continued availability was not fully resolved in this pass and is flagged as an open question.

## Trigger

Being an office that receives common input-service invoices for/on behalf of multiple distinct-person GSTINs, for each month such receipt/distribution occurs.

## Frequency

**Monthly** — one GSTR-6 per tax period, regardless of transaction volume.

## Deadline — Due Date

**13th of the month following the tax period**, unless extended by notification. `[7]` No current-vs-historical due-date change was found for GSTR-6 in this pass (contrast GSTR-5's own due-date history, researched separately in this project).

## Prerequisites

- ISD registration (Section 24(viii) compulsory category, current since 1 April 2025).
- GSTR-6A (the read-only, system-generated auto-populated statement drawn from vendors' GSTR-1 filings) available for review before GSTR-6 submission. `[26]`

## Required Information

- **Table 5/Table 8:** distribution of input tax credit — ISD invoices and ISD credit notes issued to recipient units. `[27][32][41]`
- **Table 9:** ITC available and eligible/ineligible ITC redistributed. `[27]`
- **GSTIN, legal name, trade name** of the ISD, and the tax period.
- **Debit/credit note details** affecting distributed credit.
- **ISD invoice details issued to recipients** — each recipient unit's GSTIN and the credit amount distributed to it.

*(A complete field-by-field enumeration matching this project's deepest prior GSTR research (e.g., GSTR-1/GSTR-9) was not fully reproduced in this pass; the table numbers and general structure above are corroborated across 2+ independent sources per item, but exact sub-field lists were not independently verified against a primary schema document.)*

## ITC Distribution Mechanics — Rule 39

### Exclusively attributable services
Where an input service is attributable to **one specific recipient only**, the ISD must transfer the **entire** credit to that recipient — not proportionately across all recipient units. Example: an interior-design invoice for a Mumbai office, raised on the Ahmedabad-HO ISD GSTIN, must be transferred wholly to the Mumbai GSTIN. `[22][42]`

### Services benefiting multiple units — proportionate distribution
Where a service benefits multiple recipient units, credit is distributed **pro rata by each recipient's turnover** relative to the aggregate turnover of all operational recipients for the relevant period: **C1 = (T1 / T) × C**, where C1 is the credit to a given branch, T1 is that branch's turnover, T is the combined turnover of all recipients, and C is the total distributable credit. `[20]` Where a recipient has multiple locations within one state/UT, their turnovers are summed for this purpose. `[20]`

### Same-state vs. inter-state tax head
- Recipient in the **same state/UT** as the ISD → credit distributed as **CGST + SGST/UTGST**.
- Recipient in a **different state/UT** → credit distributed as **IGST**. `[20]`

### Separate distribution by credit type
CGST, SGST/UTGST, and IGST credit must each be distributed **separately** by the ISD to recipient branches based on the turnover ratio — not commingled. `[22]`

## Required Documents

- Underlying vendor tax invoices for input services (received centrally).
- GSTR-6A (auto-populated, reviewed/corrected before filing GSTR-6).
- ISD invoices issued to recipient units (the ISD's own outbound distribution documents).

## Step-by-Step Procedure

High-level only, per this project's established scope boundary:

### Step 1
Review GSTR-6A — the auto-populated statement of input-service invoices received, drawn from vendors' GSTR-1 filings.

### Step 2
Add, correct, or delete details as needed (GSTR-6A is read-only as auto-populated but can be adjusted when compiling GSTR-6 itself).

### Step 3
Determine, per input service, whether it is exclusively attributable to one recipient or must be proportionately distributed (Rule 39).

### Step 4
Compute the distribution amount per recipient GSTIN, correctly split by CGST/SGST (same-state) or IGST (inter-state).

### Step 5
Issue ISD invoices to recipient units reflecting the distributed credit.

### Step 6
File GSTR-6; verify via DSC or EVC.

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in) — same portal as other GST returns researched in this project.

## Payment

GSTR-6 itself does not typically involve a cash payment by the ISD — it is a credit-distribution mechanism, not a tax-liability return in the GSTR-3B sense. (No source in this pass suggested otherwise; flagged as a notable structural difference from most other returns researched in this project.)

## Verification

DSC or EVC, consistent with this project's general GST-return verification pattern. `[32]`

## Records / Acknowledgement

Not independently researched to a specific retention-period figure in this pass — flagged as an open question.

## Amendments / Corrections

GSTR-6-specific amendment mechanics beyond the GSTR-6A add/correct/delete workflow at filing time were not extensively detailed in this pass — flagged `REQUIRES VERIFICATION`.

## Late Filing / Late Fee

### Current rule [CURRENT, as found in this pass]
- ₹50 per day (₹25 CGST + ₹25 SGST) for returns with distributable credit; ₹20 per day (₹10 + ₹10) for NIL returns — matching the general pattern found for GSTR-4 elsewhere in this project. `[11][34]`
- **The exact cap figure specific to GSTR-6** was not independently confirmed in this pass (contrast GSTR-4's confirmed ₹2,000/₹500 caps) — flagged `REQUIRES VERIFICATION`.
- Interest treatment for GSTR-6 specifically was not detailed in sources reviewed — GSTR-6 does not typically carry its own cash tax liability, so a conventional 18%-per-annum-on-unpaid-tax interest framing may not directly apply the same way it does for liability-bearing returns; flagged as an open question rather than assumed.

## Consequences of Late/Incorrect Filing

**Missing the GSTR-6 deadline prevents recipient branches from seeing their distributed ITC in their own GSTR-2B**, forcing those branches to pay their GST liabilities in cash despite the credit being genuinely available at the HO/ISD level — a real cash-flow consequence cascading to other GSTINs within the same organization, not merely a late-fee issue for the ISD itself. `[34]`

## Common Errors

- **Distributing credit for "blocked items"** under Section 17(5) — leads to penalty exposure at the **recipient** branch, since the branch would be claiming ineligible ITC even though the ISD, not the branch, made the underlying classification error. `[37]`
- **Incorrect tax-head selection** — distributing CGST/SGST as IGST or vice versa across state lines, contrary to the same-state/inter-state rule above. `[37]`
- **Excess credit distribution** — where more credit is distributed than was actually available, the recipient branch may face reversal, interest, and penalty exposure at its own end. `[34]`

## Special Cases

- Recipients with multiple locations in one state/UT — turnovers summed for the Rule 39 proportion. `[20]`
- Debit/credit notes affecting previously-distributed credit, under the post-1-April-2025 revised rules. `[21]`
- The ISD-vs-cross-charge interaction post-mandatory-registration (see Applicability historical note above) — flagged as not fully resolved in this pass.

## Professional Escalation

Per `../../CLAUDE.md` §13:
- Determining whether a specific input service is "exclusively attributable" to one recipient or must be proportionately distributed — a classification judgment with direct downstream ITC consequences for multiple GSTINs.
- Any blocked-credit (Section 17(5)) distribution error, given the penalty exposure lands on the recipient branch rather than the ISD itself.
- Structuring the ISD-vs-cross-charge decision for group/branch structures, especially given the 1 April 2025 mandatory-registration change may have altered which mechanism is even available as a choice.
- Any excess-distribution correction spanning multiple recipient GSTINs.

## Sources

See `../../01_raw_sources/gst/gstr_6/SOURCES.md` — 45 sources total (6 official/T1–T2, 39 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict was logged to `../../05_conflicts_and_review/conflicts/` in this pass. One source's outlier claim (ISD mandatory registration effective "1 April 2026") was investigated, found to be contradicted by 8+ independent sources including a notification-index citation, and treated as an isolated error rather than a genuine conflict — documented transparently in SOURCES.md rather than silently dropped or silently accepted. Several claims flagged `REQUIRES VERIFICATION` inline above (exact late-fee cap, GSTR-6-specific amendment mechanics, record-retention period, the post-mandatory-registration ISD/cross-charge interaction, interest treatment).

## Open Questions

1. **Exact late-fee cap for GSTR-6** (per-day rate is well-corroborated; the cap figure is not).
2. **GSTR-6-specific amendment mechanics** beyond the GSTR-6A add/correct/delete workflow.
3. **Record-retention period** for ISD-related records.
4. **The current interaction between mandatory ISD registration (since 1 April 2025) and the continued availability of cross-charge** as an alternative mechanism — not fully resolved.
5. **Whether/how interest applies to GSTR-6**, given it is not a conventional cash-tax-liability return.
