# MCA Significant Beneficial Ownership (SBO) — BEN-1 / BEN-2 / BEN-3 / BEN-4 — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/mca/sbo_beneficial_ownership_ben/SOURCES.md`.

## Legal Basis

**Companies Act, 2013 — Section 90** (register of significant beneficial owners), read with the **Companies (Significant Beneficial Owners) Rules, 2018**, as amended by the **Companies (Significant Beneficial Owners) Amendment Rules, 2024** (effective **15 July 2024**, which revised the BEN-2 form format).

## The Four-Form Framework (Current) — a Two-Party Obligation

| Form | Filed/maintained by | Direction | Purpose |
|---|---|---|---|
| **BEN-1** | The **individual SBO** | Individual → Company | Declaration of significant beneficial ownership |
| **BEN-2** | The **reporting company** | Company → ROC | Onward return, **within 30 days of receiving a BEN-1** |
| **BEN-3** | The **reporting company** | Internal register | Register of SBOs, kept at the registered office (Section 90(4)) |
| **BEN-4** | The **reporting company** | Company → member | Notice seeking SBO information from a member believed to be, or to have knowledge of, an SBO |

**This is a genuinely two-party compliance chain**: the company cannot file BEN-2 until an individual files BEN-1 with it, and BEN-4 is the company's statutory tool for compelling that information when a member does not volunteer it. MyCA should model the company's BEN-2 obligation as **conditional on an upstream third-party act it does not control** — structurally similar to the auditor-files-ADT-3 pattern in `../auditor_appointment_resignation_adt.md`, but inverted (here the third party feeds the company, rather than filing directly with the ROC).

## The 10% Threshold and the Aggregation Rule (Current)

- An individual is an SBO where their holding reaches **10% or more** of the reporting company.
- **Aggregation rule**: an individual holding **below** 10% alone can **still** be an SBO where, aggregated with the holdings of other individuals **acting together**, the combined holding reaches 10% or more.

**The aggregation rule is the practical trap**: a naive "does any single person hold ≥10%?" test will under-identify SBOs. MyCA must not implement the threshold as a simple per-individual comparison.

## ⚠️ The Look-Through Rules Were NOT Researched — the Central Scope Gap of This File

SBO status turns on **indirect** holdings across four distinct limbs — shares, voting rights, rights to dividend/distributions, and "significant influence or control" — each with its own look-through mechanics for intermediate body corporates, HUFs, partnerships, and trusts, plus the "majority stake" and "acting together" concepts. **None of these were exhaustively researched in this pass.** Only the headline 10% figure and the aggregation rule are confirmed. **In practice, SBO determination turns almost entirely on those look-through rules, not on the headline percentage** — so this file should be treated as establishing the *filing framework* only, not as sufficient basis for determining *whether* a given individual is an SBO.

## Penalties (Current)

**₹1 lakh on the company**; **₹25,000 on each officer in default**. Separately, late BEN-2 filing attracts standard MCA additional fees (an illustrative slab was cited by a single source and is not independently corroborated).

## Distinguished from Section 89 / MGT-6 (Adjacent, Not Researched)

Section 89 (declaration of beneficial interest in shares, via Forms MGT-4/MGT-5/MGT-6) is a **separate and older regime** concerning the registered-vs-beneficial owner of *specific shares*. It was amended alongside BEN-2 in the same July 2024 package, but is a **different obligation** and was **not researched here**. MyCA must not conflate Section 89/MGT-6 with Section 90/BEN-2.

## Dependencies on Other Procedures

- **Statutory Registers & Records** (`../statutory_registers_records.md`, researched in this same task) — BEN-3 is one of the statutory registers that file catalogues.
- **MGT-7/MGT-7A** (`../mgt7_annual_return.md`) — the annual return captures shareholding-pattern data conceptually adjacent to SBO data.
- **Share Allotment/Private Placement** (`../share_allotment_private_placement_pas.md`) — a new allotment can change holding percentages and thereby create or extinguish SBO status, a trigger relationship not independently researched.

## Professional Escalation

Per `CLAUDE.md` §13:
- **Any SBO determination itself** — given the unresearched look-through rules, this should be treated as professional-judgment territory by default, not automated.
- "Acting together" determinations for the aggregation rule.
- Exemption applicability (mutual funds/AIFs/government holdings etc., not confirmed current here).

## Sources

See `../../01_raw_sources/mca/sbo_beneficial_ownership_ben/SOURCES.md` (10 sources: 6 official/T1–T2, 4 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The four-form framework, the 30-day BEN-2 deadline, the 10% threshold with aggregation, and the July 2024 form revision are well-corroborated. **The substantive SBO-determination (look-through) rules were not researched at all** — the dominant limitation of this file. No conflict logged.

## Open Questions

1. **The complete indirect-holding/look-through rules** (shares, voting rights, distribution rights, significant influence or control; majority stake; acting together) — the highest-priority gap, and the part that actually determines SBO status.
2. The current exemption list (IEPF, government holdings, SEBI-registered vehicles, etc.).
3. Whether BEN-2 carries any periodic/annual re-confirmation obligation, or is purely event-driven.
4. The precise BEN-2 additional-fee slab.
5. Section 89/MGT-4/MGT-5/MGT-6 — the adjacent, distinct beneficial-interest regime.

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
