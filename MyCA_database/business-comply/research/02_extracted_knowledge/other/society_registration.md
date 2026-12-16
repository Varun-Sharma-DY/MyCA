# Society Registration — Extracted Knowledge

Sources: `../../01_raw_sources/other/society_registration/SOURCES.md` ([#]). Procedure `PROC-ENTFORM-011`. Confidence: **SUPPORTED** (central bare-Act text opened for all cited sections); state-level variation flagged as `REQUIRES VERIFICATION`.

## What it is
Registration of a **society** under the Societies Registration Act 1860 — a central Act still forming the baseline for society registration across most states (many with their own amendment layers), for literary, scientific, charitable and related purposes.

## Eligible purposes (s.20) [7]
Charitable societies; military orphan funds; societies for the promotion of science, literature or the fine arts; for instruction, diffusion of useful knowledge or political education; foundation/maintenance of libraries or reading rooms for general/public use; public museums and galleries of paintings and other works of art; collections of natural history; mechanical and philosophical inventions, instruments or designs.

## Formation and registration (ss.1–3) [2][3][4]
- **Minimum 7 persons** associated for an eligible purpose may form a society by subscribing their names to a **memorandum of association** and filing it with the Registrar [2].
- **Memorandum contents (s.2):** the society's name; its objects; and the names, addresses and occupations of the governors/council/directors/committee or other governing body to whom management is entrusted by the society's rules — filed together with a copy of the rules and regulations [3].
- **Registration (s.3):** on filing the memorandum and certified copy of rules, the Registrar certifies registration under his hand; a fee (historically ₹50, or a smaller fee as the State Government directs) is payable — the operative current fee is **state-specific** and not verified here [4].

## Annual compliance (s.4) [5]
Once every year, **within 14 days** after the day the society's AGM is held (or, absent an AGM rule, in **January**), a list of the governing body's names/addresses/occupations must be filed with the Registrar. (State amendments — e.g., Uttar Pradesh — add countersignature and public-notice procedures for contested lists; not detailed here.)

## Altering objects / amalgamation (s.12) [6]
The governing body may propose to alter, extend or abridge the society's purposes, or amalgamate with another society, by: delivering a written/printed report to every member at least **10 days** before a special meeting convened to consider it; obtaining approval by **3/5ths of members** voting in person or by proxy; and **confirmation** by another 3/5ths vote at a **second special meeting held one month later**.

## Interactions
`PROC-CLOSURE-004` (society dissolution — same Act, ss.13–14); income-tax registration for tax-exempt status (s.12A/12AB → Income-tax Act 2025 s.332, Form 105 — prior-batch research, not repeated here); `PROC-ENTFORM-010` (public charitable trust — an alternative, non-society vehicle for similar charitable purposes).

## Consequences
Non-filing of the annual list (s.4) or failure to register the memorandum properly are not independently quantified with a penalty in the sections opened here — `REQUIRES VERIFICATION` (some states impose a specific penalty/deregistration consequence via their amendment Acts).

## Professional boundary
Drafting the memorandum's object clause and rules/regulations, and structuring the governing body, should involve a lawyer or consultant familiar with the state's Registrar practice; the annual list filing is largely administrative once established.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** number of founding members; purpose category (per s.20 list); state of registration; AGM date (or absence of an AGM rule).
**CONDITIONS:** IF founders ≥7 AND purpose within s.20 list → eligible to register under the Act [2][7]. IF AGM held → annual list due within 14 days of the AGM; IF no AGM rule → annual list due in January [5]. IF governing body wants to alter objects/amalgamate → 10-day notice + 3/5ths vote + confirming 3/5ths vote at a second meeting one month later [6].
**OUTPUTS:** eligibility flag; annual-list compliance-calendar obligation (state-specific fee/date detail pending verification); alteration/amalgamation procedural gate.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Number of founding members | s.1 eligibility (≥7) | ENTFORM-011 | Yes | **Yes** (7) | No | Yes |
| State of registration | Fee, exact Registrar authority, state-amendment variations | ENTFORM-011 | Yes | No | No | Yes |
| AGM date / whether rules provide for an AGM | s.4 annual-list deadline | ENTFORM-011 | Yes | No | No | Yes (annual) |

## Open questions (REQUIRES VERIFICATION)
Current state-specific registration fees (supersede the ₹50 central figure); state amendment Acts' additional procedural requirements (e.g., UP's countersignature/objection process); penalty for non-filing of the annual list; whether any state has replaced the central Act entirely with its own Societies Registration Act (some have, e.g., certain southern states — not catalogued here); the modern-day equivalent forum for "principal Court of original civil jurisdiction" references.
