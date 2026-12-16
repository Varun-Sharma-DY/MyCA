# Conflict: Governing statute for cooperative society Sec. 80P eligibility

**Status: RESOLVED (2026-09-16)**

**Logged:** 2026-08-21, during `00_master/ENTITY_TYPES.md` research pass.

## Resolution (2026-09-16)

**Section 2(19) of the Income-tax Act, 1961 itself** defines "co-operative society" as: *"a co-operative society registered under the Co-operative Societies Act, 1912 (2 of 1912), or under any other law for the time being in force in any State for the registration of co-operative societies."*

This resolves the apparent conflict: Source A ("1912 Act, or similar state regulations") is the accurate, complete rendering of the statutory definition. Source B ("state Acts / Multi-State Act, no mention of 1912") was not describing a different rule — it was simply incomplete, omitting the fact that the 1912 Act remains a valid, current, alternative registration route under Section 2(19)'s own explicit "or." Both are compatible with the actual definition; neither was wrong about a currently-operative route, only Source B under-described it.

**Confirming source**: [IndianKanoon — Section 2(19), Income Tax Act, 1961](https://indiankanoon.org/doc/573298/) (bare-Act mirror, Tier 3-4, directly WebFetched), cross-corroborated by numerous independent secondary sources (5paisa, ClearTax, Aditya Birla Capital, Tax2win, TaxBuddy, Bajaj Finserv, WintWealth, Navi, SAG Infotech) all reciting the identical definition. A direct fetch of the official incometaxindia.gov.in page returned HTTP 403 (a known, recurring access limitation for that domain in this project) — so this resolution rests on a high-confidence bare-Act mirror plus broad secondary corroboration, not a directly-fetched government page. Professional/primary-text confirmation is still advisable before this is relied upon for `04_rules/` generation, per the original logging's caution, but the conflict itself — an apparent disagreement between two sources — is resolved.

**Researched under**: `PROC-ITAX-033` (Co-operative Societies), `01_raw_sources/income_tax/cooperative_societies/SOURCES.md` (2026-09-16 expansion).

---

## Original log (2026-08-21, retained for history)

## The question

Under which statute must a cooperative society be registered for its income to be eligible for Section 80P (Income-tax Act) deductions — and more broadly, which Act governs a given cooperative society's formation in the first place?

## Source A

Multiple secondary (T4) sources summarizing Section 80P describe eligible societies as those "officially registered under the **Co-operative Societies Act, 1912**, or similar state regulations."
- [Navi — Section 80P of the Income Tax Act (T4)](https://navi.com/blog/section-80p-income-tax-act/)

## Source B

Other sources consulted in the same research pass describe Indian cooperative societies generally as governed by **state-level Cooperative Societies Acts** (for single-state operation) or the **Multi-State Cooperative Societies Act, 2002** (for multi-state operation), with no mention of the 1912 Act as a current registration route.
- [IndiaFilings — Co-operative Societies Formation and Taxation (T4)](https://www.indiafilings.com/learn/meaning-formation-co-operative-societies)

## Nature of the conflict

Not necessarily a direct contradiction — the 1912 Act may be the historical central statute that most state Cooperative Societies Acts descend from/replaced, and a society could still be assessed by reference to "the Co-operative Societies Act, 1912, or similar state regulations" as a legal drafting shorthand covering all state variants. But this has **not been confirmed**, and it's equally possible some sources are simply repeating outdated boilerplate without accounting for the fact most states repealed and replaced the 1912 Act decades ago with their own legislation.

## Dates

Both sources are undated in terms of the specific legal provision's currency; neither source was cross-checked against the actual text of Section 80P or a current state Cooperative Societies Act.

## Which source appears newer

Indeterminate — neither source carries a clear "last updated" or "effective as of" date distinguishing them.

## Whether an official clarification exists

Not checked in this pass. The authoritative text of Section 80P of the Income-tax Act (or its Income-tax Act 2025 successor provision) should be pulled directly from incometaxindia.gov.in to resolve this, along with a check of at least one current state Cooperative Societies Act to confirm whether the 1912 Act is still operative anywhere or purely historical.

## Whether professional verification is required

Yes — this affects a tax-deduction eligibility claim (Section 80P) and should not be relied on for `04_rules/` generation until resolved. Flag for CA/tax-professional review once the dedicated `income_tax` and cooperative-structure domain research is done.
