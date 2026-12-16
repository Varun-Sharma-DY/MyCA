# HUF Partition (Section 171 Recognition) — Extracted Knowledge

Sources: `../../01_raw_sources/other/huf_partition/SOURCES.md` ([#]). Procedure `PROC-CLOSURE-003`. Confidence: **SUPPORTED** for s.171 of the 1961 Act (full text opened); **PARTIALLY VERIFIED** for the Income-tax Act 2025 successor provision (secondary summary only).

## What it is
The income-tax-law mechanism by which a Hindu Undivided Family (HUF), previously assessed as undivided, obtains **recognition of its partition** for tax purposes — governed by s.171 of the Income-tax Act 1961 (Clause 315 in the 2025 Act, per secondary summary). This is distinct from, and downstream of, the substantive Hindu-law act of partition itself (not researched here).

## CURRENT RULE — s.171, Income-tax Act 1961 [1]
- **Deemed continuance (s.171(1)):** a family hitherto assessed as undivided is **deemed to continue** as an HUF for tax purposes, **except and insofar as** a finding of partition has been recorded under this section.
- **Claim and inquiry (s.171(2)–(3)):** when a member claims, at assessment (s.143/s.144), that a total or partial partition has occurred, the Assessing Officer must **inquire** after notifying all family members, then **record a finding** on whether a total or partial partition occurred and, if so, its date.
- **Partition during the previous year (s.171(4)):** if the finding is that partition occurred **during** the relevant previous year, the family's total income up to the partition date is assessed **as if no partition had occurred**, and each member/group is jointly and severally liable (in addition to their own separate tax liability) for the tax on that income.
- **Partition after the previous year (s.171(5)):** if partition occurred **after** the previous year's expiry, the previous year's total income is assessed as if no partition occurred, with the same joint-and-several-liability rule applying.
- **Post-assessment discovery (s.171(6)):** if the AO discovers, after completing the HUF's assessment, that a partition had already occurred, the AO proceeds to recover the tax from every person who was a member before the partition, each jointly and severally liable.
- **Liability computation (s.171(7)):** each member's/group's several liability is computed according to the **portion of joint family property allotted to them** at the partition.
- **Penalty/interest extension (s.171(8)):** the section's provisions apply equally to levy and collection of penalty, interest, fine, or other sums for the pre-partition period.
- **Post-1978 partial partitions disregarded (s.171(9)):** for a **partial** partition occurring **after 31 December 1978**, no claim of partial partition may even be inquired into or found under this section — the family continues to be assessed as if no such partial partition occurred, specifically to prevent tax-avoidance schemes using partial partitions.
- **Definitions (Explanation):** "partition" means, where property admits of physical division, an actual division (mere severance of status is **not** partition); where it doesn't admit of physical division, such division as it admits of. "Partial partition" means a partition partial as to persons, or as to properties, or both.

## HISTORICAL/TRANSITION NOTE — Income-tax Act 2025 [2]
Clause 315 of the Income-tax Act 2025 is reported (secondary source) to carry forward the same substantive scheme — deemed continuance, AO inquiry/finding, joint-and-several liability, and the post-1978 partial-partition disregard — with the several-liability computation integrated into the clause's main body rather than kept in a separate Explanation. **The bare Bill/Act text of Clause 315 was not independently opened this pass** — treat this as `REQUIRES VERIFICATION` before relying on its exact wording, per this project's general Income-tax Act 2025 transition caution.

## Practical process (reconstructed; not a prescribed step-by-step from the section itself)
1. Family effects a **total partition** (the only kind recognised for post-1978 partial partitions per s.171(9)) — actual, physical division of joint family property (or such division as the property admits), not a mere severance of status.
2. At the time of filing the return/assessment for the relevant year, the Karta or a member **claims** the partition before the AO.
3. AO issues notice of inquiry to **all family members**.
4. AO records a **finding** — total or partial partition, and its date.
5. Income up to the partition date is assessed as an undivided HUF; members become jointly and severally liable for that tax, apportioned by the property each received.
6. Post-partition, former members file individually (or as their own new HUFs, where applicable) going forward.

## Interactions
`PROC-ENTFORM-008` (HUF Creation — the formation counterpart); `PROC-ITAX-001`/PROC-ITAX-005-consolidated (HUF income-tax return filing, ongoing); Hindu Succession (Amendment) Act 2005 daughters'-coparcenary implications (substantive Hindu law, not researched here); Registration Act 1908 (a partition deed affecting immovable property is likely a registrable instrument under the general principle sourced for `PROC-ENTFORM-009`, not independently re-verified for partition deeds specifically).

## Consequences
Without a recorded s.171 finding, the family continues to be **assessed as undivided** regardless of the factual/personal-law partition — the central practical consequence: partition has no tax effect until the AO records the finding.

## Professional boundary
The underlying Hindu-law partition (coparcenary rights, daughters' shares post-2005, drafting/registering a partition deed) and the s.171 claim process itself should go to a CA/advocate; this is not a self-service filing.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** whether partition is total or partial; date of partition (before/after 31 Dec 1978, and relative to the relevant previous year); member claim of partition at assessment; property division method (physical division possible or not).
**CONDITIONS:** IF no s.171 finding recorded → family deemed to continue as undivided HUF for tax purposes [1]. IF partition is partial AND occurred after 31 Dec 1978 → AO **cannot** inquire into or record it; family continues assessed as undivided regardless [1]. IF partition (total, or partial pre-1979) occurred during the previous year → income up to partition date assessed as undivided, members jointly/severally liable apportioned by property received [1]. IF partition occurred after the previous year's expiry → that year's income assessed as undivided with the same liability rule [1]. IF AO discovers partition only after completing assessment → recovery proceeds against all pre-partition members, jointly and severally [1].
**OUTPUTS:** HUF-continuance-for-tax flag (independent of factual partition until AO finding); member liability-apportionment basis (property-share-based); escalation flag for the entire process (not self-service).

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Partition type (total/partial) and date | Governs whether s.171 recognition is even possible (post-1978 partial partitions barred) | CLOSURE-003 | Yes | No | **Yes** (date-gated) | At partition event |
| AO finding status (pending/recorded) | Determines current assessment treatment | CLOSURE-003 | Yes | No | No | At partition event |
| Property allotted to each member | Liability apportionment | CLOSURE-003 | Yes | No | No | At partition event |

## Open questions (REQUIRES VERIFICATION)
Bare text of Income-tax Act 2025 Clause 315; registration/stamp-duty requirements for a partition deed (state-specific); Hindu Succession (Amendment) Act 2005 coparcenary implications for the "property allotted" computation; any procedural form (if any) for making the partition claim to the AO, beyond the general assessment-proceeding context.
