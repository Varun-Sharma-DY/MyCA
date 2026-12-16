# GSTR-5A (Return for OIDAR Service Providers)

Built from `../../02_extracted_knowledge/gst/gstr_5a.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions beyond the base template: `Data Source Mapping` and `MyCA Applicability Connection` (established in prior procedures).

## ⚠️ Read this before anything else in this file

1. **GSTR-5A is NOT GSTR-5.** GSTR-5 is for Non-Resident Taxable Persons generally (any goods/services supply, temporary registration, monthly, ITC allowed — `../gstr_5.md`). GSTR-5A is specifically for **non-resident OIDAR service providers** — no ITC at all, B2C-only scope, unchanged 20th-of-month due date (vs. GSTR-5's due date, which DID change).
2. **GSTR-5A only covers B2C-type supplies to non-taxable online recipients.** Where the recipient is a registered Indian business, liability shifts to that recipient under reverse charge, reported on the recipient's own GSTR-3B — not on GSTR-5A at all.
3. **The OIDAR definition itself changed** — Finance Act 2023 (Section 160) removed the "essentially automated, minimal human intervention" requirement from Section 2(17), IGST Act, broadening what counts as OIDAR.

## Procedure Metadata

- **Procedure ID:** PROC-GST-013 (new)
- **Procedure name:** GSTR-5A — Return for OIDAR Service Providers
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central); filed via the main GST Portal (gst.gov.in) — official FAQ/prerequisite pages hosted at tutorial.gst.gov.in.

## Applicability

- **WHAT is GSTR-5A:** The monthly return filed by a person located outside India who supplies OIDAR services to a non-taxable online recipient (NTOR) in India, reporting taxable value, place of supply, tax rate, and IGST/cess payable.
- **WHAT is OIDAR [CURRENT definition, since Finance Act 2023]:** Services whose delivery is mediated by information technology over the internet/electronic network, essentially delivered online. **[HISTORICAL definition, pre-Finance-Act-2023]** Additionally required the supply to be "essentially automated, involving minimal human intervention" — this requirement was **removed**, broadening current scope. Examples: cloud computing/SaaS, streaming, software downloads, e-books, online gaming, digital advertising, online education, data storage, website hosting, AI/ML platform subscriptions (illustrative, not an exhaustive statutory list).
- **WHO it applies to:** A person located outside India supplying OIDAR services to a non-taxable online recipient (broadly, unregistered/consumer-side) in India.
- **WHO it does NOT apply to (for THIS return specifically):** OIDAR supplies to **registered** Indian business recipients — these shift to reverse charge on the recipient, reported via the recipient's own GSTR-3B, never appearing on the supplier's GSTR-5A. Also does not apply to: Non-Resident Taxable Persons supplying non-OIDAR goods/services (file GSTR-5 instead — `../gstr_5.md`); regular resident taxpayers providing similar digital services domestically (file GSTR-1/GSTR-3B).
- **The intermediary / deemed-supplier distinction:** where OIDAR services are supplied through a platform/marketplace, the platform is **not** the supplier — and does not bear the GSTR-5A obligation — only if it satisfies **all four** conditions: does not authorize the charge; does not set general terms/conditions; does not deliver or control delivery; does not collect/process payment. Failing **any one** condition makes the platform the **deemed supplier**, shifting the GSTR-5A obligation to it. Thinly sourced in this pass — `REQUIRES VERIFICATION` given its practical significance.
- **Applicable entity types:** Non-resident entities (of any underlying legal form) supplying OIDAR services into India — not gated by any of the 12 Indian entity types in `../../00_master/ENTITY_TYPES.md`, since the supplier is by definition outside India.

## Legal Basis

Section 14, IGST Act, 2017; Section 39(5), CGST Act, 2017; Rule 64, CGST Rules, 2017 (form/due date); Section 2(17), IGST Act, 2017 (OIDAR definition), as amended by Section 160, Finance Act, 2023. Full detail and per-claim confidence: `../../02_extracted_knowledge/gst/gstr_5a.md`.

## Frequency

**Monthly** — required even where no business occurred in a given month (NIL return mandatory).

## Deadline

**20th of the month succeeding the relevant calendar month (or part thereof).** Confirmed **unchanged** in this pass (multiple 2026-dated sources) — explicitly distinguishing GSTR-5A from GSTR-5, whose due date DID move (20th→13th, October 2022). Governed by a different rule (Rule 64 vs. Rule 63) despite the superficial "non-resident return" similarity.

## Prerequisites

- Simplified GST registration via **Form GST REG-10** (no PAN required — home-country tax ID/UIN used instead; passport self-attestation).
- **Appointment of an authorized representative in India**, whose name appears on the return itself and who can file/pay on the provider's behalf.
- Application submitted at least 5 days before commencing business in India (registration mechanics themselves are context here, not this procedure's own subject — cross-reference `../gst_registration.md`).

## Required Information

- Taxable outward supplies to NTORs: place of supply (state-wise), tax rate, taxable value, IGST, cess.
- Name of the authorized representative in India.
- **No ITC fields** — ITC is not permitted for this return category at all.

## Required Documents

Not extensively detailed beyond the registration-stage documents (passport, foreign tax ID) — filing-stage document requirements flagged as an open question.

## Step-by-Step Procedure

High-level only, per this project's scope boundary:

### Step 1
Confirm the supply is OIDAR (current, post-Finance-Act-2023 definition) and the recipient is a non-taxable online recipient — NOT a registered Indian business (which would instead trigger recipient-side reverse charge, outside this return).

### Step 2
Determine place of supply (state-wise).

### Step 3
Compute IGST (and cess, if applicable) on taxable value — no ITC offset available.

### Step 4
Report the supply on GSTR-5A for the relevant month, via the authorized representative.

### Step 5
Pay tax due; file even where the month had no transactions (NIL return).

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in); official FAQ/prerequisite pages at tutorial.gst.gov.in.

## Payment

IGST paid in full on each B2C taxable supply — no ITC offset — via the electronic cash ledger.

## Verification

Presumed DSC/EVC via the authorized representative, by analogy to GSTR-5's confirmed mechanism — not independently confirmed against a GSTR-5A-specific source in this pass — `REQUIRES VERIFICATION`.

## Records / Acknowledgement

Not independently researched beyond the general ARN-on-submission pattern common to GST returns in this project.

## Amendments / Corrections

Not independently detailed in this pass — flagged as an open question.

## Penalties / Consequences — Late Fee, Interest

- **Current, as found in this pass:** ₹200/day (₹100 CGST + ₹100 SGST), capped at **₹10,000** — sourced from a general cross-form late-fee search, not a GSTR-5A-dedicated source, and not independently cross-confirmed by a second source. Notably higher than GSTR-4's (₹50/day, cap ₹2,000) and GSTR-5's (₹100/day, cap ₹5,000) figures found in this same research task — plausible on its face, but `REQUIRES VERIFICATION`.
- Non-filing consequences beyond late fee/interest not extensively detailed — flagged as an open question.

## Special Cases

Deemed-supplier platforms (see the four-condition intermediary test above); a single OIDAR provider with a mixed B2B/B2C customer base, requiring correct per-transaction classification since only the B2C portion is GSTR-5A-reportable.

## Common Errors

- Skipping NIL returns (a NIL month still requires a NIL filing).
- Misclassification — conflating OIDAR-specific rules with general e-commerce/marketplace (Section 52 TCS) GST rules, which are a structurally different regime.
- Failing to correctly separate B2B (reverse charge, recipient-reported) from B2C (GSTR-5A-reportable) transactions within a mixed customer base.

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Determining whether a specific digital service qualifies as OIDAR under the broadened post-Finance-Act-2023 definition, particularly where some human-intervention element is present.
- Determining intermediary vs. deemed-supplier status for a platform/marketplace, given the four-condition test's significance and this pass's thin sourcing.
- Initial REG-10 registration and authorized-representative appointment.
- Any B2B/B2C misclassification risk — the consequence (wrong party reports/pays the tax) is structurally significant.
- Confirming the current late-fee figure before relying on it, given this pass's sourcing limitation.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| OIDAR registration status (REG-10), authorized representative | BUSINESS PROFILE (partial) | No confirmed BP question specifically captures "non-resident OIDAR provider" as a category — `BP-202`'s options (per the E-Way Bill/E-Invoicing research pattern of listing known values) were not confirmed to include this specific one; flagged as a gap below. |
| Per-transaction recipient registration status (B2B vs. B2C) | DOCUMENT-DERIVABLE or AUTOMATABLE | The single most consequential per-transaction fact — determines whether a supply is GSTR-5A-reportable at all, or shifts entirely to the recipient's own reverse-charge reporting. Transaction-level, not business-profile-level. |
| Place of supply (state-wise) | DOCUMENT-DERIVABLE or AUTOMATABLE | Depends on whatever proxy (address/IP/payment method) the provider's platform uses — mechanics not independently detailed in this pass. |
| OIDAR-qualification of the underlying service itself | REQUIRES PROFESSIONAL INPUT | Given the broadened, still-not-fully-bright-line post-2023 definition and the intermediary/deemed-supplier complexity, this is not a simple data-classification task. |
| Tax computation (IGST/cess, no ITC) | AUTOMATABLE, if a verified integration existed | No verified MyCA-side integration exists; the calculation itself is simple (no ITC offset) once taxable value and rate are known. |

**What MyCA would need to know to eventually support this procedure:** (1) whether the business is a non-resident OIDAR provider at all — a fundamentally different profile than the domestic-SME-focused profile this project's `BUSINESS_PROFILE_QUESTIONNAIRE.md` appears oriented toward; (2) a reliable per-transaction B2B/B2C classification signal; (3) whether the business is itself a platform/intermediary (with the associated deemed-supplier risk) or an originating service provider.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### Relevant business-profile questions (`../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md`)

- `BP-202` (GST registration category) — lists "Non-Resident Taxable Person" as a value (confirmed for GSTR-5's applicability above), but **it is not confirmed in this pass whether a separate "OIDAR provider" value exists, or whether an OIDAR provider would simply select "Non-Resident Taxable Person" despite filing an entirely different return (GSTR-5A, not GSTR-5)** — a potential ambiguity in the existing question's option set that this research did not resolve, since resolving it would require inspecting the questionnaire's underlying option list directly rather than inferring from its documented field description.
- `BP-009` (GST registered?) — precondition.
- No confirmed BP question captures "does this business supply OIDAR-type digital services" or "is this business itself a non-resident entity" as dedicated flags.

### Non-resident status / OIDAR services / customer type / place of supply / nature of services

**None of these five task-specified applicability dimensions have a clearly confirmed, dedicated home in the current business-profile design.** `BP-202` offers the closest partial hook (via its NRTP option, with the ambiguity noted above); customer type (B2B vs. B2C) and place of supply are transaction-level facts with no home in a business-profile questionnaire design, consistent with the same boundary already flagged repeatedly in this project (E-Way Bill, E-Invoicing) between business-profile-level and transaction-level data.

### Genuine gaps discovered (documented, not silently fixed)

1. **`BP-202`'s option set may not distinguish "OIDAR provider" from "Non-Resident Taxable Person" generally** — if so, a business selecting NRTP could be routed toward GSTR-5 applicability logic when it should instead (or additionally) be routed toward GSTR-5A. This was not resolved in this pass since it requires inspecting the questionnaire's actual option list, which is beyond this procedure-research task's scope boundary — flagged as a priority item for whoever next touches `BUSINESS_PROFILE_QUESTIONNAIRE.md` or the applicability engine.
2. **No dedicated GSTR-5A rule exists in `01_applicability/APPLICABILITY_RULES.md`** — the seventh consecutive GST procedure (after GSTR-9, GSTR-9C, E-Way Bill, E-Invoicing, GSTR-4, GSTR-5) found to have no individual-return-level applicability rule, reinforcing this as a systemic, project-wide pattern rather than an isolated gap.
3. **This project's business-profile questionnaire appears oriented toward domestic Indian SMEs** — a non-resident OIDAR provider is a structurally different applicant profile (no Indian entity type in the usual sense, no Indian state of operation in the usual sense) that may not fit the questionnaire's existing flow at all. This is a larger architectural observation than a simple "missing question" gap, flagged here for visibility rather than addressed.
4. **The intermediary/deemed-supplier four-condition test has no representation anywhere in this project's applicability logic**, despite potentially determining which of two very different parties bears the entire compliance obligation.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/gstr_5a/SOURCES.md` (40 sources: 4 official/T1–T3, 36 secondary T3–T5) and `../../02_extracted_knowledge/gst/gstr_5a.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` this pass. GSTR-5A's unchanged 20th-of-month due date was explicitly cross-checked against GSTR-5's due-date change to confirm the two returns are governed independently, not by the same historical shift. Several claims flagged `REQUIRES VERIFICATION` (OIDAR definition's practical post-2023 scope, the intermediary/deemed-supplier four-condition test, the verification mechanism, and the late-fee figure's precise sourcing). See `../../02_extracted_knowledge/gst/gstr_5a.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-27 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies; the most specific dated anchor is Section 160, Finance Act 2023 (OIDAR definition amendment).
