# System Design

This chapter turns the gaps of Chapter 2 into requirements and design decisions: what the system must do, the principles it follows, who uses it, how it is deployed, and the method by which its software and its statutory knowledge were produced.

## 3.1 System Design

### 3.1.1 Requirements

The requirements were derived from the implemented behaviour in the repository and the objectives of Section 1.2. They are grouped in {tab:req}.

:::table req | Functional (FR) and non-functional (NFR) requirements | w=1,8,1.4
| ID | Requirement | Objective |
|---|---|---|
| FR1 | Sign in and sign up with validation; record acceptance of terms and privacy policy with version and time; offer persistent or session-only sign-in. | O1 |
| FR2 | Onboard a business (entity selection from ten types, then five steps) or a salaried individual (four steps), with draft autosave and resumption. | O1 |
| FR3 | Keep a business profile and list, with reasons, the facts that block or weaken applicability decisions; report counts and sentences, never a numeric score. | O1 |
| FR4 | List obligations with a status and show them in a calendar. | O2 |
| FR5 | Guide each obligation through ten stages and record the user's own completion statement, without submitting anything. | O2 |
| FR6 | Register records through a five-step upload with a SHA-256 fingerprint and versions; gate extracted values by confidence. | O3 |
| FR7 | Represent a discrepancy as two or more source values, rank the sources, and allow resolution only with a note and one of five kinds. | O4 |
| FR8 | Register notices with a guarded status machine, append-only attachments and a hand-off package that states nothing was sent. | O2, O4 |
| FR9 | Enforce six roles over twenty permissions, protect the last active owner and allow time-limited external access. | O5 |
| FR10 | Append every significant action to a hash-chained ledger and verify the chain on demand. | O5 |
| FR11 | Load, validate and evaluate machine-readable rules, returning seven output buckets. | O6 |
| FR12 | Provide search, a grounded assistant, and role-filtered, masked, audited export. | O1–O5 |
| NFR1 | Keep the data layer replaceable (repository contracts, rules-engine port). | O7 |
| NFR2 | Label demonstration data and demonstration-mode services in the interface. | O7 |
| NFR3 | Keep decision logic in pure functions that can be unit-tested; use a fixed reference date for reproducible dates. | O2, O7 |
| NFR4 | Use plain-language wording, avoid false precision, and mask identifiers for roles without the identifier permission. | O1, O5 |

### 3.1.2 Design Principles

Eight principles guide the design, and each can be traced to code. (1) *Never submit:* the service that records a completion stores the user's statement, and no function calls an external authority. (2) *Show, do not decide:* when sources disagree, the ranking points to the stronger source but every value stays visible. (3) *Provenance on every value:* extracted, entered and imported values keep a reference to their origin. (4) *Unknown is a value:* a missing fact is unknown, and an unresolvable deadline is "no date, with a reason". (5) *History is append-only:* ledger entries are never updated or deleted, and membership rows are marked removed. (6) *Least privilege by role:* one policy table defines who may do what. (7) *Replaceable data layer:* services use repository contracts. (8) *Transparent labelling:* demonstration data and demonstration-mode services are marked as such in the interface.

### 3.1.3 Actors and Use Cases

Six roles are distinguished. The owner holds all twenty permissions; the accountant (finance administrator) runs day-to-day compliance but cannot manage users or edit the profile; the compliance officer handles workflows, records and notices; the employee sees the schedule and may upload records; the external professional reviews compliance, records and notices for a limited time; and the auditor has read-only access. {fig:usecase} shows the thirteen use cases and the associations that follow from the permission table in Chapter 4.

### 3.1.4 Layered Design and Ports

The design separates five layers: screens and components; hooks that adapt services to React state; services that hold business logic; repositories that read and write data; and the data source. A repository contract lists the operations that services need, so another implementation can replace the browser storage without changes above it. The rule engine is treated the same way: the application reaches it through a port that accepts a different engine. Section 4.1 shows these layers in the code.

:::figure usecase | ../diagrams/png/fig_usecase.png | Use-case diagram of MyCA with the six roles | 11.5

### 3.1.5 Deployment Architecture

The system is designed in three tiers ({fig:deploy}). The client tier, which this project implements in full, contains the screens, the domain services and the repository contracts. In the present release each contract is fulfilled by an implementation that keeps data in browser storage and routes calls through a client that reproduces the behaviour of the REST interface (latency, status codes and typed field errors), so that the complete application can be evaluated on a single machine. For deployment to many users the design adds two tiers, specified here as proposed work. The application tier is a Node.js service built with Express, chosen because it shares the TypeScript domain types with the client. It implements the 25-endpoint `/api/v1` catalogue already defined in the source tree (Annexure B), verifies passwords against salted hashes and issues server-side sessions, applies the same role–permission table in middleware so that every request is authorised on the server [@owasp21], keys the audit chain with a secret held only on the server [@schneier99], and hosts the existing rule evaluator behind its port. The data and processing tier stores the entities of Section 4.4.2 in PostgreSQL tables and documents in object storage with their SHA-256 digests. Two Python services, chosen for the maturity of Python's document-processing libraries, complete it: an extraction service that returns each value with a confidence and a source reference, so that the existing confirmation rules apply unchanged, and tooling that validates the rule data set and tracks its sources. Because services depend only on the contracts, the migration replaces the repository implementations with HTTP adapters and leaves services and screens untouched.

:::figure deploy | ../diagrams/png/fig_deployment.png | Three-tier deployment architecture (client tier implemented) | 14

## 3.2 Methodology

### 3.2.1 Engineering Approach

The engineering approach is layered and contract-first. Domain types describe the entities and their states; repository contracts state what persistence must offer; services implement the behaviour against those contracts; and screens consume the services through hooks. Decision logic is kept in pure modules (trust ranking, notice logic, condition evaluation, gap detection, access control) so that nineteen test files can exercise it in isolation. Statutory knowledge follows a separate research protocol (Section 3.2.2), so that legal content and application code can be revised independently. Evaluation uses the demonstration mode on fictional data with a fixed reference date of 9 May 2025, which makes every result in this report reproducible without exposing a real business.

### 3.2.2 Knowledge-Acquisition Pipeline

The knowledge used by the rule engine was produced by the staged pipeline in {fig:pipeline}. Sources are collected as raw text, summarised into extracted-knowledge files, drafted into procedures (legal basis, applicability, trigger, deadline, information and documents, steps, exceptions, escalation), verified, and converted into rule records; a separate folder logs conflicts.

:::figure pipeline | ../diagrams/png/fig_knowledge_pipeline.png | Knowledge-acquisition pipeline with measured counts | 14

The protocol ranks sources in five tiers: primary legal texts, official portals, statutory professional bodies, professional educational material and general secondary sources. A lower tier may support discovery but may not override a conflicting primary source. The measured counts are 216 raw sources, 216 extracted files, 217 drafted procedures and 93 procedure records converted into rules. Verification against the primary source is the next stage of the protocol; until it records a result for a procedure, the validator reserves the VERIFIED_PRIMARY tier and rejects any rule that claims it.

### 3.2.3 Confidence Tiers and Conflict Logging

Each rule carries a confidence tier that describes how it was supported, not how often it is right. {tab:conf} gives the tiers and the number of rules in each, measured from the rule files on 7 December 2026. When two credible sources disagree, the protocol requires a logged conflict with both sources and their dates, and 32 such entries exist. At run time, a rule that requires verification carries its caveat into the output, and a rule that needs professional review never appears as a plain "applicable" result.

:::table conf | Confidence tiers of the 225 rules in the data set | w=3,5,1.2
| Tier | Meaning in the data set | Rules |
|---|---|---|
| VERIFIED_PRIMARY | Confirmed against a primary legal source in the verification stage | 0 |
| SUPPORTED_PRIMARY | Supported by a primary or official source, not yet verified | 48 |
| SECONDARY_SUPPORTED | Supported by professional or secondary material | 119 |
| REQUIRES_VERIFICATION | Usable only with a visible caveat | 38 |
| PROFESSIONAL_REVIEW | Needs professional judgement; forced into the review bucket | 20 |

### 3.2.4 Data-Trust and Conflict-Handling Model

The same attitude governs the values a user sees. Sources fall into the five tiers of {tab:trust}. The ranking orders the values of a discrepancy and points to the stronger one; it does not select a value. To close a discrepancy the user chooses one of five resolution kinds (accept a named source, corrected at source, explained, escalated, deferred) and writes a note. The original conflict is not altered, and the resolution is recorded in the ledger.

:::table trust | Source-trust tiers used for reconciliation | w=1,3,6
| Rank | Tier | Typical content |
|---|---|---|
| 1 | OFFICIAL | Values from a government notice or portal statement |
| 2 | ACCOUNTING | Values from connected accounting software |
| 3 | UPLOADED_RECORD | Values read from an uploaded document |
| 4 | USER_ENTERED | Values typed by a user |
| 5 | AI_INTERPRETATION | Values interpreted by an extractor or the assistant; always confirmed |

### 3.2.5 Tamper-Evident Audit Design

Each business has its own chain of ledger entries. An entry stores its sequence number, time, actor and role, action, entity, summary, previous and new values, source, context and the hash of the previous entry; its own hash is the SHA-256 digest of all these fields in fixed key order, and the first entry points to a genesis value of sixty-four zeros. Verification walks the chain and reports the first entry whose sequence, link or recomputed hash fails. Keyed authentication of the chain requires a secret held outside the browser and is therefore part of the server tier (Section 3.1.5).
