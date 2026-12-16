# System Design

This chapter converts the gaps of Chapter 2 into requirements, principles and actors, specifies the target backend through which the application reaches production, and describes the development methodology.

## 3.1 System Design

### 3.1.1 Requirements

{tab:req} lists the requirements derived from the objectives of Section 1.2.

:::table req | Functional (FR) and non-functional (NFR) requirements | w=1,8,1.4
| ID | Requirement | Objective |
|---|---|---|
| FR1 | Sign in and sign up with field validation; record acceptance of the terms and privacy policy with version and time; offer persistent or session-only sign-in. | O1 |
| FR2 | Onboard a business (entity type, then five steps) or a salaried individual (four steps), saving a draft at each step so that onboarding can be resumed. | O1 |
| FR3 | Maintain a business profile and list, with reasons, the facts that block or weaken applicability decisions; summarise compliance health in statements, never in a single numeric score. | O1 |
| FR4 | Show each obligation with its status, legal basis, reason for applicability and deadline, in a filterable list and in a calendar. | O2 |
| FR5 | Guide each obligation through ten preparation stages and record the user's own completion statement without submitting anything. | O2 |
| FR6 | Register records through a five-step upload with a SHA-256 fingerprint and versions; require confirmation of extracted values according to confidence. | O3 |
| FR7 | Represent a discrepancy as two or more source values, rank the sources, and close it only with one of five resolution kinds and a note. | O4 |
| FR8 | Register government notices with a guarded status machine, append-only documents and notes, and a professional hand-off that states nothing was sent. | O2, O4 |
| FR9 | Enforce six roles over twenty permissions, protect the last active owner and support time-limited access for external professionals. | O5 |
| FR10 | Append every significant action to a hash-chained ledger and verify the chain on demand. | O5 |
| FR11 | Load, validate and evaluate machine-readable rules, returning seven output buckets. | O6 |
| FR12 | Provide notifications, quick actions, global search, a grounded assistant, and role-filtered, masked and audited data export. | O1–O5 |
| NFR1 | Keep the data layer replaceable through repository contracts and a rules-engine port. | O7, O8 |
| NFR2 | Keep decision logic in pure, unit-tested functions; use a fixed reference date for reproducible dates in demonstration mode. | O7 |
| NFR3 | Use plain-language wording, avoid false precision, and mask identifiers for roles without the identifier permission. | O1, O5 |
| NFR4 | Remain usable on narrow screens through a responsive layout. | O2 |

### 3.1.2 Design Principles

Eight principles guide the design, and each can be traced to code. (1) *Never submit:* the service that records a completion stores the user's statement, and no function calls an external authority. (2) *Show, do not decide:* when sources disagree, the ranking points to the stronger source but every value stays visible. (3) *Provenance on every value:* extracted, entered and imported values keep a reference to their origin. (4) *Unknown is a value:* a missing fact is unknown, and an unresolvable deadline is "no date, with a reason". (5) *History is append-only:* ledger entries are never updated or deleted, and members are marked removed rather than deleted. (6) *Least privilege by role:* one policy table defines who may do what. (7) *Replaceable data layer:* services depend on repository contracts, not on storage. (8) *Transparent labelling:* demonstration data and demonstration-mode services are marked as such in the interface.

### 3.1.3 Actors and Use Cases

Six roles are distinguished. The owner holds all twenty permissions. The accountant (finance administrator) runs day-to-day compliance but cannot manage users or edit the profile. The compliance officer handles workflows, records and notices. The employee sees the schedule and may upload records. The external professional, typically a chartered accountant, reviews compliance, records and notices until an access end date. The auditor has read-only access. Owners assign four of these roles directly (owner, accountant, employee and external professional); the compliance-officer and auditor roles remain valid for existing memberships. {fig:usecase} shows the thirteen use cases and the associations that follow from the permission table of Section 4.9.

### 3.1.4 Layered Design and Ports

The client tier is divided into five layers: screens and components; hooks that adapt services to React state; services that hold the business logic; repositories that read and write data; and the data source. A repository contract lists the operations that services need, so another implementation can replace browser storage without changes above it. The rule engine is treated in the same way and is reached through a port. Section 4.1 shows these layers in the code, and Section 3.2 shows how the same seam carries the application to a server.

:::figure usecase | ../figures/diagrams/fig_usecase.png | Use-case diagram of MyCA with the six roles | 8.5

## 3.2 Target Backend Architecture

The present release runs every layer in the browser: each repository contract is fulfilled by an implementation over Web Storage, and a data client reproduces the behaviour of the REST interface, including latency, status codes and typed field errors. This section specifies the backend that replaces those implementations in production. It is an engineering design intended for implementation; it is not part of the present release and has not been deployed or tested.

### 3.2.1 Deployment Overview

{fig:deploy} shows the three tiers. The client tier is the existing single-page application. The application tier is a Node.js service built with Express; Node.js is chosen because it can share the TypeScript domain types, validators and the role–permission table with the client, so that both tiers apply identical rules. The data and processing tier holds a PostgreSQL database, object storage for documents and two Python services. The single switch `APP_CONFIG.dataMode`, which already distinguishes `DEMO` from `LIVE` in the code, selects between the demonstration implementations and the HTTP adapters.

:::figure deploy | ../figures/diagrams/fig_deployment.png | Three-tier deployment architecture of the target system | 14

### 3.2.2 API Layer and Endpoint Catalogue

The REST interface follows Fielding's constraints of stateless requests and uniform resources [@fielding00]. Its starting point is the catalogue of 25 endpoints that the client already defines under `/api/v1`; {tab:api} groups them, with the HTTP methods and permissions proposed for the server. The catalogue paths are taken from the source code, while the methods and permission bindings are part of the design.

The catalogue predates several later modules, whose data currently flows through the repository contracts for notices, members, audit entries and preferences. The design therefore adds resource groups for notices (with status transitions and attachments), reconciliation items and decisions, record versions and extracted fields, audit-chain listing and verification, preferences, and exports. The "submit" endpoint records the user's completion statement and its evidence; consistent with the first design principle, it never forwards anything to an authority.

:::table api | Endpoint catalogue of the client with proposed methods and permissions | w=2.2,4.9,2.9
| Group (count) | Endpoints under /api/v1 and proposed methods | Permission enforced |
|---|---|---|
| Authentication (6) | POST auth/login, auth/register, auth/forgot-password, auth/verify-email, auth/logout; GET auth/me | Public or valid session |
| Businesses (4) | GET, POST businesses; GET businesses/:id; PATCH …/profile; GET, POST …/members | business.edit_profile; users.view, users.manage |
| Compliance (4) | GET …/compliances and …/compliances/:id; POST …/compliances/:id/submit; GET rules | compliance.view; compliance.record_completion |
| Calendar (1) | GET …/calendar | compliance.view |
| Documents (3) | GET …/documents and …/documents/:id; POST …/documents/upload | records.view; records.upload |
| Activity, transactions (2) | GET …/activity; GET …/transactions | audit.view; records.view |
| Notifications (2) | GET notifications; POST notifications/:id/read | Valid session |
| Assistant (2) | POST ai/query; GET ai/topics | Valid session |
| Integrations (1) | GET …/integrations | integrations.view |

### 3.2.3 Data Model in PostgreSQL

The typed domain model of Section 4.4.2 maps directly onto relational tables, summarised in {tab:schema}. Every business-owned table carries a `business_id`, and PostgreSQL row security policies restrict each query to the businesses in which the requesting user holds an active membership; a table with row security enabled and no applicable policy denies access by default [@pgrls].

:::table schema | Principal tables of the proposed PostgreSQL schema | w=3.3,6.7
| Table | Key content and constraints |
|---|---|
| users, sessions | Identity, password hash, terms version and consent time; server-side sessions with expiry |
| businesses, memberships | Profile and registrations; role, status and access end date per user and business; unique (business, e-mail) |
| obligations, workflow_drafts, completions | Status, legal basis, due date and reason; saved stage values with provenance; completion statement with evidence links |
| records, record_versions, extracted_fields | Record metadata; immutable versions with SHA-256 digest and storage key; extracted value, confidence, confirmation state |
| transactions, reconciliation_items, resolutions | Ledger lines with category and trace; conflicting source values; decision kind, note and actor |
| notices, notice_documents, notice_events | Status and deadline; append-only documents and timeline |
| audit_ledger | Sequence, previous hash, keyed hash; unique (business, sequence); INSERT-only grant |
| connections, notifications, preferences | Connector state and sync history; per-user notifications; per-business settings |

The audit table follows the responsibilities already documented in the client's contract file: it is append-only through privileges that grant insert but not update or delete, and the sequence number and previous hash are assigned inside the same transaction as the change they describe.

### 3.2.4 Authentication, Authorisation and Tenancy

Passwords are stored as Argon2id hashes, the variant that the Argon2 specification requires every implementation to support [@rfc9106]. A successful sign-in creates a server-side session whose identifier travels in a cookie marked Secure, HttpOnly and SameSite, following OWASP session-management guidance [@owaspsession]. Every request then passes three checks in middleware: the session identifies the user; the user's membership of the business named in the path must be active and, for an external professional, unexpired; and the permission bound to the route must be granted by the role in the same policy table the client uses. This places authoritative enforcement on the server, as access-control guidance requires [@owasp21], while row security in the database provides a second, independent barrier between businesses.

### 3.2.5 Document Storage and Python Services

Uploaded files are written to object storage under a generated key. The server recomputes the SHA-256 digest of each file [@fips180] and rejects an upload whose digest differs from the one computed in the browser; versions are immutable and a new upload supersedes rather than overwrites. Python is used only where its library ecosystem gives a clear advantage. The **extraction service** applies optical character recognition, for example with Tesseract [@smith07], and table parsing to statements and invoices, and returns each value with a confidence and the page and row it came from; because the client already stores extracted values in exactly this form, the existing confirmation thresholds and trust ranking apply unchanged. The **import parser** reads CSV and spreadsheet exports of bank statements and ledgers, the fallback that the integration screens already offer when no direct connector is available.

### 3.2.6 Data Exchange, Validation and Error Handling

{fig:apiseq} traces a state-changing request through the backend. Requests and responses are JSON over HTTPS. Successful responses keep the envelope the client already consumes (`data`, `status`, `message`, `timestamp`), and failures keep the shape of its `ApiError` type, a message, an HTTP status code and optional field-level errors, so that the screens need no change. The status codes already produced by the client are retained (401 unauthenticated, 404 not found, 409 conflict, 422 validation failure) and 403 is added for a denied permission. Request bodies are validated against schemas at the boundary before any service runs, and a single error-handling middleware, the mechanism Express provides for this purpose [@expresserr], converts exceptions into the error shape and records permission denials in the audit ledger.

:::figure apiseq | ../figures/diagrams/fig_api_request.png | Proposed lifecycle of a state-changing API request | 12

### 3.2.7 Deployment and Integration Workflow

Integration proceeds in four increments, each verifiable on its own: (1) the API skeleton, schema migrations, authentication and the membership and permission middleware; (2) HTTP adapters for the repository contracts, enabled when `dataMode` is `LIVE`, with the existing unit tests extended by API integration tests; (3) record storage, the extraction service and the import parser; and (4) read-only accounting connectors and deadline reminders. The static client is served from a content-delivery network, the API runs behind an HTTPS reverse proxy, and every change passes the type check and the test suite before deployment to a staging environment and then to production.

## 3.3 Methodology

### 3.3.1 Engineering Approach

The engineering approach is layered and contract-first: domain types describe the entities, repository contracts state what persistence must offer, services implement the behaviour against them, and screens consume services through hooks. Decision logic is kept in pure modules so that nineteen test files can exercise it in isolation, and statutory knowledge follows a separate research protocol (Section 3.3.2), so that legal content and code can be revised independently. The demonstration mode, with fictional data and a fixed reference date, makes every result in this report reproducible.

### 3.3.2 Knowledge-Acquisition Pipeline

The knowledge used by the rule engine was produced by the staged pipeline in {fig:pipeline}. Sources are collected as raw text, summarised into extracted-knowledge files, drafted into procedures (legal basis, applicability, trigger, deadline, information and documents, steps, exceptions and escalation) and converted into rule records; a verification stage and a log of conflicts between sources complete the protocol.

The protocol ranks sources in five tiers: primary legal texts, official portals, statutory professional bodies, professional educational material and general secondary sources. A lower tier may support discovery but may not override a conflicting primary source. The measured counts are 216 raw sources, 216 extracted files, 217 drafted procedures and 93 procedure records converted into rules. Verification against the primary source is the next stage of the protocol; until it records a result for a procedure, the validator reserves the VERIFIED_PRIMARY tier and rejects any rule that claims it.

:::figure pipeline | ../figures/diagrams/fig_knowledge_pipeline.png | Knowledge-acquisition pipeline with measured counts | 11

### 3.3.3 Confidence Tiers and Conflict Logging

Each rule carries a confidence tier that describes how it was supported, not how often it is right. {tab:conf} gives the tiers and the number of rules in each, measured from the rule files on 7 December 2026. When two credible sources disagree, the protocol requires a logged conflict with both sources and their dates, and 32 such entries exist. At run time a rule that requires verification carries its caveat into the output, and a rule that needs professional review never appears as a plain "applicable" result.

:::table conf | Confidence tiers of the 225 rules in the data set | w=3,5,1.2
| Tier | Meaning in the data set | Rules |
|---|---|---|
| VERIFIED_PRIMARY | Confirmed against a primary legal source in the verification stage | 0 |
| SUPPORTED_PRIMARY | Supported by a primary or official source, awaiting verification | 48 |
| SECONDARY_SUPPORTED | Supported by professional or secondary material | 119 |
| REQUIRES_VERIFICATION | Usable only with a visible caveat | 38 |
| PROFESSIONAL_REVIEW | Needs professional judgement; always placed in the review bucket | 20 |

### 3.3.4 Data-Trust and Conflict-Handling Model

The same attitude governs the values a user sees. Sources fall into the five tiers of {tab:trust}. The ranking orders the values of a discrepancy and points to the stronger one, but it never selects a value. To close a discrepancy the user chooses one of five resolution kinds (a named source accepted, corrected at source, explained, escalated to a professional, or deferred) and writes a note. The original values are not altered, and the decision is recorded in the ledger.

:::table trust | Source-trust tiers used for reconciliation | w=1,3,6
| Rank | Tier | Typical content |
|---|---|---|
| 1 | OFFICIAL | Values from a government notice or portal statement |
| 2 | ACCOUNTING | Values from connected accounting software |
| 3 | UPLOADED_RECORD | Values read from an uploaded document |
| 4 | USER_ENTERED | Values typed by a user |
| 5 | AI_INTERPRETATION | Values interpreted by an extractor or the assistant; always confirmed |

### 3.3.5 Tamper-Evident Audit Design

Each business has its own chain of ledger entries. An entry stores its sequence number, time, actor and role, action, entity, summary, previous and new values, source, context and the hash of the previous entry. Its own hash is the SHA-256 digest of these fields in a fixed key order, and the first entry points to a genesis value of sixty-four zeros. Verification walks the chain and reports the first entry whose sequence, link or recomputed hash fails. Keyed authentication of the chain head requires a secret held outside the browser and is therefore assigned to the audit service of the target backend (Section 3.2.3).
