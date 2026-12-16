# HUF Creation (Deed + PAN) — Extracted Knowledge

Sources: `../../01_raw_sources/other/huf_creation/SOURCES.md` ([#]). Procedure `PROC-ENTFORM-008`. Confidence: **PARTIALLY VERIFIED** (one commentary opened; statute/personal-law texts not opened).

## What it is
A Hindu Undivided Family is a **"person"** under s.2(31) of the Income-tax Act 1961 and a **separate assessee** [1][2]. It is not created by any government registration: it arises by personal law from a family of lineal descendants of a common ancestor (including wives and unmarried daughters) [2]. "Creation" for compliance purposes means the steps that give the HUF a tax identity: **deed → PAN → bank account**.

## Steps (as reported)
1. **HUF deed** naming the Karta, coparceners, personal details, date of formation, corpus amount and its source [1][2] (deed as legal-form practice; mandatory status unverified).
2. **PAN application (Form 49A)** signed by the **Karta on behalf of the HUF**, with Karta's ID/address proof and the HUF deed; an **affidavit** stating the name, father's name and address of every coparcener existing on the application date is required [1][2].
3. **Bank account** in the HUF's name; all HUF income/investments/expenses routed through it (recommended) [1][2].
4. Begin operations; file the HUF's return (ITR-2 or ITR-3, not ITR-1) [1] — see `PROC-ITAX-001`.

## Corpus and anti-avoidance
- Tax benefits depend on the corpus coming from **ancestral property or gifts from non-members** [1]. Property transferred by a member out of self-acquired property: income is **clubbed** with the transferor (s.64(2)) [1]. Gifts from relatives are tax-free as capital but income from them can be clubbed [1].

## Tax profile (AY 2026-27, 1961 Act)
Separate basic exemption; independent ₹1.5 lakh s.80C limit and s.24(b) (old regime); **no s.87A rebate** for HUFs [1]. Income-tax Act 2025 (Tax Year 2026-27+) equivalents not researched.

## Partition
Only **total partition** is recognised (s.171, post-1978 rules) [1]; procedure in `PROC-CLOSURE-003` (NOT STARTED).

## Interactions
PAN (`PROC-PAN-001`), individual/HUF ITR (`PROC-ITAX-001`), clubbing/succession (`PROC-ITAX-039`), bank KYC. Whether an HUF can register for GST/Udyam/other business registrations and how HUF-run businesses are classified are outside this pass.

## Professional boundary
Deed drafting, coparcenary/personal-law questions (daughters' coparcenary rights, corpus contribution, partition) and clubbing planning → advocate/CA.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** family members and relationships; Karta; coparceners (names, fathers' names, addresses); HUF deed date; corpus source; PAN status; bank account; income sources; transfers from members.
**CONDITIONS:** IF family of lineal descendants chooses to form an HUF tax identity → deed + PAN (Form 49A by Karta with coparcener affidavit) [1]. IF income arises from property transferred by a member out of self-acquired property → clubbed to transferor (s.64(2)) [1]. IF HUF files a return → ITR-2/ITR-3 [1]. IF HUF → no s.87A rebate [1]. IF partition → total only recognised [1].
**OUTPUTS:** HUF PAN (Form 49A); bank account; return-form selection; clubbing flag; escalation for corpus/gift structuring and partition.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Whether the taxpayer/business is an HUF or Karta of an HUF | Entity type and PAN | ENTFORM-008, PAN-001, ITAX-001 | Yes | No | No | Yes |
| HUF PAN and coparcener list | Filing, KYC | ENTFORM-008, PAN-001 | Yes | No | No | Yes |
| Corpus source and transfers from members | s.64(2) clubbing | ENTFORM-008, ITAX-039 | Yes | No | **Yes** | Later |
| HUF-owned business/assets/investments | Income mapping | ENTFORM-008, ITAX-001 | Yes | No | No | Later |

## Open questions (REQUIRES VERIFICATION)
Statute texts (s.2(31), s.64, s.171 and 2025-Act counterparts); mandatory status of HUF deed; personal-law requirements; HUF registrations for GST/Udyam; treatment of HUF under the Income-tax Rules 2026 PAN forms (form numbers may differ from Form 49A).
