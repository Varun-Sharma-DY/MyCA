# Introduction

## 1.1 Motivation

A registered business in India answers to several authorities at once. Goods and services tax (GST) returns are filed on the GST portal [@gstportal], company filings go to the Registrar of Companies through the MCA portal [@mcaportal], tax deducted at source is reported through the income-tax system [@itportal], and employee-welfare contributions follow separate statutes [@epf52]. The timing logic differs as well. Section 37 of the Central Goods and Services Tax Act ties outward-supply details to each tax period [@cgst17], whereas section 137 of the Companies Act ties the filing of financial statements to the date of the annual general meeting [@ca13]. A calendar that only lists dates therefore misses the point: some deadlines are fixed days of a month, and others move with an event in the business's own life.

For an owner-managed business the difficulty lies less in any single rule than in coordination. The facts that decide whether an obligation applies are scattered across the owner's memory, the accounting package, bank statements and the portals, and supporting documents are stored under inconsistent names. When two sources disagree, the disagreement is usually found only while a return is being prepared. Existing tools cover parts of the problem: portals accept filings but hold no working papers, and accounting suites record transactions and can exchange data with the portals [@tally; @zoho]. The public documentation reviewed for this report does not describe a per-obligation preparation record that states why an obligation applies, where each value came from and who changed what. The motivation of this project is therefore to bring facts, records and deadlines into one organised workspace, in a way that never hides uncertainty and never acts on the user's behalf with an authority.

## 1.2 Objectives

Seven objectives were set. Each can be checked against the repository, the automated tests or the running application, and Chapters 5 and 6 report that check objective by objective.

:::table obj | Project objectives and the evidence that addresses them | w=0.9,6,3
| ID | Objective | Evidence |
|---|---|---|
| O1 | Capture business identity through an onboarding wizard for ten entity types and derive, with reasons, which facts are missing. | Sections 4.6.1–4.6.2; {fig:ui_onboard} |
| O2 | Show each obligation with a status and guide its preparation through ten stages that stop short of filing. | Section 4.6.3; {fig:ui_compliance}, {fig:ui_workflow} |
| O3 | Store records with an integrity fingerprint and versions; require confirmation of extracted values by confidence. | Section 4.6.4; {fig:ui_records} |
| O4 | Detect disagreement between sources and resolve it only by an annotated user decision. | Section 4.6.5; {fig:ui_recon} |
| O5 | Enforce role-based permissions and keep a verifiable, hash-chained activity ledger. | Sections 4.9–4.10; {fig:ui_activity} |
| O6 | Build and test a machine-readable rule layer whose three-valued evaluation keeps unknowns explicit. | Section 4.8; {tab:testcases} |
| O7 | Use replaceable layers behind explicit contracts, automated tests of the decision logic and clear labelling of demonstration data. | Sections 4.1, 4.7; {tab:eval}, {tab:status} |

## 1.3 Contribution

The project contributes a working client-side system, a specified server architecture and the reasoning behind both. Five contributions stand out.

1. **A guided, non-filing workflow.** Each sample obligation is prepared in ten stages, from "what is this" to "store completion and evidence"; filing happens on the official portal, and MyCA records only what the user states.
2. **Provenance and a trust ranking.** Each displayed value carries its source, sources are ranked in five tiers, and a conflict is shown with the ranking but resolved only by the user, with a note.
3. **A tamper-evident activity ledger.** Twenty-six action types are written to a per-business SHA-256 hash chain, and a verification routine reports the first broken link.
4. **Role-based access with safeguards.** Six roles map to twenty permissions through one policy table; the last active owner cannot be removed, and external access can expire.
5. **A rule layer with explicit uncertainty.** A research data set was converted into 93 rule records, and a three-valued evaluator returns "unknown" for a missing fact and no date, with a reason, for a deadline whose anchor is not yet known.

## 1.4 Problem Definition

**Problem statement.** Design and implement a web application that helps an Indian business or a salaried individual to record the facts that determine statutory applicability, see each obligation with its status and deadline, prepare for it with the required information and documents, keep the supporting evidence together with its origin, and retain a verifiable history of who did what, without submitting anything to an authority and without hiding missing or conflicting information.

**Scope.** The work covers the complete client tier (the user interface, the domain services and the data layer behind repository contracts), the access-control and audit services, a rule and knowledge engine with its data set, and the design of the server tier that hosts them for many users. Filing returns, making payments, giving legal or tax advice and communicating with government systems are outside the scope by design. For reproducible evaluation the application runs in a demonstration mode with a fixed reference date of 9 May 2025, and every record shown belongs to a fictional business.

## 1.5 Organization of Report

Chapter 2 surveys the statutory setting, existing tools and the technical literature, and ends with a gap analysis. Chapter 3 presents the requirements, design principles, actors, the deployment architecture and the methodology. Chapter 4 describes the implementation: architecture, data design, data-flow diagrams, modules, the rule engine, access control and security. Chapter 5 reports the results, with screenshots, workflow demonstrations, tests and a functional evaluation. Chapter 6 draws conclusions, states the scope boundaries of the present release and sets out future work. The References and an Annexure follow.
