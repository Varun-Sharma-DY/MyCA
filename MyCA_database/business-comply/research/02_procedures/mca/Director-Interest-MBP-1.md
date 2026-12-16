# MCA Director Disclosure of Interest — Section 184 & MBP-1

Built from `../../02_extracted_knowledge/mca/director_interest_related_party.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Private companies: interested directors MAY participate after disclosure. Public companies: they may NOT.

A 5 June 2015 exemption (G.S.R. 464(E)) relaxed Section 184(2) for private companies only. Get this backwards and you either wrongly bar a private-company director from a meeting they're entitled to join, or wrongly let a public-company director vote on a matter that voids the resulting contract.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-021 (new)
- **Procedure name:** Director Disclosure of Interest — Section 184 & MBP-1
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA) — largely a board-level, non-filing obligation.

## WHAT / WHY

The requirement for every director to disclose interests in other companies/firms/entities (MBP-1), and the resulting restriction — full non-participation for public companies, disclosure-then-participate for private companies — on interested directors in board discussions of contracts touching those interests.

## WHEN (Trigger)

At a director's first board meeting; annually at the first board meeting of each financial year; whenever a director's interests change; whenever a specific contract/arrangement implicates a director's disclosed interest.

## WHAT INFORMATION IS REQUIRED

Each director's holdings/roles in other companies, body corporates, firms, and associations of individuals; whether the company is private or public (determines the participation rule); the specific contract/arrangement under board consideration.

## WHAT DOCUMENTS ARE REQUIRED

MBP-1 (interest disclosure); board minutes recording the disclosure and (for public companies) the interested director's non-participation.

## HOW — Step-by-Step

1. Collect MBP-1 from every director at their first meeting, and annually thereafter (or on any change).
2. For each board matter, check whether any director is "concerned or interested" per the 2%-shareholding/promoter/manager/CEO/partner tests.
3. **Public company**: the interested director discloses and does not participate in that agenda item's discussion/vote.
4. **Private company**: the interested director discloses and **may** participate.
5. Record the disclosure and participation/non-participation in the minutes.

## WHERE

Internal board-level process; MBP-1's own ROC-filing status is unresolved (cross-referenced to `Director-KMP-Appointment-Resignation-Changes.md`).

## WHAT HAPPENS AFTER

A properly disclosed and (where required) non-participated-in contract stands; the company's MBP-4 register records it.

## WHAT IF SOMETHING GOES WRONG

- **No disclosure, or a public-company interested director participates anyway**: the contract is **voidable at the company's option**, and the director faces imprisonment up to 1 year or a ₹50,000–₹1,00,000 fine, or both.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Section 184(2) applicability determinations.
- Contract-voidability risk assessment.
- Distinguishing a Section 184 interest from a Section 188 related-party transaction.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| MBP-1 collection/timing tracking | AUTOMATABLE | Given a director roster and meeting calendar. |
| Private-vs-public participation-rule application | AUTOMATABLE | A direct lookup once entity type is known — but the consequence of getting it wrong is severe (voidable contracts), so this should be presented with high confidence only. |
| 2%-shareholding/promoter/manager/CEO/partner interest test | PROFESSIONAL JUDGMENT REQUIRED at the margins | Requires cross-referencing each director's other holdings against each proposed contract's counterparty. |

## MyCA Applicability Connection

### Applicability level

**Board-level, recurring and event-based, with an entity-type-dependent rule branch** — the private/public distinction here has real legal teeth (voidable contracts, imprisonment) rather than being a mere form-selection difference, raising the stakes of getting the branch right compared to most private/public distinctions elsewhere in this domain.

### Genuine gaps discovered

1. **No structure tracks each director's interests in other entities** as first-class data — needed to run the 184(2) test against any specific proposed contract.
2. **No structure branches the participation rule by entity type with appropriate prominence** — given the severity of getting this backwards (a voidable contract, criminal exposure), this deserves more than a quiet lookup table.
3. **Shared MBP-1 ROC-filing-status gap** with `Director-KMP-Appointment-Resignation-Changes.md`, unresolved here.

## Sources

`../../01_raw_sources/mca/director_interest_related_party/SOURCES.md` (12 sources: 5 official/T1–T2, 7 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (5 items).

## Last Verified

- **Last verified date:** 2026-09-13 (initial draft research date — not a verification pass).
- **Source publication/update date:** Private-company exemption dated 5 June 2015, still current.
