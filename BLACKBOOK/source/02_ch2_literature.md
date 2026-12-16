# Literature Survey

## 2.1 The Statutory Setting

Indian business compliance is not governed by one code. Indirect-tax duties arise under the Central Goods and Services Tax Act, 2017, whose section 37 requires a registered person, with listed exceptions, to furnish details of outward supplies electronically for each tax period [@cgst17]. Company filings arise under the Companies Act, 2013, whose section 137 requires a copy of the financial statements to be filed with the Registrar within a stated period after the annual general meeting [@ca13]. Employee-welfare contributions arise under statutes such as the Employees' Provident Funds and Miscellaneous Provisions Act, 1952 [@epf52], and tax deducted at source is administered through the Income Tax Department's systems [@itportal]. Each regime has its own portal [@gstportal; @mcaportal; @itportal].

Two properties shape the design. Deadlines are either periodic, tied to a tax period, or event-driven, tied to something that happens in the business such as the annual general meeting; a rule representation must therefore express a deadline as an anchor plus an offset and report when the anchor is unknown. Provisions, forms and notified dates also change, so an encoded rule is only as reliable as its stated source and review status. The Digital Personal Data Protection Act, 2023 adds a layer for any system that stores identifiers and records [@dpdp23]; MyCA applies consent recording and identifier masking as design measures; a formal conformity assessment belongs to a production deployment.

## 2.2 Existing Solutions

Government portals are the systems of record where returns and forms are submitted [@gstportal; @mcaportal; @itportal]; they do not hold a business's working papers, and each covers one regime. Accounting suites record the ledger and are described by their vendors as connecting to the GST portal. The TallyPrime features page states that GSTR-1 can be downloaded, reconciled against GSTR-2A and 2B, and filed from within the product [@tally]. The Zoho Books help page describes linking the product to the portal with the GSTN user name, covers GSTR-1, the reconciliation of GSTR-2 and 2B, GSTR-3B and GSTR-9, and mentions an approval step that can be applied before filing [@zoho]. These descriptions come from vendor pages retrieved on 7 December 2026; features differ by edition and were not tested for this report.

What the pages reviewed do not describe is a preparation record kept for each obligation: why it applies, which value came from which source, who decided each discrepancy, and a history that can be verified for tampering. This is a statement about the pages reviewed, not about the products.

## 2.3 Technical Foundations

**Legal knowledge representation.** Sergot et al. showed that a legislative text, the British Nationality Act, can be expressed as an executable logic program whose conclusions can be queried [@sergot86]. Bench-Capon et al. trace how rule-based and case-based approaches to legal reasoning developed over twenty-five years of AI and Law research [@benchcapon12]. MyCA takes two lessons: each rule should stay traceable to its legal source, and conditions that need professional judgement should be kept apart from those a program can decide.

**Three-valued logic.** Kleene's strong connectives add the value "unknown" to true and false [@kleene52]: a conjunction is false if any operand is false and otherwise unknown if any operand is unknown; a disjunction is true if any operand is true; negation leaves unknown unchanged. This is the semantics needed for an incomplete business profile, where a missing fact must not be read as false.

**Role-based access control.** Ferraiolo and Kuhn proposed assigning permissions to roles and roles to users [@ferraiolo92], and Sandhu et al. formalised a family of such models [@sandhu96]. OWASP lists broken access control as the first category of web-application risk and states that access control is effective only in trusted server-side code [@owasp21]; MyCA therefore treats its client-side checks as an interface layer and assigns authoritative enforcement to the server tier of Section 3.1.5.

**Tamper-evident logs.** Haber and Stornetta linked time-stamped documents so that altering an earlier one invalidates later ones [@haber91]. Schneier and Kelsey described audit logs on a machine that may be compromised, using hash chains and keyed authentication [@schneier99]. SHA-256 is specified in FIPS 180-4 [@fips180] and is available to web applications through SubtleCrypto [@mdndigest]. MyCA's client-side chain uses the unkeyed form, which detects an edited or deleted entry; keyed protection of the chain head is assigned to the server tier.

**Provenance and architecture.** The W3C PROV model describes information through entities, activities and agents [@prov13]; MyCA records the source, trust tier and confirmer of each value in the same spirit, without claiming conformance. The Repository pattern places a collection-like interface between domain logic and data mapping [@fowler02], and hexagonal architecture isolates the application core through explicit ports [@cockburn05]; MyCA's repository contracts and rules-engine port apply both ideas so that browser storage can later be replaced by a server.

## 2.4 Comparative Analysis and Gaps

:::table compare | Comparison with the accounting suites in the vendor pages reviewed | w=3.4,3,3
| Capability | Accounting suites ([@tally]; [@zoho]) | MyCA |
|---|---|---|
| Prepare and file a GST return in the product | Described | Not provided, by design |
| Reconcile books with portal data | Described for GSTR-1, 2B, 3B | Item-by-item reconciliation with trust ranking |
| Several regimes in one workspace | GST described; others not covered by the pages reviewed | GST, TDS, company law, payroll and notices |
| Stated reason why an obligation applies | Not described in pages reviewed | Implemented (workflow stage 2) |
| Source and trust ranking per value | Not described in pages reviewed | Implemented |
| Verifiable activity history | Not described in pages reviewed | Implemented (hash-chained ledger) |
| Hosted multi-user service | Hosted products | Proposed server tier (Section 3.1.5) |
| Live accounting connection | Described | Demonstration mode; read-only connectors proposed |

Four gaps follow. **G1:** preparation knowledge (why, what, from where) is not kept beside the obligation. **G2:** conflicts between sources are resolved implicitly and not by a recorded decision. **G3:** a history that a business, an auditor or a professional can verify is not described. **G4:** uncertainty, such as a missing fact or an unresolved anchor date, is not an explicit state.

## 2.5 How MyCA Addresses the Gaps

G1 is addressed by the ten-stage workflow, whose first six stages state what the obligation is, why it applies, what is needed, what MyCA already holds with its provenance, and what is missing or in conflict. G2 is addressed by the five-tier trust ranking and the annotated resolution step, G3 by the hash-chained ledger and its on-screen verification, and G4 by the data-gap model, the "needs confirmation" and "blocked" states and the three-valued evaluator. Chapter 3 turns these responses into requirements and an architecture, and Chapter 4 shows how they are implemented.
