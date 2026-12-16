# MCA Maintenance of Statutory Registers & Records — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/mca/statutory_registers_records/SOURCES.md`.

## ⚠️ A Maintenance Obligation, Not a Filing Obligation

Like `../board_general_meetings.md` (researched in this same task), this procedure produces **no routine ROC filing**. The registers are kept at the registered office and produced on inspection or demand. Several are, however, the **source data** for filings documented elsewhere in this domain.

## Legal Basis

**Companies Act, 2013 — Section 88** (register of members/debenture holders, with Rules 3–5 and 15 of the Companies (Management and Administration) Rules, 2014), **Section 85** (register of charges), **Section 170** (register of directors and KMP), **Section 186** (register of loans/guarantees/security/investments), **Section 189** (register of contracts with interested parties), **Section 90(4)** (register of SBOs, via `../sbo_beneficial_ownership_ben.md`).

## The Principal Statutory Registers (Current)

| Register | Section | Form | Feeds which filing (if any) |
|---|---|---|---|
| **Register of Members** | 88(1)(a) | **MGT-1** | Shareholding data for MGT-7/MGT-7A (`../mgt7_annual_return.md`) |
| **Register of Debenture Holders / Other Security Holders** | 88(1)(b) | **MGT-2** | — |
| **Register of Charges** | 85 | **CHG-7** | Mirrors CHG-1/CHG-4 filings (`../charges_creation_satisfaction_chg.md`) |
| **Register of Directors and KMP** (incl. their shareholding) | 170 | — | Underlies DIR-12 data (`../director_kmp_changes.md`) |
| **Register of Loans, Guarantees, Security & Investments** | 186 | **MBP-2** | — |
| **Register of Contracts with Interested Directors** | 189 | **MBP-4** | Linked to MBP-1 disclosures (`../director_kmp_changes.md`) |
| **Register of Significant Beneficial Owners** | 90(4) | **BEN-3** | Mirrors BEN-2 filings (`../sbo_beneficial_ownership_ben.md`) |

**The registers are not a standalone silo — they are the underlying record layer for much of this domain.** MyCA's most useful role here is likely keeping these registers accurate *as a byproduct* of the transactional procedures already researched (allotments, director changes, charge creation, SBO declarations), rather than treating register maintenance as an independent data-entry chore.

## MBP-4's Distinctive Board-Authentication Requirement (Current)

The Register of Contracts with Interested Directors (MBP-4) must be **placed before the next Board meeting and signed by all directors present** — a board-level authentication step none of the other registers carries, and a direct dependency on the meetings calendar in `../board_general_meetings.md`.

## Entry Timing and Authentication (Current)

Entries must be made **within 7 days** of the relevant event (e.g. issuance of a share certificate/receipt), **duly authenticated** by a director, the company secretary, or a person authorised by the Board.

## Penalties — Section 88 (Current)

Failure to maintain the Register of Members: **₹50,000 to ₹3,00,000 on the company**, and **₹25,000 to ₹1,00,000 on each officer in default**. (Penalties for the other registers were not independently catalogued.)

## Scope Limitations — Significant Gaps in This Pass

- **Register contents field-by-field** were not researched — only sections and form numbers are established.
- **Section 94 (place of keeping registers)** — the default registered-office requirement and the conditions for keeping them elsewhere (historically a special resolution plus advance ROC notice in Form MGT-3) — was **not researched**. This is a live question for any company whose records sit with an external professional.
- **Electronic maintenance** of registers, and any conditions attaching, was **not researched** — practically significant given MyCA's likely role.
- **Inspection rights** and **retention periods** were not researched.
- **Whether small companies/OPCs enjoy any relaxation** from the full register set was **not established** — notable because both other procedures researched in this batch (`../board_general_meetings.md`, `../charges_creation_satisfaction_chg.md`) do carry small-entity concessions, so its absence here should not be assumed.

## Dependencies on Other Procedures

- **Charges** (`../charges_creation_satisfaction_chg.md`) — CHG-7.
- **SBO** (`../sbo_beneficial_ownership_ben.md`) — BEN-3.
- **Board/General Meetings** (`../board_general_meetings.md`) — MBP-4's board-signing requirement; minutes books as companion records.
- **Director/KMP Changes** (`../director_kmp_changes.md`) — Section 170 register; MBP-1 disclosures feeding MBP-4.
- **Share Allotment** (`../share_allotment_private_placement_pas.md`) — allotments drive register-of-members entries within the 7-day window.
- **MGT-7/MGT-7A** (`../mgt7_annual_return.md`) — the annual return draws on the register of members.

## Professional Escalation

Per `CLAUDE.md` §13:
- Section 94 compliance where registers are kept away from the registered office.
- MBP-2/MBP-4 content determinations (related-party and Section 186 thresholds).
- Any inspection demand or dispute.

## Sources

See `../../01_raw_sources/mca/statutory_registers_records/SOURCES.md` (13 sources: 7 official/T1–T2, 6 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The register taxonomy (section → form mapping), the 7-day entry rule, and the Section 88 penalty are well-corroborated. Register contents, Section 94, electronic maintenance, retention, and small-entity relaxations are all unresearched. No conflict logged.

## Open Questions

1. **Section 94 — place of keeping registers**, and the MGT-3 procedure for keeping them elsewhere.
2. **Whether registers may be maintained electronically**, and on what conditions.
3. Field-by-field contents of each register.
4. Retention periods under the Companies Act (distinct from the 6-year income-tax period in `../../income_tax/books_of_account.md`).
5. Inspection rights and permissible fees.
6. **Whether any small-company/OPC relaxation exists** — not established either way.
7. SH-1's role in the register framework.
