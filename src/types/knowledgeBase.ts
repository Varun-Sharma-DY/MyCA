/**
 * Mirrors the schemas under MyCA_Database/business-comply/data/schemas/*.json
 * (rule_record_schema.json v1.1.0 and the schemas it composes). This is a reading
 * of an existing, external schema — not a new one. Field names and shapes must
 * stay in lockstep with those JSON Schemas; do not add fields here that the
 * schema does not define, and do not invent a stricter shape than the schema
 * actually requires (several fields are deliberately nullable in the source).
 */

export type ConfidenceLevel =
  | 'VERIFIED_PRIMARY'
  | 'SUPPORTED_PRIMARY'
  | 'SECONDARY_SUPPORTED'
  | 'REQUIRES_VERIFICATION'
  | 'PROFESSIONAL_REVIEW';

export interface SourceRef {
  file: string;
  section: string;
}

export interface NumericProvenance {
  prov_id: string;
  value: number | string;
  unit: 'INR' | 'days' | 'months' | 'years' | 'percent' | 'count' | 'date' | 'per_day_INR';
  literal: string;
  file: string;
  section: string;
  compare: 'numeric' | 'literal_only';
  note?: string;
}

export interface ConflictReference {
  conflict_id: string;
  file_path: string;
  status: 'UNRESOLVED' | 'RESOLVED';
  possible_interpretations?: { interpretation: string; source: string; conditions_if_true?: ConditionNode }[];
}

/* ----------------------------------------------------------- condition tree */

export type ConditionOperator =
  | 'equals' | 'not_equals'
  | 'greater_than' | 'greater_than_or_equal'
  | 'less_than' | 'less_than_or_equal'
  | 'between' | 'in' | 'not_in' | 'boolean' | 'is_set'
  | 'date_equals' | 'date_before' | 'date_after' | 'date_on_or_before' | 'date_on_or_after' | 'date_between';

/** A leaf value can be a literal, or `{ fact }` to compare against another fact (optionally date-offset). */
export type ConditionLeafValue =
  | string | number | boolean | null
  | (string | number)[]
  | { fact: string; offset?: { years?: number; months?: number; days?: number } };

export interface ConditionLeaf {
  fact: string;
  op: ConditionOperator;
  value: ConditionLeafValue;
  /** numeric_provenance id — required by the authoring-time validator whenever value is a number or ISO date literal. */
  prov?: string;
  note?: string;
}

export interface ConditionBranch {
  op: 'AND' | 'OR' | 'NOT';
  children: ConditionNode[];
  note?: string;
}

/** A named, reusable condition — shared (`_shared/predicates.json`) or defined locally in a record's own `predicates[]`. */
export interface ConditionPredicateRef {
  ref: string;
  note?: string;
}

export interface ConditionCountLeaf {
  count: { collection_fact: string; where: ConditionNode };
  op: 'equals' | 'greater_than' | 'greater_than_or_equal' | 'less_than' | 'less_than_or_equal';
  value: number;
  prov?: string;
  note?: string;
}

export type ConditionNode = ConditionLeaf | ConditionBranch | ConditionPredicateRef | ConditionCountLeaf;

export function isConditionBranch(n: ConditionNode): n is ConditionBranch {
  return 'op' in n && (n.op === 'AND' || n.op === 'OR' || n.op === 'NOT') && 'children' in n;
}
export function isConditionPredicateRef(n: ConditionNode): n is ConditionPredicateRef {
  return 'ref' in n;
}
export function isConditionCountLeaf(n: ConditionNode): n is ConditionCountLeaf {
  return 'count' in n;
}
export function isConditionLeaf(n: ConditionNode): n is ConditionLeaf {
  return 'fact' in n && !('count' in n);
}

/* -------------------------------------------------------------- date engine */

export type DeadlineType =
  | 'FIXED_CALENDAR_DATE' | 'DAYS_AFTER_EVENT' | 'DAYS_BEFORE_EVENT' | 'MONTH_END'
  | 'QUARTER_END' | 'FINANCIAL_YEAR_END' | 'ASSESSMENT_YEAR_RULE' | 'ANNIVERSARY'
  | 'RENEWAL_WINDOW' | 'GRACE_PERIOD' | 'SEQUENTIAL_DEPENDENCY' | 'CYCLE';

export type Determinability = 'DETERMINISTIC' | 'REQUIRES_EVENT_FACT' | 'UNRESOLVED_IN_SOURCE' | 'PROFESSIONAL_REVIEW';

export interface DateOffset {
  years?: number;
  months?: number;
  days?: number;
}

export interface DeadlineResolutionCase {
  when: ConditionNode;
  due_date: string;
  confidence: ConfidenceLevel;
  prov: string;
  src: SourceRef;
  note?: string;
}

export interface DeadlineUnresolvedCase {
  when: ConditionNode;
  reason: string;
  src: SourceRef;
}

export interface DateDeadline {
  deadline_type: DeadlineType;
  anchor?: string | null;
  offset?: DateOffset | null;
  stated_result?: string | null;
  determinability: Determinability;
  resolution_cases?: DeadlineResolutionCase[];
  unresolved_when?: DeadlineUnresolvedCase[];
  observed_date_rule?: 'next_working_day' | 'previous_working_day' | 'no_adjustment' | null;
  period_overrides?: { period: string; due_date: string; prov: string }[];
  prov?: string[];
  src?: SourceRef;
  note?: string;
  caveat_ids?: string[];
}

/* -------------------------------------------------------------------- rule */

export interface RuleException {
  exception_id: string;
  condition: ConditionNode;
  resulting_outcome: 'not_applicable' | 'requires_review' | 'applies_with_review';
  note: string;
  src: SourceRef;
  caveat_ids?: string[];
  conflict_refs?: string[];
}

export interface RuleDefinition {
  rule_id: string;
  procedure_id: string;
  rule_version: string;
  title: string;
  jurisdiction?: { level: 'central' | 'state' | 'state_group' | 'municipal'; states?: string[] | null } | null;
  effective_from: string | null;
  effective_from_prov?: string | null;
  effective_to?: string | null;
  effective_to_prov?: string | null;
  priority: number;
  conditions: ConditionNode;
  /** fact_ids read by conditions and exceptions. */
  inputs: string[];
  outputs: { obligation_ids: string[] };
  exceptions?: RuleException[];
  /** rule_ids / obligation_ids / procedure_ids that must be evaluated or satisfied first. */
  dependencies?: string[];
  confidence: ConfidenceLevel;
  confidence_basis: string;
  requires_verification: boolean;
  professional_review_required: boolean;
  src: SourceRef;
  conflict_refs?: string[];
  possible_interpretations?: { interpretation: string; source: string; outcome: string }[];
  caveat_ids?: string[];
}

/* -------------------------------------------------------------- obligation */

export type ObligationKind = 'FILING' | 'ACTION' | 'PAYMENT' | 'RECORD_KEEPING' | 'RISK_WINDOW' | 'REVIEW';
export type ObligationFrequency = 'MONTHLY' | 'QUARTERLY' | 'ANNUAL' | 'EVENT_BASED' | 'ONE_TIME' | 'CONTINUOUS' | 'TRIENNIAL';

export type ObligationRuntimeStatus =
  | 'NOT_YET_DUE' | 'UPCOMING' | 'DUE' | 'OVERDUE'
  | 'FILED_ON_TIME' | 'FILED_LATE' | 'WAIVED' | 'NOT_APPLICABLE';

export interface ResponsibleParty {
  party: 'company' | 'board_of_directors' | 'shareholders' | 'director' | 'llp' | 'designated_partners' | 'auditor' | 'professional';
  /** True when the filer is outside the customer (e.g. the resigning auditor files ADT-3): MyCA can track but not perform it. */
  company_external?: boolean;
  signatory?: string | null;
  note?: string;
}

export interface InstanceScope {
  level: 'entity' | 'person';
  collection_fact?: string;
  where?: ConditionNode;
}

export interface FormOption {
  option_id: string;
  form_id: string | null;
  form_name?: string;
  when: ConditionNode;
  confidence: ConfidenceLevel;
  caveat_ids?: string[];
  src: SourceRef;
}

export interface FormSelection {
  mode: 'exactly_one';
  options: FormOption[];
}

export interface Prerequisite {
  description: string;
  condition?: ConditionNode;
  src: SourceRef;
}

export interface PaymentRequirement {
  required: boolean;
  description?: string;
  calculation_id?: string | null;
}

export interface Penalty {
  penalty_id: string;
  type: 'late_fee' | 'penalty' | 'fine' | 'interest' | 'relief';
  description: string;
  applies_to: 'company' | 'officer_in_default' | 'llp' | 'designated_partner' | 'auditor' | 'director';
  calculation_id?: string | null;
  amount_min?: number | null;
  amount_max?: number | null;
  prov?: string[];
  confidence: ConfidenceLevel;
  conflict_refs?: string[];
  caveat_ids?: string[];
  src: SourceRef;
}

export interface Consequence {
  type: 'director_disqualification' | 'blocks_obligations' | 'strike_off_exposure' | 'name_reservation_lapse' | 'din_deactivation' | 'business_restriction' | 'blocks_strike_off' | 'other';
  description: string;
  obligation_ids?: string[];
  prov?: string[];
  confidence: ConfidenceLevel;
  caveat_ids?: string[];
  src: SourceRef;
}

export interface ObligationDefinition {
  obligation_id: string;
  procedure_id: string;
  title: string;
  action: string;
  obligation_kind: ObligationKind;
  responsible_party: ResponsibleParty;
  applicable_entity_types: string[];
  instance_scope: InstanceScope;
  /** null = applies whenever an outputting rule fires. Otherwise evaluated after the rule fires. */
  trigger: ConditionNode | null;
  frequency: ObligationFrequency;
  deadline: DateDeadline;
  required_forms?: { form_id: string; form_name: string; note?: string }[];
  form_selection?: FormSelection | null;
  prerequisites?: Prerequisite[];
  required_evidence?: string[];
  payment_requirement?: PaymentRequirement | null;
  penalties?: Penalty[];
  consequences?: Consequence[];
  evidence_produced?: string[];
  confidence: ConfidenceLevel;
  confidence_basis: string;
  requires_verification: boolean;
  professional_review_required: boolean;
  src: SourceRef;
  conflict_refs?: string[];
  caveat_ids?: string[];
}

/* ---------------------------------------------------------------- support */

export interface PredicateDefinition {
  predicate_id: string;
  title: string;
  condition: ConditionNode;
  /** If this evaluates FALSE, the predicate itself yields UNKNOWN, not FALSE. */
  valid_when?: ConditionNode;
  effective_from?: string | null;
  effective_from_prov?: string | null;
  confidence: ConfidenceLevel;
  src: SourceRef;
  caveat_ids?: string[];
}

export type CalculationExpr =
  | { const: number; prov?: string }
  | { var: string }
  | { op: 'add' | 'sub' | 'mul' | 'min' | 'max'; args: CalculationExpr[] }
  | { op: 'slab'; var: string; bands: { upto: number; value: number; prov: string }[]; above?: { value: number; prov: string }; boundary_note?: string };

export interface CalculationDefinition {
  calculation_id: string;
  procedure_id: string;
  title: string;
  inputs: { name: string; source: 'fact' | 'derived_runtime' | 'calculation'; fact_id?: string; calculation_id?: string; description?: string }[];
  expression: CalculationExpr;
  units: string;
  per?: string;
  thresholds?: string[];
  rounding?: string | null;
  output: string;
  effective_from?: string | null;
  effective_to?: string | null;
  requires_official_record_check?: boolean;
  confidence: ConfidenceLevel;
  confidence_basis?: string;
  src: SourceRef;
  conflict_refs?: string[];
  caveat_ids?: string[];
}

export type CaveatType =
  | 'REQUIRES_VERIFICATION' | 'OPEN_QUESTION' | 'CURRENCY' | 'PENDING_LAW'
  | 'HISTORICAL' | 'TIME_LIMITED' | 'EXTRACTION_NOTE' | 'PROVENANCE_CORRECTION' | 'CONFLICT';

export interface Caveat {
  caveat_id: string;
  type: CaveatType;
  /** User-renderable. Carried verbatim into engine output. */
  text: string;
  src: SourceRef;
  conflict_ref?: string | null;
}

export interface NotConvertedItem {
  item: string;
  reason: string;
  src: SourceRef;
}

export interface EvidenceUsage {
  evidence_type_id: string;
  obligation_ids: string[];
  why_required: string;
  when_required: string;
  required_when?: ConditionNode;
  src: SourceRef;
}

export interface FactUsage {
  fact_id: string;
  /** Without this fact, this procedure's applicability cannot be decided — surfaces in missing_information. */
  mandatory: boolean;
  used_for: 'applicability' | 'form_selection' | 'deadline' | 'calculation' | 'instance_scope' | 'prerequisite' | 'evidence';
  note?: string;
}

export interface ProcedureIndex {
  procedure_id: string;
  procedure_name: string;
  domain: string;
  compliance_category?: string;
  authority: string;
  applicable_entity_types?: string[];
  source_files: { procedure_file: string; extracted_knowledge_file?: string | null; sources_file?: string | null };
  legal_basis?: { act: string; section?: string | null; rule?: string | null; notification?: string | null; successor_provision?: string | null }[];
  verification_status?: string;
  confidence: ConfidenceLevel;
  open_questions?: string[];
  conflict_refs?: string[];
  requires_human_review?: boolean;
  human_review_reasons?: string[];
  dialect: 'A_template' | 'B_userfacing' | 'unclassified';
  extraction_status: 'NOT_STARTED' | 'T1_DIRECT' | 'T2_NORMALIZED' | 'T3_INCOMPLETE' | 'EXTRACTED' | 'REVIEWED';
  emitted_rule_ids?: string[];
  emitted_obligation_ids?: string[];
  mvp_scope?: boolean;
  last_verified?: string | null;
}

/**
 * The canonical storage unit of research/04_rules/<domain>/<PROC-ID>.json — one file
 * per procedure. This is the exact shape rule_record_schema.json (v1.1.0) defines.
 */
export interface RuleRecord {
  schema_version: '1.1.0';
  /** Equals procedure.procedure_id. */
  record_id: string;
  procedure: ProcedureIndex;
  extraction: {
    batch: string;
    extracted_on: string;
    dialect_mapping: 'A_template' | 'B_userfacing' | 'unclassified';
    sections_read: string[];
    confidence_mapping: string;
    notes?: string[];
  };
  facts_used: FactUsage[];
  predicates?: PredicateDefinition[];
  rules: RuleDefinition[];
  obligations: ObligationDefinition[];
  calculations?: CalculationDefinition[];
  evidence_used?: EvidenceUsage[];
  numeric_provenance: NumericProvenance[];
  caveats: Caveat[];
  not_converted: NotConvertedItem[];
}

/* --------------------------------------------------------- shared registries */

export interface FactRegistryEntry {
  fact_id: string;
  name: string;
  scope: 'entity' | 'person' | 'context' | 'derived' | 'collection';
  path: string;
  data_type: 'boolean' | 'integer' | 'number_inr' | 'date' | 'enum' | 'string' | 'financial_year' | 'array';
  allowed_values?: (string | number)[] | null;
  allowed_values_basis?: string | null;
  source_type: 'USER_INPUT' | 'DOCUMENT_UPLOAD' | 'SYSTEM_DERIVED' | 'INTEGRATION_DERIVED' | 'PROFESSIONAL_DETERMINATION' | 'EVALUATION_CONTEXT';
  automatable: boolean | 'PARTIAL';
  /** True where the fact is itself a professional determination — must never be asked of the end user as a plain field. */
  requires_professional_input: boolean;
  bp_source_id?: string | null;
  new_field?: boolean;
  derivation?: string | null;
  description: string;
  introduced_by?: string;
}

export interface EvidenceRegistryEntry {
  evidence_type_id: string;
  title: string;
  description: string;
  source_type: 'USER_INPUT' | 'DOCUMENT_UPLOAD' | 'SYSTEM_DERIVED' | 'INTEGRATION_DERIVED' | 'THIRD_PARTY_FILING';
  automatable: boolean | 'PARTIAL';
  requires_professional_input: boolean;
  provided_by: 'company' | 'llp' | 'directors' | 'designated_partners' | 'auditor' | 'professional' | 'government_portal' | 'bank';
  myca_can_verify: 'AUTOMATIC' | 'PARTIAL' | 'PRESENCE_ONLY' | 'NO';
  verification_status?: string;
  retention?: { years?: number | null; prov?: string | null; note?: string } | null;
  src: SourceRef;
  note?: string;
}

/* -------------------------------------------------------------- load results */

/**
 * Outcome of reading and structurally validating one file under research/04_rules/.
 * A malformed file always yields `ok: false` here — it never throws past the loader.
 */
export type LoadedRuleFile =
  | { ok: true; path: string; record: RuleRecord }
  | { ok: false; path: string; stage: 'read' | 'parse' | 'validate'; errors: string[] };

/**
 * Explicit type-predicate guards for LoadedRuleFile. This project's tsconfig does not set
 * `strict` (so `strictNullChecks` is off), and TypeScript's control-flow narrowing of a
 * plain `if (!result.ok)` check on an object-literal discriminated union is unreliable
 * without it — verified directly against this project's own tsc. An explicit `is`
 * predicate narrows correctly regardless, so every call site uses these instead of
 * relying on the property check to narrow itself.
 */
export function isRuleFileLoaded(r: LoadedRuleFile): r is { ok: true; path: string; record: RuleRecord } {
  return r.ok === true;
}
export function isRuleFileInvalid(r: LoadedRuleFile): r is { ok: false; path: string; stage: 'read' | 'parse' | 'validate'; errors: string[] } {
  return r.ok === false;
}

export interface KnowledgeBaseLoadReport {
  rootPath: string;
  totalFiles: number;
  loadedRecords: number;
  invalidFiles: { path: string; stage: string; errors: string[] }[];
  loadedAt: string;
}
