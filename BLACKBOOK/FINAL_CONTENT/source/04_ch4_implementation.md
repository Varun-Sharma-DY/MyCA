# System Implementation

This chapter describes how the client tier realises the design of Chapter 3, from its architecture and data design to its modules, rule engine and security mechanisms.

## 4.1 Client-Tier Architecture

The client tier is delivered as a single-page application: the browser downloads the compiled bundle and runs the screens, services and data layer locally. {fig:arch} shows the structure. Screens and components form the presentation layer, which reads state from three nested React contexts (authentication, business and permission) and ten hooks. The hooks call a service layer of 39 modules that holds the domain logic. Services reach data only through 19 repository modules, which in the present release use a data client that reproduces the REST interface over browser storage. The rule and knowledge engine forms a separate column reached through a port; it is verified by its own tests, and connecting its output to the screens is the next integration stage.

:::figure arch | ../figures/diagrams/fig_architecture.png | Layered architecture of the MyCA client tier | 11

## 4.2 Technology Stack

{tab:stack} lists the technologies with the versions installed on 7 December 2026, read from the installed packages. React provides the component model [@react], Vite the development server, the production build and the glob import used by the rule loader [@viteglob], and Vitest the unit tests [@vitest]. The source tree holds 282 TypeScript files (34,426 lines, tests and demonstration data included): 12 pages, 120 components, 39 service modules, 19 repositories, 26 type files and 10 hooks.

:::table stack | Technology stack of the client tier (installed versions) | w=3.2,2.2,5
| Concern | Version | Role in MyCA |
|---|---|---|
| React, React DOM | 19.3.0 | Component model and rendering |
| TypeScript | 5.8.3 | Static typing; `tsc --noEmit` is the lint script |
| Vite | 6.4.3 | Development server, bundler, `import.meta.glob` |
| Tailwind CSS | 4.3.3 | Utility-first styling and responsive breakpoints |
| React Router (HashRouter) | 7.18.4 | Routing that works on static hosting |
| lucide-react; motion | 0.546.0; 12.43.0 | Icons; animation |
| Vitest | 5.0.1 | Unit tests |
| Web Storage; Web Crypto | browser APIs | Persistence; SHA-256 through SubtleCrypto [@mdndigest] |

## 4.3 System Flowchart

Every navigation passes the access gate, a pure function that decides what the user may see. {fig:flow} shows the order of checks: wait while the authentication state loads; require sign-in; require acceptance of the current terms; require completed onboarding with at least one business; check that the membership is active; check the permission of the requested tab; and only then render the page.

:::figure flow | ../figures/diagrams/fig_access_gate.png | Flowchart of the access gate that guards every route | 8.5

## 4.4 Data Design

### 4.4.1 Browser Persistence

In the client tier, state that must survive a reload is stored as JSON in Web Storage under named keys. The data client uses the prefix `myca_v1_` for the current user, session token, remember-me flag, users, businesses, onboarding drafts, compliance items, activities, documents and notifications, and the feature repositories use seventeen further `myca_*` keys, grouped in {tab:storage}.

:::table storage | Groups of persisted keys (examples) | w=2.4,6.6
| Group | Keys |
|---|---|
| Compliance work | `myca_workflow_drafts`, `myca_workflow_completions`, `myca_escalation_requests` |
| Records | `myca_business_records`, `myca_record_transactions`, `myca_uploaded_intelligence`, `myca_extracted_field_overrides`, `myca_user_record_links` |
| Reconciliation, notices | `myca_reconciliation_streams`, `myca_discrepancy_resolutions`, `myca_government_notices` |
| Access, settings, history | `myca_business_members`, `myca_business_preferences`, `myca_accounting_connections_v1`, `myca_audit_ledger` |

### 4.4.2 Entity-Relationship Model

The diagram in {fig:er} describes the typed domain model. A user reaches a business through a membership that carries the role and status. A business owns compliance items, records, discrepancies, notices, accounting connections and its audit chain; a compliance item has completion records that point to evidence records; a record has extracted fields; and a notice has attachments that may reference a record.


### 4.4.3 Rule-Dataset Schema

The rule data set is stored as JSON files validated by thirteen JSON Schemas. A procedure record groups the facts it needs, the predicates it uses, rules with conditions and outcomes, obligations with deadline definitions, calculations and evidence types. A rule condition is a tree of AND and OR nodes whose leaves test a named fact (for example, whether a GST registration is held and active) with operators for equality, set membership, numeric and date comparison, ranges and presence. The measured totals are 93 records, 225 rules, 269 obligations, 74 calculations, 278 facts, 84 evidence types and two shared predicates.

:::figure er | ../figures/diagrams/fig_er.png | Entity-relationship diagram of the principal domain entities | 9.5

## 4.5 Data Flow Diagrams

{fig:dfd0} is the context diagram. Users and external professionals are the actors; accounting software supplies data; government authorities appear only as places the user visits, since nothing is submitted; and the rule data set feeds the engine. {fig:dfd1} decomposes the system into eight processes and eight data stores, in which process 8.0 receives audit events from processes 1.0 to 7.0 and is the only writer of the ledger store. Process 3.0, the guided workflow, is expanded as an activity diagram in Section 4.6.4.

:::figure dfd0 | ../figures/diagrams/fig_dfd0.png | Data-flow diagram, level 0 (context) | 10.5

:::figure dfd1 | ../figures/diagrams/fig_dfd1.png | Data-flow diagram, level 1 | 10

## 4.6 Module Implementation

Each module below is described by its purpose, the interaction it supports, the data and business rules it applies, its relationship to other modules and its result for the user; Chapter 5 evaluates the corresponding screens.

### 4.6.1 Authentication and Onboarding

**Purpose and interaction.** The module establishes who the user is and which business they act for, so that every later screen can be tailored to the entity. The sign-in and sign-up forms validate the e-mail format, the presence of a password and, for sign-up, a password of at least eight characters and a name; failed checks are shown beside the field concerned. The session is kept in local storage when the user asks to be remembered and in session storage otherwise. Acceptance of the current terms is stored with its version and time and is required by the access gate. **Onboarding.** The wizard offers ten entity types, from salaried individual and sole proprietorship to private limited company, LLP and trust. A business passes through six steps (entity type, business information, identifiers, tax and financial scale, accounting systems, review) and a salaried individual through four, with the draft saved at each step so that onboarding can be resumed. **Outcome.** The completed profile determines which obligations, thresholds and gaps apply; a user with several businesses switches between them from the sidebar, and every module then reloads for the selected business.

### 4.6.2 Home Dashboard and Business Profile

**Purpose.** These modules show what needs attention now and what MyCA does not yet know. **Data gaps.** A pure function compares the profile with the registrations the entity would need: a missing tax-deduction account number or GST number blocks applicability decisions; an employer provident-fund code is expected from twenty employees and an employee-insurance code from ten; a company needs its corporate identity number and an LLP its LLP identification number. Each gap carries a field label, an impact class and a sentence explaining why it matters. **Dashboard.** The home page presents compliance health as statements (for example, one filing overdue, three due within seven days and one waiting on missing information) rather than a single score, because one number would suggest a precision that the data cannot support; a unit test asserts that no numeric score field is produced. It also shows the next deadline, the profile-completion state with the specific items that would improve the recommendations, the record coverage of the current period, and lists headed "Action needed now", "Waiting on information" and "Upcoming deadlines". **Profile.** The profile groups legal identity, operations, tax registrations and the financial profile; identifiers are masked for roles without the identifier permission, and only the owner may edit it.

### 4.6.3 Compliance Centre and Calendar

**Purpose.** The compliance centre is the register of obligations. The demonstration business has ten obligations across GST, TDS, payroll, company law and a notice reply. **Interaction and rules.** Obligations can be filtered by status (due soon, overdue, upcoming, completed, needs information, not applicable), by sector (GST, income tax, company law, payroll, other) and by text search. Each card states the reason the obligation applies, the due date with the days remaining or overdue, the business's own record-collection cadence, the required information and the legal basis. An obligation that cannot yet be scoped, such as DIR-3 KYC without director identification numbers, shows what is missing and offers "Provide information" instead of the workflow, and an obligation that does not apply (CMP-08 for a regular GST registrant) states why. **Calendar.** The calendar presents the same deadlines in date order for the month of the reference date, with filters for this week, this month or all upcoming items, counts of overdue and due-soon items, and a link from each deadline to its procedure.

### 4.6.4 Guided Compliance Workflow

**Purpose.** The workflow turns an obligation into an ordered preparation process ({fig:activity}). Stages 1 to 6 explain the obligation, why it applies, the information and documents required, what MyCA already holds with its provenance, and what is missing or in conflict. Two decision points then send the user either to resolve blocking gaps or to assemble a professional hand-off package. Stage 7 prepares and reviews the values, stage 8 links to the official portal where the user files outside MyCA, and stages 9 and 10 record the acknowledgement reference with an attestation and store the completion with its evidence. **Rules.** Each requirement is classified as available, needs confirmation, missing, conflicting or incomplete; a value typed by the user is labelled user-supplied, a rejected extracted value is never used, and an obligation reaches "ready for review" only when nothing is missing, unconfirmed or in conflict. **Outcome.** A completion appends one ledger entry, so the preparation record of every filing can be reconstructed later.

:::figure activity | ../figures/diagrams/fig_activity_workflow.png | Activity diagram of the ten-stage guided workflow | 9.5

### 4.6.5 Business Records, Transactions and Collection Schedule

**Purpose.** This module holds the evidence on which every other module relies. The Business Records page shows the period's completeness and offers six sub-views: repository, transaction ledger, reconciliation, collection schedule, audit trail and integrations. **Upload and integrity.** A five-step wizard (type, period, source, file, review) registers a record. The browser computes the SHA-256 digest of the file [@mdndigest] and stores it with the record; a newer version supersedes an older one, and superseded versions are ignored when coverage is calculated. **Extracted values.** Each extracted value carries a confidence between 0 and 1, mapped to a level (high from 0.90, medium from 0.75, otherwise low), and the page and row it came from. A value needs confirmation when its confidence is below 0.85 or its field is critical; the user may confirm, correct or reject it, and a correction is layered on top of the original rather than replacing it. In demonstration mode a deterministic extractor supplies representative values for each record category, which exercises this confirmation workflow end to end; production extraction is the Python service of Section 3.2.5. **Transactions.** The transaction ledger lists the lines read from records, each with one of sixteen categories, a classification confidence, a trace to its source document and a reconciliation status; when the user reclassifies a line, the change is recorded in the audit trail. A quick action records a compliance transaction (a statutory challan, a TDS withholding entry or an invoice batch) and, when a challan is linked to an obligation, records the corresponding completion. **Schedule.** The collection schedule stores the business's preferred collection frequency, its collection window and the reminder channels it wishes to use.

### 4.6.6 Reconciliation

**Purpose.** Reconciliation surfaces disagreements between sources before they reach a return. Six comparison streams pair sources such as bank and sales, sales and GST reported, purchases and GST input credit, and profile and records. **Rules.** A discrepancy holds two or more source values, each with its source type and a reference to the record, page or row. The trust-hierarchy module orders the values by the tiers of {tab:trust} and points to the highest-ranked one without selecting it. Items are classified as matched, partially matched, missing, duplicate, conflict or needs review, and each shows the filings it affects and a suggested next action. **Interaction.** "Record my decision" opens a dialog offering the five resolution kinds and requiring a note; the conflicting values remain visible and no record is changed. **Relationship and outcome.** An unresolved discrepancy that affects an obligation blocks that obligation's readiness in the workflow, so a conflict cannot be filed over unnoticed; both behaviours are covered by tests.

### 4.6.7 Government Notices and Escalation

**Purpose.** The notice register keeps every communication from an authority with its deadline, documents and history. **Rules.** A notice moves through five statuses (new, under review, action required, responded, closed) along a table of permitted transitions; a closed notice, for example, can only be reopened to "under review". Recording a response requires the response details and a note, and closing or reopening requires a reason. Deadlines are classified as overdue, due today, due soon or upcoming, and a missing deadline is flagged rather than hidden. Documents are append-only and labelled with their trust tier, and the summary typed by the user is labelled user-entered because the notice itself is the authoritative source. **Interaction and outcome.** An explanation panel describes the type of notice from the knowledge base with a not-advice statement, and the escalation module rates the need for professional help as not needed, recommended or required, with reasons. A hand-off package collects the notice, its documents and notes for a professional and states that nothing has been sent to the authority.

### 4.6.8 Users, Roles and Permissions

**Purpose.** This module lets an owner decide who can see and do what. **Interaction.** The Users & Access settings list every member with role and status. An owner invites a person by e-mail and name, assigns a role, changes it, suspends or removes the member, and sets an access end date. **Rules.** An invitation requires a valid e-mail and a role from the assignable list; an external professional must have an access end date; a person cannot be invited twice; members are never deleted, only marked removed; and the last active owner cannot be demoted, suspended or removed. A pending invitation is accepted automatically when the invited person signs in. **Outcome.** Every change is written to the audit ledger, and the resolved role immediately changes the navigation, the masking of identifiers and the actions offered on every screen (Section 4.9).

### 4.6.9 Activity History

The activity history in Settings is the user-facing view of the audit ledger: entries show actor, role, time and previous and new values, can be filtered by category, actor, text and date, and a "Verify integrity" control re-computes the chain and reports the first broken entry, if any. Events that predate the ledger appear labelled as an earlier trail and are not covered by the chain (Section 4.10).

### 4.6.10 Notifications, Quick Actions and Search

Notifications of four types (urgent, deadline, system, success) are listed from the header with links to the items concerned; quick actions give one-click access to seven frequent tasks; and global search covers obligations, documents, records and profile facts, returning typed results that open the relevant screen.

### 4.6.11 MyCA Assistant

The assistant answers questions from a curated knowledge base of five procedure nodes (GSTR-1, TDS challan, EPFO ECR, AOC-4 and GSTR-3B). A question is matched to a node by keywords, and its intent (why an obligation applies, which documents are needed, or the consequences of delay) selects the part returned, grounded in the business's entity type, state and employee count. Each answer cites its procedures and statutory sections with a disclaimer; because no language model is involved, every answer is traceable to its source.

### 4.6.12 Accounting Integrations

**Purpose.** This module models how accounting data enters MyCA without MyCA writing to the accounting system. Five providers are described with their connection method: TallyPrime through a local desktop connector, Zoho Books through cloud authorisation, and QuickBooks, Busy and Marg listed as forthcoming. A connection moves through nine states, from not connected through connecting, connected, syncing and sync complete or failed, to disconnected or connection required. The screens provide sync settings, sync history, field mapping, a viewer for normalised records and a CSV or spreadsheet import as fallback, and each provider lists what MyCA will and will not access. **Demonstration behaviour.** In demonstration mode connections and synchronisation run against representative data and are labelled as such; live connectors belong to the fourth integration increment of Section 3.2.7.

### 4.6.13 Settings and Data Export

Settings contains thirteen sections, from the account and business to preferences, privacy, sessions, export and the activity history; sections that require a permission appear only to roles that hold it. A business setting can switch off access for external professionals. The export service offers seven data sets (profile, obligations, record metadata, notices, reconciliation items, members and activity history) in a versioned JSON format. Each data set is offered only to roles permitted to see it, identifiers are masked unless the role may view them, file contents are excluded, and every export is recorded in the activity history.

## 4.7 Service, Repository and API Layer

Services never touch storage directly. They call repository functions whose contracts are declared in one file (the audit contract, for instance, offers listing and appending but no update or delete), and the repositories call a data client that reproduces an HTTP API with latency, status codes, typed field-level errors and a common response envelope. The 25-route catalogue fixes the shapes that the target backend implements (Section 3.2.2). Following the Repository pattern [@fowler02] and the ports-and-adapters idea [@cockburn05], the rule engine is likewise reached through a port that accepts another implementation.

## 4.8 Rule and Knowledge Engine

The engine converts the data set into answers in the steps of {fig:seq_rules}. The loader reads every rule file through the glob import of the build tool [@viteglob] and validates each file on its own, so a malformed file is reported without stopping the others. For each rule the evaluator computes a three-valued result with Kleene's connectives [@kleene52]: a missing fact makes a condition unknown and is recorded in a trace. The deadline resolver computes a date from an anchor and an offset, clamps month ends (31 March plus six months gives 30 September), and returns no date, with the record's own reason, when the anchor is absent. Hard constraints are then applied (a rule needing professional review always lands in the review bucket) and each obligation is placed in one of seven output buckets: applicable, not applicable, requires review, missing information, upcoming deadlines, overdue items and missing evidence. Integration with the screens requires a mapping from the application's business model to the data set's fact identifiers and support for count-based conditions and period-based deadlines, which the evaluator currently reports as unknown and unresolved respectively.

:::figure seq_rules | ../figures/diagrams/fig_seq_rules.png | Sequence diagram of rule loading and evaluation | 9

## 4.9 Authentication and Authorization

In a sign-in, the page validates the form, the authentication context reads the stored user and writes the session, a sign-in entry is appended to the ledger on a best-effort basis so that a logging failure never blocks the user, and the access gate re-evaluates the state. Authorisation uses one policy table that maps six roles to twenty permissions ({tab:rbac}). Membership is the source of truth for a role, and the role on the user record is consulted only for a business that has no membership rows yet. Suspended, removed and not-yet-accepted members are denied with a reason, time-limited access ends on its end date, and a business setting can switch off external professionals. A denied check throws a typed error and records a permission-denied event, and the interface explains which role would be needed.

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

**Tamper-evident ledger.** The ledger follows Section 3.3.5 and {fig:chain}. Appends are serialised through a promise queue so that concurrent writers receive consecutive sequence numbers, each business has its own chain, and the hash input is a stable serialisation that does not depend on key order. The service exposes no function that updates or deletes an entry. The 26 action types fall into eleven categories: records (5), notices (6), profile (2), reconciliation (2), access (3), security (3), and one each for compliance, workflow, override, settings and data. SubtleCrypto requires a secure context; where it is unavailable a fallback hash keeps the chain consistent, and serving the application over HTTPS ensures that SHA-256 is always used.

:::figure chain | ../figures/diagrams/fig_audit_chain.png | Structure of the hash-chained audit ledger | 10.5

**Masking and validation.** PAN, GSTIN and account identifiers are shown in full only to roles with the identifier permission; other roles see the last four characters. Validators check identifier formats, e-mail syntax and password length before data is accepted.

**Security scope of the client tier.** In demonstration mode the sign-in does not verify passwords against a stored credential and issues a local session token, and multi-factor authentication is offered as a setting only. Client-side permission checks guide the interface but can be bypassed, which is why enforcement belongs on the server [@owasp21], and a ledger held in browser storage could be rewritten in full by someone who recomputes every hash. The target backend addresses each point through Argon2id password hashing, server sessions, middleware enforcement of the same policy table, row security in PostgreSQL and a server-held chain key (Section 3.2.4).
