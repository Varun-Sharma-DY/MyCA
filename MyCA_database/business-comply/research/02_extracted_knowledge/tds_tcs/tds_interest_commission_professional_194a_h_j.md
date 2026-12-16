# TDS on Interest, Commission/Brokerage & Professional/Technical Fees — Sections 194A/194H/194J — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/tds_interest_commission_professional_194a_h_j/SOURCES.md`. Resolves `../tds_deductor_compliance.md`'s (`PROC-TDS-003`) own flagged `REQUIRES VERIFICATION` items on all three categories.

## ⚠️ Finance Act 2025 Raised All Three Thresholds — Do Not Use Pre-2025 Figures

| Section | Old threshold | **Current threshold (FY 2025-26)** | Rate |
|---|---|---|---|
| **194A** (interest, other than securities/bank-savings) | ₹40,000 / ₹50,000 (senior citizen) | **₹50,000 / ₹1,00,000 (senior citizen)** | **10%** (unchanged) |
| **194H** (commission/brokerage) | ₹15,000 | **₹20,000** | **2%** (reduced from 5%) |
| **194J** (professional/technical fees) | ₹30,000 | **₹50,000** | **10%** (professional) / **2%** (technical) — unchanged |

**This directly resolves the open questions `../tds_deductor_compliance.md` explicitly left flagged** for these three categories, and supersedes any secondary commentary still describing the pre-2025 figures.

## Legal Basis

**Income-tax Act, 1961 — Section 194A**, **Section 194H**, **Section 194J** (all current for AY 2026-27), as amended by the **Finance Act, 2025**. Consolidate into **Section 393**, per `../tds_deductor_compliance.md`'s already-established general framework.

## Section 194J — the Professional-vs-Technical Split (Current)

| Category | Rate | Examples |
|---|---|---|
| **Professional services** | **10%** | Legal, medical, engineering, architecture, accountancy, technical consultancy, interior decoration, and other Section 44AA-notified professions |
| **Technical services** | **2%** | Managerial, technical, or consultancy services **not** amounting to "professional services" in that specific sense, and not construction-related |

**This confirms the same profession taxonomy already established for Section 44AA books-of-account purposes** (`../../income_tax/books_of_account.md`) now also governs the 194J rate split — a direct, useful cross-domain consistency finding, though that file's own profession list was itself flagged as incomplete and is not independently completed here.

## Dependencies on Other Procedures

- **TDS Deductor Compliance** (`../tds_deductor_compliance.md`) — the general Section 393 framework and payment codes this file's rate/threshold currency updates apply to.
- **Books of Account** (`../../income_tax/books_of_account.md`) — the Section 44AA-notified-professions list underlying the 194J split.
- **TDS on Insurance Commission** (`../tds_insurance_194d_194da.md`) — the adjacent Section 194D insurance-commission carve-out from 194H's general commission scope.
- **TDS on Interest on Securities** (`../tds_interest_securities_193.md`) — the adjacent, easily-confused Section 193 provision (interest ON securities, not covered by 194A).

## Professional Escalation

Per `CLAUDE.md` §13:
- Professional-vs-technical-services classification at the margins.
- Section 194A exemption-list applicability (banking companies, cooperative societies, notified bonds).
- Section 194H exclusions (underwriting commission, insurance commission boundary with 194D).

## Sources

See `../../01_raw_sources/tds_tcs/tds_interest_commission_professional_194a_h_j/SOURCES.md` (9 sources: 4 official/T1–T2, 5 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** All three Finance-Act-2025 threshold/rate changes are well-corroborated across 5+ independent rate-chart sources. No conflict logged.

## Open Questions

1. The exact commencement date within FY 2025-26 for these threshold changes (generally cited as "FY 2025-26," not pinned to a specific date).
2. Section 194A's exhaustive exemption list.
3. Section 194H's exhaustive exclusions.
4. The complete Section 44AA-notified-professions list underlying the 194J split (shared open question with `../../income_tax/books_of_account.md`).
