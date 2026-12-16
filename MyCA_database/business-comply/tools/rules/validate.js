'use strict';
/**
 * Validates the rule dataset in research/04_rules/.
 *
 * Checks, in order of importance:
 *  1. Referential integrity (facts, obligations, predicates, calcs, evidence, caveats, conflicts, source files).
 *  2. Safety invariants (no VERIFIED_PRIMARY; PROFESSIONAL_REVIEW implies routing; REQUIRES_VERIFICATION implies a caveat).
 *  3. NUMERIC PROVENANCE: every legal figure must (a) carry a prov id, (b) have its literal appear verbatim
 *     in the cited section of the cited research file, and (c) for compare="numeric", parse back to the stored value.
 *
 * Exit code 1 on any ERROR. Warnings do not fail the run.
 */
const L = require('./lib');

const errors = [], warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

const ds = L.loadDataset();
const stats = { records: 0, rules: 0, obligations: 0, calculations: 0, deadlines: 0, prov: 0, caveats: 0, facts: ds.facts.length, evidence: ds.evidence.length, predicates: ds.predicateById.size };

/* ---------------------------------------------------- collect ids + checks */

const externallyReferencedProv = new Set();
for (const e of ds.evidence) if (e.retention && e.retention.prov) externallyReferencedProv.add(e.retention.prov);

const seen = new Map();
function unique(kind, id, where) {
  const key = `${kind}:${id}`;
  if (seen.has(key)) err(where, `duplicate ${kind} id ${id} (also in ${seen.get(key)})`);
  else seen.set(key, where);
}

const allObligationIds = new Set(ds.obligationById.keys());
const sourceCache = new Map();
function sectionText(file, section) {
  const key = `${file}::${section}`;
  if (sourceCache.has(key)) return sourceCache.get(key);
  const txt = L.readSourceFile(file);
  let val = null;
  if (txt === null) val = { missingFile: true };
  else {
    const sec = L.extractSection(txt, section);
    val = sec === null ? { missingSection: true, fileText: txt } : { text: sec, fileText: txt };
  }
  sourceCache.set(key, val);
  return val;
}

function checkSrc(src, where) {
  if (!src) { err(where, 'missing src'); return; }
  const s = sectionText(src.file, src.section);
  if (s.missingFile) err(where, `src file not found: ${src.file}`);
  else if (s.missingSection) err(where, `src section not found: "${src.section}" in ${src.file}`);
}

/** Every numeric/date literal used in logic must carry a prov id. */
function checkLeafProv(node, where, recordProv) {
  if (!node) return;
  if (node.ref) return;
  if (node.op === 'AND' || node.op === 'OR' || node.op === 'NOT') {
    node.children.forEach(c => checkLeafProv(c, where, recordProv));
    return;
  }
  if (node.count) {
    checkLeafProv(node.count.where, where, recordProv);
    if (typeof node.value === 'number' && !node.prov && !node.structural)
      err(where, `count leaf value ${node.value} has no prov (set structural:true if it is a presence test, not a legal figure)`);
    if (node.prov) checkProvRef(node.prov, where, recordProv);
    return;
  }
  if (node.prov) checkProvRef(node.prov, where, recordProv);
  const v = node.value;
  const isNumeric = typeof v === 'number';
  const isDateLiteral = typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
  if ((isNumeric || isDateLiteral) && node.op !== 'is_set' && node.op !== 'boolean') {
    if (!node.prov) err(where, `leaf ${node.fact} ${node.op} ${v} has no prov id (untraced figure)`);
  }
}

function checkProvRef(provId, where, recordProv) {
  if (!ds.provById.has(provId)) err(where, `prov id ${provId} not defined`);
  else recordProv.add(provId);
}

function checkExpr(expr, where, recordProv) {
  if ('const' in expr) {
    if (!expr.prov) err(where, `calculation constant ${expr.const} has no prov id`);
    else checkProvRef(expr.prov, where, recordProv);
    return;
  }
  if (expr.op === 'slab') {
    for (const b of expr.bands) {
      if (!b.prov) err(where, `slab band value ${b.value} has no prov id`);
      else checkProvRef(b.prov, where, recordProv);
    }
    if (expr.above) {
      if (!expr.above.prov) err(where, `slab above-value ${expr.above.value} has no prov id`);
      else checkProvRef(expr.above.prov, where, recordProv);
    }
    return;
  }
  if ('var' in expr) return;
  expr.args.forEach(a => checkExpr(a, where, recordProv));
}

/* ----------------------------------------------------------- per-record */

for (const { file, data } of ds.records) {
  stats.records++;
  const rid = data.record_id;
  const usedProv = new Set();

  if (data.schema_version !== '1.1.0') err(rid, `unexpected schema_version ${data.schema_version}`);
  if (!data.procedure || data.procedure.procedure_id !== rid) err(rid, 'record_id does not match procedure.procedure_id');
  if (data.procedure.confidence === 'VERIFIED_PRIMARY') err(rid, 'procedure confidence VERIFIED_PRIMARY is not permitted (no procedure has been through a verification pass)');
  checkSrc(data.procedure.source_files ? { file: data.procedure.source_files.procedure_file, section: 'Procedure Metadata' } : null, `${rid}.procedure`);

  for (const c of data.caveats || []) { stats.caveats++; unique('caveat', c.caveat_id, rid); checkSrc(c.src, `${rid}.${c.caveat_id}`); }
  for (const p of data.predicates || []) { unique('predicate', p.predicate_id, rid); checkSrc(p.src, `${rid}.${p.predicate_id}`); checkLeafProv(p.condition, `${rid}.${p.predicate_id}`, usedProv); if (p.valid_when) checkLeafProv(p.valid_when, `${rid}.${p.predicate_id}.valid_when`, usedProv); }

  for (const r of data.rules || []) {
    stats.rules++;
    const w = `${rid}.${r.rule_id}`;
    unique('rule', r.rule_id, rid);
    checkSrc(r.src, w);
    checkLeafProv(r.conditions, w, usedProv);
    if (r.effective_from && !r.effective_from_prov) err(w, `effective_from ${r.effective_from} has no prov id`);
    if (r.effective_from_prov) checkProvRef(r.effective_from_prov, w, usedProv);
    if (r.confidence === 'VERIFIED_PRIMARY') err(w, 'VERIFIED_PRIMARY is not permitted');
    if (r.confidence === 'PROFESSIONAL_REVIEW' && !r.professional_review_required) err(w, 'PROFESSIONAL_REVIEW confidence requires professional_review_required = true');
    if (r.confidence === 'REQUIRES_VERIFICATION' && !(r.caveat_ids || []).length && !(r.conflict_refs || []).length)
      err(w, 'REQUIRES_VERIFICATION requires at least one caveat_id or conflict_ref');
    for (const oid of r.outputs.obligation_ids) if (!allObligationIds.has(oid)) err(w, `outputs references unknown obligation ${oid}`);
    for (const fid of r.inputs) if (!ds.factById.has(fid)) err(w, `inputs references unknown fact ${fid}`);
    for (const cid of r.caveat_ids || []) if (!ds.caveatById.has(cid)) err(w, `unknown caveat ${cid}`);
    for (const ex of r.exceptions || []) {
      unique('exception', ex.exception_id, rid);
      checkSrc(ex.src, `${w}.${ex.exception_id}`);
      checkLeafProv(ex.condition, `${w}.${ex.exception_id}`, usedProv);
    }
  }

  for (const o of data.obligations || []) {
    stats.obligations++;
    const w = `${rid}.${o.obligation_id}`;
    unique('obligation', o.obligation_id, rid);
    checkSrc(o.src, w);
    if (o.trigger) checkLeafProv(o.trigger, `${w}.trigger`, usedProv);
    if (o.deadline) {
      stats.deadlines++;
      for (const pid of o.deadline.prov || []) checkProvRef(pid, `${w}.deadline`, usedProv);
      for (const po of o.deadline.period_overrides || []) { if (!po.prov) err(`${w}.deadline`, `period override ${po.period} has no prov`); else checkProvRef(po.prov, `${w}.deadline`, usedProv); }
      for (const uw of o.deadline.unresolved_when || []) { checkSrc(uw.src, `${w}.deadline.unresolved_when`); checkLeafProv(uw.when, `${w}.deadline.unresolved_when`, usedProv); }
      for (const rc of o.deadline.resolution_cases || []) {
        checkSrc(rc.src, `${w}.deadline.resolution_cases`);
        checkLeafProv(rc.when, `${w}.deadline.resolution_cases`, usedProv);
        if (!rc.prov) err(`${w}.deadline`, `resolution case due_date ${rc.due_date} has no prov id`);
        else checkProvRef(rc.prov, `${w}.deadline`, usedProv);
      }
      if (o.deadline.offset && !(o.deadline.prov || []).length && o.deadline.determinability !== 'UNRESOLVED_IN_SOURCE') {
        const nonZero = Object.values(o.deadline.offset).some(v => v !== 0);
        if (nonZero) err(`${w}.deadline`, 'offset has no prov id');
      }
    }
    if (o.form_selection) for (const opt of o.form_selection.options) { checkSrc(opt.src, `${w}.${opt.option_id}`); checkLeafProv(opt.when, `${w}.${opt.option_id}`, usedProv); }
    for (const pr of o.prerequisites || []) { checkSrc(pr.src, `${w}.prerequisite`); if (pr.condition) checkLeafProv(pr.condition, `${w}.prerequisite`, usedProv); }
    for (const eid of o.required_evidence || []) if (!ds.evidenceById.has(eid)) err(w, `unknown evidence ${eid}`);
    for (const eid of o.evidence_produced || []) if (!ds.evidenceById.has(eid)) err(w, `unknown evidence ${eid}`);
    for (const p of o.penalties || []) {
      checkSrc(p.src, `${w}.${p.penalty_id}`);
      for (const pid of p.prov || []) checkProvRef(pid, `${w}.${p.penalty_id}`, usedProv);
      if (p.calculation_id && !ds.calcById.has(p.calculation_id)) err(`${w}.${p.penalty_id}`, `unknown calculation ${p.calculation_id}`);
      if (p.confidence === 'VERIFIED_PRIMARY') err(`${w}.${p.penalty_id}`, 'VERIFIED_PRIMARY is not permitted');
      if (p.confidence === 'REQUIRES_VERIFICATION' && !(p.caveat_ids || []).length && !(p.conflict_refs || []).length)
        err(`${w}.${p.penalty_id}`, 'REQUIRES_VERIFICATION penalty needs a caveat or conflict ref');
      if ((p.amount_min != null || p.amount_max != null) && !(p.prov || []).length)
        err(`${w}.${p.penalty_id}`, 'penalty amounts present without prov');
    }
    for (const c of o.consequences || []) { checkSrc(c.src, `${w}.consequence`); for (const pid of c.prov || []) checkProvRef(pid, `${w}.consequence`, usedProv); for (const oid of c.obligation_ids || []) if (!allObligationIds.has(oid)) err(`${w}.consequence`, `unknown obligation ${oid}`); }
    if (o.confidence === 'VERIFIED_PRIMARY') err(w, 'VERIFIED_PRIMARY is not permitted');
    if (o.confidence === 'PROFESSIONAL_REVIEW' && !o.professional_review_required) err(w, 'PROFESSIONAL_REVIEW confidence requires professional_review_required = true');
    if (o.confidence === 'REQUIRES_VERIFICATION' && !(o.caveat_ids || []).length && !(o.conflict_refs || []).length)
      err(w, 'REQUIRES_VERIFICATION requires a caveat or conflict ref');
    if (o.instance_scope && o.instance_scope.level === 'person') {
      if (!o.instance_scope.collection_fact || !ds.factById.has(o.instance_scope.collection_fact)) err(w, 'person scope needs a known collection_fact');
    }
  }

  for (const c of data.calculations || []) {
    stats.calculations++;
    const w = `${rid}.${c.calculation_id}`;
    unique('calculation', c.calculation_id, rid);
    checkSrc(c.src, w);
    checkExpr(c.expression, w, usedProv);
    if (c.effective_from && !c.effective_from_prov) err(w, `effective_from ${c.effective_from} has no prov id`);
    if (c.effective_to && !c.effective_to_prov) err(w, `effective_to ${c.effective_to} has no prov id`);
    if (c.effective_from_prov) checkProvRef(c.effective_from_prov, w, usedProv);
    if (c.effective_to_prov) checkProvRef(c.effective_to_prov, w, usedProv);
    if (c.confidence === 'VERIFIED_PRIMARY') err(w, 'VERIFIED_PRIMARY is not permitted');
    for (const i of c.inputs || []) {
      if (i.source === 'fact' && !ds.factById.has(i.fact_id)) err(w, `unknown input fact ${i.fact_id}`);
      if (i.source === 'calculation' && !ds.calcById.has(i.calculation_id)) err(w, `unknown input calculation ${i.calculation_id}`);
    }
  }

  for (const e of data.evidence_used || []) {
    if (!ds.evidenceById.has(e.evidence_type_id)) err(rid, `evidence_used references unknown evidence ${e.evidence_type_id}`);
    for (const oid of e.obligation_ids) if (!allObligationIds.has(oid)) err(rid, `evidence_used references unknown obligation ${oid}`);
    checkSrc(e.src, `${rid}.evidence_used.${e.evidence_type_id}`);
    if (e.required_when) checkLeafProv(e.required_when, `${rid}.evidence_used.${e.evidence_type_id}`, usedProv);
  }

  for (const nc of data.not_converted || []) checkSrc(nc.src, `${rid}.not_converted`);

  // Unused provenance entries are a smell (a figure removed but its trace left behind).
  for (const np of data.numeric_provenance || []) if (!usedProv.has(np.prov_id) && !externallyReferencedProv.has(np.prov_id)) warn(rid, `provenance ${np.prov_id} ("${np.literal}") is declared but not referenced`);
}

/* ------------------------------------------- numeric provenance (the core) */

let provChecked = 0, provNumericChecked = 0;
for (const [provId, np] of ds.provById) {
  stats.prov++;
  const w = `prov ${provId}`;
  const s = sectionText(np.file, np.section);
  if (s.missingFile) { err(w, `file not found: ${np.file}`); continue; }
  if (s.missingSection) { err(w, `section not found: "${np.section}" in ${np.file}`); continue; }
  provChecked++;
  const hay = L.normalizeText(s.text);
  const needle = L.normalizeText(np.literal);
  if (!hay.includes(needle)) {
    const whole = L.normalizeText(s.fileText);
    if (whole.includes(needle)) warn(w, `literal "${np.literal}" not in section "${np.section}" but present elsewhere in ${np.file}`);
    else err(w, `UNTRACED FIGURE: literal "${np.literal}" not found in ${np.file}`);
    continue;
  }
  if (np.compare === 'numeric') {
    const parsed = L.parseLiteral(np.literal);
    if (!parsed) { warn(w, `could not parse literal "${np.literal}" for numeric comparison`); continue; }
    provNumericChecked++;
    const expected = np.value;
    const ok = (parsed.type === 'date')
      ? parsed.value === expected
      : (parsed.type === 'percent' ? parsed.value === expected : parsed.value === expected);
    if (!ok) err(w, `value mismatch: stored ${JSON.stringify(expected)} but literal "${np.literal}" parses to ${JSON.stringify(parsed.value)}`);
  }
}

/* --------------------------------------------------------------- conflicts */

const fs = require('fs'), path = require('path');
const conflictDir = path.join(L.ROOT, 'research', '05_conflicts_and_review', 'conflicts');
const conflictFiles = new Set(fs.readdirSync(conflictDir).map(f => f.replace(/\.md$/, '')));
function checkConflicts(refs, where) { for (const c of refs || []) if (!conflictFiles.has(c)) err(where, `conflict ref ${c} has no file in 05_conflicts_and_review/conflicts/`); }
for (const { data } of ds.records) {
  checkConflicts(data.procedure.conflict_refs, `${data.record_id}.procedure`);
  for (const r of data.rules || []) checkConflicts(r.conflict_refs, `${data.record_id}.${r.rule_id}`);
  for (const o of data.obligations || []) {
    checkConflicts(o.conflict_refs, `${data.record_id}.${o.obligation_id}`);
    for (const p of o.penalties || []) checkConflicts(p.conflict_refs, `${data.record_id}.${p.penalty_id}`);
  }
  for (const c of data.calculations || []) checkConflicts(c.conflict_refs, `${data.record_id}.${c.calculation_id}`);
  for (const c of data.caveats || []) if (c.conflict_ref) checkConflicts([c.conflict_ref], `${data.record_id}.${c.caveat_id}`);
}

/* ----------------------------------------------------------------- report */

console.log('=== MyCA rule dataset validation ===');
console.log(`records ${stats.records} | rules ${stats.rules} | obligations ${stats.obligations} | calculations ${stats.calculations} | deadlines ${stats.deadlines}`);
console.log(`facts ${stats.facts} | evidence types ${stats.evidence} | predicates ${stats.predicates} | caveats ${stats.caveats}`);
console.log(`numeric provenance entries ${stats.prov} | section-located ${provChecked} | value-parsed & compared ${provNumericChecked}`);
if (warnings.length) { console.log(`\n--- warnings (${warnings.length}) ---`); warnings.forEach(w => console.log('  ! ' + w)); }
if (errors.length) { console.log(`\n--- ERRORS (${errors.length}) ---`); errors.forEach(e => console.log('  x ' + e)); process.exitCode = 1; }
else console.log('\nOK: no errors.');
