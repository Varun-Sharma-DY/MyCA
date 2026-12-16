# Conflict: Income-tax Act, 2025 successor section number for Section 32 (depreciation)

**Status: UNRESOLVED (balance of evidence now leans toward Section 33 — see 2026-09-16 update below; not upgraded to RESOLVED absent a directly-fetched bare-Act confirmation)**

**Logged:** 2026-09-06, during `02_extracted_knowledge/income_tax/depreciation.md` research.

## ⚠️ Update 2026-09-16 — Additional Evidence Found, Leaning Toward Section 33

A new source was found during a subsequent research pass (`PROC-ITAX-012` expansion): TaxTMI — "Comparison of Section 33 'Deduction for depreciation' between the Income-Tax Act, 2025 **(as PASSED)** and the Income-Tax Bill, 2025 (as originally introduced)" (https://www.taxtmi.com/tmi_notes?id=2117). This source is notable because it explicitly frames itself as comparing the **enacted Act ("as passed")** against the earlier Bill draft — a more specific, primary-adjacent framing than the general secondary commentary on either side of this conflict so far. Its content states the provision "retained the same numbering through the legislative process" (i.e., Clause 33 in the Bill → Section 33 in the enacted Act). **This shifts the balance of evidence toward Section 33**, but this single source was itself not independently cross-verified against the actual bare-Act gazette text in this pass, and per this project's established practice, a Tier 4-5 secondary source — however specifically framed — does not by itself upgrade an UNRESOLVED conflict to RESOLVED. Status remains UNRESOLVED; professional/primary-source verification is still required before relying on either number with confidence.

## The question

Under the Income-tax Act, 2025 (governs Tax Year 2026-27 onward), which section number is the successor to **Section 32** of the Income-tax Act, 1961 (depreciation — block of assets, WDV method, rates, 180-day rule, additional depreciation)?

## Source A — Section 33

- eztax.in — page explicitly titled "Section-33: Deduction for depreciation" (https://eztax.in/income-tax-act-2025/section-33) — a dedicated bare-act-style mirror site, the same type of source that reliably confirmed several other section mappings in this project's research (e.g., Section 43B→37 was cross-checked via an analogous eztax.in mirror page).
- taxtmi.com — "Depreciation - (New) Section 33 / (Old) Section 32" (https://www.taxtmi.com/manuals?id=1085) and "Clause 33 vs. Section 32: A Comparative Analysis of Depreciation Provisions" (https://www.taxtmi.com/tmi_notes?id=1474).
- foros.in — "Business Income — Depreciation (Sections 33 & 41)" (https://foros.in/income-tax-act-2025/business-income-depreciation), suggesting Section 33 is the main depreciation-deduction provision (with Section 41 covering a related but distinct sub-topic, not independently confirmed).
- A general WebSearch AI-overview also stated: "Depreciation is governed by Section 33 of Income Tax Act, 2025 ... replacing Section 32 of the old Act."

## Source B — Section 34

- taxguru.in — consistently titled across at least two separate articles: "Depreciation under Income Tax Act 2025: Section 34 Rates & Provisions" (https://taxguru.in/income-tax/depreciation-income-tax-act-2025-section-34-rates-provisions.html), and referenced again in "Income from Business under Income-tax Act, 2025: Sections, ITR Forms & Compliance (AY 2026–27)".
- A separate WebSearch AI-overview (from a different query) stated: "Section 34 of the Income-tax Act, 2025 is the equivalent provision to the old Section 32 ... Section 34 now governs depreciation (including balancing charges and terminal depreciation treatment)."
- Two distinct incometaxindia.gov.in-hosted URL slugs surfaced referencing "Section - 34" (https://www.incometaxindia.gov.in/w/section-34-44 and https://www.incometaxindia.gov.in/w/section-34-31) — though these slugs were not independently opened/verified to confirm they describe *depreciation* specifically rather than a different, coincidentally-numbered "Section 34" (the official portal's URL-slug numbering scheme is not the same as the Act's own section numbering, based on prior experience in this project, so this is not treated as strong independent confirmation of either side).

## Nature of the conflict

This is a direct, repeated, multi-source numbering conflict — not a one-off typo. Both "Section 33" and "Section 34" are asserted as the exact, singular successor to Section 32 across multiple independent secondary sources on each side, with no source acknowledging the other number as even a plausible alternative. One plausible (unconfirmed) reconciling hypothesis: the new Act may split what was Section 32 into a *deduction-computation* provision (Section 33) and a related *definitions/block-of-assets-mechanics or balancing-charge* provision (Section 34) — consistent with foros.in's phrasing "Sections 33 & 41" implying depreciation-adjacent content spans more than one section — but this hypothesis was not independently verified against primary text in this pass and should not be assumed correct.

## Dates

Both sets of sources describe the same current regime (Income-tax Act, 2025, effective 1 April 2026, Tax Year 2026-27 onward). No version/date distinction separates the two claims.

## Which source appears newer

Indeterminate — both sides' sources were surfaced in searches run on the same day (2026-09-06) with no publication-date distinction available.

## Whether an official clarification exists

Not checked in this pass. Resolution requires pulling the enacted Income-tax Act, 2025 bare-act text (or an official incometaxindia.gov.in section-by-section index confirmed to reflect the new Act, not a legacy 1961-Act URL) directly, rather than relying further on secondary summaries.

## Whether professional verification is required

**Yes.** This is a foundational fact for the entire Depreciation procedure (`02_procedures/income_tax/Depreciation.md`) and materially affects any Tax-Year-2026-27-onward automation or user-facing citation MyCA produces. Flagged `REQUIRES VERIFICATION` in `02_extracted_knowledge/income_tax/depreciation.md` and `02_procedures/income_tax/Depreciation.md` rather than asserting either number as settled. Do not encode into `01_applicability/` or `04_rules/` until resolved against the primary enacted-Act text.
