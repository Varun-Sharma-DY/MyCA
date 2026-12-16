# Literature Survey

This chapter reviews the regulatory environment that MyCA serves, the systems businesses use today and the literature behind the design, and closes with the gaps that the project addresses.

## 2.1 The Regulatory Setting

Indian business compliance is not governed by a single code. Indirect-tax duties arise under the Central Goods and Services Tax Act, 2017, whose section 37 requires a registered person, with listed exceptions, to furnish details of outward supplies electronically for each tax period [@cgst17]. Company filings arise under the Companies Act, 2013, whose section 137 requires a copy of the financial statements to be filed with the Registrar within a stated period after the annual general meeting [@ca13]. Employee-welfare contributions arise under statutes such as the Employees' Provident Funds and Miscellaneous Provisions Act, 1952 [@epf52], and tax deducted at source is administered through the Income Tax Department's systems [@itportal]. Each regime has its own portal [@gstportal; @mcaportal; @itportal].

Two properties shape the design. Deadlines are either periodic or event-driven, so a rule must express a deadline as an anchor plus an offset and report when the anchor is not yet known; and provisions change, so an encoded rule is only as reliable as its stated source and review status. The Digital Personal Data Protection Act, 2023 adds obligations for any system that stores personal identifiers [@dpdp23]; MyCA responds with consent recording, role-filtered exports and the masking of identifiers for roles that do not need them.

## 2.2 Existing Systems

**Government portals** are the systems of record in which returns are submitted [@gstportal; @mcaportal; @itportal]; each covers one regime and none holds the working papers from which a return was prepared.

**Accounting suites** record the ledger and, according to their vendors, connect to the GST portal. The TallyPrime features page states that GSTR-1 can be downloaded, reconciled against GSTR-2A and GSTR-2B and filed from within the product [@tally]. The Zoho Books help pages describe linking the product to the portal with the GSTN user name, cover GSTR-1, the reconciliation of GSTR-2 and GSTR-2B, GSTR-3B and GSTR-9, and mention an approval step before filing [@zoho]. These descriptions come from vendor pages read on 7 December 2026 and were not tested; they do not describe a per-obligation record of why an obligation applies, where each value came from and who decided each discrepancy.

**Regulatory technology.** Arner, Barberis and Buckley analyse "RegTech", technology applied to regulation and compliance, and observe that its developments so far have largely digitised manual reporting and compliance processes, whereas its larger potential lies in a deeper change in how regulation itself is conducted [@arner17]. The observation transfers to small businesses: digitising a form does not make the underlying facts traceable, and MyCA therefore structures the knowledge and evidence behind compliance rather than the submission itself.

## 2.3 Computational Approaches to Compliance

**Legal knowledge representation.** Sergot et al. showed that a legislative text, the British Nationality Act, can be expressed as an executable logic program whose conclusions can be queried [@sergot86]. Bench-Capon et al. trace how rule-based and case-based approaches to legal reasoning developed over twenty-five years of AI and Law research [@benchcapon12]. Two lessons are taken from this work: each rule should remain traceable to its legal source, and conditions that require professional judgement should be kept apart from those a program can decide.

**Business-process compliance.** Sadiq, Governatori and Namiri represent the control objectives that a business process must satisfy in a modal logic grounded in normative systems theory, and show how these objectives can be visualised on business process models [@sadiq07]. MyCA applies the same separation in a lighter form: the obligation (what must be done) is represented separately from the ten-stage preparation process (how the business gets ready to do it), and the readiness of the process is checked against the requirements of the obligation.

**Three-valued logic.** Kleene's strong connectives add the value "unknown" to true and false [@kleene52]: a conjunction is false if any operand is false and otherwise unknown if any operand is unknown; a disjunction is true if any operand is true; negation leaves unknown unchanged. These semantics suit an incomplete business profile, in which reading a missing fact as false would silently declare an obligation not applicable.

## 2.4 Data Provenance and Uncertain Values

Buneman, Khanna and Tan distinguish "why" provenance, the source data that justify a result, from "where" provenance, the location from which a value was copied [@buneman01]. The W3C PROV model describes information through entities, activities and agents [@prov13]. Both ideas appear in MyCA without a claim of formal conformance: every displayed value keeps its source type, the record and location it came from, and the person who confirmed it. Extracted values need particular care: engines such as Tesseract convert page images into text [@smith07], but recognition on degraded scans is imperfect, so MyCA treats an extracted value as a proposal with a confidence, requires confirmation below a threshold and ranks machine-interpreted values lowest.

## 2.5 Access Control and Tamper-Evident Records

**Role-based access control.** Ferraiolo and Kuhn proposed assigning permissions to roles and roles to users [@ferraiolo92]; Sandhu et al. formalised a family of such models [@sandhu96], and the NIST model organised them into flat, hierarchical, constrained and symmetric levels as a basis for standardisation [@nistrbac00]. MyCA implements flat RBAC with business-scoped memberships. OWASP lists broken access control as the leading category of web-application risk and states that access control is effective only when enforced in trusted server-side code [@owasp21]; the target backend of Section 3.2 therefore enforces the same policy table on the server.

**Tamper-evident logs.** Haber and Stornetta linked time-stamped documents so that altering an earlier one invalidates every later one [@haber91]. Schneier and Kelsey described audit logs on machines that may be compromised, using hash chains and keyed authentication [@schneier99], and Crosby and Wallach developed tree-based log structures that support efficient proofs that one version of a log extends another [@crosby09]. SHA-256 is specified in FIPS 180-4 [@fips180] and is available to web applications through the SubtleCrypto interface [@mdndigest]. MyCA's client tier implements the linear, unkeyed hash chain, which detects an edited or deleted entry; the target backend adds a server-held key, following Schneier and Kelsey.

## 2.6 Architectural Foundations

Fielding's dissertation defines Representational State Transfer (REST), an architectural style of stateless client–server interaction over uniform resource interfaces [@fielding00]; the 25-endpoint catalogue of MyCA follows this style. The Repository pattern places a collection-like interface between domain logic and data mapping [@fowler02], and the hexagonal architecture isolates the application core behind explicit ports [@cockburn05]. MyCA uses repository contracts for persistence and a port for the rule engine, so that storage and engine can be replaced without changing the domain services.

## 2.7 Comparative Analysis and Research Gap

{tab:compare} compares MyCA with the capabilities described on the accounting-suite pages reviewed.

:::table compare | Comparison with accounting suites as described on the vendor pages reviewed | w=3.4,3,3
| Capability | Accounting suites ([@tally]; [@zoho]) | MyCA |
|---|---|---|
| Prepare and file a GST return in the product | Described | Not provided, by design |
| Reconcile books with portal data | Described for GSTR-1, 2B, 3B | Item-by-item reconciliation with trust ranking |
| Several regimes in one workspace | GST described; others not covered by the pages reviewed | GST, TDS, company law, payroll and notices |
| Stated reason why an obligation applies | Not described in pages reviewed | Implemented on every obligation |
| Source and trust tier for each value | Not described in pages reviewed | Implemented |
| Verifiable history of actions | Not described in pages reviewed | Implemented (hash-chained ledger) |
| Live connection to accounting data | Native to the product | Connectors modelled; live connection is part of the target backend |

Four gaps follow from the review. **G1:** the knowledge needed to prepare an obligation (why it applies, what is needed, where each value comes from) is not kept beside the obligation. **G2:** conflicts between sources are resolved implicitly rather than by a recorded decision. **G3:** a history that a business, an auditor or a professional can verify is not described. **G4:** uncertainty, such as a missing fact or an unresolved anchor date, is not an explicit state. MyCA addresses G1 with the ten-stage workflow and the data-gap model, G2 with the trust ranking and annotated resolution, G3 with the hash-chained ledger and its on-screen verification, and G4 with three-valued evaluation and the "needs confirmation" and "blocked" states. Chapter 3 turns these responses into requirements and an architecture.
