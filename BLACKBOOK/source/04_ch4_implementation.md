# System Implementation

This chapter describes how the design of Chapter 3 is realised in code, moving from the overall architecture and technology stack to the data design, the individual modules, the rule engine and the security mechanisms.

## 4.1 System Architecture

The client tier is delivered as a single-page application: the browser downloads the compiled bundle and runs the screens, services and data layer locally. {fig:arch} shows the structure. Screens and components form the presentation layer, which reads state from three nested React contexts (authentication, business, permission) and ten hooks. The hooks call a service layer of 39 modules that holds the domain logic. Services reach data only through 19 repository modules, which in the present release use a client that reproduces the REST interface over browser storage. The rule and knowledge engine forms a separate column reached through a port; it is verified by its own tests, and connecting its output to the screens is the next integration stage.

:::figure arch | ../diagrams/png/fig_architecture.png | Layered architecture of the MyCA client tier | 12.5

## 4.2 Technology Stack

{tab:stack} lists the technologies with the versions installed on 7 December 2026, read from the installed packages. React provides the component model [@react], Vite the development server, the build and the glob import used by the rule loader [@viteglob], and Vitest the unit tests [@vitest]. The source tree holds 282 TypeScript files (34,426 lines, tests and demonstration data included): 12 pages, 120 components, 39 service modules, 19 repositories, 26 type files and 10 hooks.

:::table stack | Technology stack (installed versions) | w=3.2,2.2,5
| Concern | Version | Role in MyCA |
|---|---|---|
| React, React DOM | 19.3.0 | Component model and rendering |
| TypeScript | 5.8.3 | Static typing; `tsc --noEmit` is the lint script |
| Vite | 6.4.3 | Dev server, bundler, `import.meta.glob` |
| Tailwind CSS | 4.3.3 | Utility-first styling |
| React Router (HashRouter) | 7.18.4 | Routing that works on static hosting |
| lucide-react; motion | 0.546.0; 12.43.0 | Icons; animation |
| Vitest | 5.0.1 | Unit tests |
| Web Storage; Web Crypto | browser APIs | Persistence; SHA-256 through SubtleCrypto [@mdndigest] |

## 4.3 System Flowchart

Every navigation passes the access gate, a pure function that decides what the user may see. {fig:flow} shows the order of checks: wait while the authentication state loads; require sign-in; require acceptance of the current terms; require completed onboarding with at least one business; and only then show the application shell.

:::figure flow | ../diagrams/png/fig_access_gate.png | Flowchart of the access gate that guards every route | 10

## 4.4 Data Design

### 4.4.1 Browser Persistence

In the client tier, state that must survive a reload is stored as JSON in Web Storage under named keys: the data client uses the prefix `myca_v1_` (current user, token, remember-me flag, users, businesses, onboarding drafts, compliances, activities, documents and notifications), and the feature repositories use seventeen further `myca_*` keys. {tab:storage} groups them.

:::table storage | Groups of persisted keys (examples) | w=2.4,6.6
| Group | Keys |
|---|---|
| Compliance work | `myca_workflow_drafts`, `myca_workflow_completions`, `myca_escalation_requests` |
| Records | `myca_business_records`, `myca_record_transactions`, `myca_uploaded_intelligence`, `myca_extracted_field_overrides`, `myca_user_record_links` |
| Reconciliation, notices | `myca_reconciliation_streams`, `myca_discrepancy_resolutions`, `myca_government_notices` |
| Access, settings, history | `myca_business_members`, `myca_business_preferences`, `myca_accounting_connections_v1`, `myca_audit_ledger` |

### 4.4.2 Entity-Relationship Model

The diagram in {fig:er} describes the typed domain model; it is independent of the storage technology and maps directly onto the relational tables of the proposed server tier. A user reaches a business through a membership that carries the role and status. A business owns compliance items, records, discrepancies, notices, accounting connections and its audit chain; a compliance item has completion records that point to evidence records; a record has extracted fields; and a notice has attachments that may reference a record.

### 4.4.3 Rule-Dataset Schema

The rule data set is stored as JSON files validated by thirteen JSON Schemas. A procedure record groups the facts it needs, the predicates it uses, rules with conditions and outcomes, obligations with deadline definitions, calculations and evidence types. The measured totals are 93 records, 225 rules, 269 obligations, 74 calculations, 278 facts, 84 evidence types and two shared predicates. Annexure C shows an excerpt of one record.

:::figure er | ../diagrams/png/fig_er.png | Entity-relationship diagram of the principal domain entities | 12.5

## 4.5 Data Flow Diagrams

{fig:dfd0} is the context diagram. Users and external professionals are the real actors; accounting software is a source that runs in demonstration mode; government authorities appear only as places the user visits, since nothing is submitted; and the rule data set feeds the engine alone. {fig:dfd1} decomposes the system into eight processes and eight data stores; process 8.0 receives audit events from processes 1.0 to 7.0 and is the only writer of the ledger store. {fig:dfd2} expands process 3.0: the chosen obligation becomes a requirement list, each requirement is resolved against profile, records and accounting data with its provenance, gaps and conflicts set the readiness state, a professional-help assessment is prepared, values and confirmations are saved as a draft, and the completion is recorded with its evidence and one audit entry.

:::figure dfd0 | ../diagrams/png/fig_dfd0.png | Data-flow diagram, level 0 (context) | 11.5

:::figure dfd1 | ../diagrams/png/fig_dfd1.png | Data-flow diagram, level 1 | 10.5

:::figure dfd2 | ../diagrams/png/fig_dfd2.png | Data-flow diagram, level 2 (process 3.0, guided workflow) | 12

## 4.6 Module Implementation

### 4.6.1 Authentication and Onboarding

The login and sign-up forms validate the e-mail format, a password of at least eight characters and, for sign-up, a name of at least two characters, with pure validators that are unit-tested. The session is kept in local storage when the user asks to be remembered and in session storage otherwise. Acceptance of the terms and privacy policy is stored with the version and a timestamp, and the access gate blocks the application until the current version is accepted. The onboarding wizard offers ten entity types, from salaried individual and sole proprietorship to private limited company, LLP and trust; a business passes through six steps (entity selection, business information, identifiers, tax and financial scale, accounting systems, review) and a salaried individual through four, with the draft saved at each step.

### 4.6.2 Business Profile, Data Gaps and Home Dashboard

The function that derives data gaps compares the profile with the registrations that the entity would need: a missing tax-deduction number or GST number blocks applicability decisions; an employer-fund code is expected from twenty employees and an employee-insurance code from ten; a company needs its corporate identity number and an LLP its LLP identification number. Each gap carries a field label, an impact class and a sentence explaining why it matters. The companion function that summarises compliance health returns counts and sentences and, by test, never a numeric score, since one number would suggest a precision the data cannot support. The home dashboard turns these facts into a daily view: compliance health as short statements (for example, one filing overdue and three due within seven days), the next deadline, the profile-completion state with the items that would improve the recommendations, the record coverage of the current period, the lists "Action needed now", "Waiting on information" and "Upcoming deadlines", and the latest activity entries. Each summary can open an evidence panel that states its basis.

### 4.6.3 Compliance Centre, Calendar and Guided Workflow

The compliance centre lists ten sample obligations (GSTR-1, GSTR-3B, CMP-08, a TDS challan, the provident-fund ECR, the employee-insurance return, the professional-tax return, AOC-4, DIR-3 KYC and the reply to an assessment notice), each with its status, legal basis and the reason it applies. The calendar presents the same deadlines by month, with filters for this week, this month or all upcoming items, counts of overdue and due-soon items, and an evidence panel per deadline. Opening an obligation starts the workflow of {fig:activity}. Stages 1 to 6 explain and check; two decision points send the user to resolve blocking gaps or to assemble a professional hand-off package; stage 8 gives the link to the official portal, where the user files outside MyCA; and stages 9 and 10 record the reference number and attestation and store the completion with its evidence. Each requirement is classified as available, needs confirmation, missing, conflicting or incomplete, and the obligation as blocked, needs attention or ready for review. A completion appends one ledger entry.

:::figure activity | ../diagrams/png/fig_activity_workflow.png | Activity diagram of the ten-stage guided workflow | 11.5

### 4.6.4 Business Records and Document Intelligence

The Business Records tab has six sub-views: repository, transaction ledger, reconciliation, schedule, audit trail and integrations. A five-step wizard (type, period, source, file, review) registers a record. The browser computes the SHA-256 digest of the file through SubtleCrypto [@mdndigest] and stores it with the record; a newer version supersedes an older one, and superseded versions are ignored when coverage is calculated. Extracted values carry a confidence between 0 and 1, mapped to a level (high from 0.90, medium from 0.75, otherwise low). A value needs confirmation when its confidence is below 0.85 or its field is critical, and the user may confirm, correct or reject it; a correction is layered on top and keeps the original. In demonstration mode a deterministic extractor supplies representative values for each record category, which exercises the confirmation workflow end to end; the production extractor is the Python service of Section 3.1.5, and no recognition accuracy is claimed for the present release.

### 4.6.5 Reconciliation

A discrepancy carries two or more source values, each with a source type and a reference. The trust-hierarchy module orders them by the tiers of {tab:trust} and points to the highest-ranked value without selecting it. Resolution requires a note and one of five kinds. An unresolved conflict that involves an obligation blocks that obligation's readiness and stays a gap until the user records a resolution; both behaviours are covered by tests.

### 4.6.6 Notices and Escalation

A notice moves through five statuses (new, under review, action required, responded, closed) by a table of permitted transitions; for example, a closed notice can only be reopened to under review. Recording a response requires response details and a note, and closing or reopening requires a reason. Deadlines are classified as overdue, due today, due soon or upcoming, and a missing deadline is flagged and not hidden. Attachments are append-only, and the hand-off package states that nothing was sent. The explanation panel draws on static guidance and carries a not-advice disclaimer. The escalation module rates the need for professional help as not needed, recommended or required, with reasons, and does not imply that every item needs a professional.

### 4.6.7 Integrations, Assistant, Search, Settings and Export

The accounting-integration screens model a connection state machine, synchronisation history and field mapping; TallyPrime and Zoho Books are offered as connectors and QuickBooks, Busy and Marg are listed as forthcoming. In demonstration mode every connection runs against representative data and is marked as such. The MyCA assistant answers from a curated knowledge base of five procedure nodes (GSTR-1, TDS challan, EPFO ECR, AOC-4, GSTR-3B) by keyword matching and returns a structured answer that cites the procedures it used; because no language model is involved, every answer is traceable to its source. Global search is a client-side function over obligations, documents, records and profile facts. Settings has thirteen sections, some visible only with the matching permission, and the export service filters data sets by role, masks identifiers and writes an audit entry.

## 4.7 Service, Repository and API Layer

Services never touch storage directly. They call repository functions declared in a contracts file, and the repositories call a client that reproduces an HTTP API with latency, status codes and a typed error carrying field-level messages. An endpoint catalogue defines 25 routes under `/api/v1` (Annexure B); in the present release the client serves them locally, and in the server tier of Section 3.1.5 they become the Node.js API, so the request and response shapes are already fixed. Following the Repository pattern [@fowler02] and the ports-and-adapters idea [@cockburn05], the rule engine is likewise reached through a port with a setter.

## 4.8 Rule and Knowledge Engine

The engine converts the data set into answers in the steps of {fig:seq_rules}. The loader reads every rule file as raw text through the glob import of the build tool [@viteglob]; each file is parsed and validated on its own, so a malformed file yields a load-report entry and does not stop the others. For each rule the evaluator computes a three-valued result with Kleene's connectives [@kleene52]: a missing fact makes a condition unknown and is recorded in a trace. The deadline resolver computes a date from an anchor and an offset, clamps month ends (31 March plus six months gives 30 September), and returns no date, with the record's own reason, when the anchor is absent. Finally, hard constraints apply (a rule needing professional review always lands in the review bucket) and each obligation is placed in one of seven output buckets: applicable, not applicable, requires review, missing information, upcoming deadlines, overdue items and missing evidence. Two steps precede the engine's integration with the screens: a mapping from the application's business model to the data set's fact identifiers, and support for count-based conditions and period-based deadlines, which the evaluator at present reports as unknown and unresolved respectively.

:::figure seq_rules | ../diagrams/png/fig_seq_rules.png | Sequence diagram of rule loading and evaluation | 12

## 4.9 Authentication and Authorization

In a sign-in the page validates the form and calls the authentication context, which uses the service and the data client to read the stored user and write the session; a sign-in audit entry is then appended on a best-effort basis, so that a logging failure never blocks the user; and the access gate re-evaluates the state. Authorization uses one policy table that maps six roles to twenty permissions ({tab:rbac}). Membership is the source of truth for a role, and the user record is consulted only when a business has no membership rows. Suspended, removed and not-yet-accepted members are denied with a reason, time-limited access ends on its end date, and a business setting can switch off external professionals. The last active owner cannot be demoted, suspended or removed, and a suspended owner does not count as the safety net. A failed check throws a typed error and records a permission-denied event.

:::table rbac | Role–permission matrix (● = granted) | w=3.8,0.95,1.05,1,1.4,1.05,1.05
| Permission | Owner | Finance | Compl. | Employee | Ext. CA | Auditor |
|---|---|---|---|---|---|---|
| compliance.view | ● | ● | ● | ● | ● | ● |
| compliance.record_completion | ● | ● | ● | | | |
| compliance.escalate | ● | ● | ● | | ● | |
| records.view | ● | ● | ● | ● | ● | ● |
| records.upload | ● | ● | ● | ● | | |
| records.confirm_data | ● | ● | ● | | | |
| financials.view | ● | ● | ● | | ● | ● |
| reconciliation.resolve | ● | ● | ● | | | |
| notices.view | ● | ● | ● | ● | ● | ● |
| notices.manage | ● | ● | ● | | ● | |
| integrations.view | ● | ● | | | ● | ● |
| integrations.manage | ● | ● | | | | |
| business.view_identifiers | ● | ● | ● | | ● | ● |
| business.edit_profile | ● | | | | | |
| users.view | ● | ● | | | | |
| users.manage | ● | | | | | |
| audit.view | ● | ● | ● | | ● | ● |
| data.export | ● | ● | | | | |
| settings.preferences | ● | ● | ● | | | |
| settings.privacy | ● | | | | | |
| **Total granted** | **20** | **17** | **13** | **4** | **9** | **7** |

## 4.10 Security Implementation

**Tamper-evident ledger.** The ledger follows Section 3.2.5 and {fig:chain}. Appends are serialised through a promise queue so that concurrent writers receive consecutive sequence numbers, each business has its own chain, and the hash input is a stable serialisation that does not depend on key order. The service exposes no function that updates or deletes an entry. Events from the older per-feature trail are mirrored into the ledger as they occur, whereas earlier events that predate the ledger appear in the history view marked "earlier trail" and are not covered by the chain. The 26 action types fall into 11 categories: records (5), notices (6), profile (2), reconciliation (2), access (3), security (3), and one each for compliance, workflow, override, settings and data. SubtleCrypto requires a secure context; where it is unavailable a fallback hash keeps the chain consistent, and deployment over HTTPS ensures that SHA-256 is always used.

:::figure chain | ../diagrams/png/fig_audit_chain.png | Structure of the hash-chained audit ledger | 13.5

**Masking and validation.** PAN, GSTIN and account identifiers are shown in full only to roles with the identifier permission; others see the last four characters. Format validators check identifier lengths, e-mail syntax and password length before data is accepted.

**Security scope of the client tier.** In demonstration mode the sign-in does not verify passwords and issues a local session token, and multi-factor authentication is offered as a setting only. Permission checks in the browser guide the interface but can be bypassed with developer tools, which is why access-control guidance places enforcement on the server [@owasp21]; likewise, a ledger held in browser storage could be rewritten in full by someone who recomputes every hash. The server tier of Section 3.1.5 addresses each point through password hashing, middleware enforcement of the same policy table and a server-held chain key.
