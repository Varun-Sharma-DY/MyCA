# GSTR-5A (Return for OIDAR Service Providers) — Extracted Knowledge

Research conducted 2026-08-27, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/gstr_5a/SOURCES.md`. Structure follows `../../CLAUDE.md` §10's template.

## ⚠️ Two things to get right before reading further

1. **GSTR-5A is NOT the same as GSTR-5.** GSTR-5 is for Non-Resident Taxable Persons generally (any goods/services supply, temporary registration, monthly, allows ITC — see `../gstr_5.md`). GSTR-5A is specifically for **non-resident OIDAR service providers** (a specific digital-services category, no temporary-registration validity window in the same sense, **no ITC allowed at all**). A non-resident OIDAR provider files GSTR-5A, **not** GSTR-5, even though both are "non-resident" return categories.
2. **GSTR-5A only covers supplies to non-taxable, unregistered recipients (broadly, B2C).** Where an OIDAR service is supplied to a **registered** Indian business (B2B), the liability shifts to the **Indian recipient** under reverse charge, and that recipient reports/pays it through their **own** regular GST returns (GSTR-3B) — not through GSTR-5A at all. GSTR-5A is therefore structurally narrower in scope than "all OIDAR supplies."

## Procedure

**GSTR-5A** is the monthly return filed by a person located **outside India** who supplies **OIDAR (Online Information and Database Access or Retrieval) services** to a **non-taxable online recipient** in India, reporting the taxable value, place of supply, tax rate, and IGST/cess payable on those B2C-type supplies. `[5][7]`

## Legal Basis

- **Section 14, IGST Act, 2017** — the OIDAR-specific registration and compliance framework for non-resident suppliers.
- **Section 39(5), CGST Act, 2017** — the general non-standard-taxpayer return-furnishing provision (shared textual basis with GSTR-5, applied here to the OIDAR sub-case).
- **Rule 64, CGST Rules, 2017** — prescribes GSTR-5A's form and due date. `[5]`
- **Section 2(17), IGST Act, 2017** — defines OIDAR services (see below).
- **Section 160, Finance Act, 2023** — amended the Section 2(17) OIDAR definition. `[3]`

## WHAT Is OIDAR — the Definition and Its Recent Change

### Current definition [CURRENT, since Finance Act 2023]
OIDAR services are services whose delivery is mediated by information technology over the internet or an electronic network, essentially delivered online. `[3]`

### Historical definition [HISTORICAL, before Finance Act 2023's Section 160 amendment]
The pre-amendment definition additionally required the supply to be **"essentially automated and involving minimal human intervention."** Section 160 of the Finance Act, 2023 **removed** this requirement. `[3]`

**Practical effect of the change:** services that involve more human intervention than the old definition would have permitted (and that might previously have arguably fallen outside OIDAR) can now more readily be classified as OIDAR under the broadened current definition. `SUPPORTED` by a single secondary source explaining the IGST Act text in this pass — not independently verified against the Finance Act 2023 primary text itself. Given this materially affects who must register/file GSTR-5A, this is flagged for primary-source confirmation in a future pass.

### Examples of OIDAR services
Cloud computing/SaaS, streaming services, software downloads, e-books, online gaming, digital advertising, online education platforms, data storage, website hosting, AI/ML platform subscriptions. `[3]` **Not** an exhaustive statutory list — these are illustrative examples drawn from secondary-source commentary, not a closed definitional list.

## WHO Must File GSTR-5A

A person located **outside India**, supplying OIDAR services to a **non-taxable online recipient (NTOR)** in India — broadly, an unregistered/non-business Indian recipient (individual consumers, and also government departments/local authorities not registered for GST, per general secondary-source description). `[5][26]`

### The intermediary / deemed-supplier distinction
Where an OIDAR service is supplied through an **intermediary** (e.g., an app store, marketplace, or platform), the intermediary is **not** treated as the supplier — and therefore does not itself bear the GSTR-5A obligation — **only if all four of the following conditions are met**: the platform does not authorize the charge to the customer; does not set the general terms and conditions of the supply; does not itself deliver or control delivery of the service; and does not itself collect or process the payment. **If any one of these four conditions fails**, the platform/intermediary becomes the **deemed supplier**, and the GSTR-5A (and underlying OIDAR GST liability) obligation shifts to the platform instead of the original service provider. `[26]` — `SUPPORTED` by a single secondary source in this pass, not independently cross-verified against a primary rule text; given its significance for determining who actually owes this obligation, flagged `REQUIRES VERIFICATION`.

## Applicability — Taxable Supplies (B2C) vs. Reverse Charge (B2B)

### Supplies to unregistered/non-taxable recipients (B2C) — GSTR-5A applies
The non-resident OIDAR supplier itself is liable to pay IGST, and reports the supply on GSTR-5A. `[8][9]`

### Supplies to registered Indian business recipients (B2B) — reverse charge, NOT GSTR-5A
Liability shifts to the **Indian recipient**, who pays GST and fulfils compliance under the standard reverse-charge mechanism through their own regular returns. **This transaction does not appear on the non-resident supplier's GSTR-5A at all.** `[8][30]`

**Conclusion on applicability determination:** whether a given OIDAR transaction is reportable on GSTR-5A depends entirely on the **recipient's registration status** — the same fundamental "counterparty type" gate already documented as central to e-invoicing's transaction-level applicability in `../e_invoicing.md`. This is a **transaction-level** determination (is THIS customer registered or not), not resolvable purely from the supplier's own business profile.

## Place of Supply

Details of taxable outward supplies to Indian consumers include place of supply, tax rate, taxable value, integrated tax, and cess — reported per-supply on GSTR-5A. `[9]` Exact place-of-supply determination rules for OIDAR specifically (e.g., based on recipient's address, IP address, payment method, or other proxies used to establish "location in India") were not independently detailed in this pass — flagged as an open question given its practical importance for correctly identifying which supplies are even in scope.

## Frequency

**Monthly** — required regardless of transaction volume, and **required even where no business occurred in a given month (a NIL return must still be filed)**. `[5][31]`

## Deadline — Due Date

**20th of the month succeeding the relevant calendar month (or part thereof).** `[5]` This due date has **remained unchanged** in this pass's research (multiple 2026-dated sources continue to cite the 20th) — **explicitly distinguishing GSTR-5A from GSTR-5**, whose due date **did** change (20th → 13th, effective October 2022 — see `../gstr_5.md`). Do not assume GSTR-5A's due date moved just because GSTR-5's did; they are governed by different rules (Rule 64 vs. Rule 63) despite superficial similarity.

## Prerequisites

- Simplified GST registration as a non-resident OIDAR service provider (see Registration below).
- Appointment of an authorized representative in India (see below).

## Registration — Simplified Scheme (Context, Not This Procedure's Own Subject)

Non-resident OIDAR providers use **Form GST REG-10**, a simplified registration form distinct from the standard registration process: **no PAN is required** — a tax identification number or unique identification number issued by the home-country government is used instead (or PAN, if available). Supporting documents include a self-attested copy of the promoter's passport. The application should be submitted **at least 5 days before commencement of business** in India. `[33][38][39]`

**An authorized representative in India** is required — this person's name appears on GSTR-5A itself and they can act as the OIDAR provider's agent for filing and making tax payments. `[9]` This registration process itself is **not** this procedure's own subject (it belongs conceptually with GST Registration, `../gst_registration.md`) and was not independently re-researched to the same depth as GSTR-5A's filing mechanics — documented here only as necessary context.

## Required Information

- **Taxable outward supplies to NTORs:** place of supply (state-wise), tax rate, taxable value, integrated tax (IGST), cess.
- **Name of the authorized representative in India** responsible for filing.
- **No ITC fields** — since ITC is not permitted for this return category (see below).

## Required Documents

Not extensively detailed in the sources reviewed in this pass beyond the registration-stage documents (passport, foreign tax ID) — flagged as an open question for the filing stage specifically.

## Calculations

**No Input Tax Credit is available on GSTR-5A** — the non-resident OIDAR provider pays IGST on the gross taxable value of B2C supplies, with no offset mechanism. `[5]` This is a structurally simpler (and stricter) position than either GSTR-5 (NRTPs, which DO allow ITC) or a regular taxpayer's GSTR-3B.

## Step-by-Step Procedure

High-level only, per this project's established scope boundary:

### Step 1
Confirm the supply is OIDAR (per the current, post-Finance-Act-2023 definition) and the recipient is a non-taxable online recipient (not a registered Indian business, which would instead trigger reverse charge on the recipient).

### Step 2
Determine place of supply (state-wise) for the transaction.

### Step 3
Compute IGST (and cess, if applicable) on the taxable value — no ITC offset available.

### Step 4
Report the supply on GSTR-5A for the relevant calendar month, via the authorized representative.

### Step 5
Pay the tax due; file even where the month had no transactions (NIL return).

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in) — same portal as the other GST returns in this project's research; the official FAQ/prerequisites pages are hosted at `tutorial.gst.gov.in`. `[1][2]`

## Payment

IGST paid in full on each B2C taxable supply, no ITC offset, via the electronic cash ledger mechanism.

## Verification

Not independently detailed to the same depth as GSTR-5's DSC/EVC confirmation in this pass — presumed analogous (DSC/EVC via the authorized representative) but not independently confirmed against a primary source specific to GSTR-5A. `REQUIRES VERIFICATION`.

## Records / Acknowledgement

Not independently researched in this pass beyond the general ARN-on-submission pattern common to GST returns generally in this project.

## Late Filing / Late Fee

### Current rule [CURRENT, as found in this pass]
₹200 per day (₹100 CGST + ₹100 SGST), capped at **₹10,000.** `[found via general late-fee search, see SOURCES.md limitation #4]`

This figure was sourced from a general cross-form "GST late fees" search rather than a GSTR-5A-dedicated primary or secondary source, and was not independently cross-confirmed by a second dedicated source in this pass. Given it is notably higher than both GSTR-4's (₹50/day, cap ₹2,000) and GSTR-5's (₹100/day, cap ₹5,000) figures found elsewhere in this same research task, it is plausible on its face (OIDAR/foreign-supplier returns could reasonably carry a different late-fee structure), but **flagged `REQUIRES VERIFICATION`** rather than presented as confirmed.

## Consequences

Non-filing/late-filing consequences beyond the late fee/interest were not extensively detailed in the sources reviewed in this pass — flagged as an open question, though general GST enforcement principles (notice, potential registration action) likely apply by analogy to other categories documented elsewhere in this project.

## Common Errors

- **Skipping NIL returns** — mistakenly assuming no transactions means no filing obligation; a NIL month still requires a NIL GSTR-5A. `[31]`
- **Misclassification** — conflating OIDAR-specific rules with general e-commerce/marketplace GST rules, since the two regimes are structurally different (OIDAR is a services-category-specific regime; e-commerce-operator TCS under Section 52 is a distinct, marketplace-transaction-focused regime). `[29]`
- **Confusing GSTR-5A's B2C-only scope with the full range of a platform's transactions**, when some of those transactions are actually B2B (triggering recipient-side reverse charge, not GSTR-5A reporting at all) — an implicit risk given the intermediary/deemed-supplier complexity documented above.

## Special Cases

- **Deemed-supplier platforms** (see the four-condition intermediary test above) — the GSTR-5A obligation can fall on a platform/marketplace rather than the originating service provider.
- **Mixed B2B/B2C customer base** — a single OIDAR provider may have both GSTR-5A-reportable (B2C) and reverse-charge (B2B, reported by the recipient) transactions simultaneously, requiring correct per-transaction classification.

## Professional Escalation

Per `../../CLAUDE.md` §13:
- Determining whether a specific digital service qualifies as OIDAR under the broadened post-Finance-Act-2023 definition, particularly for services with some human-intervention element that might previously have fallen outside scope.
- Determining intermediary vs. deemed-supplier status for a platform/marketplace distributing OIDAR-type services, given the four-condition test's significance and this pass's thin sourcing on it.
- Initial REG-10 registration and authorized-representative appointment.
- Any B2B/B2C misclassification risk, given the structural consequence (wrong party reports/pays the tax) is significant.
- Confirming the current late-fee figure before relying on it, given this pass's sourcing limitation.

## Sources

See `../../01_raw_sources/gst/gstr_5a/SOURCES.md` — 40 sources total (4 official/T1–T3, 36 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict was logged to `../../05_conflicts_and_review/conflicts/` in this pass. GSTR-5A's due date (20th, unchanged) was explicitly cross-checked against GSTR-5's due-date change to confirm the two returns are NOT governed by the same historical shift — a deliberate disambiguation, not an assumption. Several claims flagged `REQUIRES VERIFICATION` inline above (OIDAR definition's practical scope post-Finance-Act-2023, the intermediary/deemed-supplier four-condition test, GSTR-5A's verification mechanism, and the late-fee figure's precise sourcing).

## Open Questions

1. **Primary-text confirmation of the Finance Act 2023, Section 160 OIDAR-definition amendment** — its existence/effect is corroborated by only one secondary source in this pass.
2. **The intermediary/deemed-supplier four-condition test** — single-sourced, significant practical consequence, not cross-verified against a primary rule.
3. **Exact place-of-supply determination method for OIDAR** (address/IP/payment-method proxies) — not independently detailed.
4. **GSTR-5A's verification mechanism (DSC/EVC specifics)** — assumed analogous to other returns, not independently confirmed.
5. **Precise late-fee figure and its anchoring notification** — found via a general cross-form search, not a dedicated GSTR-5A source.
6. **Non-filing consequences beyond late fee/interest** — not independently researched.
7. **Required-documents list for the filing stage itself** (as opposed to the registration stage) — not independently detailed.
