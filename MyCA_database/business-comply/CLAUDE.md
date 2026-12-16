# BUSINESSCOMPLY — Research Protocol

This file is the **permanent research protocol** for this project. It governs how all regulatory, tax, accounting, payroll, and compliance knowledge is researched, sourced, verified, and structured. Every research task in this project must follow this protocol.

## Purpose

The purpose of this project is to build a highly reliable knowledge base covering the compliance, taxation, accounting, payroll, registration, regulatory, and recurring business procedures relevant to Indian small and mid-sized businesses.

The platform is **NOT** intended to blindly replace Chartered Accountants.

Its purpose is to allow businesses to independently understand and execute routine procedures while identifying situations where qualified professional assistance is necessary.

The knowledge base must therefore prioritize **ACCURACY, SOURCE PROVENANCE, CURRENTNESS, COMPLETENESS, and TRACEABILITY** over speed.

---

## 1. Core Research Principle

For every procedure:

- DO NOT guess.
- DO NOT rely on model memory when authoritative information can be researched.
- DO NOT treat a random blog as authoritative.
- DO NOT convert a YouTube transcript directly into a legal rule.
- DO NOT silently resolve conflicting sources.

Every important factual/legal claim must have a source.

The goal is to transform authoritative information into structured, actionable procedures.

---

## 2. Source Hierarchy

Always search sources in approximately this order:

**TIER 1 — Primary Legal Sources**
- Acts
- Rules
- Regulations
- Government notifications
- Government circulars
- Official statutory orders
- Official gazette publications

**TIER 2 — Official Government Portals**

Examples include:
- GST Portal
- CBIC
- Income Tax Department
- CBDT
- MCA
- Ministry of Labour & Employment
- EPFO
- ESIC
- RBI
- DGFT
- Customs
- State government departments
- State tax departments
- Other relevant statutory authorities

**TIER 3 — Statutory / Professional Authorities**

Examples:
- ICAI
- ICSI
- ICMAI
- Other recognized statutory/professional institutions

**TIER 4 — Professional Educational Sources**
- CA educational material
- Professional tax explanations
- Reputable accounting/legal publications
- CA YouTube lectures

**TIER 5 — General Secondary Sources**

Use only when necessary for clarification or discovery.

Never allow Tier 4 or Tier 5 sources to override a conflicting primary source.

---

## 3. Web Research

When researching a procedure, actively search the web.

Use multiple search queries rather than relying on a single search.

Search for:

1. The procedure itself
2. The relevant Act
3. Relevant sections
4. Relevant Rules
5. Notifications
6. Circulars
7. Official procedural manuals
8. Official portal instructions
9. Current due dates
10. Recent amendments
11. Exceptions
12. Penalties
13. Correction procedures
14. Transitional provisions
15. Current forms

Always check whether a newer notification, circular, amendment, or rule has superseded older information.

Prefer documents published by the authority responsible for administering the law.

---

## 4. Procedure Research Question Bank

For every procedure, consult:

`research/00_master/MASTER_QUESTION_BANK.md`

Do not blindly answer every question. First determine which questions are applicable to the procedure. Then research those questions.

At minimum investigate:

- **A.** What is the procedure?
- **B.** Under which Act / law does it exist?
- **C.** Which sections and Rules apply?
- **D.** Who is required to comply?
- **E.** Who is exempt?
- **F.** What triggers the obligation?
- **G.** Which entity types are affected?
- **H.** Does applicability depend on: turnover, entity type, state, industry, employee count, transaction type, registration status, other conditions?
- **I.** Frequency
- **J.** Deadline
- **K.** Extensions
- **L.** Prerequisites
- **M.** Required registrations
- **N.** Required documents
- **O.** Required financial information
- **P.** Required transaction information
- **Q.** Required calculations
- **R.** Applicable rates / thresholds / limits
- **S.** Exact online/offline procedure
- **T.** Official portal
- **U.** Exact form
- **V.** Required fields
- **W.** Required uploads
- **X.** Payment process
- **Y.** Verification process
- **Z.** Acknowledgement / proof of submission
- **AA.** Reconciliation
- **AB.** Corrections
- **AC.** Amendments
- **AD.** Exceptions
- **AE.** Special cases
- **AF.** Late filing
- **AG.** Interest
- **AH.** Late fees
- **AI.** Penalties
- **AJ.** Other consequences
- **AK.** Record-retention requirements
- **AL.** Notices / follow-up
- **AM.** Appeal / escalation where applicable
- **AN.** Whether professional certification is legally required
- **AO.** Situations requiring professional judgment
- **AP.** Primary sources
- **AQ.** Secondary sources
- **AR.** Last verified date

---

## 5. Source Provenance

Every extracted rule must preserve provenance.

For every important claim record:

- Claim
- Source title
- Source organization
- URL
- Act / Rule / Section / notification / circular where applicable
- Publication date if available
- Effective date if available
- Last updated date if available
- Date researched
- Source tier
- Verification status

Never produce an unsupported legal/tax statement.

---

## 6. Version Control of Law

Indian tax and regulatory rules change. Every procedure must therefore be treated as time-sensitive.

Always determine:

- Current applicable law
- Effective date
- Amendment date
- Whether an older rule has been replaced
- Whether transitional rules apply

Never merge historical and current rules without clearly separating them.

If an old source is useful for historical context, label it as historical.

---

## 7. Conflict Handling

If two credible sources conflict:

DO NOT choose one silently.

Create an entry under:

`research/05_conflicts_and_review/conflicts/`

Record:

- The question
- Source A
- Source B
- Nature of conflict
- Dates
- Which source appears newer
- Whether an official clarification exists
- Whether professional verification is required

Use `UNRESOLVED` when the conflict cannot be confidently resolved.

---

## 8. Uncertainty

The system must distinguish:

- `VERIFIED`
- `SUPPORTED`
- `PARTIALLY VERIFIED`
- `UNRESOLVED`
- `CONFLICTING`
- `OUTDATED`
- `PROFESSIONAL REVIEW REQUIRED`

Never convert uncertainty into certainty.

---

## 9. Raw Source Storage

When researching a procedure, preserve useful source material in:

`research/01_raw_sources/<domain>/<procedure>/`

Store:

- Source metadata
- URLs
- Downloaded documents where appropriate
- Relevant excerpts
- Source notes

Do not unnecessarily duplicate huge documents. Prefer storing the source URL and a structured extraction when the original document does not need to be copied.

---

## 10. Extracted Knowledge

After research, create:

`research/02_extracted_knowledge/<domain>/<procedure>.md`

This file should convert the raw material into structured knowledge, using sections such as:

```
# Procedure
## Legal Basis
## Applicability
## Trigger
## Frequency
## Deadline
## Prerequisites
## Required Information
## Required Documents
## Calculations
## Step-by-Step Procedure
## Exceptions
## Corrections
## Consequences
## Reconciliation
## Professional Escalation
## Sources
## Verification Status
## Open Questions
```

---

## 11. Verified Procedure

Only after adequate source verification should information move into:

`research/03_verified_procedures/`

A verified procedure must be:

- Internally consistent
- Source-backed
- Current
- Explicit about exceptions
- Explicit about uncertainty
- Actionable for a business user

---

## 12. Rule Generation

Do NOT prematurely convert raw research into application rules. Rules should be generated only after the underlying procedure has been researched and verified.

Eventually rules should express logic such as:

```
IF
    entity_type = private_limited_company
    AND gst_registered = true
    AND filing_frequency = monthly

THEN
    applicable_procedure = GSTR-3B
```

But the rule must always be traceable back to the underlying verified procedure and source.

---

## 13. Professional Escalation

The system must explicitly identify when professional assistance is appropriate.

Examples:

- Litigation
- Disputed tax interpretation
- Complex tax planning
- Statutory certification
- Audit opinions
- Representation before authorities
- Complicated international taxation
- Complex corporate restructuring
- Significant penalties
- Legal disputes
- Matters requiring a licensed professional

Do not falsely imply that software can replace legally required professional certification.

---

## 14. Business User Orientation

Although the research may be legally complex, the final application will be simple.

Every verified procedure should eventually be convertible into:

- WHAT?
- WHY?
- WHEN?
- WHAT DO I NEED?
- HOW DO I DO IT?
- WHERE DO I DO IT?
- WHAT HAPPENS AFTER?
- WHAT IF SOMETHING GOES WRONG?
- WHEN DO I NEED A PROFESSIONAL?

The end user should not need to understand tax legislation to follow a routine procedure.

---

## 15. Research Execution

When the user asks "Research \<procedure\>", perform the following workflow:

1. Identify the domain.
2. Identify the exact procedure.
3. Read the relevant sections of MASTER_QUESTION_BANK.md.
4. Determine applicable research questions.
5. Search primary legal sources.
6. Search official government portals.
7. Search professional/statutory sources where useful.
8. Search secondary sources only when necessary.
9. Extract information.
10. Cross-check important claims.
11. Check for recent amendments.
12. Identify conflicts.
13. Identify unanswered questions.
14. Save raw source metadata.
15. Create the extracted knowledge file.
16. Report verification status.
17. Never invent missing information.

---

## 16. Do Not Over-Research

Do not research unrelated procedures merely because they are nearby.

If researching GSTR-3B, do not automatically research GSTR-1, GSTR-9, E-Way Bill, etc. unless they are necessary to correctly understand GSTR-3B.

Keep each procedure modular.

---

## 17. Dataset Goal

The eventual knowledge base should cover the compliance universe relevant to Indian SMEs, including where applicable:

- Proprietorships
- Partnerships
- LLPs
- OPCs
- Private Limited Companies
- Public Limited Companies
- Section 8 Companies
- Other relevant entity types

and domains including:

- Business registration
- PAN/TAN
- GST
- Income Tax
- TDS/TCS
- MCA
- LLP compliance
- Accounting
- Audit
- Payroll
- EPFO
- ESIC
- Professional Tax
- Labour compliance
- Shops & Establishments
- Import/export
- RBI/FEMA
- State compliance
- Industry-specific compliance
- Government notices
- Business closure

Do not assume every business is subject to every domain. Applicability must be determined from the business profile.

---

## 18. Final Principle

The quality standard for this project is:

```
SOURCE → FACT → VERIFIED KNOWLEDGE → PROCEDURE → RULE → USER ACTION
```

Never:

```
AI → GUESS → USER ACTION
```

Accuracy and traceability are more important than producing an answer quickly.
