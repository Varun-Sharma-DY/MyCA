'use strict';
/**
 * MyCA rule-dataset library (Batch 1).
 *
 * Shared by validate.js (integrity + numeric provenance) and query.js (reference
 * evaluation harness). This is NOT the production engine — it exists to prove the
 * dataset can be queried deterministically and to regression-test extractions.
 *
 * Deliberate properties:
 *  - three-valued (Kleene) logic, so a missing fact yields UNKNOWN, never FALSE;
 *  - a closed operator set (no eval, no expression strings);
 *  - every legal figure is read from the record, never hard-coded here.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');            // business-comply/
const RULES_DIR = path.join(ROOT, 'research', '04_rules');

/* ----------------------------------------------------------------- loading */

function readJson(p) { return JSON.parse(fs.readFileSync(p, 'utf8')); }

function walkJson(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkJson(p, out);
    else if (e.name.endsWith('.json')) out.push(p);
  }
  return out;
}

function loadDataset() {
  const shared = path.join(RULES_DIR, '_shared');
  const facts = readJson(path.join(shared, 'fact_registry.json')).facts;
  const evidence = readJson(path.join(shared, 'evidence_registry.json')).evidence;
  const predFile = readJson(path.join(shared, 'predicates.json'));
  const records = walkJson(RULES_DIR)
    .filter(p => !p.includes(`${path.sep}_shared${path.sep}`))
    .map(p => ({ file: p, data: readJson(p) }));

  const factById = new Map(facts.map(f => [f.fact_id, f]));
  const evidenceById = new Map(evidence.map(e => [e.evidence_type_id, e]));
  const predicateById = new Map(predFile.predicates.map(p => [p.predicate_id, p]));
  const provById = new Map();
  for (const np of predFile.numeric_provenance || []) provById.set(np.prov_id, np);

  const caveatById = new Map();
  const calcById = new Map();
  const obligationById = new Map();
  for (const r of records) {
    for (const p of r.data.predicates || []) predicateById.set(p.predicate_id, p);
    for (const np of r.data.numeric_provenance || []) provById.set(np.prov_id, np);
    for (const c of r.data.caveats || []) caveatById.set(c.caveat_id, c);
    for (const c of r.data.calculations || []) calcById.set(c.calculation_id, c);
    for (const o of r.data.obligations || []) obligationById.set(o.obligation_id, { obligation: o, record: r.data });
  }
  return { facts, factById, evidence, evidenceById, predicateById, provById, caveatById, calcById, obligationById, records, sharedPredicateFile: predFile };
}

/* ------------------------------------------------------- text + provenance */

/** Strip markdown emphasis and collapse whitespace so literals match the prose. */
function normalizeText(s) {
  return String(s)
    .replace(/\*\*/g, '').replace(/__/g, '').replace(/`/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function readSourceFile(relPath) {
  const p = path.join(ROOT, relPath);
  if (!fs.existsSync(p)) return null;
  return fs.readFileSync(p, 'utf8');
}

/** Return the text of the section whose heading starts with `section`. */
function extractSection(fileText, section) {
  const lines = fileText.split(/\r?\n/);
  const want = normalizeText(section).toLowerCase();
  let start = -1, level = 0;
  for (let i = 0; i < lines.length; i++) {
    const m = /^(#{1,6})\s+(.*)$/.exec(lines[i]);
    if (!m) continue;
    const headingText = normalizeText(m[2]).toLowerCase();
    if (headingText.startsWith(want)) { start = i; level = m[1].length; break; }
  }
  if (start === -1) return null;
  const buf = [lines[start]];
  for (let i = start + 1; i < lines.length; i++) {
    const m = /^(#{1,6})\s+/.exec(lines[i]);
    if (m && m[1].length <= level) break;
    buf.push(lines[i]);
  }
  return buf.join('\n');
}

const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
const WORD_NUM = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };

/** Parse a legal figure out of its literal (₹, lakh/crore, %, durations, dates). */
function parseLiteral(literal) {
  const t = normalizeText(literal);

  const date = /(\d{1,2})\s+([A-Za-z]{3,9})\.?\s+(\d{4})/.exec(t);
  if (date) {
    const mon = MONTHS[date[2].slice(0, 3).toLowerCase()];
    if (mon) {
      const iso = `${date[3]}-${String(mon).padStart(2, '0')}-${String(+date[1]).padStart(2, '0')}`;
      return { type: 'date', value: iso };
    }
  }

  const pct = /([\d.]+)\s*%/.exec(t);
  if (pct) return { type: 'percent', value: parseFloat(pct[1]) };

  const money = /(?:₹|Rs\.?)\s*([\d,]+(?:\.\d+)?)\s*(crore|cr\b|lakh|lac|L\b)?/i.exec(t);
  if (money) {
    let v = parseFloat(money[1].replace(/,/g, ''));
    const unit = (money[2] || '').toLowerCase();
    if (unit.startsWith('crore') || unit === 'cr') v *= 1e7;
    else if (unit.startsWith('lakh') || unit.startsWith('lac') || unit === 'l') v *= 1e5;
    return { type: 'money', value: v };
  }

  const dur = /(\d+|one|two|three|four|five|six|seven|eight|nine|ten)[-\s]*(day|days|month|months|year|years)/i.exec(t);
  if (dur) {
    const n = /^\d+$/.test(dur[1]) ? parseInt(dur[1], 10) : WORD_NUM[dur[1].toLowerCase()];
    return { type: dur[2].toLowerCase().replace(/s$/, ''), value: n };
  }

  const num = /(\d[\d,]*)/.exec(t);
  if (num) return { type: 'number', value: parseFloat(num[1].replace(/,/g, '')) };
  return null;
}

/* --------------------------------------------------------- fact resolution */

function getByPath(obj, p) {
  if (obj == null) return undefined;
  let cur = obj;
  for (const rawSeg of p.split('.')) {
    if (cur == null) return undefined;
    const sel = /^([A-Za-z_]+)\[([A-Za-z_]+)=([^\]]+)\]$/.exec(rawSeg);
    if (sel) {
      const arr = cur[sel[1]];
      if (!Array.isArray(arr)) return undefined;
      cur = arr.find(el => String(el[sel[2]]) === sel[3]);
    } else {
      cur = cur[rawSeg];
    }
  }
  return cur;
}

function makeResolver(dataset, profile, ctx) {
  const derived = {
    is_first_financial_year: (() => {
      const first = getByPath(profile, 'entity.first_financial_year_end');
      if (!first || !ctx.fy_end) return undefined;
      return first === ctx.fy_end;
    })()
  };
  return function resolve(factId, person) {
    const f = dataset.factById.get(factId);
    if (!f) return { missing: true, unknownFact: true, value: undefined };
    let v;
    if (f.scope === 'context') v = ctx[f.path.replace(/^context\./, '')];
    else if (f.scope === 'derived') v = derived[f.path.replace(/^derived\./, '')];
    else if (f.scope === 'person') v = person ? getByPath(person, f.path) : undefined;
    else v = getByPath(profile, f.path);
    return { missing: v === undefined || v === null, value: v, fact: f };
  };
}

/* ------------------------------------------------- three-valued evaluation */

const T = 'TRUE', F = 'FALSE', U = 'UNKNOWN';
const not3 = v => (v === T ? F : v === F ? T : U);
const and3 = vs => vs.includes(F) ? F : vs.includes(U) ? U : T;
const or3 = vs => vs.includes(T) ? T : vs.includes(U) ? U : F;

function addMonthsClamped(iso, months) {
  const d = new Date(iso + 'T00:00:00Z');
  const day = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + months);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(day, last));
  return d.toISOString().slice(0, 10);
}
function addOffset(iso, off) {
  if (!iso) return null;
  let out = iso;
  if (off && off.years) out = addMonthsClamped(out, off.years * 12);
  if (off && off.months) out = addMonthsClamped(out, off.months);
  if (off && off.days) {
    const d = new Date(out + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + off.days);
    out = d.toISOString().slice(0, 10);
  }
  return out;
}
const daysBetween = (a, b) =>
  Math.round((new Date(b + 'T00:00:00Z') - new Date(a + 'T00:00:00Z')) / 86400000);

function resolveLeafValue(raw, resolve, person, trace) {
  if (raw && typeof raw === 'object' && raw.fact) {
    const r = resolve(raw.fact, person);
    if (r.missing) { trace.missing.add(raw.fact); return { missing: true }; }
    return { value: raw.offset ? addOffset(r.value, raw.offset) : r.value };
  }
  return { value: raw };
}

function evalCondition(node, ctxObj) {
  const { resolve, person, trace, dataset } = ctxObj;
  if (!node) return T;

  if (node.ref) {
    const pred = dataset.predicateById.get(node.ref);
    if (!pred) { trace.errors.push(`unknown predicate ${node.ref}`); return U; }
    if (pred.valid_when) {
      const ok = evalCondition(pred.valid_when, ctxObj);
      if (ok !== T) { trace.notes.push(`${node.ref}: outside encoded validity window -> UNKNOWN`); return U; }
    }
    return evalCondition(pred.condition, ctxObj);
  }

  if (node.op === 'AND') return and3(node.children.map(c => evalCondition(c, ctxObj)));
  if (node.op === 'OR') return or3(node.children.map(c => evalCondition(c, ctxObj)));
  if (node.op === 'NOT') return not3(evalCondition(node.children[0], ctxObj));

  if (node.count) {
    const coll = resolve(node.count.collection_fact, person);
    if (coll.missing || !Array.isArray(coll.value)) { trace.missing.add(node.count.collection_fact); return U; }
    let n = 0;
    for (const el of coll.value) {
      if (evalCondition(node.count.where, { ...ctxObj, person: el }) === T) n++;
    }
    return compare(n, node.op, node.value) ? T : F;
  }

  const r = resolve(node.fact, person);
  if (r.unknownFact) { trace.errors.push(`unknown fact ${node.fact}`); return U; }
  if (node.op === 'is_set') return (r.missing ? F : T) === (node.value ? T : F) ? T : F;
  if (r.missing) { trace.missing.add(node.fact); return U; }

  const rv = resolveLeafValue(node.value, resolve, person, trace);
  if (rv.missing) return U;
  return compare(r.value, node.op, rv.value) ? T : F;
}

function compare(a, op, b) {
  switch (op) {
    case 'equals': return a === b;
    case 'not_equals': return a !== b;
    case 'greater_than': return a > b;
    case 'greater_than_or_equal': return a >= b;
    case 'less_than': return a < b;
    case 'less_than_or_equal': return a <= b;
    case 'between': return a >= b[0] && a <= b[1];
    case 'in': return Array.isArray(b) && b.includes(a);
    case 'not_in': return Array.isArray(b) && !b.includes(a);
    case 'boolean': return Boolean(a) === Boolean(b);
    case 'date_equals': return a === b;
    case 'date_before': return a < b;
    case 'date_after': return a > b;
    case 'date_on_or_before': return a <= b;
    case 'date_on_or_after': return a >= b;
    case 'date_between': return a >= b[0] && a <= b[1];
    default: throw new Error(`unsupported operator ${op}`);
  }
}

/* ----------------------------------------------------------- calculations */

function evalExpr(expr, vars) {
  if ('const' in expr) return expr.const;
  if (expr.op === 'slab') {
    const v = vars[expr.var];
    if (v === undefined || v === null) return null;
    for (const b of expr.bands) if (v <= b.upto) return b.value;
    return expr.above ? expr.above.value : null;
  }
  if ('var' in expr) {
    const v = vars[expr.var];
    return v === undefined ? null : v;
  }
  const args = expr.args.map(a => evalExpr(a, vars));
  if (args.some(a => a === null)) return null;
  switch (expr.op) {
    case 'add': return args.reduce((x, y) => x + y);
    case 'sub': return args.reduce((x, y) => x - y);
    case 'mul': return args.reduce((x, y) => x * y);
    case 'min': return Math.min(...args);
    case 'max': return Math.max(...args);
    default: throw new Error(`unsupported expression op ${expr.op}`);
  }
}

/* -------------------------------------------------------------- deadlines */

function resolveDeadline(dl, ctxObj) {
  const out = { due_date: null, determinability: dl.determinability, reason: null, stated_result: dl.stated_result || null };
  for (const uw of dl.unresolved_when || []) {
    if (evalCondition(uw.when, ctxObj) === T) {
      out.reason = uw.reason; out.determinability = 'UNRESOLVED_IN_SOURCE'; return out;
    }
  }
  for (const rc of dl.resolution_cases || []) {
    if (evalCondition(rc.when, ctxObj) === T) {
      out.due_date = rc.due_date; out.determinability = 'DETERMINISTIC';
      out.case_confidence = rc.confidence; out.reason = rc.note || null; return out;
    }
  }
  if (dl.determinability === 'UNRESOLVED_IN_SOURCE') { out.reason = dl.note || 'not stated in source'; return out; }
  if (dl.determinability === 'PROFESSIONAL_REVIEW') { out.reason = dl.note || 'requires professional determination'; return out; }
  if (!dl.anchor) { out.reason = dl.note || 'no anchor encoded (period-based deadline not modelled in this harness)'; return out; }
  const anchor = ctxObj.resolve(dl.anchor, ctxObj.person);
  if (anchor.missing) { ctxObj.trace.missing.add(dl.anchor); out.reason = `anchor fact ${dl.anchor} not supplied`; return out; }
  out.due_date = addOffset(anchor.value, dl.offset || {});
  return out;
}

module.exports = {
  ROOT, RULES_DIR, loadDataset, readJson, walkJson,
  normalizeText, readSourceFile, extractSection, parseLiteral,
  getByPath, makeResolver, evalCondition, evalExpr, resolveDeadline,
  addOffset, daysBetween, T, F, U
};
