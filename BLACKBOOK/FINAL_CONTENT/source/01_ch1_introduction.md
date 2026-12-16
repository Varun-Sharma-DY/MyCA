# Introduction

## 1.1 Motivation

A registered business in India answers to several authorities at once. Goods and services tax (GST) returns are filed on the GST portal [@gstportal], company filings reach the Registrar of Companies through the MCA portal [@mcaportal], tax deducted at source is reported through the income-tax systems [@itportal], and employee-welfare contributions follow separate statutes [@epf52]. The timing rules differ as well. Section 37 of the Central Goods and Services Tax Act ties the furnishing of outward-supply details to each tax period [@cgst17], whereas section 137 of the Companies Act ties the filing of financial statements to the date of the annual general meeting [@ca13]. Some deadlines are therefore fixed days of a month, while others move with an event in the life of the business, and a calendar that only lists dates cannot represent both.

For an owner-managed business the difficulty lies less in any single rule than in coordination. The facts that decide whether an obligation applies, such as the number of employees, the registrations held or the type of entity, are spread across people and systems, and supporting documents are stored under inconsistent names. When two sources disagree, for example the accounting software and the bank statement, the disagreement is usually found only while a return is being prepared. Portals accept filings but hold no working papers, and accounting suites record transactions and exchange data with the GST portal [@tally; @zoho], yet the public documentation reviewed for this project does not describe a preparation record for each obligation that states why it applies, which value came from which source, and who decided each discrepancy. MyCA was conceived to provide that record: one workspace that brings facts, records and deadlines together, makes uncertainty visible instead of hiding it, and never acts on the user's behalf with an authority.

## 1.2 Objectives

Eight objectives were set for the project. {tab:obj} lists them with the sections and results that address each one, and Chapters 5 and 6 assess them individually.

:::table obj | Project objectives and the sections that address them | w=0.9,6.2,2.9
| ID | Objective | Addressed in |
|---|---|---|
| O1 | Capture the identity of a business through onboarding for ten entity types and explain, with reasons, which facts are still missing. | §4.6.1–4.6.2; {fig:s_onboard} |
| O2 | Present every obligation with its status, legal basis and deadline, and guide its preparation through ten stages that stop short of filing. | §4.6.3–4.6.4; {fig:s_compliance} |
| O3 | Store records with an integrity fingerprint and version history, and require confirmation of extracted values according to their confidence. | §4.6.5; {fig:s_records} |
| O4 | Detect disagreement between sources and allow it to be closed only by an annotated decision of the user. | §4.6.6; {fig:s_records}b |
| O5 | Enforce role-based permissions and keep a verifiable, hash-chained history of significant actions. | §4.6.8, §4.9–4.10; {fig:s_activity} |
| O6 | Build and test a machine-readable rule layer whose three-valued evaluation keeps unknown facts explicit. | §4.8; {tab:testcases} |
| O7 | Separate presentation, domain logic and data access through explicit contracts, and verify the decision logic with automated tests. | §4.1, §4.7; §5.6–5.7 |
| O8 | Specify a backend architecture that carries the application to multi-user production use without changing its domain logic. | §3.2 |

## 1.3 Contribution

The project contributes a working client application, a specified production architecture and the reasoning behind both. Five contributions are central to the work.

1. **A guided, non-filing preparation workflow.** Each obligation is prepared in ten stages, from "what is this obligation" to "store the completion and its evidence"; the filing itself happens on the official portal, and MyCA records only what the user states about it.
2. **Provenance and a trust ranking for every value.** Each value carries its source, sources are ranked in five tiers, and a conflict is shown with the ranking but resolved only by the user, with a written reason.
3. **A tamper-evident activity ledger.** Twenty-six action types are written to a per-business SHA-256 hash chain, and a verification routine reports the first entry at which the chain is broken.
4. **Role-based access with safeguards.** Six roles map to twenty permissions through a single policy table; the last active owner cannot be removed, and access for external professionals ends on a stated date.
5. **A rule layer with explicit uncertainty.** A research data set was converted into 93 rule records, and a three-valued evaluator returns "unknown" for a missing fact and "no date, with a reason" for a deadline whose anchor event has not yet occurred.

## 1.4 Problem Definition

**Problem statement.** The problem addressed is to design and implement a web application that allows an Indian business, or a salaried individual, to record the facts that determine statutory applicability; to see each resulting obligation with its status, legal basis and deadline; to prepare for it with the required information and documents; to keep the supporting evidence together with its origin; to resolve conflicting values through recorded decisions; and to retain a verifiable history of who did what. Two constraints shape every part of the solution: the system must never submit anything to an authority, and it must never hide missing or conflicting information behind a confident-looking result.

**Scope.** The project covers the complete client tier, comprising the user interface, the domain services and the data layer behind repository contracts, together with the access-control and audit services, the rule and knowledge engine with its data set, and the design of the backend that hosts the system for many users. Filing returns, making payments, giving legal or tax advice and exchanging data with government systems are outside the scope by design. For reproducible evaluation the application runs in a demonstration mode with a fixed reference date of 9 May 2025 and a fictional business, Sharma Engineering Private Limited.

## 1.5 Organization of Report

Chapter 2 reviews the statutory setting, existing systems and the technical literature on which the design draws, and ends with the gaps that MyCA addresses. Chapter 3 presents the requirements, design principles and actors, the target backend architecture and the development methodology. Chapter 4 describes the implementation of the client tier: its architecture, data design, modules, rule engine, access control and security mechanisms. Chapter 5 reports the results, including module screens, workflow demonstrations, validation and access-control behaviour, the automated tests and a functional evaluation. Chapter 6 draws conclusions, states the boundaries of the present release and sets out future work.
