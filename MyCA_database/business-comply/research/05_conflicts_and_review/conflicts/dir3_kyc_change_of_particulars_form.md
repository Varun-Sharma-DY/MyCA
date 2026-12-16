# Conflict: Which form reports a mid-cycle change in director KYC particulars?

**Status: UNRESOLVED**

**Logged:** 2026-09-22, during Batch 1 rule extraction (`research/04_rules/mca/PROC-MCA-004.json`). Detected by extraction — both positions already exist in the research layer, in two different research passes of the same procedure.

**Procedure affected:** `PROC-MCA-004` (DIR-3 KYC).

## The question

When a DIN holder's mobile number, email or residential address changes, the change must be reported within 30 days (agreed by all passes). **Which e-form** is used — the full **DIR-3 KYC** e-form, or **DIR-3 KYC-Web**?

## Source A — original research pass (2026-09-11)

- `02_procedures/mca/DIR-3-KYC.md` §HOW — Step-by-Step, step 3: "If particulars have changed … or this is a first-time filing: file the **full DIR-3 KYC form** within 30 days of the change."
- `02_extracted_knowledge/mca/dir3_kyc.md` §The Two Forms — Still Distinct: full DIR-3 KYC "whenever KYC particulars (email, mobile, address) have changed since the last filing"; DIR-3 KYC-WEB for "the routine triennial reconfirmation where no particulars have changed".

## Source B — expansion pass (2026-09-20), secondary sources opened

- Same two files, §Expansion 2026-09-20 → Findings: "Only **DIR-3 KYC-Web**; offline forms discontinued (TaxGuru)"; "change in mobile number, email or residential address → separate **DIR-3 KYC-Web** within 30 days, independent of the cycle (Rule 12A(2), both sources)."

## Nature of the conflict

A form-selection disagreement between two research passes; the 30-day deadline and the obligation itself are not in dispute. The later pass cites the amended Rule 12A(2) via two secondary sources; the earlier pass predates the expansion. The amending notification G.S.R. 943(E) was **not opened** by either pass.

## Which source appears newer

Source B (2026-09-20) is newer and cites the amended Rule. That is suggestive, not conclusive — per `CLAUDE.md` §7 it is not treated as a resolution.

## Official clarification

Not located. Required: G.S.R. 943(E) text (Rule 12A as substituted) and the current MCA V3 form list.

## How the rule dataset handles it

The change-of-particulars obligation applies with its 30-day deadline (agreed). The **form** is left unselected (`form_id: null`) with confidence `REQUIRES_VERIFICATION` and both positions attached.

## Professional verification

Yes — confirm against the notification text before the form name is shown to users as settled.
