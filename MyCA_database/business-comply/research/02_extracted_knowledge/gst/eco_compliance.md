# GST Electronic Commerce Operators (ECO) Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/eco_compliance/SOURCES.md`.

## Legal Basis

CGST Act, 2017 — **Section 2(45)** (definition of ECO), **Section 24(x)** (compulsory ECO registration), **Section 9(5)** (ECO as deemed supplier for notified services — cross-referenced in full to `../rcm.md`), **Section 52** (TCS by ECO). **Notification No. 34/2023-CT** (registration-exemption for small goods suppliers via ECO, effective 1 Oct 2023). **Notification No. 15/2024-CT** (TCS rate reduction, effective 10 July 2024).

## Two Fundamentally Different ECO Roles (Task-Required Distinction)

| | ECO as Section 9(5) deemed supplier | ECO as Section 52 TCS collector |
|---|---|---|
| Legal basis | Section 9(5) | Section 52 |
| ECO's role | ECO **itself** is treated as the supplier and pays the **full GST** on the transaction | ECO merely **collects a percentage** of the payment as tax on behalf of the actual (third-party) supplier |
| Applies to | Only **specifically notified services** (cab/radio-taxi transport, hotel/lodging accommodation from unregistered suppliers, housekeeping services from unregistered suppliers — cross-referenced to `../rcm.md`) | **All other** taxable supplies of goods/services made through the platform by third-party suppliers |
| Interaction | **Mutually exclusive** for the same supply — Section 9(5)-notified supplies are **excluded from the Section 52 TCS net-value calculation** entirely, since the ECO is already discharging full GST liability itself; no double taxation/collection | — |

This is the single most important conceptual distinction for MyCA to encode correctly: an "ECO" is not one compliance profile but potentially **two simultaneous, legally distinct roles** operating side-by-side within the same platform, depending on the category of each individual supply flowing through it.

## Section 24(x) — Compulsory Registration for ECOs

Every ECO **must register**, with **no turnover threshold exemption whatsoever** — unlike ordinary suppliers, who register only after crossing a turnover threshold. Registration is required **in each State/UT** where the ECO operates. This is a genuinely universal, business-model-triggered registration requirement, not a financial-threshold-triggered one.

## Section 52 — TCS Mechanics

- **Rate [CURRENT, since 10 July 2024, Notification 15/2024-CT]**: **0.5%** of the net value of taxable supplies (0.25% CGST + 0.25% SGST/UTGST for intra-state; 0.5% IGST for inter-state) — **reduced from the original 1%** rate. `REQUIRES VERIFICATION` on Notification 15/2024-CT's exact primary text.
- **"Net value of taxable supplies"**: the aggregate value of taxable supplies (excluding supplies where the ECO itself is liable under Section 9(5), and excluding supplies returned/cancelled) made through the ECO by other suppliers.
- **TCS is deposited by the ECO**, then matched against the corresponding supplier's own GSTR-1 outward-supply reporting.
- **TCS credit flow to the supplier**: once matched (or accepted by the supplier via the "TDS/TCS Credit Received" statement on the GST Portal), the collected amount is credited to the **supplier's own Electronic Cash Ledger** — a distinct workflow the supplier must actively engage with, not an automatic pass-through.
- **Mismatch handling**: if GSTR-8 (ECO) and GSTR-1 (supplier) values don't match, discrepancies are communicated to both parties; if unrectified within the prescribed time, the difference is **added to the supplier's own output tax liability**, with interest — making TCS mismatch a genuine downstream risk for the underlying seller, not just an ECO-side administrative matter.
- **No TCS on exempt-person supplies**: the ECO does not collect TCS on supplies made by persons exempt from TCS (though such supplies must still be reported in GSTR-8).

## Supplier-Side Registration: The Notification 34/2023-CT Exemption

Small **goods** suppliers (not services) selling through an ECO can avoid full GST registration via an **enrollment-ID mechanism** (not a full GSTIN) if **all** of the following conditions are met: (a) supplies made through the ECO in only **one** State/UT; (b) **no inter-state supply**; (c) PAN held under the Income Tax Act; (d) PAN declared on the common portal along with business address and State/UT, **before** making such supplies. This exemption sits **on top of**, not instead of, the general small-business turnover threshold — a supplier already below the ordinary ₹40 lakh/₹20 lakh registration threshold benefits from this specifically for the ECO-channel-sales scenario. **Composition dealers** may also sell goods (not services) via an ECO (Finance Act 2023 amendment to Section 10, cross-referenced to `../composition_scheme.md`) — but the ECO must still collect TCS on their supplies (composition status does not exempt a supplier from being TCS-collected-upon, even though it exempts them from certain other obligations).

## Ordinary Supplier vs. ECO Obligations (Task-Required Distinction)

| | Ordinary supplier selling through an ECO | The ECO itself |
|---|---|---|
| Registration | Normal threshold rules apply, **except** the Notification 34/2023-CT goods-only enrollment relief | Compulsory, Section 24(x), no threshold |
| TCS | **Subject to** TCS being collected on their sales by the ECO | **Must collect and deposit** TCS |
| Return | GSTR-1/GSTR-3B (or CMP-08/GSTR-4 if composition) as normal | **GSTR-8** (cross-referenced to `../gstr_8.md`, not duplicated) |
| ITC | Claims ITC normally, including TCS credit once matched/accepted | N/A for TCS itself (TCS is not the ECO's own ITC) |

## Dependencies on Other GST Procedures

- **GSTR-8** (`../gstr_8.md`) — the ECO's own return-filing mechanics (deadline, form structure, late fee) are fully documented there; this file covers only the surrounding compliance framework.
- **RCM** (`../rcm.md`) — Section 9(5)'s notified-service categories are documented there in full.
- **GST Composition Scheme** (`../composition_scheme.md`) — composition dealers' ECO-channel eligibility.
- **GST Registration** (`../gst_registration.md`) — Section 24(x)'s compulsory-registration category is one of several Section 24 compulsory-registration triggers documented at the general registration level.
- **GST ITC** (`../itc.md`) — the supplier's eventual use of matched TCS credit in the Electronic Cash Ledger.

## Professional Escalation

Per `CLAUDE.md` §13:
- Classifying whether a specific service falls within Section 9(5)'s notified categories (vs. ordinary Section 52 TCS treatment) can be genuinely fact-specific for platforms offering mixed/novel service categories.
- Resolving a GSTR-8-vs-GSTR-1 mismatch that has escalated to an added-output-tax-liability notice.
- Multi-state ECO registration strategy and compliance coordination.

## Sources

See `../../01_raw_sources/gst/eco_compliance/SOURCES.md` (32 sources: 10 official/T1–T2, 22 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Core Section 9(5)/52/24(x) framework and the Notification 34/2023-CT enrollment exemption are well-corroborated. No conflict logged.

## Open Questions

1. Notification 15/2024-CT's exact primary text (1%-to-0.5% TCS rate reduction) — not independently fetched — `REQUIRES VERIFICATION`.
2. The complete, precise Notification 34/2023-CT four-condition test — assembled from secondary aggregation — `REQUIRES VERIFICATION`.
3. TCS refund mechanics for excess TCS collected/deposited — not independently, deeply researched; conceptually cross-referenced to `../gst_refunds.md` but not confirmed as identical mechanics.
4. Whether any further TCS rate or Section 9(5) category changes have occurred closer to this research date (2026-09-03) than the sources found — not exhaustively checked.
