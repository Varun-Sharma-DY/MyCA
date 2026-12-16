'use strict';
/**
 * Reference query harness — getApplicableRules(userFacts, ctx).
 *
 * NOT the production engine. It exists to prove the dataset is deterministically
 * queryable and to regression-test extractions. All legal content comes from the
 * records; this file contains no thresholds, dates or amounts.
 *
 * Usage: node tools/rules/query.js tools/rules/fixtures/<file>.json [--json]
 */
const L = require('./lib');
const { T, F, U } = L;

function getApplicableRules(profile, ctx, ds = L.loadDataset()) {
  const results = [];
  const resolve = L.makeResolver(ds, profile, ctx);

  for (const { data } of ds.records) {
    for (const rule of data.rules || []) {
      const trace = { missing: new Set(), errors: [], notes: [] };
      const evalCtx = { resolve, person: null, trace, dataset: ds };

      if (rule.effective_from && ctx.as_of < rule.effective_from) continue;
      if (rule.effective_to && ctx.as_of > rule.effective_to) continue;

      let verdict = L.evalCondition(rule.conditions, evalCtx);
      let firedException = null;
      if (verdict === T) {
        for (const ex of rule.exceptions || []) {
          if (L.evalCondition(ex.condition, evalCtx) === T) { firedException = ex; break; }
        }
      }

      let applicability;
      if (verdict === F) applicability = 'NOT_APPLICABLE';
      else if (verdict === U) applicability = 'UNKNOWN';
      else if (firedException && firedException.resulting_outcome === 'not_applicable') applicability = 'NOT_APPLICABLE';
      else if (firedException && firedException.resulting_outcome === 'requires_review') applicability = 'REQUIRES_REVIEW';
      else if (firedException && firedException.resulting_outcome === 'applies_with_review') applicability = 'APPLIES_WITH_REVIEW';
      else if (rule.professional_review_required || rule.confidence === 'PROFESSIONAL_REVIEW') applicability = 'REQUIRES_REVIEW';
      else applicability = 'APPLIES';

      const entry = {
        procedure_id: rule.procedure_id,
        rule_id: rule.rule_id,
        rule_title: rule.title,
        applicability,
        confidence: rule.confidence,
        professional_review_required: !!rule.professional_review_required,
        exception_applied: firedException ? { id: firedException.exception_id, outcome: firedException.resulting_outcome, note: firedException.note } : null,
        possible_interpretations: rule.possible_interpretations || [],
        missing_facts: [...trace.missing],
        caveats: collectCaveats(ds, [...(rule.caveat_ids || []), ...(firedException ? (firedException.caveat_ids || []) : [])], [...(rule.conflict_refs || []), ...(firedException ? (firedException.conflict_refs || []) : [])]),
        provenance: {
          procedure_file: data.procedure.source_files.procedure_file,
          section: rule.src.section,
          legal_basis: data.procedure.legal_basis,
          confidence_basis: rule.confidence_basis
        },
        obligations: []
      };

      if (applicability === 'APPLIES' || applicability === 'REQUIRES_REVIEW' || applicability === 'APPLIES_WITH_REVIEW') {
        for (const oid of rule.outputs.obligation_ids) {
          const found = ds.obligationById.get(oid);
          if (!found) continue;
          entry.obligations.push(...evalObligation(found.obligation, found.record, ds, resolve, ctx, profile, trace, applicability));
        }
      }
      entry.missing_facts = [...trace.missing];
      if (trace.errors.length) entry.errors = trace.errors;
      results.push(entry);
    }
  }
  return results;
}

function collectCaveats(ds, ids = [], conflicts = []) {
  const out = (ids || []).map(id => {
    const c = ds.caveatById.get(id);
    return c ? { id, type: c.type, text: c.text, conflict_ref: c.conflict_ref || null } : { id, type: 'UNKNOWN', text: '(caveat not found)' };
  });
  for (const cf of conflicts || []) if (!out.some(c => c.conflict_ref === cf)) out.push({ id: null, type: 'CONFLICT', text: `Depends on unresolved conflict: ${cf}`, conflict_ref: cf });
  return out;
}

function evalObligation(o, record, ds, resolve, ctx, profile, parentTrace, ruleApplicability) {
  const instances = [];
  let people = [{ key: null, person: null }];
  if (o.instance_scope && o.instance_scope.level === 'person') {
    const coll = resolve(o.instance_scope.collection_fact, null);
    if (coll.missing || !Array.isArray(coll.value)) {
      parentTrace.missing.add(o.instance_scope.collection_fact);
      people = [];
    } else {
      people = coll.value
        .map((p, i) => ({ key: p.name || p.din_or_dpin || `#${i}`, person: p }))
        .filter(({ person }) => L.evalCondition(o.instance_scope.where, { resolve, person, trace: parentTrace, dataset: ds }) === T);
    }
  }

  for (const { key, person } of people) {
    const trace = { missing: new Set(), errors: [], notes: [] };
    const evalCtx = { resolve, person, trace, dataset: ds };

    const trig = o.trigger ? L.evalCondition(o.trigger, evalCtx) : T;
    let status = trig === T ? 'APPLIES' : trig === F ? 'NOT_APPLICABLE' : 'UNKNOWN';
    if (status === 'APPLIES' && (o.professional_review_required || o.confidence === 'PROFESSIONAL_REVIEW' || ruleApplicability === 'REQUIRES_REVIEW')) status = 'REQUIRES_REVIEW';

    const dl = status === 'NOT_APPLICABLE' ? null : L.resolveDeadline(o.deadline, evalCtx);
    const filingKey = person ? `${o.obligation_id}:${key}` : o.obligation_id;
    const filing = (profile.compliance_state && profile.compliance_state.filings) ? profile.compliance_state.filings[filingKey] : null;

    let timeliness = null, daysLate = null;
    if (dl && dl.due_date) {
      if (filing && filing.filed_on) {
        timeliness = filing.filed_on <= dl.due_date ? 'FILED_ON_TIME' : 'FILED_LATE';
        daysLate = Math.max(0, L.daysBetween(dl.due_date, filing.filed_on));
      } else {
        timeliness = ctx.as_of > dl.due_date ? 'OVERDUE' : 'UPCOMING';
        if (timeliness === 'OVERDUE') daysLate = L.daysBetween(dl.due_date, ctx.as_of);
      }
    }

    // form selection
    let form = null;
    if (o.form_selection) {
      const matched = o.form_selection.options.filter(opt => L.evalCondition(opt.when, evalCtx) === T);
      const unknown = o.form_selection.options.filter(opt => L.evalCondition(opt.when, evalCtx) === U);
      if (matched.length === 1) form = { status: matched[0].form_id ? 'SELECTED' : 'UNRESOLVED_IN_SOURCE', form_id: matched[0].form_id, form_name: matched[0].form_name, confidence: matched[0].confidence, caveats: collectCaveats(ds, matched[0].caveat_ids) };
      else if (matched.length > 1) form = { status: 'AMBIGUOUS', options: matched.map(m => m.form_id) };
      else if (unknown.length) form = { status: 'PENDING_FACTS', missing: [...trace.missing] };
      else form = { status: 'NO_OPTION_MATCHED' };
    } else if ((o.required_forms || []).length) {
      form = { status: 'SELECTED', form_id: o.required_forms[0].form_id, form_name: o.required_forms[0].form_name };
    }

    // evidence
    const evidence = [];
    for (const eu of record.evidence_used || []) {
      if (!eu.obligation_ids.includes(o.obligation_id)) continue;
      const req = eu.required_when ? L.evalCondition(eu.required_when, evalCtx) : T;
      const meta = ds.evidenceById.get(eu.evidence_type_id) || {};
      evidence.push({
        evidence_type_id: eu.evidence_type_id, title: meta.title, required: req === T ? 'YES' : req === U ? 'UNKNOWN' : 'NO',
        why_required: eu.why_required, when_required: eu.when_required,
        provided_by: meta.provided_by, source_type: meta.source_type,
        automatable: meta.automatable, requires_professional_input: meta.requires_professional_input,
        myca_can_verify: meta.myca_can_verify
      });
    }

    // calculations (only those computable from what we know)
    const calcs = [];
    for (const p of o.penalties || []) {
      if (!p.calculation_id) { calcs.push({ penalty_id: p.penalty_id, amount: null, note: 'no computable formula in source', description: p.description, confidence: p.confidence }); continue; }
      const calc = ds.calcById.get(p.calculation_id);
      const vars = {};
      for (const i of calc.inputs || []) {
        if (i.source === 'derived_runtime') vars[i.name] = daysLate;
        else if (i.source === 'fact') { const r = resolve(i.fact_id, person); vars[i.name] = r.missing ? undefined : r.value; }
      }
      let amount = null;
      try { amount = L.evalExpr(calc.expression, vars); } catch (e) { amount = null; }
      calcs.push({
        penalty_id: p.penalty_id, calculation_id: calc.calculation_id, title: calc.title,
        amount, units: calc.units, per: calc.per, applies_to: p.applies_to,
        confidence: p.confidence, requires_official_record_check: !!calc.requires_official_record_check,
        caveats: collectCaveats(ds, [...(p.caveat_ids || []), ...(calc.caveat_ids || [])], [...(p.conflict_refs || []), ...(calc.conflict_refs || [])])
      });
    }

    instances.push({
      obligation_id: o.obligation_id,
      instance: key,
      title: o.title,
      action: o.action,
      obligation_kind: o.obligation_kind,
      responsible_party: o.responsible_party,
      frequency: o.frequency,
      status,
      deadline: dl ? { due_date: dl.due_date, determinability: dl.determinability, reason: dl.reason, stated_result: dl.stated_result } : null,
      timeliness, days_late: daysLate,
      form,
      prerequisites: (o.prerequisites || []).map(pr => ({
        description: pr.description,
        satisfied: pr.condition ? L.evalCondition(pr.condition, evalCtx) : 'NOT_EVALUATED'
      })),
      required_documents: evidence,
      calculations: calcs,
      consequences: (o.consequences || []).map(c => ({ type: c.type, description: c.description, confidence: c.confidence })),
      confidence: o.confidence,
      professional_review_required: !!o.professional_review_required,
      caveats: collectCaveats(ds, o.caveat_ids, o.conflict_refs),
      missing_facts: [...trace.missing],
      provenance: { procedure_file: record.procedure.source_files.procedure_file, section: o.src.section, confidence_basis: o.confidence_basis }
    });
    for (const m of trace.missing) parentTrace.missing.add(m);
  }
  return instances;
}

/** Fold the per-rule results into the engine output contract. */
function bucketize(results, profile, ctx) {
  const out = {
    customer_id: profile.customer_id, evaluated_at: new Date().toISOString(), as_of_date: ctx.as_of, fy_end: ctx.fy_end,
    applicable_compliances: [], not_applicable: [], requires_review: [], missing_information: [],
    upcoming_deadlines: [], overdue_items: [], missing_evidence: []
  };
  const missing = new Map();

  for (const r of results) {
    for (const f of r.missing_facts) {
      if (!missing.has(f)) missing.set(f, new Set());
      missing.get(f).add(r.rule_id);
    }
    if (r.applicability === 'NOT_APPLICABLE') { out.not_applicable.push({ procedure_id: r.procedure_id, rule_id: r.rule_id, reason: r.exception_applied ? r.exception_applied.note : 'conditions not met' }); continue; }
    if (r.applicability === 'UNKNOWN') continue;

    for (const o of r.obligations) {
      if (o.status === 'NOT_APPLICABLE') { out.not_applicable.push({ procedure_id: r.procedure_id, rule_id: r.rule_id, obligation_id: o.obligation_id, reason: 'obligation trigger not met' }); continue; }
      const row = {
        procedure_id: r.procedure_id, rule_id: r.rule_id, obligation_id: o.obligation_id, instance: o.instance,
        title: o.title, confidence: o.confidence === 'PROFESSIONAL_REVIEW' ? o.confidence : (r.confidence === 'REQUIRES_VERIFICATION' ? r.confidence : o.confidence),
        caveat: [...r.caveats, ...o.caveats].map(c => c.text).join(' | ') || null,
        next_deadline: o.deadline ? o.deadline.due_date : null, status: o.timeliness || o.status,
        form: o.form ? (o.form.form_id || o.form.status) : null,
        responsible: o.responsible_party ? o.responsible_party.party : null
      };
      const review = o.status === 'REQUIRES_REVIEW' || r.applicability === 'REQUIRES_REVIEW' || o.professional_review_required;
      const alsoReview = r.applicability === 'APPLIES_WITH_REVIEW';
      if (alsoReview) out.requires_review.push({ ...row, reason: r.exception_applied ? r.exception_applied.note : 'a sub-determination needs verification', professional_review_required: true });
      if (review) out.requires_review.push({ ...row, reason: o.professional_review_required ? 'professional judgement required' : 'routed for review', professional_review_required: true });
      else {
        if (!row.caveat && (row.confidence === 'REQUIRES_VERIFICATION')) row.caveat = 'Unverified figure — see procedure open questions.';
        out.applicable_compliances.push(row);
      }
      if (o.deadline && o.deadline.due_date) {
        if (o.timeliness === 'OVERDUE') out.overdue_items.push({ obligation_id: o.obligation_id, instance: o.instance, due_date: o.deadline.due_date, days_overdue: o.days_late });
        else if (o.timeliness === 'UPCOMING') out.upcoming_deadlines.push({ obligation_id: o.obligation_id, instance: o.instance, due_date: o.deadline.due_date, days_remaining: L.daysBetween(ctx.as_of, o.deadline.due_date) });
      }
      for (const d of o.required_documents) if (d.required === 'YES') out.missing_evidence.push({ evidence_type_id: d.evidence_type_id, title: d.title, required_by: o.obligation_id, provided_by: d.provided_by, requires_professional_input: d.requires_professional_input });
    }
  }
  out.missing_information = [...missing].map(([field, rules]) => ({ field, blocks_rules: [...rules] }));
  return out;
}

module.exports = { getApplicableRules, bucketize };

if (require.main === module) {
  const file = process.argv[2];
  if (!file) { console.error('usage: node tools/rules/query.js <fixture.json> [--json]'); process.exit(2); }
  const fx = L.readJson(require('path').resolve(file));
  const ctx = { as_of: fx.context.as_of, fy_end: fx.context.fy_end };
  const results = getApplicableRules(fx.profile, ctx);
  const buckets = bucketize(results, fx.profile, ctx);

  if (process.argv.includes('--json')) { console.log(JSON.stringify({ results, buckets }, null, 2)); process.exit(0); }

  console.log(`\n=== ${fx.name} ===`);
  console.log(`as_of ${ctx.as_of} | FY end ${ctx.fy_end} | entity ${fx.profile.entity.entity_type}\n`);
  console.log(`APPLICABLE (${buckets.applicable_compliances.length})`);
  for (const a of buckets.applicable_compliances)
    console.log(`  • ${a.obligation_id}${a.instance ? ' [' + a.instance + ']' : ''} — ${a.title}\n      form=${a.form} due=${a.next_deadline || '(not computable)'} status=${a.status} confidence=${a.confidence}${a.caveat ? '\n      caveat: ' + a.caveat.slice(0, 150) + (a.caveat.length > 150 ? '…' : '') : ''}`);
  console.log(`\nREQUIRES REVIEW (${buckets.requires_review.length})`);
  for (const a of buckets.requires_review) console.log(`  • ${a.obligation_id}${a.instance ? ' [' + a.instance + ']' : ''} — ${a.title} (${a.reason})`);
  console.log(`\nOVERDUE (${buckets.overdue_items.length})`);
  for (const a of buckets.overdue_items) console.log(`  • ${a.obligation_id}${a.instance ? ' [' + a.instance + ']' : ''} due ${a.due_date}, ${a.days_overdue} days`);
  console.log(`\nUPCOMING (${buckets.upcoming_deadlines.length})`);
  for (const a of buckets.upcoming_deadlines) console.log(`  • ${a.obligation_id}${a.instance ? ' [' + a.instance + ']' : ''} due ${a.due_date} (${a.days_remaining}d)`);
  console.log(`\nMISSING INFORMATION (${buckets.missing_information.length})`);
  for (const m of buckets.missing_information) console.log(`  • ${m.field} blocks ${m.blocks_rules.join(', ')}`);
  console.log(`\nNOT APPLICABLE: ${buckets.not_applicable.length} entries`);
}
