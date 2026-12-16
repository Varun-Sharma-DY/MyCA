# Income Tax TDS on Interest on Securities (Section 193) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/tds_interest_securities_193/SOURCES.md`. Governing-law context cross-referenced from `../tds_deductor_compliance.md`, which only covers Section 194A (interest **other than** securities) — a distinct provision from this file's Section 193.

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)**: Section 193 — TDS on interest on securities.
- **Income-tax Act, 2025**: **Section 393(1), Table Sl. No. 5(i)** (confirmed successor). A related **Section 393(4), Table Sl. No. 6** sub-provision exists but was not independently reconciled in this pass.

## Core Rule (Current)

Any person paying **interest on securities** to a **resident** deducts TDS at **10%**, at the earlier of crediting the payee's account or actual payment. **Budget 2025 introduced a ₹10,000 threshold** — no TDS if the interest paid/credited in the financial year stays below this limit. **20% TDS** applies if the recipient has not furnished a valid PAN, consistent with the general Section 206AA/397(2) no-PAN floor already documented in `../interest_penalties_defaults.md`.

## Distinguishing Section 193 from Section 194A (Task-Required, Central to This File's Purpose)

| | Section 193 (this file) | Section 194A (`../tds_deductor_compliance.md`) |
|---|---|---|
| Scope | Interest **on securities** (debentures, bonds, government securities) | Interest **other than** securities and bank savings interest |
| 2025-Act mapping | **Section 393(1), Sl. No. 5(i)** | Section 393 (general, specific Sl. No. not confirmed in that file) |
| Threshold | ₹10,000 (Budget 2025) | Not independently confirmed in `../tds_deductor_compliance.md` — flagged `REQUIRES VERIFICATION` there |

These provisions are commonly confused because both concern "interest" — MyCA's data model should treat them as **distinct categories keyed to the underlying instrument type** (security vs. non-security debt/deposit), not a single generic "interest TDS" rule.

## The Unresolved Section 393(4)/Sl. No. 6 Sub-Provision

A comparative source (TaxTMI) identifies both **Section 393(1) Sl. No. 5(i)** and a further **Section 393(4) Sl. No. 6** as relevant to the "evolution" of Section 193 into the new Act. **This relationship was not independently, deeply reconciled** — it may represent a government-securities-specific exemption, a distinct interest-on-securities sub-category, or something unrelated. Flagged as an open question rather than guessed at.

## Dependencies on Other Procedures

- **TDS Deductor Compliance** (`../tds_deductor_compliance.md`) — the adjacent, easily-confused Section 194A (non-securities interest) category.
- **TDS on Dividend** (`../tds_dividend_194.md`, researched in this same task) — another commonly-confused "investment income" TDS category.
- **Interest, Penalties, Defaults & Notices for TDS/TCS** (`../interest_penalties_defaults.md`) — the general no-PAN escalation and default-consequence framework.

## Professional Escalation

Per `CLAUDE.md` §13:
- Classifying a specific instrument as a "security" for Section 193 purposes versus a general deposit/loan for Section 194A purposes.
- Any Section 393(4)/Sl. No. 6 sub-provision application.

## Sources

See `../../01_raw_sources/tds_tcs/tds_interest_securities_193/SOURCES.md` (12 sources: 5 official/T1–T2, 7 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 393(1) Sl. No. 5(i) mapping is directly confirmed by name in a dedicated source. The Section 393(4)/Sl. No. 6 relationship and the complete exemption list were not independently reconciled. No conflict logged.

## Open Questions

1. The relationship between Section 393(1) Sl. No. 5(i) and Section 393(4) Sl. No. 6.
2. The complete Section 193 exemption list (government securities, demat-route interest, specified debenture limits).
3. Whether the ₹10,000 threshold applies per-issuer or in aggregate.
4. Overlapping edge cases between Section 193 and Section 194A for hybrid/convertible instruments.
