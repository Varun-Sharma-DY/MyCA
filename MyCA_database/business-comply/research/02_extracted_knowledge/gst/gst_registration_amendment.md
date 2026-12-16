# GST Registration Amendment (Form REG-14) — Extracted Knowledge

Research conducted 2026-08-28, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/gst_registration_amendment/SOURCES.md`. Structure follows `../../CLAUDE.md` §10's template.

## ⚠️ The single most important distinction before reading further

**Not every change to a business's details can be made via amendment.** A change in **PAN**, or a change in **business constitution that results in a new PAN** (e.g., proprietorship converting to a partnership or private limited company), **cannot be filed as an amendment at all** — since GSTIN is fundamentally PAN-based, such changes require a **fresh registration**, with ITC transferred via **Form ITC-02** (a related, distinct procedure not independently researched in this pass). Attempting to route a PAN/constitution change through REG-14 is a category error, not merely a more complex amendment.

## Procedure

**GST Registration Amendment** is the mechanism by which a registered person updates previously-furnished registration details — filed electronically in **Form GST REG-14** on the GST Portal. `[4][5]`

## Legal Basis

- **Section 28, CGST Act, 2017** — the amendment requirement itself.
- **Rule 19, CGST Rules, 2017** — form, manner, and timelines. `[4]`

## Applicability — WHO Must Amend, and WHEN

Any registered person whose previously-furnished registration particulars have changed — filing is required **within 15 days of the change occurring**, for both core and non-core fields alike. `[17][18]`

## Core Fields vs. Non-Core Fields — The Central Operational Distinction

### Core fields [officer approval required]
- Legal name of the business (**without** any change in PAN).
- Principal place of business (within the **same state**).
- Additional place(s) of business (within the **same state**).
- Addition or deletion of partners, directors, karta, managing committee members, trustees, CEO, or equivalent. `[8][19]`

### Non-core fields [auto-approved on submission]
- Trade name, mobile number, email address, bank account details, and (per one source, not independently cross-verified — `REQUIRES VERIFICATION`) authorized signatory. `[8][9]`

**Non-core field changes are auto-approved the moment the application is submitted with valid DSC/EVC** — no officer review occurs. `[9]`

## Excluded from Amendment Entirely

- **Change in PAN.**
- **Change in business constitution resulting in a new PAN** (e.g., proprietorship → partnership/company). `[19][25]`

**Remedy for these:** fresh GST registration, with ITC transferred via **Form ITC-02**. `[19]`

## Trigger

Any change to previously-furnished registration particulars.

## Frequency

**Event-driven** — filed whenever a relevant change occurs, not on any periodic cadence.

## Deadline

**Within 15 days of the change occurring.** `[17][18]`

## Prerequisites

Existing valid GST registration.

## Required Information

Depends on the specific field being amended — e.g., new address and supporting proof for a principal-place-of-business change; new partner/director details for a promoter-level change.

## Required Documents

- **Address changes:** proof of the new premises (e.g., rent agreement, ownership document, No Objection Certificate where the premises is not owned by the applicant). `[22]`
- **Promoter/partner/director changes:** identity/address proof of the incoming person, board resolution or equivalent authorization where applicable (not independently detailed to a complete list in this pass).

## Step-by-Step Procedure

High-level only, per this project's established scope boundary:

### Step 1
Identify whether the change is a core field, a non-core field, or an excluded (PAN/constitution) change.

### Step 2
For excluded changes, do not proceed via REG-14 — pursue fresh registration + ITC-02 instead.

### Step 3
For core/non-core changes, file Form GST REG-14 electronically with supporting documents.

### Step 4
Verify via DSC (mandatory for companies/LLPs) or EVC (individuals/proprietors/small businesses). `[26]`

### Step 5 (non-core fields)
Change is auto-approved and reflected immediately upon valid submission.

### Step 6 (core fields)
Jurisdictional officer reviews within **15 working days**; if no action is taken within this window, the amendment is **deemed approved automatically**. `[4][17]`

### Step 7
Approval (or rejection) communicated via SMS/email; the approval order (**Form GST REG-15**) is viewable/downloadable from the taxpayer's dashboard. `[17]`

## Official Portal

GST Portal (gst.gov.in).

## Payment

No fee for filing an amendment (no source in this pass suggested otherwise).

## Verification

DSC or EVC. **Common DSC errors:** DSC not linked to the authorized-signatory profile; DSC/signatory mismatch; expired certificate; PAN-on-DSC not matching PAN-on-GST-registration. **Common EVC issues:** outdated authorized-signatory contact details (old mobile numbers still on file, departed employees still listed as signatories) causing OTP-delivery failure. `[26][28][29][31]`

## Records / Acknowledgement

ARN generated on submission; Form GST REG-15 as the approval-order record for core-field amendments.

## Consequences / Rejection Grounds

For **core-field** amendments, the officer relies entirely on uploaded proof — **blurry images, expired rent agreements, or a missing NOC** are cited as the most common causes of outright rejection. `[22]`

## Special Cases

Addition/deletion of a business's additional place(s) of business (still a core-field change, same-state only — a **change of state** is not addressed by this research and would plausibly require different treatment, e.g., a wholly new state-specific registration, not independently confirmed in this pass — flagged as an open question).

## Common Errors

DSC/EVC verification failures (see above); submitting a PAN/constitution change as an ordinary amendment rather than pursuing fresh registration.

## Professional Escalation

Per `../../CLAUDE.md` §13:
- Any business-constitution change (e.g., proprietorship-to-company conversion) — requires fresh registration and ITC-02 transfer, not a simple amendment, and carries real tax-continuity stakes.
- Any core-field amendment where supporting documentation is contested or ambiguous (e.g., disputed premises ownership).
- Persistent DSC/EVC verification failures blocking a time-sensitive amendment.

## Sources

See `../../01_raw_sources/gst/gst_registration_amendment/SOURCES.md` — 32 sources total (3 official/T1–T2, 29 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict was logged to `../../05_conflicts_and_review/conflicts/` in this pass. The core/non-core field classification, the 15-day filing deadline, the 15-working-day officer-response/deemed-approval window, and the PAN/constitution-change exclusion were all well-corroborated across multiple independent sources. One claim (authorized signatory classified as non-core) flagged `REQUIRES VERIFICATION` rather than asserted as fully confirmed.

## Open Questions

1. **Whether authorized-signatory changes are genuinely non-core (auto-approved)** or receive some level of scrutiny in practice — single-source-leaning claim.
2. **Complete, exhaustive core/non-core field list** — major items well-corroborated, full schema-level list not independently verified.
3. **Change of state (as opposed to address within the same state)** — not addressed in this pass; plausibly requires a different mechanism entirely.
4. **ITC-02's own mechanics** (the form used for ITC transfer upon a PAN/constitution change) — identified as necessary context but not independently researched; a related, distinct procedure.
