# MCA Increase/Alteration of Share Capital (Form SH-7)

Built from `../../02_extracted_knowledge/mca/share_capital_increase_sh7.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-012 (new)
- **Procedure name:** Increase/Alteration of Share Capital (Form SH-7)
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA) / Registrar of Companies (ROC).

## WHAT / WHY

The process of increasing a company's authorized share capital (or otherwise altering its share-capital structure — sub-division, consolidation, conversion to stock, cancellation of unissued shares) via ordinary resolution, notified to the ROC via Form SH-7.

## WHEN (Trigger)

A company's need to raise its authorized-capital ceiling (often as a precondition to a planned share allotment) or otherwise restructure its existing share capital.

## WHAT INFORMATION IS REQUIRED

Current authorized capital; proposed new authorized capital; AOA authorization confirmation; resolution type obtained.

## WHAT DOCUMENTS ARE REQUIRED

Certified ordinary (or special, where AOA-required) resolution; altered MOA capital clause; Form SH-7.

## HOW — Step-by-Step

1. Confirm the AOA authorizes a capital increase by ordinary resolution.
2. Pass the resolution.
3. File Form SH-7 within 30 days of the resolution.
4. Pay the applicable fee (₹75 per ₹10,000 of increase above ₹1 crore authorized capital, capped at ₹2.5 crore).
5. If a share allotment is planned against the increased capital, proceed to `Share-Allotment-Private-Placement-PAS.md`.

## WHERE

MCA V3 portal (mca.gov.in).

## WHAT HAPPENS AFTER

The company's authorized capital ceiling is updated in the MCA record, enabling (but not itself constituting) any planned share issuance.

## WHAT IF SOMETHING GOES WRONG

- **Late SH-7 filing**: ₹500/day penalty under Section 64(2), capped at ₹5 lakh (company) / ₹1 lakh (per officer).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Determining whether ordinary or special resolution applies in a specific company's case.
- Structuring a capital increase alongside a planned allotment.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| SH-7 due-date tracking (30 days from resolution) | AUTOMATABLE | Given the resolution date. |
| Fee computation | AUTOMATABLE | Given the increase amount and the confirmed above-₹1-crore slab (below-₹1-crore slabs not exhaustively confirmed). |
| Resolution-type determination (ordinary vs. special) | PROFESSIONAL JUDGMENT REQUIRED | AOA-dependent. |

## MyCA Applicability Connection

### Applicability level

**Entity-level, event-based, frequently a precondition step for a separately-tracked allotment event** — this procedure's completion is often not the end goal but an enabling step for `Share-Allotment-Private-Placement-PAS.md`.

### Genuine gaps discovered

1. **No structure links an SH-7 capital increase to a subsequent planned PAS-3 allotment** as a two-step workflow.
2. **No structure tracks the below-₹1-crore fee slab table**, given it was not exhaustively confirmed in this pass.

## Sources

`../../01_raw_sources/mca/share_capital_increase_sh7/SOURCES.md` (8 sources: 4 official/T1–T2, 4 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** MCA V2 portal discontinued 18 June 2025; all filings now V3-only.

## Expansion 2026-09-20 — Authorised capital vs issued/subscribed/paid-up; s.61 alteration types; sequencing with allotment; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

Sources this pass (CAIRR reproductions, opened): s.61 and search extracts for s.64/SH-7 (form located; not opened). Answers open question 2 partly and 4 (sequencing) at the statute level; fee slabs and stamp duty remain open.

### Findings
- **Concepts kept distinct:** *authorised (nominal) capital* is the maximum share capital stated in the MOA capital clause; *issued/subscribed/paid-up* capital are what has actually been offered, taken and paid — an allotment (see `Share-Allotment-Private-Placement-PAS.md`) cannot exceed the authorised capital, so an increase must be registered **before** the allotment that needs it.
- **s.61(1) powers** (subject to the articles and a general-meeting resolution — an **ordinary resolution** unless the articles require more): (a) **increase authorised capital**; (b) consolidate and divide into larger shares, or (c) convert fully paid shares into stock and back, (d) sub-divide shares (same proportion of paid/unpaid), (e) **cancel unissued shares** (not taken or agreed to be taken). Consolidation/division that changes voting percentages needs **NCLT approval** (per the reproduction, with NCLT Rule 71 documents: capital structure, three years' audited balance sheets, shareholder resolutions).
- **s.61(2):** cancellation of unissued shares is **not a reduction of share capital**. Genuine reduction (s.66, Tribunal) is not covered here → `REQUIRES VERIFICATION`/unresearched.
- **Articles requirement:** the power exists only where the articles authorise it; if they do not, the articles must first be altered by special resolution (s.14, see `MOA-AOA-Alteration.md`).
- **Notice to Registrar (s.64):** alteration under s.61(1) is notified in **Form SH-7 within 30 days** of the alteration (search extract; form at CAIRR not opened), accompanied by the altered MOA (capital clause); MGT-14 if a special resolution was needed.
- **Approvals:** board approves the proposal and calls the meeting; members approve by ordinary resolution (articles permitting); no Central Government approval for a plain increase.
- **Fees/stamp duty:** ROC fee slabs by authorised capital and state stamp duty are **not confirmed** (existing open question 1).
- **Pending law:** Corporate Laws (Amendment) Bill 2026 (JPC report tabled 3 Aug 2026; not law) widens "small company" limits (paid-up capital ₹20 crore from ₹10 crore) — indirect effect on fee tiers only if enacted.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** current authorised, issued, subscribed, paid-up capital; share classes; articles' capital clause and authorisation; proposed authorised capital; type of alteration (increase/consolidation/sub-division/stock/cancellation); voting impact of consolidation; resolution date; company type; State; planned allotments and their amounts.
**CONDITIONS:** IF proposed issue/allotment > headroom (authorised − issued) → capital increase must precede allotment. IF articles authorise increase → ordinary resolution suffices; ELSE alter articles first (special resolution). IF consolidation/division changes voting percentages → NCLT approval. IF cancellation of unissued shares → not a reduction (s.61(2)). IF alteration effected → SH-7 within 30 days (s.64).
**OUTPUTS:** resolution type; SH-7 and deadline (30 days); MGT-14 (if special resolution); altered MOA; fee (unverified) and stamp duty (state); sequencing warning before PAS-3; escalation for NCLT and reductions.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Authorised/issued/subscribed/paid-up capital and share classes | Headroom test | MCA-012, MCA-013, MCA-002 | Yes | **Yes** | No | Yes (cap-table) |
| Articles' capital clause and authorisation | Resolution type | MCA-012, MCA-011 | Yes | No | No | Later |
| Planned allotments (amount, date, route) | Sequencing | MCA-012, MCA-013 | Yes | **Yes** | **Yes** | Event log |
| Date of capital alterations | 30-day clock | MCA-012 | Yes | No | **Yes** | Event log |
| State of registered office (stamp duty) | Cost | MCA-012 | Yes | No | No | Yes |
