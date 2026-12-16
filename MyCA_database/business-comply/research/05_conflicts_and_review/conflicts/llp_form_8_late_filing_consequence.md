# Conflict: Consequence of late filing of LLP Form 8 (Statement of Account & Solvency)

**Status: UNRESOLVED**

**Logged:** 2026-09-22, during Batch 1 rule extraction (`research/04_rules/llp/PROC-LLP-001.json`). The parallel question for Form 11 is already logged as `llp_form_11_late_filing_consequence.md`; this file records the same unresolved structure for Form 8, where the two positions come from two different research files.

**Procedures affected:** `PROC-LLP-001` (Form 8), `PROC-AUDIT-002` (LLP Audit — which carries the s.34 penalty text).

## The question

What monetary consequence attaches to a late Form 8 — an uncapped ₹100/day additional fee, a capped statutory penalty under s.34(5), or both?

## Source A — secondary sources (PROC-LLP-001)

`02_procedures/llp/LLP-Form-8-Statement-of-Account-Solvency.md` §Penalties / Consequences: "₹100/day, uncapped per sources"; `02_extracted_knowledge/llp/llp_form_8_statement_of_account_solvency.md` §Fees & late consequences: "Additional fee ₹100 per day of delay until filed (#2, #3), reported as uncapped. Statutory penalty provisions of s.34(3)–(4) not opened."

## Source B — bare-Act mirror (PROC-AUDIT-002)

`02_extracted_knowledge/llp/llp_audit.md` §Penalties, from LLP Act s.34(5) as opened on IndianKanoon: failure to comply with s.34(3) → "₹100/day, capped **₹1,00,000** (LLP) / **₹50,000** (per designated partner)".

## Nature of the conflict

Possibly complementary (a Rules-based additional filing fee, plus an Act-based adjudicated penalty) — exactly the unresolved structure already logged for Form 11. Not confirmed. The bare-Act mirror's currency against the LLP (Amendment) Act 2021 was not checked.

## Dates / which is newer

Undated sources. The LLP (Amendment) Act 2021 / Rules 2022 postdate the original Act and may have changed both the penalty structure and the fee rules.

## Official clarification

Not located. Required: current s.34(5) (as amended) and the MCA LLP fee rules.

## How the rule dataset handles it

Both amounts are encoded as separate penalty objects with confidence `REQUIRES_VERIFICATION`, each linked to this file. Neither is presented as the settled consequence, and they are not summed.

## Professional verification

Yes — CS/lawyer confirmation before any late-filing amount is shown to a user as definitive.
