# MCA Significant Beneficial Ownership (SBO) — BEN-1 / BEN-2 / BEN-3 / BEN-4

Built from `../../02_extracted_knowledge/mca/sbo_beneficial_ownership_ben.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ This procedure establishes the filing framework, not the SBO test itself

The substantive look-through rules that actually determine whether someone IS an SBO (indirect holdings via body corporates/HUFs/partnerships/trusts, "majority stake", "acting together", "significant influence or control") were NOT researched in this pass. Treat SBO determination as professional-judgment territory until that gap is filled.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-014 (new)
- **Procedure name:** Significant Beneficial Ownership (SBO) — BEN-1/BEN-2/BEN-3/BEN-4
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA) / Registrar of Companies (ROC).

## WHAT / WHY

The regime requiring individuals who ultimately control ≥10% of a company (directly or indirectly) to declare that fact to the company (BEN-1), and requiring the company to report it onward to the ROC (BEN-2), maintain a register (BEN-3), and compel disclosure where needed (BEN-4) — under Section 90 and the SBO Rules, 2018 (as amended 15 July 2024).

## WHEN (Trigger)

Event-driven: an individual becoming an SBO (or a change in their SBO particulars) triggers BEN-1; the company's receipt of a BEN-1 triggers BEN-2 within 30 days. Whether any periodic re-confirmation also applies is unresolved.

## WHAT INFORMATION IS REQUIRED

Complete ownership chain up to natural persons; each individual's direct and indirect holding percentages across shares, voting rights, and distribution rights; any "acting together" relationships; intermediate entity structures.

## WHAT DOCUMENTS ARE REQUIRED

BEN-1 (from the individual); BEN-2 (company's ROC return); BEN-3 (register, maintained at the registered office); BEN-4 (notice to members, where information is not forthcoming).

## HOW — Step-by-Step

1. Map the company's ownership chain through to natural persons.
2. Identify individuals reaching the 10% threshold — **including by aggregation with others acting together**, not only individually.
3. Where an individual qualifies, obtain their BEN-1 declaration; where a member does not volunteer information, issue **BEN-4** to compel it.
4. File **BEN-2 with the ROC within 30 days** of receiving each BEN-1.
5. Record the SBO in the **BEN-3 register** at the registered office.

## WHERE

MCA V3 portal (mca.gov.in) for BEN-2; BEN-1/BEN-3/BEN-4 are company-level documents, not ROC filings.

## WHAT HAPPENS AFTER

The SBO is recorded in the public MCA record (via BEN-2) and in the company's own BEN-3 register.

## WHAT IF SOMETHING GOES WRONG

- **Non-compliance**: ₹1 lakh on the company, ₹25,000 on each officer in default.
- **Late BEN-2**: standard MCA additional fees on top.
- **A member refuses to supply information**: the company's remedy is BEN-4; historically, unresolved cases can escalate to Tribunal-ordered restrictions on the shares concerned (not independently researched in this pass).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- **SBO determination itself** — mandatory professional input by default, given the unresearched look-through rules.
- "Acting together" aggregation assessments.
- Exemption applicability.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| BEN-2 due-date tracking (30 days from BEN-1 receipt) | AUTOMATABLE | Given the BEN-1 receipt date. |
| Direct-holding ≥10% screen | AUTOMATABLE | A first-pass filter only — will under-identify SBOs on its own. |
| Indirect/look-through SBO determination | PROFESSIONAL JUDGMENT REQUIRED | The governing rules are unresearched; do not automate. |
| "Acting together" aggregation | PROFESSIONAL JUDGMENT REQUIRED | Inherently fact-specific. |
| BEN-3 register maintenance | AUTOMATABLE as a record-keeping function | Cross-referenced to `Statutory-Registers-Records.md`. |

## MyCA Applicability Connection

### Applicability level

**Entity-level obligation gated by an upstream third-party act** — the company's BEN-2 duty is conditional on receiving a BEN-1 it does not itself control, making this the second cross-party-dependency pattern in this domain (after `Auditor-Appointment-Resignation-ADT-1-ADT-3.md`'s auditor-filed ADT-3), but inverted in direction.

### Genuine gaps discovered

1. **No structure models a company's ownership chain through to natural persons** — the foundational data requirement for this entire procedure, and materially more complex than the flat shareholder lists implied by other procedures in this domain.
2. **No structure captures "acting together" relationships between shareholders** — needed for the aggregation rule.
3. **No structure tracks the BEN-1-received → BEN-2-due chain** as a conditional obligation awaiting a third-party input.
4. **The SBO determination rules themselves are unresearched** — a content gap, not merely a data-model gap, and the binding constraint on automating this procedure at all.

## Sources

`../../01_raw_sources/mca/sbo_beneficial_ownership_ben/SOURCES.md` (10 sources: 6 official/T1–T2, 4 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (5 items), notably the unresearched look-through rules.

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** SBO Rules 2018 as amended 15 July 2024 (BEN-2 format revised); MCA V2 discontinued 18 June 2025.

## Expansion 2026-09-20 — SBO look-through and 2024 amendment; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

Sources this pass: CAIRR reproduction/summary of the Companies (Significant Beneficial Owners) Rules 2018 (opened, Tier 3); Mondaq on the 2024 Amendment Rules (opened, limited); search extracts (Kelkar CS, TeamLease). Rules PDF/Gazette not opened. Partially addresses open questions 1 and 2.

### Findings
- **Definition:** SBO = an individual holding, directly or indirectly, **not less than 10%** of shares or voting rights, or entitled to 10% of distributable dividends/similar rights (CAIRR). Also "significant influence or control" limb — not detailed in opened text.
- **Indirect holding routes recognised:** through **body corporates** (majority stake/ultimate holding), **HUF** (via karta), **partnership entities** (as partner or through controlling partner entity), **trusts** (trustee, beneficiary, settlor depending on trust type), **pooled investment vehicles** (as general partner, investment manager or CEO) — precise percentages per route not read.
- **Exclusions noted:** holding companies, Government entities, IEPF (CAIRR summary) — full exclusion list `REQUIRES VERIFICATION`.
- **Company duty:** where members hold ≥10%, company seeks information under s.90(5) (BEN-4 mechanism); reporting company files BEN-2 within 30 days of receiving BEN-1 (existing file; consistent with search extracts that BEN-1 is due within 30 days of acquiring or change).
- **2024 amendment:** revised BEN-2 with more options (changes in particulars, change of existing SBO, change of holding reporting company), digital signatures and verification by CA/CS/CMA (Mondaq; TeamLease extract). **Date conflict** (15 July 2024 vs 27 Aug 2024): `../../05_conflicts_and_review/conflicts/sbo_amendment_rules_2024_date.md`.
- **Enforcement:** s.90 penalties not verified this pass; extracts say penalties are being issued for SBO non-filing.
- **Transfer link:** a share transfer that changes indirect holding may trigger BEN-1 within 30 days — see `Share-Transfer-Transmission.md`.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** shareholder list with direct percentages; each intermediate shareholder's type (company, LLP/firm, HUF, trust, pooled vehicle); ultimate individuals and their look-through percentages; voting rights and dividend entitlements; date of acquisition/change; existing BEN-1/BEN-2 filings; company is holding company / Government / IEPF holder.
**CONDITIONS:** IF individual ≥10% of shares/voting/dividend rights (direct or indirect) → SBO. IF SBO acquires or changes → BEN-1 to the company within 30 days. IF company receives BEN-1 → BEN-2 to ROC within 30 days. IF a member holds ≥10% but no declaration → company issues s.90(5) notice (BEN-4). IF holder is holding company/Government/IEPF → excluded (verify list). Route-specific look-through (body corporate, HUF, partnership, trust, pooled vehicle) requires percentages from Rules text (not extracted).
**OUTPUTS:** SBO register (BEN-3); BEN-1/BEN-2/BEN-4 forms and deadlines; escalation for complex ownership chains, trusts, foreign entities.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Full multi-tier ownership chain with percentages | Look-through | MCA-014, MCA-026 | Yes | **Yes (10%)** | **Yes** (on changes) | Yes (cap-table) |
| Type of each intermediate holder (company/LLP/HUF/trust/PIV) | Route rules | MCA-014 | Yes | No | No | Yes |
| Voting rights vs shareholding split | 10% on voting/dividend rights | MCA-014 | Yes | **Yes** | No | Later |
| Date of ownership changes | 30-day clocks | MCA-014, MCA-026 | Yes | No | **Yes** | Event log |
| Foreign shareholders/beneficial owners | Cross-border look-through | MCA-014 | Yes | No | No | Later |
